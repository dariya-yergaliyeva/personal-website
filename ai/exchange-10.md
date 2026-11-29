---
id: exchange-10
date: 2026-11-29
tool: Claude (claude.ai)
model: Claude Opus 5.5
stage: testing
---

# Exchange 10 – Test plan, traceability and results

## Prompt summary

Asked for the test plan: traceability matrix, test cases, automated checks, user-test script, defect log and security checklist.

## Exact prompt

````text
Now produce TASK 6 – TESTING, SECURITY AND QUALITY in a NEW TAB "Task 6 – Testing".

Status: the site is deployed at https://24b031743.freedev.app (InfinityFree, HTTPS), source in https://github.com/dariya-yergaliyeva/personal-website. 21 pages (kk/ru/en × 7), root redirect page, trilingual 404, .htaccess HTTPS redirect, mailto contact form.

Produce: 1. Requirements traceability matrix (AC-01 … AC-20 → US/FR/NFR → TC → expected → actual → status → evidence). 2. Test cases – at least 16 (navigation, three-language switching, language memory and root redirect, responsive layouts, links, contact form, accessibility, browser compatibility, error handling, deployed-site checks). 3. Automated checks plan (Lighthouse, W3C by file upload, WAVE/axe, broken-link check, private-data search). 4. Manual user test script for one other person. 5. Defect log with known defects D-01 … D-06. 6. Security and dependability review checklist. Use tables. English.
````

## Complete response

The complete response is a document saved as `docs/evidence/ai-outputs/exchange-10-T6-test-plan.pdf`. The chat reply that came with it:

````text
The AI created the tab "Task 6 – Testing" with 25 test cases (TC-01 … TC-25), the traceability matrix, the automated-checks plan, the user-test script, the defect log and the security checklist. The complete document is saved as `docs/evidence/ai-outputs/exchange-10-T6-test-plan.pdf`.

The owner executed the tests on the live site and sent screenshots and the user-test recording; the AI filled in the results from that evidence and from static checks of the repository. These results are now recorded in `docs/tests.csv`.
````

## Output used

Test structure, the user-test script and the security checklist; later restructured into docs/tests.csv and docs/04_testing.md.

## Problems found

Some planned tests could not be run online because of the host's bot protection (DEF-06).

## Changes made

W3C run by file upload, Lighthouse in my own browser; tests without evidence were not reported as passed.

## Verification sources

Results filled only from my screenshots, the user-test recording and the static and browser checks in docs/evidence/.
