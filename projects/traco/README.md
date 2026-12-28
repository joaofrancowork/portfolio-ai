# Traço

[![CI](https://github.com/joaofrancowork/traco/actions/workflows/ci.yml/badge.svg)](https://github.com/joaofrancowork/traco/actions/workflows/ci.yml)

Draw something and a small neural network guesses what it is, changing its mind after every stroke. Try
turning a circle into an eye.

**[Open Traço](https://joaopgfranco.pt/projects/traco/index.html?lang=en)**. The network runs on your device.

![A sheet of paper with a drawing, and the three most likely labels at the side](docs/screenshot.jpg)

"Traço" is Portuguese for a line drawn by hand.

## How it works

The model is trained in Python and runs in plain JavaScript, with no machine learning library on the page.

| Part      | What is there                                                                             |
| --------- | ----------------------------------------------------------------------------------------- |
| Input     | The drawing is centred, drawn at 80 × 80 pixels and averaged down to 20 × 20.             |
| Network   | 400 inputs, 96 hidden units with ReLU and 12 outputs. Trained with scikit-learn.          |
| Weights   | Rounded to integers and written to [src/model.js](src/model.js), 190 KB with the samples. |
| Inference | About twenty lines in [src/classifier.js](src/classifier.js).                             |

```
src/classifier.js   from strokes to scores
src/app.js          the paper and the interface
training/           download, training and evaluation, in Python
```

## Does it work?

The network learned from 19,200 drawings and was tested on 2,400 it had never seen, 200 for each label.

| Tested                                            | Correct                |
| ------------------------------------------------- | ---------------------- |
| scikit-learn, in Python                           | 2,068 of 2,400 (86.2%) |
| The shipped model with rounded weights, in Chrome | 2,037 of 2,400 (84.9%) |

The second number is the one that matters, because the browser draws lines a little differently from
Pillow. Every drawing in the test had already been recognised by Google's own model, so expect a lower
score on real visitors. Anything outside the twelve labels still gets a guess, and the percentages are
softmax shares, not calibrated probabilities.

## Run it

Open `index.html` in a recent browser. There is nothing to build or install, and no API key. The page is
in Portuguese, or in English with `?lang=en`.

```bash
npm install
npx playwright install chromium
npm run check    # lint and unit tests
npm run e2e      # Playwright on desktop and phone, with axe accessibility checks
```

To train the network again you need [uv](https://docs.astral.sh/uv/). Downloading the drawings takes a few
minutes.

```bash
uv run training/train.py      # writes src/model.js
uv run training/holdout.py    # writes the 2,400 test drawings to training/held.json
node training/evaluate.js     # scores the shipped model in a real browser
uv run pytest
```

## Data

[Quick, Draw!](https://github.com/googlecreativelab/quickdraw-dataset) by Google,
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). `src/model.js` includes 60 of its drawings, five
for each label, taken from the test set.

## About

Designed and built by [João Franco](https://joaopgfranco.pt), working with AI coding tools. MIT licence for the code.
