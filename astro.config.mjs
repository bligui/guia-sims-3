// @ts-check
import { defineConfig } from 'astro/config';

// O site é publicado em https://bligui.github.io/guia-sims-3/
// Se o nome do repositório mudar, troque o "base" abaixo.
export default defineConfig({
  site: 'https://bligui.github.io',
  base: '/guia-sims-3',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
