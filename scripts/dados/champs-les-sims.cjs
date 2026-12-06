/**
 * Dados de Champs Les Sims (França). Roda com: node scripts/dados/champs-les-sims.cjs
 * Substitui as entradas de Champs Les Sims (pode rodar de novo sem duplicar) e atualiza
 * a cadeia do Rubi de Sakhara em Al Simhara. Texto escrito por nós a partir das fontes.
 * Nomes oficiais das aventuras: wiki PT-BR (Aventura/Champs Les Sims), que transcreve os cartões do jogo.
 */
const fs = require('fs');
const path = require('path');
const pasta = path.join(__dirname, '..', '..', 'src', 'data');
const ler = (f) => JSON.parse(fs.readFileSync(path.join(pasta, f), 'utf8'));
const gravar = (f, d) => fs.writeFileSync(path.join(pasta, f), JSON.stringify(d, null, 2) + '\n');

const VM = ['VM'];
const F_OPP = { titulo: 'The Sims Wiki: Opportunity/France', url: 'https://sims.fandom.com/wiki/Opportunity/France' };
const F_AV_PT = { titulo: 'The Sims Wiki (PT-BR): Aventura/Champs Les Sims', url: 'https://sims.fandom.com/pt-br/wiki/Aventura/Champs_Les_Sims' };
const F_TUMBAS = { titulo: 'The Sims Wiki: Game guide: Completing tombs', url: 'https://sims.fandom.com/wiki/Game_guide:Completing_tombs' };
const F_PT = { titulo: 'The Sims Wiki (PT-BR): Champs Les Sims', url: 'https://sims.fandom.com/pt-br/wiki/Champs_Les_Sims' };
const F_EN = { titulo: 'The Sims Wiki: Champs Les Sims', url: 'https://sims.fandom.com/wiki/Champs_Les_Sims' };
const F_COL = { titulo: 'The Sims Wiki: Collecting (The Sims 3)', url: 'https://sims.fandom.com/wiki/Collecting_(The_Sims_3)' };
const F_MERC = { titulo: 'The Sims Wiki: Special merchant', url: 'https://sims.fandom.com/wiki/Special_merchant' };
const F_MERC_PT = { titulo: 'The Sims Wiki (PT-BR): Recompensa de aventura', url: 'https://sims.fandom.com/pt-br/wiki/Recompensa_de_aventura' };
const F_GR = { titulo: 'GamesRadar: Champs Les Sims guide (pág. 4)', url: 'https://gamesradar.com/sims-3-world-adventures-guide-champs-les-sims/4' };

const destinos = ler('volta-ao-mundo/destinos.json');
const al = destinos.find((d) => d.id === 'al-simhara');
const comum = (n) => al.comercianteEspecial.find((i) => i.nomeEn === n);

const iFr = destinos.findIndex((d) => d.id === 'champs-les-sims');
destinos[iFr] = {
  id: 'champs-les-sims',
  nome: 'Champs Les Sims',
  oficial: true,
  pais: 'França',
  tema: 'franca',
  expansao: VM,
  completo: true,
  resumo: 'Vilarejo do interior francês com vinhedos, um château cheio de armadilhas e um museu assombrado. É a terra do Néctar: a Produtora de Néctar ensina a habilidade, e as uvas raras vêm daqui. A grande cadeia final atravessa o Egito em busca das três joias de Jean Necteaux. É o destino mais caro.',
  custoViagem: { primeiro: 1900, adicional: 1000 },
  titulosVisto: al.titulosVisto,
  habilidadeLocal: 'Fabricação de Néctar (máquina de néctar da Produtora de Néctar; livros de habilidade na livraria). As uvas mais raras só se compram com o comerciante especial, em moedas ancestrais. Fotografia também rende aventuras repetíveis aqui.',
  comercianteEspecial: [
    comum('Pemmican'), comum('Potion of Liquid Courage'),
    { nome: 'Uvas Avornalino', nomeEn: 'Avornalino Grapes', oficial: true, moedas: 20, visto: 1, efeito: 'Uvas claras para néctar doce e cítrico.' },
    comum('Escape Dust'), comum('Skeleton Keystone'),
    { nome: 'Uvas Meloire', nomeEn: 'Meloire Grapes', oficial: true, moedas: 25, visto: 2, efeito: 'Segundo o jogo, as primeiras uvas usadas para fazer néctar.' },
    comum("The Sultan's Tabernacle"),
    { nome: 'Uvas Gralladina Fran', nomeEn: 'Gralladina Fran Grapes', oficial: true, moedas: 40, visto: 3, efeito: 'Uva doce que combina com qualquer néctar.' },
    { nome: 'Uvas Cranerlet Nuala', nomeEn: 'Cranerlet Nuala Grapes', oficial: true, moedas: 50, visto: 3, efeito: 'As uvas mais procuradas para néctar.' },
    { nome: 'Certificado de Parceria com a França', nomeEn: 'Certificate of Partnership with France', oficial: true, moedas: 1000, visto: 3, efeito: '+3 dias em toda viagem à França. Soma com a recompensa duradoura Viajante Preparado.' },
  ],
  dicas: [
    'A primeira aventura do quadro quase sempre é "Um Assunto Trivial": ela dá 5 comidas secas e leva à Mamoa Esquecida, uma tumba curta que rende 45 pontos de visto e 80 moedas.',
    'Compre uvas comuns no mercado e treine Fabricação de Néctar logo: muitas entregas repetíveis pedem néctar de qualidade, e a cadeia final pede um Néctar Excelente.',
    'A grande cadeia do Néctar (História, Quero-Tudo-Que-É-Seu e Necteaux) só libera a última parte no visto 3, e ela exige uma viagem ao Egito. Pegue 5 Besouros Cerambyx antes de ir.',
    'Leve o Machado de Pangu (de Shang Simla): o Jardim de Tuatha e outras salas têm pedras gigantes.',
    '"Um Mundo Pequeno" (visto 2) manda você fazer amizade no Egito e na China e paga 80 pontos de visto e §3.000 ao todo.',
  ],
  fontes: [F_EN, F_PT, F_OPP, F_AV_PT, F_MERC, F_MERC_PT],
  verificacao: 'divergente',
  divergencia: 'Moedas ancestrais da cadeia Necteaux: a wiki em inglês fala em pontos de visto e 25 moedas por etapa; a wiki em português fala em 45, 60 ou 130 moedas por etapa e quase não cita visto. Mostramos os valores da wiki em inglês, que lista cada etapa em tabela.',
  notas: 'Os títulos de visto são traduções nossas (os mesmos do Egito). A passagem do primeiro Sim (§1.900 por 3 dias) está nas duas wikis; o valor por Sim a mais (§1.000) é o dos outros destinos e não foi confirmado para a França. No jogo em português, o Almirante Landgraab virou "Quero-Tudo-Que-É-Seu".',
  recompensasUteis: [
    { id: 'prepared-traveler', porque: '+3 dias em cada viagem.' },
    { id: 'jetsetter', porque: 'Passagens mais baratas: a França é o destino mais caro.' },
    { id: 'collection-helper', porque: 'Mostra no mapa os Besouros Cerambyx, o ouro e as ametistas pedidos nas aventuras.' },
    { id: 'learned-relic-hunter', porque: 'Relíquias valem mais (a cadeia final pede relíquias de §200 e §500).' },
    { id: 'hardly-hungry', porque: 'A fome cai devagar nas tumbas longas do château e da adega.' },
  ],
};

/* ---------- Aventuras ---------- */
const v = (visto, extra = {}) => ({ visto, ...extra });
const e = (nome, nomeEn, oficial, objetivo, recompensa, extra = {}) => {
  const o = { nome, nomeEn, oficial, objetivo, ...extra };
  if (recompensa && Object.keys(recompensa).length) o.recompensa = recompensa;
  return o;
};
const av = (ordem, slug, nome, nomeEn, oficial, tipo, requisitos, resumo, etapas, extra = {}) => ({
  id: `champs-les-sims-${slug}`, destino: 'champs-les-sims', ordem, nome, nomeEn, oficial, tipo, expansao: VM,
  requisitos, resumo, etapas, fontes: [F_OPP, F_AV_PT], verificacao: 'confirmado', ...extra,
});

const aventuras = ler('volta-ao-mundo/aventuras.json').filter((a) => a.destino !== 'champs-les-sims');
aventuras.push(
  av(1, 'pilhagem-celta', 'Pilhagem Celta', 'Celtic Foray', true, 'principal',
    ['Nenhum: quase sempre é a primeira aventura do quadro'],
    'A aventura de boas-vindas da França: o dono da loja dá comida seca e pede um objeto perdido nas ruínas celtas.',
    [
      e('Um Assunto Trivial', 'A Trivial Affair', true, 'Falar com o comerciante de artigos gerais.', v(10, { itens: ['5 comidas secas'] })),
      e('Pilhagem Celta', 'Celtic Foray', true, 'Entrar na Mamoa Esquecida, achar o objeto num buraco no chão (uma bola de beisebol) e devolver.', v(35, { moedas: 80 }), { local: 'Mamoa Esquecida (atrás da Produtora de Néctar)' }),
    ]),
  av(2, 'museu', 'O Mistério do Museu', 'Museum Mystery', false, 'cadeia',
    ['Nenhum'],
    'Os guardas do museu estão fugindo. Investigue as galerias, ache a passagem secreta e dê descanso ao antigo curador.',
    [
      e('Problemas no Museu', 'Trouble at the Museum', true, 'Usar "Oferecer Ajuda" com o Comerciante de Relíquias.', v(10)),
      e('Em Patrulha', 'On Patrol', true, 'Andar pela galeria egípcia (e pelo segundo andar) e relatar.', v(10, { simoleons: 200 }), { local: "La Gallerie d'Art" }),
      e('Alguma Coisa na Exposição Chinesa?', 'Something in the Chinese Exhibit?', true, 'Inspecionar o buraco na parede da exposição chinesa: aparece uma porta secreta.', v(15, { simoleons: 300 })),
      e('Barulho Estranho', 'Strange Sounds', true, 'Explorar a tumba embaixo do museu até a última sala.', v(15), { local: "Catacumbas do museu" }),
      e('A Última Exposição do Curador', "The Curator's Final Exhibit", true, 'Levar os restos do curador à arca da família no Cemitério da Encosta Leste (a sala do meio, entre as cinco).', v(20), { local: 'Cemitério da Encosta Leste' }),
      e('Sucesso com a Assombração', 'Success with the Haunting', true, 'Usar "Explicar Tudo" com o Comerciante de Relíquias.', v(35, { simoleons: 2000 })),
    ]),
  av(3, 'jardim-secreto', 'O Jardim Secreto', 'Secret Garden', false, 'cadeia',
    ['Visto 1'],
    'Gaston Dutiel achou uma área murada perto da Casa do Alecrim. Embaixo dela há um jardim secreto, e nele um fantasma apaixonado.',
    [
      e('Inspecionando a Propriedade', 'Surveying the Property', true, 'Usar "Oferecer Ajuda" com Gaston Dutiel.', v(10), { quem: 'Gaston Dutiel' }),
      e('O Aposento Misterioso', 'The Mystery Room', true, 'Descer pelo porão da Casa do Alecrim, abrir a porta do salão de jogos e explorar o jardim secreto.', v(20, { simoleons: 500 }), { local: 'Casa do Alecrim (porão)', dica: 'Também dá +25 de relacionamento com Gaston.' }),
      e('Jardim Assombrado', 'More Like "Haunted Garden"', false, 'Achar a lápide no jardim secreto e prestar homenagem para falar com a aparição.', {}),
      e('Amor em Flor', 'Love in Bloom', false, 'Entregar 3 a 6 romãs (fruta do Egito).', v(15)),
      e('Mais Alguma Coisa?', 'Anything Else?', false, 'Voltar à lápide e falar com a aparição.', {}),
      e('Descanso Final', 'Final Resting Place', false, 'Colocar os restos na arca da câmara da amada do fantasma.', v(15)),
      e('Enfim em Paz', 'Laid to Rest', false, 'Usar "Explicar Tudo" com Gaston.', v(20, { moedas: 200 }), { dica: 'Também dá +25 de relacionamento. Depois disso o jardim fica aberto a visitas.' }),
    ], { notas: 'A wiki em português só registra as duas primeiras etapas; os nomes das outras são traduções nossas.' }),
  av(4, 'maquina-de-nectar', 'A Nova Máquina de Néctar', 'The New Nectar Machine', true, 'cadeia',
    ['Nenhum'],
    'O Mercador de Néctar quer montar uma máquina nova. Depois da cadeia, os pedidos de material viram repetíveis.',
    [
      e('A Nova Máquina de Néctar', 'The New Nectar Machine', true, 'Entregar 2 titânios sem fundir ao Mercador de Néctar.', v(15, { simoleons: 'variavel' })),
      e('Mais uma Peça', 'One more Component', false, 'Usar "Pedir Chip Nectowhiz" com o Sim indicado.', v(30, { simoleons: 800 }), { requisitos: ['Relacionamento de pelo menos 20'], dica: 'Os pontos de visto vêm em duas partes de 15.' }),
    ]),
  av(5, 'banquete', 'O Banquete', 'The Feast', false, 'cadeia',
    ['Pescaria (a primeira etapa pede rãs)'],
    'Um anfitrião desorganizado precisa de ingredientes de última hora, de rãs a crocodilos do Egito e ameixas da China.',
    [
      e('Rãs! E Rápido', 'Frogs! And Make it Snappy', true, 'Entregar 3 rãs de qualidade Normal ou melhor.', v(15, { simoleons: 'variavel' })),
      e('Ops! Esqueci da Carne', 'Oops! Forgot the Meat', true, 'Comprar e entregar 2 bifes de qualidade Boa.', v(15, { simoleons: 400 })),
      e('Vegetais... Já', 'Veggies…Now', true, 'Entregar 6 alfaces de qualidade Boa.', v(15, { simoleons: 'variavel' })),
      e('Iguaria Selvagem', 'A Vicious Delicacy', true, 'Viajar ao Egito e trazer 2 crocodilos de qualidade Normal ou melhor.', v(15, { simoleons: 'variavel' })),
      e('Iguaria Roxa', 'A Purple Delicacy', false, 'Viajar à China e trazer 3 ameixas de qualidade Boa ou melhor.', v(20)),
    ], { notas: 'A wiki em português não registra a última etapa; o nome é tradução nossa.' }),
  av(6, 'nectar-melhor', 'Em Busca do Sabor', 'An Endeavor for Flavor', true, 'cadeia',
    ['Nenhum'],
    'Tutorial da Fabricação de Néctar: juntar uvas, pisar, usar a máquina e caprichar na qualidade.',
    [
      e('Em Busca do Sabor', 'An Endeavor for Flavor', true, 'Entregar 10 uvas Cherimola Blan (crescem pela vila ou se compram).', v(15)),
      e('Fazendo Néctar', 'Creating Nectar', false, 'Colocar as uvas na máquina de néctar, pisar, fazer o néctar e falar com o Sim.', v(15), { dica: 'O Sim precisa receber 3 garrafas feitas por você.' }),
      e('Um Pouco de Experimentação', 'A Little Experimentation', false, 'Usar as frutas recebidas para fazer néctar Bom ou melhor.', v(15)),
      e('Ainda Melhor!', 'Even Better!', false, 'Fazer e entregar um néctar Muito Bom ou melhor.', v(35, { simoleons: 'variavel', itens: ['3 garrafas de néctar'] })),
    ], { notas: 'A wiki em português só registra a primeira etapa; os nomes das outras são traduções nossas.' }),
  av(7, 'mundo-pequeno', 'Um Mundo Pequeno', 'Small World', false, 'cadeia',
    ['Visto 2'],
    'Um Sim viajante quer hospedagem de graça no Egito e na China. Rende amizades e uma das maiores recompensas em visto da França.',
    [
      e('Para o Egito (Sem Gastar)!', 'To Egypt (On the Cheap)!', false, 'No Egito, usar "Perguntar se Amigo Pode Ficar" com um morador.', v(15), { requisitos: ['Relacionamento de pelo menos 40'] }),
      e('Para a China (Sem Gastar)!', 'To China (On the Cheap)!', false, 'Fazer o mesmo com um morador de Shang Simla.', v(15), { requisitos: ['Relacionamento de pelo menos 40'] }),
      e('Para a França', 'To France', false, 'Voltar à França e contar o sucesso.', v(50, { simoleons: 3000 }), { dica: 'Também dá +100 de relacionamento.' }),
    ], { verificacao: 'fonte-unica', fontes: [F_OPP], notas: 'Não aparece na wiki em português; os nomes são traduções nossas.' }),
  av(8, 'historia-do-nectar', 'A História do Néctar, parte 1: a origem', 'Nectar History', true, 'principal',
    ['Nenhum'],
    'Um historiador quer provar que Jean Necteaux inventou o néctar. As notas do Almirante Quero-Tudo-Que-É-Seu estão na biblioteca do château, num código militar.',
    [
      e('A Busca Começa', 'The Search Begins', true, 'Usar "Entrevistar" com o Sim indicado e voltar ao comerciante especial.', v(10, { moedas: 10 }), { requisitos: ['Relacionamento positivo com o Sim entrevistado'] }),
      e('A Biblioteca Perdida de Quero-Tudo-Que-É-Seu', 'The Lost Library of Landgraab', true, 'Entrar na biblioteca do Château Quero-Tudo-Que-É-Seu e pegar os Papéis sobre Néctar.', v(15, { moedas: 25 }), { local: 'Château Quero-Tudo-Que-É-Seu (biblioteca)' }),
      e('Quebrando Códigos', 'Code Breaker', true, 'Levar os papéis ao Comerciante de Relíquias para decifrar.', v(10)),
      e('Código Quebrado', 'Code Broken', true, 'Levar os papéis decifrados ao comerciante especial.', v(35, { moedas: 200 }), { dica: 'Também dá +25 de relacionamento.' }),
    ]),
  av(9, 'quero-tudo', 'A História do Néctar, parte 2: o almirante', 'Landgraab', true, 'principal',
    ['Ter terminado a parte 1'],
    'O desaparecimento de Anastasia Necteaux: o diário do caseiro, a chave guardada pela filha dele e os documentos no terceiro andar do château.',
    [
      e('Quero-Tudo-Que-É-Seu... E-Quero-Você-Também?', 'Landgraab I…Kidnapper?', true, 'Usar "Oferecer Ajuda" com o comerciante especial.', v(10)),
      e('O Diário do Caseiro', "The Groundskeeper's Journal", true, 'Pegar o diário no casebre do caseiro, nos fundos do château.', v(15, { moedas: 25 }), { local: 'Casebre do caseiro (Château Quero-Tudo-Que-É-Seu)' }),
      e('Por Favor, a Chave', 'The Key, Please', true, 'Usar "Pedir Chave" com a filha do caseiro.', v(10)),
      e('Um Anel Novo (ouro)', 'A New Ring (A)', true, 'Entregar 2 ouros.', v(15), { dica: 'O ouro é um metal do Egito.' }),
      e('Um Anel Novo (ametista)', 'A New Ring (B)', true, 'Entregar 1 ametista sem lapidar.', v(15)),
      e('Aqui Está a Chave', "Here's the Key", true, 'Entregar a chave ao comerciante especial.', v(15, { moedas: 25 })),
      e('Caça no Château', 'Chateau Crawl', true, 'Achar os documentos no escritório do terceiro andar do château e entregá-los.', v(35, { moedas: 200 }), { local: 'Château Quero-Tudo-Que-É-Seu (3º andar)', dica: 'Também dá +25 de relacionamento.' }),
    ]),
  av(10, 'necteaux', 'A História do Néctar, parte 3: as joias de Necteaux', 'Nectaux', false, 'principal',
    ['Visto 3', 'Ter terminado a parte 2', 'Viagem ao Egito no meio da cadeia'],
    'A cadeia final da França, e a maior da expansão: Rubi, Safira e Esmeralda abrem a tumba de Jean Necteaux, onde está a receita original do néctar.',
    [
      e('Precisa-se de Ajuda em Pesquisa sobre Néctar', 'Nectar Research Assistance Needed', true, 'Usar "Oferecer Ajuda" com o Mercador de Néctar.', v(15)),
      e('Nas Profundezas da Adega', 'In the Back of the Cellar', true, 'Achar na adega da Produtora de Néctar uma garrafa com mais de 5.000 anos, guardada numa arca.', v(15), { local: 'Adega da Produtora de Néctar' }),
      e('Uma Adega Cheia de Pistas', 'A Cellar Full of Clues', true, 'Inspecionar a sala escondida que se abriu e os três buracos da parede.', v(15)),
      e('Conversa Rápida', 'A Quick Follow-Up', true, 'Usar "Discutir sobre Enigma" com o Sim indicado.', {}),
      e('Ao Egito!', 'To Egypt!', true, 'Pegar 5 Besouros Cerambyx na França e viajar ao Egito para encontrar o amigo indicado.', v(15)),
      e('Entomologia', 'Entymology', true, 'Entregar os 5 besouros no Egito.', v(20), { local: 'Al Simhara' }),
      e('O Mercado Negro', 'The Black Market', true, 'Usar "Pedir Ajuda" com o Comerciante de Relíquias de Al Simhara.', v(10), { local: 'Al Simhara' }),
      e('Malandragem de Comerciante', 'The Sleazy Merchant', true, 'Entregar 2 relíquias de pelo menos §200.', v(15), { local: 'Al Simhara', divergencia: 'A wiki em inglês fala em 2 a 4 relíquias; a em português, em 2.' }),
      e('Folga Demais', 'A Little Too Sleazy', true, 'Entregar (ou comprar dele mesmo) 1 relíquia de pelo menos §500. Em troca, o Rubi de Sakhara.', v(15, { itens: ['Rubi de Sakhara'] }), { local: 'Al Simhara' }),
      e('À França!', 'To France!', true, 'Voltar à França e usar "Relatar Sucesso".', v(35, { moedas: 25, itens: ['Garrafa de néctar antigo'] })),
      e('Teste do Rubi', 'Ruby-Colored Test Drive', true, 'Inspecionar de novo os três buracos da adega: o rubi se encaixa.', {}),
      e('O Caminho para a Tumba de Isael', "The Way to Isael's Tomb", true, 'Explorar a sala e pegar a pedra de chave do pedestal.', {}),
      e('Se a Chave Servir...', 'If the Key Fits…', true, 'Achar a porta secreta perto dos buracos e abrir a Tumba de Isael.', {}),
      e('Enfim, a Safira', 'At last, the Sapphire', true, 'Explorar a Tumba de Isael, achar a Safira da Lua Crescente e entregá-la.', v(35, { moedas: 25, itens: ['Garrafa de néctar antigo'] }), { local: 'Tumba de Isael' }),
      e('Sim, Mas Funciona?', 'Yes, But Does it Work?', true, 'Encaixar a safira num dos buracos que sobraram.', {}),
      e('Você Viu Este Colar?', 'Have You Seen this Necklace?', true, 'Perguntar sobre a esmeralda a Sims da Produtora de Néctar até achar quem saiba.', v(35), { requisitos: ['Relacionamento de pelo menos 10'] }),
      e('Humm, Néctar', 'Mmm, Nectar', true, 'Entregar um Néctar Excelente ao dono do colar para ganhar a Esmeralda dos Corações Invejosos.', v(15)),
      e('O Doce Sucesso', 'Success is Sweet', true, 'Entregar a esmeralda ao Mercador de Néctar.', v(35, { moedas: 25, itens: ['Garrafa de néctar antigo'] })),
      e('Abrindo a Tumba de Necteaux', 'Opening the Tomb of Necteaux', true, 'Encaixar a esmeralda no último buraco, explorar a Tumba de Necteaux e trazer a Receita Ancestral de Néctar.', v(50, { moedas: 500, itens: ['Néctar incrível (a garrafa original de Necteaux)'] }), { local: 'Tumba de Jean Necteaux', dica: 'Também dá +100 de relacionamento.' }),
    ], { verificacao: 'divergente', divergencia: 'Moedas: a wiki em inglês fala em 25 moedas nas etapas com joia e 500 no fim; a wiki em português fala em 45, 60 ou 130 moedas em quase todas as etapas. Mostramos os valores da wiki em inglês.', fontes: [F_OPP, F_AV_PT, F_GR], notas: 'O nome da cadeia é nosso; os das etapas são os oficiais. As etapas no Egito também aparecem na página de Al Simhara.' }),
  av(11, 'repetiveis', 'Aventuras repetíveis', 'Generic opportunities', false, 'repetivel',
    ['Aparecem várias vezes no quadro'],
    'Entregas e favores que voltam ao quadro. Ótimas para completar o visto, principalmente com Néctar e Fotografia.',
    [
      e('Uma Foto Nova na França', 'A New Photo in France', true, 'Tirar uma foto de algo na França e entregar.', v(15, { simoleons: 'variavel' }), { requisitos: ['Fotografia'] }),
      e('Foto Floral', 'Floral Photo', false, 'Fotografar flores (natureza-morta) e entregar.', v(15, { simoleons: 'variavel' }), { requisitos: ['Fotografia'] }),
      e('Retrato!', 'Headshot!', false, 'Fotografar o próprio Sim que pediu e entregar.', v(15, { simoleons: 'variavel' }), { requisitos: ['Fotografia'] }),
      e('Vontade de Néctar Antigo', 'Hankering for Old Nectar', false, 'Entregar um néctar Ótimo ou melhor.', v(15, { moedas: 25 })),
      e('Néctar por qualidade', 'Seeking a New Flavor / Prove me Wrong / Flavortastic / Nectar Me Crazy', false, 'Entregar néctar Bom (Néctar 1+), Muito Bom (3+), Ótimo (5+) ou Excelente (7+).', v(15, { simoleons: 'variavel' }), { requisitos: ['Fabricação de Néctar'] }),
      e('Precisa-se de Néctar / Precisa-se de Comida', 'In Need of Nectar / In Need of Grub', true, 'Entregar um néctar Muito Bom e depois um prato Bom que combine com ele.', v(20, { itens: ['Garrafa de néctar'] }), { dica: 'A segunda parte tem 50% de chance de dar certo; mesmo errando, você ganha os pontos de visto.' }),
      e('Propaganda Boca a Boca', 'Verbal Advertisement', true, 'Convencer 3 Sims a visitar a loja do Comerciante de Relíquias.', v(15, { simoleons: 300 }), { requisitos: ['Relacionamento de pelo menos 10 com cada Sim'] }),
      e('Preciso de um Encontro', 'I Need a Date', true, 'Convidar o Sim indicado para um encontro com quem pediu.', v(15, { simoleons: 500 })),
      e('Néctar pelo Mundo', 'Global Nectar Making', false, 'Entregar 3 a 5 romãs.', v(20, { simoleons: 'variavel' }), { requisitos: ['Visto 2'] }),
      e('Corrida Divertida', 'Fun Run', false, 'Correr pela vila.', v(15, { simoleons: 500 }), { requisitos: ['Atletismo'] }),
      e('Culinária de Café', 'Café Quality Cooking', false, 'Entregar 3 a 6 pratos individuais Ótimos ou melhores.', v(15, { simoleons: 'variavel', itens: ['3 sementes incomuns de qualidade Excelente'] }), { requisitos: ['Culinária 4'] }),
      e('Rãs de Estimação', 'Frogs as Pets', false, 'Pescar e entregar uma rã.', v(15, { moedas: 25 }), { requisitos: ['Pescaria'] }),
    ], { notas: 'A wiki em português divergiu no valor de "Preciso de um Encontro" (45 moedas, além de §500).' }),
);

/* Rubi de Sakhara em Al Simhara: agora confirmado em três fontes */
const rubi = aventuras.find((a) => a.id === 'al-simhara-rubi-de-sakhara');
if (rubi) {
  rubi.resumo = 'Trecho egípcio da cadeia final da França (parte 3 da História do Néctar, visto 3 em Champs Les Sims). Os besouros vêm da França, o rubi sai daqui e é usado na adega da Produtora de Néctar.';
  rubi.requisitos = ['Visto 3 em Champs Les Sims e ter chegado à etapa "Ao Egito!"', '5 Besouros Cerambyx pegos na França'];
  rubi.etapas = [
    e('Ao Egito!', 'To Egypt!', true, 'Pegar 5 Besouros Cerambyx na França e viajar ao Egito.', v(15), { local: 'Champs Les Sims' }),
    e('Entomologia', 'Entymology', true, 'Entregar os besouros à Sim indicada.', v(20), { quem: 'Uum Moussa' }),
    e('O Mercado Negro', 'The Black Market', true, 'Usar "Pedir Ajuda" com o Comerciante de Relíquias.', v(10), { quem: 'Farid Kamel' }),
    e('Malandragem de Comerciante', 'The Sleazy Merchant', true, 'Entregar 2 relíquias de pelo menos §200.', v(15), { quem: 'Farid Kamel', dica: 'Dá para achar nas pirâmides ou comprar no próprio comerciante.', divergencia: 'A wiki em inglês fala em 2 a 4 relíquias; a em português, em 2.' }),
    e('Folga Demais', 'A Little Too Sleazy', true, 'Entregar 1 relíquia de pelo menos §500. Em troca, o Rubi de Sakhara.', v(15, { itens: ['Rubi de Sakhara'] }), { quem: 'Farid Kamel' }),
    e('À França!', 'To France!', true, 'Levar o rubi de volta a Champs Les Sims; ele é encaixado nos buracos da adega.', v(35, { moedas: 25, itens: ['Garrafa de néctar antigo'] }), { local: 'Champs Les Sims' }),
  ];
  rubi.fontes = [F_OPP, F_AV_PT, F_GR];
  rubi.verificacao = 'confirmado';
  rubi.notas = 'Nomes oficiais das etapas tirados da wiki em português. A cadeia completa está na página de Champs Les Sims.';
}

/* ---------- Tumbas ---------- */
const tb = (ordem, id, nome, nomeEn, oficial, extra) => ({ id, destino: 'champs-les-sims', ordem, nome, nomeEn, oficial, expansao: VM, fontes: [F_TUMBAS, F_PT], verificacao: 'confirmado', ...extra });
const tumbas = ler('volta-ao-mundo/tumbas.json').filter((t) => t.destino !== 'champs-les-sims');
tumbas.push(
  tb(1, 'mamoa-esquecida', 'Mamoa Esquecida', 'Forgotten Burial Mound', true, {
    escondida: false, acesso: 'Livre. Fica atrás da Produtora de Néctar. É a tumba-tutorial da França.', dificuldade: 'facil',
    habilidades: [], itensNecessarios: [], destaques: ['Bola de beisebol da aventura', 'Pedra de chave em coração', 'Titânio e ametista escondidos'],
    passos: [
      'Desça a escada da entrada, limpe o entulho e inspecione a parede larga atrás dele: é uma porta secreta.',
      'Pise nas placas para abrir as portas. Inspecione o buraquinho na parede (podem sair insetos, mas a porta abre).',
      'Limpe o entulho do meio (não o do canto) para pegar a pedra de coração e abrir a próxima porta.',
      'Puxe as estátuas para as placas até descer ao jardim interno. A porta grande de cima leva ao fim; as outras guardam baús, moedas e titânio.',
      'Inspecione o buraco no chão para achar a bola de beisebol. A porta do canto superior direito é um atalho para sair.',
    ],
    aventuras: ['champs-les-sims-pilhagem-celta'],
    notas: 'Um interruptor no canto do círculo de pedras abre uma segunda tumba curta, boa para colecionáveis.',
  }),
  tb(2, 'chateau-quero-tudo', 'Château Quero-Tudo-Que-É-Seu', 'Chateau du Landgraab', true, {
    escondida: false, acesso: 'Cada ala abre com a pedra de chave de uma aventura (biblioteca, documentos).', dificuldade: 'media',
    habilidades: [], itensNecessarios: [], destaques: ['Papéis sobre Néctar (biblioteca)', 'Documentos do almirante (3º andar)'],
    passos: [
      'Biblioteca: entre pela porta do poste de luz. A fechadura fica na sala logo à frente.',
      'Para desarmar as armadilhas da biblioteca, leia o recado na parede da sala do meio e ligue a música. O item está no baú dourado.',
      'Documentos: use a pedra de chave, ligue a música e empurre as estátuas para as placas. O 2º e o 3º andar ficam livres.',
      'Resolva os quebra-cabeças de cada sala; os documentos estão no escritório do 3º andar.',
    ],
    aventuras: ['champs-les-sims-historia-do-nectar', 'champs-les-sims-quero-tudo'],
  }),
  tb(3, 'casebre-do-caseiro', 'Casebre do Caseiro', "Groundkeeper's Shack", false, {
    escondida: false, acesso: 'Pedra de chave em coração ao lado da porta. Se não tiver, há uma no porão.', dificuldade: 'facil',
    habilidades: [], itensNecessarios: ['Pedra de chave em coração'], destaques: ['Diário do caseiro', 'Relíquia francesa'],
    passos: [
      'Fica atrás do château. Encaixe a pedra de coração ao lado da porta.',
      'Sem pedra? Desça ao porão: há uma na mesa, junto com uma relíquia francesa.',
      'Entre e siga até o último cômodo escuro.',
    ],
    aventuras: ['champs-les-sims-quero-tudo'],
  }),
  tb(4, 'adega-produtora-de-nectar', 'Adega da Produtora de Néctar e Tumba de Isael', 'Nectary Cellar / Tomb of Isael', false, {
    escondida: false, acesso: 'Pedras de chave da cadeia Necteaux (visto 3). Cada parte abre numa etapa.', dificuldade: 'dificil',
    habilidades: [], itensNecessarios: ['Pedra de chave em coração (achada lá dentro)', 'Comida seca', 'Barraca'],
    destaques: ['Néctar de 5.000 anos', 'Os três buracos das joias', 'Safira da Lua Crescente'],
    passos: [
      'Pela porta aberta do porão, procure o piso marrom redondo: é uma porta secreta. A pedra de chave do Mercador abre a sala da arca.',
      'Abrir a arca revela duas portas escondidas e a sala dos três buracos. Um interruptor à direita é saída rápida.',
      'Depois do Egito, inspecione os buracos: o rubi se encaixa sozinho. Pegue a pedra do pedestal e procure a porta secreta entre as duas cabeças de faraó.',
      'Tumba de Isael: desça dois andares. Use o banheiro para abrir a porta dos tesouros e vá pela porta dupla da esquerda.',
      'Inspecione o buraco branco, leve a estátua à placa do meio e guarde a pedra de coração que aparece.',
      'Pela porta dupla da direita, procure a porta com ladrilhos brancos. Coloque algo no pedestal, quebre o entulho e suba para pegar a safira.',
    ],
    aventuras: ['champs-les-sims-necteaux'],
  }),
  tb(5, 'tumba-de-necteaux', 'Tumba de Jean Necteaux', 'Tomb of Jean Necteaux', false, {
    escondida: true, acesso: 'Encaixar a esmeralda no último buraco da adega.', dificuldade: 'media',
    habilidades: [], itensNecessarios: [], destaques: ['Receita Ancestral de Néctar', 'Saco de dinheiro', 'Relíquia francesa'],
    passos: [
      'Desça e procure a porta secreta na parede entre os cachos de uva.',
      'Abra os sarcófagos e passe pela porta; o interruptor lá em cima leva para fora.',
      'Antes de sair, desça de novo: pegue o saco de dinheiro e a garrafa de néctar e puxe a estátua para achar um buraco com relíquia.',
    ],
    aventuras: ['champs-les-sims-necteaux'],
  }),
  tb(6, 'jardim-de-tuatha', 'Jardim de Tuatha (Ilhota)', "Tuatha's Garden / The Little Island", true, {
    escondida: true, acesso: 'Pedras gigantes na entrada: precisa do Machado de Pangu.', dificuldade: 'dificil',
    habilidades: [], itensNecessarios: ['Machado de Pangu', 'Poeira de Fuga ou Zeneporte'], destaques: ['Frutas raras para colher', 'Saída numa ilhota no mar'],
    passos: [
      'Quebre as pedras e desça. Leve todas as estátuas às placas (a estátua suja cobre duas).',
      'Em certo ponto você precisa ficar preso num canto para revelar um buraco; saia com Poeira de Fuga ou Zeneporte.',
      'Há salas com frutas para colher. Siga as escadas novas que aparecem na sala do meio.',
      'Mergulhe no poço (se não der, desarme uma armadilha e tente de novo) e aceite o túnel: você sai na ilhota.',
      'Na ilhota, estátuas nas placas abrem os baús e a porta dupla de saída.',
    ],
    aventuras: [],
  }),
  tb(7, 'catacumbas-do-museu', "Catacumbas da La Gallerie d'Art", 'Museum Catacombs', false, {
    escondida: true, acesso: 'Buraco dourado na exposição chinesa, na cadeia do museu.', dificuldade: 'media',
    habilidades: [], itensNecessarios: ['Poeira de Fuga ou Zeneporte'], destaques: ['Restos do curador', 'Sarcófago Amaldiçoado dos Reis (exposto no museu)'],
    passos: [
      'Inspecione o buraco dourado; a porta secreta leva para baixo. Ao lado da escada, um dos três triângulos do chão marca uma porta secreta.',
      'Use a tocha perto das duas estátuas: aparecem duas placas para as estátuas.',
      'Na sala da escada dupla, vá pela porta mais distante e depois pela do meio.',
      'Chegue à sala do sarcófago (o guia sugere Zeneporte), preste homenagem, leia o recado e pegue os restos do curador no buraco diante da lápide.',
    ],
    aventuras: ['champs-les-sims-museu'],
  }),
  tb(8, 'jardim-secreto-casa-do-alecrim', 'Jardim secreto da Casa do Alecrim', 'Secret Garden Basement', false, {
    escondida: true, endereco: 'Embaixo da Casa do Alecrim (família Dutiel)', acesso: 'Pedra de chave dada por Gaston Dutiel em "O Aposento Misterioso".', dificuldade: 'facil',
    habilidades: [], itensNecessarios: [], destaques: ['Lápide do fantasma', 'Câmara da amada'],
    passos: [
      'Desça ao porão, passe pela porta do salão de jogos com a pedra de chave e siga até o jardim murado.',
      'Na cadeia seguinte, preste homenagem na lápide para falar com a aparição.',
    ],
    aventuras: ['champs-les-sims-jardim-secreto'],
    fontes: [F_AV_PT, F_OPP], verificacao: 'fonte-unica',
  }),
);

/* ---------- Colecionáveis ---------- */
const col = (id, nome, nomeEn, oficial, tipo, raridade, valor, onde, extra = {}) => ({ id, nome, nomeEn, oficial, tipo, raridade, valor, onde, destino: 'champs-les-sims', expansao: VM, fontes: [F_COL], verificacao: 'confirmado', ...extra });
const colecionaveis = ler('colecionaveis.json').filter((c) => c.destino !== 'champs-les-sims');
colecionaveis.push(
  col('iridio', 'Irídio', 'Iridium', true, 'metal', 'Incomum', '§75–155', 'Pedras de mineração. A descrição fala em desertos, mas ele só aparece na França.'),
  col('titanio', 'Titânio', 'Titanium', true, 'metal', 'Raro', '§450–700', 'Pedras de mineração e salas escondidas (há um na Mamoa Esquecida). Pedido em "A Nova Máquina de Néctar".'),
  col('ametista', 'Ametista', 'Amethyst', true, 'gema', 'Comum', '§18–24', 'Rochas pela vila e tumbas. Pedida na cadeia do almirante.'),
  col('citrino', 'Citrino', 'Citrine', false, 'gema', 'Incomum', '§35–53', 'Rochas pela vila.', { notas: 'Não achei o nome oficial em português.' }),
  col('opala', 'Opala', 'Opal', true, 'gema', 'Rara', '§350–520', 'Rochas pela vila, rara.'),
  col('besouro-cerambyx', 'Besouro Cerambyx', 'Cerambyx Beetle', true, 'inseto', 'Comum', '§70', 'Pela vila; demora a aparecer. São 5 na cadeia final, para levar ao Egito.', { verificacao: 'divergente', divergencia: 'A wiki em inglês diz §70; a em português, §1.400 (provável erro).' }),
  col('borboleta-paxa', 'Borboleta Paxá de Duas Caudas', 'Two-Tailed Pasha Butterfly', true, 'inseto', 'Incomum', '§110', 'Pela vila, de dia.'),
  col('mosca-brilhante', 'Mosca Brilhante', 'Glowy Fly', true, 'inseto', 'Muito rara', '§1.500', 'Pela vila. É o inseto mais valioso dos três destinos.'),
  col('ra', 'Rã', 'Frog', true, 'peixe', 'Comum', '§6–13', 'Pesca em água doce. Pedida no Banquete e em "Rãs de Estimação".'),
  col('lesma', 'Lesma', 'Snails', true, 'peixe', 'Incomum', '§8–20', 'Pesca em água doce (Pescaria 3).', { notas: 'Em inglês é Snails (caracóis); o nome em português do jogo é Lesma.' }),
  col('lagostim', 'Lagostim', 'Crawfish', true, 'peixe', 'Incomum', '§15–45', 'Pesca em água doce (Pescaria 5).'),
  col('uvas-renoit', 'Uvas Renoit', 'Renoit Grapes', false, 'planta', 'Comum', '§4', 'Videiras pela vila. Para néctar.'),
  col('uvas-cherimola-blan', 'Uvas Cherimola Blan', 'Cherimola Blan Grapes', true, 'planta', 'Comum', '§4', 'Videiras pela vila. São 10 em "Em Busca do Sabor".'),
  col('uvas-avornalino', 'Uvas Avornalino', 'Avornalino Grapes', true, 'planta', 'Incomum', '§7', 'Comerciante especial (visto 1).'),
  col('uvas-meloire', 'Uvas Meloire', 'Meloire Grapes', true, 'planta', 'Incomum', '§8', 'Comerciante especial (visto 2).'),
  col('uvas-gralladina-fran', 'Uvas Gralladina Fran', 'Gralladina Fran Grapes', true, 'planta', 'Rara', '§10', 'Comerciante especial (visto 3).'),
  col('uvas-cranerlet-nuala', 'Uvas Cranerlet Nuala', 'Cranerlet Nuala Grapes', true, 'planta', 'Rara', '§13', 'Comerciante especial (visto 3).'),
);

gravar('volta-ao-mundo/destinos.json', destinos);
gravar('volta-ao-mundo/aventuras.json', aventuras);
gravar('volta-ao-mundo/tumbas.json', tumbas);
gravar('colecionaveis.json', colecionaveis);
console.log('Champs Les Sims ok:', aventuras.filter((a) => a.destino === 'champs-les-sims').length, 'aventuras,', tumbas.filter((t) => t.destino === 'champs-les-sims').length, 'tumbas,', colecionaveis.filter((c) => c.destino === 'champs-les-sims').length, 'colecionáveis');
