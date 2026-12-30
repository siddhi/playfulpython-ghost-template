# Editing a workshop

The local published page at `/ai-enhanced-coding/` uses Course with the original HTML outcomes card. The template also supports that format. New courses use a Markdown card for outcomes.

1. In Ghost Admin, open Pages and create a draft. Choose **Course** in page settings and add `#course`. Add `#homepage-course` only for homepage promotion. Both tags are required for that listing.
2. Set the title, the custom excerpt with the promise and intended audience, and an illustrated feature image with appropriate alt text.
3. Insert **Course · team workshop** once in the empty body using the card menu. The [saved Lexical snippet](course-snippet.json) is a source copy for maintainers. It is not a Ghost backup. Snippet changes only affect future insertions.
4. Keep the nine native dividers. They separate booking, problem, outcomes, labs, agenda, audience and benefits, feedback, inclusions, reading and FAQs. Extra dividers shift the template’s instructor and navigation targets. The instructor and closing action come from the theme.
5. Edit the booking HTML card, preserving the aside, classes and outline link. Edit outcomes in the Markdown card between dividers two and three. Keep a blank line after the heading. Use bold numbered titles and indent each supporting bullet three spaces for single-digit numbers. Align bullets with the first asterisk of the bold title. The template supplies the anchor and visual numbering. Avoid horizontal rules inside the card.

   ```markdown
   ## What you’ll learn

   1. **Navigate unfamiliar codebases**
      - Map the architecture.
      - Trace a request.
   2. **Plan features with AI**
      - Break a ticket into tasks.
      - Compare two designs.
   ```

6. Use H3 day headings and duplicate native toggles for modules and questions. Give each module a task and a skill. Keep two H3 and list pairs for the audience and benefits. Replace both sample quotes with attributed, approved feedback. Add the approved lab example and brochure in their respective sections. Recreate the three local bookmarks with verified public URLs before release.
7. **Participant feedback**, **What’s included** and **Get a taste of the workshop** are optional. To hide any of them, leave just its H2 heading between the dividers. Remove sample content and blank paragraphs. Keep all nine dividers and the headings. Adding content below a heading makes its section visible again.
8. Preview the page in order. Check the instructor appears once, test the outline, jump links, email, articles and downloads, and review at mobile and desktop widths. Confirm the instructor profile, activity split, lab schedule, licences, privacy, costs and support. Remove every placeholder and obtain approval before publishing.

## Manage the workshop catalog

Publish the workshop as a **page** with `#course`, then open **All workshops** at `/courses/#workshops` on your site. The catalog uses the page title, URL and custom excerpt. Check that the card opens the right page. A draft or a post with the same tag won't appear. Keep the Courses page itself free of `#course`.

| To change the listing | What to do in Ghost Admin |
| --- | --- |
| Move a workshop into the first group | Select **Featured** in page settings and update the page. Clear it to return to the ordinary group. |
| Change the title, summary or booking details | Edit the workshop page and click **Update**. Each group lists the most recently updated pages first. This doesn't change pathway order. |
| Promote a workshop on the homepage | Keep `#course` and add `#homepage-course`. Remove only `#homepage-course` to stop promotion while keeping the catalog listing. |
| Keep the page live but remove it from the catalog | Remove `#course` and update. This also removes it from homepage promotion and all visible pathways. |
| Take a workshop offline | Unpublish the page. Remove its slug from the Courses HTML card if the change is permanent. |

### Booking duration

In the booking HTML card before the first divider, keep **one** duration row inside the existing `<dl>`. Choose the matching example and replace the sample hours with the confirmed schedule.

```html
<dt>Duration</dt><dd>1 day · 6 hours</dd>
```

```html
<dt>Duration</dt><dd>2 days · 12 hours</dd>
```

The catalog reads whole days. Keep the tags, spacing, singular or plural spelling and middle dot exactly as shown through `·`. Only these two prefixes are recognized. For other lengths, describe the actual schedule accurately. A missing or unrecognized row leaves the card duration blank. A pathway shows a total only when every visible step has a recognized duration. Skipped steps contribute neither days nor workshops.

## Edit learning pathways

In **Pages → Courses**, keep the URL at `/courses/` and choose the **Catalog** template. Edit the existing HTML card. If starting from an empty page, insert one HTML card and paste the [full three-path example](REQUIREMENTS.md#4-editing-learning-pathways-in-ghost) or this smaller example. Keep the opening and closing script tags. The configuration is present in the public page source, so use only public information.

```html
<script type="application/json" id="learning-pathways">
{
  "pathways": [
    {
      "title": "RAG Engineering",
      "description": "Build AI applications grounded in your own data.",
      "courses": ["ai-enhanced-coding", "intro-rag", "rag-deep-dive"]
    }
  ]
}
</script>
```

- **Add or remove a pathway** by copying or deleting a complete object inside `pathways`. Separate adjacent objects with a comma. Move whole objects to change the column order and the order on phones.
- **Rename a pathway** by changing its nonempty `title`. The optional `description` takes plain text. HTML in either field appears literally.
- **Edit a sequence** by adding, deleting or moving quoted slugs in `courses`. Use `intro-rag` for `/intro-rag/`. The first slug is the first step. Reuse the same slug in multiple pathways as needed.
- **Rename a workshop** on its own page. Links pick up its current title automatically. If its URL changes, replace the old slug everywhere in the HTML card and update Courses too.

### Check the preview

Open **Preview** inside Ghost Admin before updating Courses. Check the headings, ordered links, counts and totals. Editing messages are designed for the embedded preview when Admin and the site share an origin and Admin runs under `/ghost/`. A standalone page won't show them.

| Symptom | What to check |
| --- | --- |
| Invalid JSON | Use straight double quotes around keys and strings. Match each bracket and brace. Remove comments and trailing commas. |
| An error names `pathways[0].courses[1]` | Indexes start at zero. Check the second slug of the first pathway against the workshop URL, published status and `#course` tag. |
| A pathway is missing | Check its title, description type and nonempty course list. Unknown slugs are skipped. A pathway needs at least one published, tagged workshop. |
| The diagram and jump link are both missing | Check that JavaScript is enabled, only one configuration card exists, its script ID and type match the example, and at least one pathway has a visible step. The workshop grid works without JavaScript. |

After correcting the card, preview again, click **Update**, then reopen Courses and follow the links on the public page. These edits require no theme rebuild.

## Verification

Run `npm run build` and `npm test` with local Ghost running. Course tests look up `workshop-preview-coding` and `workshop-preview-agents` in local Ghost SQLite. If the coding draft is absent they use the published local Course page at `/ai-enhanced-coding/`. Missing fixtures and other targets are skipped. Keep preview URLs and test artifacts private.
