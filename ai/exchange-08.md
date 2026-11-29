---
id: exchange-08
date: 2026-11-29
tool: Claude (claude.ai)
model: Claude Opus 5.5
stage: debugging
---

# Exchange 08 – Preview not starting; GitHub upload flattened folders

## Prompt summary

Two problems: the Bolt preview did not start, and the GitHub web upload flattened the folders.

## Exact prompt

The situation was described in the chat as follows; quoted parts are my exact words.

````text
Situation 1 (Bolt preview): "он код дал а привью и самого сайта нет" — then the terminal output of `npm run dev`:

npm error code ENOENT … Could not read package.json: Error: ENOENT: no such file or directory, open '/home/project/package.json'

Situation 2 (GitHub): repository link https://github.com/dariya-yergaliyeva/personal-website after uploading files through the GitHub web page.
````

## Complete response

The response was long and mixed with commands and file output in the chat; the record below summarises it and quotes the key sentences.

Response 1: "Это нормально: Bolt не стал создавать package.json, потому что мы просили обойтись без npm. Значит, сервер нужно запустить вручную." Run `npx serve .` (or `npx http-server -p 8080`). Result: the preview started at localhost:3000; the root page redirected to /ru/ (browser language) and returned 404 because Russian pages did not exist yet — this confirmed FR-03 works.

Response 2: the AI cloned the repository and found that the web upload had flattened the folders: en/, ru/, kk/ and assets/ were missing, and pages with the same names had overwritten each other so only the Russian versions remained. It gave Git Bash commands (git rm of the flat files, cp -r of the correct folders, .gitignore, one commit) to restore the structure.

Result: commit "Fix folder structure: restore en/, ru/, kk/ and assets/ lost during web upload" (8f5fc77). The AI re-cloned the repository and confirmed it matched the ZIP exactly.

## Output used

The `npx serve .` command and the Git commands that restored the folder structure.

## Problems found

None in the answer; the cause of the upload problem was confirmed by cloning the repository.

## Changes made

Commit 8f5fc77 "Fix folder structure: restore en/, ru/, kk/ and assets/ lost during web upload" (DEF-01, DEF-05).

## Verification sources

Repository checked on GitHub; compared file by file with the ZIP from Bolt.
