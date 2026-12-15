const $ = (q) => document.querySelector(q),
  en = location.search.includes("lang=en"),
  t = (pt, eng) => (en ? eng : pt);
document.documentElement.lang = t("pt-PT", "en");
const names = en
  ? network.labels
  : "estrela peixe casa flor bicicleta maçã guarda-chuva lua olho árvore nuvem sol".split(
      " ",
    );
const c = $("canvas"),
  ctx = c.getContext("2d"),
  buf = document.createElement("canvas"),
  pen = buf.getContext("2d");
buf.width = buf.height = 80;
let lines = [],
  demo = true,
  active = null,
  id = 3,
  variant = 0;
function stroke(context, line) {
  context.beginPath();
  for (const [x, y] of line) context.lineTo(x, y);
  context.stroke();
}
function fit(lines, size, x, y) {
  const points = lines.flat(),
    xs = points.map((p) => p[0]),
    ys = points.map((p) => p[1]);
  const l = Math.min(...xs),
    r = Math.max(...xs),
    u = Math.min(...ys),
    b = Math.max(...ys);
  const s = size / Math.max(r - l, b - u, 1);
  return lines.map((line) =>
    line.map(([i, j]) => [
      x + (i - (l + r) / 2) * s,
      y + (j - (u + b) / 2) * s,
    ]),
  );
}
function predict() {
  pen.clearRect(0, 0, 80, 80);
  pen.lineWidth = 4;
  pen.lineJoin = "round";
  fit(lines, 64, 40, 40).forEach((l) => stroke(pen, l));
  const rgba = pen.getImageData(0, 0, 80, 80).data;
  let a = new Float32Array(400);
  for (let i = 0; i < 6400; i++)
    a[Math.floor(i / 320) * 20 + Math.floor((i % 80) / 4)] +=
      rgba[i * 4 + 3] / 4080;
  network.w.forEach((weights, k) => {
    const v = network.b[k].slice();
    for (let i = 0; i < a.length; i++)
      if (a[i])
        for (let j = 0; j < v.length; j++)
          v[j] += (a[i] * weights[i * v.length + j]) / 10000;
    a = k ? v : v.map((n) => Math.max(0, n));
  });
  const max = Math.max(...a),
    p = a.map((n) => Math.exp(n - max)),
    sum = p.reduce((a, b) => a + b);
  return p.map((v, i) => [names[i], v / sum]).sort((a, b) => b[1] - a[1]);
}
function draw() {
  ctx.clearRect(0, 0, c.width, c.height);
  ctx.lineWidth = 5;
  ctx.strokeStyle = "#1537bc";
  ctx.lineCap = ctx.lineJoin = "round";
  lines.forEach((l) => stroke(ctx, l));
}
function update() {
  draw();
  const top = lines.some((l) => l.length > 1) ? predict().slice(0, 3) : [];
  $("h2").textContent = top.length ? top[0][0] + "?" : "…";
  $("#scores").innerHTML =
    top
      .map(
        ([name, v]) =>
          '<div class="score">' +
          name +
          "<b>" +
          Number((100 * v).toFixed(1)) +
          '%</b></div><progress max="1" value="' +
          v +
          '"></progress>',
      )
      .join("") ||
    t("Desenha uma das 12 formas.", "Draw one of the 12 shapes.");
}
function sample(i) {
  demo = true;
  id = i;
  const ex = network.examples[id][variant++ % 5];
  lines = fit(
    ex.map(([x, y]) => x.map((a, j) => [a, y[j]])),
    Math.min(c.clientWidth * 0.71, c.clientHeight * 0.69),
    c.clientWidth / 2,
    c.clientHeight * 0.43,
  );
  update();
}
function resize() {
  let old = c.width / 2;
  c.width = c.clientWidth * 2;
  c.height = c.clientHeight * 2;
  ctx.scale(2, 2);
  if (lines.length && old !== c.clientWidth)
    lines = fit(
      lines,
      Math.min(c.clientWidth * 0.72, c.clientHeight * 0.7),
      c.clientWidth / 2,
      c.clientHeight * 0.43,
    );
  update();
}
const pos = (e) => {
  let r = c.getBoundingClientRect();
  return [e.clientX - r.left, e.clientY - r.top];
};
c.onpointerdown = (e) => {
  if (active !== null) return;
  active = e.pointerId;
  c.setPointerCapture(active);
  if (demo) lines = [];
  demo = false;
  lines.push([pos(e)]);
  draw();
};
c.onpointermove = (e) => {
  if (active === e.pointerId) {
    lines.at(-1).push(pos(e));
    draw();
  }
};
c.onlostpointercapture = () => {
  active = null;
  update();
};
$("#undo").onclick = () => {
  lines.pop();
  update();
};
$("#clear").onclick = () => {
  lines = [];
  update();
};
$("#shuffle").onclick = () =>
  sample((id + 1 + Math.floor(Math.random() * 11)) % 12);
$("#intro").textContent = t(
  "Desenha. Uma rede neuronal tenta adivinhar o que é.",
  "Draw something. A neural network tries to guess what it is.",
);
$("#guess").textContent = t("O MEU PALPITE", "MY GUESS");
$("#try").textContent = t("EXEMPLOS PARA TESTAR", "TRY A SAMPLE");
$("#clear").textContent = t("Limpar", "Clear");
$("#undo").ariaLabel = t("Desfazer", "Undo");
$("#shuffle").textContent = t("Outro exemplo ↗", "Shuffle ↗");
$("#metric").textContent =
  "2037 / 2400 " + t("acertos no Chrome", "correct in Chrome");
$("#metric").title = t(
  "Teste no Chrome com desenhos Quick, Draw!. As percentagens indicam a distribuição softmax.",
  "Chrome test on Quick, Draw! sketches. Percentages are softmax scores.",
);
names.forEach((name, i) => {
  const b = document.createElement("button");
  b.textContent = name;
  b.onclick = () => sample(i);
  $("nav").append(b);
});
resize();
sample(3);
new ResizeObserver(resize).observe(c);
