# Changelog

All notable changes to this project are documented in this file. The format is based on
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/). The project has no release tags and
`package.json` has been at 1.0.0 since the first commit, so older entries are grouped by date.
Earlier history comes from the private development repository.

## [1.0.0] - 2026-12-02

### Added

- Test documentation: test plan, 30 test cases in 10 scenarios, test summary report, an exploratory
  session on 10 demo sites and 11 bug reports.
- Playwright end-to-end suite for 3 client sites on desktop and phone: content, navigation, contact
  form, SEO, images and page health, with axe-core accessibility scans and keyboard checks.
- Accessibility tests for 404 pages, the contact modal and the gallery lightbox.
- Visual regression tests for the home and contact pages of 3 sites.
- Lighthouse checks of the home pages (`npm run test:lighthouse`).
- End-to-end job in the GitHub Actions pipeline, with the HTML report kept as an artifact.

### Fixed

- Footer text contrast on the windows site (BUG-01).
- Accent text and primary button contrast on the web-studio site (BUG-02).
- The closed mobile menu no longer stays in the keyboard tab order on the web-studio site (BUG-03).

## 2026-09-06

### Added

- Showroom panel listing all demo sites, with new templates (code studio, social lab, Aura,
  Atelier) and new demo clients.
- GitHub Actions check job: formatting, lint and unit tests.

### Changed

- Code and template registry moved to English names.

### Fixed

- Lighter images on phones; the showroom reads English keys in its data file.

## 2026-09-01

### Added

- Astro project: one data file per client, validated on build, with theme colours and fonts, menu,
  home sections, subpages, an optional blog and a contact form.
- Three demo sites (pilates studio, physiotherapist, shop), three visual templates and publishing
  to Firebase Hosting with a user guide.
- Prettier, ESLint, unit tests and a pre-commit hook.

### Fixed

- Review round: demo sites marked `noindex` with a demo banner, full URLs for social previews,
  removed a `robots.txt` that blocked indexing, safe demo phone numbers and WCAG contrast fixes.
