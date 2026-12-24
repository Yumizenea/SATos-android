// Perfil, modo sono e ações dos botões

const VERSAO = "1.7";
function meio(t) {
  let melhor, nota = 1e9;
  for (const h of t[1].split(" ")) {
    const v = [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16)),
      l = v[0] * .3 + v[1] * .59 + v[2] * .11,
      n = Math.abs(l - 140) - (Math.max(...v) - Math.min(...v)) * .8;
    if (n < nota) {
      nota = n;
      melhor = "#" + h
    }
  }
  return melhor
}
function cfg() {
  const d = $("#dlg"), y = d.scrollTop, xs = [...d.querySelectorAll(".fila")].map(e => e.scrollLeft);
  const op = (a, l, v) => `<div class="row">${l.map(([k, t]) => btn(a, k, t, v == k ? "on" : "")).join("")}</div>`,
    sec = (t, h) => `<div class="card"><h2>${t}</h2>${h}</div>`;
  const n = [[streak(), "dias seguidos"], [S.sementes.filter(p => p >= 75).length, "plantas"], [S.flores, "Success Stories"]];
  d.innerHTML = `<div class="topo"><h2>Meu perfil</h2><button data-a="fechar" aria-label="${tr("Fechar")}">✕</button></div>
<div class="eu">${S.avatar ? `<img src="${S.avatar}" alt="">` : `<span>${ic("eu")}</span>`}<h2 class="u">${esc(S.nome || "SATos")}</h2>${S.pron ? `<p>${tr({ ela: "Ela / dela", ele: "Ele / dele", elu: "Elu / delu" }[S.pron])}</p>` : ""}<div class="nums">${n.map(([v, t]) => `<div><b>${v}</b><small>${t}</small></div>`).join("")}</div>${btn("editp", "", "Editar perfil", editp ? "on" : "pri")}</div>
${editp ? `<div class="card"><label>Seu nome<input id="nome" maxlength="30" value="${esc(S.nome || "")}"></label><p>Pronome</p>${op("pron", [["ela", "Ela / dela"], ["ele", "Ele / dele"], ["elu", "Elu / delu"]], S.pron)}<label><p>Foto de perfil</p><input id="av" type="file" accept="image/*"></label>${S.avatar ? btn("semfoto", "", "Remover foto") : ""}</div>` : ""}
${sec("Aparência", `<div class="fila">${[["claro", "Claro", "sol"], ["escuro", "Escuro", "lua"], ["auto", "Automático", "auto"]].map(([k, n, i]) => `<button class="quad ${S.modo == k ? "on" : ""}" data-a="aparencia" data-v="${k}" aria-pressed="${S.modo == k}"><i class="${k}">${k == "auto" ? `<svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 3.500a8.500 8.500 0 010 17z" fill="currentColor"/></svg>` : ic(i)}</i><span>${n}</span></button>`).join("")}</div>`)}
${sec("Cores", `<div class="fila">${TEMAS.map((t, i) => `<button class="quad ${i == S.tema ? "on" : ""}" data-a="tema" data-v="${i}" aria-pressed="${i == S.tema}" aria-label="${tr(t[0])}"><i style="background:${meio(t)}"></i></button>`).join("")}</div><p class="nome">${TEMAS[S.tema][0]}</p>`)}
${sec("Formato do diário", op("formato", [["feed", "Feed"], ["caderno", "Caderno"]], S.formato))}
${sec("Notificações", `<p>${S.notif.ok ? "Notificações ativadas" : "Notificações desativadas"}</p>${btn("nt", "", S.notif.ok ? "Desativar notificações" : "Ativar notificações", "pri")}${aviso ? `<p class="erro" role="alert">${aviso}</p>` : ""}`)}
${sec("Idioma", op("lang", [[0, "Português"], [1, "English"], [2, "Español"]], S.lang))}<footer class="rodape"><span>Criado por</span> Satolds · <span>Versão</span> ${VERSAO}</footer>`;
  trad(d);
  d.querySelectorAll(".fila").forEach((e, n) => e.scrollLeft = xs[n] || 0);
  d.scrollTop = y
}
function perguntar(t, f, ok = "Apagar") {
  acao = f;
  $("#dlg").className = "";
  $("#dlg").innerHTML = `<h2>${t}</h2>${btn("sim", "", ok, "pri")} ${btn("fechar", "", "Cancelar")}`;
  trad($("#dlg"));
  $("#dlg").showModal();
  return false
}
let sn, trava;
async function dormir() {
  const d = $("#sono"), fim = Date.now() + (+$("#ds").value) * 60000, l = embaralha(frasesSono());
  let n = 0;
  d.innerHTML = `<p class="u"></p>${btn("acordar", "", "Acordar")}`;
  trad(d);
  d.showModal();
  const passo = () => {
    const p = d.querySelector("p");
    if (Date.now() >= fim) {
      clearInterval(sn);
      p.textContent = tr("Bons sonhos.");
      p.style.animation = "none";
      p.style.opacity = .3;
      trava && trava.release().catch(() => { });
      return
    }
    p.textContent = l[n++ % l.length];
    p.style.animation = "none";
    void p.offsetWidth;
    p.style.animation = ""
  };
  passo();
  sn = setInterval(passo, 9000);
  try {
    trava = await navigator.wakeLock.request("screen")
  } catch (e) { }
}
function acordar() {
  clearInterval(sn);
  trava && trava.release().catch(() => { });
  $("#sono").close()
}
function limpa() {
  editando = rasc = pergunta = "";
  humor = clima = anexo = null;
  semf = false
}
function marca(b, on) {
  [...b.parentNode.children].forEach(e => {
    e.classList.toggle("on", on && e == b);
    e.setAttribute("aria-pressed", on && e == b)
  })
}
const A = {
  diaev: v => {
    eventosDia(v);
    return false
  },
  addev: async v => {
    const t = $("#evt").value.trim(), h = $("#evh").value, l = $("#evl").checked;
    if (!t) {
      $("#erro").textContent = tr("Dê um nome ao evento.");
      return false
    }
    S.eventos.push({ id: uid(), n: Date.now() % 1e8, d: v, h, t, lembrar: l });
    if (!save()) {
      S.eventos.pop();
      return false
    }
    if (l && !await permitir()) toast("O aparelho ou navegador não liberou as notificações.");
    nativoEv();
    render();
    eventosDia(v);
    return false
  },
  delev: v => {
    const e = S.eventos.find(e => e.id == v);
    S.eventos = S.eventos.filter(x => x != e);
    save();
    nativoEv();
    render();
    eventosDia(e.d);
    return false
  },
  livro: v => {
    livro(v);
    return false
  },
  pag: v => {
    const i = PAGS.findIndex(x => x[0] == pg), j = PAGS.findIndex(x => x[0] == v);
    if (i != j) livro(v, j > i ? "vira" : "volta_");
    return false
  },
  escrever: () => {
    limpa();
    escrever();
    return false
  },
  outraP: (v, b) => {
    let i = pergunta ? PERGUNTAS.indexOf(pergunta) + 1 : diaN();
    pergunta = PERGUNTAS[i % PERGUNTAS.length];
    $("#perg").textContent = tr(pergunta);
    b.textContent = tr("Outra pergunta");
    guardaRascunho();
    return false
  },
  semP: () => {
    pergunta = "";
    $("#perg").textContent = "";
    guardaRascunho();
    $("#dt").focus();
    return false
  },
  opcoes: v => {
    const x = S.manifs.find(x => x.id == v), d = $("#dlg");
    d.className = "folhaacoes";
    d.innerHTML = `<p class="u">${esc(x.text)}</p>${btn("editar", v, "Editar", "larga")}${x.sucesso ? "" : btn("sucesso", v, "Marcar como Success Story", "larga")}${btn("del", v, "Apagar", "larga")}${btn("fechar", "", "Cancelar", "larga")}`;
    trad(d);
    d.showModal();
    return false
  },
  sub: v => {
    sub = v
  },
  nova: () => {
    edit = null;
    formulario();
    return false
  },
  insp: v => {
    const t = $("#ct"), l = GER[v].map(tr).filter(f => f != t.value);
    t.value = l[Math.floor(Math.random() * l.length)];
    $("#erro").textContent = "";
    return false
  },
  metodo: (v, b) => {
    $("#cm").value = v;
    $("#fw").hidden = v != "vision";
    [...b.parentNode.children].forEach(e => {
      e.classList.toggle("on", e == b);
      e.setAttribute("aria-pressed", e == b)
    });
    return false
  },
  praticar: v => {
    const x = S.manifs.find(x => x.id == v);
    S.cat = "Fixa";
    S.frase = x.text;
    tab = 0;
    save()
  },
  editp: () => {
    editp = !editp;
    $("#dlg").classList.remove("abrindo");
    cfg()
  },
  formato: v => {
    S.formato = v;
    pag = 0;
    save();
    $("#dlg").classList.remove("abrindo");
    cfg()
  },
  virar: v => {
    pag += +v;
    lista();
    return false
  },
  zoom: v => {
    const x = S.diary.find(x => x.id == v), d = $("#ver");
    d.innerHTML = `<button data-a="fechafoto" aria-label="${tr("Fechar")}">✕</button><img src="${x.photo}" alt="">`;
    d.showModal();
    return false
  },
  fechafoto: () => {
    $("#ver").close();
    return false
  },
  loja: () => {
    livro("loja");
    return false
  },
  lj: v => {
    lj = v;
    livro("loja");
    return false
  },
  terreno: v => {
    const t = TERRENOS[v];
    if (!S.terrenos.includes(t[0])) {
      if (S.moedas < t[1]) {
        toast("Faltam moedas. Cultive mais uma plantinha.");
        return false
      }
      return perguntar("Levar para o jardim?", () => {
        if (S.terrenos.includes(t[0]) || S.moedas < t[1]) return;
        S.moedas -= t[1];
        S.terrenos.push(t[0]);
        S.terreno = +v;
        save()
      }, "Confirmar")
    }
    S.terreno = +v;
    save();
    render();
    livro("loja");
    return false
  },
  sementes: () => {
    livro("sementes");
    return false
  },
  especie: v => {
    S.especie = +v;
    const k = S.sementes.length - 1;
    if (k >= 0 && S.sementes[k] < 1 && +v >= 0) S.tipos[k] = +v;
    save();
    $("#dlg").close()
  },
  album: () => {
    livro("album");
    return false
  },
  info: v => {
    info(v);
    return false
  },
  ir: v => {
    ilha = Math.max(0, ilha + +v);
    const n = Math.max(0, ...Object.values(S.cel).map(c => Math.floor(c / 25) + 1));
    ilha = Math.min(ilha, n)
  },
  editj: () => {
    editj = !editj;
    marcado = ""
  },
  marcar: v => {
    marcado = v
  },
  tirar: () => perguntar("Remover esta planta?", () => {
    S.oculto.push(marcado);
    marcado = "";
    save()
  }),
  presente: () => {
    const h = hoje();
    if (S.presente == h) return;
    S.pseq = S.presente == key(add(new Date(), -1)) ? S.pseq + 1 : 1;
    S.presente = h;
    S.moedas += Math.min(15, 4 + S.pseq);
    save();
    render();
    livro("missoes");
    return false
  },
  missao: () => {
    const h = hoje();
    if (S.missao != h && (log(h).c.contador || 0) >= 25) {
      S.missao = h;
      S.moedas += 15;
      save();
      render();
      livro("missoes")
    }
    return false
  },
  guardar: () => {
    if (marcado) S.off.push(marcado);
    marcado = "";
    save()
  },
  colocar: v => {
    S.off = S.off.filter(x => x != v);
    coloca(v);
    save();
    $("#dlg").close()
  },
  faq: () => {
    livro("ajuda");
    return false
  },
  sono: dormir,
  acordar,
  comprar: v => {
    const d = DECO.find(x => x[0] == v);
    if (S.moedas < d[1]) {
      toast("Faltam moedas. Cultive mais uma plantinha.");
      return false
    }
    return perguntar("Levar para o jardim?", () => {
      if (S.deco.includes(v) || S.moedas < d[1]) return;
      S.moedas -= d[1];
      S.deco.push(v);
      coloca(v);
      save();
      setTimeout(() => livro("loja"))
    }, "Confirmar")
  },
  tab: v => {
    tab = +v;
    edit = null;
    editj = false;
    marcado = "";
    sel = hoje()
  },
  modo: v => mode = v,
  nav: v => ref = mode == "mes" ? new Date(ref.getFullYear(), ref.getMonth() + +v, 1) : add(ref, 7 * v),
  hoje: () => {
    ref = new Date()
  },
  toque: () => {
    sel = hoje();
    tocou = true;
    cresce(1);
    conta(1);
    if (S.cat) sortear()
  },
  menos: () => {
    sel = hoje();
    if (log(sel).c.contador > 0) cresce(-1);
    conta(-1)
  },
  zerar: () => {
    delete mlog(hoje()).c.contador;
    save()
  },
  tipo: v => {
    S.tipo = v;
    outro = "";
    save()
  },
  meta: v => {
    S.meta = +v;
    outro = "";
    save()
  },
  dur: v => {
    S.dur = +v;
    outro = "";
    save()
  },
  outro: v => {
    outro = v
  },
  iniciar: () => {
    S.ult = Date.now();
    S.fim = S.ult + S.dur * 60000;
    girou = true;
    troca = Date.now();
    save()
  },
  parar: () => {
    contaTempo();
    S.fim = 0;
    save()
  },
  cat: v => {
    S.cat = v;
    sortear()
  },
  so: () => {
    S.cat = "";
    S.frase = "";
    save()
  },
  meutema: () => {
    const t = $("#proprio").value.trim();
    if (!t) {
      toast("Escreva o seu tema.");
      return false
    }
    S.proprio = t;
    S.cat = "Proprio";
    sortear()
  },
  sim: () => {
    $("#dlg").close();
    acao()
  },
  editar: v => {
    edit = v;
    formulario();
    return false
  },
  sucesso: v => perguntar("Marcar esta manifestação como Success Story?", () => {
    const m = S.manifs.find(x => x.id == v);
    if (!m || m.sucesso) return;
    m.sucesso = true;
    S.flores++;
    save()
  }, "Confirmar"),
  del: v => perguntar("Apagar esta manifestação?", () => {
    S.manifs = S.manifs.filter(x => x.id != v);
    if (edit == v) edit = null;
    save()
  }),
  async salvar() {
    const text = $("#ct").value.trim(),
      method = $("#cm").value,
      old = S.manifs.find(x => x.id == edit),
      f = $("#cf").files[0];
    const erro = t => {
      $("#erro").textContent = tr(t);
      return false
    };
    if (!text) return erro("Preencha a manifestação antes de salvar.");
    if (method == "vision" && !f && !old?.photo) return erro("Adicione uma foto para o vision board.");
    const m = { ...(old || { id: uid(), d: hoje() }), text, method };
    delete m.emoji;
    if (method != "vision") delete m.photo; else if (f) {
      try {
        m.photo = await foto(f)
      } catch (e) {
        return erro("Não consegui ler a foto. Tente outra.")
      }
    }
    const antes = S.manifs;
    S.manifs = old ? antes.map(x => x == old ? m : x) : [...antes, m];
    if (!save()) {
      S.manifs = antes;
      return false
    }
    edit = null;
    sub = m.sucesso ? "conq" : "minhas";
    $("#dlg").close();
    $("#dlg").className = ""
  },
  async ligar() {
    const n = S.notif;
    n.min = Math.max(1, parseInt($("#ni").value) || 60);
    if (!n.lista.length) {
      toast("Adicione um lembrete primeiro.");
      return false
    }
    n.on = true;
    avisar()
  },
  nladd: () => {
    const t = $("#nl").value.trim();
    if (!t) {
      toast("Escreva um lembrete primeiro.");
      return false
    }
    S.notif.lista.push(t);
    if (!save()) {
      S.notif.lista.pop();
      return false
    }
  },
  nldel: v => {
    S.notif.lista.splice(+v, 1);
    if (!S.notif.lista.length) S.notif.on = false;
    save()
  },
  desligar: () => {
    S.notif.on = false;
    save()
  },
  async nt() {
    const n = S.notif;
    aviso = "";
    $("#dlg").classList.remove("abrindo");
    if (n.ok) {
      n.ok = n.on = false
    } else if (await permitir()) n.ok = true; else {
      aviso = "O aparelho ou navegador não liberou as notificações.";
      toast(aviso)
    }
    save();
    if ($("#dlg").open) cfg()
  },
  pron: v => {
    S.pron = v;
    save();
    $("#dlg").classList.remove("abrindo");
    cfg()
  },
  semfoto: () => {
    S.avatar = "";
    save();
    cfg()
  },
  aba: v => {
    aba = v;
    aviso = "";
    $("#dlg").classList.remove("abrindo");
    cfg()
  },
  lang: v => {
    S.lang = +v;
    if (S.cat && S.cat != "Fixa" && S.cat != "Proprio") sortear();
    save();
    cfg()
  },
  aparencia: v => {
    $("#dlg").classList.remove("abrindo");
    suave();
    S.modo = v;
    save();
    tema();
    cfg()
  },
  async addd() {
    const guardado = S.rascunho;
    const text = $("#dt").value.trim(), old = S.diary.find(x => x.id == editando);
    if (!text && !anexo && humor == null && !(old?.photo && !semf)) {
      toast("Escreva algo antes de guardar.");
      return false
    }
    const x = { ...(old || { id: uid(), t: Date.now() }), text, mood: humor, clima, q: pergunta };
    if (semf) delete x.photo;
    try {
      if (anexo) x.photo = await foto(anexo)
    } catch (e) {
      toast("Não consegui ler a foto. Tente outra.");
      return false
    }
    const antes = S.diary;
    S.diary = old ? antes.map(y => y == old ? x : y) : [x, ...antes];
    if (!save()) {
      S.diary = antes;
      return false
    }
    limpa();
    S.rascunho = null;
    if (!old) {
      busca = quando = "";
      pag = 0
    } else S.rascunho = guardado;
    save();
    delete $("#dlg").dataset.editor;
    $("#dlg").close();
    $("#dlg").className = ""
  },
  editn: v => {
    const x = S.diary.find(x => x.id == v);
    limpa();
    editando = v;
    rasc = x.text;
    pergunta = x.q || "";
    humor = x.mood ?? null;
    clima = x.clima ?? null;
    escrever();
    return false
  },
  cancela: () => limpa(),
  tirafoto: () => {
    if (anexo) anexo = null; else semf = true;
    previa();
    return false
  },
  humor: (v, b) => {
    humor = humor === +v ? null : +v;
    marca(b, humor != null);
    guardaRascunho();
    return false
  },
  climaq: (v, b) => {
    clima = clima === +v ? null : +v;
    marca(b, clima != null);
    guardaRascunho();
    return false
  },
  deld: v => perguntar("Apagar este registro?", () => {
    S.diary = S.diary.filter(x => x.id != v);
    if (editando == v) limpa();
    save()
  }),
  cfg: () => {
    aviso = "";
    editp = false;
    const d = $("#dlg");
    d.className = "tela abrindo";
    cfg();
    d.showModal()
  },
  tema: v => {
    suave();
    $("#dlg").classList.remove("abrindo");
    S.tema = +v;
    save();
    tema();
    cfg()
  },
  fechar: () => {
    const d = $("#dlg");
    if (!d.classList.contains("tela")) return d.close();
    d.classList.add("sai");
    setTimeout(() => {
      d.close();
      d.className = ""
    }, 300)
  }
};
