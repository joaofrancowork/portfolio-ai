// Percebe pedidos em português: uma frase pode trazer vários.
const UN = ['zero', 'um', 'dois', 'tres', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove', 'dez', 'onze', 'doze', 'treze', 'catorze', 'quinze', 'dezasseis', 'dezassete', 'dezoito', 'dezanove'];
const DZ = { vinte: 20, trinta: 30, quarenta: 40, cinquenta: 50 }, PAL = { uma: 1, duas: 2, quatorze: 14, dezesseis: 16, dezessete: 17, dezenove: 19, cem: 100, meia: 30, quarto: 15 };
UN.forEach((n, i) => { PAL[n] = i; });
const UNI = 'um|uma|dois|duas|tres|quatro|cinco|seis|sete|oito|nove', N = `\\d{1,3}|(?:vinte|trinta|quarenta|cinquenta)(?: e (?:${UNI}))?|${Object.keys(PAL).filter(p => !['meia', 'quarto'].includes(p)).sort((a, b) => b.length - a.length).join('|')}`;
export const num = s => { s = s.trim(); if (/^\d+$/.test(s)) return +s; const [a, b] = s.split(' e '); return a in DZ ? DZ[a] + (b ? PAL[b] : 0) : PAL[a]; };
// sem acentos nem pontuação, com o mesmo comprimento do original
export const limpa = s => [...s.normalize('NFC')].map((c, i, l) => { if (c === ':' && /\d/.test(l[i - 1] || '') && /\d/.test(l[i + 1] || '')) return c; const n = c.normalize('NFD')[0].toLowerCase(); return /[a-z0-9]/.test(n) ? n : ' '; }).join('');
const HORA = new RegExp(`\\b(?:as |a |pelas |la pelas )?(?:(\\d{1,2}) ?(?::|h) ?(\\d{2})\\b|(\\d{1,2}) ?h(?:oras)?\\b|(?:as|a|pelas) (${N})(?: horas?)?(?: e (meia|um quarto|quarto|${N}))?(?: horas?)?\\b)`);
// a viagem é ao fim do dia: sete é 19:00
export function hora(t) {
  const m = HORA.exec(t); if (!m) return null; let h, k = 0;
  if (m[1]) { h = +m[1]; k = +m[2]; } else if (m[3]) h = +m[3]; else { h = num(m[4]); k = m[5] ? num(m[5].replace('um quarto', 'quarto')) : 0; }
  if (h > 23 || k > 59 || h === undefined) return null; if (h > 0 && h < 12) h += 12;
  return { txt: `${String(h).padStart(2, '0')}:${String(k).padStart(2, '0')}`, min: h * 60 + k, de: m.index, ate: m.index + m[0].length };
}
const VERBO = 'poe|ponha|mete|coloca|muda|sobe|desce|baixa|aumenta|diminui|avisa|diz|manda|envia|escreve|informa|marca|reserva|desembacia|limpa|abranda|toca|pausa|liga|aquece|arrefece|cancela|procura|quero|reduz';
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const nome = s => s.split(' ').filter(Boolean).map(cap).join(' ');

function pedaco(o, t) { // o: original, t: limpo
  const r = [], tem = x => new RegExp(x).test(t); let m;
  if (!t.trim()) return r;
  // mensagem
  if (m = /\b(?:avisa|informa|diz|manda|envia|escreve)\b(?: (?:uma |a |um )?(?:mensagem|sms|recado))?(?: para)? (a|ao|o|as|aos)(?: (minha|meu))? ([a-z]+)\b/.exec(t)) if (!/^(mensagem|sms|mesa)$/.test(m[3])) {
    const f = /^(ao|o|aos)$/.test(m[1]), ini = m.index + m[0].length, quem = o.slice(ini - m[3].length, ini), resto = /^ (?:a dizer |a avisar |e diz |para dizer )?(?:que |para )?/.exec(t.slice(ini)), corpo = o.slice(ini + (resto ? resto[0].length : 0)).trim();
    return [{ i: 'msg', nome: nome(quem), para: `${f ? 'o' : 'a'} ${m[2] ? (f ? 'teu ' : 'tua ') + quem.toLowerCase() : nome(quem)}`, corpo }];
  }
  // mesa
  if (tem('\\bmesa\\b|\\brestaurante\\b|\\b(marca|reserva)\\w* .*(jantar|lugar)') && !tem('\\b(cancela|anula|nao)\\b')) {
    const h = hora(t), p = new RegExp(`\\bpara (${N})(?: pessoas| lugares)?\\b(?! hora)`).exec(t), l = /\b(?:no|na|nos|nas|em) (?!nome)(.+?)(?= (?:as|a|pelas|para|com|hoje|logo) |  | \d|$)/.exec(t);
    const onde = l && !/^(restaurante|sitio|porto|mesa)$/.test(l[1].trim()) ? o.slice(l.index + l[0].length - l[1].length, l.index + l[0].length).replace(/[.,!?]+$/, '').trim() : '';
    return [{ i: 'mesa', onde: onde && nome(onde).replace(/ (D[aeo]s?|E) /g, x => x.toLowerCase()), art: l && onde ? l[0].split(' ')[0] : '', hora: h && h.txt, min: h && h.min, n: p ? num(p[1]) : 0 }];
  }
  if (tem('\\b(cancela|anula|esquece)')) return [{ i: 'cancela', mesa: tem('mesa|jantar') }];
  // temperatura
  if (m = new RegExp(`\\b(${N}) ?(?:graus?|o c\\b)`).exec(t) || /temperatura|\bar\b/.test(t) && new RegExp(`\\b(?:a|para|nos|aos|em) (${N})\\b`).exec(t)) r.push({ i: 'temp', v: num(m[1]) });
  else if (tem('\\b(tenho|esta|com|mais) (muito )?(frio|quente|quentinho)\\b|\\baquece\\b|(sobe|aumenta) a temperatura')) r.push({ i: 'temp', d: tem('esta (muito )?quente') ? -2 : tem('mais frio') ? -2 : 2 });
  else if (tem('\\b(tenho|esta|com|mais) (muito )?(calor|fresco)\\b|\\barrefece\\b|(baixa|desce|diminui) a temperatura')) r.push({ i: 'temp', d: -2 });
  // estrada
  if (tem('desembaci|embaciad|limpa .*vidro|vidro|nao (vejo|se ve)')) r.push({ i: 'defrost' });
  if (tem('distancia|afasta|mais longe|colado')) r.push({ i: 'dist' });
  if (tem('abranda|mais devagar|reduz|\\b(a|para) (100|cem)\\b')) r.push({ i: 'speed' });
  // paragem
  if (m = /\b(leiria|pombal|mealhada)\b/.exec(t)) r.push({ i: 'posto', v: ['leiria', 'pombal', 'mealhada'].indexOf(m[1]) });
  else if (tem('mais barat')) r.push({ i: 'posto', v: 2 }); else if (tem('mais (perto|proxim)') && tem('par|carreg|posto')) r.push({ i: 'posto', v: 0 });
  // música e volume
  if (tem('(proxima|seguinte|outra)( musica)?\\b|muda (a|de) musica|passa (a|esta|de) ?musica') && !tem('paragem')) r.push({ i: 'musica', v: 1 });
  else if (tem('musica (anterior|de antes)|\\banterior\\b|volta atras')) r.push({ i: 'musica', v: -1 });
  else if (tem('volume|mais (alto|baixo)|(baixa|sobe|aumenta|diminui) (o som|a musica)')) r.push({ i: 'volume', v: tem('baix|diminui') ? -1 : 1 });
  else if (tem('\\bpausa\\b|\\bpara (a musica|o som)|desliga a musica|\\bcala')) r.push({ i: 'pausa' });
  else if (m = /linha de costa|ponte|noite|maresia/.exec(t)) r.push({ i: 'faixa', v: ['linha de costa', 'ponte', 'noite', 'maresia'].indexOf(m[0]) });
  else if (tem('que musica|quem canta|que .*a tocar|como se chama')) r.push({ i: 'pergunta', v: 'musica' });
  else if (tem('\\b(toca|continua|play)\\b|(poe|mete|liga|quero).*musica')) r.push({ i: 'toca' });
  if (r.length) return r;
  // perguntas
  if (tem('(que horas|quando|hora) .*cheg|chego')) return [{ i: 'pergunta', v: 'chegada' }];
  if (tem('bateria|autonomia|carga')) return [{ i: 'pergunta', v: 'bateria' }];
  if (tem('quant.* falta|falta.* quant|quilometros|\\bkm\\b|longe')) return [{ i: 'pergunta', v: 'falta' }];
  if (tem('que horas')) return [{ i: 'pergunta', v: 'horas' }];
  if (tem('onde .*carreg|carregar|carregador|parar')) return [{ i: 'pergunta', v: 'posto' }];
  if (tem('^ *(nao|deixa estar|agora nao)\\b')) return [{ i: 'nao' }];
  if (tem('^ *(envia|manda)\\b')) return [{ i: 'envia' }];
  if (tem('^ *(sim|claro|marca|reserva|confirm|podes?|ok|okay|esta bem|isso|bora|forca|pode ser|quero|certo|exato)\\b')) return [{ i: 'sim' }];
  return r;
}
// um de cada; em “não, cancela” ou “sim, envia” conta só a palavra que diz o que fazer
export function unicos(r) {
  const visto = new Set(), certo = r.some(x => x.i === 'cancela' || x.i === 'envia');
  return r.filter(x => !(certo && (x.i === 'sim' || x.i === 'nao')) && !visto.has(x.i) && visto.add(x.i));
}
export function entende(frase) {
  const o = frase.normalize('NFC'), t = limpa(o), corte = new RegExp(`(?:[,.;!?]\\s*(?:e |depois |tambem )?|\\s(?:e|depois|e depois|e tambem)\\s)(?=(?:${VERBO})\\b)|\\s(?=(?:avisa|(?:marca|reserva) (?:uma )?mesa)\\b)`, 'g');
  // corta a frase antes de cada verbo; procura no original para apanhar as vírgulas
  const u = [...o].map((c, i) => /[,.;!?]/.test(c) ? c : t[i]).join(''), pts = [0]; let m;
  while (m = corte.exec(u)) { pts.push(m.index); if (!m[0]) corte.lastIndex++; }
  const r = []; pts.forEach((a, i) => { const b = pts[i + 1] ?? o.length; let ini = a; const f = /^[\s,.;!?]*(?:(?:e|depois|tambem) )*/.exec(u.slice(a, b)); if (i) ini += f[0].length; r.push(...pedaco(o.slice(ini, b), t.slice(ini, b))); });
  return unicos(r);
}
// texto da mensagem: horas em algarismos e, se só disser que vai tarde, a hora a que chega
export function mensagem(corpo, eta) {
  let c = corpo.trim().replace(/[\s,.;!?]+$/, ''); if (!c) return `Chego às ${eta}.`;
  const h = hora(limpa(c)); if (h) c = c.slice(0, h.de) + `às ${h.txt}` + c.slice(h.ate);
  c = cap(c.replace(/\s+/g, ' ')) + '.'; return !h && /tarde|atras|demor/.test(limpa(c)) ? `${c} Chego às ${eta}.` : c;
}
