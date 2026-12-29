// Encaixa elementos HTML nas superfícies do carro. A mesma câmara das imagens (2400 × 1500).
const CP = [-.16, 1.22, -1.30], CT = [-.16, .921, .17], TF = Math.tan(17.5 * Math.PI / 180);
const sub = (a, b) => a.map((v, i) => v - b[i]), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const uni = a => { const l = Math.hypot(...a); return a.map(v => v / l); };
const f = uni(sub(CT, CP)), r = uni(cross([0, 1, 0], f)), u = cross(f, r);
export function projeta(p) { const d = sub(p, CP), z = dot(d, f) * TF; return [1200 + 750 * dot(d, r) / z, 750 - 750 * dot(d, u) / z]; }
// inverso das rotações usadas na cena
const inv = (a, x, y) => { const c = Math.cos(a), s = Math.sin(a); return [c * x + s * y, -s * x + c * y]; };
const DH = [.245, .1338];
export const sup = {
  ecra(U, V) { let x = (U - .5) * 2 * DH[0], [y, z] = inv(.20, (.5 - V) * 2 * DH[1], -.0065);[x, z] = inv(-.03, x, z); return [x + .04, y + .822, z + .35]; },
  faixa(U, V) { const x = (U - .5) * 1.9, [y, z] = inv(.10, (.5 - V) * .1002, -.008); return [x, y + .988, z - .07 * x * x + .80]; },
  tecla(lado) { return (U, V) => { const X = (U - .5) * .0465 + .1065, [y, z] = inv(.30, (.5 - V) * .0709 + .0015, -.0085); return [(lado > 0 ? X : -((.5 - U) * .0465 + .1065)) - .39, y + .795, z + .05]; }; }
};
// homografia: retângulo w×h → quatro pontos (cima-esq, cima-dir, baixo-dir, baixo-esq)
// plano: sem perspetiva (paralelogramo mais próximo). Os traços dos ícones ficam nítidos e o erro é inferior a 3 px.
export function encaixa(el, w, h, q, graus = 0, plano = true) {
  if (plano) { const e = [0, 1].map(i => (q[0][i] - q[1][i] + q[2][i] - q[3][i]) / 4); q = q.map((p, i) => p.map((v, k) => i % 2 ? v + e[k] : v - e[k])); }
  const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = q, dx1 = x1 - x2, dx2 = x3 - x2, dy1 = y1 - y2, dy2 = y3 - y2, sx = x0 - x1 + x2 - x3, sy = y0 - y1 + y2 - y3;
  const D = dx1 * dy2 - dx2 * dy1, g = (sx * dy2 - dx2 * sy) / D, k = (dx1 * sy - sx * dy1) / D;
  const m = [(x1 - x0 + g * x1) / w, (y1 - y0 + g * y1) / w, 0, g / w, (x3 - x0 + k * x3) / h, (y3 - y0 + k * y3) / h, 0, k / h, 0, 0, 1, 0, x0, y0, 0, 1];
  el.style.width = w + 'px'; el.style.height = h + 'px';
  el.style.transform = `matrix3d(${m.map(v => +v.toFixed(9))})` + (graus ? ` translate(${w / 2}px,${h / 2}px) skewX(${graus}deg) translate(${-w / 2}px,${-h / 2}px)` : '');
}
export const cantos = (s, u0, v0, u1, v1) => [[u0, v0], [u1, v0], [u1, v1], [u0, v1]].map(([a, b]) => projeta(s(a, b)));
