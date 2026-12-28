"""Downloads drawings from Quick, Draw! by Google (CC BY 4.0). No data about the authors is used."""

import json
from concurrent.futures import ThreadPoolExecutor
from urllib.request import Request, urlopen

LABELS = [
    "star",
    "fish",
    "house",
    "flower",
    "bicycle",
    "apple",
    "umbrella",
    "moon",
    "eye",
    "tree",
    "cloud",
    "sun",
]
PER_LABEL = 1800
TRAINING = 1600  # The first 1,600 drawings of each label train the model. The rest test it.

SOURCE = "https://storage.googleapis.com/quickdraw_dataset/full/simplified/{}.ndjson"
FIRST_BYTES = {"Range": "bytes=0-6999999"}

Stroke = list[list[int]]  # [all the x, all the y]
Drawing = list[Stroke]


def download(label: str) -> list[Drawing]:
    """The first 1,800 drawings of a label that Google's own model recognised."""
    drawings: list[Drawing] = []
    with urlopen(Request(SOURCE.format(label), headers=FIRST_BYTES), timeout=60) as response:
        for line in response:
            row = json.loads(line)
            if row["recognized"]:
                drawings.append(row["drawing"])
            if len(drawings) == PER_LABEL:
                return drawings
    raise RuntimeError(f"Only {len(drawings)} drawings of {label}, expected {PER_LABEL}")


def download_all() -> list[list[Drawing]]:
    with ThreadPoolExecutor(5) as pool:
        return list(pool.map(download, LABELS))
