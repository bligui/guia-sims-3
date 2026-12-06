/**
 * Dados de Shang Simla (China). Roda com: node scripts/dados/shang-simla.cjs
 * Substitui as entradas de Shang Simla em destinos, aventuras, tumbas e colecionáveis
 * (pode rodar de novo sem duplicar). Texto escrito por nós a partir das fontes listadas.
 */
const fs = require('fs');
const path = require('path');
const pasta = path.join(__dirname, '..', '..', 'src', 'data');
const ler = (f) => JSON.parse(fs.readFileSync(path.join(pasta, f), 'utf8'));
const gravar = (f, d) => fs.writeFileSync(path.join(pasta, f), JSON.stringify(d, null, 2) + '\n');

const VM = ['VM'];
const F_OPP = { titulo: 'The Sims Wiki: Opportunity/China', url: 'https://sims.fandom.com/wiki/Opportunity/China' };
const F_CARL = { titulo: "Carl's Sims 3 Guide: China", url: 'https://www.carls-sims-3-guide.com/worldadventures/china/' };
const F_TUMBAS = { titulo: 'The Sims Wiki: Game guide: Completing tombs', url: 'https://sims.fandom.com/wiki/Game_guide:Completing_tombs' };
const F_PT = { titulo: 'The Sims Wiki (PT-BR): Shang Simla', url: 'https://sims.fandom.com/pt-br/wiki/Shang_Simla' };
const F_COL = { titulo: 'The Sims Wiki: Collecting (The Sims 3)', url: 'https://sims.fandom.com/wiki/Collecting_(The_Sims_3)' };
const F_MERC = { titulo: 'The Sims Wiki: Special merchant', url: 'https://sims.fandom.com/wiki/Special_merchant' };
const F_MERC_PT = { titulo: 'The Sims Wiki (PT-BR): Recompensa de aventura', url: 'https://sims.fandom.com/pt-br/wiki/Recompensa_de_aventura' };

/* ---------- Comerciante especial: nomes oficiais (wiki PT-BR, Recompensa de aventura) ---------- */
const comuns = [
  { nome: 'Carne Seca', nomeEn: 'Pemmican', oficial: true, moedas: 10, visto: 1, efeito: 'Comida de viagem que dá energia; melhor que a comida seca comum.' },
  { nome: 'Poção de Coragem Líquida', nomeEn: 'Potion of Liquid Courage', oficial: true, moedas: 40, visto: 1, efeito: 'Tira o medo, útil logo depois de encontrar uma múmia.' },
  { nome: 'Poeira de Fuga', nomeEn: 'Escape Dust', oficial: true, moedas: 75, visto: 2, efeito: 'Leva o Sim de volta para casa (acampamento ou casa de férias). Salva quem ficou preso numa tumba.' },
  { nome: 'Pedra de Chave Mestra', nomeEn: 'Skeleton Keystone', oficial: true, moedas: 400, visto: 2, efeito: 'Abre qualquer fechadura de formato (estrela, meia-lua, coração).' },
];
const tabernaculo = { nome: 'Tabernáculo do Sultão', nomeEn: "The Sultan's Tabernacle", oficial: true, moedas: 2500, visto: 3, efeito: 'Tenda luxuosa para dormir com conforto durante as viagens.' };

const destinos = ler('volta-ao-mundo/destinos.json');
const al = destinos.find((d) => d.id === 'al-simhara');
al.comercianteEspecial = [
  comuns[0], comuns[1],
  { nome: 'Lanche de Múmia', nomeEn: 'Mummy Snacks', oficial: true, moedas: 100, visto: 1, efeito: 'Seu Sim oferece à múmia, que volta para o sarcófago em vez de lutar.' },
  comuns[3],
  { nome: 'Lágrima de Hórus', nomeEn: 'Tear of Horus', oficial: true, moedas: 1600, visto: 2, efeito: 'Ativada no inventário, mostra no mapa os locais de escavação e relíquias. Ajuda a achar salas escondidas.' },
  comuns[2],
  tabernaculo,
  { nome: 'Certificado de Parceria com o Egito', nomeEn: 'Certificate of Partnership with Egypt', oficial: true, moedas: 1200, visto: 3, efeito: '+3 dias em toda viagem ao Egito. Soma com a recompensa duradoura Viajante Preparado.' },
];
if (!al.fontes.some((f) => f.url === F_MERC_PT.url)) al.fontes.push(F_MERC_PT);
al.notas = 'Os títulos de visto são traduções nossas; não encontrei os nomes oficiais em PT-BR. Os nomes dos itens do comerciante especial são os oficiais (wiki em português). O preço da passagem muda com a duração da viagem (de §1.000 a §2.000 por Sim, segundo um guia da comunidade); os valores acima são os da viagem mais curta citada pela wiki.';

const iShang = destinos.findIndex((d) => d.id === 'shang-simla');
destinos[iShang] = {
  id: 'shang-simla',
  nome: 'Shang Simla',
  oficial: true,
  pais: 'China',
  tema: 'china',
  expansao: VM,
  completo: true,
  resumo: 'Vilarejo de monges entre montanhas enevoadas, cortado pela Grande Muralha. É a casa das Artes Marciais (o Dojô Fênix ensina e vende os bonecos de treino) e de um torneio ranqueado exclusivo. Aqui se conquista o Machado de Pangu, que abre salas em tumbas dos três destinos. É o destino mais barato.',
  custoViagem: { primeiro: 1300, adicional: 1000 },
  titulosVisto: al.titulosVisto,
  habilidadeLocal: 'Artes Marciais (Dojô Fênix de Artes Marciais e bonecos de treino da loja). No nível 5 libera Meditar e o Zeneporte; no nível 10 o Sim vence múmias com facilidade. O torneio ranqueado é feito ligando para os rivais pelo celular, só em Shang Simla.',
  comercianteEspecial: [
    comuns[0], comuns[1],
    { nome: 'Areias do Entendimento', nomeEn: 'Sands of Understanding', oficial: true, moedas: 100, visto: 1, efeito: 'Revela os segredos de uma tumba (portas e passagens escondidas) quando você empaca.' },
    comuns[2], comuns[3],
    { nome: 'Moeda do Ladrão', nomeEn: "Master Thief's Coin", oficial: true, moedas: 750, visto: 2, efeito: 'Com ela no inventário, o Sim encontra bem mais moedas ancestrais.' },
    tabernaculo,
    { nome: 'Certificado de Parceria com a China', nomeEn: 'Certificate of Partnership with China', oficial: true, moedas: 1350, visto: 3, efeito: '+3 dias em toda viagem à China. Soma com a recompensa duradoura Viajante Preparado.' },
  ],
  dicas: [
    'A primeira aventura do quadro quase sempre é "Procurando Aventura?" e leva aos Salões do Exército Perdido: é curta e rende 45 pontos de visto. Com o traço Aventureiro, só ela já leva ao visto 1.',
    'Treine Artes Marciais cedo: várias aventuras pedem níveis da habilidade, e um Sim forte vence as múmias de Dong Huo e da tumba do Primeiro Imperador.',
    'A cadeia do Machado de Pangu (começa em "Pedra Maldita!") vale a viagem: o machado fica com você e quebra as pedras gigantes de tumbas no Egito e na França.',
    'Para as entregas, procure lápis-lazúli e platina pelo mapa; o Ajudante de Coleção (recompensa duradoura) mostra onde estão.',
    'O quadro só mostra um número limitado de aventuras: termine as abertas para liberar espaço para as cadeias novas.',
  ],
  fontes: [
    { titulo: 'The Sims Wiki: Shang Simla', url: 'https://sims.fandom.com/wiki/Shang_Simla' },
    F_PT, F_OPP, F_MERC, F_MERC_PT, F_CARL,
    { titulo: "Carl's Sims 3 Guide: Martial Arts", url: 'https://www.carls-sims-3-guide.com/skills/worldadventures/martialarts/' },
  ],
  verificacao: 'divergente',
  divergencia: 'Certificado de Parceria com a China: as wikis em inglês e em português dizem 1.350 moedas; o guia do Carl diz 1.200. Mantivemos 1.350.',
  notas: 'Os títulos de visto são traduções nossas (os mesmos do Egito). Nomes de lugares e dos itens do comerciante são os oficiais da wiki em português. A wiki em português escreve "Certificado de Parceira com a China" (provável erro de digitação); usamos "Parceria", como nos outros destinos.',
  recompensasUteis: [
    { id: 'prepared-traveler', porque: '+3 dias em cada viagem.' },
    { id: 'jetsetter', porque: 'Passagens mais baratas.' },
    { id: 'collection-helper', porque: 'Mostra no mapa lápis-lazúli, platina, mercúrio e insetos pedidos nas aventuras.' },
    { id: 'learned-relic-hunter', porque: 'Relíquias de tumbas e escavações valem mais.' },
    { id: 'moodlet-manager', porque: 'Cura a maldição da múmia e tira efeitos ruins de armadilhas.' },
    { id: 'hardly-hungry', porque: 'A fome cai devagar nas tumbas longas.' },
  ],
};

/* ---------- Aventuras ---------- */
const v = (visto, extra = {}) => ({ visto, ...extra });
const etapa = (nome, nomeEn, objetivo, recompensa, extra = {}) => ({ nome, nomeEn, oficial: false, objetivo, recompensa, ...extra });
const av = (ordem, slug, nome, nomeEn, tipo, requisitos, resumo, etapas, extra = {}) => ({
  id: `shang-simla-${slug}`, destino: 'shang-simla', ordem, nome, nomeEn, oficial: false, tipo, expansao: VM,
  requisitos, resumo, etapas, fontes: [F_OPP, F_CARL], verificacao: 'fonte-unica', ...extra,
});

const aventuras = ler('volta-ao-mundo/aventuras.json').filter((a) => a.destino !== 'shang-simla');
aventuras.push(
  av(1, 'exercito-perdido', 'Salões do Exército Perdido', 'Halls of the Lost Army', 'principal',
    ['Nenhum: quase sempre é a primeira aventura do quadro'],
    'A aventura de boas-vindas da China. Curta, ensina o básico das tumbas e rende quase meio nível de visto.',
    [
      etapa('Procurando Aventura?', 'Seeking Adventure?', 'Conversar com o Sim indicado sobre a relíquia perdida e receber a pedra de chave.', v(10)),
      { ...etapa('Caçadores de Tesouros', 'Treasure Hunter', 'Entrar nos Salões do Exército Perdido, buscar a relíquia e entregá-la.', v(35, { moedas: 10, simoleons: 500 }), { local: 'Salões do Exército Perdido' }), oficial: true },
    ]),
  av(2, 'mini-imperador', 'O Túmulo em Miniatura do Primeiro Imperador', 'Constructing the First Emperor Mini', 'cadeia',
    ['Visto 0'],
    'Uma série de entregas de colecionáveis para montar uma maquete do túmulo do Primeiro Imperador. Depois de terminada, vira uma entrega repetível.',
    [
      etapa('Construindo a Miniatura do Primeiro Imperador', 'Constructing the First Emperor Mini', 'Entregar 2 lápis-lazúlis.', v(15, { moedas: 10, simoleons: 'variavel' })),
      etapa('Um Desejo Mercurial em Miniatura', 'A Mini Mercurial Desire', 'Entregar 2 mercúrios não fundidos.', v(15, { moedas: 10, simoleons: 'variavel' })),
      etapa('A Guarda de Honra do Mini Imperador', "The Mini Emperor's Honor Guard", 'Entregar 2 ou 3 reduvídeos vermelhos (insetos raros da China).', v(15, { moedas: 10, simoleons: 'variavel' })),
      etapa('Manutenção do Túmulo em Miniatura (repetível)', 'Maintenance on the Miniature Tomb', 'Entregar 5 a 10 cobres fundidos ou 3 a 6 mercúrios.', v(15, { moedas: 10, simoleons: 'variavel' })),
    ]),
  av(3, 'telescopio', 'O Telescópio', 'Telescopic Metal', 'cadeia',
    ['Visto 0'],
    'Ajude a consertar um telescópio: metais, cerâmica antiga, peças quebradas e, no fim, convencer a vila a apagar as luzes para a observação.',
    [
      etapa('Metal Telescópico', 'Telescopic Metal', 'Entregar 5 metais.', v(15, { simoleons: 'variavel' })),
      etapa('Cerâmica de Propriedades Peculiares', 'Pottery of Peculiar Properties', 'Entregar 2 relíquias antigas.', v(15, { simoleons: 'variavel' })),
      etapa('Peças Quebradas', 'Busted Parts', 'Levar as peças ao Sim indicado.', v(15)),
      etapa('Busca pelo Conserto', 'Repair Retrieval', 'Trazer as peças consertadas de volta.', v(15, { moedas: 25, simoleons: 500 })),
      etapa('Apaguem as Luzes!', 'Lights Out!', 'Convencer 3 Sims a apagar as luzes.', v(35, { moedas: 80, simoleons: 800 }), { requisitos: ['Relacionamento de pelo menos 10 com cada Sim'], dica: 'A recompensa vem em duas partes: +15 de visto ao convencer e +20 ao relatar.' }),
    ]),
  av(4, 'qin-shan-hu', 'Os Escritos de Qin Shan Hu', 'The Writings of Qin Shan Hu', 'cadeia',
    ['Visto 0', 'Artes Marciais (a cadeia pede que você suba de nível)'],
    'A cadeia das Artes Marciais: treinar, lutar, meditar no Jardim do Sábio e, por fim, buscar os escritos do mestre no Refúgio do Monge Ancestral, dentro do Templo do Paraíso.',
    [
      etapa('Sinais de Potencial', 'Potent Signs of Potential', 'Conversar com o mestre indicado.', v(15)),
      etapa('A Jornada Começa', 'The Journey Begins', 'Ganhar um nível de Artes Marciais.', v(15)),
      etapa('Aprendendo com a Palma do Mestre', "Learning from the Master's Palm", 'Lutar 2 vezes (treino de luta).', {}),
      etapa('O Relatório do Treino', 'The Sparring Report', 'Relatar ao mestre.', v(15, { moedas: 10 })),
      etapa('Meditação É a Chave', 'Meditation is the Key', 'Meditar 2 horas no Jardim do Sábio.', v(15), { local: 'Jardim do Sábio' }),
      etapa('Os Escritos de Qin Shan Hu', 'The Writings of Qin Shan Hu', 'Buscar os escritos no Refúgio do Monge Ancestral.', v(20, { moedas: 200 }), { local: 'Templo do Paraíso (Refúgio do Monge Ancestral)' }),
    ]),
  av(5, 'ventre-do-dragao-1', 'Ventre do Dragão, parte 1: a visão', 'You There! Stranger!', 'cadeia',
    ['Visto 0'],
    'Um Sim teve uma visão e precisa de uma estátua. Primeira de três cadeias ligadas ao Ventre do Dragão.',
    [
      etapa('Ei, Você! Forasteiro!', 'You There! Stranger!', 'Entrar no Ventre do Dragão.', {}, { local: 'Ventre do Dragão' }),
      etapa('Explicando a Visão', 'Explaining the Vision', 'Voltar e ouvir a história.', v(15, { moedas: 25 })),
      etapa('Construindo a Estátua da Visão', 'Constructing the Vision Statue', 'Entregar 2 platinas.', v(15, { moedas: 25, simoleons: 'variavel' })),
      etapa('A Construção Continua', 'Statue Construction Continues', 'Entregar 3 lápis-lazúlis.', v(15, { moedas: 25, simoleons: 'variavel' })),
      etapa('Últimos Retoques', 'Final Touches on the Statue', 'Entregar 1 relíquia contemporânea.', v(15, { moedas: 25, simoleons: 'variavel' })),
    ]),
  av(6, 'ventre-do-dragao-2', 'Ventre do Dragão, parte 2: a caminhada do peregrino', "The Pilgrim's Walk", 'cadeia',
    ['Visto 2', 'Ter terminado a parte 1'],
    'Carregar a estátua pela vila em três paradas. Termina com uma surpresa e boa recompensa.',
    [
      etapa('A Caminhada do Peregrino, parte 1', "The Pilgrim's Walk, part 1", 'Levar a estátua ao Jardim do Sábio.', {}, { local: 'Jardim do Sábio' }),
      etapa('A Caminhada do Peregrino, parte 2', "The Pilgrim's Walk, part 2", 'Levar a estátua ao Templo do Paraíso.', {}, { local: 'Templo do Paraíso' }),
      etapa('A Caminhada do Peregrino, parte 3', "The Pilgrim's Walk, part 3", 'Levar a estátua ao Ventre do Dragão.', {}, { local: 'Ventre do Dragão' }),
      etapa('Uma Caminhada Frustrada', 'A Good Walk Foiled', 'Relatar o que aconteceu.', v(20, { moedas: 80, simoleons: 1000 })),
    ]),
  av(7, 'ventre-do-dragao-3', 'Ventre do Dragão, parte 3: o diário de Sin Pah', 'Knowledge of the Past', 'cadeia',
    ['Visto 2', 'Ter terminado a parte 2', 'Artes Marciais alta (veja a divergência)'],
    'Uma cadeia que atravessa destinos: começa na China, passa por uma poção de memória e termina na França, com o Mercador de Néctar de Champs Les Sims. É o caminho para enfrentar a múmia de Dong Huo no fundo do Ventre do Dragão.',
    [
      etapa('Conhecimento do Passado', 'Knowledge of the Past', 'Usar "Perguntar sobre o Ventre do Dragão" com o Sim indicado.', v(15), { divergencia: 'Um guia diz que esta etapa exige Artes Marciais 10, quebrar um bloco de pedra espacial e vencer uma luta ranqueada; outro fala em Artes Marciais 5. O autor do guia do Carl diz que bastou uma vitória ranqueada, e não o título de Grão-Mestre.' }),
      etapa('A, hã, Poção… da Lembrança?', 'The, uh, Potion… of Remembrance?', 'Entregar 2 platinas ao comerciante especial.', v(15, { moedas: 25, simoleons: 'variavel' })),
      etapa('Não Me Esqueça', 'Forget Me Not', 'Entregar a poção.', v(15)),
      etapa('Oh, Sin Pah!', 'Oh Sin Pah!', 'Usar "Pedir o Diário" com o Sim indicado.', v(15), { requisitos: ['Relacionamento de pelo menos 20'] }),
      etapa('O Diário de Sin Pah', 'The Diary of Sin Pah', 'Viajar a Champs Les Sims e usar "Discutir o Diário de Sin Pah" com o Mercador de Néctar.', {}, { local: 'Champs Les Sims (França)' }),
    ], { verificacao: 'divergente', divergencia: 'Os guias discordam sobre o nível de Artes Marciais exigido na primeira etapa (5 ou 10, com luta ranqueada).' }),
  av(8, 'recruta-punho-firme', 'O Recruta do Punho Firme', 'The Lost Way', 'cadeia',
    ['Visto 2'],
    'Convença um jovem a voltar para o clã do Punho Firme. Só conversa, sem tumba.',
    [
      etapa('O Caminho Perdido', 'The Lost Way', 'Conversar com o Sim indicado.', v(15), { requisitos: ['Relacionamento de pelo menos 20'] }),
      etapa('Interesse Perdido', 'Lost Interest', 'Falar com o recruta.', v(15)),
      etapa('Uma História Convincente', 'A Convincing Story', 'Convencer o recruta.', v(15), { requisitos: ['Relacionamento de pelo menos 30'] }),
      etapa('Uma Decisão Sábia', 'A Wise Decision', 'Relatar.', v(20, { moedas: 25, simoleons: 500 }), { dica: 'Também dá +20 de relacionamento.' }),
    ]),
  av(9, 'tesouro-dong-huo', 'O Tesouro de Dong Huo', 'A Curious Note', 'cadeia',
    ['Visto 2'],
    'Um bilhete ilegível leva às cavernas embaixo do mercado e ao esconderijo de ouro do senhor da guerra Dong Huo.',
    [
      etapa('Um Bilhete Curioso', 'A Curious Note', 'Ler o bilhete e falar com o Sim indicado.', v(15)),
      etapa('A Letra Ilegível', 'The Concern of Illegible Handwriting', 'Pedir ajuda para decifrar o bilhete.', v(15), { requisitos: ['Relacionamento de pelo menos 30'] }),
      etapa('No Fundo da Cidade Proibida', 'Deep Within the Forbidden City', 'Explorar as Cavernas do Mercado e trazer o que achar.', v(15, { moedas: 10 }), { local: 'Cavernas do Mercado (atrás da loja do mercado)' }),
      etapa('Negociando os Detalhes', 'Haggling The Final Details', 'Convencer o comerciante.', v(15)),
      etapa('Roubando o Ouro do Senhor da Guerra', "Stealing the Warlord's Gold", 'Entrar no Tesouro de Dong Huo e pegar o item do baú brilhante.', v(20, { moedas: 80 }), { local: 'Tesouro de Dong Huo (entre as árvores)' }),
    ]),
  av(10, 'ordem-punho-firme', 'A Ordem do Punho Firme', 'In the Aid of Monks', 'cadeia',
    ['Visto 2'],
    'Ajude os monges a recuperar seus pertences e a voltar para o Refúgio do Punho Firme.',
    [
      etapa('Em Auxílio aos Monges', 'In the Aid of Monks', 'Falar com o monge.', v(15)),
      etapa('Tralha de Monge', 'Monk Junk', 'Buscar os pertences no Templo do Paraíso.', v(20, { moedas: 80, simoleons: 800 }), { local: 'Templo do Paraíso' }),
      etapa('Espera, Tem Mais!', "Wait, Wait, There's More!", 'Entregar 2 platinas e 2 lápis-lazúlis.', v(15, { moedas: 10, simoleons: 'variavel' }), { dica: 'Paga duas vezes: uma por cada entrega.' }),
      etapa('Assando a Pedra de Chave', 'Baking the Keystone', 'Visitar o Dojô Fênix e o Jardim do Sábio.', v(15, { moedas: 10 })),
      etapa('Usando a Chave', 'Putting the Key to Use', 'Abrir o anexo do Refúgio do Punho Firme.', v(15), { local: 'Refúgio do Punho Firme' }),
      etapa('Aqui? Esse Tempo Todo?', 'Here? The Entire Time?', 'Convencer o Sim indicado.', v(15), { requisitos: ['Relacionamento de pelo menos 30'] }),
      etapa('De Volta para Casa', 'Homeward Bound', 'Relatar.', v(20, { moedas: 200 })),
    ]),
  av(11, 'machado-de-pangu', 'O Machado de Pangu', 'Confounded Boulder!', 'cadeia',
    ['Visto 2', 'Espaço livre no quadro (pode ser preciso terminar outras aventuras)'],
    'A cadeia mais útil da China: termina com o Machado de Pangu no seu inventário. Ele quebra pedras gigantes em tumbas dos três destinos e abre a caverna das Termas Quentes.',
    [
      etapa('Pedra Maldita!', 'Confounded Boulder!', 'Falar com o Sim sobre a pedra que bloqueia a vila.', v(15)),
      etapa('Assina Minha Petição?', 'Sign My Petition?', 'Convencer 3 Sims a assinar.', v(15, { moedas: 25 }), { requisitos: ['Relacionamento de pelo menos 20 com cada Sim'], dica: 'Carisma alto ajuda a convencer.' }),
      etapa('Uma Entrevista Amigável', 'A Friendly Interview', 'Convencer o Sim a contar onde está o machado.', v(20), { requisitos: ['Relacionamento de pelo menos 30'] }),
      etapa('Valores da Vila', 'Village Valuables', 'Entregar 3 lápis-lazúlis.', v(15, { moedas: 25, simoleons: 'variavel' })),
      etapa('O Machado de Pangu', "Pangu's Axe", 'Buscar o machado no Refúgio de Pangu, dentro do Templo do Paraíso. Ele fica com você.', v(20, { moedas: 80, simoleons: 1000, itens: ['Machado de Pangu'] }), { local: 'Templo do Paraíso (Refúgio de Pangu)' }),
      etapa('Pedra Esmagada!', 'Boulder Smash!', 'Quebrar a pedra das Termas Quentes com o machado, explorar a caverna e trazer a relíquia.', v(35, { moedas: 200, simoleons: 2000 }), { local: 'Caverna das Termas Quentes', dica: 'Leve barraca e comida seca. O fogo da caverna desliga empurrando a estátua para as placas e pisando nos interruptores.' }),
    ]),
  av(12, 'primeiro-imperador', 'Os Aposentos Secretos do Primeiro Imperador', 'Assisting an Elder', 'cadeia',
    ['Visto 3'],
    'A grande cadeia final da China: favores para um ancião levam ao Exército de Terracota, o túmulo do Primeiro Imperador, onde estão o Sinete da tumba e a Lança do Dragão.',
    [
      etapa('Ajudando um Ancião', 'Assisting an Elder', 'Entregar 3 relíquias antigas.', v(15, { moedas: 25, simoleons: 'variavel' })),
      etapa('Outro Favor para um Ancião', 'Another Favor for an Elder', 'Convencer o Sim indicado.', v(15), { requisitos: ['Relacionamento de pelo menos 20'] }),
      etapa('Sem Multa por Atraso?', 'No Late Fees?', 'Devolver o que o ancião pediu.', v(15, { moedas: 25, simoleons: 800 })),
      etapa('Descendentes da Guarda', 'Descendants of the Guard', 'Entrar no túmulo do Primeiro Imperador.', v(15), { local: 'Exército de Terracota' }),
      etapa('A Bênção do Monge', "A Monk's Approval is Key", 'Usar "Pedir Bênção" com o monge.', v(15, { simoleons: 800 })),
      { ...etapa('Os Aposentos Secretos do Primeiro Imperador', "The First Emperor's Secret Rooms", 'Abrir as Câmaras Internas e trazer o tesouro.', v(35, { moedas: 500, simoleons: 2000 }), { local: 'Exército de Terracota (Câmaras Internas)' }), oficial: true },
    ]),
  av(13, 'repetiveis', 'Entregas repetíveis', 'Repeatable deliveries', 'repetivel',
    ['Aparecem várias vezes no quadro'],
    'Entregas simples que voltam ao quadro. Bom jeito de completar os pontos de visto que faltam.',
    [
      etapa('O Peixe do Erudito', 'The Fish of the Scholar', 'Entregar 2 a 5 carpas (Doitsu, Kawarimono, Ochiba ou Tancho).', v(15, { moedas: 10, simoleons: 'variavel' }), { requisitos: ['Habilidade de Pesca'] }),
      etapa('Uma Garrafa de Néctar de Qualidade', 'A Quality Bottle of Nectar', 'Entregar uma garrafa de néctar.', v(15, { simoleons: 'variavel' }), { requisitos: ['Visto 1'] }),
      etapa('O Leitor Voraz', 'The Worldly and Voracious Reader', 'Entregar um livro escrito pelo seu Sim.', v(15, { simoleons: 'variavel' }), { requisitos: ['Escrita 2 ou mais'] }),
      etapa('Procura-se Jade', 'A Demand for Jade', 'Entregar 3 jades.', v(15, { moedas: 10, simoleons: 'variavel' }), { requisitos: ['Visto 1'] }),
    ]),
);
// limpa recompensas vazias/indefinidas
for (const a of aventuras.filter((x) => x.destino === 'shang-simla')) {
  for (const e of a.etapas) {
    if (!e.recompensa) continue;
    for (const k of Object.keys(e.recompensa)) if (e.recompensa[k] === undefined) delete e.recompensa[k];
    if (!Object.keys(e.recompensa).length) delete e.recompensa;
  }
}
const ultima = aventuras.find((a) => a.id === 'shang-simla-ventre-do-dragao-3').etapas.at(-1);
ultima.recompensa = { moedas: 25 };
ultima.divergencia = 'A fonte só diz que a etapa paga moedas ancestrais, sem o número exato; 25 é o valor das etapas parecidas e não está confirmado.';

/* ---------- Tumbas ---------- */
const tb = (ordem, id, nome, nomeEn, extra) => ({ id, destino: 'shang-simla', ordem, nome, nomeEn, oficial: true, expansao: VM, fontes: [F_TUMBAS, F_PT], verificacao: 'confirmado', ...extra });
const tumbas = ler('volta-ao-mundo/tumbas.json').filter((t) => t.destino !== 'shang-simla');
tumbas.push(
  tb(1, 'saloes-do-exercito-perdido', 'Salões do Exército Perdido', 'Halls of the Lost Army', {
    escondida: false, endereco: 'Palácio Proibido', acesso: 'Pedra de chave recebida em "Procurando Aventura?".', dificuldade: 'facil',
    habilidades: [], itensNecessarios: [], destaques: ['Relíquia da aventura', 'Baús escondidos', 'Moedas ancestrais'],
    passos: [
      'Pise no interruptor da entrada para revelar a escada e use a pedra de chave na fechadura.',
      'Puxe a estátua até a placa e pise no interruptor ao lado quando ela estiver no lugar.',
      'Uma armadilha elétrica bloqueia a sala: empurre uma estátua por cima dela para desarmá-la. Quebre o entulho do canto, que esconde um interruptor.',
      'Mergulhe no poço, aceite o túnel e pegue a pedra de chave em estrela no baú. Volte e use-a na última porta.',
      'Na sala final, um interruptor abre a porta secreta de volta para a escada.',
    ],
    aventuras: ['shang-simla-exercito-perdido'],
  }),
  tb(2, 'ventre-do-dragao', 'Ventre do Dragão', "The Dragon's Maw", {
    escondida: false, endereco: 'Alameda do Dragão do Oeste, 10', acesso: 'Entrada pela boca do dragão. As partes de baixo pedem pedras de chave das aventuras do Ventre do Dragão.', dificuldade: 'dificil',
    habilidades: ['Artes Marciais (ajuda contra as múmias)'], itensNecessarios: ['Comida seca', 'Barraca', 'Lanche de Múmia ou Poção de Coragem Líquida'],
    destaques: ['Múmia de Dong Huo', 'Sala que parece uma biblioteca', 'Sarcófagos e moedas ancestrais'],
    passos: [
      'Use a pedra de chave na fechadura dourada e desça. Há três estátuas: uma esconde uma placa atrás dela; acerte as estátuas nas placas para abrir as portas.',
      'Puxe uma estátua para achar um buraco na parede atrás dela, quebre os entulhos e resolva as salas do meio.',
      'Os andares de baixo têm muitas armadilhas. Tirar as estátuas de cima das placas desliga parte delas.',
      'Pegue as pedras de chave nas mesas, abra as duas portas e chegue à sala de Dong Huo. Duas outras múmias saem dos sarcófagos.',
      'Abra o baú do meio e fique pisando nos interruptores até aparecer o aviso de que Dong Huo está preso. A porta do tesouro se abre.',
    ],
    aventuras: ['shang-simla-ventre-do-dragao-1', 'shang-simla-ventre-do-dragao-2', 'shang-simla-ventre-do-dragao-3'],
  }),
  tb(3, 'refugio-do-punho-firme', 'Refúgio do Punho Firme', 'Resolute Fist Retreat', {
    escondida: false, endereco: 'Vale do Paraíso, 110', acesso: 'Pedra de chave da cadeia "A Ordem do Punho Firme".', dificuldade: 'facil',
    habilidades: [], itensNecessarios: [], destaques: ['Pertences dos monges'],
    passos: [
      'Pise no interruptor da entrada, desça e use a pedra de chave na fechadura dourada.',
      'Puxe a estátua de cima e inspecione o buraco atrás dela: aparecem duas placas. Leve as estátuas até elas e passe pela porta lateral.',
      'Na porta do meio há 3 ou 4 armadilhas perto do interruptor. Leve a estátua até ele.',
      'Pegue o tesouro, mergulhe no poço e entregue o que encontrou.',
    ],
    aventuras: ['shang-simla-ordem-punho-firme'],
  }),
  tb(4, 'templo-do-paraiso', 'Templo do Paraíso', 'The Temple of Heaven', {
    escondida: false, endereco: 'Rua do Paraíso, 100', acesso: 'A tumba fica no prédio da direita, nos fundos. Cada parte abre com uma pedra de chave de aventura.', dificuldade: 'dificil',
    habilidades: [], itensNecessarios: ['Comida seca', 'Barraca'],
    destaques: ['Machado de Pangu', 'Escritos de Qin Shan Hu (Refúgio do Monge Ancestral)', 'Pertences dos monges'],
    passos: [
      'Machado de Pangu: num dos cantos cobertos há uma escada. Quebre o entulho, use a pedra de chave e siga até o salão com escada cercada de pilares.',
      'Mergulhe no poço, aceite o túnel e suba e desça as escadas indicadas até a escada nova do canto. O machado está na parede.',
      'Com o machado, quebre as pedras gigantes: três, depois duas, depois mais uma, subindo a cada grupo.',
      'Refúgio do Monge Ancestral: na sala com dois quartinhos, inspecione o buraco dentro de um deles, mergulhe no poço e inspecione o buraco dourado.',
      'Na segunda visita, mova as estátuas dos cantos para revelar um buraco, depois leve-as às placas. Siga as portas até a sala do meio e abra o baú dourado.',
    ],
    aventuras: ['shang-simla-machado-de-pangu', 'shang-simla-qin-shan-hu', 'shang-simla-ordem-punho-firme'],
  }),
  tb(5, 'exercito-de-terracota', 'Exército de Terracota', 'The Terracotta Army', {
    escondida: false, endereco: 'Alameda do Dragão do Oeste, 5', acesso: 'Pedra de Chave do Primeiro Imperador, da cadeia "Ajudando um Ancião" (visto 3).', dificuldade: 'dificil',
    habilidades: ['Artes Marciais (ajuda contra as múmias)'], itensNecessarios: ['Poeira de Fuga (ou Zeneporte)', 'Lanche de Múmia', 'Machado de Pangu'],
    destaques: ['Lança do Dragão', 'Sinete da Tumba do Primeiro Imperador', 'Biblioteca escondida'],
    passos: [
      'Use a pedra de chave do Primeiro Imperador e desça. Uma estátua na direita vai até a placa e revela a escada do lado oposto.',
      'Há dardos escondidos em volta dos assentos do centro. No corredor em U, os interruptores desligam as armadilhas.',
      'Volte para pegar a pedra de chave das Câmaras Internas. Abrir o baú cinza revela duas portas secretas.',
      'Pista da parede: o caminho dos justos é de jade. Ande só pelos ladrilhos verdes.',
      'Sala da esquerda: estátua na placa do caminho verde, quebre a pedra gigante com o machado, mergulhe e pegue a pedra de chave no sarcófago verde.',
      'Sala da direita: não dá para contornar todas as armadilhas, então leve Poeira de Fuga ou use o Zeneporte. Os interruptores abrem a escada da biblioteca.',
      'Da biblioteca, siga até os baús do tesouro, onde está a Lança do Dragão.',
    ],
    aventuras: ['shang-simla-primeiro-imperador'],
  }),
  tb(6, 'cavernas-do-mercado', 'Cavernas do Mercado', 'Market Caverns', {
    oficial: false, escondida: true, endereco: 'Embaixo do Mercado de Shang Simla', acesso: 'Buraco branco atrás da loja do mercado, na cadeia "O Tesouro de Dong Huo".', dificuldade: 'media',
    habilidades: [], itensNecessarios: [], destaques: ['Carruagem antiga', 'Pedra de chave em meia-lua'],
    passos: [
      'Inspecione o buraco branco atrás da loja e desça. Abra o sarcófago para liberar uma sala nova.',
      'Prestar homenagem nos dois túmulos libera buracos extras (opcional).',
      'Mergulhe no poço, passe pela porta secreta e desça dois andares. Procure o buraco na parede logo à vista.',
      'Ache a carruagem: a porta acima dela leva a uma sala cheia de estátuas. Leve a certa até a placa.',
      'Pegue a pedra de meia-lua no pedestal, abra a porta vermelha dupla e leve o item ao Sim da aventura.',
    ],
    aventuras: ['shang-simla-tesouro-dong-huo'],
  }),
  tb(7, 'tesouro-de-dong-huo', 'Tesouro de Dong Huo', "Dong Huo's Treasure Trove", {
    oficial: false, escondida: true, endereco: 'Entre as árvores da vila', acesso: 'Interruptor escondido no chão; pedra de chave dourada da cadeia "O Tesouro de Dong Huo".', dificuldade: 'media',
    habilidades: [], itensNecessarios: ['Poeira de Fuga (se não achar as 4 pedras de meia-lua)'], destaques: ['Ouro do senhor da guerra', 'Muitas pedras de meia-lua'],
    passos: [
      'Pise no interruptor entre as árvores e desça. Use a pedra dourada.',
      'São quatro salas grandes: pegue todas as pedras de meia-lua (no mínimo três).',
      'No corredor comprido há 4 fechaduras de meia-lua. Cada pedra colocada faz surgir um interruptor que desarma uma armadilha.',
      'Afaste as duas estátuas da vermelha e empurre a vermelha até a placa. A porta da direita leva ao baú dourado.',
    ],
    aventuras: ['shang-simla-tesouro-dong-huo'],
  }),
  tb(8, 'caverna-das-termas-quentes', 'Caverna das Termas Quentes', 'Hot Springs Cave', {
    oficial: false, escondida: true, endereco: 'Embaixo do parque Termas Quentes', acesso: 'Pedra gigante que só o Machado de Pangu quebra.', dificuldade: 'media',
    habilidades: [], itensNecessarios: ['Machado de Pangu', 'Barraca', 'Comida seca'], destaques: ['Relíquia de "Pedra Esmagada!"', 'Sinete da Caverna das Termas Quentes'],
    passos: [
      'Quebre a pedra e mergulhe no poço. O interruptor tem fogo: espere ele apagar ou use o Zeneporte.',
      'Duas placas: leve as estátuas até elas.',
      'Na sala do meio, leve a estátua de placa em placa para desarmar as armadilhas enquanto pisa nos interruptores.',
      'Mergulhe de novo, passe pelas portas laterais e aceite o túnel no último poço para voltar à superfície.',
    ],
    aventuras: ['shang-simla-machado-de-pangu'],
  }),
);

/* ---------- Colecionáveis ---------- */
const col = (id, nome, nomeEn, oficial, tipo, raridade, valor, onde, extra = {}) => ({ id, nome, nomeEn, oficial, tipo, raridade, valor, onde, destino: 'shang-simla', expansao: VM, fontes: [F_COL], verificacao: 'confirmado', ...extra });
const colecionaveis = ler('colecionaveis.json').filter((c) => c.destino !== 'shang-simla');
colecionaveis.push(
  col('platina', 'Platina', 'Platinum', true, 'metal', 'Incomum', '§250–336', 'Pedras de mineração pela vila e nas tumbas. Pedida em várias aventuras.'),
  col('mercurio', 'Mercúrio', 'Mercury', true, 'metal', 'Incomum', '§100–400', 'Pedras de mineração. Entregue sem fundir na cadeia do túmulo em miniatura.'),
  col('lapis-lazuli', 'Lápis-Lázuli', 'Lapis Lazuli', true, 'gema', 'Comum', '§12–30', 'Rochas pela vila. É a entrega mais pedida da China.'),
  col('jade', 'Jade', 'Jade', true, 'gema', 'Rara', '§120–240', 'Rochas pela vila e baús de tumba. Pedida em "Procura-se Jade".'),
  col('borboleta-de-bambuzal', 'Borboleta de Bambuzal', 'Bamboo Straight Swift Butterfly', true, 'inseto', 'Comum', '§20', 'Perto de bambus e jardins.'),
  col('borboleta-de-dardos-amarelos', 'Borboleta de Dardos Amarelos', 'Yellow Band Dart Butterfly', true, 'inseto', 'Rara', '§430', 'Pela vila, mais rara.'),
  col('reduvideo-vermelho', 'Reduvídeo Vermelho', 'Red Assassin Bug', true, 'inseto', 'Rara', '§800', 'Pela vila; difícil de pegar (65% de chance). Pedido na cadeia do túmulo em miniatura.'),
  col('carpa-doitsu', 'Carpa Doitsu', 'Doitsu Koi', true, 'peixe', 'Comum', '§7–14', 'Lagos de água doce. Serve para "O Peixe do Erudito".'),
  col('carpa-kawarimono', 'Carpa Kawarimono', 'Kawarimono Koi', true, 'peixe', 'Comum', '§14–28', 'Lagos de água doce (Pescaria 3).'),
  col('carpa-ochiba', 'Carpa Ochiba', 'Ochiba Koi', true, 'peixe', 'Incomum', '§20–65', 'Lagos de água doce (Pescaria 5).'),
  col('carpa-tancho', 'Carpa Tancho', 'Tancho Koi', true, 'peixe', 'Incomum', '§25–90', 'Lagos de água doce (Pescaria 7).'),
  col('aruana', 'Aruanã', 'Dragon Fish', true, 'peixe', 'Raro', '§60–300', 'Lagos da Nascente do Dragão (Pescaria 9).', { notas: 'Em inglês é Dragon Fish; o nome oficial em português é Aruanã.' }),
  col('cereja', 'Cereja', 'Cherries', false, 'planta', 'Rara', '§12', 'Cerejeiras da vila. Ingrediente de culinária, néctar e geleia.'),
  col('sinetes-shang-simla', 'Sinetes das tumbas chinesas (9)', 'Chinese Tomb Symbols', false, 'reliquia', undefined, undefined, 'Um em cada tumba grande, quase sempre no último baú.', { colecao: 'Sinetes', fontes: [F_CARL], verificacao: 'fonte-unica' }),
  col('vasos-chineses', 'Vasos chineses (8)', 'Chinese Vases', false, 'reliquia', undefined, undefined, 'Baús de tumba e escavações.', { colecao: 'Vasos', fontes: [F_CARL], verificacao: 'fonte-unica' }),
  col('animais-do-zodiaco', 'Animais do zodíaco (3)', 'Zodiac Animals', false, 'reliquia', undefined, undefined, 'Baús de tumba. Inclui o Dragão Verde.', { colecao: 'Zodíaco', fontes: [F_CARL], verificacao: 'fonte-unica' }),
  col('cao-fu', 'Cão de Fu', 'Fu Dog', false, 'reliquia', undefined, undefined, 'Baús de tumba. Faz parte da coleção Criaturas Perigosas.', { colecao: 'Criaturas Perigosas', fontes: [F_CARL], verificacao: 'fonte-unica' }),
);
for (const c of colecionaveis) for (const k of ['raridade', 'valor']) if (c[k] === undefined) delete c[k];

gravar('volta-ao-mundo/destinos.json', destinos);
gravar('volta-ao-mundo/aventuras.json', aventuras);
gravar('volta-ao-mundo/tumbas.json', tumbas);
gravar('colecionaveis.json', colecionaveis);
console.log('Shang Simla ok:', aventuras.filter((a) => a.destino === 'shang-simla').length, 'aventuras,', tumbas.filter((t) => t.destino === 'shang-simla').length, 'tumbas,', colecionaveis.filter((c) => c.destino === 'shang-simla').length, 'colecionáveis');
