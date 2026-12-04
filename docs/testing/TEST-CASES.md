# Test cases: SiteKit

**📋 [Test plan](TEST-PLAN.md) · 🧪 [Test cases](TEST-CASES.md) · 📊 [Test report](TEST-REPORT.md) · 🔍 [Exploratory session](EXPLORATORY-TESTING.md) · 🐞 [Bug reports](../../BUG-REPORTS.md)**

Test cases for the generated client sites, grouped into test scenarios. Test data comes from
the demo client files in `src/clients/` (all fictional). UI strings are quoted in Polish, as
they appear on the sites.

**Status legend**

- **Pass / Fail (automated run DATE):** result of the automated test named in "Automated by".
  The full e2e suite was last run on 2026-11-15 (532/532 passed; the app code has not changed
  since). Unit tests and the new specs were run on 2026-12-02.
- **Pass / Fail (manual check 2026-12-02):** checked by hand during the exploratory session,
  driven with Playwright in Chromium (see [EXPLORATORY-TESTING.md](EXPLORATORY-TESTING.md)).
- **Expected failure:** an automated test marked `test.fail()` for an open bug; the run confirms
  the bug is still there.

Sites under test: `pilates` = "Rdzeń Studio Pilates" (`classic` template), `windows` =
"LightSide" (`window` template), `web-studio` = "WebForge Studio" (`code-studio` template).

## At a glance

**30 test cases** · ✅ 26 pass · ❌ 4 fail (2 found by manual checks, 2 expected failures of open bugs)

```mermaid
pie showData title Test case status
    "Pass" : 26
    "Fail (manual check)" : 2
    "Fail (expected failure, open bug)" : 2
```

| ID                                                                              | Test case                                                        | Type                                     | Priority | Status                                     |
| ------------------------------------------------------------------------------- | ---------------------------------------------------------------- | ---------------------------------------- | -------- | ------------------------------------------ |
| [TC-01](#tc-01-a-complete-client-config-is-accepted)                            | A complete client config is accepted                             | Positive                                 | High     | ✅ Pass                                    |
| [TC-02](#tc-02-every-missing-field-is-listed-in-one-error)                      | Every missing field is listed in one error                       | Negative                                 | High     | ✅ Pass                                    |
| [TC-03](#tc-03-empty-and-null-values-count-as-missing)                          | Empty and null values count as missing                           | Edge                                     | Medium   | ✅ Pass                                    |
| [TC-04](#tc-04-a-theme-value-cannot-break-out-of-the-style-block)               | A theme value cannot break out of the style block                | Negative                                 | High     | ✅ Pass                                    |
| [TC-05](#tc-05-the-full-menu-has-seven-items-in-the-right-order)                | The full menu has seven items in the right order                 | Positive                                 | Medium   | ✅ Pass                                    |
| [TC-06](#tc-06-a-disabled-blog-or-gallery-disappears-from-the-menu)             | A disabled blog or gallery disappears from the menu              | Edge                                     | Medium   | ✅ Pass                                    |
| [TC-07](#tc-07-home-page-shows-the-tagline-as-the-main-heading-and-a-call-link) | Home page shows the tagline as the main heading and a call link  | Positive                                 | High     | ✅ Pass                                    |
| [TC-08](#tc-08-contact-page-shows-phone-e-mail-address-and-opening-hours)       | Contact page shows phone, e-mail, address and opening hours      | Positive                                 | High     | ✅ Pass                                    |
| [TC-09](#tc-09-offer-page-lists-every-service-with-its-price)                   | Offer page lists every service with its price                    | Positive                                 | Medium   | ✅ Pass                                    |
| [TC-10](#tc-10-each-blog-post-opens-from-the-blog-list)                         | Each blog post opens from the blog list                          | Positive                                 | Medium   | ✅ Pass                                    |
| [TC-11](#tc-11-each-desktop-menu-item-opens-the-right-page)                     | Each desktop menu item opens the right page                      | Positive                                 | High     | ✅ Pass                                    |
| [TC-12](#tc-12-mobile-menu-opens-and-navigates)                                 | Mobile menu opens and navigates                                  | Positive                                 | High     | ✅ Pass                                    |
| [TC-13](#tc-13-no-internal-link-leads-to-an-error-page)                         | No internal link leads to an error page                          | Negative                                 | High     | ✅ Pass                                    |
| [TC-14](#tc-14-unknown-address-returns-404-with-a-way-home)                     | Unknown address returns 404 with a way home                      | Negative                                 | Medium   | ✅ Pass                                    |
| [TC-15](#tc-15-the-closed-mobile-menu-is-not-in-the-keyboard-tab-order)         | The closed mobile menu is not in the keyboard tab order          | Edge (regression for BUG-03)             | High     | ✅ Pass                                    |
| [TC-16](#tc-16-a-valid-message-sends-the-right-request)                         | A valid message sends the right request                          | Positive                                 | High     | ✅ Pass                                    |
| [TC-17](#tc-17-an-empty-form-is-blocked)                                        | An empty form is blocked                                         | Negative                                 | High     | ✅ Pass                                    |
| [TC-18](#tc-18-an-invalid-e-mail-address-is-rejected)                           | An invalid e-mail address is rejected                            | Negative                                 | Medium   | ✅ Pass                                    |
| [TC-19](#tc-19-a-name-and-message-made-only-of-spaces-are-rejected)             | A name and message made only of spaces are rejected              | Edge                                     | Low      | ❌ Fail (manual check)                     |
| [TC-20](#tc-20-the-header-contact-modal-validates-and-sends-a-message)          | The header contact modal validates and sends a message           | Positive / Negative                      | High     | ✅ Pass                                    |
| [TC-21](#tc-21-escape-closes-the-modal)                                         | Escape closes the modal                                          | Positive                                 | Medium   | ✅ Pass                                    |
| [TC-22](#tc-22-keyboard-focus-moves-into-the-modal-and-the-lightbox)            | Keyboard focus moves into the modal and the lightbox             | Edge                                     | High     | ❌ Fail (expected failure)                 |
| [TC-23](#tc-23-every-page-has-a-correct-title-description-language-and-one-h1)  | Every page has a correct title, description, language and one h1 | Positive                                 | Medium   | ✅ Pass                                    |
| [TC-24](#tc-24-pages-load-cleanly-and-fit-the-screen)                           | Pages load cleanly and fit the screen                            | Negative                                 | High     | ✅ Pass                                    |
| [TC-25](#tc-25-every-visible-image-loads)                                       | Every visible image loads                                        | Positive                                 | Medium   | ✅ Pass                                    |
| [TC-26](#tc-26-menu-pages-have-no-serious-or-critical-axe-violations)           | Menu pages have no serious or critical axe violations            | Positive (regression for BUG-01, BUG-02) | High     | ✅ Pass                                    |
| [TC-27](#tc-27-the-404-page-has-no-serious-or-critical-axe-violations)          | The 404 page has no serious or critical axe violations           | Edge                                     | Medium   | ❌ Fail (expected failure, `windows` only) |
| [TC-28](#tc-28-templates-outside-the-e2e-suite-pass-an-axe-scan)                | Templates outside the e2e suite pass an axe scan                 | Negative                                 | Medium   | ❌ Fail (manual check)                     |
| [TC-29](#tc-29-key-pages-match-the-visual-baseline)                             | Key pages match the visual baseline                              | Positive                                 | Medium   | ✅ Pass                                    |
| [TC-30](#tc-30-lighthouse-scores-of-the-home-pages)                             | Lighthouse scores of the home pages                              | Positive                                 | Low      | ✅ Pass                                    |

## Traceability

| Feature                     | Scenario | Test cases   | Bugs                   |
| --------------------------- | -------- | ------------ | ---------------------- |
| Client data validation      | TS-01    | TC-01..TC-04 |                        |
| Menu built from client data | TS-02    | TC-05, TC-06 |                        |
| Client content on the pages | TS-03    | TC-07..TC-10 |                        |
| Navigation and 404          | TS-04    | TC-11..TC-15 | BUG-03 (fixed)         |
| Contact form                | TS-05    | TC-16..TC-19 | BUG-10                 |
| Contact modal and lightbox  | TS-06    | TC-20..TC-22 | BUG-09                 |
| SEO basics                  | TS-07    | TC-23        |                        |
| Page health and images      | TS-08    | TC-24, TC-25 |                        |
| Accessibility               | TS-09    | TC-26..TC-28 | BUG-01..BUG-08, BUG-11 |
| Visual look and Lighthouse  | TS-10    | TC-29, TC-30 |                        |

There are no API test cases: SiteKit produces static sites and has no API of its own (see
[TEST-PLAN.md](TEST-PLAN.md), section 2). TC-16 checks the request the contact form sends to the
external form service, through the UI, with the request intercepted.

---

## TS-01: Client data validation

The build reads `src/clients/<client>.js` and stops with one readable error if the data is wrong.

### TC-01: A complete client config is accepted

|                   |                                                                                                                                      |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| **Feature**       | Client data validation (`src/lib/client.js`)                                                                                         |
| **Type**          | Positive                                                                                                                             |
| **Priority**      | High                                                                                                                                 |
| **Preconditions** | A config with every required field (name, phone, e-mail, address, hours, colours, fonts, specialty, form key)                        |
| **Steps**         | 1. Pass the config to `validateClient`.                                                                                              |
| **Expected**      | No error; optional flags get defaults (`blog` off, `demo` off, default section order).                                               |
| **Automated by**  | `tests/client.test.mjs` › "accepts a valid config", "blog is off by default", "demo is off by default", "default home section order" |
| **Status**        | ✅ Pass (automated run 2026-12-02, `npm run check`)                                                                                  |

### TC-02: Every missing field is listed in one error

|                   |                                                                                                                                                                                                                  |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Feature**       | Client data validation                                                                                                                                                                                           |
| **Type**          | Negative                                                                                                                                                                                                         |
| **Priority**      | High                                                                                                                                                                                                             |
| **Preconditions** | A config without `phone` and `email`, and with `homeSections` given as text                                                                                                                                      |
| **Steps**         | 1. Pass the config to `validateClient`.                                                                                                                                                                          |
| **Expected**      | One error that lists every problem and says what to do next, not a `TypeError` on the first one.                                                                                                                 |
| **Automated by**  | `tests/client.test.mjs` › "lists every missing field at once", "multiple problems land in one message", "homeSections as text gives a readable error instead of TypeError", "error message says what to do next" |
| **Status**        | ✅ Pass (automated run 2026-12-02, `npm run check`)                                                                                                                                                              |

### TC-03: Empty and null values count as missing

|                   |                                                                                                                                                                                                             |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Feature**       | Client data validation                                                                                                                                                                                      |
| **Type**          | Edge                                                                                                                                                                                                        |
| **Priority**      | Medium                                                                                                                                                                                                      |
| **Preconditions** | Valid config, then: `name: ''`; `phone: null`; `specialty: ''`; `colors` as a list; a colour missing                                                                                                        |
| **Steps**         | 1. Validate each variant separately.                                                                                                                                                                        |
| **Expected**      | Each variant is rejected with the field name in the error.                                                                                                                                                  |
| **Automated by**  | `tests/client.test.mjs` › "empty name is treated as missing", "null phone is treated as missing", "rejects an empty specialty label", "colors as a list are rejected", "missing color subfield is detected" |
| **Status**        | ✅ Pass (automated run 2026-12-02, `npm run check`)                                                                                                                                                         |

### TC-04: A theme value cannot break out of the style block

|                   |                                                                             |
| ----------------- | --------------------------------------------------------------------------- |
| **Feature**       | Theme CSS from client colours and fonts (`src/lib/theme.js`)                |
| **Type**          | Negative                                                                    |
| **Priority**      | High                                                                        |
| **Preconditions** | A colour value containing `</style>`                                        |
| **Steps**         | 1. Build the theme CSS from that config.                                    |
| **Expected**      | The value is rejected; nothing is written into the page.                    |
| **Automated by**  | `tests/theme.test.mjs` › "rejects a value that would close the style block" |
| **Status**        | ✅ Pass (automated run 2026-12-02, `npm run check`)                         |

## TS-02: Menu built from client data

### TC-05: The full menu has seven items in the right order

|                   |                                                                                                                                                          |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Feature**       | Menu (`src/lib/menu.js`)                                                                                                                                 |
| **Type**          | Positive                                                                                                                                                 |
| **Priority**      | Medium                                                                                                                                                   |
| **Preconditions** | Config with blog and gallery on, specialty "Grafik zajęć"                                                                                                |
| **Steps**         | 1. Build the menu.                                                                                                                                       |
| **Expected**      | 7 items, first "Start", last "Kontakt"; the specialty tab is labelled "Grafik zajęć".                                                                    |
| **Automated by**  | `tests/menu.test.mjs` › "full menu has seven items", "starts with the home page", "ends with contact", "specialty tab label comes from the client field" |
| **Status**        | ✅ Pass (automated run 2026-12-02, `npm run check`)                                                                                                      |

### TC-06: A disabled blog or gallery disappears from the menu

|                   |                                                                                                               |
| ----------------- | ------------------------------------------------------------------------------------------------------------- |
| **Feature**       | Menu                                                                                                          |
| **Type**          | Edge                                                                                                          |
| **Priority**      | Medium                                                                                                        |
| **Preconditions** | Config with `blog: false`, then with `gallery: false`                                                         |
| **Steps**         | 1. Build the menu for each config.                                                                            |
| **Expected**      | "Blog" (or "Galeria") is not in the menu; the other items stay.                                               |
| **Automated by**  | `tests/menu.test.mjs` › "disabled blog disappears from the menu", "disabled gallery disappears from the menu" |
| **Status**        | ✅ Pass (automated run 2026-12-02, `npm run check`)                                                           |

## TS-03: Client content on the pages

Expected values are read from the client file, so these cases run for all three sites.

### TC-07: Home page shows the tagline as the main heading and a call link

|                   |                                                                                                                   |
| ----------------- | ----------------------------------------------------------------------------------------------------------------- |
| **Feature**       | Home page content                                                                                                 |
| **Type**          | Positive                                                                                                          |
| **Priority**      | High                                                                                                              |
| **Preconditions** | `pilates` site built and served                                                                                   |
| **Steps**         | 1. Open `/`.<br>2. Read the `h1`.<br>3. Find the phone link in the main content.                                  |
| **Expected**      | `h1` is "Znajdź swój rdzeń"; a link "+48 600 000 004" points to `tel:+48600000004`.                               |
| **Automated by**  | `content.spec.mjs` › "shows the tagline as the main heading", "offers a click-to-call link with the phone number" |
| **Status**        | ✅ Pass (automated run 2026-11-15, 3 sites × 2 viewports)                                                         |

### TC-08: Contact page shows phone, e-mail, address and opening hours

|                   |                                                                                                                                                                     |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Feature**       | Contact page content                                                                                                                                                |
| **Type**          | Positive                                                                                                                                                            |
| **Priority**      | High                                                                                                                                                                |
| **Preconditions** | `windows` site built and served                                                                                                                                     |
| **Steps**         | 1. Open `/kontakt/`.<br>2. Check the phone link, the e-mail link, the address and each opening-hours row.                                                           |
| **Expected**      | `tel:+48600000008`, `mailto:kontakt@lightside.example`, "ul. Głogowska 42, Poznań", rows "pon-pt 8:00-17:00", "sob 9:00-13:00", "nd nieczynne".                          |
| **Automated by**  | `content.spec.mjs` › "shows the phone number as a tel: link", "shows the e-mail address as a mailto: link", "shows the street address", "shows opening hours for …" |
| **Status**        | ✅ Pass (automated run 2026-11-15)                                                                                                                                  |

### TC-09: Offer page lists every service with its price

|                   |                                                                                          |
| ----------------- | ---------------------------------------------------------------------------------------- |
| **Feature**       | Offer page                                                                               |
| **Type**          | Positive                                                                                 |
| **Priority**      | Medium                                                                                   |
| **Preconditions** | `web-studio` site built and served                                                       |
| **Steps**         | 1. Open `/oferta/`.<br>2. Find each service heading and its price.                       |
| **Expected**      | Every service from the client file is shown, e.g. "Strona wizytówka" with "od 3 900 zł". |
| **Automated by**  | `content.spec.mjs` › "lists "…" with its price" (one test per service)                   |
| **Status**        | ✅ Pass (automated run 2026-11-15)                                                       |

### TC-10: Each blog post opens from the blog list

|                   |                                                                       |
| ----------------- | --------------------------------------------------------------------- |
| **Feature**       | Blog                                                                  |
| **Type**          | Positive                                                              |
| **Priority**      | Medium                                                                |
| **Preconditions** | `pilates` site (blog on, 3 posts)                                     |
| **Steps**         | 1. Open `/blog/`.<br>2. Click "Oddech, o którym zapominamy na macie". |
| **Expected**      | URL is `/blog/oddech-na-macie/`; the `h1` is the post title.          |
| **Automated by**  | `content.spec.mjs` › "links to the post "…" and opens it"             |
| **Status**        | ✅ Pass (automated run 2026-11-15)                                    |

## TS-04: Navigation and 404

### TC-11: Each desktop menu item opens the right page

|                   |                                                                                     |
| ----------------- | ----------------------------------------------------------------------------------- |
| **Feature**       | Header menu (desktop)                                                               |
| **Type**          | Positive                                                                            |
| **Priority**      | High                                                                                |
| **Preconditions** | `pilates` site, Desktop Chrome viewport                                             |
| **Steps**         | 1. Open `/kontakt/`.<br>2. Click "Oferta" in the header.                            |
| **Expected**      | URL `/oferta/`, title "Oferta — Rdzeń Studio Pilates". Same for every menu item.    |
| **Automated by**  | `navigation.spec.mjs` › "shows every menu item from the client data", ""…" opens …" |
| **Status**        | ✅ Pass (automated run 2026-11-15)                                                  |

### TC-12: Mobile menu opens and navigates

|                   |                                                                                                                                                       |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Feature**       | Mobile menu                                                                                                                                           |
| **Type**          | Positive                                                                                                                                              |
| **Priority**      | High                                                                                                                                                  |
| **Preconditions** | `windows` site, Pixel 7 viewport                                                                                                                      |
| **Steps**         | 1. Open `/`; check "Kontakt" is not visible.<br>2. Tap "Menu".<br>3. Check all items are visible.<br>4. Tap "Kontakt".                                |
| **Expected**      | Menu starts closed, shows every item when opened, and "Kontakt" opens `/kontakt/`.                                                                    |
| **Automated by**  | `navigation.spec.mjs` › "is collapsed until the toggle is used", "shows every menu item after opening", "navigates to "Kontakt" from the opened menu" |
| **Status**        | ✅ Pass (automated run 2026-11-15)                                                                                                                    |

### TC-13: No internal link leads to an error page

|                   |                                                                                                                                       |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| **Feature**       | Internal links                                                                                                                        |
| **Type**          | Negative                                                                                                                              |
| **Priority**      | High                                                                                                                                  |
| **Preconditions** | Any of the three sites                                                                                                                |
| **Steps**         | 1. Start at `/`, follow every same-origin link, record each response.                                                                 |
| **Expected**      | No link answers with 4xx or 5xx.                                                                                                      |
| **Automated by**  | `navigation.spec.mjs` › "no internal link on the site leads to an error page"                                                         |
| **Status**        | ✅ Pass (automated run 2026-11-15). Also checked by hand on 10 demo sites (9 client sites + ArtInspo) on 2026-12-02: no broken links. |

### TC-14: Unknown address returns 404 with a way home

|                   |                                                                               |
| ----------------- | ----------------------------------------------------------------------------- |
| **Feature**       | 404 page                                                                      |
| **Type**          | Negative                                                                      |
| **Priority**      | Medium                                                                        |
| **Preconditions** | Any of the three sites                                                        |
| **Steps**         | 1. Open `/this-page-does-not-exist/`.<br>2. Click "Wróć na stronę główną".    |
| **Expected**      | Status 404, heading "Nie znaleziono strony"; the link opens `/`.              |
| **Automated by**  | `navigation.spec.mjs` › "an unknown address returns 404 with a way back home" |
| **Status**        | ✅ Pass (automated run 2026-11-15)                                            |

### TC-15: The closed mobile menu is not in the keyboard tab order

|                   |                                                                                                    |
| ----------------- | -------------------------------------------------------------------------------------------------- |
| **Feature**       | Keyboard navigation                                                                                |
| **Type**          | Edge (regression for BUG-03)                                                                       |
| **Priority**      | High                                                                                               |
| **Preconditions** | `web-studio` home page, menu closed                                                                |
| **Steps**         | 1. Press Tab up to 60 times.<br>2. After each press, check the focused element is in the viewport. |
| **Expected**      | Every tab stop is visible; the off-canvas menu links are never focused.                            |
| **Automated by**  | `accessibility.spec.mjs` › "keyboard focus never moves to an element outside the viewport"         |
| **Status**        | ✅ Pass (automated run 2026-11-15)                                                                 |

## TS-05: Contact form

The form posts to Web3Forms. Tests intercept that request with `page.route`; nothing is sent.

### TC-16: A valid message sends the right request

|                   |                                                                                                                                          |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| **Feature**       | Contact form                                                                                                                             |
| **Type**          | Positive                                                                                                                                 |
| **Priority**      | High                                                                                                                                     |
| **Preconditions** | `/kontakt/` open; form endpoint intercepted                                                                                              |
| **Steps**         | 1. "Imię": `Anna Testowa`.<br>2. E-mail: `anna@example.com`.<br>3. "Wiadomość": `Dzień dobry, proszę o kontakt.`<br>4. Click "Wyślij".   |
| **Expected**      | One `POST` with the client's `access_key`, the three values, a subject containing the business name, and no `botcheck` (honeypot empty). |
| **Automated by**  | `contact-form.spec.mjs` › "sends a valid message to the form service with the client key"                                                |
| **Status**        | ✅ Pass (automated run 2026-11-15)                                                                                                       |

### TC-17: An empty form is blocked

|                   |                                                                                                            |
| ----------------- | ---------------------------------------------------------------------------------------------------------- |
| **Feature**       | Contact form                                                                                               |
| **Type**          | Negative                                                                                                   |
| **Priority**      | High                                                                                                       |
| **Preconditions** | `/kontakt/` open                                                                                           |
| **Steps**         | 1. Click "Wyślij" without filling anything.                                                                |
| **Expected**      | Page stays on `/kontakt/`; name, e-mail and message are flagged as missing; no request is sent.            |
| **Automated by**  | `contact-form.spec.mjs` › "blocks an empty submission and flags the required fields", "labels every field" |
| **Status**        | ✅ Pass (automated run 2026-11-15)                                                                         |

### TC-18: An invalid e-mail address is rejected

|                   |                                                                               |
| ----------------- | ----------------------------------------------------------------------------- |
| **Feature**       | Contact form                                                                  |
| **Type**          | Negative                                                                      |
| **Priority**      | Medium                                                                        |
| **Preconditions** | `/kontakt/` open                                                              |
| **Steps**         | 1. Fill name and message.<br>2. E-mail: `not-an-email`.<br>3. Click "Wyślij". |
| **Expected**      | E-mail field is flagged as the wrong type; no request is sent.                |
| **Automated by**  | `contact-form.spec.mjs` › "rejects an invalid e-mail address"                 |
| **Status**        | ✅ Pass (automated run 2026-11-15)                                            |

### TC-19: A name and message made only of spaces are rejected

|                   |                                                                                                                                                                                   |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Feature**       | Contact form                                                                                                                                                                      |
| **Type**          | Edge                                                                                                                                                                              |
| **Priority**      | Low                                                                                                                                                                               |
| **Preconditions** | `pilates` `/kontakt/` open; form endpoint intercepted                                                                                                                             |
| **Steps**         | 1. "Imię": three spaces.<br>2. E-mail: `anna@example.com`.<br>3. "Wiadomość": three spaces.<br>4. Click "Wyślij".                                                                 |
| **Expected**      | The form is blocked like an empty form; no request.                                                                                                                               |
| **Automated by**  | Manual                                                                                                                                                                            |
| **Status**        | ❌ Fail (manual check 2026-12-02): the request is sent with a blank name and message. [BUG-10](../../BUG-REPORTS.md#bug-10-contact-form-sends-a-whitespace-only-name-and-message) |

## TS-06: Contact modal and gallery lightbox

### TC-20: The header contact modal validates and sends a message

|                   |                                                                                                                                                                                                            |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Feature**       | Contact modal ("Umów pomiar" on `windows`, "Darmowa wycena" on `web-studio`)                                                                                                                               |
| **Type**          | Positive / Negative                                                                                                                                                                                        |
| **Priority**      | High                                                                                                                                                                                                       |
| **Preconditions** | Home page; form endpoint intercepted; desktop and Pixel 7 (on the phone the button is inside the menu)                                                                                                     |
| **Steps**         | 1. Click "Umów pomiar".<br>2. Click "Wyślij" with empty fields.<br>3. Fill `Anna Testowa`, `zly-adres`, `Proszę o pomiar.`, click "Wyślij".<br>4. Change the e-mail to `anna@example.com`, click "Wyślij". |
| **Expected**      | Modal "Bezpłatny pomiar" opens; steps 2 and 3 send nothing; step 4 sends one `POST` with the form key, subject "Wiadomość ze strony LightSide" and the three values.                                       |
| **Automated by**  | Manual. Partly automated: `accessibility-dialogs.spec.mjs` › "open modal has no serious or critical axe violations"                                                                                        |
| **Status**        | ✅ Pass (manual check 2026-12-02, both sites, desktop and phone); axe test Pass (automated run 2026-12-02)                                                                                                 |

### TC-21: Escape closes the modal

|                   |                                                              |
| ----------------- | ------------------------------------------------------------ |
| **Feature**       | Contact modal                                                |
| **Type**          | Positive                                                     |
| **Priority**      | Medium                                                       |
| **Preconditions** | Modal open on `windows` or `web-studio` (desktop)            |
| **Steps**         | 1. Press Escape.                                             |
| **Expected**      | The modal is hidden and the page scrolls again.              |
| **Automated by**  | `accessibility-dialogs.spec.mjs` › "Escape closes the modal" |
| **Status**        | ✅ Pass (automated run 2026-12-02)                           |

### TC-22: Keyboard focus moves into the modal and the lightbox

|                   |                                                                                                                                                                                                     |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Feature**       | Contact modal, gallery lightbox (keyboard access)                                                                                                                                                   |
| **Type**          | Edge                                                                                                                                                                                                |
| **Priority**      | High                                                                                                                                                                                                |
| **Preconditions** | `windows` home page and `/galeria/`; `web-studio` home page                                                                                                                                         |
| **Steps**         | 1. Focus "Umów pomiar" with Tab and press Enter.<br>2. Press Tab.<br>3. Repeat on `/galeria/`: focus the first photo, press Enter, press Tab.                                                       |
| **Expected**      | Focus is inside the open dialog after Tab.                                                                                                                                                          |
| **Automated by**  | `accessibility-dialogs.spec.mjs` › "keyboard focus moves into the modal when it opens", "keyboard focus moves into the lightbox when a photo opens" (`test.fail`)                                   |
| **Status**        | ❌ Fail, expected failure confirmed (automated run 2026-12-02): focus stays on the page behind. [BUG-09](../../BUG-REPORTS.md#bug-09-contact-modal-and-gallery-lightbox-do-not-take-keyboard-focus) |

## TS-07: SEO basics

### TC-23: Every page has a correct title, description, language and one h1

|                   |                                                                                                                                                                                                                                                            |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Feature**       | SEO basics                                                                                                                                                                                                                                                 |
| **Type**          | Positive                                                                                                                                                                                                                                                   |
| **Priority**      | Medium                                                                                                                                                                                                                                                     |
| **Preconditions** | Each menu page of the three sites                                                                                                                                                                                                                          |
| **Steps**         | 1. Open the page.<br>2. Read `<title>`, `meta[name=description]`, `html[lang]`, count `h1`; on `/` read `meta[name=robots]`.                                                                                                                               |
| **Expected**      | Title `<page> — <business>`, description from client data, `lang="pl"`, exactly one non-empty `h1`, `noindex, nofollow` on demo sites.                                                                                                                     |
| **Automated by**  | `seo.spec.mjs` › "has a title made of the page name and the business name", "has the meta description from the client data", "declares Polish as the document language", "has exactly one non-empty h1", "demo sites ask search engines not to index them" |
| **Status**        | ✅ Pass (automated run 2026-11-15)                                                                                                                                                                                                                         |

## TS-08: Page health and images

### TC-24: Pages load cleanly and fit the screen

|                   |                                                                                                                                                |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| **Feature**       | Page health                                                                                                                                    |
| **Type**          | Negative                                                                                                                                       |
| **Priority**      | High                                                                                                                                           |
| **Preconditions** | Each menu page, desktop and Pixel 7                                                                                                            |
| **Steps**         | 1. Open the page and wait for the network to be idle.<br>2. Compare page width with the viewport.                                              |
| **Expected**      | No console errors, no uncaught exceptions, no failed same-origin request, no horizontal scroll.                                                |
| **Automated by**  | `page-health.spec.mjs` › "loads without console errors, exceptions or failed requests", "fits the viewport width without horizontal scrolling" |
| **Status**        | ✅ Pass (automated run 2026-11-15)                                                                                                             |

### TC-25: Every visible image loads

|                   |                                                                                                           |
| ----------------- | --------------------------------------------------------------------------------------------------------- |
| **Feature**       | Images, gallery                                                                                           |
| **Type**          | Positive                                                                                                  |
| **Priority**      | Medium                                                                                                    |
| **Preconditions** | Each menu page; `windows` `/galeria/` for the gallery photos                                              |
| **Steps**         | 1. Scroll each visible image into view.<br>2. Check it has a real size.                                   |
| **Expected**      | `naturalWidth > 0` for every image; every gallery photo is shown with its description as alt text.        |
| **Automated by**  | `images.spec.mjs` › "every visible image on the … page loads"; `content.spec.mjs` › "shows the photo "…"" |
| **Status**        | ✅ Pass (automated run 2026-11-15)                                                                        |

## TS-09: Accessibility

### TC-26: Menu pages have no serious or critical axe violations

|                   |                                                                                       |
| ----------------- | ------------------------------------------------------------------------------------- |
| **Feature**       | Accessibility (WCAG 2.1 A/AA)                                                         |
| **Type**          | Positive (regression for BUG-01, BUG-02)                                              |
| **Priority**      | High                                                                                  |
| **Preconditions** | Each menu page of the three sites, desktop and Pixel 7                                |
| **Steps**         | 1. Open the page.<br>2. Run axe with tags `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`. |
| **Expected**      | No violation with impact serious or critical.                                         |
| **Automated by**  | `accessibility.spec.mjs` › "… page has no serious or critical axe violations"         |
| **Status**        | ✅ Pass (automated run 2026-11-15)                                                    |

### TC-27: The 404 page has no serious or critical axe violations

|                   |                                                                                                                                                                                                            |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Feature**       | Accessibility, 404 page                                                                                                                                                                                    |
| **Type**          | Edge                                                                                                                                                                                                       |
| **Priority**      | Medium                                                                                                                                                                                                     |
| **Preconditions** | Each of the three sites, desktop and Pixel 7                                                                                                                                                               |
| **Steps**         | 1. Open `/this-page-does-not-exist/`.<br>2. Run axe.                                                                                                                                                       |
| **Expected**      | Status 404 and no serious or critical violations.                                                                                                                                                          |
| **Automated by**  | `accessibility-dialogs.spec.mjs` › "404 page has no serious or critical axe violations" (`test.fail` for `windows`)                                                                                        |
| **Status**        | ❌ `pilates`, `web-studio`: Pass. `windows`: Fail, expected failure confirmed (automated run 2026-12-02). [BUG-06](../../BUG-REPORTS.md#bug-06-back-to-home-link-on-the-windows-404-page-has-low-contrast) |

### TC-28: Templates outside the e2e suite pass an axe scan

|                   |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Feature**       | Accessibility of the other 7 demo sites (`social-lab`, `atelier`, `aura`, `code-studio-reference`, `classic` with other colours)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| **Type**          | Negative                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| **Priority**      | Medium                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| **Preconditions** | Showroom builds of all demo sites served locally                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| **Steps**         | 1. Open every page reachable from the home page, plus an unknown URL.<br>2. Run axe (same tags as TC-26), desktop and Pixel 7.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| **Expected**      | No serious or critical violations.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| **Automated by**  | Manual (Playwright + axe script during the exploratory session)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| **Status**        | ❌ Fail (manual check 2026-12-02): `social-media` [BUG-04](../../BUG-REPORTS.md#bug-04-grey-body-text-contrast-below-wcag-aa-on-every-social-lab-page), [BUG-05](../../BUG-REPORTS.md#bug-05-pink-accent-text-and-links-almost-invisible-on-the-social-lab-site), [BUG-11](../../BUG-REPORTS.md#bug-11-slide-dots-and-film-strip-break-aria-and-keyboard-use-on-the-social-lab-home-page); `atelier` [BUG-07](../../BUG-REPORTS.md#bug-07-secondary-grey-text-contrast-below-wcag-aa-on-the-atelier-site); `physiotherapist` [BUG-08](../../BUG-REPORTS.md#bug-08-demo-banner-contrast-below-wcag-aa-on-the-physiotherapist-site). `aura`, `shop`, `pilates` passed. |

## TS-10: Visual look and Lighthouse

### TC-29: Key pages match the visual baseline

|                   |                                                                                                                                      |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| **Feature**       | Visual regression                                                                                                                    |
| **Type**          | Positive                                                                                                                             |
| **Priority**      | Medium                                                                                                                               |
| **Preconditions** | Baselines in `tests/e2e/visual.spec.mjs-snapshots/` (recorded on Windows)                                                            |
| **Steps**         | 1. Open `/` and `/kontakt/` of each site, desktop and Pixel 7.<br>2. Take a screenshot of the first screen with animations disabled. |
| **Expected**      | At most 1% of pixels differ from the baseline.                                                                                       |
| **Automated by**  | `visual.spec.mjs` › "home page looks like the baseline", "contact page looks like the baseline"                                      |
| **Status**        | ✅ Pass (automated run 2026-12-02, 12/12, stable in 3 runs in a row)                                                                 |

### TC-30: Lighthouse scores of the home pages

|                   |                                                                                                                                                                |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Feature**       | Performance, accessibility, best practices, SEO                                                                                                                |
| **Type**          | Positive                                                                                                                                                       |
| **Priority**      | Low                                                                                                                                                            |
| **Preconditions** | Builds in `dist-e2e/`                                                                                                                                          |
| **Steps**         | 1. Run `npm run test:lighthouse` (phone and desktop profile, home page of each site).                                                                          |
| **Expected**      | Accessibility and Best Practices 100; Performance 90 or more; SEO lower only because demo sites are `noindex`.                                                 |
| **Automated by**  | `tests/lighthouse/run-lighthouse.mjs`                                                                                                                          |
| **Status**        | ✅ Pass (run 2026-12-02): Accessibility 100 and Best Practices 100 everywhere, Performance 91–100, SEO 60–63 (only the `is-crawlable` audit fails, by design). |
