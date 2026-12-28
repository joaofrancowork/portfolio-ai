const assert = require("node:assert/strict");
const { test } = require("node:test");
const { fit, forward, fromQuickDraw, pool } = require("../src/classifier.js");
const network = require("../src/model.js");

test("the model has the shape the page expects", () => {
  assert.equal(network.labels.length, 12);
  assert.deepEqual(
    network.w.map((matrix) => matrix.length),
    [400 * 96, 96 * 12],
  );
  assert.deepEqual(
    network.b.map((bias) => bias.length),
    [96, 12],
  );
  assert.ok(network.examples.every((drawings) => drawings.length === 5));
});

test("a drawing is centred and scaled by its longest side", () => {
  const line = [
    [10, 10],
    [30, 20],
  ];
  assert.deepEqual(fit([line], { size: 64, x: 40, y: 40 }), [
    [
      [8, 24],
      [72, 56],
    ],
  ]);
});

test("a single point does not divide by zero", () => {
  assert.deepEqual(fit([[[5, 5]]], { size: 64, x: 40, y: 40 }), [[[40, 40]]]);
});

test("Quick, Draw! strokes become points", () => {
  const drawing = [
    [
      [1, 2],
      [3, 4],
    ],
  ];
  assert.deepEqual(fromQuickDraw(drawing), [
    [
      [1, 3],
      [2, 4],
    ],
  ]);
});

test("pooling averages the ink in each 4 × 4 cell", () => {
  const rgba = new Uint8ClampedArray(80 * 80 * 4);
  for (let y = 0; y < 4; y++) {
    for (let x = 4; x < 8; x++) rgba[(y * 80 + x) * 4 + 3] = x < 6 ? 255 : 0;
  }
  const cells = pool(rgba);
  assert.equal(cells.length, 400);
  assert.equal(cells[1], 0.5);
  assert.equal(
    cells.reduce((sum, value) => sum + value, 0),
    0.5,
  );
});

test("the network multiplies, drops negatives and returns shares", () => {
  const tiny = {
    w: [
      [10000, -10000],
      [10000, 0, 0, 10000],
    ],
    b: [
      [0, 0],
      [0, 0],
    ],
  };
  const [first, second] = forward([Math.log(3)], tiny);
  assert.ok(Math.abs(first - 0.75) < 1e-12);
  assert.ok(Math.abs(second - 0.25) < 1e-12);
});
