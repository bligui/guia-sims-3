/**
 * Lista completa dos 44 elixires de Alquimia (Sobrenatural). Roda com: node scripts/dados/elixires.cjs
 * Reescreve src/data/sobrenatural/elixires.json mantendo os ids antigos (o checklist usa os ids).
 * Fontes: wiki EN (Alchemy (The Sims 3)) e wiki PT-BR (Alquimia), conferidas linha a linha.
 * Nomes e ingredientes em PT: wiki PT-BR. Efeitos: texto nosso.
 */
const fs = require('fs');
const path = require('path');
const arq = path.join(__dirname, '..', '..', 'src', 'data', 'sobrenatural', 'elixires.json');

const FONTES = [
  { titulo: 'The Sims Wiki (PT-BR): Alquimia', url: 'https://sims.fandom.com/pt-br/wiki/Alquimia' },
  { titulo: 'The Sims Wiki: Alchemy (The Sims 3)', url: 'https://sims.fandom.com/wiki/Alchemy_(The_Sims_3)' },
];

// [id, nível, nome PT, nome EN, ingredientes, efeito, tipoEfeito, valor, extra]
const L = [
  ['frasco-da-felicidade', 1, 'Frasco da Felicidade', 'Vial of Bliss', ['Qualquer comida'], 'Social e Diversão sobem 25% e param de cair por 6 horas.', 'humor', 16],
  ['elixir-revigorante', 1, 'Elixir Revigorante', 'Invigorating Elixir', ['Flor de Acônito'], 'Energia sobe 25% e para de cair por 6 horas.', 'necessidades', 20],
  ['frasco-do-sono', 1, 'Frasco do Sono', 'Flask of Sleep', ['Qualquer cogumelo'], 'Energia cai 40% e não sobe por 6 horas.', 'necessidades', 27],
  ['enjo-o', 1, 'Enjo-Ô', 'Ad Nauseum', ['Qualquer inseto'], 'Dá o efeito "Nauseado" por 2 horas.', 'travessura', 16],

  ['elixir-de-cura', 2, 'Elixir de Cura', 'Cure Elixir', ['Raiz de Mandrágora', 'Raiz de Valeriana Vermelha'], 'Desfaz sapo, zumbi, Palhaço Triste e a praga da Maldição da Peste.', 'cura', 28],
  ['jarro-da-discordia', 2, 'Jarro da Discórdia', 'Jar of Discord', ['Raiz de Mandrágora'], 'Jogado em alguém: o relacionamento cai 20 pontos e a vítima fica "Irritada".', 'social', 18],
  ['frasco-de-abelhas-raivosas', 2, 'Frasco de Abelhas Raivosas', 'Flask of Angry Bees', ['Cera de Abelha', 'Mel'], 'Um enxame de abelhas ataca o alvo.', 'travessura', 64],
  ['jarro-da-amizade', 2, 'Jarro da Amizade', 'Jar of Friendship', ['Raiz de Valeriana Vermelha'], 'Jogado em alguém: o relacionamento sobe 40 pontos e o alvo ganha "Dia Alegrado".', 'social', 14],

  ['protetor-solar-vampiresco', 3, 'Protetor Solar Vampiresco', 'Vampiric Sunscreen', ['Qualquer metal', 'Qualquer inseto'], 'O vampiro fica 12 horas no sol sem nenhum efeito ruim.', 'sobrenatural', 87],
  ['frasco-de-iluminacao', 3, 'Frasco de Iluminação', 'Vial of Enlightenment', ['Qualquer cogumelo', 'Qualquer joia ou pó de joia'], 'Na próxima vez que dormir, o Sim ganha um nível numa habilidade aleatória.', 'habilidades', 68],
  ['zumbificacao', 3, 'Zumbificação', 'Zombification', ['Raiz de Mandrágora', 'Qualquer cogumelo', 'Qualquer inseto'], 'Transforma o Sim em zumbi por um tempo.', 'sobrenatural', 62, { verificacao: 'divergente', divergencia: 'Duração: a tabela da wiki em inglês diz 6 horas; a wiki em português e a página de zumbis em inglês dizem 2 dias (48 horas).' }],
  ['soro-da-melancolia', 3, 'Soro da Melancolia', 'Melancholy Serum', ['Raiz de Mandrágora', 'Qualquer peixe'], 'Diversão cai 40% e não sobe por 6 horas.', 'humor', 33],

  ['agil-e-forte', 4, 'Ágil e Forte', 'Lean and Mean', ['Flor de Acônito', 'Maçã'], 'Deixa o Sim o mais magro possível.', 'corpo', 60],
  ['grande-e-no-comando', 4, 'Grande e no Comando', 'Large and in Charge', ['Flor de Acônito', 'Salsicha'], 'Deixa o Sim o mais gordo possível.', 'corpo', 60],
  ['essencia-da-magia', 4, 'Essência da Magia', 'Essence of Magic', ['Mel', 'Qualquer cogumelo'], 'Enche toda a magia de bruxas e fadas. Nos outros Sims não faz nada.', 'sobrenatural', 48],
  ['acelerador-de-habilidades', 4, 'Acelerador de Habilidades', 'Skill Booster', ['Raiz de Valeriana Vermelha', 'Qualquer joia ou pó de joia'], 'Vale 2 horas de treino numa habilidade aleatória.', 'habilidades', 104],
  ['frasco-de-felicidade-poderosa', 4, 'Frasco de Felicidade Poderosa', 'Vial of Potent Bliss', ['Qualquer comida', 'Cogumelos Vermelhos'], 'Enche Social e Diversão e eles não caem por 24 horas.', 'humor', 45],

  ['elixir-da-procriacao', 5, 'Elixir da Procriação', 'Procreation Elixir', ['Flor de Acônito', 'Cogumelos Vermelhos'], 'Aumenta a fertilidade por 8 horas.', 'familia', 167, { notas: 'Também tem livro de receita próprio (§75, Alquimia 5).' }],
  ['ajustador-de-personalidade', 5, 'Ajustador de Personalidade', 'Personality Adjuster', ['Raiz de Valeriana Vermelha', 'Borboleta Monarca'], 'Troca um traço do Sim por outro, aleatório.', 'tracos', 246],
  ['poderoso-soro-da-melancolia', 5, 'Poderoso Soro da Melancolia', 'Potent Melancholy Serum', ['Raiz de Mandrágora', 'Qualquer peixe', 'Cogumelos Refletores'], 'Zera a Diversão, que não sobe por 24 horas.', 'humor', 159],
  ['frasco-do-poderoso-sono', 5, 'Frasco do Poderoso Sono', 'Flask of Potent Sleep', ['Qualquer cogumelo', 'Cogumelos Vermelhos'], 'Zera a Energia, que não sobe por 24 horas.', 'necessidades', 90],

  ['liquido-de-reforco-no-trabalho', 6, 'Líquido de Reforço no Trabalho', 'Liquid Job Booster', ['Cogumelos Refletores', 'Quartzo Fumado'], 'Melhora o desempenho no trabalho por 24 horas.', 'carreira', 252, { verificacao: 'divergente', divergencia: 'Quanto melhora: 25% na wiki em inglês, 20% na em português.', notas: 'Tem livro de receita próprio (§132, Alquimia 6).' }],
  ['jarro-da-amizade-poderosa', 6, 'Jarro da Amizade Poderosa', 'Jar of Potent Friendship', ['Raiz de Valeriana Vermelha', 'Cera de Abelha'], 'O relacionamento vai ao máximo (+100), o alvo ganha "Dia Alegrado" e quem jogou ganha "Novo Amigo".', 'social', 328],
  ['jarro-da-discordia-potente', 6, 'Jarro da Discórdia Potente', 'Jar of Potent Discord', ['Raiz de Mandrágora', 'Cera de Abelha'], 'O relacionamento despenca até -100 e a vítima fica "Irritada".', 'social', 268],
  ['poderoso-elixir-revigorante', 6, 'Poderoso Elixir Revigorante', 'Potent Invigorating Elixir', ['Flor de Acônito', 'Cogumelos Refletores'], 'Enche a Energia, que não cai por 24 horas.', 'necessidades', 257],

  ['frasco-de-iluminacao-poderosa', 7, 'Frasco de Iluminação Poderosa', 'Vial of Potent Enlightenment', ['Qualquer cogumelo', 'Esmeralda', 'Cogumelos Vermelhos'], 'Na próxima vez que dormir, o Sim ganha dois níveis numa habilidade aleatória.', 'habilidades', 295, { notas: 'Tem livro de receita próprio (§187, Alquimia 7).' }],
  ['personalidade-oposta', 7, 'Personalidade Oposta', 'Opposite Personality', ['Sapo', 'Qualquer metal', 'Micena'], 'Troca traços do Sim pelos opostos.', 'tracos', 295, { verificacao: 'divergente', divergencia: 'A wiki em inglês diz que inverte um traço e pede Micena como terceiro ingrediente; a em português diz que inverte dois traços e lista só Sapo e qualquer metal.' }],
  ['maldicao-da-mumia-engarrafada', 7, 'Maldição da Múmia Engarrafada', 'Bottled Mummy Curse', ['Traça de Cripta', 'Escaravelho Egito', 'Peixe Dourado Preto'], 'Transforma o Sim em múmia.', 'sobrenatural', 1413, { expansao: ['SN', 'VM'] }],
  ['mordida-de-vampiro-engarrafada', 7, 'Mordida de Vampiro Engarrafada', "Bottled Vampire's Bite", ['Raiz de Valeriana Vermelha', 'Hematita', 'Peixe Vampiro'], 'Transforma o Sim em vampiro.', 'sobrenatural', 1475],
  ['poderoso-elixir-de-cura', 7, 'Poderoso Elixir de Cura', 'Potent Cure Elixir', ['Flor de Acônito', 'Orbes Brilhantes', 'Rubi'], 'Faz tudo o que o Elixir de Cura faz e também tira qualquer estado de vida sobrenatural.', 'cura', 664],

  ['poderoso-ajustador-de-personalidade', 8, 'Poderoso Ajustador de Personalidade', 'Potent Personality Adjuster', ['Raiz de Valeriana Vermelha', 'Borboleta Monarca', 'Orbes Brilhantes'], 'Troca todos os traços do Sim por outros, aleatórios.', 'tracos', 432, { notas: 'Tem livro de receita próprio (§225, Alquimia 8).' }],
  ['conversor-de-simrobo-engarrafado', 8, 'Conversor de SimRobô Engarrafado', 'Bottled SimBot Converter', ['Ferro', 'Ouro', 'Paládio'], 'Transforma o Sim em SimRobô. Ele ganha pelo menos Invenção 2 e Habilidoso 6, e um traço vira Hidrofóbico.', 'sobrenatural', 1862, { expansao: ['SN', 'PS'] }],
  ['maldicao-de-lobisomem-engarrafada', 8, 'Maldição de Lobisomem Engarrafada', 'Bottled Curse of the Lycan', ['Flor de Acônito', 'Pedra da Lua', 'Prata'], 'Transforma o Sim em lobisomem.', 'sobrenatural', 1937],
  ['clone-escravo', 8, 'Clone Escravo', 'Clone Drone', ['Qualquer metal', 'Salamandra Reluzente', 'Diamante'], 'Cria um clone do Sim.', 'familia', 856],
  ['envelhecimento-instantaneo', 8, 'Envelhecimento Instantâneo', 'Age of Instant', ['Borboleta Roxa Real', 'Qualquer peixe', 'Raiz de Valeriana Vermelha'], 'Faz o Sim passar na hora para a próxima fase da vida, como um bolo de aniversário.', 'familia', 462],

  ['zumbificacao-poderosa', 9, 'Zumbificação Poderosa', 'Potent Zombification', ['Raiz de Mandrágora', 'Orbes Brilhantes', 'Besouro Tropical'], 'Transforma o Sim em zumbi para sempre (até ser curado).', 'sobrenatural', 655, { notas: 'Tem livro de receita próprio (§607, Alquimia 9).' }],
  ['elixir-da-fonte-da-juventude', 9, 'Elixir da Fonte da Juventude', 'Fountain of Youth Elixir', ['Tanzanita', 'Borboleta Verde Papilonídea', 'Qualquer cogumelo'], 'Jovem adulto, adulto ou idoso volta para o primeiro dia da fase jovem adulta.', 'familia', 597, { notas: 'Tem livro de receita próprio (§471, Alquimia 9).' }],
  ['poderoso-impulsionador-de-habilidades', 9, 'Poderoso Impulsionador de Habilidades', 'Potent Skill Booster', ['Raiz de Valeriana Vermelha', 'Qualquer joia ou pó de joia', 'Micena'], 'Vale 4 horas de treino numa habilidade aleatória.', 'habilidades', 554, { verificacao: 'divergente', divergencia: 'A wiki em português diz "um ponto numa habilidade" e valor §2.039 (o mesmo do gênio, provável erro); a em inglês diz 4 horas de treino e §554.' }],
  ['pequeno-frasco-de-genio-engarrafado', 9, 'Pequeno Frasco de Gênio Engarrafado', 'Vial of Bottled Genie', ['Vaga-lume Pratinus', 'Vaga-lume Caeruleus', 'Vaga-lume Purpureus'], 'Transforma o Sim em gênio.', 'sobrenatural', 2039, { expansao: ['SN', 'ST'] }],
  ['garrafa-de-pocao-de-bruxo', 9, 'Garrafa de Poção de Bruxo', "Bottled Witches' Brew", ['Sapo', 'Besouro Leve', 'Pedra da Lua'], 'Transforma o Sim em bruxa.', 'sobrenatural', 1964],

  ['a-origem-do-palhaco-triste', 10, 'A Origem do Palhaço Triste', 'Origin of the Tragic Clown', ['Qualquer inseto', 'Micena', 'Peixe Palhaço Triste'], 'O Sim vira o Palhaço Triste: roupa de palhaço e -40 no humor; quem estiver perto ganha -20.', 'travessura', 836, { verificacao: 'divergente', divergencia: 'Duração: 24 horas na wiki em inglês, dois dias na em português.', notas: 'Tem livro de receita próprio (§800, Alquimia 10).' }],
  ['soro-do-desejo-acentuado', 10, 'Soro do Desejo Acentuado', 'Wish Enhancing Serum', ['Borboleta Vermelha Atalanta', 'Qualquer joia ou pó de joia', 'Qualquer cogumelo'], 'Os pontos de felicidade dos desejos realizados dobram por 24 horas.', 'habilidades', 1238],
  ['bencao-de-fada-engarrafada', 10, 'Bênção de Fada Engarrafada', 'Bottled Blessing of the Fae', ['Cogumelos Vermelhos', 'Pedra do Sol', 'Peixe Fada Donzela'], 'Transforma o Sim em fada.', 'sobrenatural', 2114],
  ['toque-de-midas', 10, 'Toque de Midas', 'Midas Touch', ['Ouro', 'Safira Amarela', 'Salamandra Reluzente'], 'Por 6 horas, o Sim transforma certos objetos (e outros Sims) em ouro.', 'travessura', 1627],
];

const elixires = L.map(([id, nivel, nome, nomeEn, ingredientes, efeito, tipoEfeito, valor, extra = {}]) => ({
  id, nivel, nome, nomeEn, oficial: true, expansao: ['SN'], ingredientes, efeito, tipoEfeito, valor,
  fontes: FONTES, verificacao: 'confirmado', ...extra,
}));

if (elixires.length !== 44) throw new Error('Esperava 44 elixires, veio ' + elixires.length);
if (new Set(elixires.map((e) => e.id)).size !== 44) throw new Error('id repetido');
fs.writeFileSync(arq, JSON.stringify(elixires, null, 2) + '\n');
console.log('Elixires:', elixires.length);
