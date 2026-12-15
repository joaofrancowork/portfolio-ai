# Lado B

A small sample explorer. Select a loop and compare neighbours by tone, rhythm or an equal blend. Import your own clips or save the selection as WAV.

## Run

Open `index.html` in a recent browser or serve this directory as a static site. Portuguese is the default. Append `?lang=en` for English. No build, API key or remote inference.

## How it works

The twelve city loops are deterministic synthesised waveforms. The browser decodes the first channel at 22,050 Hz. Ten Goertzel bands on Hann windows and a 32-bin RMS envelope produce two normalised feature vectors. Cosine similarity ranks the four nearest clips. Percentages indicate similarity, not probabilities. This approach is sensitive to time offsets and does not infer BPM or musical key.

Imports use the first eight seconds. Up to 24 extra files of 20 MB each, subject to browser codec support. No storage or server. WAV export is 16-bit mono.

## Test

Run `node test.cjs` with Node 20 or newer. To check the UI, export a built-in loop and import it again. Its source should be the closest match.

João Franco · [GitHub](https://github.com/joaofrancowork)
