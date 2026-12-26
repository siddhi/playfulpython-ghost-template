import { expect, test } from '@playwright/test';

test.use({ javaScriptEnabled: false });

for (const path of ['/missing-review-test/', '/missing-review-test/nested/']) {
  test('404 recovery without scripts at ' + path, async ({ page, baseURL }) => {
    const ready = { waitUntil: 'domcontentloaded' } as const;
    const response = await page.goto(path, ready);
    expect(response?.status()).toBe(404);
    expect(response?.request().redirectedFrom()).toBeNull();
    await expect(page).toHaveURL(path);
    expect(await response!.text()).not.toMatch(/Theme errors|errorDetails|error-view__stack|PRIVATE_FIXTURE_|\bat \S+ \([^)]*\.js:\d+:\d+\)/);
    await expect(page).toHaveTitle(/Page not found/);
    await expect(page.locator('header .review-nav')).toBeVisible();
    await expect(page.locator('footer[data-footer]')).toBeVisible();
    await expect(page.locator('main')).toHaveId('site-main');
    await expect(page.locator('main .review-label')).toHaveText('404');
    await expect(page.locator('h1')).toHaveText('Page not found');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);

    await page.keyboard.press('Tab');
    await expect(page.locator('.review-skip')).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page.locator('main')).toBeFocused();
    const main = page.locator('main');
    const home = main.getByRole('link', { name: 'Back to home' });
    const archive = main.getByRole('link', { name: 'Browse the archive' });
    for (const link of [home, archive]) {
      await page.keyboard.press('Tab');
      await expect(link).toBeFocused();
      await expect(link).toHaveCSS('outline-style', 'solid');
      expect((await link.boundingBox())!.height).toBeGreaterThanOrEqual(44);
    }
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(new URL('/#archive', baseURL).href);
    await expect(page.locator('#archive')).toBeAttached();
    await page.goto(path, ready);
    await home.click();
    await expect(page).toHaveURL('/');
    await expect(page.locator('main')).toBeVisible();
  });
}
