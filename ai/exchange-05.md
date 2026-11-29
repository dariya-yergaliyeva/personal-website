---
id: exchange-05
date: 2026-11-28
tool: Claude (claude.ai)
model: Claude Opus 5.5
stage: planning
---

# Exchange 05 – Software design and UML (T3)

## Prompt summary

Asked for the software design: sitemap, wireframes, sequence and component diagrams in Mermaid, design decisions and reuse table.

## Exact prompt

````text
Now produce TASK 3 – SOFTWARE DESIGN AND UML in a NEW TAB "Task 3 – Design". Keep all existing IDs (FR, NFR, US, AC, PB, R) and link design elements to them. English, ready for my report.

Context decided so far: static HTML/CSS/JS, no build step, no framework, hosted on InfinityFree; 7 pages × 3 languages in folders /kk/, /ru/, /en/; shared /assets/ (css, js, icons, fonts, licenses); no photos, icons only (Bootstrap Icons, MIT); Noto Sans self-hosted (OFL); contact form = client-side validation + mailto to CONTACT_EMAIL; language choice stored in localStorage; site URL https://24b031743.freedev.app

Produce:

1. **Sitemap** – as a Mermaid flowchart (source code block) plus a short explanation. Include the root redirect page (/index.html → language detection), the 7 pages per language, the 404 page and the privacy section.

2. **Low-fidelity wireframes** for DESKTOP (≈1366 px) and MOBILE (≈360 px) as ASCII box drawings in code blocks, for: Home, Subjects (list of cards), Contact (form). Mobile must show the collapsed menu button and the open menu state. Label header, language switcher, navigation, main content, footer.

3. **Use-case diagram OR sequence diagram** in Mermaid source: a sequence diagram of "Visitor switches language" (click → JS saves choice in localStorage → browser opens the equivalent page in the other language folder) AND a sequence diagram of "Visitor sends a message via the contact form" (validation errors → fix → mailto opens).

4. **Component diagram OR class diagram** in Mermaid source: components = HTML page templates (per language), shared CSS (style.css with custom properties), shared JS modules (nav.js – mobile menu, lang.js – switcher + localStorage + root redirect, form.js – validation + mailto, i18n messages for validation per language), assets (icons, fonts, licenses), hosting (InfinityFree, .htaccess for HTTPS redirect and 404).

5. **Architecture description**: overall architecture, page/component structure, navigation, language-switching mechanism (how the switcher maps /en/subjects.html → /kk/subjects.html, hreflang, lang attribute), storage approach (static files only + localStorage for one key; nothing on a server), how content is separated from presentation, and what works with JavaScript disabled (NFR-09).

6. **Repository map**: the full planned folder and file tree with one-line purpose per file (README.md, AGENTS.md, .htaccess, 404.html, /docs/diagrams/*.mmd, etc.).

7. **Design decisions** – at least 3, each with: decision, alternatives considered, trade-offs, chosen because, linked IDs. Must include:

- D-01 Separate static HTML files per language vs. one page with JavaScript translation (JSON i18n)

- D-02 mailto contact form vs. PHP mail / third-party form service

- D-03 Plain HTML/CSS/JS with no build step vs. a framework (React/Vite) that AI vibe-coding tools generate by default

- optionally D-04 about the CSS approach (custom CSS with custom properties vs. Bootstrap/Tailwind)

8. **Reuse and licences** table: every reused component (Bootstrap Icons, Noto Sans, any snippet), its source, licence, and where the licence file lives.

9. **Visual design direction** (short): inspired by minimal academic personal sites (e.g. karpathy.ai, mihaileric.com) – colour palette with hex codes that meet WCAG AA contrast, typography sizes, spacing scale, card style, subtle animation rules (prefers-reduced-motion). This will be given to the AI coding tool later.

Put every Mermaid diagram in its own code block labelled with a file name (e.g. docs/diagrams/sitemap.mmd) so I can save them as editable source files.
````

## Complete response

The complete response is a document saved as `docs/evidence/ai-outputs/exchange-05-T3-design.pdf`. The chat reply that came with it:

````text
I've added a new tab, "Task 3 – Design", with all nine parts. Each design element is linked to the existing FR, NFR, AC, R, C and CI IDs.

Change to an existing ID: Task 2 already used D-01 for the student-ID website address decision. I renumbered it to D-05 everywhere (Task 2, and risk R-17 in Task 1). That frees D-01 to D-04 for your design decisions, and all five now sit in one list in Task 3, section 7.

What's in the tab:

Diagrams: a sitemap, two sequence diagrams (switching language, sending a message) and a component diagram. Each is in its own Mermaid code block with its file name above it, ready to save under docs/diagrams/. I haven't rendered them, so paste each one into the Mermaid Live Editor (mermaid.live) once before saving it.

Wireframes: ASCII drawings of Home, Subjects and Contact for desktop and mobile. Mobile shows the menu both collapsed and open, and the Contact wireframe shows a validation error.

Repository map: the full planned file tree with a one-line purpose for every file.

Design decisions D-01 to D-05, the reuse and licences table, and the visual design direction, which includes a starter set of CSS colour, size and spacing values you can give to the AI coding tool.

Choices I made that you can change:

Colours: I calculated the contrast ratio for every text and background pair; all pass WCAG AA. The input border colour is darker than the card border because form fields need at least 3:1 contrast.

Without JavaScript, the site still works:

The contact form falls back to the browser's built-in checks and a plain mailto: link.

The mobile menu shows fully expanded.

The root page shows three language links instead of redirecting.

robots.txt and sitemap.xml are in the file tree marked Could. They are new and not tied to any requirement, so you can drop them.
````

## Output used

Diagrams in docs/diagrams/ and the decisions D-01 to D-05 in docs/03_design.md.

## Problems found

Line breaks in the Mermaid code were lost when copied from the PDF; the email was a CONTACT_EMAIL placeholder; Noto Sans was planned.

## Changes made

Mermaid code re-joined and every diagram rendered; component and contact diagrams updated to the as-built site (system fonts, real address).

## Verification sources

Each .mmd file rendered to PNG without errors; diagrams compared with the files in src/.
