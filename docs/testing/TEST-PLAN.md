# Test plan: SiteKit

**📋 [Test plan](TEST-PLAN.md) · 🧪 [Test cases](TEST-CASES.md) · 📊 [Test report](TEST-REPORT.md) · 🔍 [Exploratory session](EXPLORATORY-TESTING.md) · 🐞 [Bug reports](../../BUG-REPORTS.md)**

> [!NOTE]
> **At a glance:** unit, end-to-end and accessibility tests in CI · 30 documented test cases · one exploratory session over 10 demo sites ·
> results in the [test report](TEST-REPORT.md).

```mermaid
flowchart LR
    A["📋 Plan<br/>scope, risks"] --> B["🧪 Design<br/>30 test cases"]
    B --> C["🤖 Automate<br/>unit · e2e · accessibility · visual · Lighthouse"]
    C --> D["▶️ Run<br/>locally and in CI"]
    D --> E["📊 Report<br/>results, 8 open bugs"]
    F["🔍 Explore<br/>10 demo sites, about 35 min"] --> E
```

| Item         | Value                                                                                                                                                      |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Product      | SiteKit, version 1.0.0 (`package.json`)                                                                                                                    |
| Document     | Test plan for the generated client sites                                                                                                                   |
| Last updated | 2026-12-02                                                                                                                                                 |
| Related      | [TEST-CASES.md](TEST-CASES.md), [TEST-REPORT.md](TEST-REPORT.md), [EXPLORATORY-TESTING.md](EXPLORATORY-TESTING.md), [BUG-REPORTS.md](../../BUG-REPORTS.md) |

## 1. Product summary

SiteKit is a website generator for small local businesses. One Astro codebase, one data file per
client in `src/clients/` (name, phone, e-mail, address, opening hours, services, colours, fonts,
template). The build validates that file and produces a static site per client. Six templates are
in use (`classic`, `window`, `code-studio`, `social-lab`, `atelier`, `aura`); a seventh,
`code-studio-reference`, is a reference copy used only by the `webforge-reference` demo.

Every site has the same pages: Start, Oferta (offer), a specialty page (label from client data,
e.g. "Grafik zajęć", "Produkty"), O nas (about), optional Galeria and Blog, Kontakt, a 404 page
and a thank-you page. The contact form posts to the external Web3Forms service. Some templates
have a contact modal ("Umów pomiar", "Darmowa wycena") and a gallery lightbox.

The sites are in Polish, so all UI strings quoted here are Polish.

## 2. Scope

In scope:

- Client data validation at build time (missing fields, wrong types, unsafe theme values).
- Menu building from client data (disabled blog or gallery removes the page).
- Rendering of client data on the built sites: name, tagline, phone, e-mail, address, hours,
  services and prices, specialty items, gallery photos, blog posts.
- Navigation: desktop header menu, mobile menu, internal links, 404 page.
- Contact form: required fields, e-mail format, the outgoing request (intercepted).
- SEO basics: title, meta description, `lang`, single `h1`, `noindex` on demo sites.
- Images load; no console errors or failed requests; no horizontal scroll.
- Accessibility: axe WCAG 2.1 A/AA scan (serious and critical), keyboard focus order.
- Visual regression of key pages (screenshot comparison; baselines recorded on Windows).
- Lighthouse audit of the home pages: performance, accessibility, best practices, SEO.
- Showroom hosting helpers (site IDs, unsafe project IDs rejected).

Out of scope:

- **API testing: not applicable.** SiteKit has no backend and no API of its own. The output is
  static HTML. The only network call is the contact form `POST` to the third-party Web3Forms
  service; the e2e suite intercepts it and checks the request the site sends (fields, form key,
  honeypot). That is a UI-driven request check, not an API test, and the real service is not called.
- Actual delivery of messages by Web3Forms.
- Cross-browser runs (Firefox, WebKit).
- WebGL/Spline animation quality in the `aura` and `atelier` templates.
- Firebase deployment (`npm run deploy`) and the showroom panel UI.
- Load testing (static sites on a CDN; only page performance is measured, with Lighthouse).

## 3. Test levels

| Level                   | Tool                                    | Where                     | Runs in CI                  |
| ----------------------- | --------------------------------------- | ------------------------- | --------------------------- |
| 🧹 Static checks        | Prettier, ESLint                        | whole repo                | Yes                         |
| 🧩 Unit                 | Node test runner (`node --test`)        | `tests/*.test.mjs`        | Yes                         |
| 🌐 End-to-end (UI)      | Playwright 1.65, Chromium               | `tests/e2e/*.spec.mjs`    | Yes                         |
| ♿ Accessibility        | `@axe-core/playwright` 4.14 inside e2e  | `accessibility*.spec.mjs` | Yes                         |
| 🖼️ Visual regression    | Playwright `toHaveScreenshot`           | `visual.spec.mjs`         | No (Windows-only baselines) |
| ⚡ Lighthouse           | Lighthouse 13.6                         | `tests/lighthouse/`       | No                          |
| 🔍 Exploratory / manual | Playwright scripts against local builds | not in repo               | No                          |
| 🔌 API                  | Not applicable (no API, see section 2)  | none                      | No                          |

## 4. Test design techniques

| Technique                | Where it is used                                                                                                             |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------- |
| Equivalence partitioning | Contact form: valid input, empty input, invalid e-mail. Client config: valid, missing field, wrong type.                     |
| Boundary values          | Empty string and `null` treated as missing; demo photo size limit; empty specialty label rejected.                           |
| Decision table           | Menu items depend on `blog` and `gallery` flags (on/off).                                                                    |
| State transitions        | Mobile menu closed → open → navigate; modal closed → open → Escape → closed; closed menu not in tab order.                   |
| Error guessing           | Unknown URL (404), theme value that would close the `<style>` block, date in the wrong YAML format, whitespace-only input.   |
| Data-driven testing      | Every e2e expectation is read from `src/clients/<client>.js`; one test per menu page, service, photo, post and hour row.     |
| Exploratory testing      | One time-boxed session over 10 demo sites (9 client sites + ArtInspo), see [EXPLORATORY-TESTING.md](EXPLORATORY-TESTING.md). |
| Accessibility checks     | axe WCAG 2.1 A/AA per page, Tab walk across the home page, manual focus checks on dialogs.                                   |

## 5. Test environment (actually used)

| Item      | Value                                                                                                                                             |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| OS        | Windows 11 Home (local); Ubuntu (`ubuntu-latest`) in GitHub Actions                                                                               |
| Node.js   | 26.2 locally; 22 in CI (`engines: node >=22`)                                                                                                     |
| Browser   | Chromium 158 (Playwright 1.65 bundled build)                                                                                                      |
| Viewports | `desktop-chromium` = Playwright "Desktop Chrome" (1280×720); `mobile-chromium` = "Pixel 7" (412×839, touch)                                       |
| Locale    | `pl-PL`, time zone `Europe/Warsaw`                                                                                                                |
| Sites     | e2e: `pilates`, `windows`, `web-studio` built into `dist-e2e/`; exploratory: 10 demo builds (9 client sites + ArtInspo) from the showroom release |
| Network   | Fully offline; Web3Forms is intercepted with `page.route`                                                                                         |

## 6. Entry and exit criteria

Entry:

- `npm install` done, Chromium installed (`npx playwright install chromium`).
- `npm run check` passes (Prettier, ESLint, unit tests).
- Each client under test builds without a validation error.

Exit:

- [x] All unit and e2e tests pass, no unexpected skips. _Unit 42/42, e2e regression 532/532; in the new specs 5 tests are `test.fail()` expected failures of open bugs and 5 are skipped by design._
- [ ] No open defect of severity Critical; every Major defect has a decision (fix or accept). _Not met: no Critical defects, but no fix-or-accept decision is recorded for the 3 open Major defects (BUG-04, BUG-05, BUG-09); the report recommends fixing them._
- [x] Every defect found is written up in [BUG-REPORTS.md](../../BUG-REPORTS.md).
- [x] The test report states what was not tested.

## 7. Risks and mitigations

| Risk                                                                       | Mitigation                                                                               |
| -------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| Only 3 of 9 client sites are in the e2e suite; other templates can regress | One client per layout family; exploratory sweep with axe over 10 demo sites (2026-12-02) |
| Colour choices per client break contrast (found 7 times already)           | axe scan on every page; recommend adding the remaining templates to `SITE_LIST`          |
| 404 page and dialogs were not scanned by axe in the suite                  | Covered manually on 2026-12-02; now automated in `accessibility-dialogs.spec.mjs`        |
| Building sites is slow on a loaded machine (webServer timeout 300 s)       | `E2E_SKIP_BUILD=1` reuses builds; CI runs on a dedicated runner with 2 workers           |
| External form service cannot be tested end to end                          | Request contract checked by interception; delivery checked manually before go-live       |
| Animations (GSAP, Three.js, Spline) make timing-based checks unstable      | Web-first assertions with auto-wait; heavy WebGL templates kept out of the e2e scope     |

## 8. Tools

Playwright Test, `@axe-core/playwright`, Node test runner, ESLint, Prettier, Husky pre-commit hook
(`npm run check`), GitHub Actions ([check.yml](../../.github/workflows/check.yml)), Playwright HTML
report (`playwright-report/`) with traces kept on failure.
