import { createHash } from 'node:crypto';
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';

const destino = new URL('../dist/client/', import.meta.url);
const nomes = (await readdir(destino)).filter(nome => nome.endsWith('.mjs')).sort();
const arquivos = await Promise.all(nomes.map(async nome => ({
  nome,
  conteudo: await readFile(new URL(nome, destino)),
})));
const hash = createHash('sha256');
for (const { nome, conteudo } of arquivos) {
  hash.update(nome).update('\0').update(conteudo).update('\0');
}

// Os imports relativos sempre apontam para o conjunto do mesmo build.
const pasta = `mesa-modulos/${hash.digest('hex').slice(0, 16)}/`;
const pagina = new URL('mesa.html', destino);
const html = await readFile(pagina, 'utf8');
const entrada = 'src="./mesa.mjs"';
if (!nomes.includes('mesa.mjs') || !html.includes(entrada)) {
  throw new Error('O build não contém o módulo inicial da mesa.');
}

await mkdir(new URL(pasta, destino), { recursive: true });
await Promise.all(arquivos.map(({ nome, conteudo }) => writeFile(new URL(pasta + nome, destino), conteudo)));
await writeFile(pagina, html.replace(entrada, `src="./${pasta}mesa.mjs"`));
