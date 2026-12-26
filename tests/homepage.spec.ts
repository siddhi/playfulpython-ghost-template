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
  await expect(page.locator('.review-brand p')).toHaveText('Exploring AI with Python');
  await expect(page.locator('.review-brand img')).toHaveJSProperty('naturalWidth', 128);
  await expect(page.locator('.review-name')).toHaveCSS('font-family', /Libre Baskerville/);
  await expect(page.locator('.review-brand p')).toHaveCSS('font-family', /Source Sans 3/);
  await expect(page.locator('.review-byline')).toHaveCount(0);
  const { scrollWidth, clientWidth } = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
  }));
  expect(scrollWidth).toBeLessThanOrEqual(clientWidth);
});

test('Sunday Review columns follow the viewport without scripts', async ({ browser }, testInfo) => {
  const viewport = testInfo.project.use.viewport!;
  const context = await browser.newContext({ javaScriptEnabled: false, viewport });
  try {
    const page = await context.newPage();
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await expect(page.locator('main h1')).toHaveCount(1);
    await expect(page.locator('.review-stories')).toHaveCSS('display', 'grid');
    const archive = page.locator('#archive li a');
    const count = await archive.count();
    if (await page.locator('#archive a[href*="/page/"]').count()) expect(count).toBe(12);
    expect(count).toBeLessThanOrEqual(12);
    if (count) {
      const columns = viewport.width >= 1024 ? 3 : viewport.width >= 600 ? 2 : 1;
      const lefts = await archive.evaluateAll(links => links.map(link => link.getBoundingClientRect().left));
      expect(new Set(lefts).size).toBe(Math.min(columns, count));
    }
    for (const selector of ['.review-stories > *', '.review-courses > article', '.review-topics > section']) {
      const boxes = await page.locator(selector).evaluateAll(items =>
        items.map(item => item.getBoundingClientRect().toJSON())
      );
      if (boxes.length < 2) continue;
      const [first, second] = boxes;
      if (viewport.width < 768) {
        expect(second.top).toBeGreaterThanOrEqual(first.bottom);
      } else {
        expect(second.top).toBeCloseTo(first.top);
        expect(second.left).toBeGreaterThanOrEqual(first.right);
      }
    }
  } finally {
    await context.close();
  }
});

test('homepage respects saved scheme and follows system changes', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  for (const scheme of ['light', 'dark', 'system']) {
    await page.goto('/?color-scheme=' + scheme, { waitUntil: 'domcontentloaded' });
    const review = page.locator('.sunday-review');
    const light = 'rgb(252, 248, 239)';
    await expect(review).toHaveCSS('background-color', scheme === 'light' ? light : 'rgb(27, 21, 18)');
    if (scheme === 'system') {
      await page.emulateMedia({ colorScheme: 'light' });
      await expect(review).toHaveCSS('background-color', light);
    }
    expect(await page.evaluate(() => sessionStorage.getItem('color-scheme'))).toBe(scheme);
  }
});

test('navigation switches between full links and a keyboard-accessible mobile menu', async ({ page, viewport }) => {

  await page.goto('/', { waitUntil: 'domcontentloaded' });
  const toggle = page.locator('.review-toggle');
  const menu = page.locator('#review-menu');
  await expect(page.locator('.review-nav a[href$="#newsletter"]')).toHaveCount(0);
  await expect(page.locator('#newsletter')).toBeVisible();
  if (viewport && viewport.width >= 768) {
    await expect(toggle).toBeHidden();
    await expect(menu.locator('a').first()).toBeVisible();
    return;
  }
  await expect(toggle).toBeVisible();
  await expect(menu).toBeHidden();
  await expect(page.locator('.review-nav a[href="/courses/"]')).toBeVisible();
  await toggle.focus();
  await page.keyboard.press('Enter');
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Tab');
  await expect(menu.locator('a').first()).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(menu).toBeHidden();
  await expect(toggle).toBeFocused();
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
});

test('homepage shows up to five stories per topic without repeating stories', async ({ request }) => {
  const response = await request.get('/');
  expect(response.status()).toBe(200);
  const html = await response.text();
  expect(html).not.toContain('PRIVATE_FIXTURE_');
  const main = html.split('<main id="site-main">')[1].split('</main>')[0];
  const stories = Array.from(main.matchAll(/<(?:h1|h3)><a href="([^"]+)"/g), match => match[1]);
  const topics = main.split('class="review-width review-topics">')[1].split('</div>')[0];
  const sections = topics.split('<section>').slice(1);
  expect(sections).toHaveLength(2);
  for (const section of sections) {
    const links = Array.from(section.split('</h2>')[1].matchAll(/<a href="([^"]+)"/g), match => match[1]);
    expect(links.length).toBeLessThanOrEqual(5);
    stories.push(...links);
  }
  expect(new Set(stories).size).toBe(stories.length);
});
