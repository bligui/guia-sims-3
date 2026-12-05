// Converte imagens para WebP e reduz o tamanho.
// Uso: coloque os originais (PNG/JPG) em imagens-originais/<pasta>/ e rode
//   npm run imagens
// O resultado vai para public/img/<pasta>/<nome>.webp (largura máx. 480px).
import { readdir, mkdir } from 'node:fs/promises';
import { join, parse } from 'node:path';
import sharp from 'sharp';

const ORIGEM = 'imagens-originais';
const DESTINO = 'public/img';
const LARGURA = 480;

async function* arquivos(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* arquivos(p);
    else if (/\.(png|jpe?g|webp|gif)$/i.test(e.name)) yield p;
  }
}

let total = 0;
try {
  for await (const arq of arquivos(ORIGEM)) {
    const rel = parse(arq.slice(ORIGEM.length + 1));
    const pasta = join(DESTINO, rel.dir);
    await mkdir(pasta, { recursive: true });
    const saida = join(pasta, `${rel.name}.webp`);
    await sharp(arq).resize({ width: LARGURA, withoutEnlargement: true }).webp({ quality: 80 }).toFile(saida);
    console.log('✓', saida);
    total++;
  }
} catch (e) {
  if (e.code === 'ENOENT') console.log(`Crie a pasta "${ORIGEM}/" com as imagens originais.`);
  else throw e;
}
console.log(`${total} imagem(ns) convertida(s).`);
