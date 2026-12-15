// Orthographic projection of a torus onto a halftone grid.
const motion = document.querySelector("#motion"),
  canvas = motion.querySelector("canvas"),
  pen = canvas.getContext("2d");
let rotate = !matchMedia("(prefers-reduced-motion: reduce)").matches,
  visible = false,
  phase = 0,
  frame;
const { cos, sin } = Math;
function paint() {
  const dots = new Float32Array(625);
  const a = 0.87 + 0.44 * sin(phase),
    b = phase * 0.58 - 0.85;
  for (let u = 0; u < 6.283; u += 0.05) {
    for (let v = 0; v < 6.283; v += 0.1) {
      const r = 7.6 + 3.68 * cos(v),
        x = r * cos(u),
        y = r * sin(u) * cos(a) - 3.68 * sin(v) * sin(a),
        z = r * sin(u) * sin(a) + 3.68 * sin(v) * cos(a);
      const i =
        Math.round(12 + x * cos(b) - y * sin(b)) +
        25 * Math.round(12 + x * sin(b) + y * cos(b));
      dots[i] = Math.max(
        dots[i],
        0.45 + 0.03 * z + 0.32 * cos(v) * cos(u + 1) + 0.27 * sin(v),
      );
    }
  }
  pen.clearRect(0, 0, 250, 250);
  pen.fillStyle = "white";
  dots.forEach((v, i) => {
    if (v) {
      pen.beginPath();
      pen.arc(
        5 + (i % 25) * 10,
        5 + Math.floor(i / 25) * 10,
        Math.min(4.85, v * 5.25),
        0,
        Math.PI * 2,
      );
      pen.fill();
    }
  });
}
function sync() {
  clearInterval(frame);
  motion.setAttribute("aria-pressed", rotate);
  if (rotate && visible)
    frame = setInterval(() => {
      phase += 0.022;
      paint();
    }, 55);
}
new IntersectionObserver(([e]) => {
  visible = e.isIntersecting;
  sync();
}).observe(canvas);
motion.onclick = () => {
  rotate = !rotate;
  sync();
};
paint();
