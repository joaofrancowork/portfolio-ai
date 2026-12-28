// Extractive summaries with TF-IDF and TextRank. Nothing here touches the page, so Node can test it.

/** @typedef {{ line: string, index: number, score: number, terms: string[] }} Sentence */

const MAX_SENTENCES = 250;
const MAX_TERMS = 4;
const DAMPING = 0.85;
const MAX_PASSES = 60;
const SETTLED = 1e-8;

const STOP_WORDS = new Set([
  ..."uma das dos com que para nas nos não por mais pelo pela seus suas como esta este".split(" "),
  ..."isto mas aos foi eram onde quando".split(" "),
  ..."the and for with from that this who are was were have has into their them our but".split(" "),
  ..."its you not his her out than they there".split(" "),
]);

/** @param {string} text @param {string} locale */
function splitSentences(text, locale) {
  const segments = new Intl.Segmenter(locale, { granularity: "sentence" }).segment(text);
  return Array.from(segments, ({ segment }) => segment.trim()).filter(Boolean);
}

/** @param {string} line @returns {Map<string, number>} */
function countWords(line) {
  const counts = new Map();
  for (const word of line.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? []) {
    if (word.length > 2 && !STOP_WORDS.has(word)) counts.set(word, (counts.get(word) ?? 0) + 1);
  }
  return counts;
}

/** Unit-length TF-IDF vectors, so a dot product between two of them is their cosine similarity. */
function toVectors(counts, documentFrequency) {
  return counts.map((words) => {
    const weights = [...words].map(([word, count]) => {
      const rarity = 1 + Math.log((1 + counts.length) / (1 + documentFrequency.get(word)));
      return [word, (1 + Math.log(count)) * rarity];
    });
    const norm = Math.sqrt(weights.reduce((sum, [, weight]) => sum + weight ** 2, 0));
    return new Map(weights.map(([word, weight]) => [word, weight / norm]));
  });
}

/** An undirected graph: how similar each pair of sentences is, and the total for each one. */
function connect(vectors) {
  const size = vectors.length;
  const edges = Array.from({ length: size }, () => new Float64Array(size));
  const totals = new Float64Array(size);
  for (let i = 0; i < size; i++) {
    for (let j = i + 1; j < size; j++) {
      let similarity = 0;
      for (const [word, weight] of vectors[i]) similarity += weight * (vectors[j].get(word) ?? 0);
      edges[i][j] = edges[j][i] = similarity;
      totals[i] += similarity;
      totals[j] += similarity;
    }
  }
  return { edges, totals };
}

/** PageRank by power iteration. Sentences without links share their score with everyone. */
function centrality({ edges, totals }) {
  const size = totals.length;
  let scores = Array(size).fill(1 / size);
  for (let pass = 0; pass < MAX_PASSES; pass++) {
    const previous = scores;
    const unlinked = previous.reduce((sum, score, j) => sum + (totals[j] ? 0 : score), 0);
    const base = (0.15 + DAMPING * unlinked) / size;
    scores = previous.map((_, i) =>
      edges[i].reduce(
        (sum, weight, j) => sum + (weight ? (DAMPING * weight * previous[j]) / totals[j] : 0),
        base,
      ),
    );
    const change = scores.reduce((sum, score, i) => sum + Math.abs(score - previous[i]), 0);
    if (change < SETTLED) break;
  }
  return scores;
}

/**
 * Scores every sentence by how central it is to the text.
 * @param {string} text @param {string} locale
 * @returns {Sentence[]} in the order of the text. `terms` are its words that appear elsewhere too
 * @throws {RangeError} when there are no sentences or more than 250
 */
function rankSentences(text, locale) {
  const lines = splitSentences(text, locale);
  if (!lines.length || lines.length > MAX_SENTENCES) {
    throw new RangeError(`Expected 1 to ${MAX_SENTENCES} sentences, got ${lines.length}`);
  }
  const counts = lines.map(countWords);
  const documentFrequency = new Map();
  for (const words of counts) {
    for (const word of words.keys()) {
      documentFrequency.set(word, (documentFrequency.get(word) ?? 0) + 1);
    }
  }
  const scores = centrality(connect(toVectors(counts, documentFrequency)));
  return lines.map((line, index) => ({
    line,
    index,
    score: scores[index],
    terms: [...counts[index].keys()]
      .filter((word) => documentFrequency.get(word) > 1)
      .sort((a, b) => documentFrequency.get(b) - documentFrequency.get(a))
      .slice(0, MAX_TERMS),
  }));
}

/** The most central sentences, back in the order the author wrote them. */
function summarise(sentences, length) {
  return [...sentences]
    .sort((a, b) => b.score - a.score)
    .slice(0, length)
    .sort((a, b) => a.index - b.index);
}

if (typeof module === "object") module.exports = { rankSentences, summarise };
