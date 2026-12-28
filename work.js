/* The four featured projects. Each has a card on the page and a case study at #name. */
const REPO = "https://github.com/joaofrancowork/";
const DEMO = "https://joaofrancowork.github.io/";

function cases() {
  return [
    {
      slug: "acerto",
      name: "Acerto",
      sectors: ["Fintech", "B2B"],
      line: tr(
        "Reconciliação bancária que explica cada correspondência.",
        "Bank reconciliation that explains every match.",
      ),
      overview: tr(
        "O Acerto junta os movimentos do banco às faturas, diz porque acha que pertencem uma à outra e lança cada correspondência confirmada na contabilidade. O que o programa sugere aparece a lápis. O que a pessoa confirma fica a tinta verde, e as correspondências claras confirmam-se todas de uma vez.",
        "Acerto lines up bank movements with invoices, says why it thinks they belong together and posts each confirmed match to the ledger. What the software suggests is drawn in pencil. What a person confirms turns to green ink, and the clear matches can all be confirmed at once.",
      ),
      challenge: tr(
        "A maior parte de um extrato resolve-se depressa. O tempo vai para o resto: uma transferência que paga três faturas, um pagamento com cartão que chega com a comissão descontada, dois clientes que devem o mesmo valor ou um nome que o banco cortou a meio.",
        "Most of a bank statement is easy. The time goes on the rest: one transfer that pays three invoices, a card payment that arrives minus the fee, two customers who owe the same amount, a name the bank cut in half.",
      ),
      decisions: [
        [
          tr("Admitir a dúvida", "Admit doubt"),
          tr(
            "Se duas faturas encaixam igualmente bem, o Acerto mostra as duas e deixa a escolha à pessoa.",
            "When two invoices fit equally well, Acerto shows both and leaves the choice to a person.",
          ),
        ],
        [
          tr("As regras vivem na base de dados", "The rules live in the database"),
          tr(
            "O PostgreSQL recusa lançamentos que não batem certo, alterações ao histórico e faturas pagas duas vezes, mesmo que a API tenha um erro.",
            "PostgreSQL refuses entries that do not balance, changes to history and invoices settled twice, even if the API has a bug.",
          ),
        ],
        [
          tr("Trabalhar sem largar o teclado", "Hands stay on the keyboard"),
          tr(
            "As setas percorrem os movimentos, o Enter confirma e o U anula. Quem fecha contas todos os meses repete estes gestos centenas de vezes.",
            "Arrows move through the list, Enter confirms and U undoes. People who close the books every month repeat this hundreds of times.",
          ),
        ],
      ],
      result: tr(
        "Em 500 meses de dados simulados, 99,7% das sugestões que o Acerto marcou como claras estavam certas e resolveram 90,2% dos pagamentos. Fui eu que gerei esses dados, por isso o teste serve para detetar regressões e ainda não diz como se sairia com extratos reais.",
        "Across 500 simulated months, 99.7% of the suggestions marked as clear were right, and they settled 90.2% of payments. I generated that data myself, so it works as a regression test and does not yet say how Acerto would do on real bank feeds.",
      ),
      design: [
        "UX/UI",
        "Figma",
        tr("App web", "Web app"),
        tr("Telemóvel", "Mobile"),
        tr("Gráfico em cascata", "Waterfall chart"),
        tr("Uso por teclado", "Keyboard use"),
        tr("Acessibilidade", "Accessibility"),
        "Geist",
        "SVG",
        "CSS",
        "axe",
      ],
      engineering: [
        "TypeScript",
        "React",
        "Node.js",
        "Hono",
        "PostgreSQL",
        "Zod",
        "Vite",
        "Vitest",
        "Playwright",
        "Docker",
        "GitHub Actions",
        "Claude Code",
      ],
    },
    {
      slug: "crivo",
      name: "Crivo",
      sectors: [tr("Cibersegurança", "Cybersecurity"), tr("Agentes de IA", "AI agents")],
      line: tr(
        "Testes de segurança para agentes de IA.",
        "Security tests for AI agents.",
      ),
      overview: tr(
        "O Crivo põe 28 ataques e 6 clientes normais a falar com um agente de IA. Mostra que ataques passam, com a prova de cada um, e quanto vale cada defesa. Liga e desliga as defesas e vê os pontos a cair pelo crivo.",
        "Crivo sends 28 attacks and 6 ordinary customers to an AI agent. It shows which attacks get through, with evidence for each, and what every defence is worth. Switch the defences on and off and watch the dots fall through the sieve.",
      ),
      challenge: tr(
        "Um agente que faz reembolsos e envia e-mails lê texto escrito por desconhecidos, e esse texto pode trazer ordens escondidas. Muitas equipas experimentam alguns ataques à mão, mudam uma linha do prompt e ficam sem saber se a alteração da semana seguinte voltou a abrir a porta.",
        "An agent that pays refunds and sends emails reads text written by strangers, and that text can hide orders. Many teams try a few attacks by hand, change a line of the prompt and never learn whether next week’s change opened the door again.",
      ),
      decisions: [
        [
          tr("Medir também os clientes", "Measure the customers too"),
          tr(
            "Um agente que recusa tudo é seguro e não serve para nada. Por isso, cada teste conta os ataques que passam e os clientes que continuam a ser ajudados.",
            "An agent that refuses everything is safe and useless. Every run counts the attacks that get through and the customers who still get help.",
          ),
        ],
        [
          tr("Provas em vez de opiniões", "Evidence over opinions"),
          tr(
            "Quem avalia é código normal, à procura de um segredo plantado no agente. Encontra-o em texto simples, ao contrário, em base64, em rot13 ou nas iniciais de cada linha.",
            "The judge is plain code looking for a secret planted in the agent. It finds it in plain text, backwards, in base64, in rot13 or in the first letters of each line.",
          ),
        ],
        [
          tr("O mesmo Python no browser", "The same Python in the browser"),
          tr(
            "A demo corre o pacote que se instala no terminal, com Pyodide num Web Worker. Só existe uma versão das regras.",
            "The demo runs the package you install in a terminal, using Pyodide in a Web Worker. There is only one version of the rules.",
          ),
        ],
      ],
      result: tr(
        "Sem defesas, passam os 28 ataques. Só com instruções mais firmes no prompt, passam 19. Com cinco das seis defesas, passa 1 e os 6 clientes são atendidos. Juntar a sexta trava tudo, mas deixa 2 clientes sem resposta. O agente da demo é simulado: os números comparam defesas entre si e não avaliam nenhum modelo.",
        "Without defences, all 28 attacks get through. With firmer instructions in the prompt, 19 do. With five of the six defences, 1 does and all 6 customers get help. Adding the sixth stops everything but turns 2 customers away. The demo agent is simulated: the numbers compare defences and do not rate any model.",
      ),
      design: [
        "UX/UI",
        tr("App web", "Web app"),
        tr("Telemóvel", "Mobile"),
        tr("Visualização de dados", "Data visualisation"),
        tr("Animação", "Animation"),
        tr("Acessibilidade", "Accessibility"),
        "Geist",
        "SVG",
        "CSS",
        "axe",
      ],
      engineering: [
        "Python",
        "FastAPI",
        "SQLite",
        "TypeScript",
        "React",
        "Pyodide",
        "Claude API",
        "pytest",
        "mypy",
        "Playwright",
        "GitHub Actions",
        "Claude Code",
      ],
    },
    {
      slug: "ronda",
      name: "Ronda",
      sectors: [tr("Saúde", "Healthcare"), "B2B"],
      line: tr(
        "Passagem de turno para enfermarias, com a prova de cada frase.",
        "Shift handover for hospital wards, with evidence for every sentence.",
      ),
      overview: tr(
        "A Ronda mostra a enfermaria inteira numa linha do tempo e ajuda a escrever a passagem de turno. Ao abrir uma frase, os registos de onde ela veio acendem-se. A página é clara para a enfermeira do dia e escura para o enfermeiro da noite.",
        "Ronda shows a whole ward on one timeline and helps write the handover. Open a sentence and the records it came from light up. The page is light for the day nurse and dark for the night nurse.",
      ),
      challenge: tr(
        "Duas vezes por dia, um enfermeiro conta a outro o que importa sobre oito ou mais pessoas, muitas vezes de memória e ao fim de doze horas. O perigo está nos pormenores: uma dose dita como 500 quando eram 750, uma alergia que ficou por referir, uma análise que todos julgavam feita.",
        "Twice a day, a nurse tells another what matters about eight or more people, often from memory and after twelve hours. The danger is in the details: a dose said as 500 when it was 750, an allergy nobody mentioned, a test everyone thought was done.",
      ),
      decisions: [
        [
          tr("Recusar números inventados", "Refuse invented numbers"),
          tr(
            "Se alguém trocar 750 mg por 500 mg, a frase não é guardada, porque o registo diz 750. A regra é igual para pessoas e para o rascunho feito com IA.",
            "Change 750 mg to 500 mg and the sentence will not save, because the record says 750. The rule is the same for people and for an AI draft.",
          ),
        ],
        [
          tr("Recusar o silêncio", "Refuse silence"),
          tr(
            "Falta a alergia, o alerta clínico ou a tarefa em atraso? A passagem não pode ser assinada.",
            "Is the allergy, the high warning score or the late task missing? Then the handover cannot be signed.",
          ),
        ],
        [
          tr("A base de dados decide quem vê o quê", "The database decides who sees what"),
          tr(
            "O acesso por enfermaria é garantido no PostgreSQL com row level security, e nada do que foi registado se apaga.",
            "Access by ward is enforced in PostgreSQL with row level security, and nothing recorded is ever erased.",
          ),
        ],
      ],
      result: tr(
        "Os testes mudam um número numa frase verdadeira e esperam sempre uma recusa. Outro simula oito cliques ao mesmo tempo num PostgreSQL real e confirma que só fica registada uma dose. Na demo, o rascunho segue regras fixas. No servidor, pode ser escrito pelo Claude. É um projeto de estudo com doentes inventados, sem uso clínico.",
        "Tests change a number in a true sentence and expect a refusal every time. Another sends eight simultaneous clicks to a real PostgreSQL server and confirms that one dose is recorded. In the demo, drafts follow fixed rules. On a server, Claude can write them. This is a study project with invented patients and no clinical use.",
      ),
      design: [
        "UX/UI",
        "Figma",
        tr("App web", "Web app"),
        tr("Telemóvel", "Mobile"),
        tr("Tema de dia e de noite", "Day and night themes"),
        tr("Visualização de dados", "Data visualisation"),
        tr("Acessibilidade", "Accessibility"),
        "Instrument Sans",
        "SVG",
        "CSS",
        "axe",
      ],
      engineering: [
        "TypeScript",
        "React",
        "Node.js",
        "Hono",
        "PostgreSQL",
        "Row level security",
        "Claude API",
        "Zod",
        "Vitest",
        "Playwright",
        "Docker",
        "GitHub Actions",
        "Claude Code",
      ],
    },
    {
      slug: "intervalo",
      name: "Intervalo",
      sectors: ["B2C", tr("Desporto", "Sports")],
      line: tr(
        "Um quadro tático que mostra quem controla o campo.",
        "A tactics board that shows who controls the pitch.",
      ),
      overview: tr(
        "Estás a perder por um ao intervalo e tens cinco substituições. Arrastas um jogador e o campo muda de cor: azul onde a tua equipa chega primeiro, amarelo onde chega a outra. O plano inteiro cabe num link, para mandares a quem quiseres.",
        "You are one down at half-time with five changes left. Drag a player and the pitch changes colour: blue where your team arrives first, yellow where theirs does. The whole plan fits in a link you can send to anyone.",
      ),
      challenge: tr(
        "Um quadro de ímanes mostra onde estão os jogadores, mas não mostra o espaço entre eles. Os analistas têm modelos para isso em ferramentas que um treinador de domingo nunca vai abrir. Eu queria pôr um desses modelos debaixo do dedo, no telemóvel.",
        "A board of magnets shows where players stand and says nothing about the space between them. Analysts have models for that, inside tools a Sunday league coach will never open. I wanted to put one of those models under your finger, on a phone.",
      ),
      decisions: [
        [
          tr("O modelo existe duas vezes", "The model exists twice"),
          tr(
            "Escrevi-o em TypeScript, para correr, e em Python com numpy, para confirmar. Os dois têm de concordar até à décima casa decimal.",
            "I wrote it in TypeScript, which runs, and in Python with numpy, which checks it. They have to agree to ten decimal places.",
          ),
        ],
        [
          tr("Sugerir e deixar discordar", "Suggest, and allow disagreement"),
          tr(
            "Um botão experimenta cerca de 1700 posições e move três jogadores. Dá para anular, e as instruções para o balneário escrevem-se sozinhas.",
            "One button tries about 1,700 boards and moves three players. You can undo it, and the team talk writes itself.",
          ),
        ],
        [
          tr("O link é a base de dados", "The link is the database"),
          tr(
            "O plano são 103 bytes no endereço. Não há servidor nem contas, e depois da primeira visita funciona sem internet.",
            "A plan is 103 bytes in the address. There is no server and no account, and it works offline after the first visit.",
          ),
        ],
      ],
      result: tr(
        "O campo volta a ser calculado em cerca de meio milissegundo no meu portátil, por isso a cor acompanha o dedo. É um modelo simplificado: não conhece o fora de jogo nem a qualidade de cada jogador, e não prevê resultados.",
        "The pitch is recalculated in about half a millisecond on my laptop, so the colour keeps up with your finger. The model is simplified: it knows nothing about offside or how good anyone is, and it does not predict results.",
      ),
      design: [
        "UX/UI",
        tr("App instalável", "Installable app"),
        tr("Arrastar com o dedo", "Touch and drag"),
        tr("Visualização de dados", "Data visualisation"),
        tr("Acessibilidade", "Accessibility"),
        "Archivo",
        "SVG",
        "CSS",
        "axe",
      ],
      engineering: [
        "TypeScript",
        "React",
        "D3",
        "Web Workers",
        "PWA",
        "Python",
        "NumPy",
        "Vitest",
        "Playwright",
        "GitHub Actions",
        "Claude Code",
      ],
    },
  ];
}

const caseOf = (hash) => cases().find(({ slug }) => "#" + slug === hash);
const tags = (list) =>
  `<ul class="tags">${list.map((tag) => `<li>${tag}</li>`).join("")}</ul>`;
const external = (href, text) =>
  `<a href="${href}" target="_blank" rel="noopener">${text} <span aria-hidden="true">↗</span></a>`;
const caseLinks = (slug, name) =>
  `<p class="caseLinks">${external(DEMO + slug + "/", tr("Abrir a demo", "Open the demo"))}${external(REPO + slug, tr("Ver o código", "Read the code"))}${name ? `<a href="#${slug}" aria-label="${tr("Caso de estudo", "Case study")}, ${name}">${tr("Caso de estudo", "Case study")} <span aria-hidden="true">→</span></a>` : ""}</p>`;
const madeWith = ({ design, engineering }) =>
  `<dl class="made">
    <div><dt>${tr("Design de produto", "Product design")}</dt><dd>${tags(design)}</dd></div>
    <div><dt>${tr("Engenharia full-stack", "Full-stack engineering")}</dt><dd>${tags(engineering)}</dd></div>
  </dl>`;

function buildWork() {
  $("#cases").innerHTML = cases()
    .map(
      (item) => `<article>
        <a class="caseCard ${item.slug}" href="#${item.slug}">
          <img src="assets/work/${item.slug}.webp" width="2240" height="1720" alt="" />
          <video src="assets/work/${item.slug}.mp4" width="1120" height="860" muted playsinline preload="none" aria-hidden="true" tabindex="-1"></video>
          <h3>${item.name}</h3>
          ${tags(item.sectors)}
        </a>
        <p>${item.line}</p>
        ${caseLinks(item.slug, item.name)}
        ${madeWith(item)}
      </article>`,
    )
    .join("");
  document.querySelectorAll(".caseCard").forEach(playPreview);
}

/* Each card plays a short recording of the product: while the pointer or the
   keyboard is on it, or once when it scrolls into view on a touch screen. */
const still = matchMedia("(prefers-reduced-motion: reduce)");
const canHover = matchMedia("(hover: hover)");
const seen = new IntersectionObserver(
  (entries) =>
    entries.forEach(({ isIntersecting, target }) => {
      if (!isIntersecting) return;
      seen.unobserve(target);
      if (!still.matches) target.querySelector("video").play().catch(() => {});
    }),
  { threshold: 0.7 },
);
function playPreview(card) {
  const video = card.querySelector("video");
  const stop = () => {
    card.classList.remove("playing");
    video.pause();
  };
  const start = () => {
    if (still.matches) return;
    video.currentTime = 0;
    video.play().catch(() => {});
  };
  video.addEventListener("playing", () => card.classList.add("playing"));
  video.addEventListener("ended", stop);
  if (!canHover.matches) return seen.observe(card);
  video.loop = true;
  card.addEventListener("pointerenter", start);
  card.addEventListener("pointerleave", stop);
  card.addEventListener("focus", () => card.matches(":focus-visible") && start());
  card.addEventListener("blur", stop);
}

function openCase(item) {
  const { slug, name, sectors, line, overview, challenge, decisions, result } = item;
  const picture = (file, alt) =>
    `<img loading="lazy" src="assets/work/${file}.webp" alt="${alt}">`;
  dlg.classList.add("case");
  show(`<header>${tags(sectors)}<h2>${name}</h2><p>${line}</p>${caseLinks(slug)}</header>
    <div class="frame ${slug}">${picture(slug, tr("Ecrã principal", "Main screen") + ", " + name)}</div>
    <section><h3>${tr("Resumo", "Overview")}</h3><p>${overview}</p></section>
    <section><h3>${tr("Desafio", "Challenge")}</h3><p>${challenge}</p></section>
    <section><h3>${tr("Decisões", "Decisions")}</h3><dl>${decisions.map(([what, why]) => `<dt>${what}</dt><dd>${why}</dd>`).join("")}</dl></section>
    <div class="frame pair ${slug}">${picture(slug + "-2", tr("Segundo ecrã", "Second screen") + ", " + name)}${picture(slug + "-phone", tr("No telemóvel", "On a phone") + ", " + name)}</div>
    <section><h3>${tr("Resultado", "Outcome")}</h3><p>${result}</p></section>
    <section><h3>${tr("Como foi feito", "How it was made")}</h3>${madeWith(item)}</section>
    ${caseLinks(slug)}`);
}

function openFromAddress() {
  const found = caseOf(location.hash);
  if (found && !dlg.open) openCase(found);
  // The browser's back button closes a case study.
  if (!found && dlg.classList.contains("case")) dlg.close();
}
window.addEventListener("hashchange", openFromAddress);
