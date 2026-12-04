# Showroom on Firebase Hosting

Project: `showcase-lab-gallery`. Public panel: https://showcase-lab-gallery.web.app/.
Published on 2026-09-12 with the ten demos the panel listed then (ArtInspo was added
later); the panel and every demo home page returned HTTP 200. The deployment uses
Firebase Hosting only (static files); no other Firebase services are used.

Acceptance: the panel links to every demo in `DEMOS` (`scripts/panel.mjs`; currently 11:
9 client sites, Tapin and ArtInspo) over HTTPS in one Firebase project. Local panel URLs
remain unchanged. Publication requires an actual project and Firebase login; a successful local build is not a deployment.

Build with `npm run showroom:build -- PROJECT_ID`. This creates an isolated
`dist-showroom/release-*/` directory containing the panel, all demos, `sites.json`,
and `firebase.json`. Use the newly printed directory, not an older release.

The panel uses the default project Hosting site. Each demo uses a deterministic
additional site listed in `sites.json`. Before the first deployment, create each
additional site with `firebase hosting:sites:create SITE_ID --project PROJECT_ID`.

Deploy the reviewed package with:

```sh
firebase deploy --only hosting --project PROJECT_ID --config dist-showroom/release-REPLACE/firebase.json
```

This workflow is separate from `npm run deploy -- CLIENT`, which retains the
original per-client project configuration. Tapin is a static marketing page for a
separate app, copied from `public/tapin/`; its login links point to that app's own
hosting, outside this repo. This workflow does not change that app.
Contact forms currently have placeholder keys and cannot deliver messages.

Verify locally with `node --test tests/showroom.test.mjs tests/panel.test.mjs`.
After deployment, open the public panel and each demo to verify hosted assets and
navigation. Hosting sends `X-Robots-Tag: noindex, nofollow` for these demo sites.
