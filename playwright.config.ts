import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  use: {
    baseURL: process.env.GHOST_URL || 'http://localhost:2368',
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  projects: [320, 390, 768, 1024, 1440].map(width => ({
    name: `chromium-${width}`,
    use: { browserName: 'chromium' as const, viewport: { width, height: 900 } },
  })),
});
