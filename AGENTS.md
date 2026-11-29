# Instructions for AI agents

## Scope

Personal static website of Dariya Yergaliyeva, student project TSIS #01
(KBTU, Software Engineering). Three languages: Kazakh (`/kk/`), Russian (`/ru/`),
English (`/en/`). Deployed by FTP as plain files on InfinityFree (Apache).

## Commands

- Preview locally: `cd src && python -m http.server 8000`, then open http://localhost:8000/en/.
- Deploy: upload the contents of `src/` (with `.htaccess`) to InfinityFree `htdocs/`.
- Release: `git tag v1.0 && git push origin v1.0`; the SHA is `git rev-parse v1.0`.

## File structure (all paths below are inside `src/`)

```
/index.html                  root language chooser (JS redirect + plain links)
/404.html                    error page, absolute /assets/... paths
/.htaccess                   HTTPS, 404 ErrorDocument, UTF-8
/en|ru|kk/<page>.html        index, education, subjects, activities,
                             projects, plans, contact
/assets/css/style.css        single stylesheet, design tokens as :root custom properties
/assets/js/nav.js            mobile menu toggle
/assets/js/lang.js           language switcher + root redirect
/assets/js/form.js           contact form validation + mailto
/assets/js/i18n/en|ru|kk.js  message dictionaries, same keys in all files
```

## Conventions and rules

- Plain HTML5 + one CSS file + vanilla JS only. NO frameworks, NO build step,
  NO npm dependencies in the site itself, NO external requests (no CDNs, no web
  fonts, no analytics, no cookies). System font stack only.
- UTF-8 everywhere. Root-absolute paths (`/assets/...`, `/en/...`) in all pages,
  so the same markup works from any folder and from `/404.html`. `hreflang`
  links use full URLs (`https://24b031743.freedev.app/<lang>/<page>.html`).
- Russian and Kazakh pages are generated from the English templates with the
  owner-approved translations only; never translate on your own.
- Contact email (dariya.yergaliyeva.site@gmail.com) is written out on purpose in
  /en/, /ru/, /kk/ contact.html (visible text, form action, copy button) and in
  assets/js/form.js. When it changes, update all four files in one commit.
- Automated-check markers must stay on every page: `data-testid="lang-kk"`,
  `"lang-ru"`, `"lang-en"` on the language links, `data-testid="menu"` on the menu
  button, and `data-section` on the content blocks (intro, education, subjects,
  activities, projects, plans, contact, privacy).
- Inline SVG icons have no `xmlns` attribute (not needed in HTML) so that no
  `http://` URL appears in the pages.
- Mobile menu: links stay visible without JavaScript; `nav.js` adds the `js`
  class and shows the menu button.
- No inline styles, no inline scripts, no `innerHTML` with user input.
- All three languages must stay in sync: same pages, same structure, same keys
  in the i18n files. Any new page appears in all three languages at once.
- Do not invent facts. Content is only what the user has provided. Never add
  phone numbers, addresses, grades, documents or the student ID to page content.
- Icons are inline SVG copied from Bootstrap Icons (MIT); keep the licence file
  in `/assets/licenses/`.

## Accessibility

- First focusable element on every page: "Skip to main content" link.
- Exactly one `<h1>` per page, logical heading order.
- Current page: `aria-current="page"` in navigation, `aria-current="true"` on the
  language switcher link of the page's language.
- Mobile menu button: `aria-expanded`, `aria-controls`, labels "Open menu"/"Close
  menu" (from i18n), closes on Escape, touch targets at least 44x44 px.
- External links: `target="_blank" rel="noopener noreferrer"` plus visually
  hidden "(opens in a new tab)" text.
- Form errors: under the field, `aria-describedby`, `aria-invalid="true"`,
  icon + text (never colour alone), summary in an `aria-live="polite"` region,
  focus moved to the first invalid field.
- Respect `prefers-reduced-motion: reduce` — disable all animation.

## Acceptance criteria

1. No horizontal scroll from 320px to 1920px.
2. Every page: one h1, skip link, `lang` attribute, unique title, meta
   description, hreflang links (kk, ru, en, x-default).
3. Mobile menu works with Tab / Enter / Escape.
4. Contact form: empty submit shows 3 errors and focuses Name; "dariya@" shows
   the invalid-email message on blur; valid data opens mailto with subject and
   body built from the i18n file.
5. Root page redirects by saved choice, then browser languages, then `/en/`;
   without JS it shows three plain links.
6. No phone number, address, grades, documents or student ID in page content.
8. Every page has the `data-testid` and `data-section` markers listed above; switching language changes `<html lang>`.
7. No placeholder text, no invented facts, no unused files or dependencies.

- Public repository: no secrets or private data.
- All hosting platforms, URLs and assets use HTTPS.
