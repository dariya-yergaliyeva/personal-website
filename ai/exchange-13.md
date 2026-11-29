---
id: exchange-13
date: 2026-11-30
tool: Claude (claude.ai)
model: Claude Opus 5.5
stage: refactoring
---

# Exchange 13 – Restructuring the repository to the submission guide

## Prompt summary

The course published a submission guide and a repository template on 30 November 2026. I sent both to Claude with my existing repository and asked what had to change in my assignment. After Claude listed the changes, I asked it to make them and answered its questions about my group, the model name and the Bolt project link.

## Exact prompt

````text
тут добавили требования, что надо у меня изменить на ассайменте
````

Attached: `TSIS #01 Submission Guide.pdf`, `tsis01-template.zip`, a screenshot of the course announcement.

Follow-up answers to Claude's questions:

````text
1. пока не знаю а для чего она 2. Claude Opus 5.5 3. https://bolt.new/~/sb1-ryba8dme?database=tables
````

## Complete response

The response was a list of required changes in Russian, followed by the work itself (commands, file edits and check runs) in the same chat; the record below summarises it.

1. Rename the repository to `tsis01-24B031743`, move the site into `src/` and add `README.md`, `AGENTS.md`, `LICENSES.md`, `submission.json` in the template format.
2. Add the automated-check markers: `data-testid="lang-kk"`, `"lang-ru"`, `"lang-en"` on the language buttons, `data-testid="menu"` on the menu button and `data-section` on the intro, education, subjects, activities, projects, plans, contact and privacy blocks of every page.
3. Split the report into `docs/01_requirements.md` … `docs/08_checkpoints.md`, `docs/requirements.csv` and `docs/tests.csv`, with test IDs T-NN and review IDs R-NN.
4. Record every AI exchange as `ai/exchange-NN.md` with the required front matter and sections.
5. Remove the personal email from the commit metadata, because the guide forbids private data in the repository history.
6. Group is unknown yet: leave `"group": ""` in `submission.json` and fill it in before submitting the form. The Bolt link is kept without `?database=tables`.

## Output used

All of it: the new folder structure, the markers in `src/`, the documentation and CSV files, the AI exchange records, the rewritten commit metadata and the new `v1.0` tag.

## Problems found

The old evidence used other ID schemes (TC-NN, CR-NN, D-NN); they were renumbered (T-NN, R-NN with the same numbers, DEF-NN). The SVG `xmlns="http://…"` attribute in inline icons could be flagged by an http:// check; it is not needed in HTML and was removed. The live site cannot be fetched by automated tools because of the host's bot protection (DEF-06), so the new browser checks were run on a local copy of `src/`.

## Changes made

Markers added to all 21 pages and the root page; `xmlns` removed; documentation rewritten to match the template; tests T-03, T-14, T-27, T-29, T-35 repeated on the local copy with new screenshots; after the new upload I ran T-36 (Narrator) and T-37 (http to https) on the live site.

## Verification sources

`docs/evidence/static-checks.txt` and `docs/evidence/automated-checks.txt` (all checks passed on 30 November 2026); `git log --all` shows only the dedicated email in the commit metadata.
