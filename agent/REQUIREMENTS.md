# Course catalog and learning pathways

## 1. Purpose and scope

Redesign [the Courses page](http://localhost:2368/courses/) so engineers can compare individual workshops and training managers can plan a sequence for their team. After the initial theme implementation, editors must be able to manage both through Ghost Admin without a theme change or rebuild.

Use the [responsive mockup](course-catalog.html) and [Sunday Review design system](DESIGN_SYSTEM.md) as visual references. The mockup illustrates the layout with sample data. Ghost determines the actual courses, featured status and ordering.

Keep the existing catalog URL, individual [course sales pages](COURSE_PAGE_REQUIREMENTS.md), homepage promotion rules, navigation and member access intact. This milestone does not require separate pathway pages.

## 2. Page layout

1. Open with a short introduction to hands-on AI training for engineering teams. Retain the offer to tailor training, the limit of 20 participants per batch and the commitment to spend at least half the time on labs and discussion. Pair the introduction with the Playful Python mascot.
2. Present **All workshops** as a compact grid with a direct link to **Learning pathways** when pathways are available. Replace the manual course index and repeated long descriptions with links to the individual course pages.
3. Show the visual pathway diagram below the cards and provide a link back to the workshops. Explain that sequences are suggestions and teams can combine modules or skip familiar topics.

Use warm paper, serif headings, green links, fine dividing lines and consistent card spacing. Keep the grid easy to scan, with three columns on wide screens, two at intermediate widths and one on phones. Allow any course count. The optional pathway callout shown in the mockup is a navigation aid and must never count as a course.

## 3. Dynamic workshop catalog

Fetch all published Ghost **pages** tagged `#course` using the internal tag slug `hash-course`. Exclude posts, drafts, unpublished pages and untagged pages. Keep the catalog page itself untagged. The extra `#homepage-course` tag only controls homepage promotion.

```hbs
{{#get "pages" filter="tag:hash-course" order="featured desc, updated_at desc" limit="all"}}
    {{!-- Render one linked card per page. --}}
{{/get}}
```

Show featured courses first, newest update first within that group. Follow with all other courses, also newest update first. Use Ghost's Featured checkbox and update timestamp. A course appears once in the grid regardless of pathway membership. Do not hard-code course names, URLs, counts or positions in the theme.

| Card content | Ghost source |
| --- | --- |
| Title and destination | Page title and Ghost URL |
| Short outcome or audience summary | Custom excerpt |
| Featured indicator | Featured checkbox, with a visible text label |
| Duration | Course booking information, when reliably available |
| Optional illustration | Page feature image and alt text |

Make the whole card a single accessible link with a clear “View workshop” action. Align actions across each row. Let long titles wrap. Missing excerpts, images or durations must leave a usable card without empty placeholders. Keep the catalog server-rendered and navigable without JavaScript. Show a brief empty state when no courses qualify.

## 4. Editing learning pathways in Ghost

Use **one HTML card** in the body of the Courses page. Store the configuration as non-executable JSON in a script element with the unique ID `learning-pathways`. Editors can add, remove, rename and reorder pathways and their courses in this card. No pathway tags, separate pages or theme edits are required.

Example HTML card using the five workshops currently linked from the catalog.

```html
<script type="application/json" id="learning-pathways">
{
  "pathways": [
    {
      "title": "RAG Engineering",
      "description": "Build AI applications grounded in your own data.",
      "courses": ["ai-enhanced-coding", "intro-rag", "rag-deep-dive"]
    },
    {
      "title": "Agent Engineering",
      "description": "Build and evaluate agents that use tools.",
      "courses": ["ai-enhanced-coding", "intro-agentic", "agentic-deep-dive"]
    },
    {
      "title": "Full AI Application Development",
      "description": "Progress from AI-assisted coding to retrieval and agents.",
      "courses": [
        "ai-enhanced-coding",
        "intro-rag",
        "rag-deep-dive",
        "intro-agentic",
        "agentic-deep-dive"
      ]
    }
  ]
}
</script>
```

- The root object contains a `pathways` array. Each entry has a nonempty `title`, an optional plain-text `description` and a `courses` array of page slugs without slashes or domains.
- Array order determines pathway order from left to right and course order from top to bottom. Preserve both on mobile. Featuring or updating a course must never reorder a pathway.
- A workshop can belong to multiple pathways or none. Resolve slugs against the same published course collection used for the grid. Use current titles and URLs. Keep course metadata out of the JSON.
- When changing a course slug, update every reference in the HTML card. Use valid JSON with double quotes, no comments and no trailing commas. Save the page to publish changes.
- The example is illustrative. It includes AI-Enhanced Coding in both specialist paths. The mockup starts those paths at the introductory workshop. Editors choose the final sequences. The old catalog mentions Prompt Engineering without a linked course page. Include it only once a matching course exists.

## 5. Pathway diagram

Use a shared heading such as **Building AI applications** branching into parallel pathway columns. Give each column a distinct heading, description when supplied, workshop count and total duration when known. Connect the course links vertically to show progression. Each node opens the corresponding workshop page.

Use semantic ordered lists and decorative connectors. Keep the sequence understandable without color or connector lines. Stack complete pathways on small screens, retaining each heading with its steps. Avoid a fixed-width canvas, clipped labels and horizontal scrolling.

Calculate counts from visible courses and sum durations separately for each path. Omit the total if any visible step lacks a reliable duration. Never present a partial sum as the full duration. The existing [course editing workflow](COURSE_EDITING.md) uses a booking HTML card. Confirm a consistent machine-readable duration source and unit during implementation before enabling totals.

## 6. Validation and fallback behavior

- Parse the card as data, validate its structure and render labels as text. Use Ghost-provided course URLs. Never evaluate the JSON as code or display raw configuration to visitors.
- If the card is absent, empty or malformed, keep the catalog usable. Hide the diagram and links to it when no valid pathways remain, including when JavaScript is unavailable.
- Skip invalid entries and unknown, unpublished or untagged courses. Preserve the order of remaining steps, recalculate counts and omit paths with no visible steps. Keep other valid paths available.
- Provide actionable diagnostics in editor preview for invalid JSON, malformed entries and unresolved slugs. Keep diagnostics and unpublished content out of public output.

## 7. Acceptance checks

- Publish, edit, feature, unfeature, untag and unpublish course pages in Ghost Admin. Verify membership and both sorting groups without rebuilding. Check a course tagged only `#course` appears in the catalog without homepage promotion.
- Test zero, one, five and more than six courses, long titles and missing optional fields. Verify each card and pathway link opens the correct page.
- Paste the example card into Ghost, save, reopen and verify it survives the editor round trip. With the listed one- and two-day workshops, expect 3, 3 and 5 courses totaling 5, 5 and 8 days respectively when durations are available.
- Reorder pathways and steps, reuse a course across paths and update a course title. Verify catalog sorting and pathway sequencing remain independent.
- Test absent and invalid JSON, an empty array, an unknown slug, a draft course, a missing duration and a path with no remaining courses. Check preview diagnostics and public fallbacks separately.
- Review at 320, 390, 768, 1024 and 1440 px. Check keyboard navigation, visible focus, reading order, wrapping, connectors, jump links and horizontal overflow. Disable JavaScript and follow the course links.
- Confirm homepage promotions, individual workshop pages and member access remain unchanged.

## 8. Optional extensions

Save a starter HTML card as a Ghost snippet for reuse. If a pathway later gets its own sales page, an optional pathway URL could link to it. Neither extension is required for the catalog.
