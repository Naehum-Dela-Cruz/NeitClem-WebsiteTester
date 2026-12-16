import fs from 'fs';
import path from 'path';
import type { Reporter, TestCase, TestResult } from '@playwright/test/reporter';

const applicationByTestFile: Record<string, string> = {
  'contractor-equipment.test.ts': 'Contractors Equipment Application',
  'contractorsverus.test.ts': 'Contractors Verus Application',
  'convenience-gas-station.test.ts': 'Convenience Store & Gas Station Application',
  'cosmetic-manufacturing.test.ts': 'Cosmetic Manufacturing Application',
  'environmental-serivce.test.ts': 'Environmental Application',
  'excess.test.ts': 'Excess Application',
  'firearms.test.ts': 'Firearms Application',
  'garage-application.test.ts': 'Garage Application',
  'habitational.test.ts': 'Habitational Application',
  'health-nutrition-lifestyle.test.ts': 'Health, Nutrition & Lifestyle Application',
  'insurance-agents-brokers-professional-liability.test.ts': 'Insurance, Agents & Brokers Professional Liability Application',
  'kratom-application.test.ts': 'Kratom Application',
  'liquor-liability.test.ts': 'Liquor Liability Application',
  'marijuana.test.ts': 'Cannabis Application',
  'microcyber.test.ts': 'Micro Cyber Liability Application',
  'owners-interest.test.ts': "Owner's Interest Application",
  'pharmacy-professional.test.ts': 'Pharmacy Professional Application',
  'productliability.test.ts': 'Product Liability Application',
  'ransomware.test.ts': 'Ransomware Application',
  'realestate.test.ts': 'Real Estate Liability Application',
  'restauranttavern.test.ts': 'Restaurant & Tavern Application',
  'specialevents.test.ts': 'Special Events Application',
  'title-agent.test.ts': 'Title Agent Application',
  'titleagent.test.ts': 'Title Agent Application',
  'wrapup.test.ts': 'Wrap-Up Application',
};

function resolveApplicationName(test: TestCase): string | undefined {
  const fileName = path.basename(test.location.file);
  if (fileName === 'applications-ok.test.ts') return undefined;
  if (applicationByTestFile[fileName]) return applicationByTestFile[fileName];

  const cleanedTitle = test.title
    .replace(/\s+end-to-end\s+submission.*$/i, '')
    .trim();
  return cleanedTitle || undefined;
}

interface E2EResult {
  status: 'passed' | 'failed' | 'pending';
  checkedAt: string;
}

class E2EResultsReporter implements Reporter {
  private readonly results: Record<string, E2EResult> = {};

  onTestEnd(test: TestCase, result: TestResult): void {
    const applicationName = resolveApplicationName(test);
    if (!applicationName) return;

    this.results[applicationName] = {
      status: result.status === 'passed'
        ? 'passed'
        : result.status === 'skipped'
          ? 'pending'
          : 'failed',
      checkedAt: new Date().toISOString(),
    };
  }

  async onEnd(): Promise<void> {
    if (Object.keys(this.results).length === 0) return;

    const resultsFile = path.resolve('docs/data/e2e-results.json');
    fs.mkdirSync(path.dirname(resultsFile), { recursive: true });

    let existing: Record<string, E2EResult> = {};
    if (fs.existsSync(resultsFile)) {
      try {
        const parsed = JSON.parse(fs.readFileSync(resultsFile, 'utf-8'));
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
          existing = parsed as Record<string, E2EResult>;
        }
      } catch {
        existing = {};
      }
    }

    const merged = { ...existing, ...this.results };
    fs.writeFileSync(resultsFile, `${JSON.stringify(merged, null, 2)}\n`);
  }
}

export default E2EResultsReporter;
