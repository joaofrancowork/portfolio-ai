# Margem

An extractive highlighter. Paste text, set a target sentence count and see the original passages behind the summary.

## Run

Open `index.html` in a recent browser or serve this directory as a static site. Portuguese is the default. Append `?lang=en` for English. No build, API key or remote inference.

## How it works

Intl.Segmenter separates sentences. TF-IDF weights tokens after a small Portuguese and English stop list. Cosine similarity builds a weighted, undirected graph. TextRank with damping 0.85 and dangling-node redistribution ranks the sentences. The top sentences are displayed in source order. The explanation lists centrality scores and recurring terms.

The tool does not generate prose or verify claims. Shared wording drives the ranking. Repeated vocabulary can dominate. Disconnected sentences may tie. The input is capped at 30,000 characters and 250 sentences. Copy and TXT export use the exact sentences with normalised gaps.

## Test

Run `node test.cjs` with Node 20 or newer. Check a one-sentence note and a document with unrelated sentences.

João Franco · [GitHub](https://github.com/joaofrancowork)
