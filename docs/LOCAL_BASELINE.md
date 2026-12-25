# Local Ghost baseline

Captured before the homepage redesign on Ghost 6.85.1 at http://localhost:2368/ with 106 published posts. The authenticated Ghost Admin themes endpoint confirmed `playfulpython` is active.

## Settings

- Primary navigation links Home (/), About (/about/) and Courses (/courses/). Secondary navigation links Terms of Service (/terms-of-service/) and Privacy Policy (/privacy-policy/).
- Signup is open to all. Portal offers the free plan. Its floating button and the theme’s custom authentication pages are disabled.
- Playful Python and Python Monthly are both active newsletters. Only Playful Python is intended for the new homepage form.
- Heading font is Inter and body font is Fira Sans. Ghost font overrides are empty. The default scheme is light with the switcher enabled and no separate dark logo.
- The hero is centered with original image styling. Cards use 16/9 images and 12px corners. Tag filters, author list and scroll indicator are off. Featured tags are unset.
- The homepage title is “python programming tips and tricks”.

## Comparison captures

Full-page Chromium PNGs are local under `playwright-report/baseline-local/`. Preserve this directory before generating an HTML report. Home captures use widths 320, 390, 768, 1024 and 1440 with a 900px viewport height. Desktop references cover /about/, /courses/, /ai-enhanced-coding/, /deploying-to-serverless-functions/, /author/siddharta/, /tag/python-lab/ and /page/2/. All returned HTTP 200.

All five homepage smoke tests passed. The original homepage has broken image placeholders and overlapping text on the illustrated pytest tile, especially on phones. These issues predate the redesign.

## Primary links checked with JavaScript disabled

| Label | Local destination | Result |
| --- | --- | --- |
| Latest | / | 200 |
| Siddharta Govindaraj | /author/siddharta/ | 200, full author name matches |
| Python | /tag/python/ | 200 after adding content |
| Artificial Intelligence | /tag/ai/ | 200 after adding content |
| AI Training | /courses/ | 200 |
| About | /about/ | 200 |

The two topic routes originally returned 404. After adding local content, all six routes resolved directly and rendered the expected publication, author, topic or page in Chromium without JavaScript. Use the site title for the masthead and the full name from the siddharta profile for the byline.

## Topic selection

Use Explore Python and Explore AI as linked headings for the two public tags above. Python covers 67 posts, including all eight published series, Python Lab and the Python fixture titles. The original tags remain in place. AI contains the four public AI examples from the fixtures. All four articles opened successfully. The original collection had no AI series.

The six Python tag pages expose all 67 links in HTML. Verification followed the hidden next URLs directly. The existing tag view uses infinite scroll and hides pagination from visitors without JavaScript.

## Training

The existing /courses/ catalog lists five workshop paths. The local selection query for both internal tags returned /ai-enhanced-coding/, /intro-rag/ and /intro-agentic/. The two deep dives carry only `#course`. The original AI-Enhanced Coding page retains its content. The other four pages use the local fixtures. All five paths returned their expected titles without scripts. Verify the production catalog links separately before release.

## Archive plan

Local routes.yaml assigns the root collection to index with no separate archive. Render the first Ghost page in chronological order under /#archive using the native posts context (12 per page), including all entries outside the curated sections. Use a visible next anchor to /page/2/ and expose the existing next anchor on paginated index views when scripts are disabled. Keep Load More for scripted visits. Recheck the first page after implementation.

With 110 published posts, the first 12 database rows plus the 98 distinct article links from pages 2 through 10 account for every slug exactly once, newest first. Two decorator posts share a timestamp at the page 7 boundary, so compare dates and URL coverage independently.
