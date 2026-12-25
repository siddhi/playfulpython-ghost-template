import { expect, test } from '@playwright/test';

test('homepage serves the theme and fits the viewport', async ({ page }) => {
  const response = await page.goto('./', { waitUntil: 'domcontentloaded' });
  expect(response?.status()).toBe(200);
  await expect(page).toHaveTitle(/\S/);
  await expect(page.getByRole('main')).toBeVisible();
  await expect.poll(() => page.evaluate(() =>
    Array.from(document.styleSheets).some(sheet => sheet.href?.includes('/assets/build/style.css'))
  )).toBe(true);

  await page.evaluate(() => document.fonts.ready);
  const { scrollWidth, clientWidth } = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
  }));
  expect(scrollWidth).toBeLessThanOrEqual(clientWidth);
});
