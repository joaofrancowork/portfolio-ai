const assert = require("node:assert/strict");
const rank = Function(
  require("node:fs").readFileSync(__dirname + "/rank.js", "utf8") +
    ";return rank",
)();
assert.throws(() => rank("", "pt"), RangeError);
assert.equal(rank("Uma frase.", "pt")[0].score, 1);
assert.throws(() => rank("Many words. ".repeat(251), "en"), RangeError);
const r = rank("Orange. Orange apple. Apple. Turtle.", "en");
assert.ok(Math.abs(r.reduce((a, b) => a + b.score, 0) - 1) < 1e-8);
assert.equal(r.sort((a, b) => b.score - a.score)[0].line, "Orange apple.");
