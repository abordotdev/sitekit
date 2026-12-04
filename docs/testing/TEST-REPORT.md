# Test summary report: SiteKit

**📋 [Test plan](TEST-PLAN.md) · 🧪 [Test cases](TEST-CASES.md) · 📊 [Test report](TEST-REPORT.md) · 🔍 [Exploratory session](EXPLORATORY-TESTING.md) · 🐞 [Bug reports](../../BUG-REPORTS.md)**

> [!WARNING]
> **Recommendation: fit for demo use, not yet for a real client on the `social-lab` template.**
> Before that, fix BUG-04 and BUG-05 (social-lab contrast) and BUG-09 (modal focus). All regression tests pass; 8 bugs are open
> (3 Major, 5 Minor). Details in [7. Conclusion and recommendation](#7-conclusion-and-recommendation).

| Suite                                                   | Result                                                                                         |
| ------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| 🧩 Unit (`node --test`, 2026-12-02)                     | ✅ 42 / 42                                                                                     |
| 🌐 E2E regression (7 specs, 2 projects, 2026-11-15)     | ✅ 532 / 532                                                                                   |
| ♿ New accessibility spec: dialogs and 404 (2026-12-02) | ✅ 8 passed · ❌ 5 expected failures (open bugs) · ⏭️ 5 skipped by design                      |
| 🖼️ New visual regression (2026-12-02)                   | ✅ 12 / 12, 3 runs in a row                                                                    |
| ⚡ Lighthouse, home pages (2026-12-02)                  | Accessibility 100 · Best practices 100 · Performance 91–100 · SEO 60–63 (`noindex` on purpose) |
| 🔍 Exploratory session (2026-12-02)                     | 8 new bugs                                                                                     |
| 🔌 API                                                  | Not applicable (no API)                                                                        |

```mermaid
pie showData title Open bugs by severity
    "Major" : 3
    "Minor" : 5
```

| Item        | Value                                                                                                                                                  |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Product     | SiteKit 1.0.0 (`package.json`)                                                                                                                         |
| Report date | 2026-12-02                                                                                                                                             |
| Test cycle  | Regression run (recorded 2026-11-15) + new accessibility, visual and Lighthouse tests + exploratory session (2026-12-02)                               |
| Related     | [TEST-PLAN.md](TEST-PLAN.md), [TEST-CASES.md](TEST-CASES.md), [EXPLORATORY-TESTING.md](EXPLORATORY-TESTING.md), [BUG-REPORTS.md](../../BUG-REPORTS.md) |

## 1. Environment

| Item     | Value                                                                                                                                            |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| OS       | Windows 11 Home                                                                                                                                  |
| Node.js  | 26.2.0                                                                                                                                           |
| Tools    | Playwright 1.65.0 (Chromium 158), `@axe-core/playwright` 4.14.0, Lighthouse 13.6.0, Astro 7.2.10                                                 |
| Projects | `desktop-chromium` (Desktop Chrome, 1280×720), `mobile-chromium` (Pixel 7, 412×839)                                                              |
| Sites    | e2e: `pilates`, `windows`, `web-studio` from `dist-e2e/`; exploratory: 10 demo sites (9 client sites + ArtInspo) from the showroom release build |

## 2. What was run

| Suite                                  | Command                                                                                                   | Date       | Result                                           |
| -------------------------------------- | --------------------------------------------------------------------------------------------------------- | ---------- | ------------------------------------------------ |
| Static checks + unit                   | `npm run check` (Prettier, ESLint, `node --test`)                                                         | 2026-12-02 | Prettier clean, ESLint clean, unit **42/42**     |
| Full e2e regression (7 original specs) | `npm run test:e2e`                                                                                        | 2026-11-15 | **532/532** passed, 0 failed, 0 skipped, 0 flaky |
| New: accessibility of dialogs and 404  | `E2E_SKIP_BUILD=1 npx playwright test tests/e2e/accessibility-dialogs.spec.mjs tests/e2e/visual.spec.mjs` | 2026-12-02 | see below                                        |
| New: visual regression                 | (same command; baselines created first with `--update-snapshots`)                                         | 2026-12-02 | **12/12** passed, 3 runs in a row                |
| New: Lighthouse                        | `npm run test:lighthouse` (with `LH_PORT_BASE=5590`)                                                      | 2026-12-02 | scores below                                     |
| Exploratory session                    | Playwright + axe scripts against local builds                                                             | 2026-12-02 | 8 new bugs                                       |

The app code has not changed since the 2026-11-15 e2e run, so that run is used as the regression
result. A full e2e re-run was started on 2026-12-02 but did not reach the tests: the build step
timed out after 300 s (`config.webServer` timeout) because the machine was heavily loaded. This is
an environment problem, not a product defect, and it was not re-run on purpose. The new specs were
run against the existing builds with `E2E_SKIP_BUILD=1`.

### New accessibility spec, `accessibility-dialogs.spec.mjs` (2026-12-02)

| Outcome                        | Count | Tests                                                                                                                                    |
| ------------------------------ | ----- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| Passed                         | 8     | 404 axe scan `pilates`, `web-studio` (×2 viewports); open modal axe scan and Escape closes the modal (`windows`, `web-studio`, desktop)  |
| Expected failure (`test.fail`) | 5     | 404 axe scan `windows` (×2 viewports, BUG-06); focus into modal `windows`, `web-studio` (BUG-09); focus into lightbox `windows` (BUG-09) |
| Skipped by design              | 5     | modal tests for `pilates` (no modal), lightbox tests for `pilates` and `web-studio` (no lightbox)                                        |

Playwright counts an expected failure as passed, so the run printed "25 passed, 5 skipped" for
both new specs together (8 + 5 + 12 visual).

### Lighthouse (2026-12-02, home page)

| Site         | Profile | Performance | Accessibility | Best practices | SEO |
| ------------ | ------- | ----------- | ------------- | -------------- | --- |
| `pilates`    | phone   | 93          | 100           | 100            | 63  |
| `pilates`    | desktop | 100         | 100           | 100            | 63  |
| `windows`    | phone   | 91          | 100           | 100            | 63  |
| `windows`    | desktop | 100         | 100           | 100            | 63  |
| `web-studio` | phone   | 98          | 100           | 100            | 60  |
| `web-studio` | desktop | 100         | 100           | 100            | 60  |

SEO is low only because of the `is-crawlable` audit: demo sites carry `noindex, nofollow` on
purpose. Performance was measured on a loaded machine, so phone scores may vary by a few points
between runs. Full HTML reports: `test-results/lighthouse/`.

## 3. Totals

| Level                       | Passed | Failed | Expected failures | Skipped | Flaky |
| --------------------------- | ------ | ------ | ----------------- | ------- | ----- |
| Unit (2026-12-02)           | 42     | 0      | 0                 | 0       | 0     |
| E2E regression (2026-11-15) | 532    | 0      | 0                 | 0       | 0     |
| E2E new specs (2026-12-02)  | 20     | 0      | 5                 | 5       | 0     |
| API                         | n/a    | n/a    | n/a               | n/a     | n/a   |

API: not applicable, the product has no API.

Test cases in [TEST-CASES.md](TEST-CASES.md): 30 in total. 26 Pass; 2 Fail found by manual
checks (TC-19, TC-28); 2 Fail as confirmed expected failures of open bugs (TC-22; TC-27 for
`windows`, while `pilates` and `web-studio` pass it).

## 4. Defects

| ID                                                                                                                      | Title                                                | Severity | Status | Found by                   |
| ----------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- | -------- | ------ | -------------------------- |
| [BUG-04](../../BUG-REPORTS.md#bug-04-grey-body-text-contrast-below-wcag-aa-on-every-social-lab-page)                    | Grey body text 3.9:1 on every page (social-lab)      | Major    | Open   | Exploratory                |
| [BUG-05](../../BUG-REPORTS.md#bug-05-pink-accent-text-and-links-almost-invisible-on-the-social-lab-site)                | Pink accent text and links 1.8:1 (social-lab)        | Major    | Open   | Exploratory                |
| [BUG-06](../../BUG-REPORTS.md#bug-06-back-to-home-link-on-the-windows-404-page-has-low-contrast)                        | 404 "back home" link 3.6:1 (windows)                 | Minor    | Open   | Exploratory, now automated |
| [BUG-07](../../BUG-REPORTS.md#bug-07-secondary-grey-text-contrast-below-wcag-aa-on-the-atelier-site)                    | Secondary grey text 4.0–4.4:1 (atelier)              | Minor    | Open   | Exploratory                |
| [BUG-08](../../BUG-REPORTS.md#bug-08-demo-banner-contrast-below-wcag-aa-on-the-physiotherapist-site)                    | Demo banner 4.2:1 (physiotherapist)                  | Minor    | Open   | Exploratory                |
| [BUG-09](../../BUG-REPORTS.md#bug-09-contact-modal-and-gallery-lightbox-do-not-take-keyboard-focus)                     | Modal and lightbox do not take keyboard focus        | Major    | Open   | Exploratory, now automated |
| [BUG-10](../../BUG-REPORTS.md#bug-10-contact-form-sends-a-whitespace-only-name-and-message)                             | Whitespace-only name and message are sent            | Minor    | Open   | Exploratory                |
| [BUG-11](../../BUG-REPORTS.md#bug-11-slide-dots-and-film-strip-break-aria-and-keyboard-use-on-the-social-lab-home-page) | Slide dots and film strip ARIA/keyboard (social-lab) | Minor    | Open   | Exploratory                |

BUG-01 to BUG-03 (found earlier by the e2e suite) are fixed and still pass as regression tests.
No Critical defects. Three Major defects are open.

Notes, not defects:

- `code-studio-reference` is a reference copy of `code-studio`, used only by the
  `webforge-reference` demo. axe reports contrast failures there (a button label 2.75:1, a quote
  author 2.07:1). Not filed as bugs because it is not a template for clients.
- ArtInspo is a static single-page demo from `showroom-static/`, not built by SiteKit. axe found
  one contrast issue (3.52:1 on a small label); it has no 404 page of its own.

## 5. Not tested, and why

| Area                                      | Reason                                                                                                              |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| Full e2e suite re-run on 2026-12-02       | Not needed (no code change since 2026-11-15); the 2026-12-02 attempt timed out in the build step under machine load |
| 7 of 10 demo sites not in e2e             | Suite covers one client per layout family; others checked only by the exploratory axe sweep                         |
| API                                       | No API exists; the only request (Web3Forms) is checked through the UI with interception                             |
| Real e-mail delivery by Web3Forms         | External service; repo uses placeholder form keys                                                                   |
| Firefox and WebKit                        | Only Chromium is configured in `playwright.config.mjs`                                                              |
| Visual baselines on Linux (CI)            | Baselines were recorded on Windows; the visual tests skip on other systems                                          |
| Screen reader behaviour (NVDA, VoiceOver) | No screen reader available in this environment; only axe and keyboard checks                                        |
| Showroom panel and Firebase deploy        | Out of scope (needs a Firebase project)                                                                             |

## 6. Risks

- Each new client brings its own colours, and five of the eight new bugs are colour contrast.
  Clients outside `SITE_LIST` are not scanned automatically.
- Keyboard and screen-reader users cannot use the contact modal well (BUG-09). The modal is the
  main call to action on `windows` and `web-studio`.
- The e2e build step can exceed the 300 s web server timeout on a slow machine.

## 7. Conclusion and recommendation

The three sites in the automated suite are in good shape: all regression tests pass, Lighthouse
gives 100 for accessibility and best practices, and the visual baselines are stable.

**Recommendation:** fit for demo use, not yet for a real client on the `social-lab` template.
Before that:

1. Fix BUG-04 and BUG-05 (social-lab contrast) and BUG-09 (modal focus).
2. Add `social-media` and `atelier` to `SITE_LIST` in `tests/e2e/support/sites.mjs`, so the
   existing axe tests cover their templates.
3. Remove each `test.fail()` line in `accessibility-dialogs.spec.mjs` when its bug is fixed.
