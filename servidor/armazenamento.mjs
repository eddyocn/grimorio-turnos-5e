import { DatabaseSync } from 'node:sqlite';
import { mkdir } from 'node:fs/promises';
import { dirname } from 'node:path';

async function abrirSQLite(caminho) {
  if (caminho !== ':memory:') await mkdir(dirname(caminho), { recursive: true });
  const db = new DatabaseSync(caminho);
  db.exec('PRAGMA foreign_keys = ON; PRAGMA journal_mode = WAL; PRAGMA busy_timeout = 5000;');
  return {
    esquema(sql) {
      db.exec(sql);
      const contas = db.prepare('PRAGMA table_info(contas)').all();
      if (!contas.some(coluna => coluna.name === 'recuperacao')) {
        db.exec('ALTER TABLE contas ADD COLUMN recuperacao TEXT');
      }
      const colunas = db.prepare('PRAGMA table_info(personagens)').all();
      if (!colunas.some(coluna => coluna.name === 'campanha')) {
        db.exec('ALTER TABLE personagens ADD COLUMN campanha TEXT');
      }
    },
    consultar(sql, ...valores) { return db.prepare(sql).all(...valores); },
    // O SQLite precisa concluir toda a transação antes de devolver o controle ao servidor.
    trocarSenha(sql, valores) {
      db.exec('BEGIN IMMEDIATE');
      try {
        const conta = db.prepare(sql).get(...valores);
        if (conta) db.prepare('DELETE FROM sessoes WHERE dono = ?').run(conta.id);
        db.exec('COMMIT');
        return Boolean(conta);
      } catch (erro) {
        db.exec('ROLLBACK');
        throw erro;
      }
    },
    restaurar(comandos) {
      db.exec('BEGIN IMMEDIATE');
      try {
        if (db.prepare('SELECT 1 FROM contas LIMIT 1').get()) throw Error('O banco de destino precisa estar vazio.');
        for (const [sql, ...valores] of comandos) db.prepare(sql).run(...valores);
        db.exec('COMMIT');
      } catch (erro) {
        db.exec('ROLLBACK');
        throw erro;
      }
    },
    ordem: 'rowid',
    fechar() { db.close(); },
  };
}

async function abrirPostgres(url) {
  const { Pool } = await import('pg');
  const conexao = new URL(url);
  if (!['postgres:', 'postgresql:'].includes(conexao.protocol)) throw new Error('DATABASE_URL inválida.');
  if (!['localhost', '127.0.0.1', '[::1]'].includes(conexao.hostname)) {
    conexao.searchParams.set('sslmode', 'verify-full');
  }
  const pool = new Pool({ connectionString: conexao.href, max: 5, connectionTimeoutMillis: 12000 });
  pool.on('error', erro => console.error('Conexão encerrada pelo Postgres.', erro.code));
  const consultar = async (sql, ...valores) => {
    let indice = 0;
    const consulta = sql.replaceAll('?', () => '$' + ++indice);
    const resultado = await pool.query(consulta, valores);
    return resultado.rows;
  };
  return {
    esquema: sql => pool.query(sql + 'ALTER TABLE contas ADD COLUMN IF NOT EXISTS recuperacao TEXT;'),
    consultar,
    async trocarSenha(sql, valores) {
      const [conta] = await consultar(`WITH alterada AS (${sql}), encerradas AS (
        DELETE FROM sessoes WHERE dono IN (SELECT id FROM alterada)
      ) SELECT id FROM alterada`, ...valores);
      return Boolean(conta);
    },
    async restaurar(comandos) {
      const cliente = await pool.connect();
      try {
        await cliente.query('BEGIN');
        await cliente.query('LOCK TABLE contas IN ACCESS EXCLUSIVE MODE');
        if ((await cliente.query('SELECT 1 FROM contas LIMIT 1')).rowCount) throw Error('O banco de destino precisa estar vazio.');
        for (const [sql, ...valores] of comandos) {
          let i = 0;
          await cliente.query(sql.replaceAll('?', () => '$' + ++i), valores);
        }
        await cliente.query('COMMIT');
      } catch (erro) {
        await cliente.query('ROLLBACK');
        throw erro;
      } finally {
        cliente.release();
      }
    },
    ordem: 'criado, id',
    fechar: () => pool.end(),
  };
}

export async function conectar(caminho, urlBanco) {
  const db = urlBanco ? await abrirPostgres(urlBanco) : await abrirSQLite(caminho);
  try {
    await db.esquema(`
      CREATE TABLE IF NOT EXISTS contas (
        id TEXT PRIMARY KEY, usuario TEXT NOT NULL UNIQUE, admin INTEGER NOT NULL DEFAULT 0,
        senha TEXT, convite TEXT UNIQUE, vence_convite INTEGER, recuperacao TEXT
      );
      CREATE UNIQUE INDEX IF NOT EXISTS administrador_unico ON contas(admin) WHERE admin = 1;
      CREATE TABLE IF NOT EXISTS sessoes (
        token TEXT PRIMARY KEY, dono TEXT NOT NULL REFERENCES contas(id) ON DELETE CASCADE,
        vence INTEGER NOT NULL
      );
      CREATE INDEX IF NOT EXISTS sessoes_por_conta ON sessoes(dono);
      CREATE TABLE IF NOT EXISTS personagens (
        dono TEXT NOT NULL REFERENCES contas(id) ON DELETE CASCADE, id TEXT NOT NULL,
        revisao TEXT NOT NULL, dados TEXT NOT NULL, campanha TEXT,
        criado TIMESTAMP DEFAULT CURRENT_TIMESTAMP, PRIMARY KEY(dono, id)
      );
      CREATE TABLE IF NOT EXISTS mestres (
        campanha TEXT PRIMARY KEY, conta TEXT NOT NULL REFERENCES contas(id) ON DELETE CASCADE
      );
    `);
    return db;
  } catch (erro) {
    await db.fechar();
    throw erro;
  }
}
