import { protegerBackup } from './backup.mjs';
import { createServer } from 'node:http';
import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { extname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { abrirBanco, limiteSenha, normalizarUsuario, senhaValida, usuarioValido } from './contas-db.mjs';
import { campanhas } from '../public/campanhas.mjs';
import { paginaMestre, dadosLeitura, controlesConta, paginaConvite, paginaEntrar, paginaUsuarios,
  paginaRecuperar, paginaConta, paginaCodigo } from './contas-paginas.mjs';

const publico = new URL('../public/', import.meta.url);
const tokenValido = token => /^[A-Za-z0-9_-]{43}$/.test(token);
const idFicha = /^(principal|[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12})$/i;
const tipos = {
  '.css': 'text/css; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml',
};

class FalhaHttp extends Error {
  constructor(status, mensagem) { super(mensagem); this.status = status; }
}

async function lerCorpo(req, tipo, limite) {
  if (req.headers['content-type']?.split(';')[0] !== tipo) throw new FalhaHttp(415, 'Formato inválido.');
  const partes = [];
  let bytes = 0;
  for await (const parte of req.iterator({ destroyOnReturn: false })) {
    bytes += parte.length;
    if (bytes > limite) {
      req.resume();
      throw new FalhaHttp(413, 'Envio muito grande.');
    }
    partes.push(parte);
  }
  return Buffer.concat(partes).toString('utf8');
}

const lerFormulario = async req => new URLSearchParams(await lerCorpo(req, 'application/x-www-form-urlencoded', 8192));
const lerCookie = (req, nome) => (req.headers.cookie || '').split(';').map(c => c.trim())
  .find(c => c.startsWith(nome + '='))?.slice(nome.length + 1) || '';

function resposta(res, status, conteudo, tipo = 'text/html; charset=utf-8', headers = {}) {
  res.writeHead(status, {
    // A política omite caminhos e códigos de convite do Referer.
    'Content-Type': tipo, 'Cache-Control': 'private, no-store', 'Referrer-Policy': 'strict-origin',
    'X-Content-Type-Options': 'nosniff',
    'Content-Security-Policy': "default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'",
    ...headers,
  });
  res.end(conteudo);
}

const json = (res, status, dados) => resposta(res, status, JSON.stringify(dados), 'application/json; charset=utf-8');
const redirecionar = (res, destino, headers) => resposta(res, 303, '', 'text/plain; charset=utf-8', { ...headers, Location: destino });
const erroSenha = 'Use de ' + limiteSenha.minimo + ' a ' + limiteSenha.maximo + ' caracteres e confirme a mesma senha.';
const linkConvite = (origem, token) => origem + '/convite?t=' + token;

function limitarSenhas() {
  const tentativas = new Map();
  let simultaneas = 0;
  return async (chave, executar) => {
    const minuto = Math.floor(Date.now() / 60000);
    for (const [chave, registro] of tentativas) if (registro.minuto !== minuto) tentativas.delete(chave);
    const total = tentativas.get('total')?.quantidade || 0;
    const quantidade = tentativas.get(chave)?.quantidade || 0;
    if (simultaneas >= 3 || total >= 36 || quantidade >= 6) throw new FalhaHttp(429, 'Muitas tentativas. Aguarde um minuto.');
    tentativas.set(chave, { quantidade: quantidade + 1, minuto });
    tentativas.set('total', { quantidade: total + 1, minuto });
    simultaneas++;
    try { return await executar(); }
    finally { simultaneas--; }
  };
}

export async function iniciarContas({
  caminho = resolve('.grimorio-dados', 'grimorio.sqlite'), porta = 5174, endereco = '127.0.0.1',
  urlPublica, admin = 'admin', codigoAdmin, urlBanco, segredoFormulario,
} = {}) {
  const publica = urlPublica ? new URL(urlPublica) : null;
  const https = publica?.protocol === 'https:';
  if (publica && (!https || publica.pathname !== '/' || publica.search || publica.hash || publica.username || publica.password))
    throw new Error('GRIMORIO_URL deve ser a origem HTTPS do Grimório.');
  if (endereco !== '127.0.0.1' && !https) throw new Error('Configure uma origem HTTPS para aceitar conexões externas.');
  if (!usuarioValido(admin) || (codigoAdmin && !tokenValido(codigoAdmin))) throw new Error('Dados iniciais do administrador inválidos.');
  const nomeCookie = https ? '__Host-grimorio' : 'grimorio-conta';
  const nomeCookieFormulario = https ? '__Host-grimorio-formulario' : 'grimorio-formulario';
  const chaveFormulario = segredoFormulario || randomBytes(32);
  const cookie = (nome, valor, prazo, modo = 'Strict') => nome + '=' + valor + '; Max-Age=' + prazo +
    '; Path=/; HttpOnly; SameSite=' + modo + (https ? '; Secure' : '');
  const assinarFormulario = (nonce, sessao) => createHmac('sha256', chaveFormulario).update(nonce + ':' + sessao).digest('base64url');
  const banco = await abrirBanco(caminho, urlBanco);
  const limitar = limitarSenhas();
  let origem;

  async function personagens(req, res, url, conta, token) {
    if (!conta || req.headers['x-grimorio-conta'] !== conta.id) return json(res, 401, { erro: 'Entre na sua conta.' });
    if (req.method === 'GET') return json(res, 200, { personagens: await banco.listar(conta.id) });
    if (req.headers.origin && req.headers.origin !== 'null' && req.headers.origin !== origem)
      return json(res, 403, { erro: 'Abra a Mesa do Grimório para gravar esta ficha.' });
    const id = url.searchParams.get('id') || 'principal';
    if (!idFicha.test(id)) return json(res, 400, { erro: 'Identificador de ficha inválido.' });
    let dados;
    const corpo = await lerCorpo(req, 'application/json', 1_048_576);
    if ((await banco.sessao(token))?.id !== conta.id) return json(res, 401, { erro: 'Entre na sua conta.' });
    try { dados = JSON.parse(corpo); } catch { return json(res, 400, { erro: 'Ficha inválida.' }); }
    if (!dados?.ficha || typeof dados.ficha !== 'object' || Array.isArray(dados.ficha) ||
      (dados.revisao !== null && typeof dados.revisao !== 'string') || (req.method === 'POST' && dados.revisao !== null))
      return json(res, 400, { erro: 'Ficha inválida.' });
    const campanha = dados.ficha.campanha;
    if (campanha !== undefined && campanha !== '' && !campanhas.some(item => item.id === campanha))
      return json(res, 400, { erro: 'Campanha inválida.' });
    const revisao = await banco.salvar(conta.id, id, dados.revisao, dados.ficha);
    return revisao ? json(res, 200, { revisao }) : json(res, 409, { erro: 'A ficha foi alterada em outro dispositivo.' });
  }

  const server = createServer(async (req, res) => {
    const { method: metodo } = req;
    if (!['GET', 'POST', 'PUT'].includes(metodo)) return resposta(res, 405, '', 'text/plain');
    try {
      if (req.headers.host !== new URL(origem).host) return resposta(res, 421, 'Endereço inválido.', 'text/plain; charset=utf-8');
      const url = new URL(req.url, origem);
      const rota = url.pathname;
      const tipo = tipos[extname(rota)];
      if (metodo === 'GET' && tipo && /^\/[a-z0-9_.-]+$/i.test(rota)) {
        const dados = await readFile(new URL(rota.slice(1), publico)).catch(erro => {
          if (erro.code !== 'ENOENT') throw erro;
        });
        if (dados) return resposta(res, 200, dados, tipo);
      }
      if (metodo === 'GET' && rota === '/convidado') {
        const mesa = await readFile(new URL('mesa.html', publico), 'utf8');
        return resposta(res, 200, mesa.replace('<html lang="pt-BR">', '<html lang="pt-BR" data-convidado>')
          .replace('</head>', '<link rel="stylesheet" href="/contas.css"></head>')
          .replace('<!-- controles-conta -->', '<a class="button subtle" href="/entrar">Sair</a>')
          .replace('<!-- aviso-convidado -->', '<p class="aviso-convidado">Convidado · Tudo será descartado ao sair ou recarregar.</p>'));
      }
      const token = lerCookie(req, nomeCookie);
      const conta = tokenValido(token) && await banco.sessao(token);
      if (rota === '/api/ficha') return await personagens(req, res, url, conta, token);

      const nonceRecebido = lerCookie(req, nomeCookieFormulario);
      const temNonce = tokenValido(nonceRecebido);
      const nonce = temNonce ? nonceRecebido : randomBytes(32).toString('base64url');
      const sessaoDoFormulario = conta && !['/entrar', '/convite', '/recuperar'].includes(rota) ? token : '';
      const csrf = assinarFormulario(nonce, sessaoDoFormulario);
      // O valor assinado vincula o formulário ao navegador e, nas áreas privadas, à sessão autenticada.
      const pagina = (status, html) => resposta(res, status, html, undefined, temNonce ? {} : {
        'Set-Cookie': cookie(nomeCookieFormulario, nonce, 86400, 'Lax'),
      });
      const lerAlteracao = async () => {
        const form = await lerFormulario(req);
        const codigo = form.get('csrf') || '';
        if (!temNonce || !tokenValido(codigo) || !timingSafeEqual(Buffer.from(codigo), Buffer.from(csrf)) ||
          (sessaoDoFormulario && !(await banco.sessao(token))))
          throw new FalhaHttp(403, 'Esta página expirou. Abra o login ou o link de convite novamente.');
        return form;
      };

      if (rota === '/entrar') {
        if (metodo === 'GET') {
          if (conta) return redirecionar(res, '/mesa#inicio');
          const configurar = !https && convite && await banco.convite(convite) ? linkConvite(origem, convite) : null;
          return pagina(200, paginaEntrar(csrf, '', configurar));
        }
        if (metodo === 'POST') {
          const form = await lerAlteracao();
          const usuario = normalizarUsuario(form.get('usuario') || '');
          const senha = form.get('senha') || '';
          const sessao = usuarioValido(usuario) && senhaValida(senha) &&
            await limitar('login:' + usuario, () => banco.autenticar(usuario, senha));
          if (!sessao) return pagina(401, paginaEntrar(csrf, 'Usuário ou senha inválidos.'));
          await banco.sair(token);
          return redirecionar(res, '/mesa#inicio', { 'Set-Cookie': cookie(nomeCookie, sessao.token, sessao.prazoSessao) });
        }
      }

      if (rota === '/conta' && metodo !== 'PUT') {
        if (!conta) return redirecionar(res, '/entrar');
        if (metodo === 'GET') return pagina(200, paginaConta(conta, csrf));
        const form = await lerAlteracao();
        const senha = form.get('senha') || '';
        const codigo = senhaValida(senha) && await limitar('login:' + conta.usuario,
          () => banco.renovarCodigo(conta.usuario, senha, token));
        if (!codigo) return pagina(401, paginaConta(conta, csrf, 'Confira sua senha atual.'));
        return pagina(200, paginaCodigo(conta.usuario, codigo, false));
      }

      if (rota === '/recuperar' && metodo !== 'PUT') {
        if (metodo === 'GET') return pagina(200, paginaRecuperar(csrf));
        const form = await lerAlteracao();
        const usuario = normalizarUsuario(form.get('usuario') || '');
        const codigo = form.get('codigo') || '';
        const senha = form.get('senha') || '';
        if (!senhaValida(senha) || senha !== form.get('confirmacao'))
          return pagina(400, paginaRecuperar(csrf, erroSenha));
        const novo = usuarioValido(usuario) && codigo && await limitar('recuperacao:' + usuario,
          () => banco.recuperar(usuario, codigo, senha));
        if (!novo) return pagina(400, paginaRecuperar(csrf, 'Usuário ou código de recuperação inválido.'));
        return pagina(200, paginaCodigo(usuario, novo, true));
      }

      if (rota === '/convite' && metodo !== 'PUT') {
        const form = metodo === 'POST' ? await lerAlteracao() : null;
        const codigo = (form ? form.get('token') : url.searchParams.get('t')) || '';
        const destino = tokenValido(codigo) && await banco.convite(codigo);
        if (!destino) return resposta(res, 410, paginaConvite());
        if (!form) return pagina(200, paginaConvite(destino, codigo, csrf));
        const senha = form.get('senha') || '';
        if (!senhaValida(senha) || senha !== form.get('confirmacao'))
          return pagina(400, paginaConvite(destino, codigo, csrf, erroSenha));
        const novo = await limitar('convite:' + destino.id, () => banco.ativar(codigo, senha));
        return novo ? pagina(200, paginaCodigo(destino.usuario, novo, true)) : resposta(res, 410, paginaConvite());
      }

      if (rota === '/sair' && metodo === 'POST') {
        await lerAlteracao();
        await banco.sair(token);
        return redirecionar(res, '/entrar', { 'Set-Cookie': cookie(nomeCookie, '', 0) });
      }

      if (rota === '/usuarios' && metodo !== 'PUT') {
        if (!conta) return redirecionar(res, '/entrar');
        if (!conta.admin) throw new FalhaHttp(403, 'Acesso reservado ao administrador.');
        const usuarios = async (status, erro, link) => pagina(status,
          paginaUsuarios(await banco.usuarios(), csrf, erro, link, await banco.mestres(), url.searchParams.has('salvo')));
        if (metodo === 'GET') return await usuarios(200);
        const form = await lerAlteracao();
        const acao = form.get('acao');
        if (acao === 'backup') {
          const senha = form.get('senha') || '';
          const arquivo = senhaValida(senha) && await limitar('login:' + conta.usuario, async () => {
            const linhas = await banco.dadosBackup(conta.usuario, senha, token);
            return linhas && protegerBackup(linhas, senha);
          });
          if (!arquivo) return await usuarios(403, 'Confirme a senha atual do administrador para baixar o backup.');
          const data = new Date().toISOString().slice(0, 19).replaceAll(':', '-');
          return resposta(res, 200, arquivo, 'application/octet-stream', {
            'Content-Disposition': 'attachment; filename="grimorio-' + data + 'Z.willow"',
          });
        }
        if (acao === 'mestre') {
          const campanha = form.get('campanha');
          const mestre = form.get('mestre');
          if (!campanhas.some(item => item.id === campanha) || mestre === null ||
              !await banco.definirMestre(campanha, mestre)) return await usuarios(400, 'Confira a campanha e a conta.');
          return redirecionar(res, '/usuarios?salvo=1#mestres');
        }
        const usuario = normalizarUsuario(form.get('usuario') || '');
        if (!usuarioValido(usuario)) return await usuarios(400, 'Escolha um usuário válido.');
        if (acao !== 'criar' && acao !== 'redefinir') throw new FalhaHttp(400, 'Operação inválida.');
        const codigo = acao === 'criar' ? await banco.criarUsuario(usuario) : await banco.redefinir(usuario);
        if (!codigo) return await usuarios(409, acao === 'criar' ? 'Este usuário já existe.' : 'Usuário indisponível.');
        return await usuarios(200, '', linkConvite(origem, codigo));
      }

      if (metodo === 'GET' && rota === '/') return redirecionar(res, conta ? '/mesa#inicio' : '/entrar');
      if (rota === '/mestre' && metodo !== 'GET') throw new FalhaHttp(405, 'Apenas leitura.');
      if (metodo === 'GET' && ['/mesa', '/mesa.html', '/mestre'].includes(rota)) {
        if (!conta) return redirecionar(res, '/entrar');
        let leitura;
        if (rota === '/mestre') {
          if (!conta.admin && !conta.mestre) throw new FalhaHttp(403, 'Acesso reservado aos mestres e ao administrador.');
          const campanhaAdmin = conta.admin ? (url.searchParams.get('campanha') ?? campanhas[0].id) : null;
          if (conta.admin && !campanhas.some(c => c.id === campanhaAdmin)) throw new FalhaHttp(400, 'Campanha inválida.');
          const id = url.searchParams.get('id');
          if (!id) return pagina(200, paginaMestre(await banco.mesa(conta.id, campanhaAdmin), campanhaAdmin));
          leitura = await banco.consultarFicha(conta.id, url.searchParams.get('dono'), id, campanhaAdmin);
          if (leitura && campanhaAdmin) leitura.campanhaAdmin = campanhaAdmin;
          if (!leitura) throw new FalhaHttp(404, 'Ficha indisponível.');
        }
        const paginaMesa = await readFile(new URL('mesa.html', publico), 'utf8');
        return pagina(200, paginaMesa.replace('<html lang="pt-BR">', '<html lang="pt-BR" data-conta-grimorio="' + conta.id + '">')
          .replace('</head>', '<link rel="stylesheet" href="/contas.css"></head>')
          .replace('<!-- acesso-mestre -->', conta.admin || conta.mestre ? '<a href="/mestre"><span data-icon="spark"></span>' + (conta.admin ? 'Campanhas' : 'Área do Mestre') + '</a>' : '')
          .replace('<!-- controles-conta -->', () => controlesConta(conta, csrf))
          .replace('<!-- leitura-mestre -->', () => leitura ? dadosLeitura(leitura) : ''));
      }
      throw new FalhaHttp(404, 'Página indisponível.');
    } catch (erro) {
      if (!(erro instanceof FalhaHttp)) {
        console.error('Falha ao atender requisição do Grimório.', erro.code || erro.name);
        if (!res.headersSent) return json(res, 500, { erro: 'Falha ao atender a requisição.' });
        return res.destroy();
      }
      if (req.url?.startsWith('/api/')) return json(res, erro.status, { erro: erro.message });
      return resposta(res, erro.status, erro.message, 'text/plain; charset=utf-8');
    }
  });

  // Um serviço público recebe o código inicial por variável secreta. No PC, o terminal mostra o convite.
  let convite;
  try {
    convite = await banco.prepararAdmin(admin, codigoAdmin);
    if (convite && https && !codigoAdmin) throw new Error('Configure GRIMORIO_CODIGO_ADMIN antes do primeiro acesso.');
    await new Promise((aceitar, rejeitar) => {
      server.once('error', rejeitar);
      server.listen(porta, endereco, () => { server.off('error', rejeitar); aceitar(); });
    });
  } catch (erro) {
    await banco.fechar();
    throw erro;
  }
  origem = publica?.origin || 'http://127.0.0.1:' + server.address().port;
  return { origem, conviteAdmin: convite ? linkConvite(origem, convite) : null, fechar: async () => {
    await new Promise((aceitar, rejeitar) => server.close(erro => erro ? rejeitar(erro) : aceitar()));
    await banco.fechar();
  } };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const urlPublica = process.env.GRIMORIO_URL || process.env.RENDER_EXTERNAL_URL;
  if (process.env.RENDER && (!urlPublica || !process.env.DATABASE_URL))
    throw new Error('Configure DATABASE_URL e a origem HTTPS do Render antes de iniciar.');
  const app = await iniciarContas({
    urlBanco: process.env.DATABASE_URL, segredoFormulario: process.env.GRIMORIO_CHAVE_FORMULARIO,
    caminho: process.env.GRIMORIO_DB, porta: Number(process.env.PORT || 5174),
    endereco: urlPublica ? '0.0.0.0' : '127.0.0.1', urlPublica, codigoAdmin: process.env.GRIMORIO_CODIGO_ADMIN,
  });
  console.log('Grimório com contas em ' + app.origem);
}
