(() => {
  const panel = document.querySelector(".page-panel");
  const section = document.querySelector(".farewell");
  const scene = section.querySelector(".farewell-scene");
  const motion = matchMedia("(prefers-reduced-motion: no-preference)");
  const wide = matchMedia("(min-width: 820px)");
  let frame = 0;

  const clamp = (value) => Math.min(1, Math.max(0, value));

  function render() {
    frame = 0;
    if (!motion.matches) return;
    const edge = panel.getBoundingClientRect().bottom;
    const stage = scene.getBoundingClientRect();
    const progress = clamp((stage.bottom - edge) / stage.height);
    const rounding = 1 - (1 - progress) ** 3;
    panel.style.setProperty("--reveal-inset", `${8 * rounding}px`);
    panel.style.setProperty("--reveal-radius", `${16 * rounding}px`);
    scene.style.setProperty("--scene-blur", `${wide.matches ? 5 * Math.sin(Math.PI * progress) : 0}px`);
    if (progress >= 0.65) section.classList.add("farewell-visible");
    if (progress === 0) section.classList.remove("farewell-visible");
  }

  function schedule() {
    if (motion.matches && !frame) frame = requestAnimationFrame(render);
  }

  function syncMotion() {
    document.documentElement.classList.toggle("scroll-reveal", motion.matches);
    if (motion.matches) {
      render();
    } else {
      panel.style.removeProperty("--reveal-inset");
      panel.style.removeProperty("--reveal-radius");
      scene.style.removeProperty("--scene-blur");
    }
  }

  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  motion.addEventListener("change", syncMotion);
  new ResizeObserver(schedule).observe(panel);

  /* The last photo sits fixed behind the page, so loading="lazy" can't tell it is
     still far away. It loads three screens before the end instead. */
  const photo = scene.querySelector("img");
  const nearby = new IntersectionObserver(
    ([{ isIntersecting }]) => {
      if (!isIntersecting) return;
      nearby.disconnect();
      photo.srcset = photo.dataset.srcset;
    },
    { rootMargin: "300% 0px" },
  );
  window.addEventListener("load", () => nearby.observe(section)); // by then the page has its real height
  syncMotion();
})();
