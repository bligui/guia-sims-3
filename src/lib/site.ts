/** Utilidades compartilhadas pelas páginas. */
import { getCollection } from 'astro:content';

export const REPO = 'bligui/guia-sims-3';
export const NOME_SITE = 'Guia Sims 3';

/** Monta um link interno respeitando o "base" do GitHub Pages (/guia-sims-3/). */
export function url(caminho = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const limpo = caminho.replace(/^\//, '');
  if (!limpo) return `${base}/`;
  // arquivos (com extensão) não ganham barra no fim
  return /\.[a-z0-9]+$/i.test(limpo) ? `${base}/${limpo}` : `${base}/${limpo.replace(/\/?$/, '/')}`;
}

/** Link para abrir uma issue já preenchida no GitHub. */
export function linkReportar(titulo: string, caminho: string): string {
  const corpo = [
    `**Página:** ${titulo}`,
    `**Endereço:** https://bligui.github.io${url(caminho)}`,
    '',
    '**O que está errado?**',
    '',
    '',
    '**Qual é a informação certa? (se souber, cole a fonte)**',
    '',
  ].join('\n');
  const q = new URLSearchParams({ title: `Erro em: ${titulo}`, body: corpo, labels: 'erro-nos-dados' });
  return `https://github.com/${REPO}/issues/new?${q.toString()}`;
}

export async function mapaExpansoes() {
  const lista = await getCollection('expansoes');
  return new Map(lista.map((e) => [e.id, e.data]));
}

export const NOMES_VERIFICACAO: Record<string, string> = {
  confirmado: 'confirmado em 2+ fontes',
  'fonte-unica': 'fonte única',
  divergente: 'fontes divergem',
  'nao-confirmado': 'não confirmado',
};

export function formatarSimoleons(v: number | 'variavel' | undefined | null): string {
  if (v === undefined || v === null) return '';
  if (v === 'variavel') return '§ variável';
  return '§' + v.toLocaleString('pt-BR');
}

export function iniciais(nome: string): string {
  return nome
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]!.toUpperCase())
    .join('');
}

export const FAIXAS: Record<string, string> = {
  bebe: 'Bebê',
  'crianca-pequena': 'Criança pequena',
  crianca: 'Criança',
  adolescente: 'Adolescente',
  'jovem-adulto': 'Jovem adulto',
  adulto: 'Adulto',
  idoso: 'Idoso',
};
