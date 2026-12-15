// Undirected weighted graph of sentences. Iteration includes dangling nodes.
const stop = new Set(
  "uma das dos com que para nas nos não por mais pelo pela seus suas como esta este isto mas aos foi eram onde quando the and for with from that this who are was were have has into their them our but its you not his her out than they there".split(
    " ",
  ),
);
function rank(text, locale) {
  const lines = Array.from(
    new Intl.Segmenter(locale, { granularity: "sentence" }).segment(text),
    (s) => s.segment.trim(),
  ).filter(Boolean);
  const n = lines.length;
  if (!n || n > 250) throw RangeError();
  const df = new Map();
  const tokens = lines.map((line) => {
    const bag = new Map();
    for (const word of line.toLowerCase().match(/[\p{L}\p{N}]+/gu) || [])
      if (word.length > 2 && !stop.has(word))
        bag.set(word, (bag.get(word) || 0) + 1);
    for (const word of bag.keys()) df.set(word, (df.get(word) || 0) + 1);
    return bag;
  });
  for (const bag of tokens) {
    let norm = 0;
    for (const [w, count] of bag) {
      const value =
        (1 + Math.log(count)) * (1 + Math.log((1 + n) / (1 + df.get(w))));
      bag.set(w, value);
      norm += value ** 2;
    }
    for (const [w, value] of bag) bag.set(w, value / Math.sqrt(norm));
  }
  const graph = Array.from({ length: n }, () => new Float64Array(n));
  const sums = new Float64Array(n);
  for (let i = 0; i < n; i++)
    for (let j = i + 1; j < n; j++) {
      let weight = 0;
      for (const [word, v] of tokens[i])
        weight += v * (tokens[j].get(word) || 0);
      graph[i][j] = graph[j][i] = weight;
      sums[i] += weight;
      sums[j] += weight;
    }
  let scores = Array(n).fill(1 / n);
  for (let iter = 0; iter < 60; iter++) {
    const dangling = scores.reduce((s, v, j) => s + (sums[j] ? 0 : v), 0);
    const next = scores.map((_, i) =>
      graph[i].reduce(
        (s, w, j) => s + (w ? (0.85 * w * scores[j]) / sums[j] : 0),
        (0.15 + 0.85 * dangling) / n,
      ),
    );
    const change = next.reduce((s, x, i) => s + Math.abs(x - scores[i]), 0);
    scores = next;
    if (change < 1e-8) break;
  }
  return lines.map((line, i) => ({
    line,
    i,
    score: scores[i],
    terms: [...tokens[i].keys()]
      .filter((w) => df.get(w) > 1)
      .sort((a, b) => df.get(b) - df.get(a))
      .slice(0, 4),
  }));
}
