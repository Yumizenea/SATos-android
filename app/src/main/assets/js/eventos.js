// Eventos, lembretes e o livro do jardim

const quando_ = e => new Date(e.d + "T" + (e.h || "09:00"));
function eventosDia(k) {
  const l = S.eventos.filter(e => e.d == k).sort((a, b) => (a.h || "").localeCompare(b.h || ""));
  painel(`<h2>${new Date(k + "T12:00").toLocaleDateString(LOC(), { day: "numeric", month: "long" })}</h2>${l.map(e => `<div class="row evento"><b>${e.h || "--:--"}</b><span class="grow u">${esc(e.t)}${e.lembrar ? " •" : ""}</span>${btn("delev", e.id, ic("lixo"), "", "Apagar")}</div>`).join("") || "<p>Nenhum evento neste dia.</p>"}<input id="evt" maxlength="60" placeholder="Nome do evento" aria-label="Nome do evento"><input id="evh" type="time" aria-label="Horário"><label class="row"><input id="evl" type="checkbox" checked> Lembrar no horário</label><p id="erro" class="erro" role="alert"></p>${btn("addev", k, "Adicionar evento", "pri larga")}`)
}
function proximos() {
  const l = S.eventos.filter(e => e.d >= hoje()).sort((a, b) => (a.d + a.h).localeCompare(b.d + b.h)).slice(0, 3);
  return `<p><small>Toque em um dia para criar eventos e lembretes.</small></p>${l.map(e => `<button class="proximo" data-a="diaev" data-v="${e.d}"><b>${e.d.slice(8)}/${e.d.slice(5, 7)}</b> <span class="u">${esc(e.t)}</span></button>`).join("")}`
}
function nativoEv() {
  window.SATosAndroid?.eventos?.(JSON.stringify(S.eventos.filter(e => e.lembrar && quando_(e) > new Date()).map(e => ({ id: e.n, t: e.t, q: quando_(e).getTime() }))))
}
function lembrar() {
  if (window.SATosAndroid) return;
  for (const e of S.eventos) {
    const q = quando_(e);
    if (e.lembrar && !e.avisado && q <= new Date()) {
      e.avisado = true;
      save();
      if (new Date() - q < 864e5) {
        toast(e.t);
        try {
          if (window.Notification && Notification.permission == "granted") new Notification("SATos", { body: e.t, icon: LOGO })
        } catch (x) { }
      }
    }
  }
}
let pg = "missoes";
function pagina() {
  const h = hoje(), feitas = log(h).c.contador || 0;
  if (pg == "missoes") return `<h2><span>Nível</span> ${nivel()}</h2><span class="bar" style="height:10px;margin:0"><i style="width:${prontas() % 3 / 3 * 100}%"></i></span><div class="selo_"><span class="grow">Presente do dia</span>${S.presente == h ? "<b>Feito</b>" : btn("presente", "", "Receber", "pri")}</div><div class="selo_"><span class="grow"><span>Missão: 25 afirmações</span> (${Math.min(25, feitas)}/25)</span>${S.missao == h ? "<b>Feito</b>" : feitas >= 25 ? btn("missao", "", "Receber", "pri") : "<b>+15</b>"}</div><div class="selo_"><span class="grow">Plantas completas</span><b>${prontas()}</b></div><div class="selo_"><span class="grow">Success Stories</span><b>${S.flores}</b></div>`;
  if (pg == "loja") {
    const itens = lj == "terrenos" ? TERRENOS.map((t, i) => {
      const tem = S.terrenos.includes(t[0]);
      return `<button data-a="terreno" data-v="${i}" class="${S.terreno == i ? "on" : ""}"><i style="background:${t[2]};border-bottom:10px solid ${t[5]}"></i><b>${t[0]}</b><small>${S.terreno == i ? "<span>Em uso</span>" : tem ? "<span>Usar</span>" : t[1] + " <span>moedas</span>"}</small></button>`
    }) : DECO.filter(e => e[6] == lj).map(e => {
      const tem = S.deco.includes(e[0]), fora = S.off.includes(e[0]), trav = !tem && nivel() < (e[5] || 1);
      return `<button data-a="${fora ? "colocar" : "comprar"}" data-v="${e[0]}" ${(tem && !fora) || trav ? "disabled" : ""}><svg viewBox="-24 -46 48 52" width="52" height="56">${e[4]()}</svg><b>${e[0]}</b><small>${trav ? "<span>Nível</span> " + e[5] : !tem ? e[1] + " <span>moedas</span>" : fora ? "<span>Colocar</span>" : "<span>No jardim</span>"}</small></button>`
    });
    return `<h2>Lojinha do jardim</h2><p><b>${S.moedas}</b> <span>moedas</span></p><div class="row estilos">${Object.entries(ESTILOS).map(([k, n]) => btn("lj", k, n, lj == k ? "on" : "")).join("")}</div><div class="loja">${itens.join("")}</div>`
  }
  if (pg == "sementes") return `<h2>Próxima semente</h2><div class="loja"><button data-a="especie" data-v="-1" class="${S.especie < 0 ? "on" : ""}"><b>?</b><small>Surpresa</small></button>${ESPECIES.map((n, i) => liberada(i) ? `<button data-a="especie" data-v="${i}" class="${S.especie == i ? "on" : ""}">${mini(i)}<small>${n}</small></button>` : "").join("")}</div>`;
  if (pg == "album") {
    const v = vistas();
    return `<h2>Álbum de plantas</h2><p>${v.size}/${ESPECIES.length}</p><div class="loja">${ESPECIES.map((n, i) => `<div class="figura ${v.has(i) ? "" : "falta"}">${mini(i)}<small>${v.has(i) ? n : RARAS[i] && !liberada(i) ? `${RARAS[i]} ${tr("dias seguidos")}` : "???"}</small></div>`).join("")}</div>`
  }
  return `<h2>Como o jardim funciona?</h2><div class="estagios">${["Semente", "Brotinho", "Crescendo", "Prontinha!"].map((t, e) => `<div><svg viewBox="-24 -54 48 62" width="100%">${planta(0, 0, e, 3)}</svg><span>${t}</span></div>`).join("")}</div>` + [["Como planto?", "Use o contador. A sementinha aparece sozinha."], ["Como ela cresce?", "A cada 25 toques ou 5 minutos de ampulheta, ela sobe um degrau. São 3 degraus."], ["E as moedas?", "Planta pronta vale 10 moedas. Troque por enfeites na lojinha."], ["E a estrelinha?", "Marcou Success Story? Nasce uma planta com estrela."]].map(([q, r]) => `<p><b>${q}</b><br><span>${r}</span></p>`).join("")
}
function livro(p, virar) {
  const d = $("#dlg"),
    mesma = p == pg && d.open,
    y = mesma ? d.querySelector(".pag").scrollTop : 0,
    x = mesma ? d.querySelector(".estilos")?.scrollLeft || 0 : 0;
  pg = p;
  d.className = "livro" + (d.open ? "" : " abrindo");
  d.innerHTML = `<div class="marcas">${PAGS.map(([k, n]) => `<button data-a="pag" data-v="${k}" class="${pg == k ? "on" : ""}" aria-pressed="${pg == k}">${n}</button>`).join("")}</div><button class="xis" data-a="fechar" aria-label="${tr("Fechar")}">✕</button><div class="argolas" aria-hidden="true">${"<i></i>".repeat(7)}</div><div class="pag ${virar || ""}">${pagina()}</div>`;
  trad(d);
  if (!d.open) d.showModal();
  d.querySelector(".pag").scrollTop = y;
  const e = d.querySelector(".estilos");
  if (e) e.scrollLeft = x
}
