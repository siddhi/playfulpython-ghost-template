# Course catalog and learning pathways checklist

Follow the [catalog requirements](REQUIREMENTS.md), [Sunday Review design system](DESIGN_SYSTEM.md) and [local testing instructions](../AGENTS.md). Use the [mockup](course-catalog.html) for layout. Ghost supplies the workshop data and pathway definitions.

## 1. Verify Ghost behavior before building

- [x] Check Ghost status, local installation path, URL and active theme. Record the existing `/courses/` content, links, homepage promotions and member access before changing local data.
- [x] Inspect the existing page templates, course booking markup and [course editing workflow](COURSE_EDITING.md). Choose a template scoped to `/courses/` that preserves the shared navigation, footer and access rules.
- [x] Test the [example HTML card](REQUIREMENTS.md#4-editing-learning-pathways-in-ghost) on a local draft. Save, reopen and preview it. Verify Ghost preserves the script type, ID and JSON in rendered content.
- [x] Identify how to distinguish Ghost editor preview from public views. Verify that preview diagnostics can be kept private.
- [x] Test the published pages query with featured and ordinary courses updated at different times. Verify internal tag filtering, full collection retrieval and both sort keys.
- [x] Check one-day and two-day booking cards for a reliable machine-readable duration. Document the source, unit and missing-value behavior. If needed, define a consistent field in the booking card and update the editing guide before enabling totals.

## 2. Build the server-rendered catalog

- [x] Preserve the catalog URL and keep the catalog page itself free of `#course`. Replace the manual index and repeated descriptions with a short introduction, mascot, workshop grid and optional pathway section.
- [x] Retain the offer to tailor training, the 20-person limit and the minimum 50% of time spent on labs and discussion.
- [x] Fetch published `pages` with `filter="tag:hash-course"`, `order="featured desc, updated_at desc"` and `limit="all"`. Keep `#homepage-course` exclusive to homepage promotion.
- [x] Render one accessible link per card using the Ghost title and URL. Include “View workshop”, a visible featured label where applicable, custom excerpt and reliable duration when available. If using artwork, use the feature image and alt text.
- [x] Omit missing optional fields cleanly. Provide an empty state for zero workshops. Ensure all workshop links work without JavaScript.
- [x] Expose the slug, current title, URL and optional duration from the same rendered collection for pathway lookup. Avoid a second manually maintained course list.

## 3. Read and validate the pathway card

- [x] Render the catalog page’s single HTML card through Ghost. Scope the TypeScript initializer to the catalog and register it through the theme entry point.
- [x] Read `script#learning-pathways[type="application/json"]` as text and parse it safely. Handle a missing card, blank input, invalid JSON, an invalid root object and an empty `pathways` array.
- [x] Validate each pathway’s nonempty title, optional plain-text description and ordered array of course slugs. Reject URLs and paths in place of slugs.
- [x] Resolve slugs against published cards only. Skip invalid entries and unresolved steps, drop empty pathways and retain other valid paths. Support a course appearing in several paths or none.
- [x] Preserve both array orders independently of catalog sorting. Count visible steps and sum their durations only if every visible step has a reliable value.
- [x] Show actionable preview-only errors identifying the affected field or slug. Keep raw configuration out of the visible page and diagnostics and unpublished course details out of public output.

## 4. Render the diagram and responsive layout

- [x] Build a shared heading branching into pathway columns. Include each title, optional description, workshop count and complete duration when known. Use correct singular and plural labels.
- [x] Render steps as ordered lists of links with current Ghost titles and URLs. Insert configuration labels as plain text. Use decorative connectors that do not affect reading order.
- [x] Reveal the diagram, “Explore learning pathways” link and any optional grid callout only after rendering at least one valid pathway. Exclude the callout from workshop counts.
- [x] Explain that teams may skip or combine modules. Include a working return link to “All workshops”.
- [x] Apply the theme typography, warm paper, green links, fine rules and consistent card spacing. Align actions, allow long titles to wrap and adapt the grid from three to two to one column.
- [x] Stack complete pathways on small screens. Keep each heading with its steps and preserve sequence without relying on color or connectors. Add visible keyboard focus styles.

## 5. Configure the local page and document editing

- [x] Preserve a recoverable copy of the original local page before replacing its manual listings. Apply the catalog template and add the example HTML card once. Verify saved content after reopening SQLite and rendering the saved Lexical card with Ghost.
- [x] Document publishing, featuring, updating and removing workshops, including the distinct homepage tag and duration convention.
- [x] Document how to add, remove, rename and reorder pathways and steps, reuse courses, update references after slug changes and correct JSON errors in preview.
- [x] Review the example sequences with the published inventory. The JSON includes AI-Enhanced Coding in both specialist paths. Leave Prompt Engineering out until it has a published course page. Keep all sequences editable in Ghost.

## 6. Automate acceptance checks

- [x] Add Playwright coverage for catalog membership, featured-first ordering, descending update times within each group, unique cards and correct destinations. Exclude posts, drafts and untagged pages.
- [x] Cover zero, one, five and more than six workshops, missing optional fields, long titles and JavaScript-disabled navigation.
- [x] Check the example JSON yields 3, 3 and 5 steps and, with the example durations, 5, 5 and 8 days. Verify shared courses, independently reordered paths and steps, updated titles and working node links.
- [x] Test absent, blank and malformed JSON, invalid schema, empty arrays, mixed valid and invalid paths, unknown or unpublished slugs and paths with no surviving steps. Assert no orphan jump links or broken catalog.
- [x] Check that missing duration suppresses the affected total, skipped steps are excluded from counts and totals, and markup in labels renders as text.
- [x] Keep parallel viewport tests read-only. Run shared-content changes serially on verified local Ghost and restore the baseline between cases.

## 7. Verify in Ghost and sign off

- [x] Run `npm run build` and `npm test`. Check exit codes and inspect failures before rerunning.
- [x] Rerun the full suite after fixes and review any remaining failures.
- [x] Using local SQLite, publish, edit, feature, unfeature, untag and unpublish courses without rebuilding. Verify both sorting groups and confirm that a course with only `#course` stays off the homepage.
- [x] Reorder the JSON arrays and change a course title. Verify the saved order, updated links and independent catalog sorting. Compare preview diagnostics with anonymous public output.
- [x] After tests, capture and inspect `/courses/` at 320, 390, 768, 1024 and 1440 px. Check wrapping, alignment, connectors, reading order, mobile stacking, focus, jump links and horizontal overflow.
- [x] Navigate by keyboard and follow course links with JavaScript disabled. Confirm the homepage, individual course pages, shared navigation and member access still work.
- [x] Restore temporary test data and the original Ghost running state. Keep screenshots and traces out of Git. Report automated results, manual checks and unverified cases separately.

### Verification record

The user requested direct SQLite changes for this verification pass. The checks below cover stored content and Ghost output. They do not establish that the Ghost Admin UI saves a card unchanged or displays its preview in the same frame.

- **Baseline** — Ghost 6.85.1 at http://localhost:2368/ used the playfulpython theme. The six links in order were ai-driven-coding, ai-enhanced-coding, agentic-deep-dive, intro-agentic, intro-rag and rag-deep-dive. Only intro-agentic and intro-rag appeared in homepage training. Anonymous visitors saw the member gate on /parsing-data-using-pyparsing/.
- **Serial scenarios** — Run `node tests/catalog-scenarios.cjs` from this theme with local Ghost running, the six-page baseline intact and no concurrent edits or tests. This writes temporary local data. The [runner](../tests/catalog-scenarios.cjs) backs up affected records under the ignored playwright-report directory and checks restoration after each case. All five scenarios passed. The example totals were 5, 5 and 8 days with complete booking rows. The baseline omits incomplete totals.
- **Preview** — A second SQLite connection reopened the draft. Ghost's Lexical renderer preserved the script and the draft preview returned the expected JSON. A simulated same-origin Admin parent displayed field and slug warnings from the real catalog. The standalone public page showed neither.
- **Read-only checks** — The build succeeded and all 155 tests passed across five Chromium projects. With scripts disabled, Tab and Enter reached the first workshop through Skip to content. All six destinations returned HTTP 200.
- **Visual review** — Full-page captures under test-results/screenshots showed one column at 320 and 390 px, two at 768 and three at 1024 and 1440. Pathways stacked below 1000 px. Titles wrapped, actions aligned, connectors followed the lists and no horizontal overflow was measured.
- **Cleanup** — The original manual page remains in playwright-report/catalog-original/page.json. Both scenario backups matched the restored records. Ghost started and ended stopped.

## Optional follow-ups

- [ ] Save a reusable starter HTML card as a Ghost snippet.
- [ ] If standalone pathway sales pages are introduced, support an optional pathway destination URL.
