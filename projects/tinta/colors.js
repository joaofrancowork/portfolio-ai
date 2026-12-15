// sRGB ↔ OKLab, matrices from Björn Ottosson (https://bottosson.github.io/posts/oklab/).
function linear(n) {
  n /= 255;
  return n <= 0.04045 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4;
}
function gamma(n) {
  return Math.round(
    255 *
      Math.max(
        0,
        Math.min(
          1,
          n <= 0.0031308 ? 12.92 * n : 1.055 * n ** (1 / 2.4) - 0.055,
        ),
      ),
  );
}
function lab(r, g, b) {
  r = linear(r);
  g = linear(g);
  b = linear(b);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b),
    m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b),
    s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
}
function rgb([L, a, b]) {
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3,
    m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3,
    s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ].map(gamma);
}
const distance = (a, b) =>
  (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2;
function palette(data, k) {
  const points = [];
  for (let i = 0; i < data.length; i += 4)
    if (data[i + 3] > 100) points.push(lab(data[i], data[i + 1], data[i + 2]));
  if (!points.length) return [];
  let centers = [points[0]],
    bins;
  while (centers.length < k) {
    let max = 0.00015,
      far;
    for (const x of points) {
      let d = Infinity;
      for (const y of centers) d = Math.min(distance(x, y), d);
      if (d > max) {
        max = d;
        far = x;
      }
    }
    if (!far) break;
    centers.push(far);
  }
  for (let pass = 0; pass < 24; pass++) {
    bins = centers.map(() => ({ n: 0, sum: [0, 0, 0] }));
    for (const x of points) {
      let best = Infinity,
        index = 0;
      centers.forEach((v, i) => {
        const d = distance(x, v);
        if (d < best) {
          best = d;
          index = i;
        }
      });
      bins[index].n++;
      for (let j = 0; j < 3; j++) bins[index].sum[j] += x[j];
    }
    const next = bins.map((b, i) =>
      b.n ? b.sum.map((v) => v / b.n) : centers[i],
    );
    const stable = next.every((v, i) => distance(v, centers[i]) < 1e-8);
    centers = next;
    if (stable) break;
  }
  return centers
    .map((x, i) => ({ rgb: rgb(x), weight: bins[i].n / points.length }))
    .filter((c) => c.weight > 0)
    .sort((a, b) => b.weight - a.weight);
}
