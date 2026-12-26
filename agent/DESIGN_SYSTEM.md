# Playful Python · The Sunday Review

The mascot mockup is the visual reference for the next revision of the shared Sunday Review layouts. The typography, lowercase labels and subtitle specified here take precedence over lettering in the image. See [page designs](DESIGN.md), [requirements](REQUIREMENTS.md) and [editor guidance](HOMEPAGE_EDITING.md) for behavior and content sources.

## 1. Editorial identity

Pair the structure of a newspaper with the curiosity of an illustrated science journal. Give the lead story the most space. Use the spotted python to welcome readers, deliver the newsletter and demonstrate what each workshop teaches.

- Keep text on warm paper, with open columns, generous margins and sparse hairlines. Keep ink and hatching inside illustrations.
- Reserve the strongest green fill for the primary action. Give navigation, topic labels and editorial links a quieter green treatment.
- Keep the writing conversational and the workshop outcomes specific. Avoid decorative badges, shadows and text over artwork.

## 2. Color

Use semantic roles across templates. These are implementation targets for the light edition.

| Token | Value | Application |
| --- | --- | --- |
| --paper | #FCF8EF | Page, lead story, workshops and archive |
| --sage | #EAF0DB | Newsletter band and quiet callouts |
| --ink | #1B130F | Wordmark, headlines, prose and primary rules |
| --ink-secondary | #605349 | Subtitle, dates, captions and metadata |
| --rule | #887666 | Thin separators and input borders |
| --forest | #326B36 | Masthead period, navigation, labels, links, focus and button background |
| --forest-hover | #204C28 | Hovered and pressed actions |
| --field | #FFFFFF | Email field and primary button text |
| --leaf | #79A83B | Python body and leaves |
| --gold | #E7B94C | Spots, sun and illustration highlights |
| --vermilion | #B32410 | Tiny illustration details such as the tongue or envelope seal |

Keep leaf and gold decorative. Underline inline links. In the dark edition, use warm near-black surfaces, cream text and a lighter green for links and focus. Give dark ink drawings a local paper backing. Check both schemes with Ghost overrides, including button text and keyboard focus.

## 3. Typography

**Libre Baskerville** gives the masthead and headings their identity. **Source Sans 3** carries body copy and all interface text. **Inconsolata** distinguishes code, commands and terminal output. Prefer WOFF2, load only the styles in use and use font-display swap. Respect Ghost heading and body overrides without changing the code stack.

| Role | Family and weight | Desktop size / line height | Phone size / line height | Tracking |
| --- | --- | ---: | ---: | ---: |
| Masthead | Libre Baskerville 700 | 80 / 92 | 32 / 39 | −0.035em |
| Subtitle | Source Sans 3 500 | 20 / 26 | 16 / 22 | 0.01em |
| Lead headline | Libre Baskerville 700 | 60 / 66 | 36 / 42 | −0.03em |
| Section heading | Libre Baskerville 700 | 42 / 50 | 30 / 37 | −0.025em |
| Newsletter heading | Libre Baskerville 700 | 30 / 37 | 24 / 30 | −0.02em |
| Secondary story or course | Libre Baskerville 700 | 26 / 33 | 22 / 28 | −0.015em |
| Article body | Source Sans 3 400 | 20 / 32 | 18 / 29 | Normal |
| Story summary | Source Sans 3 400 | 20 / 29 | 18 / 26 | Normal |
| Course description | Source Sans 3 400 | 18 / 26 | 16 / 24 | Normal |
| Navigation and text actions | Source Sans 3 600 | 16 / 22 | 16 / 22 | 0.01em |
| Section label | Source Sans 3 700 | 14 / 20 | 13 / 18 | 0.04em |
| Tag | Source Sans 3 600 | 14 / 20 | 13 / 18 | 0.02em |
| Field and button | Source Sans 3 400 / 700 | 16 / 22 | 16 / 22 | Normal |
| Caption or date | Source Sans 3 400 | 14 / 21 | 13 / 19 | Normal |
| Code block | Inconsolata 400 | 16 / 26 | 15 / 24 | Normal |

Use **lowercase** for small section labels, topic tags and category markers, including “field notes / local ai”, “ai / podcast” and “hands-on workshops”. Apply casing only to those display elements. Preserve Ghost tag names and URLs, proper names, headline capitalization, navigation, the subtitle and case-sensitive code. Keep buttons in sentence case.

Sizes are CSS pixels at a 16px root. Use rem and unitless line heights. Scale display text fluidly and allow wrapping at zoom. Use Inconsolata 500 at 0.9em for inline code, inherit line height and disable programming ligatures. Preserve spaces and scroll long examples within the code block.

~~~css
:root {
  --font-heading: "Libre Baskerville", Georgia, serif;
  --font-body: "Source Sans 3", system-ui, sans-serif;
  --font-ui: var(--font-body);
  --font-code: Inconsolata, ui-monospace, Consolas, monospace;
  --type-masthead: clamp(1.625rem, 8vw, 5rem);
  --type-lead: clamp(2.25rem, 5.5vw, 3.75rem);
  --type-section: clamp(1.875rem, 4vw, 2.625rem);
}
~~~

## 4. Spacing, grid and rules

Use a 4px base. Measure gaps between element boxes and remove default heading and paragraph margins inside composed sections.

| Gap | Typical use |
| ---: | --- |
| 4px | Icon alignment and small optical adjustments |
| 8px | Form controls, title to supporting line |
| 12px | Label to headline, description to text action |
| 16px | Stacked copy, compact section padding |
| 24px | Related stories, standard column gap, band padding |
| 32px | Feature columns and workshop content groups |
| 48px | Major section transitions on wide screens |
| 64px | Separation between long-form article sections where needed |

Center the page on a **1200px maximum content width**. Use 12 equal columns with a 32px gap on wide screens. Keep the masthead, rules, signup and workshop text on the same outer edges. Newsletter paper can extend to the viewport edges. The reading column remains centered and narrower at about 65 characters per line, capped at 46rem.

| Viewport | Outer gutter | Story layout | Workshops | Navigation and signup |
| --- | ---: | --- | --- | --- |
| 1024px and up | 32–48px | Lead 8 columns, digest 4 | Up to three columns | Full nav, inline form beside copy |
| 768–1023px | 24px | Lead 7 columns, digest 5 | Up to three columns with 16px gaps | Wrap nav if needed, form below copy |
| Below 768px | 16px | Lead then digest | Stacked rows | Menu, AI Training and Subscribe visible, form below copy |

Use single 1px rules above and below navigation, between digest entries and at the archive boundary. Put vertical rules halfway across column gaps. Remove them when columns stack. The sage newsletter band separates itself through color.

## 5. Homepage composition

~~~text
                     Playful Python.
         [mascot]    Exploring AI with Python
──────────────────────────────────────────────────────────────────
Latest       Python       AI       AI Training       About       Subscribe ↓
──────────────────────────────────────────────────────────────────
field notes / local ai                  │ More to explore
Running AI Models Locally               │ ai / podcast
Summary and story link                  │ What is Jev? And why do we need it?
Wide editorial illustration             │ python
                                        │ Supporting headline
                                        │ tools
                                        │ Supporting headline
[python + envelope] A letter from Siddharta    Email address   Subscribe →
hands-on workshops                                       View all courses ↗
Learn AI with Siddharta
Practical AI training for engineering teams.
   Python at laptop    │    Python reading    │    Python and nodes
   Course title        │    Course title      │    Course title
Explore Python →             Explore AI →              From the archive →
~~~

### Header

Start directly with the centered mascot and wordmark. Remove the old top strip entirely. Place the P-shaped python to the left of the complete linked title **Playful Python** with a decorative forest-green period. Center **Exploring AI with Python** directly underneath the title with an 8px gap. Keep both lines as live text. The subtitle is a paragraph, outside the heading outline. Keep linked author attribution in the footer or story metadata.

Align the mascot with the combined height of the two lines. At narrow widths shrink the mascot first and allow wrapping before clipping either line. Compact headers retain the subtitle with a smaller mark. Use one home link and empty alt text for the adjacent decorative mascot.

Keep AI Training and the newsletter or archive action readily available. Preserve the search, account, mobile menu and skip-link behavior. Follow Ghost navigation destinations.

### Lead story and digest

Use a lowercase topic label, H1, short introduction, underlined green story link and optional illustration. Separate the lead from **More to explore** with a hairline. Use an H2 for the digest and H3 for each linked headline. Give each story a lowercase topic label and space to wrap. Omit empty artwork and unused rows. Follow the [selection rules](DESIGN.md#how-ghost-chooses-articles).

### Newsletter

Use a full-width sage band with the python carrying a sealed envelope at left, **A letter from Siddharta** and the newsletter benefit in the middle, and the form at right. Give the form roughly 45% of the row, a labeled white field and forest-green **Subscribe →** button. Both controls are at least 48px high. Stack below 480px. On phones shrink or omit the illustration before reducing the input width.

| State | Treatment |
| --- | --- |
| Submitting | Keep the button width stable, show “Subscribing…” and prevent duplicate submits |
| Confirmation pending | Replace the form with “Check your inbox to confirm your subscription.” |
| Error | Preserve the email, explain the issue in text and allow retry |
| Confirmed subscriber | Offer the latest issue and newsletter preferences instead of another signup |
| Signup disabled | Remove the form and point to the public archive |

Check actual newsletter status where available. Account membership alone does not establish a subscription.

### Training

Use open ivory paper. Place **hands-on workshops** opposite **View all courses ↗**, followed by **Learn AI with Siddharta** and a short statement of who the workshops serve. Align illustrations, wrapping course names, optional summaries and green **Explore workshop →** links across each row.

Use [Ghost’s promoted courses](REQUIREMENTS.md#5-course-promotion-through-ghost). The mockup shows three examples. Hide the section when empty, use a horizontal feature for one, two equal columns for two and up to three columns per row for larger selections. Stack on phones. The catalog remains accessible from navigation.

### Topic discovery and archive

Use a quiet row of green links for **Explore Python**, **Explore AI** and **From the archive**. Preserve the existing topic selections, archive entries and pagination. Stack links on small screens.

## 6. Illustration system

Preserve the original mascot’s upright P silhouette, long left tail, inward curl, green scales, yellow spots, friendly eye and tiny forked tongue. Use transparent edges and fine ink hatching. Simplify the mark at small sizes so the curl remains recognizable. Keep the mark separate from the live wordmark.

- **Cover** — Use a subject-specific drawing, photo or diagram. The desktop computer, green terminal and golden sun illustrate local AI. The mascot is optional. Keep important details inside the existing 3:1 frame.
- **Newsletter** — Reuse the small envelope-carrying python as decoration beside the signup copy.
- **Workshops** — Use 3:2 artwork with comparable scale and baselines. Show the python using a laptop, reading with a magnifier or weaving through connected nodes. Store optional course art in Ghost. Avoid binding a pose to a card position.
- **Technical figures** — Preserve proportions and legible labels. Keep code and tabular values selectable. Reserve dimensions, use responsive sources and describe meaningful images. Decorative art takes empty alt text.

## 7. Interaction and accessibility

Underline inline actions and reveal an underline on linked headline hover. Keep arrows decorative. Use a 2px focus outline with 3px offset and at least 44px touch targets.

Limit transitions to 150ms color or underline changes. Keep the page still during reading. Respect reduced motion. Use native links and buttons, a skip link, landmark elements, one page H1 and logical heading order. Announce form feedback through a live region. Maintain readable content at 200% zoom and at 320px width.

### Post template family

Use one Sunday Review reading layout for the default post and all [five alternate templates](DESIGN.md#alternate-post-templates). Only the opening changes. Keep the compact masthead, paper background, type scale, rules, focus treatment and 46rem reading measure consistent. Wider openings may use the 64rem wide-card measure. Keep text and media in separate areas at every zoom level.

## 8. Applying the system to Ghost

| Responsibility | Existing source |
| --- | --- |
| Colors, fonts, spacing and typography | `assets/css/variables.css`, `assets/css/base/typography.css`, `partials/config.hbs` |
| Masthead, navigation and footer | [Header](../partials/review-header.hbs), [footer](../partials/review-footer.hbs), [shared styles](../assets/css/components/sunday-review.css) |
| Stories and discovery | [Homepage](../home.hbs), [cover](../partials/review-cover.hbs), [discovery](../partials/review-discovery.hbs) |
| Signup and workshops | [Newsletter](../partials/review-newsletter.hbs), [courses](../partials/featured-courses.hbs) |
| Reading and listings | [Content](../partials/review-content.hbs), [listing](../partials/review-listing.hbs), [pagination](../partials/review-pagination.hbs) |

Preserve member access, metadata, navigation and Ghost-managed content across all shared templates.

### Review checklist

- Verify the mascot, exact subtitle and absence of a top strip on full and compact headers. Inspect computed fonts for headings, prose, lowercase labels and code.

- Compare the homepage at 320, 390, 768, 1024 and 1440px. Check long headlines, the RAG course name and navigation wrapping.
- Confirm that the top story, newsletter and training section appear in that order by keyboard and on screen.
- Test with missing artwork, delayed fonts, a signed-out visitor, a subscribed member and a failed signup.
- Confirm article links, topic pages, course destinations and archive pagination work with scripts disabled.
- Check light and any supported dark scheme for readable text, visible focus, diagram legibility and consistent rules.
