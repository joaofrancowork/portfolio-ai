// The page: the text with its central sentences highlighted, and the summary they make.

const $ = (selector) => document.querySelector(selector);
const english = new URLSearchParams(location.search).get("lang") === "en";
const t = (pt, en) => (english ? en : pt);

const MAX_LENGTH = 10;
const DEFAULT_LENGTH = 2;
const SAMPLE = t(
  "No fim do ensaio, deixámos um gravador na sala. Queríamos ouvir o que restava do concerto depois da saída da banda. Na gravação, a sala vazia tinha um ritmo próprio. A porta da rua batia a cada passagem do elétrico. O gravador apanhou o ritmo da porta e o eco das cadeiras no chão. Na manhã seguinte, a banda voltou à sala para ouvir a gravação. O bater da porta acabou por abrir o concerto.",
  "After rehearsal we left a recorder in the room. We wanted to hear what remained of the concert after the band had left. On the recording the empty room had a rhythm of its own. The front door rattled whenever a tram passed. The recorder picked up the rhythm of the door and the echo of chairs on the floor. The next morning the band returned to the room to hear the recording. The sound of the door ended up opening the concert.",
);

const input = $("textarea");
const lengthPicker = $("#number");
const summaryControls = [lengthPicker, $("#copy"), $("#save")];

let sentences = [];
let summary = "";

function render() {
  const chosen = new Set(summarise(sentences, Number(lengthPicker.value)));
  summary = [...chosen].map(({ line }) => line).join(" ");
  $("#summary").textContent = summary;
  $("#status").textContent = "";

  $("#text").replaceChildren(
    ...sentences.flatMap((sentence) => {
      const element = document.createElement(chosen.has(sentence) ? "mark" : "span");
      element.textContent = sentence.line;
      return [element, " "];
    }),
  );
  $("#explain").replaceChildren(
    t(
      "As frases ligam-se por palavras partilhadas. O TextRank dá mais peso às ligações a outras frases centrais. A pontuação não mede a verdade.",
      "Shared words connect sentences. TextRank weights links to other central sentences more strongly. Scores do not measure truth.",
    ),
    ...[...chosen].map(({ index, score, terms }) => {
      const reason = document.createElement("p");
      reason.textContent = `#${index + 1} · ${score.toFixed(3)} · ${terms.join(", ") || "—"}`;
      return reason;
    }),
  );
}

function read() {
  try {
    sentences = rankSentences(input.value.trim(), document.documentElement.lang);
  } catch (error) {
    if (!(error instanceof RangeError)) throw error;
    $("#stats").textContent = t("Usa 1 a 250 frases.", "Use 1 to 250 sentences.");
    return;
  }
  setEditing(false);
  $("#stats").textContent = `${sentences.length} ${t("FRASES", "SENTENCES")}`;
  const longest = Math.min(MAX_LENGTH, sentences.length);
  lengthPicker.replaceChildren(
    ...Array.from({ length: longest }, (_, i) => {
      const unit = i ? t("frases", "sentences") : t("frase", "sentence");
      return new Option(`${i + 1} ${unit}`, String(i + 1));
    }),
  );
  lengthPicker.value = String(Math.min(DEFAULT_LENGTH, sentences.length));
  render();
}

function setEditing(editing) {
  input.hidden = !editing;
  $("#text").hidden = editing;
  for (const control of summaryControls) control.disabled = editing;
  $("#edit").textContent = editing
    ? t("Resumir →", "Summarise →")
    : t("Editar texto ↗", "Edit text ↗");
}

function edit() {
  setEditing(true);
  $("#stats").textContent = t("Até 250 frases", "Up to 250 sentences");
  input.focus();
  input.select();
}

async function copySummary() {
  try {
    await navigator.clipboard.writeText(summary);
    $("#status").textContent = t("Copiado.", "Copied.");
  } catch {
    // The clipboard is blocked on some browsers and in embedded pages.
    prompt(t("Copiar", "Copy"), summary);
  }
}

function saveSummary() {
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([summary], { type: "text/plain;charset=utf-8" }));
  link.download = "margem.txt";
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 3000);
}

function showSample() {
  input.value = SAMPLE;
  read();
}

function translate() {
  document.documentElement.lang = t("pt-PT", "en");
  $("#subtitle").textContent = t(
    "Um resumo feito com as tuas próprias frases.",
    "A summary in your own sentences.",
  );
  $("#label").textContent = t("RESUMO", "SUMMARY");
  $("#why").textContent = t("Porquê estas frases?", "Why these sentences?");
  $("#copy").textContent = t("Copiar", "Copy");
  $("#reset").textContent = t("Exemplo", "Sample");
}

$("#edit").onclick = () => (input.hidden ? edit() : read());
$("#copy").onclick = copySummary;
$("#save").onclick = saveSummary;
$("#reset").onclick = showSample;
lengthPicker.onchange = render;

translate();
showSample();
