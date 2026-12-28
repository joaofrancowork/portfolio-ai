# Lado B

[![CI](https://github.com/joaofrancowork/lado-b/actions/workflows/ci.yml/badge.svg)](https://github.com/joaofrancowork/lado-b/actions/workflows/ci.yml)

Pick a sound and find the four closest to it, by tone, by rhythm or by both. Works with the twelve
built-in loops or with your own files.

**[Open Lado B](https://joaopgfranco.pt/projects/lado-b/index.html?lang=en)**. Your files stay on your device.

![A sampler with twelve pads, the waveform of the selected loop and its four closest matches](docs/screenshot.jpg)

"Lado B" is Portuguese for B-side. The loops are named after neighbourhoods in Lisbon.

## How it works

| Step    | What happens                                                                                     |
| ------- | ------------------------------------------------------------------------------------------------ |
| Decode  | Web Audio reads the file at 22,050 Hz. The first channel is kept, up to eight seconds.           |
| Tone    | The Goertzel algorithm measures the energy at ten frequencies, over Hann windows of 512 samples. |
| Rhythm  | The sound is cut into 32 slices of time, and the loudness of each one is measured.               |
| Compare | Cosine similarity ranks every other sound. The percentage is a similarity, not a probability.    |
| Export  | The selected sound is written as a 16-bit mono WAV file, byte by byte.                           |

The twelve loops are synthesised by code when the page opens. There are no audio files in this repository.

```
src/audio.js   synthesis, analysis and WAV export. Pure functions, no page
src/app.js     the player and the interface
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

It does not detect tempo or key. Two recordings of the same beat that start at different moments will look
less alike than they sound, because rhythm is compared slice by slice. Imports are limited to 24 files of
20 MB, in the formats the browser can decode.

## About

Designed and built by [João Franco](https://joaopgfranco.pt), working with AI coding tools. MIT licence.
