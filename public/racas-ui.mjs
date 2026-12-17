import { estacoesEladrin, livroDaVariante, normalizarRaca, perfilRacial, racas2014, variantesDeRaca } from './racas-2014.mjs';

const numero = new Intl.NumberFormat('pt-BR');
const nomeCompleto = perfil => perfil.variante && !perfil.variante.startsWith(perfil.nome + ' ') ?
  perfil.nome + ' · ' + perfil.variante : perfil.variante || perfil.nome;

export function montarRacasUI({ $, escapar, habilidade, livrosDaFicha, livrosNoEditor, livroPermitido, usarDeslocamento }) {
  const seletor = $('raca-editor');
  const variante = $('variante-raca-editor');
  const tamanho = $('tamanho-raca-editor');
  const estacao = $('estacao-raca-editor');
  let salva;

  function opcao(valor, nome, habilitada = true) {
    return '<option value="' + escapar(valor) + '"' + (habilitada ? '' : ' disabled') + '>' + escapar(nome) + '</option>';
  }

  function ler() {
    return normalizarRaca({ id: seletor.value, variante: variante.value, tamanho: tamanho.value, estacao: estacao.value });
  }

  function selecionarDisponivel(campo, valor) {
    const opcoes = [...campo.options].filter(opcao => !opcao.disabled);
    campo.value = opcoes.some(opcao => opcao.value === valor) ? valor : opcoes[0]?.value || '';
  }

  function fatos(perfil, editor = false) {
    const linhas = [
      ['Tipo e tamanho', perfil.tipo + ' · ' + perfil.tamanho],
      ['Deslocamento', numero.format(perfil.deslocamento) + ' m' + (perfil.movimento ? ' · ' + perfil.movimento : '')],
      ['Ajustes raciais', perfil.ajustes],
      ['Idiomas', perfil.idiomas],
      ...(perfil.estacao ? [['Estação', estacoesEladrin[perfil.estacao]]] : []),
      ...(editor ? [['Fonte', livrosDaFicha[perfil.livro].nome]] : []),
    ];
    return linhas.map(([rotulo, valor]) => '<div><dt>' + escapar(rotulo) + '</dt><dd>' + escapar(valor) + '</dd></div>').join('');
  }

  function previa() {
    const perfil = perfilRacial(ler());
    $('previa-raca').hidden = !perfil;
    if (!perfil) return;
    $('dados-raca-editor').innerHTML = fatos(perfil, true);
    $('usar-deslocamento-raca').textContent = 'Usar deslocamento de ' + numero.format(perfil.deslocamento) + ' m';
  }

  function atualizar(selecao = ler()) {
    const livros = livrosNoEditor();
    const disponivel = (raca, variante) => livroPermitido(livros, [livroDaVariante(raca, variante)]);
    seletor.innerHTML = opcao('', 'Selecione uma raça') + Object.entries(racas2014).map(([id, raca]) => {
      const variantes = variantesDeRaca(id);
      const habilitada = variantes.some(([, variante]) => disponivel(raca, variante));
      return opcao(id, raca.nome + (habilitada ? '' : salva?.id === id ? ' · Já na ficha' : ' · Suplemento'), habilitada || salva?.id === id);
    }).join('');
    selecionarDisponivel(seletor, selecao?.id);
    $('raca-livros-ajuda').hidden = livros === null;

    const id = seletor.value;
    const base = racas2014[id];
    const variantes = variantesDeRaca(id);
    variante.innerHTML = variantes.map(([chave, dados]) => {
      const aberta = disponivel(base, dados);
      const registrada = salva?.id === id && salva.variante === chave;
      const fonte = livroDaVariante(base, dados);
      const sufixo = aberta ? '' : registrada ? ' · Já na ficha' : ' · ' + livrosDaFicha[fonte].nome;
      return opcao(chave, dados.nome + sufixo, aberta || registrada);
    }).join('');
    selecionarDisponivel(variante, id === selecao?.id ? selecao.variante : '');
    $('campo-variante-raca').hidden = variantes.length < 2;
    const perfil = perfilRacial({ id, variante: variante.value, tamanho: selecao?.tamanho, estacao: selecao?.estacao });
    tamanho.innerHTML = (perfil?.tamanhos || []).map(valor => opcao(valor, valor)).join('');
    tamanho.value = perfil?.tamanho || '';
    $('campo-tamanho-raca').hidden = !perfil || perfil.tamanhos.length < 2;
    estacao.value = perfil?.estacao || '';
    $('campo-estacao-raca').hidden = !perfil?.estacao;
    previa();
  }

  function renderizar(ficha, nivel) {
    const perfil = perfilRacial(ficha.raca);
    $('painel-raca').hidden = !perfil;
    if (!perfil) return;
    $('nome-raca-ficha').textContent = nomeCompleto(perfil);
    $('fonte-raca-ficha').textContent = livrosDaFicha[perfil.livro].nome;
    $('dados-raca-ficha').innerHTML = fatos(perfil);
    $('detalhes-raca-ficha').hidden = perfil.tracos.length === 0;
    const tracos = perfil.tracos.map(traco => {
      const disponivel = traco.nivel <= nivel;
      const tags = traco.nivel === 1 ? [] : [disponivel ? 'A partir do nível ' + traco.nivel : 'Libera no nível ' + traco.nivel];
      const conteudo = habilidade('badge', escapar(traco.nome), escapar(traco.texto), tags);
      return disponivel ? conteudo : '<div class="racial-trait-pending">' + conteudo + '</div>';
    });
    $('tracos-raca-ficha').innerHTML = '<div class="ability-list">' + tracos.join('') + '</div>';
  }

  estacao.innerHTML = Object.entries(estacoesEladrin).map(([id, nome]) => opcao(id, nome)).join('');
  seletor.addEventListener('change', () => atualizar({ id: seletor.value }));
  variante.addEventListener('change', () => atualizar({ id: seletor.value, variante: variante.value }));
  tamanho.addEventListener('change', previa);
  estacao.addEventListener('change', previa);
  $('usar-deslocamento-raca').addEventListener('click', () => {
    const perfil = perfilRacial(ler());
    if (perfil) usarDeslocamento(perfil.deslocamento);
  });

  return { ler, atualizar, renderizar, abrir(raca) { salva = raca; atualizar(raca || {}); } };
}
