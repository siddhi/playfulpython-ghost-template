# Homepage fixtures

These inspectable files describe a test dataset for local Ghost. They are inputs for a future seed script, not a Ghost backup or a direct Admin API payload. The Playwright smoke test does not load them automatically.

| File | Contents |
| --- | --- |
| [posts.json](posts.json) | 15 articles with unique publication dates, three featured posts and two members-only test cases |
| [pages.json](pages.json) | Five workshops, the Courses directory and About page |
| [site.json](site.json) | Site metadata, navigation, tag definitions, newsletter name and expected theme page size |
| [images/](images/) | Three local test illustrations, independent of the final artwork |

Python titles and public excerpts come from the local Ghost installation. The four AI posts are new examples inspired by the local Courses page. Course descriptions and About copy are condensed. Publication dates, tags, visibility scenarios and image choices are test data. No member records or credentials are included.

## Expected homepage

- The newest featured story is `deploying-to-serverless-functions`. The digest should contain `reviewing-ai-code`, `retrieval-checks` and `first-agent`, in that order. Clearing all featured flags should promote `reviewing-ai-code`.
- At 12 posts per page, three posts belong on page two. The cover and digest must not make the other eight first-page posts unreachable.
- The three promoted courses are `ai-enhanced-coding`, `intro-rag` and `intro-agentic`. The two deep dives remain catalog-only. Change the number of pages carrying both tags to exercise zero through five courses. The last course has neither an excerpt nor artwork.
- Each members-only article uses a synthetic `PRIVATE_FIXTURE_` marker after the preview divider. The marker must never appear in anonymous HTML.

## Seeding conventions

Resolve tag names against the definitions in site.json. Upload relative image paths from this directory once per file and substitute the resulting URLs. Null image and excerpt fields deliberately exercise fallback behavior. Keep the UTC publication dates when creating posts. Convert HTML bodies to the editor format supported by the installed Ghost version, preserving the members-only divider. Verify the divider after import. The page size is a theme setting.

## Alternate post previews

Run the following from the theme root with local Ghost running and the published `rag-evaluation` fixture available. Use Node with `node:sqlite` support. Run separately from other suites that access the local database.

```powershell
node tests/fixtures/alternate.cjs normal hidden missing single locked authorized
```

The runner checks the installation path, URL, database and theme. It creates six temporary drafts per scenario, runs read-only Playwright checks across five widths and removes the drafts in a finally block. The hidden case also creates the internal `#hide-title` tag temporarily if absent. The locked and authorized cases use Ghost’s anonymous and free-member preview modes. No login, email delivery or checkout is involved. Pass a single scenario name to narrow the run. Normal includes script-free checks and saves captures under `playwright-report/alternate-after/`.
