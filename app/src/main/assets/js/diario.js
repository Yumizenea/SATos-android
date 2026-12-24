// Adesivos, formulário e editor do diário

const HUM = [["#fbc7b0", "M13 16v2M27 16v2M15 24q5 6 10 0"], ["#f9c9d6", "M10 18q3-5 6 0M24 18q3-5 6 0M15 24q5 6 10 0"], ["#f6b3cf", "M10 13l6 4-6 4M30 13l-6 4 6 4M14 24h12q-6 11-12 0z"], ["#ddc8e4", "M13 16v2M27 16v2M15 28q5-6 10 0"], ["#c5addb", "M13 19c-7-4-2-10 0-5 2-5 7 1 0 5M27 19c-7-4-2-10 0-5 2-5 7 1 0 5M18 24q6 1 1 4q5 3-1 4"], ["#c4ddf2", "M9 14h8M13 14v18M23 14h8M27 14v18M18 27l2-4 2 4z"], ["#aac8ea", "M10 14l6 6m0-6l-6 6M24 14l6 6m0-6l-6 6M15 29q5-6 10 0"]];
const humor_ = i => `<svg viewBox="0 0 40 40" width="38" height="38" aria-hidden="true"><circle cx="20" cy="20" r="19" fill="${HUM[i][0]}"/><path d="${HUM[i][1]}" fill="none" stroke="#2b2530" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const rosto = '<path d="M15 22v1M25 22v1M17 27q3 3 6 0" stroke="#2b2530" stroke-width="1.8" fill="none" stroke-linecap="round"/>';
const nuv = c => `<path d="M10 32a8 8 0 010-16 11 11 0 0120-1 8 8 0 012 17z" fill="${c}"/>`;
const CLI = ['<path d="M20 2v36M2 20h36M7 7l26 26M33 7L7 33" stroke="#ffc94a" stroke-width="3" stroke-linecap="round"/><circle cx="20" cy="21" r="13" fill="#ffd972"/>', nuv("#d9e6f5"), nuv("#bcd3ee") + '<path d="M12 35l-2 4M21 35l-2 4M30 35l-2 4" stroke="#5a9bd8" stroke-width="2.5" stroke-linecap="round"/>', nuv("#c9c3dd") + '<path d="M22 30l-6 6h5l-3 5 9-8h-5l3-3z" fill="#ffc94a"/>', '<path d="M25 3a18 18 0 1012 30A19 19 0 0125 3z" fill="#f4e3a1"/>'];
const cli_ = i => `<svg viewBox="0 0 40 42" width="38" height="40" aria-hidden="true">${CLI[i]}${rosto}</svg>`;
const ades = (a, n, f, v) => `<div class="adesivos">${Array.from({ length: n }, (_, i) => `<button data-a="${a}" data-v="${i}" class="${v === i ? "on" : ""}" aria-label="${tr(a == "humor" ? "Meu humor" : "Clima")} ${i + 1}" aria-pressed="${v === i}">${f(i)}</button>`).join("")}</div>`;
function celulas(ids) {
  const usado = new Set(), res = {};
  let mudou = false;
  for (const id of ids) {
    const c = S.cel[id];
    if (c != null && !usado.has(c)) {
      res[id] = c;
      usado.add(c)
    }
  }
  for (const id of ids) if (res[id] == null) {
    let c;
    for (let i = 0; c == null; i++)c = ORDEM.map(o => i * 25 + o).find(o => !usado.has(o));
    res[id] = S.cel[id] = c;
    usado.add(c);
    mudou = true
  }
  if (mudou) save();
  return res
}
function formulario() {
  const m = S.manifs.find(x => x.id == edit) || { text: "", method: "robo" }, d = $("#dlg");
  d.className = "tela abrindo";
  d.innerHTML = `<div class="topo"><h2>${edit ? "Editar manifestação" : "Nova manifestação"}</h2><button data-a="fechar" aria-label="${tr("Fechar")}">✕</button></div><label>Escreva como já realizado<textarea id="ct" rows="3" placeholder="Eu já tenho...">${esc(m.text)}</textarea></label><p>Precisa de inspiração?</p><div class="fila">${Object.keys(GER).filter(k => k != "Proprio").map(k => btn("insp", k, k)).join("")}</div><p>Como você quer praticar?</p><div class="metodos">${Object.keys(MET).map(k => `<button data-a="metodo" data-v="${k}" class="${m.method == k ? "on" : ""}" aria-pressed="${m.method == k}"><b>${MET[k]}</b><small>${COMO[k]}</small></button>`).join("")}</div><input type="hidden" id="cm" value="${m.method}"><div id="fw" ${m.method == "vision" ? "" : "hidden"}><label>Foto do vision board<input id="cf" type="file" accept="image/*"></label></div><p id="erro" class="erro" role="alert"></p>${btn("salvar", "", "Salvar na lista", "pri larga")}`;
  trad(d);
  d.showModal()
}
const diaN = () => Math.floor(new Date(hoje() + "T12:00").getTime() / 864e5);
const conta_ = t => {
  const n = (t.trim().match(/\S+/g) || []).length;
  return `${n} ${tr(n == 1 ? "palavra" : "palavras")}`
};
function guardaRascunho() {
  if (editando) return;
  S.rascunho = rasc || pergunta || humor != null || clima != null ? { t: rasc, q: pergunta, humor, clima } : null;
  save()
}
function previa() {
  const p = $("#prev");
  if (!p) return;
  const velho = !semf && S.diary.find(x => x.id == editando)?.photo,
    src = anexo ? URL.createObjectURL(anexo) : velho;
  p.innerHTML = src ? `<img src="${src}" alt="${tr("Foto da anotação")}">${btn("tirafoto", "", "Remover foto")}` : ""
}
function escrever() {
  if (!editando) {
    const r = S.rascunho || {};
    rasc = r.t || "";
    pergunta = r.q || "";
    humor = r.humor ?? null;
    clima = r.clima ?? null
  }
  const d = $("#dlg");
  d.className = "tela abrindo editor";
  d.dataset.editor = 1;
  d.innerHTML = `<div class="topo"><button data-a="fechar" aria-label="${tr("Fechar")}">✕</button><b>${new Date().toLocaleDateString(LOC(), { weekday: "long", day: "numeric", month: "long" })}</b>${btn("addd", "", editando ? "Salvar alterações" : "Guardar", "pri")}</div>
<div class="caderno folha"><div class="pergunta"><p id="perg">${pergunta ? tr(pergunta) : ""}</p>${btn("outraP", "", pergunta ? "Outra pergunta" : "Me dê uma pergunta")} ${btn("semP", "", "Escrever livre")}</div><textarea id="dt" rows="9" placeholder="Comece a escrever..." aria-label="Como é viver isso hoje?">${esc(rasc)}</textarea><small id="cont">${conta_(rasc)}</small><div id="prev"></div></div>
<label class="btn anexar">Adicionar foto<input id="df" type="file" accept="image/*" class="oculto"></label><p>Meu humor</p>${ades("humor", 7, humor_, humor)}<p>Clima</p>${ades("climaq", 5, cli_, clima)}`;
  trad(d);
  previa();
  d.showModal()
}
