import { defineConfig, devices } from '@playwright/test';
// Load credentials from .env (built into Node 20.12+)
try { process.loadEnvFile(); } catch {}

export default defineConfig({
  testDir: './tests',

  fullyParallel: true,

  reporter: [['html'], ['./reporters/textReporter.ts', { outputFile: 'testResult.txt' }]],

  use: {
    baseURL: 'https://tms.globaltranz.com',
    trace: 'on-first-retry',

    headless: false
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});