// Turns strokes into a 20 × 20 picture and runs the network on it.

/** @typedef {[number, number]} Point */
/** @typedef {Point[]} Stroke */

const RASTER = 80;
const GRID = 20;
const CELL = RASTER / GRID;
/** Weights are stored as integers, multiplied by this, to keep the file small. */
const WEIGHT_SCALE = 10000;

/**
 * Centres a drawing on a point and scales its longest side.
 * @param {Stroke[]} strokes
 * @param {{ size: number, x: number, y: number }} frame
 * @returns {Stroke[]}
 */
function fit(strokes, { size, x, y }) {
  const points = strokes.flat();
  const xs = points.map((point) => point[0]);
  const ys = points.map((point) => point[1]);
  const [left, right] = [Math.min(...xs), Math.max(...xs)];
  const [top, bottom] = [Math.min(...ys), Math.max(...ys)];
  const scale = size / Math.max(right - left, bottom - top, 1);
  return strokes.map((stroke) =>
    stroke.map(([px, py]) => [
      x + (px - (left + right) / 2) * scale,
      y + (py - (top + bottom) / 2) * scale,
    ]),
  );
}

/** Quick, Draw! keeps every stroke as a list of x and a list of y. */
const fromQuickDraw = (drawing) => drawing.map(([xs, ys]) => xs.map((x, i) => [x, ys[i]]));

/** Average ink in each cell of the grid, 0 to 1. @param {ArrayLike<number>} rgba 80 × 80 pixels */
function pool(rgba) {
  const cells = new Float32Array(GRID * GRID);
  for (let i = 0; i < RASTER * RASTER; i++) {
    const row = Math.floor(i / RASTER / CELL);
    const column = Math.floor((i % RASTER) / CELL);
    cells[row * GRID + column] += rgba[i * 4 + 3] / (255 * CELL * CELL);
  }
  return cells;
}

/** 400 inputs, 96 hidden units with ReLU, 12 outputs. Returns a softmax share for each label. */
function forward(input, { w: weights, b: biases }) {
  let layer = input;
  weights.forEach((matrix, depth) => {
    const next = [...biases[depth]];
    for (let i = 0; i < layer.length; i++) {
      if (!layer[i]) continue;
      for (let j = 0; j < next.length; j++) {
        next[j] += (layer[i] * matrix[i * next.length + j]) / WEIGHT_SCALE;
      }
    }
    const isLast = depth === weights.length - 1;
    layer = isLast ? next : next.map((value) => Math.max(0, value));
  });
  const highest = Math.max(...layer);
  const exponentials = layer.map((value) => Math.exp(value - highest));
  const total = exponentials.reduce((sum, value) => sum + value, 0);
  return exponentials.map((value) => value / total);
}

if (typeof module === "object") module.exports = { fit, forward, fromQuickDraw, pool };
