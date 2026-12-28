# Margem

[![CI](https://github.com/joaofrancowork/margem/actions/workflows/ci.yml/badge.svg)](https://github.com/joaofrancowork/margem/actions/workflows/ci.yml)

A highlighter that finds the central sentences of a text. The summary only uses sentences the author
wrote, and you can see where each one came from.

**[Open Margem](https://joaopgfranco.pt/projects/margem/index.html?lang=en)**. Your text stays on your device.

![A text with two highlighted sentences, and the same two sentences as a summary at the side](docs/screenshot.jpg)

"Margem" is Portuguese for margin, where people write their notes.

## How it works

1. `Intl.Segmenter` splits the text into sentences, in Portuguese or English.
2. Each sentence becomes a TF-IDF vector, after removing a short list of common words.
3. Cosine similarity links the sentences that share vocabulary.
4. [TextRank](https://aclanthology.org/W04-3252/) scores each sentence by its links to other central
   sentences.
5. The best ones are shown in the order of the text, with their score and the words that connected them.

```
src/textrank.js   sentences, vectors, graph and ranking. Pure functions, no page
src/app.js        the interface
```

## Run it

Open `index.html` in a recent browser. There is nothing to build or install, and no API key. The page is
in Portuguese, or in English with `?lang=en`.

```bash
npm install
npx playwright install chromium
npm run check    # lint and unit tests
npm run e2e      # Playwright on desktop and phone, with axe accessibility checks
```

## What it does not do

It does not understand the text, write new sentences or check facts. Repeated words drive the ranking, so
it works best on texts that keep their vocabulary and worst on lists of unrelated points. The limits are
30,000 characters and 250 sentences.

## About

Designed and built by [João Franco](https://joaopgfranco.pt), working with AI coding tools. MIT licence.
