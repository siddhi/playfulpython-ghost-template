# Playful Python theme

## Overview

Playful Python is a Ghost 6+ theme for Siddharta Govindaraj’s Python and AI publication, newsletter and training courses. Ghost renders Handlebars templates. Vite builds Tailwind CSS v4 and TypeScript assets.

The first Sunday Review milestone covers the homepage only. Preserve other routes and member access. Editors manage posts, courses and feature images in Ghost. Show published course pages carrying both `#course` and `#homepage-course`. Keep course selection out of template constants.

## Design and planning

- [Visual design system](docs/DESIGN_SYSTEM.md) defines typography, colors, layout, responsive behavior and illustrations.
- [Overall redesign strategy](agent/REDESIGN.md) explains the editorial, training and discovery goals.
- [Existing theme design](agent/DESIGN.md) describes the original implementation.
- [Homepage requirements](docs/REQUIREMENTS.md) govern milestone behavior and supersede earlier proposals. Follow the [task checklist](docs/TASKS.md) for implementation and verification.

## File layout

| Path | Purpose |
| --- | --- |
| `layout.hbs`, `default.hbs` | HTML document, Ghost integration and shared page structure |
| `home.hbs`, `index.hbs` | Homepage and general post listing |
| `post.hbs`, `page.hbs`, `tag.hbs`, `author.hbs`, `custom-*.hbs` | Individual views and template variants |
| `partials/`, `locales/` | Reusable templates and translations |
| `assets/css/` | Stylesheet entry point `index.css`, variables, base styles and components |
| `assets/js/`, `assets/icons/` | TypeScript entry point `main.ts`, web components and SVG sources |
| `assets/build/` | Generated assets. Edit sources and rebuild instead of hand-editing output. |
| `package.json`, `vite.config.js` | Ghost settings, scripts, dependencies and build configuration |
| `playwright.config.ts`, `tests/` | Browser projects and test specifications |
| [tests/fixtures/](tests/fixtures/README.md) | Inspectable homepage dataset, expected results and seeding conventions |

## Start and stop local Ghost

Use PowerShell from the theme root, `D:\Projects\playfulpython\content\themes\playfulpython`. The Ghost installation is three directories above it. Check whether Ghost is already running with `ghost ls`. If stopped, run the following from the theme root.

```powershell
Push-Location ..\..\..
try { ghost start } finally { Pop-Location }
```

Visit [the local site](http://localhost:2368/) and verify that Playful Python is the active theme in [Ghost Admin](http://localhost:2368/ghost/). Keep Ghost running during tests and screenshots. If you started it for the task, restore its stopped state afterward.

```powershell
Push-Location ..\..\..
try { ghost stop } finally { Pop-Location }
```

## Build, test and verify

Run npm and Playwright commands from the theme root. For a fresh checkout, install locked dependencies and Chromium. The full Chromium installation supports both interactive browsing and headless tests.

```powershell
npm ci
npx playwright install chromium
```

Use `npm run dev` in a separate terminal for watch builds. It does not start Ghost. Stop the watcher with Ctrl+C before the final build.

```powershell
npm run build
npm test
```

Playwright targets `http://localhost:2368` by default. Set `$env:GHOST_URL` for a different test instance. Run `npm test -- --project=chromium-390` for one width. The full suite runs at 320, 390, 768, 1024 and 1440px widths.

Check exit codes and review failures in `test-results/` before rerunning. Open a saved trace with `npx playwright show-trace <path-to-trace.zip>`, substituting the actual path.

## Fixtures and testing strategy

Use the existing Ghost installation at `D:\Projects\playfulpython` on `http://localhost:2368` for both development and testing. The user has authorized replacing its local content with fixtures. Before any write or reset, verify the installation path and local URL. Never seed production or another target selected through `GHOST_URL`.

The [fixture guide](tests/fixtures/README.md) describes the default dataset and expected homepage. Edit these files to change the baseline.

- [posts.json](tests/fixtures/posts.json) contains 15 Python and AI articles, including three featured and two members-only posts.
- [pages.json](tests/fixtures/pages.json) contains five workshops, the course catalog and About page. Three workshops carry both promotion tags.
- [site.json](tests/fixtures/site.json) defines site metadata, navigation, tags, newsletter and expected page size. [images/](tests/fixtures/images/) contains three sample SVGs.

**Current coverage.** `npm test` runs a read-only smoke test against whatever content Ghost currently serves. It checks HTTP 200, a nonempty title, visible main content, theme stylesheet loading and horizontal overflow. Seed and reset scripts have not been implemented. The JSON files are inputs for a future loader and cannot be imported directly as a Ghost backup.

**Fixture-based acceptance checks.** Once the dataset is loaded, verify the [expected homepage](tests/fixtures/README.md#expected-homepage) before varying it. Run tests that change shared data serially and restore the fixture baseline between scenarios. Keep the five viewport projects read-only while running in parallel.

1. Check lead selection, digest order, duplicate prevention and pagination. Exercise missing featured flags, sparse and empty collections, long titles and missing artwork.
2. Vary course tags and publication state to show zero through five workshops. Verify changes appear without rebuilding and the catalog remains reachable.
3. Inspect anonymous HTML for leaked `PRIVATE_FIXTURE_` markers. Follow public links through the archive with JavaScript disabled.
4. Test signup, confirmation, failure and retry using a local mail catcher. Verify delivery is isolated before submitting. Never send test mail to real subscribers or commit credentials or browser sessions.
5. Review screenshots, keyboard navigation and unaffected routes against the [acceptance criteria](docs/REQUIREMENTS.md#8-acceptance-criteria). Report automated results, manual checks and any unverified cases separately.

## Open the browser and capture screenshots

Open a visible Chromium window for interactive inspection. Close it when finished. If only the headless shell was installed, run `npx playwright install chromium` first.

```powershell
npx playwright open --browser=chromium http://localhost:2368/
```

For reproducible full-page captures, run the following independently of the interactive window. Each capture uses a fresh browser session. Run after the tests because Playwright clears its output directory on the next test run.

```powershell
$url = if ($env:GHOST_URL) { $env:GHOST_URL } else { 'http://localhost:2368/' }
New-Item -ItemType Directory -Force -Path test-results/screenshots | Out-Null
foreach ($width in 320, 390, 768, 1024, 1440) {
    npx playwright screenshot --browser=chromium --viewport-size "$width,900" --full-page --wait-for-selector main $url "test-results/screenshots/home-$width.png"
    if ($LASTEXITCODE -ne 0) { throw "Screenshot failed at $width px" }
}
```

Open the PNGs and compare them against the [design review checklist](docs/DESIGN_SYSTEM.md#review-checklist). Inspect wrapping, clipping, illustrations, section order and spacing. Check interactive states separately in the browser. Keep generated screenshots and traces out of Git unless explicitly requested.
