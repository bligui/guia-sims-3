// Gera as 25 famílias de Sunset Valley e os 67 moradores.
// Fontes: The Sims Wiki (EN), páginas de cada Sim e de Sunset Valley; Wiki The Sims (PT-BR),
// páginas de cada Sim e de Sunset Valley, que trazem os nomes do jogo em PT-BR.
// As duas wikis foram comparadas Sim por Sim (traços, desejo duradouro, favoritos).
// Única diferença encontrada: a música favorita de Beau Andrade.
// Uso: node scripts/dados/familias-sunset-valley.cjs  (idempotente: reescreve os dois JSON)
const fs = require('fs');
const path = require('path');

const raiz = path.join(__dirname, '..', '..');
const arqP = path.join(raiz, 'src/data/personagens/personagens.json');
const arqF = path.join(raiz, 'src/data/personagens/familias.json');
const carreiras = JSON.parse(fs.readFileSync(path.join(raiz, 'src/data/profissoes/carreiras.json'), 'utf8'));
const antigosP = new Map(JSON.parse(fs.readFileSync(arqP, 'utf8')).map((p) => [p.id, p]));
const antigasF = new Map(JSON.parse(fs.readFileSync(arqF, 'utf8')).map((f) => [f.id, f]));

const wikiEn = (t) => ({ titulo: `The Sims Wiki: ${t}`, url: `https://sims.fandom.com/wiki/${encodeURIComponent(t.replace(/ /g, '_'))}` });
const wikiPt = (t) => ({ titulo: `Wiki The Sims (PT-BR): ${t}`, url: `https://sims.fandom.com/pt-br/wiki/${encodeURIComponent(t.replace(/ /g, '_'))}` });

// ---------- Cargos ----------
function cargo(idCarreira, nivel, g) {
  const c = carreiras.find((x) => x.id === idCarreira);
  const todos = [...(c.niveis || []), ...(c.ramos || []).flatMap((r) => r.niveis || [])];
  const n = todos.find((x) => x.nivel === nivel);
  let nome = n.nome;
  if (nome.includes(' / ')) nome = nome.split(' / ')[g === 'f' ? 1 : 0];
  nome = nome.replace(/\(a\)/, g === 'f' ? 'a' : '');
  if (g === 'f') nome = nome.replace(/^Caçador de/, 'Caçadora de');
  return `${c.nome.replace(/^Carreira /, '')}: ${nome} (nível ${nivel})`;
}
const g2 = (g, m, f) => (g === 'f' ? f : m);

// ---------- Moradores ----------
// [id, nome PT-BR, nome EN, gênero, faixa, traços, desejo, [comida, música, cor], ocupação(g), família, bio]
// Ocupação: ['carreira', nível] | 'texto' | função (g) => texto
const ESC1 = (nota) => `Escola primária (nota ${nota})`;
const ESC2 = (nota) => `Ensino médio (nota ${nota})`;
const DES = (g) => g2(g, 'Desempregado', 'Desempregada');

const S = [
  // Alto
  ['nick-alto', 'Nick Alto', 'Nick Alto', 'm', 'adulto', 'Viciado em Trabalho/Familiar/Hidrófobo/Ambicioso/Mal-Intencionado', 'O Imperador do Mal', ['Ratatouille', 'Clássica', 'Vermelho'], ['comercial', 7], 'familia-alto',
    'Vice-presidente de empresa e chefe de uma família de dinheiro novo. Trabalha demais, gosta da família e sonha em comandar o crime da cidade.'],
  ['vita-alto', 'Vita Alto', 'Vita Alto', 'f', 'adulto', 'Maligno/Carismático/Esnobe/Bajulador/Ambicioso', 'Líder do Mundo Livre', ['Salmão Grelhado', 'Personalizada', 'Vermelho'], ['politica', 6], 'familia-alto',
    'Política em ascensão, charmosa e sem escrúpulos. Usa o carisma para subir na carreira e quer chegar ao topo do poder.'],
  ['holly-alto', 'Holly Alto', 'Holly Alto', 'f', 'adolescente', 'Bondoso/Vegetariano/Artístico/Facilmente Impressionável', null, ['Bolo de Frutas', 'Pop', 'Verde Irlandês'], ESC2('B'), 'familia-alto',
    'A filha boazinha de pais nada bonzinhos. Vegetariana, artística e fácil de agradar, é o oposto do resto da casa.'],
  // Alvi
  ['iqbal-alvi', 'Iqbal Alvi', 'Iqbal Alvi', 'm', 'adulto', 'Avoado/Sem Senso de Humor/Neurótico/Náufrago do Sofá/Pescador', 'Perfeito Aquário Particular', ['Biscoitos', 'Latina', 'Azul'], ['comercial', 3], 'familia-alvi',
    'Pai divorciado que cria dois filhos com pouquíssimo dinheiro. Distraído e preocupado, relaxa pescando ou no sofá.'],
  ['vj-alvi', 'VJ Alvi', 'VJ Alvi', 'm', 'adolescente', 'Esnobe/Infantil/Inconveniente/Maligno', null, ['Sushi', 'Indie', 'Vermelho'], ESC2('C'), 'familia-alvi',
    'O adolescente rebelde da casa. Vive dando trabalho ao pai e tem traços que só pioram a situação.'],
  ['miraj-alvi', 'Miraj Alvi', 'Miraj Alvi', 'm', 'crianca', 'Bondoso/Ordeiro/Familiar', null, ['Panquecas', 'Infantil', 'Espuma'], ESC1('C'), 'familia-alvi',
    'O caçula arrumado e carinhoso, que só quer ver o pai e o irmão em paz.'],
  // Andrade
  ['beau-andrews', 'Beau Andrade', 'Beau Andrews', 'm', 'adulto', 'Náufrago do Sofá/Não Suporta Arte/Inconveniente/Bom Senso de Humor/Relaxado', 'Golpista do Baú', ['Biscoitos', 'Pop', 'Amarelo'], DES, 'familia-andrews',
    'Desempregado, bagunceiro e fã de televisão. Sonhava ser atleta e hoje passa o dia no sofá, mas é louco pela esposa.'],
  ['victoria-andrews', 'Victoria Andrade', 'Victoria Andrews', 'f', 'adulto', 'Bondoso/Romântico Incorrigível/Artístico/Ambicioso/Devorador de Livros', 'Âncora do Jornal da Noite', ['Salada de Outono', 'Clássica', 'Violeta'], ['jornalismo', 3], 'familia-andrews',
    'Leitora apaixonada, artística e romântica. Escreve como freelancer e quer chegar a âncora do jornal.'],
  // Bunch
  ['jack-bunch', 'Jack Bunch', 'Jack Bunch', 'm', 'adulto', 'Bajulador/Perfeccionista/Ama o Ar Livre/Dom da Jardinagem/Bom Senso de Humor', 'Tornar-se Estrela do Esporte', ['Hambúrguer', 'Pop', 'Verde-Água'], ['militar', 8], 'familia-bunch',
    'Militar bem-humorado, pai de quatro. Gosta de jardinagem e da vida ao ar livre, mas sonha mesmo com o esporte.'],
  ['judy-bunch', 'Judy Bunch', 'Judy Bunch', 'f', 'adulto', 'Ordeiro/Sono Leve/Perfeccionista/Superemotivo/Familiar', 'Cercado pela Família', ['Waffles', 'Personalizada', 'Vermelho-Gaultéria'], ['ciencia', 6], 'familia-bunch',
    'Cientista e mãe de quatro, tentando manter a casa em ordem. Emotiva e de sono leve, numa casa que nunca fica quieta.'],
  ['ethan-bunch', 'Ethan Bunch', 'Ethan Bunch', 'm', 'adolescente', 'Devorador de Livros/Gênio/Carismático/Bondoso', null, ['Espaguete', 'Pop', 'Azul'], ESC2('B'), 'familia-bunch',
    'O filho mais velho: estudioso, simpático e de bom coração.'],
  ['lisa-bunch', 'Lisa Bunch', 'Lisa Bunch', 'f', 'adolescente', 'Cleptomaníaco/Inconveniente/Esnobe', null, ['Manteiga de Amendoim com Geleia', 'Eletrônica', 'Roxo'], ESC2('C'), 'familia-bunch',
    'Adolescente esnobe que pega o que não é dela e fala o que não deve.'],
  ['arlo-bunch', 'Arlo Bunch', 'Arlo Bunch', 'm', 'crianca', 'Empolgado/Esportivo/Ama o Ar Livre', null, ['Biscoitos', 'Infantil', 'Branco'], ESC1('C'), 'familia-bunch',
    'Menino agitado que prefere correr lá fora a ficar em casa.'],
  ['darlene-bunch', 'Darlene Bunch', 'Darlene Bunch', 'f', 'crianca', 'Bravio/Audacioso/Azarado', null, ['Manteiga de Amendoim com Geleia', 'Infantil', 'Roxo'], ESC1('B'), 'familia-bunch',
    'A caçula destemida, que encara qualquer desafio, mesmo sem sorte nenhuma.'],
  // Clavell
  ['buster-clavell', 'Buster Clavell', 'Buster Clavell', 'm', 'idoso', 'Solitário/Familiar/Mão Fechada/Dorminhoco/Rabugento', 'Vivendo com Luxo', ['Cachorros-Quentes', 'Clássica', 'Azul'], (g) => g2(g, 'Aposentado', 'Aposentada'), 'familia-clavell',
    'Aposentado rabugento e mão fechada, cansado de sustentar o filho adulto.'],
  ['bessie-clavell', 'Bessie Clavell', 'Bessie Clavell', 'f', 'idoso', 'Sem Senso de Humor/Bondoso/Ordeiro/Artístico/Familiar', 'Mestre das Artes', ['Bolo de Frutas', 'Clássica', 'Amarelo'], (g) => g2(g, 'Aposentado', 'Aposentada'), 'familia-clavell',
    'Aposentada artística e caprichosa, dividida entre o marido e o filho.'],
  ['xander-clavell', 'Xander Clavell', 'Xander Clavell', 'm', 'jovem-adulto', 'Cabeça Quente/Problemas com Compromissos/Inconveniente/Festeiro/Pidão', 'Arrasador de Corações', ['Espaguete', 'Eletrônica', 'Vermelho-Gaultéria'], ['crime', 1], 'familia-clavell',
    'Festeiro que ainda mora com os pais e vive pedindo coisas. Foge de compromisso e começa no crime.'],
  // Frio
  ['connor-frio', 'Connor Frio', 'Connor Frio', 'm', 'jovem-adulto', 'Avoado/Devorador de Livros/Não Galanteador/Solitário/Bondoso', 'Autor Profissional', ['Peixe e Fritas', 'Clássica', 'Cinza'], ['jornalismo', 2], 'familia-frio',
    'O irmão tímido e reservado. Prefere livros a pessoas e quer viver de escrever.'],
  ['jared-frio', 'Jared Frio', 'Jared Frio', 'm', 'jovem-adulto', 'Cozinheiro Nato/Dorminhoco/Mal-Intencionado/Inconveniente/Festeiro', 'O Célebre Chef Cinco Estrelas', ['Salmão Grelhado', 'Eletrônica', 'Verde'], ['culinaria', 2], 'familia-frio',
    'O irmão festeiro, bom de cozinha e frio com quem se aproxima. Quer ser chef cinco estrelas.'],
  // Hart
  ['gus-hart', 'Gus Hart', 'Gus Hart', 'm', 'adulto', 'Facilmente Impressionável/Familiar/Carismático/Infantil/Insano', 'Superpopular', ['Queijo Grelhado', 'Pop', 'Laranja'], 'Meio período na mercearia', 'familia-hart',
    'Pai simpático, infantil e meio maluco, que se encanta com tudo.'],
  ['dorie-hart', 'Dorie Hart', 'Dorie Hart', 'f', 'adulto', 'Perdedor/Avoado/Infantil/Insano/Superemotivo', 'Superpopular', ['Manteiga de Amendoim com Geleia', 'Pop', 'Vermelho-Gaultéria'], 'Meio período na livraria', 'familia-hart',
    'Mãe distraída, emotiva e tão excêntrica quanto o marido.'],
  ['bebe-hart', 'Bebe Hart', 'Bebe Hart', 'f', 'adolescente', 'Mão Fechada/Devorador de Livros/Tecnófobo/Bondoso', null, ['Salada de Outono', 'Indie', 'Verde'], ESC2('B'), 'familia-hart',
    'A única pessoa sensata da família, com medo de acabar como os pais.'],
  // Jolina
  ['jamie-jolina', 'Jamie Jolina', 'Jamie Jolina', 'f', 'jovem-adulto', 'Galanteador/Virtuoso/Festeiro/Gênio/Devorador de Livros', 'Cirurgião de Renome Mundial', ['Cachorros-Quentes', 'Clássica', 'Rosa Forte'], ['medicina', 6], 'familia-jolina',
    'Cirurgiã brilhante, festeira e galanteadora, decidida a provar que beleza e inteligência andam juntas.'],
  // Keaton
  ['marty-keaton', 'Marty Keaton', 'Marty Keaton', 'm', 'jovem-adulto', 'Neurótico/Ama o Ar Livre/Bom de Beijo/Esportivo/Amigável', 'Tornar-se Estrela do Esporte', ['Peixe e Fritas', 'Indie', 'Amarelo'], ['esportes', 4], 'familia-keaton',
    'Atleta amador e amante da natureza, ansioso com a chegada do primeiro filho.'],
  ['justine-keaton', 'Justine Keaton', 'Justine Keaton', 'f', 'jovem-adulto', 'Solitário/Perfeccionista/Bondoso/Ordeiro/Cabeça Quente', 'Especialista Forense: Reconhecedor de DNA', ['Dim Sum', 'Clássica', 'Amarelo'], ['policia', 4], 'familia-keaton',
    'Policial caprichosa e de pavio curto, esperando o primeiro bebê do casal.'],
  // Kennedy
  ['erin-kennedy', 'Erin Kennedy', 'Erin Kennedy', 'f', 'adulto', 'Bravio/Não Suporta Arte/Tecnófobo/Não Galanteador/Esportivo', 'Tornar-se Astronauta', ['X-Filé', 'Latina', 'Azul'], ['militar', 4], 'familia-kennedy',
    'Militar de carreira recém-transferida para a cidade, corajosa mas com dificuldade de fazer amigos.'],
  // Koffi
  ['gobias-koffi', 'Gobias Koffi', 'Gobias Koffi', 'm', 'adulto', 'Não Suporta Nudez/Infantil/Perdedor/Superemotivo/Galanteador', 'Pau-para-Toda-Obra', ['Sorvete de Frutas', 'Pop', 'Rosa'], ['ciencia', 4], 'familia-koffi',
    'Solteiro emotivo e bem-intencionado que ainda não encontrou o par certo.'],
  // Rodovalho (Roomies)
  ['tamara-donner', 'Tamara Donner', 'Tamara Donner', 'f', 'jovem-adulto', 'Galanteador/Cabeça Quente/Audacioso/Carismático/Pidão', 'Vivendo com Luxo', ['Dim Sum', 'Eletrônica', 'Vermelho-Gaultéria'], ['politica', 2], 'familia-roomies',
    'Charmosa, ousada e esquentada. Gosta de viver bem, de preferência à custa dos outros.'],
  ['emma-hatch', 'Emma Hatch', 'Emma Hatch', 'f', 'jovem-adulto', 'Bom Senso de Humor/Não Galanteador/Cozinheiro Nato/Artístico/Carismático', 'Biblioteca Culinária Ambulante', ['Espaguete', 'Indie', 'Preto'], ['culinaria', 4], 'familia-roomies',
    'Cozinheira de mão cheia e bem-humorada, que quer aprender todas as receitas.'],
  ['stiles-mcgraw', 'Stiles McGraw', 'Stiles McGraw', 'm', 'jovem-adulto', 'Solitário/Ama o Ar Livre/Ordeiro/Mão Fechada/Sono Leve', 'Nadando em Dinheiro', ['Macarrão com Queijo', 'Eletrônica', 'Branco'], ['musica', 5], 'familia-roomies',
    'Reservado, organizado e econômico. Junta dinheiro em silêncio numa casa barulhenta.'],
  ['cycl0n3-sw0rd', 'Cycl0n3 Sw0rd', 'Cycl0n3 Sw0rd', 'm', 'jovem-adulto', 'Avoado/Inconveniente/Gênio/Náufrago do Sofá/Mago da Informática', 'Lenda do Xadrez', ['Macarrão com Queijo', 'Eletrônica', 'Preto'], ['jornalismo', 2], 'familia-roomies',
    'Gênio dos computadores que mal sai do sofá e sonha em dominar o xadrez.'],
  ['blair-wainwright', 'Blair Wainwright', 'Blair Wainwright', 'f', 'jovem-adulto', 'Solitário/Bondoso/Gênio/Romântico Incorrigível/Infantil', 'Superespião Internacional', ['Peixe e Fritas', 'Indie', 'Rosa'], ['policia', 1], 'familia-roomies',
    'Filha dos Wainwright, recém-saída de casa. Inteligente e romântica, quer ser espiã.'],
  // Sekemoto
  ['yumi-sekemoto', 'Yumi Sekemoto', 'Yumi Sekemoto', 'f', 'idoso', 'Neurótico/Familiar/Inconveniente/Perfeccionista/Ordeiro', 'Cercado pela Família', ['Salmão Grelhado', 'Clássica', 'Amarelo'], DES, 'familia-sekemoto',
    'Avó exigente que se mudou para ajudar o filho a criar o neto.'],
  ['leighton-sekemoto', 'Leighton Sekemoto', 'Leighton Sekemoto', 'm', 'jovem-adulto', 'Bravio/Bondoso/Familiar/Mão Fechada/Ambicioso', 'Cercado pela Família', ['Panquecas', 'Indie', 'Roxo'], ['esportes', 3], 'familia-sekemoto',
    'Pai solteiro, dedicado e econômico, que treina esporte infantil.'],
  ['sam-sekemoto', 'Sam Sekemoto', 'Sam Sekemoto', 'm', 'crianca-pequena', 'Artístico/Empolgado', null, ['Rabanada', 'Infantil', 'Verde'], null, 'familia-sekemoto',
    'O pequeno da casa, agitado e com jeito de artista.'],
  // Mães Solteiras
  ['fiona-mcirish', 'Fiona McIrish', 'Fiona McIrish', 'f', 'adulto', 'Gênio/Hábil/Vegetariano/Carismático/Devorador de Livros', 'O Remendão', ['Salada de Outono', 'Pop', 'Verde Irlandês'], ['jornalismo', 6], 'familia-single-moms',
    'Repórter inteligente e jeitosa com consertos, que abriu a casa para a melhor amiga.'],
  ['river-mcirish', 'River McIrish', 'River McIrish', 'f', 'adolescente', 'Artístico/Ordeiro/Bondoso/Perfeccionista', null, ['Waffles', 'Indie', 'Verde Irlandês'], ESC2('B'), 'familia-single-moms',
    'Filha de Fiona: caprichosa, gentil e artística.'],
  ['molly-french', 'Molly French', 'Molly French', 'f', 'adulto', 'Galanteador/Relaxado/Audacioso/Festeiro/Romântico Incorrigível', 'Arrasador de Corações', ['Rabanada', 'Latina', 'Amarelo'], ['culinaria', 6], 'familia-single-moms',
    'Confeiteira festeira e namoradeira. Pode ser a colega de casa ideal ou um problema.'],
  ['sandi-french', 'Sandi French', 'Sandi French', 'f', 'crianca-pequena', 'Empolgado/Relaxado', null, ['Rabanada', 'Pop', 'Vermelho'], null, 'familia-single-moms',
    'A filha pequena de Molly, agitada e bagunceira como a mãe.'],
  // Steel
  ['christopher-steel', 'Christopher Steel', 'Christopher Steel', 'm', 'jovem-adulto', 'Bom de Beijo/Pescador/Cozinheiro Nato/Audacioso/Amigável', 'Perfeito Aquário Particular', ['Panquecas', 'Indie', 'Verde-Limão'], DES, 'familia-steel',
    'Recém-chegado, sem emprego e sem amigos, mas acostumado a ter sorte em tudo.'],
  // Ursine
  ['claire-ursine', 'Claire Ursine', 'Claire Ursine', 'f', 'adulto', 'Solitário/Ama o Ar Livre/Cabeça Quente/Cleptomaníaco/Pescador', 'Tornar-se Grande Ladrão', ['Salmão Grelhado', 'Personalizada', 'Marrom-Avermelhado'], ['crime', 4], 'familia-ursine',
    'Pescadora solitária que mora à beira-mar, trabalha no crime e começa o jogo grávida.'],
  // Wainwright
  ['susan-wainwright', 'Susan Wainwright', 'Susan Wainwright', 'f', 'adulto', 'Mago da Informática/Gênio/Náufrago do Sofá/Esnobe/Viciado em Trabalho', 'Lenda do Xadrez', ['Dim Sum', 'Eletrônica', 'Vermelho'], ['ciencia', 5], 'familia-wainwright',
    'Cientista viciada em tecnologia, que divide com o marido a paixão por aparelhos.'],
  ['boyd-wainwright', 'Boyd Wainwright', 'Boyd Wainwright', 'm', 'adulto', 'Mago da Informática/Gênio/Náufrago do Sofá/Relaxado/Neurótico', 'Tornar-se Criador de Criaturas Robóticas', ['Peixe e Fritas', 'Eletrônica', 'Preto'], ['ciencia', 4], 'familia-wainwright',
    'Cientista bagunceiro e ansioso, que sonha em criar robôs.'],
  // Wan-Goddard
  ['pauline-wan', 'Pauline Wan', 'Pauline Wan', 'f', 'jovem-adulto', 'Galanteador/Ambicioso/Festeiro/Problemas com Compromissos/Ama o Ar Livre', 'Arrasador de Corações', ['Sushi', 'Eletrônica', 'Espuma'], ['musica', 1], 'familia-wan-goddard',
    'Noiva de Hank, apaixonada por festa, praia e música, mas com medo de compromisso.'],
  ['hank-goddard', 'Hank Goddard', 'Hank Goddard', 'm', 'jovem-adulto', 'Problemas com Compromissos/Bajulador/Carismático/Ama o Ar Livre/Bom de Beijo', 'Arrasador de Corações', ['Peixe e Fritas', 'Pop', 'Espuma'], ['policia', 3], 'familia-wan-goddard',
    'Guarda de trânsito charmoso e noivo de Pauline, tão avesso a compromisso quanto ela.'],
  // Wolff
  ['thornton-wolff', 'Thornton Wolff', 'Thornton Wolff', 'm', 'jovem-adulto', 'Mão Fechada/Ambicioso/Não Suporta Crianças/Problemas com Compromissos/Perfeccionista', 'CEO de uma Megacorporação', ['Lagosta à Termidor', 'Eletrônica', 'Azul'], ['comercial', 4], 'familia-wolff',
    'Recém-casado ambicioso e econômico, que não suporta crianças nem arte.'],
  ['morgana-wolff', 'Morgana Wolff', 'Morgana Wolff', 'f', 'jovem-adulto', 'Artístico/Carismático/Bondoso/Viciado em Trabalho/Familiar', 'Cercado pela Família', ['Espaguete', 'Clássica', 'Vermelho-Gaultéria'], ['medicina', 2], 'familia-wolff',
    'Recém-casada que ama arte e quer muitos filhos, e acaba de descobrir que o marido detesta as duas coisas.'],
  // Amigas que Trabalham
  ['madison-vanwatson', 'Madison VanWatson', 'Madison VanWatson', 'f', 'jovem-adulto', 'Ambicioso/Desajeitado/Esnobe/Empolgado/Infantil', 'Vivendo com Luxo', ['Sorvete de Frutas', 'Pop', 'Branco'], DES, 'familia-working-friends',
    'Esnobe, desastrada e animada, melhor amiga de Monika.'],
  ['monika-morris', 'Monika Morris', 'Monika Morris', 'f', 'jovem-adulto', 'Avoado/Bom de Beijo/Bajulador/Esnobe/Pescador', 'Perfeito Aquário Particular', ['Dim Sum', 'Latina', 'Roxo'], ['esportes', 2], 'familia-working-friends',
    'Esnobe e distraída, melhor amiga de Madison. Gosta de pescar.'],
  ['tori-kimura', 'Tori Kimura', 'Tori Kimura', 'f', 'jovem-adulto', 'Viciado em Trabalho/Sem Senso de Humor/Cozinheiro Nato/Carismático/Esnobe', 'Superpopular', ['Dim Sum', 'Clássica', 'Verde-Limão'], ['politica', 2], 'familia-working-friends',
    'Workaholic séria que quer muito entrar para o grupo das melhores amigas.'],
  ['ayesha-ansari', 'Ayesha Ansari', 'Ayesha Ansari', 'f', 'jovem-adulto', 'Bravio/Gênio/Esportivo/Artístico/Mão Fechada', 'Mente Sã em Corpo São', ['Ratatouille', 'Indie', 'Cinza'], ['crime', 1], 'familia-working-friends',
    'A moleca da casa: atlética, inteligente e sem paciência para frescura.'],
  // Solteirus (Bachelor)
  ['simis-bachelor', 'Simis Solteirus', 'Simis Bachelor', 'm', 'adulto', 'Neurótico/Inconveniente/Hábil/Familiar/Mão Fechada', 'Vivendo com Luxo', ['Lagosta à Termidor', 'Clássica', 'Marrom-Avermelhado'], ['jornalismo', 4], 'familia-bachelor',
    'Pai rígido e econômico que gosta de tudo no lugar, mas é gentil com a família.'],
  ['jocasta-bachelor', 'Jocasta Solteirus', 'Jocasta Bachelor', 'f', 'adulto', 'Superemotivo/Solitário/Dom da Jardinagem/Covarde/Pescador', 'O Jardim Perfeito', ['Espaguete', 'Latina', 'Rosa Forte'], 'Meio período na livraria', 'familia-bachelor',
    'Mãe dedicada e medrosa, que passa o tempo livre no jardim.'],
  ['michael-bachelor', 'Miguel Solteirus', 'Michael Bachelor', 'm', 'adolescente', 'Ama o Ar Livre/Bajulador/Esportivo/Amigável', null, ['Cachorros-Quentes', 'Pop', 'Verde'], ESC2('B'), 'familia-bachelor',
    'O filho exemplar: esportista, simpático e cheio de amigos.'],
  // bella-bachelor: mantém a ficha que já existe (só troca os nomes)
  ['bella-bachelor', 'Laura Solteirus', 'Bella Bachelor', 'f', 'crianca', 'Sortudo/Bravio/Bondoso', null, ['Ratatouille', 'Personalizada', 'Vermelho'], 'Escola primária', 'familia-bachelor', null],
  // Rugabaixa (Crumplebottom)
  ['agnes-crumplebottom', 'Agnes Rugabaixa', 'Agnes Crumplebottom', 'f', 'jovem-adulto', 'Romântico Incorrigível/Rabugento/Solitário/Mão Fechada/Devorador de Livros', 'Autor Ilustre', ['Lagosta à Termidor', 'Clássica', 'Marrom-Avermelhado'], DES, 'familia-crumplebottom',
    'Viúva amarga e rica, irmã de Cornélia. Perdeu o marido na lua de mel e o fantasma dele espanta os pretendentes.'],
  // Caixão (Goth): mantém as fichas que já existem
  ['gunther-goth', 'Gusmão Caixão', 'Gunther Goth', 'm', 'adulto', 'Bravio/Carismático/Mão Fechada/Rabugento/Viciado em Trabalho', 'Sim Renascentista', ['Espaguete', 'Personalizada', 'Preto'], ['comercial', 8], 'familia-goth', null],
  ['cornelia-goth', 'Cornélia Caixão', 'Cornelia Goth', 'f', 'adulto', 'Carismático/Rabugento/Ordeiro/Perfeccionista/Não Galanteador', 'O Jardim Perfeito', ['Salmão Grelhado', 'Personalizada', 'Violeta'], DES, 'familia-goth', null],
  ['mortimer-goth', 'Vladmir Caixão', 'Mortimer Goth', 'm', 'crianca', 'Artístico/Rabugento/Ambicioso', null, ['Rabanada', 'Clássica', 'Preto'], ESC1('B'), 'familia-goth', null],
  // Quero-Tudo-Que-É-Seu (Landgraab)
  ['geoffrey-landgraab', 'Godofredo Quero-Tudo-Que-É-Seu', 'Geoffrey Landgraab', 'm', 'adulto', 'Familiar/Bom Senso de Humor/Carismático/Ama o Ar Livre/Romântico Incorrigível', 'Autor Ilustre', ['Ratatouille', 'Personalizada', 'Vermelho'], ['medicina', 7], 'familia-landgraab',
    'Médico pé no chão que entrou para a família mais rica da cidade ao casar com Nanci, e quem adotou o sobrenome foi ele.'],
  ['nancy-landgraab', 'Nanci Quero-Tudo-Que-É-Seu', 'Nancy Landgraab', 'f', 'adulto', 'Viciado em Trabalho/Esnobe/Ambicioso/Carismático/Perfeccionista', 'CEO de uma Megacorporação', ['Grude à Carbonara', 'Personalizada', 'Violeta'], ['comercial', 7], 'familia-landgraab',
    'Herdeira da família que praticamente fundou a cidade. Vive para o trabalho e para as aparências.'],
  ['malcolm-landgraab', 'Malcolm Quero-Tudo-Que-É-Seu', 'Malcolm Landgraab', 'm', 'crianca', 'Bondoso/Ambicioso/Devorador de Livros', null, ['Bolo de Frutas', 'Clássica', 'Amarelo'], ESC1('B'), 'familia-landgraab',
    'Herdeiro da fortuna, criado pela mãe para os negócios, mas que só queria ser uma criança comum.'],
  // Langerak
  ['dustin-langerak', 'Dustin Langerak', 'Dustin Langerak', 'm', 'adulto', 'Relaxado/Familiar/Hábil/Desajeitado/Amigável', 'Cercado pela Família', ['Filé de Maminha', 'Indie', 'Azul'], DES, 'familia-langerak',
    'Pai que fica em casa: simpático, jeitoso com consertos e muito bagunceiro.'],
  ['iliana-langerak', 'Iliana Langerak', 'Iliana Langerak', 'f', 'adulto', 'Viciado em Trabalho/Ordeiro/Perfeccionista/Audacioso/Bajulador', 'CEO de uma Megacorporação', ['Grude à Carbonara', 'Clássica', 'Turquesa'], ['comercial', 5], 'familia-langerak',
    'Mãe que trabalha o dia inteiro e quer chegar ao topo da empresa.'],
  ['parker-langerak', 'Parker Langerak', 'Parker Langerak', 'm', 'adolescente', 'Galanteador/Relaxado/Bom de Beijo/Bajulador', null, ['Biscoitos', 'Eletrônica', 'Verde'], ESC2('C'), 'familia-langerak',
    'Adolescente namorador e bagunceiro como o pai.'],
  ['kaylynn-langerak', 'Catarina Langerak', 'Kaylynn Langerak', 'f', 'crianca', 'Ordeiro/Perfeccionista', null, ['Queijo Grelhado', 'Infantil', 'Branco'], ESC1('B'), 'familia-langerak',
    'A menina que limpa a sujeira de todo mundo e, nas folgas, gosta de pintar.'],
  ['zelda-mae', 'Zelda Mae', 'Zelda Mae', 'f', 'jovem-adulto', 'Galanteador/Festeiro/Infantil/Dom da Jardinagem/Facilmente Impressionável', 'Estrela do Rock', ['Manteiga de Amendoim com Geleia', 'Indie', 'Rosa'], ['musica', 1], 'familia-langerak',
    'Irmã festeira de Iliana, que chegou trazendo uma selva de plantas quase mortas.'],
];

// Nomes de parentes sem ficha, já em PT-BR quando o jogo traduz.
const PARENTES = {
  'gunther-goth': { pais: ['Victor Caixão', 'Greta Caixão'], irmaos: ['Frida Caixão'] },
  'cornelia-goth': { pais: ['Simão Rugabaixa', 'Prudência Rugabaixa'] },
  'agnes-crumplebottom': { pais: ['Simão Rugabaixa', 'Prudência Rugabaixa'] },
  'simis-bachelor': { pais: ['Milton Solteirus', 'Enriqueta Solteirus'] },
  'nancy-landgraab': { pais: ['Chester Quero-Tudo-Que-É-Seu', 'Queenie Quero-Tudo-Que-É-Seu'] },
  'buster-clavell': { pais: ['Ransom Clavell', 'Jennie Clavell'] },
  'gobias-koffi': { pais: ['Gaylord Koffi'] },
  'nick-alto': { irmaos: ['Bert Alto'] },
};
// Relações entre moradores (ids)
const CASAIS = [
  ['nick-alto', 'vita-alto'], ['beau-andrews', 'victoria-andrews'], ['jack-bunch', 'judy-bunch'], ['buster-clavell', 'bessie-clavell'],
  ['gus-hart', 'dorie-hart'], ['marty-keaton', 'justine-keaton'], ['susan-wainwright', 'boyd-wainwright'], ['thornton-wolff', 'morgana-wolff'],
  ['simis-bachelor', 'jocasta-bachelor'], ['gunther-goth', 'cornelia-goth'], ['geoffrey-landgraab', 'nancy-landgraab'], ['dustin-langerak', 'iliana-langerak'],
];
const FILHOS = [
  [['nick-alto', 'vita-alto'], ['holly-alto']],
  [['iqbal-alvi'], ['vj-alvi', 'miraj-alvi']],
  [['jack-bunch', 'judy-bunch'], ['ethan-bunch', 'lisa-bunch', 'arlo-bunch', 'darlene-bunch']],
  [['buster-clavell', 'bessie-clavell'], ['xander-clavell']],
  [['gus-hart', 'dorie-hart'], ['bebe-hart']],
  [['susan-wainwright', 'boyd-wainwright'], ['blair-wainwright']],
  [['yumi-sekemoto'], ['leighton-sekemoto']],
  [['leighton-sekemoto'], ['sam-sekemoto']],
  [['fiona-mcirish'], ['river-mcirish']],
  [['molly-french'], ['sandi-french']],
  [['simis-bachelor', 'jocasta-bachelor'], ['michael-bachelor', 'bella-bachelor']],
  [['gunther-goth', 'cornelia-goth'], ['mortimer-goth']],
  [['geoffrey-landgraab', 'nancy-landgraab'], ['malcolm-landgraab']],
  [['dustin-langerak', 'iliana-langerak'], ['parker-langerak', 'kaylynn-langerak']],
];
const IRMAOS_EXTRA = [['connor-frio', 'jared-frio'], ['agnes-crumplebottom', 'cornelia-goth'], ['iliana-langerak', 'zelda-mae']];

const CURIOSIDADES = {
  'claire-ursine': ['Começa o jogo grávida. Pela wiki em inglês, o pai é Jared Frio, com quem ela tem um romance.'],
  'jared-frio': ['Tem um romance com a vizinha Claire Ursine, que começa o jogo grávida.'],
  'justine-keaton': ['Começa o jogo grávida do primeiro filho do casal.'],
  'hank-goddard': ['Tem o traço escondido "Pode Prender Ladrão": quando um ladrão aparece, ele pode detê-lo sem chamar a polícia.'],
  'blair-wainwright': ['Mora com os Rodovalho, mas é filha de Susan e Boyd Wainwright.'],
  'agnes-crumplebottom': ['O marido, Erik Darling, morreu afogado na lua de mel. É por isso que ela manteve o sobrenome de solteira.'],
  'nancy-landgraab': ['Quem mudou de sobrenome no casamento foi o marido, porque a família dela é a mais tradicional da cidade.'],
  'gus-hart': ['Trabalha meio período na mercearia, emprego que o site ainda não cobre.'],
  'dorie-hart': ['Trabalha meio período na livraria, emprego que o site ainda não cobre.'],
  'jocasta-bachelor': ['Trabalha meio período na livraria, emprego que o site ainda não cobre.'],
};

// ---------- Famílias ----------
// [id, nome, nomeEn, lote PT-BR, endereço, fundos, resumo, arvore extra, misterios]
const F = [
  ['familia-alto', 'Família Alto', 'Alto family', 'Villa Alto', '20 Summer Hill Court', 75000,
    'Dinheiro novo e negócios duvidosos: dizem que os Alto são donos, por baixo dos panos, de quase todo o comércio da cidade. A filha Holly saiu boazinha, para surpresa de todos.'],
  ['familia-alvi', 'Família Alvi', 'Alvi family', 'Esquina da Promessa', '43 Water Lily Lane', 600,
    'A família mais pobre da cidade, com §600. O pequeno Miraj tenta fazer o irmão adolescente parar de brigar com o pai.'],
  ['familia-andrews', 'Família Andrade', 'Andrews family', 'Missionária Firme', '378 Skyborough Boulevard', 1400,
    'Ele é um preguiçoso que vive na frente da TV; ela, uma artista que vive lendo. Mesmo assim, o casamento parece feliz.'],
  ['familia-bunch', 'Família Bunch', 'Bunch family', 'Pico do Espiar', '16 Maywood Lane', 3300,
    'Pai e mãe trabalham fora e tentam dar conta da casa e de quatro filhos. É a família mais difícil da cidade (dificuldade 5).'],
  ['familia-clavell', 'Família Clavell', 'Clavell family', 'Morada de Victor', '306 Skyborough Boulevard', 2800,
    'O filho adulto Xander não sai de casa nem para de festejar. Buster quer que ele vá embora, e Bessie fica no meio.'],
  ['familia-frio', 'Família Frio', 'Frio family', 'Chalé Oceânico', '7 Sun Song Avenue', 1200,
    'Dois irmãos frios cada um do seu jeito: Connor por timidez, Jared por maldade.'],
  ['familia-hart', 'Família Hart', 'Hart family', 'Prímula', '303 Skyborough Boulevard', 2400,
    'Os pais são um tanto insanos, e a filha Bebe, a única sensata, sente que a vizinhança espera que ela também enlouqueça.'],
  ['familia-jolina', 'Família Jolina', 'Jolina family', 'Planta B', '91 Landgraab Avenue', 1000,
    'Jamie mora sozinha e quer mostrar que beleza e inteligência podem andar juntas.'],
  ['familia-keaton', 'Família Keaton', 'Keaton family', 'Simplesmente Térrea', '86 Landgraab Avenue', 4500,
    'Casal esportivo e amante da natureza, à espera do primeiro filho.'],
  ['familia-kennedy', 'Família Kennedy', 'Kennedy family', 'Chalé Sem Ralé', '67 Water Lily Lane', 1300,
    'Erin é militar, acabou de ser transferida para a cidade e tem medo de não conseguir fazer amigos.'],
  ['familia-koffi', 'Família Koffi', 'Koffi family', 'Em La Playa', '433 Sunnyside Boulevard', 3500,
    'Gobias é solteiro, bem-intencionado e ainda não encontrou o amor. O texto do jogo sugere que talvez ele prefira os amigos homens.'],
  ['familia-roomies', 'Rodovalho', 'Roomies household', 'Lofts Cosmopolitas', '260 Sunnyside Boulevard', 3050,
    'Cinco jovens adultos bem diferentes dividindo uma casa pequena. Há um morador sem graça que não fala com ninguém e, não se sabe como, tem um quarto só para ele.'],
  ['familia-sekemoto', 'Família Sekemoto', 'Sekemoto family', 'O Mais Mais', '24 Sim Lane', 2550,
    'Yumi acabou de se mudar para ajudar o filho Leighton a criar o pequeno Sam.'],
  ['familia-single-moms', 'Mães Solteiras', 'Single Moms household', 'Asilo do Mundo', '330 Oak Grove Road', 3700,
    'Fiona vivia só com a filha River até receber a melhor amiga, Molly, e a filha pequena dela.'],
  ['familia-steel', 'Família Steel', 'Steel family', 'Chalé com Jardim', '373 Skyborough Boulevard', 1000,
    'Christopher sempre teve sorte e já está entediado. Agora começa do zero numa cidade nova, sem emprego nem amigos.'],
  ['familia-ursine', 'Família Ursine', 'Ursine family', 'Vitoriana a Beira-Mar', '5 Sun Song Avenue', 1500,
    'Claire é uma pescadora reclusa que espera que ninguém repare na barriga crescendo.'],
  ['familia-wainwright', 'Família Wainwright', 'Wainwright family', 'Minicasa', '53 Maywood Lane', 2900,
    'Casal fanático por tecnologia. A filha Blair saiu de casa, e eles já pensam no que fazer com o quarto dela.'],
  ['familia-wan-goddard', 'Família Wan-Goddard', 'Wan-Goddard family', 'Raio de Sol', '1 Sun Song Avenue', 2100,
    'Noivos que amam festa, praia e música. Resta saber se o estilo de vida aguenta.'],
  ['familia-wolff', 'Família Wolff', 'Wolff family', 'Casarão Solitude', '500 Sunnyside Boulevard', 25000,
    'Recém-casados com um problema: Morgana ama arte e quer filhos, e Thornton detesta as duas coisas.'],
  ['familia-working-friends', 'Amigas que Trabalham', 'Working Friends household', 'Lofts Metropolitanos', '270 Sunnyside Boulevard', 2850,
    'Quatro amigas dividindo a casa: Madison e Monika são inseparáveis, Tori quer entrar no grupo e Ayesha não liga para nada disso.'],
  ['familia-bachelor', 'Família Solteirus', 'Bachelor family', 'Verde Que Te Quero Verde', '12 Sim Lane', 3100,
    'Família unida e certinha, comandada por Simis. A filha Laura é a futura Laura Caixão (Bella Goth no original).'],
  ['familia-crumplebottom', 'Família Rugabaixa', 'Crumplebottom family', 'Lua de Agosto', '230 Redwood Parkway', 20000,
    'Agnes ficou viúva na lua de mel. Entre a amargura dela e o fantasma do marido, poucos Sims têm coragem de tentar conquistá-la.'],
  ['familia-goth', 'Família Caixão', 'Goth family', 'Mansão Caixão', '13 Skyborough Boulevard', 50000, null],
  ['familia-landgraab', 'Família Quero-Tudo-Que-É-Seu', 'Landgraab family', 'Mansão Quero-Tudo-Que-É-Seu', '10 Summer Hill Court', 75000,
    'O dinheiro antigo da cidade: a família de Nanci praticamente fundou Sunset Valley, e foi Godofredo quem adotou o sobrenome dela. O filho Malcolm vai puxar ao pai médico ou à mãe magnata?'],
  ['familia-langerak', 'Família Langerak', 'Langerak family', 'Delícia dos Ladrilhos', '14 Sierra Tango Street', 3400,
    'A mãe trabalha o dia todo e a pequena Catarina limpa a bagunça do pai e do irmão. Agora chegou a tia Zelda, com um monte de plantas quase mortas.'],
];

const ARVORE_EXTRA = {
  'familia-alvi': [],
  'familia-frio': [{ pais: ['Pais não revelados'], filhos: ['connor-frio', 'jared-frio'] }],
  'familia-clavell': [{ pais: ['Ransom Clavell', 'Jennie Clavell'], filhos: ['buster-clavell'] }],
  'familia-koffi': [{ pais: ['Gaylord Koffi'], filhos: ['gobias-koffi'] }],
  'familia-crumplebottom': [
    { pais: ['Simão Rugabaixa', 'Prudência Rugabaixa'], filhos: ['agnes-crumplebottom', 'cornelia-goth'] },
    { pais: ['agnes-crumplebottom', 'Erik Darling'], filhos: [] },
  ],
  'familia-bachelor': [{ pais: ['Milton Solteirus', 'Enriqueta Solteirus'], filhos: ['simis-bachelor'] }],
  'familia-landgraab': [{ pais: ['Chester Quero-Tudo-Que-É-Seu', 'Queenie Quero-Tudo-Que-É-Seu'], filhos: ['nancy-landgraab'] }],
  'familia-langerak': [{ pais: ['Pais não revelados'], filhos: ['iliana-langerak', 'zelda-mae'] }],
};

const MISTERIOS = {
  'familia-ursine': [{ titulo: 'Quem é o pai?', texto: 'O texto da família só diz que Claire espera que ninguém note a barriga. A wiki em inglês aponta Jared Frio, que mora na casa ao lado e tem um romance com ela.', expansao: ['base'] }],
  'familia-crumplebottom': [{ titulo: 'O fantasma da lua de mel', texto: 'Erik Darling morreu afogado na lua de mel com Agnes, e o fantasma dele assusta quem tenta cortejar a viúva. O túmulo dele fica no lote da família.', expansao: ['base'] }],
  'familia-alto': [{ titulo: 'Dinheiro novo contra dinheiro antigo', texto: 'Os Alto (dinheiro novo) e os Quero-Tudo-Que-É-Seu (dinheiro antigo) têm as duas famílias mais ricas da cidade, com §75.000 cada, e a mesma rua, Summer Hill Court.', expansao: ['base'] }],
};

// ---------- Montagem ----------
const ids = new Set(S.map((s) => s[0]));
const porId = new Map(S.map((s) => [s[0], s]));
const relPais = new Map(), relConj = new Map(), relIrm = new Map();
for (const [a, b] of CASAIS) { relConj.set(a, b); relConj.set(b, a); }
for (const [pais, filhos] of FILHOS) {
  for (const f of filhos) relPais.set(f, pais);
  for (const f of filhos) relIrm.set(f, filhos.filter((x) => x !== f));
}
for (const [a, b] of IRMAOS_EXTRA) {
  relIrm.set(a, [...new Set([...(relIrm.get(a) || []), b])]);
  relIrm.set(b, [...new Set([...(relIrm.get(b) || []), a])]);
}

// Trocas de nome para o texto que já existia nas fichas antigas.
const TROCAS = [
  ['A rivalidade entre Goth, Alto e Landgraab', 'A rivalidade entre Caixão, Alto e Quero-Tudo-Que-É-Seu'], ['Os Goth começam', 'Os Caixão começam'], ['Nascida Crumplebottom', 'Nascida Rugabaixa'], ['casado com Bella', 'casado com Laura'],
  ['Bella Bachelor', 'Laura Solteirus'], ['Bella Goth', 'Laura Caixão'], ['Mortimer Goth', 'Vladmir Caixão'], ['Mortimer', 'Vladmir'],
  ['Gunther', 'Gusmão'], ['Cornelia', 'Cornélia'], ['Agnes Crumplebottom', 'Agnes Rugabaixa'], ['Victor Goth', 'Victor Caixão'],
  ['família Goth', 'família Caixão'], ['família Bachelor', 'família Solteirus'],
];
const trocar = (t) => TROCAS.reduce((s, [a, b]) => s.split(a).join(b), t).replace('A futura Laura Caixão,', 'A futura Laura Caixão (Bella Goth no original),');

const NOME_FAM = new Map(F.map((f) => [f[0], f[1]]));
const pessoas = S.map(([id, nome, nomeEn, g, faixa, tracos, desejo, fav, ocup, familia, bio]) => {
  const antigo = antigosP.get(id);
  let carreira = null;
  if (Array.isArray(ocup)) carreira = cargo(ocup[0], ocup[1], g);
  else if (typeof ocup === 'function') carreira = ocup(g);
  else if (typeof ocup === 'string') carreira = ocup;
  const extra = PARENTES[id] || {};
  const p = {
    id, nome, nomeEn, oficial: true, expansao: ['base'], familia, cidade: 'Sunset Valley', jogavel: true,
    faixaEtaria: faixa, genero: g, estadoDeVida: g2(g, 'Humano', 'Humana'),
    biografia: bio ?? (antigo?.biografia ? trocar(antigo.biografia) : undefined),
    tracos: tracos.split('/'), desejoDuradouro: desejo, signo: null,
    favoritos: { comida: fav[0], musica: fav[1], cor: fav[2] },
    ...(carreira ? { carreira } : {}),
    habilidades: antigo?.habilidades ?? [],
    pais: relPais.get(id) ?? extra.pais ?? [],
    ...(relConj.get(id) ? { conjuge: relConj.get(id) } : {}),
    irmaos: [...(relIrm.get(id) ?? []), ...(extra.irmaos ?? [])],
    curiosidades: [...(antigo?.curiosidades ?? []).map(trocar), ...(CURIOSIDADES[id] ?? [])],
    fontes: [wikiEn(nomeEn), wikiPt(nome)],
    verificacao: 'confirmado',
    notas: 'Signo não confirmado: a ficha do jogo não mostra signo.' + (faixa === 'crianca' || faixa === 'crianca-pequena' || faixa === 'adolescente' ? ' Crianças e adolescentes começam sem desejo duradouro.' : ''),
  };
  if (!p.biografia) delete p.biografia;
  return p;
});

// Divergência conhecida
const beau = pessoas.find((p) => p.id === 'beau-andrews');
beau.verificacao = 'divergente';
beau.divergencia = 'Música favorita: Pop na wiki em inglês, Personalizada na wiki em português. Mostramos Pop até conferir no jogo.';

// Mortimer: a ficha antiga já cita a melhor amiga; Bella: descrição mantida.
const familias = F.map(([id, nome, nomeEn, lotePt, endereco, fundos, resumo]) => {
  const antiga = antigasF.get(id);
  const moradores = S.filter((s) => s[9] === id).map((s) => s[0]);
  const arvore = [];
  for (const e of ARVORE_EXTRA[id] ?? []) arvore.push(e);
  for (const [pais, filhos] of FILHOS) {
    if ([...pais, ...filhos].some((x) => moradores.includes(x))) arvore.push({ pais, filhos });
  }
  // quem ficou de fora da árvore aparece sozinho (ou com o cônjuge)
  const naArvore = new Set(arvore.flatMap((a) => [...a.pais, ...a.filhos]));
  for (const m of moradores) {
    if (naArvore.has(m)) continue;
    const c = relConj.get(m);
    arvore.push({ pais: c && moradores.includes(c) ? [m, c] : [m], filhos: [] });
    naArvore.add(m); if (c) naArvore.add(c);
  }
  let lote = `${lotePt}, ${endereco}`;
  let misterios = MISTERIOS[id] ?? [];
  let res = resumo;
  if (id === 'familia-goth') {
    lote = `Mansão Caixão, 13 Skyborough Boulevard: mansão vitoriana ao lado do Cemitério Pleasant Rest, a primeira casa construída na cidade`;
    res = 'A família mais tradicional de Sunset Valley, com dinheiro antigo e muito mau humor: dos 6 Sims rabugentos da cidade, 4 são parentes dos Caixão. No jogo em inglês eles se chamam Goth. No The Sims 3 aparecem cerca de 50 anos antes do The Sims 2, e Vladmir (Mortimer no original) ainda é criança.';
    misterios = antiga.misterios.map((m) => ({ ...m, titulo: trocar(m.titulo), texto: trocar(m.texto) }));
    misterios[0].titulo = 'Onde foi parar Laura?';
    misterios[0].texto = 'No The Sims 2, Laura Caixão (Bella Goth no original) desaparece, abduzida e levada a Strangetown. No The Sims 3 ela ainda é criança e se chama Laura Solteirus. Mensagens do futuro em No Futuro sugerem que ela virou imperatriz dos alienígenas, e o túmulo dela fica em Lunar Lakes, mundo vendido à parte na Loja.';
    misterios[1].texto = misterios[1].texto.replace('Samuel, Olivia e Frida Goth', 'Samuel, Olivia e Frida Goth (nomes do jogo em inglês; não achamos a versão em PT-BR)');
    arvore.length = 0;
    arvore.push(
      { pais: ['Victor Caixão', 'Greta Caixão'], filhos: ['gunther-goth', 'Frida Caixão'] },
      { pais: ['Simão Rugabaixa', 'Prudência Rugabaixa'], filhos: ['cornelia-goth', 'agnes-crumplebottom'] },
      { pais: ['gunther-goth', 'cornelia-goth'], filhos: ['mortimer-goth'] },
      { pais: ['simis-bachelor', 'jocasta-bachelor'], filhos: ['bella-bachelor', 'michael-bachelor'] },
    );
  }
  return {
    id, nome, nomeEn, oficial: true, expansao: ['base'], completo: true, cidade: 'Sunset Valley',
    lote, fundos, resumo: res, moradores, arvore, misterios,
    fontes: [
      wikiEn(nomeEn.replace(/ (household)$/, ' $1')),
      wikiEn('Sunset Valley'),
      { titulo: 'Wiki The Sims (PT-BR): Sunset Valley', url: 'https://sims.fandom.com/pt-br/wiki/Sunset_Valley' },
    ],
    verificacao: 'confirmado',
    notas: id === 'familia-goth'
      ? 'A linha do tempo entre os jogos é interpretação de fãs, sem confirmação oficial. Nomes em PT-BR conferidos na Wiki The Sims em português e no site Legião dos Heróis.'
      : 'Nome da casa, fundos e moradores conferidos na lista de Sunset Valley das duas wikis (inglês e português).',
  };
});

// Checagens
for (const p of pessoas) {
  for (const r of [...p.pais, ...p.irmaos, p.conjuge].filter(Boolean)) {
    if (/-/.test(r) && r === r.toLowerCase() && !ids.has(r)) throw new Error(`${p.id}: parente desconhecido ${r}`);
  }
  if (!NOME_FAM.has(p.familia)) throw new Error(`${p.id}: família ${p.familia}`);
}
if (pessoas.length !== 67) throw new Error(`esperava 67 moradores, há ${pessoas.length}`);

fs.writeFileSync(arqP, JSON.stringify(pessoas, null, 2) + '\n');
fs.writeFileSync(arqF, JSON.stringify(familias, null, 2) + '\n');
console.log(`${familias.length} famílias, ${pessoas.length} moradores.`);
