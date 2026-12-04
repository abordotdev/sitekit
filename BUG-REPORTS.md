# Bug reports

**📋 [Test plan](docs/testing/TEST-PLAN.md) · 🧪 [Test cases](docs/testing/TEST-CASES.md) · 📊 [Test report](docs/testing/TEST-REPORT.md) · 🔍 [Exploratory session](docs/testing/EXPLORATORY-TESTING.md) · 🐞 [Bug reports](BUG-REPORTS.md)**

> [!IMPORTANT]
> **8 open bugs:** 🟠 3 major · 🟡 5 minor · no critical. 3 more (BUG-01 to BUG-03) are fixed and guarded by regression tests.

```mermaid
pie showData title Open bugs by severity
    "Major" : 3
    "Minor" : 5
```

BUG-01 to BUG-03 were found by the automated Playwright suite in `tests/e2e/`. Each one was reported, fixed in the source, and is now guarded by a regression test that runs in both the desktop and the mobile project.

BUG-04 to BUG-11 were found on 2026-12-02 during an exploratory session (axe scans and keyboard checks with Playwright over ten demo sites (the nine client sites and ArtInspo), see [docs/testing/EXPLORATORY-TESTING.md](docs/testing/EXPLORATORY-TESTING.md)). They are open: reported, not fixed. For BUG-06 and BUG-09, whose clients are in the e2e suite, a test marked with `test.fail()` and the bug ID documents the bug; it turns red once the bug is fixed.

| ID                                                                                                  | Title                                                         | Severity | Status   |
| --------------------------------------------------------------------------------------------------- | ------------------------------------------------------------- | -------- | -------- |
| [BUG-01](#bug-01-footer-text-contrast-below-wcag-aa-on-the-windows-site)                            | Footer text contrast below WCAG AA (windows)                  | 🟡 Minor | ✅ Fixed |
| [BUG-02](#bug-02-accent-text-and-primary-button-contrast-below-wcag-aa-on-the-web-studio-site)      | Accent text and primary button contrast (web-studio)          | 🟠 Major | ✅ Fixed |
| [BUG-03](#bug-03-closed-mobile-menu-stays-in-the-keyboard-tab-order-on-the-web-studio-site)         | Closed mobile menu stays in the tab order (web-studio)        | 🟠 Major | ✅ Fixed |
| [BUG-04](#bug-04-grey-body-text-contrast-below-wcag-aa-on-every-social-lab-page)                    | Grey body text contrast 3.9:1 on every page (social-lab)      | 🟠 Major | 🆕 Open  |
| [BUG-05](#bug-05-pink-accent-text-and-links-almost-invisible-on-the-social-lab-site)                | Pink accent text and links almost invisible (social-lab)      | 🟠 Major | 🆕 Open  |
| [BUG-06](#bug-06-back-to-home-link-on-the-windows-404-page-has-low-contrast)                        | 404 page "back home" link contrast 3.6:1 (windows)            | 🟡 Minor | 🆕 Open  |
| [BUG-07](#bug-07-secondary-grey-text-contrast-below-wcag-aa-on-the-atelier-site)                    | Secondary grey text contrast 4.0–4.4:1 (atelier)              | 🟡 Minor | 🆕 Open  |
| [BUG-08](#bug-08-demo-banner-contrast-below-wcag-aa-on-the-physiotherapist-site)                    | Demo banner contrast 4.2:1 (physiotherapist)                  | 🟡 Minor | 🆕 Open  |
| [BUG-09](#bug-09-contact-modal-and-gallery-lightbox-do-not-take-keyboard-focus)                     | Contact modal and gallery lightbox do not take keyboard focus | 🟠 Major | 🆕 Open  |
| [BUG-10](#bug-10-contact-form-sends-a-whitespace-only-name-and-message)                             | Contact form sends a whitespace-only name and message         | 🟡 Minor | 🆕 Open  |
| [BUG-11](#bug-11-slide-dots-and-film-strip-break-aria-and-keyboard-use-on-the-social-lab-home-page) | Slide dots and film strip break ARIA/keyboard (social-lab)    | 🟡 Minor | 🆕 Open  |

## BUG-01: Footer text contrast below WCAG AA on the windows site

|              |                                                                                                                                                     |
| ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Severity** | 🟡 Minor                                                                                                                                            |
| **Status**   | Fixed                                                                                                                                               |
| **Found by** | automated test `tests/e2e/accessibility.spec.mjs` › "Start page has no serious or critical axe violations" (and the same test for every other page) |
| **Area**     | `windows` client site / `window` template, footer and other secondary grey text                                                                     |

**Steps to reproduce**

1. Build and open the `windows` site on any page.
2. Run an axe WCAG 2.1 AA scan, or measure the footer text against its background.

**Expected:** Footer text has a contrast ratio of at least 4.5:1.
**Actual:** Footer text `#77787a` on `#fbf9f5` is 4.2:1 (the same grey is 4.0:1 on the page background `#f7f4ef`).

**Cause:** The shared grey token `--hl-szary` mixed only 58% of the text colour into the background, too light for small text.
**Fix:** Raised the mix to 65% (`#686a6c`, 5.2:1 on the footer) in `src/templates/window/Layout.astro`. Regression test: `tests/e2e/accessibility.spec.mjs` › "Start page has no serious or critical axe violations".

## BUG-02: Accent text and primary button contrast below WCAG AA on the web-studio site

|              |                                                                                                                                                |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| **Severity** | 🟠 Major                                                                                                                                       |
| **Status**   | Fixed                                                                                                                                          |
| **Found by** | automated test `tests/e2e/accessibility.spec.mjs` › "Start page has no serious or critical axe violations" (also "Oferta", "O nas", "Kontakt") |
| **Area**     | `web-studio` client site / `code-studio` template, accent colour and primary button                                                            |

**Steps to reproduce**

1. Build and open the `web-studio` site on the home, offer, about or contact page.
2. Run an axe WCAG 2.1 AA scan.

**Expected:** Accent text (eyebrow labels, quote author, e-mail link, header button) and the primary button label reach 4.5:1.
**Actual:** Accent `#2b7fb8` on the dark backgrounds is 3.0–4.0:1; the "Darmowa wycena" / "Wyślij" button label `#eef6fc` on `#6bb8e8` is 2.0:1.

**Cause:** The client accent colour was too dark for a dark theme, and the primary button put light text on a light blue background.
**Fix:** Lightened the accent to `#4fa0d6` (same hue and saturation) in `src/clients/web-studio.js` and gave the button label the dark background colour in `src/templates/code-studio/Layout.astro`. Regression test: `tests/e2e/accessibility.spec.mjs` › "Start page has no serious or critical axe violations".

## BUG-03: Closed mobile menu stays in the keyboard tab order on the web-studio site

|              |                                                                                                                     |
| ------------ | ------------------------------------------------------------------------------------------------------------------- |
| **Severity** | 🟠 Major                                                                                                            |
| **Status**   | Fixed                                                                                                               |
| **Found by** | automated test `tests/e2e/accessibility.spec.mjs` › "keyboard focus never moves to an element outside the viewport" |
| **Area**     | `web-studio` client site / `code-studio` template, off-canvas mobile menu                                           |

**Steps to reproduce**

1. Open the `web-studio` home page (desktop or mobile) without opening the menu.
2. Press Tab repeatedly.

**Expected:** Focus moves only through visible elements; the closed menu cannot be reached.
**Actual:** Focus lands on the menu links and its button while they sit off-screen.

**Cause:** The closed menu was only moved off-screen with `transform`, so its links stayed focusable and in the accessibility tree.
**Fix:** The closed menu now also gets `visibility: hidden` (applied after the slide-out animation, removed as soon as it opens) in `src/templates/code-studio/Layout.astro`. Regression test: `tests/e2e/accessibility.spec.mjs` › "keyboard focus never moves to an element outside the viewport".

## BUG-04: Grey body text contrast below WCAG AA on every social-lab page

|                 |                                                                                                                  |
| --------------- | ---------------------------------------------------------------------------------------------------------------- |
| **Severity**    | 🟠 Major                                                                                                         |
| **Priority**    | High                                                                                                             |
| **Status**      | Open                                                                                                             |
| **Found by**    | exploratory session 2026-12-02, axe WCAG 2.1 AA scan (rule `color-contrast`)                                     |
| **Area**        | `social-media` client site / `social-lab` template, lead paragraphs, about text, footer and other secondary text |
| **Environment** | Windows 11, Chromium 158 (Playwright 1.65), 1280×800 and Pixel 7; showroom build of `social-media`               |

**Steps to reproduce**

1. Build and open the `social-media` site, page "Oferta" (`/oferta/`).
2. Run an axe WCAG 2.1 AA scan, or measure the grey lead text under the heading against the white card.

**Expected:** Normal-size text has a contrast ratio of at least 4.5:1.
**Actual:** Grey text `#818082` on `#ffffff` is 3.93:1. axe reports 12–16 failing elements on every page (Start, Oferta, Kampanie, O nas, Kontakt, 404), on desktop and phone.

**Evidence:** [docs/testing/evidence/social-lab-offer-grey-text.png](docs/testing/evidence/social-lab-offer-grey-text.png)
**Likely cause:** `--sl-szary` in `src/templates/social-lab/Layout.astro` mixes only 58% of the text colour into the background, the same value that caused BUG-01 in the `window` template (fixed there by raising it to 65%).
**Note:** `social-media` is not in the e2e suite (`tests/e2e/support/sites.mjs`), so no automated test catches this yet.

## BUG-05: Pink accent text and links almost invisible on the social-lab site

|                 |                                                                                                                   |
| --------------- | ----------------------------------------------------------------------------------------------------------------- |
| **Severity**    | 🟠 Major                                                                                                          |
| **Priority**    | High                                                                                                              |
| **Status**      | Open                                                                                                              |
| **Found by**    | exploratory session 2026-12-02, axe WCAG 2.1 AA scan (rule `color-contrast`)                                      |
| **Area**        | `social-media` client site / `social-lab` template: 404 page link, contact page chat labels, home profile handles |
| **Environment** | Windows 11, Chromium 158 (Playwright 1.65), 1280×800 and Pixel 7; showroom build of `social-media`                |

**Steps to reproduce**

1. Open `/this-page-does-not-exist/` on the `social-media` site.
2. Look at the link "Wróć na stronę główną" under the message.
3. Open "Kontakt" and run an axe scan.

**Expected:** Text and links reach 4.5:1 against their background.
**Actual:** The 404 link and 22 labels on the contact page use the client accent `#e8b4c8` on white: 1.78:1, hard to read even with good eyesight. On the home page the profile handles use `#fb7185` on white: 2.69:1.

**Evidence:** [docs/testing/evidence/social-lab-404-pink-link.png](docs/testing/evidence/social-lab-404-pink-link.png)
**Likely cause:** The light accent colour from `src/clients/social-media.js` is used as a text colour on a white background.

## BUG-06: "Back to home" link on the windows 404 page has low contrast

|                 |                                                                                                                                                                   |
| --------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Severity**    | 🟡 Minor                                                                                                                                                          |
| **Priority**    | Medium                                                                                                                                                            |
| **Status**      | Open                                                                                                                                                              |
| **Found by**    | exploratory session 2026-12-02; now documented by `tests/e2e/accessibility-dialogs.spec.mjs` › "404 page has no serious or critical axe violations" (`test.fail`) |
| **Area**        | `windows` client site / `window` template, 404 page                                                                                                               |
| **Environment** | Windows 11, Chromium 158 (Playwright 1.65), desktop and Pixel 7; `dist-e2e/windows`                                                                               |

**Steps to reproduce**

1. Open `/this-page-does-not-exist/` on the `windows` site.
2. Look at the link "Wróć na stronę główną".

**Expected:** The only way out of the page is easy to see: contrast at least 4.5:1 and clearly a link.
**Actual:** The link is `#698492` on `#f7f4ef` (3.6:1) and has no underline, so it looks like a grey sentence. The link itself works (opens `/`).

**Evidence:** [docs/testing/evidence/windows-404-home-link.png](docs/testing/evidence/windows-404-home-link.png)
**Note:** The existing axe test scans only the menu pages, so the 404 page was never scanned. That is why the BUG-01 fix did not cover it.

## BUG-07: Secondary grey text contrast below WCAG AA on the atelier site

|                 |                                                                                               |
| --------------- | --------------------------------------------------------------------------------------------- |
| **Severity**    | 🟡 Minor                                                                                      |
| **Priority**    | Medium                                                                                        |
| **Status**      | Open                                                                                          |
| **Found by**    | exploratory session 2026-12-02, axe WCAG 2.1 AA scan (rule `color-contrast`)                  |
| **Area**        | `atelier` client site / `atelier` template, hero lead, work descriptions, quotes, footer      |
| **Environment** | Windows 11, Chromium 158 (Playwright 1.65), 1280×800 and Pixel 7; showroom build of `atelier` |

**Steps to reproduce**

1. Open the `atelier` site home page.
2. Run an axe WCAG 2.1 AA scan.

**Expected:** At least 4.5:1 for normal-size text.
**Actual:** Grey `#797775` on `#0b0b0d` is 4.4:1 (11–16 elements per page); on the quote background `#1a1615` it is 4.02:1. Close to the limit, but it fails on every page.

**Evidence:** [docs/testing/evidence/atelier-home-grey-lead.png](docs/testing/evidence/atelier-home-grey-lead.png)

## BUG-08: Demo banner contrast below WCAG AA on the physiotherapist site

|                 |                                                                                                       |
| --------------- | ----------------------------------------------------------------------------------------------------- |
| **Severity**    | 🟡 Minor                                                                                              |
| **Priority**    | Low                                                                                                   |
| **Status**      | Open                                                                                                  |
| **Found by**    | exploratory session 2026-12-02, axe WCAG 2.1 AA scan (rule `color-contrast`)                          |
| **Area**        | `physiotherapist` client site / `classic` template, "demo site" banner at the top of every page       |
| **Environment** | Windows 11, Chromium 158 (Playwright 1.65), 1280×800 and Pixel 7; showroom build of `physiotherapist` |

**Steps to reproduce**

1. Open any page of the `physiotherapist` site.
2. Run an axe WCAG 2.1 AA scan.

**Expected:** Banner text reaches 4.5:1.
**Actual:** `#f3f8fa` on the client primary colour `#367f99` is 4.21:1. The same template with the `pilates` colours passes, so the cause is the client colour, not the template.
**Note:** The banner is shown only on demo sites (`demo: true`).

## BUG-09: Contact modal and gallery lightbox do not take keyboard focus

|                 |                                                                                                                                                                                                                                  |
| --------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Severity**    | 🟠 Major                                                                                                                                                                                                                         |
| **Priority**    | High                                                                                                                                                                                                                             |
| **Status**      | Open                                                                                                                                                                                                                             |
| **Found by**    | exploratory session 2026-12-02; now documented by `tests/e2e/accessibility-dialogs.spec.mjs` › "keyboard focus moves into the modal when it opens" and "keyboard focus moves into the lightbox when a photo opens" (`test.fail`) |
| **Area**        | `window` template ("Umów pomiar" modal, gallery lightbox) and `code-studio` template ("Darmowa wycena" modal)                                                                                                                    |
| **Environment** | Windows 11, Chromium 158 (Playwright 1.65), 1280×800 and Pixel 7; `windows` and `web-studio` builds                                                                                                                              |

**Steps to reproduce**

1. Open the `windows` home page.
2. Press Tab until "Umów pomiar" in the header is focused, press Enter. The "Bezpłatny pomiar" form opens.
3. Press Tab a few times.

**Expected:** Focus moves into the dialog (first field or close button), stays inside while it is open, and returns to "Umów pomiar" after Escape.
**Actual:** Focus stays on the button behind the overlay. Tab moves through the page behind ("Umów pomiar" in the hero, the phone link, "Pełna galeria", gallery photos) and never reaches the form. After Escape, focus goes to the page body. Same on `web-studio` ("Darmowa wycena") and in the `windows` gallery lightbox. On a phone, opening the modal from the menu leaves focus on the page body.
**Also:** The `web-studio` modal has no `role="dialog"`, `aria-modal` or accessible name, so screen readers do not announce it as a dialog.

**Evidence:** [docs/testing/evidence/windows-desktop-modal-open.png](docs/testing/evidence/windows-desktop-modal-open.png), [docs/testing/evidence/web-studio-desktop-modal-open.png](docs/testing/evidence/web-studio-desktop-modal-open.png)
**Likely cause:** `openModal()` and `openLb()` in `src/templates/window/Layout.astro` and `openModal()` in `src/templates/code-studio/Layout.astro` only add a CSS class; they never move focus.

## BUG-10: Contact form sends a whitespace-only name and message

|                 |                                                                                        |
| --------------- | -------------------------------------------------------------------------------------- |
| **Severity**    | 🟡 Minor                                                                               |
| **Priority**    | Low                                                                                    |
| **Status**      | Open                                                                                   |
| **Found by**    | exploratory session 2026-12-02 (error guessing), request intercepted with `page.route` |
| **Area**        | Contact form on `/kontakt/`, checked on `pilates` (`classic` template)                 |
| **Environment** | Windows 11, Chromium 158 (Playwright 1.65), 1280×800; showroom build of `pilates`      |

**Steps to reproduce**

1. Open `/kontakt/` on the `pilates` site.
2. Type three spaces in "Imię", `anna@example.com` in the e-mail field and three spaces in "Wiadomość".
3. Click "Wyślij".

**Expected:** The form is blocked like an empty form, because name and message are required.
**Actual:** The browser accepts the spaces as a value and a `POST` is sent to the form service with a name of three spaces. The business would receive an empty message.
**Likely cause:** The fields rely only on the HTML `required` attribute, which accepts spaces. There is no `pattern` or trimming check.

## BUG-11: Slide dots and film strip break ARIA and keyboard use on the social-lab home page

|                 |                                                                                                                   |
| --------------- | ----------------------------------------------------------------------------------------------------------------- |
| **Severity**    | 🟡 Minor                                                                                                          |
| **Priority**    | Medium                                                                                                            |
| **Status**      | Open                                                                                                              |
| **Found by**    | exploratory session 2026-12-02, axe WCAG 2.1 scan (rules `aria-required-children`, `scrollable-region-focusable`) |
| **Area**        | `social-media` client site / `social-lab` template, home page phone mock-up and film strip                        |
| **Environment** | Windows 11, Chromium 158 (Playwright 1.65), 1280×800 and Pixel 7; showroom build of `social-media`                |

**Steps to reproduce**

1. Open the `social-media` home page.
2. Run an axe WCAG 2.1 A/AA scan on desktop and on Pixel 7.

**Expected:** No critical or serious ARIA violations.
**Actual:** `#sl-phone-dots` has `role="tablist"`, but its children are plain buttons without `role="tab"` (axe impact: critical). On the phone viewport the scrollable film strip `.sl-filmstrip` cannot be reached with the keyboard (axe impact: serious).
