# Design

The site is 21 static HTML pages that share one stylesheet and three small scripts. Each language lives in its own folder with identical file names, so switching language only swaps the folder in the URL. All diagrams are kept as editable Mermaid sources in `docs/diagrams/`.

## Sitemap and wireframes

![Sitemap](diagrams/sitemap.png)

*Figure 1 – Sitemap (`diagrams/sitemap.mmd`): root page with language detection, 7 pages per language, 404 page and the language-switcher links between equivalent pages.*

![Wireframes](diagrams/wireframes.png)

*Figure 2 – Low-fidelity wireframes for desktop (≈1366 px) and mobile (≈360 px): Home (menu closed and open), Subjects and Contact (`diagrams/wireframes.html`).*

## UML diagrams

![Sequence: visitor switches language](diagrams/seq-language-switch.png)

*Figure 3 – Sequence diagram: a visitor switches language and later returns to the root URL (`diagrams/seq-language-switch.mmd`).*

![Sequence: visitor sends a message](diagrams/seq-contact-form.png)

*Figure 4 – Sequence diagram: contact form validation and mailto hand-off (`diagrams/seq-contact-form.mmd`).*

![Component diagram](diagrams/components.png)

*Figure 5 – Component diagram of the deployed site (`diagrams/components.mmd`).*

## Architecture and page structure

- `src/kk/`, `src/ru/` and `src/en/` each hold index, education, subjects, activities, projects, plans and contact.html.
- Shared files are in `src/assets/`: `css/style.css` (design tokens as CSS custom properties), `js/nav.js` (mobile menu), `js/lang.js` (switcher, localStorage, root redirect), `js/form.js` (validation and mailto), `js/i18n/{kk,ru,en}.js` (messages with identical keys) and `licenses/`.
- `src/index.html` chooses a language; `src/.htaccess` forces HTTPS, serves `404.html` and sends UTF-8.
- Content blocks carry `data-section` markers (intro, education, subjects, activities, projects, plans, contact, privacy), and the language links and menu button carry `data-testid` markers for automated checks.
- Content is separated from presentation: text lives in the HTML and message files, all styling in `style.css`; there are no inline styles or scripts.

## Navigation

Every page has the same header: the name, 7 links with `aria-current="page"` on the current page, and the language switcher. Below 1024 px the links collapse behind a menu button (`data-testid="menu"`, `aria-expanded`, closes with Escape) and the panel opens under the button. Without JavaScript the links stay visible as a wrapped row. Every page is reachable in at most 2 clicks.

## Language switching

Each switcher link (`data-testid="lang-kk"`, `"lang-ru"`, `"lang-en"`) points to the same file name in another folder, for example `/en/subjects.html` → `/kk/subjects.html`, so it works as a plain link and the new page has its own `<html lang>`. `lang.js` also saves the choice in localStorage inside try/catch. On the root page `lang.js` opens the saved language, else the first matching browser language, else English; without JavaScript the root page shows three links. Every page lists the other versions with absolute `hreflang` URLs.

## Storage

Static files only. One localStorage key (`lang`) is kept in the visitor's own browser. There is no database, no cookies and no server code; the contact form hands the message to the visitor's email program and stores nothing.

## Design decisions and trade-offs

| ID | Decision | Alternatives | Main trade-off | Why chosen |
| --- | --- | --- | --- | --- |
| D-01 | Separate static HTML file per page per language | JavaScript translation from JSON; PHP includes | Markup repeated 3 times and can drift (RSK-10) | Each language has its own URL, title, lang and hreflang; text is visible without JavaScript |
| D-02 | mailto contact form | PHP mail(); PHP with SMTP; Formspree or Google Forms | Needs an email client on the visitor's device; no delivery confirmation | No visitor data collected, no server code or secrets, free, works on any static host |
| D-03 | Plain HTML/CSS/JS with no build step | React + Vite (the AI tools' default); Astro or Eleventy | Header and footer repeated in 24 files | Readable files, upload-and-run deployment, small pages, works without JavaScript |
| D-04 | Custom CSS with custom properties | Bootstrap; Tailwind; Pico.css | More CSS written by hand | Full control of contrast and page weight; no third-party requests |
| D-05 | Student ID in the subdomain | A subdomain without personal identifiers | The student ID is public in the address | The course recommends YourStudentID.freedev.app; the ID appears in no page content |

## Reused components

| Component | Where used | Licence |
| --- | --- | --- |
| Bootstrap Icons – only the SVG paths needed, inlined in the pages | Navigation, cards, buttons, footer | MIT (`src/assets/licenses/bootstrap-icons-LICENSE.txt`) |

No other third-party code, fonts or images are used on the site (see `LICENSES.md`). The visual direction (white background, one blue accent `#0969DA`, thin-bordered cards, WCAG AA colour pairs) follows minimal academic sites such as karpathy.ai and mihaileric.com without copying them. The planned self-hosted Noto Sans font was replaced by the system font stack to avoid extra files and requests (review finding R-17).
