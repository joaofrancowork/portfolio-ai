# Tinta

Turn a photograph into a small palette, a printable colour study and reusable CSS variables. Three procedural landscapes are included.

## Run

Open `index.html` in a recent browser or serve this directory as a static site. Portuguese is the default. Append `?lang=en` for English. No build, API key or remote inference.

## How it works

A deterministic farthest-first initialisation seeds K-means on an image sample in OKLab space. The result is sorted by pixel share. The range sets an upper bound and close colours may merge. The longest sample side is 122 pixels. Pixels with alpha at or below 100 are ignored. The source canvas has a 2,500 pixel maximum side.

The OKLab transform uses the matrices published by [Björn Ottosson](https://bottosson.github.io/posts/oklab/). Swatches copy HEX values. PNG posters are 1,400 × 1,700 pixels. CSS export produces a :root block.

## Test

Run `node test.cjs` with Node 20 or newer. Try a monochrome image and compare it with a multicolour photo.

João Franco · [GitHub](https://github.com/joaofrancowork)
