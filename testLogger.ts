
import fs from 'fs';

export function createTestLogger() {
    const messages: string[] = [];

    function logResult(message: string) {
        const timestamp = new Date().toLocaleString('en-US');
        messages.push(`[${timestamp}] ${message}`);
    }

    function writeResults(testName: string) {
        const timestamp = new Date().toLocaleString('en-US');

        messages.push(`[${timestamp}] End of ${testName}`);

        // Append this test run instead of overwriting previous results
        fs.appendFileSync(
            'test-results.txt',
            messages.join('\n') + '\n',
            'utf8'
        );
    }

    return { logResult, writeResults };
}
