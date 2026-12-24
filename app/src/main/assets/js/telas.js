// As telas principais e o que as atualiza

const V = [
  function agenda() {
    let h = `<div class="card"><div class="row">${btn("modo", "mes", "Mês", mode == "mes" ? "on" : "")}${btn("modo", "sem", "Semana", mode == "sem" ? "on" : "")}<span class="grow"></span>${btn("nav", -1, "‹", "", "Anterior")}${btn("hoje", "", "Hoje")}${btn("nav", 1, "›", "", "Próximo")}</div><h2 style="margin-top:12px">${ref.toLocaleDateString(LOC(), { month: "long", year: "numeric" })}</h2>`;
    if (mode == "mes") {
      const i = new Date(ref.getFullYear(), ref.getMonth(), 1),
        n = new Date(ref.getFullYear(), ref.getMonth() + 1, 0).getDate();
      h += `<div class="grid">${[...["DSTQQSS", "SMTWTFS", "DLMMJVS"][S.lang]].map(x => `<b>${x}</b>`).join("")}${"<span></span>".repeat(i.getDay())}${[...Array(n)].map((_, j) => dia(add(i, j))).join("")}</div>`
    }
    else {
      const i = add(ref, -ref.getDay());
      h += [...Array(7)].map((_, j) => {
        const d = add(i, j);
        return `<div class="row">${dia(d)}<span class="grow">${d.toLocaleDateString(LOC(), { weekday: "long" })}</span></div>`
      }).join("")
    }
    return h + proximos() + `<p>Destaque: dias em que você usou o contador</p><div class="protecao"><b>Proteção de sequência</b><span aria-label="${S.escudos}/2">${escudo(S.escudos > 0)}${escudo(S.escudos > 1)}</span><p>Se você perder um dia, um escudo guarda sua sequência. Ganhe outro a cada 7 dias seguidos.</p></div></div>`
  },
  function contador() {
    const t = S.tipo == "tempo", c = log(hoje()).c.contador || 0;
    const opc = (a, l, v) => `<div class="row" style="justify-content:center">${l.map(x => btn(a, x, x, x == v ? "on" : "")).join("")}${btn("outro", a, "+", l.includes(v) ? "" : "on")}</div>`;
    const livre = (id, rot, v) => outro == id ? `<label><p>${rot}</p><input id="${id}" type="number" min="1" value="${v}"></label>` : "";
    let h = escolher() + `<div class="card" style="text-align:center"><div class="row" style="justify-content:center">${btn("tipo", "num", "Número", t ? "" : "on")}${btn("tipo", "tempo", "Tempo", t ? "on" : "")}${btn("tipo", "sono", "Sono", S.tipo == "sono" ? "on" : "")}</div>${S.cat ? `<h2 id="frase" class="u" aria-live="polite" style="margin-top:12px">${esc(fraseTxt())}</h2>` : ""}`;
    if (S.tipo == "sono") return h.replace('btn on" data-v="num', "").replace('data-v="num" class="on"', 'data-v="num" class=""') + `<p>Afirmações passando devagar para você adormecer.</p><label>Duração (minutos)<select id="ds"><option>10</option><option selected>20</option><option>30</option></select></label>${btn("sono", "", "Adormecer", "pri")}</div>`;
    if (!t) return h + mudinha() + `<button class="ring" data-a="toque" style="--p:${Math.min(100, c / S.meta * 100)}" aria-label="${c}/${S.meta}"><span>${c}/${S.meta}</span></button>${opc("meta", [10, 20, 30, 40, 50], S.meta)}${livre("meta", "Repetições", S.meta)}<p>${btn("menos", "", "Desfazer -1")} ${btn("zerar", "", "Zerar hoje")}</p></div>`;
    return h + mudinha() + `<svg class="amp ${girou ? "girar" : ""}" viewBox="0 0 100 140" aria-hidden="true"><path fill="var(--soft)" stroke="var(--ink)" stroke-width="4" d="M20 12H80C80 45 55 58 55 70S80 95 80 128H20C20 95 45 82 45 70S20 45 20 12Z"/><polygon id="cima" fill="var(--acc)"/><polygon id="baixo" fill="var(--acc)"/><path stroke="var(--ink)" stroke-width="8" stroke-linecap="round" d="M12 8H88M12 132H88"/></svg><h2 id="tempo" role="timer"></h2>${S.fim ? btn("parar", "", "Parar") : opc("dur", [5, 10, 25, 30], S.dur) + livre("dur", "Minutos", S.dur) + `<p>${btn("iniciar", "", "Começar", "pri")}</p>`}</div>`
  },
  function jardim() {
    const todas = [...Array.from({ length: S.flores }, (_, n) => ["f" + n, 3, true, (n + 1) % 7]), ...S.sementes.map((p, n) => ["s" + n, Math.floor((p + .01) / 25), false, S.tipos[n] ?? n % 7])].filter(t => !S.oculto.includes(t[0]));
    const decos = DECO.filter(d => S.deco.includes(d[0]) && !S.off.includes(d[0])),
      plantas = todas,
      cel = celulas([...decos.map(d => d[0]), ...plantas.map(t => t[0])]);
    const itens = [...decos.map(d => [d[0], `<g transform="scale(.9)">${d[4]()}</g>`]), ...plantas.map(t => [t[0], `<g transform="scale(.85)">${planta(0, 0, t[1], t[3], t[2])}</g>`])].filter(i => Math.floor(cel[i[0]] / 25) == ilha).map(([id, h]) => {
      const [x, y] = centro(cel[id] % 25);
      if (pulou && id == "s" + (S.sementes.length - 1)) h = `<g class="cresceu">${h}</g>`;
      return [y, `<g ${editj ? `data-d="${id}"` : /^[sf]\d/.test(id) ? `data-a="info" data-v="${id}" tabindex="0" role="button" style="cursor:pointer"` : ""} transform="translate(${x} ${y + 5})">${editj ? `<ellipse cy="-5" rx="28" ry="16" fill="#fff" fill-opacity="${id == marcado ? .75 : .2}"/>` : ""}${h}</g>`]
    }).sort((a, b) => a[0] - b[0]);
    const noite = document.documentElement.classList.contains("dark"),
      u = S.sementes[S.sementes.length - 1],
      h = hoje(),
      feitas = log(h).c.contador || 0,
      nIlhas = Math.max(ilha, ...Object.values(cel).map(c => Math.floor(c / 25) + 1), 0) + 1,
      ehDeco = DECO.some(d => d[0] == marcado),
      barra = v => `<span class="bar" style="height:10px;margin:0"><i style="width:${v}%"></i></span>`;
    return `<div class="card" style="padding:44px 0 0;overflow:hidden;background:linear-gradient(${noite ? "#121735,#343a6b" : "#bfe6ff,#f4fbec"})"><span class="canto" style="left:10px">${S.moedas} <span>moedas</span></span><div class="canto acoes">${btn("loja", "", ic("loja"), "", "Loja")}${btn("editj", "", ic("criar"), editj ? "on" : "", "Editar jardim")}${btn("faq", "", "?", "", "Como o jardim funciona?")}</div><svg id="mapa" viewBox="0 0 360 290" width="100%" style="display:block;touch-action:${editj ? "none" : "auto"}" role="img" aria-label="Jardim">${ceu(noite)}<g opacity="${noite ? .25 : .95}">${nuvem(24, 45, 8, .9)}${nuvem(62, 62, 40, .65)}${nuvem(100, 80, 62, .5)}</g>${chao()}${itens.map(i => i[1]).join("")}</svg><div class="ilhas">${btn("ir", -1, "‹", "", "Ilha anterior")}<b><span>Ilha</span> ${ilha + 1}/${nIlhas}</b>${btn("ir", 1, "›", "", "Próxima ilha")}</div></div>
${editj ? `<div class="card"><p>Toque numa planta ou arraste um enfeite.</p>${ehDeco ? btn("guardar", "", "Guardar enfeite") : marcado ? btn("tirar", "", "Remover planta") : ""} ${btn("editj", "", "Concluir", "pri")}</div>` : ""}
<button class="pri larga" data-a="livro" data-v="missoes">Abrir o livro do jardim</button>`
  },
  function criar() {
    const n = S.notif, feitas = S.manifs.filter(x => x.sucesso), ativas = S.manifs.filter(x => !x.sucesso);
    const abas = `<div class="seg tres">${[["minhas", "Minhas", ativas.length], ["conq", "Conquistadas", feitas.length], ["lemb", "Lembretes", ""]].map(([k, t, q]) => `<button data-a="sub" data-v="${k}" class="${sub == k ? "on" : ""}" aria-pressed="${sub == k}"><span>${t}</span> ${q}</button>`).join("")}</div>`;
    const cartao = x => `<article class="card mani">${x.photo ? `<img class="foto" src="${x.photo}" alt="">` : ""}<small class="selo">${MET[x.method]}</small><p class="u">${esc(x.text)}</p><div class="row">${x.sucesso ? `<b class="grow">Success Story</b>` : btn("praticar", x.id, "Praticar", "pri") + '<span class="grow"></span>'}<button class="mais" data-a="opcoes" data-v="${x.id}" aria-label="${tr("Mais opções")}" aria-haspopup="dialog">•••</button></div></article>`;
    if (sub == "lemb") return abas + `<div class="card"><h2>Meus lembretes</h2><p>As notificações mostram apenas o que você adicionar aqui.</p><input id="nl" maxlength="120" placeholder="Escreva um lembrete" aria-label="Escreva um lembrete">${btn("nladd", "", "Adicionar lembrete", "pri larga")}${n.lista.map((t, i) => `<div class="row evento"><span class="grow u">${esc(t)}</span>${btn("nldel", i, ic("lixo"), "", "Apagar")}</div>`).join("") || "<p><small>Nenhum lembrete ainda.</small></p>"}</div><div class="card"><h2>Envio automático</h2>${n.ok ? `<label>Enviar a cada (minutos)<input id="ni" type="number" min="1" value="${n.min}"></label>${btn("ligar", "", "Ligar envio automático", "pri")} ${n.on ? btn("desligar", "", "Desligar envio automático") : ""}<p>${window.SATosAndroid ? tr("Os avisos chegam mesmo com o app fechado (mínimo de 15 minutos).") : tr("Os avisos chegam enquanto o app estiver aberto.")}</p>` : `<p>Para usar esta função, ative as notificações.</p>${btn("nt", "", "Ativar notificações", "pri")}`}</div>`;
    const l = sub == "conq" ? feitas : ativas.slice().reverse();
    return (sub == "minhas" ? btn("nova", "", "Adicionar manifestação", "pri larga") : "") + abas + (l.map(cartao).join("") || `<div class="card vazio"><p>${sub == "conq" ? tr("Quando algo se realizar, marque como Success Story e ele aparece aqui.") : tr("Comece com um desejo só. Escreva como se já fosse seu.")}</p></div>`)
  },
  function diario() {
    const sauda = { ela: "Bem-vinda", ele: "Bem-vindo", elu: "Bem-vinde" }[S.pron] || "Bem-vindo(a)", r = S.rascunho;
    return `<div class="caderno"><div class="row">${S.avatar ? `<img class="perfil" src="${S.avatar}" alt="">` : ""}<h2 class="grow u">${tr(sauda)}${S.nome ? ", " + esc(S.nome) : ""}</h2></div><button class="convite" data-a="escrever"><small>Pergunta de hoje</small><span>${PERGUNTAS[diaN() % PERGUNTAS.length]}</span></button>${btn("escrever", "", r && (r.t || r.q) ? "Continuar rascunho" : "Escrever no diário", "pri larga")}<input id="busca" type="search" placeholder="Buscar por palavra" aria-label="Buscar por palavra" value="${esc(busca)}"><label>Buscar por data<input id="quando" type="date" value="${quando}"></label><div id="notas">${notas()}</div></div>`
  }];
function notas() {
  const data = x => new Date(x.t).toLocaleDateString(LOC(), { day: "2-digit", month: "long", year: "numeric" });
  const l = S.diary.filter(x => (!quando || key(new Date(x.t)) == quando) && (x.text + " " + data(x)).toLowerCase().includes(busca.trim().toLowerCase()));
  const nota = (x, i) => `<article class="nota ${i % 2 ? "esq" : ""}"><div class="row"><b class="grow u">${data(x)}</b>${btn("editn", x.id, ic("criar"), "", "Editar anotação")}${btn("deld", x.id, ic("lixo"), "", "Apagar")}</div><div class="colados">${x.mood != null ? humor_(x.mood) : ""}${x.clima != null ? cli_(x.clima) : ""}</div>${x.photo ? `<img src="${x.photo}" alt="${tr("Foto da anotação")}" data-a="zoom" data-v="${x.id}" tabindex="0" role="button">` : ""}${x.q ? `<p class="perguntou">${tr(x.q)}</p>` : ""}<p class="u">${esc(x.text)}</p></article>`;
  if (!l.length) return S.diary.length ? "<p>Nenhuma anotação encontrada.</p>" : "";
  if (S.formato != "caderno") return l.map(nota).join("");
  pag = Math.max(0, Math.min(pag, l.length - 1));
  return `<div class="pagina">${nota(l[pag], pag)}</div><div class="row" style="justify-content:center">${btn("virar", -1, "‹", "", "Anterior")}<span>${pag + 1} / ${l.length}</span>${btn("virar", 1, "›", "", "Próximo")}</div>`
}
function lista() {
  const n = $("#notas");
  if (n) {
    n.innerHTML = notas();
    trad(n)
  }
}
function avisar() {
  const n = S.notif, l = n.lista;
  if (!l.length) return;
  const t = l[Math.floor(Math.random() * l.length)];
  n.last = Date.now();
  save();
  toast("🔔 " + t);
  try {
    if (window.Notification && Notification.permission == "granted") new Notification("SATos", { body: tr(t), icon: LOGO })
  } catch (e) { }
}
function checar() {
  if (window.SATosAndroid) return;
  const n = S.notif;
  if (n.ok && n.on && Date.now() - n.last >= n.min * 60000) avisar()
}
const AND = window.SATosAndroid;
function permitir() {
  if (AND) {
    if (AND.permitido()) return Promise.resolve(true);
    return new Promise(ok => {
      window.permResposta = ok;
      AND.pedir()
    })
  }
  return (async () => {
    try {
      return !!window.Notification && await Notification.requestPermission() == "granted"
    } catch (e) {
      return false
    }
  })()
}
function nativo() {
  if (!AND) return;
  const n = S.notif;
  if (n.ok && n.on && n.lista.length) AND.agendar(Math.max(15, n.min), JSON.stringify(n.lista)); else AND.cancelar()
}
let troca = 0;
function cresce(n) {
  const l = S.sementes;
  if (n > 0 && (!l.length || l[l.length - 1] >= 75)) {
    const k = l.push(0) - 1;
    S.tipos[k] = S.especie < 0 ? k % 7 : S.especie;
    S.frases[k] = S.cat ? fraseTxt() : ""
  }
  const i = l.length - 1, antes = Math.floor(((l[i] || 0) + .01) / 25);
  if (i >= 0 && l[i] < 75) {
    l[i] = Math.max(0, Math.min(75, l[i] + n));
    if (l[i] >= 74.99) {
      l[i] = 75;
      S.moedas += 10
    }
    if (Math.floor((l[i] + .01) / 25) > antes) pulou = true
  }
}
function contaTempo() {
  if (!S.fim || !S.ult) return;
  const a = Math.min(Date.now(), S.fim);
  if (a > S.ult && (a - S.ult >= 1000 || a >= S.fim)) {
    cresce((a - S.ult) / 12000);
    S.ult = a;
    save();
    if (pulou && tab == 0) render()
  }
}
function areia() {
  if (!$("#tempo")) return;
  const r = S.fim ? Math.max(0, S.fim - Date.now()) : S.dur * 60000,
    f = Math.min(1, r / (S.dur * 60000)),
    q = Math.ceil(r / 1000);
  $("#tempo").textContent = Math.floor(q / 60) + ":" + String(q % 60).padStart(2, "0");
  $("#cima").setAttribute("points", `${50 - 22 * f},${66 - 38 * f} ${50 + 22 * f},${66 - 38 * f} 50,66`);
  $("#baixo").setAttribute("points", `24,124 76,124 50,${124 - 44 * (1 - f)}`)
}
function relogio() {
  contaTempo();
  if (S.fim && Date.now() >= S.fim) {
    S.fim = 0;
    mlog(hoje()).c.tempo = 1;
    save();
    navigator.vibrate && navigator.vibrate([200, 80, 200]);
    render()
  } else {
    areia();
    pulou = tocou = false;
    if (S.fim && S.cat && Date.now() - troca >= 5000) {
      troca = Date.now();
      sortear();
      const f = $("#frase");
      if (f) f.textContent = fraseTxt()
    }
  }
}
function render() {
  for (const m of S.manifs) {
    const x = EXEMPLOS[m.id];
    if (x && x.includes(m.text)) m.text = x[S.lang]
  }
  protege();
  if (streak() > S.recorde) {
    S.recorde = streak();
    save()
  }
  const s = streak();
  $("#sub").textContent = s ? `${s} ${tr(s > 1 ? "dias seguidos" : "dia seguido")}` : "";
  $("#nav").innerHTML = [["contador", "Contador"], ["jardim", "Jardim"], ["criar", "Manifestar"], ["diario", "Diário"]].map((x, i) => btn("tab", i, `<b>${ic(x[0])}</b>${x[1]}`, i == tab ? "on" : "")).join("");
  $("#main").innerHTML = [V[1], V[2], V[3], () => V[0]() + V[4]()][tab]();
  girou = false;
  trad($("#main"));
  trad($("#nav"));
  $("#nav").setAttribute("aria-label", tr("Seções"));
  const pf = $("header [data-a=cfg]");
  pf.className = "avatar";
  pf.setAttribute("aria-label", tr("Meu perfil"));
  pf.innerHTML = S.avatar ? `<img src="${S.avatar}" alt="">` : ic("eu");
  areia();
}
function conta(n) {
  const c = mlog(sel).c, a = c.contador || 0;
  c.contador = Math.max(0, a + n);
  save();
  if (n > 0) {
    const bateu = a < S.meta && c.contador >= S.meta;
    navigator.vibrate && navigator.vibrate(bateu ? [80, 50, 80, 50, 200] : 30)
  }
}
const foto = (f, max = 800) => new Promise((ok, no) => {
  const i = new Image, u = URL.createObjectURL(f);
  i.onload = () => {
    const k = Math.min(1, max / Math.max(i.width, i.height)), c = document.createElement("canvas");
    c.width = i.width * k;
    c.height = i.height * k;
    c.getContext("2d").drawImage(i, 0, 0, c.width, c.height);
    URL.revokeObjectURL(u);
    ok(c.toDataURL("image/jpeg", .75))
  };
  i.onerror = no;
  i.src = u
});
