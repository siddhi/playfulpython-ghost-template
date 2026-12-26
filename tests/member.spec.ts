import { expect, test } from '@playwright/test';
import { readFileSync, readdirSync } from 'node:fs';
import Handlebars from 'handlebars';

// Render the real partials with a small Ghost context. No member or Stripe
// credentials, database writes or network requests are needed for variations.
const hbs = Handlebars.create();
for (const file of readdirSync('partials').filter(name => name.endsWith('.hbs'))) {
  hbs.registerPartial(file.slice(0, -4), readFileSync('partials/' + file, 'utf8'));
}
hbs.registerPartial('review-header', '');
hbs.registerPartial('review-footer', '');
hbs.registerHelper('post', function (options) { return options.fn(this.post); });
hbs.registerHelper('foreach', hbs.helpers.each);
hbs.registerHelper('img_url', value => value);
hbs.registerHelper('match', function (a, b, ...args) {
  const options = args.pop();
  return (b === '!=' ? a !== args[0] : a === b) ? options.fn(this) : options.inverse(this);
});
hbs.registerHelper('t', (text, { hash }) => text.replace(/{(\w+)}/g, (_, key) => hash[key]));
hbs.registerHelper('price', (amount, { hash }) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: hash.currency }).format(amount / 100));
hbs.registerHelper('get', function (resource, options) {
  const { pages, tiers, newsletters } = options.data;
  if (resource === 'pages') {
    const url = pages[options.hash.filter];
    return options.fn({}, { blockParams: [url ? [{ url }] : []] });
  }
  return options.fn({ newsletters, tiers: options.hash.filter === 'type:free'
    ? tiers.filter(tier => tier.type === 'free' && tier.visibility === 'public') : tiers });
});

const free = { name: 'Reader', type: 'free', visibility: 'public' };
const paid = { id: 'lab', name: 'Lab', type: 'paid', visibility: 'public',
  currency: 'USD', monthly_price: 500, yearly_price: 4900, trial_days: 7 };
const render = hbs.compile('{{> "review-member" mode=mode}}');
function view(mode: string, overrides = {}, post = {}) {
  return render({ mode, post: { title: 'Reader membership', url: '/join/', access: true, ...post } }, { data: {
    site: { members_enabled: true, members_signup_access: 'all', paid_members_enabled: true,
      portal_plans: ['yearly', 'monthly'] },
    custom: { use_custom_auth_pages: true, homepage_newsletter: 'Sunday' },
    pages: { 'custom_template:custom-sign-in': '/login/' },
    newsletters: [{ name: 'Sunday' }, { name: 'Other' }], tiers: [free, paid], ...overrides,
  } });
}

test('member routes, registration settings and newsletter consent', async ({ page }) => {
  await page.setContent(view('signup'));
  await expect(page.getByLabel('Name')).toHaveAttribute('autocomplete', 'name');
  await expect(page.getByLabel('Email address')).toHaveAttribute('autocomplete', 'email');
  await expect(page.getByRole('checkbox')).not.toBeChecked();
  await expect(page.getByRole('checkbox')).toHaveValue('Sunday');
  await expect(page.getByRole('link', { name: 'Sign in' })).toHaveAttribute('href', '/login/');
  expect(view('signin')).toContain('href="#/portal/signup"');
  expect(view('signup', { custom: {} })).toContain('href="#/portal/signin"');
  expect(view('signup', { newsletters: [] })).not.toContain('class="member-opt"');
  expect(view('signup', { tiers: [paid] })).not.toContain('data-members-form');
  expect(view('signin', { pages: { 'custom_template:custom-sign-up': '/join/' } })).toContain('href="/join/"');
  const art = view('membership', {}, { feature_image: '/sample.svg', feature_image_alt: 'Python',
    feature_image_caption: 'A sample illustration', content: 'Workshop terms', custom_excerpt: 'Compare plans' });
  expect(art).toContain('alt="Python"');
  expect(art).toContain('<figcaption>A sample illustration</figcaption>');
  expect(art.indexOf('Compare plans')).toBeLessThan(art.indexOf('member-grid'));
  expect(art.indexOf('Workshop terms')).toBeGreaterThan(art.indexOf('member-grid'));
  for (const mode of ['signin', 'signup', 'membership']) {
    const closed = view(mode, { site: { members_enabled: false, members_signup_access: 'none' } });
    expect(closed).toContain('/#archive');
    expect(closed).not.toMatch(/data-members-form|#\/portal/);
    const invite = view(mode, { site: { members_enabled: true, members_signup_access: 'invite' } });
    expect(invite).not.toMatch(/data-members-form="signup"|portal\/signup/);
    expect(invite).toContain(mode === 'signin' ? 'data-members-form="signin"' : '/login/');
    const member = view(mode, { member: { paid: false } });
    expect(member).toContain('#/portal/account');
    expect(member).not.toContain('data-members-form');
  }
});

test('tier visibility, prices, keyboard selection and subscriptions', async ({ page }) => {
  await page.setContent(view('membership', { tiers: [] }));
  await page.addStyleTag({ path: 'assets/build/style.css' });
  const show = async (data: object) => page.evaluate(html => { document.body.innerHTML = html; }, view('membership', data));
  await expect(page.locator('.member-empty')).toBeVisible();
  await show({ tiers: [free, { ...paid, visibility: 'none' }] });
  await expect(page.locator('fieldset')).toBeHidden();
  await expect(page.locator('.member-tier')).toHaveCount(1);
  await show({ tiers: [paid, { ...paid, id: 'solo', name: 'Solo', yearly_price: null },
    { ...paid, id: 'annual', name: 'Annual', monthly_price: null }] });
  const lab = page.locator('.member-tier').first();
  await expect(lab.locator('.member-price:visible')).toHaveText('$5.00 / month');
  await expect(lab.locator('a:visible')).toHaveAttribute('href', '#/portal/signup/lab/monthly');
  await page.getByRole('radio', { name: 'Monthly' }).focus();
  await page.keyboard.press('ArrowRight');
  await expect(lab.locator('.member-price:visible')).toHaveText('$49.00 / year');
  await expect(lab.locator('a:visible')).toHaveAttribute('href', '#/portal/signup/lab/yearly');
  await expect(page.locator('.member-tier a:visible')).toHaveCount(3);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await show({ member: { paid: true, subscriptions: [
    { tier: { id: 'other' }, plan: { interval: 'month' } },
    { tier: { id: 'lab' }, plan: { interval: 'year' }, cancel_at_period_end: true },
  ] } });
  await expect(page.locator('[href*="portal/signup"]')).toHaveCount(0);
  await page.getByRole('radio', { name: 'Yearly' }).check();
  await expect(page.getByText('Current plan')).toBeVisible();
  await expect(page.getByText('Ends after this billing period')).toBeVisible();
  await show({ tiers: [{ ...paid, name: 'Long'.repeat(35), description: 'Detailed plan terms. '.repeat(10) }],
    site: { members_enabled: true, members_signup_access: 'all', paid_members_enabled: true, portal_plans: ['monthly'] } });
  await expect(page.locator('fieldset')).toBeHidden();
  await expect(page.locator('[data-interval=yearly]')).toHaveCount(0);
  await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

if (process.env.GHOST_AUTH_PAGES) {
  test('legacy sign-in bookmarks open themed forms without Portal', async ({ page, baseURL }) => {
    const [signin, signup] = process.env.GHOST_AUTH_PAGES!.split(',');
    for (const [mode, path] of [['signup', signup], ['signin', signin]]) {
      await page.goto(signin + '#/portal/' + mode, { waitUntil: 'commit' });
      await expect(page).toHaveURL(new URL(path, baseURL).href);
      await expect(page.locator(`form[data-members-form="${mode}"]`)).toBeVisible();
      await expect(page.locator('iframe[title="portal-popup"]')).toHaveCount(0);
    }
    await page.locator('main [data-signup-page]').click();
    await expect(page).toHaveURL(new URL(signup, baseURL).href);
    await page.locator('main p a').click();
    await expect(page).toHaveURL(new URL(signin, baseURL).href);
  });
}

if (process.env.GHOST_MEMBER_PAGES) {
  test('member pages still link to public reading without scripts', async ({ browser, baseURL }) => {
    const page = await browser.newPage({ javaScriptEnabled: false, baseURL });
    for (const path of process.env.GHOST_MEMBER_PAGES!.split(',')) {
      await page.goto(path, { waitUntil: 'domcontentloaded' });
      await expect(page.locator('.review-name')).toBeVisible();
      await expect(page.locator('.member-form button')).toBeHidden();
      await page.locator('.review-name').click();
      await expect(page.locator('#archive')).toBeAttached();
    }
    await page.close();
  });
  test('published member pages in Ghost', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', error => {
      // The local site's injected footer calls Prism before its async CDN script loads.
      if (error.message === 'Prism is not defined') {
        test.info().annotations.push({ type: 'Ghost code injection', description: error.message });
      } else {
        errors.push(error.message);
      }
    });
    const paths = process.env.GHOST_MEMBER_PAGES!.split(',');
    expect(paths).toHaveLength(3);
    for (const [i, path] of paths.entries()) {
      const response = await page.goto(path, { waitUntil: 'domcontentloaded' });
      expect(response?.status()).toBe(200);
      expect(await response!.text()).not.toContain('PRIVATE_FIXTURE_');
      await expect(page.locator('main')).toHaveCount(1);
      await expect(page.locator('main h1')).toHaveCount(1);
      await expect(page.locator('.review-nav .review-action')).toHaveAttribute('href', '/#newsletter');
      if (i < 2) {
        const form = page.locator('.member-form');
        await expect(form).toHaveAttribute('data-members-form', i ? 'signup' : 'signin');
        await expect(form.getByLabel('Email address')).toBeVisible();
        await expect(form.locator('[data-content=success] a')).toHaveJSProperty('href', page.url());
        await expect(form.locator('[name]')).toHaveCount(0);
        await form.evaluate(el => el.classList.add('loading'));
        await expect(form.locator('button')).toBeDisabled();
        await form.evaluate(el => el.classList.replace('loading', 'error'));
        await expect(form.getByRole('alert')).toBeVisible();
        await expect(form.locator('button')).toBeEnabled();
      } else {
        await expect(page.locator('.member-tier:visible')).toHaveCount(1);
        await expect(page.locator('fieldset')).toBeHidden();
        // Simulate Portal dismissal without opening a session or checkout.
        await page.evaluate(() => {
          const link = document.createElement('a');
          link.href = '#/portal/account';
          link.id = 'test-account';
          link.textContent = 'My Account';
          link.onclick = event => {
            event.preventDefault();
            event.stopPropagation();
            const popup = document.createElement('iframe');
            popup.title = 'portal-popup';
            document.body.append(popup);
            popup.focus();
            setTimeout(() => popup.remove(), 10);
          };
          document.querySelector('main')!.append(link);
          link.click();
        });
        await expect(page.locator('#test-account')).toBeFocused();
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    }
    expect(errors).toEqual([]);
  });
}
