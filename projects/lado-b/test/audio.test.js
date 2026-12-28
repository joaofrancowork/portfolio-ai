const assert = require("node:assert/strict");
const { test } = require("node:test");
const { SAMPLE_RATE, analyse, encodeWav, similarity, synthesise } = require("../src/audio.js");

const loops = Array.from({ length: 12 }, (_, id) => analyse(synthesise(id)));
const tone = (frequency, seconds = 1) =>
  Float32Array.from({ length: SAMPLE_RATE * seconds }, (_, i) =>
    Math.sin((2 * Math.PI * frequency * i) / SAMPLE_RATE),
  );
const loudest = ({ tone }) => tone.indexOf(Math.max(...tone));

test("a sound is identical to itself and different from another", () => {
  for (const criterion of ["mix", "tone", "rhythm"]) {
    assert.ok(Math.abs(similarity(loops[0], loops[0], criterion) - 1) < 1e-6);
    assert.ok(similarity(loops[0], loops[2], criterion) < 0.999);
  }
});

test("the mix is the average of tone and rhythm", () => {
  const [a, b] = loops;
  const average = (similarity(a, b, "tone") + similarity(a, b, "rhythm")) / 2;
  assert.equal(similarity(a, b, "mix"), average);
});

test("the built-in loops never change", () => {
  assert.deepEqual(synthesise(5), synthesise(5));
});

test("by tone, the closest loop is played on the same instrument", () => {
  loops.forEach((loop, id) => {
    const [closest] = loops
      .map((other, index) => ({ index, score: similarity(loop, other, "tone") }))
      .filter(({ index }) => index !== id)
      .sort((a, b) => b.score - a.score);
    assert.equal(closest.index % 4, id % 4);
  });
});

test("a pure tone lights up its own band", () => {
  for (const band of [2, 5, 8]) {
    assert.equal(loudest(analyse(tone(55 * 2 ** (0.8 * band)))), band);
  }
});

test("rhythm follows the silence", () => {
  const samples = tone(440);
  samples.fill(0, samples.length / 2);
  const { rhythm } = analyse(samples);
  assert.ok(rhythm.slice(0, 16).every((level) => level > 0.2));
  assert.ok(rhythm.slice(16).every((level) => level === 0));
});

test("the WAV header describes the samples, and loud ones are clipped", async () => {
  const wav = encodeWav(Float32Array.from([0, 1, -1, 3]));
  const view = new DataView(await wav.arrayBuffer());
  const text = (offset) => String.fromCharCode(...new Uint8Array(view.buffer, offset, 4));
  assert.deepEqual([text(0), text(8), text(36)], ["RIFF", "WAVE", "data"]);
  assert.equal(view.getUint16(22, true), 1);
  assert.equal(view.getUint32(24, true), SAMPLE_RATE);
  assert.equal(view.getUint32(40, true), 8);
  assert.deepEqual(
    [0, 1, 2, 3].map((i) => view.getInt16(44 + i * 2, true)),
    [0, 32767, -32767, 32767],
  );
});
