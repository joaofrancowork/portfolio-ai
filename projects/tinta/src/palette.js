// Palette extraction in OKLab. Nothing here touches the page, so Node can test it.

/** @typedef {[number, number, number]} Triple */
/** @typedef {{ rgb: Triple, weight: number }} Swatch */

const MIN_ALPHA = 100;
const MAX_PASSES = 24;
/** Squared OKLab distance under which two colours are treated as the same one. */
const SAME_COLOUR = 0.00015;
const SETTLED = 1e-8;

/** @param {number} channel sRGB, 0 to 255 */
function toLinear(channel) {
  const value = channel / 255;
  return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
}

/** @param {number} value linear light, clipped to what a screen can show */
function toChannel(value) {
  const encoded = value <= 0.0031308 ? 12.92 * value : 1.055 * value ** (1 / 2.4) - 0.055;
  return Math.round(255 * Math.max(0, Math.min(1, encoded)));
}

// Matrices published by Björn Ottosson: https://bottosson.github.io/posts/oklab/

/** @returns {Triple} lightness, green to red, blue to yellow */
function rgbToOklab(red, green, blue) {
  const r = toLinear(red);
  const g = toLinear(green);
  const b = toLinear(blue);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
}

/** @param {Triple} colour @returns {Triple} sRGB, 0 to 255 */
function oklabToRgb([lightness, a, b]) {
  const l = (lightness + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (lightness - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (lightness - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    toChannel(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s),
    toChannel(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s),
    toChannel(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s),
  ];
}

/** @param {Triple} p @param {Triple} q */
function squaredDistance(p, q) {
  return (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2 + (p[2] - q[2]) ** 2;
}

/** @param {Triple} point @param {Triple[]} centres */
function nearest(point, centres) {
  let index = 0;
  let distance = Infinity;
  centres.forEach((centre, i) => {
    const candidate = squaredDistance(point, centre);
    if (candidate < distance) {
      distance = candidate;
      index = i;
    }
  });
  return { index, distance };
}

/**
 * Farthest-first seeds: each new centre is the point furthest from the ones already chosen.
 * There is no randomness, so a picture always gives the same palette. It stops early when every
 * remaining colour is close to a centre.
 * @param {Triple[]} points @param {number} limit
 */
function chooseSeeds(points, limit) {
  const seeds = [points[0]];
  while (seeds.length < limit) {
    let furthest = null;
    let record = SAME_COLOUR;
    for (const point of points) {
      const { distance } = nearest(point, seeds);
      if (distance > record) {
        record = distance;
        furthest = point;
      }
    }
    if (!furthest) break;
    seeds.push(furthest);
  }
  return seeds;
}

/**
 * K-means over the opaque pixels of an image.
 * @param {ArrayLike<number>} pixels RGBA bytes, as in ImageData
 * @param {number} limit the most colours to return
 * @returns {Swatch[]} the most common colour first
 */
function extractPalette(pixels, limit) {
  const points = [];
  for (let i = 0; i < pixels.length; i += 4) {
    if (pixels[i + 3] > MIN_ALPHA) {
      points.push(rgbToOklab(pixels[i], pixels[i + 1], pixels[i + 2]));
    }
  }
  if (!points.length) return [];

  let centres = chooseSeeds(points, limit);
  let clusters = [];
  for (let pass = 0; pass < MAX_PASSES; pass++) {
    clusters = centres.map(() => ({ size: 0, sum: [0, 0, 0] }));
    for (const point of points) {
      const cluster = clusters[nearest(point, centres).index];
      cluster.size++;
      for (let axis = 0; axis < 3; axis++) cluster.sum[axis] += point[axis];
    }
    const previous = centres;
    centres = clusters.map(({ size, sum }, i) =>
      size ? sum.map((total) => total / size) : previous[i],
    );
    if (centres.every((centre, i) => squaredDistance(centre, previous[i]) < SETTLED)) break;
  }

  return centres
    .map((centre, i) => ({ rgb: oklabToRgb(centre), weight: clusters[i].size / points.length }))
    .filter(({ weight }) => weight > 0)
    .sort((a, b) => b.weight - a.weight);
}

if (typeof module === "object") {
  module.exports = { extractPalette, oklabToRgb, rgbToOklab, toLinear };
}
