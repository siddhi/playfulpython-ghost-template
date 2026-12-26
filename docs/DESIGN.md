# Playful Python page designs · The Sunday Review

The [Sunday Review design system](DESIGN_SYSTEM.md) gives readers a consistent masthead, navigation and footer across four layouts. The [homepage](#page-layout) leads with a headline. The [default post page](#default-post-page) opens with artwork above the headline. [Static pages](#static-pages) adapt the reading column to workshop and reference material. [Tag, author and archive pages](#tag-author-and-archive-pages) arrange stories in chronological rows.

## Page layout

The homepage opens with one cover story and a short digest. Readers can then subscribe, compare workshops, explore Python and AI, or continue through the archive. Ghost renders the content links in the initial HTML so readers can follow them without JavaScript.

The [homepage template](../home.hbs) uses [layout.hbs](../layout.hbs) directly. It keeps Ghost’s document metadata, language, text direction and scripts. The editorial layout has no sidebar. The masthead, stories, newsletter and workshop content share a centered column up to 1,200px wide. See the [homepage editing guide](HOMEPAGE_EDITING.md) for Ghost settings and publishing instructions.

| Section | What the reader sees |
| --- | --- |
| Masthead | A skip link, publication descriptor and linked author byline above the site title. The title links home and ends with a red period above a double rule. |
| Navigation | Latest, Python, Artificial Intelligence, AI Training, About and the newsletter or archive action. Search and member controls remain available. |
| Cover and digest | A red dot introduces the cover label. The headline, summary and story link precede the optional illustration. A rule separates the lead from **Also in this edition**, with red numbers and linked headlines. |
| Newsletter | **A letter from Siddharta** sits in a cream band between horizontal rules. The content changes with signup availability and reader status. |
| Training | **Learn AI with Siddharta** introduces the promoted workshops on a full-width tinted background. **View all courses** links to the catalog. |
| Discovery | **Explore Python** and **Explore AI** link to their tag archives. Each can also show one underlined article title. |
| Archive and footer | **From the archive** lists remaining first-page stories. Secondary navigation, social links, copyright and the optional color switcher close the page without another signup form. |

The [homepage stylesheet](../assets/css/components/sunday-review.css) uses Source Serif 4 for editorial text and Inter for labels and controls. Warm paper, dark ink and thin rules organize the page. Vermilion highlights links, numbers, focus outlines and the signup button. In dark mode, transparent illustrations retain a light backing so their ink remains legible.

## How Ghost chooses articles

Ghost selects stories in reading order. Each later section excludes the stories already selected above it by post ID.

1. **Cover story.** Choose the most recently published featured post. If none is featured, choose the newest published post. Its title is the page’s only H1. Show the primary topic when available and mark restricted stories for readers without access. Use the custom excerpt when present. Only public posts can fall back to a 40-word preview.
2. **Digest.** Select the three newest published posts other than the cover. The section title is an H2 and the stories are H3s. Omit the digest when no other posts exist. On an empty site, use the publication title as the H1.
3. **Explore Python.** Select the newest remaining article carrying the public tag with slug `python`. The heading links to `/tag/python/`.
4. **Explore AI.** Request the two newest remaining articles tagged `ai`. If the first is already the Python selection, use the second. The heading links to `/tag/ai/`.
5. **Archive.** Start with Ghost’s first page of posts, currently 12, and omit titles already shown in the cover, digest and topic sections. Preserve chronological order and link to Ghost’s next page with **Older posts**.

The topic tag can be any public tag on a post, even if another tag supplies its cover or digest label. Python gets first choice when an article carries both tags. If no distinct article remains for a topic, its heading still links to the complete tag archive. For example, if the cover and digest use all four AI articles, **Explore AI** shows only the heading.

With four or fewer published posts, the cover and digest already contain every story. Both topic links remain visible and the archive anchor offers **Back to the edition**.

The selection logic lives in [review-discovery.hbs](../partials/review-discovery.hbs), [review-topic-selection.hbs](../partials/review-topic-selection.hbs) and [review-archive.hbs](../partials/review-archive.hbs). [review-topics.hbs](../partials/review-topics.hbs) renders the headings and optional titles.

## Newsletter and member access

The [header](../partials/review-header.hbs) uses Ghost Portal for account access. When custom authentication pages are enabled, sign-in uses the published custom sign-in page if available and falls back to Portal.

| Reader state | Header and [newsletter band](../partials/review-newsletter.hbs) |
| --- | --- |
| Signed out, signup open | **Subscribe** jumps to the labeled email form. The form targets the active newsletter whose name matches `@custom.homepage_newsletter`, locally **Playful Python**. |
| Submitting or awaiting confirmation | Disable repeat submissions while Ghost processes the request. On success, ask the reader to check their inbox. On error, announce the failure and keep the address for retry. |
| Signed in | **Newsletter** jumps to preferences. The latest published post tagged `newsletter` appears only after the [account lookup](../assets/js/review-signup.ts) confirms membership in the selected newsletter. Preferences remain available if the lookup fails. |
| Invite-only or signup disabled | Both the header and band link to `/#archive`. |

## Workshop selection and artwork

[Featured courses](../partials/featured-courses.hbs) queries published Ghost pages with `filter="tag:hash-course+tag:hash-homepage-course"` and `limit="all"`. Editors add `#course` for catalog classification and `#homepage-course` for promotion. Removing the promotion tag keeps the page published. Ghost 6 caps this query at 100 results by default.

Each [course card](../partials/course-card.hbs) uses the page title, optional custom excerpt, optional feature image and a direct link. With no qualifying pages the whole section disappears. **AI Training** still links to `/courses/`.

The [image partial](../partials/review-image.hbs) reserves a 3:1 frame for the cover and 3:2 for workshop artwork. It uses Ghost’s alt text, responsive raster sources and directly scalable SVGs. The cover image loads at high priority. Workshop images load lazily.

## Responsive behavior

| Viewport | Stories and discovery | Navigation, newsletter and workshops |
| --- | --- | --- |
| 1024px and wider | Cover and digest split 8:4. Topics share two equal columns. | Full navigation. Newsletter copy and form sit side by side. Workshops use up to three columns. |
| 768–1023px | Cover and digest split 7:5. Topics stay side by side. | Navigation can wrap. The form moves below the copy. Three workshop columns use smaller gaps. |
| 480–767px | Cover precedes digest. Topics stack with horizontal rules. | Compact menu. Email and button share a row. Workshop art sits beside the text when present. |
| Below 480px | Single column with 16px outer gutters. | Email and button stack at full width. Workshop art sits above the text. |

At 768px and wider, a single workshop spans the row, two share it equally and four or more wrap into additional rows of three. Titles wrap without truncation and actions align along the bottom of each row.

On phones, the [menu control](../assets/js/review-menu.ts) leaves training and the newsletter or archive action visible when closed. Escape closes the menu and returns focus to its button. Without JavaScript, the navigation links remain visible.

## Default post page

The [default post template](../post.hbs) shares the homepage navigation and footer. A smaller masthead, capped at 4rem, leaves more room for the article. The article stays in one centered column up to 46rem wide, with 16px outer gutters on phones. The [post stylesheet](../assets/css/components/review-post.css) defines the reading layout. The [alternate post designs](#alternate-post-templates) extend this layout with five different openings.

### Article opening

**The headline always sits below the feature image and its caption.** The [title partial](../partials/review-title.hbs) places each element in normal document flow. The H1 has a solid paper background behind it, so its contrast stays consistent with light, dark or busy artwork. Long titles wrap downward without overlapping the image, including when readers enlarge the text.

| Reading order | Treatment |
| --- | --- |
| Feature image and caption | The image fits inside the column without cropping. Its frame scales from 10rem to 21rem high. An optional caption sits centered beneath it in secondary ink. Without an image, the article starts with the headline and leaves no reserved space. |
| Headline, topic and summary | A heavy serif H1 scales from 2.25rem to 3.625rem. The optional primary topic links to its archive in vermilion uppercase text. The optional custom excerpt follows in 19–22px serif type. |
| [Byline and actions](../partials/review-post-meta.hbs) | Linked authors sit above the publication date, reading time and optional revision date. **Share** opens a dialog. **Jump to comments** appears when the reader can access the comments section. The controls wrap on narrow screens. A thin rule closes the row. |
| On this page | For readers with access, the internal tag `#table-of-content` enables an inline list of H2 and H3 links. Subsections are indented and the active link turns bold vermilion. The list stays hidden without matching headings or JavaScript. |

When editors add the internal tag `#hide-title` or turn off Ghost’s title and feature image setting where available, the entire title block, including the topic and excerpt, disappears. Editors supply a single H1 in the body. The [post editing guide](POST_EDITING.md) covers this setting and the `#revised` tag.

### Reading and technical examples

The [article body](../partials/review-content.hbs) uses Source Serif 4 at 18–20px with 1.6 line spacing, subject to Ghost’s font overrides. Paragraphs have 1.25rem of separation. Section headings get 2.5rem of space above them. Underlined vermilion links and a vertical rule beside italic quotations distinguish them from the surrounding prose.

Code uses 15–16px system monospace. Code blocks preserve indentation, and long lines and tables scroll within their own bounds. With JavaScript, a keyboard-accessible [Copy code button](../assets/js/review-code.ts) above each block reports success or offers manual selection if copying fails. Wide cards can extend to 64rem. Full-width cards extend to the viewport gutters.

### End of the article and member access

Readers with access see public tags, linked author names, available bios and social links. Thin rules separate the credits, one suggested destination and optional comments. The [next-step selection](../partials/review-next.hbs) favors a uniquely matched public workshop, then a uniquely matched lesson, then another article on the same primary topic. If none qualifies, the section disappears. The [newsletter band](#newsletter-and-member-access) returns to the wider site column above the footer.

Readers without access see Ghost’s permitted preview and membership prompt. The contents list, credits, recommendation, comments and newsletter band are omitted. When signup is open, the header’s newsletter action links to the homepage signup section.

## Alternate post templates

All five choices in Ghost use the default post’s compact masthead, navigation, reading column, byline, actions and footer. They use the inline contents list and end-of-article links described above. They share typography, code controls, member access rules and newsletter placement.

| Ghost template | Article opening |
| --- | --- |
| [Centered](../custom-post-centered.hbs) | Keep the cover inside the 46rem column. Center the headline, topic and summary beneath it. Return to left alignment for the byline and body. |
| [Classic](../custom-post-classic.hbs) | Let the cover span the wide card area up to 64rem. Place its caption below it, then return to the 46rem column for the left-aligned headline and text. |
| [Inline image](../custom-post-inline-image.hbs) | Within a 64rem opening, place the headline, topic and summary on the left and the figure on the right. At widths below 1024px, stack text then figure. Place the byline below both. Without artwork, use the reading column alone. |
| [No image](../custom-post-no-image.hbs) | Start with the headline even when Ghost has a feature image. Omit the cover and caption here while keeping artwork available for listings and social previews. |
| [Video](../custom-post-video.hbs) | For readers with access, move the first video or embed card, including its caption, above the headline. Leave later cards in place. Without JavaScript or with the title block disabled, keep all cards in the body. Without an eligible card, start with the headline. |

Keep artwork uncropped and captions directly beneath their media. Preserve 16px phone gutters. When the title block is disabled, respect the [default title setting](#article-opening) across all five templates. Never move media out of a locked preview.

## Static pages

The [default page](../page.hbs) and [wide page](../custom-page-wide.hbs) share the [page layout](../partials/review-page.hbs). Both use the compact post masthead. The header’s newsletter action takes readers to `/#newsletter` when signup is open. Otherwise **Archive** leads to `/#archive`.

| Template | Content width | Typical use |
| --- | --- | --- |
| Default | Centered reading column up to 46rem | About, policies, the course catalog and workshop descriptions |
| Page Wide | Full publication column up to 75rem | Comparison tables, galleries and layouts that need more horizontal space |

The optional feature image and caption precede the H1 and custom excerpt. A thin rule separates the opening from the body. When the editor hides the title and feature image, the body starts immediately and supplies its own H1. The [page editing guide](PAGE_EDITING.md) explains how to avoid duplicate headings.

Pages share the [article typography and technical examples](#reading-and-technical-examples). They omit post metadata, credits, next-lesson suggestions and comments. Restricted pages retain Ghost’s public preview and access prompt. The footer follows the content without an additional newsletter band.

### Catalog and workshops

**AI Training** opens the editor-maintained catalog at `/courses/`. Editors choose the order and wording of the links in the page body. On a workshop tagged `#course`, **← View all courses** appears above the opening, even when the editor hides the generated title. Removing `#homepage-course` ends [homepage promotion](#workshop-selection-and-artwork) while keeping that return link and the workshop URL intact.

## Tag, author and archive pages

The [shared listing](../partials/review-listing.hbs) keeps the compact masthead, introduction, story rows and footer on the same 1,200px grid. Each page repeats the collection name as its only H1, with **Page X of Y** in vermilion above it. A double rule separates the introduction from the filters or first story.

| View | Introduction | Links and filters |
| --- | --- | --- |
| [Tag](../tag.hbs) | Tag name, optional description and optional illustration | Python and Artificial Intelligence mark their corresponding navigation links as current. The active topic remains visible when filters are enabled. |
| [Author](../author.hbs) | Author name, optional bio and an optional circular portrait measuring 8rem across | Website and social links sit beneath the bio. The list remains scoped to the author, with no topic filter bar. |
| [Archive](../index.hbs) | **Archive** and the current page count | **All** is current when filters are enabled. The first page belongs to the homepage edition. |

The Ghost setting `@custom.tags_filters_list_enabled` controls the [topic filters](../partials/tags-filters-list.hbs) on tag and archive listings. The links wrap below the introduction. **All** returns to `/#archive`. On a tag page, the current topic comes next, followed by other public topics with posts in descending post-count order. Vermilion text, a heavier underline and `aria-current` identify the active choice.

### Story rows

The [listing stylesheet](../assets/css/components/review-listing.css) separates entries with thin rules. Each linked H2 opens the original post. A custom excerpt appears only when supplied, followed by linked author names. On an author page, only co-authors appear in the row. The date and first public topic use compact Inter text. A topic that repeats the current tag is omitted. Readers without access see **Members only** alongside the date.

| Viewport | Reading order and alignment |
| --- | --- |
| 768px and wider | The left 16% holds the date, access label and topic. The headline, excerpt and authors occupy the middle. Optional artwork takes the right 22%. Without artwork, the text spans the remaining columns up to 46rem. |
| Below 768px | Metadata, headline, excerpt, authors and optional artwork stack in that order. The introduction also stacks, with its image after the text. Links wrap within the phone gutters. |

Illustrations fit inside frames 8–12rem high without cropping. Descriptions and excerpts stay within 65 characters per line. An empty collection shows **No posts yet.** and a **Latest** link back to the homepage.

### Moving between pages

**Newer posts** and **Older posts** are the only pagination controls. Each opens a separate page in Ghost’s collection order. There is no Load More button or infinite scrolling. Readers can reach the footer after the last story on the current page, bookmark their place and use browser Back with or without JavaScript.

The [pagination links](../partials/review-pagination.hbs) sit centered below the last row in a **Post navigation** landmark. Underlined vermilion links have a minimum height of 44px and wrap on narrow screens. Each accessible name includes the destination page number and total. The arrows are decorative.

| Current page | Toward newer stories | Toward older stories |
| --- | --- | --- |
| First of several | — | **Older posts →** |
| Middle | **← Newer posts** | **Older posts →** |
| Last of several | **← Newer posts** | — |

A lone link is centered. A single-page collection omits the navigation entirely.

Tag and author links keep the current collection’s URL prefix. For example, **Newer posts** on `/tag/python/page/2/` returns to `/tag/python/`. The root archive shares its first page with the homepage [cover, digest, topic selections and archive](#how-ghost-chooses-articles). **Older posts** at `/#archive` opens `/page/2/`, where **Newer posts** returns directly to `/#archive`.

## 404 page

[The 404 template](../error-404.hbs) uses the compact Sunday Review masthead and footer. A small 404 label sits above **Page not found**. The explanation and two underlined links share a centered 46rem reading column. The links wrap at narrow widths. The skip link moves focus to the message, followed by **Back to home** and **Browse the archive** in keyboard order.

The document title starts with **Page not found**. Ghost supplies the status code and site URL. Neither recovery link needs JavaScript or a post query. The shared header can look up the sign-in page when custom authentication pages are enabled.
