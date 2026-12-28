import json

import numpy as np
from train import rasterise, to_javascript


def test_a_drawing_is_centred_whatever_its_size_and_position():
    small = [[[0, 10], [0, 10]], [[10, 0], [0, 10]]]
    large = [[[100, 200], [50, 150]], [[200, 100], [50, 150]]]
    picture = rasterise(small)
    assert picture.shape == (400,)
    assert picture.max() > 0
    assert np.array_equal(picture, rasterise(large))


def test_a_single_dot_draws_nothing():
    assert rasterise([[[5], [5]]]).sum() == 0


def test_the_model_file_carries_the_network():
    lines = to_javascript({"labels": ["star"], "w": [[1]]}).splitlines()
    data = lines[1].removeprefix("const network = ").removesuffix(";")
    assert json.loads(data) == {"labels": ["star"], "w": [[1]]}
    assert "module.exports" in lines[2]
