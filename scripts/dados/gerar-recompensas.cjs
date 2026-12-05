// Gera src/data/recompensas-duradouras.json. Edite o JSON diretamente depois; este
// script só foi usado para a primeira carga.
const fs = require('fs');
const A = 'atributo', O = 'objeto', X = 'outro';
const L = [
// base
['base','Fast Metabolism','Metabolismo Rápido',5000,A,'Criança ou mais (não Plumbots)','Emagrece e ganha músculo mais rápido malhando, e engorda menos ao comer demais.'],
['base','Speedy Cleaner','Limpeza Rápida',5000,A,'Criança ou mais','Limpa cozinha e banheiro bem mais rápido. Com o traço Ordeiro fica ainda melhor.'],
['base','Discount Diner','Comida Barata',5000,A,'Criança ou mais (não Plumbots)','Não paga comida nem bebida no restaurante e no bistrô.'],
['base','Professional Slacker','Preguiçoso Profissional',5000,A,'Adolescente ou mais','Nunca é rebaixado, e "fazer corpo mole" no trabalho passa a subir o desempenho.'],
['base','Observant','Observador',5000,A,'Criança ou mais','A primeira conversa com um Sim novo já revela 3 traços dele.'],
['base','Office Hero','Estrela do Escritório',5000,A,'Jovem adulto ou mais','Relacionamento com colegas sobe mais rápido ao usar o tom "conversar com colegas".'],
['base','Legendary Host','Anfitrião Lendário',5000,A,'Adolescente ou mais','Todos os convidados aparecem nas suas festas e saem mais satisfeitos.'],
['base','Complimentary Entertainment','Entretenimento Gratuito',5000,A,'Criança ou mais','Entrada grátis nos eventos do teatro.'],
['base','Bookshop Bargainer','Pechincheiro de Livros',10000,A,'Criança ou mais','Desconto na livraria; soma com a promoção da semana.'],
['base','Fertility Treatment','Tratamento de Fertilidade',10000,A,'Jovem adulto ou mais (não Plumbots)','Mais chance de engravidar e de ter gêmeos ou trigêmeos. Se o casal todo tiver, trigêmeos ficam muito prováveis.'],
['base','Opportunistic','Oportunista',10000,A,'Criança ou mais','Recompensas das oportunidades aumentam 200%.'],
['base','Multi-Tasker','Multitarefa',10000,A,'Criança ou mais','Desempenho no trabalho e na escola sobe sem precisar do tom "trabalhar duro".'],
['base','Steel Bladder','Bexiga de Aço',10000,A,'Criança ou mais (não Plumbots)','A necessidade Bexiga nunca cai.'],
['base','Never Dull','Tédio Zero',10000,A,'Criança ou mais','Repetir a mesma interação social não entedia o outro Sim.'],
['base','Change Lifetime Wish','Mudar Desejo Duradouro',10000,A,'Criança ou mais','Escolhe outro desejo duradouro. Some da lista depois que o desejo é cumprido.'],
['base','Attractive','Atraente',15000,A,'Adolescente ou mais','Relacionamentos começam mais altos e sobem mais rápido.'],
['base','Vacationer','Viajante',15000,A,'Adolescente ou mais','Faltar ao trabalho derruba bem menos o desempenho. Não é sobre viagens: é sobre folgas.'],
['base','Haggler','Pechincheiro',15000,A,'Adolescente ou mais','Desconto no supermercado; soma com a promoção da semana.'],
['base','Fast Learner','Aprendizado Rápido',15000,A,'Criança ou mais','Aprende todas as habilidades mais rápido.'],
['base','Dirt Defiant','Desafiador da Sujeira',15000,A,'Criança ou mais (não Plumbots)','Higiene cai a 1/4 da velocidade normal. Ótimo para viagens e tumbas.'],
['base','Long Distance Friend','Amigo de Longa Distância',20000,A,'Criança ou mais','Relacionamentos não caem com o tempo sem contato.'],
['base','Mid-Life Crisis','Crise da Meia Idade',20000,A,'Jovem adulto ou mais (não Plumbots)','Escolhe novos traços para o Sim.'],
['base','Super Green Thumb','Superdom da Jardinagem',20000,A,'Adolescente ou mais','Plantas e colheitas saem um nível de qualidade acima.'],
['base','Hardly Hungry','Dificilmente com Fome',25000,A,'Criança ou mais (não Plumbots)','Fome cai a 1/4 da velocidade normal.'],
['base','Body Sculptor','Escultor de Corpo',30000,O,'Adolescente ou mais (não Plumbots)','Aparelho que ajusta gordura e músculo. Às vezes falha.'],
['base','Acclaimed Author','Autoria Aclamada',30000,A,'Adolescente ou mais','Livros escritos rendem mais direitos autorais.'],
['base','Extra Creative','Ultracriativo',30000,A,'Adolescente ou mais','Pinturas valem mais e saem obras-primas com mais frequência.'],
['base','Collection Helper','Assistente de Coleções',40000,O,'Criança ou mais','Marca no mapa onde estão pedras, gemas, insetos, sementes e peixes.'],
['base','Food Replicator','Replicador de Comida',50000,O,'Criança ou mais','Guarda pratos prontos para copiar depois sem cozinhar. Pode ser vendido por até §10.000.'],
['base','Moodlet Manager','Gerenciador de Humor',60000,O,'Criança ou mais','Remove efeitos negativos e neutros (às vezes falha e dá um choque). Também ajuda vampiros, zumbis e quem tem a maldição da múmia.'],
['base','Teleportation Pad','Esteira de Teletransporte',75000,A,'Criança ou mais','Teletransporta para qualquer lugar do mapa; volta pelo celular. Às vezes erra o destino.'],
// VM
['VM','Inappropriate but in a Good Way','Inconveniente, mas Nem Tanto',5000,A,'Criança ou mais','Pode usar cama, geladeira etc. na casa dos outros sem ser repreendido.'],
['VM','Jetsetter','Viajante de Elite',5000,A,'Adolescente ou mais','Viagens 25% mais baratas.'],
['VM','Eye Candy','Atração Visual',5000,A,'Jovem adulto ou mais','O Sim brilha e quem está perto ganha um efeito positivo.'],
['VM','Change of Taste','Mudança de Gosto',5000,A,'Criança ou mais (não Plumbots)','Escolhe de novo comida, música e cor favoritas.'],
['VM','Prepared Traveler','Viajante Preparado',10000,A,'Adolescente ou mais','+3 dias em toda viagem para cada Sim do grupo que tiver a recompensa.','Junto com o Certificado de Parceria (+3 dias por país), é a forma de passar do limite do visto.'],
['VM','No Jealousy','Nada de Ciúmes',10000,A,'Adolescente ou mais','Flertar na frente do parceiro não causa ciúme. Parou de funcionar depois de Gerações.'],
['VM','Stone Hearted','Coração de Pedra',10000,A,'Criança ou mais','Sem efeitos tristes por morte, término ou perda de amizade.'],
['VM','No Bills Ever','Nada de Contas',15000,A,'Criança ou mais','A casa nunca mais recebe contas.'],
['VM','Learned Relic Hunter','Caçador de Relíquias Experiente',15000,A,'Adolescente ou mais','Relíquias achadas em escavações e tumbas valem mais.'],
['VM','Carefree','Sem Preocupações',20000,A,'Criança ou mais','Diversão sobe 25% mais rápido.'],
['VM','Meditative Trance Sleep','Transe Meditativo',30000,A,'Criança ou mais (não Plumbots)','Dormir recupera energia mais rápido.',null,'A wiki em inglês diz 25% mais rápido; a SnootySims diz 20%.'],
// PS
['PS','Professional Simoleon Booster','Amplificador de Simoleons de Profissão',10000,A,'Adolescente ou mais','Mais dinheiro por trabalho concluído nas profissões autônomas.'],
['PS','Efficient Inventor','Inventor Eficiente',10000,A,'Adolescente ou mais','Invenções gastam menos sucata e ficam prontas mais rápido.'],
['PS','Entrepreneurial Mindset','Mente Empreendedora',10000,A,'Adolescente ou mais','Muito mais chance de promoção.'],
['PS','Suave Seller','Vendedor Veterano',15000,A,'Adolescente ou mais','Vende por mais nas lojas e na loja de consignação.'],
['PS','Artisan Crafter','Artesão Hábil',20000,A,'Adolescente ou mais','Invenções e esculturas valem mais.'],
['PS','Fireproof Homestead','Lar à Prova de Fogo',30000,A,'Adolescente ou mais','A casa nunca pega fogo, nem com piromaníacos.'],
['PS','My Best Friend','Meu Melhor Amigo',40000,X,'Criança ou mais','Um SimRobô entra na família como melhor amigo do Sim.'],
// CN
['CN','The Hustler','Jogador de Bar',5000,A,'Jovem adulto ou mais','Ganha mais nos jogos de bar (dardos, pebolim, shuffleboard).'],
['CN','Watering Hole Regular','Freguês Pé-Sujo',7500,A,'Jovem adulto ou mais (não Plumbots)','50% de desconto em comida e bebida nos bares.'],
['CN','The Next Big Thing','Musicista Promissor',10000,A,'Jovem adulto ou mais','Ganha mais nos shows com a banda.',null,'A wiki em português cita 7.500 pontos; a wiki em inglês e a SnootySims, 10.000.'],
['CN','Excellent Groupie','Companheiro Excelente',10000,A,'Jovem adulto ou mais','Saídas em grupo fazem mais sucesso.'],
['CN','Master of Seduction','Mestre da Sedução',15000,A,'Jovem adulto ou mais','Quase toda interação romântica é aceita.'],
['CN','Better Mixologist','Mixólogo Melhor',15000,A,'Jovem adulto ou mais','Drinques de qualidade melhor.'],
['CN','Always on the List','Sempre na Lista',17500,A,'Jovem adulto ou mais','Entra em qualquer bar, clube ou lounge sem ser celebridade.'],
['CN','Map to the Stars','Mapa das Estrelas',20000,A,'Jovem adulto ou mais','Mostra no mapa onde moram e onde estão as celebridades.'],
// GE
['GE','Hover Bed','Cama Flutuante',20000,O,'Criança ou mais','Cama excelente que dá efeitos positivos extras ao dormir.'],
['GE','Clean Slate','Ficha Limpa',25000,A,'Jovem adulto ou mais','Apaga o histórico do relacionamento atual e a má reputação amorosa.'],
['GE','Super Nanny','Superbabá',25000,A,'Jovem adulto ou mais','Crianças obedecem mais na profissão de babá/creche.'],
['GE','Inheritance','Herança',30000,X,'Criança ou mais','Recebe entre §30.000 e §40.000 na hora.'],
['GE','Above Reproach','Acima de Reprovações',35000,A,'Jovem adulto ou mais','Muito menos chance de ser pego traindo ou de ganhar má reputação.'],
['GE','Clone Voucher','Vale-Clone',45000,O,'Jovem adulto (humano ou alienígena)','Troque no laboratório de ciências por um clone criança do Sim. A casa não pode estar cheia.'],
['GE','Motive Mobile','Veículo Motivador',45000,O,'Jovem adulto ou mais','Carro que enche todas as necessidades durante o trajeto e leva a família toda.'],
['GE','Age Freeze Potion','Poção de Congelamento de Idade',65000,O,'Adolescente ou mais (não Plumbots)','Quem bebe para de envelhecer.'],
['GE','Young Again Potion','Poção de Juventude',70000,O,'Jovem adulto ou mais (não Plumbots)','Volta o Sim ao primeiro dia de jovem adulto.'],
// PE
['PE','Raised by Wolves','Criado por Lobos',15000,A,'Criança ou mais (Sims)','A necessidade Social sobe mais rápido brincando com animais.'],
['PE','Animal Expert','Especialista em Animais',25000,A,'Criança ou mais (Sims)','Cães, gatos e cavalos da casa vivem bem mais; bichos pequenos morrem menos.'],
['PE','Vomit Machine','Máquina de Vômito',1500,A,'Cão ou gato','O bicho pode vomitar quando você mandar.'],
['PE','Best Behavior','Ótimo Comportamento',2500,A,'Cão ou gato','Nunca mais arranha móveis, revira lixo ou faz arte por conta própria.'],
['PE','Never Nauseous','Imune a Náusea',2500,A,'Cão ou gato','Nunca fica enjoado nem vomita.'],
['PE','Fearless Foals','Filhotes Destemidos',2500,A,'Cavalo','Potros ficam longe da mãe sem ficarem tristes.'],
['PE','Steel Bladder for Pets','Bexiga de Aço para Animais de Estimação',4000,A,'Cão, gato ou cavalo','A necessidade Bexiga do bicho nunca cai.'],
['PE','Lucky Mount','Montaria da Sorte',4000,A,'Cavalo','Vai melhor nas competições equestres.'],
['PE','Atomic Grazer','Pastoreio Atômico',4000,A,'Cavalo','Pasta em qualquer lugar.'],
['PE','Friend of the Herd','Amigo da Ninhada',4000,A,'Cavalo','Cavalos selvagens (e até unicórnios) aparecem no seu lote.'],
['PE','Fertility Treatment for Pets','Tratamento de Fertilidade para Animais',5000,A,'Cão ou gato','Ninhadas maiores.'],
['PE','Beloved Animal','Animal Querido',5000,A,'Cão, gato ou cavalo','Social sobe mais rápido com humanos.'],
['PE','Desert Pony','Pônei do Deserto',5000,A,'Cavalo','A sede do cavalo cai mais devagar.'],
['PE',"Gardener's Delight",'Delírio do Jardineiro',5000,A,'Cavalo','O adubo da baia sai sempre na melhor qualidade.'],
['PE','Equine Zen','Zen Equino',6000,A,'Cavalo','A necessidade Exercício enche bem mais rápido.'],
['PE','Alpha Pet','Animal Alfa',7500,A,'Cão ou gato','Caça melhor e acha colecionáveis mais valiosos.'],
['PE','Attitude Adjustment','Ajuste de Comportamento',7500,A,'Cão, gato ou cavalo','Escolhe novos traços para o bicho.'],
['PE','Super Smart Pet','Animal de Estimação Superesperto',7500,A,'Cão, gato ou cavalo','Aprende truques e habilidades mais rápido; elogios e broncas funcionam melhor.'],
['PE','Pet Hygienator','Higienizador de Animais',10000,O,'Cão ou gato','Limpa o bicho e acaba com as pulgas.'],
['PE','Super Swank Pet Bed','Cama para Animais Supervanglória',10000,O,'Cão ou gato','Cama de luxo para o bicho.'],
['PE','Celestial Salt Lick','Depósito de Sal Celeste',10000,O,'Cavalo','Enche fome e sede e dá um efeito positivo forte.'],
['PE','Self Cleaning Box Stall','Estábulo Autolimpante',12500,O,'Cavalo','Baia que nunca precisa ser limpa.'],
['PE','Clone Voucher for Pets','Vale-Clone para Animais de Estimação',15000,O,'Cão, gato ou cavalo','Troque no laboratório por um clone filhote do bicho.'],
['PE','Bottomless Pet Bowl','Tigela Sem Fundo para Animais',15000,O,'Cão ou gato','Tigela que se enche sozinha com comida boa.'],
['PE','Young Again Potion for Pets','Poção de Juventude para Animais de Estimação',20000,O,'Cão, gato ou cavalo','Rejuvenesce o bicho. Fica no inventário do Sim.'],
// ST
['ST','Engaging','Encantador',10000,A,'Criança ou mais (não Plumbots)','Acertos no palco rendem mais e erros pesam menos; mais chance de shows.'],
['ST','That Was Deliberate','Aquilo Foi de Propósito',15000,A,'Adolescente ou mais (não Plumbots)','O público quase não percebe os erros no palco.'],
['ST','Perfect Host','Anfitrião Perfeito',20000,A,'Criança ou mais','Mais dinheiro e pontos ao hospedar pelo SimPort. O SimPort era online e não funciona mais.'],
['ST','Fearless Voyager','Viajante Destemido',20000,A,'Criança ou mais','Turnês pelo SimPort rendem mais. O SimPort era online e não funciona mais.'],
['ST','ExtraordinAIRe-Inator','Extraordinareador',20000,O,'Criança ou mais','Objeto de parede: meditar 45 minutos na frente dá um efeito positivo de energia.'],
['ST','Born to Cook','Nascido para Cozinhar',20000,A,'Criança ou mais','Toda comida sai um nível de qualidade acima.'],
['ST','Dusty Old Lamp','Lâmpada Velha e Empoeirada',30000,O,'Criança ou mais','Esfregue para ganhar um gênio e seus desejos.'],
// SN
['SN','Flying Vacuum','Aspirador Voador',10000,O,'Criança ou mais','Transporte voador que também treina a habilidade oculta de voar de vassoura.'],
['SN','Alpha Wolf','Lobo Alfa',20000,A,'Lobisomem, criança ou mais','Libera o Uivo Aterrorizante e faz a Mordida Amaldiçoada nunca falhar.'],
['SN','Magic Hands','Mãos Mágicas',20000,A,'Bruxa, adolescente ou mais','Lança feitiços só com as mãos, sem varinha, gastando menos magia. Um feitiço ainda pode falhar sem fazer nada, mas nunca sai pela culatra contra a bruxa.', null, 'A descrição do jogo promete que os feitiços nunca falham. A wiki em inglês (página de recompensas) diz que ainda podem falhar sem efeito, só que nunca se voltam contra quem lança; a página de bruxas da mesma wiki e o guia do Carl repetem a promessa do jogo.'],
['SN','Immortal','Imortal',30000,A,'Vampiro, jovem adulto ou mais','Para de envelhecer e não sofre mais com o sol.'],
['SN','King/Queen of the Fae','Rei/Rainha das Fadas',30000,A,'Fada, jovem adulto ou mais','Muda as asas quando quiser, chama fadas amigas e gasta menos magia.'],
['SN',"Philosopher's Stone",'Pedra Filosofal',40000,O,'Criança ou mais','Transforma objetos em ouro e traz fantasmas para a família. Cuidado: pode matar Sims.'],
// ES
['ES','Competitive Eater','Competidor Comilão',5000,A,'Criança ou mais (não Plumbots)','Não fica enjoado nem empanturrado em competições de comida.'],
['ES','Festival Frequenter','Frequentador de Feiras',5000,A,'Criança ou mais','Mais ingressos e descontos nos festivais, e um efeito positivo lá dentro.'],
['ES','Simmunity','Simunidade',7500,A,'Criança ou mais (não Plumbots)','Imune a gripe, alergia e enjoo.'],
['ES','All Weather Champion','Campeão das Estações',10000,A,'Criança ou mais','Habilidades secretas de esqui, patinação, ferradura e guerra de bolas no máximo.'],
['ES','Immune To Cold','Imune ao Frio',10000,A,'Criança ou mais (não Plumbots)','Aguenta muito mais o frio antes de congelar.'],
['ES','Immune To Heat','Imune ao Calor',10000,A,'Criança ou mais (não Plumbots)','Aguenta o dobro do calor antes de pegar fogo; não se queima no sol.'],
['ES','The Cloud-inator 9000','Nuvenrizador 9000',30000,O,'Adolescente ou mais','Raio que solta uma nuvem de chuva ou neve em cima de outro Sim.'],
['ES','Climatron Control Unit','Unidade de Controle Climatron',40000,O,'Adolescente ou mais','Muda o clima na hora (sol, neblina, chuva, neve, granizo).'],
// VU
['VU','Jock Influence','Influência com Atletas',2000,A,'Adolescente ou mais','Ganha bastante influência com o grupo dos atletas.',null,'A wiki em português lista "Influência com Socialite" no lugar; a wiki em inglês fala em grupo Jock (atletas). Nome oficial em PT-BR não confirmado.',false],
['VU','Nerd Influence','Influência com Nerds',2000,A,'Adolescente ou mais','Ganha bastante influência com o grupo dos nerds.'],
['VU','Rebel Influence','Influência com Rebelde',2000,A,'Adolescente ou mais','Ganha bastante influência com o grupo dos rebeldes.'],
['VU','Honorary Degree','Diploma Honorário',50000,A,'Adolescente ou mais','Ganha um diploma à sua escolha, com nota B, sem cursar a universidade.'],
// IP
['IP','Strong Stomach','Estômago Forte',2000,A,'Criança ou mais (não Plumbots)','Muito menos enjoo no mar.'],
['IP','Permanent Mermaid','Sereia Permanente',5000,A,'Sereia, adolescente ou mais','A sereia não precisa mais nadar no mar para continuar sereia.'],
['IP','Lungs of Steel','Pulmões de Aço',15000,A,'Adolescente ou mais (não sereias nem Plumbots)','Nunca morre por falta de ar no mergulho.'],
['IP','Hotel Mogul','Magnata da Hotelaria',15000,A,'Adolescente ou mais','+50% de lucro nos resorts (não soma entre moradores).'],
['IP','Mermadic Kelp','Alga de Sereia',25000,A,'Adolescente ou mais (não Plumbots)','Transforma o Sim em sereia.'],
['IP','Uncharted Island Map','Mapa de Ilha Não Mapeada',25000,O,'Criança ou mais','Revela a ilha escondida Plunder Cove. Só pode ser comprado em Isla Paradiso.'],
['IP','Friend of the Kraken','Amigo do Kraken',30000,A,'Adolescente ou mais','O Kraken nunca ataca seu barco e ataca os barcos que você mandar.'],
// NF
['NF','Portal Immunity','Imunidade a Portal',5000,A,'Criança ou mais (não Plumbots)','Não sofre os enjoos e sustos da viagem no tempo.'],
['NF','Future Sim','Sim do Futuro',10000,X,'Bebê ou mais (não Plumbots)','Ganha o traço oculto Sim do Futuro e um HoloPhone; se adapta melhor a Oasis Landing.'],
['NF','Trait Chip Bundle','Pacote de Chips de Traços',10000,O,'Criança ou mais','Recebe 7 chips de traço aleatórios para Plumbots.'],
['NF','Maintenance Master','Mestre da Manutenção',15000,A,'Plumbot','A necessidade de manutenção do Plumbot nunca cai.'],
['NF','Time Remote Control','Controle Remoto do Tempo',30000,O,'Adolescente ou mais','Troca o futuro de Oasis Landing (utópico, distópico ou normal) quando quiser.']
];
const slug = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const F = [
  { titulo: 'The Sims Wiki: Lifetime reward', url: 'https://sims.fandom.com/wiki/Lifetime_reward' },
  { titulo: 'The Sims Wiki (PT-BR): Recompensa duradoura', url: 'https://sims.fandom.com/pt-br/wiki/Recompensa_duradoura' },
];
const SNOOTY = { titulo: 'SnootySims: Sims 3 Lifetime Rewards', url: 'https://snootysims.com/wiki/sims-3/sims-3-lifetime-rewards/' };
const PRIMA = { titulo: 'Prima Games: Seasons, Lifetime Rewards', url: 'https://primagames.com/eguides/the-sims-3-seasons-eguide/essentials/new-simology/lifetime-rewards' };
const vistos = new Set();
const out = L.map(([exp, en, pt, custo, tipo, quem, efeito, dica, div, oficial]) => {
  let id = slug(en);
  if (vistos.has(id)) id += '-' + exp.toLowerCase();
  vistos.add(id);
  const fontes = [...F];
  if (['base', 'VM', 'PS', 'CN', 'GE', 'PE'].includes(exp)) fontes.push(SNOOTY);
  if (exp === 'ES') fontes.push(PRIMA);
  const o = { id, nome: pt, nomeEn: en, oficial: oficial ?? true, expansao: [exp], custo, tipo, paraQuem: quem, efeito, fontes, verificacao: div ? 'divergente' : 'confirmado' };
  if (dica) o.dica = dica;
  if (div) o.divergencia = div;
  return o;
});
fs.writeFileSync('src/data/recompensas-duradouras.json', JSON.stringify(out, null, 2) + '\n');
console.log(out.length);
