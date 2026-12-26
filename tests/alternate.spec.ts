import { test, expect } from '@playwright/test';

// The local fixture runner changes cases only between Playwright runs.
const urls: Record<string,string> = JSON.parse(process.env.POST_URLS || '{}');
const mode = process.env.POST_CASE;
for (const [variant,url] of Object.entries(urls)) {
  test(variant, async ({page}, info) => {
    const response = await page.goto(url,{waitUntil:'domcontentloaded'});
    expect(response?.status()).toBe(200);
    const article = page.locator('.review-article');
    await expect(page.locator('[data-post-layout]')).toHaveAttribute('data-post-layout',variant);
    await expect(page.locator('.review-nav')).toHaveCount(1);
    await expect(page.locator('footer')).toBeVisible();
    await expect(article.locator('.review-meta time')).toBeVisible();
    await expect(article.locator('[data-content]')).toHaveCount(1);
    await expect(article.locator('h1')).toHaveCount(1);
    if (mode === 'authorized') {
      expect(await response!.text()).toContain('PRIVATE_FIXTURE_BODY');
      await expect(article.locator('.gh-post-upgrade-cta')).toHaveCount(0);
    }
    if (mode === 'locked') {
      expect(await response!.text()).not.toMatch(/PRIVATE_FIXTURE_|protected-example\.mp4/);
      await expect(article.locator('.gh-post-upgrade-cta')).toBeVisible();
      await expect(article.locator('[data-content]')).toContainText('Preview');
      await expect(page.locator('.review-player,.review-credits,#newsletter,#comments')).toHaveCount(0);
      return;
    }
    await expect(article.locator('.review-credits')).toBeVisible();
    expect(await article.locator('a[href="#comments"]').count()).toBe(await article.locator('#comments').count());
    await expect(page.locator('#newsletter')).toHaveCount(1);
    const cover = article.locator('.review-cover');
    const hasCover = !['missing','hidden'].includes(mode!) && !['video','no-image'].includes(variant);
    await expect(cover).toHaveCount(hasCover ? 1 : 0);
    if (mode === 'hidden') await expect(article.locator('[data-content] h1')).toHaveText('Editor heading');
    if (mode === 'missing') await expect(article.locator('.review-split')).toHaveCount(0);
    if (mode === 'normal') {
      await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content',/retrieval.svg/);
      if (variant === 'centered') await expect(article.locator('h1')).toHaveCSS('text-align','center');
      if (hasCover) {
        await expect(cover.locator('figcaption')).toHaveText('Cover caption');
        const image = (await cover.boundingBox())!;
        const title = (await article.locator('h1').boundingBox())!;
        if (variant === 'inline-image') {
          if (page.viewportSize()!.width >= 1024) expect(image.x).toBeGreaterThan(title.x + title.width);
          else expect(image.y).toBeGreaterThan(title.y + title.height);
        } else {
          expect(title.y).toBeGreaterThan(image.y + image.height);
          if (variant === 'classic' && page.viewportSize()!.width >= 1024) expect(image.width).toBeGreaterThan(title.width);
        }
      }
    }
    if (variant === 'video') {
      const promoted = ['normal','single','authorized'].includes(mode!);
      await expect(article.locator('.review-player > figure')).toHaveCount(promoted ? 1 : 0);
      await expect(article.locator('figure')).toHaveCount(mode === 'missing' ? 0 : mode === 'single' ? 1 : 2);
      if (mode === 'normal') {
        await expect(article.locator('.review-player figcaption')).toHaveText('Example caption');
        await expect(article.locator('[data-content] video[controls]')).toBeVisible();
      }
      if (mode === 'single') {
        const player = article.locator('.review-player video[controls]');
        await expect(player).toBeVisible();
        // Exercise the native player without depending on a third-party host.
        await player.evaluate(async (video: HTMLVideoElement) => {
          const canvas = document.createElement('canvas');
          const stream = canvas.captureStream(10);
          video.muted = true;
          video.srcObject = stream;
          canvas.getContext('2d')!.fillRect(0, 0, 100, 100);
          await video.play();
        });
        await expect(player).toHaveJSProperty('paused', false);
      }
    }
    if (mode !== 'normal') return;
    for (const selector of ['pre','table']) {
      expect(await article.locator(selector).evaluate(el => el.scrollWidth > el.clientWidth)).toBe(true);
    }
    await page.screenshot({path:'playwright-report/alternate-after/'+variant+'-'+info.project.name+'.png',fullPage:true});
    for (const size of [100,200]) {
      await page.evaluate(size => document.documentElement.style.fontSize = size+'%', size);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
    }
    await article.locator('a[href="#share"]').press('Enter');
    await expect(page.locator('#share-dialog')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(article.locator('a[href="#share"]')).toBeFocused();
  });
}
if (mode === 'normal') {
  test.describe('without scripts', () => {
    test.use({javaScriptEnabled:false});
    for (const [variant,url] of Object.entries(urls)) {
      test(variant, async ({page}) => {
        await page.goto(url,{waitUntil:'domcontentloaded'});
        await expect(page.locator('article [data-content]')).toContainText('Opening paragraph');
        await expect(page.locator('article [data-content] figure')).toHaveCount(2);
        await expect(page.locator('.review-meta a').first()).toHaveAttribute('href',/.+/);
      });
    }
  });
}
