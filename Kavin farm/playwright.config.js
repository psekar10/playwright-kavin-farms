// CMMT 1 - Scope test discovery and reports to Kavin Farms.
const { defineConfig } = require('@playwright/test');
const { origin } = require('./test-data/urls');

module.exports = defineConfig({
  testDir: './tests',
  outputDir: './reports/test-results',
  fullyParallel: true,
  workers: 2,
  retries: process.env.CI ? 1 : 0,
  timeout: 90_000,
  expect: { timeout: 10_000 },

  // CMMT 2 - Keep failure evidence for diagnosis while discarding passing recordings.
  use: {
    baseURL: origin,
    actionTimeout: 20_000,
    navigationTimeout: 20_000,
    screenshot: 'only-on-failure',
    video: { mode: 'retain-on-failure', size: { width: 640, height: 360 } },
    // CMMT 3 - The video covers screen changes, so skip duplicate trace screenshots.
    trace: { mode: 'retain-on-failure', screenshots: false },
  },
  reporter: [['list'], ['html', { outputFolder: './reports/html-report', open: 'never' }]],

  // CMMT 4 - Run general tests once and select only the matching browser for each layout.
  projects: [
    { name: 'chromium', use: { browserName: 'chromium' }, grepInvert: /@firefox|@webkit/ },
    { name: 'firefox', use: { browserName: 'firefox' }, grep: /@firefox/ },
    { name: 'webkit', use: { browserName: 'webkit' }, grep: /@webkit/ },
  ],
});
