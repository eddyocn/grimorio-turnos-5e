import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { iniciarContas } from '../servidor/contas.mjs';

test('convites, login, fichas privadas e redefinição pela área de usuários', async t => {
  const pasta = await mkdtemp(join(tmpdir(), 'grimorio-contas-'));
  const caminho = join(pasta, 'teste.sqlite');
  let app = await iniciarContas({ caminho, porta: 0 });
  t.after(async () => {
    await app?.fechar();
    await rm(pasta, { recursive: true, force: true });
  });
  const pedir = (rota, options = {}) => fetch(new URL(rota, app.origem), { redirect: 'manual', ...options });
  const enviarFormulario = (rota, campos, cookie, origem) => pedir(rota, {
    method: 'POST', headers: { cookie, ...(origem ? { origin: origem } : {}), 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams(campos),
  });
  const obterFormulario = async (rota, cookie = '') => {
    const resp = await pedir(rota, { headers: { cookie } });
    const csrf = (await resp.text()).match(/name="csrf" value="([^"]+)"/)?.[1];
    const formulario = resp.headers.get('set-cookie')?.split(';')[0];
    return { csrf, cookie: [cookie, formulario].filter(Boolean).join('; ') };
  };
  const postar = async (rota, campos, cookie = '', origem = null) => {
    const endereco = rota === '/convite' ? '/convite?t=' + campos.token : rota === '/sair' ? '/mesa' : rota;
    const form = await obterFormulario(endereco, cookie);
    return enviarFormulario(rota, { ...campos, csrf: form.csrf || '' }, form.cookie, origem);
  };
  const definir = (link, senha, origem = null) => postar('/convite', {
    token: new URL(link).searchParams.get('t'), senha, confirmacao: senha,
  }, '', origem);
  const entrar = async (usuario, senha, origem = null) => {
    const resp = await postar('/entrar', { usuario, senha }, '', origem);
    assert.equal(resp.status, 303);
    assert.match(resp.headers.get('set-cookie'), /HttpOnly; SameSite=Strict/);
    const cookie = resp.headers.get('set-cookie').split(';')[0];
    const html = await (await pedir('/mesa', { headers: { cookie } })).text();
    const conta = html.match(/data-conta-grimorio="([^"]+)"/)?.[1];
    assert.ok(conta);
    return { cookie, headers: { cookie, 'x-grimorio-conta': conta }, html };
  };
  const convidar = async (admin, usuario, acao = 'criar') => {
    const resp = await postar('/usuarios', { usuario, acao }, admin.cookie);
    assert.equal(resp.status, 200);
    return (await resp.text()).match(/value="(http:[^"]+\/convite\?t=[^"]+)"/)?.[1];
  };
  const criarFicha = (sessao, id, ficha, revisao = null, method = 'POST') => pedir('/api/ficha?id=' + id, {
    method, headers: { ...sessao.headers, origin: app.origem, 'content-type': 'application/json' },
    body: JSON.stringify({ ficha, revisao }),
  });
  const lista = async sessao => (await (await pedir('/api/ficha?lista=1', { headers: sessao.headers })).json()).personagens;

  assert.equal((await pedir('/mesa.html')).headers.get('location'), '/entrar');
  assert.equal((await pedir('/api/ficha')).status, 401);
  assert.equal((await pedir('/servidor/contas.mjs')).status, 404);
  const login = await pedir('/entrar');
  assert.equal(login.headers.get('referrer-policy'), 'strict-origin');
  const paginaLogin = await login.text();
  assert.match(paginaLogin, /<title>Entrar · Grimório do Willow<\/title>/);
  assert.match(paginaLogin, /class="brand willow-brand"/);
  for (const rota of ['/willow-emblema.webp', '/willow-ceu-na-agua.webp']) {
    const asset = await pedir(rota);
    assert.equal(asset.status, 200);
    assert.equal(asset.headers.get('content-type'), 'image/webp');
    assert.equal(Buffer.from(await asset.arrayBuffer()).toString('ascii', 8, 12), 'WEBP');
  }
  const primeiroAcesso = await pedir(app.conviteAdmin);
  assert.equal(primeiroAcesso.status, 200);
  assert.equal(primeiroAcesso.headers.get('referrer-policy'), 'strict-origin');
  const paginaConvite = await primeiroAcesso.text();
  assert.match(paginaConvite, /<form method="post" action="\/convite"/);
  assert.match(paginaConvite, /minlength="6"/);
  assert.equal((await enviarFormulario('/convite', {}, '', 'null')).status, 403);
  assert.equal((await enviarFormulario('/entrar', {}, '', 'https://outro.example')).status, 403);
  const conviteAdmin = await obterFormulario(app.conviteAdmin);
  const outroNavegador = await obterFormulario(app.conviteAdmin);
  const camposAdmin = { csrf: conviteAdmin.csrf, token: new URL(app.conviteAdmin).searchParams.get('t'),
    senha: 'senha-admin-de-teste', confirmacao: 'senha-admin-de-teste' };
  assert.equal((await enviarFormulario('/convite', camposAdmin, outroNavegador.cookie, 'null')).status, 403);
  assert.equal((await enviarFormulario('/convite', { ...camposAdmin, csrf: '' }, conviteAdmin.cookie, 'https://outro.example')).status, 403);
  assert.equal((await enviarFormulario('/convite', camposAdmin, conviteAdmin.cookie, 'null')).status, 303);
  assert.equal((await pedir(app.conviteAdmin)).status, 410);
  const admin = await entrar('admin', 'senha-admin-de-teste', 'null');
  assert.match(admin.html, /href="\/usuarios"/);
  assert.match(admin.html, /<title>Grimório do Willow<\/title>/);
  assert.match(admin.html, /<img src="\.\/willow-ceu-na-agua\.webp"/);

  const conviteA = await convidar(admin, 'jogador-a');
  const descartado = await convidar(admin, 'jogador-b');
  const conviteB = await convidar(admin, 'jogador-b', 'redefinir');
  assert.equal((await pedir(descartado)).status, 410);
  assert.equal((await definir(conviteA, 'curta')).status, 400);
  assert.equal((await definir(conviteA, 'lua246')).status, 303);
  assert.equal((await definir(conviteB, 'senha-jogador-b')).status, 303);
  const a = await entrar('jogador-a', 'lua246');
  const b = await entrar('jogador-b', 'senha-jogador-b');
  assert.doesNotMatch(a.html, /href="\/usuarios"/);
  assert.equal((await pedir('/usuarios', { headers: b.headers })).status, 403);
  assert.equal((await postar('/usuarios', { usuario: 'intruso', acao: 'criar' }, b.cookie)).status, 403);

  const id = randomUUID();
  const ficha = { nome: 'Paladino de A', inventario: { moedas: { po: 12 } }, diario: [{ titulo: 'Sessão 1' }] };
  const { revisao } = await (await criarFicha(a, id, ficha)).json();
  assert.equal((await criarFicha(a, id, ficha)).status, 200);
  assert.deepEqual(await lista(a), [{ id, revisao, ficha }]);
  assert.deepEqual(await lista(b), []);
  assert.deepEqual(await lista(admin), []);
  assert.equal((await criarFicha(b, id, { nome: 'Intruso' }, revisao, 'PUT')).status, 409);
  assert.equal((await criarFicha(a, id, { nome: 'Obsoleto' }, randomUUID(), 'PUT')).status, 409);
  const outraAba = { headers: { ...a.headers, cookie: b.cookie } };
  assert.equal((await pedir('/api/ficha', outraAba)).status, 401);
  const formularioAdmin = await obterFormulario('/usuarios', admin.cookie);
  const cookieForm = formularioAdmin.cookie.split('; ')[1];
  assert.equal((await enviarFormulario('/sair', { csrf: formularioAdmin.csrf }, a.cookie + '; ' + cookieForm)).status, 403);
  assert.deepEqual(await lista(await entrar('jogador-a', 'lua246')), [{ id, revisao, ficha }]);

  await t.test('mestres consultam apenas a própria campanha e o diário fica privado', async () => {
    const vincular = (campanha, conta) => postar('/usuarios', { acao: 'mestre', campanha,
      mestre: conta?.headers['x-grimorio-conta'] || '' }, admin.cookie);
    const consultar = (conta, rota = '/mestre') => pedir(rota, { headers: conta.headers });
    const john = b;
    const convite = await convidar(admin, 'mestre-strahd');
    assert.equal((await definir(convite, 'estrelas')).status, 303);
    const gostoso = await entrar('mestre-strahd', 'estrelas');
    assert.equal((await consultar(gostoso)).status, 403);
    assert.equal((await vincular('invalida', john)).status, 400);
    assert.equal((await vincular('strahd', gostoso)).status, 303);
    assert.equal((await vincular('avernus', john)).status, 303);
    assert.equal((await consultar(admin)).status, 403);
    assert.match(await (await consultar(gostoso, '/mesa')).text(), /Área do Mestre/);
    assert.match(await (await consultar(john)).text(), /Ainda não há personagens/);
    assert.equal((await criarFicha(a, randomUUID(), { campanha: 'outra' })).status, 400);
    const idMesa = randomUUID();
    const rota = '/mestre?' + new URLSearchParams({ id: idMesa, dono: a.headers['x-grimorio-conta'] });
    const heroi = { ...ficha, nome: 'Willow & Lua', campanha: 'strahd', diario: [{ titulo: 'Segredo do druida' }] };
    const inicial = await (await criarFicha(a, idMesa, heroi)).json();
    const mesa = await (await consultar(gostoso)).text();
    assert.match(mesa, /Willow &amp; Lua/);
    assert.doesNotMatch(mesa, /Paladino de A|Segredo do druida|Descida a Avernus/);
    const leitura = await (await consultar(gostoso, rota)).text();
    assert.match(leitura, /id="leitura-mestre"/);
    assert.doesNotMatch(leitura, /Segredo do druida/);
    assert.equal((await consultar(john, rota)).status, 404);
    assert.equal((await consultar(a, rota)).status, 403);
    assert.equal((await pedir(rota, { method: 'PUT', headers: gostoso.headers })).status, 405);
    assert.equal((await criarFicha(gostoso, idMesa, ficha, inicial.revisao, 'PUT')).status, 409);
    assert.deepEqual(await lista(gostoso), []);
    assert.deepEqual((await lista(a))[1].ficha, heroi);
    const mudou = await (await criarFicha(a, idMesa, { ...heroi, campanha: 'avernus' }, inicial.revisao, 'PUT')).json();
    assert.equal((await consultar(gostoso, rota)).status, 404);
    assert.equal((await consultar(john, rota)).status, 200);
    assert.equal((await vincular('avernus', null)).status, 303);
    assert.equal((await consultar(john, rota)).status, 403);
    assert.equal((await vincular('avernus', john)).status, 303);
    assert.equal((await criarFicha(a, idMesa, { ...heroi, campanha: '' }, mudou.revisao, 'PUT')).status, 200);
    assert.equal((await consultar(john, rota)).status, 404);
  });

  const antesDeReiniciar = await lista(a);
  const reset = await convidar(admin, 'jogador-a', 'redefinir');
  assert.equal((await definir(reset, 'outra-senha-para-a')).status, 303);
  assert.equal((await pedir('/api/ficha', { headers: a.headers })).status, 401);
  assert.equal((await postar('/entrar', { usuario: 'jogador-a', senha: 'lua246' })).status, 401);
  const novoA = await entrar('jogador-a', 'outra-senha-para-a');
  assert.equal((await postar('/sair', {}, novoA.cookie)).status, 303);
  assert.equal((await pedir('/api/ficha', { headers: novoA.headers })).status, 401);
  await app.fechar();
  app = null;
  app = await iniciarContas({ caminho, porta: 0 });
  assert.equal(app.conviteAdmin, null);
  assert.deepEqual(await lista(await entrar('jogador-a', 'outra-senha-para-a')), antesDeReiniciar);
  assert.equal((await pedir('/mestre', { headers: b.headers })).status, 200);
});
