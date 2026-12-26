import { expect, test } from '@playwright/test';

// Opt in on the local Ghost installation. Exercise its real Portal bundle with
// browser-only member responses. Never deliver mail or make a billing change.
if (process.env.GHOST_TEST_PORTAL === '1') {
  test('Sunday Review Portal screens follow the live color scheme', async ({ page, baseURL }, info) => {
    test.setTimeout(180_000);
    expect(new URL(baseURL!).origin).toBe('http://localhost:2368');
    await page.emulateMedia({ reducedMotion: 'reduce' });
    let reader = false;
    let offers = false;
    let subscribed = false;
    let failMail = false;
    let bundle: Buffer | undefined;
    const subscription = {
      id: 'sample', status: 'active', current_period_end: '2030-01-01T00:00:00Z',
      tier: { id: 'sample', name: 'Lab' },
      plan: { interval: 'month', currency: 'USD', amount: 500 },
      price: { interval: 'month', currency: 'usd', amount: 500, product: { product_id: 'sample' } },
    };
    await page.route('**/*', async route => {
      const request = route.request();
      const url = new URL(request.url());
      if (url.pathname === '/members/api/send-magic-link/') {
        return route.fulfill(failMail
          ? { status: 500, json: { errors: [{ message: 'Test delivery failure' }] } }
          : { status: 201, json: {} });
      }
      if (request.method() !== 'GET') return route.abort();
      if (url.pathname.endsWith('/portal.min.js')) {
        bundle ??= await (await route.fetch()).body();
        return route.fulfill({ body: bundle, contentType: 'application/javascript',
          headers: { 'access-control-allow-origin': '*' } });
      }
      if (url.origin !== new URL(baseURL!).origin) return route.abort();
      if (offers && url.pathname.endsWith('/content/settings/')) {
        const response = await route.fetch();
        const data = await response.json();
        Object.assign(data.settings, { paid_members_enabled: true, portal_plans: ['monthly', 'yearly', 'free'] });
        return route.fulfill({ response, json: data });
      }
      if (reader && url.pathname === '/members/api/member/') {
        return route.fulfill({ json: {
          name: 'Test Reader', email: 'reader@example.com', uuid: '123',
          status: subscribed ? 'paid' : 'free', paid: subscribed,
          subscriptions: subscribed ? [subscription] : [],
          newsletters: [{ id: 'example', name: 'Playful Python' }], avatar_image: null,
        } });
      }
      return route.continue();
    });

    const frame = page.frameLocator('iframe[title="portal-popup"]');
    const panel = frame.locator('.gh-portal-popup-container');
    async function check(name: string) {
      await expect(panel).toBeVisible();
      for (const scheme of ['light', 'dark']) {
        await page.evaluate(value => { document.documentElement.dataset.colorScheme = value; }, scheme);
        const paper = scheme === 'dark' ? /rgb\((27, 21, 18|37, 29, 25)\)/ : /rgb\((252, 248, 239|250, 241, 223)\)/;
        await expect(panel).toHaveCSS('background-color', paper);
        await expect(frame.locator('link[data-review-portal]')).toHaveCount(1);
        await frame.locator('body').evaluate(el => el.ownerDocument.fonts.ready.then(() => true));
        expect(await panel.evaluate(el => el.scrollWidth - el.clientWidth), name).toBeLessThanOrEqual(1);
        await page.screenshot({ path: info.outputPath(name.replaceAll('/', '-') + '-' + scheme + '.png') });
      }
    }
    for (const mode of [
      'signin', 'signup', 'guest:account', 'signin-page:account', 'account', 'account/profile',
      'account/newsletters', 'account/newsletters/help', 'account/newsletters/disabled', 'account/plans',
      'support', 'support/error', 'support/success', 'share', 'recommendations',
      'offers:signup', 'offers:account/plans', 'paid:account', 'paid:account/plans', 'offers:gift',
    ]) {
      const slug = mode.split(':').pop()!;
      offers = mode.startsWith('offers:') || mode.startsWith('paid:');
      subscribed = mode.startsWith('paid:');
      reader = slug.startsWith('account') && !mode.startsWith('guest:') && !mode.startsWith('signin-page:');
      const path = mode.startsWith('signin-page:') ? '/signin/' : '/';
      await page.goto(path + '?test=' + mode + '#/portal/' + slug, { waitUntil: 'domcontentloaded' });
      const name = mode.replace(':', '-');
      await check(name);
      if (slug === 'account') {
        if (reader) await expect(panel).toContainText('reader@example.com');
        else await expect(panel.locator('input[type=email]')).toBeVisible();
      }
      if (mode === 'paid:account') await expect(panel).toContainText('Billing info');
      if (mode === 'paid:account/plans') {
        await panel.getByText('Cancel subscription', { exact: true }).click();
        await expect(panel).toContainText('Confirm cancellation');
        await check('cancel-confirmation');
      }
      if (mode === 'share') {
        await panel.getByLabel('More options').click();
        await expect(panel.locator('.gh-portal-share-more-menu')).toBeVisible();
        await check('share-menu');
      }
      if (mode === 'signin' || mode === 'signup' || slug === 'gift') {
        for (const input of await panel.locator('input:visible').all()) {
          await input.fill(await input.getAttribute('type') === 'email' ? 'reader@example.com' : 'Test Reader');
        }
        const action = panel.locator('.gh-portal-btn-primary:visible').first();
        if (mode === 'signin') {
          failMail = true;
          await action.click();
          await expect(action).toHaveText('Retry');
          await check('signin-error');
          const dismiss = frame.locator('.gh-portal-notification-closebutton');
          if (await dismiss.isVisible()) await dismiss.click();
          failMail = false;
        }
        await action.click();
        if (slug === 'gift') {
          await expect(panel).toContainText('Recipient');
          await check('gift-delivery');
          await panel.locator('.gh-portal-datepicker-toggle').click();
          await expect(frame.locator('.gh-portal-datepicker-popover')).toBeVisible();
          await check('gift-date');
          continue;
        }
        if (mode === 'signup') {
          await expect(panel).toContainText('Choose your newsletters');
          await check('newsletter-selection');
          await panel.getByRole('button', { name: 'Continue' }).click();
        }
        await expect(panel).toContainText('Now check your email');
        await check(name + '-confirmation');
      }
    }
  });
}
