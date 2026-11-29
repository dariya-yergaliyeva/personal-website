---
id: exchange-04
date: 2026-11-28
tool: Claude (claude.ai)
model: Claude Opus 5.5
stage: planning
---

# Exchange 04 – Kazakh translation

## Prompt summary

Asked for the full Kazakh version with the same structure and a list of the phrases the AI was least sure about.

## Exact prompt

````text
Now create a NEW TAB "Task 5 – Kazakh content" with the FULL Kazakh version of the approved English content file — same structure as the Russian tab: all page texts, privacy statement, and a Key | English | Kazakh table of ALL interface strings, validation messages, 404 text, page titles and meta descriptions.

Rules:

- Use correct Kazakh Cyrillic letters (ә, ғ, қ, ң, ө, ұ, ү, һ, і) — never replace them with Russian look-alikes.

- Official names: «Қазақстан-Британ техникалық университеті (ҚБТУ)»; the school: «И. Алтынсарин атындағы № 159 мектеп, Алматы»; mark any name you are not sure of with [CHECK].

- Natural, neutral, literary Kazakh, not a word-for-word copy of Russian syntax.

- Do not add facts that are not in the English file.

- Add a glossary table (English → Russian → Kazakh) covering all three languages.

- At the end, list the 5–10 phrases you are LEAST confident about, so a native speaker can check them.
````

## Complete response

The complete response is a document saved as `docs/evidence/ai-outputs/exchange-04-T5-kazakh.pdf`. The chat reply that came with it:

````text
The new tab, "Task 5 – Kazakh content", is ready. It has the same structure as the Russian tab:

all page texts (7.1–7.7)

the privacy statement

Key | English | Kazakh tables covering every interface string, validation message, the 404 text, and all page titles and meta descriptions

a glossary table, English → Russian → Kazakh, with 34 terms

The text uses the Kazakh letters (ә, ғ, қ, ң, ө, ұ, ү, һ, і) throughout, and the university and school names are written exactly as you gave them. I wrote sentences in natural Kazakh word order, not copying Russian structure. In the email subject line I used «Сайттан хабарлама: {name}», which avoids having to attach Kazakh case endings to a name the visitor types in.

The list of 10 phrases for a native speaker to check is the last section of the tab. The three to check first:

Degree name: «Есептеу жүйелері және бағдарламалық қамтамасыз ету» may not be KBTU's official Kazakh name for the programme. It's marked [CHECK].

Your surname: I wrote Ерғалиева with ғ. Your Kazakh documents may use г instead.

Sports category: I wrote «ересектер арасындағы екінші спорттық разряд». Kazakh sports documents may use a shorter standard form.
````

## Output used

Approved Kazakh text used for all /kk/ pages.

## Problems found

«електрондық» instead of «электрондық»; placeholders for the email as in exchange 3.

## Changes made

Spelling corrected; the 10 low-confidence phrases reviewed first; email filled in.

## Verification sources

Read by me (native speaker); Kazakh letters checked on the live site (T-32).
