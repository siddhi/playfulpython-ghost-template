# Editing a Sunday Review post

## Choose a post template

In Ghost’s post settings, choose a template and preview it on desktop and mobile. All choices share the same byline, reading column and member access rules.

| Template | When to use it |
| --- | --- |
| Default | Place the cover and optional caption above the headline. |
| Centered | Center the headline, topic and summary beneath a column-width cover. |
| Classic | Give a landscape illustration more room above the headline. |
| Inline image | Pair a shorter headline with artwork. The image follows the summary on phones. |
| No image | Keep artwork for listings and social previews while opening the article with text. |
| Video | Lead with the first top-level video or embed card. Put the intended player before other embeds. |

Add useful alt text and an optional credit in the feature image caption. Missing artwork leaves no gap. Video ignores the cover and moves the first eligible card with its caption above the headline for readers with access. Later cards stay in place. Without scripts, cards remain in the article. A post without a suitable card starts with the headline.

## Title and summary

To supply your own H1 in the body, add the internal tag `#hide-title` in Ghost. This hides the generated headline, cover, topic and summary and keeps videos in the body. The theme also respects Ghost’s title and feature image switch where available. Ghost 6.85.1 exposes that switch to page templates only.

Keep the custom excerpt safe for all readers, including on restricted posts. Open with the question and a short answer. Choose a public primary tag for the topic link. Use H2 and H3 headings and add the internal tag `#table-of-content` to generate a contents list.

For tutorials, state prerequisites, use code cards for runnable examples, show expected output and explain one likely failure. Include text equivalents for diagrams and selectable values for tables.

Add `#revised` for a substantive revision. The displayed date follows Ghost’s last update, so remove the tag if a later housekeeping change would make it misleading.

## Choose what to read next

For a post at /reviewing-ai-code/, add the internal tag `#next-reviewing-ai-code` to the **destination**. Use the source slug after #next- and update the tag if the slug changes.

1. A single published public page with that tag and `#course` takes priority.
2. Otherwise a single other published post with that tag becomes the next lesson.
3. If neither is unique, readers see one other post with the same primary topic when available.

Preview the links as a guest. Check the membership boundary and keep private details out of titles, captions and summaries. The [homepage newsletter setting](HOMEPAGE_EDITING.md#choose-a-newsletter) also controls article signup.
