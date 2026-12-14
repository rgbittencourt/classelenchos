import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const sources = ['src/knowledge.js', 'src/core.js', 'app.js'];
const parts = await Promise.all(sources.map((path) => readFile(new URL(`../${path}`, import.meta.url), 'utf8')));
const bundle = parts.map((source) => source
  .replace(/^import .*;\s*$/gm, '')
  .replace(/^export\s+/gm, '')
  .trim()).join('\n\n');

await writeFile(new URL('../app.bundle.js', import.meta.url), `/* Gerado por scripts/build-bundle.mjs. Não editar diretamente. */\n${bundle}\n`);
console.log(`Bundle clássico criado em ${root}app.bundle.js`);
