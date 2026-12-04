# SiteKit

[![check](https://github.com/abordotdev/sitekit/actions/workflows/check.yml/badge.svg)](https://github.com/abordotdev/sitekit/actions/workflows/check.yml)

A website generator for small local businesses: one Astro codebase, one data file per client,
several visual templates, and a static site per client as the output.

**Live demo:** [showroom panel](https://showcase-lab-gallery.web.app/) with all demo sites, for
example [pilates studio](https://pilates-e4dd6cde.web.app/),
[windows and fly screens](https://windows-e4dd6cde.web.app/) and
[web studio](https://web-studio-e4dd6cde.web.app/).
The sites are in Polish (built for the Polish market). All client businesses in `src/clients/`
are fictional demo data.
The panel lists 11 demos: 9 client sites built from `src/clients/` and 2 static pages
(the Tapin marketing page and the ArtInspo portfolio). `src/clients/example.js` is a starter
file to copy, not a demo.

<img src="docs/screenshots/demo.gif" width="800" alt="Demo: the showroom panel with all demo sites, then three generated sites: Rdzeń Studio Pilates (scrolling to the classes and prices), the LightSide windows company and the dark Aura template">

<img src="docs/screenshots/physiotherapist-home-desktop.png" width="820" alt="Fizjoterapia Kompas home page on a desktop: blue hero with the headline, contact buttons and a row of treatments with prices">

<p>
  <img src="docs/screenshots/web-studio-home-desktop.png" width="410" alt="WebForge Studio home page on a desktop: dark navy code-studio template with the headline, call-to-action buttons and key numbers">
  <img src="docs/screenshots/aura-home-desktop.png" width="410" alt="Aura template home page on a desktop: dark design with a large 3D letter and the headline">
</p>
<p><em>WebForge Studio (code-studio template, left) and Aura (right).</em></p>
<p>
  <img src="docs/screenshots/artinspo-works-desktop.png" width="410" alt="ArtInspo artist portfolio on a desktop: a textured painting with gold leaf, its details and photos of it in an interior">
  <img src="docs/screenshots/atelier-home-desktop.png" width="410" alt="Atelier template home page on a desktop: dark editorial layout with a colourful gradient and a large headline">
</p>
<p><em>ArtInspo, an artist portfolio (left), and the Atelier template (right).</em></p>
<p>
  <img src="docs/screenshots/pilates-home-desktop.png" width="410" alt="Rdzeń Studio Pilates home page on a desktop: classic template with a photo hero, call buttons and the next classes">
  <img src="docs/screenshots/windows-home-desktop.png" width="410" alt="LightSide windows company home page on a desktop: window template with a living-room photo hero">
</p>
<p><em>Rdzeń Studio Pilates (classic template, left) and LightSide windows (window template, right). Both are in the automated e2e suite.</em></p>
<p>
  <img src="docs/screenshots/pilates-home-phone.png" width="220" alt="Rdzeń Studio Pilates home page on a phone, full height">
</p>
<p><em>Rdzeń Studio Pilates on a phone (Pixel 7 size), full home page.</em></p>

## Tech stack

- [Astro](https://astro.build) static site generator, one build per client
- Client data in plain JavaScript files (`src/clients/`), validated at build time
- Templates in `src/templates/` (`classic`, `window`, `code-studio`, `social-lab`, `atelier`,
  `aura`, and `code-studio-reference` used by one reference demo); some use GSAP, Lenis,
  Three.js and Spline for animation and 3D
- Markdown blog posts per client (`src/content/blog/`)
- Contact form posting to Web3Forms (placeholder keys in this repo, so demo forms do not send)
- Firebase Hosting, one site per demo plus a showroom panel that lists them
- Dev tooling: Playwright, axe-core, Lighthouse, ESLint, Prettier, Husky

## Quick start

### Prerequisites

- Node.js 22 or newer (`engines` in `package.json`; CI uses Node 22) and npm
- For the e2e and Lighthouse tests only: Playwright's Chromium
  (`npx playwright install chromium`, first run only)
- For deploying only: your own Firebase project

### Install and run

```bash
npm install
npm run dev -- pilates          # dev server for one client
npm run build -- pilates        # production build into dist/
npm run panel                   # local showroom panel with all demos
```

Tests: see [How to run](#how-to-run).

Deploying (`npm run deploy`, `npm run showroom:build`) needs your own Firebase project.
The per-client project IDs in `.firebaserc` are placeholders.

Step-by-step guide for previewing, publishing and adding a client: [GUIDE.md](GUIDE.md).

## Testing at a glance

**Re-run on 2026-12-04** before publishing, with the same commands as CI: unit and static checks 42 / 42, end-to-end 557 passed and 5 skipped by design.

| Level                   | Tool                                      | What it covers                                                                                    | Result (date)                                                             |
| ----------------------- | ----------------------------------------- | ------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| Static checks           | Prettier, ESLint                          | Formatting and lint for the whole repo                                                            | Pass (2026-12-02)                                                         |
| Unit                    | Node test runner (`node --test`)          | Client config validation, menu building, blog post sorting, theme CSS, sections, showroom hosting | 42 / 42 pass (2026-12-02)                                                 |
| End-to-end              | Playwright (Chromium)                     | 3 client sites × desktop + phone: content, navigation, contact form, SEO, images, page health     | 532 / 532 pass (2026-11-15)                                               |
| Accessibility           | axe-core + Playwright                     | WCAG 2.1 A/AA scan of every menu page, keyboard focus order (part of the e2e run above)           | Included in 532                                                           |
| Accessibility (dialogs) | axe-core + Playwright                     | 404 pages, open contact modal, focus in modal and lightbox                                        | 8 pass, 5 expected failures (open bugs), 5 skipped by design (2026-12-02) |
| Visual regression       | Playwright `toHaveScreenshot`             | Home and contact page of 3 sites, desktop + phone                                                 | 12 / 12 pass (2026-12-02)                                                 |
| Lighthouse              | Lighthouse 13 (`npm run test:lighthouse`) | Home page of 3 sites, phone + desktop profile                                                     | Accessibility 100, Best practices 100 (2026-12-02)                        |
| API                     | –                                         | Not applicable: SiteKit outputs static sites and has no API ([why](#api-testing))                 | n/a                                                                       |
| CI                      | GitHub Actions                            | Static checks, unit tests and the full e2e suite on every push and pull request                   | Workflow in repo                                                          |

Exploratory testing on 2026-12-02 (10 demo sites: the 9 client sites and ArtInspo) found 8 new bugs; see
[Bugs found](#bugs-found).

## Test documentation

| Document                                                   | What it is                                                                       |
| ---------------------------------------------------------- | -------------------------------------------------------------------------------- |
| [Test plan](docs/testing/TEST-PLAN.md)                     | Scope, test levels and techniques, environments, entry/exit criteria, risks      |
| [Test cases](docs/testing/TEST-CASES.md)                   | 30 test cases in 10 scenarios, with steps, test data, automation link and status |
| [Test report](docs/testing/TEST-REPORT.md)                 | Results of the latest runs, defects, what was not tested, recommendation         |
| [Exploratory testing](docs/testing/EXPLORATORY-TESTING.md) | Charter, notes and findings of one time-boxed session                            |
| [Bug reports](BUG-REPORTS.md)                              | 11 bug reports: 3 fixed (found by the e2e suite), 8 open (found by exploring)    |
| [E2E suite guide](tests/e2e/README.md)                     | How the Playwright suite is built and run                                        |
| [Changelog](CHANGELOG.md)                                  | What changed in each release, including the QA work                              |

## What is tested

Tests are grouped by feature. Each group lists what must work (positive checks) and what must
fail safely (negative and edge cases). The level is in brackets: unit, e2e (browser), a11y
(axe or keyboard checks in the browser), visual (screenshot comparison). There are no API tests,
because the product has no API.

### 1. Client data and build

Each client is one file in `src/clients/`. The build validates it before anything is generated.

- **Positive:** a complete config is accepted and optional flags get defaults (unit); the menu has
  seven items from "Start" to "Kontakt" and the specialty tab takes its label from the client
  data (unit); blog posts are sorted newest first without changing the input (unit); the theme
  CSS includes all colours and both fonts (unit).
- **Negative and edge cases:** every missing field is listed in one readable error, with a hint
  what to do next (unit); an empty name or a `null` phone counts as missing (unit); colours given
  as a list, a missing colour or font, an unknown home section or an empty specialty label are
  rejected (unit); a theme value that would close the `<style>` block is rejected (unit); a blog
  date in the wrong YAML format gives a readable error (unit); a disabled blog or gallery
  disappears from the menu (unit); demo photos stay small enough for phones (unit).

### 2. Client content on the pages

Expected values are read from the client file, so nothing is hard-coded in the specs.

- **Positive:** the business name is in the header on every page; the tagline is the home `h1`;
  a click-to-call link is on the home page; the contact page shows the phone as `tel:`, the
  e-mail as `mailto:`, the address and every opening-hours row; every service with its price,
  every specialty item and every gallery photo are shown; every blog post opens from the list
  (e2e).
- **Negative and edge cases:** clients without a blog or gallery skip those checks instead of
  failing (e2e); images with an empty `src` (closed lightbox) are ignored, every other visible
  image must really load (e2e).

### 3. Navigation and 404

- **Positive:** every header menu item opens the right page with the right title (e2e, desktop);
  the mobile menu opens, shows every item and navigates (e2e, phone).
- **Negative and edge cases:** the mobile menu starts closed (e2e); a crawl of all internal links
  finds no 4xx/5xx (e2e); an unknown URL returns a real 404 with a link home (e2e); the closed
  off-canvas menu is not in the tab order, a regression test for BUG-03 (a11y).

### 4. Contact form and contact modal

The form posts to the external Web3Forms service. Tests intercept that request with
`page.route`, so nothing leaves the machine.

- **Positive:** every field is labelled; a valid message sends one `POST` with the client's form
  key, a subject with the business name and the typed values (e2e); Escape closes the contact
  modal (a11y).
- **Negative and edge cases:** an empty form is blocked and all three required fields are flagged
  (e2e); an invalid e-mail is rejected and nothing is sent (e2e); the hidden honeypot field stays
  empty (e2e); keyboard focus should move into the open modal and the gallery lightbox, which
  documents open bug BUG-09 as an expected failure (a11y).

### 5. SEO and page health

- **Positive:** title `<page> — <business>`, meta description from the client data,
  `lang="pl"`, exactly one non-empty `h1` on every page; demo sites carry
  `noindex, nofollow` (e2e).
- **Negative and edge cases:** no console errors, uncaught exceptions or failed same-origin
  requests; no horizontal scroll on phone or desktop (e2e).

### 6. Accessibility and look

- **Positive:** no serious or critical axe violations (WCAG 2.1 A/AA) on every menu page of the
  three sites, regression tests for BUG-01 and BUG-02 (a11y); the open contact modal and the
  `pilates` and `web-studio` 404 pages pass axe (a11y); home and contact pages match their
  baseline screenshots on desktop and phone (visual).
- **Negative and edge cases:** every keyboard tab stop is inside the viewport (a11y); the
  `windows` 404 page documents open bug BUG-06 as an expected failure (a11y).

## Bugs found

| ID                                                                                                                | Bug                                                  | Severity | Status | Found by               |
| ----------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- | -------- | ------ | ---------------------- |
| [BUG-01](BUG-REPORTS.md#bug-01-footer-text-contrast-below-wcag-aa-on-the-windows-site)                            | Footer text contrast below WCAG AA (windows)         | Minor    | Fixed  | e2e (axe)              |
| [BUG-02](BUG-REPORTS.md#bug-02-accent-text-and-primary-button-contrast-below-wcag-aa-on-the-web-studio-site)      | Accent text and button contrast (web-studio)         | Major    | Fixed  | e2e (axe)              |
| [BUG-03](BUG-REPORTS.md#bug-03-closed-mobile-menu-stays-in-the-keyboard-tab-order-on-the-web-studio-site)         | Closed mobile menu in the tab order (web-studio)     | Major    | Fixed  | e2e (keyboard)         |
| [BUG-04](BUG-REPORTS.md#bug-04-grey-body-text-contrast-below-wcag-aa-on-every-social-lab-page)                    | Grey body text 3.9:1 on every page (social-lab)      | Major    | Open   | Exploratory (axe)      |
| [BUG-05](BUG-REPORTS.md#bug-05-pink-accent-text-and-links-almost-invisible-on-the-social-lab-site)                | Pink accent text and links 1.8:1 (social-lab)        | Major    | Open   | Exploratory (axe)      |
| [BUG-06](BUG-REPORTS.md#bug-06-back-to-home-link-on-the-windows-404-page-has-low-contrast)                        | 404 "back home" link 3.6:1 (windows)                 | Minor    | Open   | Exploratory (axe)      |
| [BUG-07](BUG-REPORTS.md#bug-07-secondary-grey-text-contrast-below-wcag-aa-on-the-atelier-site)                    | Secondary grey text 4.0–4.4:1 (atelier)              | Minor    | Open   | Exploratory (axe)      |
| [BUG-08](BUG-REPORTS.md#bug-08-demo-banner-contrast-below-wcag-aa-on-the-physiotherapist-site)                    | Demo banner 4.2:1 (physiotherapist)                  | Minor    | Open   | Exploratory (axe)      |
| [BUG-09](BUG-REPORTS.md#bug-09-contact-modal-and-gallery-lightbox-do-not-take-keyboard-focus)                     | Modal and lightbox do not take keyboard focus        | Major    | Open   | Exploratory (keyboard) |
| [BUG-10](BUG-REPORTS.md#bug-10-contact-form-sends-a-whitespace-only-name-and-message)                             | Whitespace-only name and message are sent            | Minor    | Open   | Exploratory            |
| [BUG-11](BUG-REPORTS.md#bug-11-slide-dots-and-film-strip-break-aria-and-keyboard-use-on-the-social-lab-home-page) | Slide dots and film strip ARIA/keyboard (social-lab) | Minor    | Open   | Exploratory (axe)      |

The fixed bugs are guarded by regression tests. Open bugs BUG-06 and BUG-09 are documented by
tests marked `test.fail()`, which turn red once the bug is fixed. BUG-10 (`pilates`) is not
automated yet; the other open bugs are on clients outside the e2e suite.

## Test automation architecture

| Part                 | How it works                                                                                                                                                                                                                                                                                                          |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Frameworks           | Playwright Test for the browser, `@axe-core/playwright` for accessibility, the Node test runner for unit tests, Lighthouse for scores                                                                                                                                                                                 |
| System under test    | The **production build** of each site, not the dev server. `support/serve-sites.mjs` builds each client and serves it on its own port (the sites use root-relative links). Unknown paths get the site's `404.html` with a real 404 status                                                                             |
| Test data            | Data-driven: expected values are read from `src/clients/<client>.js` through the same `validateClient` and `buildMenu` functions the build uses (`support/sites.mjs`). One test is generated per page, service, photo, post and opening-hours row                                                                     |
| Fixtures and helpers | `support/fixtures.mjs` extends Playwright `test` with `pageProblems` (collects console errors, exceptions, failed requests) and `makeAxeBuilder` (WCAG 2.1 A/AA tags); shared locators for the mobile menu toggle and the contact form. `crawl.mjs` is a same-origin link crawler, `keyboard.mjs` walks the Tab order |
| Locators             | User-facing: `getByRole`, accessible names and labels (Polish UI text), no CSS classes except for template parts without a role                                                                                                                                                                                       |
| Isolation            | Fully offline. The only external request (Web3Forms) is intercepted with `page.route` and answered with a stub. Each test gets a fresh browser context                                                                                                                                                                |
| Known bugs           | Marked with `test.fail()` and the bug ID, so they are visible in the report and not hidden by a skip                                                                                                                                                                                                                  |

```
tests/
  *.test.mjs                  unit tests (node --test): config, menu, posts, theme, sections, showroom, panel, images
  e2e/
    *.spec.mjs                Playwright specs: content, navigation, contact form, SEO, images,
                              page health, accessibility, accessibility-dialogs, visual
    visual.spec.mjs-snapshots/  baseline screenshots (Windows)
    support/                  sites under test, build + static server, fixtures, crawler, Tab walker
  lighthouse/
    run-lighthouse.mjs        Lighthouse audit of the 3 e2e sites, phone + desktop
```

### API testing

Not applicable. SiteKit generates static HTML; it has no server, no REST endpoints and no
database. The only request a site makes is the contact form `POST` to the third-party Web3Forms
service. The e2e suite checks that request (method, form key, subject, field values, honeypot)
through the UI with the request intercepted. That is a request contract check from the browser,
not an API test of our own service, and the real service is never called.

### Accessibility, visual and Lighthouse checks

- **axe:** WCAG 2.1 A/AA, serious and critical violations fail the test. Runs on every menu page
  and the 404 page on both viewports, and on the open contact modal on desktop. Results are
  attached to the HTML report as `axe-results.json`.
- **Keyboard:** a Tab walk across the home page checks that every focus stop is visible; dialog
  tests check that focus moves into the modal and the lightbox.
- **Visual regression:** `toHaveScreenshot` on the first screen of the home and contact pages,
  animations disabled, max 1% different pixels. Baselines are recorded on Windows; on other
  systems these tests are skipped, because fonts render differently.
- **Lighthouse** (2026-12-02, home page):

| Site                 | Profile | Performance | Accessibility | Best practices | SEO |
| -------------------- | ------- | ----------- | ------------- | -------------- | --- |
| Rdzeń Studio Pilates | phone   | 93          | 100           | 100            | 63  |
| Rdzeń Studio Pilates | desktop | 100         | 100           | 100            | 63  |
| LightSide windows    | phone   | 91          | 100           | 100            | 63  |
| LightSide windows    | desktop | 100         | 100           | 100            | 63  |
| WebForge Studio      | phone   | 98          | 100           | 100            | 60  |
| WebForge Studio      | desktop | 100         | 100           | 100            | 60  |

SEO is lower only because demo sites are `noindex` on purpose (the `is-crawlable` audit).

### Browsers and devices

| Playwright project | Device profile             | Viewport   |
| ------------------ | -------------------------- | ---------- |
| `desktop-chromium` | Desktop Chrome             | 1280 × 720 |
| `mobile-chromium`  | Pixel 7 (touch, mobile UA) | 412 × 839  |

Locale `pl-PL`, time zone `Europe/Warsaw`. Tests tagged `@desktop` or `@mobile` run only in
the matching project. Firefox and WebKit are not configured.

### CI pipeline

[.github/workflows/check.yml](.github/workflows/check.yml) runs on every push to the `main` and `szablony-stron` branches and on
every pull request:

| Job     | Runs                                                                                                 | Depends on |
| ------- | ---------------------------------------------------------------------------------------------------- | ---------- |
| `check` | `npm ci`, `npm run check` (Prettier, ESLint, unit tests), Node 22                                    | –          |
| `e2e`   | `npm ci`, install Chromium, `npm run test:e2e`, upload the HTML report as an artifact (kept 14 days) | `check`    |

Flaky-test policy (from `playwright.config.mjs`): on CI each failed test is retried up to 2
times and Playwright reports it as flaky if a retry passes; locally there are no retries.
`forbidOnly` fails the CI run if a `test.only` is left in the code. Traces are kept on failure.

### How to run

| Suite                   | Command                                                            | Report                                                                         |
| ----------------------- | ------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| Static + unit           | `npm run check`                                                    | terminal                                                                       |
| Unit only               | `npm test`                                                         | terminal                                                                       |
| E2E (all)               | `npm run test:e2e` (builds 3 sites, about a minute)                | `playwright-report/` (`npx playwright show-report`), traces in `test-results/` |
| One spec                | `npx playwright test tests/e2e/contact-form.spec.mjs -g "pilates"` | same                                                                           |
| Reuse the last build    | set `E2E_SKIP_BUILD=1`, then any Playwright command                | same                                                                           |
| Update visual baselines | `npx playwright test tests/e2e/visual.spec.mjs --update-snapshots` | `tests/e2e/visual.spec.mjs-snapshots/`                                         |
| Lighthouse              | `npm run test:lighthouse` (needs builds in `dist-e2e/`)            | table in terminal, HTML in `test-results/lighthouse/`                          |

First run only: `npx playwright install chromium`. On Windows PowerShell use `npm.cmd` / `npx.cmd`
and set variables with `$env:E2E_SKIP_BUILD = '1'`.

## Known limitations

- Only Chromium is tested. Firefox and WebKit are not configured in `playwright.config.mjs`.
- The e2e suite covers 3 of the 9 client sites (one per layout family). The other sites were
  checked only by the exploratory axe sweep.
- Visual baselines are recorded on Windows, so the visual tests skip on other systems,
  including Linux CI.
- No screen reader testing (NVDA, VoiceOver); accessibility is checked with axe and the keyboard.
- Real e-mail delivery is not tested: the repo uses placeholder Web3Forms keys, so demo forms do
  not send.
- The showroom panel and the Firebase deploy are not tested (they need a Firebase project).
- Code coverage is not measured.

Full list with reasons: [Not tested, and why](docs/testing/TEST-REPORT.md#5-not-tested-and-why).

## Architecture

```mermaid
flowchart LR
  A["src/clients/*.js<br/>client data"] --> B["src/lib/client.js<br/>validateClient"]
  B --> C["src/lib/active.js<br/>picks client from CLIENT env"]
  C --> D["src/pages/*.astro<br/>one file per page"]
  D --> E["src/templates/registry.js<br/>layout + view per template"]
  E --> F["dist/<br/>static site"]
  G["src/content/blog/*/*.md"] --> D
```

| Folder / file                                     | Responsibility                                                                                                                                      |
| ------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/clients/`                                    | One plain JavaScript data file per (fictional) client: contact data, colours, fonts, services, template                                             |
| `src/lib/`                                        | Pure functions: config validation (`client.js`), menu (`menu.js`), theme CSS (`theme.js`), blog sorting (`posts.js`), home sections (`sections.js`) |
| `src/pages/`                                      | Astro routes shared by all clients: Start, Oferta, specialty page, O nas, Galeria, Blog, Kontakt, 404, thank-you page                               |
| `src/templates/`                                  | Visual templates. `registry.js` maps a template name to its layout and page views; `classic` falls back to the shared sections in `src/sections/`   |
| `scripts/run.mjs`                                 | `npm run dev/build -- <client>`: sets `CLIENT`, runs Astro, removes other clients' photos from `dist/`                                              |
| `scripts/panel.mjs`, `showroom.mjs`, `deploy.mjs` | Local showroom panel, showroom release build, Firebase deploy                                                                                       |

Key design decisions visible in the code:

- **Data, not code, per client.** Adding a client means adding a data file; pages and templates
  are shared. The build fails early with one message listing every problem in the data.
- **One build per client.** `process.env.CLIENT` selects the client, so each site is a separate
  static output with only its own images.
- **Templates behind a registry.** Pages ask `registry.js` for a view; a template without its own
  view uses the shared sections, so new templates can be added one page at a time.
- **No backend.** The contact form posts straight to Web3Forms; the repo holds placeholder keys only.

## Code quality and conventions

| Tool / rule     | Configuration                                                                                                                 | Enforced by                     |
| --------------- | ----------------------------------------------------------------------------------------------------------------------------- | ------------------------------- |
| ESLint          | `eslint.config.mjs`: `@eslint/js` recommended + `eslint-plugin-astro`, separate globals for browser code and Playwright specs | `npm run check`, pre-commit, CI |
| Prettier        | `.prettierrc`: no semicolons, single quotes, width 90, `prettier-plugin-astro`                                                | `npm run check`, pre-commit, CI |
| Pre-commit hook | Husky (`.husky/pre-commit`) runs `npm run check` before every commit                                                          | Husky                           |
| Node version    | `engines: node >=22`; CI uses Node 22                                                                                         | CI                              |
| Types           | No TypeScript and no type checking; config shape is checked at build time by `validateClient`                                 | build                           |

`npm run check` passed on 2026-12-02 (Prettier clean, ESLint 0 problems, 42/42 unit tests).

## Quality gates

Before code reaches `main`, the CI workflow must pass:

1. `check` job: formatting, lint and unit tests.
2. `e2e` job (only after `check`): the full Playwright suite on the production builds.

The same `npm run check` runs locally in the pre-commit hook. Code coverage is not measured.

## Good practices in this repo

- **Pull requests:** In the original, private repository, changes were made on separate branches and merged into `main` through pull requests. This public copy starts with a fresh history, so those pull requests are not visible here.
- **Separation of concerns:** data in `src/clients/`, logic as small pure functions in
  `src/lib/` (unit tested), markup in templates.
- **Fail fast with readable errors:** invalid client data stops the build with a list of every
  problem; unsafe theme values are rejected.
- **Tests use the real build and real data:** e2e runs on the production output, and expected
  values come from the client files, so the tests follow data changes.
- **Test isolation:** no network access in tests; external form requests are intercepted.
- **Accessible markup checked automatically:** axe and keyboard checks in the e2e suite; three
  accessibility bugs found and fixed with regression tests.
- **No secrets in the repo:** form keys are placeholders (`PODMIEN-MNIE`), per-client Firebase
  project IDs in `.firebaserc` are placeholders, `.env` files are git-ignored.

## Project structure

```
src/clients/     one data file per (fictional) client business
src/lib/         config validation, menu, theme, blog helpers
src/pages/       routes shared by all clients
src/templates/   visual templates, picked per client
src/sections/    shared home page sections (classic template)
scripts/         dev/build wrapper, panel, showroom build, deploy
tests/           unit tests (*.test.mjs)
tests/e2e/       Playwright specs, support code and visual baselines
tests/lighthouse/ Lighthouse script
docs/testing/    test plan, test cases, test report, exploratory session
```

## License

© 2026 abordotdev. All rights reserved. The code is shared for portfolio review.
