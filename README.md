# Guia Sims 3

Guia de fã de **The Sims 3**, em português, publicado no GitHub Pages:
<https://bligui.github.io/guia-sims-3/>

> Site de fã, sem fins lucrativos. Não é afiliado à Electronic Arts nem à Maxis.

## Como rodar no computador

Precisa do [Node.js](https://nodejs.org/) 22 ou mais novo.

```bash
npm install
npm run dev      # abre em http://localhost:4321/guia-sims-3/
npm run build    # gera o site em dist/ e confere todos os dados
```

Ao enviar para a branch `main`, o GitHub Actions publica o site sozinho
(`.github/workflows/deploy.yml`). No repositório, em *Settings → Pages*, a
fonte precisa estar como **GitHub Actions**.

## Onde ficam os dados

Todo o conteúdo está em arquivos JSON dentro de `src/data/`. Não é preciso
mexer no código para corrigir uma informação.

| Arquivo | O que tem |
|---|---|
| `expansoes.json` | Lista de expansões e coleções. `minha: true` marca o que vem selecionado por padrão no filtro |
| `glossario.json` | Nomes em inglês → português. É a referência de nomes do site |
| `volta-ao-mundo/destinos.json` | Destinos, comerciante especial e dicas |
| `volta-ao-mundo/aventuras.json` | Aventuras (cadeias e etapas) |
| `volta-ao-mundo/tumbas.json` | Tumbas e passo a passo |
| `volta-ao-mundo/visto.json` | Tabela de níveis de visto |
| `colecionaveis.json` | Insetos, gemas, metais, peixes, plantas e relíquias |
| `sobrenatural/estados-de-vida.json` | Fichas de vampiro, lobisomem etc. |
| `sobrenatural/elixires.json` | Receitas de alquimia |
| `sobrenatural/quiz.json` | Perguntas do quiz |
| `profissoes/carreiras.json` | Carreiras, níveis e ramos |
| `personagens/personagens.json` | Fichas de personagens |
| `personagens/familias.json` | Famílias, árvores e mistérios |

O formato de cada arquivo está descrito em `src/content.config.ts`. Se algum
campo vier errado, o `npm run build` falha e diz qual item e qual campo.

### Campos que aparecem em quase tudo

- `nome`: nome em português. `nomeEn`: nome em inglês.
- `oficial`: `true` se o nome é o oficial do jogo em PT-BR; `false` mostra o
  selo **tradução não oficial**.
- `expansao`: lista de códigos (`base`, `VM`, `PS`, `CN`, `GE`, `PE`, `ST`,
  `SN`, `ES`, `VU`, `IP`, `NF`, `HEL`, `FL`, `OL`, `TL`, `MS`, `KP`, `DS`,
  `D789`, `MOV`, `LOJA`).
- `fontes`: lista de `{ "titulo", "url" }`.
- `verificacao`: `confirmado`, `fonte-unica`, `divergente` ou
  `nao-confirmado`. Com `divergente`, explique em `divergencia`.
- `imagem`: caminho a partir de `public/`, por exemplo
  `img/personagens/gunther-goth.webp`.

### Exemplo: corrigir uma recompensa

Em `src/data/volta-ao-mundo/aventuras.json`, ache a etapa e troque o número:

```json
"recompensa": { "visto": 15, "moedas": 25 }
```

## Como trocar ou adicionar imagens

1. Coloque o original (PNG ou JPG) em `imagens-originais/<pasta>/`, por
   exemplo `imagens-originais/personagens/gunther-goth.png`. Essa pasta não vai
   para o GitHub.
2. Rode `npm run imagens`. O WebP sai em `public/img/personagens/gunther-goth.webp`.
3. No JSON do item, preencha `"imagem": "img/personagens/gunther-goth.webp"`.

As imagens carregam sob demanda (*lazy loading*). Enquanto não há foto, o site
mostra as iniciais. Use só capturas do jogo, nunca logos ou artes
promocionais. O crédito © EA/Maxis já aparece no rodapé e no texto
alternativo.

## Visual

- Paleta: Fern Frond `#707318`, Heart Gold `#ABA415`, Rosy Pink `#FB8BA3`,
  Powder Pink `#FFB1C2`, Peach Puff `#FFD4C9`, White Lilac `#F9F8FE`.
  Fica em `src/styles/global.css`.
- Cada destino usa uma variação da paleta: Egito em dourado, China em rosa,
  França em verde. A seção Sobrenatural usa a versão noturna (grimório).
- Fontes: Fraunces, Work Sans e IBM Plex Mono, incluídas no site (funcionam
  offline).

## Fontes e créditos

Veja `docs/fontes-e-divergencias.md`. O conteúdo derivado do
[The Sims Wiki](https://sims.fandom.com/) segue a licença CC BY-SA.
