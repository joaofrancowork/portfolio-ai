const assert = require("node:assert/strict");
const { describe, synth, similarity, wav } = Function(
  require("node:fs").readFileSync(__dirname + "/audio.js", "utf8") +
    ";return {describe,synth,similarity,wav}",
)();
const x = synth(0),
  v = describe(x),
  z = describe(synth(2));
for (const i of [0, 1, 2]) {
  assert.ok(Math.abs(similarity(v, v, i) - 1) < 1e-6);
  assert.ok(similarity(v, z, i) < 0.999);
}
assert.equal(wav(x).size, 44 + 2 * x.length);
