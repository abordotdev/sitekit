import { defineConfig, devices } from '@playwright/test'
import { SITES } from './tests/e2e/support/sites.mjs'

const CI = Boolean(process.env.CI)

export default defineConfig({
  testDir: './tests/e2e',
  // Explicit, so the node --test unit files in tests/ are never collected.
  testMatch: '**/*.spec.mjs',
  outputDir: './test-results',
  fullyParallel: true,
  forbidOnly: CI,
  retries: CI ? 2 : 0,
  workers: CI ? 2 : undefined,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'off',
    locale: 'pl-PL',
    timezoneId: 'Europe/Warsaw',
  },
  projects: [
    {
      name: 'desktop-chromium',
      use: { ...devices['Desktop Chrome'] },
      grepInvert: /@mobile/,
    },
    {
      name: 'mobile-chromium',
      use: { ...devices['Pixel 7'] },
      grepInvert: /@desktop/,
    },
  ],
  // Builds each client with the production build and serves every build
  // output on its own port (see tests/e2e/support/serve-sites.mjs).
  webServer: {
    command: 'node tests/e2e/support/serve-sites.mjs',
    url: `${SITES.at(-1).baseURL}/`,
    reuseExistingServer: !CI,
    timeout: 300_000,
    stdout: 'pipe',
  },
})
