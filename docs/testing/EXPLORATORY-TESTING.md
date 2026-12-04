# Exploratory testing session: SiteKit demo sites

**📋 [Test plan](TEST-PLAN.md) · 🧪 [Test cases](TEST-CASES.md) · 📊 [Test report](TEST-REPORT.md) · 🔍 [Exploratory session](EXPLORATORY-TESTING.md) · 🐞 [Bug reports](../../BUG-REPORTS.md)**

| Item        | Value                                                                                                                             |
| ----------- | --------------------------------------------------------------------------------------------------------------------------------- |
| Date        | 2026-12-02                                                                                                                        |
| Time box    | 45 minutes planned; about 35 minutes used (template code read first, then browser work 14:46–14:58, then retests of each finding) |
| Build       | Showroom release build; 10 demo sites (9 client sites + ArtInspo) served locally on ports 5570–5580 with a 404 fallback           |
| Browser     | Chromium 158 through Playwright 1.65 scripts, with `@axe-core/playwright` 4.14                                                    |
| Viewports   | Desktop 1280×800; phone Pixel 7 (412×839, touch)                                                                                  |
| Tester role | QA, black-box on the built sites, code read to find likely weak spots                                                             |

## Charter

> [!NOTE]
> Explore **the parts of the demo sites the automated suite does not reach** (seven demo sites outside
> the e2e suite, the 404 pages, the header contact modals and the gallery lightbox) **with axe
> scans, keyboard-only use and unusual form input**, to discover accessibility and form-handling
> defects.

## Areas and heuristics

| Area                                    | Heuristics and techniques                                                                         |
| --------------------------------------- | ------------------------------------------------------------------------------------------------- |
| All pages of the 10 demo sites          | Tour of every page linked from the home page; axe WCAG 2.1 A/AA on each; link status check        |
| 404 pages                               | Error guessing: unknown URL on every site; axe on the error page; click the way out               |
| "Umów pomiar" / "Darmowa wycena" modals | State transitions (closed → open → Escape → reopen); keyboard only; empty / invalid / valid input |
| Gallery lightbox (`windows`)            | Keyboard only: open with Enter, Tab, Escape                                                       |
| Contact form (`pilates`)                | Error guessing: whitespace-only values; field limits                                              |
| Mobile menus                            | Phone viewport: open menu, open modal from the menu, close modal, Escape on `<details>`           |
| Comparison with a fixed bug (BUG-01)    | Consistency heuristic: does the same grey token exist in other templates?                         |

## Session notes

1. **Sweep of the 10 sites, desktop.** Every page reachable from the home page returned 200;
   unknown URLs returned 404 everywhere. No broken internal links, no horizontal overflow, one
   `h1` per page. Only console error on every site: the expected 404 response for the made-up URL.
2. **axe results, desktop.** Clean: `aura`, `pilates`, `shop`, `web-studio`, `windows` (menu
   pages). Failing: `social-media` on every page, `atelier` on every page, `physiotherapist` on
   every page (one element), `windows` on the 404 page only, `webforge-reference` on two pages,
   ArtInspo on its single page.
3. **social-media (social-lab template).** Grey text `#818082` on white is 3.93:1, the same 58%
   colour mix that was fixed in the `window` template as BUG-01. Also pink accent `#e8b4c8` on
   white (1.78:1) on the contact page and on the 404 link, which I could barely read in the
   screenshot. ARIA: the slide dots use `role="tablist"` with plain buttons. → BUG-04, BUG-05, BUG-11.
4. **atelier.** Grey `#797775` on near-black is 4.4:1, just below 4.5:1, on every page. → BUG-07.
5. **physiotherapist.** Same `classic` template as `pilates`, but its demo banner is 4.21:1
   because of the client's primary colour. Shows that a client colour can break a template that
   passes with other colours. → BUG-08.
6. **windows 404 page.** The candidate "broken link" turned out not to be broken: "Wróć na
   stronę główną" opens `/`. The real problem is that it is a 3.6:1 grey-blue line with no
   underline, so it does not look like a link. The existing axe spec only scans menu pages,
   so it never saw this page. → BUG-06.
7. **Contact modals, desktop.** Opened "Umów pomiar" (`windows`) and "Darmowa wycena"
   (`web-studio`) with the keyboard. Empty submit and `zly-adres` are blocked; a valid submit
   sends the expected `POST` (intercepted). Escape closes the modal and restores page scroll;
   typed values are kept when the modal is reopened. But focus stays on the opener behind the
   overlay: six Tab presses went through the hero buttons, phone link and gallery behind it, never
   into the form. After Escape, focus lands on `<body>`. The `web-studio` modal also has no
   `role="dialog"`. → BUG-09.
8. **Contact modals, phone.** Same behaviour; the buttons are inside the mobile menu. On
   `windows` the menu closes when the modal opens; on `web-studio` the menu stays open behind the
   modal and is still open after the modal is closed. Its "Menu" button has no `aria-expanded`.
9. **Lightbox (`windows` `/galeria/`).** Six photos. Enter opens the photo with the right alt
   text, but Tab goes to the next gallery photo behind the lightbox. Escape closes it. → BUG-09.
10. **Contact form edge cases (`pilates`).** Three spaces as name and as message pass the
    `required` check and are sent. The fields have no `maxlength` or `minlength`. → BUG-10.
11. **`pilates` phone menu (`<details>`).** Escape does not close the open menu; it closes only
    with the "Menu" summary. Native `<details>` behaviour.
12. **Thank-you page** `/dziekujemy/`: returns 200, heading "Dziękujemy", `noindex, nofollow`.
    Unknown blog slug `/blog/nie-ma-posta/` returns 404 as expected.

## Findings

**Bugs (reported in [BUG-REPORTS.md](../../BUG-REPORTS.md))**

| ID     | Summary                                                       | Severity |
| ------ | ------------------------------------------------------------- | -------- |
| BUG-04 | social-lab grey text 3.93:1 on every page                     | 🟠 Major |
| BUG-05 | social-lab pink accent text and 404 link 1.78:1               | 🟠 Major |
| BUG-06 | windows 404 "Wróć na stronę główną" link 3.6:1, no underline  | 🟡 Minor |
| BUG-07 | atelier secondary grey 4.0–4.4:1                              | 🟡 Minor |
| BUG-08 | physiotherapist demo banner 4.21:1                            | 🟡 Minor |
| BUG-09 | contact modals and lightbox do not take keyboard focus        | 🟠 Major |
| BUG-10 | whitespace-only name and message are sent                     | 🟡 Minor |
| BUG-11 | social-lab slide dots ARIA, film strip not keyboard-reachable | 🟡 Minor |

**Questions for the product owner**

- Should the `web-studio` mobile menu close when the quote modal opens, as it does on `windows`?
- Is `code-studio-reference` meant to stay in the repo? It is used only by the
  `webforge-reference` demo and has its own contrast failures.
- Should ArtInspo (a static showroom page) get a 404 page like the generated sites?

**UX observations (not filed as bugs)**

- `web-studio` hamburger button has no `aria-expanded` state (the `windows` one has it).
- The `pilates` subject line is "Wiadomosc ze strony …" without Polish letters, while `windows`
  and `web-studio` send "Wiadomość ze strony …". Harmless, but inconsistent.

## Follow-ups

- Done on 2026-12-02: automated tests for the 404 axe scan and modal/lightbox focus
  (`tests/e2e/accessibility-dialogs.spec.mjs`, known bugs marked with `test.fail()`).
- Add `social-media` and `atelier` to `SITE_LIST` so the existing axe tests cover them.
- After BUG-09 is fixed, extend the modal tests to the phone viewport (menu → modal).
- Re-test BUG-04 to BUG-11 after fixes.

## Evidence

Screenshots in [evidence/](evidence/): `social-lab-offer-grey-text.png`,
`social-lab-404-pink-link.png`, `atelier-home-grey-lead.png`, `windows-404-home-link.png`,
`windows-desktop-modal-open.png`, `windows-phone-modal-open.png`,
`web-studio-desktop-modal-open.png`, `web-studio-phone-modal-open.png`,
`web-studio-phone-menu-after-modal.png`.
