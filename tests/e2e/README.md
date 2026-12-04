# End-to-end tests

Browser tests for the generated client sites, written with
[Playwright](https://playwright.dev) and [axe-core](https://github.com/dequelabs/axe-core).
They run against the **production build** of each site, fully offline.

## How to run

```bash
npm run test:e2e                                   # build the sites, run everything
npx playwright test --project=mobile-chromium      # one viewport
npx playwright test tests/e2e/contact-form.spec.mjs -g "pilates"   # one file, one client
npx playwright show-report                         # open the last HTML report
```

The first run needs a browser: `npx playwright install chromium`.

Building the sites takes about a minute. While iterating, start the servers
once and let Playwright reuse them:

```bash
node tests/e2e/support/serve-sites.mjs             # build + serve, keep it running
E2E_SKIP_BUILD=1 node tests/e2e/support/serve-sites.mjs   # serve the last build only
```

On Windows PowerShell set the variable with `$env:E2E_SKIP_BUILD = '1'` first.

## How it works

- `playwright.config.mjs` starts `support/serve-sites.mjs` as the web server. It
  builds each client with the regular `npm run build -- <client>` pipeline,
  copies the output to `dist-e2e/<client>/` and serves each one on its own port
  (the templates use root-relative links, so every site needs its own origin).
  Unknown paths get the site's `404.html` with a real 404 status.
- Two projects run every spec: `desktop-chromium` (Desktop Chrome) and
  `mobile-chromium` (Pixel 7). Tests tagged `@desktop` / `@mobile` run only in
  the matching project.
- Expected values (business name, phone, e-mail, address, opening hours,
  services, menu items, blog posts) are read from `src/clients/<client>.js`
  through the same `validateClient` and `buildMenu` functions the build uses.
  Nothing client-specific is hard-coded in the specs.
- The contact form posts to Web3Forms. Every form test intercepts that endpoint
  with `page.route`, so no request leaves the machine.

### Which clients

Building one client takes about 25 seconds, so the suite covers one client per
layout family instead of all ten client files in `src/clients/`
(nine demo clients plus the `example.js` starter):

| Client       | Template      | Why                                                        |
| ------------ | ------------- | ---------------------------------------------------------- |
| `pilates`    | `classic`     | Shared by 4 clients; blog and gallery on; `<details>` menu |
| `windows`    | `window`      | Custom gallery with lightbox, contact modal, dialog menu   |
| `web-studio` | `code-studio` | Dark theme, off-canvas menu, no blog and no gallery        |

To add a client, add it to `SITE_LIST` in `support/sites.mjs` with a free port.

## Structure

```
tests/e2e/
  content.spec.mjs        client data rendered on the pages
  navigation.spec.mjs     header menu, mobile menu, link crawl, 404 page
  contact-form.spec.mjs   validation and the outgoing request
  seo.spec.mjs            title, meta description, lang, single h1, noindex
  images.spec.mjs         every visible image actually loads
  page-health.spec.mjs    console errors, failed requests, horizontal overflow
  accessibility.spec.mjs  axe scan per page, keyboard focus order
  accessibility-dialogs.spec.mjs  axe on the 404 page and the open contact modal, focus in dialogs
  visual.spec.mjs         screenshot comparison of home and contact pages (Windows baselines)
  support/
    sites.mjs             clients under test and their expected data
    serve-sites.mjs       build + static server used as webServer
    fixtures.mjs          shared fixtures (pageProblems, makeAxeBuilder) and locators
    crawl.mjs             same-origin link crawler
    keyboard.mjs          tab-order walker
```

Unit tests stay in `tests/*.test.mjs` and run with `node --test`. Playwright
only collects `*.spec.mjs` (`testMatch` is set explicitly).

## Coverage

For each client, on both viewports:

- **Content:** business name in the header on every page; tagline as the home
  `h1`; click-to-call link; phone as `tel:`, e-mail as `mailto:`, address and
  each opening-hours row on the contact page; every service with its price;
  every specialty item; every gallery photo; every blog post opens.
- **Navigation:** every menu item is present and opens the right page
  (desktop); the mobile menu starts collapsed, shows all items when opened and
  navigates; a crawl of all same-origin links finds no 4xx/5xx; unknown URLs
  return 404 with a link home.
- **Contact form:** fields are labelled; empty submit is blocked; an invalid
  e-mail is rejected; a valid submit sends `POST` with the client's form key,
  subject and the entered values, and leaves the honeypot empty.
- **SEO:** page title format, meta description from the client data,
  `lang="pl"`, exactly one non-empty `h1`, `noindex` on demo sites.
- **Images:** every visible image has `naturalWidth > 0` after it is scrolled
  into view.
- **Page health:** no console errors, uncaught exceptions or failed same-origin
  requests; no horizontal scroll.
- **Accessibility:** axe (WCAG 2.1 A/AA) with no serious or critical
  violations; every keyboard tab stop is inside the viewport.

## Found and fixed

The suite found three real defects: two colour-contrast failures and a closed
mobile menu that stayed in the tab order. They are described in
[`BUG-REPORTS.md`](../../BUG-REPORTS.md) and fixed. The tests that caught them
now run as normal regression tests.

`accessibility-dialogs.spec.mjs` documents open bugs (BUG-06, BUG-09) with
`test.fail()`: those tests are expected to fail and turn red once the bug is
fixed. Remove the `test.fail` line then.

## Not covered

- The other seven clients and the `social-lab`, `atelier`, `aura` and
  `code-studio-reference` templates (WebGL/Spline-heavy).
- Contact modals on the phone viewport (desktop is covered by `accessibility-dialogs.spec.mjs`).
- Visual regression on Linux/CI (baselines are Windows-only), cross-browser (Firefox/WebKit), and the showroom panel.
- Actual delivery of form messages by Web3Forms (external service).
