// Listas fixas: temas, métodos, frases curtas e opções

const TEMAS = [
  [
    "Oliva noturna",
    "F4F2E4 E2DFAE 6F7020 2C3226 C3C449",
    0,
    1,
    2,
    3,
    4
  ],
  [
    "Jardim de maçã",
    "F6F1EC ECC9D9 A8323F 3F4A32 E8939C",
    0,
    1,
    2,
    3,
    4
  ],
  [
    "Brasa violeta",
    "FAF0EA EBCFD9 9A3A14 43204A F08A5C",
    0,
    1,
    2,
    3,
    4
  ],
  [
    "Tangerina",
    "FBF5E4 F2DC9A B9660A 4A4408 F2A93B",
    0,
    1,
    2,
    3,
    4
  ],
  [
    "Café e creme",
    "F7F2E6 E8DFB8 5A3A34 2B1D1C DCCB96",
    0,
    1,
    2,
    3,
    4
  ],
  [
    "Pêssego em flor",
    "FFF4E6 FBD9A0 C9650C 5A3210 FFB24D",
    0,
    1,
    2,
    3,
    4
  ],
  [
    "Neon pop",
    "FFF9E0 FBE76A C81D74 2A1A24 FF6FB4",
    0,
    1,
    2,
    3,
    4
  ],
  [
    "Lago e rubi",
    "F2F1EA CFE0D8 A71F2C 17403C 6CC0B2",
    0,
    1,
    2,
    3,
    4
  ],
  [
    "Cacau malva",
    "F7EFF2 E3C7D8 7D4A6D 3A1C22 D59BC0",
    0,
    1,
    2,
    3,
    4
  ],
  [
    "Ameixa doce",
    "FBEFF2 F6C3CB 7A2C55 3F1832 F49AAA",
    0,
    1,
    2,
    3,
    4
  ],
  [
    "Framboesa",
    "FAF3EA F3DCC6 C4226F 1E1C38 FF77B4",
    0,
    1,
    2,
    3,
    4
  ],
  [
    "Laguna rosé",
    "F5F2E8 DCD8B4 12707C 123E46 E6A0A8",
    0,
    1,
    2,
    3,
    4
  ],
  [
    "Marinho e aço",
    "EEF2F5 C9D3D8 2F6690 152F44 8FBFE0",
    0,
    1,
    2,
    3,
    4
  ],
  [
    "Azul chiclete",
    "F1F6FA F9C6D7 2C5F7C 17384B FF8FB6",
    0,
    1,
    2,
    3,
    4
  ],
  [
    "Laço vermelho",
    "F9F6F2 DDE0D2 B42A24 35302C F0776C",
    0,
    1,
    2,
    3,
    4
  ],
  [
    "Noite carmim",
    "F0F1EC C6CAB4 B5222C 1F2C34 F06670",
    0,
    1,
    2,
    3,
    4
  ]
];

const MET = {
  "robo": "Afirmação robótica",
  "supo": "Suposição, já é meu",
  "vision": "Vision board"
};

const FRASES = {
  "Amor": [
    "Eu sou profundamente amada",
    "Meu relacionamento é leve e recíproco",
    "Sou escolhida todos os dias"
  ],
  "Dinheiro": [
    "O dinheiro já é abundante na minha vida",
    "Minhas contas estão pagas com folga",
    "Eu sou próspera"
  ],
  "Carreira": [
    "Eu já ocupo o trabalho que desejo",
    "Meu talento é reconhecido e bem pago",
    "Sou referência no que faço"
  ],
  "Saúde": [
    "Meu corpo está cheio de vitalidade",
    "Eu durmo bem e acordo disposta",
    "Cuidar de mim é natural"
  ],
  "Autoestima": [
    "Eu me acho linda",
    "Sou segura de quem sou",
    "Minha presença tem valor"
  ],
  "Meu assunto": []
};

const GER = {
  "Amor": [
    "Eu sou profundamente amada",
    "Vivo um amor leve e recíproco",
    "Sou escolhida todos os dias",
    "Meu relacionamento é seguro e feliz",
    "O amor me procura e fica"
  ],
  "Dinheiro": [
    "O dinheiro já é abundante na minha vida",
    "Minhas contas estão pagas com folga",
    "Eu sou próspera",
    "Recebo dinheiro com facilidade",
    "Sempre sobra dinheiro para mim"
  ],
  "Emprego": [
    "Eu já tenho o emprego que desejo",
    "Sou bem paga pelo meu talento",
    "Fui contratada e me sinto em casa",
    "Meu trabalho é reconhecido",
    "Ótimas propostas chegam até mim"
  ],
  "Estudos": [
    "Eu aprendo com facilidade",
    "Já fui aprovada",
    "Minha concentração é firme",
    "Minhas notas são excelentes",
    "Lembro de tudo o que estudo"
  ],
  "Objetos": [
    "O que eu quero já é meu",
    "Já uso o objeto que desejava",
    "Ele está em minhas mãos",
    "Comprar o que desejo é simples para mim",
    "Minha conquista já chegou"
  ],
  "Proprio": [
    "Quando o assunto é {t}, já está feito",
    "Em {t}, eu já cheguei onde queria",
    "Minha vitória em {t} já é real",
    "Já vivo a realidade que desejo em {t}",
    "Meu sucesso em {t} é natural",
    "Tudo sobre {t} se resolve a meu favor"
  ]
};

const SONO = [
  "Eu descanso em paz porque o que desejo já é meu",
  "Enquanto eu durmo, tudo se organiza a meu favor",
  "Meu corpo relaxa e minha mente aceita a minha nova realidade",
  "Eu já vivo a vida que imaginei para mim",
  "Cada respiração me lembra que já está feito",
  "Amanhã eu acordo dentro da realidade que escolhi"
];

const PERGUNTAS = [
  "Como foi viver hoje o que você deseja, como se já fosse seu?",
  "Descreva o seu dia ideal como se ele tivesse acabado de acontecer.",
  "Que sinal de que já é seu você percebeu hoje?",
  "O que a sua versão que já conseguiu faria amanhã?",
  "Conte uma pequena vitória de hoje.",
  "Qual pensamento você escolhe repetir a partir de agora?",
  "Imagine a mensagem que confirma o seu desejo. O que ela diz?"
];

const COMO = {
  "robo": "Repetir várias vezes",
  "supo": "Sentir que já é seu",
  "vision": "Olhar uma imagem"
};

const EXEMPLOS = {
  "ex1": [
    "Eu sou profundamente amada",
    "I am deeply loved",
    "Soy profundamente amada"
  ],
  "ex2": [
    "Minha casa nova já é minha",
    "My new home is already mine",
    "Mi casa nueva ya es mía"
  ]
};

const TERRENOS = [
  [
    "Grama",
    0,
    "#a4d445",
    "#b3df52",
    "#6da92c",
    "#80542c",
    "#694221"
  ],
  [
    "Neve",
    60,
    "#e6eef6",
    "#f4f8fc",
    "#c3d5e8",
    "#8b7260",
    "#735e50"
  ],
  [
    "Sakura",
    60,
    "#f6c3d3",
    "#fad3df",
    "#e596b0",
    "#8a5a45",
    "#73483a"
  ],
  [
    "Jardim sombrio",
    80,
    "#5b4a6e",
    "#675579",
    "#43345a",
    "#3a2a35",
    "#2e212b"
  ],
  [
    "Praia",
    50,
    "#f0dca6",
    "#f6e6b8",
    "#d9bd7a",
    "#b58e5a",
    "#9a774a"
  ],
  [
    "Outono",
    50,
    "#d9a44a",
    "#e6b65a",
    "#b9742e",
    "#7a4c2c",
    "#643d22"
  ]
];

const ESTILOS = {
  "fofo": "Fofo",
  "gotico": "Gótico",
  "rococo": "Rococó",
  "vintage": "Vintage",
  "minimalista": "Minimalista",
  "estacoes": "Estações",
  "terrenos": "Terrenos"
};

const PAGS = [
  [
    "missoes",
    "Jornada"
  ],
  [
    "loja",
    "Loja"
  ],
  [
    "sementes",
    "Sementes"
  ],
  [
    "album",
    "Álbum"
  ],
  [
    "ajuda",
    "Ajuda"
  ]
];
