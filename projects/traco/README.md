# Traço

Draw a rough shape and watch the three most likely labels change after each stroke. Try turning a circle into an eye.

## Run

Open `index.html` in a recent browser or serve this directory as a static site. Portuguese is the default. Append `?lang=en` for English. No build, API key or remote inference.

## Model

A 400 → 96 ReLU → 12 neural network trained with scikit-learn. The canvas normalises the bounding box, draws at 80 × 80 and pools to 20 × 20 before a local forward pass. Scores are softmax shares, not calibrated confidence. Out-of-vocabulary shapes still get a guess.

## Data and evaluation

[Quick, Draw!](https://github.com/googlecreativelab/quickdraw-dataset) by Google, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Simplified drawings were filtered, normalised and rasterised for training. The bundle includes rounded weights and five sample drawings per class. These examples are from the holdout, not the training pool.

Per class, take the first 1,800 recognised drawings, reserve the last 200 and use 1,600 for fitting including internal early stopping. On these 2,400 held-out sketches the original Python pipeline scored 2,068 (86.2%). The bundled model tested in Chrome scored 2,037 (84.9%). Canvas rasterisation and rounding differ from training. This ordered, recognised-only split does not measure performance on random new users.

## Reproduce

From this directory, with Python 3.12 and internet access, run `python -m pip install -r requirements.txt` then `python train.py` to replace model.js. To evaluate the shipped model without retraining, run `python holdout.py`, install Playwright with `npm install --no-save playwright` and run `node evaluate.cjs` with Google Chrome installed. Keep the downloaded held.json out of the repo.

João Franco · [GitHub](https://github.com/joaofrancowork)
