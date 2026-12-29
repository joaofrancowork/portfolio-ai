// Percebe pedidos em inglês. Devolve o mesmo que entende.js, para o carro reagir da mesma maneira nas duas línguas.
import { limpa, unicos } from './entende.js';
const PAL = {}, DZ = { twenty: 20, thirty: 30, forty: 40, fifty: 50 };
['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'].forEach((n, i) => { PAL[n] = i; });
const maior = o => Object.keys(o).sort((a, b) => b.length - a.length).join('|');
const N = `\\d{1,3}|(?:${Object.keys(DZ).join('|')})(?: (?:one|two|three|four|five|six|seven|eight|nine)\\b)?|a hundred|one hundred|${maior(PAL)}`;
const num = s => { s = s.trim(); if (/^\d+$/.test(s)) return +s; if (/hundred/.test(s)) return 100; const [a, b] = s.split(' '); return a in DZ ? DZ[a] + (b ? PAL[b] : 0) : PAL[a]; };
const ANTES = '(?:\\b(at|by|for|around|about|before|after) )?', APM = '(?: ?([ap]) ?m\\b)?';
// 7:30, 7.30 pm / half past seven, ten to eight / half seven / eight o'clock, 8 pm / at seven thirty
const H = [
  [new RegExp(`${ANTES}\\b(\\d{1,2})[: ](\\d{2})\\b${APM}`), m => [+m[2], +m[3], m[4]]],
  [new RegExp(`${ANTES}\\b(?:a )?(half|quarter|five|ten|twenty five|twenty|5|10|15|20|25)(?: minutes)? (past|to) (${N})\\b(?: o clock)?${APM}`), m => { const k = m[2] === 'half' ? 30 : m[2] === 'quarter' ? 15 : num(m[2]), h = num(m[4]); return m[3] === 'to' ? [h - 1, 60 - k, m[5]] : [h, k, m[5]]; }],
  [new RegExp(`${ANTES}\\bhalf (${N})\\b${APM}`), m => [num(m[2]), 30, m[3]]],
  [new RegExp(`${ANTES}\\b(${N})(?: (ten|fifteen|twenty|thirty|forty|forty five|fifty))? ?(?:o clock\\b(?: ?([ap]) ?m\\b)?|([ap]) ?m\\b)`), m => [num(m[2]), m[3] ? num(m[3]) : 0, m[4] || m[5]]],
  [new RegExp(`\\b(at|by|around|about|before|after) (${N})\\b(?: (forty five|ten|fifteen|twenty|thirty|forty|fifty))?(?! (?:degrees?|percent|people|minutes?|mins?|seconds?|hours?|km))\\b`), m => [num(m[2]), m[3] ? num(m[3]) : 0]]];
// a viagem é ao fim do dia: sete é 19:00
export function hora(t) {
  for (const [r, f] of H) {
    const m = r.exec(t); if (!m) continue; let [h, k, a] = f(m);
    if (h > 23 || k > 59 || h === undefined) continue; if (a === 'a') h %= 12; else if (h > 0 && h < 12) h += 12;
    return { txt: `${String(h).padStart(2, '0')}:${String(k).padStart(2, '0')}`, min: h * 60 + k, de: m.index, ate: m.index + m[0].length, pre: m[1] || '' };
  }
  return null;
}
const cap = s => s.charAt(0).toUpperCase() + s.slice(1), nome = s => s.split(' ').filter(Boolean).map(cap).join(' ');
const LUGAR = 'table|dinner|reservation|booking|restaurant', PARAR = 'leir\\w+|pomba\\w+|meal ?h?ada|mealh\\w+|stop|charger|charging';
const NAO_NOME = /^(me|us|it|the|a|an|you|her|him|them|to|messages?|texts?|temperature|music|volume|that|this)$/;
// maneiras de mandar uma mensagem; o nome fica sempre no grupo com o mesmo nome
const FIM_MSG = '(?:,? ?(?:and (?:tell|let) (?:her|him|them)(?: know)?|saying|to say|that says|telling (?:her|him|them)|letting (?:her|him|them) know))?';
const MSG = [
  `\\b(?:send|write)(?: (?:a|an))?(?: quick)?(?: (?:text message|message|text|sms|note))? to (?<meu>my )?(?<n>[a-z]+)\\b${FIM_MSG}`,
  `\\b(?:send|write) (?<meu>my )?(?<n>[a-z]+) (?:a|an)(?: quick)? (?:text message|message|text|sms|note)\\b${FIM_MSG}`,
  `\\b(?:tell|text|message|notify|warn|inform|let) (?<meu>my )?(?<n>[a-z]+)\\b(?: know\\b)?${FIM_MSG}`].map(r => new RegExp(r));

function pedaco(o, t) { // o: original, t: limpo
  const r = [], tem = x => new RegExp(x).test(t); let m;
  if (!t.trim()) return r;
  const anula = tem('\\b(cancel|forget|never ?mind|scrap|undo)\\b|\\b(don t|do not) (send|text|tell|book|reserve)\\b');
  // mensagem
  if (!anula) for (const x of MSG) if ((m = x.exec(t)) && !NAO_NOME.test(m.groups.n)) {
    const ini = m.index + m[0].length, p = m.index + m[0].indexOf(m.groups.n, m.groups.meu ? m[0].indexOf('my ') + 3 : m[0].search(new RegExp(`\\b${m.groups.n}\\b`))), quem = o.slice(p, p + m.groups.n.length);
    const resto = /^\s*(?:that (?!s\b))?/.exec(t.slice(ini)), corpo = o.slice(ini + resto[0].length).replace(/^[\s,.;:]+/, '').trim();
    return [{ i: 'msg', nome: nome(quem), para: m.groups.meu ? 'your ' + quem.toLowerCase() : nome(quem), corpo }];
  }
  // paragem, antes da mesa: “book the stop in Pombal”
  const onde = /\b(?:(leir\w+)|(pomba\w+)|(meal ?h?ada|mealh\w+))\b/.exec(t);
  const posto = onde ? [1, 2, 3].findIndex(i => onde[i]) : tem('\\bcheap') ? 2 : tem('\\b(closest|nearest)\\b') ? 0 : -1;
  if (posto >= 0 && !anula && !tem(LUGAR)) return [{ i: 'posto', v: posto }];
  // mesa
  if (!anula && (tem(`\\b(?:${LUGAR})\\b`) || tem('\\b(book|reserve) (?!it\\b|that\\b|this\\b|now\\b|please\\b|the stop)[a-z]'))) {
    const h = hora(t), semHora = h ? t.slice(0, h.de) + ' '.repeat(h.ate - h.de) + t.slice(h.ate) : t;
    const p = new RegExp(`\\b(?:for|of) (${N})\\b( people| persons| guests| of us)?`).exec(semHora), n = p ? num(p[1]) : 0, tarde = !h && p && !p[2] && n >= 7 && n < 12; // “for eight” sem mais nada é uma hora
    const FIM = `(?= (?:at|for|around|about|by|tonight|today|please|with)\\b|  | \\d|\\s*$)`;
    const l = new RegExp(`\\b(?:at|in) (?!(?:${N}|half|a quarter|quarter)\\b)(.+?)${FIM}`, 'd').exec(semHora) || new RegExp(`\\b(?:book|reserve) (?!(?:me|us|a|an|the|some|${LUGAR})\\b)(.+?)${FIM}`, 'd').exec(semHora);
    let sitio = l && !/^(the )?(restaurant|porto|table|place)$/.test(l[1].trim()) ? nome(o.slice(...l.indices[1]).replace(/[.,!?]+$/, '').trim()).replace(/ (D[aeo]s?|E|Of|The|And) /g, x => x.toLowerCase()) : '';
    if (/^cantina\b/i.test(sitio)) sitio = 'Cantina do Rio'; // o ditado em inglês troca as letras deste nome
    return [{ i: 'mesa', onde: sitio, art: '', hora: h ? h.txt : tarde ? `${n + 12}:00` : null, min: h ? h.min : tarde ? (n + 12) * 60 : null, n: tarde ? 0 : n }];
  }
  if (anula) return [{ i: 'cancela', mesa: tem(`\\b(?:${LUGAR}|book|reserve)\\b`) }];
  // temperatura
  m = new RegExp(`\\b(${N}) ?(?:degrees?\\b|c\\b)`).exec(t) || /\b(temperature|heating|climate|air con\w*|ac|set it|put it)\b/.test(t) && new RegExp(`\\b(?:to|at|on) (${N})\\b`).exec(t);
  if (m && num(m[1]) <= 40) r.push({ i: 'temp', v: num(m[1]) });
  else if (tem('\\b(too|so|very|bit|really|m|feel\\w*|it s) (hot|warm|boiling)\\b|\\bcool\\w* (it |me |us )?down\\b|\\b(cooler|colder)\\b|\\b(lower|reduce|drop|decrease|turn down) the (temperature|heat\\w*)|turn the (temperature|heat\\w*) down')) r.push({ i: 'temp', d: -2 });
  else if (tem('\\b(too|so|very|bit|really|m|feel\\w*|it s) (cold|freezing|chilly)\\b|\\bwarmer\\b|\\b(warm|heat) (it |me |us )?up\\b|\\b(raise|increase|turn up) the (temperature|heat\\w*)|turn the (temperature|heat\\w*) up')) r.push({ i: 'temp', d: 2 });
  // estrada
  if (tem('\\bde ?(mist|fog|frost)|\\b(fog\\w*|mist\\w*|windscreen|windshield|window|glass)\\b|(can t|cannot|can barely) see')) r.push({ i: 'defrost' });
  if (tem('\\bdistance\\b|\\bback off\\b|further (back|away)|too close|more (space|room)|\\bgap\\b') && !tem('\\bhow\\b')) r.push({ i: 'dist' });
  if (tem('\\bslow(er)?\\b|\\bease off\\b|(reduce|drop|lower) (the |my |our )?speed|\\b(to|at) (100|a hundred|one hundred)\\b')) r.push({ i: 'speed' });
  // música e volume
  const PAR = '(?! (?:stop|charger|one|exit))';
  if (tem(`\\b(next|skip|another|different)\\b${PAR}|change (the |this )?(song|music|track)`)) r.push({ i: 'musica', v: 1 });
  else if (tem(`\\bprevious\\b${PAR}|\\blast (song|track)|\\bgo back\\b`)) r.push({ i: 'musica', v: -1 });
  else if (tem('\\bpause\\b|\\bmute\\b|stop (the |this )?(music|song|track|playing)|(turn|switch) (the )?(music|sound) off|(turn|switch) off the (music|sound)|be quiet|silence|^ *stop *$')) r.push({ i: 'pausa' });
  else if (tem('\\bvolume\\b|\\b(louder|quieter|softer)\\b|turn (it|the (music|sound|radio)) (up|down)|turn (up|down) the (music|sound|radio)')) r.push({ i: 'volume', v: tem('\\bdown\\b|lower|quieter|softer|reduce|decrease') ? -1 : 1 });
  else if (tem('(what|which) (song|music|track)|what s (this|playing)|who (sings|is (this|singing|playing))|name of (this|the) (song|track)')) r.push({ i: 'pergunta', v: 'musica' });
  else if (m = /\b(coastline|coast line)\b|\b(bridge)\b|\b(night on)\b|\b(sea air|c air)\b/.exec(t)) r.push({ i: 'faixa', v: [1, 2, 3, 4].findIndex(i => m[i]) });
  else if (tem('\\b(play|resume|unpause|continue)\\b|(put|turn) (some |the )?music|(some|want) music')) r.push({ i: 'toca' });
  if (r.length) return r;
  // perguntas
  if (tem('(what time|when|how soon|how long) .*(arriv|get there|get to|be there|reach|porto)|\\beta\\b|\\barrival\\b')) return [{ i: 'pergunta', v: 'chegada' }];
  if (tem('where .*(charg|stop|plug)|\\bchargers?\\b|\\bcharging\\b|(need|have|want) to (charge|stop)')) return [{ i: 'pergunta', v: 'posto' }];
  if (tem('\\b(battery|range|charge)\\b')) return [{ i: 'pergunta', v: 'bateria' }];
  if (tem('how (far|many|much)|\\b(kilomet\\w+|km)\\b')) return [{ i: 'pergunta', v: 'falta' }];
  if (tem('what time|what s the time|\\bthe time\\b')) return [{ i: 'pergunta', v: 'horas' }];
  if (tem('^ *(no|nope|nah|not now|don t|do not|leave it)\\b')) return [{ i: 'nao' }];
  if (tem('^ *send\\b')) return [{ i: 'envia' }];
  if (tem('^ *(yes|yeah|yep|yup|sure|ok|okay|please|go ahead|go for it|do it|book|reserve|confirm|correct|right|of course|sounds good|that s fine|perfect|great)\\b')) return [{ i: 'sim' }];
  return r;
}
const VERBO = `set|put|turn|raise|lower|drop|reduce|increase|decrease|warm|heat|cool|tell (?!her|him|them)|text|message|send|write|notify|let (?!her|him|them)|book|reserve|demist|defog|defrost|clear|slow|add|keep (?:more|your|my|a|some|further)|give me|more distance|play|pause|skip|mute|cancel|stop (?!worrying)|(?:get|find|make) (?:me |us )?(?:a |an )?(?:${LUGAR})`;
export function entende(frase) {
  const o = frase.normalize('NFC'), t = limpa(o), corte = new RegExp(`(?:[,.;!?]\\s*(?:and |then |and then |also |please )*|\\s(?:and|then|and then|and also|also)(?: please)?\\s)(?=(?:${VERBO})\\b|(?:tell|let|stop) )(?!(?:tell|let) (?:her|him|them) )|\\s(?=(?:tell|text) (?!to |message|saying|her|him|them|me |us )(?:my )?[a-z]+ (?:i|that|we|to|it)\\b|(?:book|reserve) (?!it|that))`, 'g');
  // corta a frase antes de cada verbo; procura no original para apanhar as vírgulas
  const u = [...o].map((c, i) => /[,.;!?]/.test(c) && !(/\d/.test(o[i - 1] || '') && /\d/.test(o[i + 1] || '')) ? c : t[i]).join(''), pts = [0]; let m;
  while (m = corte.exec(u)) { pts.push(m.index); if (!m[0]) corte.lastIndex++; }
  const r = []; pts.forEach((a, i) => { const b = pts[i + 1] ?? o.length; let ini = a; const f = /^[\s,.;!?]*(?:(?:and|then|also|please) )*/.exec(u.slice(a, b)); if (i) ini += f[0].length; r.push(...pedaco(o.slice(ini, b), t.slice(ini, b))); });
  return unicos(r);
}
// texto da mensagem: horas em algarismos e, se só disser que vai tarde, a hora a que chega
export function mensagem(corpo, eta) {
  let c = corpo.trim().replace(/[\s,.;!?]+$/, ''); if (!c) return `I’ll be there at ${eta}.`;
  const h = hora(limpa(c)); if (h) c = c.slice(0, h.de) + (h.pre ? h.pre + ' ' : '') + h.txt + c.slice(h.ate);
  c = cap(c.replace(/\s+/g, ' ').replace(/'/g, '’').replace(/\bi\b/g, 'I')) + '.'; return !h && /\b(late|later|delay\w*|behind|held up)\b/i.test(c) ? `${c} I’ll be there at ${eta}.` : c;
}
