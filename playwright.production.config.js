import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './e2e/production',
  outputDir: 'test-results/production',
  forbidOnly: Boolean(process.env.CI),
  timeout: 90000,
  expect: { timeout: 10000 },
  fullyParallel: false,
  workers: 1,
  // As in playwright.config.js: retry a stalled CI machine once, and name failures on the run page.
  retries: process.env.CI ? 1 : 0,
  reporter: [
    ['list'],
    ...(process.env.CI ? [['github']] : []),
    ['json', { outputFile: 'test-results/production/results.json' }],
  ],
  use: {
    baseURL: 'http://127.0.0.1:4173',
    serviceWorkers: 'allow',
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'production-desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } } },
    { name: 'production-compact-touch', use: { ...devices['Pixel 7'], viewport: { width: 780, height: 284 } } },
  ],
  webServer: {
    command: 'npm run preview -- --mode production-test --host 127.0.0.1 --port 4173 --strictPort',
    url: 'http://127.0.0.1:4173',
    reuseExistingServer: false,
  },
});
