import { expect, test } from '@playwright/test';

test('feature image precedes the headline at normal and enlarged text sizes', async ({ page }) => {
  await page.goto('/rag-evaluation/', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('.review-cover img')).toBeVisible();
  await page.evaluate(() => document.fonts.ready);
  for (const size of [100, 200]) {
    for (const background of ['white', 'black', 'repeating-linear-gradient(45deg, black 0 4px, white 4px 8px)']) {
      const layout = await page.evaluate(({ size, background }) => {
        document.querySelector<HTMLElement>('.review-cover img')!.style.background = background;
        document.documentElement.style.fontSize = size + '%';
        const cover = document.querySelector('.review-cover')!;
        const title = document.querySelector('h1')!;
        return {
          gap: title.getBoundingClientRect().top - cover.getBoundingClientRect().bottom,
          overflow: document.documentElement.scrollWidth - innerWidth,
        };
      }, { size, background });
      expect(layout.gap).toBeGreaterThan(0);
      expect(layout.overflow).toBeLessThanOrEqual(0);
    }
  }
});

test('no image leaves the title first and links work without scripts', async ({ browser }, info) => {
  const page = await browser.newPage({ javaScriptEnabled: false, viewport: info.project.use.viewport });
  await page.goto('/retrieval-checks/', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('.review-article > h1:first-child')).toBeVisible();
  await expect(page.locator('.review-prose[data-content]')).toContainText(/\S/);
  for (const selector of ['.review-meta a:first-child', '.review-article > .review-label', '.review-next a']) {
    const href = await page.locator(selector).first().getAttribute('href');
    expect(href).not.toBe('/retrieval-checks/');
    expect((await page.request.get(href!)).ok()).toBeTruthy();
  }
  await page.close();
});

test('technical post supports share and keyboard copy', async ({ page }) => {
  await page.goto('/reviewing-ai-code/', { waitUntil: 'domcontentloaded' });
  const share = page.locator('a[href="#share"]');
  await share.click();
  await expect(page.locator('#share-dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(share).toBeFocused();
  const button = page.locator('.review-copy').first();
  await page.evaluate(() => Object.defineProperty(navigator, 'clipboard', {
    configurable: true, value: { writeText: async (text: string) => { document.body.dataset.result = text; } },
  }));
  await button.press('Enter');
  await expect(button).toHaveText('Copied!');
  expect(await page.locator('body').getAttribute('data-result')).toEqual(await page.locator('pre').first().textContent());
  await page.evaluate(() => Object.defineProperty(navigator, 'clipboard', { value: undefined }));
  await button.press('Enter');
  await expect(button).toContainText('Copy failed');
});

test('anonymous response preserves the paywall without a competing signup', async ({ page }) => {
  const response = await page.goto('/python-lab-pretty-print-python-list/', { waitUntil: 'domcontentloaded' });
  expect(await response!.text()).not.toContain('PRIVATE_FIXTURE_');
  await expect(page.locator('[data-content] .gh-post-upgrade-cta')).toHaveCount(1);
  await expect(page.locator('#newsletter, a[href="#comments"], .review-credits')).toHaveCount(0);
});

test('contents and technical cards fit the reading column in dark mode', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/reviewing-ai-code/', { waitUntil: 'domcontentloaded' });
  const menu = page.locator('.review-toggle');
  if (await menu.isVisible()) await menu.click();
  const scheme = page.getByRole('switch', { name: 'Dark mode' });
  await scheme.press('Space');
  await expect(scheme).toBeChecked();
  await expect(page.locator('html')).toHaveAttribute('data-color-scheme', 'dark');
  // Simulate optional editor cards without changing shared Ghost data.
  await page.locator('.review-prose').evaluate(body => {
    body.insertAdjacentHTML('beforeend', '<h3>Results</h3><table><tr><td>Values</td></tr></table><figure class="kg-image-card kg-width-wide"></figure><figure class="kg-image-card kg-width-full"></figure>');
    body.querySelector('td')!.style.minWidth = '1200px';
    body.querySelectorAll('figure').forEach(figure => figure.append(document.querySelector('.review-cover img')!.cloneNode()));
    document.querySelector('table-of-contents')!.replaceWith(document.createElement('table-of-contents'));
  });
  const links = page.locator('table-of-contents a');
  await expect(links).toHaveCount(2);
  await links.last().click();
  await expect(links.last()).toHaveAttribute('data-active', 'true');
  expect(await page.locator('.review-prose table').evaluate(t => t.scrollWidth > t.clientWidth)).toBe(true);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test('one workshop follows the contents on desktop and the prose on small screens', async ({ page }) => {
  await page.goto('/reviewing-ai-code/', { waitUntil: 'domcontentloaded' });
  const workshop = page.locator('.review-workshop:visible');
  await expect(workshop).toHaveCount(1);
  await expect(workshop).toHaveAccessibleName(/Explore workshop$/);
  await expect(page.locator('.review-workshop[href$="/intro-agentic/"] .review-workshop-excerpt'))
    .toHaveText('Build an agent that selects and calls tools.');
  const contents = await page.locator('table-of-contents').boundingBox();
  const prose = await page.locator('.review-prose').boundingBox();
  const card = await workshop.boundingBox();
  if (page.viewportSize()!.width >= 1120) {
    expect(contents!.x).toBeGreaterThan(prose!.x + prose!.width);
    expect(card!.y).toBeGreaterThanOrEqual(contents!.y + contents!.height);
    await expect(page.locator('.review-rail')).toHaveCSS('position', 'sticky');
  } else {
    expect(card!.y).toBeGreaterThanOrEqual(prose!.y + prose!.height);
  }
  await page.locator('.review-prose').evaluate(body => body.insertAdjacentHTML('beforeend', '<figure class="kg-width-wide"></figure>'));
  await expect(page.locator('.review-rail')).toHaveCSS('display', 'contents');
});
