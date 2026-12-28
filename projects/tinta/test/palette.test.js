const assert = require("node:assert/strict");
const { test } = require("node:test");
const { extractPalette, oklabToRgb, rgbToOklab } = require("../src/palette.js");

const RED = [255, 0, 0, 255];
const GREEN = [0, 255, 0, 255];
const repeat = (pixel, times) => Array(times).fill(pixel).flat();

test("every sRGB colour survives the trip to OKLab and back", () => {
  for (let r = 0; r <= 255; r += 15) {
    for (let g = 0; g <= 255; g += 15) {
      for (let b = 0; b <= 255; b += 15) {
        assert.deepEqual(oklabToRgb(rgbToOklab(r, g, b)), [r, g, b]);
      }
    }
  }
});

test("OKLab matches the reference values for white and red", () => {
  const close = (actual, expected) =>
    actual.forEach((value, i) => {
      assert.ok(Math.abs(value - expected[i]) < 1e-3, `${actual} is not ${expected}`);
    });
  close(rgbToOklab(255, 255, 255), [1, 0, 0]);
  close(rgbToOklab(255, 0, 0), [0.628, 0.2249, 0.1258]);
});

test("the most common colour comes first, with its share of the picture", () => {
  const [first, second] = extractPalette([...repeat(GREEN, 1), ...repeat(RED, 3)], 5);
  assert.deepEqual(first, { rgb: [255, 0, 0], weight: 0.75 });
  assert.deepEqual(second, { rgb: [0, 255, 0], weight: 0.25 });
});

test("transparent pixels are ignored", () => {
  assert.deepEqual(extractPalette([10, 20, 40, 0], 4), []);
  assert.equal(extractPalette([...repeat([0, 0, 255, 0], 9), ...RED], 4).length, 1);
});

test("the limit is a maximum, so a plain picture gives one colour", () => {
  assert.equal(extractPalette(repeat([180, 72, 5, 255], 20), 5).length, 1);
});

test("the same picture always gives the same palette", () => {
  const pixels = Array.from({ length: 4000 }, (_, i) => (i % 4 === 3 ? 255 : (i * 7919) % 256));
  const palette = extractPalette(pixels, 6);
  assert.deepEqual(extractPalette(pixels, 6), palette);
  assert.equal(palette.length, 6);
  const total = palette.reduce((sum, { weight }) => sum + weight, 0);
  assert.ok(Math.abs(total - 1) < 1e-9);
});
