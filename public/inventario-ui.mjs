import {
  armaduras2014, armasDoInventario, categoriasInventario, limiteAdicionais, limiteMoedas, limiteQuantidade,
  ladosInventario, moedasInventario, mudarEquipamento, normalizarItemInventario, normalizarMoedas, pocoes2014, totalEmOuro,
} from './inventario.mjs';

const numero = new Intl.NumberFormat('pt-BR');
const termo = texto => texto.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLocaleLowerCase('pt-BR').trim();

export function textoDanoAdicional({ dados, dado, fixo, tipo }) {
  return [dados ? dados + 'd' + dado : '', fixo || ''].filter(Boolean).join(' + ') + ' ' + tipo;
}

export function montarInventario({ $, armas, atributos, tipos, escapar, icone, contexto, atualizar, sinal, leitura = false }) {
  const lista = $('lista-inventario');
  const dialogo = $('dialogo-item');
  const form = $('form-item');
  const formMoedas = $('form-moedas');
  const selectArma = $('selecionar-arma-equipada');
  const extra = $('danos-item');
  const op = (valor, nome) => '<option value="' + escapar(valor) + '">' + escapar(nome) + '</option>';
  const campo = nome => form.elements.namedItem(nome);
  const opDado = ladosInventario.map(lado => op(lado, 'd' + lado)).join('');
  const opTipo = tipos.map(tipo => op(tipo, tipo[0].toUpperCase() + tipo.slice(1))).join('');
  const opCategorias = Object.entries(categoriasInventario).map(([id, cat]) => op(id, cat.nome)).join('');
  let edicao;
  let carteira;
  let editandoMoedas = false;
  let personagemRenderizado;

  $('item-categoria').innerHTML = opCategorias;
  $('filtro-item').innerHTML = op('', 'Todas as categorias') + opCategorias;
  $('item-modelo-arma').innerHTML = Object.entries(armas).filter(([, arma]) => !arma.desarmado)
    .map(([id, arma]) => op(id, arma.nome)).join('');
  $('item-atributo').innerHTML = op('', 'Padrão do modelo') + atributos.map(([id, nome]) => op(id, nome)).join('');
  $('item-dado').innerHTML = opDado;
  $('item-tipo').innerHTML = opTipo;
  $('item-modelo-pocao').innerHTML = op('', 'Somente controle de estoque') + Object.entries(pocoes2014)
    .map(([id, p]) => op(id, p.nome + ' · ' + p.dados + 'd4 + ' + p.fixo)).join('');
  $('campos-moedas').innerHTML = moedasInventario.map(([id, nome]) =>
    '<label class="form-field">' + nome + ' <small>' + id.toUpperCase() + '</small><input name="' + id +
    '" type="number" inputmode="numeric" min="0" max="' + limiteMoedas + '" step="1" value="0" required></label>').join('');

  function aviso(mensagem) {
    $('aviso-inventario').textContent = mensagem;
  }

  function erro(id, mensagem = '') {
    $(id).textContent = mensagem;
    $(id).hidden = !mensagem;
  }

  function resumoProtecao(item) {
    const { protecao } = item;
    if (!protecao) return '';
    const modelo = armaduras2014[protecao.modelo];
    if (!modelo) return '+' + (2 + protecao.bonus) + ' à CA';
    const destreza = modelo.tipo === 'pesada' ? '' : modelo.tipo === 'media' ? ' + Des (máx. +2)' : ' + Des';
    return modelo.nome + ' · CA ' + modelo.ca + destreza + (protecao.bonus ? ' + ' + protecao.bonus : '');
  }

  function atualizarLista(inventario = contexto().ficha.inventario) {
    const busca = termo($('buscar-item').value);
    const categoria = $('filtro-item').value;
    const soEquipados = $('filtro-equipados').checked;
    const itens = inventario.itens.filter(item => (!categoria || item.categoria === categoria) &&
      (!soEquipados || item.equipado) && termo(item.nome + ' ' + item.descricao).includes(busca));
    const abertas = new Set([...lista.querySelectorAll('details[open]')].map(d => d.closest('li').dataset.item));
    $('contagem-itens').textContent = itens.length + (itens.length === 1 ? ' item' : ' itens') +
      (itens.length !== inventario.itens.length ? ' de ' + inventario.itens.length : '');
    $('inventario-vazio').textContent = itens.length ? '' : inventario.itens.length ?
      'Nenhum item corresponde aos filtros.' : leitura ? 'A mochila está vazia.' : 'Sua mochila está vazia. Use Novo item para adicionar equipamento ou suprimentos.';
    lista.innerHTML = itens.map(item => {
      const cat = categoriasInventario[item.categoria];
      const nome = escapar(item.nome);
      const arma = item.arma;
      const ativa = inventario.armaAtiva === item.id;
      const pocao = pocoes2014[item.pocao];
      const detalhe = resumoProtecao(item) || (pocao ? pocao.nome + ' · ' + pocao.dados + 'd4 + ' + pocao.fixo + ' PV' : '');
      const atributos = arma ? '<p>' + arma.dados + 'd' + arma.dado + ' ' + arma.tipo +
        (arma.bonus ? ' · ' + sinal(arma.bonus) + ' mágico' : arma.magica ? ' · Mágica' : '') +
        (arma.adicionais.length ? ' · ' + escapar(arma.adicionais.map(textoDanoAdicional).join(' · ')) : '') + '</p>' :
        detalhe ? '<p>' + escapar(detalhe) + '</p>' : '';
      return '<li class="inventory-item" data-item="' + item.id + '"' + (item.equipado ? ' data-equipped' : '') + '><div class="inventory-item-head">' +
        '<span class="ability-icon">' + icone(cat.icone) + '</span><div class="inventory-item-info">' +
        '<h4>' + nome + '</h4><p>' + cat.nome +
        (item.equipado ? ' <span class="inventory-state">· ' + (ativa ? 'Arma ativa' : 'Equipado') + '</span>' : '') +
        (item.quantidade ? '' : ' · Sem estoque') + '</p>' + atributos + '</div></div>' +
        (item.descricao ? '<details' + (abertas.has(item.id) ? ' open' : '') + '><summary>Descrição</summary><p class="inventory-description">' +
          escapar(item.descricao) + '</p></details>' : '') +
        (leitura ? '<span class="chip estoque-mestre">Quantidade · ' + item.quantidade + '</span>' :
        '<div class="inventory-item-actions">' +
        '<button class="button subtle" type="button" data-inv="menos" aria-label="Remover uma unidade de ' + nome + '"' +
          (item.quantidade ? '' : ' disabled') + '>−</button><span class="stock" aria-label="Quantidade">' + item.quantidade + '</span>' +
        '<button class="button subtle" type="button" data-inv="mais" aria-label="Adicionar uma unidade de ' + nome + '"' +
          (item.quantidade >= limiteQuantidade ? ' disabled' : '') + '>+</button>' +
        (cat.equipavel && item.quantidade ? '<button class="button subtle" type="button" data-inv="equipar">' +
          (item.equipado ? 'Desequipar' : 'Equipar') + '</button>' : '') +
        (item.equipado && arma && !ativa ? '<button class="button subtle" type="button" data-inv="ativar">Usar nos ataques</button>' : '') +
        (item.categoria === 'consumivel' && !pocao && item.quantidade ? '<button class="button subtle" type="button" data-inv="menos">Consumir 1</button>' : '') +
        '<button class="button subtle edit-item" type="button" data-inv="editar" aria-label="Editar ' + nome + '">Editar</button></div>') + '</li>';
    }).join('');
  }

  function equipamento(ficha, regras) {
    const itens = ficha.inventario.itens.filter(item => item.equipado);
    const armaLegada = !ficha.inventario.armaAtiva;
    const linhas = armaLegada ? [['Arma da ficha', regras.arma.nome, 'Usada nos ataques']] : [];
    for (const item of itens) {
      linhas.push([categoriasInventario[item.categoria].nome, item.nome,
        item.id === ficha.inventario.armaAtiva ? 'Usada nos ataques' : resumoProtecao(item)]);
    }
    return linhas.map(([categoria, nome, estado]) => '<div><dt>' + categoria + '</dt><dd><strong>' + escapar(nome) +
      '</strong>' + (estado ? '<small>' + escapar(estado) + '</small>' : '') + '</dd></div>').join('');
  }

  function mostrarTotal(moedas) {
    $('total-moedas').textContent = numero.format(totalEmOuro(moedas)) + ' PO';
  }

  function renderizar(ficha, regras) {
    const { id } = contexto();
    if (personagemRenderizado !== id) {
      personagemRenderizado = id;
      $('buscar-item').value = $('filtro-item').value = '';
      $('filtro-equipados').checked = editandoMoedas = false;
      aviso('');
      erro('moedas-erro');
    }
    const { inventario } = ficha;
    $('equipamento-inventario').innerHTML = $('equipamento-ficha').innerHTML = equipamento(ficha, regras);
    const { defesa } = regras;
    const resumoCA = 'CA ' + regras.armadura + ' · ' + defesa.formula +
      (defesa.bonusEscudo ? ' · Escudo +' + defesa.bonusEscudo : '');
    $('ca-equipamento-inventario').textContent = $('ca-equipamento-ficha').textContent = resumoCA;
    $('ativar-ca-inventario').checked = defesa.automatico;
    $('moedas-ficha').innerHTML = moedasInventario.map(([id, nome]) => '<div><dt>' + nome +
      '</dt><dd>' + numero.format(inventario.moedas[id]) + '</dd></div>').join('');
    $('total-moedas-ficha').textContent = 'Total equivalente a ' + numero.format(totalEmOuro(inventario.moedas)) + ' PO';
    atualizarLista(inventario);
    if (!editandoMoedas) {
      carteira = inventario.moedas;
      for (const [id] of moedasInventario) formMoedas.elements.namedItem(id).value = carteira[id];
      mostrarTotal(carteira);
    }
    const equipadas = armasDoInventario(inventario);
    $('arma-inventario-turno').hidden = !equipadas.length;
    selectArma.innerHTML = equipadas.map(item => op(item.id, item.nome)).join('') + op('', 'Arma da ficha · ' + armas[ficha.arma].nome);
    selectArma.value = inventario.armaAtiva;
    const danos = (regras.arma.adicionais || []).map(textoDanoAdicional);
    $('resumo-arma-equipada').textContent = sinal(regras.acerto + (regras.armaSagrada ? regras.bonusSagrada : 0)) +
      ' para acertar · ' + regras.dadoDano + ' ' + sinal(regras.bonusDano) + ' ' + regras.arma.tipo +
      (danos.length ? ' + ' + danos.join(' + ') : '');
  }

  function sincronizarCampos() {
    const categoria = $('item-categoria').value;
    const cat = categoriasInventario[categoria];
    const arma = categoria === 'arma';
    const protecao = categoria === 'armadura' || categoria === 'escudo';
    $('campos-item-arma').hidden = $('campos-item-arma').disabled = !arma;
    $('campos-item-protecao').hidden = $('campos-item-protecao').disabled = !protecao;
    $('item-bonus-ca').disabled = !protecao || !campo('protecao').value;
    $('campos-item-pocao').hidden = $('campos-item-pocao').disabled = categoria !== 'consumivel';
    $('campo-item-equipado').hidden = campo('equipado').disabled = !cat.equipavel || Number(campo('quantidade').value) === 0;
    const aviso = protecao && !campo('protecao').value ? 'Escolha um modelo para incluir esta peça na CA automática.' :
      categoria === 'consumivel' && campo('pocao').value ? 'A poção fica disponível na lista de ações do Simulador.' : '';
    $('aviso-edicao-item').hidden = !aviso;
    $('aviso-edicao-item').textContent = aviso;
  }

  function preencherModelosProtecao(atual) {
    const escudo = campo('categoria').value === 'escudo';
    const modelos = escudo ? [['escudo', { nome: 'Escudo · +2 de CA' }]] : Object.entries(armaduras2014);
    campo('protecao').innerHTML = op('', 'Somente registro') + modelos.map(([id, modelo]) => op(id, modelo.nome)).join('');
    campo('protecao').value = atual ?? (escudo ? 'escudo' : '');
    campo('bonusCa').value = 0;
  }

  function dadosModelo() {
    const a = armas[campo('modelo').value];
    campo('dados').value = a.dados || 1;
    campo('dado').value = a.dado;
    campo('tipo').value = a.tipo;
    campo('atributo').value = '';
  }

  function adicionarDano(dano = {}) {
    if (extra.children.length >= limiteAdicionais) return;
    const linha = document.createElement('fieldset');
    linha.className = 'inventory-extra';
    linha.innerHTML = '<legend>Dano adicional</legend><label class="form-field">Tipo<select name="extraTipo">' + opTipo +
      '</select></label><label class="form-field">Dados<input name="extraDados" type="number" min="0" max="20" value="1" required></label>' +
      '<label class="form-field">Dado<select name="extraDado">' + opDado + '</select></label>' +
      '<label class="form-field">Valor fixo<input name="extraFixo" type="number" min="0" max="100" value="0" required></label>' +
      '<button class="button subtle" type="button" data-retirar-dano>Retirar</button>';
    linha.querySelector('[name=extraTipo]').value = dano.tipo || 'de fogo';
    linha.querySelector('[name=extraDados]').value = dano.dados ?? 1;
    linha.querySelector('[name=extraDado]').value = dano.dado ?? 6;
    linha.querySelector('[name=extraFixo]').value = dano.fixo ?? 0;
    extra.append(linha);
    $('adicionar-dano-item').disabled = extra.children.length >= limiteAdicionais;
    return linha;
  }

  function abrir(item) {
    const { id } = contexto();
    if (!id) return;
    edicao = { personagem: id, original: item, confirmar: false };
    form.reset();
    const arma = item?.arma;
    $('titulo-editor-item').textContent = item ? 'Editar item' : 'Novo item';
    campo('nome').value = item?.nome ?? '';
    campo('categoria').value = item?.categoria ?? 'outro';
    preencherModelosProtecao(item ? item.protecao?.modelo ?? '' : undefined);
    campo('bonusCa').value = item?.protecao?.bonus ?? 0;
    campo('pocao').value = item?.pocao ?? '';
    campo('quantidade').value = item?.quantidade ?? 1;
    campo('descricao').value = item?.descricao ?? '';
    campo('equipado').checked = item?.equipado ?? false;
    campo('modelo').value = arma?.base ?? 'longa';
    dadosModelo();
    campo('bonus').value = arma?.bonus ?? 0;
    campo('magica').checked = arma?.magica ?? false;
    extra.replaceChildren();
    $('adicionar-dano-item').disabled = false;
    if (arma) {
      campo('dados').value = arma.dados;
      campo('dado').value = arma.dado;
      campo('tipo').value = arma.tipo;
      campo('atributo').value = arma.atributo;
      arma.adicionais.forEach(adicionarDano);
    }
    $('remover-item').hidden = !item;
    $('remover-item').textContent = 'Remover item';
    erro('item-erro');
    sincronizarCampos();
    dialogo.showModal();
  }

  function inventarioDaEdicao() {
    const { id, ficha } = contexto();
    if (!edicao || edicao.personagem !== id) throw Error('Abra o item no personagem que você está editando.');
    const original = edicao.original;
    if (original && JSON.stringify(ficha.inventario.itens.find(item => item.id === original.id)) !== JSON.stringify(original))
      throw Error('Este item mudou enquanto o editor estava aberto. Feche e reabra para ver a versão atual.');
    return ficha.inventario;
  }

  $('novo-item').addEventListener('click', () => abrir());
  for (const id of ['fechar-item', 'cancelar-item']) $(id).addEventListener('click', () => dialogo.close());
  $('item-categoria').addEventListener('change', () => {
    preencherModelosProtecao();
    sincronizarCampos();
  });
  $('item-modelo-protecao').addEventListener('change', sincronizarCampos);
  $('item-modelo-pocao').addEventListener('change', sincronizarCampos);
  $('item-quantidade').addEventListener('input', sincronizarCampos);
  $('item-modelo-arma').addEventListener('change', dadosModelo);
  $('adicionar-dano-item').addEventListener('click', () => adicionarDano()?.querySelector('select').focus());
  extra.addEventListener('click', ev => {
    const botao = ev.target.closest('[data-retirar-dano]');
    if (!botao) return;
    botao.closest('fieldset').remove();
    $('adicionar-dano-item').disabled = false;
    $('adicionar-dano-item').focus();
  });

  form.addEventListener('submit', ev => {
    ev.preventDefault();
    try {
      const inventario = inventarioDaEdicao();
      const dados = new FormData(form);
      const original = edicao.original;
      const item = normalizarItemInventario({
        id: original?.id || crypto.randomUUID(), nome: dados.get('nome'), categoria: dados.get('categoria'),
        quantidade: dados.get('quantidade'), descricao: dados.get('descricao'), equipado: dados.has('equipado'),
        protecao: { modelo: dados.get('protecao'), bonus: dados.get('bonusCa') },
        pocao: dados.get('pocao'),
        arma: { base: dados.get('modelo'), dados: dados.get('dados'), dado: dados.get('dado'), tipo: dados.get('tipo'),
          atributo: dados.get('atributo'), bonus: dados.get('bonus'), magica: dados.has('magica'),
          adicionais: dados.getAll('extraTipo').map((tipo, indice) => ({
            tipo, dados: dados.getAll('extraDados')[indice], dado: dados.getAll('extraDado')[indice], fixo: dados.getAll('extraFixo')[indice],
          })),
        },
      }, armas);
      if (!item) throw Error('Informe o nome do item.');
      const comItem = original ? inventario : { ...inventario, itens: [...inventario.itens, item] };
      atualizar(mudarEquipamento(comItem, item, item.equipado));
      dialogo.close();
      aviso(item.nome + (original ? ' atualizado.' : ' adicionado à mochila.'));
    } catch (e) {
      erro('item-erro', e.message);
    }
  });

  $('remover-item').addEventListener('click', () => {
    if (!edicao?.original) return;
    if (!edicao.confirmar) {
      edicao.confirmar = true;
      $('remover-item').textContent = 'Confirmar remoção';
      erro('item-erro', 'Confirme para remover este item do inventário.');
      return;
    }
    try {
      const inventario = inventarioDaEdicao();
      atualizar({ ...inventario, itens: inventario.itens.filter(item => item.id !== edicao.original.id) });
      dialogo.close();
      $('novo-item').focus();
      aviso('Item removido.');
    } catch (e) { erro('item-erro', e.message); }
  });

  for (const [id, evento] of [['buscar-item', 'input'], ['filtro-item', 'change'], ['filtro-equipados', 'change']])
    $(id).addEventListener(evento, () => atualizarLista());

  lista.addEventListener('click', ev => {
    const botao = ev.target.closest('[data-inv]');
    if (!botao) return;
    const { inventario } = contexto().ficha;
    const id = botao.closest('li').dataset.item;
    const item = inventario.itens.find(i => i.id === id);
    if (!item) return;
    const acao = botao.dataset.inv;
    if (acao === 'editar') return abrir(item);
    try {
      if (acao === 'equipar') atualizar(mudarEquipamento(inventario, item, !item.equipado));
      if (acao === 'ativar') atualizar({ ...inventario, armaAtiva: item.id });
      if (acao === 'mais' || acao === 'menos') {
        const quantidade = item.quantidade + (acao === 'mais' ? 1 : -1);
        atualizar({ ...inventario, itens: inventario.itens.map(i => i.id === id ? { ...i, quantidade } : i) });
      }
      const linha = lista.querySelector('[data-item="' + id + '"]');
      (linha?.querySelector('[data-inv="' + acao + '"]:not(:disabled)') ||
        linha?.querySelector('[data-inv=editar]') || $('filtro-item')).focus();
      aviso(item.nome + ' atualizado.');
    } catch (e) { aviso(e.message); }
  });

  formMoedas.addEventListener('input', () => {
    editandoMoedas = true;
    erro('moedas-erro');
    mostrarTotal(normalizarMoedas(Object.fromEntries(new FormData(formMoedas))));
  });
  formMoedas.addEventListener('submit', ev => {
    ev.preventDefault();
    try {
      const inventario = contexto().ficha.inventario;
      if (JSON.stringify(carteira) !== JSON.stringify(inventario.moedas)) {
        editandoMoedas = false;
        throw Error('As moedas mudaram em outro dispositivo. Confira os valores antes de salvar novamente.');
      }
      editandoMoedas = false;
      atualizar({ ...inventario, moedas: normalizarMoedas(Object.fromEntries(new FormData(formMoedas))) });
      erro('moedas-erro');
      aviso('Moedas salvas.');
    } catch (e) {
      if (!editandoMoedas && JSON.stringify(carteira) !== JSON.stringify(contexto().ficha.inventario.moedas)) {
        carteira = contexto().ficha.inventario.moedas;
        for (const [id] of moedasInventario) formMoedas.elements.namedItem(id).value = carteira[id];
        mostrarTotal(carteira);
      } else editandoMoedas = true;
      erro('moedas-erro', e.message);
    }
  });

  selectArma.addEventListener('change', () => {
    const { inventario } = contexto().ficha;
    try { atualizar({ ...inventario, armaAtiva: selectArma.value }); }
    catch (e) {
      selectArma.value = inventario.armaAtiva;
      aviso(e.message);
    }
  });
  $('ativar-ca-inventario').addEventListener('change', ev => {
    const { inventario } = contexto().ficha;
    const modoCa = ev.target.checked ? 'auto' : 'manual';
    try {
      atualizar({ ...inventario, modoCa });
      aviso('Cálculo de CA atualizado.');
    } catch (e) {
      ev.target.checked = inventario.modoCa === 'auto';
      aviso(e.message);
    }
  });

  return { renderizar };
}
