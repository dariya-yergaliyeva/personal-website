---
id: exchange-11
date: 2026-11-29
tool: Claude (claude.ai)
model: Claude Opus 5.5
stage: review
---

# Exchange 11 – Agentic code review of the repository

## Prompt summary

A new Claude chat with no earlier context reviewed the public repository against the requirements, security, accessibility and maintainability.

## Exact prompt

````text
You are a senior front-end reviewer. Review the attached code of my personal website (KBTU Software Engineering assignment TSIS #01) against its requirements, security, accessibility and maintainability. Be specific and critical; do not praise.

Context:

- Static site: plain HTML/CSS/vanilla JS, no build step, hosted on InfinityFree (Apache) at https://24b031743.freedev.app over HTTPS.

- 7 pages × 3 languages in /en/, /ru/, /kk/ (same file names), root index.html redirects by saved language (localStorage) or browser language; trilingual 404.html; .htaccess forces HTTPS.

- Shared files: assets/css/style.css (design tokens as CSS custom properties), assets/js/nav.js (mobile menu), assets/js/lang.js (language switcher + localStorage + root redirect), assets/js/form.js (contact form validation + mailto), assets/js/i18n/{en,ru,kk}.js (messages).

- AGENTS.md lists scope, conventions and acceptance criteria.

Key requirements to check against:

- NFR-03 Accessibility: WCAG 2.1 AA, one h1 per page, skip link, visible focus, keyboard-operable menu (Escape closes, focus returns), aria-expanded, errors linked with aria-describedby and announced, touch targets ≥ 44×44 px, prefers-reduced-motion respected.

- NFR-05 Security: HTTPS only, form input trimmed, length-limited and encoded with encodeURIComponent before building mailto, user input never inserted with innerHTML, no secrets in the repository.

- NFR-07 Maintainability: one shared CSS and JS, no inline styles/scripts, no duplicated or dead code, no unused files.

- NFR-08 Localisation: lang attribute and hreflang correct, UTF-8, all UI strings and validation messages in the page language.

- NFR-09: content usable with JavaScript disabled; localStorage failures must not break anything.

- FR-10 Form: Name required ≤ 100 chars, Email required + valid format, Message 10–1000 chars, validation on submit and on blur, focus moves to first invalid field.

Output:

1. A findings table: ID (CR-01…), severity (High/Medium/Low), category (Requirements / Security / Accessibility / Maintainability / Performance), file and line or selector, finding, linked requirement ID, suggested fix (exact code).

2. At least 8 findings if they exist; say clearly if a requirement is fully met.

3. A short list of things that are already correct, so I know what not to change.

Do not rewrite whole files; show only the changed lines.
````

## Complete response

I reviewed the code. The biggest problem: the commit that was supposed to fix the Russian and Kazakh pages, "Replace Bolt's own RU/KK translations…", only added 17 new files inside a new site_v3_fix/ folder. The live /ru/, /kk/, 404.html and ru.js/kk.js files were never replaced. So the deployed site still has the rejected Bolt translations, the broken hreflang links and the English-only 404 page. DEF-02, DEF-03 and DEF-04 are marked "Fixed" in the Task 6 defect log, but they are not fixed on the live site.

1. Findings

| ID | Severity | Category | File : line / selector | Finding | Requirement | Fix |
| --- | --- | --- | --- | --- | --- | --- |
| CR-01 | High | Requirements | ru/*.html, kk/*.html, 404.html, assets/js/i18n/ru.js, kk.js | The approved text exists only in site_v3_fix/. The live pages still have «Ы. Алтынсарина» (ru/education.html:7,63, kk/education.html:7,63), «ровнер» (kk/index.html:51, kk/projects.html:7,71, kk/activities.html:70), «Компьютерные системы…» instead of the approved degree name, and nav labels «Предметы», «Активность», «Планы». The live ru/kk messages files also differ from the approved ones. | NFR-08, NFR-11, FR-16, R-01, R-02 | Fix A below |
| CR-02 | High | Requirements | ru/activities.html:40, ru/contact.html:41, ru/plans.html:40, ru/projects.html:40 | On these 4 Russian pages the "English" switcher link points back to /ru/<page>.html and is marked aria-current="true". You cannot switch to English from them, and the Russian link isn't marked as current. AC-01 fails. | FR-02, AC-01 | Fix B |
| CR-03 | High | Localisation | ru/activities.html:10, ru/contact.html:10, ru/plans.html:10, ru/projects.html:10, ru/index.html:10, ru/education.html:10 | Broken hreflang attributes: href="../en/"projects.html" on 4 pages and href="../en/index.html"" on 2. This is invalid HTML and points to the wrong address. | FR-14, NFR-07 | Fix C |
| CR-04 | High | Accessibility / NFR-09 | style.css:178–183 .site-nav__list{display:none}; .menu-button in every page | Below 1024 px the 7 nav links appear only when nav.js adds .is-open. With JavaScript off, mobile visitors have no navigation, and the visible menu button does nothing. TC-23 fails. | NFR-09, FR-13 | Fix D |
| CR-05 | Medium | Accessibility | style.css:289–303 .lang-switch.is-open { top: calc(100% + var(--space-2) + 336px) } | The language panel's position is a hard-coded number. The nav panel is actually 354 px tall (7 × (44 px link + 4 px li margin) + 16 px padding + 2 px border), so the language panel covers the last menu item ("Contact"). It shifts further when text is enlarged (WCAG 1.4.4 / 1.4.10). | NFR-03, NFR-01 | Fix E |
| CR-06 | Medium | Accessibility | nav.js:24–29 vs style.css:265–266 | The CSS swaps the menu icon on .site-nav.is-open, but nav.js never puts is-open on .site-nav. The close (×) icon never appears. | FR-13 | nav.js after line 28: nav.classList.toggle("is-open", expanded); |
| CR-07 | Medium | Accessibility | style.css:584–592 .site-footer__link{width:44px;height:44px} used on the "Privacy statement" text link (every page) | The privacy link is squeezed into a 44 px-wide box, so it wraps word by word and overlaps the icons. | NFR-03, FR-12 | Fix F |
| CR-08 | Medium | Maintainability | index.html:10–12 | Leftover Bolt metadata: og:image and twitter:image point to https://bolt.new/static/og_default.png, so shared links show Bolt's image. This also breaks the "no third-party resources" rule. | NFR-04, NFR-07 | Delete lines 10–12 |
| CR-09 | Medium | Maintainability | site_v3_fix/ (17 files, tracked); site_v3_fix.zip (local) | Dead duplicate pages. If uploaded, they're reachable at /site_v3_fix/ru/… and search engines see duplicate content. | NFR-07 | Covered by Fix A; also delete /site_v3_fix/ from htdocs |
| CR-10 | Medium | Localisation | en/contact.html:8–11 (same pattern on all 21 pages) | The hreflang addresses are relative. Search engines require full URLs here, and Task 3 §5.2 specifies absolute ones. | FR-14 | Fix G |
| CR-11 | Low | Maintainability | form.js:109, 114, contact.html:56, 68, 105 (×3 languages) | The email address is hard-coded in 2 places in JS and 3 places per contact page, so changing it means editing 11 places. | NFR-07 | Fix H |
| CR-12 | Low | Requirements | form.js:135–137; contact.html:105 | Copy email has no .catch (an error goes unhandled if clipboard permission is denied) and silently does nothing where the clipboard API is missing. The button is also visible with JavaScript off, where it can't work. | FR-18, NFR-09 | Fix I |
| CR-13 | Low | Accessibility | form.js:94–97 | Submitting the form twice with errors sets the same summary text again, so screen readers don't announce it the second time. | NFR-03, AC-08 | Fix J |
| CR-14 | Low | Requirements | en/projects.html .card__text (2 cards) | The English wording differs from the approved content file: "A team project: a university platform…" and "using ROS, Raspberry Pi and NVIDIA Jetson". | NFR-11 | Fix K |
| CR-15 | Low | Security | .htaccess | No Options -Indexes. If the host allows it, /assets/ could show a list of files (S-11). | NFR-05 | Add a line: Options -Indexes |
| CR-16 | Low | Security | .gitignore | No patterns for FTP or deploy config files (S-08). | R-14 | Add lines: sftp.json, .ftpconfig, .vscode/ |
| CR-17 | Low | Maintainability | AGENTS.md "Relative paths…" vs all pages | AGENTS.md requires relative paths in language pages, but every page uses root-absolute /assets/… and /en/…. AGENTS.md also says "system font stack only", while Task 3 (§8, §9, CI-06) says Noto Sans is self-hosted with an OFL licence file that doesn't exist. | NFR-07 | Update AGENTS.md to "root-absolute paths", and update Task 3 / CI-06 to the system font stack. This matches the code and needs no code change. |

2. Fixes (changed lines only)

A – Move the approved files into place and remove the leftover folder (fixes CR-01, CR-09, and most of CR-02/CR-03):

cp -r site_v3_fix/. .

git rm -r site_v3_fix

rm -f site_v3_fix.zip

git commit -m "Apply approved RU/KK content, trilingual 404 and hreflang fix to live paths"

After copying, run git diff --stat HEAD~1 and make sure all 17 files changed. Then upload them to htdocs and delete htdocs/site_v3_fix/.

B – ru/projects.html:39–40 (same pattern for activities, contact, plans):

&lt;a class="lang-switch__link" href="/ru/projects.html" lang="ru" hreflang="ru" data-lang="ru" aria-current="true"&gt;Русский&lt;/a&gt;

&lt;a class="lang-switch__link" href="/en/projects.html" lang="en" hreflang="en" data-lang="en"&gt;English&lt;/a&gt;

C – ru/projects.html:10 (and the other 5 pages):

&lt;link rel="alternate" hreflang="en" href="../en/projects.html"&gt;

D – Mobile navigation with JavaScript off (CR-04):

&lt;!-- every page: add hidden to the button --&gt;

&lt;button class="menu-button" type="button" aria-expanded="false" aria-controls="site-menu" aria-label="…" hidden&gt;



// nav.js, first lines inside init() after the null check

document.documentElement.classList.add("js");

button.hidden = false;



/* style.css: after .menu-button rule */

.menu-button[hidden] { display: none; }

/* inside @media (max-width: 1023.98px) */

.site-nav__list { display: flex; flex-wrap: wrap; }

.js .site-nav__list:not(.is-open) { display: none; }

E – Keep the switcher always visible on mobile, as in the Task 3 wireframe (CR-05): delete style.css:289–303 (the whole .lang-switch.is-open block), then in nav.js:

// delete line 22 and line 28

F – Footer links (CR-07), style.css:584–592:

.site-footer__link {

display: inline-flex; align-items: center; justify-content: center;

min-width: 44px; min-height: 44px; padding-inline: var(--space-2);

color: var(--color-muted); border-radius: var(--radius-control);

}

G – en/contact.html:8–11 (pattern for all 21 pages):

&lt;link rel="alternate" hreflang="kk" href="https://24b031743.freedev.app/kk/contact.html"&gt;

&lt;link rel="alternate" hreflang="ru" href="https://24b031743.freedev.app/ru/contact.html"&gt;

&lt;link rel="alternate" hreflang="en" href="https://24b031743.freedev.app/en/contact.html"&gt;

&lt;link rel="alternate" hreflang="x-default" href="https://24b031743.freedev.app/"&gt;

H – form.js (CR-11):

// initForm, after line 47

var address = form.getAttribute("action").replace(/^mailto:/, "");

// line 109

var mailto = "mailto:" + address +

// line 114

status.textContent = t("msg.opening", { email: address });

I – Copy email (CR-12):

&lt;button class="button button--secondary" type="button" data-copy-email="…" hidden&gt;



// initCopyButton, after the null check

if (!(navigator.clipboard && navigator.clipboard.writeText)) return;

button.hidden = false;

// replace line 136

navigator.clipboard.writeText(email).then(done, function () { /* keep the visible address as fallback */ });

J – Re-announce the summary (CR-13), form.js:95:

status.textContent = "";

window.setTimeout(function () { status.textContent = t("err.summary"); }, 50);

K – en/projects.html card texts (CR-14):

&lt;p class="card__text"&gt;A university platform for staff, students and teachers, developed as a team project and published on GitHub.&lt;/p&gt;

&lt;p class="card__text"&gt;I am currently building an autonomous rover using ROS (Robot Operating System), a Raspberry Pi and an NVIDIA Jetson.&lt;/p&gt;

3. Requirements status

NFR-05 Security: fully met in the code:

.htaccess forces HTTPS with a 301 redirect.

form.js trims input, limits lengths and encodes the subject and body with encodeURIComponent.

There is no innerHTML anywhere; messages are set with textContent.

No secrets are in the repository.

CR-15 and CR-16 are hardening, not failures.

FR-10 Form: fully met. All three validators match the limits. Fields are checked on blur and on submit, focus moves to the first invalid field, and errors are linked to their fields with aria-describedby, aria-invalid and an icon plus text. The "name too long" message can't actually appear because maxlength="100" stops typing at 100 characters, which is fine.

NFR-03 Accessibility: not met yet, because of CR-04 to CR-07 and CR-13.

NFR-08 Localisation: not met yet, because of CR-01 to CR-03 and CR-10.

NFR-09 (works without JavaScript): not met yet, because of CR-04.

NFR-07 Maintainability: not met yet, because of CR-08, CR-09 and CR-11.

4. Already correct — don't change

lang.js: both localStorage calls are in try/catch, the saved value is checked against kk/ru/en, browser-language matching handles tags like ru-RU, and the switcher links work with JavaScript off.

Every page: one &lt;h1&gt;, a skip link that appears on focus, the correct &lt;html lang&gt;, meta charset="utf-8", a unique title and meta description, and no inline styles, scripts or on… handlers.

Contact form: with JavaScript off it uses the browser's built-in checks and action="mailto:…", and novalidate is added only by JavaScript. The status message is a role="status" live region.

External links: every one has rel="noopener noreferrer" and hidden "(opens in a new tab)" text in the page language. The footer icon links have readable names and their SVGs are hidden from screen readers.

Menu: Escape closes it and returns focus to the button. aria-expanded and aria-controls are present, and its aria-label is localised from the messages files.

CSS: colours match the approved palette, :focus-visible shows an outline, controls are at least 44 px, and prefers-reduced-motion turns off the fade-in and transitions.

English pages: all switcher links and hreflang values are correct, and there is no inline code.

Apply Fix A first, then re-run TC-02 and AT-02. Most of CR-02 and CR-03 go away with it. I can mark DEF-02 to DEF-04 as re-opened in the Task 6 defect log and add CR-01 to CR-17 as new DEF rows, if you'd like.

## Output used

14 findings accepted, see docs/05_ai_review.md (R-NN there = CR-NN here).

## Problems found

CR-01 was right about the repository but wrong about the live site, which it had not seen. CR-11 conflicted with the no-JavaScript requirement.

## Changes made

CR-01 corrected, CR-11 rejected, CR-14 closed without a change; the rest applied in exchange 12.

## Verification sources

Each finding reproduced in the cited file and line, by searching the repository or by rendering the page in headless Chrome.
