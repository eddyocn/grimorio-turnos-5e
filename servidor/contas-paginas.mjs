import { campanhas, rotuloCampanha } from '../public/campanhas.mjs';
import { limiteSenha } from './contas-db.mjs';

const escapar = texto => String(texto).replace(/[&<>"']/g, caractere => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[caractere]);

const desenhar = (titulo, conteudo, login = false) => `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="theme-color" content="#121225">
  <title>${titulo} · Grimório do Willow</title>
  <link rel="icon" type="image/webp" href="/willow-emblema.webp">
  <link rel="stylesheet" href="/mesa.css"><link rel="stylesheet" href="/willow.css"><link rel="stylesheet" href="/contas.css">
</head>
<body class="pagina-conta">
  <header class="cabecalho-conta">
    <a class="brand willow-brand" href="/">
      <img src="/willow-emblema.webp" alt="" width="46" height="46"><span>Grimório do Willow</span>
    </a>
  </header>
  <main class="mesa-conta${login ? ' mesa-conta-ilustrada' : ''}">
    ${login ? `<div class="arte-conta" aria-hidden="true"><img src="/willow-emblema.webp" alt="" width="640" height="640"></div>` : ''}
    <section class="painel-conta" aria-labelledby="titulo-conta">
      <div class="willow-ornamento" aria-hidden="true">✦</div>
      <h1 id="titulo-conta">${titulo}</h1>
      ${conteudo}
    </section>
  </main>
</body>
</html>`;

const aviso = erro => erro ? '<p role="alert" class="aviso-conta">' + escapar(erro) + '</p>' : '';
const campoProtecao = codigo => '<input type="hidden" name="csrf" value="' + escapar(codigo) + '">';
const campoUsuario = '<label class="form-field">Usuário<input name="usuario" autocomplete="username" required maxlength="32" autocapitalize="none" spellcheck="false"></label>';
const senha = (nova = false) => `<label class="form-field">Senha<input name="senha" type="password" required maxlength="${limiteSenha.maximo}" ${nova ? `minlength="${limiteSenha.minimo}" autocomplete="new-password"` : 'autocomplete="current-password"'}></label>`;

export function paginaEntrar(csrf, erro, senhaDefinida, primeiroAcesso) {
  return desenhar('Entrar', `
    ${senhaDefinida ? '<p role="status">Senha definida. Entre com seu usuário.</p>' : ''}${aviso(erro)}
    <form method="post" action="/entrar" class="form-conta">
      ${campoProtecao(csrf)}
      ${campoUsuario}${senha()}
      <button class="button primary willow-acao">Entrar</button>
    </form>
    ${primeiroAcesso ? '<a href="' + escapar(primeiroAcesso) + '">Configurar administrador</a>' : ''}
    <p class="ajuda-conta">Precisa de acesso ou esqueceu sua senha? Fale com o administrador do grupo.</p>`, true);
}

export function paginaConvite(conta, token, csrf, erro) {
  if (!conta) return desenhar('Link indisponível', '<p>Peça um novo link ao administrador do grupo.</p><a href="/entrar">Voltar para o login</a>');
  return desenhar('Definir senha', `
    <p>Usuário <strong>${escapar(conta.usuario)}</strong></p>
    ${aviso(erro)}
    <form method="post" action="/convite" class="form-conta">
      ${campoProtecao(csrf)}
      <input type="hidden" name="token" value="${escapar(token)}">
      ${senha(true)}
      <label class="form-field">Confirme a senha<input name="confirmacao" type="password" autocomplete="new-password" minlength="${limiteSenha.minimo}" maxlength="${limiteSenha.maximo}" required></label>
      <p>Use pelo menos ${limiteSenha.minimo} caracteres.</p>
      <button class="button primary">Salvar senha</button>
    </form>`);
}

export function paginaUsuarios(usuarios, csrf, erro, link, mestres, salvo) {
  const jogadores = usuarios.filter(item => !item.admin);
  return desenhar('Usuários', `
    <a href="/mesa#inicio">Voltar para Personagens</a>
    ${aviso(erro)}
    ${link ? `<label class="form-field">Link de uso único<input value="${escapar(link)}" readonly></label>
    <p>Envie o link no privado. Ele vale por sete dias.</p>` : ''}
    <form method="post" action="/usuarios" class="form-conta">
      ${campoProtecao(csrf)}
      ${campoUsuario}
      <p>Use de 3 a 32 caracteres. Letras, números, pontos, hífens e sublinhados.</p>
      <button class="button primary" name="acao" value="criar">Criar acesso</button>
    </form>
    <section id="mestres">
      <h2>Mestres das campanhas</h2>
      <p>Escolha quem pode consultar as fichas de cada mesa. O diário fica com o jogador.</p>
      ${salvo ? '<p role="status">Acesso atualizado.</p>' : ''}
      ${campanhas.map(({ id }) => {
        const conta = mestres.find(item => item.campanha === id)?.conta;
        return `<form method="post" action="/usuarios" class="vinculo-mestre">
          ${campoProtecao(csrf)}
          <input type="hidden" name="campanha" value="${id}">
          <label class="form-field">${rotuloCampanha(id)}
            <select name="mestre">
              <option value="">Sem acesso atribuído</option>
              ${usuarios.map(item => `<option value="${item.id}"${conta === item.id ? ' selected' : ''}>${escapar(item.usuario)}</option>`).join('')}
            </select>
          </label>
          <button class="button subtle" name="acao" value="mestre">Salvar</button>
        </form>`;
      }).join('')}
    </section>
    ${jogadores.length ? '<ul class="usuarios-conta">' + jogadores.map(({ usuario, ativo }) => `
      <li>
        <div><strong>${escapar(usuario)}</strong><div>${ativo ? 'Conta ativa' : 'Aguardando primeiro acesso'}</div></div>
        <form method="post" action="/usuarios">
          ${campoProtecao(csrf)}
          <input type="hidden" name="usuario" value="${escapar(usuario)}">
          <button class="button subtle" name="acao" value="redefinir">${ativo ? 'Gerar link de redefinição' : 'Gerar novo convite'}</button>
        </form>
      </li>`).join('') + '</ul>' : ''}`);
}

export function dadosLeitura(leitura) {
  return '<template id="leitura-mestre">' + escapar(JSON.stringify(leitura)) + '</template>';
}

export function paginaMestre(itens) {
  const secoes = campanhas.map(({ id, nome }) => {
    const mesa = itens.filter(item => item.campanha === id);
    if (!mesa.length) return '';
    const lista = mesa.filter(item => item.id).map(item => {
      const link = '/mestre?' + new URLSearchParams({ dono: item.dono, id: item.id });
      const vida = Number.isInteger(item.pv) && Number.isInteger(item.pvMax) ? item.pv + ' / ' + item.pvMax + ' PV' : '';
      return `<a class="ficha-mestre" href="${escapar(link)}">
        <span><strong>${escapar(item.nome || 'Personagem')}</strong><small>${escapar(item.usuario)}</small></span>
        <span>${vida}</span><span aria-hidden="true">›</span>
      </a>`;
    }).join('');
    return `<section class="mesa-mestre"><h2>${nome}</h2>
      ${lista || '<p>Ainda não há personagens nesta campanha.</p>'}</section>`;
  }).join('');
  return desenhar('Área do Mestre', `<a href="/mesa#inicio">Voltar para meus personagens</a>
    <p>Somente leitura · Abra uma ficha para consultar os detalhes.</p>${secoes}`);
}

export function controlesConta({ admin, usuario }, csrf) {
  return `<div class="controles-conta">
    <span>${escapar(usuario)}</span>
    ${admin ? '<a class="button subtle" href="/usuarios">Usuários</a>' : ''}
    <form method="post" action="/sair">${campoProtecao(csrf)}<button class="button subtle">Sair</button></form>
  </div>`;
}
