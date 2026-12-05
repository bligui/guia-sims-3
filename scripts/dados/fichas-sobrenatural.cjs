/**
 * Fichas de Bruxa, Fada, Zumbi e Fantasma. Roda com: node scripts/dados/fichas-sobrenatural.cjs
 * Substitui as quatro entradas em estados-de-vida.json (pode rodar de novo). Texto nosso.
 * Nomes oficiais dos feitiços e truques: wiki PT-BR (páginas Feitiço e Fada).
 */
const fs = require('fs');
const path = require('path');
const arq = path.join(__dirname, '..', '..', 'src', 'data', 'sobrenatural', 'estados-de-vida.json');
const estados = JSON.parse(fs.readFileSync(arq, 'utf8'));

const SN = ['SN'];
const F = {
  bruxaEn: { titulo: 'The Sims Wiki: Witch', url: 'https://sims.fandom.com/wiki/Witch' },
  bruxaPt: { titulo: 'The Sims Wiki (PT-BR): Bruxa', url: 'https://sims.fandom.com/pt-br/wiki/Bruxa' },
  feiticoPt: { titulo: 'The Sims Wiki (PT-BR): Feitiço', url: 'https://sims.fandom.com/pt-br/wiki/Feiti%C3%A7o' },
  carlBruxa: { titulo: "Carl's Sims 3 Guide: Witches", url: 'https://www.carls-sims-3-guide.com/supernatural/witches.php' },
  fadaEn: { titulo: 'The Sims Wiki: Fairy', url: 'https://sims.fandom.com/wiki/Fairy' },
  fadaPt: { titulo: 'The Sims Wiki (PT-BR): Fada', url: 'https://sims.fandom.com/pt-br/wiki/Fada' },
  carlFada: { titulo: "Carl's Sims 3 Guide: Fairies", url: 'https://www.carls-sims-3-guide.com/supernatural/fairies.php' },
  zumbiEn: { titulo: 'The Sims Wiki: Zombie', url: 'https://sims.fandom.com/wiki/Zombie' },
  zumbiPt: { titulo: 'The Sims Wiki (PT-BR): Zumbi', url: 'https://sims.fandom.com/pt-br/wiki/Zumbi' },
  carlZumbi: { titulo: "Carl's Sims 3 Guide: Zombies", url: 'https://www.carls-sims-3-guide.com/supernatural/zombies.php' },
  fantEn: { titulo: 'The Sims Wiki: Ghost', url: 'https://sims.fandom.com/wiki/Ghost' },
  fantPt: { titulo: 'The Sims Wiki (PT-BR): Fantasma', url: 'https://sims.fandom.com/pt-br/wiki/Fantasma' },
  carlFant: { titulo: "Carl's Sims 3 Guide: Ghosts", url: 'https://www.carls-sims-3-guide.com/info/ghosts.php' },
  carlMorte: { titulo: "Carl's Sims 3 Guide: Death", url: 'https://www.carls-sims-3-guide.com/info/death.php' },
};

const p = (nome, nomeEn, descricao, comoDesbloquear, expansao = SN, oficial = true) => ({ nome, nomeEn, oficial, descricao, comoDesbloquear, expansao });
const m = (metodo, detalhes, expansao = SN) => ({ metodo, detalhes, expansao });

const fichas = {
  bruxa: {
    id: 'bruxa', nome: 'Bruxa/Bruxo', nomeEn: 'Witch', oficial: true, expansao: SN, completo: true,
    lema: 'Varinha na mão, vassoura na garagem e uma maldição guardada para quem merece.',
    resumo: 'Bruxas parecem Sims comuns, mas carregam uma varinha e uma barra de magia. Começam só conjurando maçãs e brincando com magia; com a prática da habilidade oculta de Feitiços chegam a congelar Sims, encantar necessidades, amaldiçoar inimigos e até trazer mortos de volta como zumbis. Não vivem mais que os humanos.',
    comoVirar: [
      m('Criar um Sim', 'Escolha Bruxa em "Tipos Sobrenaturais", na aba Básico.'),
      m('Elixir de bruxa', 'Beber (ou jogar em alguém) a Garrafa de Poção de Bruxo. Às vezes aparece à venda na loja de elixires (cerca de §2.000); com Alquimia 9 dá para fazer na estação de alquimia.'),
      m('Genética', 'Filho de bruxa com não bruxa tem 50% de chance de nascer bruxo; filho de duas bruxas sempre nasce bruxo. Clones de bruxas também são bruxas.'),
    ],
    comoDeixar: [
      m('Poderoso Elixir de Cura', 'Alquimia nível 7: Flor de Acônito, Orbes Brilhantes e Rubi. Cura quem bebe ou quem leva o frasco na cara.'),
      m('Pedido do par romântico', 'O par romântico pode pedir para a bruxa abandonar a magia. Aceito, abre uma oportunidade: ela vai à Câmara da Antiguidade (ou ao laboratório de ciências) e volta humana.'),
    ],
    poderes: [
      p('Conjurar Maçã e Brincar com Magia', 'Conjure Apple / Play with Magic', 'Maçã no inventário e diversão para a bruxa. Bruxas malvadas podem conjurar maçã envenenada, que faz quem come desmaiar.', 'Nível 0.'),
      p('Chuva Enfeitiçada', 'Bewitching Rain', 'Usada na pedra do clima: faz os Sims por perto dançarem na chuva. Se falhar, cai um raio.', 'Nível 0.', SN, false),
      p('Encanto da Boa Sorte', 'Good Luck Charm', 'Dá o efeito "Dia de Sorte" ao alvo.', 'Nível 1.'),
      p('Ritual de Conversão', 'Conversion Ritual', 'Transforma um colecionável (fruta, peixe, gema, inseto…) em outro. Precisa de uma mesa ou bancada.', 'Nível 1.'),
      p('Bola de Fogo e Bola de Gelo', 'Fire Blast / Ice Blast', 'Fogo chamusca (e pode incendiar) o alvo; gelo deixa com muito frio ou congela por 2 horas. Uma desfaz o efeito da outra.', 'Nível 2.'),
      p('Aprimorar Magicamente', 'Magical Upgrade', 'Aprimora objetos como um Sim habilidoso, sem treinar Habilidoso. Também transforma guarda-roupas grandes em portais mágicos (aventuras de texto com prêmios).', 'Nível 3.'),
      p('Duelo de Feitiços', 'Spellcasting Duel', 'Desafia outra bruxa de nível 3 ou mais. Vence quem tem mais habilidade; o resultado dá efeito de humor por 3 horas.', 'Nível 3.'),
      p('Encanto do Amor', 'Love Charm', 'O próximo Sim que falar com o alvo vira interesse romântico dele.', 'Nível 4.'),
      p('Maldição Transformar em Sapo', 'Toadification Curse', 'Transforma um Sim comum em sapo. Só funciona em humanos. Um beijo desfaz.', 'Nível 4.'),
      p('Maldição da Assombração', 'Haunting Curse', 'Um fantasma persegue o alvo por 2 dias e o deixa assustado.', 'Nível 5. A partir deste nível as animações de magia ficam mais elaboradas.'),
      p('Encantos de Fome, Banheiro e Higiene', 'Hunger / Bladder / Hygiene Charms', 'Enchem a necessidade escolhida do alvo. Em vampiros existe também o encanto da sede.', 'Nível 6.'),
      p('Maldições de Fome, Banheiro e Higiene', 'Hunger / Bladder / Hygiene Curses', 'Esvaziam a necessidade do alvo. A da sede, em vampiros, pode matar.', 'Nível 7.'),
      p('Encanto do Sol', 'Sunlight Charm', 'Efeito "Banhado pela Luz do Sol": cura zumbis, sapos, a peste, a maldição da múmia e alergias, e protege de vampiros.', 'Nível 8.'),
      p('Maldição da Peste', 'Pestilence Curse', 'O alvo fica doente; se não for curado em 1 dia, pega a praga (-30 por 2 dias) e pode contaminar outros. Mel, pimenta ou o Encanto do Sol curam.', 'Nível 8.'),
      p('Ritual de Restauração', 'Restoration Ritual', 'Limpa e conserta o lote inteiro e desarma pegadinhas.', 'Nível 9.'),
      p('Ritual de Reanimação', 'Reanimation Ritual', 'Usado numa lápide ou urna, traz o Sim de volta como zumbi (não funciona com crianças).', 'Nível 10.'),
    ],
    fraquezas: [
      { titulo: 'Feitiços falham', detalhes: 'Todo feitiço pode sair ao contrário, mais ainda com magia baixa, varinha simples ou pouca habilidade. Alguns erros são graves: falhar na Maldição da Assombração mata a bruxa, e falhar no Ritual de Reanimação a transforma em zumbi por 6 horas.' },
      { titulo: 'Magia esgotada', detalhes: 'Com a barra em 50% aparece um aviso; em 25%, um efeito negativo. Zerada, a magia para de recarregar por várias horas (veja a divergência).' },
      { titulo: 'Sem varinha, sem feitiço', detalhes: 'Só Conjurar Maçã funciona sem varinha, a menos que a bruxa tenha a recompensa Mãos Mágicas.' },
    ],
    necessidades: [
      { titulo: 'As mesmas de um humano', detalhes: 'Fome, energia, banheiro e o resto continuam iguais.' },
      { titulo: 'Recarregar a magia', detalhes: 'A barra se recarrega sozinha com o tempo, mais rápido voando de vassoura (ou na arena de vassouras). A Essência da Magia (Alquimia 4) enche na hora.' },
      { titulo: 'Familiar', detalhes: 'Com Pets, ter um gato ou animal pequeno por perto dá o efeito "Familiar": a bruxa gasta menos magia e aprende Feitiços mais rápido.' },
    ],
    luaCheia: 'Na lua cheia, bruxas gastam metade da magia e têm 25% mais chance de sucesso nos feitiços.',
    filhos: [
      { combinacao: 'Bruxa + bruxa', resultado: 'O bebê sempre nasce bruxo.' },
      { combinacao: 'Bruxa + humano ou outro sobrenatural', resultado: '50% de chance de nascer bruxo.' },
      { combinacao: 'Bebês e crianças bruxos', resultado: 'Bebês fazem brinquedos sumirem; os feitiços só começam na adolescência.' },
    ],
    expectativaDeVida: 'Igual à de um humano: bruxas não vivem mais tempo.',
    dicas: [
      'Para subir Feitiços rápido no começo, use "Brincar com Magia" e "Conjurar Maçã" e deixe a barra recarregar voando de vassoura.',
      'Treine nas noites de lua cheia: menos gasto e menos falhas.',
      'Bruxas aprendem Alquimia mais rápido e têm cerca de 10% de desconto na loja de elixires.',
      'Use guarda-roupas aprimorados (nível 3) como portais: rendem gemas, sementes, peixes e obras de arte.',
      'Evite a Maldição da Assombração com magia baixa: a falha mata a bruxa.',
    ],
    quiz: ['magia', 'estudo'],
    recompensasUteis: [
      { id: 'magic-hands', porque: 'Feitiços sem varinha, com menos gasto de magia e sem nunca sair pela culatra.' },
      { id: 'moodlet-manager', porque: 'Tira efeitos ruins de feitiços que falharam.' },
      { id: 'steel-bladder', porque: 'A Maldição do Banheiro de outra bruxa perde a graça.' },
    ],
    fontes: [F.bruxaEn, F.bruxaPt, F.feiticoPt, F.carlBruxa],
    verificacao: 'divergente',
    divergencia: 'Magia zerada: a wiki em inglês diz que a barra para de recarregar por 6 horas; o guia do Carl fala em um efeito de 8 horas e 4 horas para a barra voltar. Mãos Mágicas: a descrição do jogo, a página de bruxas da wiki em inglês e o Carl dizem que os feitiços nunca falham; a página de recompensas da wiki em inglês diz que ainda podem falhar sem efeito, mas nunca se voltam contra a bruxa.',
    notas: 'Os nomes dos feitiços são os oficiais da wiki em português, menos "Chuva Enfeitiçada", que não achamos. A wiki em português chama o encanto de nível 8 de "Encanto do Sol" e também de "Encanto da Luz".',
  },

  fada: {
    id: 'fada', nome: 'Fada', nomeEn: 'Fairy', oficial: true, expansao: SN, completo: true,
    lema: 'Asas, travessuras e luz da lua.',
    resumo: 'Fadas voam em vez de andar, têm dom para jardinagem e adoram pregar peças. Usam a magia de fada em auras que ajudam os Sims por perto, truques e armadilhas. Podem encolher até a forma natural, uma bolinha de luz, para entrar na casa de fada. Vivem bem mais que os humanos.',
    comoVirar: [
      m('Criar um Sim', 'Escolha Fada em "Tipos Sobrenaturais". Na aba "Básico de Fada" você escolhe entre 6 formatos de asa e a cor.'),
      m('Bênção de Fada Engarrafada', 'Às vezes à venda na loja de elixires (cerca de §2.000) ou feita com Alquimia 10.'),
      m('Procurar fadas no Viveiro Fadástico', 'Usar "Procurar Fadas" no arboreto às vezes dá uma oportunidade de virar fada.'),
      m('Genética', 'Filho de duas fadas sempre é fada; com humano ou outro sobrenatural, 50% de chance.'),
    ],
    comoDeixar: [
      m('Poderoso Elixir de Cura', 'Alquimia nível 7: Flor de Acônito, Orbes Brilhantes e Rubi.'),
      m('Pedir para Renunciar às Fadas', 'Interação romântica. Se a fada aceitar, ela vai a um lote da cidade e perde asas e poderes (veja a divergência sobre o local).'),
    ],
    poderes: [
      p('Voar', 'I Can Fly', 'Toda fada se move voando, mais rápido que andando. A interação "Eu Posso Voar" dá diversão.', 'Nível 0.'),
      p('Cabeça Quente e Dentadura de Corda', 'Hot Head / Chattering Teeth', 'Truques: o alvo solta fumaça e fogo pela boca, ou treme de frio.', 'Nível 0.'),
      p('Aura da Tranquilidade', 'Aura of Soothing', 'Aura azul que dá um efeito de calma a todos por perto.', 'Nível 0.'),
      p('Conceder Voo da Felicidade', 'Flight of Felicity', 'Pó de fada que faz outro Sim voar por um tempo.', 'Nível 1.'),
      p('Aura da Criatividade', 'Aura of Creativity', 'Aura verde: acelera Escrita, Pintura, instrumentos e Culinária.', 'Nível 1.'),
      p('Armadilhas no Vaso Sanitário e no Chuveiro', 'Fairy Trap Toilet / Shower', 'O vaso transborda na descarga; o chuveiro tinge o cabelo de uma cor berrante.', 'Nível 2.'),
      p('Conserto de Fada', 'Fairy Repair', 'A fada encolhe e conserta objetos sem risco de choque. Não conta para os desafios de Habilidoso.', 'Nível 3.'),
      p('Aura do Corpo e Mente', 'Aura of Body and Mind', 'Aura vermelha: acelera Atletismo, Carisma e Lógica.', 'Nível 3.'),
      p('Barriga às Voltas e Armadilha na Lata de Lixo', 'Tummy Twister / Fairy Trap Trashcan', 'O alvo arrota; quem mexe na lata de lixo da rua leva lixo na cara.', 'Nível 4.'),
      p('Florescer', 'Bloom', 'Faz uma planta crescer um estágio na hora (e às vezes ressuscita plantas mortas). Se falhar, aparecem ervas daninhas ou a planta morre.', 'Nível 5 (veja a divergência).'),
      p('Tirar a Roupa e Armadilha no Sofá', 'Skivvies / Fairy Trap Sofa', 'O alvo fica de pijama, envergonhado; quem senta no sofá ou namoradeira com armadilha cochila.', 'Nível 6.'),
      p('Ouro e Sapos', 'Gold and Toads', 'O alvo passa horas tossindo sapos ou moedas de fada (vendidas por §77).', 'Nível 7.'),
      p('Armadilha na Caixa de Correio', 'Fairy Trap Mailbox', 'Quem pega a correspondência é atacado por abelhas.', 'Nível 8.'),
      p('Armadilha no LHAMA', 'Fairy Trap LLAMA', 'Quem usa o LHAMA vai parar no lugar errado.', 'Nível 9.'),
      p('Beleza Interior', 'Inner Beauty', 'Deixa o rosto do alvo deformado por 24 horas, e cada maldade dele prolonga o efeito.', 'Nível 10.'),
    ],
    fraquezas: [
      { titulo: 'Truques falham', detalhes: 'Mesmo com muita habilidade, truques podem sair errado. Pregar peças em outras fadas ou em bruxas aumenta o risco de o feitiço voltar.' },
      { titulo: 'Magia esgotada', detalhes: 'Sem magia, a fada fica cerca de 6 horas com um efeito negativo e sem poderes.' },
      { titulo: 'Lua nova', detalhes: 'Na lua nova a fada fica com "Faminta por Luar" (-5).' },
      { titulo: 'Céticos', detalhes: 'Sims com o traço Cético tentam acertar a fada com um mata-moscas quando ela faz a Praga Brincalhona, e o relacionamento despenca.' },
    ],
    necessidades: [
      { titulo: 'As mesmas de um humano', detalhes: 'Fadas comem, dormem e usam o banheiro normalmente.' },
      { titulo: 'Recarregar a magia', detalhes: 'A barra enche sozinha em algumas horas, mais rápido na casa de fada, no trenzinho de brinquedo ou bebendo Ponche de Pólen. A Essência da Magia enche na hora.' },
      { titulo: 'Casa de fada', detalhes: 'Dentro dela a fada recarrega magia, mata a fome com Ponche de Pólen e usa auras sem gastar magia.' },
    ],
    luaCheia: 'Toda noite, menos na lua nova, a fada ganha "Energizada pelo Luar", mais forte quanto mais perto da lua cheia. Na lua nova fica com "Faminta por Luar" (-5).',
    filhos: [
      { combinacao: 'Fada + fada', resultado: 'O bebê sempre é fada.' },
      { combinacao: 'Fada + humano ou outro sobrenatural', resultado: '50% de chance de ser fada.' },
      { combinacao: 'Bebês, crianças e adolescentes', resultado: 'Bebês não têm asas (a cor aparece no brilho); crianças fazem só 4 truques; adolescentes já fazem quase tudo.' },
    ],
    expectativaDeVida: 'Cerca de 315 dias com a duração padrão (humanos vivem 90). Só as fases de jovem adulto e adulto ficam mais longas, com 105 dias cada.',
    dicas: [
      'Use as auras o tempo todo: são o jeito mais rápido de subir Magia de Fada, e a Aura do Corpo e Mente acelera as habilidades da família toda.',
      'Fadas nascem com o traço Dedo Verde e aprendem Carisma mais rápido: são ótimas jardineiras.',
      'Florescer em 100 plantas, com Jardinagem 10, completa um desejo duradouro.',
      'Pó de fada (dado pela fada) cura zumbis ou faz outro Sim flutuar.',
      'Com Estações, a fada pode usar a pedra do clima para fazer chover flores, regando e adubando todos os jardins da cidade.',
    ],
    quiz: ['natureza', 'travessura'],
    recompensasUteis: [
      { id: 'king-queen-of-the-fae', porque: 'Troca as asas quando quiser, chama fadas conhecidas e gasta menos magia.' },
      { id: 'super-green-thumb', porque: 'Combina com o dom natural das fadas para jardinagem.' },
      { id: 'moodlet-manager', porque: 'Tira efeitos ruins de truques que voltaram.' },
    ],
    fontes: [F.fadaEn, F.fadaPt, F.carlFada],
    verificacao: 'divergente',
    divergencia: 'Florescer: nível 4 na wiki em inglês, nível 5 na wiki em português e no guia do Carl (mostramos 5). Renunciar às Fadas: a wiki em inglês manda ir ao Viveiro Fadástico (arboreto); a em português, à Câmara da Antiguidade.',
    notas: 'Nomes de truques, auras e armadilhas são os oficiais da wiki em português. "Ponche de Pólen" e "Eu Posso Voar" são traduções nossas.',
  },

  zumbi: {
    id: 'zumbi', nome: 'Zumbi', nomeEn: 'Zombie', oficial: true, expansao: SN, completo: true,
    lema: 'Cérebros… digo, plantas.',
    resumo: 'Em Sobrenatural, ser zumbi é quase sempre uma condição passageira, não um estado de vida completo. O zumbi tem pele cinza-esverdeada, anda arrastando os pés, come as plantas do quintal e tenta morder outros Sims. Não dá para criar um zumbi no Criar um Sim.',
    comoVirar: [
      m('Mordida', 'Um zumbi usa "Cééérebros" e morde um Sim. Só funciona em humanos jovens adultos, adultos e idosos; outros sobrenaturais só fingem susto.'),
      m('Elixir de Zumbificação', 'Alquimia nível 3: Raiz de Mandrágora, qualquer cogumelo e qualquer inseto. Dura 2 dias (a tabela da wiki em inglês fala em 6 horas). A Zumbificação Poderosa (Alquimia 9) deixa o Sim zumbi para sempre.'),
      m('Ritual de Reanimação', 'Uma bruxa de nível 10 usa o ritual numa lápide e o morto volta como zumbi. Se o ritual falhar, quem vira zumbi é a bruxa, por 6 horas.'),
      m('Sorvete Congela-Cérebro', 'Comer esse lanche rápido tem 0,6% de chance de transformar o Sim em zumbi uma hora depois.'),
      m('Lua cheia', 'Em toda lua cheia o jogo transforma alguns moradores em zumbis.'),
    ],
    comoDeixar: [
      m('Elixir de Cura ou Poderoso Elixir de Cura', 'Elixir de Cura: Alquimia 2 (Raiz de Mandrágora e Raiz de Valeriana Vermelha). Os dois curam a zumbificação.'),
      m('Encanto do Sol', 'Feitiço de bruxa, nível 8.'),
      m('Pó de fada', 'Um frasco de pó de fada usado no zumbi.'),
      m('Gerenciador de Humor', 'A recompensa duradoura cura zumbis.', ['base']),
      m('Esperar', 'A zumbificação comum passa sozinha depois de 48 horas.'),
      m('Lança-Ervilhas', 'Zumbi derrotado por um Lança-Ervilhas volta ao normal. O objeto só vinha na edição limitada de Sobrenatural.'),
    ],
    poderes: [
      p('Arghhh e Cééérebros', 'Arghhh / Braaaiiins', 'As únicas interações do zumbi: assustar e tentar morder.', 'Inato.'),
      p('Correr', 'Run', 'Anda devagar, mas corre se você mandar.', 'Inato.', SN, false),
    ],
    fraquezas: [
      { titulo: 'Efeito Zumbificado', detalhes: '-30 no humor enquanto durar.' },
      { titulo: 'Vida social quase zero', detalhes: 'Zumbis só grunhem. Não conversam com outros zumbis, não fazem Oba-Oba e quase ninguém consegue interagir com eles (xadrez é exceção).' },
      { titulo: 'Animais', detalhes: 'Bichos de estimação não gostam de zumbis.' },
    ],
    necessidades: [
      { titulo: 'As mesmas de antes', detalhes: 'As necessidades e o tempo de vida continuam os do estado de vida anterior.' },
      { titulo: 'Plantas', detalhes: 'Zumbis tentam comer tudo o que é colhível no lote, inclusive árvores.' },
    ],
    luaCheia: 'Na lua cheia, alguns Sims viram zumbis e se juntam nos quintais, principalmente o da família ativa. Eles passam por portões, mas quase nunca entram em casa nem em hortas cercadas.',
    filhos: [
      { combinacao: 'Zumbi + qualquer Sim', resultado: 'Zumbis não fazem Oba-Oba, então não têm filhos enquanto estão zumbificados.' },
    ],
    expectativaDeVida: 'A mesma do estado de vida que o Sim tinha antes.',
    dicas: [
      'Cerque a horta com uma cerca e um portão trancado para quem não é da família: zumbis quase nunca entram.',
      'Quem não quer zumbis pode desligar a lua cheia nas opções (deixando uma fase fixa que não seja a cheia).',
      'Bebês, crianças, animais, sereias, robôs e lobisomens transformados nunca viram zumbis.',
      'Uma fada pode virar zumbi por elixir, mas não por mordida.',
    ],
    recompensasUteis: [
      { id: 'moodlet-manager', porque: 'Cura a zumbificação na hora.' },
    ],
    fontes: [F.zumbiEn, F.zumbiPt, F.carlZumbi],
    verificacao: 'confirmado',
    notas: '"Sorvete Congela-Cérebro" e "Lança-Ervilhas" são traduções nossas.',
  },

  fantasma: {
    id: 'fantasma', nome: 'Fantasma', nomeEn: 'Ghost', oficial: true, expansao: ['base', 'SN'], completo: true,
    lema: 'A vida continua, só que transparente.',
    resumo: 'Sims que morrem viram fantasmas, com cor e jeito de agir que dependem de como morreram. Eles flutuam, atravessam paredes, assombram móveis e visitam casas ligadas a eles. Dá para jogar com um fantasma e até trazê-lo de volta à vida. Com Sobrenatural, fantasmas podem ser criados no Criar um Sim.',
    comoVirar: [
      m('Morrer', 'Todo Sim que morre deixa uma lápide ou urna com seu fantasma.', ['base']),
      m('Criar um Sim', 'Com Sobrenatural, escolha Fantasma e o tipo de morte (até de expansões que você não tem).'),
      m('Meu Fantasma, Meu Problema', 'Oportunidade que torna um fantasma jogável. Leve a urna ou lápide ao laboratório de ciências; repetir custa §5.000.', ['base']),
      m('Poção Fantasma', 'Com Gerações, a Poção Fantasma (mesa de química) deixa o Sim com aparência e poderes de fantasma por 3 horas, sem morrer.', ['GE']),
    ],
    comoDeixar: [
      m('Ambrósia', 'Prato de Culinária que traz um fantasma jogável de volta à vida.', ['base']),
      m('Flor da Morte', 'Se o Sim tiver uma Flor da Morte no inventário ao morrer, a Morte leva a flor e deixa o Sim vivo.', ['VM']),
      m('Voltar ao Além', 'Clicar no fantasma (ou na lápide do inventário) e escolher "Voltar ao Além" o devolve ao túmulo.', ['base']),
      m('Gênio', 'Um gênio pode realizar o desejo de ressuscitar alguém.', ['ST']),
      m('Máquina do tempo', 'Fantasmas que viajam no tempo têm chance de voltar vivos.', ['NF']),
    ],
    poderes: [
      p('Flutuar e atravessar paredes', 'Float', 'Fantasmas jogáveis flutuam e passam por paredes fechadas.', 'Inato.', ['base'], false),
      p('Assombrar e possuir', 'Haunt / Possess', 'Fantasmas ficam invisíveis, assombram móveis e assustam Sims.', 'Inato.', ['base'], false),
      p('Vida normal', 'Normal life', 'Comem, dormem, trabalham e vão à escola, podem casar e ter filhos, inclusive bebês fantasmas.', 'Fantasma jogável.', ['base'], false),
    ],
    fraquezas: [
      { titulo: 'Relacionamento zera', detalhes: 'Quando o fantasma volta ao túmulo, o relacionamento com ele é zerado. Para fazer amizade, leve a urna ou lápide para casa.' },
      { titulo: 'Ciúme além-túmulo', detalhes: 'O fantasma de um cônjuge (que não morreu de velhice) continua noivo do vivo e fica bravo se o vir com outra pessoa.' },
      { titulo: 'Fantasmas jogáveis envelhecem', detalhes: 'Fantasmas trazidos de volta durante o jogo envelhecem e voltam ao além com o tempo, a menos que comam Ambrósia. Os criados no Criar um Sim não envelhecem.' },
      { titulo: 'Sem lápide, sem volta', detalhes: 'Fantasmas que perderam a lápide não podem ser ressuscitados.' },
    ],
    necessidades: [
      { titulo: 'As mesmas de um humano', detalhes: 'Fantasmas jogáveis comem, dormem e limpam a casa como Sims vivos.' },
      { titulo: 'Jeito de agir pela morte', detalhes: 'Afogados evitam água; eletrocutados têm medo de aparelhos quebrados; os que morreram de fome comem qualquer coisa largada.' },
    ],
    luaCheia: 'Na lua cheia aparecem muitos mais fantasmas pela cidade.',
    filhos: [
      { combinacao: 'Fantasma + vivo', resultado: 'Cerca de 50% de chance de nascer um bebê fantasma. Um fantasma homem precisa ser jogável antes.' },
      { combinacao: 'Bebês fantasmas', resultado: 'Envelhecem e um dia voltam ao além, como os fantasmas jogáveis.' },
    ],
    expectativaDeVida: 'Fantasmas criados no Criar um Sim não envelhecem. Os que viraram jogáveis no jogo envelhecem e voltam ao além, a não ser que comam Ambrósia.',
    dicas: [
      'Tipos de morte e cores no jogo base: velhice (cinza com brilhos), afogamento (azul), choque (amarelo), fogo (laranja/vermelho) e fome (rosa-arroxeado, inclusive quem foi comido pela Planta Vaca).',
      'Mortes das expansões: maldição da múmia (Volta ao Mundo), meteoro (Profissões dos Sonhos), sede (vampiros), estátua humana e túmulo aquático (Showtime), feijão mágico, maldição da assombração e transmutação (Sobrenatural), congelamento (Estações), trauma por pancada e discussão acalorada (Vida Universitária), desidratação, falta de ar e tubarão (Ilha Paradisíaca), queda de mochila a jato e anomalia temporal (No Futuro).',
      'A recompensa Pedra Filosofal também traz fantasmas para a família, mas pode matar Sims.',
    ],
    quiz: ['mistério'],
    recompensasUteis: [
      { id: 'philosopher-s-stone', porque: 'Traz fantasmas para a família (com risco).' },
      { id: 'immortal', porque: 'Vampiro imortal não morre de velhice: menos fantasmas na família.' },
    ],
    fontes: [F.fantEn, F.fantPt, F.carlFant, F.carlMorte],
    verificacao: 'divergente',
    divergencia: 'Como receber "Meu Fantasma, Meu Problema": a wiki em inglês diz que a oportunidade aparece 2 a 3 dias depois da morte; a em português, depois de criar bastante relacionamento com o fantasma; o guia do Carl manda levar a urna ao laboratório de ciências. Cor da morte por fogo: laranja na wiki, vermelho no Carl.',
    notas: '"Meu Fantasma, Meu Problema" é o nome oficial (wiki em português). As cores das mortes de outras expansões vêm só da wiki em inglês.',
  },
};

for (const [id, ficha] of Object.entries(fichas)) {
  const i = estados.findIndex((e) => e.id === id);
  if (i < 0) throw new Error('Ficha não encontrada: ' + id);
  estados[i] = ficha;
}
fs.writeFileSync(arq, JSON.stringify(estados, null, 2) + '\n');
console.log('Fichas ok:', estados.filter((e) => e.completo).map((e) => e.id).join(', '));
