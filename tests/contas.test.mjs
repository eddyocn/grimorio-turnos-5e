import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { abrirBackup, restaurarBackup } from '../servidor/backup.mjs';
import { abrirBanco } from '../servidor/contas-db.mjs';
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
  const cadastro = await enviarFormulario('/convite', camposAdmin, conviteAdmin.cookie, 'null');
  assert.equal(cadastro.status, 200);
  assert.match(await cadastro.text(), /class="codigo-recuperacao"/);
  assert.equal((await pedir(app.conviteAdmin)).status, 410);
  const admin = await entrar('admin', 'senha-admin-de-teste', 'null');
  assert.match(admin.html, /href="\/usuarios"/);
  assert.match(admin.html, /<title>Grimório do Willow<\/title>/);
  assert.match(admin.html, /<img src="\.\/willow-ceu-na-agua\.webp"/);

  await t.test('convidado abre uma mesa isolada mesmo com sessão ativa em outra aba', async () => {
    assert.match(paginaLogin, /href="\/convidado"/);
    assert.match(paginaLogin, /href="\/recuperar"/);
    for (const headers of [{}, admin.headers]) {
      const resp = await pedir('/convidado', { headers });
      assert.equal(resp.status, 200);
      assert.equal(resp.headers.get('set-cookie'), null);
      const html = await resp.text();
      assert.match(html, /data-convidado/);
      assert.doesNotMatch(html, /data-conta-grimorio|href="\/(usuarios|conta|mestre)"/);
    }
    assert.equal((await pedir('/conta')).headers.get('location'), '/entrar');
    assert.equal((await pedir('/api/ficha', { method: 'POST' })).status, 401);
    assert.equal((await pedir('/api/ficha', { method: 'PUT' })).status, 401);
    assert.deepEqual(await lista(admin), []);
  });

  const conviteA = await convidar(admin, 'jogador-a');
  const descartado = await convidar(admin, 'jogador-b');
  const conviteB = await convidar(admin, 'jogador-b', 'redefinir');
  assert.equal((await pedir(descartado)).status, 410);
  assert.equal((await definir(conviteA, 'curta')).status, 400);
  assert.equal((await definir(conviteA, 'lua246')).status, 200);
  assert.equal((await definir(conviteB, 'senha-jogador-b')).status, 200);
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
    assert.equal((await definir(convite, 'estrelas')).status, 200);
    const gostoso = await entrar('mestre-strahd', 'estrelas');
    assert.equal((await consultar(gostoso)).status, 403);
    assert.equal((await vincular('invalida', john)).status, 400);
    assert.equal((await vincular('strahd', gostoso)).status, 303);
    assert.equal((await vincular('avernus', john)).status, 303);
    assert.equal((await consultar(admin)).status, 200);
    assert.equal((await consultar(admin, '/mestre?campanha=outra')).status, 400);
    assert.match(await (await consultar(gostoso, '/mesa')).text(), /Área do Mestre/);
    assert.match(await (await consultar(john)).text(), /Ainda não há personagens/);
    assert.equal((await criarFicha(a, randomUUID(), { campanha: 'outra' })).status, 400);
    const idMesa = randomUUID();
    const rota = '/mestre?' + new URLSearchParams({ id: idMesa, dono: a.headers['x-grimorio-conta'] });
    const heroi = { ...ficha, inventario: { itens: [{ nome: 'Rubi da lua', quantidade: 3 }] }, nome: 'Willow & Lua', campanha: 'strahd', diario: [{ titulo: 'Segredo do druida' }] };
    const inicial = await (await criarFicha(a, idMesa, heroi)).json();
    const mesa = await (await consultar(gostoso)).text();
    assert.match(mesa, /Willow &amp; Lua/);
    assert.doesNotMatch(mesa, /Paladino de A|Segredo do druida|Descida a Avernus/);
    const leitura = await (await consultar(gostoso, rota)).text();
    assert.match(leitura, /id="leitura-mestre"/);
    assert.doesNotMatch(leitura, /Segredo do druida/);
    assert.match(leitura, /Rubi da lua/);
    assert.match(await (await consultar(admin, '/mestre?campanha=strahd')).text(), /Willow &amp; Lua/);
    assert.doesNotMatch(await (await consultar(admin, '/mestre?campanha=avernus')).text(), /Willow &amp; Lua/);
    const visaoAdmin = await (await consultar(admin, rota + '&campanha=strahd')).text();
    assert.match(visaoAdmin, /Rubi da lua/);
    assert.doesNotMatch(visaoAdmin, /Segredo do druida/);
    assert.equal((await consultar(admin, rota + '&campanha=avernus')).status, 404);
    assert.equal((await consultar(john, rota + '&campanha=strahd')).status, 404);
    assert.equal((await pedir(rota, { method: 'POST', headers: admin.headers })).status, 405);
    assert.equal((await criarFicha(admin, idMesa, ficha, inicial.revisao, 'PUT')).status, 409);
    const senha = 'senha-admin-de-teste';
    const baixar = (sessao, senha) => postar('/usuarios', { acao: 'backup', senha }, sessao.cookie);
    assert.equal((await baixar(gostoso, senha)).status, 403);
    assert.equal((await baixar(admin, 'invalida')).status, 403);
    const download = await baixar(admin, senha);
    assert.equal(download.status, 200);
    assert.match(download.headers.get('content-disposition'), /attachment;.*\.willow/);
    assert.match(download.headers.get('cache-control'), /no-store/);
    const arquivo = Buffer.from(await download.arrayBuffer());
    assert.ok(!arquivo.includes('Segredo do druida'));
    const backup = await abrirBackup(arquivo, senha);
    assert.doesNotMatch(JSON.stringify(backup), /senha-admin-de-teste|recuperacao|convite|token|[a-f0-9]{128}/);
    await assert.rejects(abrirBackup(arquivo, 'senha-errada'), /incorreta/);
    const adulterado = Buffer.from(arquivo);
    adulterado[50] ^= 1;
    await assert.rejects(abrirBackup(adulterado, senha), /danificado/);
    const destino = { caminho: join(pasta, 'copia.sqlite') };
    const resumo = await restaurarBackup(arquivo, senha, destino);
    assert.equal(resumo.personagens, 2);
    await assert.rejects(restaurarBackup(arquivo, senha, destino), /vazio/);
    const copia = await abrirBanco(destino.caminho, destino.urlBanco);
    try {
      assert.deepEqual(await copia.listar(a.headers['x-grimorio-conta']), await lista(a));
      assert.ok((await copia.usuarios()).every(conta => !conta.ativo));
      assert.equal((await copia.mestres()).length, 2);
      assert.ok(await copia.prepararAdmin('admin'));
    } finally { await copia.fechar(); }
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
    assert.equal((await consultar(admin, rota + '&campanha=avernus')).status, 404);
  });

  const antesDeReiniciar = await lista(a);
  const reset = await convidar(admin, 'jogador-a', 'redefinir');
  assert.equal((await definir(reset, 'outra-senha-para-a')).status, 200);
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

  await t.test('recuperação troca o código, encerra sessões e preserva as fichas', async () => {
    const lerCodigo = async resp => {
      assert.equal(resp.status, 200);
      const codigo = (await resp.text()).match(/class="codigo-recuperacao">([A-F0-9-]+)</)?.[1];
      assert.equal(codigo?.length, 39);
      return codigo;
    };
    const jogador = await entrar('jogador-a', 'outra-senha-para-a');
    const gerar = senha => postar('/conta', { senha }, jogador.cookie);
    const recuperar = (codigo, usuario = 'jogador-a') => postar('/recuperar', {
      usuario, codigo, senha: 'luz-da-lua', confirmacao: 'luz-da-lua',
    });
    assert.equal((await gerar('incorreta')).status, 401);
    const anterior = await lerCodigo(await gerar('outra-senha-para-a'));
    const codigo = await lerCodigo(await gerar('outra-senha-para-a'));
    assert.notEqual(anterior, codigo);
    assert.equal((await recuperar(anterior)).status, 400);
    assert.equal((await recuperar(codigo, 'jogador-b')).status, 400);
    assert.equal((await enviarFormulario('/recuperar', {}, '')).status, 403);
    const link = await convidar(admin, 'jogador-a', 'redefinir');
    const tentativas = await Promise.all([recuperar(codigo.toLowerCase()), recuperar(codigo)]);
    assert.deepEqual(tentativas.map(r => r.status).sort(), [200, 400]);
    const novo = await lerCodigo(tentativas.find(resp => resp.ok));
    assert.notEqual(codigo, novo);
    assert.equal((await pedir(link)).status, 410);
    assert.equal((await pedir('/api/ficha', { headers: jogador.headers })).status, 401);
    assert.equal((await recuperar(codigo)).status, 400);
    assert.deepEqual(await lista(await entrar('jogador-a', 'luz-da-lua')), antesDeReiniciar);
    assert.equal((await pedir('/mestre', { headers: b.headers })).status, 200);
  });
});
