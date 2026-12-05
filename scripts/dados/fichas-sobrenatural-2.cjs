/**
 * Fichas dos outros estados de vida: Gênio, Sereia, Múmia, SimBot, Plumbot, PlantaSim,
 * Alienígena e Amigo Imaginário. Roda com: node scripts/dados/fichas-sobrenatural-2.cjs
 * Acrescenta a ficha se o id não existir, ou substitui se já existir (pode rodar de novo).
 * Texto nosso. Nomes oficiais: wiki PT-BR. Conferido com a wiki em inglês e o guia do Carl.
 */
const fs = require('fs');
const path = require('path');
const arq = path.join(__dirname, '..', '..', 'src', 'data', 'sobrenatural', 'estados-de-vida.json');
const recArq = path.join(__dirname, '..', '..', 'src', 'data', 'recompensas-duradouras.json');
const estados = JSON.parse(fs.readFileSync(arq, 'utf8'));
const idsRecompensas = new Set(JSON.parse(fs.readFileSync(recArq, 'utf8')).map((r) => r.id));

const en = (pag) => ({ titulo: `The Sims Wiki: ${pag.replace(/_/g, ' ')}`, url: `https://sims.fandom.com/wiki/${pag}` });
const pt = (pag) => ({ titulo: `The Sims Wiki (PT-BR): ${pag.replace(/_/g, ' ')}`, url: `https://sims.fandom.com/pt-br/wiki/${encodeURIComponent(pag)}` });
const carl = (titulo, caminho) => ({ titulo: `Carl's Sims 3 Guide: ${titulo}`, url: `https://www.carls-sims-3-guide.com/${caminho}` });
const CARL_OCULTOS = carl('Occult Life States', 'occultlifestates.php');

const p = (nome, nomeEn, descricao, comoDesbloquear, expansao, oficial = false) => ({ nome, nomeEn, oficial, descricao, comoDesbloquear, expansao });
const m = (metodo, detalhes, expansao) => ({ metodo, detalhes, expansao });

const ST = ['ST'], IP = ['IP'], VM = ['VM'], PS = ['PS'], NF = ['NF'], VU = ['VU'], ES = ['ES'], GE = ['GE'];

const fichas = [
  {
    id: 'genio', nome: 'Gênio', nomeEn: 'Genie', oficial: true, expansao: ST, completo: true,
    lema: 'Três desejos por lâmpada, um dia de descanso entre eles e, quem sabe, a liberdade.',
    resumo: 'O gênio mora numa lâmpada e concede três desejos a quem a esfrega. Fazendo amizade com ele, dá para libertá-lo e trazê-lo para a família. Um gênio livre limpa a casa e serve refeições com um gesto, flutua por aí, vive bem mais que um humano e ainda consegue banir ou enfeitiçar outros Sims.',
    comoVirar: [
      m('Criar um Sim', 'Com Showtime e Sobrenatural instalados, escolha Gênio em "Tipos Sobrenaturais".', ['ST', 'SN']),
      m('Lâmpada Velha e Empoeirada', 'Recompensa duradoura de 30.000 pontos. Também pode aparecer explorando as catacumbas do cemitério (Sims com o traço Sortudo acham com mais frequência) ou como prêmio de uma apresentação lendária no palco.', ST),
      m('Portal dimensional', 'Com Habilidoso 10, o Condutor Giroscópico PlasmaPunch pode trazer uma lâmpada pelo portal.', ST),
      m('Libertar o gênio', 'Fique amigo do gênio e use um dos desejos em "Libertar o Gênio". Abre uma sequência: congelar a lâmpada na geladeira, esquentar no forno e levar a lâmpada às catacumbas do cemitério. No fim, invocado de novo, ele entra na família.', ST),
      m('Elixir', 'Beber o Pequeno Frasco de Gênio Engarrafado (Alquimia 9).', ['SN', 'ST']),
      m('Genética', 'Filho de gênio com outro Sim tem 50% de chance de nascer gênio. Os poderes aparecem quando ele vira criança.', ST),
    ],
    comoDeixar: [
      m('Poderoso Elixir de Cura', 'Cura o estado de gênio, como os outros estados sobrenaturais.', ['SN']),
    ],
    poderes: [
      p('Desejos da lâmpada', 'Wishes', 'Três desejos por lâmpada, com um dia de descanso entre um e outro: Paz Mundial (ou Miséria Mundial, se quem pede for Maldoso), Ressuscitar um Sim, Mais Desejos, Amor, Vida Longa, Família Grande (trigêmeos no próximo Oba-Oba), Felicidade (humor alegre permanente), Fortuna (§100.000), Beleza e Libertar o Gênio.', 'Ter a lâmpada.', ST),
      p('Limpar a casa', 'Clean House', 'Deixa a casa inteira limpa de uma vez.', 'Gênio livre.', ST),
      p('Limpar um Sim', 'Magically Clean Sim', 'Enche a higiene de um Sim na hora.', 'Gênio livre.', ST),
      p('Conjurar refeição', 'Summon Food', 'Faz surgir uma refeição para o grupo com qualidade perfeita (não vale para Ambrósia).', 'Gênio livre.', ST),
      p('Banir Sim', 'Banish Sim', 'Manda embora do terreno um Sim indesejado.', 'Gênio livre.', ST),
      p('Enfeitiçar Sim', 'Ensorcel Sim', 'Controla outro Sim por cerca de 4 horas.', 'Gênio livre.', ST),
      p('Flutuar', 'Levitate', 'Em distâncias longas o gênio flutua em vez de andar, e é rápido.', 'Sempre.', ST),
    ],
    fraquezas: [
      { titulo: 'Preso à lâmpada', detalhes: 'Enquanto não for libertado, o gênio só aparece quando a lâmpada é esfregada e some depois de conceder o desejo.' },
      { titulo: 'Sem mordida de vampiro', detalhes: 'Um gênio não pode virar vampiro.' },
    ],
    necessidades: [
      { titulo: 'As de um Sim comum', detalhes: 'Fome, energia, banheiro, higiene, social e diversão funcionam como as de um humano.' },
      { titulo: 'Vantagens', detalhes: 'Aprende habilidades mais rápido e não sofre com fogo.' },
    ],
    luaCheia: 'Não muda na lua cheia.',
    filhos: [
      { combinacao: 'Gênio + humano', resultado: '50% de chance de o bebê ser gênio.' },
      
    ],
    expectativaDeVida: 'Mais longa que a de um humano; a wiki em inglês fala em cerca do dobro.',
    dicas: [
      'Escolha Mais Desejos cedo para não ficar sem nenhum antes de libertar o gênio.',
      'Felicidade dá um humor positivo que não acaba: ótimo para acumular pontos de recompensa.',
      'Libertar o gênio consome um desejo; use os outros dois antes.',
      'Ressuscitar traz de volta um fantasma da família como Sim vivo.',
    ],
    quiz: [],
    recompensasUteis: [
      { id: 'dusty-old-lamp', porque: 'É a forma garantida de conseguir a lâmpada.' },
    ],
    fontes: [en('Genie'), pt('Gênio_da_Lâmpada'), CARL_OCULTOS],
    verificacao: 'divergente',
    divergencia: 'Desejo Vida Longa: a wiki em inglês diz que aumenta bastante o tempo de vida; o guia do Carl fala em +30 dias. Tempo de vida do gênio: a wiki fala em cerca do dobro do humano; o Carl só diz "mais longo".',
    notas: 'Os nomes dos desejos e poderes são traduções nossas; a wiki em português não lista os nomes do jogo. "Lâmpada Velha e Empoeirada" é o nome oficial.',
  },

  {
    id: 'sereia', nome: 'Sereia/Tritão', nomeEn: 'Mermaid', oficial: true, expansao: IP, completo: true,
    lema: 'Pernas em terra, cauda no mar e um encontro marcado com o oceano a cada dois dias.',
    resumo: 'Sereias e tritões ganham cauda dentro da água e pernas com escamas em terra. Respiram embaixo d\'água, nadam muito mais rápido e já nascem mergulhadoras de primeira. Em troca, precisam se hidratar o tempo todo e voltar ao mar com frequência, ou perdem as escamas e viram humanos.',
    comoVirar: [
      m('Alga de Sereia', 'Fique amigo (70% ou mais) de uma sereia não jogável e, embaixo d\'água, use "Perguntar Sobre Escamas" para ganhar a Alga de Sereia. Comer a alga transforma o Sim. Outros estados sobrenaturais não podem usar.', IP),
      m('Recompensa duradoura', 'A Alga de Sereia também custa 25.000 pontos.', IP),
      m('Trazer para a família', 'Convidar uma sereia não jogável para morar junto.', IP),
      m('Criar um Sim', 'Com Ilha Paradisíaca e Sobrenatural, Sereia aparece em "Tipos Sobrenaturais".', ['IP', 'SN']),
      m('Genética', 'Cada pai sereia dá 50% de chance; com os dois pais sereias o bebê sempre é sereia. As escamas só aparecem quando o bebê vira criança.', IP),
    ],
    comoDeixar: [
      m('Ficar longe do mar', 'Sem nadar no mar por 48 horas, a sereia ganha "Deficiência de Água Salgada" e depois "Adaptando-se à Terra" por cerca de 2 dias. Quando acaba, vira humana (mantém Mergulho 10).', IP),
      m('Poderoso Elixir de Cura', 'Também desfaz a transformação.', ['SN', 'IP']),
    ],
    poderes: [
      p('Respirar embaixo d\'água', 'Breathe underwater', 'Mergulha sem tanque nem limite de tempo e não precisa esperar entre um mergulho e outro.', 'Sempre.', IP),
      p('Mergulho dominado', 'Scuba skill', 'Recebe Mergulho no nível 10 ao virar adolescente (ou ao se transformar).', 'Sempre.', IP),
      p('Nado rápido', 'Fast swimming', 'Nada bem mais rápido que um humano (cerca de 50% a 70%) e não se afoga.', 'Sempre.', IP),
      p('Comer peixe cru e algas', 'Eat raw fish', 'Pode comer peixe cru e alga sem passar mal.', 'Sempre.', IP),
      p('Concha', 'Conch shell', 'Usa uma concha mágica; se for Maldosa ou Malvada, consegue chamar tubarões contra outros Sims.', 'Sempre (tubarão: traço Maldoso ou Malvado).', IP),
      p('Ilha escondida', 'Hidden island', 'Ficar amigo de uma sereia pode revelar uma ilha não mapeada.', 'Amizade com sereia.', IP),
    ],
    fraquezas: [
      { titulo: 'Seca fácil', detalhes: 'A hidratação cai rápido perto de fogo, sol forte e calor. Se zerar, a sereia pode morrer.' },
      { titulo: 'Depende do mar', detalhes: 'Piscina, banho e chuveiro hidratam, mas não substituem o mar: sem nadar no oceano ela perde as escamas.' },
    ],
    necessidades: [
      { titulo: 'Hidratação no lugar de Higiene', detalhes: 'Sobe nadando, mergulhando, tomando banho ou ducha. Atividades físicas e calor esvaziam a barra mais rápido.' },
      { titulo: 'Água do mar', detalhes: 'Precisa nadar, mergulhar ou fazer snorkel no mar pelo menos a cada 48 horas.' },
    ],
    luaCheia: 'Não muda na lua cheia.',
    filhos: [
      { combinacao: 'Sereia + humano', resultado: '50% de chance de nascer sereia.' },
      { combinacao: 'Sereia + sereia', resultado: 'Sempre sereia.' },
    ],
    expectativaDeVida: 'Igual à de um humano.',
    dicas: [
      'Compre a recompensa Sereia Permanente (5.000 pontos) para não perder as escamas longe do mar.',
      'Uma casa perto da praia resolve a hidratação e o mar ao mesmo tempo.',
      'Sereias são ótimas para explorar os poços de mergulho e caçar tesouros no fundo do mar.',
    ],
    quiz: [],
    recompensasUteis: [
      { id: 'permanent-mermaid', porque: 'A sereia não volta a ser humana por ficar longe do mar.' },
      { id: 'mermadic-kelp', porque: 'Transforma o Sim em sereia sem precisar de amizade.' },
      { id: 'dirt-defiant', porque: 'A hidratação ocupa o lugar da higiene e cai mais devagar.' },
    ],
    fontes: [en('Mermaid'), pt('Sereia'), CARL_OCULTOS],
    verificacao: 'confirmado',
    notas: '"Alga de Sereia", "Perguntar Sobre Escamas" e "Sereia Permanente" são nomes oficiais. Os nomes dos humores "Deficiência de Água Salgada" e "Adaptando-se à Terra" são traduções nossas.',
  },

  {
    id: 'mumia', nome: 'Múmia', nomeEn: 'Mummy', oficial: true, expansao: VM, completo: true,
    lema: 'Devagar e enfaixada, mas sem sono, sem banheiro e com muito tempo pela frente.',
    resumo: 'Múmias vêm das tumbas da Volta ao Mundo. Não dormem, não vão ao banheiro, vivem muito e ganham brigas com facilidade. Em troca, são de longe o estado de vida mais lento, não correm e pegam fogo à toa por causa das faixas velhas.',
    comoVirar: [
      m('Sarcófago Amaldiçoado dos Reis', 'Monte o sarcófago com as 5 partes e durma nele duas vezes (cerca de 24 horas no total). Funciona a partir da adolescência.', VM),
      m('Vasos canópicos', 'Com um sarcófago montado e os 5 vasos canópicos no inventário, dá para invocar uma múmia jogável. Ela já sai idosa.', VM),
      m('Elixir', 'Beber a Maldição da Múmia Engarrafada (Alquimia 7).', ['SN', 'VM']),
    ],
    comoDeixar: [
      m('Sarcófago Abençoado dos Reis', 'Dormir nele por cerca de um dia (8 horas ou mais, pelo Carl) desfaz a múmia.', VM),
      m('Beijo da naja', 'Tocar por bastante tempo o cesto de encantar serpentes até a naja dar um beijo.', VM),
      m('Poderoso Elixir de Cura', 'Também desfaz o estado de múmia.', ['SN', 'VM']),
    ],
    poderes: [
      p('Sem sono', 'No energy need', 'Não precisa dormir.', 'Sempre.', VM),
      p('Sem banheiro', 'No bladder need', 'Não precisa ir ao banheiro.', 'Sempre.', VM),
      p('Força nas brigas', 'Fight advantage', 'Vence brigas com muito mais facilidade, ainda mais com Artes Marciais 1 ou mais. Resiste até ao urso zumbi do mausoléu.', 'Sempre.', VM),
      p('Espanta ladrão', 'Scare burglars', 'Um ladrão que vê uma múmia foge na hora.', 'Sempre.', VM),
      p('Lanche de Múmia', 'Mummy snack', 'Come o Lanche de Múmia sem passar mal e ganha um ótimo humor de refeição.', 'Sempre.', VM),
      p('Conversas de múmia', 'Mummy socials', 'Ganha conversas próprias, como "Conversar sobre Mumificação" e "Assustar".', 'Sempre.', VM),
    ],
    fraquezas: [
      { titulo: 'Muito lenta', detalhes: 'Não corre nem faz cooper (só na esteira) e manca de um lugar para outro; perde compromissos se andar a pé.' },
      { titulo: 'Inflamável', detalhes: 'As faixas pegam fogo fácil. Fica com medo perto de lareira acesa e tenta apagá-la. Lar à Prova de Fogo ajuda.' },
      { titulo: 'Sem filhos', detalhes: 'Múmias não podem ter bebês.' },
    ],
    necessidades: [
      { titulo: 'Sem Energia e sem Banheiro', detalhes: 'As duas barras não existem.' },
      { titulo: 'Imune à temperatura', detalhes: 'Não sofre com frio nem calor.' },
    ],
    luaCheia: 'Não muda na lua cheia.',
    filhos: [
      { combinacao: 'Múmia + qualquer Sim', resultado: 'Não têm filhos.' },
    ],
    expectativaDeVida: 'Bem mais longa: na duração padrão, a fase de jovem adulto passa de 100 dias.',
    dicas: [
      'Para não perder o emprego, use "Ir para o Trabalho" ou um carro: o atraso a pé é enorme.',
      'Não confunda com a Maldição da Múmia, que é um efeito ruim (mata em duas semanas) e tem curas próprias.',
      'Sem sono, uma múmia treina habilidades de madrugada sem parar.',
    ],
    quiz: [],
    recompensasUteis: [
      { id: 'fireproof-homestead', porque: 'Diminui o risco de a múmia pegar fogo em casa.' },
      { id: 'moodlet-manager', porque: 'Uma das curas da Maldição da Múmia.' },
    ],
    fontes: [en('Mummy'), pt('Múmia'), carl('Mummies', 'worldadventures/mummies.php'), CARL_OCULTOS],
    verificacao: 'divergente',
    divergencia: 'Necessidades: a wiki em inglês e o guia do Carl dizem que a múmia não tem Energia nem Banheiro; a wiki em português diz Banheiro e Fome. Ficamos com Energia e Banheiro, porque a múmia ainda come (o Lanche de Múmia enche a fome).',
    notas: 'Sarcófago Amaldiçoado dos Reis, Lanche de Múmia, "Conversar sobre Mumificação" e "Assustar" são nomes oficiais. A página de múmias do Carl estava fora do ar quando conferimos.',
  },

  {
    id: 'simbot', nome: 'SimBot', nomeEn: 'SimBot', oficial: true, expansao: PS, completo: true,
    lema: 'Sucata no café da manhã, um choque para recarregar e distância de qualquer chuveiro.',
    resumo: 'O SimBot é um robô com jeito de Sim: tem necessidades parecidas (com outros nomes), trabalha, faz amigos e até Oba-Oba, mas não tem filhos. Come sucata, não pega fogo, adora levar choque e voa com jatos nos pés. Água é o seu ponto fraco: molhado, ele entra em curto.',
    comoVirar: [
      m('Meu Melhor Amigo', 'Recompensa duradoura de 40.000 pontos: um SimBot surge já como melhor amigo de quem comprou (sexo aleatório, com carcaça mais simples).', PS),
      m('Inventar', 'Com Invenção 10 e a oportunidade da invenção máxima, o inventor constrói o primeiro SimBot com 1 paládio, 10 frutos da vida, 1 diamante rosa lapidado em coração e 100 sucatas. Depois pode fazer outros e escolher o sexo.', PS),
      m('Elixir', 'Jogar ou dar o Conversor de SimRobô Engarrafado (Alquimia 8, ouro, ferro e paládio).', ['SN', 'PS']),
    ],
    comoDeixar: [
      m('Poderoso Elixir de Cura', 'Desfaz a conversão.', ['SN', 'PS']),
    ],
    poderes: [
      p('Comer sucata', 'Eat scrap', 'Uma única sucata enche a fome (Reservas de Sucata) e dá humor de ótima refeição.', 'Sempre.', PS),
      p('Choque recarrega', 'Electrocution', 'Levar choque não faz mal: ele ganha "Energizado" e enche a bateria.', 'Sempre.', PS),
      p('À prova de fogo', 'Fireproof', 'Não queima nem pega fogo; pode detonar objetos sem se ferir.', 'Sempre.', PS),
      p('Hélice de braço', 'Smash for scrap', 'Gira os braços como hélice e destrói objetos para tirar sucata. Em terreno público rende multas (sem cadeia).', 'Sempre.', PS),
      p('Jatos nos pés', 'Hover', 'Voa baixinho em vez de correr.', 'Sempre.', PS),
      p('Conversar com eletrodomésticos', 'Talk to appliances', 'Conversa com micro-ondas, cafeteira e processador para encher a necessidade social.', 'Sempre.', PS),
    ],
    fraquezas: [
      { titulo: 'Hidrofóbico', detalhes: 'Todo SimBot tem o traço Hidrofóbico. Banho, chuveiro, brincar no esguicho ou armadilhas de vapor causam curto-circuito por 4 horas. Ainda pode se afogar.' },
      { titulo: 'Curto-circuito', detalhes: 'Exausto, ele entra em curto em vez de desmaiar. Outro Sim (Habilidoso 3+) pode consertar ou reprogramar os traços, com risco de choque.' },
      { titulo: 'Sem filhos', detalhes: 'Faz Oba-Oba, mas não engravida nem engravida ninguém.' },
      { titulo: 'Sem maquiagem e tatuagem', detalhes: 'Não tem pele para isso.' },
    ],
    necessidades: [
      { titulo: 'Nomes diferentes', detalhes: 'Fome vira Reservas de Sucata, Banheiro vira Acúmulo de Resíduos, Energia vira Bateria, Social vira Interação com Humanos e Diversão vira Entretenimento. Não tem Higiene.' },
      { titulo: 'Dorme na cama', detalhes: 'Recarrega dormindo como qualquer Sim (solta uns e zeros no lugar dos "Z").' },
    ],
    luaCheia: 'Não muda na lua cheia.',
    filhos: [
      { combinacao: 'SimBot + qualquer Sim', resultado: 'Não têm filhos. SimBots inventados entram na árvore como filhos do inventor.' },
    ],
    expectativaDeVida: 'SimBots contam como idosos para o jogo (não existe SimBot criança).',
    dicas: [
      'Não morre de fome nem de choque nem de fogo: é a escolha certa para mexer em eletrônicos quebrados.',
      'Detonar objetos com Engenhocas da Invenção é seguro para ele.',
      'Para trocar um traço do SimBot, deixe-o entrar em curto e reprograme.',
    ],
    quiz: [],
    recompensasUteis: [
      { id: 'my-best-friend', porque: 'Traz um SimBot pronto, sem inventar.' },
      { id: 'efficient-inventor', porque: 'Gasta menos sucata nas invenções.' },
    ],
    fontes: [en('SimBot'), en('Game_guide:Methods_for_obtaining_a_SimBot'), pt('SimBot'), CARL_OCULTOS],
    verificacao: 'confirmado',
    notas: '"SimBot" e os nomes das necessidades vêm da wiki em português. O elixir aparece na nossa lista como "Conversor de SimRobô Engarrafado"; não achamos o nome do jogo para confirmar.',
  },

  {
    id: 'plumbot', nome: 'Plumbot', nomeEn: 'Plumbot', oficial: true, expansao: NF, completo: true,
    lema: 'Monte do jeito que quiser, troque os chips quando cansar e nunca faça aniversário.',
    resumo: 'Plumbots são os robôs do futuro: montados peça por peça na Oficina de Robôs, não envelhecem e não comem. O que fazem depende dos chips de traço instalados, de faxineiro e babá a artista, apaixonado ou até um robô com desejos e humor próprios.',
    comoVirar: [
      m('Criar um Robô', 'Com Construção de Robôs 2, use a Oficina de Robôs de Reventlov (§1.750) ou a da loja de robôs de Oasis Landing. Criar custa §250; mudar a aparência de um Plumbot existente custa §100.', NF),
      m('Comprar', 'A loja de robôs de Oasis Landing vende Plumbots prontos.', NF),
    ],
    comoDeixar: [
      m('Vender', 'Um Plumbot da família pode ser vendido numa banca de Plumbots ou na loja de robôs. Não há cura: é um robô.', NF),
    ],
    poderes: [
      p('Chips de traço', 'Trait chips', 'De 3 a 7 espaços, conforme a qualidade. Os chips dão funções: Faxineiro Competente, Robô Babá, Chef de Aço, Funcionário de Escritório (pode ter carreira), Capacidade de Amar, Energia Solar, Emoções Simuladas, Senciência (desejo duradouro e oportunidades), entre outros.', 'Construção de Robôs: cada chip pede um nível.', NF),
      p('Habilidade no máximo', 'Skill chips', 'Chips como os de pesca, culinária, jardinagem, pintura e música colocam a habilidade no nível 10 na hora.', 'Chip instalado.', NF),
      p('Sem envelhecer', 'No aging', 'Não faz aniversário; bem cuidado, dura para sempre.', 'Sempre.', NF),
      p('Desligar', 'Shut down', 'Pode se desligar para recuperar bateria.', 'Sempre.', NF),
      p('Sugar energia', 'Siphon power', 'Puxa energia de eletrodomésticos, mas gasta manutenção e costuma quebrar o aparelho.', 'Sempre.', NF),
    ],
    fraquezas: [
      { titulo: 'Manutenção', detalhes: 'Com a barra de manutenção vazia ele começa a falhar e se sacudir. Resolve com "Autorrevisão" ou bebendo 88w55 Classic no sintetizador de bebidas.' },
      { titulo: 'Fogo', detalhes: 'Pode morrer queimado, por meteoro, caindo da mochila a jato ou se afogando no mergulho.' },
      { titulo: 'Muitas limitações', detalhes: 'Não come, não bebe (só o 88w55), não usa chuveiro comum e não tem filhos.' },
    ],
    necessidades: [
      { titulo: 'Bateria e Manutenção', detalhes: 'As duas principais. Quanto maior a qualidade (0 a 10), mais devagar caem. Recarrega na Estação de Carregamento Nexus-9 (§710).' },
      { titulo: 'Social e Diversão', detalhes: 'Só aparecem se houver chips como Funções Amigáveis, Emoções Simuladas ou Senciência.' },
      { titulo: 'Sem Fome, Banheiro e Higiene', detalhes: 'Essas barras nem existem.' },
    ],
    luaCheia: 'Não muda na lua cheia.',
    filhos: [
      { combinacao: 'Plumbot + qualquer Sim', resultado: 'Não têm filhos.' },
    ],
    expectativaDeVida: 'Não envelhece. Um defeito do jogo às vezes faz o Plumbot ter aniversário e sumir; salve antes.',
    dicas: [
      'Mais espaços de chip: o quarto aparece com Construção de Robôs 5 e os outros nos níveis 7, 9 e 10 (pelo guia do Carl).',
      'Energia Solar e Eficiente fazem a bateria durar o dia todo.',
      'Um Plumbot com Robô Babá e Faxineiro Competente cuida da casa sozinho.',
      'A qualidade só sobe se quem faz a revisão tiver Construção de Robôs maior que a qualidade atual.',
    ],
    quiz: [],
    recompensasUteis: [
      { id: 'maintenance-master', porque: 'Ajuda a manter a barra de manutenção cheia.' },
      { id: 'trait-chip-bundle', porque: 'Dá chips de traço sem precisar fabricar.' },
    ],
    fontes: [en('Plumbot'), en('Trait_chip'), pt('Plumbot'), CARL_OCULTOS],
    verificacao: 'confirmado',
    notas: 'Os nomes dos chips de traço são traduções nossas; a wiki em português não os lista. "Plumbot" é o nome oficial.',
  },

  {
    id: 'plantasim', nome: 'PlantaSim', nomeEn: 'PlantSim', oficial: true, expansao: VU, completo: true,
    lema: 'Sol e água bastam: nada de geladeira, nada de banheiro, flores a cada passo.',
    resumo: 'PlantaSims são Sims que viraram planta: roupa de folhas, pele esverdeada e flores brotando por onde passam. Não sentem fome nem precisam de banheiro, recuperam energia e água fazendo fotossíntese ao sol e conversam com as plantas. Não engravidam: em vez disso, geram sementes de Fruto Proibido.',
    comoVirar: [
      m('Fruto Proibido', 'Um Sim adolescente ou mais velho que come o Fruto Proibido ganha "Botanitis Menoris" por 4 horas e vira PlantaSim no fim.', VU),
      m('Cobaia na universidade', 'Sims sem outro estado sobrenatural que viram cobaia no laboratório de ciências têm 20% de chance de ganhar o mesmo humor.', VU),
      m('Beijo Envenenado', 'Quem recebe o beijo envenenado de um PlantaSim tem 15% de chance de virar PlantaSim quando o efeito acaba (se não tiver outro estado de vida).', VU),
      m('Colher um bebê', 'Plantando uma semente de Fruto Proibido (Jardinagem 7) e usando "Colher", pode sair um bebê PlantaSim.', VU),
      m('Clonar', 'Com Ciência 9, uma amostra de DNA de PlantaSim clonada na estação de pesquisa vira um bebê PlantaSim.', VU),
    ],
    comoDeixar: [
      m('Laboratório de ciências', 'Pagar §3.000 no laboratório cura o humor ou o estado.', VU),
      m('Supertempero', 'Criar o Supertempero na estação de pesquisa científica.', VU),
      m('Poderoso Elixir de Cura', 'Também cura (costuma trocar o penteado).', ['SN', 'VU']),
    ],
    poderes: [
      p('Fotossíntese', 'Photosynthesize', 'Ao ar livre, de dia, recupera energia e água ao mesmo tempo.', 'Sempre.', VU),
      p('Falar com plantas', 'Talk to plants', 'Conversa com plantas, com assuntos que nem as fadas têm.', 'Sempre.', VU),
      p('Absorver poças', 'Absorb puddles', 'Limpa poças absorvendo a água.', 'Sempre.', VU),
      p('Beijo de Flor', 'Flower Kiss', 'Um beijo carinhoso exclusivo.', 'Sempre.', VU),
      p('Beijo Envenenado', 'Poison Kiss', 'Contra um inimigo: deixa a vítima verde e "Envenenada" por 3 horas; depois ela vomita ou vira PlantaSim.', 'Declarar a vítima inimiga.', VU),
    ],
    fraquezas: [
      { titulo: 'Água cai rápido', detalhes: 'A barra de água funciona como a higiene: exercício e esforço físico esvaziam rápido.' },
      { titulo: 'Sem gravidez', detalhes: 'Não engravida; tem filhos pelas sementes de Fruto Proibido.' },
    ],
    necessidades: [
      { titulo: 'Água no lugar de Higiene', detalhes: 'Enche nadando, na chuva, na banheira de hidromassagem, no chuveiro ou fazendo fotossíntese.' },
      { titulo: 'Sem Fome e sem Banheiro', detalhes: 'As barras ficam cobertas por folhas. Não morre de fome nem de sede.' },
    ],
    luaCheia: 'Não muda na lua cheia.',
    filhos: [
      { combinacao: 'PlantaSim (Oba-Oba)', resultado: 'Surge uma semente de Fruto Proibido no inventário. Plantada, "Colher" pode dar um bebê PlantaSim e "Cuidar do Jardim" dá o fruto.' },
      { combinacao: 'Pai vira PlantaSim durante a gravidez', resultado: 'Há chance de o bebê nascer PlantaSim.' },
    ],
    expectativaDeVida: 'Igual à de um humano.',
    dicas: [
      'Desafiador da Sujeira faz a barra de água cair bem mais devagar.',
      'Bons em jardinagem e sempre verdes: combinam com o traço Polegar Verde.',
      'Só Sims adolescentes ou mais velhos viram PlantaSim, mas bebês PlantaSim podem nascer.',
    ],
    quiz: [],
    recompensasUteis: [
      { id: 'dirt-defiant', porque: 'A água cai como a higiene; com isso dura muito mais.' },
      { id: 'super-green-thumb', porque: 'Combina com o lado jardineiro do PlantaSim.' },
    ],
    fontes: [en('PlantSim'), pt('Planta-Sim'), carl('PlantSims', 'universitylife/plantsims.php')],
    verificacao: 'divergente',
    divergencia: 'Chance de sair um bebê ao colher o Fruto Proibido: a wiki em inglês diz 50%; a em português, 1%; o guia do Carl diz que, por um defeito, "Colher" sempre dá bebê (se a casa não estiver cheia).',
    notas: 'A wiki em português usa "Planta-Sim" no título e "PlantaSim" no texto. "Botanitis Menoris", Fruto Proibido, "Colher" e "Cuidar do Jardim" são nomes oficiais; os nomes dos beijos e o Supertempero são traduções nossas.',
  },

  {
    id: 'alienigena', nome: 'Alienígena', nomeEn: 'Alien', oficial: true, expansao: ES, completo: true,
    lema: 'Olhos pretos, pele verde, um disco voador na garagem e rochas espaciais no lanche.',
    resumo: 'Alienígenas visitam Sims curiosos pelo espaço e podem se mudar para a família, trazendo o disco voador. Eles escaneiam traços, transmutam gemas, consertam aparelhos com a mente e chamam meteoros. Não são sobrenaturais de verdade: o DNA alienígena se mistura ao humano, e os poderes dos filhos dependem de quanto sangue alienígena eles têm.',
    comoVirar: [
      m('Visita noturna', 'Alienígenas aparecem de madrugada (cerca de meia-noite às 3h). Usar o telescópio e guardar rochas espaciais no terreno aumenta a chance. Faça amizade e convide para morar junto.', ES),
      m('Abdução', 'Homens humanos jovens adultos ou adultos abduzidos podem voltar "grávidos" e ter um bebê 100% alienígena.', ES),
      m('Filho com alienígena', 'O bebê herda parte do DNA alienígena; quanto mais puro, mais poderes.', ES),
    ],
    comoDeixar: [
      m('Diluir o sangue', 'Não há cura. Com o tempo, filhos com humanos diluem o DNA até sumirem os poderes.', ES),
    ],
    poderes: [
      p('Escanear Sims', 'Scan', 'Revela um traço do Sim escolhido a cada escaneamento.', 'Adolescente ou mais.', ES, true),
      p('Sondar Sims', 'Probe', 'Uma "sondagem" que parece sinistra mas acaba em piada.', 'Adolescente ou mais.', ES, true),
      p('Bioimpulsionador e Biodrenagem', 'Bio Boost / Bio Drain', 'Passa ou rouba parte das necessidades de outro Sim.', 'Adolescente ou mais.', ES, true),
      p('Recombobulação de Aparelhos Quebrados', 'Recombobulate', 'Conserta aparelhos quebrados com a mente em segundos.', 'Adolescente ou mais.', ES, true),
      p('Controle da Mente', 'Mind Control', 'Controla um Sim de fora da família por 2 horas (Sims com muita Lógica resistem).', 'Adolescente ou mais.', ES, true),
      p('Transmutação', 'Transmute', 'Transforma gemas e metais em outros de valor igual ou maior. Pede bom humor e gasta poder cerebral.', 'Adolescente ou mais.', ES, true),
      p('Chamar Meteoro', 'Summon Meteor', 'Faz um meteoro cair em 30 minutos. Pede poder cerebral acima de 80% e o esvazia.', 'Com Profissões dos Sonhos instalada.', ['ES', 'PS'], true),
      p('Disco voador', 'Galaxa Space Car', 'Abduzir amigos de brincadeira, criar tempestades e, com Habilidoso 7 para melhorar, viajar no espaço e invadir terrenos públicos.', 'Ter o disco (vem com o alienígena).', ES),
    ],
    fraquezas: [
      { titulo: 'Sem cirurgia plástica', detalhes: 'Não podem mudar o rosto no hospital.' },
      { titulo: 'Roubar rochas dá cadeia', detalhes: 'Podem roubar rochas espaciais no laboratório à noite, mas correm o risco de ser presos.' },
      { titulo: 'Fora do Criar um Sim', detalhes: 'Não dá para criar um alienígena de verdade no Criar um Sim; só um humano parecido.' },
    ],
    necessidades: [
      { titulo: 'Poder Cerebral no lugar de Energia', detalhes: 'Dormir não enche. Use "Restaurar Poder Cerebral" (cerca de 4 a 5 horas para encher) ou coma rochas espaciais. Crianças pequenas e crianças usam energia normal.' },
      { titulo: 'Não desmaia', detalhes: 'Alienígenas não desmaiam.' },
    ],
    luaCheia: 'Não muda na lua cheia.',
    filhos: [
      { combinacao: 'Alienígena + humano', resultado: 'O bebê fica com parte do DNA alienígena; com 50% ou mais tem poderes e poder cerebral.' },
      { combinacao: 'Alienígena + sobrenatural', resultado: 'Pode nascer alienígena, do outro estado de vida (com aparência alienígena, sem poderes) ou híbrido.' },
    ],
    expectativaDeVida: 'Igual à de um humano.',
    dicas: [
      'Para atrair alienígenas: telescópio toda noite, várias rochas espaciais guardadas no terreno e muita Lógica.',
      'Transmutar gemas baratas em caras é uma ótima fonte de dinheiro.',
      'Podem trabalhar meio período como cobaia no laboratório ou vender segredos na base militar.',
    ],
    quiz: [],
    recompensasUteis: [
      { id: 'collection-helper', porque: 'Mostra rochas espaciais e gemas para comer ou transmutar.' },
    ],
    fontes: [en('Alien'), pt('Alienígena'), CARL_OCULTOS],
    verificacao: 'divergente',
    divergencia: 'Tempo para encher o poder cerebral: a wiki em inglês fala em pouco mais de 4 horas; o guia do Carl, em cerca de 5. Chance de gravidez após a abdução: só o Carl dá um número (33%).',
    notas: 'Os nomes dos poderes são os oficiais da wiki em português. "Disco voador" é nossa forma de chamar o OVNI (nome do jogo: Carro Espacial Galáxia).',
  },

  {
    id: 'amigo-imaginario', nome: 'Amigo Imaginário', nomeEn: 'Imaginary Friend', oficial: true, expansao: GE, completo: true,
    lema: 'Começa como boneco, cresce junto com a criança e um dia pode virar gente de verdade.',
    resumo: 'O amigo imaginário chega pelo correio como um boneco para o bebê. Se a criança brincar muito com ele, ele ganha vida como um boneco de pano do tamanho dela, que só ela vê. Com uma poção especial, vira um Sim de verdade, jogável, com cabelo e olhos fora do comum e uma caminhada saltitante.',
    comoVirar: [
      m('Boneco pelo correio', 'Pouco depois do nascimento de um bebê, chega um pacote com o boneco (a wiki em inglês fala em 75% de chance). Bebês criados no Criar um Sim também podem receber.', GE),
      m('Ganhar vida', 'O bebê precisa brincar bastante com o boneco. Ao virar criança, com relação alta, o boneco "quer se soltar" e vira o amigo imaginário.', GE),
      m('Virar real', 'Com a Poção Metamórfica de Amigo Imaginário (Lógica 8 e a Estação Catalisadora de Laboratório de Química) ou por uma oportunidade do laboratório: levar uma Joia Arco-Íris e comprar a poção por §4.500. Aí aparece "Oferecer para Tornar Real".', GE),
    ],
    comoDeixar: [
      m('Não criar laço', 'Se você não quiser o amigo, guarde o boneco no inventário de outro Sim e não deixe a criança brincar com ele.', GE),
    ],
    poderes: [
      p('Visível só para o dono', 'Only owner sees it', 'Antes de virar real, só a criança dona vê e interage com ele.', 'Fase de boneco vivo.', GE),
      p('Ajudante', 'Helper', 'A criança pode pedir lanche, ajuda na limpeza ou que ele a deixe em paz.', 'Fase de boneco vivo.', GE),
      p('Cresce com o dono', 'Grows up', 'Fica do tamanho da criança e cresce de novo quando ela vira adolescente e jovem adulta.', 'Fase de boneco vivo.', GE),
      p('Trocar de forma', 'Switch forms', 'Depois de real, alterna entre a forma humana e a de boneco de pano.', 'Amigo real.', GE),
      p('Desfilar', 'Strut', 'Caminhada própria e saltitante, rápida, mesmo na forma humana.', 'Amigo real.', GE),
    ],
    fraquezas: [
      { titulo: 'Não é humano', detalhes: 'Mesmo real, não pode ser mordido por vampiros nem lobisomens, e fazer Oba-Oba com ele desonra uma celebridade.' },
      { titulo: 'Casa cheia', detalhes: 'Não vira real numa família de 8 Sims.' },
    ],
    necessidades: [
      { titulo: 'As de um Sim comum', detalhes: 'Depois de real, tem as mesmas necessidades de um humano e pode estudar e trabalhar.' },
    ],
    luaCheia: 'Não muda na lua cheia.',
    filhos: [
      { combinacao: 'Amigo real + qualquer Sim', resultado: 'Pode ter filhos; eles podem herdar o cabelo e os olhos diferentes e a forma de boneco, e ainda podem ganhar o próprio amigo imaginário.' },
    ],
    expectativaDeVida: 'Depois de real, começa na mesma idade do dono e envelhece normalmente.',
    dicas: [
      'Dê um nome ao boneco: o nome escolhido define se o amigo real será homem ou mulher.',
      'Salve antes do aniversário da criança: às vezes a ação de crescer do amigo trava a fila do dono.',
      'Com Volta ao Mundo, viajar antes de tornar o amigo real pode "quebrar" o boneco.',
    ],
    quiz: [],
    recompensasUteis: [],
    fontes: [en('Imaginary_friend'), pt('Amigo_imaginário'), CARL_OCULTOS],
    verificacao: 'divergente',
    divergencia: 'Para se livrar do boneco, a wiki em português diz que dá para vendê-lo no modo Compra; a em inglês diz que não dá para vender sem mods. A chance de 75% de receber o boneco aparece só na wiki em inglês. O guia do Carl não cita o nível de Lógica nem o preço da poção.',
    notas: 'Joia Arco-Íris e Estação Catalisadora de Laboratório de Química são nomes oficiais; "Poção Metamórfica de Amigo Imaginário" e os nomes das habilidades são traduções nossas.',
  },
];

for (const f of fichas) {
  for (const r of f.recompensasUteis) if (!idsRecompensas.has(r.id)) throw new Error(`Recompensa inexistente em ${f.id}: ${r.id}`);
  const i = estados.findIndex((e) => e.id === f.id);
  if (i < 0) estados.push(f); else estados[i] = f;
}
fs.writeFileSync(arq, JSON.stringify(estados, null, 2) + '\n');
console.log('Estados de vida:', estados.length, '| completos:', estados.filter((e) => e.completo).map((e) => e.id).join(', '));
