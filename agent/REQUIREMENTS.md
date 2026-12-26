# Playful Python homepage requirements

**Milestone 1 · The Sunday Review**

This milestone replaces the Ghost homepage with an editorial front page for Siddharta Govindaraj’s writing on Python and AI. Readers come first. The page should give them a useful story immediately, a reason to subscribe and a clear route to hands-on training.

This document defines the required behavior. [TASKS.md](TASKS.md) tracks implementation and testing. The [redesign strategy](../agent/REDESIGN.md) describes the wider project.

**Course selection decision:** The three workshops in the mockup illustrate one possible selection. The homepage must display individual courses chosen in Ghost Admin. The selection rules in section 5 supersede the earlier proposal for three fixed course families.

## 1. Goals and scope

| Audience | What the homepage must enable |
| --- | --- |
| Returning readers and newsletter subscribers | Find the lead story, scan other recent writing and continue into the archive without repeated signup prompts. |
| New readers | Understand who writes Playful Python, sample a public article and subscribe to the intended newsletter. |
| Developers and training buyers | Find AI Training in one click, compare promoted workshops and open a course or the full catalog. |
| Search engines and AI search agents | Discover the author, topics, public articles and training through descriptive text and links in the initial HTML. |
| Editors | Change the lead, course selection, summaries and artwork through Ghost Admin without editing or redeploying the theme. |

Only the homepage changes visually. Preserve existing post, page, course, author, tag, archive and authentication views. The post and course mockups are references for later milestones. New topic hubs, automated catalog generation, newsletter email redesign, course rewrites and production deployment are outside this milestone.

## 2. Design system

Use the [Sunday Review design system](DESIGN_SYSTEM.md) as the single source of truth for visual styling, responsive layout, illustrations and interaction states.

## 3. Homepage structure and story selection

Follow the [homepage composition](DESIGN_SYSTEM.md#5-homepage-composition) and its reading order across devices. Replace the existing homepage sidebar, hero, repeated grids and tag carousel. Keep secondary navigation, social links and copyright in the footer without repeating the signup form.

- Include Latest, Python, Artificial Intelligence, AI Training, About and Subscribe. Keep search and sign-in or account controls accessible. Respect the existing Ghost Portal or custom authentication configuration.
- Follow the [masthead and subtitle specification](DESIGN_SYSTEM.md#header). Link the masthead home and retain a link to the author profile outside the masthead. Subscribe moves to the newsletter band. AI Training always leads to the catalog, even if the homepage has no promoted courses.
- Use the most recently published featured post for the lead. If none is featured, use the latest published post. Show its topic, title, custom excerpt or plain-text fallback, descriptive link and optional feature image.
- Use the lead title as the single H1. Give the digest an H2 and its stories H3 titles, lowercase topic labels. Select the three newest remaining posts by excluding the lead before rendering.
- With fewer stories, show only available items and collapse empty regions. With no posts, give the publication a meaningful H1 and keep signup, training and navigation usable.
- Prefer topic links to articles outside the lead and digest. Fall back to a verified topic destination when there is no distinct article. Never expose private tags as public labels or restricted article bodies as summaries.

## 4. Newsletter behavior

Use Ghost’s member signup flow and target the intended Playful Python newsletter explicitly. Do not opt readers into every newsletter. Avoid unverified promises about frequency.

| State | Required behavior |
| --- | --- |
| Eligible visitor | Show a labeled email field, Subscribe button and a visible route to sign in. |
| Submitting | Indicate progress, keep the layout stable and prevent repeat submissions. |
| Confirmation pending | Ask the reader to check their inbox. Do not report a confirmed subscription prematurely. |
| Failure | Explain the issue, retain the address and allow retry. Announce the error to assistive technology. |
| Confirmed subscriber | Replace the pitch with the latest issue and newsletter preferences. Update the header action accordingly. |
| Signed in, status unknown | Offer newsletter preferences. Membership alone does not prove subscription. |
| Signup disabled | Remove the signup form and offer archive access from the header and band. |

## 5. Course promotion through Ghost

**Editors control which courses appear.** Each course is a Ghost page. Its catalog membership and homepage promotion are separate choices.

| Published page tags | Homepage result |
| --- | --- |
| Neither tag | Excluded |
| `#course` only | Catalog course, excluded from the homepage |
| `#homepage-course` only | Excluded because the page is not marked as a course |
| Both `#course` and `#homepage-course` | Included once |

Draft, unpublished and deleted pages must never appear. Removing only `#homepage-course` ends promotion while retaining the course page and its catalog classification. This milestone does not change how the existing catalog lists courses.

### Rendering contract

- Render the selected pages server-side using `partials/featured-courses.hbs`. Query Ghost pages with `filter="tag:hash-course+tag:hash-homepage-course"` and `limit="all"`. Do not hardcode course names, links, images, positions or a three-course limit.
- Use a reusable `partials/course-card.hbs` for each result. Read the title, custom excerpt, feature image, image alt text and canonical page URL from Ghost. Omit absent descriptions and artwork cleanly. Link directly to the individual course using descriptive text.
- Follow the [training section design](DESIGN_SYSTEM.md#training) and link to the verified catalog at `/courses/`. Omit the whole section when no courses qualify. Otherwise show every eligible course, including those without artwork.

### Editorial workflow

1. Create or edit a Ghost page with a course title, description and optional feature image.
2. Add `#course` to classify it. Add `#homepage-course` when it should appear on the homepage.
3. Publish and verify the homepage link. Subsequent edits to the title, excerpt, slug or image must flow through automatically.
4. Remove the promotion tag to take it off the homepage, or unpublish the page to withdraw it entirely.

## 6. Illustration requirements

Custom artwork is optional for every article and course. Store content-specific images in Ghost as feature images. Publishing new material must never depend on generating an illustration or deploying theme assets.

Follow the [illustration system](DESIGN_SYSTEM.md#6-illustration-system). Support existing photos, screenshots and diagrams alongside new artwork.

## 7. Discovery, accessibility and compatibility

- Render public headlines, summaries, bylines, navigation, course links and topic links in the initial HTML. Ensure readers can follow real anchors with JavaScript disabled. Avoid client-side deduplication as the primary selection mechanism.
- Provide a complete chronological archive. If there is no dedicated archive, expose remaining first-page posts and an ordinary next-page link. Use ordinary Newer posts and Older posts links with or without JavaScript. Never skip the articles between the curated selection and page two.
- Review the homepage title and description for Python and AI coverage. Preserve Ghost’s canonical URL, sharing metadata, structured data, `ghost_head` and `ghost_foot`. Avoid duplicate metadata. Search visibility is a goal, not a guaranteed ranking.
- Use semantic landmarks, a skip link, keyboard-accessible menus, visible focus, descriptive anchors, labeled form controls and announced feedback. Support reduced motion, 200% zoom and 320px screens without horizontal page scrolling.
- Scope homepage templates and styles so other routes retain their navigation, member access, forms, pagination and visual design.

## 8. Acceptance criteria

The milestone is complete when the following checks pass in Ghost.

- [ ] Desktop and mobile previews pass the [design review checklist](DESIGN_SYSTEM.md#review-checklist).
- [ ] Featured, unfeatured, sparse and empty post collections produce sensible layouts. The lead never repeats in the digest.
- [ ] A test reader can submit, receive and confirm a subscription. Error, retry, existing member, confirmed subscriber and signup-disabled states behave as specified.
- [ ] Changing either course tag, publication status, title, excerpt, URL or image updates the homepage without a theme rebuild. Verify the [course-count cases](TASKS.md#6-feature-individual-courses-from-ghost).
- [ ] Readers can reach the catalog even with no promoted courses. Public stories, course pages, topic destinations and the complete archive are reachable without JavaScript.
- [ ] Keyboard, contrast, zoom, mobile menu, image loading and supported color scheme checks pass. No restricted content leaks into public markup.
- [ ] The production build and Ghost theme validation pass. Representative non-home routes retain their previous behavior.
- [ ] The editor workflow and site-specific settings are documented, and desktop and mobile previews are available for review before release.

Before launch, verify the actual newsletter, topic URLs, archive route, catalog links and initial course selection in the target Ghost installation. The mockup supplies examples, not production configuration.

---

## Post page requirements

### Alternate post templates

Migrate Centered, Classic, Inline image, No image and Video to the [specified openings](DESIGN.md#alternate-post-templates). Preserve filenames, existing Ghost assignments, URLs and metadata. All five must match the default post’s navigation, article controls, access handling and footer.

- Switching templates changes only the opening. Respect Ghost’s title visibility setting and leave no gaps for absent media.
- Keep headlines clear of artwork, captions and players at all five test widths and 200% zoom. Keep public content and links usable without JavaScript.
- Render the article body once. Show each video or embed once and preserve its controls. Locked responses must contain only Ghost’s permitted preview and access prompt within the content area, with no protected media URLs or private body text.


### Headline and feature image

On the default post page, place the feature image at the top of the article, followed by its optional caption and then the headline on a solid page background. No part of the headline may overlap the image at any viewport width or zoom level. Let long headlines wrap naturally below the image. If there is no feature image, start with the headline and leave no empty image space.

- [ ] Verify that a multiline headline stays fully below light, dark and visually busy feature images at all five test widths and at 200% zoom.

## 404 page acceptance criteria

- [x] Missing top-level and nested public URLs retain their requested address and return HTTP 404. The title identifies the error. The public response contains no theme diagnostics or stack traces.
- [x] The [404 page](DESIGN.md#404-page) has the shared header and footer, a working skip link, one main landmark, a 404 label and one **Page not found** H1.
- [x] With scripts disabled, keyboard users can follow **Back to home** to the homepage and **Browse the archive** to the homepage archive from either URL.
- [x] Recovery links have visible focus and targets at least 44px high. Content wraps without horizontal overflow at the five supported widths.
