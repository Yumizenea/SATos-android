// Monta as frases de acordo com o tema e o idioma

const G = s => s.split("|").map(f => f + ".");
const TEMASP = [
  [/\b(amor|namor\w*|casament\w*|casar|relaciona\w*|crush|love|marr\w*|relationship|pareja|boda|novi[oa])\b/, "Amor"], [/\b(dinheiro|sal[aá]rio|renda|d[ií]vidas?|money|dinero|neg[oó]cio|empresa|salary|income|business|sueldo|debts?|deudas?)\b/, "Dinheiro"], [/\b(emprego|trabalho|vaga|carreira|est[aá]gio|job|work|career|trabajo|empleo)\b/, "Emprego"], [/\b(prova|vestibular|concurso|faculdade|estudos?|curso|enem|escola|exam|test|college|school|examen|universidad|estudios?)\b/, "Estudos"],
  [/\b(carro|moto|car|coche)\b/, G("As chaves já estão na minha mão|Dirijo com calma pelas ruas que escolho|O cheiro de novo me acompanha no caminho|Estacionar na porta de casa virou rotina|Os documentos estão no meu nome|Vou aonde quero, quando quero|Abasteço e sigo viagem com tranquilidade|O banco já está ajustado do meu jeito|Minha música toca durante o trajeto|A garagem tem dono, e sou eu")],
  [/\b(casa|apartamento|ap[eê]|lar|house|home|apartment|hogar|piso)\b/, G("Abro a porta com a minha própria chave|Cada cômodo tem o meu jeito|Durmo em paz no meu novo lar|O endereço já está no meu nome|Recebo quem eu amo na minha sala|Acordo e reconheço: este lugar é meu|A cozinha cheira a café na minha casa|A mudança terminou e tudo está no lugar|A luz da manhã entra pela minha janela|Aqui eu descanso de verdade")],
  [/\b(viagem|viajar|interc[aâ]mbio|trip|travel|viaje)\b/, G("Minha mala já está pronta|As passagens chegaram no meu nome|Caminho pelas ruas que sempre quis conhecer|Tiro fotos do lugar que imaginei|A viagem acontece com leveza|Já tenho histórias para contar|O passaporte está carimbado|Provo sabores novos com alegria|A hospedagem é confortável|O roteiro flui do melhor jeito")],
  [/\b(sa[uú]de|corpo|peso|academia|pele|cabelo|cura|health|body|skin|salud|cuerpo)\b/, G("Meu corpo responde bem aos meus cuidados|Olho no espelho com carinho|Acordo com disposição|Cuidar de mim é parte natural do dia|Meu corpo é a minha casa e está bem|Reconheço o meu próprio cuidado|Respiro com calma e leveza|Meu sono me restaura|Escolho o que me faz bem|A energia volta a cada manhã")],
  [/\b(cachorro|gato|gata|pet|filhote|dog|cat|puppy|perro|mascota)\b/, G("Meu novo companheiro já está em casa|Ouço as patinhas pela sala|Nós nos entendemos desde o primeiro dia|Tenho tempo e condições de cuidar bem|Chego em casa e há festa na porta|Nossa rotina é leve|A caminha dele tem um canto especial|O carinho é diário e mútuo")]];
const VERBO = {
  comprar: "comprei",
  passar: "passei",
  viajar: "viajei",
  ganhar: "ganhei",
  conquistar: "conquistei",
  conseguir: "consegui",
  morar: "moro",
  ter: "tenho",
  ser: "sou",
  estar: "estou",
  viver: "vivo",
  emagrecer: "emagreci",
  aprender: "aprendi",
  abrir: "abri",
  casar: "casei",
  fazer: "fiz",
  ir: "fui",
  entrar: "entrei",
  mudar: "mudei",
  trabalhar: "trabalhei",
  estudar: "estudei",
  receber: "recebi",
  vender: "vendi",
  pagar: "paguei",
  quitar: "quitei",
  encontrar: "encontrei",
  terminar: "terminei",
  publicar: "publiquei",
  lançar: "lancei",
  construir: "construí",
  reformar: "reformei",
  adotar: "adotei",
  namorar: "namoro",
  falar: "falo",
  dirigir: "dirijo",
  dormir: "durmo"
};
const G_P = ["Eu já {f}", "É real: eu {f}", "Que alegria lembrar que {f}", "Respiro em paz, porque já {f}", "Quem me conhece já sabe que {f}", "Hoje posso dizer com calma: {f}", "Olho para trás e vejo que {f}", "Está feito, eu {f}", "Sorrio ao contar que {f}", "Aconteceu do jeito certo: eu {f}", "Guardo a lembrança de quando {f}", "Sim, eu {f}", "Adormeço sabendo que {f}", "É parte da minha história: {f}"];
const G_A = ["Eu {f}", "É real: eu {f}", "Com toda a calma, eu {f}", "É tão natural que eu {f}", "Que bom saber que {f}", "Sim, eu {f}", "Hoje é verdade: eu {f}", "Adormeço sabendo que {f}", "Quem me conhece já sabe que {f}", "Sorrio porque {f}"];
const G_N = ["Sobre {t}: já está tudo certo|{t}: isso já faz parte da minha vida|{t}: eu vejo, sinto e reconheço como real|Quando o assunto é {t}, o resultado já chegou|{t}: está decidido a meu favor|Penso em {t} e sinto calma|{t}: já posso comemorar|No que diz respeito a {t}, eu já tenho o que queria|{t}: virou rotina boa|Falo de {t} com a naturalidade de quem já vive isso|{t}: o que eu esperava aconteceu|Adormeço em paz sobre {t}|{t}: é meu jeito de viver agora|Em matéria de {t}, tudo flui|{t}: a resposta foi sim|Cada detalhe de {t} se encaixa|{t}: eu já escolhi e já recebi|Lembro com carinho de quando {t} virou realidade|{t}: não há mais espera|Sorrio ao pensar em {t}"][0].split("|");
const BANCO = [GRANDE, EN_ES[0], EN_ES[1]], frasesCat = k => BANCO[S.lang][k];
const VERBOS = [VERBO, {
  buy: "bought",
  get: "got",
  pass: "passed",
  travel: "traveled",
  win: "won",
  achieve: "achieved",
  live: "live",
  have: "have",
  be: "am",
  move: "moved",
  learn: "learned",
  open: "opened",
  marry: "married",
  make: "made",
  go: "went",
  start: "started",
  finish: "finished",
  receive: "received",
  sell: "sold",
  pay: "paid",
  find: "found",
  publish: "published",
  build: "built",
  adopt: "adopted",
  study: "studied",
  work: "work",
  drive: "drive",
  sleep: "sleep"
},
  {
    comprar: "compré",
    aprobar: "aprobé",
    pasar: "pasé",
    viajar: "viajé",
    ganar: "gané",
    conquistar: "conquisté",
    lograr: "logré",
    conseguir: "conseguí",
    vivir: "vivo",
    tener: "tengo",
    ser: "soy",
    estar: "estoy",
    mudar: "mudé",
    aprender: "aprendí",
    abrir: "abrí",
    casar: "casé",
    hacer: "hice",
    ir: "fui",
    entrar: "entré",
    trabajar: "trabajé",
    estudiar: "estudié",
    recibir: "recibí",
    vender: "vendí",
    pagar: "pagué",
    encontrar: "encontré",
    terminar: "terminé",
    publicar: "publiqué",
    construir: "construí",
    adoptar: "adopté",
    dormir: "duermo",
    conducir: "conduzco"
  }];
const PRESENTE = ["tenho", "sou", "estou", "moro", "vivo", "namoro", "falo", "dirijo", "durmo", "live", "have", "am", "work", "drive", "sleep", "tengo", "soy", "estoy", "duermo", "conduzco"];
const QUERO = [/^(eu )?(quero|queria|desejo|preciso|vou|gostaria de) /i, /^(i )?(want to|wish to|would like to|need to|will|am going to|to|want|wish for) /i, /^(yo )?(quiero|deseo|necesito|voy a|me gustaría) /i];
function gera(texto) {
  const L = S.lang,
    t = (texto || "").trim().replace(/[.!]+$/, "").replace(QUERO[L], ""),
    b = t.toLowerCase(),
    maius = x => x.charAt(0).toUpperCase() + x.slice(1),
    ponto = x => maius(x) + ".";
  if (!t) return BANCO[L].Objetos;
  const molde = (pt, i) => (L ? i[["en", "es"][L - 1]] : pt).split("|");
  if (t.split(/\s+/).length >= 4 && /^(eu|meu|minha|já|sou|tenho|i|my|yo|mi|ya|soy|tengo)\s|\s(já|é|sou|tenho|is|am|es|soy|ya)\s/i.test(t)) return molde("{f}|Já está feito: {f}|Repito com calma: {f}|Antes de dormir, confirmo: {f}|É verdade para mim: {f}", NOITE).map(x => ponto(x.replace("{f}", () => x == "{f}" ? t : t.replace(/^(Eu|Minha|Meu|Já|Sou|Tenho|My|Mi|Yo|Ya|Soy|Tengo)(?=\s)/, w => w.toLowerCase()))));
  const m = b.match(/^(me )?(\S+)(.*)$/);
  if (m) {
    let pal = m[2], refl = m[1] || "", ini = (m[1] || "").length + m[2].length;
    if (L == 2 && pal.endsWith("me") && VERBOS[2][pal.slice(0, -2)]) {
      pal = pal.slice(0, -2);
      refl = "me "
    }
    const v = VERBOS[L][pal];
    if (v) {
      let resto = t.slice(ini).replace(/\bseu\b/g, "meu").replace(/\bsua\b/g, "minha");
      if (L == 1) resto = resto.replace(/\byour\b/g, "my");
      if (L == 2) resto = resto.replace(/\bsu\b/g, "mi").replace(/\btu\b/g, "mi");
      const f = refl + v + resto, pres = PRESENTE.includes(v);
      return (pres ? molde(G_A.join("|"), GA) : molde(G_P.join("|"), GP)).map(x => ponto(x.replace("{f}", () => f)))
    }
  }
  const k = TEMASP.find(x => x[0].test(b)),
    gn = molde(G_N.join("|"), GN).map(x => ponto(x.replace("{t}", () => t)));
  if (k) {
    if (typeof k[1] == "string") return BANCO[L][k[1]];
    const n = ["carro", "casa", "viagem", "saude", "pet"][TEMASP.filter(x => typeof x[1] != "string").indexOf(k)];
    return [...(L ? G(ESPECIAL[n][L - 1]) : k[1]), ...gn.slice(0, 10)]
  }
  return gn
}
function frasesSono() {
  if (S.cat == "Fixa") return gera(S.frase);
  if (S.cat == "Proprio") return gera(S.proprio);
  if (S.cat) return frasesCat(S.cat);
  const l = S.manifs.filter(m => !m.sucesso).flatMap(m => gera(m.text).slice(0, 3));
  return l.length ? [...l, ...SONO.map(tr)] : SONO.map(tr)
}
const embaralha = l => {
  l = [...l];
  for (let i = l.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [l[i], l[j]] = [l[j], l[i]]
  }
  return l
};
