"""Writes held.json: the 2,400 drawings the model never saw. evaluate.js reads it."""

import json
from pathlib import Path

from quickdraw import TRAINING, download_all

if __name__ == "__main__":
    held = [drawings[TRAINING:] for drawings in download_all()]
    Path(__file__).with_name("held.json").write_text(json.dumps(held))
