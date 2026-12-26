# Mascot design revision

The completed items below record earlier releases. Use the [updated design system](DESIGN_SYSTEM.md) for the next visual pass.

- [ ] Update full and compact mastheads with the mascot and subtitle. Remove the top strip.
- [ ] Apply the new typography, lowercase labels, green accents and newsletter and course illustrations.
- [ ] Verify shared templates, font loading, light and dark contrast, mobile layouts and zoom against the design checklist.

# Playful Python 404 page

Migrate [error-404.hbs](../error-404.hbs) to the [Sunday Review design system](DESIGN_SYSTEM.md). Help readers recognize a missing page and find their way back. Keep Ghost routing, redirects, other error responses and member access unchanged.

## 1. Check how Ghost renders missing URLs

- [x] Capture the current response for a missing top-level URL and a nested URL on local Ghost. Record the HTTP status, document title, error fields and available site and member data.
- [x] Check that the helpers and partials used by [the listing layout](../partials/review-listing.hbs) work in the error context. Identify any dependencies on post data or additional queries that could prevent the error page from rendering.

## 2. Build the Sunday Review 404 page

- [x] Replace the legacy `default.hbs` sidebar with `layout.hbs`, the compact `review-header`, one `main#site-main` and `review-footer`. Preserve the skip link, Ghost metadata and member navigation.
- [x] Show the 404 status as a small label, **Page not found** as the only H1 and a short explanation. Use Ghost translation helpers for reader-facing copy. Keep theme diagnostics, stack traces and raw `errorDetails` out of public HTML.
- [x] Keep **Back to home** linked to `{{@site.url}}` and add **Browse the archive** linked to [the homepage archive](DESIGN.md#moving-between-pages) at `/#archive`. Use ordinary links that work from nested URLs without scripts or post queries.
- [x] Scope styles to the 404 view. Replace the oversized number and fixed half-viewport height with the shared paper background, type scale, reading width and content-driven spacing. Let actions wrap and keep decorative arrows hidden from assistive technology.

## 3. Verify and document the migration

- [x] Add read-only Playwright tests for both missing URLs. Assert HTTP 404 at the requested URL, a meaningful title, one H1, the shared landmarks and no public diagnostics. Follow both recovery links with JavaScript disabled and verify the archive target exists.
- [x] Run `npm run build` and `npm test`. Check that a published page still returns 200 and an empty collection still shows its own empty state. Verify signed-out and signed-in navigation where sessions are available.
- [x] Review screenshots at 320, 390, 768, 1024 and 1440px. Check 200% zoom, keyboard order, skip-link destination, visible focus, 44px action targets and overflow against the [accessibility guidance](DESIGN_SYSTEM.md#7-interaction-and-accessibility).
- [x] Record the final 404 behavior in [DESIGN.md](DESIGN.md) and acceptance criteria in [REQUIREMENTS.md](REQUIREMENTS.md). Report automated results, manual checks and unverified cases separately.

**Baseline.** Local Ghost 6.85.1 returned HTTP 404 for both `/missing-review-test/` and `/missing-review-test/nested/`. The original title was Playful Python. Ghost supplied statusCode 404 and message “Page not found”. No error details appeared. The shared header and footer rendered the site title, home URL and signed-out navigation. Only the custom sign-in branch needs a page lookup. Recovery uses no collection data.

**Automated checks.** The production build succeeded and all 120 Playwright cases passed, including ten [404 checks](../tests/error-404.spec.ts). About returned 200. A separate Handlebars render with empty posts and stubbed surrounding partials retained “No posts yet.” and Latest.

**Visual review.** Reviewed all five Chromium widths and a 200% zoom equivalent (720 × 450 CSS pixels at 2× scale). Links stack at 320px and fit side by side at 390px. Checked the mobile menu and signed-out Sign In option.

**Unverified.** No authenticated member session was available. The empty collection check used the template in isolation, not a live empty Ghost route.

# Playful Python alternate post templates

This milestone extends the earlier default-post work to all five custom templates. Follow the [design](DESIGN.md#alternate-post-templates) and [acceptance requirements](REQUIREMENTS.md#alternate-post-templates). Keep the existing template filenames and Ghost assignments.

## 1. Share the default post layout

- [x] Capture a baseline for each template and the default post. Record Ghost title settings, access states, card markup and script selectors.
- [x] Extract the common structure from `post.hbs` into a shared partial with an opening variant. Use `layout.hbs` and the Sunday Review header, main landmark and footer in all six views. Remove legacy sidebar dependencies from these views.
- [x] Share title visibility, topic, excerpt, byline, revision date, share dialog, contents, body, credits, next step, comments and newsletter logic. Preserve access checks, Ghost metadata and scroll controls.
- [x] Scope opening styles to review posts. Reuse the existing image, typography and spacing rules. Keep the default opening unchanged.

## 2. Implement the five openings

- [x] Centered — center the title group below a column-width cover and keep body text left aligned.
- [x] Classic — use a wide cover with a caption above the narrower title and reading column.
- [x] Inline image — pair text and figure at 1024px and above. Stack text first on smaller screens and collapse the empty column when artwork is absent.
- [x] No image — omit the article cover and caption without changing listing images or social metadata.
- [x] Video — replace duplicate content rendering and hiding scripts with a move of the first eligible card from the accessible body. Preserve captions, playback, later embeds and the script-free reading order. Skip promotion for locked posts and hidden title blocks.

## 3. Verify and document

- [x] Add local fixture cases for each template and Playwright assertions for opening order, shared navigation, metadata, title visibility, missing artwork and long titles. Include zero, one and multiple video or embed cards.
- [x] Compare anonymous, authorized and locked responses with the default post. Inspect raw HTML for private markers and protected media URLs. Check preview, membership prompt, comments and newsletter visibility.
- [x] Review screenshots at 320, 390, 768, 1024 and 1440px and check 200% zoom. Verify captions, wrapping, video controls, code and table overflow, keyboard focus and public reading without JavaScript.
- [x] Run `npm run build`, `npm test` and GScan on the packaged theme. Check the default post, homepage, archives, pages, courses and member routes for regressions. Record results and unverified states.
- [x] Update the [editor guide](POST_EDITING.md) with template selection, artwork behavior, title settings and video fallbacks.

### Verification record

- Captured desktop baselines for the six public layouts with the title enabled under `playwright-report/alternate-before/`. The old Video layout duplicated the body and hid the first card with a script. The shared layout now renders one `[data-content]` article body. Only an unlocked Video opening has a `.review-player` destination for the first top-level `.kg-video-card` or `.kg-embed-card`.
- Ghost 6.85.1 supplies the native title visibility flag for pages only. The [editor guide](POST_EDITING.md) documents the optional `#hide-title` post tag. Hidden openings leave cards in their original positions.
- All 210 [preview checks](../tests/fixtures/README.md#alternate-post-previews) passed across six templates and five widths, including script-free reading. Anonymous member-only previews excluded private markers and media URLs. Ghost’s free-member preview returned the protected body. These checks cover comment and newsletter visibility, without signing in, posting comments or sending mail.
- Reviewed captures in `playwright-report/alternate-after/`. At 200% Chromium zoom all six layouts retained menu focus on dismissal and fit the viewport. Enlarged navigation and footer targets after the first zoom review. Verified native video playback with a local stream. Third-party player services were not tested.
- Production build and 110 regression tests passed. GScan found no errors in the packaged theme and reported the existing `limit="all"` warning in `partials/featured-courses.hbs`.

# Playful Python sign-in, sign-up and membership implementation

Apply the [Sunday Review design system](DESIGN_SYSTEM.md) to [Sign in](../custom-sign-in.hbs), [Sign up](../custom-sign-up.hbs) and [Membership](../custom-membership.hbs). Keep Ghost responsible for authentication, access and checkout. Use Portal for account details, newsletter preferences, billing, plan changes and sign-out. Preserve the [newsletter and member access behavior](DESIGN.md#newsletter-and-member-access) on existing routes.

## 1. Map member journeys in local Ghost

- [x] Verify the active theme, installation path and local URL before making changes. Recheck the [recorded baseline](LOCAL_BASELINE.md) with open signup, a free plan and custom authentication pages turned off. Record published template assignments, URLs, navigation, newsletter settings and available tiers.
- [ ] Capture the three current templates using temporary local pages where needed. Trace entry points from desktop and mobile navigation, the newsletter, restricted content, `review-header`, `auth-links` and the legacy footer. Record where each journey lands after confirmation, cancellation or sign-out.
- [x] Prepare guest, free and paid reader cases. Include a member who does not receive the selected newsletter. Identify which cases need isolated mail, test billing or simulated data before running them.

## 2. Share the Sunday Review layout

- [x] Use `layout.hbs`, `review-header` and `review-footer` with a skip link, one main landmark and one H1. Preserve Ghost metadata, injection hooks, search, navigation, font overrides and color settings. Avoid a second signup form in the footer.
- [x] Share the sign-in and sign-up form markup in a partial. Keep the form in a narrow reading column with the editor’s title and introduction. Preserve membership excerpt and body content around the plan comparison. Keep editor content outside forms to avoid nested controls.
- [x] Replace the full-height split screen and membership background overlay with responsive artwork that leaves the primary action easy to find. Check feature image, site cover fallback on auth pages, captions, alt text and the layout without artwork.
- [x] Scope styles under `assets/css/components/` and import them through `assets/css/index.css`. Use the existing paper, ink, vermilion, type and rule styles in both color schemes. Translate new interface copy through `locales/en.json`.

## 3. Route readers according to Ghost settings

- [x] Honor `@custom.use_custom_auth_pages` for sign-in and free registration links, including links between the three pages. Resolve published URLs by template. Fall back independently to `#/portal/signin` or `#/portal/signup` when disabled or missing. Replace the membership page’s JavaScript-only sign-in link.
- [x] Keep Subscribe and Newsletter pointing to `/#newsletter` on these pages when signup is open. Use `/#archive` when closed. Keep the membership comparison reachable through Ghost navigation without assuming a slug.
- [x] Check direct visits as well as navigation. For invite-only sites, keep existing-member sign-in and suppress public registration. When membership is disabled, remove unavailable actions and offer public reading. Prevent closed signup through free or paid calls to action.
- [x] For signed-in readers, replace redundant forms and guest prompts with My Account and a route back to reading. Verify Portal preferences, billing where available, sign-out and return focus after Portal closes.

## 4. Complete passwordless sign-in and registration

- [x] Preserve Ghost’s `data-members-form` modes, email binding, signup name binding and confirmation behavior. Give inputs unique IDs, matching visible labels, appropriate autocomplete and clear required-field instructions. Keep sign-in email-only.
- [x] Explain what registration includes. Check Ghost’s newsletter defaults and honor the [newsletter selection rules](REQUIREMENTS.md#4-newsletter-behavior) for any opt-in. Handle missing or inactive selections without silently subscribing readers to every list.
- [x] Show distinct pending, check-your-email and recoverable error messages inline. Announce updates, prevent duplicate submissions while busy, preserve input after errors and allow correction and retry without reloading. Scope any shared logic in `assets/js/review-signup.ts` so the homepage keeps working.
- [x] Cover invalid input, an existing account, a failed request and an expired or reused link. Provide a path to request another link. If scripts fail, explain how to proceed and prevent native form submission from putting personal details in the URL.

## 5. Make membership plans accurate and actionable

- [x] Render eligible Ghost tiers, descriptions, benefits, trial terms and currency-formatted prices from site data. Remove the arbitrary ten-tier limit and dependency on a second tier for free pricing. Check free-only, paid-only, mixed and empty results. Offer a useful fallback when plans cannot load.
- [x] Show the interval selector only when useful. Use keyboard-accessible grouped radios with visible focus. Keep each displayed price, billing period and Portal action in sync. Handle monthly-only and yearly-only plans without blank cards or unavailable checkout links.
- [ ] Route free registration to the configured signup destination and paid selections to the matching Ghost tier and interval. Give each action an accessible name identifying the plan. Verify trial eligibility, checkout cancellation and recovery from unavailable checkout.
- [x] Replace the inline subscription loop that redeclares variables for multiple subscriptions. Match current tier and billing interval against actual Ghost data. Mark current plans clearly, prevent duplicate purchases and send existing subscribers to Portal for changes. Check free, active, cancelling and multiple subscriptions.

## 6. Verify and document the member experience

- [x] Add read-only Playwright coverage at 320, 390, 768, 1024 and 1440px. Check page landmarks, form labels, routing fallbacks, reader states, interval switching, price/action agreement, overflow and console errors. Run settings and account changes serially and restore the local baseline.
- [x] Use a verified local mail catcher for sign-in, signup, confirmation, retry and sign-out. Confirm the resulting account, newsletter choice and access to restricted content. Check anonymous HTML for `PRIVATE_FIXTURE_` leaks before login and after logout. Use test billing only. Keep credentials, session files and magic links out of Git.
- [ ] Review light and dark screenshots at all five widths with long copy, missing images and varied plan counts. Check keyboard and screen reader operation, 2px focus outlines with 3px offset, 44px controls, contrast, reduced motion, 200% zoom and public navigation without JavaScript.
- [x] Run `npm run build`, `npm test` and packaged GScan. Recheck homepage and article newsletter flows, locked posts and pages, archive, tag, author, courses and legacy templates. Record automated results, manual checks, simulations and unverified cases separately.
- [x] Document how editors publish and link the three templates, switch between custom pages and Portal, configure tiers and newsletter choices, and verify guest and member views. Include the fallback when a page is unpublished.

### Membership verification record

**Portal follow-up.** Removed the separate Account template and account redirects. The empty local Account page is now a draft. Both `/#/portal/account` and `/signin/#/portal/account` open Ghost Portal. The custom Sign In and Sign Up pages remain enabled. The [Portal test](../tests/portal.spec.ts) checks 28 screen states in light and dark across all five widths, including signed-out entry, sign-in failure and retry, signup newsletter selection, confirmations, free and paid account views, profile, email preferences and help, plans, cancellation confirmation, gifts, sharing, recommendations and support responses. The suite passed 120 tests with the Portal and custom authentication checks enabled. Reader sessions, email responses and paid availability were simulated for these UI checks. No live transaction, cancellation or external checkout was performed. See the [editor guide](MEMBER_EDITING.md#verify-portal-styling-after-ghost-updates) for repeatable checks.

**Setup.** Ghost 6.85.1 at http://localhost:2368/ in D:\Projects\playfulpython served the active Playful Python theme. All 14 pages used the default template. Custom authentication was off, registration was open and Portal offered Free. The separate paid tier had a monthly price but was unavailable through Portal. The active newsletters were Playful Python and Python Monthly. The theme selected Playful Python. Primary navigation linked Home, About and Courses. Secondary navigation linked Terms of Service and Privacy Policy.

**Isolation and restoration.** Used a temporary SQLite copy at the same local installation and URL. Assigned Sign In to /signin/, Sign Up to /subscribe/ and Membership to /account/ and enabled custom links. Captured the old and new pages. Replaced external delivery in the test process with a verified loopback SMTP catcher. Removed the temporary database and captured mail, restarted the original service and checked the original page assignments, homepage, Portal links and Admin response. Follow the [editor guide](MEMBER_EDITING.md) to enable the templates.

**Automated.** Production build succeeded. All 120 Playwright checks passed across 320, 390, 768, 1024 and 1440px with the optional three-page configuration. Tests include script-free public navigation, form state and focus, earlier newsletter and access checks, courses and listings. Packaged Ghost 6 GScan reported only the existing featured-courses limit="all" warning. An intermittent Prism error comes from the site's injected footer calling the asynchronously loaded CDN library. The browser test annotates that specific error and fails for other page exceptions. Site code injection was left unchanged.

**Browser and mail.** Reviewed 30 light and dark captures. Checked keyboard navigation, accessibility snapshots, required fields, focus, touch targets, reduced motion and enlarged text. The missing imported cover now collapses when scripts run. Tested invalid addresses, blocked Portal, simulated request failure and retry, actual signup and sign-in confirmations, existing reader registration and reused links. Ghost controlled link validity and rate limiting. Confirmation and sign-out returned to the homepage. Only Playful Python was selected at registration. Existing registration with an empty selection preserved the previous subscription. A separately opted-out test reader saw preferences without a latest issue. Portal opened preferences and returned focus to My Account after Escape. Checked the free current plan, sign-out, protected article and page markers, and a temporary legacy contact page.

**Simulations and remaining checks.** [Member tests](../tests/member.spec.ts) render the theme partials with guest, free and paid contexts, open, invite-only and disabled access, missing custom pages, optional artwork, long plan text, empty and mixed tiers, single and dual rates, trials and multiple subscriptions including cancellation at period end. The local site has no test billing configuration. Complete the unchecked journeys with test checkout, trial eligibility, cancellation and recovery from checkout failure. No payment was attempted. Screen reader audio, actual browser zoom at 200% and a full set of varied-plan screenshots remain unverified. The enlarged-text checks used 200% root type size.

# Playful Python tag, author and archive implementation

Apply the [Sunday Review design system](DESIGN_SYSTEM.md) to `tag.hbs`, `author.hbs` and `index.hbs`. Keep Ghost’s existing routes, collection order, page size and member access. The homepage remains the first page of the root collection. Leave the separate tags and authors directories, topic hubs and other custom templates outside this milestone.

## 1. Establish the listing baseline

- [x] Compare the [local baseline](LOCAL_BASELINE.md) with current Ghost data. Capture `/tag/python/`, `/tag/ai/`, `/author/siddharta/`, `/#archive` and `/page/2/`. Record the first, middle and last page URLs, ordered post URLs and totals for each collection where available.
- [x] Trace `partials/loop.hbs`, `post-card`, `tags-filters-list`, `pagination` and `assets/js/pagination.ts`. Identify other consumers before changing shared markup. Record how the current hidden next links, infinite scroll and Load More behave with scripts enabled and disabled.

## 2. Build a shared Sunday Review listing

- [x] Use `layout.hbs`, `review-header` and `review-footer` on all three templates. Preserve Ghost metadata, canonical URLs, code injection and color settings. Provide a skip link, one main landmark and one H1. Check search, mobile navigation, member controls and the homepage newsletter or archive destination.
- [x] Build a reusable list partial over the native `posts` context. Render one entry per post in Ghost’s order with a linked H2, publication date, public topic and author links where useful. Omit redundant labels on filtered views. Provide a useful empty state and a route back to recent writing.
- [x] Use editor-supplied excerpts and optional responsive artwork. Handle long titles, missing fields and multiple authors. Make restricted entries identifiable and link to the original post. Verify anonymous HTML contains no protected text or internal tag names.
- [x] Scope listing styles to these routes. Use the editorial type scale, paper colors, rules and responsive gutters. Keep entries easy to scan at 320px and align them with the masthead on desktop. Add new interface strings to `locales/en.json`.

## 3. Implement tag and author views

- [x] In `tag.hbs`, render the current tag name, optional description and feature image from Ghost. Verify Python and AI navigation states and links from homepage topic sections. Check a third tag without dedicated navigation.
- [x] Honor `@custom.tags_filters_list_enabled` on tag and index views. Mark the active tag, keep public tag links keyboard-accessible without scripts and check long labels, many tags and the disabled setting.
- [x] In `author.hbs`, render the author name, optional portrait, bio, website and social links. Reuse `author-social-links` with accessible names and 44px targets. Check sparse profiles, long biographies and links from the masthead and post bylines.
- [x] Verify that later pages retain the correct tag or author identity and show only matching posts, including posts with multiple tags or co-authors. Keep page numbers distinguishable in accessible navigation.

## 4. Connect the chronological archive

- [x] Give `index.hbs` an archive heading and current page indicator. Preserve the existing split between the homepage’s curated sections and `partials/review-archive.hbs`. Follow Older posts from `/#archive` to `/page/2/` and provide a return link to `/#archive` from page two.
- [x] Compare the combined first-page links and subsequent index pages against the native collection. Count each post URL once across the archive, including featured and restricted entries. Check newest-first ordering on paginated views and verify equal timestamps by URL at page boundaries.

## 5. Make pagination work with and without JavaScript

- [x] Render visible, descriptive newer and older links in a labeled navigation landmark using Ghost’s pagination context and `page_url`. Keep links within the current collection. Omit unavailable directions on first, last and single pages. Remove the hidden pagination wrappers on tag and author views.
- [x] Use only Newer posts and Older posts on archive, tag and author pages. Remove automatic loading, the Load More control and the infinite-scroll dependency.
- [x] Verify ordinary links navigate within the collection, browser Back restores the previous page, and the footer is reachable without loading more posts.

## 6. Verify the milestone

- [x] Add read-only Playwright coverage for all three templates at 320, 390, 768, 1024 and 1440px. Check headings, navigation states, collection membership, access markers, working links and horizontal overflow. Run temporary content and settings variations separately in local Ghost and restore the baseline.
- [x] With JavaScript disabled, follow visible links through every page of the local root, Python and author collections. Verify URL coverage, direct entry to later pages and navigation back to page one. Repeat representative paths with scripts enabled.
- [x] Review screenshots at all five widths in light and dark modes. Check missing artwork, long metadata, 200% browser zoom, keyboard order, visible focus, control sizes, contrast, reduced motion and accessible page numbers on pagination links.
- [x] Run `npm run build`, `npm test` and GScan on the packaged theme. Compare the homepage, individual posts, static pages, courses and custom directories with their baselines. Record automated results, manual checks and outstanding issues separately.

### Listing verification record

**Baseline.** Ghost 6.85.1 served the active Playful Python theme with 12 posts per page. Ordered URLs and original screenshots are local in `playwright-report/list-before/` (see `data.json`). Each middle and last URL below uses the same collection as its first page.

| Collection | First | Middle | Last | Posts |
| --- | --- | --- | --- | ---: |
| Archive | `/#archive` | `/page/5/` | `/page/10/` | 110 |
| Python | `/tag/python/` | `/tag/python/page/3/` | `/tag/python/page/6/` | 67 |
| AI | `/tag/ai/` | — | Same | 4 |
| Siddharta | `/author/siddharta/` | `/author/siddharta/page/5/` | `/author/siddharta/page/9/` | 105 |
| Python Lab | `/tag/python-lab/` | — | Same | 2 |

**Implementation.** The old hidden next links supported automatic scrolling on tag and author pages. Only the index exposed a script-free fallback and a scripted Load More control. All three now offer only ordinary links so the footer stays reachable. Calling `review-pagination` directly with the native pagination object prevents intermittent fallback to Ghost’s default markup during concurrent development requests. Custom directories still use `loop` and `post-card`. The sidebar also uses `post-card`.

**Automated.** Production build and 100 Playwright tests passed. Packaged GScan found no errors and one existing warning for `limit="all"` in `featured-courses.hbs`. Compared every ordered listing against the captured URLs, checked anonymous access labels and private markers, and compared root coverage and dates with published database rows. The 12 homepage stories and 98 later entries cover all 110 URLs once, including the timestamp tie at the page 7 boundary. The full script-free walks run at 1024px. The other widths check round trips. Scripted tests check both directions, accessible page numbers, footer access and browser Back on all three collections.

**Browser review.** Reviewed light and dark captures at all five widths in `playwright-report/list-after/`. At 200% Chromium zoom all three routes fit a 625px viewport. Checked focus, reduced motion, search, guest sign-in link, newsletter destination, bylines and topic links. Pagination and social controls measured at least 44px high. Minimum measured listing contrast was 6.23:1. Temporary local checks covered a co-author, long metadata, artwork, a sparse profile, an empty list and 38 keyboard-accessible filter links. Forced the enabled filter branch in the template and verified the default disabled setting. Restored the templates and local data. Home, post, About, Courses and workshop checks passed. Local Ghost has no published directory routes. Both directory templates rendered their original cards when temporarily assigned to a local page.

**Limits.** Verified the accessibility tree without listening to a screen reader. No live member login was used. Some imported image URLs return missing files. Scripted listings remove failed images, while script-free browsers may show broken placeholders. The traversal totals in `tests/listing.spec.ts` refer to this local dataset.

# Playful Python static page implementation

This proposed milestone extends the [Sunday Review design](DESIGN_SYSTEM.md) to default and wide Ghost pages, including About, the editor-maintained Courses catalog and workshop details. The [requirements](REQUIREMENTS.md) cover earlier milestones. Keep existing URLs, specialized templates and member access intact. Defer catalog automation, course rewrites and deployment.

## 1. Map pages to templates

- [x] Compare `/about/`, `/courses/` and `/ai-enhanced-coding/` with the [local baseline](LOCAL_BASELINE.md). Record each page’s template, title setting, artwork, cards, access level and primary links. Capture a wide page and a restricted page too.
- [x] Trace `page.hbs` and `custom-page-wide.hbs` through `default.hbs` and `partials/post-content.hbs`. Identify dependencies on the sidebar, header offsets, content selectors and scripts before changing wrappers. Inventory specialized templates that should retain their current layout.

## 2. Share the publication layout

- [x] Use `layout.hbs`, `review-header` and `review-footer` on both page templates. Preserve Ghost head and foot output, canonical URLs, code injection, language, direction, color settings and `post_class`. Provide a skip link, one main landmark and one article wrapper.
- [x] Verify About and Courses navigation states, mobile menu, search, sign-in and account controls. Route Subscribe to a working destination when the page has no signup form. Check disabled signup and custom authentication settings.
- [x] Share page markup and reusable prose styles with the post view where practical. Scope page-specific rules to avoid changing posts and specialized templates. Omit post dates, bylines, tags, comments and next-lesson recommendations.

## 3. Render standard and wide content

- [x] Honor `@page.show_title_and_feature_image` in both templates. Place responsive artwork and its optional caption above the H1 and optional excerpt. Preserve alt text and reserve image dimensions. Check long titles and missing artwork without overlays or empty space.
- [x] When the title setting is off, suppress the entire generated header, including the wide template’s fallback title. Verify an editor-supplied H1 appears once and the first body card aligns correctly.
- [x] Center standard prose at about 65 characters per line, capped at 46rem. Keep wide pages usable across the full 1200px content grid. Apply responsive gutters, Source Serif 4 body text and Inter controls.
- [x] Render Ghost `{{content}}` once with the existing `data-content` hook. Check headings, lists, anchors, buttons, bookmarks, galleries, embeds and wide or full-width cards. Contain overflow within tables and code blocks.
- [x] Preserve Ghost previews and access prompts. Check anonymous, authorized and insufficient-access views for restricted pages. Confirm private body text stays out of unauthorized HTML.

## 4. Connect the catalog and workshops

- [x] Keep catalog content and link order editable in Ghost. Follow all five local workshop links from `/courses/` without JavaScript, including the two courses absent from the homepage. Verify the catalog remains reachable with zero promotions.
- [x] Use `#course` to identify workshop details independently of `#homepage-course`. Provide a clear route back to the catalog. Check existing inquiry buttons, sample exercises and free lesson links where present. Keep course names, artwork and inquiry destinations in Ghost.
- [x] Verify homepage cards and [related workshop links](POST_EDITING.md#choose-what-to-read-next) land on the correct pages. Removing only the promotion tag must preserve direct access and catalog links.
- [x] Write a page editing guide covering template choice, body-supplied headings, accessible artwork, workshop structure, manual catalog maintenance and removing stale links after unpublishing. Cross-link the [promotion workflow](HOMEPAGE_EDITING.md#add-a-workshop).

## 5. Verify the page milestone

- [x] Add read-only Playwright coverage in `tests/page.spec.ts` for both layouts, title visibility, optional fields, page landmarks, workshop navigation, access boundaries and horizontal overflow. Run content-changing scenarios separately in local Ghost and restore the baseline.
- [x] Review screenshots at 320, 390, 768, 1024 and 1440px. Check 200% zoom, heading order, keyboard navigation, visible focus, 44px controls, contrast and reduced motion. Follow public links with scripts disabled.
- [x] Run `npm run build`, `npm test` and GScan on the packaged theme. Compare home, posts, archive, author, tag, contact, membership and authentication views against their baselines. Record automated results, manual checks and unverified cases separately.

### Static page verification record

**Baseline.** All 14 local pages used the public default template with the generated title enabled. About links to the welcome post, YouTube and Portal. Courses contains a hand-maintained list of five workshops. AI-Enhanced Coding has artwork, lists, a delivery summary and inquiry details. None of these three pages had Koenig card wrappers. The old templates inherited sidebar offsets and nested the post-content article. The new ones retain the content hook and scroll indicator. Contact, membership, sign-in, sign-up, tags and authors retain their separate templates.

**Automated.** The production build and 65 Playwright tests passed. Ten additional checks passed with temporary wide and members-only pages. Set `GHOST_WIDE_PAGE` to a local wide page path with a body H1 and hidden generated title, and `GHOST_LOCKED_PAGE` to a restricted path containing a private marker to repeat those tests. Card layout checks use simulated markup. Packaged GScan reported only the existing homepage `limit="all"` warning.

**Local review.** Captured About, Courses and AI-Enhanced Coding at all five widths. Reviewed the workshop across widths. Checked public navigation without scripts, the three promoted links, all five catalog destinations, zero promotions and a temporary article recommendation to Intro Agentic. Restored local variants and promotions. Home, posts, author, tag and archive responded successfully. Contact, membership and both custom authentication templates rendered their original layouts without form submissions.

**Navigation and access.** Local Chromium opened search, followed Subscribe to the homepage newsletter and verified custom sign-in routing and the Portal fallback. Rendered the header with Ghost Handlebars using guest, free and paid member fixtures across open, invite-only and disabled signup. Account and archive links matched all nine states. No live member login or email was used. Ghost draft previews covered all three reader states on members-only and paid pages. All six responses retained the public introduction. Only authorized responses included the private marker, and only unauthorized views showed the access prompt. Removed the draft and restored the temporary sign-in template.

**Accessibility.** At 200% Chromium zoom the viewport changed from 1236 to 618 CSS pixels. About, Courses and AI-Enhanced Coding fit without horizontal scrolling. Checked heading order, keyboard focus and navigation, reduced motion and 44px targets. The lowest measured contrast for primary text, secondary text and accent links against paper was 6.23:1 in light mode and 8.18:1 in dark mode. Disabled the generated title on the local Courses page to retain its existing “Trainings” H1. The five-width suite now checks single headings, skip-link focus and header and footer target sizes.

**Editorial follow-up.** Five older `/courses/…` links inside AI-Enhanced Coding returned 404 locally and its email anchor lacks a destination. See the [page editing guide](PAGE_EDITING.md).

# Playful Python post page implementation

This proposed milestone applies the [Sunday Review design system](DESIGN_SYSTEM.md) and [article strategy](../agent/REDESIGN.md#newsletter-and-article-experience) to the default `post.hbs` route. The [homepage requirements](REQUIREMENTS.md) and [homepage checklist](#playful-python-homepage-implementation) cover the earlier milestone. Preserve existing URLs, member access, custom post variants and other routes.

## 1. Establish the post baseline

- [x] Compare `/deploying-to-serverless-functions/` with the [local baseline](LOCAL_BASELINE.md). Capture a technical tutorial, a post without artwork and a restricted post before making changes. Record which templates they use.
- [x] Trace `default.hbs`, `layout.hbs` and the post partials through pages and `custom-post-*.hbs`. Identify shared styles, script selectors and Ghost settings that must keep working.
- [x] Document how editors signal a meaningful revision, an ordered next lesson and a related workshop in Ghost. Define fallbacks for absent or ambiguous matches. Avoid treating every save as a revision or every newer post as the next lesson.

## 2. Adapt the Sunday Review layout

- [x] Extract reusable masthead, navigation and footer markup from `home.hbs`. Keep home-only links and current-page indicators accurate on posts. Verify the mobile menu, search, account access and Subscribe destination.
- [x] Use `layout.hbs` with a skip link, one main landmark and one article wrapper. Preserve `post_class`, Ghost head and foot output, canonical URL, structured data and code injection.
- [x] Scope post styles through `assets/css/index.css`. Reuse the Sunday Review palette, fonts and rules. Respect Ghost font overrides and verify any enabled color scheme. Center the reading column at about 65 characters per line, capped at 46rem, with 16px phone gutters.

## 3. Place the feature image before the headline

- [x] Place the optional feature image and caption first, then a wrapping H1 on a solid paper background, followed by the public topic link, optional custom excerpt and compact metadata. Start with the H1 when there is no artwork.
- [x] Check the [headline and feature image requirement](REQUIREMENTS.md#headline-and-feature-image) with a long title and light, dark and busy artwork. Verify the headline never overlaps the image, including at 200% zoom.
- [x] Use a scoped `partials/review-post-meta.hbs` for linked authors, publication date, optional revision date and reading time. Handle multiple authors and missing portraits. Translate new interface text in `locales/en.json`.
- [x] Honor `@page.show_title_and_feature_image`. Check heading order when the editor supplies the title in the body. Use responsive image sources, reserved dimensions and appropriate alt text. Remove empty image space.

## 4. Make technical articles easy to read

- [x] Preserve Ghost’s `{{content}}` output and `data-content` hook. Style headings, paragraphs, lists, quotes, links, notes and captions in `assets/css/components/review-post.css`. Use Source Serif 4 body text at 20/32px on desktop and 18/29px on phones, expressed in rem with unitless line heights.
- [ ] Style inline code, fenced examples and terminal output in monospace at 16/25px on desktop and 15/24px on phones. Preserve indentation and selectable text. Test syntax highlighting, keyboard-operated copy controls, success and failure feedback, and scrolling within long blocks.
- [ ] Exercise Ghost image, gallery, bookmark, embed, callout and wide/full-width cards. Preserve diagram aspect ratios and captions. Keep tables readable with local scrolling and selectable values.
- [x] Retain the `#table-of-content` opt-in from `partials/post-sidebar.hbs`. Verify H2/H3 links, active section and anchor offsets. Keep the reading column centered and hide empty navigation when headings are absent.

## 5. Preserve access and guide readers onward

- [x] Respect Ghost previews, access boundaries and membership prompts. Keep author bios, social links, public tags, sharing and comments consistent with existing access and site settings. Render the share dialog once and show a comment jump link only when its target exists.
- [x] Adapt “What’s Next?” to lead with one relevant lesson or matched published workshop. Use Ghost-managed links and omit unavailable destinations. Deduplicate adjacent, related and featured suggestions, exclude the current article and handle missing tags or images.
- [ ] Reuse `partials/review-newsletter.hbs` for eligible readers without repeating a footer pitch or competing with a paywall. Follow the [newsletter settings](HOMEPAGE_EDITING.md#choose-a-newsletter). Check subscribed, signed-in but unsubscribed, disabled, pending and retry states.

## 6. Verify the post page

- [ ] Add read-only Playwright coverage in `tests/post.spec.ts` for public and restricted posts, long titles, missing metadata and images, technical content, optional navigation and end-of-article links. Check anonymous HTML, including metadata and related previews, for `PRIVATE_FIXTURE_` leaks. Verify authorized members see full content.
- [ ] Disable JavaScript and follow homepage-to-post, author, topic and next-step links. Confirm public text, code and navigation are present in the initial HTML. Test menu, share dialog focus and dismissal, copy controls and comments with scripts enabled.
- [ ] Review screenshots at 320, 390, 768, 1024 and 1440px. Check 200% zoom, delayed fonts, contrast, keyboard order, visible focus, 44px control targets, reduced motion and absence of page-wide horizontal scrolling.
- [ ] Run `npm run build`, `npm test` and GScan on the packaged theme. Compare the homepage, custom post variants, course, page, tag, author and paginated archive against their baselines. Use isolated local mail for signup tests and record any unverified states.
- [x] Write a short editor guide covering the opening summary, revision dates, tutorial prerequisites, runnable examples, expected output, failure cases, figure descriptions, contents tag and next-step selection.

**Verification record** — The production build and 50 Playwright checks passed. GScan reported one existing warning for `limit="all"` in `featured-courses.hbs`. Reviewed five screenshot widths and tested 200% text scaling. Open items include authenticated access, live newsletter and comment states, external syntax highlighting, the full card and custom-template matrix, and browser zoom. See the [post editing guide](POST_EDITING.md).

**Done when** readers can reach the opening quickly, follow and copy a technical example on a phone, and continue to a relevant destination. Ghost enforces access in the delivered HTML, and the existing homepage and alternate templates pass regression checks.

---

# Playful Python homepage implementation

Build the Sunday Review homepage described in [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md). Readers should be able to find a story, subscribe and explore team training. Search crawlers should be able to follow those same content links in the initial HTML.

**Scope** — Change the homepage only. Keep the existing post, course, page, tag, author and archive designs. Link to existing destinations. Creating new topic hubs, rewriting course pages and changing newsletter emails are separate projects.

Work through the sections in order. Artwork can proceed alongside template development once the content sources are settled.

## 1. Confirm content and routing

- [x] Capture the current homepage and representative non-home pages in local Ghost for comparison. Record active navigation, membership, newsletter, font, color scheme and homepage settings. See the [local baseline](LOCAL_BASELINE.md).
- [x] Map the publication byline, author URL and primary links to Ghost content. Verify destinations for Latest, Python, Artificial Intelligence, AI Training and About.
- [x] Choose the public tags or curated pages behind Explore Python and Explore AI. Check that they include older series and have readable labels.
- [x] Verify the existing course catalog URL and identify individual Ghost pages for the initial selection. Use the internal tag `#course` for catalog membership and add `#homepage-course` to promote a course. Automating the catalog itself is a separate project.
- [x] Identify a complete chronological archive, including posts on the first Ghost page that the new homepage will omit. If there is no dedicated archive, plan an in-page archive with a normal next-page link. Do not send readers straight to page two and skip stories.
- [x] Document how an editor selects the lead, supplies a summary and illustration, promotes or removes a course using Ghost tags and changes the target newsletter without editing template markup.

## 2. Isolate the new layout and styles

- [x] Give `home.hbs` its own page structure using `layout.hbs`. Preserve `ghost_head`, `ghost_foot`, language, direction, theme configuration and necessary script hooks. Leave the sidebar and header in `default.hbs` intact for other routes.
- [x] Replace the homepage hero, featured tiles, filter carousel and repeated post grids with the approved sections. Check which existing custom settings still apply elsewhere before retiring any homepage behavior.
- [x] Add homepage-scoped CSS under `assets/css/components/` and import it from `assets/css/index.css`. Implement the palette, type scale, spacing, rules and responsive grid from sections 2–4 of the design system.
- [x] Load Source Serif 4 with the required heavy and italic styles, plus Inter for labels and forms. Check `partials/config.hbs` and `partials/font-mapping.hbs` for font conflicts, duplicate downloads and Ghost overrides.
- [x] Implement the warm paper edition. Check the existing light, dark and system preferences. Provide matching colors and artwork for any enabled dark edition without changing the visitor’s saved preference.

## 3. Build the masthead and navigation

- [x] Add a skip link, publication descriptor, linked author byline, live-text Playful Python masthead with a red period, and double rule.
- [x] Render navigation as ordinary server-side links. Mark the current destination, keep AI Training visible and make Subscribe jump to the newsletter band.
- [x] Preserve search and member sign-in or account access. Support the existing Portal and custom authentication page settings.
- [x] Build the compact mobile menu with keyboard controls, visible focus, accurate expanded state and focus return on close. Keep training and signup reachable when the menu is closed.

## 4. Build the cover story and digest

- [x] Select the most recent featured post, falling back to the latest published post. Use its real title, topic, URL, access state and custom excerpt with a plain-text fallback.
- [x] Render the lead as the page H1 with a topic label, introduction, descriptive link and optional artwork. Keep the masthead outside the heading hierarchy.
- [x] Render “Also in this edition” with up to three recent stories, numbered labels and linked titles. Exclude the lead in the server-rendered selection.
- [x] Test zero, one, two and many posts, multiple featured posts, a missing tag or image, long titles and restricted articles. Collapse unused space and keep a meaningful H1 on an empty site.
- [x] Check the initial HTML for duplicate stories. The current `PostsDeduplicator` only removes repeats inside individual `data-posts` containers after JavaScript runs.

## 5. Connect the newsletter

- [x] Build “A letter from Siddharta” with the newsletter promise, labeled email field and red Subscribe button. Stack controls below 480px.
- [x] Adapt the Ghost member form from `partials/site-footer.hbs`. Target the intended newsletter explicitly. Avoid copying the existing loop that selects every newsletter.
- [x] Implement submitting, confirmation pending, error and retry states. Announce feedback, prevent duplicate submits and preserve the email after an error.
- [x] Show the latest issue and preferences for confirmed subscribers. Check what subscription data is available to the theme and provide a preferences link when status is unknown. Do not infer subscription from sign-in alone.
- [x] When signup is disabled, replace the signup action with archive access and update the header link. Ensure the homepage footer does not repeat the form.
- [x] Test the full flow using a local mail catcher or test inbox, including confirmation and the resulting subscriber view.

## 6. Feature individual courses from Ghost

- [x] Create `partials/featured-courses.hbs` and include it after signup in `home.hbs`. Use Ghost’s server-side `{{#get "pages"}}` with `filter="tag:hash-course+tag:hash-homepage-course"` and `limit="all"` to retrieve published pages carrying both tags. Do not hardcode course names, URLs or a three-item limit.
- [x] When results exist, render “Learn AI with Siddharta”, the professional development label, audience, workshop format and “View all courses” link. With zero results, omit the entire section and its spacing. Keep AI Training in the navigation.
- [x] Create `partials/course-card.hbs` for reuse in the future catalog. Render the page title, custom excerpt, optional feature image and a descriptive link to the page URL. Omit missing excerpts or images without leaving blank placeholders.
- [x] Adapt the desktop layout to the selection. Use a wide horizontal feature for one course, equal columns for two, the mockup’s three columns for three and a wrapping three-column grid for four or more. Align actions, allow long titles to wrap and stack items on phones.
- [x] Prepare the initial computer, book and magnifier, and connected cubes illustrations for the corresponding Ghost pages. Use each page’s feature image so editors can replace artwork or add a course without deploying theme assets.
- [x] Prepare the wide lead illustration for the initial story. Support later stories with different artwork or no artwork. Never bake headlines or navigation into an image.
- [x] Set image dimensions, responsive sources and alt text. Prioritize the visible lead image and defer offscreen workshop images. Check cropping and contrast at each breakpoint.

## 7. Complete discovery, archive and footer

- [x] Render Explore Python and Explore AI with linked headings and article titles. Prefer stories outside the cover and digest. Fall back to a topic link when no distinct article is available.
- [x] Implement the archive path agreed in section 1. If reusing Load More, scope it to the archive and verify `partials/pagination.hbs` and `assets/js/pagination.ts` still expose a usable next-page link without JavaScript.
- [x] Keep secondary navigation, social links, copyright and required footer integrations. Ensure new visitor-facing strings use the theme’s translation conventions.
- [x] Review the homepage title and description in Ghost for both Python and AI. Inspect the rendered canonical URL, sharing metadata and structured data. Avoid duplicating markup generated by Ghost.

## 8. Verify before release

- [x] In local Ghost, publish a page with only `#course`, then add and remove `#homepage-course`. Verify homepage visibility follows both tags, removing the promotion tag retains `#course`, and drafts, unpublished pages and pages with only `#homepage-course` stay off the homepage.
- [x] Test zero, one, two, three and four or more featured courses. Change a title, excerpt, URL and feature image in Ghost and confirm the rendered cards update without a theme rebuild.

- [x] Install locked dependencies with `npm ci`, use `npm run dev` while developing, then run `npm run build`. Review generated assets and validate the packaged theme with GScan.
- [x] Compare screenshots against the approved mockup at 320, 390, 768, 1024 and 1440px. Check section order, column alignment, line breaks, missing images and delayed font loading.
- [x] Test keyboard-only navigation, visible focus, form labels, live feedback, heading order, contrast, reduced motion and 200% zoom. Check for horizontal overflow.
- [x] Disable JavaScript and follow the lead, digest, training, topic and archive links. Confirm older articles remain reachable and no private content appears in excerpts.
- [x] Test guest, signed-in, subscribed and signup-disabled states. Check console errors, image sizes, layout shifts and font requests on a throttled mobile connection.
- [x] Compare post, course, page, tag, author and paginated archive views against the baseline. Confirm their layout, navigation, forms and pagination still work.
- [x] Record the required Ghost settings, artwork sizes and editorial workflow. Save desktop and phone previews for review before deployment.

## Definition of done

The homepage matches the approved design and works with live Ghost content. A reader can reach a distinct article, confirm a subscription, find a relevant workshop and browse the complete archive. Editors can add, promote, update and remove featured courses entirely in Ghost Admin. The production build passes validation, and other templates retain their existing behavior.
