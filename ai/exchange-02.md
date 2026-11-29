---
id: exchange-02
date: 2026-11-28
tool: Claude (claude.ai)
model: Claude Opus 5.5
stage: planning
---

# Exchange 02 – Content, privacy and ethics (T2)

## Prompt summary

Asked for the content inventory, privacy classification, ethics notes and the approved English content file.

## Exact prompt

````text
Great work on the requirements baseline. Two small fixes first:

- The author is "Dariya Yergaliyeva".

- FR-03 stores the chosen language in localStorage. Update FR-12 / NFR-04 / the privacy statement wording so it says the site uses no cookies or trackers and only stores the visitor's language choice in their own browser.

Now produce TASK 2 — CONTENT, PRIVACY AND ETHICS — keeping all existing IDs (FR, NFR, US, AC, R, PB) consistent. English, ready to paste into my report.

Additional facts:

- PHOTOS: [write here: "Option A: one portrait of me and 1–2 hiking photos showing only me, taken by me or by a friend who agreed" OR "Option B: no photos, only icons"]

- Icons: a free open-source icon set (suggest one, e.g. Lucide or Bootstrap Icons, with its license)

- Dedicated public contact email: [write the address, or keep "to be created"]

- Extracurricular: no clubs; extracurricular = hiking/mountaineering, rhythmic gymnastics, art school, building an autonomous rover

Produce:

**Content inventory** table for all three languages: ID (CI-01…), page, item (text block, heading, image, icon, link, form label, validation message, metadata), language versions (kk / ru / en status: planned/drafted/reviewed), source, owner, license/permission, linked FR. Include every photograph, icon, font and external link, with its source and owner.

**Personal data classification** table: every personal detail I could publish (name, university, major, year, school, city, subjects, grades, hobbies, achievements, photos, email, phone, home address, date of birth, IIN/student ID, GitHub, LinkedIn, documents/certificates, rover project, etc.), each classified as **Public / Private / Omitted**, with a reason. Note that grades, phone, address, IIN, student ID and documents are omitted.

**Third-party permission rule**: no information or photo of another person without their permission; how this is checked (PB-18).

**Privacy and ethical risk assessment** (short, 1–2 paragraphs or a table per topic) covering: oversharing, copyright and licensing (photos, icons, fonts, AI-generated code), false or exaggerated claims, bias and errors in AI-generated text and translations, account security (GitHub, InfinityFree, email: 2FA, strong unique passwords, no secrets in the repository). Link to existing risks R-xx and add new ones if needed.

**Contact method** description: why it exposes no unnecessary personal data.

**Privacy statement** text for the website (English, 60–100 words).

**Approved English content file (PB-03)** — the actual text for every page:

Home: 2–3 sentence intro

Education: KBTU, major, 3rd year, previous school

Subjects: each of the 6 subjects with a 1–2 sentence GENERAL description of what the course covers (no grades, no invented projects or claims)

Activities: hobbies, achievements, extracurricular

Projects: research-oriented university system (describe neutrally; mark "[OWNER: add 1–2 sentences about what it does]"), autonomous rover — in progress

Future plans

Contact intro text

Navigation labels, button labels, form labels, all validation messages, 404 text

Page titles and meta descriptions for all 7 pages

Mark anything you are unsure about with [OWNER: confirm]. Do not invent facts.
````

## Complete response

The complete response is a document saved as `docs/evidence/ai-outputs/exchange-02-T2-content-privacy.pdf`. The chat reply that came with it:

````text
I created it last time as a second tab with all seven parts. Your view probably still shows the version from before I added it.

To make it easy to find:

I renamed the first tab "Task 1 – Requirements and plan".

I added a link right under the Task 1 byline that opens the Task 2 tab.

If you still don't see it, reload the page. The tabs are listed beside the text on wider screens. On a phone they don't show there, so use the link instead: Task 2 – Content, privacy and ethics.

Here's what Task 2 contains:

0. Open decisions: the photo option and the email address you still need to fill in.

1. Content inventory: 32 items, CI-01 to CI-32.

2. Personal data classification: each detail marked Public, Private or Omitted, with a reason.

3. Third-party permission rule: how PB-18 checks it, plus a permission log template.

4. Privacy and ethical risk assessment: five topics, linked to R-01 to R-03 and the new R-13 to R-16.

5. Contact method: why the form exposes no unnecessary personal data.

6. Privacy statement: 89 words of website text.

7–8. Approved English content file (PB-03): the text for every page, interface labels, validation messages, the 404 page, and page titles and meta descriptions.
````

## Output used

Content inventory, classification and privacy statement in docs/02_content_privacy.md; English page text.

## Problems found

Unknown facts were left as [OWNER] and [CHECK] markers; the subject descriptions and project text had to come from me.

## Changes made

I answered every marked item in exchange 3; nothing was published with a marker left in it.

## Verification sources

Static check: every published string equals an owner-approved string; private-data search 0 matches (T-17, docs/evidence/static-checks.txt).
