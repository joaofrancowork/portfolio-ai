// The page: twelve pads, a player and the four sounds closest to the one selected.

const $ = (selector) => document.querySelector(selector);
const english = new URLSearchParams(location.search).get("lang") === "en";
const t = (pt, en) => (english ? en : pt);

const NAMES = "Baixa Alfama Graça Chiado Lapa Estrela Ajuda Belém Rossio Marvila Bica Sé".split(
  " ",
);
const NEIGHBOURS = 4;
const MAX_IMPORTS = 24;
const MAX_BYTES = 20e6;
const MAX_SECONDS = 8;
const SILENCE = 0.0001;

const canvas = $("canvas");
const wave = canvas.getContext("2d");
const BAR = { step: 5, width: 3 };
const BARS = canvas.width / BAR.step;

const criterionButtons = [...document.querySelectorAll(".modes button")];

const toSound = (name, samples) => ({ name, samples, fingerprint: analyse(samples) });
const sounds = NAMES.map((name, id) => toSound(name, synthesise(id)));

let selected = 0;
let criterion = "mix";
let looping = false;
let audio;
/** The sound being played, or null: `{ source, startedAt }`. */
let playing = null;
let frame = 0;

function drawWave() {
  const { samples } = sounds[selected];
  const elapsed = playing ? (audio.currentTime - playing.startedAt) * SAMPLE_RATE : 0;
  const progress = (elapsed / samples.length) % 1;
  wave.clearRect(0, 0, canvas.width, canvas.height);
  for (let bar = 0; bar < BARS; bar++) {
    const from = Math.floor((bar * samples.length) / BARS);
    const to = Math.floor(((bar + 1) * samples.length) / BARS);
    let peak = 0;
    for (let i = from; i < to; i++) peak = Math.max(peak, Math.abs(samples[i]));
    const height = 2 + Math.min(120, peak * 166);
    wave.fillStyle = bar / BARS < progress ? "#f7efdb" : "#ff6238";
    wave.fillRect(bar * BAR.step, canvas.height / 2 - height, BAR.width, height * 2);
  }
  if (playing) frame = requestAnimationFrame(drawWave);
}

function stop() {
  if (playing) {
    playing.source.onended = null;
    playing.source.stop();
    playing.source.disconnect();
    playing = null;
  }
  cancelAnimationFrame(frame);
  $("#play").textContent = "▶ PLAY";
  drawWave();
}

async function play() {
  audio ??= new AudioContext();
  await audio.resume();
  stop();
  const { samples } = sounds[selected];
  const buffer = audio.createBuffer(1, samples.length, SAMPLE_RATE);
  buffer.copyToChannel(samples, 0);
  const source = audio.createBufferSource();
  source.buffer = buffer;
  source.loop = looping;
  source.onended = stop;
  source.connect(audio.destination);
  source.start();
  playing = { source, startedAt: audio.currentTime };
  $("#play").textContent = "■ STOP";
  drawWave();
}

function select(index) {
  stop();
  selected = index;
  render();
  play();
}

function render() {
  const { name, samples } = sounds[selected];
  $("#name").textContent = name;
  $("#duration").textContent = `${(samples.length / SAMPLE_RATE).toFixed(2)} s`;
  $("#matches").replaceChildren(...closest().map(matchButton));
  $("#pads").replaceChildren(...sounds.map(padButton));
  cancelAnimationFrame(frame);
  drawWave();
}

function closest() {
  const { fingerprint } = sounds[selected];
  return sounds
    .map((sound, index) => ({
      index,
      name: sound.name,
      score: similarity(fingerprint, sound.fingerprint, criterion),
    }))
    .filter(({ index }) => index !== selected)
    .sort((a, b) => b.score - a.score)
    .slice(0, NEIGHBOURS);
}

function matchButton({ index, name, score }) {
  const button = document.createElement("button");
  const label = document.createElement("span");
  const meter = document.createElement("meter");
  label.textContent = name;
  meter.min = 0;
  meter.max = 1;
  meter.value = score;
  meter.ariaLabel = t("Semelhança", "Similarity");
  button.append(label, meter, `${Math.round(score * 100)}%`);
  button.onclick = () => select(index);
  return button;
}

function padButton({ name }, index) {
  const button = document.createElement("button");
  const number = document.createElement("b");
  number.textContent = String(index + 1).padStart(2, "0");
  button.append(number, name);
  button.title = name;
  button.setAttribute("aria-pressed", String(index === selected));
  button.onclick = () => select(index);
  return button;
}

/** Decodes a file at our sample rate and keeps the start of its first channel. */
async function decode(file) {
  if (file.size > MAX_BYTES) throw new Error("The file is too large");
  const decoder = new OfflineAudioContext(1, 1, SAMPLE_RATE);
  const buffer = await decoder.decodeAudioData(await file.arrayBuffer());
  const samples = buffer.getChannelData(0).slice(0, MAX_SECONDS * SAMPLE_RATE);
  if (!samples.some((sample) => Math.abs(sample) > SILENCE)) throw new Error("The file is silent");
  return samples;
}

async function importFiles(files) {
  const first = sounds.length;
  let skipped = 0;
  for (const file of files) {
    try {
      if (sounds.length >= NAMES.length + MAX_IMPORTS) throw new Error("There is no room left");
      sounds.push(toSound(file.name, await decode(file)));
    } catch {
      skipped++;
    }
  }
  if (sounds.length > first) {
    stop();
    selected = first;
    render();
  }
  const added = `${t("Adicionados", "Added")} ${sounds.length - first}`;
  $("#status").textContent = `${added} · ${t("Ignorados", "Skipped")} ${skipped} · 20 MB / 8 s`;
}

function saveWav() {
  const { name, samples } = sounds[selected];
  const link = document.createElement("a");
  link.href = URL.createObjectURL(encodeWav(samples));
  link.download = `${name.replace(/\.[^.]+$/, "")}.wav`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 3000);
}

function translate() {
  document.documentElement.lang = t("pt-PT", "en");
  $("#subtitle").textContent = t(
    "Escolhe um som para encontrar os quatro mais parecidos.",
    "Pick a sound to find its four nearest neighbours.",
  );
  $("#add").textContent = t("+ Áudio", "+ Audio");
  $("#nearest").textContent = t("MAIS PRÓXIMOS", "CLOSEST MATCHES");
  $('[data-criterion="tone"]').textContent = t("Timbre", "Tone");
  $('[data-criterion="rhythm"]').textContent = t("Ritmo", "Rhythm");
  $("#play").textContent = "▶ PLAY";
  $("#status").textContent = t(
    "Análise local · até 8 s por ficheiro",
    "Local analysis · up to 8 s per file",
  );
}

for (const button of criterionButtons) {
  button.onclick = () => {
    criterion = button.dataset.criterion;
    for (const other of criterionButtons) {
      other.setAttribute("aria-pressed", String(other === button));
    }
    render();
  };
}
$("#play").onclick = () => (playing ? stop() : play());
$("#loop").onclick = ({ currentTarget }) => {
  looping = !looping;
  currentTarget.setAttribute("aria-pressed", String(looping));
  if (playing) playing.source.loop = looping;
};
$("#save").onclick = saveWav;
$("#add").onclick = () => $("#audio").click();
$("#audio").onchange = async ({ target }) => {
  await importFiles([...target.files]);
  target.value = "";
};

translate();
render();
