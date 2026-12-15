const $ = (q) => document.querySelector(q),
  en = location.search.includes("lang=en"),
  t = (pt, eng) => (en ? eng : pt);
document.documentElement.lang = t("pt-PT", "en");
const demo = t(
  "No fim do ensaio, deixámos um gravador na sala. Queríamos ouvir o que restava do concerto depois da saída da banda. Na gravação, a sala vazia tinha um ritmo próprio. A porta da rua batia a cada passagem do elétrico. O gravador apanhou o ritmo da porta e o eco das cadeiras no chão. Na manhã seguinte, a banda voltou à sala para ouvir a gravação. O bater da porta acabou por abrir o concerto.",
  "After rehearsal we left a recorder in the room. We wanted to hear what remained of the concert after the band had left. On the recording the empty room had a rhythm of its own. The front door rattled whenever a tram passed. The recorder picked up the rhythm of the door and the echo of chairs on the floor. The next morning the band returned to the room to hear the recording. The sound of the door ended up opening the concert.",
);
const input = $("textarea"),
  number = $("#number");
let rows = [],
  result = "";
function render() {
  const first = rows
    .slice()
    .sort((a, b) => b.score - a.score)
    .slice(0, Number(number.value))
    .sort((a, b) => a.i - b.i);
  $("#text").replaceChildren();
  $("#explain").textContent = t(
    "As frases ligam-se por palavras partilhadas. O TextRank dá mais peso às ligações a outras frases centrais. A pontuação não mede a verdade.",
    "Shared words connect sentences. TextRank weights links to other central sentences more strongly. Scores do not measure truth.",
  );
  for (const r of rows) {
    const el = document.createElement(first.includes(r) ? "mark" : "span");
    el.textContent = r.line;
    $("#text").append(el, " ");
    if (first.includes(r)) {
      const line = document.createElement("p");
      line.textContent =
        "#" +
        (r.i + 1) +
        " · " +
        r.score.toFixed(3) +
        " · " +
        (r.terms.join(", ") || "—");
      $("#explain").append(line);
    }
  }
  result = first.map((r) => r.line).join(" ");
  $("#summary").textContent = result;
  $("#status").textContent = "";
}
function apply() {
  const value = input.value.trim();
  try {
    rows = rank(value, document.documentElement.lang);
  } catch {
    $("#stats").textContent = t(
      "Usa 1 a 250 frases.",
      "Use 1 to 250 sentences.",
    );
    return;
  }
  $("#text").hidden = false;
  input.hidden = true;
  $("#edit").textContent = t("Editar texto ↗", "Edit text ↗");
  $("#stats").textContent = rows.length + t(" FRASES", " SENTENCES");
  number.replaceChildren();
  for (let n = 1; n <= Math.min(10, rows.length); n++)
    number.add(
      new Option(
        n +
          t(
            n === 1 ? " frase" : " frases",
            n === 1 ? " sentence" : " sentences",
          ),
        n,
      ),
    );
  number.value = Math.min(2, rows.length);
  for (const el of [number, $("#copy"), $("#save")]) el.disabled = false;
  render();
}
$("#edit").onclick = () => {
  if (!input.hidden) return apply();
  input.hidden = false;
  $("#text").hidden = true;
  for (const el of [number, $("#copy"), $("#save")]) el.disabled = true;
  $("#edit").textContent = t("Resumir →", "Summarise →");
  $("#stats").textContent = t("Até 250 frases", "Up to 250 sentences");
  input.focus();
  input.select();
};
number.onchange = render;
$("#copy").onclick = async () => {
  try {
    await navigator.clipboard.writeText(result);
    $("#status").textContent = t("Copiado.", "Copied.");
  } catch {
    prompt(t("Copiar", "Copy"), result);
  }
};
$("#save").onclick = () => {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([result], { type: "text/plain;charset=utf-8" }),
  );
  a.download = "margem.txt";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
};
$("#subtitle").textContent = t(
  "Um resumo feito com as tuas próprias frases.",
  "A summary in your own sentences.",
);
$("#label").textContent = t("RESUMO", "SUMMARY");
$("#why").textContent = t("Porquê estas frases?", "Why these sentences?");
$("#copy").textContent = t("Copiar", "Copy");
$("#reset").textContent = t("Exemplo", "Sample");
$("#reset").onclick = () => {
  input.value = demo;
  apply();
};
$("#reset").click();
