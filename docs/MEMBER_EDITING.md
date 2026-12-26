# Publishing sign-in and membership pages

## Set up the pages

In Ghost Admin, create a public page for each of **Sign In**, **Sign Up** and **Membership**. In each page’s settings choose the matching custom template, then publish. Keep one published page per template. Any permalink works. A members-only sign-in page would lock readers out.

My Account opens Ghost Portal at `#/portal/account`. The theme styles the popup and follows the site color scheme. Use the Membership template for a separate plan comparison.

## Verify Portal styling after Ghost updates

Ghost owns the screens and form behavior. The [Portal integration](../assets/js/review-portal.ts) loads the [Sunday Review stylesheet](../assets/css/portal.css) inside Ghost’s same-origin popup, notification and trigger frames. After a Portal upgrade, check the frame titles and CSS selectors if any screen loses its styling. External payment pages keep their provider’s design.

Run the [Portal browser checks](../tests/portal.spec.ts) against the local Ghost site with the published sign-in page, open registration, two newsletters and sample paid tier. The tests use Ghost’s installed Portal UI, simulate reader and plan data, intercept email submissions and block other non-GET requests. Each viewport saves light and dark screenshots under `test-results/`.

```powershell
$env:GHOST_TEST_PORTAL = '1'
try { npm test -- tests/portal.spec.ts --workers=3 } finally { Remove-Item Env:GHOST_TEST_PORTAL }
```

## Edit page content

Use the page title for the main heading. Keep the introduction short and start body headings at H2. Sign-in and registration show the body before the fields. Membership shows the custom excerpt above the plans and the body below them. Use the body for common questions or cancellation information. Leave forms and prices out of the editor.

A feature image appears below the main action. Add alt text and optional credit in Ghost. Without a page image, the two forms use the publication cover when available. Membership works without artwork.

## Connect navigation

- Turn on **Use custom auth pages** in the theme settings to use the published pages for sign-in and free registration. Republish after changing a page’s template. Check each link in a signed-out browser.
- Turning the setting off keeps the pages at their URLs and routes authentication links through Portal. If just one template is unpublished, the corresponding link falls back to Portal. Remove any manual navigation links to unpublished pages.
- Add the published membership URL to **Secondary navigation** to put it in the Sunday Review footer. The header’s Subscribe action leads to the homepage newsletter. Closed registration directs readers to the archive.
- Keep Portal configured for account details, newsletter preferences, checkout, billing and sign-out. Ghost’s own restricted-content prompts can open Portal directly.

## Configure access and offers

Choose who can register in Ghost’s membership settings. Invite-only registration still allows existing readers to sign in. With membership disabled, the pages offer public reading.

Set the homepage newsletter theme setting to the exact name of an active newsletter. Free registration offers that list as an optional, unchecked choice. A missing match leaves the form without an opt-in. Readers can change subscriptions in Portal after confirmation. Signing in alone does not change subscriptions.

Manage tier names, descriptions, benefits, public visibility, trials, currencies and prices in Ghost. Enable the intended monthly and yearly intervals in Portal. Check payment configuration before offering paid tiers. A plan with only one enabled rate always shows its own period. Plans with both rates follow the interval selector. Ghost handles trial eligibility and payment. Paid members manage changes through their account.

## Check before publishing links

1. In a private window, follow Sign In, Sign up and Membership. Check that page titles, artwork, prices and link destinations match Ghost. Repeat with the mobile menu open.
2. Verify a free reader sees My Account and the correct newsletter preferences. Check restricted articles before and after sign-out. Verify a paid reader’s current interval and cancellation status using a test account.
3. For local testing, isolate mail in a local catcher before submitting. Use only test billing. Never include confirmation URLs, credentials or session files in screenshots or commits.
4. Run `npm run build` and `npm test`. The default suite includes simulated member states. For the additional read-only browser checks, use an open, free-only test site. Set `$env:GHOST_MEMBER_PAGES='/signin/,/subscribe/,/membership/'` to the actual paths in sign-in, sign-up and membership order, then run `npm test -- tests/member.spec.ts`. Clear the variable afterward with `Remove-Item Env:GHOST_MEMBER_PAGES`.

With both custom pages enabled, signed-out visitors opening the old `#/portal/signin` and `#/portal/signup` bookmarks on the sign-in page reach the corresponding themed forms. To test these routes, set `$env:GHOST_AUTH_PAGES="/signin/,/subscribe/"` using the published paths and run `npm test -- tests/member.spec.ts`.
