import fs from 'fs';
import path from 'path';
import type { Reporter, TestCase, TestResult } from '@playwright/test/reporter';

const applicationByTestFile: Record<string, string> = {
  'convenience-gas-station.test.ts': 'Convenience Store & Gas Station Application',
  'environmental-serivce.test.ts': 'Environmental Application',
  'excess.test.ts': 'Excess Application',
  'firearms.test.ts': 'Firearms Application',
  'habitational.test.ts': 'Habitational Application',
  'liquor-liability.test.ts': 'Liquor Liability Application',
  'productliability.test.ts': 'Product Liability Application',
  'ransomware.test.ts': 'Ransomware Application',
  'realestate.test.ts': 'Real Estate Liability Application',
  'restauranttavern.test.ts': 'Restaurant & Tavern Application',
  'specialevents.test.ts': 'Special Events Application',
  'wrapup.test.ts': 'Wrap-Up Application',
  'contractorsverus.test.ts': 'Contractors Verus Application',
  'microcyber.test.ts': 'Micro Cyber Liability Application',
  'titleagent.test.ts': 'Title Agent Application',
};

interface E2EResult {
  status: 'passed' | 'failed' | 'pending';
  checkedAt: string;
}

class E2EResultsReporter implements Reporter {
  private readonly results: Record<string, E2EResult> = {};

  onTestEnd(test: TestCase, result: TestResult): void {
    const applicationName = applicationByTestFile[path.basename(test.location.file)];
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
    fs.writeFileSync(resultsFile, `${JSON.stringify(this.results, null, 2)}\n`);
  }
}

export default E2EResultsReporter;
