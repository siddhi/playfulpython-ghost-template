import { expect, test } from '@playwright/test';
import { existsSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';

// Resolve private draft URLs locally. Never send preview tokens to another site.
function preview(slug: string) {
  const file = '../../../content/data/ghost-local.db';
  if (!existsSync(file)) return;
  const db = new DatabaseSync(file, { readOnly: true });
  try {
    const row = db.prepare("SELECT uuid FROM posts WHERE slug=? AND type='page' AND status='draft'").get(slug);
    if (row) return '/p/' + row.uuid + '/';
    if (slug === 'workshop-preview-coding' && db.prepare(
      "SELECT 1 FROM posts WHERE slug='ai-enhanced-coding' AND status='published' AND custom_template='custom-course'"
    ).get()) return '/ai-enhanced-coding/';
  } finally {
    db.close();
  }
}

test.describe('optional workshop sections', () => {
  test.use({ javaScriptEnabled: false });
  test('only heading-only feedback, inclusions and reading disappear', async ({ page, baseURL }) => {
    test.skip(baseURL !== 'http://localhost:2368', 'Local drafts only');
    const url = preview('workshop-preview-agents') ?? preview('workshop-preview-coding');
    test.skip(!url, 'Install local course drafts first');
    await page.goto(url!, { waitUntil: 'domcontentloaded' });
    const sections = page.locator('.course-layout > .course-optional');
    await expect(sections.locator('h2')).toHaveText([/feedback/i, /included/i, /taste/i]);
    for (const section of await sections.all()) {
      await expect(section).toBeVisible();
      await section.evaluate(el => el.replaceChildren(el.querySelector('h2')!));
      await expect(section).toBeHidden();
    }
    await expect(page.locator('#instructor')).toBeVisible();
    await expect(page.locator('#faqs')).toBeVisible();
    await sections.nth(1).evaluate(el => {
      const item = document.createElement('p');
      item.textContent = 'Workshop materials';
      el.append(item);
    });
    await expect(sections.nth(1)).toBeVisible();
    await expect(sections.first()).toBeHidden();
    await expect(sections.last()).toBeHidden();
  });
});

for (const [course, days, groups, modules, questions] of [
  ['coding', '2 days', 6, 8, 9],
  ['agents', '1 day', 2, 2, 2],
] as const) {
  for (const scripts of [true, false]) {
    test.describe(`${course} with scripts ${scripts}`, () => {
      test.use({ javaScriptEnabled: scripts });
      test('course structure, links and disclosures', async ({ page, baseURL }) => {
        test.setTimeout(60000);
        test.skip(baseURL !== 'http://localhost:2368', 'Local drafts only');
        const url = preview('workshop-preview-' + course);
        test.skip(!url, 'Install local course drafts first');
        await page.goto(url!, { waitUntil: 'domcontentloaded' });
        const article = page.locator('.course-layout');
        await expect(page.locator('h1')).toHaveCount(1);
        await expect(article.locator('aside')).toContainText(days);
        if (course === 'coding') {
          await expect(article.locator('aside')).toContainText('Per batch of up to 20 participants');
          await expect(article.locator('#faqs')).toContainText('Your organisation supplies the licences');
        }
        if (page.viewportSize()!.width >= 992) {
          await page.evaluate(() => scrollTo(0, 1400));
          await expect.poll(async () => (await article.locator('aside').boundingBox())!.y).toBe(16);
        }
        await expect(article.locator('#outcomes ol > li')).toHaveCount(groups);
        const outcomes = article.locator('#outcomes ol');
        await expect(outcomes.locator(':scope > li > ul')).toHaveCount(groups);
        if (url!.startsWith('/p/')) {
          await expect(outcomes.locator(':scope > li > strong')).toHaveCount(groups);
        }
        const columns = await outcomes.evaluate(el => getComputedStyle(el).gridTemplateColumns.split(' ').length);
        expect(columns).toBe(page.viewportSize()!.width >= 704 ? 2 : 1);
        await expect(article.locator(':scope > section > h2, #outcomes h2')).toHaveText([
          /maintain|allowed/, /learn/i, 'Learn by doing', 'Workshop agenda', /right for your team/,
          /Learn with Siddharta/, 'Participant feedback', /included/, /taste/, /Frequently/, /Bring/,
        ]);
        for (const id of ['overview','outcomes','curriculum','instructor','faqs']) {
          await expect(article.locator('#' + id)).toHaveCount(1);
          await expect(article.locator(`nav a[href="#${id}"]`)).toHaveCount(1);
        }
        await expect(article.locator('a[href="mailto:train@playfulpython.com"]')).toHaveCount(3);
        await expect(article.locator('.kg-bookmark-container')).toHaveCount(3);
        for (const link of await article.locator('.kg-bookmark-container, a[href="/courses/"]').all()) {
          const href = new URL((await link.getAttribute('href'))!, baseURL);
          expect(href.origin).toBe(baseURL);
          expect((await page.request.get(href.href)).ok()).toBeTruthy();
        }
        for (const [id, count] of [['curriculum', modules], ['faqs', questions]] as const) {
          const cards = article.locator('#' + id + ' .kg-toggle-card');
          await expect(cards).toHaveCount(count);
          if (scripts) {
            for (const card of [cards.first(), cards.last()]) {
              const button = card.locator('button');
              await button.focus();
              await button.press('Enter');
              await expect(button).toHaveAttribute('aria-expanded', 'true');
            }
          }
          for (const card of [cards.first(), cards.last()]) {
            await expect(card.locator('.kg-toggle-content')).toBeVisible();
            await expect(card.locator('.kg-toggle-content')).toHaveCSS('opacity', '1');
          }
        }
        expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
      });
    });
  }
}
