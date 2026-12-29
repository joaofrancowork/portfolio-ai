const $ = (q) => document.querySelector(q),
  all = (q) => document.querySelectorAll(q);
const icon = (n) => '<img alt="" src="assets/' + n + '.svg">';
const arrow = icon("arrow-up-right");
let en = false;
const tr = (pt, eng) => (en ? eng : pt);
for (const el of all(".social"))
  el.innerHTML = `
<a aria-label="GitHub" href="https://github.com/joaofrancowork">${icon("github")}</a>
<a aria-label="LinkedIn" href="https://www.linkedin.com/in/joaopgfranco/"><svg viewBox="0 0 24 24" fill="currentColor"><path fill-rule="evenodd" d="M3 1h18q2 0 2 2v18q0 2-2 2H3q-2 0-2-2V3q0-2 2-2M4 9h3.5v11H4zM5.75 4a1.86 1.86 0 1 0 .01 0M10 9h3.3v1.5c2-3 7-2.5 7 2.9V20h-3.5v-6c0-3.1-3.4-3-3.4 0v6H10Z"/></svg></a>
<a aria-label="Instagram" href="https://www.instagram.com/joaopgfranco/"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.3"/><circle cx="17.5" cy="6.7" r=".5"/></svg></a>
<a aria-label="Email" href="mailto:joaofrancowork@gmail.com">${icon("mail")}</a>`;
$("#logos").innerHTML = [
  "Python",
  "TypeScript",
  "Node.js",
  "React",
  "Supabase",
  "n8n",
  "ElevenLabs",
  "Docker",
  "Figma",
]
  .map((n) => "<span>" + icon(n.toLowerCase().replace(".", "")) + n + "</span>")
  .join("");
$("#logos").innerHTML += $("#logos").innerHTML;
function preview(i) {
  const bars = Array.from(
    { length: 124 },
    (_, j) =>
      '<i style="height:' +
      (5 +
        93 *
          Math.abs(
            Math.sin(j * 0.19) * Math.cos(j * 0.069) * Math.cos(j * 2.7),
          )) +
      '%"></i>',
  ).join("");
  const screens = [
    `<div class="dash"><aside><strong><img src="assets/eleva.svg" alt=""></strong>⌂　 Visão geral<br>⊞　 Edifícios<br>◉　 Ocorrências<br>◎　 Contactos<br>▤　 Documentos</aside><article><small>Edifícios　 /　 Alameda</small><h4>Visão geral</h4><div class="metrics"><div>Frações<b>32</b></div><div>Ocorrências<b>08</b></div><div>Intervenções<b>03</b></div></div><h5>Ocorrências recentes</h5>${["Elevador A", "Luz da garagem", "Portão de entrada"].map((s, k) => '<div class="issue">◉　' + s + "<span>" + ["Em curso", "Aberta", "Resolvida"][k] + "</span></div>").join("")}</article></div>`,
    `<div class="player"><div><b>◉　 ELEVA Voice</b><span>01　/　03</span></div><div class="wave">${bars}</div><div><strong>▶</strong>　 Sofia　 ·　 Clínica dentária<span>00:08</span></div></div>`,
    `<div class="chat"><b>●　Eva</b><p>Olá! Posso marcar uma consulta?</p><p>Claro. Prefere de manhã ou à tarde?</p><p>De manhã, se possível.</p><p>Tenho uma vaga às 10h. Confirmo?</p></div>`,
    '<img class="booking" loading="lazy" width="2160" height="1425" src="assets/live1.webp" alt="">',
    `<div class="terminal">● ● ●　　 pipeline.py<br><br><b>$ python pipeline.py</b><br> ↳ research　 ·　 PT<br> ↳ enrich　　 ·　 199 records<br> ↳ score　　　·　 199 qualified<br><br><b>◌ awaiting human approval _</b></div>`,
    `<div class="video"><b>▶</b><div class="wave">${bars}</div><code>00:12:04　 /　 demo.mp4</code></div>`,
  ];
  return (
    '<div aria-hidden="true" class="screen s' + i + '">' + screens[i] + "</div>"
  );
}
function recordings() {
  $(".sample").innerHTML =
    "<small>" +
    tr("Demonstrações de voz · PT", "Voice demos · Portuguese") +
    "</small>" +
    ["clinic", "avac", "remodelacoes"]
      .map(
        (file, j) =>
          `<label>${tr(["Clínica dentária", "Assistência técnica", "Remodelações"][j], ["Dental clinic", "HVAC service", "Home renovation"][j])}<audio controls preload="none" src="assets/${file}.mp3"></audio></label>`,
      )
      .join("");
  all("audio").forEach(
    (el) =>
      (el.onplay = () =>
        all("audio").forEach((other) => {
          if (el !== other) other.pause();
        })),
  );
}
function lab(i) {
  const panel = $(".sample div"),
    btn = $(".sample button"),
    result = $("output");
  let code = "";
  if (i === 0) {
    panel.innerHTML = ["A", "A", "A", "A", "A", "A", "A", "A", "B"]
      .map(
        (x, j) =>
          `<label><input type="checkbox" value="${x}" ${j < 8 ? "checked" : ""}> ${tr("Piso", "Floor")} ${j + 1} · ${tr("Elevador", "Lift")} ${x} · ${tr("parado", "stuck")}</label>`,
      )
      .join("");
    function group() {
      const selected = [...all(".sample input:checked")].map((x) => x.value);
      result.textContent =
        selected.length +
        tr(" relatos → ", " reports → ") +
        new Set(selected).size +
        (new Set(selected).size === 1
          ? tr(" ocorrência", " incident")
          : tr(" ocorrências", " incidents"));
    }
    panel.className = "reports";
    panel.onchange = group;
    btn.remove();
    group();
    code =
      "const incidents = new Map()\nfor (const report of reports) {\n  const key = report.liftId\n  const group = incidents.get(key) ?? []\n  incidents.set(key, [...group, report])\n}";
  }
  if (i === 3) {
    panel.innerHTML =
      ["09:30", "11:00", "14:30"]
        .map(
          (x, j) =>
            `<label><input type="checkbox" value="${x}" ${j < 2 ? "checked" : ""}> A · ${x}</label>`,
        )
        .join("") + "B · 11:00, 14:30";
    btn.onclick = () => {
      result.textContent =
        [...all(".sample input:checked")]
          .map((x) => x.value)
          .filter((x) => ["11:00", "14:30"].includes(x))
          .join(" · ") || tr("Sem horas em comum", "No common slots");
    };
    panel.onchange = () => (result.textContent = "");
    code = "const common = teamA.filter(slot => teamB.includes(slot))";
  }
  if (i === 5) {
    panel.innerHTML = `<label>${tr("Guião", "Script")}<input type="text" value="${tr("terça às dez", "Tuesday at ten")}"></label><label>${tr("Transcrição", "Transcript")}<input type="text" value="${tr("terça às três", "Tuesday at three")}"></label>`;
    btn.onclick = () => {
      const [a, b] = [...all(".sample input")].map((x) =>
        x.value.trim().split(/\s+/),
      );
      let n = 0;
      while (n < a.length && a[n] === b[n]) n++;
      result.textContent =
        n === a.length && n === b.length
          ? tr("Texto idêntico", "Identical text")
          : tr("Primeira diferença", "First difference") +
            " · " +
            (n + 1) +
            " · " +
            (a[n] || "∅") +
            " → " +
            (b[n] || "∅");
    };
    panel.oninput = () => (result.textContent = "");
    code =
      'from difflib import SequenceMatcher\n\na, b = script.split(), transcript.split()\nfor op, i, j, k, l in SequenceMatcher(None, a, b).get_opcodes():\n    if op != "equal":\n        print(a[i:j], b[k:l])';
  }
  if (code) {
    detail.insertAdjacentHTML(
      "beforeend",
      "<details><summary>" +
        tr("Exemplo de código", "Code example") +
        " · " +
        (i === 5 ? "Python" : "JavaScript") +
        "</summary><pre></pre></details>",
    );
    $("pre").textContent = code;
  }
}

function projects() {
  return [
    [
      "ELEVA Condomínios",
      tr("Produto em desenvolvimento", "Product in development"),
      "React · TypeScript · Supabase",
      tr(
        "Oito vizinhos comunicam a mesma avaria. Quantas tarefas deve receber o gestor?",
        "Eight neighbours report the same fault. How many tasks should the manager get?",
      ),
      tr(
        "Estou a desenvolver o software de gestão de condomínios da ELEVA. A gestora acompanha ocorrências, documentos e contas. A administração e os condóminos têm portais próprios. Um problema que estou a explorar é o dos pedidos repetidos. Se oito vizinhos avisam que o elevador parou, o gestor deve poder abrir uma única intervenção e responder a cada morador em privado.",
        "I’m developing ELEVA’s property management software. Managers track incidents, documents and finances. Building boards and residents have their own portals. I’m exploring how to handle duplicate reports. If eight neighbours report a broken lift, a manager should be able to assign a single repair and reply to each resident privately.",
      ),
      ["8 " + tr("relatos", "reports"), "1 " + tr("ocorrência", "incident")],
      tr("Agrupar relatos", "Group reports"),
      tr(
        "Elevador A · 8 relatos agrupados · A aguardar técnico",
        "Lift A · 8 linked reports · Awaiting technician",
      ),
    ],
    [
      tr("Agentes de voz", "Voice agents"),
      "Conversational AI",
      "ElevenLabs · Tool calling",
      tr(
        "14 agentes, oito para clínicas dentárias. Ouve três exemplos de atendimento.",
        "14 agents, eight for dental clinics. Listen to three sample calls.",
      ),
      tr(
        "Construí e afinei os fluxos de atendimento ao longo de 108 conversas de teste. Quando alguém pede uma marcação, a rececionista identifica o motivo, pergunta pela disponibilidade e confirma os detalhes antes de avançar.",
        "I built and refined call flows over 108 test conversations. When someone asks to book, the receptionist identifies the reason, asks about availability and confirms the details before proceeding.",
      ),
      ["14 " + tr("agentes", "agents"), "108 " + tr("testes", "tests")],
      tr("Pedir uma consulta", "Request an appointment"),
      tr(
        "«Claro. É a sua primeira consulta na clínica ou já é nosso paciente?»",
        "“Of course. Is this your first visit to the practice or are you already a patient?”",
      ),
    ],
    [
      "Eva",
      "WhatsApp · Web · " + tr("Voz", "Voice"),
      "WhatsApp · ElevenLabs · Git",
      tr(
        "Uma assistente com a mesma identidade em três canais.",
        "One assistant with a consistent voice across three channels.",
      ),
      tr(
        "Escrevi os prompts e os fluxos da Eva. No WhatsApp pode mostrar várias opções por escrito. Ao telefone, uma pergunta curta de cada vez dá espaço para responder. Guardo as versões em Git para comparar alterações e recuperar comportamentos anteriores.",
        "I wrote Eva’s prompts and conversation flows. WhatsApp can show multiple written options. Over the phone, a single short question leaves room for an answer. I track changes in Git so I can compare revisions and restore earlier behaviour.",
      ),
      ["WhatsApp", tr("Telefone", "Phone")],
      tr("Adaptar para voz", "Adapt for voice"),
      tr(
        "«Prefere de manhã ou à tarde?»",
        "“Would mornings or afternoons work better?”",
      ),
    ],
    [
      "ELEVA Agenda",
      tr("Agendamento online", "Online booking"),
      "TypeScript · Cloudflare Workers · SQL",
      tr(
        "Marcação de diagnósticos da ELEVA diretamente no site.",
        "Book an ELEVA discovery call directly on the website.",
      ),
      tr(
        "Desenvolvi o sistema que usamos para marcar diagnósticos de 30 minutos. A página de marcações e a janela integrada no site consultam a mesma API. O motor cruza os horários da equipa com o Google Calendar antes de mostrar as horas livres. Cada empresa pode configurar a sua agenda sem duplicar o código.",
        "I built the system we use to book 30-minute discovery calls. The standalone page and the embedded booking window use the same API. The engine checks team schedules against Google Calendar before displaying open slots. Each business can configure its calendar without duplicating code.",
      ),
      ["09:30", "11:00", "14:30"],
      tr("Ver disponibilidade comum", "Find shared availability"),
      tr(
        "Equipa A e equipa B disponíveis às 11:00.",
        "Team A and team B are both available at 11:00.",
      ),
    ],
    [
      tr("Prospeção multiagente", "Multi-agent research"),
      "AI Agents",
      "Python · Claude API · Scoring",
      tr(
        "Um sistema diário de pesquisa e qualificação que já analisou 199 PME portuguesas.",
        "A daily research and qualification pipeline that has assessed 199 Portuguese SMEs.",
      ),
      tr(
        "Separei a pesquisa, a qualificação, a escrita e a preparação do contacto entre agentes. O pipeline em Python enriquece os registos e calcula a prioridade. Cada mensagem fica à espera de aprovação humana. Dos 199 negócios qualificados, a equipa contactou 124.",
        "I split research, qualification, writing and outreach preparation across agents. A Python pipeline enriches records and calculates priority. Each message waits for human approval. The team contacted 124 of the 199 qualified businesses.",
      ),
      [
        "199 " + tr("qualificadas", "qualified"),
        "124 " + tr("contactadas", "contacted"),
      ],
      tr("Rever rascunho", "Review draft"),
      tr(
        "«Olá, vi que recebem marcações por telefone. Posso mostrar como funcionaria uma agenda online?» · Aprovação pendente",
        "“Hi, I noticed you take bookings by phone. May I show you how an online calendar would work?” · Approval pending",
      ),
    ],
    [
      "Demo Studio",
      tr("Ferramenta interna", "Internal tool"),
      "Python · Whisper · FFmpeg",
      tr(
        "Geração de vídeos narrados com verificação automática do guião.",
        "Narrated demo videos with automatic script checks.",
      ),
      tr(
        "Criei uma ferramenta em Python que gera a locução de uma demonstração e monta o vídeo com FFmpeg. O Whisper transcreve o áudio gerado para localizar as frases em que a voz se desviou do guião original.",
        "I built a Python tool that generates narration for a demo and assembles the video with FFmpeg. Whisper transcribes the generated audio to locate sentences where the narration departed from the original script.",
      ),
      [".txt", ".wav", ".mp4"],
      tr("Comparar transcrição", "Compare transcript"),
      tr(
        "00:12 · Guião “terça às dez” → Áudio “terça às três”",
        "00:12 · Script “Tuesday at ten” → Audio “Tuesday at three”",
      ),
    ],
  ];
}
function designs() {
  return [
    [
      "ELEVA",
      tr("Identidade · Personagem · Web", "Brand identity · Character · Web"),
      [
        "eleva0",
        "live0",
        "phone",
        "eleva19",
        "eleva20",
        "eleva18",
        "eleva21",
        "live1",
        ...Array.from({ length: 9 }, (_, i) => "eleva" + (i + 1)),
        ...Array.from({ length: 7 }, (_, i) => "eleva" + (i + 11)),
      ],
      tr(
        "Criei a identidade visual da ELEVA e a Eleva, a personagem 3D da marca. Usei a seta do logótipo no crachá da personagem. No site e nas redes sociais, o verde-lima destaca uma palavra, uma ação ou a própria Eleva.",
        "I created ELEVA’s visual identity and Eleva, our 3D character. Her badge carries the arrow from the logo. Across the website and social posts, lime green draws attention to a word, an action or Eleva herself.",
      ),
    ],
    [
      "Rock in Rio Lisboa 2026",
      "Art Direction · Digital · Outdoor",
      ["p1", 11, 38, 39, 40, 41, 42, 43, 12, 13, 14, 15, 16, 17, 18, 19, 10],
      tr(
        "Da campanha Stage for Dreams às credenciais do festival. Criei peças para redes sociais, publicidade exterior, transportes e ativações de parceiros. Trabalhei também no site e na app do festival.",
        "From Stage for Dreams to festival credentials. I created work for social, outdoor, transit and partner activations, and contributed to the festival website and app.",
      ),
    ],
    [
      "NorthBrid",
      "Branding · Mobile UX/UI",
      Array.from({ length: 13 }, (_, i) => "n" + i),
      tr(
        "Conceito de banca digital. A identidade passa do cartão físico para a aplicação móvel e o relógio.",
        "A digital banking concept extending the identity from a physical card to a mobile app and watch.",
      ),
    ],
    [
      "Grey Poupon",
      "D&AD Bronze · 2021",
      [32, 20, 21, 22, 23, 24, 25, 26, 28, 29, 30, 31],
      tr(
        "Párdôn My French explora o som de expressões francesas na embalagem, em anúncios e nas redes sociais.",
        "Párdôn My French plays with the sound of French expressions across packaging, advertising and social media.",
      ),
    ],
    [
      "3 Pollutions",
      "Editorial · Typography",
      ["p3", 1, 2, 3, 4, 5, 6, 7, 8, 0],
      tr(
        "Três linguagens gráficas para a poluição digital, sonora e luminosa.",
        "Three graphic languages for digital, noise and light pollution.",
      ),
    ],
    [
      "The Dealer",
      "Digital · Social",
      [47, 46, 48, 49],
      tr(
        "Personagem, lettering e composições para conteúdos digitais.",
        "Character, lettering and compositions for digital content.",
      ),
    ],
  ];
}
const dlg = $("dialog"),
  detail = $("#detail");
function show(html) {
  detail.innerHTML = html;
  dlg.showModal();
  dlg.scrollTop = 0;
  document.body.style.overflow = "hidden";
}
dlg.onclose = () => {
  dlg.classList.remove("case");
  if (caseOf(location.hash)) history.replaceState(null, "", location.pathname);
  all("audio").forEach((a) => a.pause());
  document.body.style.overflow = "";
};
$(".close").onclick = () => dlg.close();
dlg.onclick = (e) => {
  if (e.target === dlg && !detail.contains(e.target)) dlg.close();
};
function project(i) {
  const [title, type, tech, lead, desc, stats, action, result] = projects()[i];
  const samples = [
    tr(
      "Elevador parado · Piso 2  /  Elevador bloqueado · Piso 5  /  +6",
      "Lift stuck · Floor 2  /  Lift stopped · Floor 5  /  +6",
    ),
    tr("Chamada recebida", "Incoming call"),
    tr(
      "WhatsApp → Tem preferência?  ① Manhã  ② Tarde",
      "WhatsApp → Any preference?  ① Morning  ② Afternoon",
    ),
    "A → 09:30, 11:00   /   B → 11:00, 14:30",
    tr(
      "Clínica Exemplo · Marcação por telefone",
      "Example Clinic · Phone bookings",
    ),
    "script.txt   +   transcript.txt",
  ];
  show(
    `<small>${type}</small><h2>${title}</h2><p>${desc}</p><div class="tech">${tech}</div><div class="sample"><small>${tr("Exemplo simulado", "Simulated example")}</small><div>${samples[i]}</div><output></output><button class="btn primary">${action}</button></div>${i === 3 ? '<a class="email" href="https://agenda.eleva-ai.pt/eleva/diagnostico" target="_blank" rel="noopener">agenda.eleva-ai.pt ' + arrow + "</a>" : ""}`,
  );
  if (i === 3)
    $(".tech").insertAdjacentHTML(
      "afterend",
      '<img class="bookingDetail" src="assets/live1.webp" alt="ELEVA Agenda">',
    );
  if (i === 4 || i === 5)
    detail.insertAdjacentHTML(
      "beforeend",
      source(i === 4 ? "multi-agent-sales-assistant" : "voice-demo-generator"),
    );
  let done = false;
  $(".sample button").onclick = (e) => {
    done = !done;
    $("output").textContent = done ? result : "";
    e.currentTarget.textContent = done ? tr("Reiniciar", "Reset") : action;
  };
  if (i === 1) recordings();
  else lab(i);
}
$("#brandView").onclick = $("#brandGallery").onclick = () => gallery(0, 1);
/* The first image of each project, with its size so the page never jumps.
   The two heaviest have a smaller copy ("-s"); the gallery opens the full one. */
const covers = {
  eleva0: [1080, 1350],
  p1: [1149, 736, "-s"],
  n0: [1750, 1372],
  32: [1149, 646, "-s"],
  p3: [1280, 800],
  47: [1069, 1069],
};
const cover = (name) => {
  const [width, height, small = ""] = covers[name];
  return `width="${width}" height="${height}" src="assets/${name}${small}.webp"`;
};
function gallery(i, start = 0) {
  const [title, type, images, desc] = designs()[i];
  show(
    `<small>${type}</small><h2>${title}</h2><div class="viewer"><img alt=""></div><div class="controls"><button aria-label="Anterior / Previous">${icon("chevron-left")}</button><span></span><button aria-label="Seguinte / Next">${icon("chevron-right")}</button></div><p>${desc}</p>`,
  );
  let n = start;
  function step(delta) {
    n = (n + delta + images.length) % images.length;
    $(".viewer img").src = "assets/" + images[n] + ".webp";
    $(".viewer").classList.toggle("brandArt", i === 0);
    $(".viewer img").alt = title + " — " + (n + 1);
    $(".controls span").textContent = n + 1 + " / " + images.length;
  }
  $(".controls button:first-child").onclick = () => step(-1);
  $(".controls button:last-child").onclick = () => step(1);
  dlg.onkeydown = (e) => {
    if (!$(".viewer")) return;
    if (e.key === "ArrowRight") step(1);
    if (e.key === "ArrowLeft") step(-1);
  };
  step(0);
}
const layout = matchMedia("(min-width:721px)");
function render() {
  document.documentElement.lang = en ? "en" : "pt-PT";
  all("[data-en]").forEach((el) => {
    el.dataset.pt ??= el.innerHTML;
    el.innerHTML = en ? el.dataset.en : el.dataset.pt;
  });
  buildLab();
  buildWork();
  $(".cv").href =
    "assets/CV_JoaoPedroFranco_UXUI_AI_Engineer_" + tr("PT", "EN") + ".pdf";
  $(".cv").download =
    "CV_Joao_Pedro_Guerrinha_Franco_Agentic_AI_Engineer_" + tr("PT", "EN") + ".pdf";
  $("#projects").innerHTML = projects()
    .map(
      ([title, type, tech, lead, desc, stats], i) =>
        `<button class="project" data-id="${i}">${preview(i)}<div class="caption"><b>${title}</b> ${[tr("Em desenvolvimento · Protótipo", "In development · Prototype"), tr("Ouvir três demonstrações", "Listen to three demos"), tr("Assistente para WhatsApp, web e voz", "WhatsApp, web and voice assistant"), tr("Sistema de marcações · TypeScript", "Booking system · TypeScript"), tr("199 PME qualificadas com Python e Claude", "199 SMEs qualified with Python and Claude"), tr("Vídeo com Whisper e FFmpeg", "Video with Whisper and FFmpeg")][i]} ${arrow}</div></button>`,
    )
    .join("");
  all(".project").forEach((el, i) => (el.onclick = () => project(i)));
  const cards = [...all(".project")];
  cards[1].id = "voice";

  function orderGallery() {
    [0, 1, 2, 3, 4, 5].forEach((i) =>
      $("#projects").append(cards[layout.matches ? [0, 3, 2, 1, 4, 5][i] : i]),
    );
  }
  const updateStudies = layout.onchange;
  layout.onchange = () => {
    updateStudies();
    orderGallery();
  };
  orderGallery();
  $("#archive").innerHTML = designs()
    .map(
      ([title, type, imgs]) =>
        `<button class="piece"><div><img loading="lazy" alt="" ${cover(imgs[0])}></div><div class="caption"><b>${title}</b> ${type} ${arrow}</div></button>`,
    )
    .join("");
  all(".piece").forEach((el, i) => (el.onclick = () => gallery(i)));
  $("#stack").innerHTML = [
    [
      tr("Linguagens", "Languages"),
      "Python, TypeScript, JavaScript, SQL, HTML, CSS",
    ],
    [
      "AI & ML",
      tr(
        "Claude API, OpenAI API, Gemini API, Grok, MCP, RAG, Embeddings, Pesquisa híbrida, Chroma, Qdrant, Tool calling, Sistemas multiagente, LangGraph (em aprendizagem), Structured outputs, Prompt engineering, Evals, Guardrails, LoRA, PyTorch, scikit-learn, MLflow, pandas",
        "Claude API, OpenAI API, Gemini API, Grok, MCP, RAG, Embeddings, Hybrid search, Chroma, Qdrant, Tool calling, Multi-agent systems, LangGraph (learning), Structured outputs, Prompt engineering, Evals, Guardrails, LoRA, PyTorch, scikit-learn, MLflow, pandas",
      ),
    ],
    [
      tr("Programar com IA", "AI-assisted coding"),
      "Claude Code, GitHub Copilot, Codex",
    ],
    [
      tr("Voz e automação", "Voice & automation"),
      "ElevenLabs, Whisper, Twilio, n8n, LangChain, Webhooks, FFmpeg",
    ],
    [
      "Full stack",
      tr(
        "React, Vite, PWA, Node.js, FastAPI, APIs REST, PostgreSQL, Supabase",
        "React, Vite, PWA, Node.js, FastAPI, REST APIs, PostgreSQL, Supabase",
      ),
    ],
    [
      tr("Testes e cloud", "Testing & cloud"),
      "Vitest, Playwright, pytest, Git, GitHub Actions, Docker, Cloudflare Workers, Cloudflare D1",
    ],
    [
      tr("Design de produto", "Product design"),
      tr(
        "Figma, Framer, Webflow, Adobe Photoshop, Adobe Illustrator, Adobe InDesign, UX/UI, Design de serviços, Conversational UX, Prototipagem, Design systems, Acessibilidade, Branding",
        "Figma, Framer, Webflow, Adobe Photoshop, Adobe Illustrator, Adobe InDesign, UX/UI, Service design, Conversational UX, Prototyping, Design systems, Accessibility, Branding",
      ),
    ],
  ]
    .map(
      ([label, tech]) =>
        '<div class="row"><h3>' +
        label +
        "</h3><div>" +
        tech
          .split(", ")
          .map((n) => "<span>" + n + "</span>")
          .join("") +
        "</div></div>",
    )
    .join("");
  $("#profile").innerHTML =
    `<h2>João Pedro Franco</h2><p>${tr("Sou Service Designer &amp; AI Engineer e cofundador da ELEVA, em Lisboa. Trabalho no código e na experiência de quem o usa. Tanto posso estar a testar o que uma rececionista virtual diz quando alguém hesita como a desenhar o ecrã onde a equipa confirma a marcação.", "I’m a Service Designer &amp; AI Engineer and co-founder of ELEVA in Lisbon. I work on both the code and the experience of using it. One day I’m testing what a virtual receptionist says when someone hesitates. The next I’m designing the screen where the team confirms the booking.")}</p><p>${tr("Antes da ELEVA, trabalhei em design para marcas como MEO, Pepsi e Via Verde. No IADE, desenvolvi um conceito de campanha para a Levi’s e orientei uma equipa internacional na criação de oito capas para um briefing da Vogue.", "Before ELEVA, I worked on design for brands including MEO, Pepsi and Via Verde. At IADE I developed a campaign concept for Levi’s and mentored an international team creating eight covers for a Vogue brief.")}</p><p>${tr("Sou apaixonado por IA e acompanho todos os dias no X o que se passa na área pelo mundo fora. Quando um tema me desperta a curiosidade, faço um <a href='https://www.instagram.com/joaopgfranco/'>vídeo para as redes sociais</a>. Também gosto de finanças e sigo de perto os mercados de cripto e a Web3.", "I’m fascinated by AI. I spend time on X every day following developments around the world. When something catches my eye, I make a <a href='https://www.instagram.com/joaopgfranco/'>video about it for social media</a>. I’m also into finance and follow crypto markets and Web3 closely.")}</p><a class="btn" href="${$(".cv").getAttribute("href")}" target="_blank">${tr("Abrir CV", "Open CV")} ${arrow}</a></article>`;
  $("#journey").innerHTML = [
    [
      "2026 — " + tr("agora", "now"),
      "ELEVA",
      "Co-founder · Service Designer &amp; AI Engineer, Product Design",
    ],
    ["2025 — 2026", "Rock in Rio Lisboa", "Creative & UX/UI Designer"],
    [
      "2023 — 2024",
      "Pepper Brand Taste",
      "Graphic Designer · Continente, Pepsi, ActivoBank, Lusíadas",
    ],
    [
      "2022 — 2023",
      "Solid Dogma",
      "Junior Designer · Mimosa, Super Bock Coruja",
    ],
    [
      "2020 — 2021",
      "Dentsu Creative",
      "Digital Designer · MEO Sudoeste, Moche XL eSports, FPF",
    ],
    [
      "2023 — 2025",
      "IADE Creative University",
      tr(
        "Mestrado em Marketing, Design e Publicidade",
        "MA in Marketing, Design and Advertising",
      ),
    ],
    ["2020 — 2022", "Solent University", "Graphic Design · 17/20"],
  ]
    .map(
      ([dates, name, role]) =>
        `<div class="row"><span class="tag">${dates}</span><h3>${name}</h3><p>${role}</p></div>`,
    )
    .join("");
}
$("#lang").onclick = () => {
  en = !en;
  render();
};
render();
openFromAddress();
