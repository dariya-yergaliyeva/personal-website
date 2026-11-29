# Deployment

## Live site

| Item | Value |
| --- | --- |
| URL | https://24b031743.freedev.app |
| Language entry points | https://24b031743.freedev.app/kk/, https://24b031743.freedev.app/ru/, https://24b031743.freedev.app/en/ |
| Hosting | InfinityFree free plan (Apache), subdomain of freedev.app |
| HTTPS | Free SSL certificate issued through the InfinityFree control panel; `src/.htaccess` redirects every http:// request to https:// |
| Launch date | 29 November 2026 |
| Release | Git tag `v1.0` in https://github.com/dariya-yergaliyeva/tsis01-24B031743 |
| Login | None; the site has no accounts and no test credentials |

## Platforms and services

| Platform | Use | HTTPS |
| --- | --- | --- |
| Bolt.new | Vibe-coding platform that generated the first version (https://bolt.new/~/sb1-ryba8dme) | Yes |
| GitHub | Public repository and release tag | Yes |
| InfinityFree | Static hosting of the files in `src/` | Yes |
| Claude (claude.ai) | Planning, translation, review and documentation (see `ai/`) | Yes |

The site itself loads nothing from other hosts: no fonts, scripts, analytics or images from third parties (T-29, T-31).

## How to deploy

1. Check out the release: `git checkout v1.0`.
2. Preview locally with `python -m http.server` inside `src/` and click through the three languages.
3. In the InfinityFree file manager or by FTP, upload the contents of `src/` (not the folder itself) into `htdocs/`, keeping the folder structure: `.htaccess`, `index.html`, `404.html`, `assets/`, `kk/`, `ru/`, `en/`.
4. Open the live site in a private window and check the three languages on desktop and phone.

Hosting credentials are never stored in the repository; `.gitignore` excludes FTP and deploy configuration files.

## Deployment history

| Date | Change | Commit or tag |
| --- | --- | --- |
| 29 Nov 2026 | First upload of the Bolt output (English, Russian, Kazakh) | `dbe42d9` |
| 29 Nov 2026 | Russian and Kazakh pages replaced with the owner-approved text; trilingual 404 page (DEF-02 to DEF-04) | `10c04ad` |
| 29 Nov 2026 | User-test fixes (DEF-07, DEF-08) and code review fixes | `46ee31a` |
| 30 Nov 2026 | Repository restructured to the course template; automated-check markers added; uploaded from `src/` | `v1.0` |

## Hosted checks

| Check | Result | Test |
| --- | --- | --- |
| Lock icon, no mixed content in Edge | Pass | T-21 |
| Lighthouse mobile on the Home page in three languages | Performance 98 / 92 / 99, Accessibility 100 | T-22 |
| Edge on Windows and Safari on iPhone | Pass | T-26 |
| User test on iPhone, 4 tasks | 4 of 4 completed | T-33 |
| Root URL follows the browser language in a private window | Pass | T-03 |
| http:// address redirects to https:// | Pass | T-37 |
| Windows Narrator reads the Projects button | Pass | T-36 |

Screenshots: `evidence/t21-edge-https.png`, `evidence/t37-https-after-redirect.png`, `evidence/t36-narrator-view-on-github.png`, `evidence/t22-lighthouse-*.png`, `evidence/t03-root-redirect-ru.png`.

## Known limitations

- InfinityFree's bot protection redirects automated requests to `?i=1` and sets its own cookie, so online tools that fetch by URL fail; W3C was run by file upload and Lighthouse in a normal browser (DEF-06).
- The contact form opens the visitor's mail client (mailto); without a configured mail client the visitor copies the address shown on the page.
- The free plan gives no uptime guarantee.
