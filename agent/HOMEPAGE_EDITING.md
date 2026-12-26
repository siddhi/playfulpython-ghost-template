# Editing the Sunday Review homepage

These instructions describe the new homepage as it rolls out. The existing site footer has a separate signup form.

## Choose a cover story

Open a published post in Ghost Admin and mark it as featured in post settings. If several are featured, the newest publication date wins. To promote an older story, clear the flag on newer featured posts. With no featured posts the latest publication leads.

Write a short custom excerpt that can be shown to everyone. For restricted articles keep private details out of the excerpt. Public articles can fall back to a plain-text preview. Add an optional wide feature image with alt text describing the information it adds. Keep titles and buttons out of the artwork.

## Add a workshop

Edit a page under Pages. Set the title, URL, custom excerpt and optional feature image with alt text. Add the internal tags `#course` and `#homepage-course`, then publish. Check the card link in a signed-out window. Remove only `#homepage-course` to end promotion. Unpublish to withdraw the page. Maintain the links on the Courses page separately.

## Choose a newsletter

Check the active newsletter name under Settings → Newsletters. In the theme's Homepage settings, set **Homepage newsletter** to that exact name and save. The local target is **Playful Python**. **Python Monthly** is a separate list. Update the setting if the target is renamed. Verify the new homepage form has exactly one newsletter value before testing with an isolated inbox.

Give the web edition of each issue of the target newsletter the public tag `newsletter`. Ghost excludes newsletter IDs from public post filters. The homepage shows the most recent published post with this tag to confirmed subscribers. If you switch newsletters, review the tagged issues as well.

## Artwork and site settings

- Use a 3:1 cover illustration (1200 × 400) and 3:2 workshop illustrations (600 × 400 or larger). The theme fits the whole image into its frame. SVGs scale directly. Ghost supplies responsive sizes for raster images. The [local illustrations](artwork/) are examples to upload in Ghost Admin. The theme ZIP does not install publication content.
- Keep Playful Python as the site title. Verify the author profile at /author/siddharta/, public tags at /tag/python/ and /tag/ai/, the catalog at /courses/ and the page at /about/. The homepage uses these paths directly. Use Ghost secondary navigation and social settings for the footer.
- The local installation uses the root post collection with 12 posts per page. Keep /page/2/ and subsequent pages reachable. The cover, digest, topics and remaining archive links together cover the first page.
- Local membership is open to everyone. Invite-only and disabled signup replace the form with archive access. Custom sign-in pages use the custom-sign-in template when enabled. Otherwise the theme opens Portal. The default edition is light, with a color switcher.
- The local SEO title is “Playful Python | Python and AI for developers”. The description is “Practical Python tutorials, AI experiments and hands-on training for development teams by Siddharta Govindaraj.” Check these settings in the target publication before launch.
- Ghost 6 caps the specified `limit="all"` page query at 100 by default. GScan flags that query. Keep the promotion set within the installation's limit. Local verification covered zero through five workshops.
