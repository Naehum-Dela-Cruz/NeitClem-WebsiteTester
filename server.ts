import express, { Request, Response } from 'express';
import cors from 'cors';
import mysql from 'mysql2/promise';
import path from 'path';
import fs from 'fs';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// 0. Disable caching headers for all API and HTML responses
app.use((_req, res, next) => {
  res.set('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
  res.set('Pragma', 'no-cache');
  res.set('Expires', '0');
  res.set('Surrogate-Control', 'no-store');
  next();
});

// Health check endpoint
app.get('/api/health', (_req: Request, res: Response) => {
  res.json({ status: 'ok', server: 'express', timestamp: new Date().toISOString() });
});

// Database pool
let pool: mysql.Pool | null = null;
let e2eCheckDateSchemaReady: Promise<void> | null = null;

function getPool(): mysql.Pool {
  if (!pool) {
    const host = process.env.DB_HOST;
    const portNum = Number(process.env.DB_PORT) || 4000;
    const user = process.env.DB_USERNAME;
    const password = process.env.DB_PASSWORD;
    const database = process.env.DB_DATABASE || 'neitclem_analytics';

    if (!host || !user || !password) {
      throw new Error('Database credentials missing in environment.');
    }

    pool = mysql.createPool({
      host,
      port: portNum,
      user,
      password,
      database,
      ssl: {
        minVersion: 'TLSv1.2',
        rejectUnauthorized: true,
      },
      waitForConnections: true,
      connectionLimit: 10,
    });
  }
  return pool;
}

async function ensureE2ECheckDateColumn(db: mysql.Pool): Promise<void> {
  if (!e2eCheckDateSchemaReady) {
    e2eCheckDateSchemaReady = db.query(`
      ALTER TABLE fact_application_test_execution
      ADD COLUMN IF NOT EXISTS e2e_checked_at DATETIME DEFAULT NULL
    `).then(() => undefined).catch((err: unknown) => {
      e2eCheckDateSchemaReady = null;
      throw err;
    });
  }
  await e2eCheckDateSchemaReady;
}

// 1. Get all latest application test results directly from TiDB
app.get('/api/applications', async (_req: Request, res: Response) => {
  try {
    const db = getPool();
    await ensureE2ECheckDateColumn(db);
    const [rows]: any = await db.query(`
      SELECT 
        a.app_name AS name,
        a.target_url AS url,
        f.http_status_code AS status,
        f.is_http_ok AS ok,
        e.e2e_status AS e2eStatus,
        COALESCE(da.developer_name, df.developer_name, '') AS developer,
        f.created_at AS checkedAt,
        e.e2e_checked_at AS e2eCheckedAt
      FROM dim_application a
      LEFT JOIN (
        SELECT f1.*
        FROM fact_application_test_execution f1
        INNER JOIN (
          SELECT app_id, MAX(execution_id) AS latest_execution_id
          FROM fact_application_test_execution
          GROUP BY app_id
        ) latest ON f1.execution_id = latest.latest_execution_id
      ) f ON a.app_id = f.app_id
      LEFT JOIN (
        SELECT e1.*
        FROM fact_application_test_execution e1
        INNER JOIN (
          SELECT app_id, MAX(e2e_checked_at) AS latest_e2e_checked_at
          FROM fact_application_test_execution
          WHERE e2e_status IS NOT NULL AND e2e_checked_at IS NOT NULL
          GROUP BY app_id
        ) latest ON e1.app_id = latest.app_id
          AND e1.e2e_checked_at = latest.latest_e2e_checked_at
      ) e ON a.app_id = e.app_id
      LEFT JOIN dim_developer da ON a.assigned_developer_id = da.developer_id
      LEFT JOIN dim_developer df ON f.developer_id = df.developer_id
      ORDER BY a.app_name ASC
    `);

    const e2eFile = path.resolve('docs/data/e2e-results.json');
    if (fs.existsSync(e2eFile)) {
      try {
        const latestE2E: Record<string, string | { status?: string; checkedAt?: string }> =
          JSON.parse(fs.readFileSync(e2eFile, 'utf-8'));
        for (const row of rows) {
          if (!latestE2E[row.name]) continue;
          const result = latestE2E[row.name];
          const checkedAt = typeof result === 'string' ? null : result.checkedAt || null;
          if (row.e2eCheckedAt && (!checkedAt || new Date(checkedAt) <= new Date(row.e2eCheckedAt))) continue;
          row.e2eStatus = typeof result === 'string' ? result : result.status || null;
          row.e2eCheckedAt = checkedAt;
        }
      } catch (err) {
        console.error('Error reading latest E2E results file:', err);
      }
    }

    res.json(rows);
  } catch (err: any) {
    console.error('Error fetching applications from DB:', err.message);
    res.status(500).json({ error: err.message });
  }
});

// 2. Get history metrics for KPI charts straight from TiDB
app.get('/api/history', async (_req: Request, res: Response) => {
  try {
    const db = getPool();
    await ensureE2ECheckDateColumn(db);
    const [summaryRows]: any = await db.query(`
      SELECT COUNT(*) AS totalApplications, DATE_FORMAT(CURDATE(), '%Y-%m-%d') AS today
      FROM dim_application
    `);
    const [httpRuns]: any = await db.query(`
      SELECT 
        DATE_FORMAT(r.started_at, '%Y-%m-%d') AS day,
        COUNT(f.execution_id) AS total,
        SUM(CASE WHEN f.http_status_code = 200 THEN 1 ELSE 0 END) AS ok
      FROM dim_test_run r
      INNER JOIN (
        SELECT DATE(started_at) AS run_date, MAX(test_run_id) AS test_run_id
        FROM dim_test_run
        WHERE started_at >= DATE_SUB(CURDATE(), INTERVAL 29 DAY)
          AND started_at < DATE_ADD(CURDATE(), INTERVAL 1 DAY)
        GROUP BY DATE(started_at)
      ) latest ON r.test_run_id = latest.test_run_id
      LEFT JOIN fact_application_test_execution f ON r.test_run_id = f.test_run_id
      GROUP BY r.test_run_id, r.started_at
      ORDER BY r.started_at ASC
    `);
    const [e2eRuns]: any = await db.query(`
      SELECT
        DATE_FORMAT(f.e2e_checked_at, '%Y-%m-%d') AS day,
        COUNT(f.execution_id) AS total,
        SUM(CASE
          WHEN LOWER(TRIM(f.e2e_status)) IN ('passed', 'pass', 'success', 'ok') THEN 1
          ELSE 0
        END) AS passed
      FROM fact_application_test_execution f
      INNER JOIN (
        SELECT app_id, DATE(e2e_checked_at) AS e2e_date, MAX(execution_id) AS latest_execution_id
        FROM fact_application_test_execution
        WHERE e2e_status IS NOT NULL
          AND e2e_checked_at >= DATE_SUB(CURDATE(), INTERVAL 29 DAY)
          AND e2e_checked_at < DATE_ADD(CURDATE(), INTERVAL 1 DAY)
        GROUP BY app_id, DATE(e2e_checked_at)
      ) latest ON f.execution_id = latest.latest_execution_id
      GROUP BY DATE(f.e2e_checked_at)
      ORDER BY DATE(f.e2e_checked_at) ASC
    `);

    const totalApplications = Number(summaryRows[0].totalApplications) || 0;
    const httpByDay = new Map<string, { total: number; passed: number }>();
    for (const run of httpRuns) {
      httpByDay.set(String(run.day), {
        total: Number(run.total) || 0,
        passed: Number(run.ok) || 0,
      });
    }
    const e2eByDay = new Map<string, { total: number; passed: number }>();
    for (const run of e2eRuns) {
      e2eByDay.set(String(run.day), {
        total: Number(run.total) || 0,
        passed: Number(run.passed) || 0,
      });
    }
    const today = new Date(`${summaryRows[0].today}T00:00:00Z`);
    const days = Array.from({ length: 30 }, (_value, index) => {
      const date = new Date(today);
      date.setUTCDate(today.getUTCDate() - 29 + index);
      const day = date.toISOString().slice(0, 10);
      const http = httpByDay.get(day) || { total: 0, passed: 0 };
      const e2e = e2eByDay.get(day) || { total: 0, passed: 0 };
      const healthy = totalApplications > 0
        && http.total === totalApplications
        && http.passed === totalApplications
        && e2e.passed === e2e.total;
      return {
        date: day,
        totalApplications,
        httpTotal: http.total,
        httpOk: http.passed,
        e2eTotal: e2e.total,
        e2ePassed: e2e.passed,
        healthy,
      };
    });

    res.json({ totalApplications, days });
  } catch (err: any) {
    console.error('Error fetching history:', err.message);
    res.status(500).json({ error: err.message });
  }
});

// 3. Get all developers list
app.get('/api/developers', async (_req: Request, res: Response) => {
  try {
    const db = getPool();
    const [rows]: any = await db.query('SELECT developer_id, developer_name FROM dim_developer WHERE developer_name != "Unassigned" ORDER BY developer_name ASC');
    res.json(rows);
  } catch (err: any) {
    console.error('Error fetching developers:', err.message);
    res.status(500).json({ error: err.message });
  }
});

// 2. Get assignments from DB (mapping app_name -> developer_name)
app.get('/api/assignments', async (_req: Request, res: Response) => {
  try {
    const db = getPool();
    // 1. Get developer assigned on the application itself, or fallback to latest fact execution
    const [rows]: any = await db.query(`
      SELECT 
        a.app_name,
        COALESCE(da.developer_name, df.developer_name, '') as developer_name
      FROM dim_application a
      LEFT JOIN dim_developer da ON a.assigned_developer_id = da.developer_id
      LEFT JOIN (
        SELECT f.app_id, f.developer_id
        FROM fact_application_test_execution f
        INNER JOIN (
          SELECT app_id, MAX(execution_id) as max_exec
          FROM fact_application_test_execution
          GROUP BY app_id
        ) latest ON f.execution_id = latest.max_exec
      ) curr ON a.app_id = curr.app_id
      LEFT JOIN dim_developer df ON curr.developer_id = df.developer_id
    `);

    const result: Record<string, string> = {};
    for (const row of rows) {
      result[row.app_name] = row.developer_name === 'Unassigned' ? '' : row.developer_name;
    }
    res.json(result);
  } catch (err: any) {
    console.error('Error fetching assignments:', err.message);
    res.status(500).json({ error: err.message });
  }
});

// 3. Update developer assignment in TiDB
app.post('/api/assign', async (req: Request, res: Response) => {
  const { appName, developerName } = req.body;
  if (!appName) {
    return res.status(400).json({ error: 'appName is required' });
  }

  try {
    const db = getPool();

    // Ensure assigned_developer_id column exists on dim_application
    try {
      await db.query(`
        ALTER TABLE dim_application 
        ADD COLUMN IF NOT EXISTS assigned_developer_id INT DEFAULT NULL
      `);
    } catch { }

    // Find developer ID
    let devId = 0; // 0 = Unassigned
    if (developerName && developerName.trim() !== '') {
      const [devRows]: any = await db.query('SELECT developer_id FROM dim_developer WHERE LOWER(developer_name) = ?', [
        developerName.trim().toLowerCase(),
      ]);
      if (devRows.length > 0) {
        devId = devRows[0].developer_id;
      } else {
        const [insertDev]: any = await db.query('INSERT INTO dim_developer (developer_name) VALUES (?)', [
          developerName.trim(),
        ]);
        devId = insertDev.insertId;
      }
    }

    // Update the application's permanent assigned_developer_id
    await db.query(`
      UPDATE dim_application 
      SET assigned_developer_id = ? 
      WHERE app_name = ?
    `, [devId, appName]);

    // Also update any existing fact rows for this app so history matches
    await db.query(`
      UPDATE fact_application_test_execution f
      JOIN dim_application a ON f.app_id = a.app_id
      SET f.developer_id = ?
      WHERE a.app_name = ?
    `, [devId, appName]);

    console.log(`✅ Saved assignment: ${appName} -> ${developerName || 'Unassigned'} (dev_id: ${devId})`);
    res.json({ success: true, appName, developerName });
  } catch (err: any) {
    console.error('Error updating assignment:', err.message);
    res.status(500).json({ error: err.message });
  }
});

// Serve frontend static files AFTER API routes
app.use(express.static(path.resolve('docs'), {
  etag: false,
  lastModified: false,
  setHeaders: (res) => {
    res.set('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
  }
}));

// Fallback to index.html for any frontend route
app.get('{*path}', (_req: Request, res: Response) => {
  res.sendFile(path.resolve('docs/index.html'));
});

app.listen(port, () => {
  console.log(`🚀 Server running on port ${port}`);
});
