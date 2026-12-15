const assert = require("node:assert/strict");
const { lab, rgb, palette } = Function(
  require("node:fs").readFileSync(__dirname + "/colors.js", "utf8") +
    ";return {lab,rgb,palette}",
)();
for (const x of [
  [0, 0, 0],
  [255, 255, 255],
  [234, 66, 2],
])
  assert.deepEqual(rgb(lab(...x)), x);
assert.deepEqual(palette([10, 20, 40, 0], 4), []);
assert.equal(palette([180, 72, 5, 255], 5).length, 1);
assert.equal(palette([255, 0, 0, 255, 0, 255, 0, 255], 5)[0].weight, 0.5);
