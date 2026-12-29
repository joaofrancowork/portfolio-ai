import { estrada } from './estrada.js';
import { sup, cantos, encaixa } from './geometria.js';
import { icone, imagem, prepara } from './icones.js';
import { en, tr } from './lingua.js';
import * as emPt from './entende.js';
import * as emEn from './entende-en.js';
import * as som from './som.js';
import * as ouvido from './ouvido.js';

const $ = i => document.getElementById(i), calmo = matchMedia('(prefers-reduced-motion: reduce)');
const grande = matchMedia('(min-width:1360px) and (min-aspect-ratio:11/10)');
const nf = (n, d = 0) => en ? n.toFixed(d) : n.toFixed(d).replace('.', ','), eur = n => en ? '€' + nf(n, 2) : nf(n, 2) + ' €', pct = n => en ? n + '%' : n + ' %';
const { entende, mensagem } = en ? emEn : emPt;
// três luzes do dia: 0 chuva, 1 bateria, 2 atraso
const BAT = 1, VOZ = 2, VEL = [118, 116, 117], CEDO = '19:00'; // hora combinada com a Marta
const SITUACOES = tr(['Música', 'Vidro', 'Chuva', 'Bateria', 'Atraso'], ['Music', 'Glass', 'Rain', 'Battery', 'Late']);
// hora, bateria, autonomia e o que falta até ao Porto, em cada momento
const dados = () => passo === BAT ? { hora: '17:05', fora: 11, bat: 44, km: 200, falta: 226 } : passo === VOZ ? { hora: '17:12', fora: 12, bat: 41, km: 186, falta: 212 }
  : E.a.fase === 4 ? { hora: '16:57', fora: 9, bat: 48, km: 220, falta: 243 } : E.a.fase === 3 ? { hora: '16:50', fora: 8, bat: 51, km: 232, falta: 255 } : { hora: '16:48', fora: 8, bat: 52, km: 236, falta: 259 };
const FRASE = tr('Põe 21 graus, avisa a Marta que chego às sete e meia e marca mesa na Cantina do Rio às oito.', 'Set it to 21 degrees, tell Marta I’ll be there at half past seven and book Cantina do Rio for eight o’clock.');
const FAIXAS = tr(som.FAIXAS, ['Coastline', 'Bridge at Dusk', 'Night on the A1', 'Sea Air']), esc = t => String(t).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`), curto = (t, n) => t.length > n ? t.slice(0, n - 1).trimEnd() + '…' : t;
const KWH = 38, PAGAR = tr(['Conta do carro', 'App do operador', 'Cartão no posto'], ['Car account', 'Operator app', 'Card at the charger']);
const POSTOS = [
  { n: 'Leiria', em: tr('em Leiria', 'in Leiria'), km: 42, min: 19, eta: '19:23', p: [.62, .66, .72] },
  { n: 'Pombal', em: tr('em Pombal', 'in Pombal'), km: 66, min: 26, eta: '19:29', p: [.55, .61, .68] },
  { n: 'Mealhada', em: tr('na Mealhada', 'in Mealhada'), km: 121, min: 22, eta: '19:27', p: [.49, .58, .64] }];
const custo = (i, m) => Math.round(KWH * POSTOS[i].p[m] * 100) / 100;
const AVISO = 6; // segundos para cancelar a mensagem

/* ---- estado ---- */
const inicio = () => ({
  viu: false, // em cada troço, as teclas começam na música e só mudam quando o carro dá pelo problema
  // fase: 0 música, 1 vidro a embaciar, 2 aviso de chuva, 3 debaixo de chuva, 4 a chuva passou
  a: { fase: 0, t: 0, toca: true, musica: 1, defrost: false, dist: false, speed: false },
  temp: 19,
  // pedido em curso. ped: o que pediste; temp, msg e mesa: em que ponto está cada parte
  p: { fase: 'livre', t: 0, c: 0, fim: 0, fez: false, novo: [], ped: {}, antes: 19, temp: '', msg: '', mesa: '' },
  // conversa: o que o carro está a ouvir e o que respondeu
  v: { ouve: false, texto: '', resp: '', t: 0, escreve: false, erro: false },
  s: { i: 0, m: 0, ok: false, mexeu: false }
});
let E = inicio(), passo = 0, vista = 'tudo', ligado = false, conversa = 0;
// valores que mudam a cada instante
const m = { z: 0, t: 0, vel: 118, gap: 1.4, lead: 46, fog: 0, rain: 0, act: 0, temp: 19, esp: 0, w: [1, 0, 0] };
const V = { x: 0, y: 0, w: 0, h: 0 };

/* ---- ações ---- */
const ACAO = {
  ir(k) {
    k = +k; largaVoz(); if (k > 2) return ACAO.passo(k - 2);
    E.a = { ...inicio().a, toca: E.a.toca, musica: E.a.musica }; if (k) ACAO.fase(k); ACAO.passo(0);
  },
  passo(i) {
    largaVoz(); passo = +i; vista = 'tudo'; E.viu = false; m.esp = 0; E.p = inicio().p; E.temp = 19;
    if (passo === BAT) E.s = inicio().s;
    if (passo === VOZ) E.s.ok = true;
    if (passo) Object.assign(E.a, { fase: 4, defrost: false, dist: false, speed: false });
    m.vel = VEL[passo]; m.fog = passo || !E.a.fase ? 0 : E.a.fase === 1 ? .4 : .62; trocaLuz(); foco();
  },
  atalho(k) { E.a[k] = !E.a[k]; E.a.t = 0; },
  fase(v) { E.a.fase = +v; E.a.t = 0; if (+v === 1) m.fog = Math.max(m.fog, .36); if (+v === 4) E.a.defrost = E.a.dist = E.a.speed = false; },
  toca() { E.a.toca = !E.a.toca; },
  musica(v) { E.a.musica = (E.a.musica + +v + FAIXAS.length - 1) % FAIXAS.length + 1; E.a.toca = true; },
  falar() { ouvir(); },
  escrever() { largaVoz(); E.v.escreve = true; E.v.erro = false; requestAnimationFrame(() => $('pedido').focus()); },
  exemplo() { frase(FRASE); },
  som() { som.silencio(!som.mudo()); },
  temp() { const p = E.p; p.temp = p.temp === 'feito' ? 'anulado' : 'feito'; E.temp = p.temp === 'feito' ? p.ped.temp : p.antes; },
  msg(v) { if (E.p.msg === 'conta') { E.p.msg = v; som.calaVoz(); som.efeito(v === 'enviada' ? 'envia' : 'nao'); } },
  mesa(v) { if (E.p.mesa) { E.p.mesa = v; som.calaVoz(); som.efeito(v === 'sim' ? 'feito' : 'nao'); } },
  posto(i) { E.s.i = Math.max(0, Math.min(2, +i)); E.s.mexeu = true; },
  pagar(i) { E.s.m = +i; E.s.mexeu = true; },
  parar() { E.s.ok = !E.s.ok; E.s.mexeu = true; if (E.s.ok) som.efeito('raio'); },
  vista(v) { vista = v; },
  repor() { largaVoz(); const { toca, musica } = E.a; E = inicio(); Object.assign(E.a, { toca, musica }); vista = 'tudo'; Object.assign(m, { gap: 1.4, temp: 19 }); ACAO.ir(0); }
};

/* ---- conversa com o carro ---- */
const eta = () => passo === VOZ || passo === BAT && E.viu ? POSTOS[E.s.i].eta : passo === BAT ? '19:02' : CEDO;
function largaVoz() { conversa++; ouvido.larga(); som.calaVoz(); Object.assign(E.v, inicio().v); }
function ouvir(espera) {
  const v = E.v; if (v.ouve) return ouvido.para(); const id = ++conversa, vivo = f => (...a) => { if (id === conversa) { f(...a); desenha(); } };
  som.calaVoz(); Object.assign(v, { ouve: true, texto: '', resp: '', escreve: false, erro: false }); som.efeito('ouvir');
  ouvido.ouve({
    espera, parcial: vivo(t => { v.texto = t; }),
    fim: vivo(t => { v.ouve = false; som.efeito('calar'); if (t) frase(t, true); else if (!espera && E.p.fase !== 'agir') Object.assign(v, { resp: tr('Não te ouvi. Carrega em Falar e tenta outra vez.', 'I didn’t hear you. Press Talk and try again.'), t: 0 }); }),
    erro: vivo(m => { v.ouve = false; if (!['dismissed', 'stopped'].includes(m)) { v.escreve = v.erro = true; requestAnimationFrame(() => $('pedido').focus()); } })
  });
}
// uma frase, dita ou escrita, passa a ações
function frase(txt, dita) {
  const v = E.v, p = E.p, a = E.a, s = E.s, d = dados(), l = entende(txt), diz = [], ped = {}; let calado = false;
  Object.assign(v, { texto: txt, ouve: false, escreve: false, resp: '', t: 0 });
  const pendente = () => p.fase === 'agir' && !tratado(), mostra = t => { diz.push(t); calado = true; };
  for (const x of l) {
    if (x.i === 'temp') ped.temp = Math.max(16, Math.min(28, x.v ?? E.temp + x.d));
    if (x.i === 'msg') ped.msg = { nome: x.nome, para: x.para, texto: mensagem(x.corpo, eta()) };
    if (x.i === 'mesa') { const [h, k] = eta().split(':'), cedo = x.min && x.min < h * 60 + +k + 10; ped.mesa = { onde: x.onde || 'Cantina do Rio', art: x.art || 'na', hora: cedo || !x.hora ? '20:00' : x.hora, n: x.n || 2, nota: cedo ? tr(`Às ${x.hora} ainda vais na estrada. `, `At ${x.hora} you’ll still be on the road. `) : '' }; }
    if (['sim', 'nao', 'cancela', 'envia'].includes(x.i)) {
      if (passo === BAT && E.viu && !s.ok && x.i === 'sim' && !pendente()) { ACAO.parar(); diz.push(tr(`Paragem marcada ${POSTOS[s.i].em}.`, `Stop booked ${POSTOS[s.i].em}.`)); continue; }
      if (!pendente()) { diz.push(tr('Não tenho nada à espera de resposta.', 'There’s nothing waiting for an answer.')); continue; }
      const mesa = p.mesa === 'pergunta', msg = p.msg === 'conta';
      if (msg && (x.i === 'envia' || x.i === 'cancela' && !x.mesa || !mesa)) { const sim = x.i === 'envia' || x.i === 'sim'; ACAO.msg(sim ? 'enviada' : 'cancelada'); diz.push(sim ? tr('Mensagem enviada.', 'Message sent.') : tr('Está bem, não envio.', 'OK, I won’t send it.')); }
      else if (mesa) { const sim = x.i === 'sim' || x.i === 'envia'; ACAO.mesa(sim ? 'sim' : 'nao'); diz.push(sim ? tr(`Mesa marcada para as ${p.ped.mesa.hora}.`, `Table booked for ${p.ped.mesa.hora}.`) : tr('Está bem, não marco.', 'OK, I won’t book it.')); }
    }
    if (x.i === 'defrost') { if (passo) diz.push(tr('O vidro está limpo.', 'The glass is clear.')); else { a.defrost = true; diz.push(tr('Estou a desembaciar o vidro.', 'Demisting the windscreen.')); } }
    if (x.i === 'dist') { a.dist = true; diz.push(tr('Fico a 2,2 segundos do carro da frente.', 'I’ll stay 2.2 seconds behind the car in front.')); }
    if (x.i === 'speed') { a.speed = true; diz.push(tr('Baixo para 100.', 'Slowing to 100.')); }
    if (x.i === 'posto') {
      if (passo === BAT) { E.viu = true; s.i = x.v; if (!s.ok) ACAO.parar(); diz.push(tr(`Marquei a paragem ${POSTOS[s.i].em}. Chegas ao Porto às ${eta()}.`, `I’ve booked the stop ${POSTOS[s.i].em}. You’ll reach Porto at ${eta()}.`)); }
      else diz.push(passo === VOZ ? tr(`Já tens a paragem marcada ${POSTOS[s.i].em}.`, `Your stop is already booked ${POSTOS[s.i].em}.`) : tr(`Ainda tens ${d.km} km. Aviso-te quando for altura de parar.`, `You still have ${d.km} km. I’ll tell you when it’s time to stop.`));
    }
    if (x.i === 'musica') { ACAO.musica(x.v); mostra(FAIXAS[a.musica - 1]); }
    if (x.i === 'faixa') { a.musica = x.v + 1; a.toca = true; mostra(FAIXAS[x.v]); }
    if (x.i === 'pausa') { a.toca = false; mostra(tr('Música em pausa.', 'Music paused.')); }
    if (x.i === 'toca') { a.toca = true; mostra(FAIXAS[a.musica - 1]); }
    if (x.i === 'volume') mostra(tr(`Volume a ${som.volume(x.v)} %.`, `Volume at ${som.volume(x.v)}%.`));
    if (x.i === 'pergunta') diz.push({ musica: tr(`Está a tocar ${FAIXAS[a.musica - 1]}.`, `This is ${FAIXAS[a.musica - 1]}.`), chegada: tr(`Chegas ao Porto às ${eta()}.`, `You’ll reach Porto at ${eta()}.`), bateria: tr(`Tens ${d.bat} % de bateria, dá para ${d.km} km.`, `You have ${d.bat}% battery, enough for ${d.km} km.`), falta: tr(`Faltam ${d.falta} km para o Porto.`, `Porto is ${d.falta} km away.`), horas: tr(`São ${d.hora}.`, `It’s ${d.hora}.`), posto: passo === BAT ? tr(`${POSTOS[0].n} é a mais perto e ${POSTOS[2].n} a mais barata.`, `${POSTOS[0].n} is the closest and ${POSTOS[2].n} is the cheapest.`) : passo === VOZ ? tr(`Já tens a paragem marcada ${POSTOS[s.i].em}.`, `Your stop is already booked ${POSTOS[s.i].em}.`) : tr(`Ainda tens ${d.km} km. Aviso-te quando for altura de parar.`, `You still have ${d.km} km. I’ll tell you when it’s time to stop.`) }[x.v]);
  }
  const novo = Object.keys(ped);
  if (novo.length) {
    if (p.fase !== 'agir' || tratado()) Object.assign(p, { ...inicio().p, ped: {} });
    if ('temp' in ped) p.antes = E.temp; Object.assign(p.ped, ped); for (const n of novo) p[n] = '';
    Object.assign(p, { fase: 'agir', t: -.9, fez: false, fim: 0, novo, dita, diz, frase: txt }); if ('msg' in ped) p.c = 0; desenha(); return;
  }
  if (!l.length) { diz.push(tr('Não percebi. Experimenta “desembacia o vidro” ou “a que horas chego”.', 'I didn’t get that. Try “demist the windscreen” or “what time do I arrive”.')); som.efeito('nao'); }
  if (p.fase !== 'agir') v.resp = diz.join(' ');
  desenha(); if (!calado) responde(l.length ? diz.join(' ') : tr('Não percebi. Podes repetir?', 'I didn’t get that. Could you say it again?'), dita && (!l.length || p.mesa === 'pergunta'));
}
// escrito de uma maneira, dito de outra: em inglês, 19:30 lê-se “7:30 pm”
const emVoz = t => en ? t.replace(/(\d) km/g, '$1 kilometres').replace(/%/g, ' percent').replace(/\b(\d\d):(\d\d)\b/g, (_, h, k) => `${h % 12 || 12}${k === '00' ? '' : ':' + k} ${h < 12 ? 'am' : 'pm'}`)
  : t.replace(/(\d) km/g, '$1 quilómetros').replace(/ %/g, ' por cento');
// responde em voz alta; se fizer falta um sim ou não, volta a ouvir sozinho
async function responde(t, volta) {
  const id = conversa, falou = await som.fala(emVoz(t));
  if (falou && volta && id === conversa && !E.v.ouve && ouvido.semToque() && !som.falando()) { ouvir(5000); desenha(); }
}
function fez() { // o carro acabou de tratar das partes novas do pedido
  const p = E.p, d = p.ped, f = [...p.diz]; p.fez = true;
  for (const n of p.novo) {
    if (n === 'temp') { p.temp = 'feito'; E.temp = d.temp; f.push(tr(`Temperatura a ${d.temp} graus.`, `Temperature set to ${d.temp} degrees.`)); }
    if (n === 'msg') { p.msg = 'conta'; p.c = 0; f.push(tr(`Vou avisar ${d.msg.para}.`, `I’ll text ${d.msg.para}.`)); }
    if (n === 'mesa') { p.mesa = 'pergunta'; f.push(tr(`${d.mesa.nota}Há mesa às ${d.mesa.hora} ${d.mesa.art} ${d.mesa.onde}. Marco?`, `${d.mesa.nota}${d.mesa.onde} has a table at ${d.mesa.hora}. Shall I book it?`)); }
  }
  desenha(); if (p.mesa !== 'pergunta') som.efeito('feito'); responde(f.join(' '), p.dita && p.mesa === 'pergunta');
}
// o que a situação pede ao condutor
const pedidos = () => [[], ['defrost'], ['defrost', 'dist', 'speed'], ['defrost', 'dist', 'speed'], []][E.a.fase];
// o que cada tecla do volante faz agora: [ícone, ação, nome, acesa, ligada, a pedir atenção]
// por defeito são da música; cada situação troca só as que precisa e depois devolve-as
const tratado = () => { const p = E.p; return p.fase === 'agir' && p.fez && p.msg !== 'conta' && p.mesa !== 'pergunta'; };
const resolvido = () => tratado() && 'msg' in E.p.ped;
const comVoz = () => E.p.fase === 'agir' || E.v.ouve || !!E.v.resp || passo === VOZ && E.viu;
function teclas() {
  const a = E.a, p = E.p, s = E.s, t = [['prev', 'musica:-1', tr('Música anterior', 'Previous track'), 1], [a.toca ? 'pause' : 'play', 'toca', a.toca ? tr('Pausa', 'Pause') : tr('Tocar', 'Play'), 1], ['next', 'musica:1', tr('Música seguinte', 'Next track'), 1]];
  if (p.fase === 'agir' && !tratado()) {
    const c = chama(), sim = !!c && p.fez;
    return [['check', c === 'msg' ? 'msg:enviada' : 'mesa:sim', c === 'msg' ? tr('Enviar já a mensagem', 'Send the message now') : tr('Sim, marcar mesa', 'Yes, book the table'), sim, undefined, 1], ['mic', 'falar', E.v.ouve ? tr('Parar de ouvir', 'Stop listening') : tr('Responder por voz', 'Answer by voice'), 1, E.v.ouve], ['x', c === 'msg' ? 'msg:cancelada' : 'mesa:nao', c === 'msg' ? tr('Cancelar a mensagem', 'Cancel the message') : tr('Não marcar mesa', 'Don’t book the table'), sim, undefined, 1]];
  }
  if (passo === 0) {
    const pede = pedidos();
    if (pede.includes('defrost')) t[0] = ['defrost', 'atalho:defrost', tr('Desembaciar', 'Demist'), 1, a.defrost, 1];
    if (pede.includes('dist')) t[1] = ['dist', 'atalho:dist', tr('Mais distância', 'More distance'), 1, a.dist, 1];
    if (pede.includes('speed')) t[2] = ['speed', 'atalho:speed', tr('Ir a 100', 'Down to 100'), 1, a.speed, 1];
  } else if (passo === BAT && E.viu && !s.ok) { t[0] = ['up', 'posto:' + (s.i - 1), tr('Paragem anterior', 'Previous stop'), s.i > 0]; t[1] = ['bolt', 'parar', tr('Parar ', 'Stop ') + POSTOS[s.i].em, 1, undefined, 1]; t[2] = ['down', 'posto:' + (s.i + 1), tr('Paragem seguinte', 'Next stop'), s.i < 2, undefined, !s.mexeu]; }
  else if (passo === VOZ && E.viu && !resolvido()) t[1] = ['mic', 'falar', tr('Falar', 'Talk'), 1, undefined, 1];
  if (E.v.ouve) t[1] = ['mic', 'falar', tr('Parar de ouvir', 'Stop listening'), 1, true];
  return t;
}
const deMusica = a => a === 'toca' || a.startsWith('musica');
function correr(a) { if (!a) return; const [n, v] = a.split(':'); ACAO[n](v); }
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b && !b.disabled) { if (b.dataset.a !== 'falar') som.efeito('tecla'); correr(b.dataset.a); desenha(); } });
addEventListener('keydown', e => {
  if (!ligado || e.metaKey || e.ctrlKey || e.altKey || e.repeat || e.target.tagName === 'INPUT' && e.key !== 'Escape') return;
  if ('123'.includes(e.key)) { const t = teclas()[e.key - 1]; if (t[3]) { if (t[1] !== 'falar') som.efeito('tecla'); correr(t[1]); desenha(); } }
  if (/^v$/i.test(e.key)) { e.preventDefault(); ouvir(); desenha(); }
  if (/^m$/i.test(e.key)) { ACAO.som(); desenha(); }
  if (e.key === 'Escape') { if (E.v.ouve || E.v.escreve) largaVoz(); else vista = 'tudo'; desenha(); }
});
$('escreve').addEventListener('submit', e => { e.preventDefault(); const t = $('pedido').value.trim(); if (t) { $('pedido').value = ''; frase(t); } });

/* ---- textos por estado ---- */
const T2 = (a, b) => grande.matches ? a : b; // texto para o carro ou para o telemóvel

const atraso = () => POSTOS[E.s.i].eta.slice(3) - 0; // minutos depois das 19:00
const naPergunta = () => E.p.fase === 'agir' && !tratado();
function titulo() {
  if (E.v.escreve) return E.v.erro ? tr('O microfone não abriu. Escreve aqui.', 'The microphone didn’t open. Type here.') : tr('Escreve o que dirias ao carro', 'Type what you’d say to the car');
  if (E.v.ouve) return tr('A ouvir', 'Listening');
  if (E.v.resp) return tr('O carro respondeu', 'The car answered');
  if (E.p.fase === 'agir' && passo !== VOZ) return tratado() ? tr('Pedido tratado', 'All sorted') : tr('O carro trata do pedido', 'The car is on it');
  if (passo === 0) return tr(['As teclas mudam com a viagem', 'O vidro embacia', 'Vem aí chuva forte', 'Debaixo de chuva', 'De volta à música'], ['The keys change with the trip', 'The glass fogs up', 'Heavy rain ahead', 'In the rain', 'Back to music'])[E.a.fase];
  if (!E.viu) return tr('A viagem continua', 'The trip goes on');
  if (passo === BAT) return E.s.ok ? tr('Paragem marcada', 'Stop booked') : tr('A bateria não chega ao Porto', 'The battery won’t reach Porto');
  return resolvido() ? tr('Está tudo tratado', 'Everything is sorted') : tr('Vais chegar mais tarde', 'You’re going to be late');
}
function dicaPedido() {
  const p = E.p; if (!p.fez) return tr('O carro está a tratar de cada parte.', 'The car is working through each part.');
  if (p.msg === 'conta') return T2(tr('A mensagem segue sozinha. O visto envia já, o X cancela.', 'The message sends itself. The tick sends it now, the X cancels.'), tr('A mensagem segue sozinha. Ainda a podes cancelar.', 'The message sends itself. You can still cancel it.'));
  if (p.mesa === 'pergunta') return T2(tr('A mesa só fica marcada com o teu sim. Visto, X, ou responde por voz.', 'The table is only booked if you say yes. Tick, X, or answer out loud.'), tr('A mesa só fica marcada com o teu sim.', 'The table is only booked if you say yes.'));
  const f = [p.mesa && (p.mesa === 'sim' ? tr('Mesa marcada.', 'Table booked.') : tr('Não marquei a mesa.', 'Table not booked.')), p.msg && (p.msg === 'enviada' ? tr(`Mensagem enviada a ${p.ped.msg.nome}.`, `Message sent to ${p.ped.msg.nome}.`) : tr(`Não enviei a mensagem a ${p.ped.msg.nome}.`, `Message to ${p.ped.msg.nome} not sent.`)), !p.mesa && !p.msg && p.temp && (p.temp === 'feito' ? tr(`Temperatura a ${p.ped.temp} °C.`, `Temperature at ${p.ped.temp} °C.`) : tr('A temperatura voltou ao que estava.', 'The temperature is back to what it was.'))].filter(Boolean).join(' ');
  return f + (passo === VOZ && !resolvido() ? tr(' A Marta ainda não sabe que chegas mais tarde.', ' Marta still doesn’t know you’ll be late.') : T2(tr(' As teclas voltaram à música.', ' The keys are back on music.'), ''));
}
function dica() {
  const V = E.v; if (V.ouve) return V.texto ? `“${esc(curto(V.texto, 150))}”` : naPergunta() ? tr('Diz sim ou não. Também podes usar as teclas.', 'Say yes or no. You can use the keys too.') : tr('Fala à vontade. O carro percebe quando acabas.', 'Just talk. The car can tell when you’re done.');
  if (V.resp) return esc(V.resp);
  if (E.p.fase === 'agir') return dicaPedido();
  if (passo === 0) {
    const a = E.a, n = a.defrost + a.dist + a.speed;
    if (a.fase === 0) return T2(tr('Estás a ouvir música, por isso as teclas do volante são da música. Repara no vidro.', 'Music is on, so the steering wheel keys are for music. Watch the glass.'), tr('Estás a ouvir música, por isso o carro mostra a música. Repara no vidro.', 'Music is on, so the car shows the music. Watch the glass.'));
    if (a.fase === 1) return a.defrost ? T2(tr('O vidro está a limpar. As outras teclas continuam na música.', 'The glass is clearing. The other keys stay on music.'), tr('O vidro está a limpar e a música continua.', 'The glass is clearing and the music plays on.')) : T2(tr('A tecla de cima passou a Desembaciar. Carrega nela, ou\u00a0em\u00a01.', 'The top key is now Demist. Press it, or\u00a0hit\u00a01.'), tr('Apareceu Desembaciar. Carrega e repara na estrada.', 'Demist has appeared. Press it and watch the road.'));
    if (a.fase === 4) return T2(tr('A chuva passou e as teclas voltaram à música.', 'The rain has passed and the keys are back on music.'), tr('A chuva passou e o carro voltou à música.', 'The rain has passed and the car is back on music.'));
    if (a.fase === 3) return !a.defrost ? T2(tr('O vidro embaciou e quase não se vê. Carrega na tecla de cima.', 'The glass has fogged up and you can barely see. Press the top key.'), tr('O vidro embaciou e quase não se vê. Carrega em Desembaciar.', 'The glass has fogged up and you can barely see. Press Demist.')) : n < 3 ? tr('Vês a estrada. Falta ', 'You can see the road. Now ') + [!a.dist && tr('ganhar distância', 'add distance'), !a.speed && tr('abrandar', 'slow down')].filter(Boolean).join(tr(' e ', ' and ')) + '.' : tr('Vidro limpo, mais distância e menos velocidade, sem tirares as mãos do volante.', 'Clear glass, more distance and less speed, with your hands still on the wheel.');
    return !a.dist && !a.speed ? T2(tr('As outras duas teclas passaram a Mais\u00a0distância e Ir\u00a0a\u00a0100.', 'The other two keys are now More\u00a0distance and Down\u00a0to\u00a0100.'), tr('Apareceram Mais\u00a0distância e Ir\u00a0a\u00a0100.', 'More\u00a0distance and Down\u00a0to\u00a0100 have appeared.')) : n < 3 ? tr('Repara na estrada. Carrega outra vez para anular.', 'Watch the road. Press again to undo.') : tr('Estás pronto para a chuva.', 'You’re ready for the rain.');
  }
  if (passo === BAT) {
    const s = E.s, d = dados(); if (!E.viu) return tr('O carro está na música. Repara na bateria.', 'The car is on music. Watch the battery.');
    return s.ok ? T2(tr(`Paras ${POSTOS[s.i].em} e chegas com 29 % de bateria. As teclas voltaram à música.`, `You stop ${POSTOS[s.i].em} and arrive with 29% battery. The keys are back on music.`), tr(`Paras ${POSTOS[s.i].em} e chegas ao Porto com 29 % de bateria.`, `You stop ${POSTOS[s.i].em} and reach Porto with 29% battery.`)) : s.mexeu ? T2(tr('Muda a forma de pagar no ecrã. O raio no volante marca a paragem.', 'Change how you pay on the screen. The bolt on the wheel books the stop.'), tr('Experimenta outra forma de pagar.', 'Try another way to pay.')) : T2(tr(`Tens ${d.km} km e faltam ${d.falta}. As teclas passaram a setas e raio, para escolher onde parar.`, `You have ${d.km} km and need ${d.falta}. The keys are now arrows and a bolt, to choose where to stop.`), tr(`Tens ${d.km} km e faltam ${d.falta}. Apareceram as paragens possíveis.`, `You have ${d.km} km and need ${d.falta}. The possible stops have appeared.`));
  }
  if (!E.viu) return tr('O carro está na música. Repara na hora de chegada.', 'The car is on music. Watch the arrival time.');
  return T2(tr(`A paragem atrasa-te ${atraso()} min e a tecla do meio passou a microfone. Carrega nela e fala.`, `The stop makes you ${atraso()} min late and the middle key is now a microphone. Press it and talk.`), tr(`A paragem atrasa-te ${atraso()} min. Carrega em Falar e diz o que precisas.`, `The stop makes you ${atraso()} min late. Press Talk and say what you need.`));
}
function acao() {
  if (E.v.escreve) return null;
  if (E.v.ouve || passo === VOZ && E.viu && E.p.fase === 'livre' && !E.v.resp) return ['escrever', tr('Escrever', 'Type')];
  if (passo === 0) return [E.a.fase < 4 ? 'fase:' + (E.a.fase + 1) : 'passo:1', tr('Avançar', 'Next')];
  if (passo === BAT) return E.s.ok ? ['passo:2', tr('Avançar', 'Next')] : null;
  return resolvido() ? ['repor', tr('Recomeçar', 'Start again')] : null;
}
const noAr = () => !comVoz() && (passo === 0 ? !pedidos().length : !E.viu); // só música, nada a pedir atenção
const musica = () => FAIXAS[E.a.musica - 1], lista = () => tr(`A tua playlist, ${E.a.musica} de ${FAIXAS.length}`, `Your playlist, ${E.a.musica} of ${FAIXAS.length}`);
function poupa() {
  const s = E.s, d = custo(0, 0) - custo(s.i, s.m), P = POSTOS[s.i];
  if (!s.i && !s.m) return tr('Leiria é a mais perto e a mais cara', 'Leiria is the closest and the priciest');
  return tr(`Parar ${P.em} ${d > 0 ? 'poupa' : 'custa mais'} ${eur(Math.abs(d))}`, `Stopping ${P.em} ${d > 0 ? 'saves' : 'costs'} ${eur(Math.abs(d))}${d > 0 ? '' : ' more'}`);
}
const LINHAS = () => [
  ['defrost', tr('Desembaciar', 'Demist'), E.a.defrost ? '<span data-b="vidro"></span>' : E.a.fase === 3 ? tr('Quase não se vê', 'You can barely see') : tr('Vidro a embaciar', 'Glass fogging up'), tr('Tecla de cima', 'Top key')],
  ['dist', tr('Mais distância', 'More distance'), tr('<span data-b="gap"></span> s do carro da frente', '<span data-b="gap"></span> s behind the car in front'), tr('Tecla do meio', 'Middle key')],
  ['speed', tr('Ir a 100', 'Down to 100'), E.a.speed ? tr('Vais a <span data-b="vel"></span> km/h', 'You’re at <span data-b="vel"></span> km/h') : E.a.fase === 3 ? tr('12 km de chuva forte', '12 km of heavy rain') : tr('12 km de piso molhado', '12 km of wet road'), tr('Tecla de baixo', 'Bottom key')]];
// só aparecem as partes que pediste
const ACOES = () => {
  const p = E.p, d = p.ped, r = [];
  if ('temp' in d) r.push(['temp', tr(`Temperatura a ${p.temp === 'feito' ? d.temp : p.antes} °C`, `Temperature at ${p.temp === 'feito' ? d.temp : p.antes} °C`), p.temp === 'anulado' ? tr('Voltou ao que estava', 'Back to what it was') : p.temp ? tr('Feito', 'Done') : tr('A mudar', 'Changing'), p.temp && [['temp', p.temp === 'feito' ? tr('Anular', 'Undo') : tr(`Pôr a ${d.temp} °C`, `Set to ${d.temp} °C`)]], 0, 'temp']);
  if (d.msg) r.push(['msg', `“${esc(d.msg.texto)}” ${tr('para', 'to')} ${esc(d.msg.para)}`, { conta: tr('Envia em <span data-b="falta"></span> s', 'Sends in <span data-b="falta"></span> s'), enviada: tr('Enviada', 'Sent'), cancelada: tr('Cancelada', 'Cancelled') }[p.msg] || tr('A escrever', 'Writing'), p.msg === 'conta' && [['msg:cancelada', tr('Cancelar', 'Cancel')]], p.msg === 'conta', 'msg']);
  if (d.mesa) r.push(['table', `${esc(d.mesa.onde)}, ${d.mesa.hora}, ${d.mesa.n} ${d.mesa.n === 1 ? tr('pessoa', 'person') : tr('pessoas', 'people')}`, { pergunta: tr('Há mesa. Só marca com o teu sim', 'Table free. Only booked if you say yes'), sim: tr('Mesa marcada', 'Table booked'), nao: tr('Não marcada', 'Not booked') }[p.mesa] || tr('A procurar mesa', 'Looking for a table'), p.mesa === 'pergunta' && [['mesa:nao', tr('Não', 'No')], ['mesa:sim', tr('Marcar', 'Book'), 1]], 0, 'mesa']);
  return r;
};
const chama = () => E.p.msg === 'conta' ? 'msg' : E.p.mesa === 'pergunta' ? 'mesa' : ''; // a parte que as teclas controlam
const bts = (l, c = 'bt') => (l || []).map(([a, t, s]) => `<button class="${c}${s ? ' sim' : ''}" data-a="${a}">${t}</button>`).join('');

/* ---- faixa no vidro ---- */
const az = (t, on, w, n = '') => `<div data-n="${n}" class="az${on ? ' on' : ''}" style="min-width:${w}px">${t}</div>`, dois = (a, b) => `<div class="dois"><span>${a}</span><small>${b}</small></div>`;
function faixaC() {
  const mus = az(icone(E.a.toca ? 'music' : 'pause', 66) + dois(musica(), E.a.toca ? tr('A tua playlist', 'Your playlist') : tr('Em pausa', 'Paused')), 0, noAr() ? 620 : 520, 'musica');
  if (noAr()) return mus;
  if (comVoz()) {
    const p = E.p, V = E.v;
    if (p.fase === 'agir') { const c = chama(), d = p.ped; return ('temp' in d ? az(icone(p.temp === 'feito' ? 'check' : 'temp', 64) + dois('<span data-b="temp"></span> °C', p.temp === 'anulado' ? tr('Anulado', 'Undone') : p.temp ? tr('Feito', 'Done') : tr('A mudar', 'Changing')), 0, 400) : '')
      + (d.msg ? az(icone(p.msg === 'enviada' ? 'check' : p.msg === 'cancelada' ? 'x' : 'msg', 66) + dois(esc(curto(d.msg.nome, 14)), { conta: tr('Envia em <span data-b="falta"></span> s', 'Sends in <span data-b="falta"></span> s'), enviada: tr('Enviada', 'Sent'), cancelada: tr('Cancelada', 'Cancelled') }[p.msg] || tr('A escrever', 'Writing')), c === 'msg', 480) : '')
      + (d.mesa ? az(icone(p.mesa === 'sim' ? 'check' : p.mesa === 'nao' ? 'x' : 'table', 66) + dois(tr('Mesa às ', 'Table at ') + d.mesa.hora, { pergunta: c === 'mesa' ? tr('Confirmas?', 'Confirm?') : tr('Há mesa', 'Table free'), sim: tr('Marcada', 'Booked'), nao: tr('Não marcada', 'Not booked') }[p.mesa] || tr('A procurar', 'Searching')), c === 'mesa', 520) : ''); }
    if (V.ouve) return az(icone('mic', 72) + `<span>${V.texto ? esc(V.texto.length > 42 ? '…' + V.texto.slice(-41).replace(/^\S*\s/, '') : V.texto) : tr('A ouvir', 'Listening')}</span>`, 1, 700);
    if (V.resp) return az(icone('mic', 72) + `<span>${esc(curto(V.resp.split(/[.?!] /)[0], 46))}</span>`, 0, 700);
    return az(icone('mic', 72) + dois(tr('Falar', 'Talk'), tr(`Chegas com ${atraso()} min de atraso`, `You’ll be ${atraso()} min late`)), 0, 700);
  }
  if (passo === 0) {
    const pede = pedidos();
    return LINHAS().map(([i, n], k) => { if (!pede.includes(i)) return ''; const on = E.a[i]; return az(icone(i, 70) + `<span>${on ? ['<span data-b="vidro2"></span>', tr('<span data-b="gap"></span> s de distância', '<span data-b="gap"></span> s distance'), tr('A <span data-b="vel"></span>', 'At <span data-b="vel"></span>')][k] : n}</span>`, on, [480, 540, 380][k], i); }).join('') + (pede.length === 1 ? mus : '');
  }
  const s = E.s; if (s.ok) { const P = POSTOS[s.i]; return az(icone('bolt', 72) + dois(tr(`${P.n} a ${P.km} km`, `${P.n}, ${P.km} km`), `${P.min} min, ${eur(custo(s.i, s.m))}`), 1, 760); }
  return POSTOS.map((P, i) => az((i === s.i ? icone('bolt', 66) : '') + dois(P.n, eur(custo(i, s.m))), i === s.i, 440)).join('');
}
function faixaR() {
  const D = dados(), chove = passo === 0 && [0, 0, 1, 2, 0][E.a.fase];
  const d = chove ? ['rain', chove > 1 ? tr('Chuva forte', 'Heavy rain') : tr('Chuva a 4 km', 'Rain in 4 km'), chove > 1 ? tr('Mais 12 km', '12 km more') : tr('8 °C lá fora', '8 °C outside')] : ['nav', 'Porto ' + eta(), D.falta + ' km'];
  return `<div class="dir">${icone(d[0], 84)}${dois(d[1], d[2])}</div>`;
}

/* ---- ecrã central ---- */
const XL = y => Math.round(y < 96 ? 114 - y * .6 : (y - 96) * .2186);
const laje = (y, h, x, w, on, t, a, extra = '') => `<${a ? `button data-a="${a}"` : 'div'} data-n="${a || ''}" class="laje${on ? ' on' : ''}" ${a && on !== null ? `aria-pressed="${!!on}"` : ''} style="left:${x + XL(y + h / 2)}px;top:${y}px;width:${w}px;height:${h}px;${extra}">${t}</${a ? 'button' : 'div'}>`;
const tt = (a, b) => `<span class="t"><span>${a}</span><small>${b}</small></span>`;
const BOLA = '<svg class="bola" aria-hidden="true" viewBox="0 0 100 100" stroke="none"><defs><radialGradient id="bo" cx=".35" cy=".25" r=".9"><stop offset="0" stop-color="#d8ebff"/><stop offset=".45" stop-color="#2f7bff"/><stop offset="1" stop-color="#0a2a78"/></radialGradient></defs><circle cx="50" cy="50" r="46" fill="url(#bo)"/><path d="M8 66q42 22 84 0-10 28-42 30T8 66z" fill="#ffd56b" opacity=".8"/><rect x="24" y="42" width="21" height="13" rx="6.500" fill="#fff"/><rect x="55" y="42" width="21" height="13" rx="6.500" fill="#fff"/></svg>';
let pingos = ''; { let s = 11; const r = () => (s = s * 16807 % 2147483647) / 2147483647; for (let i = 0; i < 120; i++) pingos += `M${960 + r() * 560 | 0} ${70 + r() * 240 | 0}l-7 24`; }
const mapa = () => { const y = E.a.dist ? 470 : 575, h = 63 * (y - 296) / 484 * 2 * .78 + 14; return `<svg aria-hidden="true" viewBox="0 0 1600 874" width="1600" height="874" stroke="none" style="position:absolute;inset:0"><defs><linearGradient id="g1" x2="0" y2="1"><stop stop-color="#3d5f92"/><stop offset="1" stop-color="#16243c"/></linearGradient><linearGradient id="g2" x2="0" y2="1"><stop stop-color="#41639a"/><stop offset="1" stop-color="#1a2941"/></linearGradient><linearGradient id="g3"><stop stop-color="#0a111d"/><stop offset="1" stop-color="#0a111d" stop-opacity="0"/></linearGradient></defs><path d="M900 0h700v320H900z" fill="url(#g1)"/><path d="M900 316Q1240 262 1600 316V874H900z" fill="#0d1728"/><path d="M1010 874L1224 296h32L1470 874z" fill="url(#g2)"/><path d="M${1240 - h * .55} ${y}h${h * 1.1}l70 ${690 - y}q-${35 + h * .55}-34-${140 + h * 1.1} 0z" fill="#2f7bff" opacity=".55"/><g fill="#0a1220" stroke="#dce9ff" stroke-width="3"><rect x="${1240 - h / 2}" y="${y - h * .72}" width="${h}" height="${h * .62}" rx="8"/></g><path d="M${1240 - h * .4} ${y - h * .4}h${h * .22}M${1240 + h * .18} ${y - h * .4}h${h * .22}" stroke="#ff5a4d" stroke-width="7"/>${E.a.fase === 2 || E.a.fase === 3 ? `<path d="${pingos}" stroke="#a5cdff" stroke-width="${E.a.fase === 3 ? 5 : 2.5}" opacity="${E.a.fase === 3 ? .8 : .5}"/>` : ''}<path d="M1240 640l46 96-46-26-46 26z" fill="#fff"/><path d="M900 0h180v874H900z" fill="url(#g3)"/></svg>`; };
function ecra() {
  const P = dados(); let c = '', on = 'nav';
  if (noAr()) { on = 'music'; c = mapa() + `<h2>${passo === 0 && E.a.fase ? tr('A chuva passou', 'The rain has passed') : tr('Boa viagem', 'Have a good trip')}</h2>` + laje(190, 230, 126, 850, null, imagem('music', 110) + tt(musica(), E.a.toca ? lista() : tr('Em pausa', 'Paused')) + '<i class="prog" data-b="mprog"></i>') + [['prev', 'musica:-1', tr('Música anterior', 'Previous track')], [E.a.toca ? 'pause' : 'play', 'toca', E.a.toca ? tr('Pausa', 'Pause') : tr('Tocar', 'Play')], ['next', 'musica:1', tr('Música seguinte', 'Next track')]].map(([i, a, n], j) => laje(436, 150, 126 + j * 288, 274, null, imagem(i, 76), a, 'justify-content:center').replace('data-a', `aria-label="${n}" data-a`)).join(''); }
  if (passo === 0 && E.a.fase === 1 && !comVoz()) { const [i, n, d] = LINHAS()[0]; c = mapa() + `<h2>${E.a.defrost ? tr('A tratar do vidro', 'Clearing the glass') : tr('O vidro está a embaciar', 'The glass is fogging up')}</h2>` + laje(190, 230, 126, 850, E.a.defrost, imagem(i, 110) + `<span class="t grd"><span>${n}</span><small>${d}</small></span>` + (E.a.defrost ? '<span class="f">Anular</span>' : ''), 'atalho:defrost', E.a.defrost ? '' : '--laje:var(--vivo)') + laje(436, 150, 126, 850, null, imagem('music', 64) + tt(musica(), E.a.toca ? lista() : tr('Em pausa', 'Paused')) + `<span class="f">${E.a.toca ? tr('Pausa', 'Pause') : tr('Tocar', 'Play')}</span>`, 'toca'); }
  if (passo === 0 && pedidos().length > 1 && !comVoz()) c = mapa() + `<h2>${E.a.fase === 3 ? tr('Chuva forte, mais 12 km', 'Heavy rain, 12 km more') : tr('Chuva forte daqui a 4 km', 'Heavy rain in 4 km')}</h2>` + LINHAS().map(([i, n, d, k], j) => laje(190 + j * 164, 148, 126, 850, E.a[i], imagem(i, 64) + tt(n, d) + `<span class="f">${E.a[i] ? tr('Anular', 'Undo') : k}</span>`, 'atalho:' + i)).join('');
  if (comVoz()) {
    on = 'home'; const p = E.p, V = E.v, bola = V.ouve ? BOLA.replace('"bola"', '"bola ouve"') : BOLA, topo = t => `<p class="frase">${t}</p>`;
    if (p.fase === 'agir') c = bola + topo(V.ouve ? V.texto ? esc(curto(V.texto, tr(100, 115))) : tr('Diz sim ou não.', 'Say yes or no.') : esc(curto(p.frase, tr(100, 115)))) + ACOES().map(([i, n, d, b, prog, q], j) => laje(206 + j * 160, 146, 126, 1290, chama() === q, imagem(i, 60) + tt(n, d) + bts(b) + (prog ? '<i class="prog" data-b="prog"></i>' : ''))).join('');
    else if (V.ouve) c = bola + topo(tr('<b>A ouvir</b><br>Eu percebo quando acabas.', '<b>Listening</b><br>I can tell when you’re done.')) + `<p class="fala">${V.texto ? esc(curto(V.texto, 170)) : ''}</p>`;
    else if (V.resp) c = bola + topo(V.texto ? `“${esc(curto(V.texto, 90))}”` : tr('Sem som no microfone.', 'No sound from the mic.')) + `<p class="fala">${esc(V.resp)}</p>`;
    else c = bola + topo(tr(`<b>Chegas às ${eta()} e combinaste às ${CEDO}</b><br>Diz o que precisas, por exemplo:`, `<b>You arrive at ${eta()} but said ${CEDO}</b><br>Say what you need, for example:`)) + laje(280, 230, 126, 1290, null, `<span class="t" style="font-weight:400;line-height:1.2">“${FRASE}”</span>`) + laje(560, 120, 126, 1290, 1, imagem('mic', 60) + tt(tr('Falar', 'Talk'), '').replace('<small></small>', '') + `<span class="f">${tr('Tecla do meio', 'Middle key')}</span>`, 'falar').replace('aria-pressed="true"', '');
  }
  if (passo === BAT && E.viu && !comVoz()) {
    const s = E.s;
    c = `<h2>${s.ok ? tr('Paragem marcada ', 'Stop booked ') + POSTOS[s.i].em : s.mexeu ? poupa() : tr(`Tens ${P.km} km e faltam ${P.falta}`, `You have ${P.km} km and need ${P.falta}`)}</h2>` + POSTOS.map((q, i) => laje(180, 230, 126 + i * 436, 420, i === s.i, `<span class="t" style="gap:16px"><span style="display:flex;justify-content:space-between;align-items:baseline">${q.n}<small>${q.km} km</small></span><span class="preco">${eur(custo(i, s.m))}</span><small>${q.min} min, Porto ${q.eta}</small></span>`, 'posto:' + i, s.ok && i !== s.i ? 'opacity:.4;pointer-events:none' : '')).join('')
      + PAGAR.map((n, i) => laje(436 + i * 88, 78, 126, 860, i === s.m, `<span class="t" style="font-size:42px">${n}</span><span class="f">${eur(POSTOS[s.i].p[i])}/kWh</span><span class="t" style="font-size:42px;flex:none">${eur(custo(s.i, i))}</span>`, 'pagar:' + i)).join('')
      + `<div style="position:absolute;left:1126px;top:446px;width:330px;text-align:center;font-size:40px;line-height:1.2;color:var(--suave)">${KWH} kWh, ${tr('chegas<br>com 29 %', 'arrive<br>with 29%')}</div><button class="bt sim" data-a="parar" style="position:absolute;left:1136px;top:570px;width:320px;height:110px">${s.ok ? tr('Mudar', 'Change') : tr('Parar aqui', 'Stop here')}</button>`;
  }
  return `${c}<div class="topo"><span>${P.fora} °C</span><b>${P.hora}</b></div><div class="fundo"><span data-b="tempE"></span>${['music', 'nav', 'phone', 'home', 'car'].map(i => imagem(i, 44, i === on ? 1 : .55)).join('')}<span data-b="tempE"></span></div>`;
}

/* ---- versão de leitura, para telemóvel e tablet ---- */
function painel() {
  const L = (on, t, a, k = '') => `<${a ? `button data-a="${a}" aria-pressed="${!!on}"` : 'div'} data-n="${a || ''}" class="laje${on ? ' on' : ''} ${k}">${t}</${a ? 'button' : 'div'}>`;
  const mus = L(0, icone('music') + tt(musica(), E.a.toca ? lista() : tr('Em pausa', 'Paused')) + `<span class="bts">${[['musica:-1', 'prev', tr('Música anterior', 'Previous track')], ['toca', E.a.toca ? 'pause' : 'play', E.a.toca ? tr('Pausa', 'Pause') : tr('Tocar', 'Play')], ['musica:1', 'next', tr('Música seguinte', 'Next track')]].map(([a, i, n]) => `<button class="bt" data-a="${a}" aria-label="${n}">${icone(i)}</button>`).join('')}</span>`, '', 'mus').replace('data-n=""', 'data-n="musica"');
  if (noAr()) return mus;
  if (comVoz()) {
    const p = E.p, V = E.v, falar = t => `<button class="bt sim grande" data-a="falar">${t}</button>`;
    if (p.fase === 'agir') return `<p class="frase">${V.ouve ? esc(V.texto) || tr('Diz sim ou não.', 'Say yes or no.') : esc(p.frase)}</p>` + ACOES().map(([i, n, d, b, prog, q]) => L(chama() === q, icone(i) + tt(n, d) + (b ? `<span class="bts">${bts(b)}</span>` : '') + (prog ? '<i class="prog" data-b="prog"></i>' : ''), '', b ? 'cheia' : '')).join('') + (p.fez && !resolvido() ? falar(V.ouve ? tr('Parar de ouvir', 'Stop listening') : naPergunta() ? tr('Responder por voz', 'Answer by voice') : tr('Falar', 'Talk')) : '');
    if (V.ouve) return `<p class="frase">${V.texto ? esc(V.texto) : tr('Diz o que precisas.', 'Say what you need.')}</p>` + falar(tr('Parar de ouvir', 'Stop listening'));
    if (V.resp) return `<p class="frase">${esc(V.resp)}</p>`;
    return `<p class="frase">“${FRASE}”</p>` + falar(tr('Falar', 'Talk'));
  }
  if (passo === 0) return LINHAS().filter(l => pedidos().includes(l[0])).map(([i, n, d]) => L(E.a[i], icone(i) + tt(n, d) + (E.a[i] ? '<span class="f">Anular</span>' : ''), 'atalho:' + i, E.a[i] ? '' : 'pede')).join('') + (pedidos().length > 1 ? '' : mus);
  const s = E.s; return `<h2>${s.ok ? tr('Paragem marcada ', 'Stop booked ') + POSTOS[s.i].em : s.mexeu ? poupa() : tr('Onde queres carregar?', 'Where do you want to charge?')}</h2>` + POSTOS.map((q, i) => s.ok && i !== s.i ? '' : L(i === s.i, tt(`${q.n}, ${q.km} km`, tr(`${q.min} min parado, Porto às ${q.eta}`, `${q.min} min stop, Porto at ${q.eta}`)) + `<span class="t preco" style="flex:none">${eur(custo(i, s.m))}</span>`, 'posto:' + i)).join('')
    + `<p class="sub">${tr('Como pagar', 'Paying for')} ${KWH} kWh ${POSTOS[s.i].em}</p>` + PAGAR.map((n, i) => L(i === s.m, `<span class="t">${n}</span><span class="f">${eur(custo(s.i, i))}</span>`, 'pagar:' + i, 'mini')).join('') + `<button class="bt sim grande" data-a="parar" style="margin-top:8px">${s.ok ? tr('Mudar paragem', 'Change stop') : tr('Parar ', 'Stop ') + POSTOS[s.i].em}</button>`;
}

/* ---- desenhar só o que mudou ---- */
const antes = {};
function por(id, html) {
  if (antes[id] === html) return; antes[id] = html; const el = $(id), at = document.activeElement, a = el.contains(at) && [...el.querySelectorAll('button')].indexOf(at);
  el.innerHTML = html; if (a !== false && a >= 0) { const l = el.querySelectorAll('button'); (l[Math.min(a, l.length - 1)] || el).focus?.({ preventScroll: true }); }
}
const sit = () => passo ? passo + 2 : [0, 1, 2, 2, 0][E.a.fase];
const foco = () => requestAnimationFrame(() => document.querySelector('#passos [aria-current]')?.focus?.({ preventScroll: true }));
function desenha() {
  const P = dados(), k = teclas();
  por('fl', `<div class="az"><span class="sinal">120</span></div><div class="vel"><span data-b="vel"></span><small>km/h</small></div><div class="az">${dois(pct(P.bat), passo === BAT && E.viu && !E.s.ok ? `<b class="falta">${P.km} km</b>` : P.km + ' km')}</div>`);
  por('fc', faixaC()); por('fr', faixaR()); por('ecra', ecra());
  por('td', k.map(([i, a, n, luz, on, pede], j) => `<button data-n="${i === 'play' ? 'pause' : i}" class="tecla${!luz ? '' : deMusica(a) ? ' luz0' : ' luz1'}${luz && pede && !on ? ' pede' : ''}${on ? ' on' : ''}" data-a="${a}" aria-label="${n}" title="${n}" ${luz ? '' : 'disabled'} ${on === undefined ? '' : `aria-pressed="${!!on}"`} style="left:${30 + j * 44}px;top:${28 + j * 200}px">${icone(i, 130)}</button>`).join(''));
  por('titulo', titulo()); por('dica', dica());
  por('passos', SITUACOES.map((n, i) => `<button data-a="ir:${i}" ${i === sit() ? 'aria-current="step"' : ''}>${n}</button>`).join(''));
  const c = acao(); por('acao', c ? `<button class="pri" data-a="${c[0]}">${c[1]}</button>` : '');
  por('vistas', [['tudo', tr('Tudo', 'All')], ['volante', tr('Volante', 'Wheel')], ['ecra', tr('Ecrã', 'Screen')]].map(([v, n]) => `<button data-a="vista:${v}" aria-pressed="${v === vista}">${n}</button>`).join(''));
  $('escreve').hidden = !E.v.escreve; $('dica').hidden = E.v.escreve;
  por('topo', `<button data-a="falar" class="${E.v.ouve ? 'on' : ''}" aria-pressed="${E.v.ouve}">${icone('mic', 24)}<span>${E.v.ouve ? tr('A ouvir', 'Listening') : tr('Falar', 'Talk')}</span></button><button data-a="som" aria-label="${som.mudo() ? tr('Ligar o som', 'Turn sound on') : tr('Desligar o som', 'Turn sound off')}" title="${som.mudo() ? tr('Ligar o som', 'Turn sound on') : tr('Desligar o som', 'Turn sound off')}">${icone(som.mudo() ? 'mudo' : 'vol', 24)}</button>`);
  if (!grande.matches) por('painel', painel());
  // fora do computador, o painel é a versão acessível; dentro do carro continua a dar para tocar
  $('ecra').ariaHidden = $('td').ariaHidden = grande.matches ? null : 'true';
  for (const b of document.querySelectorAll('#cena button')) b.tabIndex = grande.matches ? 0 : -1;
  surge();
  liga(); ouve(k);
}
// o som acompanha: a música que está escolhida e um toque quando as teclas mudam sozinhas
let tocava = '', pediam = [];
function ouve(k) {
  if (!ligado) return; const q = E.a.musica + ':' + E.a.toca; if (q !== tocava) { tocava = q; som.musica(E.a.musica - 1, E.a.toca); }
  const l = k.filter(t => t[3] && t[5]).map(t => t[0]); if (l.some(i => !pediam.includes(i)) && E.p.fase !== 'agir' && !(passo === BAT && E.s.mexeu)) som.efeito('aviso'); pediam = l;
}
// o que acabou de aparecer chama a atenção uma vez
const havia = {};
function surge() {
  for (const id of ['td', 'fc', 'ecra', 'painel']) {
    const l = [...$(id).querySelectorAll('[data-n]')].filter(e => e.dataset.n), ja = havia[id];
    if (ja && !calmo.matches) for (const e of l) if (!ja.has(e.dataset.n)) e.animate([{ opacity: 0, scale: .72 }, { opacity: 1, scale: 1.06, offset: .6 }, { opacity: 1, scale: 1 }], { duration: 620, easing: 'cubic-bezier(.2,.8,.3,1)' });
    havia[id] = new Set(l.map(e => e.dataset.n));
  }
}
// valores vivos dentro dos textos
let vivos = [];
function liga() {
  vivos = [...document.querySelectorAll('[data-b]')]; valores();
}
const val = {
  vel: () => nf(m.vel), gap: () => nf(m.gap, 1), temp: () => nf(m.temp), tempE: () => nf(Math.round(m.temp * 2) / 2, 1) + '°',
  vidro: () => m.fog > .06 ? tr('A limpar o vidro', 'Clearing the glass') : tr('Vidro limpo', 'Glass clear'), vidro2: () => m.fog > .06 ? tr('A desembaciar', 'Demisting') : tr('Vidro limpo', 'Glass clear'), falta: () => Math.max(1, Math.ceil(AVISO - E.p.c))
};
function valores() {
  for (const el of vivos) { const b = el.dataset.b; if (b === 'prog' || b === 'mprog') { el.style.transform = `skewX(12deg) scaleX(${b === 'prog' ? Math.min(1, E.p.c / AVISO) : som.progresso()})`; continue; } const t = String(val[b]()); if (el.textContent !== t) el.textContent = t; }
}

/* ---- luz do dia: três imagens do mesmo interior ---- */
const LUZ = [...document.querySelectorAll('.luz')]; let luzV = 0, corre = 0;
function carrega(i) { const g = LUZ[i]; if (!g.getAttribute('src')) g.src = `img/c${i + 1}.webp`; return g.decode().catch(() => {}); }
async function trocaLuz() {
  const n = passo, id = ++corre; await carrega(n); if (id !== corre) return; luzV = n; if (n < 2) carrega(n + 1);
  LUZ.forEach((g, i) => { g.style.zIndex = i === n ? 1 : 0; });
  if (LUZ[n].style.opacity === '1' || n === 0 && !LUZ[0].style.opacity) { LUZ.forEach((g, i) => { if (i !== n) g.style.opacity = 0; }); LUZ[n].style.opacity = 1; return; }
  const a = LUZ[n].animate([{ opacity: 0 }, { opacity: 1 }], { duration: calmo.matches ? 1 : 900, easing: 'ease-in-out' }); LUZ[n].style.opacity = 1;
  await a.finished.catch(() => {}); if (id === corre) LUZ.forEach((g, i) => { if (i !== n) g.style.opacity = 0; });
}

/* ---- câmara ---- */
const CX = { tudo: [470, 236, 2190, 1262], baixo: [500, 252, 2190, 1238], volante: [480, 480, 1830, 1235], ecra: [1105, 480, 1860, 1080], pequeno: [470, 130, 1885, 1262] };
function alvo(w, h) {
  const [a, b, c, d] = CX[!grande.matches ? (w / h > 1.45 ? 'tudo' : 'pequeno') : vista === 'tudo' && h < 700 ? 'baixo' : vista], k = Math.min(w / (c - a), h / (d - b)), K = Math.max(k, w / 2400, h / 1500), W = w / K, H = h / K;
  return { x: Math.max(0, Math.min(2400 - W, (a + c - W) / 2)), y: Math.max(0, Math.min(1500 - H, (b + d - H) / 2)), w: W, h: H };
}
encaixa($('ecra'), 1600, 874, cantos(sup.ecra, 0, 0, 1, 1), 0, false);
for (const [id, x, w, g] of [['fl', 1040, 1000, -4.13], ['fc', 2392, 1560, 2.91], ['fr', 3560, 560, 9]]) encaixa($(id), w, 232, cantos(sup.faixa, (x - w / 2) / 4400, 0, (x + w / 2) / 4400, 1), g);
encaixa($('td'), 420, 640, cantos(sup.tecla(1), 0, 0, 1, 1)); encaixa($('te'), 420, 640, cantos(sup.tecla(-1), 0, 0, 1, 1));
$('te').innerHTML = ['plus', 'dist', 'minus'].map((i, k) => `<span class="tecla" style="right:${30 + k * 44}px;top:${28 + k * 200}px;color:#c3cfdf;pointer-events:none">${icone(i, k === 1 ? 120 : 84)}</span>`).join('');
document.head.insertAdjacentHTML('beforeend', '<style>#te .tecla::before{display:none}#cena>div{z-index:2}</style>');

/* ---- tempo ---- */
const pinta = estrada($('estrada')), carro = $('carro'), cena = $('cena'); let ant = 0;
const vai = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-dt * k)), passoA = (a, b, d) => a < b ? Math.min(b, a + d) : Math.max(b, a - d);
function quadro(agora) {
  const dt = Math.min(.1, (agora - ant) / 1000 || 0); ant = agora; const a = E.a, p = E.p, v = E.v, c = calmo.matches, td = ligado ? dt : 0; // parado até entrares
  m.vel = passoA(m.vel, a.speed ? 100 : VEL[passo], dt * 4.5);
  if (passo === 0) {
    m.gap = passoA(m.gap, a.dist ? 2.2 : 1.4, dt * .28);
    a.t += td; const nevoa = a.fase === 4 || a.defrost ? 0 : a.fase === 3 ? 1 : a.fase || a.t > 2.5 ? .62 : 0;
    m.fog = passoA(m.fog, nevoa, dt * (nevoa ? .14 : .26)); m.rain = passoA(m.rain, a.fase === 3 ? 1 : 0, dt * .5);
    if (!a.fase && m.fog > .36) { ACAO.fase(1); desenha(); } // o carro dá pelo vidro e só então muda a tecla
    if (a.fase === 1 && a.defrost && m.fog < .01 && a.t > 5) { ACAO.fase(2); desenha(); }
  } else { m.gap = vai(m.gap, a.dist ? 2.2 : 2, 2, dt); m.fog = passoA(m.fog, 0, dt * 2); m.rain = passoA(m.rain, 0, dt * 2); }
  m.lead = vai(m.lead, m.vel / 3.6 * m.gap, 3, dt); m.act = vai(m.act, passo === 0 && a.dist ? 1 : 0, 3, dt);
  if (passo && !E.viu && (m.esp += td) > 2.4) { E.viu = true; desenha(); }
  const fala = som.falando();
  if (v.resp && !fala && (v.t += dt) > 3) { v.resp = ''; desenha(); }
  if (p.fase === 'agir') {
    if (!p.fez) { if ((p.t += dt) >= 0) fez(); }
    else if (p.msg === 'conta' && !fala && !v.ouve && (p.c += dt) >= AVISO) { p.msg = 'enviada'; som.efeito('envia'); desenha(); }
    else if (tratado() && passo !== VOZ && !fala && !v.ouve && (p.fim += dt) > 3.5) { E.p = inicio().p; desenha(); }
  }
  m.temp = passoA(m.temp, E.temp, dt * 2);
  som.ambiente({ vel: m.vel, chuva: m.rain, orvalho: passo ? 0 : [.45, .5, .7, 1, .25][a.fase], ar: !passo && a.defrost ? m.fog > .06 ? 1 : .35 : 0, ouvir: v.ouve });
  m.w = m.w.map((v, i) => vai(v, i === luzV ? 1 : 0, 5, dt)); m.t += c ? 0 : dt; m.z += c ? 0 : m.vel / 3.6 * dt;
  const w = carro.clientWidth, h = carro.clientHeight, A = alvo(w, h);
  if (!V.w || c || Math.abs(V.r - w / h) > .001) Object.assign(V, A); else for (const k of 'xywh') V[k] = vai(V[k], A[k], 5, dt); V.r = w / h;
  const K = w / V.w; cena.style.transform = `scale(${K}) translate(${-V.x}px,${-V.y}px)`;
  valores(); pinta?.(V, w, h, m); requestAnimationFrame(quadro);
}
grande.addEventListener('change', desenha);
som.quandoAcaba(() => { ACAO.musica(1); desenha(); });
function entrar(comSom) { som.liga(comSom); ligado = true; som.efeito('ligar'); $('entrada').classList.add('sai'); $('dentro').inert = false; setTimeout(() => { $('entrada').hidden = true; }, 900); desenha(); foco(); }
$('entrar').onclick = () => entrar(true); $('calado').onclick = () => entrar(false); $('entrar').focus();
LUZ[0].style.opacity = 1; carrega(1); desenha(); prepara().then(() => { antes.ecra = ''; desenha(); }); requestAnimationFrame(quadro);
