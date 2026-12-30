import { expect, test } from '@playwright/test';

test('static pages share navigation and omit post controls', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const path of ['/about/', '/courses/']) {
    const response = await page.goto(path, { waitUntil: 'domcontentloaded' });
    expect(response?.status()).toBe(200);
    await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', page.url());
    await expect(page.locator('main')).toHaveCount(1);
    await expect(page.locator('main h1')).toHaveCount(1);
    await expect(page.locator(path === '/courses/' ? 'main.catalog' : 'article')).toHaveCount(1);
    if (path === '/about/') await expect(page.locator('.review-page [data-content]')).toHaveCount(1);
    await expect(page.locator('.review-meta,.review-credits,.review-next,#comments,.review-cover')).toHaveCount(0);
    await expect(page.locator('.review-nav [aria-current]')).toHaveAttribute('href', path);
    await page.keyboard.press('Tab');
    await expect(page.locator('.review-skip')).toBeFocused();
    await expect(page.locator('.review-skip')).toHaveCSS('outline-style', 'solid');
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/#site-main$/);
    const menu = page.locator('.review-toggle');
    if (page.viewportSize()!.width < 768) {
      await menu.click();
      await expect(page.locator('[data-ghost-search]')).toBeVisible();
    }
    await page.evaluate(() => document.fonts.ready);
    const smallTargets = await page.locator('header a, header button, footer a, footer button')
      .evaluateAll(elements => elements.filter(el => {
        const { width, height } = el.getBoundingClientRect();
        return width && height && Math.min(width, height) < 44;
      }).map(el => el.outerHTML));
    expect(smallTargets).toEqual([]);
    if (page.viewportSize()!.width < 768) {
      await page.keyboard.press('Escape');
      await expect(menu).toBeFocused();
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
});

test.describe('server-rendered pages', () => {
  test.use({ javaScriptEnabled: false });
  test('all local catalog destinations work without scripts', async ({ page }) => {
    await page.goto('/courses/', { waitUntil: 'domcontentloaded' });
    const paths = await page.locator('a[data-workshop]').evaluateAll(links =>
      [...new Set(links.map(a => new URL((a as HTMLAnchorElement).href))
        .filter(url => url.origin === location.origin).map(url => url.pathname))]);
    expect(paths.length).toBeGreaterThan(0);
    await expect(page.locator('#pathways:visible, a[href="#pathways"]:visible')).toHaveCount(0);
    for (const path of paths) {
      const response = await page.goto(path, { waitUntil: 'domcontentloaded' });
      expect(response?.status()).toBe(200);
      expect(await response!.text()).not.toContain('PRIVATE_FIXTURE_');
      await expect(page.locator('main h1')).toHaveCount(1);
      await expect(page.locator('article a[href="/courses/"]')).toBeVisible();
      if (await page.locator('.review-page').count()) {
        await expect(page.locator('article > .review-cover + h1')).toHaveCount(path.includes('deep-dive') ? 0 : 1);
        await expect(page.locator('.review-page')).toHaveCSS('overflow-wrap', 'anywhere');
      }
      await page.evaluate(() => document.fonts.ready);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    }
  });

  // Optional local variants are provisioned before the read-only viewport runs.
  if (process.env.GHOST_WIDE_PAGE) {
    test('wide page with editor heading', async ({ page }) => {
      await page.goto(process.env.GHOST_WIDE_PAGE!, { waitUntil: 'domcontentloaded' });
      await expect(page.locator('.review-page-wide [data-content] h1')).toHaveCount(1);
      await expect(page.locator('article > :is(h1,.review-cover,.review-deck)')).toHaveCount(0);
    });
  }
  if (process.env.GHOST_LOCKED_PAGE) {
    test('locked page with private marker', async ({ page }) => {
      const response = await page.goto(process.env.GHOST_LOCKED_PAGE!, { waitUntil: 'domcontentloaded' });
      expect(await response!.text()).not.toContain('PRIVATE_FIXTURE_');
      await expect(page.locator('[data-content] .gh-post-upgrade-cta')).toBeVisible();
      await expect(page.locator('.review-page')).toHaveCSS('overflow-wrap', 'anywhere');
      await page.evaluate(() => document.fonts.ready);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    });
  }
});

test('page cards and enlarged text fit both column widths', async ({ page }) => {
  await page.goto('/about/', { waitUntil: 'domcontentloaded' });
  await page.locator('[data-content]').evaluate(body => {
    body.insertAdjacentHTML('beforeend', `<h2 id="examples">Examples</h2><ul><li><a href="#examples">Examples</a></li></ul>
      <figure class="kg-image-card kg-width-wide">Wide</figure><figure class="kg-width-full">Full</figure>
      <figure class="kg-bookmark-card"><a class="kg-bookmark-container" href="/"><div class="kg-bookmark-content">Home</div></a></figure>
      <div class="kg-button-card"><a class="kg-btn" href="/">Home</a></div>
      <figure class="kg-gallery-card"><div class="kg-gallery-container">Gallery</div></figure>
      <iframe title="Example" width="1200"></iframe><pre>${'x'.repeat(160)}</pre>
      <table><tr><td style="min-width:1400px">Wide cell</td></tr></table>`);
  });
  for (const wide of [false, true]) {
    for (const size of [100, 200]) {
      const overflow = await page.evaluate(({ wide, size }) => {
        document.querySelector('.review-page')!.classList.toggle('review-page-wide', wide);
        document.documentElement.style.fontSize = size + '%';
        return document.documentElement.scrollWidth - innerWidth;
      }, { wide, size });
      expect(overflow).toBeLessThanOrEqual(0);
    }
  }
});
