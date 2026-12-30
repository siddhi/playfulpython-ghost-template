# Course sales page tasks

Follow the [course page requirements](REQUIREMENTS.md) and [Sunday Review design system](DESIGN_SYSTEM.md). Build one reusable Ghost sales page with twelve fixed sections. Use AI-Enhanced Coding for the first implementation and a course of a different duration to verify reuse.

## 1. Prototype the layout in local Ghost

- [x] Review the current page template, Sunday Review partials, course tags, catalogue links and existing course URL. Record the current behaviour for regression checks.
- [x] Follow [AGENTS.md](../AGENTS.md) to check Ghost status and the active theme. Verify the installation path and local URL before writing test content.
- [x] Create a local draft with a title, excerpt, feature image, two HTML cards and representative native Ghost content. Inspect the HTML Ghost renders through `{{content}}`.
- [x] Test a two-column desktop hero with the introduction and artwork on the left and the body’s booking card on the right. Check sticky behaviour with tall content and short viewports.
- [x] Test the shared instructor partial between team benefits and testimonials. Check source order, visual order and screen reader reading order with CSS and JavaScript disabled.
- [x] If the instructor partial cannot occupy that position accessibly, review the placement or authoring approach before building the final template. Record the decision in the requirements.
- [x] Prototype horizontal section links and a sticky mobile enquiry button. Check that links, headings, content and keyboard focus remain visible. Record which prototype recommendations to adopt.

## 2. Prepare AI-Enhanced Coding content

- [ ] Confirm the fee, GST, pricing unit, maximum batch size, hours, delivery modes, travel costs and customisation terms.
- [ ] Confirm experience level, prerequisites, lab languages, installation steps, paid licences, enterprise tool restrictions and source code privacy.
- [ ] Confirm the two-day sequence, actual exercises and whether the catalogue’s 50% commitment to labs and interactive discussions applies.
- [ ] Verify what participants receive, including materials, repositories, configuration examples and follow-up support.
- [ ] Obtain the course illustration, a public exercise example, instructor photograph, verified credentials and approved participant quotes with attribution.
- [x] Select three relevant articles. Verify the enquiry destination, direct email and training provider details.
- [ ] Prepare a brochure for internal circulation and check it against the page. Add a sample recording when available. These assets can follow the initial release.

## 3. Build the shared template and styles

- [x] Create `custom-course.hbs` using the existing Sunday Review header, footer, typography, colours and illustration conventions. Scope course styles to this template.
- [x] Render the catalogue link, single H1, excerpt, feature image and instructor link from the appropriate Ghost fields and shared profile.
- [x] Render the Ghost body once. Implement the verified booking panel and profile placement using server-rendered markup and theme CSS. Avoid heading parsing and client-side rearrangement.
- [x] Create shared Handlebars partials for the instructor and closing enquiry section. Keep course-specific prices, artwork, links and copy out of the theme.
- [x] Implement the approved navigation and sticky behaviour. Give Overview, Outcomes, Curriculum, Instructor and FAQs stable targets if using jump links.
- [x] Stack columns in reading order on narrow screens. Use generous spacing, subtle dividers, visible focus styles and descriptive links.
- [x] Apply the template only to designated course pages. Preserve the existing course URL, general page layout, homepage selection rules and member access.

## 4. Assemble the master Ghost snippet and first course

Create one reusable snippet for the editable body. Use native Ghost content with a booking HTML card and an outcomes Markdown card. Keep CSS in the theme and scripts out of the cards. Check each section against the [suggested copy and structure](REQUIREMENTS.md#page-structure-and-suggested-copy).

- [x] **1. Introduction and booking.** Populate the hero fields. Create a semantic booking HTML card with price basis, duration, delivery, customisation, level, languages, capacity and enquiry link. Include a course outline link.
- [x] **2. Engineering problem.** Use native headings and paragraphs to connect recognisable development problems to maintainable AI-assisted work.
- [x] **3. Learning outcomes.** Use a Markdown card with numbered bold titles and nested bullets in a borderless two-column grid. Cover code exploration, planning, agents, quality, testing and integrations.
- [ ] **4. Hands-on exercises.** Use native text, images and links to show three or four confirmed labs, the activity split and a cleared example.
- [x] **5. Agenda.** Use native day headings and one toggle per module. Include topics, an exercise and a skill in each. Support different day and module counts.
- [x] **6. Audience and team benefits.** Use native headings and lists to explain participant fit and organisational benefits. Pair them on wide screens.
- [ ] **7. Instructor.** Populate the shared partial with a photograph, first-person introduction, verified experience and relevant links. Keep it out of the snippet.
- [ ] **8. Testimonials.** Add approved native quotes and attribution. Style them as a static grid.
- [ ] **9. Inclusions.** List verified deliverables and extra costs. Link the brochure when ready.
- [x] **10. Workshop preview.** Add three Ghost bookmark cards styled consistently with homepage articles.
- [x] **11. FAQs.** Add one native toggle per purchasing or participation question. Allow multiple answers and agenda modules to stay open together.
- [x] **12. Enquiries.** Populate the shared closing partial with the proposal action, direct email and provider name. Keep it out of the snippet.
- [x] Save the editable skeleton as one named Ghost snippet. Include representative native cards, headings and replaceable examples. Do not add optional section switches or automatic hiding.
- [x] Document how to select Course, add `#course`, use `#homepage-course` only for promotion, populate page fields, insert the snippet once, edit HTML safely, duplicate toggles and preview. Explain that snippet changes do not update existing pages.

## 5. Connect the enquiry journey

- [x] Route **Enquire about team training** and **Request a training proposal** to the same booking process. Keep direct email usable without JavaScript.
- [x] If using a shared form, collect name, work email, organisation, approximate team size and preferred dates. Implement validation, submission feedback, error handling and retry.
- [x] Include scheduling only with a verified destination. Test any form through an isolated local destination without contacting real recipients.

## 6. Verify and prepare for release

- [x] Create a second local course of a different duration from the same snippet. Change pricing, artwork, outcomes, days and questions in Ghost without a theme rebuild.
- [x] Add Playwright checks for both courses. Verify all twelve sections appear exactly once in order, with one H1, working links and no duplicated shared content.
- [x] Test with JavaScript disabled. Check booking details, outcomes, agenda, FAQs and email. Verify keyboard navigation, focus visibility and disclosure controls.
- [x] Run `npm run build` and `npm test` from the theme root. Inspect failures and traces before rerunning.
- [x] After tests, capture and review full-page screenshots at 320, 390, 768, 1024 and 1440 px. Check artwork, long headings, price wrapping, panel positioning, overflow and sticky elements. Keep captures out of Git.
- [x] Check catalogue, outline, instructor, article, booking, email and download links. Verify homepage promotion, unrelated routes and member access remain unchanged.
- [ ] Review the opening screen for audience, outcome, instructor, price basis, duration, delivery and enquiry path. Check that developers can find labs and prerequisites and buyers can identify licences, inclusions and extra costs.
- [ ] Remove sample copy from the publication draft. Check every section for approved content, accurate claims and working assets. Preserve the original URL.
- [x] Record automated results, manual checks and outstanding editorial or technical issues separately. Restore Ghost to its original running state.

## Local verification record

**Automated checks.** Vite built successfully. The first Playwright run passed 139 of 145 checks. Six 320px failures during a long interruption passed on a two-worker retry after trace inspection. All 20 course cases passed again after the pricing and licence update. Both drafts use the same template with different artwork, day counts, prices, outcomes and disclosures. Existing tests cover the catalogue, homepage, general routes and member access.

**Manual review.** Reviewed full-page captures at all five widths, the desktop opening, short viewport focus, mobile anchor positions and the Chromium accessibility tree without CSS or scripting. The sticky panel stayed 16px from the top on desktop. No mail was sent. No form, scheduling service or download was configured. Ghost started and ended stopped. Its active theme was verified in local settings and rendered output.

**Editorial and technical follow-up.** The instructor confirmed ₹1,80,000 plus GST per batch of up to 20 and client-supplied lab licences. Testimonials are deferred to the instructor. Confirm hours, travel, setup, languages, enterprise restrictions, privacy, teaching sequence, activity split, exercises, materials and support. Supply a cleared lab example, instructor portrait and verified profile, public article destinations and brochure. Local bookmarks include fixture posts. The snippet and drafts were saved directly to local SQLite using Ghost’s native rendering format. Check insertion in the authenticated editor and real screen reader behaviour before release. The public page remains unchanged.
