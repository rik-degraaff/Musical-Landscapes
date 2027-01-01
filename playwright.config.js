import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  testIgnore: ['**/production/**','**/pwa/**'],
  outputDir: 'test-results/development',
  forbidOnly: Boolean(process.env.CI),
  timeout: 90000,
  expect: { timeout: 7000 },
  fullyParallel: false,
  // Each test owns a browser context; keep files serial internally while allowing
  // two independent suites to overlap their audio/animation observation windows.
  workers: 2,
  // Shared CI machines stall the audio clock now and then. A test that passes on its
  // second try is still reported as flaky, and failures are named on the public run page.
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['list'],['github']] : 'list',
  use: { baseURL: 'http://127.0.0.1:5173', screenshot: 'only-on-failure', trace: 'retain-on-failure' },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } } },
    // The scene geometry suite supplies its own nine viewports. Run that matrix
    // once; native touch/reachability is covered by the other scene suites.
    { name: 'phone', testIgnore: ['**/production/**', '**/pwa/**', '**/scene-composition.spec.js'], use: { ...devices['Pixel 7'], viewport: { width: 393, height: 851 } } },
    { name: 'phone-landscape', testIgnore: ['**/production/**', '**/pwa/**', '**/scene-composition.spec.js'], use: { ...devices['Pixel 7'], viewport: { width: 780, height: 284 } } },
  ],
  webServer: { command: 'npm run dev:full -- --host 127.0.0.1 --port 5173 --strictPort', url: 'http://127.0.0.1:5173', reuseExistingServer: false },
});
