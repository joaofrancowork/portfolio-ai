// A língua vem no endereço: ?lang=en abre a demo em inglês. Sem isso, fica em português.
export const en = /^en\b/i.test(new URLSearchParams(location.search).get('lang') || '');
export const tr = (pt, eng) => (en ? eng : pt);
