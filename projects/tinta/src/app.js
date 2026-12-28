// The page: a picture on the left, its colours on the right, and two ways to take them away.

const $ = (selector) => document.querySelector(selector);
const english = new URLSearchParams(location.search).get("lang") === "en";
const t = (pt, en) => (english ? en : pt);

const MAX_SIDE = 2500;
const SAMPLE_SIDE = 122;
const POSTER = { width: 1400, height: 1700, paper: "#f4efe4", ink: "#171915" };

const LANDSCAPES = [
  {
    title: "Costa",
    sky: "#ffb68f",
    sun: "#fff2c4",
    land: "#d14520",
    sea: "#1941ac",
    foam: "#70c1c6",
    rock: "#24271d",
  },
  {
    title: "Serra",
    sky: "#b2d8e5",
    sun: "#ff572c",
    land: "#187a62",
    sea: "#143636",
    foam: "#f4e3ba",
    rock: "#362961",
  },
  {
    title: "Poente",
    sky: "#282350",
    sun: "#ffd77e",
    land: "#752947",
    sea: "#cf4351",
    foam: "#e79881",
    rock: "#23172c",
  },
];

const picture = $("#photo canvas");
const brush = picture.getContext("2d");
const thumbnail = document.createElement("canvas");
const reader = thumbnail.getContext("2d", { willReadFrequently: true });

let landscape = 0;
let title = "";
let sample = new Uint8ClampedArray();
let swatches = [];

/** The same numbers on every visit, so a landscape always looks the same. */
function seededRandom(seed) {
  let state = seed;
  return () => {
    state = (state * 16807) % 2147483647;
    return state / 2147483647;
  };
}

function fillRect(colour, x, y, width, height) {
  brush.fillStyle = colour;
  brush.fillRect(x, y, width, height);
}

function fillPolygon(colour, points) {
  brush.fillStyle = colour;
  brush.beginPath();
  for (const [x, y] of points) brush.lineTo(x, y);
  brush.closePath();
  brush.fill();
}

// biome-ignore format: coordinates read better as pairs on a line
const SHAPES = {
  hills: [[0, 230], [145, 294], [260, 391], [374, 409], [434, 492], [533, 520], [600, 580], [0, 580]],
  cliff: [[0, 330], [146, 431], [233, 550], [390, 601], [0, 625]],
  shore: [[1200, 590], [1049, 618], [945, 718], [855, 732], [744, 878], [411, 984], [1200, 984]],
  rocks: [[1200, 670], [1083, 709], [997, 861], [776, 984], [1200, 984]],
};

function drawLandscape() {
  const { sky, sun, land, sea, foam, rock, ...scene } = LANDSCAPES[landscape];
  const random = seededRandom(9);
  title = scene.title;
  picture.width = 1200;
  picture.height = 984;

  fillRect(sky, 0, 0, 1200, 984);
  brush.fillStyle = sun;
  brush.beginPath();
  brush.arc(762 - 100 * landscape, 340, 209, 0, Math.PI * 2);
  brush.fill();
  fillRect(sea, 0, 497, 1200, 500);
  fillPolygon(land, SHAPES.hills);
  fillPolygon(rock, SHAPES.cliff);
  drawWaves(foam, sun, random);
  drawBirds(rock);
  fillPolygon(land, SHAPES.shore);
  fillPolygon(rock, SHAPES.rocks);
  drawGrain(random);
  readPicture();
}

function drawWaves(foam, sun, random) {
  for (let i = 0; i < 105; i++) {
    const y = 510 + random() * 450;
    const x = random() * 1200;
    const isOnLand = x < 600 && y < 625;
    if (isOnLand) continue;
    fillPolygon(i % 3 ? foam : sun, [
      [x, y],
      [x + 10 + random() * 125, y - 4],
      [x + 28, y + random() * 10],
    ]);
  }
}

function drawBirds(colour) {
  brush.strokeStyle = colour;
  brush.lineWidth = 7;
  for (const [x, y] of [
    [420, 160],
    [340, 229],
    [260, 125],
  ]) {
    brush.beginPath();
    brush.moveTo(x - 38, y);
    brush.quadraticCurveTo(x - 20, y - 5, x, y + 12);
    brush.quadraticCurveTo(x + 14, y - 7, x + 39, y - 12);
    brush.stroke();
  }
}

function drawGrain(random) {
  for (let i = 0; i < 33000; i++) {
    brush.globalAlpha = random() * 0.16;
    fillRect(i % 2 ? "#fff" : "#111", random() * 1200, random() * 984, 2, 2);
  }
  brush.globalAlpha = 1;
}

/** K-means runs on a small copy. The full picture is only needed for the poster. */
function readPicture() {
  const scale = SAMPLE_SIDE / Math.max(picture.width, picture.height);
  thumbnail.width = Math.max(1, Math.round(picture.width * scale));
  thumbnail.height = Math.max(1, Math.round(picture.height * scale));
  reader.drawImage(picture, 0, 0, thumbnail.width, thumbnail.height);
  sample = reader.getImageData(0, 0, thumbnail.width, thumbnail.height).data;
  render();
}

async function openPicture(file) {
  const image = await createImageBitmap(file);
  const scale = Math.min(1, MAX_SIDE / Math.max(image.width, image.height));
  picture.width = Math.max(1, Math.round(image.width * scale));
  picture.height = Math.max(1, Math.round(image.height * scale));
  brush.drawImage(image, 0, 0, picture.width, picture.height);
  image.close();
  title = file.name.replace(/\.[^.]+$/, "").slice(0, 35);
  readPicture();
}

const toHex = ({ rgb }) =>
  `#${rgb.map((channel) => channel.toString(16).padStart(2, "0")).join("")}`.toUpperCase();

/** Black or white, whichever reads better on the colour (WCAG relative luminance). */
function inkFor({ rgb }) {
  const [red, green, blue] = rgb.map(toLinear);
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue > 0.18 ? "#000" : "#fff";
}

function render() {
  const limit = $("#range").value;
  swatches = extractPalette(sample, Number(limit));
  $("#count").textContent = limit;
  $("#swatches").replaceChildren(...swatches.map(swatchButton));
  $("#export").disabled = $("#css").disabled = !swatches.length;
  $("#status").textContent = swatches.length
    ? t("Clica numa cor para copiar o HEX.", "Click a colour to copy its HEX value.")
    : t("Imagem transparente. Escolhe outra.", "Transparent image. Pick another.");
}

function swatchButton(swatch) {
  const hex = toHex(swatch);
  const button = document.createElement("button");
  const share = document.createElement("small");
  share.textContent = `${Number((swatch.weight * 100).toFixed(1))}%　 ⧉`;
  button.append(hex, share);
  button.style.background = hex;
  button.style.color = inkFor(swatch);
  button.onclick = () => copy(hex);
  return button;
}

async function copy(hex) {
  try {
    await navigator.clipboard.writeText(hex);
    $("#status").textContent = `${hex} ${t("copiado", "copied")}`;
  } catch {
    // The clipboard is blocked on some browsers and in embedded pages.
    prompt(t("Copiar", "Copy"), hex);
  }
}

function drawPoster() {
  const poster = document.createElement("canvas");
  poster.width = POSTER.width;
  poster.height = POSTER.height;
  const print = poster.getContext("2d");
  print.fillStyle = POSTER.paper;
  print.fillRect(0, 0, POSTER.width, POSTER.height);

  print.fillStyle = POSTER.ink;
  print.font = "italic bold 120px Georgia";
  print.fillText("Tinta.", 72, 145);
  print.font = "32px monospace";
  print.textAlign = "right";
  print.fillText(title.toUpperCase(), 1325, 140, 820);

  const scale = Math.min(1250 / picture.width, 1100 / picture.height);
  const width = picture.width * scale;
  const height = picture.height * scale;
  print.drawImage(picture, 700 - width / 2, 760 - height / 2, width, height);

  print.textAlign = "left";
  print.font = "26px monospace";
  const column = 1250 / swatches.length;
  swatches.forEach((swatch, i) => {
    const x = 75 + i * column;
    print.fillStyle = toHex(swatch);
    print.fillRect(x, 1370, Math.ceil(column), 180);
    print.fillStyle = POSTER.ink;
    print.fillText(toHex(swatch), x, 1600);
  });
  return poster;
}

function toCss() {
  const lines = swatches.map((swatch, i) => `  --tinta-${i + 1}: ${toHex(swatch)};`);
  return `:root {\n${lines.join("\n")}\n}\n`;
}

function download(blob, extension) {
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `tinta-${title}.${extension}`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 3000);
}

function translate() {
  document.documentElement.lang = t("pt-PT", "en");
  $("#subtitle").textContent = t(
    "De uma imagem para uma paleta. Tudo fica neste dispositivo.",
    "From picture to palette. Everything stays on this device.",
  );
  $("#label").textContent = t("Máximo de cores", "Max colours");
  $("#next").textContent = t("Outra paisagem ↻", "Next landscape ↻");
  $("#pick").textContent = t("Abrir imagem ↗", "Open image ↗");
  $("#export").textContent = t("Cartaz ↓ PNG", "Poster ↓ PNG");
  $("#css").textContent = t("Paleta ↓ CSS", "Palette ↓ CSS");
}

$("#range").oninput = render;
$("#next").onclick = () => {
  landscape = (landscape + 1) % LANDSCAPES.length;
  drawLandscape();
};
$("#pick").onclick = () => $("#file").click();
$("#file").onchange = async ({ target }) => {
  const [file] = target.files;
  if (!file) return;
  try {
    await openPicture(file);
  } catch {
    $("#status").textContent = t("Escolhe um JPG, PNG ou WebP.", "Pick a JPG, PNG or WebP.");
  }
  target.value = "";
};
$("#export").onclick = () => drawPoster().toBlob((blob) => download(blob, "png"));
$("#css").onclick = () => download(new Blob([toCss()], { type: "text/css" }), "css");

translate();
drawLandscape();
