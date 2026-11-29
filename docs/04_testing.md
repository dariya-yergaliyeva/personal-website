# Testing

All test cases, with steps, expected and actual results, are in `tests.csv` (T-01 to T-37). Every acceptance criterion AC-01 to AC-20 from `requirements.csv` is covered by at least one test. Screenshots and logs are in `evidence/`.

## Strategy

| Level | What | How |
| --- | --- | --- |
| Static checks | Navigation, metadata, hreflang, translation parity, approved text, links, private data | Python script over all files in `src/`; log in `evidence/static-checks.txt` |
| Automated browser checks | Check markers, html lang after switching, 375 px layout, mobile menu, no-JS fallback, insecure URLs, axe-core WCAG 2.1 A/AA | Headless Chrome (Puppeteer) on a local copy of `src/`; log in `evidence/automated-checks.txt` |
| Manual functional tests | Language switch, form validation and mailto, privacy page, content | Owner in Chrome and Edge on Windows, Safari on iPhone, on the live site |
| Accessibility | Keyboard, focus, skip link, contrast, names | Manual keyboard run, Windows Narrator, Lighthouse, axe-core |
| Performance | Lighthouse mobile on the Home page in three languages | Chrome DevTools on the live site |
| Validation | HTML | W3C Nu Html Checker by file upload |
| User test | 4 tasks on an iPhone | One student who had not seen the site, screen recording with a stopwatch |

## Results

| Result | Count |
| --- | --- |
| Test cases | 37 |
| PASS | 35 |
| FAIL | 2 (T-13, T-34; both fixed and passed on re-test T-14, T-35) |

Key figures:

- Lighthouse mobile, Home page: Performance 98 (en), 92 (kk), 99 (ru); Accessibility 100; Best Practices 100; SEO 90.
- axe-core: 0 violations on 21 of 21 pages; Windows Narrator announces the Projects button with its name and "opens in a new tab".
- W3C: 0 errors on the Home page and the 404 page.
- 375 px: no horizontal scrolling on 21 of 21 pages.
- Language switching: `<html lang>` changes correctly in 6 of 6 combinations.
- User test: 4 of 4 tasks completed; 2 defects found (DEF-07, DEF-08).

Lighthouse SEO is 90 because InfinityFree's bot protection redirects automated requests to `?i=1` (DEF-06).

## Defect log

| ID | Defect | How found | Fix | Status |
| --- | --- | --- | --- | --- |
| DEF-01 | GitHub web upload flattened the folders; en/ and kk/ pages were overwritten by ru/ pages with the same names | Checked the repository file list | Commit "Fix folder structure" made with Git | Fixed |
| DEF-02 | Bolt generated its own RU/KK translations: wrong degree name, «Ы. Алтынсарин» instead of «И.», typo «ровнер» in 5 places | Owner compared the live site with the approved files | AI output rejected; ru/ and kk/ rebuilt from the approved text (T-04, T-05) | Fixed |
| DEF-03 | Duplicated quote in the hreflang link on /ru/index.html | Code review while fixing DEF-02 | Russian pages rebuilt from the English templates | Fixed |
| DEF-04 | 404 page was English-only | Code review while fixing DEF-02 | Kazakh and Russian blocks with lang attributes added (T-27) | Fixed |
| DEF-05 | Bolt preview did not start (no package.json, ENOENT) | Bolt terminal | Static server started with `npx serve .` | Fixed |
| DEF-06 | InfinityFree bot protection blocks tools that fetch by URL, adds a `?i=1` redirect and sets its own test cookie | Online fetch failed; Lighthouse warning | Not fixable on the free plan; W3C run by file upload, Lighthouse in the owner's browser | Hosting limitation |
| DEF-07 | Mobile menu panel opened on the right and the language buttons jumped out of the header | User test (T-13) | style.css: panel aligned under the menu button; language buttons stay in the header (T-14) | Fixed |
| DEF-08 | Footer privacy link overlapped the copyright line on the phone | User test (T-34) | style.css: footer links get a 44 px box without wrapping (T-35) | Fixed |
| DEF-09 | The DEF-02 fix had been committed into a stray `site_v3_fix/` folder, so the repository held the old ru/ and kk/ pages | Agentic code review (R-01) | Files moved into place, folder deleted | Fixed |

## Security and dependability checks

| Area | Check | Result |
| --- | --- | --- |
| HTTPS | `.htaccess` redirects http to https; all resources are relative or https (T-21, T-31, T-37) | Redirect works on the live site; 0 insecure URLs; lock icon in Edge |
| Input validation | Name required, at most 100 characters; valid email; message 10–1000 characters; input trimmed and URL-encoded into the mailto link; no `innerHTML` with user input (T-08 to T-11) | Pass |
| Secrets | `git log --all -p` searched for passwords, keys, tokens and hosting account names (T-30) | 0 found; the hosting account is protected by 2FA and a unique password kept outside the repository |
| Authentication | The site has no login, accounts or server code | Not applicable |
| Privacy | No cookies set by the site, no third-party requests, only the language choice in localStorage (T-29); private-data search 0 matches (T-17) | Pass. On the live site InfinityFree adds its own bot-protection cookie (DEF-06); the privacy statement covers only what the site itself stores |
| Failure handling | Unknown URL shows the trilingual 404 page (T-27); without JavaScript the root page shows three language links and navigation stays visible (T-28); if localStorage is blocked, the language falls back to the browser language | Pass (localStorage fallback is in the code but was not tested separately) |
| Backup and recovery | The public GitHub repository is the source of truth; the site is restored by uploading the contents of `src/` to `htdocs/` | Release tag `v1.0` |

## Not tested

- Only a short Narrator check of one button was done (T-36); a full screen-reader walkthrough of every page (NVDA or VoiceOver) was not done.
- Sending the form on a device without any mail client configured was not tested.
- Blocked localStorage (strict privacy mode) was not tested separately.
