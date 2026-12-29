const dispatchRows = [
  {
    lang: "pt",
    expected: "LFT-01",
    message: "O elevador parou no terceiro piso",
    id: 1,
    baseline: "LFT-01",
    candidate: "LFT-01",
    reason: "draft",
  },
  {
    lang: "pt",
    expected: "LFT-01",
    message: "O ascensor está outra vez parado",
    id: 2,
    baseline: "LFT-01",
    candidate: "LFT-01",
    reason: "draft",
  },
  {
    lang: "en",
    expected: "LFT-01",
    message: "The lift is making a loud noise",
    id: 3,
    baseline: "LFT-01",
    candidate: "REVIEW",
    reason: "weak evidence",
  },
  {
    lang: "en",
    expected: "LFT-01",
    message: "Elevator doors jammed on level four",
    id: 4,
    baseline: "LFT-01",
    candidate: "LFT-01",
    reason: "draft",
  },
  {
    lang: "pt",
    expected: "WTR-02",
    message: "Há uma fuga de água na garagem",
    id: 5,
    baseline: "WTR-02",
    candidate: "WTR-02",
    reason: "draft",
  },
  {
    lang: "pt",
    expected: "WTR-02",
    message: "Apareceu uma infiltração junto à janela",
    id: 6,
    baseline: "WTR-02",
    candidate: "WTR-02",
    reason: "draft",
  },
  {
    lang: "en",
    expected: "WTR-02",
    message: "Water is dripping down my wall",
    id: 7,
    baseline: "WTR-02",
    candidate: "WTR-02",
    reason: "draft",
  },
  {
    lang: "en",
    expected: "WTR-02",
    message: "A pipe is leaking upstairs",
    id: 8,
    baseline: "WTR-02",
    candidate: "WTR-02",
    reason: "draft",
  },
  {
    lang: "pt",
    expected: "ACC-03",
    message: "O portão da garagem deixou de abrir",
    id: 9,
    baseline: "ACC-03",
    candidate: "ACC-03",
    reason: "draft",
  },
  {
    lang: "pt",
    expected: "ACC-03",
    message: "Perdi a chave ontem",
    id: 10,
    baseline: "ACC-03",
    candidate: "ACC-03",
    reason: "draft",
  },
  {
    lang: "en",
    expected: "ACC-03",
    message: "My access fob stopped working",
    id: 11,
    baseline: "ACC-03",
    candidate: "ACC-03",
    reason: "draft",
  },
  {
    lang: "en",
    expected: "ACC-03",
    message: "Can I replace my door key?",
    id: 12,
    baseline: "ACC-03",
    candidate: "ACC-03",
    reason: "draft",
  },
  {
    lang: "pt",
    expected: "FIN-04",
    message: "Podem enviar o recibo de julho?",
    id: 13,
    baseline: "FIN-04",
    candidate: "REVIEW",
    reason: "weak evidence",
  },
  {
    lang: "pt",
    expected: "FIN-04",
    message: "Quando vence a próxima quota?",
    id: 14,
    baseline: "FIN-04",
    candidate: "REVIEW",
    reason: "weak evidence",
  },
  {
    lang: "en",
    expected: "FIN-04",
    message: "Please resend last month's invoice",
    id: 15,
    baseline: "FIN-04",
    candidate: "FIN-04",
    reason: "draft",
  },
  {
    lang: "en",
    expected: "FIN-04",
    message: "I paid my fee twice",
    id: 16,
    baseline: "FIN-04",
    candidate: "REVIEW",
    reason: "weak evidence",
  },
  {
    lang: "pt",
    expected: "CLN-05",
    message: "Há lixo no patamar do segundo andar",
    id: 17,
    baseline: "CLN-05",
    candidate: "REVIEW",
    reason: "weak evidence",
  },
  {
    lang: "pt",
    expected: "CLN-05",
    message: "Podem tratar da limpeza das escadas?",
    id: 18,
    baseline: "CLN-05",
    candidate: "CLN-05",
    reason: "draft",
  },
  {
    lang: "en",
    expected: "CLN-05",
    message: "The staircase is filthy again",
    id: 19,
    baseline: "CLN-05",
    candidate: "CLN-05",
    reason: "draft",
  },
  {
    lang: "en",
    expected: "CLN-05",
    message: "Please collect the rubbish by the door",
    id: 20,
    baseline: "CLN-05",
    candidate: "CLN-05",
    reason: "draft",
  },
  {
    lang: "en",
    expected: "REVIEW",
    message: "Can I reserve a tennis court?",
    id: 21,
    baseline: "ACC-03",
    candidate: "REVIEW",
    reason: "weak evidence",
  },
  {
    lang: "pt",
    expected: "REVIEW",
    message: "Qual é o horário da piscina?",
    id: 22,
    baseline: "LFT-01",
    candidate: "REVIEW",
    reason: "weak evidence",
  },
  {
    lang: "en",
    expected: "REVIEW",
    message: "The elevator works but the gate and the water pipe are broken",
    id: 23,
    baseline: "LFT-01",
    candidate: "REVIEW",
    reason: "ambiguous",
  },
  {
    lang: "pt",
    expected: "REVIEW",
    message: "Preciso de ajuda",
    id: 24,
    baseline: "FIN-04",
    candidate: "REVIEW",
    reason: "weak evidence",
  },
  {
    lang: "en",
    expected: "REVIEW",
    message: "There is an invoice for the elevator and a missing key",
    id: 25,
    baseline: "FIN-04",
    candidate: "REVIEW",
    reason: "ambiguous",
  },
  {
    lang: "pt",
    expected: "REVIEW",
    message: "Quero falar com o administrador",
    id: 26,
    baseline: "FIN-04",
    candidate: "REVIEW",
    reason: "weak evidence",
  },
  {
    lang: "en",
    expected: "REVIEW",
    message: "The garden needs new flowers",
    id: 27,
    baseline: "LFT-01",
    candidate: "REVIEW",
    reason: "weak evidence",
  },
  {
    lang: "pt",
    expected: "REVIEW",
    message: "Quero mudar a cor da fachada",
    id: 28,
    baseline: "CLN-05",
    candidate: "REVIEW",
    reason: "weak evidence",
  },
  {
    lang: "en",
    expected: "REVIEW",
    message: "Hello",
    id: 29,
    baseline: "LFT-01",
    candidate: "REVIEW",
    reason: "weak evidence",
  },
  {
    lang: "pt",
    expected: "REVIEW",
    message: "O vizinho faz barulho à noite",
    id: 30,
    baseline: "FIN-04",
    candidate: "REVIEW",
    reason: "weak evidence",
  },
  {
    lang: "en",
    expected: "LFT-01",
    message: "The cabin will not move",
    id: 31,
    baseline: "CLN-05",
    candidate: "REVIEW",
    reason: "weak evidence",
  },
  {
    lang: "pt",
    expected: "WTR-02",
    message: "Está a pingar pelo teto",
    id: 32,
    baseline: "WTR-02",
    candidate: "WTR-02",
    reason: "draft",
  },
];
function source(slug) {
  return `<a class="source" href="https://github.com/joaofrancowork/${slug}" target="_blank" rel="noopener">${icon("github")} ${tr("Ver código", "View code")} ↗</a>`;
}
function studies() {
  return [
    [
      "Dispatch",
      "dispatch-lab",
      "React · Python · FastAPI",
      tr("Triagem em português e inglês", "Bilingual request routing"),
      tr(
        "Uma fuga de água na garagem vai para a canalização ou para a equipa dos acessos? Testei duas regras em 32 pedidos fictícios. A segunda acertou em 26, mais cinco do que a primeira. Mesmo assim, falhou cinco casos que antes acertava. Mantive a decisão de não publicar esta versão em produção.",
        "Does a garage leak go to plumbing or access control? I compared two rules on 32 synthetic requests. The second got 26 right, five more than the first. It also broke five previously correct cases. I kept the release on hold.",
      ),
      "dispatch.jpg",
    ],
    [
      "MovieLens",
      "recommender-system",
      "Python · NumPy · FastAPI",
      tr(
        "Cinco formas de recomendar um filme",
        "Five ways to recommend a movie",
      ),
      tr(
        "Implementei a fatorização de matrizes de raiz e comparei cinco métodos. Treinei com os primeiros 80% das interações e reservei as mais recentes para o teste. Quando há pouco histórico, dar mais peso ao conteúdo dos filmes ajuda. Muda a métrica para ver o efeito.",
        "I implemented matrix factorisation from scratch and compared five methods. I trained on the earliest 80% of interactions and tested on the rest. When viewing history is short, weighting film content more heavily helps. Switch metrics to see the effect.",
      ),
      "model-comparison.png",
    ],
    [
      "Fine-tune Lab",
      "llm-finetune-lab",
      "PyTorch · LoRA · Banking77",
      tr("77 intenções, três classificadores", "77 intents, three classifiers"),
      tr(
        "Ajustei o Qwen2.5 de 0,5 mil milhões de parâmetros para classificar mensagens bancárias. Com LoRA e um prompt mais curto, a precisão global passou de 15,5% para 90,8%. A regressão logística chegou aos 91% e foi mais rápida no meu teste. Para estas 77 categorias, começaria por ela.",
        "I fine-tuned Qwen2.5-0.5B to classify banking messages. With LoRA and a shorter prompt, accuracy rose from 15.5% to 90.8%. Logistic regression reached 91% and ran faster in my test. For these 77 categories I’d start there.",
      ),
    ],
    [
      "RAG Docs",
      "rag-docs-assistant",
      "FastAPI · BM25 · NumPy",
      tr("Respostas com a página de origem", "Answers with page citations"),
      tr(
        "Dividi os PDF sem atravessar limites de página, para que cada resposta aponte para a passagem certa. Nas 29 perguntas com resposta do meu teste, a pesquisa híbrida encontrou sempre a página certa em primeiro lugar. A exatidão das respostas ficou nos 62% no conjunto de 32 perguntas. Encontrar e responder são dois problemas diferentes.",
        "I kept each PDF chunk on a single page so every answer could point to a precise source. Hybrid search ranked the right page first for all 29 answerable questions. Answer accuracy was 62% across the 32-question test. Retrieval and answering are separate problems.",
      ),
      "screenshot.webp",
    ],
    [
      "Lead Scoring",
      "lead-scoring-ml",
      "scikit-learn · MLflow · FastAPI",
      tr(
        "O que muda quando o teste respeita o tempo",
        "What changes with a time-based split",
      ),
      tr(
        "Usei o conjunto público UCI Bank Marketing para prever conversões. Com todas as variáveis do modelo, uma divisão aleatória deu uma ROC-AUC de 0,812. Quando treinei com o passado e testei nos contactos seguintes, desceu para 0,561. A taxa de conversão variava ao longo da campanha.",
        "I used UCI Bank Marketing to predict conversions. With the full feature set, a random split gave a ROC-AUC of 0.812. Training on the past and testing on later contacts brought it down to 0.561. The conversion rate changed over the campaign.",
      ),
      "mlflow-runs.webp",
    ],
    [
      "MCP Toolkit",
      "mcp-server-toolkit",
      "TypeScript · Node.js · SQLite",
      tr("Seis ferramentas para agentes", "Six data tools for agents"),
      tr(
        "Criei um servidor MCP para ler bases SQLite, analisar CSV, consultar JSON, comparar texto e extrair conteúdo de páginas. As consultas SQLite são só de leitura. O exemplo abaixo mostra o resultado da ferramenta de análise de CSV no MCP Inspector.",
        "I built an MCP server for reading SQLite databases, profiling CSV files, querying JSON, comparing text and extracting web content. SQLite queries are read-only. Below is a CSV profile in MCP Inspector.",
      ),
      "inspector.webp",
    ],
  ];
}
const metrics = [
  null,
  [
    ["Recall@10", "Short history · Recall@10", "Coverage (%)"],
    ["Popularity", "Item kNN", "ALS", "Content", "Hybrid"],
    [
      [0.07, 0.101, 0.102, 0.012, 0.105],
      [0.072, 0.123, 0.143, 0.023, 0.156],
      [0.7, 2.2, 7.3, 7.5, 7.6],
    ],
  ],
  [
    ["Accuracy (%)", "Macro-F1 (%)", "ms / msg"],
    ["Qwen · zero-shot", "Qwen + LoRA", "TF-IDF + LR"],
    [
      [15.5, 90.8, 91],
      [14.6, 90.9, 91],
      [88.8, 17.2, 0.1],
    ],
  ],
  [
    ["Hit@1 (%)", "MRR", "Citations (%)"],
    ["Dense", "BM25", "Hybrid", "Hybrid + rerank"],
    [
      [86, 83, 100, 100],
      [0.92, 0.91, 1, 1],
      [83, 79, 83, 83],
    ],
  ],
  [
    ["ROC-AUC", "PR-AUC", "Lift@10%"],
    ["Random · all", "Random · client", "Time · all", "Time · client"],
    [
      [0.812, 0.734, 0.561, 0.589],
      [0.471, 0.355, 0.436, 0.443],
      [4.81, 3.39, 1.23, 1.21],
    ],
  ],
];
function openStudy(i) {
  const [title, slug, tools, desc, story, pic] = studies()[i];
  show(
    `<small>João Franco　/　${tools}</small><h2>${title}</h2><p>${story}</p><div class="labLinks">${source(slug)}${i === 0 ? '<a class="source" target="_blank" rel="noopener" href="https://joaofrancowork.github.io/dispatch-lab/">' + tr("Experimentar", "Playground") + " ↗</a>" : ""}</div><div id="experiment"></div>${pic ? '<img class="evidence" alt="' + title + '" src="assets/' + pic + '">' : ""}`,
  );
  const exp = $("#experiment");
  if (!i) {
    exp.innerHTML = `<label>${tr("Explorar os 32 pedidos de teste", "Explore the 32 test cases")}<select>${dispatchRows.map((r, j) => '<option value="' + j + '">' + r.id + " · " + r.message + "</option>").join("")}</select></label><div aria-live="polite"></div>`;
    const select = $("#experiment select");
    select.onchange = () => {
      let row = dispatchRows[select.value];
      $("#experiment div").innerHTML =
        "<p>“" +
        row.message +
        "”</p>" +
        ["baseline", "candidate", "expected"]
          .map(
            (k, j) =>
              "<span>" +
              ["Top 1", "Guarded", tr("Esperado", "Expected")][j] +
              " <b>" +
              row[k] +
              "</b></span>",
          )
          .join("");
    };
    select.value = en ? "20" : "2";
    select.onchange();
  } else if (metrics[i]) {
    const [labels, names, values] = metrics[i];
    if (i === 1)
      labels[1] = tr(
        "Histórico curto · Recall@10",
        "Short history · Recall@10",
      );
    exp.innerHTML =
      '<div class="switches">' +
      labels.map((l) => "<button>" + l + "</button>").join("") +
      '</div><div class="bars" aria-live="polite"></div>';
    all(".switches button").forEach(
      (el, k) =>
        (el.onclick = () => {
          all(".switches button").forEach((b) =>
            b.setAttribute("aria-pressed", el === b),
          );
          $(".bars").innerHTML = names
            .map(
              (n, j) =>
                "<div>" +
                n +
                '<span><i style="width:' +
                (values[k][j] * 100) / Math.max(...values[k]) +
                '%"></i></span>' +
                values[k][j].toLocaleString(en ? "en" : "pt-PT") +
                "</div>",
            )
            .join("");
        }),
    );
    $(".switches button").click();
  }
}
function posters() {
  return [
    '<div class="routing"><img loading="lazy" src="assets/dispatch.jpg" alt=""></div>',
    `<div class="film"><small>MOVIELENS　/　ML–01</small><span>MovieLens</span><svg viewBox="0 0 480 210">${Array.from({ length: 11 }, (_, i) => '<ellipse cx="' + (100 + 28 * i) + '" cy="105" rx="80" ry="99" transform="rotate(' + (i - 5) * 10 + " " + (100 + 28 * i) + ' 105)" fill="none" stroke="currentColor" stroke-width="5"/>').join("")}</svg><small>RECOMMENDER SYSTEM　 ✳　 05 MODELS</small></div>`,
    `<div class="tune"><span>Fine-tune<br>Lab</span><small>QWEN 2.5　/　LoRA</small><div>${Array.from({ length: 144 }, (_, j) => '<i style="opacity:' + (0.09 + 0.9 * (0.5 + 0.5 * Math.cos(j * 0.81 + Math.floor(j / 12) ** 2))) + '"></i>').join("")}</div></div>`,
    '<div class="docs"><span>RAG Docs</span><img loading="lazy" src="assets/screenshot.webp" alt=""></div>',
    '<div class="leads"><small>LEAD SCORING　 /　 ROC-AUC</small><span>0.812 ↘</span><img loading="lazy" src="assets/mlflow-runs.webp" alt=""></div>',
    '<div class="mcp"><span>⌘ MCP Toolkit</span><img loading="lazy" src="assets/inspector.webp" alt=""></div>',
  ];
}
function buildLab() {
  buildTools();
  const art = posters();
  $("#labs").innerHTML = studies()
    .map(
      ([name, slug, tools, desc], i) =>
        `<button class="study" data-study="${i}"><div class="poster" aria-hidden="true">${art[i]}</div><div class="caption"><b>${name}</b> ${desc} ${arrow}</div></button>`,
    )
    .join("");
  const items = [...all(".study")];
  items.forEach((b, i) => (b.onclick = () => openStudy(i)));
  function arrange() {
    (layout.matches ? [0, 2, 4, 1, 3, 5] : [0, 1, 2, 3, 4, 5]).forEach((i) =>
      $("#labs").append(items[i]),
    );
  }
  arrange();
  layout.onchange = arrange;
}
document.addEventListener("DOMContentLoaded", () => {
  const dot = $("#pointer"),
    fine = matchMedia("(hover:hover) and (pointer:fine)"),
    calm = matchMedia("(prefers-reduced-motion: reduce)");
  let tx = 0,
    ty = 0,
    x = 0,
    y = 0,
    last = 0,
    raf = 0;
  dot.hidden = true;
  const place = () =>
    (dot.style.transform = "translate3d(" + x + "px," + y + "px,0)");
  const follow = (now) => {
    const k = 1 - Math.exp(-14 * Math.min((now - last) / 1000, 0.05));
    last = now;
    x += (tx - x) * k;
    y += (ty - y) * k;
    const there = Math.hypot(tx - x, ty - y) < 0.1;
    if (there) ((x = tx), (y = ty));
    place();
    raf = there ? 0 : requestAnimationFrame(follow);
  };
  document.addEventListener("pointermove", (e) => {
    if (!fine.matches || e.pointerType !== "mouse" || dlg.open) return;
    document.documentElement.classList.add("custom");
    const el = e.target.closest("button,a");
    tx = e.clientX;
    ty = e.clientY;
    if (dot.hidden || calm.matches) {
      x = tx;
      y = ty;
      place();
    } else if (!raf) {
      last = performance.now();
      raf = requestAnimationFrame(follow);
    }
    dot.hidden = false;
    const label = !el
      ? ""
      : el.matches(".study,.project,.piece,#brandView,.tryTool,.caseCard")
        ? tr("Abrir ↗", "Open ↗")
        : el.matches(".cv")
          ? "CV ↓"
          : el.matches('a[href^="http"]')
            ? "↗"
            : "";
    if (dot.textContent !== label) dot.textContent = label;
    dot.classList.toggle("over", !!el);
  });
  const reset = () => {
    dot.hidden = true;
    document.documentElement.classList.remove("custom");
  };
  document.documentElement.addEventListener("mouseleave", reset);
  window.addEventListener("blur", reset);
  window.addEventListener("scroll", reset, { passive: true });
  document.addEventListener("keydown", reset);
  document.addEventListener(
    "pointerdown",
    (e) => {
      if (
        e.pointerType === "mouse" &&
        e.button === 0 &&
        e.target.closest?.("a[href],button:not(:disabled),summary,label")
      )
        clickSound();
    },
    { passive: true },
  );
});
/* Som do clique: um "toc" que cai de 1200 para 560 Hz e um estalido por cima. */
let clickCtx, clickNoise;
function clickSound() {
  if (!window.AudioContext) return;
  const ac = (clickCtx ??= new AudioContext());
  if (ac.state === "suspended") ac.resume();
  const t = ac.currentTime,
    tone = ac.createOscillator(),
    level = ac.createGain();
  tone.frequency.setValueAtTime(1200, t);
  tone.frequency.exponentialRampToValueAtTime(560, t + 0.04);
  level.gain.setValueAtTime(0.0001, t);
  level.gain.exponentialRampToValueAtTime(0.045, t + 0.002);
  level.gain.exponentialRampToValueAtTime(0.0001, t + 0.06);
  tone.connect(level).connect(ac.destination);
  tone.start(t);
  tone.stop(t + 0.07);
  if (!clickNoise) {
    const n = Math.round(ac.sampleRate * 0.012);
    clickNoise = ac.createBuffer(1, n, ac.sampleRate);
    const d = clickNoise.getChannelData(0);
    for (let i = 0; i < n; i++)
      d[i] = (Math.random() * 2 - 1) * Math.exp((-6 * i) / n);
  }
  const snap = ac.createBufferSource(),
    high = ac.createBiquadFilter(),
    soft = ac.createGain();
  snap.buffer = clickNoise;
  high.type = "highpass";
  high.frequency.value = 2800;
  soft.gain.value = 0.05;
  snap.connect(high).connect(soft).connect(ac.destination);
  snap.start(t);
}
function buildTools() {
  const entries = [
    [
      "traco",
      "Traço",
      tr(
        "Uma rede neuronal que reconhece desenhos.",
        "A neural net that guesses your sketch.",
      ),
      "Python · scikit-learn · Canvas",
      tr(
        "Queria ver em que momento um círculo passa a ser um olho. Desenha no papel e acrescenta um traço de cada vez. A cada pausa, o modelo volta a escolher três hipóteses entre doze formas.",
        "When does a circle become an eye? Add one stroke at a time. After each stroke the model picks three guesses from twelve shapes.",
      ),
      tr(
        "Treinei uma rede neuronal com 19 200 desenhos do Quick, Draw! e exportei os pesos para JavaScript. No Chrome, a versão com pesos arredondados acertou em 2 037 dos 2 400 desenhos de teste (84,9%). O teste usa desenhos já reconhecidos pelo Quick, Draw! e só abrange estas doze categorias.",
        "I trained a neural network on 19,200 Quick, Draw! sketches and exported the weights to JavaScript. The browser model scored 2,037 out of 2,400 (84.9%) in Chrome. The test only covers these twelve categories and sketches already recognised by Quick, Draw!.",
      ),
    ],
    [
      "lado-b",
      "Lado B",
      tr(
        "Compara sons por ritmo e timbre.",
        "Find the sounds closest to yours.",
      ),
      "Web Audio · DSP · k-NN",
      tr(
        "O que torna dois sons parecidos? Escolhe uma batida e alterna entre ritmo e timbre. Os quatro vizinhos mudam com o critério. Podes usar os doze loops que sintetizei ou importar os teus.",
        "What makes two sounds similar? Pick a beat and switch between rhythm and tone. The four nearest neighbours change with the criterion. Try my twelve synthesised loops or import your own.",
      ),
      tr(
        "Comparo a energia em dez frequências e em 32 intervalos de tempo por semelhança de cosseno. Cada ficheiro fica no dispositivo. O leitor usa até oito segundos do primeiro canal e exporta o excerto em WAV.",
        "I compare energy at ten frequencies and in 32 time windows using cosine similarity. Files stay on the device. The player analyses up to eight seconds of the first channel and exports the excerpt as WAV.",
      ),
    ],
    [
      "tinta",
      "Tinta",
      tr(
        "De uma fotografia para uma paleta e um cartaz.",
        "Turn a photo into a palette and a print.",
      ),
      "OKLab · K-means · Canvas",
      tr(
        "Às vezes guardo uma imagem só pela combinação de cores. Fiz uma ferramenta para levar essas cores para outro projeto. Abre uma fotografia, escolhe o número de tons e guarda o cartaz ou as variáveis CSS.",
        "Sometimes I save an image just for its colours. I made a tool to carry those colours into a new project. Open a photo, choose the number of colours and save the poster or CSS variables.",
      ),
      tr(
        "O K-means agrupa os píxeis de uma amostra no espaço de cor OKLab. As percentagens indicam a proporção de cada grupo. As três paisagens de exemplo são desenhadas por código.",
        "K-means clusters sampled pixels in OKLab colour space. The percentages show each cluster’s share. All three sample landscapes are drawn in code.",
      ),
    ],
    [
      "margem",
      "Margem",
      tr(
        "Um marcador de texto que escolhe frases.",
        "A highlighter that picks out sentences.",
      ),
      "NLP · TF-IDF · TextRank",
      tr(
        "Queria um resumo em que pudesse voltar à frase exata. Cola um texto, escolhe o tamanho do resumo e vê onde cada frase aparece no original.",
        "I wanted a summary I could trace back to the exact sentence. Paste a text, choose the summary length and see where every sentence appears in the original.",
      ),
      tr(
        "Represento as frases como vetores TF-IDF. O TextRank ordena-as pelas ligações entre elas. Mostro as mais centrais na ordem original, com as palavras que ajudaram a ligá-las. Funciona melhor quando o texto repete vocabulário.",
        "I represent sentences as TF-IDF vectors and use TextRank to rank them by their connections. The most central sentences appear in the original order, alongside the words that link them. It works best with repeated vocabulary.",
      ),
    ],
  ];
  $("#tools").innerHTML = entries
    .map(
      ([slug, name, caption, tech], i) =>
        `<article class="tool"><a class="tryTool ${slug}" href="projects/${slug}/index.html?lang=${tr("pt", "en")}" target="_blank" rel="noopener" aria-label="${tr("Abrir", "Open")} ${name}"><img loading="lazy" src="assets/${slug}-${tr("pt", "en")}.webp" alt="${name}"></a><div class="caption"><button><b>${name}</b> ${caption} ${arrow}</button></div></article>`,
    )
    .join("");
  all(".tool").forEach((el, i) => {
    const [slug, name, caption, tech, idea, method] = entries[i];
    const launch = el.querySelector("a");
    el.querySelector("button").onclick = () =>
      show(
        `<small>João Franco　/　${tech}</small><h2>${name}</h2><p>${caption}</p><div class="labLinks"><a class="source" href="${launch.href}" target="_blank" rel="noopener">${tr("Experimentar", "Try it")} ↗</a>${source(slug)}<a class="source" href="projects/${slug}.zip" download>ZIP ↓</a></div>${launch.outerHTML}<p class="story">${idea}</p><p class="story">${method}</p>`,
      );
  });
}
