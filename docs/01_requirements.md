# Requirements baseline

Student: Dariya Yergaliyeva (24B031743). Baseline written on 28 November 2026, before any code was generated. All requirements, user stories and acceptance criteria are also listed in `requirements.csv` with the same IDs.

## Target audience

| ID | Audience | What they need from the site |
| --- | --- | --- |
| AU-01 | University instructors and assessors (TSIS #01) | Complete content in all three languages, working language switch, accessibility, HTTPS, no private data |
| AU-02 | Graduate admissions staff and prospective Master's/PhD supervisors | Education, completed subjects with accurate descriptions, research-oriented project, future plans |
| AU-03 | Recruiters and internship employers in software and engineering | Projects with GitHub links, LinkedIn profile, a simple contact route |
| AU-04 | Fellow students, project collaborators and the hiking community | Hobbies and achievements, projects in progress, contact links |

## User goals

- Verify that the site meets the assignment (AU-01): switch languages on any page, check accessibility and HTTPS.
- Judge academic preparation (AU-02): read education, completed subjects and plans for a Master's degree and PhD.
- Assess practical skills quickly (AU-03): open projects and their code, find LinkedIn, send a message.
- Learn about shared interests (AU-04): read about hobbies, achievements and the rover project.

## Scope

In scope:

- 7 pages (Home, Education, Subjects, Activities, Projects, Future plans, Contact) in Kazakh, Russian and English – 21 pages.
- A language switcher on every page that opens the same page in the chosen language.
- Localised navigation, buttons, form labels, validation messages, page titles and meta descriptions.
- Responsive layout for desktop and mobile with a collapsible mobile menu.
- A contact form with client-side validation that opens the visitor's email program (mailto) addressed to a dedicated public email.
- GitHub and LinkedIn links and a short privacy statement.
- Accessibility basics: semantic HTML, meaningful titles, keyboard navigation, accessible names.
- Optional subtle animations that respect reduced-motion settings.
- Deployment to InfinityFree on a free subdomain with HTTPS.

### Functional requirements

| ID | Requirement | Priority |
| --- | --- | --- |
| FR-01 | Home page: name, short intro, language selector, links to all pages | Must |
| FR-02 | Language switcher on every page opens the same page in the chosen language | Must |
| FR-03 | Remembers the chosen language (localStorage); the root URL opens the saved language, then the browser language, else English | Should |
| FR-04 | Education: KBTU, major, 3rd year, School No. 159 named after I. Altynsarin | Must |
| FR-05 | Subjects: six completed subjects with descriptions, no grades | Must |
| FR-06 | Activities: hobbies, achievements, extracurricular activities | Must |
| FR-07 | Projects: research-oriented university system (GitHub link), rover "in progress", GitHub profile | Must |
| FR-08 | Future plans: Master's degree, then PhD in engineering | Must |
| FR-09 | Contact form (Name, Email, Message) opens the visitor's mail client via mailto | Must |
| FR-10 | Form validation on submit and on blur, messages in the page language, announced to screen readers | Must |
| FR-11 | Dedicated email shown as text plus GitHub and LinkedIn; external links open in a new tab safely | Must |
| FR-12 | Privacy statement in 3 languages, linked from every footer | Must |
| FR-13 | Below 1024 px the navigation collapses into a keyboard- and touch-operable menu button | Must |
| FR-14 | Localised metadata: lang, unique title, meta description, hreflang | Must |
| FR-15 | Footer with name, year, privacy link, contact links | Should |
| FR-16 | Custom trilingual 404 page | Could |
| FR-17 | Subtle animations, disabled with prefers-reduced-motion | Could |
| FR-18 | "Copy email" button with a localised confirmation | Could |

### Non-functional requirements

| ID | Category | Measurable target |
| --- | --- | --- |
| NFR-01 | Responsiveness | 320–1920 px with no horizontal scrolling; body text at least 16 px on mobile |
| NFR-02 | Usability | Every page within 2 clicks; touch targets at least 44×44 px |
| NFR-03 | Accessibility | WCAG 2.1 AA; Lighthouse Accessibility at least 95; skip link; visible focus |
| NFR-04 | Privacy | No phone, address, grades, IDs or personal email in page content; no cookies or trackers |
| NFR-05 | Security | HTTPS only with redirect; input trimmed, limited and encoded; no innerHTML with input |
| NFR-06 | Performance | Lighthouse mobile Performance at least 90; LCP at most 2.5 s |
| NFR-07 | Maintainability | One shared CSS and JS set; no inline code; W3C 0 errors; public repository with README |
| NFR-08 | Localisation | UTF-8; Kazakh letters correct; every string in all 3 languages |
| NFR-09 | Compatibility | Current Chrome, Firefox, Edge, Safari and mobile browsers; usable without JavaScript |
| NFR-10 | Availability | Live on the HTTPS subdomain by 6 December 2026; 0 broken links |
| NFR-11 | Content accuracy | Every fact traced to the owner-approved content file |

### User stories and acceptance criteria

| Story | Acceptance criteria (Given / When / Then) | Covers |
| --- | --- | --- |
| US-01 As a university instructor, I want to switch between Kazakh, Russian and English on any page, so that I can verify the site is fully trilingual | AC-01 Given I am on the English Subjects page, When I select «Қазақша», Then the Kazakh Subjects page opens with lang="kk" and a Kazakh title. AC-02 Given any page in any language, When I review the navigation, buttons, footer, form labels and validation messages, Then all text is in that language except proper names and switcher labels. AC-03 Given I previously chose a language, When I open the root URL, Then the Home page in that language loads. | FR-02, FR-03, FR-14, NFR-08 |
| US-02 As a graduate admissions officer, I want to see education and completed subjects with accurate descriptions, so that I can assess preparation for a Master's programme | AC-04 Given I open the Education page, When it loads, Then I see KBTU, Computer Systems and Software, 3rd year, and School No. 159 named after I. Altynsarin, Almaty. AC-05 Given I open the Subjects page, When I read it, Then I see exactly six subjects, each with a description, and no grades. | FR-04, FR-05, NFR-11 |
| US-03 As a recruiter, I want to view projects with links to their code, so that I can evaluate practical skills | AC-06 Given I am on the Projects page, When I click the research-oriented university system link, Then its GitHub repository opens in a new tab. AC-07 Given I am on the Projects page, When I view the rover entry, Then it is labelled "in progress" in the current language. | FR-07, FR-11 |
| US-04 As a visitor, I want a contact form that checks my input and opens my email client, so that I can send a correct message without extra effort | AC-08 Given all fields are empty, When I press Send, Then the email client does not open, each field shows an error in the current language and focus moves to the first invalid field. AC-09 Given I typed "dariya@" in Email, When I leave the field, Then an invalid-email message appears in the current language. AC-10 Given all fields are valid, When I press Send, Then my email client opens with the dedicated address and the subject and body filled from my input. | FR-09, FR-10, FR-11, NFR-05 |
| US-05 As a mobile visitor, I want the site to adapt to my screen, so that I can read and navigate without zooming | AC-11 Given a 360 px wide screen, When I open any page, Then there is no horizontal scrolling and the navigation is collapsed behind a menu button. AC-12 Given the mobile menu is closed, When I tap the menu button, Then the menu opens, aria-expanded becomes "true" and every link is at least 44×44 px. | FR-13, NFR-01, NFR-02, NFR-06 |
| US-06 As a keyboard or screen-reader user, I want to move through the site with the keyboard and hear meaningful labels, so that I can use it without a mouse | AC-13 Given any page, When I press Tab once, Then a "Skip to main content" link appears, and further Tab presses move a visible focus indicator through all controls in order. AC-14 Given a screen reader on the Projects page, When it reaches an icon or link, Then it announces a meaningful name in the page language. | NFR-03, FR-10, FR-13 |
| US-07 As the site owner, I want only approved, non-sensitive information published, so that my privacy is protected | AC-15 Given the deployed site, When a text search for phone numbers, addresses, grades and personal email runs, Then 0 matches are found. AC-16 Given any page, When I follow the footer privacy link, Then the privacy statement opens in the current language and says that form data is not stored, no cookies or trackers are used and only the language choice is kept in the browser. | FR-12, NFR-04, NFR-11 |
| US-08 As a visitor, I want to read about hobbies, achievements and future plans, so that I understand the owner's interests and goals | AC-17 Given I open the Activities page, When it loads, Then I see hiking, mountaineering, the second adult category in rhythmic gymnastics and graduation from art school after 11 years. AC-18 Given I open the Future plans page, When it loads, Then I see a Master's degree followed by a PhD in engineering. | FR-06, FR-08 |
| US-09 As an instructor, I want the site to load securely and quickly, so that I can review it without warnings or delays | AC-19 Given the http:// address, When I open it, Then I am redirected to https:// with a valid certificate and no mixed content. AC-20 Given a Lighthouse mobile run on Home, When it completes, Then Performance is at least 90 and Accessibility at least 95. | NFR-05, NFR-06, NFR-10 |

## Constraints

| ID | Constraint |
| --- | --- |
| C-01 | Static HTML/CSS/JavaScript only; PHP is available on the host but not used |
| C-02 | InfinityFree free plan with a free subdomain and its free SSL certificate |
| C-03 | Zero budget: no paid services, subscriptions or tools |
| C-04 | All content, navigation, buttons, validation messages and metadata in Kazakh, Russian and English |
| C-05 | Must work on desktop and mobile devices |
| C-06 | Accessibility: semantic HTML, meaningful titles, keyboard navigation |
| C-07 | Only facts in the owner-approved profile may be published |
| C-08 | Deadline 6 December 2026; one developer; two iterations |
| C-09 | InfinityFree does not reliably send mail from PHP, so the contact feature must not depend on server-side mail |

## Risks

| ID | Risk | Likelihood | Impact | Mitigation |
| --- | --- | --- | --- | --- |
| RSK-01 | AI-generated content adds false or exaggerated claims | H | H | One approved content file; fact-check every page before release |
| RSK-02 | Poor or inconsistent Kazakh/Russian translations | H | H | Glossary, owner review of every page, string-parity check |
| RSK-03 | Oversharing personal data | M | H | Privacy classification and text search of all files; dedicated email; no photos or documents |
| RSK-04 | SSL activation delayed or failing | M | H | Account and SSL requested on day 1 |
| RSK-05 | InfinityFree does not reliably send mail from PHP | H | M | mailto form with no server dependency; email shown as text |
| RSK-06 | Hosting outage or upload problems near the deadline | L | H | Early deployment; full source in GitHub for re-upload |
| RSK-07 | Deadline pressure and scope creep | H | H | MoSCoW priorities; English version first; Could items dropped first |
| RSK-08 | AI-generated code introduces accessibility defects | M | M | Lighthouse, axe-core and manual keyboard checks |
| RSK-09 | mailto does nothing without an email client | M | L | Address shown as text; GitHub and LinkedIn as alternatives |
| RSK-10 | Language versions drift apart after edits | M | M | Identical page skeletons; all three versions changed in one commit; parity check |
| RSK-11 | Broken external links | L | M | Links copied exactly from the profile; link check before release |
| RSK-12 | Public email address attracts spam | M | L | Dedicated address only |
| RSK-13 | Copyright or licence violation | M | M | Only open-licence assets, listed in LICENSES.md |
| RSK-14 | Account compromise or committed secrets | L | H | 2FA, unique passwords, no credentials in the repository |
| RSK-15 | Publishing information about another person without permission | L | H | Third-party permission rule; teammates and testers not named |
| RSK-16 | Bias or errors in AI-generated text and translations | M | M | Neutral style; owner review of every language |
| RSK-17 | Student ID visible in the subdomain | H | L | Required by the course (YourStudentID.freedev.app); the ID is not in page content |

## Exclusions

| ID | Out of scope |
| --- | --- |
| EX-01 | Authentication, login, user accounts or an admin panel |
| EX-02 | Server-side email (PHP mail, SMTP), databases, CMS or any server-side logic |
| EX-03 | Publishing a phone number, home address, grades, documents or private identifiers |
| EX-04 | Paid services: custom domain, paid hosting, paid fonts, paid APIs |
| EX-05 | Blog, comments or any user-generated content |
| EX-06 | Cookies, analytics and third-party tracking |
| EX-07 | Languages other than Kazakh, Russian and English |
| EX-08 | Dark/light theme toggle (considered as FR-19, marked Won't for this release) |

## Backlog and iterations

Priorities use MoSCoW; estimates are story points (1 SP ≈ 1 hour). Planned: Iteration 1 (29 Nov – 2 Dec), English version and deployment; Iteration 2 (3 – 6 Dec), Russian and Kazakh versions, accessibility, testing and release. Both iterations were finished on 29 November 2026.

| ID | Item | Linked IDs | Priority | SP | Iteration | Status |
| --- | --- | --- | --- | --- | --- | --- |
| PB-01 | Repository, folder structure, shared CSS/JS, page template | NFR-07 | Must | 2 | 1 | Done |
| PB-02 | InfinityFree account, subdomain and SSL; 2FA and unique passwords | NFR-05, NFR-10, RSK-04, RSK-14 | Must | 1 | 1 | Done |
| PB-03 | Approved English content file with owner sign-off | US-02, US-07, US-08, NFR-11 | Must | 2 | 1 | Done |
| PB-04 | Base layout: header, navigation, footer, responsive grid, mobile menu | US-05, US-06, FR-13, FR-15, NFR-01 | Must | 3 | 1 | Done |
| PB-05 | Home page (English) with intro and language selector | US-01, FR-01 | Must | 2 | 1 | Done |
| PB-06 | Education and Subjects pages (English) | US-02, FR-04, FR-05 | Must | 2 | 1 | Done |
| PB-07 | Activities, Projects and Future plans pages (English) | US-03, US-08, FR-06–FR-08 | Must | 3 | 1 | Done |
| PB-08 | Contact page: form, validation, mailto, links, privacy statement | US-04, US-07, FR-09–FR-12 | Must | 5 | 1 | Done |
| PB-09 | Language switcher and localised metadata | US-01, FR-02, FR-14 | Must | 2 | 1 | Done |
| PB-10 | Deploy English version to InfinityFree | NFR-10, RSK-06 | Should | 1 | 1 | Done |
| PB-11 | Russian version of all pages, strings and metadata | US-01, FR-02, FR-10, FR-14, NFR-08 | Must | 3 | 2 | Done |
| PB-12 | Kazakh version of all pages, strings and metadata | US-01, FR-02, FR-10, FR-14, NFR-08 | Must | 3 | 2 | Done |
| PB-13 | Translation review: glossary, owner review, string parity | US-01, NFR-08, RSK-02 | Must | 2 | 2 | Done |
| PB-14 | Remember chosen language; detection on the root URL | US-01, FR-03 | Should | 2 | 2 | Done |
| PB-15 | Accessibility pass: skip link, focus, labels, contrast | US-06, NFR-03 | Must | 3 | 2 | Done |
| PB-16 | Performance pass and Lighthouse fixes | US-09, NFR-06 | Should | 2 | 2 | Done (no photos, so no image work) |
| PB-17 | Security: HTTPS redirect, mixed-content check, safe external links | US-09, NFR-05 | Must | 1 | 2 | Done |
| PB-18 | Privacy, licence and fact-check audit of all 21 pages | US-07, NFR-04, NFR-11 | Must | 1 | 2 | Done |
| PB-19 | Cross-browser and mobile testing; test report | All US, NFR-01, NFR-02, NFR-09 | Must | 2 | 2 | Done |
| PB-20 | Final deployment, link check, screenshots | NFR-10, RSK-11 | Must | 1 | 2 | Done |
| PB-21 | Subtle animations with reduced-motion support | FR-17 | Could | 2 | 2 | Done |
| PB-22 | "Copy email" button with confirmation | FR-18 | Could | 1 | 2 | Done |
| PB-23 | Custom trilingual 404 page | FR-16 | Could | 1 | 2 | Done |
| PB-24 | Dark/light theme toggle | EX-08 | Won't | – | – | Not planned |

### Changes during the iterations

| Change | Reason | Affected IDs |
| --- | --- | --- |
| Photos dropped; icons only | Owner decision: privacy, no third-party permissions needed | RSK-03, RSK-15 |
| Student ID accepted in the subdomain | Course requires YourStudentID.freedev.app | RSK-17, D-05 |
| System fonts instead of self-hosted Noto Sans | No external requests and fewer files | NFR-06, R-17 |
| RU/KK pages rebuilt from approved files | Bolt translated on its own (DEF-02) | PB-11, PB-12, NFR-11 |
| Mobile menu and footer CSS changed | Found in the user test (DEF-07, DEF-08) | FR-13, NFR-03 |
| No-JavaScript navigation, absolute hreflang, Bolt metadata removed | Agentic code review (R-04, R-10, R-08) | NFR-09, FR-14, NFR-04 |
| Repository restructured to the course template; automated-check markers added | New submission guide published on 30 Nov 2026 | NFR-07, FR-02 |

Changes after teacher supervision checkpoints are recorded in `08_checkpoints.md`.
