// Tudo o que se ouve: música, estrada, chuva, ar, teclas e a voz do carro.
import { tr } from './lingua.js';
export const FAIXAS = ['Linha de Costa', 'Ponte ao Fim do Dia', 'Noite na A1', 'Maresia'];
let c, saida, gMus, filMus, gMundo, gFx, eco, el, amb = {}, faixa = -1, querTocar = true, calada = false, aFalar = 0, vol = 1, aoFim = () => {}, medidor;
const blobs = {}, alvo = (p, v, t = .12) => p.setTargetAtTime(v, c.currentTime, t);
const guarda = i => blobs[i] ??= fetch(`musica/${i + 1}.mp3`).then(r => { if (!r.ok) throw 0; return r.blob(); }).then(b => URL.createObjectURL(b)).catch(() => { delete blobs[i]; return ''; });
guarda(0);

function ruido(seg, castanho) {
  const b = c.createBuffer(2, seg * c.sampleRate, c.sampleRate);
  for (let k = 0; k < 2; k++) { const d = b.getChannelData(k); let u = 0; for (let i = 0; i < d.length; i++) { const w = Math.random() * 2 - 1; if (castanho) { u = (u + .02 * w) / 1.02; d[i] = u * 3.5; } else d[i] = w * .5; } const n = c.sampleRate * .05 | 0; for (let i = 0; i < n; i++) d[d.length - n + i] = d[d.length - n + i] * (1 - i / n) + d[i] * (i / n); }
  return b;
}
function gotas(seg) { // chuva no vidro e no tejadilho
  const b = c.createBuffer(2, seg * c.sampleRate, c.sampleRate), s = c.sampleRate;
  for (let k = 0; k < 2; k++) {
    const d = b.getChannelData(k); let u = 0; for (let i = 0; i < d.length; i++) { u += .35 * ((Math.random() * 2 - 1) - u); d[i] = u * .09; }
    for (let g = 0; g < seg * 110; g++) { const a = Math.random() ** 4 * .8 + .03, f = 380 + Math.random() ** 2 * 2600, dec = s * (.003 + Math.random() * .010), t = Math.random() * d.length | 0; for (let i = 0; i < dec * 5; i++) d[(t + i) % d.length] += a * Math.exp(-i / dec) * (Math.sin(6.283 * f * i / s) * .7 + (Math.random() - .5) * .6); }
  }
  return b;
}
function camada(buf, tipo, f, q = .7) {
  const s = c.createBufferSource(), fl = c.createBiquadFilter(), g = c.createGain(); s.buffer = buf; s.loop = true; fl.type = tipo; fl.frequency.value = f; fl.Q.value = q; g.gain.value = 0; s.connect(fl).connect(g).connect(gMundo); s.start(0, Math.random() * buf.duration); return { g: g.gain, f: fl.frequency };
}
export function liga(comSom) { // só pode começar depois de um toque
  if (c) return; c = new (self.AudioContext || self.webkitAudioContext)(); calada = !comSom;
  try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch {}
  saida = c.createGain(); saida.gain.value = calada ? 0 : 1; const lim = c.createDynamicsCompressor(); lim.threshold.value = -8; lim.ratio.value = 8; lim.attack.value = .004; medidor = c.createAnalyser(); medidor.fftSize = 2048; saida.connect(lim).connect(medidor).connect(c.destination);
  gMus = c.createGain(); gMus.gain.value = 0; filMus = c.createBiquadFilter(); filMus.type = 'lowpass'; filMus.frequency.value = 18000; gMus.connect(filMus).connect(saida);
  gMundo = c.createGain(); gMundo.gain.value = 0; gMundo.connect(saida); alvo(gMundo.gain, 1, .8);
  gFx = c.createGain(); gFx.gain.value = .9; gFx.connect(saida);
  const ir = c.createBuffer(2, c.sampleRate * 1.3, c.sampleRate); for (let k = 0; k < 2; k++) { const d = ir.getChannelData(k); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / c.sampleRate * 5); }
  eco = c.createConvolver(); eco.buffer = ir; const ge = c.createGain(); ge.gain.value = .16; gFx.connect(eco).connect(ge).connect(saida);
  const cast = ruido(6, true), br = ruido(4), chuva = gotas(6);
  amb = { rola: camada(cast, 'lowpass', 260), pneu: camada(br, 'bandpass', 760, .6), molha: camada(br, 'highpass', 2600), chuva: camada(chuva, 'lowpass', 6500), ar: camada(br, 'bandpass', 430, .5) };
  amb.motor = [1, 1.504].map(k => { const o = c.createOscillator(), g = c.createGain(); o.frequency.value = 200 * k; g.gain.value = 0; o.connect(g).connect(gMundo); o.start(); return { o: o.frequency, g: g.gain, k }; });
  el = new Audio(); el.preload = 'auto'; el.onended = () => { if (el.duration > 1) aoFim(); }; c.createMediaElementSource(el).connect(gMus);
  // toca já dentro do gesto, para o iPhone deixar tocar depois
  el.src = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA='; el.play().catch(() => {}); c.resume();
  document.addEventListener('visibilitychange', () => { if (document.hidden) { el.pause(); c.suspend(); self.speechSynthesis?.cancel(); } else c.resume().then(() => { if (querTocar && faixa >= 0) el.play().catch(() => {}); }); });
}
export const mudo = () => calada, ligado = () => !!c;
export function silencio(v) { calada = v; if (c) { alvo(saida.gain, v ? 0 : 1, .06); if (v) self.speechSynthesis?.cancel(); } }
export const quandoAcaba = f => { aoFim = f; };
export async function musica(i, toca) {
  querTocar = toca; if (!c) return;
  if (i !== faixa) { faixa = i; alvo(gMus.gain, 0, .05); const u = await guarda(i); if (faixa !== i) return; if (u) { el.src = u; el.currentTime = 0; } guarda((i + 1) % FAIXAS.length); }
  if (querTocar) { el.play().catch(() => {}); alvo(gMus.gain, nivelMus(), .25); } else { alvo(gMus.gain, 0, .07); setTimeout(() => { if (!querTocar) el.pause(); }, 260); }
}
export const progresso = () => el && el.duration > 1 ? el.currentTime / el.duration : 0;
export function volume(d) { vol = Math.max(.25, Math.min(1.6, vol + d * .3)); return Math.round(vol / 1.6 * 100); }
let ouvir = false; const nivelMus = () => !querTocar ? 0 : vol * (ouvir ? .035 : aFalar ? .12 : .6);
let passa = 0;
export function ambiente(e) { // e: vel, chuva, orvalho, ar, ouvir
  ouvir = e.ouvir; if (!c || performance.now() - passa < 90) return; passa = performance.now();
  const v = e.vel / 120, b = ouvir ? .25 : aFalar ? .55 : 1;
  alvo(amb.rola.g, .17 * v ** 1.6 * b, .4); alvo(amb.rola.f, 130 + 150 * v, .4); alvo(amb.pneu.g, .011 * v ** 2 * b, .4); alvo(amb.pneu.f, 420 + 380 * v, .4);
  alvo(amb.molha.g, (.004 * e.orvalho + .030 * e.chuva) * v * b, .5); alvo(amb.chuva.g, (.07 * e.orvalho + .62 * e.chuva) * b, .5); alvo(amb.ar.g, .13 * e.ar * b, .35);
  for (const o of amb.motor) { alvo(o.o, e.vel * 3.1 * o.k, .3); alvo(o.g, .0035 * b, .4); }
  alvo(gMus.gain, nivelMus(), ouvir || aFalar ? .10 : .35); alvo(filMus.frequency, aFalar || ouvir ? 1800 : 18000, .15);
}
function nota(f, t, d, g = .1, tipo = 'sine', f2) { const o = c.createOscillator(), a = c.createGain(), T = c.currentTime + t; o.type = tipo; o.frequency.setValueAtTime(f, T); if (f2) o.frequency.exponentialRampToValueAtTime(f2, T + d); a.gain.setValueAtTime(0, T); a.gain.linearRampToValueAtTime(g, T + .008); a.gain.exponentialRampToValueAtTime(.0001, T + d); o.connect(a).connect(gFx); o.start(T); o.stop(T + d + .05); }
const sino = (f, t, d, g) => { nota(f, t, d, g); nota(f * 2.002, t, d * .5, g * .28); nota(f * 3.01, t, d * .25, g * .10); };
function sopro(t, d, g, f1, f2) { const s = c.createBufferSource(), fl = c.createBiquadFilter(), a = c.createGain(), T = c.currentTime + t; s.buffer = sopro.b ??= ruido(1.5); fl.type = 'bandpass'; fl.Q.value = 1.1; fl.frequency.setValueAtTime(f1, T); fl.frequency.exponentialRampToValueAtTime(f2, T + d); a.gain.setValueAtTime(.0001, T); a.gain.exponentialRampToValueAtTime(g, T + d * .4); a.gain.exponentialRampToValueAtTime(.0001, T + d); s.connect(fl).connect(a).connect(gFx); s.start(T); s.stop(T + d + .05); }
const FX = {
  tecla() { sopro(0, .022, .30, 2600, 1500); nota(150, 0, .05, .16, 'sine', 85); },
  ligar() { [[196, 0], [293.7, .12], [440, .26], [587.3, .42]].forEach(([f, t]) => sino(f, t, 2.4 - t, .085)); sopro(0, 1.3, .07, 260, 2600); },
  aviso() { sino(659.3, 0, .9, .10); sino(880, .15, 1.2, .10); },
  ouvir() { nota(523.3, 0, .13, .10); nota(784, .085, .2, .10); }, calar() { nota(784, 0, .11, .07); nota(523.3, .08, .18, .07); },
  feito() { sino(587.3, 0, .5, .08); sino(740, .09, .55, .08); sino(880, .18, .9, .085); },
  envia() { sopro(0, .42, .20, 700, 4200); sino(988, .20, .6, .055); }, nao() { nota(392, 0, .16, .10); nota(294, .12, .28, .10); },
  raio() { nota(110, 0, .7, .13, 'sine', 330); nota(220, .05, .6, .03, 'sawtooth', 660); sino(880, .5, .9, .08); }
};
export function efeito(n) { if (c && !calada && c.state === 'running') FX[n](); }

/* a voz do carro: a melhor que o aparelho tiver na língua da demo */
const S = self.speechSynthesis; S?.getVoices();
const [LINGUA, PAIS, NOMES] = tr([/^pt/i, /pt.?PT/i, /joana|catarina|raquel|ines|fernanda/i], [/^en/i, /en.?GB/i, /daniel|kate|serena|stephanie|martha|arthur|sonia|libby|ryan/i]);
// o Mac traz vozes inglesas a brincar, que não servem para um carro
const BRINCAR = /albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|fred|junior|ralph|kathy|grandma|grandpa|rocko|eddy|flo|reed|sandy|shelley/i;
export function voz() {
  const l = S ? S.getVoices().filter(v => LINGUA.test(v.lang)) : [], pontos = v => (PAIS.test(v.lang) ? 10 : 0) + (/premium|natural|neural|online/i.test(v.name) ? 4 : /enhanced|melhorad|google/i.test(v.name) ? 3 : 0) + (NOMES.test(v.name) ? 1 : 0) - (BRINCAR.test(v.name) ? 20 : 0); return l.sort((a, b) => pontos(b) - pontos(a))[0];
}
export const falando = () => aFalar > 0;
export function fala(txt) {
  const v = voz(); if (!S || !c || calada || !v) return Promise.resolve(false); S.cancel(); aFalar++;
  return new Promise(r => { let feito = 0; const fim = () => { if (feito++) return; clearTimeout(t); aFalar--; r(true); }, t = setTimeout(() => { S.cancel(); fim(); }, 3000 + txt.length * 110), u = fala.u = new SpeechSynthesisUtterance(txt); u.voice = v; u.lang = v.lang; u.rate = 1.04; u.onend = u.onerror = fim; S.speak(u); });
}
export const calaVoz = () => S?.cancel();
export const nivel = () => { if (!c) return 0; const d = new Float32Array(2048); medidor.getFloatTimeDomainData(d); return Math.sqrt(d.reduce((a, x) => a + x * x, 0) / 2048); };
