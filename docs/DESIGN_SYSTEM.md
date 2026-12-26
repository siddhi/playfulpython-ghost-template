# Playful Python · The Sunday Review

Design specification for the proposed Ghost theme, based on the homepage mockup with the **Learn AI with Siddharta** workshop section. The image establishes the art direction and page hierarchy. The exact colors, font families, dimensions and smaller-screen behavior below are implementation choices derived from that image.

For the existing theme, see [the current design guide](../agent/DESIGN.md). For the editorial and business goals, see [the redesign strategy](../agent/REDESIGN.md).

## 1. Editorial identity

Playful Python should feel like a Sunday technology review written by a working developer. Give the writing the most space, make subscribing easy and present workshops as a way to practice what the reader has learned.

- **Make the headline the focal point.** Keep type on paper-colored surfaces. Put the illustration below the story summary so the headline remains readable with any artwork.
- **Organize the page with rules and whitespace.** A thin line groups related stories. A double rule belongs to the masthead. Reserve tinted backgrounds for the newsletter and workshops.
- **Use red with intent.** Repeat it in the masthead period, section labels, links and illustrations. The subscription button is the only solid red action on the homepage.
- **Let illustrations carry the playfulness.** Keep interface geometry simple. Use square corners, open columns and flat surfaces. Avoid drop shadows, floating panels, gradient overlays and tag pills.

## 2. Color

Use the role names throughout templates. Map them to the theme's custom properties in one place so a scheme or brand change does not require editing individual components.

| Token | Value | Application |
| --- | --- | --- |
| `--paper` | `#FCF8EF` | Main page background and open article columns |
| `--paper-soft` | `#FAF1DF` | Full-width workshop background |
| `--paper-deep` | `#F6EBD4` | Newsletter band and inline editorial notes |
| `--ink` | `#1B130F` | Masthead, headlines, body copy and principal rules |
| `--ink-secondary` | `#605349` | Dates, captions, descriptions and supporting metadata |
| `--rule` | `#887666` | Column separators, secondary rules and input borders |
| `--vermilion` | `#B32410` | Links, labels, registration dot, primary action and focus |
| `--vermilion-hover` | `#881B0C` | Hovered or pressed actions |
| `--field` | `#FFFFFF` | Email field and text on the solid red button |

Calculated contrast ratios for opaque colors, rounded to one decimal place.

| Foreground | On paper | On deep paper |
| --- | ---: | ---: |
| Ink | 17.3:1 | 15.5:1 |
| Secondary ink | 7.0:1 | 6.3:1 |
| Vermilion | 6.2:1 | 5.6:1 |

White on vermilion gives 6.6:1. Keep rule gray out of small text. Apply any paper grain to illustration assets only. Solid backgrounds keep text contrast predictable.

The reference shows a light edition. If retaining Ghost's dark switcher, start with warm near-black paper, cream ink and a lighter red accent. Validate every pairing and supply dark-compatible illustrations before enabling that edition. Avoid globally inverting images.

## 3. Typography

Use **Source Serif 4** for the publication voice and **Inter** for labels and controls. Source Serif 4 has the heavy cuts and true italics needed for the lead story. Use a system monospace stack for code. Load only the weights and styles used, prefer WOFF2 and use `font-display: swap`.

| Role | Family and weight | Desktop size / line height | Phone size / line height | Tracking |
| --- | --- | ---: | ---: | ---: |
| Masthead | Serif 900 | 120 / 120 | 42 / 46 | −0.055em |
| Lead headline | Serif 900 | 72 / 72 | 40 / 42 | −0.04em |
| Workshop heading | Serif 800 | 56 / 58 | 36 / 39 | −0.035em |
| Newsletter heading | Serif 800 | 36 / 40 | 28 / 32 | −0.025em |
| Secondary story or course | Serif 800 | 30 / 32 | 24 / 27 | −0.02em |
| Story summary | Serif 400 | 22 / 31 | 19 / 27 | Normal |
| Article body | Serif 400 | 20 / 32 | 18 / 29 | Normal |
| Navigation and text actions | Serif 700 | 18 / 24 | 16 / 22 | Normal |
| Section label | Inter 750 | 14 / 20 | 12 / 18 | 0.12em |
| Form and button | Inter 500 / 700 | 16 / 22 | 16 / 22 | Normal |
| Caption or date | Inter 500 | 14 / 21 | 13 / 19 | Normal |
| Code | Monospace 400 | 16 / 25 | 15 / 24 | Normal |

Sizes are CSS pixels at a 16px root. Implement text in rem and use unitless line heights. The display sizes are upper targets. Scale continuously between breakpoints and allow additional lines when readers enlarge text.

```css
:root {
  --font-editorial: "Source Serif 4", Georgia, "Times New Roman", serif;
  --font-ui: Inter, system-ui, sans-serif;
  --font-code: ui-monospace, "Cascadia Code", Consolas, monospace;
  --type-masthead: clamp(2rem, 11vw, 7.5rem);
  --type-lead: clamp(2.5rem, 6.5vw, 4.5rem);
  --type-section: clamp(2.25rem, 5vw, 3.5rem);
}
```

Set the masthead as live text, **Playful Python** followed by a vermilion period. Keep the proper space between words. Center the mark and fit it to one line at ordinary zoom. Use title or sentence case for headlines. Reserve uppercase for short labels and apply it with CSS. In “What is *Jev?* And why do we need it?” the italic phrase supplies emphasis without introducing a second color.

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

Center the page on a **1200px maximum content width**. Use 12 equal columns with a 32px gap on wide screens. Keep the masthead, rules, signup and workshop text on the same outer edges. Workshop paper can extend to the viewport edges. The reading column remains centered and narrower at about 65 characters per line, capped at 46rem.

| Viewport | Outer gutter | Story layout | Workshops | Navigation and signup |
| --- | ---: | --- | --- | --- |
| 1024px and up | 32–48px | Lead 8 columns, digest 4 | Three equal columns | Full nav, inline form beside copy |
| 768–1023px | 24px | Lead 7 columns, digest 5 | Three columns with 16px gaps | Wrap nav if needed, form below copy |
| Below 768px | 16px | Lead then digest | Stacked rows | Menu, AI Training and Subscribe visible, form below copy |

Use 1px solid ink rules at section boundaries. The masthead sits above a 4px double rule. Place 1px secondary rules in the center of column gaps with equal space on both sides. Replace vertical dividers with horizontal ones as columns stack. Never draw two adjacent rules at a shared boundary.

## 5. Homepage composition

```text
Independent technology writing                  By Siddharta Govindaraj
──────────────────────────────────────────────────────────────────────
                         Playful Python.
══════════════════════════════════════════════════════════════════════
Latest     Python     Artificial Intelligence    AI Training    About    Subscribe ↓
──────────────────────────────────────────────────────────────────────
● THE COVER STORY / AI                    │ ALSO IN THIS EDITION
Lead headline                             │ 01  Local AI
Summary and story link                    │ 02  Python
Wide editorial illustration               │ 03  Tools
──────────────────────────────────────────────────────────────────────
A letter from Siddharta                   Email address    Subscribe →
──────────────────────────────────────────────────────────────────────
PROFESSIONAL DEVELOPMENT                              View all courses ↗
Learn AI with Siddharta
Workshop format and audience
    Computer             │       Book and lens      │    Connected cubes
    AI-enhanced coding   │       Retrieval          │    Agents
──────────────────────────────────────────────────────────────────────
Explore Python                            │ Explore AI
──────────────────────────────────────────────────────────────────────
From the archive →
```

### Header

Set the publication descriptor and byline at opposite ends of the top line. On small screens keep the author and drop the descriptor first. Link the masthead to home and the byline to the author profile. Place **AI Training** in the primary navigation and give **Subscribe ↓** the red accent. Use ordinary links with real destinations. Keep search and account access in the navigation or compact menu.

### Lead story and digest

Use one featured post, falling back to the most recent post. Follow with three distinct stories, excluding the lead. Give the lead one topic label, an H1, a one- or two-sentence introduction, a descriptive action and a wide illustration. Keep the digest heading at H2 and story titles at H3. Use red two-digit numbers with a plain-language topic. Never crop titles to force a fixed grid height.

If artwork is absent, close the space and allow the text to set the height. If there are fewer than three supporting posts, show only those available. Avoid repeating the same story in the topic links immediately below.

### Newsletter

Frame the deeper cream band with a top and bottom rule. Use **A letter from Siddharta** and a one-line promise such as “Python lessons and AI experiments in your inbox.” Give the form roughly 45% of the row. Use a white email field with a visible border, an accessible label, and a solid red **Subscribe →** button. Both controls are at least 48px high. Below 480px stack them at full width.

| State | Treatment |
| --- | --- |
| Submitting | Keep the button width stable, show “Subscribing…” and prevent duplicate submits |
| Confirmation pending | Replace the form with “Check your inbox to confirm your subscription.” |
| Error | Preserve the email, explain the issue in text and allow retry |
| Confirmed subscriber | Offer the latest issue and newsletter preferences instead of another signup |
| Signup disabled | Remove the form and point to the public archive |

Check actual newsletter status where available. Account membership alone does not establish a subscription.

### Training

Place the workshop section immediately after signup. Align **Professional development** and **View all courses ↗** across the first row. Follow with **Learn AI with Siddharta** and one sentence on audience and lab time. Keep the catalog visible even when there is no scheduled cohort.

| Family | Illustration | Example outcome | Destination |
| --- | --- | --- | --- |
| AI-Enhanced Coding | Retro computer with a terminal prompt | Bring AI into your coding workflow. | AI-Enhanced Coding course |
| Retrieval Augmented Generation | Open book and magnifier | Build apps that use your data. | Introductory and advanced RAG options |
| Building Agentic Applications | Connected isometric cubes | Create agents that use tools. | Introductory and advanced agent options |

Share an illustration baseline and align calls to action at the bottom of each desktop column. Let long titles wrap naturally. On phones place artwork alongside the text when space permits and above it on very narrow screens. Use **Explore workshop** for one course and **Explore workshops** for a family. Point the catalog link to `/courses/`. Verify individual destinations before launch.

### Topic discovery and archive

Pair **Explore Python** and **Explore AI** in equal columns with red labels and underlined story titles. Link each label to its curated topic page. End with a clear archive link. Keep older pages reachable with normal anchors, including when JavaScript is disabled.

## 6. Illustration system

- **Cover art** uses a roughly 3:1 landscape canvas. Combine two or three simple forms with a subject-specific mark. The podcast example uses a sound wave across a red disc and a hatched circle.
- **Workshop art** uses matching 3:2 canvases. Draw recognizable objects with dark engraved outlines, fine crosshatching and one red detail. Match the visual weight across all three objects. Leave the paper visible around them.
- **Article figures** can be screenshots, plots or diagrams. Preserve technical accuracy and aspect ratio. Include selectable code or tabular values where readers need to copy information.
- Prefer SVG for geometric artwork and responsive raster sources for detailed engravings. Reserve image dimensions before loading. Use empty alt text for purely decorative images and describe meaningful information in figures.

## 7. Interaction and accessibility

Use underlines for inline links and a visible underline on hover for linked headlines. Pair red text actions with a descriptive verb. Keep arrows decorative and hide them from assistive technology. Use a 2px focus outline with a 3px offset, visible against the surrounding paper. Ensure at least 44px touch targets for standalone controls.

Limit transitions to 150ms color or underline changes. Keep the page still during reading. Respect reduced motion. Use native links and buttons, a skip link, landmark elements, one page H1 and logical heading order. Announce form feedback through a live region. Maintain readable content at 200% zoom and at 320px width.

### Post template family

Use one Sunday Review reading layout for the default post and all [five alternate templates](DESIGN.md#alternate-post-templates). Only the opening changes. Keep the compact masthead, paper background, type scale, rules, focus treatment and 46rem reading measure consistent. Wider openings may use the 64rem wide-card measure. Keep text and media in separate areas at every zoom level.

## 8. Applying the system to Ghost

| Responsibility | Existing source |
| --- | --- |
| Colors, fonts, spacing and typography | `assets/css/variables.css`, `assets/css/base/typography.css`, `partials/config.hbs` |
| Masthead, navigation and page alignment | `default.hbs`, `partials/site-sidebar.hbs`, `assets/css/base/common.css` |
| Story selection, digest and workshop order | `home.hbs`, `partials/loop.hbs`, `partials/post-card.hbs` |
| Ghost signup flow and newsletter settings | `partials/site-footer.hbs`, `assets/css/base/form.css` |
| Reading layout and code | `post.hbs`, `partials/review-content.hbs`, `assets/css/components/review-post.css` |
| Archive and pagination links | `index.hbs`, `tag.hbs`, `partials/review-pagination.hbs` |

Preserve Ghost's font overrides, member access rules, metadata and structured data. The current theme's 580px grid threshold and 18rem desktop sidebar belong to the existing layout. Scope the new grid to redesigned templates until the shared shell is migrated.

### Review checklist

- Compare the homepage at 320, 390, 768, 1024 and 1440px. Check long headlines, the RAG course name and navigation wrapping.
- Confirm that the top story, newsletter and training section appear in that order by keyboard and on screen.
- Test with missing artwork, delayed fonts, a signed-out visitor, a subscribed member and a failed signup.
- Confirm article links, topic pages, course destinations and archive pagination work with scripts disabled.
- Check light and any supported dark scheme for readable text, visible focus, diagram legibility and consistent rules.
