// Fixed sample rate. All vectors are extracted from PCM, including the built-in sounds.
const rate = 22050;
function synth(id) {
  const y = new Float32Array(rate * 2);
  let seed = id + 73;
  const noise = () =>
    2 * ((seed = (seed * 16807) % 2147483647) / 2147483647) - 1;
  const group = id % 4;
  for (let k = 0; k < 16; k++) {
    const start = Math.floor((k * y.length) / 16),
      pitch = [56, 260, 480, 135][group] * (1 + 0.065 * Math.floor(id / 4));
    const hit =
      (([0x1111, 0x4141, 0x4444, 0x1525][group] |
        [0, 0x800, 0x20][Math.floor(id / 4)]) >>
        k) &
      1;
    for (let n = 0; n < rate * 0.31 && start + n < y.length; n++) {
      const t = n / rate,
        f = pitch * [1, 1.5, 1.2, 0.75][Math.floor(k / 4)];
      const tick = noise() * Math.exp(-t * 82) * (k % 2 ? 0.13 : 0.055);
      let wave = 0;
      if (hit) {
        const sine = Math.sin(
          6.283185 * (f * t + 2.2 * (1 - Math.exp(-45 * t))),
        );
        wave =
          group === 0
            ? sine * Math.exp(-17 * t)
            : group === 1
              ? (noise() + 0.33 * sine) * Math.exp(-21 * t)
              : group === 2
                ? (0.5 * noise() + 0.4 * Math.sin(f * 13 * t)) *
                  Math.exp(-48 * t)
                : Math.tanh(2.4 * Math.sin(6.283185 * f * t)) *
                  Math.exp(-10 * t);
      }
      y[start + n] += tick + wave * 0.7;
    }
  }
  return y;
}
function normal(v) {
  const d = Math.hypot(...v) || 1;
  return v.map((n) => n / d);
}
function describe(samples) {
  const energy = Array(32).fill(0),
    spectrum = Array(10).fill(0);
  for (let i = 0; i < samples.length; i++)
    energy[Math.floor((i * 32) / samples.length)] += samples[i] ** 2;
  // Goertzel power at ten log-spaced frequencies, averaged over Hann windows.
  const window = Array.from(
    { length: 512 },
    (_, j) => 0.5 - 0.5 * Math.cos((2 * Math.PI * j) / 511),
  );
  for (let i = 0; i < 10; i++) {
    const c = 2 * Math.cos((2 * Math.PI * 55 * 2 ** (0.8 * i)) / rate);
    for (let start = 0; start + 512 <= samples.length; start += 256) {
      let a = 0,
        b = 0;
      for (let j = 0; j < 512; j++) {
        const v = samples[start + j] * window[j] + c * a - b;
        b = a;
        a = v;
      }
      spectrum[i] += Math.max(0, a * a + b * b - c * a * b);
    }
  }
  return [
    normal(spectrum.map((x) => x ** 0.25)),
    normal(energy.map(Math.sqrt)),
  ];
}
function similarity(a, b, mode) {
  const cos = (u, v) => u.reduce((s, n, i) => s + n * v[i], 0);
  const timbre = cos(a[0], b[0]),
    rhythm = cos(a[1], b[1]);
  return [(timbre + rhythm) / 2, timbre, rhythm][mode];
}
function wav(samples) {
  const b = new ArrayBuffer(44 + samples.length * 2),
    v = new DataView(b);
  const str = (i, s) =>
    [...s].forEach((ch, j) => v.setUint8(i + j, ch.charCodeAt(0)));
  const u = (i, n) => v.setUint32(i, n, true);
  str(0, "RIFF");
  u(4, b.byteLength - 8);
  str(8, "WAVEfmt ");
  u(16, 16);
  u(20, 65537);
  u(24, rate);
  u(28, rate * 2);
  u(32, 16 * 65536 + 2);
  str(36, "data");
  u(40, b.byteLength - 44);
  samples.forEach((s, i) =>
    v.setInt16(
      44 + 2 * i,
      Math.round(32767 * Math.max(-1, Math.min(1, s))),
      true,
    ),
  );
  return new Blob([b], { type: "audio/wav" });
}
