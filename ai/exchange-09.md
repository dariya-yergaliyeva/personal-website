---
id: exchange-09
date: 2026-11-29
tool: Claude (claude.ai)
model: Claude Opus 5.5
stage: refactoring
---

# Exchange 09 – Rebuild RU/KK pages from approved translations

## Prompt summary

Bolt was unavailable, so I asked Claude to rebuild the /ru/ and /kk/ pages from the English templates and my approved translations.

## Exact prompt

The situation was described in the chat as follows; quoted parts are my exact words.

````text
Bolt.new could not be opened (the free plan's monthly token limit was reached). Request: "сделай пожалуйста" — rebuild the /ru/ and /kk/ pages using the English pages as templates and the owner-approved translations from T5_content_ru.pdf and T5_content_kk.pdf (saved as `docs/evidence/ai-outputs/exchange-03-T5-russian.pdf` and `exchange-04-T5-kazakh.pdf`).
````

## Complete response

The response was long and mixed with commands and file output in the chat; the record below summarises it and quotes the key sentences.

The AI wrote a script that took each /en/ page as a template, replaced every text node and accessible label with the approved Russian or Kazakh string, set lang, hreflang and the current language in the switcher, and reported any string without an approved translation (0 left).

It replaced ru.js and kk.js with the approved validation messages (identical keys in all three languages) and added Kazakh and Russian blocks to 404.html.

Found on the way: a duplicated quote in the hreflang link of /ru/index.html (href="../en/index.html"") and an English-only 404 page (FR-16).

Asked the owner to read three phrases that Bolt had added to the English pages and were translated from the glossary (Home card captions, "Академические планы", "Основное меню").

Output: site_v3_fix.zip (ru/, kk/, ru.js, kk.js, 404.html).

## Output used

Rebuilt ru/ and kk/ pages, ru.js and kk.js, trilingual 404.html.

## Problems found

Three phrases that Bolt had added to the English pages were not in my approved file.

## Changes made

I read and approved the three phrases; the files were committed in 10c04ad.

## Verification sources

Live site compared with the approved Russian and Kazakh files; T-04, T-05, T-27; static check "every ru/kk text node equals an approved string".
