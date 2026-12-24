// Desenhos do jardim: plantas, chão e céu

const C = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`,
  P = (p, c) => `<polygon points="${p}" fill="${c}"/>`;
const haste = (x, h, c = "#4a8c3a") => `<path d="M0 0Q${x / 2} ${-h / 2} ${x} ${-h}" stroke="${c}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
const tronco = `<path d="M-3 0L-2-13-9-22-6-23 0-17 1-25 4-24 3-14 9-21 11-19 3-10 4 0Z" fill="#8a5a45"/>`;
const copa = (a, b, c) => [[-12, -24, 10, a], [12, -23, 10, a], [-6, -33, 12, b], [8, -32, 11, b], [0, -25, 11, b], [-6, -37, 6, c], [7, -35, 5, c], [-13, -27, 4, c]].map(v => C(...v)).join("");
const florzinha = (x, y, p = "#fff", m = "#f7c542") => [0, 1, 2, 3, 4].map(a => C(x + 2.6 * Math.cos(a * 1.256), y + 2.6 * Math.sin(a * 1.256), 2, p)).join("") + C(x, y, 1.6, m);
const folha = (x, y, g, c) => `<g transform="translate(${x} ${y}) rotate(${g})"><path d="M0 0C-13-6-13-20 0-24C13-20 13-6 0 0Z" fill="${c}"/><path d="M0 0V-21M0-8L-7-12M0-8L7-12M0-15L-6-18M0-15L6-18" stroke="#d8f3e6" stroke-width="1" opacity=".6" fill="none"/></g>`;
const moita = () => C(-10, -8, 9, "#4c9a2f") + C(10, -8, 9, "#57a834") + C(0, -14, 12, "#6cbc3c") + C(-4, -19, 5, "#8fd156");
const TIPOS = [
  () => moita() + [[-10, -12], [2, -21], [10, -9]].map(([x, y]) => C(x, y, 4.5, "#d8364f") + C(x, y, 2.5, "#f26477") + C(x - .5, y - .5, 1, "#ffb3bd")).join(""),
  () => tronco + copa("#d97f9f", "#f0a3bd", "#fbd0dd") + florzinha(-8, -30, "#fff0f5", "#d97f9f") + florzinha(9, -26, "#fff0f5", "#d97f9f"),
  () => [[-10, 16], [1, 26], [11, 19]].map(([x, h]) => haste(x, h) + florzinha(x, -h)).join("") + haste(-14, 9) + haste(14, 8),
  () => [-12, -6, 0, 6, 12].map((x, i) => {
    const h = [18, 27, 32, 25, 17][i];
    return haste(x, h) + [0, 1, 2, 3, 4].map(k => C(x + (k % 2 ? 2 : -2), -h + k * 3.4, 2.6, k < 2 ? "#b9a3ee" : "#8d73d6")).join("")
  }).join(""),
  () => moita() + [[-11, -10], [-1, -20], [9, -13], [2, -8]].map(([x, y]) => florzinha(x, y)).join(""),
  () => P("-3,0 3,0 2,-10 -2,-10", "#8a5a45") + [[-7, 17], [-17, 13], [-27, 10]].map(([y, w]) => P(`${-w},${y} 0,${y - 17} 0,${y + 3}`, "#57a834") + P(`${w},${y} 0,${y - 17} 0,${y + 3}`, "#3f8a2c")).join(""),
  () => [[-4, 0, -52, "#2f7d6d"], [4, 0, 50, "#3b9683"], [-2, -6, -18, "#4fb29b"], [3, -8, 22, "#2f7d6d"], [0, -10, 0, "#63c4ab"]].map(([x, y, g, c]) => folha(x, y, g, c)).join("")];
const NT = TIPOS.length;
function planta(x, y, e, tipo, ouro) {
  let h = `<ellipse rx="17" ry="6" fill="#2f5d1a" opacity=".22"/>`;
  if (e == 0) h += P("-12,0 -5,-7 6,-7 12,0 0,4", "#8a5f35") + C(0, -7, 3, "#f2c14e");
  else if (e == 1) h += haste(0, 11) + folha(0, -9, -55, "#7cc944").replace("<g ", '<g ') + folha(0, -9, 55, "#5cab34");
  else h += `<g transform="scale(${e == 2 ? .65 : 1})">${TIPOS[tipo]()}</g>`;
  if (ouro) h += P("17,-42 19,-36 25,-34 19,-32 17,-26 15,-32 9,-34 15,-36", "#ffd23f");
  return `<g transform="translate(${x} ${y})">${h}</g>`
}
const DECO = [["Cogumelos", 10, 0, 0, () => P("-8,0 -3,0 -4,-9 -7,-9", "#f3e3c3") + `<path d="M-16-8Q-15-21-5-21T5-8Z" fill="#8d5cc4"/>` + C(-9, -14, 2, "#f3e3c3") + P("6,0 10,0 9,-6 7,-6", "#f3e3c3") + `<path d="M1-5Q2-13 8-13T15-5Z" fill="#a97bd8"/>`],
["Lanterna", 10, 0, 0, () => P("-8,0 8,0 5,-5 -5,-5", "#9aa0a8") + P("-3,-5 3,-5 3,-16 -3,-16", "#b4b9c0") + P("-8,-16 8,-16 6,-19 -6,-19", "#9aa0a8") + P("-6,-19 6,-19 6,-28 -6,-28", "#c9ced4") + P("-3,-21 3,-21 3,-26 -3,-26", "#ffd96b") + P("-11,-28 0,-36 11,-28", "#868c95")],
["Cristal", 20, 0, 0, () => P("-12,0 -10,-18 -5,-22 -3,0", "#8a62d0") + P("-4,0 -3,-27 1,-33 6,-26 6,0", "#a884ea") + P("1,-33 6,-26 6,0 1,0", "#c9b0f7") + P("7,0 9,-14 13,-17 15,0", "#7a52bd")],
["Banco", 30, 0, 0, () => P("-16,-10 16,-10 16,-6 -16,-6", "#c98f5a") + P("-16,-21 16,-21 16,-15 -16,-15", "#a9704a") + P("-13,-6 -10,-6 -10,2 -13,2", "#6f4a30") + P("10,-6 13,-6 13,2 10,2", "#6f4a30")],
["Fonte", 40, 0, 0, () => `<ellipse cy="-4" rx="20" ry="9" fill="#b9bfc8"/><ellipse cy="-6" rx="15" ry="6" fill="#5cc4e6"/>` + P("-3,-6 3,-6 2,-22 -2,-22", "#c9ced4") + `<ellipse cy="-22" rx="8" ry="3" fill="#b9bfc8"/>` + C(0, -27, 3, "#a9e4f7") + C(-7, -17, 1.6, "#a9e4f7") + C(7, -16, 1.6, "#a9e4f7")],
["Cerquinha", 15, 0, 0, () => [-16, -5, 6, 17].map(x => P(`${x - 3},0 ${x - 3},-14 ${x},-18 ${x + 3},-14 ${x + 3},0`, "#f7ead6")).join("") + P("-21,-10 22,-10 22,-6 -21,-6", "#d9b98f")],
["Varal de luzes", 35, 0, 0, () => P("-20,0 -18,0 -18,-30 -20,-30", "#8a5a45") + P("18,0 20,0 20,-30 18,-30", "#8a5a45") + `<path d="M-19-28Q0-12 19-28" stroke="#6b5a4a" fill="none"/>` + [[-10, -21], [-3, -19], [4, -19], [11, -22]].map(([x, y], i) => C(x, y + 2, 3, ["#ffd94d", "#f6a5c0", "#9fd8f5"][i % 3])).join(""), 2],
["Correio", 20, 0, 0, () => P("-2,0 -2,-16 2,-16 2,0", "#8a5a45") + `<path d="M-10-16v-8a10 8 0 0120 0v8z" fill="#e8738d"/>` + P("6,-24 6,-33 13,-30 6,-28", "#ffd94d")],
["Ponte", 50, 0, 0, () => `<ellipse cy="-1" rx="23" ry="9" fill="#5cc4e6"/><path d="M-22-2Q0-30 22-2L15-1Q0-18-15-1Z" fill="#d9614c"/><path d="M-18-9Q0-34 18-9M-12-13v-8M0-17v-9M12-13v-8" stroke="#b84a39" stroke-width="2.5" fill="none"/>`, 2]];
const TW = 33, TH = 19, centro = c => {
  const i = Math.floor(c / 5), j = c % 5;
  return [180 + (i - j) * TW, 40 + (i + j + 1) * TH]
};
const ORDEM = [12, 6, 18, 8, 16, 2, 22, 10, 14, 0, 24, 4, 20, 7, 17, 11, 13, 1, 23, 5, 19, 3, 21, 9, 15];
function chao() {
  const [, , c1, c2, fr, s1, s2] = TERRENOS[S.terreno] || TERRENOS[0];
  let h = P("15,135 180,230 180,276 15,181", s1) + P("345,135 180,230 180,276 345,181", s2);
  for (let k = 0; k < 18; k++) {
    const x = 26 + k * 18.3, y = 135 + (165 - Math.abs(x - 180)) * .576 + 22 + (k * 7 % 3) * 7;
    h += `<ellipse cx="${x}" cy="${y}" rx="${4 + k % 3 * 2}" ry="${3 + k % 2}" fill="#b0824a" opacity=".75"/>`
  }
  for (let c = 0; c < 25; c++) {
    const [x, y] = centro(c), par = (Math.floor(c / 5) + c % 5) % 2;
    h += P(`${x},${y - TH} ${x + TW},${y} ${x},${y + TH} ${x - TW},${y}`, par ? c1 : c2);
    if (c % 3 == 1) h += `<path d="M${x - 14} ${y + 3}l2-5 2 5M${x + 11} ${y - 4}l2-5 2 5" stroke="${fr}" stroke-width="1.4" fill="none"/>`
  }
  let p = "15,135 180,230 345,135";
  for (let k = 40; k >= 0; k--) {
    const x = 15 + k * 8.25;
    p += ` ${x},${135 + (165 - Math.abs(x - 180)) * .576 + [14, 7, 11, 5][k % 4]}`
  }
  return h + P(p, fr)
}
const nuvem = (y, dur, at, e) => `<g class="nuvem" style="animation-duration:${dur}s;animation-delay:-${at}s"><g transform="translate(0 ${y}) scale(${e})"><path d="M-24 8a11 11 0 012-21 15 15 0 0128-4 12 12 0 0119 9 9 9 0 01-3 16z" fill="#fff"/></g></g>`;
const ceu = noite => noite ? `<path d="M300 34a20 20 0 1022 30 17 17 0 01-22-30z" fill="#fbeeb0"/>` + [[30, 60], [64, 30], [110, 52], [150, 18], [214, 34], [258, 70], [340, 104], [22, 112], [238, 14]].map(([x, y], i) => `<circle class="estrela" style="animation-delay:${i * .4}s" cx="${x}" cy="${y}" r="${1.2 + i % 2}" fill="#fff"/>`).join("") : C(314, 58, 24, "#ffe9a0") + C(314, 58, 16, "#ffd24a");
const prontas = () => S.sementes.filter(p => p >= 75).length, nivel = () => 1 + Math.floor(prontas() / 3);
