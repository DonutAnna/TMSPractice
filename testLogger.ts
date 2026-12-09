import fs from 'fs';

export function createTestLogger(file = 'testResult.txt') {
  const messages: string[] = [];
  const stamp = () => new Date().toLocaleString('en-US');

  function logResult(message: string) {
    messages.push(`[${stamp()}] '${message}'`);
  }

  function writeResults(testName: string) {
    // add this line only if you want an end marker
    // messages.push(`[${stamp()}] End of ${testName}`);
    if (messages.length) {
      fs.appendFileSync(file, messages.join('\n') + '\n', 'utf8');
    }
    messages.length = 0; // reset so nothing is written twice
  }

  function clearResults() {
    messages.length = 0;
  }

  return { logResult, writeResults, clearResults };
}