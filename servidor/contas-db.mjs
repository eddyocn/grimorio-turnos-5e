import { createHash, randomBytes, randomUUID, scrypt, timingSafeEqual } from 'node:crypto';
import { conectar } from './armazenamento.mjs';
import { promisify } from 'node:util';

const derivar = promisify(scrypt);
const hash = valor => createHash('sha256').update(valor).digest('hex');
const segredo = () => randomBytes(32).toString('base64url');
const prazoSessao = 60 * 60 * 24 * 30;
const semana = 60 * 60 * 24 * 7;
const agora = () => Math.floor(Date.now() / 1000);
const parametrosSenha = { N: 32768, r: 8, p: 3, maxmem: 64 * 1024 * 1024 };
export const normalizarUsuario = nome => nome.trim().toLowerCase();
export const usuarioValido = nome => /^[a-z0-9][a-z0-9_.-]{2,31}$/.test(nome);
export const limiteSenha = { minimo: 6, maximo: 128 };
export const senhaValida = senha => senha.length >= limiteSenha.minimo && senha.length <= limiteSenha.maximo;

function novoCodigo() {
  return randomBytes(16).toString('hex').toUpperCase().match(/.{4}/g).join('-');
}

function hashCodigo(codigo) {
  return hash(codigo.replace(/[-\s]/g, '').toUpperCase());
}

export async function abrirBanco(caminho, urlBanco) {
  const db = await conectar(caminho, urlBanco);
  const um = async (...args) => (await db.consultar(...args))[0];

  function campanhasPermitidas(conta, campanhaAdmin) {
    return campanhaAdmin
      ? { sql: 'SELECT CAST(? AS TEXT) AS campanha FROM contas WHERE id = ? AND admin = 1', parametros: [campanhaAdmin, conta] }
      : { sql: 'SELECT campanha FROM mestres WHERE conta = ?', parametros: [conta] };
  }

  async function verificarSenha(usuario, senha) {
    const conta = await um('SELECT id, senha FROM contas WHERE usuario = ?', usuario);
    const [sal, esperada] = conta?.senha?.split(':') ?? ['0'.repeat(32), '0'.repeat(128)];
    const chave = await derivar(senha, sal, 64, parametrosSenha);
    if (!timingSafeEqual(chave, Buffer.from(esperada, 'hex')) || !conta?.senha) return null;
    return conta;
  }

  async function definirSenha(senha, condicao, ...valores) {
    const sal = randomBytes(16).toString('hex');
    const chave = await derivar(senha, sal, 64, parametrosSenha);
    const codigo = novoCodigo();
    const alterou = await db.trocarSenha(`UPDATE contas SET senha = ?, recuperacao = ?, convite = NULL, vence_convite = NULL
      WHERE ${condicao} RETURNING id`, [sal + ':' + chave.toString('hex'), hashCodigo(codigo), ...valores]);
    return alterou ? codigo : null;
  }

  return {
    fechar: db.fechar,
    async prepararAdmin(usuario, codigo = segredo()) {
      const registro = await um(`INSERT INTO contas (id, usuario, admin, convite, vence_convite)
        VALUES (?, ?, 1, ?, ?) ON CONFLICT(admin) WHERE admin = 1 DO UPDATE
        SET convite = excluded.convite, vence_convite = excluded.vence_convite
        WHERE contas.senha IS NULL RETURNING id`, randomUUID(), usuario, hash(codigo), agora() + semana);
      return registro ? codigo : null;
    },
    async dadosBackup(usuario, senha, token) {
      const conta = await verificarSenha(usuario, senha);
      if (!conta) return null;
      // Uma só consulta mantém contas, vínculos e fichas no mesmo instante lógico.
      const linhas = await db.consultar(`WITH autorizado AS (
        SELECT 1 FROM contas c JOIN sessoes s ON c.id = s.dono
        WHERE c.id = ? AND c.admin = 1 AND c.senha = ? AND s.token = ? AND s.vence > ?
      )
      SELECT 'conta' AS tipo, id, usuario AS nome, CAST(admin AS TEXT) AS valor,
        CAST(NULL AS TEXT) AS revisao, CAST(NULL AS TEXT) AS campanha FROM contas, autorizado
      UNION ALL SELECT 'mestre', campanha, conta, NULL, NULL, NULL FROM mestres, autorizado
      UNION ALL SELECT 'ficha', id, dono, dados, revisao, campanha FROM personagens, autorizado`,
        conta.id, conta.senha, hash(token), agora());
      return linhas.length ? linhas : null;
    },
    usuarios() {
      return db.consultar('SELECT id, usuario, admin, senha IS NOT NULL AS ativo FROM contas ORDER BY usuario');
    },
    mestres() {
      return db.consultar('SELECT campanha, conta FROM mestres');
    },
    async definirMestre(campanha, conta) {
      if (!conta) {
        await db.consultar('DELETE FROM mestres WHERE campanha = ?', campanha);
        return true;
      }
      return Boolean(await um(`INSERT INTO mestres (campanha, conta)
        SELECT ?, id FROM contas WHERE id = ?
        ON CONFLICT(campanha) DO UPDATE SET conta = excluded.conta RETURNING conta`, campanha, conta));
    },
    async criarUsuario(usuario) {
      const token = segredo();
      const conta = await um(`INSERT INTO contas (id, usuario, convite, vence_convite)
        VALUES (?, ?, ?, ?) ON CONFLICT(usuario) DO NOTHING RETURNING id`,
        randomUUID(), usuario, hash(token), agora() + semana);
      return conta ? token : null;
    },
    async redefinir(usuario) {
      const token = segredo();
      const conta = await um('UPDATE contas SET convite = ?, vence_convite = ? WHERE usuario = ? AND admin = 0 RETURNING id',
        hash(token), agora() + semana, usuario);
      return conta ? token : null;
    },
    convite(token) {
      return um('SELECT id, usuario FROM contas WHERE convite = ? AND vence_convite > ?', hash(token), agora());
    },
    ativar(token, senha) {
      return definirSenha(senha, 'convite = ? AND vence_convite > ?', hash(token), agora());
    },
    recuperar(usuario, codigo, senha) {
      return definirSenha(senha, 'usuario = ? AND recuperacao = ?', usuario, hashCodigo(codigo));
    },
    async renovarCodigo(usuario, senha, token) {
      const conta = await verificarSenha(usuario, senha);
      if (!conta) return null;
      const codigo = novoCodigo();
      const alterou = await um(`UPDATE contas SET recuperacao = ? WHERE id = ? AND senha = ?
        AND EXISTS (SELECT 1 FROM sessoes WHERE dono = contas.id AND token = ? AND vence > ?) RETURNING id`,
        hashCodigo(codigo), conta.id, conta.senha, hash(token), agora());
      return alterou ? codigo : null;
    },
    async autenticar(usuario, senha) {
      const conta = await verificarSenha(usuario, senha);
      if (!conta) return null;
      const token = segredo();
      await db.consultar('DELETE FROM sessoes WHERE vence <= ?', agora());
      // Confere a senha novamente depois da derivação assíncrona.
      const sessao = await um(`INSERT INTO sessoes (token, dono, vence)
        SELECT ?, id, ? FROM contas WHERE id = ? AND senha = ? RETURNING dono`,
        hash(token), agora() + prazoSessao, conta.id, conta.senha);
      return sessao ? { token, prazoSessao } : null;
    },
    sessao(token) {
      return token && um(`SELECT contas.id, usuario, admin, recuperacao IS NOT NULL AS "temCodigo",
        EXISTS (SELECT 1 FROM mestres WHERE conta = contas.id) AS mestre
        FROM sessoes JOIN contas ON contas.id = dono WHERE token = ? AND vence > ?`, hash(token), agora());
    },
    sair(token) { if (token) return db.consultar('DELETE FROM sessoes WHERE token = ?', hash(token)); },
    async listar(dono) {
      const itens = await db.consultar('SELECT id, revisao, dados FROM personagens WHERE dono = ? ORDER BY ' + db.ordem, dono);
      return itens.map(({ id, revisao, dados }) => ({ id, revisao, ficha: JSON.parse(dados) }));
    },
    async mesa(mestre, campanhaAdmin) {
      const acesso = campanhasPermitidas(mestre, campanhaAdmin);
      const itens = await db.consultar(`SELECT m.campanha, p.dono, p.id, c.usuario, p.dados
        FROM (${acesso.sql}) m LEFT JOIN personagens p ON p.campanha = m.campanha
        LEFT JOIN contas c ON c.id = p.dono ORDER BY c.usuario, p.id`, ...acesso.parametros);
      return itens.map(({ dados, ...item }) => {
        if (!dados) return item;
        const { nome, pv, pvMax } = JSON.parse(dados);
        return { ...item, nome, pv, pvMax };
      });
    },
    async consultarFicha(mestre, dono, id, campanhaAdmin) {
      const acesso = campanhasPermitidas(mestre, campanhaAdmin);
      const item = await um(`SELECT p.dados, c.usuario FROM personagens p
        JOIN (${acesso.sql}) m ON m.campanha = p.campanha JOIN contas c ON c.id = p.dono
        WHERE p.dono = ? AND p.id = ?`, ...acesso.parametros, dono, id);
      if (!item) return null;
      const ficha = JSON.parse(item.dados);
      delete ficha.diario;
      return { ficha, usuario: item.usuario };
    },
    async salvar(dono, id, revisao, ficha) {
      const nova = randomUUID();
      const dados = JSON.stringify(ficha);
      const campanha = ficha.campanha || null;
      if (revisao === null) {
        const inseriu = await um(`INSERT INTO personagens (dono, id, revisao, dados, campanha)
          VALUES (?, ?, ?, ?, ?) ON CONFLICT(dono, id) DO NOTHING RETURNING revisao`,
          dono, id, nova, dados, campanha);
        if (inseriu) return nova;
        return (await um('SELECT revisao FROM personagens WHERE dono = ? AND id = ? AND dados = ?', dono, id, dados))?.revisao;
      }
      const alterou = await um(`UPDATE personagens SET dados = ?, campanha = ?, revisao = ?
        WHERE dono = ? AND id = ? AND revisao = ? RETURNING revisao`, dados, campanha, nova, dono, id, revisao);
      return alterou ? nova : null;
    },
  };
}
