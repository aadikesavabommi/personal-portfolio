import { defineConfig, devices } from '@playwright/test'

export default defineConfig({

  // Test directory
  testDir: './tests',

  // Execution settings
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : 2,

  timeout: 30000,

  expect: {
    timeout: 10000,
  },

  // Test Reports
  reporter: [
    ['list'],
    ['html', { open: 'never' }],
  ],

  // Common Browser Settings
  use: {
    baseURL: 'http://127.0.0.1:4173',

    headless: true,

    screenshot: 'only-on-failure',

    video: 'retain-on-failure',

    trace: 'retain-on-failure',

    actionTimeout: 15000,

    navigationTimeout: 30000,

    serviceWorkers: 'block',
  },

  // Cross-Browser and Mobile Testing
  projects: [

    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
      },
    },

    {
      name: 'firefox',
      use: {
        ...devices['Desktop Firefox'],
      },
    },

    {
      name: 'webkit',
      use: {
        ...devices['Desktop Safari'],
      },
    },

    {
      name: 'mobile-chrome',
      use: {
        ...devices['Pixel 7'],
      },
    },

    {
      name: 'mobile-safari',
      use: {
        ...devices['iPhone 13'],
      },
    },

  ],

  // Automatically Build and Start Portfolio
  webServer: {
    command: 'npm run build && npm run preview -- --host 127.0.0.1 --port 4173 --strictPort',

    url: 'http://127.0.0.1:4173',

    reuseExistingServer: false,

    timeout: 120000,
  },

})