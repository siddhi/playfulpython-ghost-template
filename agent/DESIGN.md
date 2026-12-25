# Playful Python theme design

Playful Python is a Ghost 6+ publication theme. The homepage gives readers several ways to find an article through images, titles and topics. Inside a post, the layout narrows to a reading column with supporting navigation alongside or below it. Keep those two reading modes distinct when adding features.

## Layout and responsive behavior

`layout.hbs` owns the HTML document, locale and text direction. `default.hbs` wraps most views in the site navigation, header, main container and footer. The site sidebar is global navigation. The post sidebar belongs to the current article.

| Viewport | Post grid | Navigation |
| --- | --- | --- |
| Below `sm` (580px) | One column, 1.5rem gaps | Logo and menu/search trigger |
| From `sm` | Two columns, 2rem gaps | Navigation drawer |
| From `lg` (64rem) | Three columns | Navigation drawer |
| From `xl` (80rem) | Three columns | Fixed 18rem left sidebar, search and account actions in the header |

Use `.container` for shared alignment. It centers content within 92rem. Horizontal padding is 3rem, drops to 2rem at 1200px and below, then to 1rem at 768px and below. These thresholds differ from the grid breakpoints. At `xl`, the main wrapper already reserves the sidebar width. Only viewport-wide elements such as the post cover need to subtract it themselves.

## Visual language

The theme uses neutral surfaces, generous gaps and rounded imagery. Titles carry most of the visual weight. Keep dates, bylines and controls quieter so readers can scan a grid by title.

| Role | Light scheme | Dark scheme |
| --- | --- | --- |
| `bg-page` / `bg-page-alt` | White / gray-100 | #121212 / #1e1e1e, each mixed with 4% site accent |
| `text-content` / `text-content-alt` | Gray-700 / gray-900 | #fafafa / white |
| `text-content-muted` | Gray-500 | #ddd |
| `border-stroke` | Gray-200 | White at 15% opacity |

Use the semantic utilities above for ordinary surfaces. Ghost supplies the accent color. Pair `bg-accent` with `text-on-accent` for the computed contrasting foreground. Use the accent for primary actions, focus feedback and active links. White text over photography needs a dark gradient or translucent backing in both schemes.

- **Type.** The defaults are Inter 600 for headings and Fira Sans 400 for body copy. Ghost's native font choices take precedence. Base text is 1rem with 1.5 line height. Use 0.875rem for supporting copy and 0.75rem for metadata. Keep code in the monospace stack.
- **Shape.** Use `rounded-card` for image corners and card surfaces. The default radius is 12px. Tags, buttons and single-line inputs use pill shapes. Avatars are circular, with an initial when the profile image is missing.
- **Interaction.** Standard cards reveal a soft background beyond their edges and scale the image to 102% over roughly 230ms. Keep the crop inside the image wrapper so hovering does not move nearby content. Reuse `.button`, `.input` and `data-icon` for controls.

Defaults live in `package.json` under `config.custom`. `partials/config.hbs` connects Ghost settings to CSS and JavaScript. Shared values and dark overrides live in `assets/css/variables.css`. The initial scheme defaults to light and also supports dark and system preferences.

## Homepage and feeds

Read `home.hbs` in display order when changing the homepage.

1. A page with the internal tag `#hero` supplies the optional introduction. Its image falls back to the site cover. The default layout is centered. Other options are default, cover, split-start and split-end.
2. A separate query selects up to three posts, prioritizing featured posts and then recency. From `sm`, the lead card spans two columns and two rows. At `lg`, the other two stack beside it. Titles sit at the bottom of the images over a dark gradient.
3. Optional tag filters precede the first six posts in the regular feed. Each configured featured tag adds a section with up to three recent posts and a “View all” link when more exist.
4. “Explore More Content” starts at post seven. This grid receives additional posts through “Load More”. Ghost serves 12 posts per page by default. Optional authors and recommendations follow.

`index.hbs` uses the simpler sequence of filters, one grid and pagination. Reuse `partials/loop.hbs` for the grid and `partials/post-card.hbs` for individual items. Pass overrides such as `imageClass`, `contentClass` and `titleClass` for variants. The featured group demonstrates this pattern.

**Standard card anatomy.** A linked image uses the configured aspect ratio (16:9 by default) with a primary tag and, when access is restricted, a lock. Below it sit a two-line semibold title, a three-line excerpt and an author/date row. Prefer the custom excerpt when available. Without an image, the card uses padding and an alternate surface. Preserve the full-card link and independently clickable author and tag links.

**Feed behavior.** Keep `data-posts` on the destination grid, `data-post-id` on each article and the pagination hooks in `partials/pagination.hbs`. The deduplicator checks each marked grid independently at initialization. A post can still appear in the featured group, a tag section and the regular feed.

## Article reading experience

`post.hbs` places the header over a wide cover with a white title and optional italic excerpt. When the title and feature area is enabled but the image is missing, a dark background supports the text. The mobile header requests the dark scheme over this cover. Check the `custom-post-*.hbs` variants before changing shared article styles.

- Keep prose within `--post-content-max-width` (46rem). At `xl` the article and supporting sidebar can sit side by side with a 3rem gap. They wrap when space is tight and stack below `xl`.
- Preserve `.post-body.prose[data-content]` in `partials/post-content.hbs`. It wraps Ghost editor output. Check long Python lines, indentation, tables and embedded media at narrow widths. The syntax highlighter loads Highlight.js when it finds `pre code`.
- In `partials/post-sidebar.hbs`, the internal tag `#table-of-content` enables “On this page” from `lg`. Nested H3 links are indented beneath H2 links. The active link uses accent text and a matching border.
- Retain the Ghost access checks around post actions and author information. Test the restricted view separately from the full article.

## Making and reviewing changes

Edit Handlebars for structure and local Tailwind v4 utilities. Put reusable styles in `assets/css/base/` or `assets/css/components/` and register new stylesheets in `assets/css/index.css`. Check `assets/js/main.ts` and its imported components before renaming data attributes or custom elements. Vite generates `assets/build/` from these sources.

Run `npm run dev` for watch builds or `npm run build` for a single build. Preview in Ghost with the following cases.

- Check the grid at 580px and around `lg` and `xl`. Confirm the sidebar transition leaves the feed and article cover aligned.
- Compare light and dark schemes with a custom accent. Check focus visibility, keyboard navigation, drawer controls and overlay contrast on bright images.
- Try long titles, missing images, restricted posts and a feed with a second page. Confirm “Load More” appends to the intended grid.
- Open a code-heavy article with `#table-of-content`. Check heading links, code overflow and the stacked sidebar on a phone.
