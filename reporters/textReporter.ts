import type { FullResult, Reporter, TestCase, TestResult, TestStep } from '@playwright/test/reporter';
import * as fs from 'fs';

const stripAnsi = (s: string) => s.replace(/\u001b\[[0-9;]*m/g, '');

// Writes pass/fail details for every test (and each assertion in it) to testResult.txt.
// The file is overwritten on every run.
class TextReporter implements Reporter {
  private lines: string[] = [];

  constructor(private options: { outputFile?: string } = {}) {}

  // flatten nested steps, keeping only assertions (expect) and test.step blocks
  private collectSteps(steps: TestStep[], out: TestStep[] = []): TestStep[] {
    for (const step of steps) {
      if (step.category === 'expect' || step.category === 'test.step') out.push(step);
      this.collectSteps(step.steps, out);
    }
    return out;
  }

  onTestEnd(test: TestCase, result: TestResult) {
    const status = result.status === 'passed' ? 'PASS' : result.status === 'skipped' ? 'SKIP' : 'FAIL';
    this.lines.push(`[${status}] ${test.title} (${(result.duration / 1000).toFixed(1)}s)`);

    for (const step of this.collectSteps(result.steps)) {
      this.lines.push(`    ${step.error ? 'FAIL' : 'PASS'}  line ${step.location?.line ?? "?"}: ${step.title}`);
    }

    if (result.error?.message) {
      this.lines.push('    Error:');
      this.lines.push(...stripAnsi(result.error.message).split('\n').map(l => `      ${l}`));
    }
    this.lines.push('');
  }

  onEnd(_result: FullResult) {
    fs.writeFileSync(this.options.outputFile ?? 'testResult.txt', this.lines.join('\n'));
  }
}

export default TextReporter;
