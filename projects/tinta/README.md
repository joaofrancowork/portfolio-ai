# Tinta

[![CI](https://github.com/joaofrancowork/tinta/actions/workflows/ci.yml/badge.svg)](https://github.com/joaofrancowork/tinta/actions/workflows/ci.yml)

Turns a picture into a small palette, a poster and a set of CSS variables.

**[Open Tinta](https://joaopgfranco.pt/projects/tinta/index.html?lang=en)**. Your picture stays on your device.

![A drawn landscape next to its five main colours, each with its HEX code and share of the picture](docs/screenshot.jpg)

"Tinta" is Portuguese for ink, and for paint.

## How it works

1. The picture is copied to a canvas with a longest side of 122 pixels. Transparent pixels are left out.
2. Each pixel is converted to [OKLab](https://bottosson.github.io/posts/oklab/), a colour space where
   distance is close to what the eye sees as difference.
3. K-means groups the pixels. The first centres are chosen by distance, not at random, so the same
   picture always gives the same palette.
4. The colours are sorted by how much of the picture they cover.

The slider sets a maximum. A plain picture gives fewer colours, because near-identical ones are not
split. The three landscapes are drawn by code.

```
src/palette.js   colour conversion and k-means. Pure functions, no page
src/app.js       the interface, the landscapes and the exports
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

It finds the colours that cover the most space. A small, bright detail can be what makes a picture
memorable and still not make it into the palette.

## About

Designed and built by [João Franco](https://joaopgfranco.pt), working with AI coding tools. MIT licence.
