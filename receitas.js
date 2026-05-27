const receitas = [
  {
    id: 1,
    nome: "X-Bolo Clássico",
    emoji: "🍫",
    tempo: "35 min",
    rendimento: "4 unidades",
    dificuldade: "Fácil",
    youtubeId: "wqEcqnYX32o",
    ingredientes: [
      "BASE: 200g de biscoito maisena triturado",
      "BASE: 80g de manteiga sem sal derretida",
      "BRIGADEIRO: 1 lata de leite condensado (395g)",
      "BRIGADEIRO: 3 colheres de sopa de chocolate em pó 50%",
      "BRIGADEIRO: 1 caixinha de creme de leite (200g)",
      "CREME NINHO: 1 lata de leite condensado (395g)",
      "CREME NINHO: 4 colheres de sopa de leite em pó Ninho",
      "CREME NINHO: 1 caixinha de creme de leite (200g)",
      "MONTAGEM: Doce de leite a gosto",
      "MONTAGEM: Chocolate granulado para finalizar"
    ],
    preparo: [
      "BASE: Triture os biscoitos no liquidificador até virar farinha fina. Misture com a manteiga derretida até formar uma massa que gruda ao apertar. Reserve.",
      "BRIGADEIRO: Em uma tigela, misture o leite condensado, o chocolate em pó e o creme de leite até ficar homogêneo. Leve à geladeira por 30 minutos para firmar. Modele em discos com ajuda de aro ou cortador.",
      "CREME NINHO: Bata no mixer o leite condensado, o leite em pó e o creme de leite até ficar cremoso e firme. Reserve na geladeira.",
      "BASE: Pressione a mistura de biscoito em aros de 8cm formando discos de 1cm de altura. Leve ao freezer por 10 minutos para firmar.",
      "MONTAGEM: Sobre um disco de base, coloque uma camada de doce de leite, o disco de brigadeiro moldado, uma colher generosa de creme ninho.",
      "MONTAGEM: Cubra com outro disco de base. Finalize com creme ninho por cima e chocolate granulado.",
      "Embale em papel chumbo ou coloque em caixinhas. Mantenha refrigerado até a hora de vender."
    ]
  },
  {
    id: 2,
    nome: "X-Bolo de Pistache",
    emoji: "🟢",
    tempo: "40 min",
    rendimento: "4 unidades",
    dificuldade: "Médio",
    youtubeId: "4tJL-KhHn88",
    ingredientes: [
      "BASE: 200g de biscoito amanteigado triturado",
      "BASE: 80g de manteiga sem sal derretida",
      "RECHEIO: 1 lata de leite condensado (395g)",
      "RECHEIO: 100g de pasta de pistache (ou amendoim para versão econômica)",
      "RECHEIO: 1 caixinha de creme de leite (200g)",
      "CREME TOPO: 200g de cream cheese",
      "CREME TOPO: 3 colheres de sopa de pasta de pistache",
      "CREME TOPO: 2 colheres de sopa de açúcar de confeiteiro",
      "MONTAGEM: Pistache triturado para decorar",
      "MONTAGEM: Chocolate branco derretido (opcional)"
    ],
    preparo: [
      "BASE: Triture os biscoitos amanteigados e misture com a manteiga derretida. Modele em discos de 8cm usando aro. Leve ao freezer por 10 minutos.",
      "RECHEIO: Misture bem o leite condensado, a pasta de pistache e o creme de leite em uma tigela. Leve à geladeira por 1 hora até firmar o suficiente para modelar.",
      "RECHEIO: Com o recheio firme, modele em discos do mesmo tamanho da base. Reserve no freezer por 10 minutos.",
      "CREME TOPO: Bata o cream cheese com a pasta de pistache e o açúcar até ficar cremoso e uniforme. Coloque em manga de confeitar.",
      "MONTAGEM: Disco de base + creme pistache + disco de recheio + creme pistache em espiral.",
      "MONTAGEM: Cubra com outro disco de base. Aplique creme no topo e laterais. Finalize com pistache triturado.",
      "Refrigere por 20 minutos antes de embalar. Vende por R$35 a R$50 a unidade."
    ]
  },
  {
    id: 3,
    nome: "X-Bolo Morango com Ninho",
    emoji: "🍓",
    tempo: "30 min",
    rendimento: "4 unidades",
    dificuldade: "Fácil",
    youtubeId: "CiNfrsDrY7A",
    ingredientes: [
      "BASE: 200g de biscoito maisena triturado",
      "BASE: 80g de manteiga derretida",
      "CREME NINHO: 1 lata de leite condensado (395g)",
      "CREME NINHO: 5 colheres de sopa de leite em pó Ninho",
      "CREME NINHO: 1 caixinha de creme de leite (200g)",
      "CREME NINHO: 1 colher de sopa de manteiga",
      "MONTAGEM: 300g de morangos frescos fatiados",
      "MONTAGEM: Doce de leite para base",
      "MONTAGEM: Leite em pó para polvilhar",
      "MONTAGEM: Granulado branco para finalizar"
    ],
    preparo: [
      "BASE: Triture os biscoitos e misture com a manteiga derretida. Modele em discos usando aro de 8cm. Pressione bem e leve ao freezer por 10 minutos.",
      "CREME NINHO: Bata todos os ingredientes no mixer até obter um creme espesso e brilhoso. Leve à geladeira por 30 minutos.",
      "MORANGOS: Lave, seque e fatie os morangos em rodelas de 5mm. Reserve.",
      "MONTAGEM: Aplique uma fina camada de doce de leite no disco de base.",
      "MONTAGEM: Coloque uma camada generosa de creme ninho. Disponha os morangos fatiados cobrindo todo o creme.",
      "MONTAGEM: Aplique mais uma camada de creme ninho sobre os morangos. Cubra com o segundo disco de base.",
      "FINALIZAÇÃO: Cubra o topo com creme ninho, decore com morango inteiro e polvilhe leite em pó. Refrigere antes de embalar."
    ]
  },
  {
    id: 4,
    nome: "X-Bolo Nutella Crocante",
    emoji: "🌰",
    tempo: "30 min",
    rendimento: "4 unidades",
    dificuldade: "Fácil",
    youtubeId: "ex7hozhvKK4",
    ingredientes: [
      "BASE: 200g de biscoito recheado de chocolate triturado (com recheio)",
      "BASE: 60g de manteiga derretida",
      "CREME: 200g de Nutella",
      "CREME: 200g de cream cheese",
      "CREME: 2 colheres de sopa de açúcar de confeiteiro",
      "CROCANTE: 100g de Nutella para a camada crocante",
      "CROCANTE: 100g de sucrilhos ou corn flakes levemente amassados",
      "MONTAGEM: Nutella extra para cobrir",
      "MONTAGEM: Avelã triturada para decorar",
      "MONTAGEM: Chocolate meio amargo ralado"
    ],
    preparo: [
      "BASE: Triture os biscoitos recheados com tudo (inclusive o recheio). Misture com a manteiga. Modele em discos e leve ao freezer.",
      "CROCANTE: Misture a Nutella com os sucrilhos levemente amassados. Espalhe em uma assadeira forrada com papel manteiga e leve ao freezer por 20 minutos até firmar. Quebre em pedaços do tamanho do aro.",
      "CREME: Bata o cream cheese com a Nutella e o açúcar até ficar uniforme e cremoso. Coloque em manga.",
      "MONTAGEM: Disco de base + creme de Nutella + disco crocante de Nutella + creme de Nutella.",
      "MONTAGEM: Tampe com segundo disco de base. Cubra o topo com Nutella pura derramada.",
      "FINALIZAÇÃO: Polvilhe avelã triturada e chocolate ralado. Refrigere por 15 minutos.",
      "Dica: O crocante precisa ficar entre camadas para manter a textura. Não deixe na geladeira por mais de 6 horas."
    ]
  },
  {
    id: 5,
    nome: "X-Bolo Prestígio",
    emoji: "🥥",
    tempo: "35 min",
    rendimento: "4 unidades",
    dificuldade: "Fácil",
    youtubeId: "uRTzgoBQYMA",
    ingredientes: [
      "BASE: 200g de biscoito de chocolate triturado",
      "BASE: 80g de manteiga derretida",
      "RECHEIO COCO: 1 lata de leite condensado (395g)",
      "RECHEIO COCO: 100g de coco ralado úmido adoçado",
      "RECHEIO COCO: 1 caixinha de creme de leite (200g)",
      "COBERTURA CHOCOLATE: 200g de chocolate meio amargo picado",
      "COBERTURA CHOCOLATE: 1 caixinha de creme de leite (200g)",
      "MONTAGEM: Coco ralado tostado para decorar",
      "MONTAGEM: Chocolate granulado escuro",
      "MONTAGEM: Cereja ao marrasquino (opcional)"
    ],
    preparo: [
      "BASE: Triture os biscoitos de chocolate e misture com a manteiga. Modele discos de 8cm e leve ao freezer por 10 minutos.",
      "RECHEIO COCO: Misture o leite condensado, o coco ralado e o creme de leite em uma tigela. Leve à geladeira por 1 hora. Com o recheio frio, modele em discos. Reserve no freezer.",
      "GANACHE: Derreta o chocolate picado em banho-maria frio (tigela sobre água morna, não fervente) ou em microondas em intervalos de 30s. Misture com o creme de leite até ficar liso e brilhante.",
      "MONTAGEM: Base de chocolate + disco de recheio de coco + ganache de chocolate.",
      "MONTAGEM: Segundo disco de base por cima. Cubra tudo com a ganache de chocolate.",
      "FINALIZAÇÃO: Polvilhe coco tostado, chocolate granulado e coloque a cereja no topo. Refrigere por 20 minutos.",
      "Sabor que lembra Prestígio. Vende muito em datas comemorativas."
    ]
  },
  {
    id: 6,
    nome: "X-Bolo Doce de Leite",
    emoji: "🍮",
    tempo: "25 min",
    rendimento: "4 unidades",
    dificuldade: "Fácil",
    youtubeId: "mFql_NoOmwE",
    ingredientes: [
      "BASE: 200g de biscoito maisena triturado",
      "BASE: 80g de manteiga derretida",
      "RECHEIO: 400g de doce de leite cremoso de boa qualidade",
      "RECHEIO: 200g de cream cheese",
      "RECHEIO: 2 colheres de sopa de leite em pó",
      "CREME TOPO: 1 caixinha de creme de leite (200g)",
      "CREME TOPO: 3 colheres de sopa de doce de leite",
      "MONTAGEM: Doce de leite para regar",
      "MONTAGEM: Flor de sal para finalizar",
      "MONTAGEM: Caramelo em pó ou biscoito Toffee triturado"
    ],
    preparo: [
      "BASE: Triture os biscoitos e misture com a manteiga derretida. Modele em discos de 8cm. Leve ao freezer por 10 minutos.",
      "RECHEIO: Bata o cream cheese com o doce de leite e o leite em pó no mixer até ficar uniforme. Leve à geladeira por 30 minutos para firmar.",
      "CREME TOPO: Misture o creme de leite com o doce de leite até obter consistência de chantilly firme. Reserve na geladeira.",
      "RECHEIO: Com o recheio firme, modele em discos usando o mesmo aro das bases. Reserve.",
      "MONTAGEM: Disco de base + fio de doce de leite + disco de recheio + creme topo.",
      "MONTAGEM: Segundo disco de base. Cubra com creme topo em espiral.",
      "FINALIZAÇÃO: Pitada de flor de sal no centro e biscoito toffee triturado. O contraste salgado-doce é o diferencial."
    ]
  },
  {
    id: 7,
    nome: "X-Bolo Maracujá",
    emoji: "🌼",
    tempo: "40 min",
    rendimento: "4 unidades",
    dificuldade: "Médio",
    youtubeId: "EyIjjCkaFGw",
    ingredientes: [
      "BASE: 200g de biscoito maisena triturado",
      "BASE: 80g de manteiga derretida",
      "MOUSSE MARACUJÁ: 1 lata de leite condensado (395g)",
      "MOUSSE MARACUJÁ: 1 caixinha de creme de leite (200g)",
      "MOUSSE MARACUJÁ: 100ml de suco concentrado de maracujá",
      "MOUSSE MARACUJÁ: 1 envelope de gelatina em pó sem sabor",
      "MOUSSE MARACUJÁ: 50ml de água morna para dissolver a gelatina",
      "CREME NINHO: 1 lata de leite condensado (395g)",
      "CREME NINHO: 4 colheres de leite em pó Ninho",
      "MONTAGEM: Calda de maracujá (suco + açúcar) para finalizar"
    ],
    preparo: [
      "GELATINA: Dissolva a gelatina sem sabor em 50ml de água morna. Misture bem e reserve por 5 minutos.",
      "MOUSSE: No liquidificador, bata o leite condensado, o creme de leite e o suco de maracujá. Adicione a gelatina dissolvida e bata mais 1 minuto.",
      "MOUSSE: Despeje em formas redondas de silicone de 7cm. Leve ao freezer por 2 horas até firmar completamente.",
      "BASE: Triture os biscoitos, misture com a manteiga e modele discos. Leve ao freezer por 10 minutos.",
      "CREME NINHO: Bata todos os ingredientes no mixer até ficar cremoso. Reserve.",
      "MONTAGEM: Disco de base + creme ninho + disco de mousse de maracujá (desenformado gelado) + creme ninho.",
      "MONTAGEM: Segundo disco de base. Cubra com creme ninho e regue com calda de maracujá. Sirva gelado."
    ]
  },
  {
    id: 8,
    nome: "X-Bolo Red Velvet",
    emoji: "❤️",
    tempo: "35 min",
    rendimento: "4 unidades",
    dificuldade: "Médio",
    youtubeId: "W2NEY5zf9es",
    ingredientes: [
      "BASE VERMELHA: 200g de biscoito maisena triturado",
      "BASE VERMELHA: 80g de manteiga derretida",
      "BASE VERMELHA: 1 colher de chá de corante vermelho em gel",
      "BASE VERMELHA: 1 colher de sopa de cacau em pó",
      "CREAM CHEESE FROSTING: 200g de cream cheese gelado",
      "CREAM CHEESE FROSTING: 100g de manteiga sem sal em temperatura ambiente",
      "CREAM CHEESE FROSTING: 150g de açúcar de confeiteiro peneirado",
      "RECHEIO: 200g de brigadeiro branco pronto (sem fogo)",
      "MONTAGEM: Migalhas de biscoito vermelho para decorar",
      "MONTAGEM: Raspas de chocolate branco"
    ],
    preparo: [
      "BASE VERMELHA: Triture os biscoitos e misture com a manteiga, o corante vermelho e o cacau em pó. A massa deve ficar visivelmente vermelha. Modele discos de 8cm. Freezer por 10 minutos.",
      "BRIGADEIRO BRANCO SEM FOGO: Misture 1 lata de leite condensado + 2 colheres de manteiga + 3 colheres de leite em pó. Leve à geladeira por 1 hora. Modele em discos.",
      "CREAM CHEESE FROSTING: Bata a manteiga até ficar branca e cremosa (5 min). Adicione o cream cheese gelado e bata mais. Adicione o açúcar peneirado aos poucos até ficar firme.",
      "MONTAGEM: Disco base vermelho + frosting de cream cheese + disco de brigadeiro branco + frosting.",
      "MONTAGEM: Segundo disco vermelho por cima. Cubra completamente com o frosting de cream cheese.",
      "FINALIZAÇÃO: Polvilhe migalhas da base vermelha sobre o frosting branco. O contraste vermelho e branco é o diferencial visual para venda.",
      "Dica visual: Corte um ao meio antes de fotografar para redes — o interior vermelho e branco viraliza fácil."
    ]
  },
  {
    id: 9,
    nome: "X-Bolo Paçoca",
    emoji: "🥜",
    tempo: "30 min",
    rendimento: "4 unidades",
    dificuldade: "Fácil",
    youtubeId: "se-3jG5Wn90",
    ingredientes: [
      "BASE: 200g de paçoca triturada (aprox. 10 paçocas)",
      "BASE: 60g de manteiga derretida",
      "BASE: 2 colheres de sopa de leite em pó",
      "BRIGADEIRO PAÇOCA: 1 lata de leite condensado (395g)",
      "BRIGADEIRO PAÇOCA: 1 caixinha de creme de leite (200g)",
      "BRIGADEIRO PAÇOCA: 4 paçocas esfareladas",
      "BRIGADEIRO PAÇOCA: 3 colheres de pasta de amendoim cremosa",
      "COBERTURA: 200g de chocolate ao leite picado",
      "COBERTURA: 1 caixinha de creme de leite (200g)",
      "MONTAGEM: Paçoca esfarelada e amendoim torrado para decorar"
    ],
    preparo: [
      "BASE: Triture as paçocas (já são naturalmente secas, não precisam de muita manteiga). Misture com a manteiga e o leite em pó. Modele em discos firmes. Freezer por 10 minutos.",
      "BRIGADEIRO PAÇOCA SEM FOGO: Misture o leite condensado, o creme de leite, as paçocas esfareladas e a pasta de amendoim. Bata bem até ficar homogêneo. Leve à geladeira por 1h. Modele em discos.",
      "GANACHE AO LEITE: Derreta o chocolate em banho-maria morno ou microondas (30s em 30s). Misture com o creme de leite até ganache lisa.",
      "MONTAGEM: Disco de paçoca + brigadeiro de paçoca + fio de ganache + disco de paçoca.",
      "MONTAGEM: Cubra o topo e laterais com a ganache ao leite.",
      "FINALIZAÇÃO: Esfarele paçoca por cima e finalize com amendoim torrado. O visual rústico é o charme.",
      "Perfeito para vender na época de festa junina. Ticket médio: R$30 a R$40."
    ]
  },
  {
    id: 10,
    nome: "X-Bolo Dubai",
    emoji: "✨",
    tempo: "45 min",
    rendimento: "4 unidades",
    dificuldade: "Médio",
    youtubeId: "WSLkoZMBO1M",
    ingredientes: [
      "BASE: 200g de biscoito amanteigado triturado",
      "BASE: 80g de manteiga derretida",
      "RECHEIO DUBAI: 100g de pasta de pistache (ou 150g de amendoim + 1 col. extrato baunilha)",
      "RECHEIO DUBAI: 100g de farinha de tapioca torrada na frigideira até dourar (substitui o kataifi)",
      "RECHEIO DUBAI: 3 colheres de sopa de manteiga",
      "RECHEIO DUBAI: 1 pitada de sal",
      "CREME: 1 lata de leite condensado (395g)",
      "CREME: 200g de cream cheese",
      "CREME: 3 colheres de pasta de pistache",
      "MONTAGEM: Chocolate meio amargo derretido para cobrir",
      "MONTAGEM: Pistache triturado e folha de ouro comestível (opcional)"
    ],
    preparo: [
      "CROCANTE DUBAI SEM FOGO: Torre a farinha de tapioca em frigideira sem óleo, mexendo sempre por 5 minutos até dourar. Deixe esfriar completamente.",
      "CROCANTE: Misture a tapioca tostada com a pasta de pistache, a manteiga derretida e o sal. A mistura deve ficar granulada e crocante. Reserve.",
      "BASE: Triture os biscoitos, misture com a manteiga. Modele discos e leve ao freezer por 10 minutos.",
      "CREME: Bata o cream cheese com o leite condensado e a pasta de pistache até ficar cremoso. Leve à geladeira por 30 minutos.",
      "MONTAGEM: Disco de base + creme de pistache + camada generosa do crocante Dubai + creme de pistache.",
      "MONTAGEM: Segundo disco de base. Cubra com chocolate meio amargo derretido e morno (não quente).",
      "FINALIZAÇÃO: Enquanto o chocolate ainda está úmido, coloque o crocante Dubai por cima e polvilhe pistache triturado. O custo é maior, mas vende de R$45 a R$65 cada."
    ]
  }
];
