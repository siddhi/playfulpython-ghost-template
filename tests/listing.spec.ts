import { expect, test } from '@playwright/test';

const entries = '[data-posts] > article h2 a';
const home = '.review-stories h1 a, .review-digest h3 a, .review-topics section > a, #archive li a';
const ready = { waitUntil: 'domcontentloaded' } as const;

test('listing landmarks, metadata, navigation and access', async ({ page, request }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const [path, title] of [
    ['/tag/python/', 'Python'], ['/tag/ai/', 'AI'], ['/tag/python-lab/', 'python-lab'],
    ['/author/siddharta/', 'Siddharta Govindaraj'], ['/page/2/', 'Archive'],
  ]) {
    const response = await page.goto(path, ready);
    expect(response?.status()).toBe(200);
    expect(await response!.text()).not.toMatch(/PRIVATE_FIXTURE_|#homepage-course|#table-of-content/);
    await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', page.url());
    await expect(page.locator('main')).toHaveCount(1);
    await expect(page.locator('h1')).toHaveText(title, { ignoreCase: true });
    await expect(page.locator('.review-nav .review-action')).toHaveAttribute('href', /^\/#(newsletter|archive)$/);
    const current = page.locator('.review-nav [aria-current]');
    if (['Python', 'AI'].includes(title)) await expect(current).toHaveAttribute('href', path);
    else await expect(current).toHaveCount(0);
    await page.keyboard.press('Tab');
    await expect(page.locator('.review-skip')).toBeFocused();
    await expect(page.locator('.review-skip')).toHaveCSS('outline-style', 'solid');
    if (page.viewportSize()!.width < 768) {
      await page.locator('.review-toggle').click();
      await expect(page.locator('[data-ghost-search]')).toBeVisible();
      await page.keyboard.press('Escape');
      await expect(page.locator('.review-toggle')).toBeFocused();
    }
    const count = await page.locator(entries).count();
    expect(count).toBeGreaterThan(0);
    await expect(page.locator('article time[datetime]')).toHaveCount(count);
    if (title === 'Archive') await expect(page.getByText('Members only').first()).toBeVisible();
    if (title === 'AI') await expect(page.locator('.listing-pages')).toHaveCount(0);
    if (title === 'Python') await expect(page.locator('.listing-meta a[href="/tag/python/"]')).toHaveCount(0);
    if (path.startsWith('/author')) await expect(page.locator('.listing-authors a[href="/author/siddharta/"]')).toHaveCount(0);
    const post = await request.get((await page.locator(entries).first().getAttribute('href'))!);
    expect(post.status()).toBe(200);
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
});

test.describe('ordinary pagination', () => {
  test.use({ javaScriptEnabled: false });
  for (const base of ['/', '/tag/python/', '/author/siddharta/']) {
    test('walk ' + base, async ({ page }) => {
      const full = page.viewportSize()!.width === 1024;
      test.setTimeout(120000);
      await page.goto(base, ready);
      const urls: string[] = [];
      const identity = await page.locator('h1').innerText();
      let number = 1;
      while (true) {
        const first = base === '/' && number === 1;
        expect(new URL(page.url()).pathname).toBe(number === 1 ? base : base + 'page/' + number + '/');
        if (!first) {
          await expect(page.locator('h1')).toHaveText(base === '/' ? 'Archive' : identity);
          await expect(page.locator('.listing-intro .review-label')).toContainText('Page ' + number + ' of');
          await expect(page.getByRole('link', { name: /Newer posts/ })).toHaveCount(number === 1 ? 0 : 1);
        }
        const links = await page.locator(first ? home : entries).evaluateAll(nodes => nodes.map(a => (a as HTMLAnchorElement).pathname));
        urls.push(...links);
        const older = page.getByRole('link', { name: /Older posts/ });
        if (!await older.count() || (!full && number === 2)) break;
        expect(links.length).toBe(12);
        await older.click();
        number++;
      }
      expect(new Set(urls).size).toBe(urls.length);
      if (full) expect(urls.length).toBe(({ '/': 110, '/tag/python/': 67, '/author/siddharta/': 105 })[base]);
      while (number-- > 1) await page.getByRole('link', { name: /Newer posts/ }).click();
      expect(new URL(page.url()).pathname).toBe(base);
      if (base === '/') expect(new URL(page.url()).hash).toBe('#archive');
    });
  }
});

for (const path of ['/page/2/', '/tag/python/page/2/', '/author/siddharta/page/2/']) {
  test('only native pagination on ' + path, async ({ page }) => {
    await page.goto(path, ready);
    const nav = page.getByRole('navigation', { name: 'Post navigation' });
    await page.locator('[data-footer]').scrollIntoViewIfNeeded();
    await expect(nav.locator('button, [role="button"]')).toHaveCount(0);
    await expect(nav.getByRole('link')).toHaveCount(2);
    await expect(page.locator(entries)).toHaveCount(12);
    await nav.getByRole('link', { name: /Older posts.*Page 3/ }).click();
    await expect(page).toHaveURL(new URL(path.replace('/2/', '/3/'), page.url()).href);
    await nav.getByRole('link', { name: /Newer posts.*Page 2/ }).click();
    await expect(page).toHaveURL(new URL(path, page.url()).href);
    await page.goBack(ready);
    await expect(page.locator('.listing-intro .review-label')).toContainText('Page 3 of');
  });
}
