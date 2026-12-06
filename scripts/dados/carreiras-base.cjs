/**
 * Carreiras do jogo base (menos a Musical, que já existe). Roda com: node scripts/dados/carreiras-base.cjs
 * Acrescenta ou substitui cada carreira em carreiras.json (pode rodar de novo).
 *
 * Fontes: tabelas da wiki EN (salário, bônus, horários, dias, fatores de desempenho), wiki PT
 * (nomes oficiais dos cargos e níveis de habilidade) e guia do Carl (terceira conferência).
 * Quando duas das três fontes concordam e a outra não, usamos a maioria e anotamos a divergência.
 * Dias: D dom, S seg, T ter, Q qua, U qui, X sex, B sáb. Lidos das células destacadas da wiki EN
 * (destaque = folga) e conferidos com o Carl.
 */
const fs = require('fs');
const path = require('path');
const arq = path.join(__dirname, '..', '..', 'src', 'data', 'profissoes', 'carreiras.json');
const recArq = path.join(__dirname, '..', '..', 'src', 'data', 'recompensas-duradouras.json');
const carreiras = JSON.parse(fs.readFileSync(arq, 'utf8'));
const idsRecompensas = new Set(JSON.parse(fs.readFileSync(recArq, 'utf8')).map((r) => r.id));

const DIA = { D: 'dom', S: 'seg', T: 'ter', Q: 'qua', U: 'qui', X: 'sex', B: 'sab' };
const ORDEM = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sab'];
const en = (pag, t) => ({ titulo: `The Sims Wiki: ${t || pag.replace(/_/g, ' ')}`, url: `https://sims.fandom.com/wiki/${pag}` });
const pt = (pag) => ({ titulo: `The Sims Wiki (PT-BR): ${pag.replace(/_/g, ' ')}`, url: `https://sims.fandom.com/pt-br/wiki/${encodeURIComponent(pag)}` });
const carl = (arqCarl, t) => ({ titulo: `Carl's Sims 3 Guide: ${t}`, url: `https://www.carls-sims-3-guide.com/careers/${arqCarl}` });

// [nível, nome PT, nome EN, §/hora, bônus, horário, horário Bridgeport, dias, requisitos além de "Bom humor", benefício?]
const nivel = ([n, nome, nomeEn, salarioHora, bonus, horario, horarioBridgeport, dias, req, beneficio]) => {
  const o = {
    nivel: n, nome, nomeEn, oficial: true, salarioHora, bonus, horario, horarioBridgeport,
    dias: [...dias].map((d) => DIA[d]).sort((a, b) => ORDEM.indexOf(a) - ORDEM.indexOf(b)),
    requisitos: [...req.split('; ').filter((r) => r && !/^Relacionamento|^Fazer|^Ler|^Escrever|^Arrecadar|^Vitórias/.test(r)), 'Bom humor', ...req.split('; ').filter((r) => /^Relacionamento|^Fazer|^Ler|^Escrever|^Arrecadar|^Vitórias/.test(r))],
  };
  if (beneficio) { const [t, ...r] = beneficio.split('; '); o.beneficio = r.length ? `${t}: ${r.join('; ')}` : t; o._titulo = t; o._efeito = r.length ? r.join('; ').replace(/^./, (c) => c.toUpperCase()) + '.' : t + '.'; }
  return o;
};
const recompensasDe = (niveis, prefixo = '') => niveis.filter((x) => x.beneficio).map((x) => ({ titulo: x._titulo, nivel: prefixo + x.nivel, efeito: x._efeito, oficial: false }));
const limpar = (niveis) => niveis.forEach((x) => { delete x._titulo; delete x._efeito; });

const SOBRE_OPORTUNIDADES = 'No The Sims 3 não há os cartões de escolha do The Sims 2. No lugar deles aparecem oportunidades no celular: tarefas opcionais que rendem desempenho, dinheiro ou relacionamento. Recusar não tem punição; aceitar e não cumprir no prazo pode baixar o desempenho.';
const DICA_HABILIDADE = 'O número ao lado da habilidade é o nível que o emprego espera naquele cargo. Dá para ser promovido com menos, mas o desempenho sobe bem mais devagar.';

const dados = [
  {
    id: 'comercial', nome: 'Carreira Comercial', nomeEn: 'Business', local: 'Escritório',
    resumo: 'A única carreira do jogo base que não pede habilidade nenhuma. O que conta é ir de bom humor, se dar bem com o chefe e os colegas e, a partir do nível 6, fazer reuniões. Horário comercial, de segunda a sexta, que vai encurtando perto do topo.',
    habilidades: ['Nenhuma'],
    niveis: [
      [1, 'Mensageiro / Mensageira', 'Coffee Courier', 27, null, '8h–14h', '13h–18h', 'STQUX', 'Relacionamento com o chefe', 'Pregar peças nos colegas de trabalho'],
      [2, 'Arquivista', 'Filing Clerk', 35, 324, '8h–14h', '13h–18h', 'STQUX', 'Relacionamento com o chefe'],
      [3, 'Processador de Relatórios / Processadora de Relatórios', 'Report Processor', 46, 420, '8h–14h', '13h–18h', 'STQUX', 'Relacionamento com o chefe; Relacionamento com os colegas'],
      [4, 'Robô Corporativo', 'Corporate Drone', 59, 552, '8h–14h', '13h–18h', 'STQUX', 'Relacionamento com o chefe; Relacionamento com os colegas'],
      [5, 'Chefe de Departamento', 'Department Head', 76, 708, '8h–15h', '13h–19h', 'STQUX', 'Relacionamento com o chefe; Relacionamento com os colegas'],
      [6, 'Gerente de Divisão', 'Division Manager', 99, 912, '8h–15h', '13h–19h', 'STQUX', 'Relacionamento com o chefe; Relacionamento com os colegas; Fazer reuniões', 'Reuniões; entre 8h e 18h, cada uma dura 1h30 e rende §750'],
      [7, 'Vice-Presidente', 'Vice President', 128, 1188, '8h–15h', '13h–19h', 'STQUX', 'Relacionamento com o chefe; Relacionamento com os colegas; Fazer reuniões'],
      [8, 'CEO (Chief Executive Officer)', 'CEO', 239, 1536, '8h–14h', '13h–18h', 'STUX', 'Relacionamento com o chefe; Relacionamento com os colegas; Fazer reuniões', 'Limusine; vira o veículo padrão'],
      [9, 'Presidente do Conselho', 'Chairman of the Board', 287, 2868, '8h–14h', '13h–18h', 'STUX', 'Relacionamento com os colegas; Fazer reuniões'],
      [10, 'Grande Executivo / Grande Executiva', 'Power Broker', 316, 3444, '8h–11h', '13h–16h', 'STU', 'Relacionamento com os colegas; Fazer reuniões', 'Reuniões pela cidade; pode fazer reuniões em vários estabelecimentos'],
    ],
    desejos: [['CEO de uma Megacorporação', 'CEO of a Mega-Corporation', 'Chegar a CEO (nível 8). A wiki PT diz nível 10.', 27500]],
    tracos: [['Bajulador', 'Ganha relacionamento com o chefe e os colegas mais rápido, que é o que esta carreira cobra.'], ['Carismático', 'Conversas rendem mais, bom para chefe e colegas.'], ['Viciado em Trabalho', 'Fica feliz trabalhando e aguenta bem o ritmo.']],
    dicas: ['Escolha o tom "Puxar o Saco do Chefe" no começo e "Conversar no Bebedouro" quando os colegas começarem a contar.', 'Pegadinha bem-sucedida com o chefe sobe o desempenho; se falhar, cai.', 'No topo o expediente é de só 3 horas, três dias por semana.'],
    recUteis: [['office-hero', 'Desempenho no trabalho sobe mais rápido.']],
    fontes: [en('Business_(career)'), pt('Carreira_Comercial'), carl('business-career-track.php', 'Business Career')],
    divergencia: 'Salários do nível 2 ao 10: o guia do Carl dá valores cerca de §15/hora maiores (por exemplo §45 no nível 2 e §331 no topo); as duas wikis concordam entre si e o site segue as wikis. Desejo duradouro: a wiki EN diz "virar CEO" (nível 8); a wiki PT, nível 10.',
    notas: 'No The Sims 3 em português a carreira se chama Comercial (a wiki PT confirma que substitui a antiga Negócios).',
  },
  {
    id: 'crime', nome: 'Carreira Criminosa', nomeEn: 'Criminal', local: 'Armazém Abandonado',
    resumo: 'Carreira do crime organizado, que pede Atlética e boa relação com os cúmplices. Começa de dia e logo passa para a madrugada. No nível 7 escolhe-se entre o ramo Maligno (chefe, Lógica, aura vermelha no topo) e o ramo Ladrão (cúmplices, invasão de casas e objetos roubados).',
    habilidades: ['Atlética', 'Lógica (só no ramo Maligno)'],
    niveis: [
      [1, 'Isca', 'Decoy', 17, null, '10h–16h', '13h–18h30', 'DSTXB', 'Atlética 3'],
      [2, 'Batedor de Carteira / Batedora de Carteira', 'Cutpurse', 24, 204, '10h–16h', '13h–18h30', 'DSTXB', 'Atlética 4'],
      [3, 'Brutamontes', 'Thug', 32, 288, '21h–3h', '23h–4h30', 'DSTXB', 'Atlética 6'],
      [4, 'Piloto de Fuga', 'Getaway Driver', 40, 384, '21h–3h', '23h–4h30', 'DSTXB', 'Atlética 7; Relacionamento com os cúmplices'],
      [5, 'Transportador / Transportadora', 'Bagman/Bagwoman', 52, 480, '21h–3h', '23h–4h30', 'DSTXB', 'Atlética 8; Relacionamento com os cúmplices'],
      [6, 'Vigarista', 'Con Artist', 63, 624, '21h–3h', '23h–4h30', 'DSTXB', 'Atlética 9; Relacionamento com os cúmplices'],
    ],
    ramos: [
      {
        id: 'maligno', nome: 'Maligno', aPartirDo: 7,
        resumo: 'Trabalha para o chefe do crime e passa a precisar de Lógica. No topo, o Sim brilha em vermelho e assusta os bonzinhos.',
        diferencas: ['Fator de desempenho: relacionamento com o chefe', 'Pede Lógica a partir do nível 8', 'Imperador do Mal ganha a aura vermelha'],
        niveis: [
          [7, 'Servo Maligno / Serva Maligna', 'Henchman', 109, 756, '21h–3h', '0h–5h30', 'STQUX', 'Atlética 9; Relacionamento com o chefe'],
          [8, 'Parceiro Maligno / Parceira Maligna', 'Evil Sidekick', 142, 1308, '21h–3h', '0h–5h30', 'STUX', 'Atlética 10; Lógica 4; Relacionamento com o chefe', 'Objetos do trabalho; pode trazer enfeites baratos para casa'],
          [9, 'Supervilão / Supervilã', 'Super Villain', 240, 1704, '21h–2h', '0h–5h', 'STUX', 'Atlética 10; Lógica 6; Relacionamento com o chefe'],
          [10, 'Imperador do Mal / Imperadora do Mal', 'Emperor of Evil', 420, 2880, '21h–2h', '0h–5h', 'STX', 'Atlética 10; Lógica 10', 'Aura vermelha; Sims Bondosos, Amigáveis e Familiares (e policiais) sentem nojo, os Covardes, Perdedores e Neuróticos fogem, e os Malignos, Mal-Intencionados, Insanos e colegas de crime vibram. Também traz enfeites caros do trabalho'],
        ],
      },
      {
        id: 'ladrao', nome: 'Ladrão', aPartirDo: 7,
        resumo: 'Continua dependendo dos cúmplices e só de Atlética. Ganha o traço oculto de arrombador e traz obras de arte e enfeites roubados.',
        diferencas: ['Fator de desempenho: relacionamento com os cúmplices', 'Só Atlética, sem Lógica', 'Paga mais no topo (§525/hora)'],
        niveis: [
          [7, 'Arrombador de Cofres / Arrombadora de Cofres', 'Safecracker', 96, 756, '21h–2h', '1h–6h', 'DSTXB', 'Atlética 9; Relacionamento com os cúmplices', 'Traço oculto de arrombador; invade casas e anda de forma furtiva'],
          [8, 'Ladrão de Bancos / Ladra de Bancos', 'Bank Robber', 122, 1152, '21h–2h', '1h–6h', 'DTXB', 'Atlética 10; Relacionamento com os cúmplices', 'Obra de arte; ganha uma obra de arte na promoção e pode trazer enfeites baratos do trabalho'],
          [9, 'Arrombador Mestre / Arrombadora Mestre', 'Cat Burglar', 225, 1464, '21h–1h', '0h–4h', 'DTXB', 'Atlética 10; Relacionamento com os cúmplices', 'Limusine; ganha outra obra de arte, passa a andar de limusine e traz enfeites de preço médio'],
          [10, 'Grande Ladrão / Grande Ladra', 'Master Thief', 525, 2700, '21h–1h', '0h–4h', 'DTXB', 'Atlética 10; Relacionamento com os cúmplices', 'Estátua dourada; dá o humor "Eu Sou o Maior" quando o Sim olha para ela. Também traz enfeites caros'],
        ],
      },
    ],
    desejos: [['O Imperador do Mal', 'The Emperor of Evil', 'Chegar ao nível 10 do ramo Maligno.', 32500], ['Tornar-se Grande Ladrão', 'Become a Master Thief', 'Chegar ao nível 10 do ramo Ladrão.', 32500]],
    tracos: [['Esportivo', 'Treina Atlética mais rápido, a habilidade principal da carreira.'], ['Maligno', 'Combina com o ramo Maligno e com o clima do armazém.'], ['Cleptomaníaco', 'Combina com o ramo Ladrão.']],
    dicas: ['Treine Atlética na esteira ou correndo antes de entrar: o nível 1 já espera Atlética 3.', 'No nível 6 decida o ramo: Maligno pede Lógica e o chefe; Ladrão pede só Atlética e os cúmplices.', 'Sims na carreira não são assaltados.'],
    recUteis: [['office-hero', 'Desempenho no trabalho sobe mais rápido.'], ['fast-learner', 'Atlética e Lógica sobem mais rápido.']],
    fontes: [en('Criminal', 'Criminal'), pt('Carreira_Criminal'), carl('criminal-career-track.php', 'Criminal Career')],
    divergencia: 'Bônus dos níveis 8, 9 e 10 do ramo Maligno: §1.308, §1.704 e §2.880 (wiki EN) × §1.152, §1.464 e §2.700 (wiki PT). Salário no topo: o Carl dá §418 (Imperador do Mal) e §565 (Grande Ladrão); as duas wikis dão §420 e §525. A estátua do Grande Ladrão é uma raposa dourada na wiki EN e um lobo na wiki PT.',
  },
  {
    id: 'culinaria', nome: 'Carreira Culinária', nomeEn: 'Culinary', local: 'Restaurante (Bistrô)',
    resumo: 'Para quem gosta de cozinhar: pede Culinária e, a partir do nível 3, boa relação com o chefe e os colegas. Trabalha à tarde e à noite, inclusive no fim de semana. Os cargos altos dão desconto nos restaurantes e uma geladeira especial no topo.',
    habilidades: ['Culinária'],
    niveis: [
      [1, 'Ajudante de Cozinha', 'Kitchen Scullion', 25, null, '15h–21h', '15h–20h', 'DSTXB', 'Culinária 3'],
      [2, 'Auxiliar de Temperos', 'Spice Runner', 32, 300, '15h–21h', '15h–20h', 'DSTXB', 'Culinária 4'],
      [3, 'Cortador de Vegetais / Cortadora de Vegetais', 'Vegetable Slicer', 39, 384, '15h–21h', '15h–20h', 'DSTXB', 'Culinária 6; Relacionamento com o chefe'],
      [4, 'Provador de Ingredientes / Provadora de Ingredientes', 'Ingredient Taster', 57, 468, '15h–21h', '15h–20h', 'DSTXB', 'Culinária 7; Relacionamento com o chefe; Relacionamento com os colegas', 'Comida grátis; de vez em quando traz comida do trabalho'],
      [5, 'Cozinheiro / Cozinheira', 'Line Cook', 84, 600, '15h–20h30', '15h–19h30', 'DSTXB', 'Culinária 8; Relacionamento com o chefe; Relacionamento com os colegas'],
      [6, 'Chef Doceiro / Chef Doceira', 'Pastry Chef', 108, 1281, '15h–20h30', '15h–19h30', 'DSTXB', 'Culinária 9; Relacionamento com o chefe; Relacionamento com os colegas', 'Processador de alimentos'],
      [7, 'Subchef de Cozinha', 'Sous Chef', 124, null, '15h–20h30', '15h–19h30', 'DTXB', 'Culinária 9; Relacionamento com o chefe; Relacionamento com os colegas', 'Desconto; no restaurante onde trabalha'],
      [8, 'Chef Executivo', 'Executive Chef', 150, null, '15h–20h', '15h–19h', 'DTXB', 'Culinária 10; Relacionamento com o chefe; Relacionamento com os colegas', 'Desconto em todos os restaurantes'],
      [9, 'Chef de Cozinha', 'Chef de Cuisine', 201, null, '15h–20h', '15h–19h', 'DXB', 'Culinária 10; Relacionamento com o chefe; Relacionamento com os colegas'],
      [10, 'Chef Cinco Estrelas', 'Five-Star Chef', 350, null, '15h–19h', '15h–18h30', 'DXB', 'Culinária 10; Relacionamento com os colegas', 'Geladeira especial; a MinusOne Kelvin'],
    ],
    desejos: [['O Célebre Chef Cinco Estrelas', 'Celebrated Five-Star Chef', 'Chegar ao nível 10.', 30000]],
    tracos: [['Viciado em Trabalho', 'Aguenta bem os fins de semana na cozinha.'], ['Bajulador', 'Ajuda com o chefe e os colegas, que contam a partir do nível 3.']],
    dicas: ['Cozinhar em casa todo dia treina Culinária de graça; aprenda receitas novas na livraria.', 'Os bônus dos níveis 7 a 10 não aparecem em nenhuma das fontes.', 'Nos níveis 9 e 10 só se trabalha três dias por semana (domingo, sexta e sábado).'],
    recUteis: [['office-hero', 'Desempenho no trabalho sobe mais rápido.'], ['fast-learner', 'Culinária sobe mais rápido.']],
    fontes: [en('Culinary', 'Culinary'), pt('Carreira_Culinária'), carl('culinary-career-track.php', 'Culinary Career')],
    divergencia: 'Salário do nível 4: §47 (wiki EN) × §57 (wiki PT e Carl); o site usa §57. Nível 9: §201 (wiki EN), §231 (wiki PT), §210 (Carl); o site mostra §201. Dias do nível 9: o Carl fala em segunda a quinta; a wiki EN, em domingo, sexta e sábado, como o nível 10.',
  },
  {
    id: 'jornalismo', nome: 'Carreira Jornalismo', nomeEn: 'Journalism', local: 'Escritório',
    resumo: 'Carreira de escrita: pede Escrita e, a partir do nível 5, Carisma. Desde o nível 3 o desempenho depende de entrevistar Sims e escrever matérias e resenhas. Horário de manhã, quatro ou cinco dias por semana.',
    habilidades: ['Escrita', 'Carisma'],
    niveis: [
      [1, 'Entregador de Jornais / Entregadora de Jornais', 'Paper Boy/Girl', 38, null, '8h–14h', '13h–18h', 'STQUX', 'Escrita 3'],
      [2, 'Supervisor de Revisão de Textos / Supervisora de Revisão de Textos', 'Automated Spell Checker Checker', 44, 456, '8h–14h', '13h–18h', 'STQUX', 'Escrita 4'],
      [3, 'Redator Freelance', 'Freelance Writer', 50, 528, '8h–14h', '13h–18h', 'STQUX', 'Escrita 5; Escrever matérias e resenhas', 'Entrevistas; entrevistar Sims revela traços. Também escreve matérias no computador e resenhas no estádio'],
      [4, 'Blogueiro Profissional / Blogueira Profissional', 'Professional Blogger', 76, 600, '8h–12h', '13h–17h', 'STQUX', 'Escrita 6; Escrever matérias e resenhas'],
      [5, 'Analista de Fontes Anônimas', 'Anonymous Source Handler', 97, 912, '8h–13h', '13h–17h30', 'STQUX', 'Escrita 7; Carisma 4; Escrever matérias e resenhas'],
      [6, 'Repórter Investigativo / Repórter Investigativa', 'Investigative Reporter', 126, 1164, '8h–13h', '13h–17h30', 'SQUX', 'Escrita 8; Carisma 6; Escrever matérias e resenhas'],
      [7, 'Homem do Tempo / Mulher do Tempo', 'Weather Man/Woman', 151, 1512, '8h–13h', '15h–19h30', 'SQUX', 'Escrita 9; Carisma 7; Escrever matérias e resenhas'],
      [8, 'Repórter Principal', 'Lead Reporter', 189, 1812, '8h–13h', '13h–17h30', 'SQUX', 'Escrita 9; Carisma 8; Escrever matérias e resenhas'],
      [9, 'Editor-Chefe', 'Editor In Chief', 236, 2268, '8h–13h', '13h–17h30', 'SQUX', 'Escrita 10; Carisma 9; Escrever matérias e resenhas'],
      [10, 'Âncora do Jornal da Noite', 'Star News Anchor', 383, 2832, '8h–12h', '14h–18h', 'SQUX', 'Escrita 10; Carisma 10; Escrever matérias e resenhas', 'Matéria Impressionante; nova opção de matéria'],
    ],
    desejos: [['Âncora do Jornal da Noite', 'Star News Anchor', 'Chegar ao nível 10.', 30000]],
    tracos: [['Carismático', 'Carisma é exigido do nível 5 em diante.'], ['Devorador de Livros', 'Ler é uma boa forma de treinar Escrita e combina com o perfil.'], ['Viciado em Trabalho', 'Aguenta bem o ritmo.']],
    dicas: ['Matérias boas ou ruins contam do mesmo jeito: entreviste um Sim e escolha escrever a favor ou contra.', 'Escrever livros no computador treina Escrita e ainda rende direitos autorais.', 'Treine Carisma no espelho a partir do nível 4.'],
    recUteis: [['office-hero', 'Desempenho no trabalho sobe mais rápido.'], ['fast-learner', 'Escrita e Carisma sobem mais rápido.']],
    fontes: [en('Journalism', 'Journalism'), pt('Carreira_Jornalismo'), carl('journalism-career-track.php', 'Journalism Career')],
    verificacao: 'confirmado',
    notas: 'A página da carreira no Carl dá §383 no topo; a lista geral do mesmo site dá §386.',
  },
  {
    id: 'policia', nome: 'Carreira Policial', nomeEn: 'Law Enforcement', local: 'Delegacia',
    resumo: 'Carreira policial que começa com Lógica e com o parceiro de patrulha, e cobra relatórios a partir do nível 4. No nível 6 escolhe-se entre Agente Especial (Atlética, ação, batida no esconderijo do crime) e Analista Forense (Lógica, Pintura e análise no computador).',
    habilidades: ['Lógica', 'Atlética (ramo Agente Especial)', 'Pintura (ramo Analista Forense)'],
    niveis: [
      [1, 'Informante', 'Snitch', 40, null, '9h–15h', '12h–17h', 'STQUX', 'Lógica 3'],
      [2, 'Piloto de Mesa', 'Desk Jockey', 47, 480, '9h–15h', '12h–17h', 'STQUX', 'Lógica 4; Relacionamento com o parceiro'],
      [3, 'Guarda de Trânsito', 'Traffic Cop', 55, 564, '9h–15h', '12h–17h', 'STQUX', 'Lógica 5; Relacionamento com o parceiro', 'Prender ladrões; pode prender quem tentar roubar a casa'],
      [4, 'Oficial de Patrulha', 'Patrol Officer', 65, 756, '9h–15h', '12h–17h', 'STQUX', 'Lógica 5; Relacionamento com o parceiro; Fazer relatórios', 'Interrogar e vasculhar; descobre traços interrogando Sims ou mexendo no lixo, e faz relatórios no computador'],
      [5, 'Tenente', 'Lieutenant', 77, 984, '9h–15h', '12h–17h', 'STQUX', 'Lógica 5; Relacionamento com o parceiro; Fazer relatórios', 'Viatura policial; vira o carro do Sim'],
    ],
    ramos: [
      {
        id: 'agente-especial', nome: 'Agente Especial', aPartirDo: 6,
        resumo: 'Trabalho de campo: pede Atlética e, no fim, Lógica. Expediente menor e o maior salário da carreira.',
        diferencas: ['Pede Atlética', 'Trabalha quatro dias por semana', 'Superespião pode dar batida no esconderijo dos criminosos'],
        niveis: [
          [6, 'Agente de Investigação Ética', 'Vice Squad', 138, 1128, '9h–14h', '12h–16h30', 'STUX', 'Atlética 5; Relacionamento com o parceiro; Fazer relatórios', 'Bipe policial; recebe chamadas de emergência'],
          [7, 'Agente Secreto Especialista / Agente Secreta Especialista', 'Undercover Specialist', 163, 1860, '9h–14h', '15h–19h30', 'STUX', 'Atlética 6; Relacionamento com o parceiro; Fazer relatórios'],
          [8, 'Agente Especial', 'Special Agent', 193, 2160, '9h–14h', '15h–19h30', 'STUX', 'Atlética 7; Relacionamento com o parceiro; Fazer relatórios'],
          [9, 'Agente Triplo', 'Triple Agent', 284, 2520, '9h–13h', '13h–16h30', 'STUX', 'Atlética 8; Lógica 6; Fazer relatórios'],
          [10, 'Superespião Internacional / Superespiã Internacional', 'International Super Spy', 477, 4116, '9h–13h', '13h–16h30', 'STUX', 'Atlética 10; Lógica 10; Fazer relatórios', 'Batida policial; no esconderijo dos criminosos (armazém)'],
        ],
      },
      {
        id: 'analista-forense', nome: 'Analista Forense', aPartirDo: 6,
        resumo: 'Trabalho de laboratório: continua com Lógica e passa a pedir Pintura para os retratos falados. Uma hora a mais de expediente por dia.',
        diferencas: ['Pede Lógica e Pintura', 'Ganha um notebook no nível 6', 'Reconhecedor de DNA faz análise forense no computador'],
        niveis: [
          [6, 'Leitor de Escutas / Leitora de Escutas', 'Wiretap Reader', 135, 1020, '9h–15h', '12h–17h', 'STQUX', 'Lógica 5; Relacionamento com o parceiro; Fazer relatórios', 'Notebook; um XS 4258p da Landgraab Industries'],
          [7, 'Técnico de Cena do Crime / Técnica de Cena do Crime', 'Crime Scene Technician', 159, 1860, '9h–15h', '12h–17h', 'STQUX', 'Lógica 6; Relacionamento com o parceiro; Fazer relatórios'],
          [8, 'Desenhista', 'Sketch Artist', 225, 2148, '9h–14h', '12h–16h30', 'STUX', 'Lógica 7; Pintura 6; Fazer relatórios'],
          [9, 'Modelador de Cena do Crime', '3D Crime Scene Modeler', 265, 2940, '9h–14h', '13h–17h30', 'STUX', 'Lógica 8; Pintura 9; Fazer relatórios'],
          [10, 'Reconhecedor de DNA', 'Dynamic DNA Profiler', 397, null, '9h–14h', '13h–17h30', 'STUX', 'Lógica 10; Pintura 10; Fazer relatórios', 'Análise forense; fazer experimentos em objetos e análise no computador'],
        ],
      },
    ],
    desejos: [['Especialista Forense: Reconhecedor de DNA', 'Forensic Specialist: Dynamic DNA Profiler', 'Chegar ao nível 10 do ramo Analista Forense.', 30000], ['Superespião Internacional', 'International Super Spy', 'Chegar ao nível 10 do ramo Agente Especial.', 30000]],
    tracos: [['Gênio', 'Lógica sobe mais rápido.'], ['Esportivo', 'Atlética sobe mais rápido (ramo Agente Especial).'], ['Artístico', 'Pintura sobe mais rápido (ramo Analista Forense).']],
    dicas: ['Faça relatórios no computador de casa a partir do nível 4: é o fator que mais pesa.', 'Treine Lógica no xadrez ou no telescópio antes de entrar.', 'Para o ramo Forense, comece a pintar por volta do nível 7.'],
    recUteis: [['office-hero', 'Desempenho no trabalho sobe mais rápido.'], ['fast-learner', 'Lógica, Atlética e Pintura sobem mais rápido.']],
    fontes: [en('Law_enforcement', 'Law enforcement'), pt('Carreira_Policial'), carl('law-enforcement-career-track.php', 'Law Enforcement Career')],
    divergencia: 'Salário do Superespião Internacional: §426 (wiki EN) × §477 (wiki PT e Carl); o site usa §477. Bônus do Agente Especial (nível 8): §2.160 (wiki EN) × §1.360 (wiki PT). Salários do Carl no ramo Agente Especial, níveis 6 a 9, são cerca de §9 maiores que os das wikis.',
  },
  {
    id: 'medicina', nome: 'Carreira Medicina', nomeEn: 'Medical', local: 'Hospital',
    resumo: 'Carreira só de Lógica, mais a leitura de publicações médicas a partir do nível 4. Os primeiros níveis pagam pouco e têm plantões longos (o interno trabalha 10 horas e o cirurgião de trauma vira a noite), mas o topo é um dos mais bem pagos do jogo base.',
    habilidades: ['Lógica'],
    niveis: [
      [1, 'Doador de Órgãos / Doadora de Órgãos', 'Organ Donor', 22, null, '9h–15h', '13h–18h', 'STQUX', 'Lógica 3'],
      [2, 'Limpador de Penico / Limpadora de Penico', 'Bed Pan Cleaner', 25, 264, '9h–15h', '13h–18h', 'STQUX', 'Lógica 4'],
      [3, 'Paramédico', 'Paramedic', 28, 300, '9h–16h', '13h–19h', 'STQUX', 'Lógica 5'],
      [4, 'Médico Interno / Médica Interna', 'Medical Intern', 33, 336, '9h–19h', '10h–18h30', 'STQUX', 'Lógica 6; Ler publicações médicas'],
      [5, 'Residente', 'Resident', 78, 396, '9h–18h', '11h–18h30', 'STQUX', 'Lógica 7; Ler publicações médicas', 'Sexo do bebê; descobre se uma Sim grávida espera menino ou menina. Também ganha a conversa de contar vantagem sobre ser médico'],
      [6, 'Cirurgião de Trauma / Cirurgiã de Trauma', 'Trauma Surgeon', 102, 936, '19h–3h', '19h–1h30', 'STQUX', 'Lógica 8; Ler publicações médicas'],
      [7, 'Geneticista', 'Gene Therapist', 192, 1224, '9h–14h', '13h–17h30', 'STUX', 'Lógica 9; Ler publicações médicas'],
      [8, 'Pesquisador de Doenças Contagiosas / Pesquisadora de Doenças Contagiosas', 'Infectious Disease Researcher', 210, 2304, '9h–14h', '13h–17h30', 'STUX', 'Lógica 10; Ler publicações médicas'],
      [9, 'Neurocirurgião / Neurocirurgiã', 'Neurosurgeon', 225, 2520, '9h–17h', '13h–19h30', 'STUX', 'Lógica 10; Ler publicações médicas'],
      [10, 'Cirurgião de Renome Mundial / Cirurgiã de Renome Mundial', 'World Renowned Surgeon', 480, 2700, '9h–14h', '13h–17h30', 'STUX', 'Lógica 10; Ler publicações médicas'],
    ],
    desejos: [['Cirurgião de Renome Mundial', 'World Renowned Surgeon', 'Chegar ao nível 10.', 32500]],
    tracos: [['Gênio', 'Lógica sobe mais rápido, e é a única habilidade cobrada.'], ['Viciado em Trabalho', 'Aguenta os plantões longos dos níveis 4 a 6.']],
    dicas: ['Leia as publicações médicas (comprar na livraria ou no computador) desde o nível 4.', 'Lógica 10 já basta do nível 8 em diante: depois disso só humor e leitura contam.', 'O nível 6 é noturno; ajuste o sono da família.'],
    recUteis: [['office-hero', 'Desempenho no trabalho sobe mais rápido.'], ['fast-learner', 'Lógica sobe mais rápido.']],
    fontes: [en('Medicine', 'Medicine'), pt('Carreira_Medicina'), carl('medical-career-track.php', 'Medical Career')],
    divergencia: 'Bônus dos níveis 5 a 10: a wiki PT dá valores maiores (§432, §972, §1.260, §2.568, §3.156 e §3.336) que a wiki EN (§396, §936, §1.224, §2.304, §2.520 e §2.700). O site mostra os da wiki EN.',
  },
  {
    id: 'militar', nome: 'Carreira Militar', nomeEn: 'Military', local: 'Base Militar',
    resumo: 'Carreira de Atlética e Mecânica, com relação com o chefe a partir do nível 5. Começa cedo, às 7h, e vai encurtando os dias de trabalho. No topo, o astronauta trabalha um único dia por semana, num turno de 18 horas.',
    habilidades: ['Atlética', 'Mecânica'],
    niveis: [
      [1, 'Limpador de Latrinas / Limpadora de Latrinas', 'Latrine Cleaner', 40, null, '7h–14h', '4h–11h', 'STQX', 'Atlética 3'],
      [2, 'Servidor de Refeitório / Servidora de Refeitório', 'Mess Hall Server', 44, 480, '7h–15h', '4h–12h', 'STQX', 'Atlética 5'],
      [3, 'Soldado', 'Grunt', 49, 528, '7h–15h', '4h–12h', 'STQX', 'Atlética 5; Mecânica 3'],
      [4, 'Líder de Pelotão', 'Squad Leader', 94, 588, '7h–14h', '5h–12h', 'SQX', 'Atlética 7; Mecânica 5'],
      [5, 'Oficial de Voo', 'Flight Officer', 108, 1128, '7h–14h', '5h–12h', 'SQX', 'Atlética 8; Mecânica 6; Relacionamento com o chefe'],
      [6, 'Piloto Secundário / Piloto Secundária', 'Wingman/Wingwoman', 145, 936, '7h–13h', '5h–11h', 'SQX', 'Atlética 9; Mecânica 7; Relacionamento com o chefe'],
      [7, 'Piloto de Caça', 'Fighter Pilot', 167, 1740, '7h–13h', '6h–12h', 'SQX', 'Atlética 9; Mecânica 8; Relacionamento com o chefe'],
      [8, 'Líder de Esquadrão', 'Squadron Leader', 192, 2004, '7h–13h', '7h–13h', 'SQX', 'Atlética 10; Mecânica 9; Relacionamento com o chefe'],
      [9, 'Piloto Líder', 'Top Gun', 265, 2304, '7h–12h', '8h–13h', 'SQX', 'Atlética 10; Mecânica 10; Relacionamento com o chefe'],
      [10, 'Astronauta', 'Astronaut', 334, 3180, '7h–1h', '13h–1h', 'S', 'Atlética 10; Mecânica 10; Relacionamento com o chefe'],
    ],
    desejos: [['Tornar-se Astronauta', 'Become an Astronaut', 'Chegar ao nível 10.', 30000]],
    tracos: [['Esportivo', 'Atlética sobe mais rápido.'], ['Bravio', 'Combina com a rotina da base.']],
    dicas: ['Treine Mecânica consertando e melhorando aparelhos em casa.', 'O astronauta só vai à base na segunda, mas fica 18 horas: deixe as necessidades cheias antes.', 'Fazer amizade com o chefe conta do nível 5 em diante.'],
    recUteis: [['office-hero', 'Desempenho no trabalho sobe mais rápido.'], ['fast-learner', 'Atlética e Mecânica sobem mais rápido.']],
    fontes: [en('Military', 'Military'), pt('Carreira_Militar'), carl('military-career-track.php', 'Military Career')],
    divergencia: 'Salário do Piloto Líder (nível 9): §265 (wiki EN e Carl) × §192 (wiki PT); o site usa §265. Bônus: nível 6, §936 (wiki EN) × §1.296 (wiki PT); nível 9, §2.304 × §2.004. Atlética no nível 3: 5 (wiki EN) × 6 (wiki PT). A wiki EN não confirma o fator "relacionamento com o chefe" no nível 4, que a wiki PT e o Carl citam.',
  },
  {
    id: 'politica', nome: 'Carreira Política', nomeEn: 'Political', local: 'Prefeitura',
    resumo: 'Carreira de Carisma, relação com o chefe e, a partir do nível 5, arrecadação de verba de campanha. Horário de manhã e cada vez menos dias. Prefeito já anda de limusine, e o topo é Líder do Mundo Livre.',
    habilidades: ['Carisma'],
    niveis: [
      [1, 'Varredor de Palanque / Varredora de Palanque', 'Podium Polisher', 24, null, '9h–15h', '13h–18h', 'STQUX', 'Carisma 3'],
      [2, 'Contador de Votos / Contadora de Votos', 'Ballot Counter', 31, null, '9h–15h', '13h–18h', 'STQUX', 'Carisma 4'],
      [3, 'Estagiário de Campanha / Estagiária de Campanha', 'Campaign Intern', 33, null, '9h–16h', '13h–19h', 'STQUX', 'Carisma 6'],
      [4, 'Puxa-Saco', 'Yes-Man/Woman', 45, null, '9h–15h', '13h–18h', 'STQUX', 'Carisma 7; Relacionamento com o chefe'],
      [5, 'Membro do Conselho Municipal', 'City Council Member', 69, null, '9h–14h30', '13h–17h30', 'STQUX', 'Carisma 8; Relacionamento com o chefe; Arrecadar verba de campanha', 'Festa de campanha; também pode pedir doações a outros Sims'],
      [6, 'Representante Local', 'Local Representative', 91, null, '9h–14h30', '13h–17h30', 'SQUX', 'Carisma 8; Relacionamento com o chefe; Arrecadar verba de campanha'],
      [7, 'Prefeito / Prefeita', 'Mayor', 130, null, '9h–14h', '13h–17h30', 'SQUX', 'Carisma 9; Relacionamento com o chefe; Arrecadar verba de campanha', 'Limusine; vai ao trabalho de limusine em vez de táxi'],
      [8, 'Governador / Governadora', 'Governor', 160, null, '9h–14h', '13h–17h30', 'SQUX', 'Carisma 10; Relacionamento com o chefe; Arrecadar verba de campanha'],
      [9, 'Vice-Presidente', 'Vice President', 267, null, '9h–13h30', '13h–17h', 'SQX', 'Carisma 10; Relacionamento com o chefe; Arrecadar verba de campanha'],
      [10, 'Líder do Mundo Livre', 'Leader of the Free World', 423, null, '9h–13h30', '13h–17h', 'SQX', 'Carisma 10; Relacionamento com o chefe; Arrecadar verba de campanha'],
    ],
    desejos: [['Líder do Mundo Livre', 'Leader of the Free World', 'Chegar ao nível 10.', 30000]],
    tracos: [['Carismático', 'Carisma sobe mais rápido, e é a única habilidade cobrada.'], ['Bajulador', 'Ajuda com o chefe e com os pedidos de doação.']],
    dicas: ['Dê festas de campanha e peça doações a amigos ricos para encher a verba.', 'Treine Carisma no espelho e conversando com todo mundo.', 'Nenhuma das fontes dá os bônus desta carreira.'],
    recUteis: [['office-hero', 'Desempenho no trabalho sobe mais rápido.'], ['fast-learner', 'Carisma sobe mais rápido.']],
    fontes: [en('Politics', 'Politics'), pt('Carreira_Política'), carl('political-career-track.php', 'Political Career')],
    divergencia: 'Carisma no nível 6: 8 (wiki EN) × 9 (wiki PT). Salários do Carl: §49 no nível 4, §142 no nível 7 e §173 no nível 8; as duas wikis dão §45, §130 e §160, e o site segue as wikis.',
  },
  {
    id: 'ciencia', nome: 'Carreira Científica', nomeEn: 'Science', local: 'Laboratório de Ciências',
    resumo: 'Carreira de laboratório que pede Jardinagem, depois Mecânica e, a partir do nível 6, Pescaria. Horário de manhã e só quatro dias por semana a partir do nível 4. Paga bem no topo, com o Cientista Maluco.',
    habilidades: ['Jardinagem', 'Mecânica', 'Pescaria'],
    niveis: [
      [1, 'Cobaia', 'Test Subject', 44, null, '9h–14h30', '13h–18h', 'STQUX', 'Jardinagem 4'],
      [2, 'Técnico de Laboratório', 'Lab Tech', 53, 528, '9h–14h30', '13h–18h', 'STQUX', 'Jardinagem 5'],
      [3, 'Manipulador de Geringonças Inúteis', 'Useless Contraption Manipulator', 63, 636, '9h–14h30', '13h–18h', 'STQUX', 'Jardinagem 6; Mecânica 4'],
      [4, 'Analista de Fertilizantes', 'Fertilizer Analyst', 97, 756, '9h–14h', '13h–17h30', 'STUX', 'Jardinagem 7; Mecânica 4'],
      [5, 'Tratador de Plantas Carnívoras', 'Carnivorous Plant Tender', 117, 1164, '9h–14h', '13h–17h30', 'STUX', 'Jardinagem 8; Mecânica 5'],
      [6, 'Remanejador de Aquassistemas / Remanejadora de Aquassistemas', 'Aquatic Ecosystem Tweaker', 140, 1404, '9h–14h', '13h–17h30', 'STUX', 'Jardinagem 8; Mecânica 6; Pescaria 4'],
      [7, 'Ressequenciador Genético / Ressequenciadora Genética', 'Genetic Resequencer', 187, 1884, '9h–13h30', '13h–17h', 'STUX', 'Jardinagem 9; Mecânica 7; Pescaria 5', 'Flor da Morte; aparece no inventário'],
      [8, 'Chefe de Pesquisas Secretas', 'Top Secret Researcher', 224, 2832, '9h–13h30', '13h–17h', 'STUX', 'Jardinagem 10; Mecânica 8; Pescaria 6'],
      [9, 'Criador de Criaturas Robóticas', 'Creature-Robot Crossbreeder', 316, 3276, '9h–13h30', '13h–17h', 'STX', 'Jardinagem 10; Mecânica 9; Pescaria 7'],
      [10, 'Cientista Maluco / Cientista Maluca', 'Mad Scientist', 481, 3480, '9h–13h30', '13h–17h', 'STX', 'Jardinagem 10; Mecânica 10; Pescaria 10'],
    ],
    desejos: [['Tornar-se Criador de Criaturas Robóticas', 'Become a Creature-Robot Cross Breeder', 'Chegar ao nível 9.', 29000]],
    tracos: [['Dom da Jardinagem', 'Jardinagem sobe mais rápido, e é a habilidade principal.'], ['Pescador', 'Pescaria sobe mais rápido (nível 6 em diante).'], ['Gênio', 'Combina com o laboratório.']],
    dicas: ['Mantenha uma horta em casa: Jardinagem é cobrada do primeiro ao último nível.', 'A Flor da Morte do nível 7 salva o Sim de uma morte; guarde no inventário.', 'Pescaria só entra no nível 6, então dá tempo de treinar.'],
    recUteis: [['office-hero', 'Desempenho no trabalho sobe mais rápido.'], ['fast-learner', 'Jardinagem, Mecânica e Pescaria sobem mais rápido.']],
    fontes: [en('Science_(career)'), pt('Carreira_Científica'), carl('science-career-track.php', 'Science Career')],
    divergencia: 'Salários: nível 4, §97 (wiki EN e Carl) × §79 (wiki PT); nível 9, §269 (wiki EN) × §316 (wiki PT e Carl); nível 10, §404 (wiki EN) × §481 (wiki PT e Carl). O site usa a maioria: §97, §316 e §481. O Carl também dá §208 e §273 nos níveis 7 e 8 (as wikis dão §187 e §224). Habilidades do nível 6: Jardinagem 8 e Mecânica 6 (wiki EN) × Jardinagem 6 e Mecânica 4 (wiki PT).',
  },
  {
    id: 'esportes', nome: 'Carreira Esportiva', nomeEn: 'Professional Sports', local: 'Estádio',
    resumo: 'Carreira de Atlética que, a partir do nível 4, depende do time: amizade com os colegas e, do nível 5 em diante, a campanha (vitórias) do time. Trabalha à tarde. Paga muito pouco no começo e muito bem no fim.',
    habilidades: ['Atlética'],
    niveis: [
      [1, 'Torcedor Fanático / Torcedora Fanática', 'Rabid Fan', 13, null, '15h–21h', '13h–18h30', 'STQUB', 'Atlética 3'],
      [2, 'Vendedor de Estádio / Vendedora de Estádio', 'Snack Hawker', 25, null, '15h–21h', '13h–18h30', 'STQUB', 'Atlética 4'],
      [3, 'Treinador de Esportes Infantis / Treinadora de Esportes Infantis', 'Toddler Sports Coach', 33, null, '15h–21h', '13h–18h30', 'STQUB', 'Atlética 6'],
      [4, 'Jogador Amador / Jogadora Amadora', 'Minor Leaguer', 43, null, '15h–21h', '13h–18h30', 'STQUB', 'Atlética 7; Relacionamento com o time'],
      [5, 'Estreante', 'Rookie', 77, null, '15h–20h', '13h–17h30', 'STXB', 'Atlética 8; Relacionamento com o time; Vitórias do time', 'Jogos de graça; a família entra de graça no estádio'],
      [6, 'Titular', 'Starter', 134, null, '15h–20h', '13h–17h30', 'STXB', 'Atlética 8; Relacionamento com o time; Vitórias do time'],
      [7, 'Capitão do Time / Capitã do Time', 'Team Captain', 201, null, '15h–19h', '13h–17h', 'STXB', 'Atlética 9; Relacionamento com o time; Vitórias do time'],
      [8, 'Melhor Jogador da Liga / Melhor Jogadora da Liga', 'League MVP', 241, null, '15h–19h', '13h–17h', 'STXB', 'Atlética 10; Relacionamento com o time; Vitórias do time'],
      [9, 'Craque', 'Superstar', 385, null, '15h–18h', '13h–16h', 'STXB', 'Atlética 10; Relacionamento com o time; Vitórias do time'],
      [10, 'Estrela do Esporte', 'Sports Legend', 462, null, '15h–18h', '13h–16h', 'STXB', 'Atlética 10; Relacionamento com o time; Vitórias do time'],
    ],
    desejos: [['Tornar-se Estrela do Esporte', 'Become a Superstar Athlete', 'Chegar ao nível 9 (Craque).', 29000]],
    tracos: [['Esportivo', 'Atlética sobe mais rápido, e é a única habilidade cobrada.'], ['Carismático', 'Ajuda a fazer amizade com o time.']],
    dicas: ['O nível 1 paga só §13 por hora: treine Atlética antes para subir rápido.', 'Do nível 5 em diante há jogos no domingo e na quarta à tarde, segundo o Carl.', 'Nenhuma das fontes dá os bônus desta carreira.'],
    recUteis: [['office-hero', 'Desempenho no trabalho sobe mais rápido.'], ['fast-learner', 'Atlética sobe mais rápido.']],
    fontes: [en('Athletic_(career)', 'Professional Sports'), pt('Carreira_Esportiva'), carl('professional-sports-career-track.php', 'Professional Sports Career')],
    divergencia: 'Atlética no nível 6: 8 (wiki EN) × 9 (wiki PT). Horário do topo: o Carl dá dois quadros diferentes (um com jogos no domingo e na quarta, outro com "todo dia menos quinta").',
  },
];

for (const d of dados) {
  const niveis = d.niveis.map(nivel);
  const ramos = (d.ramos || []).map((r) => ({ id: r.id, nome: r.nome, oficial: true, aPartirDo: r.aPartirDo, resumo: r.resumo, diferencas: r.diferencas, niveis: r.niveis.map(nivel) }));
  for (const [id] of d.recUteis) if (!idsRecompensas.has(id)) throw new Error(`Recompensa inexistente em ${d.id}: ${id}`);
  const c = {
    id: d.id, nome: d.nome, nomeEn: d.nomeEn, oficial: true, expansao: ['base'], tipoCarreira: 'tradicional', completo: true,
    local: d.local, resumo: d.resumo, habilidades: d.habilidades, niveis, ramos,
    oportunidades: [], sobreOportunidades: SOBRE_OPORTUNIDADES,
    recompensas: [...recompensasDe(niveis), ...ramos.flatMap((r) => recompensasDe(r.niveis, r.nome + ' '))],
    desejosDuradouros: d.desejos.map(([nome, nomeEn, meta, pontos]) => ({ nome, nomeEn, oficial: true, meta, pontos })),
    tracosQueAjudam: d.tracos.map(([traco, porque]) => ({ traco, porque })),
    recompensasUteis: d.recUteis.map(([id, porque]) => ({ id, porque })),
    dicas: [...d.dicas, ...(d.habilidades[0] === 'Nenhuma' ? [] : [DICA_HABILIDADE])],
    fontes: d.fontes,
    verificacao: d.verificacao || (d.divergencia ? 'divergente' : 'confirmado'),
  };
  if (d.divergencia) c.divergencia = d.divergencia;
  if (d.notas) c.notas = d.notas;
  limpar(niveis); ramos.forEach((r) => limpar(r.niveis));
  for (const n of [...niveis, ...ramos.flatMap((r) => r.niveis)]) if (!n.dias.length) throw new Error(`Sem dias: ${d.id} ${n.nivel}`);
  const i = carreiras.findIndex((x) => x.id === c.id);
  if (i < 0) carreiras.push(c); else carreiras[i] = c;
}
fs.writeFileSync(arq, JSON.stringify(carreiras, null, 2) + '\n');
console.log('Carreiras:', carreiras.length, '|', carreiras.map((c) => c.id).join(', '));
