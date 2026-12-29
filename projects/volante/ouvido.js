// O microfone. Usa o ditado da página do Claude quando existe e, fora dela, o reconhecimento de voz do browser.
import { tr } from './lingua.js';
const LINGUA = tr('pt-PT', 'en-GB');
const SR = self.SpeechRecognition || self.webkitSpeechRecognition;
let dit = null, semDit = false, semLingua = false, srMorto = !SR, s = null;
self.claude?.use?.('dictation').then(d => {
  dit = d; if (!d) return;
  d.onPartial(e => s?.dit && s.muda(s.certo, e.text)); d.onFinal(e => s?.dit && s.muda(s.certo + e.text, ''));
  d.onState(e => { if (!s?.dit) return; if (e.state === 'listening') s.abre(); if (e.state === 'idle' && s.aberto) s.acaba(); });
}, () => {});
export const podeOuvir = () => !!dit && !semDit || !srMorto;
export const semToque = () => !(dit && !semDit) && !srMorto; // o ditado só abre com um toque; o do browser pode reabrir sozinho
export const aOuvir = () => !!s;
export const para = () => s?.para();
export const larga = () => { const x = s; s = null; x?.para(); };
// parcial(texto) enquanto falas; fim(texto) quando te calas; erro(motivo) se não der para ouvir
export function ouve({ parcial, abriu, fim, erro, espera = 7000, pausa = 1500 }) {
  if (s) return s.para();
  const eu = s = { certo: '', talvez: '', aberto: false, dit: !!dit && !semDit };
  let t, dead; const texto = () => (eu.certo + ' ' + eu.talvez).replace(/\s+/g, ' ').trim(), sai = f => { if (s !== eu) return; clearTimeout(t); clearTimeout(dead); s = null; f(); };
  const conta = ms => { clearTimeout(t); t = setTimeout(eu_para, ms); }; function eu_para() { eu.para(); }
  eu.muda = (a, b) => { if (s !== eu) return; eu.certo = a; eu.talvez = b; if (texto()) { parcial(texto()); conta(pausa); } };
  eu.abre = () => { if (!eu.aberto) { eu.aberto = true; abriu?.(); conta(espera); } };
  eu.acaba = () => sai(() => fim(texto()));
  const falha = m => sai(() => { if (texto()) return fim(texto()); erro(m); });
  if (eu.dit) {
    eu.para = () => { clearTimeout(t); dead = setTimeout(eu.acaba, 2500); dit.stop().then(eu.acaba, eu.acaba); };
    dit.start(semLingua ? {} : { language: LINGUA }).then(eu.abre, e => { if (e?.code === 'not_granted' || e?.code === 'unavailable' && semLingua) semDit = true; if (e?.code === 'unavailable') semLingua = true; falha(e?.code || 'erro'); });
  } else if (!srMorto) {
    const r = new SR(); r.lang = LINGUA; r.interimResults = true; r.continuous = true; r.maxAlternatives = 1;
    r.onaudiostart = r.onstart = eu.abre; r.onend = () => eu.aberto || texto() ? eu.acaba() : falha('erro');
    r.onresult = e => { let a = '', b = ''; for (const x of e.results) x.isFinal ? a += ' ' + x[0].transcript : b += ' ' + x[0].transcript; eu.muda(a, b); };
    r.onerror = e => { if (['not-allowed', 'service-not-allowed', 'audio-capture', 'language-not-supported'].includes(e.error)) srMorto = e.error !== 'audio-capture'; if (e.error === 'no-speech' || e.error === 'aborted') return eu.acaba(); falha(e.error); };
    eu.para = () => { clearTimeout(t); dead = setTimeout(eu.acaba, 1500); try { r.stop(); } catch { eu.acaba(); } };
    try { r.start(); } catch { falha('erro'); }
  } else falha('sem');
}
