import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 30_000,
  retries: 0,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: 'http://localhost:8080',
    trace: 'on-first-retry',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
 webServer: {
  command: 'npm run dev',
  cwd: '..',
  url: 'http://localhost:8080',
  reuseExistingServer: !process.env.CI,   // ← clave: false en CI
  timeout: 120_000,
  env: {
    DATABASE_URL: process.env.DATABASE_URL,
    BETTER_AUTH_SECRET: process.env.BETTER_AUTH_SECRET,
    BETTER_AUTH_URL: process.env.BETTER_AUTH_URL || 'http://localhost:8080',
    VITE_AUTH_ENABLED: process.env.VITE_AUTH_ENABLED || 'true',
  },
},
});