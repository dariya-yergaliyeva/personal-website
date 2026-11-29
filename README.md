# TSIS #01 personal website

## Student

- Name: Dariya Yergaliyeva
- Student ID: 24B031743
- Kazakh-British Technical University (KBTU), Computer Systems and Software, 3rd year

## Links

- Website (HTTPS): https://24b031743.freedev.app
- Repository: https://github.com/dariya-yergaliyeva/tsis01-24B031743
- Release tag: `v1.0`
- Vibe coding platform: Bolt.new (free plan) – https://bolt.new/~/sb1-ryba8dme

## Scope

A static personal website in Kazakh, Russian and English with 7 pages per language:
Home, Education, Subjects, Activities, Projects, Future plans and Contact (with a
privacy statement). It has a language switcher on every page, a responsive layout with
a mobile menu, and a contact form that validates input and opens the visitor's own
email program (mailto). There is no login, no database and no server-side code.

The site was generated with Bolt.new from a prompt built on the requirements and design
in `docs/`, then reviewed, corrected and tested. The full process is documented in
`docs/` and `ai/`.

## How to run

The site is plain files with no build step.

- Local preview: from the `src/` folder run `python -m http.server 8000` (or
  `npx serve .`) and open http://localhost:8000/en/.
- Deploy: upload the **contents** of `src/` (including the hidden `.htaccess`) into
  `htdocs/` on InfinityFree with the File Manager or FTP. Keep the folder structure.
- After upload, open https://24b031743.freedev.app in all three languages on desktop
  and on a phone.

## Repository map

```
README.md              this file
AGENTS.md              instructions for AI agents: scope, commands, conventions, acceptance criteria
LICENSES.md            source, owner and licence of every reused item
submission.json        data for the submission form
src/                   website files exactly as uploaded to htdocs
  .htaccess            HTTPS redirect, 404 page, UTF-8
  index.html           root page: language choice (saved, then browser language) + 3 links
  404.html             page not found in kk, ru and en
  kk/ ru/ en/          index, education, subjects, activities, projects, plans, contact
  assets/css/          style.css (design tokens as CSS custom properties)
  assets/js/           nav.js (menu), lang.js (switcher), form.js (validation + mailto),
                       i18n/kk.js, ru.js, en.js (messages with identical keys)
  assets/licenses/     Bootstrap Icons MIT licence
docs/                  T1–T8 working documents, requirements.csv, tests.csv
  diagrams/            Mermaid sources, rendered diagrams, wireframes
  evidence/            screenshots, initial prompt, first output, AI outputs, check logs
ai/                    exchange-01.md … exchange-13.md (prompts and responses)
submission/            01_Report.pdf, 02_Source.txt, 03_AI_Evidence.pdf, 04_Demo.txt,
                       05_presentation.pptx
```

> This repository is public. Never commit passwords, tokens, test logins or private data.
> Every hosting platform and public URL used in this project must work over HTTPS.
