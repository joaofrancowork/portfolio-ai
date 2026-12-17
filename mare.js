(() => {
  const button = document.querySelector("#motion");
  const canvas = button.querySelector("canvas");
  const pen = canvas.getContext("2d");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const cycle = Math.PI * 2;
  const ripples = [36, 61, 87];
  let playing = !reducedMotion.matches;
  let visible = false;
  let elapsed = 0;
  let startedAt;
  let frame;

  function paint(time) {
    const phase = ((time % 5600) / 5600) * cycle;
    const blend = (1 - Math.cos(phase)) / 2;
    pen.clearRect(0, 0, canvas.width, canvas.height);
    pen.fillStyle = "#f2f5e6";

    for (let x = -108; x <= 108; x += 6) {
      const wave = 4 * Math.sin(x / 16 - phase);
      for (let y = -78; y <= 78; y += 6) {
        const ring = Math.abs(Math.hypot(x, y) - 62);
        const water = Math.hypot(x, y / 0.59) - wave;
        const ripple = Math.min(
          Math.abs(water - ripples[0]),
          Math.abs(water - ripples[1]),
          Math.abs(water - ripples[2]),
        );
        const distance = Math.min(ring + blend * 12, ripple + (1 - blend) * 12);
        const opacity = 1 - distance / 9;
        if (opacity <= 0) continue;
        pen.globalAlpha = opacity;
        pen.beginPath();
        pen.arc(125 + x, 125 + y, 0.9 + opacity * 2.2, 0, cycle);
        pen.fill();
      }
    }
  }

  function tick(now) {
    elapsed = now - startedAt;
    paint(elapsed);
    frame = requestAnimationFrame(tick);
  }

  function sync() {
    cancelAnimationFrame(frame);
    button.setAttribute("aria-pressed", String(playing));
    if (playing && visible) {
      startedAt = performance.now() - elapsed;
      frame = requestAnimationFrame(tick);
    }
  }

  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(canvas);

  button.addEventListener("click", () => {
    playing = !playing;
    sync();
  });

  reducedMotion.addEventListener("change", (event) => {
    playing = !event.matches;
    sync();
  });

  paint(elapsed);
  sync();
})();
