"""Trains the network and writes src/model.js."""

import json
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw
from quickdraw import LABELS, PER_LABEL, TRAINING, Drawing, download_all
from sklearn.neural_network import MLPClassifier
from threadpoolctl import threadpool_limits

MODEL = Path(__file__).parent.parent / "src" / "model.js"
CANVAS = 80
GRID = 20
WEIGHT_SCALE = 10_000  # Weights are rounded to integers. The page divides them again.
EXAMPLES = 5


def rasterise(drawing: Drawing) -> np.ndarray:
    """Centres a drawing, draws it at 80 x 80 and averages it down to 20 x 20."""
    strokes = [list(zip(xs, ys, strict=True)) for xs, ys in drawing]
    points = np.array([point for stroke in strokes for point in stroke])
    low, high = points.min(axis=0), points.max(axis=0)
    scale = 64 / max(*(high - low), 1)

    image = Image.new("L", (CANVAS, CANVAS))
    pen = ImageDraw.Draw(image)
    for stroke in strokes:
        line = [
            tuple(round(CANVAS / 2 + (value - middle) * scale) for value, middle in pair)
            for pair in (zip(point, (low + high) / 2, strict=True) for point in stroke)
        ]
        if len(line) > 1:
            pen.line(line, 255, width=4, joint="curve")
    return np.asarray(image.resize((GRID, GRID), Image.Resampling.BOX)).flatten()


def train(drawings: list[list[Drawing]]) -> dict[str, object]:
    pictures = np.array([[rasterise(drawing) for drawing in group] for group in drawings])
    inputs = pictures.astype("float32") / 255
    classes = np.arange(len(LABELS))

    model = MLPClassifier(
        hidden_layer_sizes=(96,),
        random_state=42,
        max_iter=55,
        early_stopping=True,
        batch_size=128,
    )
    with threadpool_limits(limits=3):
        model.fit(inputs[:, :TRAINING].reshape(-1, GRID * GRID), np.repeat(classes, TRAINING))
        guesses = model.predict(inputs[:, TRAINING:].reshape(-1, GRID * GRID))
    correct = int((guesses == np.repeat(classes, PER_LABEL - TRAINING)).sum())
    print(f"Correct: {correct} of {len(guesses)}")

    return {
        "labels": LABELS,
        "correct": correct,
        "examples": [group[-EXAMPLES:] for group in drawings],
        "w": [
            np.rint(matrix * WEIGHT_SCALE).astype(int).flatten().tolist() for matrix in model.coefs_
        ],
        "b": [bias.tolist() for bias in model.intercepts_],
    }


def to_javascript(network: dict[str, object]) -> str:
    data = json.dumps(network, separators=(",", ":"))
    return (
        "// Written by training/train.py. Drawings: Quick, Draw! by Google, CC BY 4.0.\n"
        f"const network = {data};\n"
        'if (typeof module === "object") module.exports = network;\n'
    )


if __name__ == "__main__":
    MODEL.write_text(to_javascript(train(download_all())))
