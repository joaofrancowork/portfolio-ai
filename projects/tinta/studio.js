const $ = (q) => document.querySelector(q),
  en = location.search.includes("lang=en"),
  t = (pt, eng) => (en ? eng : pt);
document.documentElement.lang = t("pt-PT", "en");
const c = $("canvas"),
  p = c.getContext("2d"),
  thumb = document.createElement("canvas"),
  q = thumb.getContext("2d", { willReadFrequently: true });
let index = 0,
  colors = [],
  title = "Costa",
  pixels;
function landscape() {
  const [sky, sun, land, sea, foam, rock] = [
    ["#ffb68f", "#fff2c4", "#d14520", "#1941ac", "#70c1c6", "#24271d"],
    ["#b2d8e5", "#ff572c", "#187a62", "#143636", "#f4e3ba", "#362961"],
    ["#282350", "#ffd77e", "#752947", "#cf4351", "#e79881", "#23172c"],
  ][index];
  title = ["Costa", "Serra", "Poente"][index];
  c.width = 1200;
  c.height = 984;
  let seed = 9;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  function rect(color, x, y, w, h) {
    p.fillStyle = color;
    p.fillRect(x, y, w, h);
  }
  function poly(color, pts) {
    p.fillStyle = color;
    p.beginPath();
    for (let i = 0; i < pts.length; i += 2) p.lineTo(pts[i], pts[i + 1]);
    p.closePath();
    p.fill();
  }
  rect(sky, 0, 0, 1200, 984);
  p.fillStyle = sun;
  p.beginPath();
  p.arc(762 - 100 * index, 340, 209, 0, Math.PI * 2);
  p.fill();
  rect(sea, 0, 497, 1200, 500);
  poly(
    land,
    [
      0, 230, 145, 294, 260, 391, 374, 409, 434, 492, 533, 520, 600, 580, 0,
      580,
    ],
  );
  poly(rock, [0, 330, 146, 431, 233, 550, 390, 601, 0, 625]);
  for (let i = 0; i < 105; i++) {
    let y = 510 + rand() * 450,
      x = rand() * 1200;
    if (x < 600 && y < 625) continue;
    poly(i % 3 ? foam : sun, [
      x,
      y,
      x + 10 + rand() * 125,
      y - 4,
      x + 28,
      y + rand() * 10,
    ]);
  }
  for (let i = 0; i < 3; i++) {
    const x = 420 - 80 * i,
      y = [160, 229, 125][i];
    p.strokeStyle = rock;
    p.lineWidth = 7;
    p.beginPath();
    p.moveTo(x - 38, y);
    p.quadraticCurveTo(x - 20, y - 5, x, y + 12);
    p.quadraticCurveTo(x + 14, y - 7, x + 39, y - 12);
    p.stroke();
  }
  poly(
    land,
    [1200, 590, 1049, 618, 945, 718, 855, 732, 744, 878, 411, 984, 1200, 984],
  );
  poly(rock, [1200, 670, 1083, 709, 997, 861, 776, 984, 1200, 984]);
  for (let i = 0; i < 33000; i++) {
    p.globalAlpha = rand() * 0.16;
    rect(i % 2 ? "#fff" : "#111", rand() * 1200, rand() * 984, 2, 2);
  }
  p.globalAlpha = 1;
  sample();
}
function sample() {
  thumb.width = Math.max(
    1,
    Math.round((122 * c.width) / Math.max(c.width, c.height)),
  );
  thumb.height = Math.max(
    1,
    Math.round((122 * c.height) / Math.max(c.width, c.height)),
  );
  q.drawImage(c, 0, 0, thumb.width, thumb.height);
  pixels = q.getImageData(0, 0, thumb.width, thumb.height).data;
  update();
}
const hex = (color) =>
  "#" +
  color.rgb
    .map((n) => n.toString(16).padStart(2, "0"))
    .join("")
    .toUpperCase();
function update() {
  colors = palette(pixels, +$("#range").value);
  $("#count").textContent = $("#range").value;
  $("#swatches").replaceChildren();
  $("#status").textContent = colors.length
    ? t(
        "Clica numa cor para copiar o HEX.",
        "Click a colour to copy its HEX value.",
      )
    : t(
        "Imagem transparente. Escolhe outra.",
        "Transparent image. Pick another.",
      );
  $("#export").disabled = $("#css").disabled = !colors.length;
  colors.forEach((color) => {
    const el = document.createElement("button"),
      code = hex(color);
    el.style.background = code;
    const [r, g, b] = color.rgb.map(linear);
    el.style.color =
      0.2126 * r + 0.7152 * g + 0.0722 * b > 0.18 ? "#000" : "white";
    el.innerHTML =
      code +
      "<small>" +
      Number((color.weight * 100).toFixed(1)) +
      "%　 ⧉</small>";
    el.onclick = async () => {
      try {
        await navigator.clipboard.writeText(code);
        $("#status").textContent = code + t(" copiado", " copied");
      } catch {
        prompt(t("Copiar", "Copy"), code);
      }
    };
    $("#swatches").append(el);
  });
}
function download(blob, ext) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "tinta-" + title + "." + ext;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 3000);
}
$("#export").onclick = () => {
  const page = document.createElement("canvas");
  page.width = 1400;
  page.height = 1700;
  const g = page.getContext("2d");
  g.fillStyle = "#f4efe4";
  g.fillRect(0, 0, 1400, 1700);
  g.fillStyle = "#171915";
  g.font = "italic bold 120px Georgia";
  g.fillText("Tinta.", 72, 145);
  g.font = "32px monospace";
  g.textAlign = "right";
  g.fillText(title.toUpperCase(), 1325, 140, 820);
  const scale = Math.min(1250 / c.width, 1100 / c.height);
  g.drawImage(
    c,
    700 - (c.width * scale) / 2,
    760 - (c.height * scale) / 2,
    c.width * scale,
    c.height * scale,
  );
  colors.forEach((color, i) => {
    let w = 1250 / colors.length;
    g.fillStyle = hex(color);
    g.fillRect(75 + i * w, 1370, Math.ceil(w), 180);
    g.fillStyle = "#171915";
    g.textAlign = "left";
    g.font = "26px monospace";
    g.fillText(hex(color), 75 + i * w, 1600);
  });
  page.toBlob((blob) => download(blob, "png"));
};
$("#css").onclick = () =>
  download(
    new Blob(
      [
        ":root {\n" +
          colors
            .map((c, i) => "  --tinta-" + (i + 1) + ": " + hex(c) + ";")
            .join("\n") +
          "\n}",
      ],
      { type: "text/css" },
    ),
    "css",
  );
$("#range").oninput = update;
$("#next").onclick = () => {
  index = (index + 1) % 3;
  landscape();
};
$("#pick").onclick = () => $("#file").click();
$("#file").onchange = async (e) => {
  const file = e.target.files[0];
  if (!file) return;
  try {
    const img = await createImageBitmap(file),
      s = Math.min(1, 2500 / Math.max(img.width, img.height));
    c.width = Math.max(1, Math.round(img.width * s));
    c.height = Math.max(1, Math.round(img.height * s));
    p.drawImage(img, 0, 0, c.width, c.height);
    img.close();
    title = file.name.split(".")[0].slice(0, 35);
    sample();
  } catch {
    $("#status").textContent = t(
      "Escolhe um JPG, PNG ou WebP.",
      "Pick a JPG, PNG or WebP.",
    );
  }
  e.target.value = "";
};
$("#subtitle").textContent = t(
  "De uma imagem para uma paleta. Tudo fica neste dispositivo.",
  "From picture to palette. Everything stays on this device.",
);
$("#label").textContent = t("Máximo de cores", "Max colours");
$("#next").textContent = t("Outra paisagem ↻", "Next landscape ↻");
$("#pick").textContent = t("Abrir imagem ↗", "Open image ↗");
$("#export").textContent = t("Cartaz ↓ PNG", "Poster ↓ PNG");
$("#css").textContent = t("Paleta ↓ CSS", "Palette ↓ CSS");
landscape();
