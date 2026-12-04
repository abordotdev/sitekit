# Guide

This guide is for the project owner. You don't need to know how to code.
It is enough to copy commands into a terminal window and paste data where
the guide says so.

Where to type commands: open a terminal in this folder (on Windows, for
example PowerShell or Terminal), paste the command and press Enter.

Order of this guide: from the things you do most often to the things you
do once per client or once ever.

**A rule to keep in mind at all times:** before you publish a demo or hand
it to a client, always look at it first with the command from section 1
(preview). It is the only way to check that everything looks right before
someone else sees it. Publishing (section 2) does not show you the site —
it sends it straight to the internet.

---

## 1. Previewing a demo on your own screen

This shows the site only to you, on your computer. Nobody else can see it.
Good for checking before you publish anything.

Instead of `pilates`, type the name of the demo you want to see: `pilates`,
`physiotherapist`, `shop`, `windows`, `social-media`, `web-studio`,
`webforge-reference`, `atelier` or `aura`.

```bash
npm run dev -- pilates
```

After a moment the terminal shows an address, usually
`http://localhost:4321`. Paste it into the browser.

To see all demos at once, in a separate terminal window:

```bash
npm run panel
```

This opens the showroom at `http://127.0.0.1:4300/` — click a card to open
the preview. The first run builds every demo, so it can take a while.

**How to stop the preview:** click the terminal window and press
`Ctrl` + `C`. The site stops running on your computer — that is normal,
nothing breaks.

**Note:** only one preview can run at a time. If you want to see another
client, first stop the current preview (`Ctrl` + `C`), then start the
preview for the new client. See section 9 if the terminal says a preview
is already running.

**Good news:** once the preview is running, you don't have to restart it
after every change. Change something in the client file and save it — the
page in the browser refreshes by itself after a few seconds.

---

## 2. Publishing a demo on the internet

This really sends the site to the internet, to an address anyone can open.

Before doing this the first time, you must do the **one-time setup**
described in section 3. Without it, this command stops and shows what is
missing.

```bash
npm run deploy -- pilates
```

This command builds the site and sends it to the server. At the end the
terminal shows the site address (Hosting URL) — that is the link you can
send to the client.

If something goes wrong, the command stops and prints (in Polish) what is
wrong. Read the message — it usually says exactly what to do.

**Before you publish, check the demo with the preview from section 1.**
Publishing does not show you the site along the way — if something is
wrong, you only find out when someone else sees it.

---

## 3. One-time setup (do it once, before publishing for the first time)

These are a few steps you do once for the whole project — not every time
you publish.

### 3.1 Install the project tools

Do this first, right after downloading this folder to your computer —
before you try preview or publishing. This command downloads all the
tools the project needs (including Astro, which builds the sites).
Without this step every other command in this guide fails.

```bash
npm install
```

Wait until the command finishes (it can take a minute or two). Do it
once — unless someone tells you it has to be repeated after a change in
the project.

### 3.2 Create an account and projects in Firebase

Firebase is a Google service that hosts (stores and serves on the
internet) finished sites. Each demo has its own separate Firebase project.

1. Go to [firebase.google.com](https://firebase.google.com) and sign in
   with your Google account.
2. Click "Add project" and create a project on the free plan — one for
   each demo you want to publish. Project names can be anything, e.g.
   "demo-pilates-yourname".
3. After creating each project you will see its **Project ID** — a short
   string of letters and hyphens, shown in the project settings (gear
   icon → Project settings). Write these IDs down.

### 3.3 Put the project IDs into `.firebaserc`

1. Open the `.firebaserc` file (in the main project folder) in any text
   editor, e.g. Notepad.
2. You will see something like this (shortened):

   ```json
   {
     "projects": {
       "pilates": "WSTAW-IDENTYFIKATOR-PROJEKTU-PILATES",
       "physiotherapist": "WSTAW-IDENTYFIKATOR-PROJEKTU-FIZJOTERAPEUTA",
       "shop": "WSTAW-IDENTYFIKATOR-PROJEKTU-SKLEP"
     }
   }
   ```

3. Replace each text starting with `WSTAW-` ("insert") with the real
   Firebase Project ID (from section 3.2). Keep the quotes.

   **Important:** change only the text inside the quotes. Don't remove any
   quotes (`"`) or commas (`,`) — even one missing character breaks the
   whole file, and `npm run deploy` shows an error about a damaged file.

4. Save the file.

Each demo separately: as long as its entry in `.firebaserc` starts with
`WSTAW-`, `npm run deploy -- <that-name>` refuses to publish that demo and
reminds you of this step. You don't have to fill them all in at once — you
can publish a demo that is ready even if the others are still waiting. The
file also has entries for the other demos (`windows`, `aura` etc.) — same
pattern.

### 3.4 Sign in to Firebase from the terminal

Do this once on this computer (unless you sign out).

```bash
npx firebase login
```

A browser opens. Sign in with the same Google account you used to create
the projects in section 3.2.

After that you can publish demos with `npm run deploy` from section 2.

---

## 4. Contact form key

Every demo has a "Napisz do nas" ("Write to us") form on the site. For
messages from the form to reach an e-mail inbox, each client needs their
own key from Web3Forms.

**Without this key the form does not work** — a visitor fills in the
form, but the message goes nowhere.

1. Go to [web3forms.com](https://web3forms.com).
2. Enter the e-mail address that should receive form messages (usually
   the client's inbox or yours, depending on what you agreed). Create a
   separate key for each client, tied to their own inbox.
3. Web3Forms sends the key to that address — check the inbox.
   **Before the key starts working, you must confirm the e-mail address**
   by clicking the link in that message. Without that click the form will
   not send messages, even with a correctly pasted key.
4. You get the key — a short string of characters.
5. Open the client's file in `src/clients/`, e.g. `src/clients/pilates.js`.
6. Find the line:

   ```js
   formKey: 'PODMIEN-MNIE',
   ```

7. Replace `PODMIEN-MNIE` ("replace me") with the Web3Forms key, e.g.:

   ```js
   formKey: 'a1b2c3d4-e5f6-...',
   ```

8. Save the file.

If you try to publish a demo whose key is still `PODMIEN-MNIE`, you will
see a warning in the terminal. The site is published anyway, but the form
does not work until you put in a real key.

---

## 5. Adding a new client

1. In `src/clients/`, copy `example.js` and name the copy after the new
   client, e.g. `hairdresser.js`. The file name (without `.js`) is also
   the demo name you use in the commands `npm run dev -- hairdresser` and
   `npm run deploy -- hairdresser`.

   **Always copy `example.js`, not a finished demo file (e.g.
   `pilates.js`)** — demo files have photo lists the new client doesn't
   have yet, so you would get broken images right away. `example.js` is
   a clean template with no hard-coded photos.

2. Open the new file and change the data — see section 6 for what each
   field means.
3. Put the client's photos in `public/images/hairdresser/` (use the name
   from step 1 instead of `hairdresser`). The photo file names must match
   what you enter in the `heroImage`, `aboutImage` and `photos` fields in
   the client file.
4. In `.firebaserc`, add a new entry like the existing ones, e.g.:

   ```json
   "hairdresser": "WSTAW-IDENTYFIKATOR-PROJEKTU-FRYZJER"
   ```

   Remember that before publishing this demo you first have to create a
   separate Firebase project for it (see section 3.2) and put its ID in
   place of `WSTAW-...`.

5. Create a Web3Forms key for the new client (see section 4).

---

## 6. What you can change in the client file

The client file (e.g. `src/clients/pilates.js`) is the only place where
you enter the business data. Below are all the fields and what they do.

**Basic data (required — without it the site won't build):**

- `name` — business name. Shown in the page header, the browser tab title
  and the footer.
- `phone` — phone number. Shown in the header, footer and contact page as
  a clickable call link.
- `email` — e-mail address. Shown in the footer as a clickable link.
- `address` — business address. Shown in the footer and on the contact
  page.
- `colors` — four site colors: `primary` (main color), `accent` (highlight
  color, e.g. buttons), `background` (page background), `text` (text
  color). Written as `#RRGGBB`, e.g. `"#4A5D3A"`.
- `fonts` — two typefaces: `headings` and `body` (regular text).
- `specialty` — the name of the industry-specific menu tab, whatever fits.
  It is free text, not a list of options — you type what should appear in
  the menu and in that page's title. For pilates it could be "Grafik
  zajęć" ("Class schedule"), for a physiotherapist "Zabiegi"
  ("Treatments"), for a shop "Asortyment" ("Products"), for a car
  workshop "Cennik napraw" ("Repair prices"), for a hairdresser "Cennik
  usług" ("Price list").
- `formKey` — contact form key. Described in section 4.

**Optional data (if you leave it out, the site still works):**

- `demo` — `true` or `false`. Keep `true` on showcase sites (like the
  demos in this project) — then a "Strona demonstracyjna" ("Demo site")
  bar shows at the bottom of the page and Google does **not** index the
  site. For a real client, **remove this line or set it to `false`** —
  otherwise their site never appears in Google results, even though it is
  published. If you leave this field out, it works like `false` (the site
  is visible to search engines).
- `pageDescription` — short business description, one or two sentences.
  Shown in Google results under the page title and in link previews on
  social media. If you leave it out, `subtitle` or `tagline` is used.
- `siteUrl` — the full web address of the site, e.g.
  `https://mydemosite.web.app` (no trailing slash). Leave it empty until
  the site is published — after the first publish the terminal shows the
  address (Hosting URL); paste it here then. This field is needed so that
  link previews on Facebook and WhatsApp show the site's image — without
  it those services can't find the image. While it is empty, the site
  simply shows no image in link previews (nothing breaks).
- `favicon` — file name of the small icon shown in the browser tab, e.g.
  `favicon.png`. The file must be in `public/images/<client-name>/`, like
  the other photos. If you leave it out, the browser shows its default
  icon.
- `hours` — opening hours as a list of days and ranges, e.g.
  `{ 'pon-pt': '7:00-21:00', sob: '9:00-13:00', nd: 'zamkniete' }`
  (Mon–Fri, Sat, Sun: closed). Shown on the contact page and in the
  contact section of the home page.
- `tagline` — main heading at the top of the home page. If you leave it
  out, `name` is shown.
- `subtitle` — short sentence under the heading on the home page.
- `about` — longer business description. Shown in the "O nas" ("About
  us") section on the home page and on the separate "O nas" page. If you
  leave it empty, that section is not shown.
- `heroImage` — file name of the background photo at the top of the home
  page, e.g. `main-room.jpg`. The file must be in
  `public/images/<client-name>/`.
- `aboutImage` — file name of the photo in the "O nas" section, same as
  above.
- `services` — list of services or products, each item is
  `{ name, description, price }`. Shown in the section and on the
  "Oferta" ("Offer") page. If you leave an empty list `[]`, the section
  is not shown.
- `reviews` — list of customer reviews, each item is `{ text, author }`.
  Shown in the "Opinie" ("Reviews") section on the home page.
- `photos` — list of gallery photos, each item is
  `{ file, description }`. `file` is the file name in
  `public/images/<client-name>/`, `description` is a short text
  describing the photo (useful, among others, for visually impaired
  people).
- `specialtyItems` — list of items on the industry-specific page (see the
  `specialty` field), each item is `{ name, description, extra }`. For
  pilates these are classes in the schedule, for a physiotherapist
  treatments, for a shop products.
- `blog` — `true` or `false`. Turns the blog on or off. Described in
  sections 7 and 8.
- `gallery` — `true` or `false`. Turns the photo gallery on or off.
  Described in section 7.
- `homeSections` — list of sections to show on the home page, and in what
  order. Available sections: `hero, offer, about, reviews, contact`. If
  you leave this field out, all are shown, in that order.

---

## 7. Turning the blog and gallery on or off

In the client file, add or change these lines:

```js
blog: false,
gallery: false,
```

Then the "Blog" and "Galeria" ("Gallery") links disappear from the site
menu. To turn them back on, set `true`. If you leave the lines out, the
blog is off and the gallery is on.

---

## 8. Adding a blog post

Blog posts are not in the client file — each post is a separate file in
`src/content/blog/<client-name>/`. For example, the pilates posts are in
`src/content/blog/pilates/`.

To add a new post:

1. In `src/content/blog/<client-name>/`, create a new file with the `.md`
   extension, e.g. `new-post.md`. The file name (without `.md`) becomes
   the post address, e.g. `/blog/new-post/`.
2. Paste this template into it and fill it in with your text:

   ```md
   ---
   title: Your post title
   date: '2026-09-01'
   description: One sentence that will show in the list of posts.
   ---

   Write the post content here, as plain text, in paragraphs separated by
   an empty line.
   ```

3. Save the file.

**Fields in the post header (between the `---` lines):**

- `title` — post title.
- `date` — publication date, in `YYYY-MM-DD` format.
- `description` — short sentence, shown in the list of blog posts.

**Very important — the date must be in quotes**, exactly like this:
`date: '2026-09-01'`. If the quotes are removed and only
`date: 2026-09-01` is left, the site build stops with an error. The
terminal shows a message similar to this:

```
Invalid date in post "..." in the blog post header. Date must be quoted
text in 'YYYY-MM-DD' format, e.g. date: '2026-09-01'.
```

If you see this message, open the post file it names and add quotes
around the date in the header.

The blog for a client must be set to `blog: true` in their file
(`src/clients/...js`, see section 7), otherwise the posts don't show,
even if the `.md` files are already there.

---

## 9. What to do when something doesn't work

**`Missing field "..." in the client config.` (during `npm run dev` or
`npm run build`)**

This means a required field in the client file is missing or empty. The
message says which field — open the client file and check that the field
is there and has a value. The list of required fields is in section 6
above.

**`Nie ma pliku src/clients/....js` ("There is no file ...") or
`No client named "..."`**

Both messages mean the same thing: you typed a client name for which
there is no file in `src/clients/`. Usually it's a typo in the command,
e.g. `npm run dev -- pilatess` instead of `pilates`. Check which files
are actually in `src/clients/` (the second message lists them after the
word "Available") and fix the name in the command.

**The preview says it is already running and shows the wrong client**

If the terminal prints "Another astro dev server is already running."
instead of starting a new preview, a preview from
an earlier session is still running because nobody stopped it (e.g. the
terminal was closed without `Ctrl` + `C`). The page in the browser still
shows that older client. Stop it with this command:

```bash
npx astro dev stop
```

and then start the preview again for the client you want to see.

**Error when signing in to Firebase (`npx firebase login` or during
`npm run deploy`)**

If the terminal shows an error about authentication or signing in (e.g.
it contains the words "authenticate" or "login"), you are not signed in
to Firebase on this computer or the session has expired. Run again:

```bash
npx firebase login
```

and sign in with the same Google account you used to create the projects
in section 3.2.

**Invalid date in a blog post**

See section 8 — the date in the post header has no quotes around it.

**A Git commit is rejected**

If you use Git and a formatting or code error appears when saving
changes, first try:

```bash
npm run format
```

This fixes formatting by itself. If the message is about something else
(e.g. a code error), read it carefully — it usually names the file and
line.

**A photo doesn't show**

Most common causes:

- The file name in `heroImage`, `aboutImage` or `photos` differs (even
  just in upper/lower case) from the file name on disk.
- The photo is in the wrong folder. It must be in
  `public/images/<client-name>/`, where `<client-name>` is the client
  file name without `.js` (e.g. for `pilates.js` — the folder
  `public/images/pilates/`).
- The file has a different extension than the one in the config (e.g.
  the client file says `photo.jpg`, but the file on disk is `photo.jpeg`
  or `photo.png`).

---

## 10. Where to get photos

For demo photos we use only two services: **Unsplash** (unsplash.com) and
**Pexels** (pexels.com). Both allow free use of photos, including
commercial use (business websites), and **you don't have to credit the
photographer**.

**Important — before a site goes to a real client:** stock photos
(Unsplash, Pexels) are fine for demos and showing an example. But a real
client's site should have **real photos of that client** — their
premises, team, products. Before you hand over the site, replace the
stock photos with the client's own.

---

## 11. Data protection in the contact form

The contact form on every site sends messages through the external
Web3Forms service (described in section 4) — Web3Forms forwards the
message to the client's e-mail. Under the form there is a short note
about this, in small print, so visitors know where their data goes.

That is enough for a demo. **But before handing a site to a real
client**, check this with someone who knows personal data protection law
(GDPR) — this guide is not legal advice, and the requirements can differ
depending on the client's industry and what data their site actually
collects.

---

## 12. Getting back to work after closing the terminal

If you closed the terminal (or turned off the computer) and come back to
work later, nothing needs to be installed again. Open a terminal in the
same project folder and just run the command you need, e.g.
`npm run dev -- pilates` from section 1.

The only things done once for good are the one-time setup steps from
section 3 (`npm install`, Firebase accounts, entries in `.firebaserc`,
signing in) — you don't repeat them every time you come back.

Remember: once the preview is running and you change something in the
client file, the page in the browser refreshes by itself — you don't have
to restart the preview after every change (see also section 1).

---

## 13. What never to put in Git

Never send these to the repository (or to GitHub):

- keys and passwords — form keys, `.env` files, Firebase login data
- quotes from conversations, private messages, session notes
- private working notes and plans (the `docs/` folder is git-ignored
  except `docs/screenshots/`)

These stay only on your computer. Git is set up to ignore them on
purpose. If anyone wants to save such a file in the repo — say no.
