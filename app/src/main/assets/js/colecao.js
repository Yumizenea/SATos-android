// Decorações, espécies, terrenos e sementes

const R = (x, y, w, h, c, r = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`,
  E = (x, y, a, b, c) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}"/>`,
  F = (d, c) => `<path d="${d}" fill="${c}"/>`,
  L = (d, c, w = 2) => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
const olhos = (x, y, c = "#2b2530") => C(x - 3, y, 1.2, c) + C(x + 3, y, 1.2, c), OU = "#d9ad45", NG = "#2e2638";
const NOVAS = {
  gotico: [["Lápide", 15, () => F("M-11 0V-18a11 11 0 0122 0V0z", "#8f8a99") + L("M0-23v12M-5-19h10", "#56505f")],
  ["Candelabro", 30, () => L("M0 0V-22M-11-22q0 9 11 9t11-9", NG, 3) + [-11, 0, 11].map(x => R(x - 2, -30, 4, 8, "#f3ead8") + E(x, -33, 2, 3.5, "#ffb13d")).join("") + E(0, 0, 8, 3, NG)],
  ["Portão gótico", 60, () => L("M-18 0V-24Q-18-36 0-40Q18-36 18-24V0M-9 0V-31M0 0V-38M9 0V-31M-18-18H18", NG, 2.5)],
  ["Abóbora", 20, () => E(-7, -8, 8, 9, "#d96a1f") + E(7, -8, 8, 9, "#d96a1f") + E(0, -8, 8, 10, "#ef8327") + R(-2, -22, 4, 6, "#4f7a32") + P("-6,-11 -3,-7 -9,-7", NG) + P("6,-11 9,-7 3,-7", NG) + L("M-6-3q6 3 12 0", NG)],
  ["Caldeirão", 40, () => E(0, -10, 14, 11, NG) + E(0, -19, 13, 4, "#8fd06a") + C(-5, -26, 3, "#a9e27f") + C(4, -31, 2, "#a9e27f") + R(-10, -1, 4, 3, NG) + R(6, -1, 4, 3, NG)],
  ["Árvore seca", 25, () => L("M0 0V-22L-10-32M0-15L11-28M-5-27L-4-36M6-22L14-22", NG, 3)]],
  fofo: [["Bolo", 30, () => R(-14, -12, 28, 12, "#f7b6c8", 3) + R(-10, -22, 20, 10, "#fff1dc", 3) + L("M-10-19q3 4 5 0t5 0t5 0t5 0", "#e8738d") + C(0, -27, 4, "#d8364f")],
  ["Balão coração", 20, () => L("M0 0q-6-9 0-19", "#8a6d5a", 1) + F("M0-18C-20-30-8-48 0-36C8-48 20-30 0-18z", "#f2708f")],
  ["Morango gigante", 25, () => F("M0 0C-18-8-17-24 0-22C17-24 18-8 0 0z", "#e8455f") + [[-6, -14], [5, -15], [0, -9], [-3, -18], [7, -10]].map(v => C(...v, 1, "#ffe08a")).join("") + F("M-9-23l5 1 4-7 4 7 5-1-9 7z", "#57a834")],
  ["Laço gigante", 20, () => F("M0-14L-18-24V-4zM0-14L18-24V-4z", "#f59ab5") + C(0, -14, 4, "#e8738d") + L("M-2-11l-5 11M2-11l5 11", "#f59ab5", 3)]],
  rococo: [["Arco de rosas", 55, () => L("M-17 0V-22a17 17 0 0134 0V0", "#5a8a4a", 3) + [[-17, -8], [-17, -22], [-10, -36], [0, -39], [10, -36], [17, -22], [17, -8]].map(([x, y]) => C(x, y, 4, "#e8738d") + C(x, y, 1.6, "#ffc2cf")).join("")],
  ["Espelho dourado", 45, () => L("M-7 0L0-9L7 0", OU, 3) + E(0, -24, 13, 16, OU) + E(0, -24, 9, 12, "#cfeaf5") + L("M-4-30l5-4", "#fff") + C(0, -41, 3, OU)],
  ["Cadeira rococó", 40, () => E(0, -26, 9, 11, OU) + E(0, -26, 6, 8, "#f4b6c4") + R(-11, -15, 22, 7, "#f4b6c4", 3) + L("M-9-8q-3 5 1 8M9-8q3 5-1 8", OU, 2.5)],
  ["Vaso dourado", 35, () => F("M-7-3h14l-3-5c12-6 10-18 4-18h-16c-6 0-8 12 4 18z", OU) + R(-9, -3, 18, 3, OU) + C(-6, -30, 4, "#f59ab5") + C(1, -34, 4, "#fff0f5") + C(7, -29, 4, "#e8738d")],
  ["Gazebo", 80, () => R(-17, -3, 34, 4, "#e9dcc4") + [-14, -5, 5, 14].map(x => R(x - 1.5, -25, 3, 22, "#fff7ea")).join("") + F("M-20-25Q0-48 20-25z", "#d9a3b4") + C(0, -39, 3, OU)],
  ["Banho de pássaros", 35, () => E(0, 0, 11, 4, "#d8cfc0") + R(-3, -19, 6, 19, "#e9e1d3") + E(0, -20, 15, 5, "#d8cfc0") + E(0, -21, 11, 3, "#9fd8f5")]],
  vintage: [["Bicicleta", 45, () => L("M-11-7L-3-18H8L13-7M-11-7H1L-3-18M1-7L8-18M8-18l-1-6h5M-6-20h6", "#3f6f73") + [-12, 13].map(x => `<circle cx="${x}" cy="-7" r="8" fill="none" stroke="#5a3a2a" stroke-width="2"/>`).join("")],
  ["Mala antiga", 25, () => R(-16, -17, 32, 17, "#a9704a", 3) + L("M-6-17v-5h12v5", "#5a3a22", 2.5) + R(-10, -17, 3, 17, "#6f4a30") + R(7, -17, 3, 17, "#6f4a30") + C(0, -9, 4, "#f3e3c3")],
  ["Máquina de escrever", 45, () => R(-9, -28, 18, 14, "#fff7ea") + L("M-5-23H5M-5-19H3", "#8a8079", 1) + F("M-16 0L-12-16H12L16 0z", "#6f8f86") + [-8, -3, 2, 7].map(x => C(x, -6, 1.8, "#f3ead8")).join("")],
  ["Pilha de livros", 20, () => R(-14, -7, 28, 7, "#8f4a4a", 1) + R(-12, -14, 25, 7, "#4a6a6a", 1) + R(-13, -21, 24, 7, "#c29a55", 1) + L("M-9-4H10M-8-11H9", "#f3e3c3", 1)],
  ["Lampião antigo", 30, () => R(-2, -30, 4, 30, "#3b4a44") + R(-7, -2, 14, 3, "#3b4a44") + C(0, -35, 9, "#ffd96b55") + P("-6,-30 6,-30 8,-40 -8,-40", "#ffe29a") + P("-10,-40 10,-40 0,-46", "#3b4a44")]],
  minimalista: [["Pedras zen", 15, () => E(0, -5, 14, 6, "#9d9a94") + E(1, -14, 10, 5, "#b5b2ab") + E(0, -21, 6, 4, "#cbc8c1")],
  ["Cacto", 15, () => R(-4, -28, 8, 22, "#5f9e6e", 4) + L("M-4-14h-6v-8M4-18h6v-7", "#5f9e6e", 5) + P("-8,-8 8,-8 6,0 -6,0", "#d98b66")],
  ["Esfera de vidro", 30, () => E(0, -1, 9, 3, "#c9c4bb") + C(0, -15, 13, "#cfeaf599") + C(-4, -20, 3, "#ffffffaa")],
  ["Arco liso", 25, () => L("M-13 0V-20a13 13 0 0126 0V0", "#e4d3c1", 7)],
  ["Vaso liso", 15, () => R(-9, -16, 18, 16, "#efe9e0", 8) + L("M0-16V-32M0-24q-8-1-9-8M0-27q8-1 9-8", "#6b8f5e")]],
  estacoes: [["Boneco de neve", 30, () => C(0, -9, 11, "#fff") + C(0, -25, 8, "#fff") + olhos(0, -27) + P("0,-24 9,-22 0,-21", "#ef8327") + R(-8, -34, 16, 3, NG) + R(-5, -42, 10, 9, NG) + L("M-7-18q7 4 14 0", "#d8364f", 3)],
  ["Pinheiro de Natal", 35, () => R(-3, -8, 6, 8, "#8a5a45") + P("-16,-7 16,-7 0,-24", "#2f7a4a") + P("-13,-18 13,-18 0,-34", "#37915a") + P("-10,-28 10,-28 0,-41", "#2f7a4a") + [[-6, -13], [5, -21], [-2, -30]].map(v => C(...v, 2, "#ffd94d")).join("") + C(6, -11, 2, "#e8455f")],
  ["Guarda-sol", 30, () => L("M0 0V-30", "#8a5a45", 3) + F("M-20-28Q0-50 20-28z", "#f2708f") + F("M-8-28Q0-50 8-28z", "#fff1dc")],
  ["Fardo de outono", 20, () => R(-15, -17, 30, 17, "#e3b54f", 4) + L("M-8-17V0M8-17V0", "#a9772c") + E(10, -21, 6, 5, "#d96a1f")]]
};
DECO.forEach(d => d[6] = "fofo");
for (const [k, l] of Object.entries(NOVAS)) l.forEach(([n, p, f]) => DECO.push([n, p, 0, 0, f, 1, k]));
TIPOS.push(() => moita() + [[-10, -12], [2, -22], [10, -9]].map(([x, y]) => C(x, y, 5, "#2b2030") + C(x, y, 3, "#5a2a4a") + C(x - .5, y - .5, 1, "#a8557f")).join(""),
  () => [[-9, 18], [2, 28], [11, 20]].map(([x, h]) => haste(x, h, "#6a8aa0") + F(`M${x + 2} ${-h - 7}a7 7 0 1 0 5 11a6 6 0 0 1-5-11z`, "#cfd8ff")).join(""),
  () => tronco + copa("#c99a2e", "#eec04a", "#ffe08a") + florzinha(-8, -30) + florzinha(9, -26));
const ESPECIES = ["Roseira", "Cerejeira", "Margaridas", "Lavanda", "Arbusto florido", "Pinheiro", "Costela-de-adão", "Rosa negra", "Flor-da-lua", "Árvore dourada"],
  RARAS = { 7: 7, 8: 14, 9: 30 };
const mini = (t, e = 3, v = "-24 -48 48 56") => `<svg viewBox="${v}" width="56" height="62" aria-hidden="true">${planta(0, 0, e, t)}</svg>`;
const liberada = t => !RARAS[t] || S.recorde >= RARAS[t];
function mudinha() {
  const k = S.sementes.length - 1,
    p = S.sementes[k] ?? 75,
    cheia = p >= 75,
    t = cheia ? (S.especie < 0 ? (k + 1) % 7 : S.especie) : S.tipos[k] ?? k % 7,
    e = cheia ? 0 : Math.floor((p + .01) / 25);
  const cls = pulou ? "cresceu" : tocou ? "balanca" : "";
  return `<div class="muda"><div class="${cls}">${mini(t, e, e < 2 && !cheia ? "-19 -28 38 34" : undefined)}</div><div class="grow"><b>${ESPECIES[t]}</b><br><small>${cheia ? tr("Toque para plantar") : `${e}/3 · ${Math.floor(p)}/75`}</small><span class="bar" style="margin:4px 0"><i style="width:${cheia ? 0 : p / 75 * 100}%"></i></span></div>${btn("sementes", "", "Semente")}</div>`
}
function painel(h) {
  const d = $("#dlg");
  d.className = "folhaacoes";
  d.innerHTML = h + btn("fechar", "", "Fechar", "larga");
  trad(d);
  if (!d.open) d.showModal()
}
const vistas = () => new Set([...S.sementes.map((p, n) => p >= 75 ? S.tipos[n] ?? n % 7 : -1), ...Array.from({ length: S.flores }, (_, n) => (n + 1) % 7)].filter(x => x >= 0));
function info(id) {
  const n = +id.slice(1),
    ouro = id[0] == "f",
    t = ouro ? (n + 1) % 7 : S.tipos[n] ?? n % 7,
    e = ouro ? 3 : Math.floor((S.sementes[n] + .01) / 25),
    f = !ouro && S.frases[n];
  painel(`<div style="text-align:center">${mini(t, e)}<h2>${ESPECIES[t]}</h2><p>${ouro ? "Success Story" : `${e}/3`}</p>${f ? `<p><small>Cresceu com esta afirmação</small></p><p class="u"><i>${esc(f)}</i></p>` : ""}</div>`)
}
const livre = i => {
  const u = new Set([...S.deco.filter(d => !S.off.includes(d)), ...S.sementes.map((p, n) => "s" + n), ...Array.from({ length: S.flores }, (_, n) => "f" + n)].map(k => S.cel[k]));
  return ORDEM.map(c => i * 25 + c).find(c => !u.has(c))
};
function coloca(v) {
  let i = ilha;
  while (livre(i) == null) i++;
  S.cel[v] = livre(i);
  ilha = i
}
