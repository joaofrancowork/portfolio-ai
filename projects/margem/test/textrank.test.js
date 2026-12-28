const assert = require("node:assert/strict");
const { test } = require("node:test");
const { rankSentences, summarise } = require("../src/textrank.js");

const FRUIT = "Orange. Orange apple. Apple. Turtle.";
const total = (sentences) => sentences.reduce((sum, { score }) => sum + score, 0);

test("the sentence that shares words with the others wins", () => {
  const [best] = summarise(rankSentences(FRUIT, "en"), 1);
  assert.equal(best.line, "Orange apple.");
  assert.deepEqual(best.terms, ["orange", "apple"]);
});

test("a sentence with nothing in common scores lowest and still counts", () => {
  const ranked = rankSentences(FRUIT, "en");
  const lowest = ranked.toSorted((a, b) => a.score - b.score)[0];
  assert.equal(lowest.line, "Turtle.");
  assert.deepEqual(lowest.terms, []);
  assert.ok(Math.abs(total(ranked) - 1) < 1e-8);
});

test("a summary keeps the order of the text", () => {
  const ranked = rankSentences(FRUIT, "en");
  assert.deepEqual(
    summarise(ranked, 3).map(({ index }) => index),
    [0, 1, 2],
  );
  assert.equal(summarise(ranked, 99).length, 4);
});

test("Portuguese words keep their accents and small words are left out", () => {
  const [first] = rankSentences("A maçã é para nós. Uma maçã para eles.", "pt-PT");
  assert.deepEqual(first.terms, ["maçã"]);
});

test("one sentence has all the score", () => {
  assert.equal(rankSentences("Uma frase.", "pt-PT")[0].score, 1);
});

test("text without sentences, or with too many, is refused", () => {
  assert.throws(() => rankSentences("", "pt-PT"), RangeError);
  assert.throws(() => rankSentences("Many words. ".repeat(251), "en"), RangeError);
  assert.equal(rankSentences("Many words. ".repeat(250), "en").length, 250);
});
