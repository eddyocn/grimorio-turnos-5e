import { createCipheriv, createDecipheriv, randomBytes, scrypt } from 'node:crypto';
import { promisify } from 'node:util';
import { conectar } from './armazenamento.mjs';

const cabecalho = Buffer.from('WILLOW-1\n');
const derivar = promisify(scrypt);
const chave = (senha, sal) => derivar(senha, sal, 32, { N: 65536, r: 8, p: 2, maxmem: 96 * 1024 * 1024 });

export async function protegerBackup(linhas, senha) {
  const sal = randomBytes(16);
  const iv = randomBytes(12);
  const cifra = createCipheriv('aes-256-gcm', await chave(senha, sal), iv);
  cifra.setAAD(cabecalho);
  const dados = JSON.stringify({ criado: new Date().toISOString(), linhas });
  return Buffer.concat([cabecalho, sal, iv, cifra.update(dados, 'utf8'), cifra.final(), cifra.getAuthTag()]);
}

export async function abrirBackup(arquivo, senha) {
  const i = cabecalho.length;
  if (arquivo.length <= i + 44 || !arquivo.subarray(0, i).equals(cabecalho)) throw Error('Formato de backup inválido.');
  const sal = arquivo.subarray(i, i + 16);
  const iv = arquivo.subarray(i + 16, i + 28);
  const cifra = createDecipheriv('aes-256-gcm', await chave(senha, sal), iv);
  cifra.setAAD(cabecalho);
  cifra.setAuthTag(arquivo.subarray(-16));
  let texto;
  try {
    texto = Buffer.concat([cifra.update(arquivo.subarray(i + 28, -16)), cifra.final()]).toString('utf8');
  } catch {
    throw Error('Senha incorreta ou backup danificado.');
  }
  return JSON.parse(texto);
}

export async function restaurarBackup(arquivo, senha, { caminho, urlBanco }) {
  const { linhas, criado } = await abrirBackup(arquivo, senha);
  const contas = linhas.filter(l => l.tipo === 'conta');
  const personagens = linhas.filter(l => l.tipo === 'ficha');
  const mestres = linhas.filter(l => l.tipo === 'mestre');
  const admins = contas.filter(l => l.valor === '1');
  if (admins.length !== 1 || contas.length + personagens.length + mestres.length !== linhas.length)
    throw Error('Estrutura do backup inválida.');
  const db = await conectar(caminho, urlBanco);
  try {
    await db.restaurar([
      ...contas.map(l => ['INSERT INTO contas (id,usuario,admin) VALUES (?,?,?)', l.id, l.nome, Number(l.valor)]),
      ...mestres.map(l => ['INSERT INTO mestres (campanha,conta) VALUES (?,?)', l.id, l.nome]),
      ...personagens.map(l => ['INSERT INTO personagens (dono,id,revisao,dados,campanha) VALUES (?,?,?,?,?)',
        l.nome, l.id, l.revisao, l.valor, l.campanha]),
    ]);
    return { criado, admin: admins[0].nome, contas: contas.length, personagens: personagens.length };
  } finally {
    await db.fechar();
  }
}
