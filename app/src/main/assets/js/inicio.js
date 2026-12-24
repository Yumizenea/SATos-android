// Eventos da página e inicialização

document.addEventListener("click", async e => {
  const b = e.target.closest("[data-a]");
  if (!b) return;
  const a = b.dataset.a;
  const antes = tab;
  if (await A[a](b.dataset.v, b) === false) return;
  if (["ligar", "desligar", "nt", "lang", "nladd", "nldel"].includes(a)) nativo();
  if (!["cfg", "fechar", "faq", "sono", "acordar"].includes(a)) {
    render();
    const p = $("#main");
    p.className = "";
    if (tab != antes) {
      void p.offsetWidth;
      p.className = tab > antes ? "ida" : "volta";
      scrollTo(0, 0);
      clearTimeout(p.t);
      p.t = setTimeout(() => p.className = "", 700)
    }
  }
});
$("#logo").src = LOGO;
document.addEventListener("change", e => {
  if (e.target.id == "cm") $("#fw").hidden = e.target.value != "vision";
  const id = e.target.id;
  if (id == "meta" || id == "dur") {
    S[id] = Math.max(1, parseInt(e.target.value) || 1);
    save();
    render()
  }
});
$("#dlg").addEventListener("cancel", e => {
  e.preventDefault();
  A.fechar()
});
document.addEventListener("input", e => {
  if (e.target.id == "nome") {
    S.nome = e.target.value.trim();
    save()
  }
});
document.addEventListener("change", async e => {
  if (e.target.id == "nome") render();
  if (e.target.id == "av" && e.target.files[0]) {
    try {
      const a = S.avatar;
      S.avatar = await foto(e.target.files[0], 240);
      if (!save()) S.avatar = a;
      cfg();
      render()
    } catch (x) {
      toast("Não consegui ler a foto. Tente outra.")
    }
  }
});
$("#sono").addEventListener("cancel", e => {
  e.preventDefault();
  acordar()
});
document.addEventListener("input", e => {
  const i = e.target.id;
  if (i == "busca" || i == "quando") {
    if (i == "busca") busca = e.target.value; else quando = e.target.value;
    pag = 0;
    lista()
  }
});
document.addEventListener("keydown", e => {
  if ((e.key == "Enter" || e.key == " ") && e.target.dataset.a == "zoom") {
    e.preventDefault();
    e.target.click()
  }
});
const ponto = e => new DOMPoint(e.clientX, e.clientY).matrixTransform($("#mapa").getScreenCTM().inverse());
document.addEventListener("pointerdown", e => {
  const g = editj && e.target.closest("[data-d]");
  if (g) arrasto = { g, id: g.dataset.d, p: null }
});
document.addEventListener("pointermove", e => {
  if (!arrasto) return;
  const p = ponto(e);
  arrasto.p = p;
  arrasto.g.setAttribute("transform", `translate(${p.x} ${p.y + 10})`)
});
const soltar = () => {
  if (!arrasto) return;
  const { id, p } = arrasto;
  arrasto = null;
  marcado = id;
  if (p) {
    const d = c => Math.hypot((centro(c)[0] - p.x) / TW, (centro(c)[1] - p.y) / TH);
    let c = [...Array(25).keys()].sort((a, b) => d(a) - d(b))[0];
    if (d(c) < 1.2) {
      c += ilha * 25;
      const outro = Object.keys(S.cel).find(k => k != id && S.cel[k] == c && $(`#mapa [data-d="${k}"]`));
      if (outro) S.cel[outro] = S.cel[id];
      S.cel[id] = c
    }
  }
  save();
  render()
};
document.addEventListener("pointerup", soltar);
document.addEventListener("pointercancel", () => {
  arrasto = null;
  render()
});
document.addEventListener("change", e => {
  if (e.target.id == "df") anexo = e.target.files[0] || null
});
$("#dlg").addEventListener("close", () => {
  const d = $("#dlg");
  if (d.open || !d.dataset.editor) return;
  delete d.dataset.editor;
  d.className = "";
  if (editando) limpa();
  render()
});
document.addEventListener("input", e => {
  if (e.target.id == "dt") {
    rasc = e.target.value;
    $("#cont").textContent = conta_(rasc);
    guardaRascunho()
  }
});
document.addEventListener("change", e => {
  if (e.target.id == "df") {
    semf = false;
    previa()
  }
});
mq.addEventListener && mq.addEventListener("change", () => {
  tema();
  render()
});
for (const [n, v] of [["Gramofone", 50], ["Mesa de chá", 40]]) if (S.deco.includes(n)) {
  S.moedas = (S.moedas || 0) + v;
  S.deco = S.deco.filter(x => x != n)
}
for (const [n, v] of [["Gato preto", 35], ["Coelhinho", 30], ["Sapinho", 25], ["Patinho", 25]]) if (S.deco.includes(n)) {
  S.moedas = (S.moedas || 0) + v;
  S.deco = S.deco.filter(x => x != n)
}
if (S.deco.includes("Lua")) S.moedas = (S.moedas || 0) + 60;
S.deco = S.deco.filter(x => x != "Lua");
if (S.deco.includes("Casa cogumelo")) S.moedas = (S.moedas || 0) + 45;
S.deco = S.deco.filter(x => x != "Casinha" && x != "Casa cogumelo");
if (S.moedas == null) S.moedas = 10 * S.sementes.filter(p => p >= 75).length;
tema();
save();
render();
checar();
setInterval(checar, 30000);
setInterval(lembrar, 30000);
lembrar();
nativoEv();
nativo();
setInterval(relogio, 500);
