import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';

// Load .env for local dev — in CI secrets are injected via GitHub Actions
dotenv.config({ path: path.resolve(__dirname, '.env') });

const isCI = !!process.env.CI;
const browserlessTests = ['api/api.spec.ts', 'db/**'];

export default defineConfig({
  testDir: './tests',

  // Global setup & teardown
  globalSetup: './global-setup.ts',
  globalTeardown: './global-teardown.ts',

  // Global test timeout
  timeout: 60000,

  // Global assertion timeout
  expect: {
    timeout: 15000
  },

  // Tests are isolated (own accounts, own carts), so they run in parallel
  fullyParallel: true,
  // Kept low: the shared practice site returns "queue full"/520 errors under load
  workers: 2,

  // Fail CI build if test.only is accidentally left in
  forbidOnly: isCI,

  // Retry once in CI — avoid excessive retries hiding real failures
  retries: isCI ? 1 : 0,

  // Reporters
  reporter: isCI
    ? [
        ['github'],              // CI annotations
        ['html', { outputFolder: 'playwright-report', open: 'never' }],
        ['junit', { outputFile: 'test-results/junit-report.xml' }],
        ['json', { outputFile: 'test-results/results.json' }],
        ['./ai/aiReporter.ts']
      ]
    : [
        ['html', { outputFolder: 'playwright-report', open: 'never' }],
        ['list'],
        ['json', { outputFile: 'test-results/results.json' }],
        ['./ai/aiReporter.ts']
      ],

  use: {
    baseURL: 'https://www.automationexercise.com',

    // Headless by default; use `npm run test:headed` to watch the browser
    headless: true,

    // Timeouts
    navigationTimeout: 60000,
    actionTimeout: 15000,

    // Artifacts on failure
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },

  projects: [
    // API + DB tests need no browser — run them once, not per browser
    {
      name: 'api-db',
      testMatch: ['api/api.spec.ts', 'db/**/*.spec.ts'],
    },
    // Full UI regression on Chromium
    {
      name: 'chromium',
      testIgnore: browserlessTests,
      use: { ...devices['Desktop Chrome'] },
    },
    // Cross-browser and mobile: smoke tests only, never destructive ones
    {
      name: 'firefox',
      testIgnore: browserlessTests,
      grep: /@smoke/,
      grepInvert: /@destructive/,
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      testIgnore: browserlessTests,
      grep: /@smoke/,
      grepInvert: /@destructive/,
      use: { ...devices['Desktop Safari'] },
    },
    {
      name: 'mobile-chrome',
      testIgnore: browserlessTests,
      grep: /@smoke/,
      grepInvert: /@destructive/,
      use: { ...devices['Pixel 7'] },
    },
  ],
});