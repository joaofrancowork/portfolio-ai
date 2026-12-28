// Sound synthesis, analysis and WAV export. Nothing here touches the page, so Node can test it.

/** Rhythm and tone as unit vectors, so a dot product between two sounds is their similarity. */
/** @typedef {{ tone: number[], rhythm: number[] }} Fingerprint */
/** @typedef {"mix" | "tone" | "rhythm"} Criterion */

const SAMPLE_RATE = 22050;

const LOOP_SECONDS = 2;
const STEPS = 16;
const HIT_SECONDS = 0.31;
const TAU = 6.283185;

const BANDS = 10;
const LOWEST_BAND = 55;
const OCTAVES_PER_BAND = 0.8;
const WINDOW = 512;
const HOP = 256;
const TIME_BINS = 32;

/** The same noise on every visit, so the built-in loops never change. */
function seededNoise(seed) {
  let state = seed;
  return () => {
    state = (state * 16807) % 2147483647;
    return 2 * (state / 2147483647) - 1;
  };
}

/** A sine that starts high and falls, like the skin of a drum. */
const thump = (frequency, time) =>
  Math.sin(TAU * (frequency * time + 2.2 * (1 - Math.exp(-45 * time))));

/** Four instruments. Each has a pitch, a 16-step pattern (one bit per step) and a voice. */
const INSTRUMENTS = [
  {
    pitch: 56,
    pattern: 0x1111,
    voice: (frequency, time) => thump(frequency, time) * Math.exp(-17 * time),
  },
  {
    pitch: 260,
    pattern: 0x4141,
    voice: (frequency, time, noise) =>
      (noise() + 0.33 * thump(frequency, time)) * Math.exp(-21 * time),
  },
  {
    pitch: 480,
    pattern: 0x4444,
    voice: (frequency, time, noise) =>
      (0.5 * noise() + 0.4 * Math.sin(frequency * 13 * time)) * Math.exp(-48 * time),
  },
  {
    pitch: 135,
    pattern: 0x1525,
    voice: (frequency, time) =>
      Math.tanh(2.4 * Math.sin(TAU * frequency * time)) * Math.exp(-10 * time),
  },
];
/** Each instrument returns three times, a little higher and with an extra hit. */
const EXTRA_HITS = [0, 0x800, 0x20];
const MELODY = [1, 1.5, 1.2, 0.75];

/**
 * One of the twelve built-in loops.
 * @param {number} id 0 to 11
 */
function synthesise(id) {
  const samples = new Float32Array(SAMPLE_RATE * LOOP_SECONDS);
  const noise = seededNoise(id + 73);
  const variation = Math.floor(id / INSTRUMENTS.length);
  const { pitch, pattern, voice } = INSTRUMENTS[id % INSTRUMENTS.length];
  const hits = pattern | EXTRA_HITS[variation];

  for (let step = 0; step < STEPS; step++) {
    const start = Math.floor((step * samples.length) / STEPS);
    const frequency = pitch * (1 + 0.065 * variation) * MELODY[Math.floor(step / 4)];
    const isHit = (hits >> step) & 1;
    const tickLevel = step % 2 ? 0.13 : 0.055;
    for (let n = 0; n < SAMPLE_RATE * HIT_SECONDS && start + n < samples.length; n++) {
      const time = n / SAMPLE_RATE;
      const tick = noise() * Math.exp(-time * 82) * tickLevel;
      const hit = isHit ? voice(frequency, time, noise) : 0;
      samples[start + n] += tick + hit * 0.7;
    }
  }
  return samples;
}

function toUnit(vector) {
  const length = Math.hypot(...vector) || 1;
  return vector.map((value) => value / length);
}

/** Goertzel power at one frequency: cheaper than a whole FFT when only ten bands are needed. */
function bandPower(samples, frequency, hann) {
  const coefficient = 2 * Math.cos((2 * Math.PI * frequency) / SAMPLE_RATE);
  let power = 0;
  for (let start = 0; start + WINDOW <= samples.length; start += HOP) {
    let last = 0;
    let beforeLast = 0;
    for (let i = 0; i < WINDOW; i++) {
      const next = samples[start + i] * hann[i] + coefficient * last - beforeLast;
      beforeLast = last;
      last = next;
    }
    power += Math.max(0, last * last + beforeLast * beforeLast - coefficient * last * beforeLast);
  }
  return power;
}

/**
 * Tone is the energy at ten log-spaced frequencies. Rhythm is the loudness in 32 slices of time.
 * @param {Float32Array} samples mono, at SAMPLE_RATE
 * @returns {Fingerprint}
 */
function analyse(samples) {
  const hann = Array.from(
    { length: WINDOW },
    (_, i) => 0.5 - 0.5 * Math.cos((2 * Math.PI * i) / (WINDOW - 1)),
  );
  const spectrum = Array.from({ length: BANDS }, (_, band) =>
    bandPower(samples, LOWEST_BAND * 2 ** (OCTAVES_PER_BAND * band), hann),
  );
  const energy = Array(TIME_BINS).fill(0);
  for (let i = 0; i < samples.length; i++) {
    energy[Math.floor((i * TIME_BINS) / samples.length)] += samples[i] ** 2;
  }
  return {
    tone: toUnit(spectrum.map((power) => power ** 0.25)),
    rhythm: toUnit(energy.map(Math.sqrt)),
  };
}

const dot = (a, b) => a.reduce((sum, value, i) => sum + value * b[i], 0);

/** @param {Fingerprint} a @param {Fingerprint} b @param {Criterion} criterion */
function similarity(a, b, criterion) {
  if (criterion !== "mix") return dot(a[criterion], b[criterion]);
  return (dot(a.tone, b.tone) + dot(a.rhythm, b.rhythm)) / 2;
}

/** @param {Float32Array} samples @returns {Blob} 16-bit mono WAV */
function encodeWav(samples) {
  const HEADER = 44;
  const buffer = new ArrayBuffer(HEADER + samples.length * 2);
  const view = new DataView(buffer);
  const writeText = (offset, text) => {
    for (let i = 0; i < text.length; i++) view.setUint8(offset + i, text.charCodeAt(i));
  };

  writeText(0, "RIFF");
  view.setUint32(4, buffer.byteLength - 8, true);
  writeText(8, "WAVEfmt ");
  view.setUint32(16, 16, true); // size of the format block
  view.setUint16(20, 1, true); // PCM
  view.setUint16(22, 1, true); // channels
  view.setUint32(24, SAMPLE_RATE, true);
  view.setUint32(28, SAMPLE_RATE * 2, true); // bytes per second
  view.setUint16(32, 2, true); // bytes per sample
  view.setUint16(34, 16, true); // bits per sample
  writeText(36, "data");
  view.setUint32(40, samples.length * 2, true);
  samples.forEach((sample, i) => {
    const clipped = Math.max(-1, Math.min(1, sample));
    view.setInt16(HEADER + 2 * i, Math.round(32767 * clipped), true);
  });
  return new Blob([buffer], { type: "audio/wav" });
}

if (typeof module === "object") {
  module.exports = { SAMPLE_RATE, analyse, encodeWav, similarity, synthesise };
}
