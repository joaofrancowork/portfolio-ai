const $ = (q) => document.querySelector(q),
  en = location.search.includes("lang=en"),
  t = (pt, eng) => (en ? eng : pt);
document.documentElement.lang = t("pt-PT", "en");
let items = [],
  selected = 0,
  mode = 0,
  ctx,
  source,
  started,
  repeat = false,
  frame;
const modes = [...document.querySelectorAll(".modes button")];
$("#subtitle").textContent = t(
  "Escolhe um som para encontrar os quatro mais parecidos.",
  "Pick a sound to find its four nearest neighbours.",
);
$("#add").textContent = t("+ Áudio", "+ Audio");
$("#nearest").textContent = t("MAIS PRÓXIMOS", "CLOSEST MATCHES");
modes[1].textContent = t("Timbre", "Tone");
modes[2].textContent = t("Ritmo", "Rhythm");
$("#status").textContent = t(
  "Análise local · até 8 s por ficheiro",
  "Local analysis · up to 8 s per file",
);
function insert(name, pcm) {
  items.push({ name, pcm, vector: describe(pcm) });
}
"Baixa Alfama Graça Chiado Lapa Estrela Ajuda Belém Rossio Marvila Bica Sé"
  .split(" ")
  .forEach((s, i) => insert(s, synth(i)));
function draw() {
  const { pcm } = items[selected],
    p = $("canvas").getContext("2d");
  p.clearRect(0, 0, 930, 250);
  const progress = source
    ? (((ctx.currentTime - started) * rate) / pcm.length) % 1
    : 0;
  for (let i = 0; i < 186; i++) {
    let peak = 0;
    for (
      let j = Math.floor((i * pcm.length) / 186);
      j < Math.floor(((i + 1) * pcm.length) / 186);
      j++
    )
      peak = Math.max(peak, Math.abs(pcm[j]));
    p.fillStyle = i / 186 < progress ? "#f7efdb" : "#ff6238";
    const h = 2 + Math.min(120, peak * 166);
    p.fillRect(i * 5, 125 - h, 3, h * 2);
  }
  if (source) frame = requestAnimationFrame(draw);
}
function stop() {
  if (source) {
    source.onended = null;
    source.stop();
    source.disconnect();
    source = null;
  }
  cancelAnimationFrame(frame);
  $("#play").textContent = "▶ PLAY";
  draw();
}
async function play() {
  ctx ??= new AudioContext();
  await ctx.resume();
  stop();
  const { pcm } = items[selected],
    buf = ctx.createBuffer(1, pcm.length, rate);
  buf.copyToChannel(pcm, 0);
  source = ctx.createBufferSource();
  source.buffer = buf;
  source.loop = repeat;
  source.connect(ctx.destination);
  source.onended = stop;
  started = ctx.currentTime;
  source.start();
  $("#play").textContent = "■ STOP";
  draw();
}
function render() {
  const item = items[selected];
  $("#name").textContent = item.name;
  $("#duration").textContent = (item.pcm.length / rate).toFixed(2) + " s";
  $("#matches").replaceChildren();
  items
    .map((o, i) => ({ i, score: similarity(item.vector, o.vector, mode) }))
    .filter((o) => o.i !== selected)
    .sort((a, b) => b.score - a.score)
    .slice(0, 4)
    .forEach(({ i, score }) => {
      const el = document.createElement("button");
      el.innerHTML =
        '<span></span><meter min="0" max="1"></meter>' +
        Math.round(score * 100) +
        "%";
      el.firstChild.textContent = items[i].name;
      el.querySelector("meter").value = score;
      el.onclick = () => choose(i);
      $("#matches").append(el);
    });
  $("#pads").replaceChildren();
  items.forEach((o, i) => {
    const el = document.createElement("button");
    el.innerHTML = "<b>" + String(i + 1).padStart(2, "0") + "</b>";
    el.append(o.name);
    el.title = o.name;
    el.setAttribute("aria-pressed", selected === i);
    el.onclick = () => choose(i);
    $("#pads").append(el);
  });
  cancelAnimationFrame(frame);
  draw();
}
function choose(i) {
  stop();
  selected = i;
  render();
  play();
}
modes.forEach(
  (b, i) =>
    (b.onclick = () => {
      mode = i;
      modes.forEach((el) => el.setAttribute("aria-pressed", el === b));
      render();
    }),
);
$("#play").onclick = () => (source ? stop() : play());
$("#loop").onclick = (e) => {
  repeat = !repeat;
  e.target.setAttribute("aria-pressed", repeat);
  if (source) source.loop = repeat;
};
$("#add").onclick = () => $("#audio").click();
$("#audio").onchange = async (e) => {
  const files = Array.from(e.target.files),
    first = items.length;
  let errors = 0;
  for (const file of files)
    try {
      if (file.size > 20e6 || items.length >= 36) throw Error();
      const decoder = new OfflineAudioContext(1, 1, rate),
        buf = await decoder.decodeAudioData(await file.arrayBuffer());
      const pcm = buf.getChannelData(0).slice(0, 8 * rate);
      if (pcm.length < 512 || !pcm.some((x) => Math.abs(x) > 0.0001))
        throw Error();
      insert(file.name, pcm);
    } catch {
      errors++;
    }
  if (items.length > first) {
    stop();
    selected = first;
    render();
  }
  $("#status").textContent =
    t("Adicionados", "Added") +
    " " +
    (items.length - first) +
    " · " +
    t("Ignorados", "Skipped") +
    " " +
    errors +
    " · 20 MB / 8 s";
  e.target.value = "";
};
$("#save").onclick = () => {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(wav(items[selected].pcm));
  a.download = items[selected].name + ".wav";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 3000);
};
render();
