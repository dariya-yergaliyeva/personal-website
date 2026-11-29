# AI review

## Review setup

| Item | Value |
| --- | --- |
| Reviewer | Claude Opus 5.5 (claude.ai), a new chat with no earlier context (`ai/exchange-11.md`) |
| Date | 29 November 2026 |
| Code given | Public repository at commit `10c04ad` |
| Context given | Architecture summary, file map and the requirements to check: NFR-03, NFR-05, NFR-07, NFR-08, NFR-09, FR-10 |
| Output requested | Findings with severity, file and line, linked requirement and exact fix; a list of what is already correct |
| How findings were checked | Each finding was reproduced by reading the cited file and line, searching the repository, or rendering the page in headless Chrome at 390 px and 1366 px before a decision was made |

The reviewer returned 17 findings. Decisions: 14 accepted (R-05 and R-07 had already been fixed as DEF-07 and DEF-08; R-17 changed documentation only), 1 corrected (R-01), 1 rejected (R-11) and 1 closed without a change (R-14). All accepted changes are in commit `46ee31a`.

## Decisions

| ID | Suggestion | Decision | Reason | Evidence (commit, file, test) |
| --- | --- | --- | --- | --- |
| R-01 | Approved RU/KK files were committed only into `site_v3_fix/`; "the deployed site still has the rejected Bolt translations" | Corrected | The repository was wrong (old ru/ and kk/ pages still in place), but the live site already showed the approved text; the agent judged a deployment it could not see. Files moved into place; the live-site fix stays valid; repository mismatch logged as DEF-09 | `46ee31a`; `src/ru/`, `src/kk/`; T-04, T-05 |
| R-02 | "English" switcher on 4 Russian pages pointed to /ru/ and was marked current | Accepted | Confirmed in `ru/projects.html` line 40 | `46ee31a`; `src/ru/*.html`; T-24 |
| R-03 | Broken hreflang quotes on 6 Russian pages | Accepted | Confirmed in `ru/*.html` line 10 | `46ee31a`; `src/ru/*.html`; static check in `evidence/static-checks.txt` |
| R-04 | With JavaScript off, mobile visitors had no navigation | Accepted | `style.css` hid the list; rendered without scripts at 390 px, no links reachable. Menu button now hidden until `nav.js` runs; CSS hides the list only under `.js` | `46ee31a`; `src/assets/css/style.css`, `src/assets/js/nav.js`; T-28 |
| R-05 | Language panel position hard-coded (336 px), covers "Contact" | Accepted | Same problem as DEF-07, already fixed | `46ee31a`; `src/assets/css/style.css`; T-14 |
| R-06 | Close (×) icon never appeared: `nav.js` did not set `.is-open` on `.site-nav` | Accepted | Confirmed in `nav.js` lines 24–29 against `style.css` lines 265–266; `nav.js` now toggles both | `46ee31a`; `src/assets/js/nav.js`; T-14 |
| R-07 | Footer privacy link squeezed into a 44 px box | Accepted | Same problem as DEF-08, already fixed | `46ee31a`; `src/assets/css/style.css`; T-35 |
| R-08 | Bolt `og:image` and `twitter:image` left in the root `index.html` | Accepted | Third-party request to bolt.new, against NFR-04; the three lines were removed | `46ee31a`; `src/index.html`; T-31 |
| R-09 | Dead duplicate folder `site_v3_fix/` | Accepted | Confirmed with `git ls-tree`; folder deleted | `46ee31a`; repository root |
| R-10 | hreflang URLs should be absolute | Accepted | Search engines expect fully qualified hreflang URLs; changed on all 21 pages | `46ee31a`; `src/*/*.html`; static check in `evidence/static-checks.txt` |
| R-11 | Email address hard-coded in 11 places; read it from the form action in JS | Rejected | The address must stay written out on every contact page as the visible fallback and the no-JavaScript mailto action (NFR-09, FR-11); without a build step the HTML copies cannot be merged. AGENTS.md tells editors to update all copies together | `AGENTS.md`; `src/*/contact.html`; T-11, T-28 |
| R-12 | "Copy email" had no error handling and was visible without JavaScript | Accepted | Confirmed in `form.js` lines 135–137; the button is now hidden in HTML and shown by JS only when the Clipboard API exists; if copying is refused the address stays visible as text | `46ee31a`; `src/assets/js/form.js` |
| R-13 | Error summary not re-announced on a second failed submit | Accepted | Confirmed in `form.js` line 95; the live region is cleared and filled again | `46ee31a`; `src/assets/js/form.js`; T-08 |
| R-14 | English Projects card text differs from the approved content file | Closed, no change | The wording came from the owner's own answers about the projects (team project; ROS, Raspberry Pi, NVIDIA Jetson) and is correct | `ai/exchange-03.md`; T-07 |
| R-15 | No `Options -Indexes` in `.htaccess` | Accepted | Added; folder listing is now off | `46ee31a`; `src/.htaccess` |
| R-16 | `.gitignore` lacks FTP and deploy config patterns | Accepted | Added `sftp.json`, `.ftpconfig` and similar so credentials cannot be committed | `46ee31a`; `.gitignore`; T-30 |
| R-17 | AGENTS.md says relative paths while the code uses root-absolute paths; the design still named Noto Sans | Accepted | Documentation corrected; system fonts are used | `46ee31a`; `AGENTS.md`, `docs/03_design.md` |

## Accepted suggestions in detail

**R-04 – navigation without JavaScript.** Below 1024 px the seven links appeared only after `nav.js` added `.is-open`, so with JavaScript off the menu button did nothing. Now the button carries the `hidden` attribute, `nav.js` adds a `js` class to `<html>` and shows the button, and the CSS hides the list only under `.js`. Without JavaScript the links show as a wrapped row (T-28).

**R-06 – close icon.** The CSS swaps the ≡ icon for × on `.site-nav.is-open`, but `nav.js` toggled `.is-open` only on the list. `nav.js` now toggles both, and the open menu shows ×.

**R-08 – Bolt metadata.** The root page loaded a preview image from bolt.new. This broke the "no external requests" rule and would have shown Bolt's image when the link was shared. The lines were removed. This one shows why generated code has to be read line by line.

## Corrected suggestion

**R-01.** The agent was right that the repository was wrong: the fix ZIP had been extracted into a new folder, so the commit added 17 duplicate files and left the old ru/ and kk/ pages in place. It was wrong that the live site still showed Bolt's text: the fixed files had been uploaded to the host separately, and the live screenshots showed the approved wording («Дисциплины», «Увлечения», «Вычислительные системы»). Only the repository part of the fix was applied.

## Rejected suggestion

**R-11.** Reading the address from the form action would remove two copies from `form.js` but keep all the HTML copies, because each contact page needs the address as visible text and as the no-JavaScript action. The change would add a dependency on an attribute format without removing the duplication.

## Verification after the changes

All static checks, the automated browser checks and the axe-core scan passed again after the fixes (`evidence/static-checks.txt`, `evidence/automated-checks.txt`), and the menu works with and without JavaScript.
