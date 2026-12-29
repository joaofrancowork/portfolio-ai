/* The five featured projects. Each has a card on the page and a case study at #name. */
const REPO = "https://github.com/joaofrancowork/";
const DEMO = "https://joaofrancowork.github.io/";

function cases() {
  return [
    {
      slug: "volante",
      name: tr("BMW Volante", "BMW Steering&nbsp;Wheel"),
      enter: tr("Entra no carro", "Get in the car"),
      demo: tr("projects/volante/", "projects/volante/?lang=en"),
      wide: true,
      inEnglish: ["volante", "volante-2", "volante-phone", "volante-a1", "volante-a2", "volante-a3"],
      sectors: [tr("Automóvel", "Automotive"), "Software", "UX/UI Design", tr("Voz", "Voice")],
      line: tr(
        "Três teclas no volante que mudam com o que se passa na estrada.",
        "Three steering wheel keys that change with what happens on the road.",
      ),
      note: tr(
        "Projeto pessoal, dezembro de 2026. Conceito independente, sem ligação à BMW.",
        "Personal project, December 2026. An independent concept with no connection to BMW.",
      ),
      overview: tr(
          "Vais de Lisboa ao Porto a ouvir música e as três teclas do volante servem para isso. O vidro começa a embaciar e a tecla de cima passa a ligar o desembaciador. Mais à frente vem chuva forte, depois a bateria não chega, depois já vais atrasado, e as teclas vão mudando com a viagem. O ecrã mostra as mesmas opções, em grande. Com tudo tratado, voltam à música. Fiz um protótipo disto que se pode experimentar, com som, e dá para falar com o carro.",
          "You’re driving from Lisbon to Porto with music on, and that’s what the three steering wheel keys are for. The windscreen starts to fog up and the top key turns into the demister. Further on there’s heavy rain, then the battery won’t make it, then you’re running late, and the keys keep changing along the way. The screen shows the same options, only bigger. Once it’s all sorted, they go back to music. I built a prototype you can try, with sound, and you can talk to the car.",
        ),
      moments: [
        [tr("Música", "Music"), tr("Anterior, pausa e seguinte", "Previous, pause and next")],
        [tr("Vidro embaciado", "Foggy glass"), tr("A de cima passa a desembaciar", "The top one becomes demist")],
        [tr("Chuva forte", "Heavy rain"), tr("Mais distância e ir a 100", "More distance and down to 100")],
        [tr("Bateria", "Battery"), tr("Escolher e marcar a paragem", "Choose and book the stop")],
        [tr("Atraso", "Running late"), tr("A do meio passa a microfone", "The middle one becomes a mic")],
      ],
      challengeTitle: tr("O problema", "The problem"),
      challenge: tr(
          "A Vi Bilägare, uma revista sueca, mede quantos metros um carro anda a 110 km/h, numa pista fechada, enquanto o condutor faz quatro tarefas simples, como ligar o desembaciador ou mudar de rádio. Em 2022 a média era de 756 metros. Em 2026 já ia nos 813.[1] É fácil culpar os ecrãs, mas o pior carro de 2026 foi um Mazda com 50 botões.[2] E o melhor resultado dos dois testes é de um Volvo de 2005, com botões grandes que se encontram pelo tato.[1] O Euro NCAP também já dá mais pontos a quem mantém botões para o essencial.[3] Só que num volante cabem poucos, e alguém tem de escolher quais.",
          "Vi Bilägare, a Swedish magazine, measures how many metres a car covers at 110 km/h, on a closed airfield, while the driver does four simple tasks, like switching on the defroster or changing the radio. In 2022 the average was 756 metres. By 2026 it was up to 813.[1] It’s easy to blame the screens, but the worst car in 2026 was a Mazda with 50 buttons.[2] And the best result across both tests belongs to a 2005 Volvo, with large buttons you can find by feel.[1] Euro NCAP now gives more points to cars that keep buttons for the essentials, too.[3] The trouble is that only a few fit on a steering wheel, and someone has to pick which.",
        ),
      chart: {
        title: tr(
          "Metros percorridos a 110 km/h até acabar as quatro tarefas",
          "Metres covered at 110 km/h before finishing the four tasks",
        ),
        rows: [
          [tr("Volvo V70 de 2005, botões grandes (teste de 2022)", "2005 Volvo V70, large buttons (2022 test)"), 306],
          [tr("Volvo XC60 atual, comandos no ecrã", "Current Volvo XC60, controls on screen"), 485],
          [tr("Média dos carros testados em 2022", "Average of the cars tested in 2022"), 756, 1],
          [tr("Média dos carros testados em 2026", "Average of the cars tested in 2026"), 813, 1],
          [tr("Volvo V60 de 2016, botões pequenos e menus", "2016 Volvo V60, small buttons and menus"), 863],
          [tr("Mazda CX-60, 50 botões", "Mazda CX-60, 50 buttons"), 1137],
        ],
        source: tr("Fonte: Vi Bilägare, 2022 e 2026.[1][2]", "Source: Vi Bilägare, 2022 and 2026.[1][2]"),
      },
      why: tr(
          "O que me prendeu foi a ideia de os botões irem aparecendo conforme o que se passa no carro. A BMW já faz uma parte disto: nos modelos novos, o volante só ilumina os botões que podes usar naquele momento.[4] O assistente já aceita várias perguntas na mesma frase[5] e o carro já te diz quanto custa carregar.[6] Quis ver o que acontecia se a própria tecla mudasse de função. Se o carro sabe que vem aí chuva, pode pôr-te a opção debaixo do polegar e poupar-te a ida ao menu.",
          "What hooked me was the idea of buttons showing up depending on what’s going on in the car. BMW already does part of this: in the new models, the steering wheel only lights up the buttons you can use at that moment.[4] The assistant already takes several questions in one sentence[5] and the car already tells you what a charge costs.[6] I wanted to see what would happen if the key itself changed function. If the car knows rain is coming, it can put the option under your thumb and save you the trip to the menu.",
        ),
      process: [
        [
          tr("Comecei com três ideias", "I started with three ideas"),
          tr(
          "Atalhos no volante, um pedido por voz que tratava de várias coisas e o preço de cada paragem para carregar. Desenhei cada uma à parte.",
          "Steering wheel shortcuts, a voice request that handled several things at once, and the price of each charging stop. I drew each one separately.",
        ),
        ],
        [
          tr("Fiquei com uma", "I kept one"),
          tr(
          "Quando experimentei o primeiro protótipo, do que gostei mesmo foi de ver as teclas a mudar. Desisti de ter três funções e pus a voz e o carregamento dentro da mesma viagem.",
          "When I tried the first prototype, what I really liked was watching the keys change. I gave up on having three features and moved voice and charging into the same trip.",
        ),
        ],
        [
          tr("Refiz o interior", "I redid the interior"),
          tr(
          "O primeiro era genérico e não parecia um BMW. Voltei a fazê-lo em 3D, com o ecrã inclinado, a faixa de informação ao fundo do para-brisas e o volante dos modelos novos.",
          "The first one was generic and didn’t look like a BMW. I made it again in 3D, with the angled screen, the information strip at the base of the windscreen and the steering wheel from the new models.",
        ),
        ],
        [
          tr("Faltava o som", "It needed sound"),
          tr(
          "Sem som não parecia uma viagem. Agora tem quatro músicas originais, ouve-se a estrada e a chuva, e o carro percebe o que lhe pedes, em português ou em inglês, e responde.",
          "Without sound it didn’t feel like a trip. Now it has four original tracks, you can hear the road and the rain, and the car understands what you ask, in Portuguese or English, and answers back.",
        ),
        ],
      ],
      before: [
        tr("Atalhos no volante", "Steering wheel shortcuts"),
        tr("Um pedido, várias ações", "One request, several actions"),
        tr("Quanto custa parar aqui", "What it costs to stop here"),
      ],
      decisions: [
        [
          tr("Mudar o mínimo", "Change as little as possible"),
          tr(
          "As interfaces que mudam sozinhas são muitas vezes criticadas por falta de consistência,[7] e percebe-se porquê. Com o vidro embaciado, só muda a tecla de cima. As outras duas continuam a ser da música e a de cima volta quando o vidro estiver limpo.",
          "Interfaces that change on their own are often criticised for being inconsistent,[7] and you can see why. When the glass fogs up, only the top key changes. The other two stay on music, and the top one goes back once the glass is clear.",
        ),
        ],
        [
          tr("Dar tempo para voltar atrás", "Leave time to change your mind"),
          tr(
          "Podes pedir tudo de seguida: põe 21 graus, avisa a Marta, marca mesa. A temperatura muda logo. A mensagem espera seis segundos antes de seguir, para o caso de te arrependeres. A mesa só fica marcada depois de dizeres que sim ou de carregares na tecla.",
          "You can ask for everything in one go: set it to 21 degrees, text Marta, book a table. The temperature changes right away. The message waits six seconds before it goes, in case you regret it. The table is only booked once you say yes or press the key.",
        ),
        ],
        [
          tr("Um carro calado", "A quiet car"),
          tr(
          "O carro só fala se falares com ele. Quando as teclas mudam, toca um aviso curto por cima da música.",
          "The car only talks if you talk to it. When the keys change, a short chime plays over the music.",
        ),
        ],
      ],
      result: tr(
          "Está a funcionar e abre no browser, no computador ou no telemóvel. Passou nos testes automáticos, com 103 frases nas duas línguas e 12 tamanhos de ecrã. Ainda não foi experimentado por pessoas a conduzir. Falta repetir com elas o teste dos metros e ver se olham mesmo menos para o ecrã. Os preços, as horas e os nomes são inventados. A mensagem e a reserva também não chegam a ninguém.",
          "It works, and it opens in the browser, on a computer or a phone. It passed automated tests with 103 sentences across the two languages and 12 screen sizes. It hasn’t been tried by people who are actually driving. The metres test still has to be repeated with them, to see if they really look at the screen less. The prices, times and names are made up, and the message and the booking don’t reach anyone.",
        ),
      refs: [
        ["Vi Bilägare", tr("julho de 2026", "July 2026"), "Touchscreens in cars are moving in the wrong direction", "https://www.vibilagare.se/touchscreens-cars-are-moving-wrong-direction"],
        ["Carscoops", tr("julho de 2026", "July 2026"), "A 50-Button Mazda Lost A Screen Distraction Test To A Four-Button Tesla", "https://www.carscoops.com/2026/07/infotainment-distraction-study/"],
        ["Euro NCAP", "2026", "Buttons are back for basic functions, Euro NCAP confirms in testing", "https://www.euroncap.com/en/press-media/buttons-are-back-for-basic-functions-euro-ncap-confirms-in-testing/"],
        ["BMW Group", tr("janeiro de 2025", "January 2025"), "New BMW Panoramic iDrive revolutionises vehicle operation", "https://www.press.bmwgroup.com/global/article/detail/T0447111EN"],
        ["BMW Group", tr("janeiro de 2026", "January 2026"), "BMW Intelligent Personal Assistant expanded to include Amazon Alexa+ Technology", "https://www.press.bmwgroup.com/global/article/detail/T0454477EN"],
        ["BMW Group", tr("julho de 2026", "July 2026"), "Holiday travel with BMW and MINI electric vehicles", "https://www.press.bmwgroup.com/global/article/detail/T0459456EN"],
        [tr("Universidade Técnica de Munique", "Technical University of Munich"), "", "Design of Adaptive In-Vehicle Human-Machine Interfaces", "https://www.mec.ed.tum.de/en/lfe/forschung/projekte/design-of-adaptive-in-vehicle-human-machine-interfaces/"],
      ],
      legal: tr(
        "BMW e o símbolo da BMW são marcas da BMW AG, usadas aqui só para situar o conceito.",
        "BMW and the BMW symbol are trademarks of BMW AG, used here only to place the concept.",
      ),
      design: [
        "UX/UI",
        tr("Interfaces para automóvel", "Automotive HMI"),
        tr("Interação por voz", "Voice interaction"),
        tr("Design de som", "Sound design"),
        tr("Protótipo interativo", "Interactive prototype"),
        "3D",
        tr("Telemóvel", "Mobile"),
        tr("Uso por teclado", "Keyboard use"),
        "Blinker",
        "SVG",
        "CSS",
      ],
      engineering: [
        "JavaScript",
        "WebGL",
        "GLSL",
        "Web Audio",
        "Web Speech API",
        "Python",
        "NumPy",
        "FFmpeg",
        "Playwright",
        "Claude Code",
      ],
    },
    {
      slug: "acerto",
      name: "Acerto",
      enter: tr("Acerta as contas", "Balance the books"),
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
      enter: tr("Defende o agente", "Defend the agent"),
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
      enter: tr("Entra na enfermaria", "Step onto the ward"),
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
      enter: tr("Mexe na equipa", "Make your changes"),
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
  `<a href="${href}" target="_blank" rel="noopener">${text}</a>`;
/* Pictures listed in `inEnglish` have a second version, with the screens in English. */
const shot = (item, file) => (en && item.inEnglish?.includes(file) ? file + "-en" : file);
/* The wide cover exists in 4K, plus a lighter copy that phones and smaller screens pick. */
const light = (item, file) =>
  item.wide && file === item.slug ? ` srcset="assets/work/${shot(item, file)}-1600.webp 1600w, assets/work/${shot(item, file)}.webp 3840w" sizes="(max-width: 1300px) 100vw, 1260px"` : "";
/* `enter` is the text of the main button: what you do in that demo. A project with its own `demo` lives in this site and has no public repository. */
const caseLinks = ({ slug, demo, enter }, name) =>
  `<p class="caseLinks">${external(demo || DEMO + slug + "/", enter)}${demo ? "" : external(REPO + slug, tr("Ver o código", "Read the code"))}${name ? `<a href="#${slug}" aria-label="${tr("Caso de estudo", "Case study")}, ${name}">${tr("Caso de estudo", "Case study")}</a>` : ""}</p>`;
const madeWith = ({ design, engineering }) =>
  `<dl class="made">
    <div><dt>${tr("Design de produto", "Product design")}</dt><dd>${tags(design)}</dd></div>
    <div><dt>${tr("Engenharia full-stack", "Full-stack engineering")}</dt><dd>${tags(engineering)}</dd></div>
  </dl>`;

function buildWork() {
  $("#cases").innerHTML = cases()
    .map(
      (item) => `<article${item.wide ? ' class="lead"' : ""}>
        <a class="caseCard ${item.slug}" href="#${item.slug}">
          <img loading="lazy" src="assets/work/${shot(item, item.slug)}.webp"${light(item, item.slug)} width="2240" height="${item.wide ? 1068 : 1720}" alt="" />
          <video width="1120" height="${item.wide ? 540 : 860}" muted playsinline preload="none" aria-hidden="true" tabindex="-1">${item.wide ? `<source media="(max-width: 760px)" src="assets/work/${shot(item, item.slug)}-m.mp4">` : ""}<source src="assets/work/${shot(item, item.slug)}.mp4"></video>
          <h3>${item.name}</h3>
          ${tags(item.sectors)}
        </a>
        <p>${item.line}</p>
        ${caseLinks(item, item.name)}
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

/* Only BMW Volante fills in the optional parts: note, moments, chart, why, process,
   before, refs and legal. In its texts, [1] points to the first reference. */
function openCase(item) {
  const { slug, name, sectors, line, note, overview, moments, chart, why, process, before, decisions, result, refs, legal, wide } = item;
  const picture = (file, alt) =>
    `<img loading="lazy" src="assets/work/${shot(item, file)}.webp"${light(item, file)} alt="${alt}">`;
  const cite = (text) =>
    text.replace(/\[(\d)\]/g, (_, n) => `<sup><a href="${refs[n - 1][3]}" target="_blank" rel="noopener" aria-label="${tr("Referência", "Reference")} ${n}">${n}</a></sup>`);
  const list = (items) =>
    `<dl>${items.map(([what, more]) => `<dt>${what}</dt><dd>${cite(more)}</dd>`).join("")}</dl>`;
  const section = (title, body) => `<section><h3>${title}</h3>${body}</section>`;
  const bars = () => {
    const most = Math.max(...chart.rows.map(([, metres]) => metres));
    return `<figure class="metres"><figcaption>${chart.title}</figcaption><ul>${chart.rows.map(([who, metres, average]) => `<li${average ? ' class="average"' : ""}><span>${who}</span><i style="width:${((metres / most) * 100).toFixed(1)}%"></i><b>${metres} m</b></li>`).join("")}</ul><small>${cite(chart.source)}</small></figure>`;
  };
  dlg.classList.add("case");
  show(`<header>${tags(sectors)}<h2>${name}</h2><p>${line}</p>${note ? `<p class="note">${note}</p>` : ""}${caseLinks(item)}</header>
    <div class="frame ${slug}${wide ? " cover" : ""}">${picture(slug, tr("Ecrã principal", "Main screen") + ", " + name)}</div>
    ${section(tr("Resumo", "Overview"), `<p>${overview}</p>`)}
    ${moments ? `<ol class="moments">${moments.map(([when, what], i) => `<li>${picture(`${slug}-k${i + 1}`, "")}<b>${when}</b><span>${what}</span></li>`).join("")}</ol>` : ""}
    ${section(item.challengeTitle || tr("Desafio", "Challenge"), `<div><p>${cite(item.challenge)}</p>${chart ? bars() : ""}</div>`)}
    ${why ? section(tr("Porque o fiz", "Why I made it"), `<p>${cite(why)}</p>`) : ""}
    ${process ? section(tr("O que foi feito", "What I did"), list(process)) : ""}
    ${before ? `<figure class="before"><div>${before.map((what, i) => `<span>${picture(`${slug}-a${i + 1}`, what)}${what}</span>`).join("")}</div><figcaption>${tr("Os primeiros ecrãs, quando ainda eram três ideias.", "The first screens, when these were still three ideas.")}</figcaption></figure>` : ""}
    ${section(tr("Decisões", "Decisions"), list(decisions))}
    <div class="frame pair ${slug}">${picture(slug + "-2", tr("Segundo ecrã", "Second screen") + ", " + name)}${picture(slug + "-phone", tr("No telemóvel", "On a phone") + ", " + name)}</div>
    ${section(tr("Resultado", "Outcome"), `<p>${result}</p>`)}
    ${section(tr("Como foi feito", "How it was made"), madeWith(item))}
    ${refs ? section(tr("Referências", "References"), `<ol class="refs">${refs.map(([who, when, title, href]) => `<li><a href="${href}" target="_blank" rel="noopener">${title}</a><span>${who}${when ? `, ${when}` : ""}</span></li>`).join("")}</ol>`) : ""}
    ${caseLinks(item)}
    ${legal ? `<p class="note">${legal}</p>` : ""}`);
}

function openFromAddress() {
  const found = caseOf(location.hash);
  if (found && !dlg.open) openCase(found);
  // The browser's back button closes a case study.
  if (!found && dlg.classList.contains("case")) dlg.close();
}
window.addEventListener("hashchange", openFromAddress);
