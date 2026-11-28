# Personal website — Dariya Yergaliyeva

Static personal website for the university assignment TSIS #01 (KBTU, Software Engineering).
Three language versions (Kazakh, Russian, English) built from plain HTML, CSS and vanilla
JavaScript, deployed as static files on InfinityFree (Apache).

Built with AI assistance (Bolt.new).

## Structure

```
/index.html                  language chooser (root): JS redirect + plain links
/404.html                    page not found (served for any missing URL via .htaccess)
/.htaccess                   HTTPS redirect, 404 error document, UTF-8 charset
/en/  /ru/  /kk/             language versions: index, education, subjects,
                             activities, projects, plans, contact
/assets/css/style.css        all styles, design tokens as CSS custom properties
/assets/js/nav.js            mobile menu toggle
/assets/js/lang.js           language switcher memory + root redirect
/assets/js/form.js           contact form validation + mailto
/assets/js/i18n/en|ru|kk.js  form/menu messages per language
/assets/licenses/            third-party licence texts
/docs/                       diagrams
```

## Editing content

- Each language lives in its own folder (`/en/`, `/ru/`, `/kk/`); all three must stay in
  sync page for page. Edit the HTML text directly — there is no build step.
- Design tokens (colors, spacing, font sizes) are CSS custom properties at the top of
  `/assets/css/style.css`.
- Form and menu messages live in `/assets/js/i18n/<lang>.js` under fixed keys.
- The contact form opens the visitor's email program (mailto). Nothing is stored.

## Deploying to InfinityFree

1. Upload every file and folder to `htdocs/` by FTP, keeping the structure.
2. Make sure `.htaccess` is uploaded too (hidden file — enable showing hidden files).
3. No build step, no database, no PHP: everything is plain static files.

## Licences

- Icons: Bootstrap Icons, MIT licence — see `assets/licenses/bootstrap-icons-LICENSE.txt`.
- Everything else: the site author's own content.
