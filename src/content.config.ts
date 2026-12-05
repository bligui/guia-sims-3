/**
 * Esquemas dos dados do site.
 *
 * Todo o conteúdo fica em src/data/ (arquivos JSON). Este arquivo só descreve
 * o formato esperado: se algum dado vier com campo faltando ou com valor
 * errado, o `npm run build` falha e mostra onde está o problema.
 */
import { defineCollection, z } from 'astro:content';
import { file } from 'astro/loaders';

/** Códigos de expansão/coleção. A lista completa com nomes fica em src/data/expansoes.json. */
export const CODIGOS_EXPANSAO = [
  'base',
  'VM', // Volta ao Mundo
  'PS', // Profissões dos Sonhos
  'CN', // Caindo na Noite
  'GE', // Gerações
  'PE', // Pets
  'ST', // Showtime
  'SN', // Sobrenatural
  'ES', // Estações
  'VU', // Vida Universitária
  'IP', // Ilha Paradisíaca
  'NF', // No Futuro
  'HEL', // High-End Loft Stuff
  'FL', // Fast Lane Stuff
  'OL', // Outdoor Living Stuff
  'TL', // Town Life Stuff
  'MS', // Master Suite Stuff
  'KP', // Katy Perry's Sweet Treats
  'DS', // Diesel Stuff
  'D789', // 70s, 80s & 90s Stuff
  'MOV', // Movie Stuff
  'LOJA', // The Sims 3 Store (mundos e itens vendidos à parte)
] as const;

const expansao = z.enum(CODIGOS_EXPANSAO);

/** Como cada informação foi conferida. */
const verificacao = z.enum([
  'confirmado', // duas ou mais fontes concordam
  'fonte-unica', // só uma fonte encontrada
  'divergente', // fontes discordam: ver campo "divergencia"
  'nao-confirmado', // não consegui confirmar
]);

const fonte = z.object({ titulo: z.string(), url: z.string().url() });

/** Um nome em PT-BR com a indicação se é o nome oficial do jogo. */
const nome = {
  nome: z.string(),
  nomeEn: z.string().optional(),
  /** true = nome oficial do jogo em PT-BR; false = tradução nossa (mostra o selo). */
  oficial: z.boolean(),
};

/** Recompensas duradouras que ajudam neste assunto (id de recompensas-duradouras.json). */
const recompensasUteis = z.array(z.object({ id: z.string(), porque: z.string() })).default([]);

const base = {
  ...nome,
  expansao: z.array(expansao).min(1),
  fontes: z.array(fonte).default([]),
  /** Caminho a partir de public/, ex.: "img/personagens/gunther-goth.webp". */
  imagem: z.string().optional(),
  verificacao: verificacao.default('confirmado'),
  divergencia: z.string().optional(),
  notas: z.string().optional(),
};

const recompensa = z.object({
  visto: z.number().optional(),
  moedas: z.number().optional(),
  simoleons: z.union([z.number(), z.literal('variavel')]).optional(),
  itens: z.array(z.string()).optional(),
});

const expansoes = defineCollection({
  loader: file('src/data/expansoes.json'),
  schema: z.object({
    nome: z.string(),
    nomeEn: z.string(),
    oficial: z.boolean(),
    tipo: z.enum(['base', 'expansao', 'colecao', 'loja']),
    ano: z.number().optional(),
    minha: z.boolean(),
  }),
});

const glossario = defineCollection({
  loader: file('src/data/glossario.json'),
  schema: z.object({
    en: z.string(),
    pt: z.string(),
    oficial: z.boolean(),
    categoria: z.string(),
    fonte: z.string().optional(),
    nota: z.string().optional(),
  }),
});

const destinos = defineCollection({
  loader: file('src/data/volta-ao-mundo/destinos.json'),
  schema: z.object({
    ...base,
    pais: z.string(),
    tema: z.enum(['egito', 'china', 'franca']),
    completo: z.boolean(),
    resumo: z.string(),
    custoViagem: z.object({ primeiro: z.number(), adicional: z.number() }).optional(),
    titulosVisto: z.array(z.object({ nivel: z.number(), titulo: z.string(), oficial: z.boolean() })).optional(),
    habilidadeLocal: z.string().optional(),
    comercianteEspecial: z
      .array(
        z.object({
          ...nome,
          moedas: z.number(),
          visto: z.number(),
          efeito: z.string(),
        }),
      )
      .optional(),
    dicas: z.array(z.string()).default([]),
    recompensasUteis,
  }),
});

const aventuras = defineCollection({
  loader: file('src/data/volta-ao-mundo/aventuras.json'),
  schema: z.object({
    ...base,
    destino: z.string(),
    ordem: z.number(),
    tipo: z.enum(['principal', 'cadeia', 'unica', 'repetivel', 'cortada']),
    requisitos: z.array(z.string()).default([]),
    resumo: z.string(),
    etapas: z.array(
      z.object({
        ...nome,
        objetivo: z.string(),
        quem: z.string().optional(),
        local: z.string().optional(),
        requisitos: z.array(z.string()).default([]),
        recompensa: recompensa.optional(),
        dica: z.string().optional(),
        divergencia: z.string().optional(),
      }),
    ),
  }),
});

const tumbas = defineCollection({
  loader: file('src/data/volta-ao-mundo/tumbas.json'),
  schema: z.object({
    ...base,
    destino: z.string(),
    ordem: z.number(),
    escondida: z.boolean().default(false),
    endereco: z.string().optional(),
    acesso: z.string(),
    dificuldade: z.enum(['facil', 'media', 'dificil']),
    habilidades: z.array(z.string()).default([]),
    itensNecessarios: z.array(z.string()).default([]),
    destaques: z.array(z.string()).default([]),
    passos: z.array(z.string()),
    aventuras: z.array(z.string()).default([]),
  }),
});

const colecionaveis = defineCollection({
  loader: file('src/data/colecionaveis.json'),
  schema: z.object({
    ...base,
    tipo: z.enum(['inseto', 'gema', 'metal', 'peixe', 'semente', 'planta', 'reliquia', 'pedra-espacial', 'concha', 'outro']),
    raridade: z.string().optional(),
    valor: z.string().optional(),
    onde: z.string(),
    destino: z.string().optional(),
    colecao: z.string().optional(),
  }),
});

const elixires = defineCollection({
  loader: file('src/data/sobrenatural/elixires.json'),
  schema: z.object({
    ...base,
    nivel: z.number(),
    efeito: z.string(),
    ingredientes: z.array(z.string()),
    tipoEfeito: z.string(),
    valor: z.number().optional(),
  }),
});

const poder = z.object({
  ...nome,
  descricao: z.string(),
  comoDesbloquear: z.string(),
  expansao: z.array(expansao).min(1),
});

const estadosDeVida = defineCollection({
  loader: file('src/data/sobrenatural/estados-de-vida.json'),
  schema: z.object({
    ...base,
    completo: z.boolean(),
    lema: z.string(),
    resumo: z.string(),
    comoVirar: z.array(z.object({ metodo: z.string(), detalhes: z.string(), expansao: z.array(expansao) })),
    comoDeixar: z.array(z.object({ metodo: z.string(), detalhes: z.string(), expansao: z.array(expansao) })),
    poderes: z.array(poder),
    fraquezas: z.array(z.object({ titulo: z.string(), detalhes: z.string() })),
    necessidades: z.array(z.object({ titulo: z.string(), detalhes: z.string() })),
    luaCheia: z.string(),
    filhos: z.array(z.object({ combinacao: z.string(), resultado: z.string() })),
    expectativaDeVida: z.string(),
    dicas: z.array(z.string()).default([]),
    quiz: z.array(z.string()).default([]),
    recompensasUteis,
  }),
});

const nivelCarreira = z.object({
  nivel: z.number(),
  ...nome,
  salarioHora: z.number().nullable(),
  bonus: z.number().nullable().optional(),
  horario: z.string(),
  horarioBridgeport: z.string().optional(),
  dias: z.array(z.enum(['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sab'])),
  diasObs: z.string().optional(),
  requisitos: z.array(z.string()),
  beneficio: z.string().optional(),
  descricao: z.string().optional(),
});

const carreiras = defineCollection({
  loader: file('src/data/profissoes/carreiras.json'),
  schema: z.object({
    ...base,
    tipoCarreira: z.enum(['tradicional', 'autonoma', 'palco', 'meio-periodo', 'habilidade']),
    completo: z.boolean(),
    local: z.string(),
    resumo: z.string(),
    habilidades: z.array(z.string()),
    niveis: z.array(nivelCarreira),
    ramos: z
      .array(
        z.object({
          id: z.string(),
          ...nome,
          aPartirDo: z.number(),
          resumo: z.string(),
          diferencas: z.array(z.string()),
          niveis: z.array(nivelCarreira),
        }),
      )
      .default([]),
    oportunidades: z.array(z.object({ ...nome, objetivo: z.string(), dica: z.string().optional() })).default([]),
    sobreOportunidades: z.string().optional(),
    recompensas: z.array(z.object({ titulo: z.string(), nivel: z.string(), efeito: z.string(), oficial: z.boolean() })).default([]),
    desejosDuradouros: z.array(z.object({ ...nome, meta: z.string(), pontos: z.number() })).default([]),
    diploma: z.object({ curso: z.string(), oficial: z.boolean(), efeito: z.array(z.string()) }).optional(),
    tracosQueAjudam: z.array(z.object({ traco: z.string(), porque: z.string() })).default([]),
    recompensasUteis,
    dicas: z.array(z.string()).default([]),
  }),
});

const personagens = defineCollection({
  loader: file('src/data/personagens/personagens.json'),
  schema: z.object({
    ...base,
    familia: z.string(),
    cidade: z.string(),
    jogavel: z.boolean(),
    falecido: z.boolean().default(false),
    faixaEtaria: z.enum(['bebe', 'crianca-pequena', 'crianca', 'adolescente', 'jovem-adulto', 'adulto', 'idoso']).optional(),
    genero: z.enum(['f', 'm']).optional(),
    estadoDeVida: z.string(),
    biografia: z.string().optional(),
    tracos: z.array(z.string()).default([]),
    desejoDuradouro: z.string().nullable().optional(),
    signo: z.string().nullable().optional(),
    favoritos: z.object({ comida: z.string(), musica: z.string(), cor: z.string() }).optional(),
    carreira: z.string().optional(),
    habilidades: z.array(z.string()).default([]),
    pais: z.array(z.string()).default([]),
    conjuge: z.string().optional(),
    irmaos: z.array(z.string()).default([]),
    curiosidades: z.array(z.string()).default([]),
  }),
});

const familias = defineCollection({
  loader: file('src/data/personagens/familias.json'),
  schema: z.object({
    ...base,
    completo: z.boolean(),
    cidade: z.string(),
    lote: z.string().optional(),
    fundos: z.number().optional(),
    resumo: z.string(),
    moradores: z.array(z.string()),
    /** Ligações da árvore: pares pai/mãe -> filhos. */
    arvore: z.array(z.object({ pais: z.array(z.string()), filhos: z.array(z.string()) })),
    misterios: z.array(z.object({ titulo: z.string(), texto: z.string(), expansao: z.array(expansao) })).default([]),
  }),
});

const recompensas = defineCollection({
  loader: file('src/data/recompensas-duradouras.json'),
  schema: z.object({
    ...base,
    /** Custo em pontos de felicidade duradoura. */
    custo: z.number(),
    tipo: z.enum(['atributo', 'objeto', 'outro']),
    paraQuem: z.string(),
    efeito: z.string(),
    dica: z.string().optional(),
  }),
});

export const collections = {
  recompensas,
  expansoes,
  glossario,
  destinos,
  aventuras,
  tumbas,
  colecionaveis,
  elixires,
  estadosDeVida,
  carreiras,
  personagens,
  familias,
};
