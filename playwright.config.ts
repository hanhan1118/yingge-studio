import { defineConfig } from '@playwright/test'

const baseURL = 'http://127.0.0.1:4173/'
export default defineConfig({
  testDir: 'tests',
  testMatch: '**/*.spec.ts',
  timeout: 120_000,
  expect: { timeout: 30_000 },
  workers: 1,
  use: {
    baseURL,
    locale: 'zh-CN',
    viewport: { width: 1300, height: 838 },
    launchOptions: {
      executablePath: process.env.CHROMIUM,
      args: [
        '--use-fake-device-for-media-stream',
        '--use-fake-ui-for-media-stream',
        '--enable-unsafe-swiftshader',
        '--use-angle=swiftshader',
      ],
    },
  },
  webServer: { command: 'node scripts/server.mjs', env: { PORT: '4173' }, url: baseURL },
})
