// @ts-check
import { defineConfig, devices } from '@playwright/test';



function getTimestamp() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  const hour = String(now.getHours()).padStart(2, '0');
  const minute = String(now.getMinutes()).padStart(2, '0');
  const second = String(now.getSeconds()).padStart(2, '0');
  return `${year}-${month}-${day}_${hour}-${minute}-${second}`;
}

const TIMESTAMP = getTimestamp();



export default defineConfig({

  testDir: './tests',
  /* Fail the build on CI if you accidentally left test.only in source code */
  forbidOnly: !!process.env.CI,

  /* Retry policy */
  retries: process.env.CI ? 2 : 1,   // 2 retries on CI, 1 locally

  /* Workers: let Playwright auto-detect based on cores */
  workers: process.env.CI ? 2 : undefined,

  /* Reporters */
  reporter: [
    ['html', { outputFolder: `reports/html-report/${TIMESTAMP}` }],  
    ['line']
  ],

  /* Shared settings */
  use: {
    baseURL: process.env.BASE_URL ?? 'https://opensource-demo.orangehrmlive.com',
    headless: true,                          // run in headless unless overridden
    screenshot: 'only-on-failure',           // save screenshots only on failure
    video: 'retain-on-failure',              // save videos only on failure
    trace: 'on-first-retry',                 // collect trace if retry happens
    actionTimeout: 0,                        // no limit on each action
    launchOptions: {
      slowMo: process.env.SLOWMO ? 500 : 0   // optional slow motion if SLOWMO=1
    }
  },

  /* Browsers to test against */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },
    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },
  ],

  /* Optional: run dev server before tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});