---
id: exchange-01
date: 2026-11-28
tool: Claude (claude.ai)
model: Claude Opus 5.5
stage: planning
---

# Exchange 01 – Requirements baseline and Agile plan

## Prompt summary

Asked Claude for the requirements baseline and agile plan before any code: audience, goals, FR/NFR, user stories with Given/When/Then, constraints, risks, backlog and iterations.

## Exact prompt

````text
You are helping me with a university Software Engineering assignment (KBTU, TSIS #01: "Vibe-Coded Personal Website"). I need a REQUIREMENTS BASELINE AND AGILE PLAN before any code is written. Write it in English, structured, ready to paste into my report.

## About me (all information is public and approved by me)

- Name: Dariya Yergaliyeva

- Kazakh-British Technical University (KBTU), major: Computer Systems and Software, 3rd year

- Previous school: School No. 159 named after I. Altynsarin, Almaty

- Completed subjects: Algorithms and Data Structures, Linear Algebra, Operating Systems, Autonomous Mobile Robots, Electrical Engineering, Physics

- Hobbies: hiking, mountaineering

- Achievements: second adult category in rhythmic gymnastics; graduated from art school (11 years of study)

- Projects: research-oriented university system (https://github.com/dariya-yergaliyeva/research-oreinted-university-system); building an autonomous rover (in progress)

- Future plans: Master's degree, then PhD in engineering

- Public links: GitHub https://github.com/dariya-yergaliyeva, LinkedIn https://www.linkedin.com/in/dariya-yergaliyeva-783843358

- Contact: a dedicated public email created only for the website (no personal email or phone)

## Assignment constraints

- Languages: Kazakh, Russian, English — ALL content, navigation, buttons, validation messages and page metadata; language switch available from every page

- Must work on desktop and mobile

- Hosting: InfinityFree free hosting + free subdomain, HTTPS. Static HTML/CSS/JavaScript (PHP available but not required). No paid services.

- NO authentication / login (decided: out of scope)

- Must NOT publish: phone number, home address, grades, documents, private identifiers

- Required content: home page with short intro and language selector; education (KBTU, major, previous school); completed subjects with accurate descriptions; hobbies, achievements, extracurricular activities; projects/evidence of skills; future plans; contact/professional links and a short privacy statement

- Accessibility: semantic HTML, alt text, meaningful page titles, keyboard navigation

- Animations are encouraged but optional

- Deadline: December 6, 2026; I work alone

## What to produce

1. **Target audience** (2–4 groups) and their goals

2. **Project scope**: in-scope features, **exclusions** (out of scope), **constraints**, **assumptions**

3. **Risks** table: ID (R-01…), risk, likelihood, impact, mitigation — include at least: AI-generated false claims, poor translations, oversharing personal data, InfinityFree limitations (e.g., SSL activation delay, no outgoing PHP mail), deadline pressure

4. **Functional requirements**: at least 10, IDs FR-01…, each one testable, with priority (MoSCoW)

5. **Non-functional requirements**: at least 8, IDs NFR-01…, covering responsiveness, usability, accessibility (WCAG 2.1 AA target), privacy, security (HTTPS, input validation), performance (measurable, e.g., Lighthouse score or load time), maintainability, and localization/UTF-8. Each must be measurable.

6. **User stories**: at least 7, IDs US-01…, format "As a … I want … so that …", each with 1–3 acceptance criteria in Given / When / Then format, IDs AC-01… (numbered globally, not per story). Link each story to the FR/NFR IDs it covers.

7. **Prioritized product backlog** as a table: ID, item, linked US/FR, priority, estimate (story points), iteration

8. **Iteration plan**: 2 iterations (Iteration 1: Nov 29 – Dec 2, MVP; Iteration 2: Dec 3 – Dec 6, polish, testing, deployment) with goals and items. Add an empty "Changes after teacher checkpoint" section for each iteration that I will fill in.

Rules:

- Do not invent facts about me beyond what is listed above.

- For the contact feature: propose a contact form with client-side validation (messages in all 3 languages) that opens the visitor's email client (mailto) with the dedicated email, plus GitHub/LinkedIn links. Note that InfinityFree free hosting does not reliably support sending mail from PHP.

- Keep IDs stable and consistent across all sections.

- Use tables where appropriate.
````

## Complete response

The complete response is a document saved as `docs/evidence/ai-outputs/exchange-01-T1-requirements.pdf`. The chat reply that came with it:

````text
Your requirements baseline and agile plan is ready as a doc. Export it to Word or PDF for your report, or edit it directly.

Requirements: 19 functional (FR-01 to FR-19) and 11 non-functional (NFR-01 to NFR-11), each with a priority and a way to check it.

Stories and risks: 9 user stories with 20 acceptance criteria (AC-01 to AC-20), and 12 risks (R-01 to R-12).

Plan: a backlog of 24 items worth 47 story points. Iteration 1 builds a working English version and puts it online for the checkpoint. Iteration 2 adds the Kazakh and Russian versions, then accessibility work, testing and final deployment. Each iteration has its empty "Changes after teacher checkpoint" table.

A few things to check before you submit:

Two open items are listed at the top. The dedicated email address doesn't exist yet. I also didn't make up any extracurricular activities, so that page shows only your listed hobbies and achievements until you add some.

Your GitHub repository name is misspelled: it reads "oreinted" instead of "oriented." I kept your link exactly as it is (assumption A-07). If you rename the repository on GitHub, update the link.

Some details are my own proposals, not facts you gave me: the folders /kk/, /ru/, /en/, the form limits (name up to 100 characters, message 10–1000), and the Lighthouse targets (Performance 90 or more, Accessibility 95 or more). Change them if your course expects different values.
````

## Output used

The requirements, user stories, acceptance criteria, risks and backlog in docs/01_requirements.md and docs/requirements.csv.

## Problems found

The author was shown as "@m". The privacy wording did not mention the language choice saved in localStorage. Some proposals (folder names, form limits, Lighthouse targets) were the AI's own and had to be confirmed by me.

## Changes made

Author name fixed; privacy statement extended with the saved language; proposals accepted one by one. Later the theme toggle (FR-19, Won't) was moved to the exclusions as EX-08, leaving 18 FR.

## Verification sources

Counts checked against the assignment (18 FR ≥ 8, 11 NFR ≥ 6, 9 user stories ≥ 6, 20 acceptance criteria); IDs checked for uniqueness in docs/requirements.csv.
