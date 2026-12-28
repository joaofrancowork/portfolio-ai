// The page: a sheet of paper, and three guesses that change after every stroke.

const $ = (selector) => document.querySelector(selector);
const english = new URLSearchParams(location.search).get("lang") === "en";
const t = (pt, en) => (english ? en : pt);

const PORTUGUESE = [
  "estrela",
  "peixe",
  "casa",
  "flor",
  "bicicleta",
  "maçã",
  "guarda-chuva",
  "lua",
  "olho",
  "árvore",
  "nuvem",
  "sol",
];
const names = t(PORTUGUESE, network.labels);
const FIRST_SAMPLE = 3;
const GUESSES = 3;
const PIXEL_RATIO = 2;

const paper = $("canvas");
const ink = paper.getContext("2d");
const raster = document.createElement("canvas");
raster.width = raster.height = RASTER;
const pen = raster.getContext("2d");

/** @type {Stroke[]} */
let strokes = [];
let showingSample = true;
let activePointer = null;
let sampleLabel = FIRST_SAMPLE;
let samplesShown = 0;

function trace(context, stroke) {
  context.beginPath();
  for (const [x, y] of stroke) context.lineTo(x, y);
  context.stroke();
}

/** @param {Stroke[]} drawing @returns {{ label: number, share: number }[]} the best guess first */
function classify(drawing) {
  pen.clearRect(0, 0, RASTER, RASTER);
  pen.lineWidth = 4;
  pen.lineJoin = "round";
  const centred = fit(drawing, { size: 64, x: RASTER / 2, y: RASTER / 2 });
  for (const stroke of centred) trace(pen, stroke);
  const { data } = pen.getImageData(0, 0, RASTER, RASTER);
  return forward(pool(data), network)
    .map((share, label) => ({ label, share }))
    .sort((a, b) => b.share - a.share);
}

function drawPaper() {
  ink.clearRect(0, 0, paper.width, paper.height);
  ink.lineWidth = 5;
  ink.strokeStyle = "#1537bc";
  ink.lineCap = ink.lineJoin = "round";
  for (const stroke of strokes) trace(ink, stroke);
}

function render() {
  drawPaper();
  const hasLine = strokes.some((stroke) => stroke.length > 1);
  const guesses = hasLine ? classify(strokes).slice(0, GUESSES) : [];
  $("h2").textContent = hasLine ? `${names[guesses[0].label]}?` : "…";
  $("#scores").replaceChildren(
    ...(hasLine
      ? guesses.flatMap(guessRow)
      : [t("Desenha uma das 12 formas.", "Draw one of the 12 shapes.")]),
  );
}

function guessRow({ label, share }) {
  const row = document.createElement("div");
  const percentage = document.createElement("b");
  const bar = document.createElement("progress");
  row.className = "score";
  percentage.textContent = `${Number((100 * share).toFixed(1))}%`;
  row.append(names[label], percentage);
  bar.max = 1;
  bar.value = share;
  bar.ariaLabel = names[label];
  return [row, bar];
}

const middleOfPaper = () => ({
  size: Math.min(paper.clientWidth * 0.71, paper.clientHeight * 0.69),
  x: paper.clientWidth / 2,
  y: paper.clientHeight * 0.43,
});

function showSample(label) {
  const drawings = network.examples[label];
  showingSample = true;
  sampleLabel = label;
  strokes = fit(fromQuickDraw(drawings[samplesShown++ % drawings.length]), middleOfPaper());
  render();
}

function resize() {
  const previousWidth = paper.width / PIXEL_RATIO;
  paper.width = paper.clientWidth * PIXEL_RATIO;
  paper.height = paper.clientHeight * PIXEL_RATIO;
  ink.scale(PIXEL_RATIO, PIXEL_RATIO);
  if (strokes.length && previousWidth !== paper.clientWidth)
    strokes = fit(strokes, middleOfPaper());
  render();
}

function pointFrom({ clientX, clientY }) {
  const { left, top } = paper.getBoundingClientRect();
  return [clientX - left, clientY - top];
}

function translate() {
  document.documentElement.lang = t("pt-PT", "en");
  $("#intro").textContent = t(
    "Desenha. Uma rede neuronal tenta adivinhar o que é.",
    "Draw something. A neural network tries to guess what it is.",
  );
  $("#guess").textContent = t("O MEU PALPITE", "MY GUESS");
  $("#try").textContent = t("EXEMPLOS PARA TESTAR", "TRY A SAMPLE");
  $("#clear").textContent = t("Limpar", "Clear");
  $("#undo").ariaLabel = t("Desfazer", "Undo");
  $("#shuffle").textContent = t("Outro exemplo ↗", "Shuffle ↗");
  $("#metric").textContent = `2037 / 2400 ${t("acertos no Chrome", "correct in Chrome")}`;
  $("#metric").title = t(
    "Teste no Chrome com desenhos Quick, Draw!. As percentagens indicam a distribuição softmax.",
    "Chrome test on Quick, Draw! sketches. Percentages are softmax scores.",
  );
  $("nav").replaceChildren(
    ...names.map((name, label) => {
      const button = document.createElement("button");
      button.textContent = name;
      button.onclick = () => showSample(label);
      return button;
    }),
  );
}

paper.onpointerdown = (event) => {
  if (activePointer !== null) return;
  activePointer = event.pointerId;
  paper.setPointerCapture(activePointer);
  if (showingSample) strokes = [];
  showingSample = false;
  strokes.push([pointFrom(event)]);
  drawPaper();
};
paper.onpointermove = (event) => {
  if (activePointer !== event.pointerId) return;
  strokes.at(-1).push(pointFrom(event));
  drawPaper();
};
paper.onlostpointercapture = () => {
  activePointer = null;
  render();
};
$("#undo").onclick = () => {
  strokes.pop();
  render();
};
$("#clear").onclick = () => {
  strokes = [];
  render();
};
$("#shuffle").onclick = () => {
  const others = names.length - 1;
  showSample((sampleLabel + 1 + Math.floor(Math.random() * others)) % names.length);
};

translate();
resize();
showSample(FIRST_SAMPLE);
new ResizeObserver(resize).observe(paper);
