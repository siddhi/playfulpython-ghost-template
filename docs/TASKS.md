# Playful Python static page implementation

This proposed milestone extends the [Sunday Review design](DESIGN_SYSTEM.md) to default and wide Ghost pages, including About, the editor-maintained Courses catalog and workshop details. The [requirements](REQUIREMENTS.md) cover earlier milestones. Keep existing URLs, specialized templates and member access intact. Defer catalog automation, course rewrites and deployment.

## 1. Map pages to templates

- [x] Compare `/about/`, `/courses/` and `/ai-enhanced-coding/` with the [local baseline](LOCAL_BASELINE.md). Record each page’s template, title setting, artwork, cards, access level and primary links. Capture a wide page and a restricted page too.
- [x] Trace `page.hbs` and `custom-page-wide.hbs` through `default.hbs` and `partials/post-content.hbs`. Identify dependencies on the sidebar, header offsets, content selectors and scripts before changing wrappers. Inventory specialized templates that should retain their current layout.

## 2. Share the publication layout

- [x] Use `layout.hbs`, `review-header` and `review-footer` on both page templates. Preserve Ghost head and foot output, canonical URLs, code injection, language, direction, color settings and `post_class`. Provide a skip link, one main landmark and one article wrapper.
- [ ] Verify About and Courses navigation states, mobile menu, search, sign-in and account controls. Route Subscribe to a working destination when the page has no signup form. Check disabled signup and custom authentication settings.
- [x] Share page markup and reusable prose styles with the post view where practical. Scope page-specific rules to avoid changing posts and specialized templates. Omit post dates, bylines, tags, comments and next-lesson recommendations.

## 3. Render standard and wide content

- [x] Honor `@page.show_title_and_feature_image` in both templates. Place responsive artwork and its optional caption above the H1 and optional excerpt. Preserve alt text and reserve image dimensions. Check long titles and missing artwork without overlays or empty space.
- [x] When the title setting is off, suppress the entire generated header, including the wide template’s fallback title. Verify an editor-supplied H1 appears once and the first body card aligns correctly.
- [x] Center standard prose at about 65 characters per line, capped at 46rem. Keep wide pages usable across the full 1200px content grid. Apply responsive gutters, Source Serif 4 body text and Inter controls.
- [x] Render Ghost `{{content}}` once with the existing `data-content` hook. Check headings, lists, anchors, buttons, bookmarks, galleries, embeds and wide or full-width cards. Contain overflow within tables and code blocks.
- [ ] Preserve Ghost previews and access prompts. Check anonymous, authorized and insufficient-access views for restricted pages. Confirm private body text stays out of unauthorized HTML.

## 4. Connect the catalog and workshops

- [x] Keep catalog content and link order editable in Ghost. Follow all five local workshop links from `/courses/` without JavaScript, including the two courses absent from the homepage. Verify the catalog remains reachable with zero promotions.
- [x] Use `#course` to identify workshop details independently of `#homepage-course`. Provide a clear route back to the catalog. Check existing inquiry buttons, sample exercises and free lesson links where present. Keep course names, artwork and inquiry destinations in Ghost.
- [x] Verify homepage cards and [related workshop links](POST_EDITING.md#choose-what-to-read-next) land on the correct pages. Removing only the promotion tag must preserve direct access and catalog links.
- [x] Write a page editing guide covering template choice, body-supplied headings, accessible artwork, workshop structure, manual catalog maintenance and removing stale links after unpublishing. Cross-link the [promotion workflow](HOMEPAGE_EDITING.md#add-a-workshop).

## 5. Verify the page milestone

- [x] Add read-only Playwright coverage in `tests/page.spec.ts` for both layouts, title visibility, optional fields, page landmarks, workshop navigation, access boundaries and horizontal overflow. Run content-changing scenarios separately in local Ghost and restore the baseline.
- [ ] Review screenshots at 320, 390, 768, 1024 and 1440px. Check 200% zoom, heading order, keyboard navigation, visible focus, 44px controls, contrast and reduced motion. Follow public links with scripts disabled.
- [x] Run `npm run build`, `npm test` and GScan on the packaged theme. Compare home, posts, archive, author, tag, contact, membership and authentication views against their baselines. Record automated results, manual checks and unverified cases separately.

### Static page verification record

**Baseline.** All 14 local pages used the public default template with the generated title enabled. About links to the welcome post, YouTube and Portal. Courses contains a hand-maintained list of five workshops. AI-Enhanced Coding has artwork, lists, a delivery summary and inquiry details. None of these three pages had Koenig card wrappers. The old templates inherited sidebar offsets and nested the post-content article. The new ones retain the content hook and scroll indicator. Contact, membership, sign-in, sign-up, shop, tags and authors retain their separate templates.

**Automated.** The production build and 65 Playwright tests passed. Ten additional checks passed with temporary wide and members-only pages. Set `GHOST_WIDE_PAGE` to a local wide page path with a body H1 and hidden generated title, and `GHOST_LOCKED_PAGE` to a restricted path containing a private marker to repeat those tests. Card layout checks use simulated markup. Packaged GScan reported only the existing homepage `limit="all"` warning.

**Local review.** Captured About, Courses and AI-Enhanced Coding at all five widths. Reviewed the workshop across widths. Checked public navigation without scripts, the three promoted links, all five catalog destinations, zero promotions and a temporary article recommendation to Intro Agentic. Restored local variants and promotions. Home, posts, author, tag and archive responded successfully. Contact, membership and both custom authentication templates rendered their original layouts without form submissions.

**Still open.** Verify signed-in account controls, disabled signup and custom authentication routing, authorized and insufficient-tier access, and actual browser zoom. Tests covered 200% text sizing. The local catalog body adds a second H1 (“Trainings”). Five older `/courses/…` links inside AI-Enhanced Coding returned 404 and its email anchor lacks a destination. Correct these in Ghost using the [page editing guide](PAGE_EDITING.md). No editorial changes were retained.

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
