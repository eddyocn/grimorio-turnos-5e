import { readFile } from 'node:fs/promises';
import { emitKeypressEvents } from 'node:readline';
import { restaurarBackup } from './backup.mjs';

async function lerSenha() {
  const entrada = process.stdin;
  if (!entrada.isTTY) throw Error('Use um terminal interativo.');
  process.stdout.write('Senha do administrador na data do backup: ');
  emitKeypressEvents(entrada);
  entrada.setRawMode(true);
  let senha = '';
  try {
    return await new Promise((resolve, reject) => {
      entrada.on('keypress', (texto, tecla) => {
        if (tecla.ctrl && tecla.name === 'c') reject(Error('Restauração cancelada.'));
        else if (tecla.name === 'return' || tecla.name === 'enter') resolve(senha);
        else if (tecla.name === 'backspace') senha = Array.from(senha).slice(0, -1).join('');
        else if (texto && !tecla.ctrl && !tecla.meta) senha += texto;
      });
    });
  } finally {
    entrada.pause();
    entrada.setRawMode(false);
    entrada.unref?.();
    process.stdout.write('\n');
  }
}

try {
  const [arquivo, destino] = process.argv.slice(2);
  const urlBanco = destino === '--postgres' ? process.env.GRIMORIO_DESTINO : undefined;
  if (!arquivo || !destino || (destino === '--postgres' ? !urlBanco : !destino.endsWith('.sqlite')))
    throw Error('Informe um arquivo .willow e um destino .sqlite ou --postgres com GRIMORIO_DESTINO definido.');
  const resultado = await restaurarBackup(await readFile(arquivo), await lerSenha(), { caminho: destino, urlBanco });
  console.log('Backup de %s restaurado. %d contas, %d fichas.', resultado.criado, resultado.contas, resultado.personagens);
  console.log('Ative o administrador %s e gere novos convites para os jogadores.', resultado.admin);
} catch (erro) {
  console.error(erro.message);
  process.exitCode = 1;
}
