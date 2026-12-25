# Playful Python homepage implementation

Build the Sunday Review homepage described in [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md). Readers should be able to find a story, subscribe and explore team training. Search crawlers should be able to follow those same content links in the initial HTML.

**Scope** — Change the homepage only. Keep the existing post, course, page, tag, author and archive designs. Link to existing destinations. Creating new topic hubs, rewriting course pages and changing newsletter emails are separate projects.

Work through the sections in order. Artwork can proceed alongside template development once the content sources are settled.

## 1. Confirm content and routing

- [ ] Capture the current homepage and representative non-home pages in local Ghost for comparison. Record active navigation, membership, newsletter, font, color scheme and homepage settings.
- [ ] Map the publication byline, author URL and primary links to Ghost content. Verify destinations for Latest, Python, Artificial Intelligence, AI Training and About.
- [ ] Choose the public tags or curated pages behind Explore Python and Explore AI. Check that they include older series and have readable labels.
- [ ] Verify the existing course catalog URL and identify individual Ghost pages for the initial selection. Use the internal tag `#course` for catalog membership and add `#homepage-course` to promote a course. Automating the catalog itself is a separate project.
- [ ] Identify a complete chronological archive, including posts on the first Ghost page that the new homepage will omit. If there is no dedicated archive, plan an in-page archive with a normal next-page link. Do not send readers straight to page two and skip stories.
- [ ] Document how an editor selects the lead, supplies a summary and illustration, promotes or removes a course using Ghost tags and changes the target newsletter without editing template markup.

## 2. Isolate the new layout and styles

- [ ] Give `home.hbs` its own page structure using `layout.hbs`. Preserve `ghost_head`, `ghost_foot`, language, direction, theme configuration and necessary script hooks. Leave the sidebar and header in `default.hbs` intact for other routes.
- [ ] Replace the homepage hero, featured tiles, filter carousel and repeated post grids with the approved sections. Check which existing custom settings still apply elsewhere before retiring any homepage behavior.
- [ ] Add homepage-scoped CSS under `assets/css/components/` and import it from `assets/css/index.css`. Implement the palette, type scale, spacing, rules and responsive grid from sections 2–4 of the design system.
- [ ] Load Source Serif 4 with the required heavy and italic styles, plus Inter for labels and forms. Check `partials/config.hbs` and `partials/font-mapping.hbs` for font conflicts, duplicate downloads and Ghost overrides.
- [ ] Implement the warm paper edition. Check the existing light, dark and system preferences. Provide matching colors and artwork for any enabled dark edition without changing the visitor’s saved preference.

## 3. Build the masthead and navigation

- [ ] Add a skip link, publication descriptor, linked author byline, live-text Playful Python masthead with a red period, and double rule.
- [ ] Render navigation as ordinary server-side links. Mark the current destination, keep AI Training visible and make Subscribe jump to the newsletter band.
- [ ] Preserve search and member sign-in or account access. Support the existing Portal and custom authentication page settings.
- [ ] Build the compact mobile menu with keyboard controls, visible focus, accurate expanded state and focus return on close. Keep training and signup reachable when the menu is closed.

## 4. Build the cover story and digest

- [ ] Select the most recent featured post, falling back to the latest published post. Use its real title, topic, URL, access state and custom excerpt with a plain-text fallback.
- [ ] Render the lead as the page H1 with a topic label, introduction, descriptive link and optional artwork. Keep the masthead outside the heading hierarchy.
- [ ] Render “Also in this edition” with up to three recent stories, numbered labels and linked titles. Exclude the lead in the server-rendered selection.
- [ ] Test zero, one, two and many posts, multiple featured posts, a missing tag or image, long titles and restricted articles. Collapse unused space and keep a meaningful H1 on an empty site.
- [ ] Check the initial HTML for duplicate stories. The current `PostsDeduplicator` only removes repeats inside individual `data-posts` containers after JavaScript runs.

## 5. Connect the newsletter

- [ ] Build “A letter from Siddharta” with the newsletter promise, labeled email field and red Subscribe button. Stack controls below 480px.
- [ ] Adapt the Ghost member form from `partials/site-footer.hbs`. Target the intended newsletter explicitly. Avoid copying the existing loop that selects every newsletter.
- [ ] Implement submitting, confirmation pending, error and retry states. Announce feedback, prevent duplicate submits and preserve the email after an error.
- [ ] Show the latest issue and preferences for confirmed subscribers. Check what subscription data is available to the theme and provide a preferences link when status is unknown. Do not infer subscription from sign-in alone.
- [ ] When signup is disabled, replace the signup action with archive access and update the header link. Ensure the homepage footer does not repeat the form.
- [ ] Test the full flow using a local mail catcher or test inbox, including confirmation and the resulting subscriber view.

## 6. Feature individual courses from Ghost

- [ ] Create `partials/featured-courses.hbs` and include it after signup in `home.hbs`. Use Ghost’s server-side `{{#get "pages"}}` with `filter="tag:hash-course+tag:hash-homepage-course"` and `limit="all"` to retrieve published pages carrying both tags. Do not hardcode course names, URLs or a three-item limit.
- [ ] When results exist, render “Learn AI with Siddharta”, the professional development label, audience, workshop format and “View all courses” link. With zero results, omit the entire section and its spacing. Keep AI Training in the navigation.
- [ ] Create `partials/course-card.hbs` for reuse in the future catalog. Render the page title, custom excerpt, optional feature image and a descriptive link to the page URL. Omit missing excerpts or images without leaving blank placeholders.
- [ ] Adapt the desktop layout to the selection. Use a wide horizontal feature for one course, equal columns for two, the mockup’s three columns for three and a wrapping three-column grid for four or more. Align actions, allow long titles to wrap and stack items on phones.
- [ ] Prepare the initial computer, book and magnifier, and connected cubes illustrations for the corresponding Ghost pages. Use each page’s feature image so editors can replace artwork or add a course without deploying theme assets.
- [ ] Prepare the wide lead illustration for the initial story. Support later stories with different artwork or no artwork. Never bake headlines or navigation into an image.
- [ ] Set image dimensions, responsive sources and alt text. Prioritize the visible lead image and defer offscreen workshop images. Check cropping and contrast at each breakpoint.

## 7. Complete discovery, archive and footer

- [ ] Render Explore Python and Explore AI with linked headings and article titles. Prefer stories outside the cover and digest. Fall back to a topic link when no distinct article is available.
- [ ] Implement the archive path agreed in section 1. If reusing Load More, scope it to the archive and verify `partials/pagination.hbs` and `assets/js/pagination.ts` still expose a usable next-page link without JavaScript.
- [ ] Keep secondary navigation, social links, copyright and required footer integrations. Ensure new visitor-facing strings use the theme’s translation conventions.
- [ ] Review the homepage title and description in Ghost for both Python and AI. Inspect the rendered canonical URL, sharing metadata and structured data. Avoid duplicating markup generated by Ghost.

## 8. Verify before release

- [ ] In local Ghost, publish a page with only `#course`, then add and remove `#homepage-course`. Verify homepage visibility follows both tags, removing the promotion tag retains `#course`, and drafts, unpublished pages and pages with only `#homepage-course` stay off the homepage.
- [ ] Test zero, one, two, three and four or more featured courses. Change a title, excerpt, URL and feature image in Ghost and confirm the rendered cards update without a theme rebuild.

- [ ] Install locked dependencies with `npm ci`, use `npm run dev` while developing, then run `npm run build`. Review generated assets and validate the packaged theme with GScan.
- [ ] Compare screenshots against the approved mockup at 320, 390, 768, 1024 and 1440px. Check section order, column alignment, line breaks, missing images and delayed font loading.
- [ ] Test keyboard-only navigation, visible focus, form labels, live feedback, heading order, contrast, reduced motion and 200% zoom. Check for horizontal overflow.
- [ ] Disable JavaScript and follow the lead, digest, training, topic and archive links. Confirm older articles remain reachable and no private content appears in excerpts.
- [ ] Test guest, signed-in, subscribed and signup-disabled states. Check console errors, image sizes, layout shifts and font requests on a throttled mobile connection.
- [ ] Compare post, course, page, tag, author and paginated archive views against the baseline. Confirm their layout, navigation, forms and pagination still work.
- [ ] Record the required Ghost settings, artwork sizes and editorial workflow. Save desktop and phone previews for review before deployment.

## Definition of done

The homepage matches the approved design and works with live Ghost content. A reader can reach a distinct article, confirm a subscription, find a relevant workshop and browse the complete archive. Editors can add, promote, update and remove featured courses entirely in Ghost Admin. The production build passes validation, and other templates retain their existing behavior.
