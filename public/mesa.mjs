import { avancarEfeitos, aplicarTurno, armas, atributos, estilosPatrulheiro, bloqueioConjuracao, buffsDaFicha, calcular, catalogoPersonagem, classes, classesDaFicha, configurarDanoDeBuff, custosMagia, demo, descansar, efeitosDoTurno, encerrarEfeito, estaPreparada, ganhoDePV, habilidadesTurno, limite, magias, magiasPorLivro, normalizar, opcoesGolpeDivino, podeConjurar, resumoDeMagia, rolarBonus, rolarGolpeDivino, rolarQueimadura, rolarTurno, saldoCanal, sinal, tipoDeConjuracao, validarMulticlasse } from './regras.mjs';
import { montarArquivos } from './ficha-arquivo.mjs';
import { dataDeSessaoValida } from './diario.mjs';
import { equipamentoDefensivo, normalizarInventario, pocoes2014 } from './inventario.mjs';
import { campanhas, rotuloCampanha } from './campanhas.mjs';
import { prepararRetrato } from './retrato.mjs';
import { montarInventario, textoDanoAdicional } from './inventario-ui.mjs';
import { livroDaVariante, racas2014, variantesDeRaca } from './racas-2014.mjs';
import { montarRacasUI } from './racas-ui.mjs';
import { pocoesDisponiveis } from './regras.mjs';
import { espacosParaPoderDivino, registrarMovimentoDoTurno, saldosEspacosMagia } from './regras.mjs';
import { livrosDaMagia, magiaNosLivros, modificador } from './regras.mjs';
import { listasOpcionaisDaMagia } from './regras.mjs';
import { livroPermitido, livrosDaClasse, livrosDaFicha, livrosDaSubclasse } from './livros-ficha-2014.mjs';
import { acessosDaMagia, livrosDoCatalogo, magiaAtendeAcesso, nomeDaClasse, referenciaNoLivro, referenciasDaMagia } from './catalogo-magias-2014.mjs';
import { caracteristicasTasha, criaturasConsciencia, opcionaisDeClasses, rotulosTasha, temOpcional } from './opcionais-tasha-2014.mjs';
import { estilos, truquesClerigo } from './paladino-2014.mjs';
import { livrosOficiais } from './referencias-oficiais.mjs';
import { livrosDeSubclasses, referenciasDeSubclasse } from './subclasses-2014.mjs';
import { armasDeSubclasse, duracoesBarbaroLadino, elementosGigante, escolhasBarbaro, formasBesta, surtosSelvagens } from './barbaro-ladino-2014.mjs';
import { alcanceElemental, duracoesMP, elementosDraconicos, escolhasCacador, ferasBasicas, limiteKensei, limiteKiMagia2014,
  limitesDisciplinas, permiteKensei, tiposCompanheiro } from './monge-patrulheiro-2014.mjs';
import { ativarSurto, limiteMetamagias, opcoesMetamagia, rolarTesteMorte, saldoFeiticaria } from './regras.mjs';
import { elementosTransmutaveis, metamagias } from './metamagia-2014.mjs';
import { condicoesDaCriatura, identificarCondicao, perfilControleMagia, rotulosCondicoes } from './condicoes-combate-2014.mjs';
import { invocacaoElegivel,invocacoesCombate,limiteInvocacoes,pactosCombate,rotulosCombate } from './combate-subclasses-2014.mjs';
import { canhoesDBA,constelacoesDBA,dadosAtivosDBA,geniosDBA,rotulosDBA,totensDBA } from './druida-bruxo-artifice-2014.mjs';
import { acoesDeSubclasse, registrarAmanhecer, homunculoDoTurno, adicionarAtaqueDaAcao, calcularDanoRecebido, cederAtaqueDaAcao, companheiroDoTurno, curaInicioTurno, encerrarEfeitoDeSubclasse, estadoDasSubclasses, estadoSurpresa, novaIniciativa,
  danoAposReacao, magiasParaCompartilhar, magiasParaToquePurificador, opcoesMarciaisDeAtaque, rolarEfeitoDeSubclasse } from './regras.mjs';
import { escolhasMarciais, estilosDeGuerreiro, limitesMarciais, manobras } from './marciais-2014.mjs';
import { rolarTestePessoal } from './regras.mjs';
import { rotulosInvocacoes } from './invocacoes-bruxo-2014.mjs';
import { formasMetamorfoseFera,magiasPropriasDeToque, salvosProtegidos, tiposCompartilhados } from './magias-companheiros-2014.mjs';
import { alvosInfusao, elementosInfusao, infusoesArtifice, limitesInfusao } from './infusoes-artifice-2014.mjs';
import { fonteArtifice } from './artifice-2014.mjs';
import { conjuracaoTemDano, eventosDeDano, maximoAlvos, maximoDoPerfil, modeloDanoMagia, nomesResistencia, objetosAnimados, perfilDeEvento, quantidadeDeRaios, textoDefesa, tiposDoPerfil, tiposPrismaticos } from './dano-magias.mjs';
import { opcoesDanoAtivo, rolarDanoAtivo, rolarReacao } from './regras.mjs';
import { acoesDeVelocidade, estadoVelocidade, receberVelocidade, rolarVelocidade } from './regras.mjs';
import { invocacoesDoTurno, registrarInvocacaoAnterior, rolarAtaqueInvocado } from './regras.mjs';
import { formasDaInvocacao, limiteDaInvocacao, modeloInvocacao, tiposDeInvocacao } from './invocacoes-2014.mjs';
import { gatilhosPersonalizados, modeloBuff, tiposBuff } from './dano-buffs.mjs';
import { afinidadesDivinas, disciplinasPsi, duracoesMF, elementosLinhagem, faseAtual, fasesLunares, idsPortento, resumoSurtoMF, relogioMagias } from './mago-feiticeiro-2014.mjs';
import { curaMagiaCB, duracoesCB, golpeDivinoCB, ladosInspiracao, nomeConto, periciasConhecimento,
  perfilResistenciaCB, rotulosEfeitosCB, testesConto, truqueDeDruidaCB } from './clerigo-bardo-2014.mjs';

const paths = {
  download: '<path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/>',
  upload: '<path d="M12 15V3m-5 5 5-5 5 5M4 15v5h16v-5"/>',
  bag: '<path d="M8 8V6a4 4 0 0 1 8 0v2M6 8h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V10a2 2 0 0 1 2-2zM8 13h8v5H8z"/>',
  coins: '<ellipse cx="9" cy="6" rx="6" ry="3"/><path d="M3 6v4c0 1.7 2.7 3 6 3M3 10v4c0 1.7 2.7 3 6 3"/><ellipse cx="15" cy="13" rx="6" ry="3"/><path d="M9 13v4c0 1.7 2.7 3 6 3s6-1.3 6-3v-4"/>',
  brand: '<path d="m12 2 9 5v10l-9 5-9-5V7z"/><path d="m12 2 5 14H7l5-14Zm-9 5 4 9-4 1m18-10-4 9 4 1m-14-1 5 6 5-6"/>',
  dice: '<path d="m12 3 9 5v9l-9 5-9-5V8z"/><path d="M12 3 7 16h10L12 3ZM3 8l4 8 5 6 5-6 4-8"/>',
  user: '<circle cx="12" cy="7" r="4"/><path d="M5 21v-2a7 7 0 0 1 14 0v2"/>',
  group: '<circle cx="9" cy="8" r="3"/><path d="M3 20v-2a6 6 0 0 1 12 0v2M16 5a3 3 0 0 1 0 6m2 3a5 5 0 0 1 3 4v2"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  book: '<path d="M12 6c-3-2-6-2-9-1v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zm0 0v14"/>',
  journal: '<path d="M7 3h12a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3Zm0 0v18m4-12h6m-6 4h6M3 8h3m-3 8h3"/>',
  swords: '<path d="m3 3 5 1 12 13-3 3L4 8zm13 13 4 4m-5-3 3-3M21 3l-5 1-4 5m-4 5-4 5m0-4 5 5m-5-1-2 2"/>',
  spark: '<path d="m12 2 2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2L12 2Z"/>',
  edit: '<path d="m16 3 5 5-11 11-6 1 1-6L16 3zm-2 2 5 5"/>',
  heart: '<path d="M20.8 8.1c0 4.6-8.8 10.1-8.8 10.1S3.2 12.7 3.2 8.1a4.2 4.2 0 0 1 8.8-.8 4.5 4.5 0 0 1 8.8.8z"/>',
  shield: '<path d="M12 22s7-3.4 7-10V5l-7-3-7 3v7c0 6.6 7 10 7 10zm0-14v7m-3-4h6"/>',
  flash: '<path d="M13 2 4 14h7l-1 8 10-12h-7l1-8Z"/>',
  badge: '<circle cx="12" cy="9" r="6"/><path d="m8 14-2 7 6-2 6 2-2-7m-4-7v4m-2-2h4"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/>',
  search: '<circle cx="10.5" cy="10.5" r="5.5"/><path d="m15 15 5 5"/>',
  x: '<path d="m6 6 12 12M6 18 18 6"/>'
};
const icone = nome => '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">' + paths[nome] + '</svg>';
document.querySelectorAll('[data-icon]').forEach(el => { el.innerHTML = icone(el.dataset.icon); });
const $ = id => document.getElementById(id);
const opcao = (valor, texto) => '<option value="' + valor + '">' + texto + '</option>';
const escapar = valor => String(valor).replace(/[&<>"']/g, letra => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[letra]);
const chave = 'grimorio-personagens-v2';
const api = new URL('./api/ficha', location.href).pathname;
const contaPrivada = document.documentElement.dataset.contaGrimorio;
const convidado = document.documentElement.hasAttribute('data-convidado');
const leituraMestre = $('leitura-mestre');
const cabecalhosConta = contaPrivada ? { 'X-Grimorio-Conta': contaPrivada } : {};
const limiteEnvioFicha = 1_048_576;
const corpoFicha = (revisao, fichaJson) => '{"revisao":' + JSON.stringify(revisao) + ',"ficha":' + fichaJson + '}';

function lerLocal() {
  try {
    const salvo = JSON.parse(localStorage.getItem(chave));
    if (salvo) return salvo;
    const antiga = JSON.parse(localStorage.getItem('grimorio-ficha-v1'));
    if (antiga) return { ativo: 'principal', registros: [{ id: 'principal', ficha: antiga, revisao: null, migrando: true }] };
  } catch {}
  return { ativo: '', registros: [] };
}

const local = contaPrivada || convidado ? { ativo: '', registros: [] } : lerLocal();
const registros = new Map(local.registros.map(item => [item.id, { ...item, ficha: normalizar(item.ficha) }]));
let ativo = registros.has(local.ativo) ? local.ativo : registros.keys().next().value || '';
let ficha = registros.get(ativo)?.ficha || normalizar(demo);
let turno = null;
let nuvem = false;
let buscando = false;
const envios = new Set();
let entradaEmCurso = false;
let criandoFicha = false;
let mensagem = '';
let limiteExibicao = 30;

function status(txt, sucesso = true) {
  for (const id of ['salvamento', 'salvamento-inicio', 'salvamento-diario', 'salvamento-inventario']) $(id).innerHTML = (sucesso ? icone('check') : '') + escapar(txt);
}

function salvarLocal() {
  if (contaPrivada || convidado) return false;
  try { localStorage.setItem(chave, JSON.stringify({ ativo, registros: [...registros.values()] })); return true; }
  catch { return false; }
}

function atualizarStatus(gravou = true) {
  if (convidado) return status('', false);
  const item = registros.get(ativo);
  if (item?.conflito) status(contaPrivada ? 'Ficha editada em outro dispositivo. Esta edição está pendente.' :
    'Ficha editada em outro dispositivo. Cópia no navegador.', false);
  else if (envios.size) status('Salvando…', false);
  else if ([...registros.values()].some(registro => registro.pendente)) status(contaPrivada ?
    'Alterações pendentes de salvamento' : gravou ? 'Cópia salva no navegador' : 'Salvamento indisponível', false);
  else if (nuvem && registros.size) status('Salvo na conta');
  else if (registros.size) status(gravou ? 'Salvo neste navegador' : 'Salvamento indisponível', gravou);
  else status(buscando ? 'Carregando personagens…' : '', false);
}

async function abrirNuvem() {
  if (location.protocol === 'file:' || buscando || entradaEmCurso) return;
  buscando = true;
  atualizarStatus();
  const anteriores = new Map([...registros].map(([id, item]) => [id, [item.ficha, item.revisao]]));
  try {
    const resp = await fetch(api + '?lista=1', { headers: { Accept: 'application/json', ...cabecalhosConta }, cache: 'no-store' });
    if (contaPrivada && resp.status === 401) { location.replace('/entrar'); return; }
    if (!resp.ok || !resp.headers.get('content-type')?.includes('application/json')) return;
    const remoto = await resp.json();
    if (!Array.isArray(remoto.personagens) || entradaEmCurso) return;
    nuvem = true;
    for (const { id, revisao, ficha: dados } of remoto.personagens) {
      const item = registros.get(id);
      const antes = anteriores.get(id);
      if (item && (item.pendente || envios.has(id) || !antes || item.ficha !== antes[0] || item.revisao !== antes[1])) continue;
      if (!item || item.revisao !== revisao) registros.set(id, { id, revisao, ficha: normalizar(dados) });
    }
    if (registros.get('principal')?.migrando) {
      const item = registros.get('principal');
      delete item.migrando;
      item.pendente = true;
    }
    if (!ativo && registros.size) ativo = registros.keys().next().value;
    const novaFicha = registros.get(ativo)?.ficha;
    if (novaFicha && novaFicha !== ficha) {
      ficha = novaFicha;
      limparSimulacao();
    }
    salvarLocal();
    renderizar();
    navegar();
  } catch {} finally {
    buscando = false;
    atualizarStatus();
    for (const item of registros.values()) if (item.pendente) void enviarFicha(item);
  }
}

async function enviarFicha(item) {
  if (!nuvem || envios.has(item.id) || item.conflito) return;
  envios.add(item.id);
  atualizarStatus();
  try {
    while (item.pendente) {
      const criar = item.id !== 'principal' && !item.revisao;
      const enviada = JSON.stringify(criar ? (item.criacao ??= structuredClone(item.ficha)) : item.ficha);
      salvarLocal();
      const resp = await fetch(api + '?id=' + encodeURIComponent(item.id), {
        method: criar ? 'POST' : 'PUT',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json', ...cabecalhosConta },
        body: corpoFicha(item.revisao, enviada)
      });
      if (contaPrivada && resp.status === 401) { location.replace('/entrar'); return; }
      if (resp.status === 409) {
        item.conflito = true;
        break;
      }
      if (!resp.ok) throw Error('O servidor não salvou a ficha.');
      item.revisao = (await resp.json()).revisao;
      delete item.criacao;
      item.pendente = JSON.stringify(item.ficha) !== enviada;
    }
  } catch {} finally {
    envios.delete(item.id);
    atualizarStatus(salvarLocal());
  }
}

function salvar() {
  const item = registros.get(ativo);
  if (!item) return;
  item.ficha = ficha;
  if (convidado) return;
  item.pendente = true;
  atualizarStatus(salvarLocal());
  void enviarFicha(item);
}

const inventarioUI = montarInventario({
  $, armas, atributos, leitura: Boolean(leituraMestre), tipos: tiposBuff, escapar, icone, sinal, contexto: () => ({ id: ativo, ficha }),
  atualizar(inventario) {
    const registro = registros.get(ativo);
    if (!registro) throw Error('Abra um personagem antes de alterar o inventário.');
    const atualizada = { ...ficha, inventario: normalizarInventario(inventario, armas) };
    if (corpoFicha(registro.revisao, JSON.stringify(atualizada)).length > limiteEnvioFicha)
      throw Error('A ficha atingiu o limite de salvamento. Encurte a descrição ou libere espaço no inventário.');
    ficha = atualizada;
    salvar();
    renderFicha();
    renderResultado();
  },
});

const racasUI = montarRacasUI({
  $, escapar, habilidade, livrosDaFicha, livrosNoEditor, livroPermitido,
  usarDeslocamento(deslocamento) { campo('deslocamento').value = deslocamento; },
});

function cardStat(iconeNome, rotulo, valor, complemento = '') {
  return '<div class="stat stat--' + iconeNome + '"><span class="stat-label">' + icone(iconeNome) + rotulo +
    '</span><strong>' + valor + '</strong>' + complemento + '</div>';
}

function habilidade(iconeNome, titulo, descricao, tags = []) {
  return '<div class="ability"><span class="ability-icon">' + icone(iconeNome) + '</span><div class="ability-copy"><strong>' + titulo
    + '</strong><small>' + descricao + '</small></div><div class="ability-stats">' +
    tags.map(tag => '<span class="chip">' + tag + '</span>').join('') + '</div></div>';
}

function rotuloClasses(regras) {
  if (regras.classesAtivas.length > 1) return regras.classesAtivas.map(item => item.classe.nome + ' ' + item.nivel).join(' / ');
  return regras.classe.nome + (regras.subclasse ? ' · ' + regras.subclasse.nome : '');
}

function exibirRetrato(id, retrato) {
  const elemento = $(id);
  elemento.hidden = !retrato;
  if (!retrato) elemento.removeAttribute('src');
  else if (elemento.getAttribute('src') !== retrato) elemento.src = retrato;
}

function renderFicha() {
  const r = calcular(ficha);
  const reservas = estadoDasSubclasses(ficha).recursos;
  inventarioUI.renderizar(ficha, r);
  renderMagiasFicha(r);
  racasUI.renderizar(ficha, r.nivelTotal);
  renderEspacos('ficha',r);
  renderSaldosFicha(r, reservas);
  $('nome-heroi').textContent = ficha.nome;
  $('campanha-heroi').hidden = !contaPrivada;
  $('campanha-heroi').textContent = rotuloCampanha(ficha.campanha);
  exibirRetrato('retrato-personagem', ficha.retrato);
  $('subir-nivel').disabled = r.nivelTotal >= 20;
  $('subir-nivel').title = $('subir-nivel').disabled ? 'Nível máximo atingido' : '';
  $('classe-heroi').innerHTML = icone('shield') + escapar(rotuloClasses(r)) + ' <span aria-hidden="true">·</span> Nível ' + r.nivelTotal;
  $('avatar').textContent = ficha.nome.split(/\s+/).slice(0, 2).map(nome => nome[0]).join('').toUpperCase();
  $('resumo').innerHTML = [
    cardStat('heart', 'Pontos de vida', ficha.pv + '<small> / ' + ficha.pvMax + '</small>',
      '<meter class="ficha-medidor-pv" min="0" max="' + ficha.pvMax + '" value="' + ficha.pv + '" aria-hidden="true"></meter>' +
      (ficha.pvTemp ? '<span class="ficha-pv-temporarios">+' + ficha.pvTemp + ' PV temporários</span>' : '')),
    cardStat('shield', 'Classe de Armadura', r.armadura),
    cardStat('flash', 'Iniciativa', sinal(r.iniciativa)),
    cardStat('badge', 'Proficiência', sinal(r.prof))
  ].join('');
  $('atributos').innerHTML = atributos.map(([id, nome, abreviatura]) =>
    '<div class="attribute" title="' + nome + '"><span>' + abreviatura + '</span><strong>' + ficha[id] +
    '</strong><small>' + sinal(r.mods[id]) + '</small></div>').join('');
  const dano = r.dadoDano + ' ' + sinal(r.bonusDano);
  let lista = habilidade('swords', escapar(r.arma.nome), (r.arma.distancia ? 'Ataque à distância' : 'Ataque corpo a corpo') + ' · Dano ' + r.arma.tipo,
    [sinal(r.acerto + (r.armaSagrada ? r.bonusSagrada : 0)) + ' para acertar', dano,
      ...(r.arma.adicionais || []).map(extra => '+ ' + escapar(textoDanoAdicional(extra)))]);
  if (r.ataques > 1) lista += habilidade('flash', 'Ataque Extra', r.ataques + ' ataques na mesma ação Atacar');
  if (r.aura !== null) lista += habilidade('shield', 'Aura de Proteção', 'Bônus para você e aliados na aura de ' + (r.nivelPaladino < 18 ? '3 m' : '9 m'), [sinal(r.aura)]);
  if (r.odio) lista += habilidade('swords','Aura de Ódio','Bônus aos seus ataques com armas corpo a corpo.',[sinal(r.odio) + ' de dano']);
  if (r.criticoArma < 20) lista += habilidade('swords','Crítico Aprimorado','Acerto crítico em ataques com arma.',[r.criticoArma + '–20 natural']);
  for (const item of r.classesAtivas.filter(item => item.cd !== null)) {
    const titulo = (item.classe.pacto ? 'Magia de Pacto' : 'Conjuração') + (r.classesAtivas.length > 1 ? ' · ' + item.classe.nome : '');
    lista += habilidade('spark', titulo, atributos.find(([id]) => id === item.atributo)[1] + ' como atributo de conjuração',
      ['CD ' + item.cd, sinal(item.acertoMagia) + ' ataque mágico']);
  }
  $('habilidades').innerHTML = '<div class="ability-list">' + lista + '</div>';
  renderProgressao(r, reservas);
  const outras = r.classesAtivas.filter(item => item.id !== 'paladino');
  $('painel-classe').hidden = !outras.length;
  if (outras.length) {
    const reagentes = r.reagentesMax ? '<div class="class-resources">' +
      cartaoRecurso('Reagentes Restauradores', r.reagentes + ' / ' + r.reagentesMax, 'Restauração Menor sem espaço de magia. Recupere os usos no descanso longo.') +
      '</div>' : '';
    const divindade = r.canalClerigo && !r.nivelPaladino ? '<div class="class-resources">' + cartaoCanal(r) + '</div>' : '';
    const marciais = Object.values(reservas).map(rec=>cartaoRecurso(rec.nome,
      saldoRecursoFicha(rec.saldo, rec.max), (rec.dado?'d'+rec.dado+' · ':'')+(rec.curto?'Descanso curto ou longo.':'Descanso longo.')));
    const recursos = [
      r.furiaMax ? cartaoRecurso('Fúria', r.furiaMax === Infinity ? 'Ilimitada' : r.furia + ' / ' + r.furiaMax,
        '+' + r.danoFuria + ' de dano com Força em ataques corpo a corpo com arma. Recupera no descanso longo.') : '',
      r.surtoMax ? cartaoRecurso('Surto de Ação', r.surto + ' / ' + r.surtoMax, 'Recupera no descanso curto ou longo.') : '',
      r.feiticariaMax ? cartaoRecurso('Pontos de feitiçaria', r.feiticaria + ' / ' + r.feiticariaMax,
        ficha.metamagias.map(id=>metamagias[id].nome).join(' · ') || 'Escolha as Metamagias em Editar ficha a partir do nível 3.') : '',
      ...marciais
    ].join('');
    const descanso = recursos && !r.nivelPaladino ? '<div class="resource-actions">' +
      (r.nivelGuerreiro||r.porClasse.feiticeiro?.nivel===20||Object.values(reservas).some(rec=>rec.curto)?
        botaoRecurso('descansoCurto','Descanso curto'):'') +
      botaoRecurso('descansoLongo','Descanso longo') + '</div>' : '';
    $('ficha-classe').innerHTML = divindade + reagentes + (recursos ? '<div class="class-resources">' + recursos + '</div>' : '') +
      descanso + outras.map(item =>
      (r.classesAtivas.length > 1 ? '<h3 class="catalog-group">' + escapar(item.classe.nome) + ' · Nível ' + item.nivel + '</h3>' : '') +
      renderRecursosDeClasse(caracteristicasTasha(ficha,item.id,item.classe.features.filter(habilidade => habilidade.nivel <= item.nivel))) +
      (item.subclasse ? '<h3 class="catalog-group">' + escapar(item.subclasse.nome) + '</h3>' +
        fonteDaSubclasse(item.subclasse) + renderRecursosDeClasse(item.subclasse.recursos.filter(habilidade => habilidade.nivel <= item.nivel&&!(item.id==='clerigo'&&temOpcional(ficha,'golpesAbencoados')&&/^(Divine Strike|Potent Spellcasting|Golpe Divino|Conjuração Potente)/i.test(habilidade.original||habilidade.nome)))) : '')).join('');
  }
}

function saldoRecursoFicha(saldo, max) {
  return max === Infinity ? 'Sem limite' : saldo + ' / ' + max;
}

function renderSaldosFicha(regras, reservas) {
  const principais = [
    [habilidadesTurno.imposicao.nome, regras.imposicao, regras.imposicaoMax, 'PV'],
    ['Canalizar Divindade', regras.canal, regras.canalMax],
    ['Sentido Divino', regras.sentido, regras.sentidoMax],
    ['Fúria', regras.furia, regras.furiaMax],
    ['Surto de Ação', regras.surto, regras.surtoMax],
    ['Pontos de feitiçaria', regras.feiticaria, regras.feiticariaMax],
    ['Reagentes Restauradores', regras.reagentes, regras.reagentesMax],
    ...['formaSelvagem', 'inspiracaoBardo', 'ki', 'folego', 'superioridade', 'recuperacaoArcana', 'lampejoGenialidade']
      .map(id => reservas[id]).filter(Boolean).map(({ nome, saldo, max }) => [nome, saldo, max]),
  ].filter(([, , max]) => max > 0);
  $('saldos-classe-ficha').innerHTML = principais.map(([nome, saldo, max, unidade]) =>
    '<div class="ficha-saldo"><span>' + escapar(nome) + '</span><strong>' + saldoRecursoFicha(saldo, max) +
    (unidade ? ' <small>' + unidade + '</small>' : '') + '</strong></div>').join('');
  $('saldos-classe-ficha').hidden = !principais.length;
  $('recursos-ficha').hidden = !principais.length && $('espacos-ficha').hidden;
}

function renderInicio() {
  $('personagens').innerHTML = [...registros.values()].map(({ id, ficha: dados }) => {
    const regras = calcular(dados);
    const iniciais = dados.nome.split(/\s+/).slice(0, 2).map(parte => parte[0]).join('').toUpperCase();
    return '<button type="button" class="character-card" data-personagem="' + escapar(id) + '">' +
      '<span class="character-avatar" aria-hidden="true">' + escapar(iniciais) + '</span>' +
      '<span class="character-details"><strong>' + escapar(dados.nome) + '</strong><span>' +
      escapar(rotuloClasses(regras)) + ' · Nível ' + regras.nivelTotal + '</span>' +
      (contaPrivada ? '<span>' + rotuloCampanha(dados.campanha) + '</span>' : '') + '</span>' +
      '<span class="character-hp">' + icone('heart') + '<span>' + dados.pv + ' / ' + dados.pvMax + ' PV</span></span>' +
      '<span class="character-arrow" aria-hidden="true">›</span></button>';
  }).join('');
  $('sem-personagens').hidden = registros.size > 0;
}

function renderRecursosDeClasse(itens) {
  return '<div class="reference-list">' + itens.map(item => '<details><summary>Nível ' + item.nivel + ' · ' +
    escapar(item.nome) + '</summary><p>' + escapar(item.efeito) + '</p></details>').join('') + '</div>';
}

function fonteDaSubclasse(subclasse) {
  const livro = livrosOficiais[subclasse.livro] || livrosDeSubclasses[subclasse.livro];
  return livro ? '<p class="class-book-ref">' + escapar(livro.nome) + '</p>' : '';
}

function secaoCompendio(titulo, conteudo, aberta = false) {
  return '<details class="willow-detalhe"' + (aberta ? ' open' : '') + '><summary>' + icone('book') + '<span>' +
    escapar(titulo) + '</span></summary><div class="willow-detalhe-conteudo">' + conteudo + '</div></details>';
}

function renderCompendio() {
  const id = $('classe-compendio').value;
  const painel = $('ficha-compendio');
  const classe = classes[id];
  if (!classe) return;
  const usaLivros = $('edicao-classes').value === 'livros';
  const fonteClasse = id === 'artifice' ? fonteArtifice : 'SRD 5.1';
  const cabecalho = '<div class="panel willow-classe"><div class="willow-ornamento" aria-hidden="true">✦</div><h3>' +
    escapar(classe.nome) + '</h3>' + (usaLivros ? '' : '<span class="chip">' + escapar(fonteClasse) + '</span>') + '</div>';
  if (usaLivros) {
    const porLivro = Map.groupBy(referenciasDeSubclasse(id), item => item.livro);
    const artifice = id === 'artifice' ? '<p class="panel class-book-ref">O Artífice usa a progressão de Tasha’s Cauldron of Everything. ' +
      '<a href="https://www.dndbeyond.com/posts/908-artificer-101-alchemist-from-tashas-cauldron-of" target="_blank" rel="noopener">Consultar o Alquimista</a>.</p>' : '';
    painel.innerHTML = cabecalho + artifice + [...porLivro].map(([idLivro, itens], i) => {
      const livro = livrosOficiais[idLivro] || livrosDeSubclasses[idLivro];
      const fonte = livro.link ? '<a class="class-book-ref" href="' + escapar(livro.link) +
        '" target="_blank" rel="noopener">Consultar livro</a>' : '';
      return secaoCompendio(livro.nome, fonte + '<ul class="willow-referencias">' + itens.map(item =>
        '<li><strong>' + escapar(item.nome) + '</strong>' +
        (item.pagina ? '<span>PDF p. ' + escapar(item.pagina) + '</span>' : '') + '</li>').join('') + '</ul>', i === 0);
    }).join('') + (!porLivro.size && !artifice ? '<p class="panel empty-list">Nenhuma referência encontrada para esta classe.</p>' : '');
    return;
  }
  const opcionais = opcionaisDeClasses([{ classe: id, nivel: 20 }]).map(([, opcao]) => opcao);
  painel.innerHTML = cabecalho + secaoCompendio('Habilidades de classe', renderRecursosDeClasse(classe.features), true) +
    (opcionais.length ? secaoCompendio('Características opcionais de Tasha', renderRecursosDeClasse(opcionais)) : '') +
    Object.values(classe.subclasses).map(sub =>
      secaoCompendio(sub.nome, fonteDaSubclasse(sub) + renderRecursosDeClasse(sub.recursos))).join('');
}

function listarClassesCompendio() {
  const select = $('classe-compendio');
  const anterior = select.value;
  select.innerHTML = Object.entries(classes).map(([id, classe]) => opcao(id, classe.nome)).join('');
  select.value = [...select.options].some(item => item.value === anterior) ? anterior : ficha.classe;
  renderCompendio();
}

function cartaoRecurso(titulo, saldo, detalhe, controle = '') {
  return '<div class="class-resource"><strong>' + titulo + '</strong><span>' + saldo + '</span><small>' + detalhe + '</small>' +
    (controle ? '<div class="resource-actions">' + controle + '</div>' : '') + '</div>';
}

function botaoRecurso(id, rotulo, disponivel = true) {
  return '<button class="button subtle" type="button" data-recurso="' + id + '"' + (disponivel ? '' : ' disabled') + '>' + rotulo + '</button>';
}

function cartaoCanal(r) {
  return cartaoRecurso('Canalizar Divindade', r.canal + ' / ' + r.canalMax,
    'Reserva compartilhada entre os efeitos de Canalizar Divindade. Recupere no descanso curto ou longo.',
    botaoRecurso('canal', 'Registrar uso', r.canal > 0) + (r.armaSagrada ? botaoRecurso('fimSagrada', 'Encerrar Arma Sagrada') : '') +
      (!r.nivelPaladino ? botaoRecurso('descansoCurto', 'Descanso curto', ficha.recursos.canal > 0) : ''));
}

function renderProgressao(r, reservas) {
  $('painel-paladino').hidden = !r.nivelPaladino;
  if ($('painel-paladino').hidden) return;
  const rsrc = ficha.recursos;
  let lista = cartaoRecurso(habilidadesTurno.imposicao.nome, r.imposicao + ' / ' + r.imposicaoMax + ' PV', 'Use no simulador ou registre pontos usados na mesa.',
    '<label class="form-field">Pontos usados<input id="gasto-imposicao" type="number" value="5" min="1" max="' + r.imposicao + '"' +
    (r.imposicao ? '' : ' disabled') + '></label>' + botaoRecurso('imposicao', 'Registrar', r.imposicao > 0));
  if (r.canalMax) {
    lista += cartaoCanal(r);
  }
  lista += cartaoRecurso('Sentido Divino', r.sentido + ' / ' + r.sentidoMax, 'Usa uma ação. Recupere os usos no descanso longo.',
    botaoRecurso('sentido', 'Registrar uso', r.sentido > 0));
  if (r.nimbus) {
    lista += cartaoRecurso('Nimbus Sagrado', rsrc.nimbus ? '0 / 1' : '1 / 1', 'Recupere no descanso longo.',
      botaoRecurso('nimbus', 'Registrar uso', !rsrc.nimbus));
  }
  lista += '<div class="resource-actions">' + botaoRecurso('descansoCurto', 'Descanso curto', rsrc.canal > 0 || r.armaSagrada ||
    ficha.pactoGasto > 0 || rsrc.efeitos.length > 0 || rsrc.surtoGasto > 0 ||
    Object.values(reservas).some(rec=>rec.curto&&rec.gasto) || temOpcional(ficha,'armaDedicada') ||
    temOpcional(ficha,'exploradorHabil')&&r.porClasse.patrulheiro?.nivel>=10&&ficha.exaustao>0 ||
    r.porClasse.feiticeiro?.nivel === 20 && rsrc.pontosFeiticariaGastos > 0) +
    botaoRecurso('descansoLongo', 'Descanso longo') + '</div>';
  $('recursos-paladino').innerHTML = lista;
  const juramento = r.porClasse.paladino?.subclasse;
  $('progressao').innerHTML = (juramento ? '<h3 class="catalog-group">' + escapar(juramento.nome) + '</h3>' + fonteDaSubclasse(juramento) : '') +
    '<div class="ability-list">' + r.habilidades.map(item => habilidade('spark', item.nome,
    item.nome === 'Estilo de Luta' && r.estilo ? estilos[r.estilo].nome + ' · ' + estilos[r.estilo].efeito :
    item.efeito, ['Nv. ' + item.nivel, item.tipo])).join('') + '</div>' + renderRecursosDeClasse(caracteristicasTasha(ficha,'paladino',[]));
}

const termo = valor => valor.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().trim();
function cartasEspacos(regras,previa) {
  return saldosEspacosMagia(ficha,regras,previa).map(({circulo,pacto,disponivel,total})=>{
    const rotulo=(pacto?'Pacto · ':'')+circulo+'º círculo';
    return '<div class="slot"'+(disponivel?'':' data-esgotado')+'>'+rotulo+'<strong aria-label="'+
      disponivel+' de '+total+' disponíveis">'+disponivel+' / '+total+'</strong></div>';
  }).join('');
}

function renderEspacos(painel,regras,previa) {
  const html=cartasEspacos(regras,previa);
  $('espacos-'+painel).hidden=!html;
  const saldo=$('saldo-espacos-'+painel);
  if(saldo.innerHTML!==html) saldo.innerHTML=html;
}

function renderMagias() {
  const r = calcular(ficha);
  const busca = termo($('buscar').value);
  const classesMagicas = r.classesAtivas;
  const select = $('classe-magias');
  const classeAnterior = select.value;
  select.innerHTML = classesMagicas.map(item => opcao(item.id, item.classe.nome + ' · Nível ' + item.nivel)).join('');
  if (classesMagicas.some(item => item.id === classeAnterior)) select.value = classeAnterior;
  else select.value = classesMagicas.find(item => item.cd !== null)?.id || ficha.classe;
  const classeMagia = select.value || ficha.classe;
  const conjuracao = r.porClasse[classeMagia];
  const catalogo = catalogoPersonagem(ficha, r, classeMagia);
  const preparadas = catalogo.filter(magia => estaPreparada(ficha, r, magia.id, classeMagia));
  const escolhidas = preparadas.filter(magia => magia.nivel > 0 && !conjuracao.sempre.has(magia.id)).length;
  const truques = preparadas.filter(magia => magia.nivel === 0 && !conjuracao.sempre.has(magia.id)).length;
  const origem = $('origem-magias').value;
  const editavel = Boolean(ativo);
  $('so-preparadas').disabled = !editavel;
  $('classe-magias-campo').hidden = !editavel || classesMagicas.length < 2;
  let slots = cartasEspacos(r);
  if (ficha.pactoGasto || (r.somentePacto && ficha.gastos.some(Boolean))) {
    slots += '<button type="button" class="button subtle" data-descanso="curto">Descanso curto</button>';
  }
  if (ficha.pactoGasto || ficha.gastos.some((gasto,i)=>gasto>0&&r.slots[i]))
    slots += '<button type="button" class="button subtle" data-descanso="longo">Descanso longo</button>';
  $('espacos-grimorio').hidden = !(editavel && origem === 'ficha' && slots);
  $('slots').innerHTML = $('espacos-grimorio').hidden ? '' : slots;
  const somenteLivro = $('livro-magias').value;
  const filtroClasse = $('classe-catalogo-magias').value;
  const filtroSubclasse = $('subclasse-catalogo-magias').value;
  const opcoes = origem === 'ficha' ? catalogo : magias;
  const circulo = $('circulo-filtro').value;
  const quantidadeFiltros = [somenteLivro, filtroClasse, filtroSubclasse, circulo, editavel && $('so-preparadas').checked].filter(Boolean).length;
  $('filtros-magias-ativos').hidden = !quantidadeFiltros;
  $('filtros-magias-ativos').textContent = quantidadeFiltros === 1 ? '1 filtro ativo' : quantidadeFiltros + ' filtros ativos';
  const permitido = magia => magiaNosLivros(ficha.livrosFicha,magia);
  const filtradas = opcoes.filter(magia => (!circulo || Number(circulo) === magia.nivel) &&
    (!somenteLivro||livrosDaMagia(magia).includes(somenteLivro))&&magiaAtendeAcesso(magia,filtroClasse,filtroSubclasse)&&
    (origem !== 'ficha' || permitido(magia) || estaPreparada(ficha,r,magia.id,classeMagia)) &&
    (!$('so-preparadas').checked || !editavel || estaPreparada(ficha, r, magia.id, classeMagia)) &&
    termo([magia.nome, magia.original, magia.escola, magia.fonte, ...(magia.nomesAlternativos || [])].filter(Boolean).join(' ')).includes(busca))
    .map(magia=>referenciaNoLivro(magia,somenteLivro))
    .sort((a, b) => a.nivel - b.nivel || a.nome.localeCompare(b.nome, 'pt-BR'));
  $('contagem-magias').textContent = origem === 'ficha' && editavel && !somenteLivro && !filtroClasse && !filtroSubclasse && !busca && !circulo && !$('so-preparadas').checked ?
    escolhidas + (escolhidas === 1 ? ' magia' : ' magias') + ' · ' + truques + (truques === 1 ? ' truque' : ' truques') : filtradas.length + ' resultados';
  $('mais-magias').hidden = filtradas.length <= limiteExibicao;
  $('lista-magias').innerHTML = filtradas.slice(0, limiteExibicao).map(magia => {
    const pronta = estaPreparada(ficha, r, magia.id, classeMagia);
    const fixa = conjuracao.sempre.has(magia.id);
    const rotuloFixo = magia.nivel === 0 ? 'Truque da ficha' : 'Sempre preparada';
    const rotulo = pronta ? 'Na ficha' : 'Adicionar';
    const verbo = pronta ? 'Remover' : 'Adicionar';
    const controle = !editavel ? '' : fixa ? '<span class="chip spell-fixed">' + rotuloFixo + '</span>' :
      !pronta&&!permitido(magia) ? '<span class="chip spell-fixed">Fora dos livros da ficha</span>' :
      '<button class="spell-action" type="button" data-magia="' + magia.id +
      '" aria-label="' + verbo + ' ' + escapar(magia.nome) + '" aria-pressed="' + pronta + '">' + rotulo + '</button>';
    const metadados = [magia.nivel ? magia.nivel + 'º círculo' : 'Truque', magia.escola, magia.tempo,
      magia.concentracao ? 'Concentração' : '', editavel && podeConjurar(r, magia, classeMagia) ?
        (magia.simulavel || modeloDanoMagia(magia) || perfilControleMagia(magia) || eventosDeDano(magia).length || modeloBuff(magia) || modeloInvocacao(magia) || truqueComArma(magia) || ['bencao','escudoFe','srd14-haste'].includes(magia.id) ?
          'Simulável' : tipoDeConjuracao(magia) ? 'Registro no turno' : 'Consulta') : ''].filter(Boolean).join(' · ');
    const descricao = magia.descricao || magia.efeito;
    const resumo = magia.efeito || descricao.split(/\n\s*\n/)[0];
    const trecho = resumo.length > 260 ? resumo.slice(0, 260).replace(/\s+\S*$/, '') + '…' : resumo;
    const original = termo(magia.original) === termo(magia.nome) ? '' : magia.original;
    const dados = [original, magia.tempoDetalhe, magia.alcance, magia.componentes, magia.duracao].filter(Boolean).join(' · ');
    const detalhes = dados || descricao !== trecho ? '<details class="spell-description"><summary>Detalhes da magia</summary>' +
      (dados ? '<p>' + escapar(dados) + '</p>' : '') + (descricao !== trecho ? '<p>' + escapar(descricao) + '</p>' : '') + '</details>' : '';
    return '<article class="spell-row"><div><strong>' + escapar(magia.nome) + '</strong><small class="spell-meta">' +
      escapar(metadados) + '</small>' + renderAcessosMagia(magia,somenteLivro,filtroSubclasse) + '<p>' + escapar(trecho) + '</p>' +
      '</div>' + controle + detalhes + '</article>';
  }).join('') || '<p class="empty-list">Nenhuma magia corresponde aos filtros.</p>';
}

function renderAcessosMagia(magia,livro,subclasse){
  const referencias=referenciasDaMagia(magia,livro).map(ref=>{
    const nome=escapar(ref.nome+(ref.pagina?' · '+(ref.paginaIndice?'índice PDF p. ':'PDF p. ')+ref.pagina:''));
    return ref.selecionado?'<b>'+nome+'</b>':nome;
  });
  const classesBase=magia.classes.map(nomeDaClasse).sort((a,b)=>a.localeCompare(b,'pt-BR'));
  const opcionais=listasOpcionaisDaMagia(magia).map(nomeDaClasse).sort((a,b)=>a.localeCompare(b,'pt-BR'));
  const acessos=acessosDaMagia(magia);
  const subclasses=acessos.map(a=>{
    const nome=escapar(a.nome+(a.subtipo?' ('+a.subtipo+')':''));
    return a.chave===subclasse?'<b>'+nome+'</b>':nome;
  });
  const linha=(rotulo,dados)=>dados.length?'<div><dt>'+rotulo+'</dt><dd>'+dados.join(' · ')+'</dd></div>':'';
  const viaSubclasses=subclasses.length>5&&!subclasse?'<div><dt>Subclasses</dt><dd><details><summary>'+subclasses.length+' opções</summary><span>'+subclasses.join(' · ')+'</span></details></dd></div>':linha('Subclasses',subclasses);
  return '<dl class="spell-access">'+linha('Classes',classesBase.map(escapar))+
    linha('Listas opcionais de Tasha',opcionais.map(escapar))+viaSubclasses+linha('Livros',referencias)+'</dl>';
}

function renderFiltroSubclassesMagias(){
  const filtro=$('subclasse-catalogo-magias');
  const atual=filtro.value;
  const porClasse=$('classe-catalogo-magias').value;
  filtro.innerHTML=opcao('','Todas as subclasses')+Object.entries(classes).flatMap(([id,classe])=>{
    if(porClasse&&id!==porClasse) return [];
    const opcoes=Object.entries(classe.subclasses).map(([chave,subclasse])=>opcao(id+':'+chave,escapar(subclasse.nome))).join('');
    return opcoes?['<optgroup label="'+escapar(classe.nome)+'">'+opcoes+'</optgroup>']:[];
  }).join('');
  if([...filtro.options].some(op=>op.value===atual)) filtro.value=atual;
}

function renderAcoes() {
  const r = calcular(ficha);
  const anterior = $('acao').value;
  const restauracao = 'srd14-lesser-restoration';
  const grupo = (rotulo, html) => html ? '<optgroup label="' + rotulo + '">' + html + '</optgroup>' : '';
  const efeitos = (turno?.aplicado ? ficha.recursos : efeitosDoTurno(ficha, turno)).efeitos;
  const temEfeito = original => efeitos.some(efeito => magias.find(item => item.id === efeito.id)?.original === original);
  const moverMarca = efeitosSimulados().filter(item => item.modelo.gatilho.startsWith('marca'))
    .filter(item => item.original !== 'Bestow Curse')
    .map(item => opcao('transferir:' + item.id, 'Transferir · ' + escapar(item.magia.nome))).join('');
  const comandos = invocacoesDoTurno(ficha,turno).filter(item=>item.modelo.comando && item.invocacao)
    .map(item=>opcao('comandar:'+item.id,'Comandar · '+escapar(item.magia.nome))).join('');
  const porTipo = (tipos, acelerar = false) => r.classesAtivas.map(item => {
    const preparadas = catalogoPersonagem(ficha, r, item.id).filter(magia => tipos.includes(tipoDeConjuracao(magia)) &&
      estaPreparada(ficha, r, magia.id, item.id) && podeConjurar(r, magia, item.id));
    const opcoes = preparadas.map(magia => opcao(valorMagia(item.id, (acelerar ? 'acelerada:' : '') + magia.id),
      escapar((acelerar ? 'Acelerar · ' : '') + magia.nome))).join('');
    return grupo(acelerar ? 'Magia Acelerada · ' + item.classe.nome : r.classesAtivas.length > 1 ? item.classe.nome : 'Magias preparadas', opcoes);
  }).join('');
  const ativos = opcoesDanoAtivo(ficha, turno?.aplicado ? null : turno);
  const porEconomia = tipo => ativos.filter(item => item.evento.economia === tipo)
    .map(item => opcao(item.id, escapar(item.magia.nome + ' · ' + item.evento.nome))).join('');
  const poderes = (economia,canal) => acoesDeSubclasse(ficha,turno,economia).filter(p=>canal===undefined || Boolean(p.canal)===canal)
    .map(p=>opcao(p.id,escapar(p.nome))).join('');
  $('acao').innerHTML = opcao('arma', 'Atacar · ' + escapar(r.arma.nome)) +
    (temEfeito('Shadow Blade') ? opcao('arma-sombria','Atacar · Lâmina Sombria') : '') +
    grupo('Habilidades do paladino', (r.nivelPaladino ? opcao('imposicao', habilidadesTurno.imposicao.nome) + opcao('sentido', 'Sentido Divino') : '') +
      (r.nimbus ? opcao('nimbus', 'Nimbus Sagrado') : '')) +
    grupo('Canalizar Divindade', (r.podeArmaSagrada ? opcao('sagrada', 'Arma Sagrada') + opcao('repelir', 'Expulsar os Profanos') : '') +
      (r.canalClerigo ? opcao('expulsarMortos', 'Expulsar Mortos-vivos') : '') + poderes('acao',true)) +
    grupo('Subclasse',poderes('acao',false)) +
    grupo('Poções do inventário', pocoesDisponiveis(ficha, turno)
      .map(item => opcao('pocao:' + item.id, escapar(item.nome) + ' · ' + item.disponiveis + ' un.')).join('')) +
    grupo('Habilidades do alquimista', r.reagentes && !estaPreparada(ficha, r, restauracao, 'artifice') ?
      opcao(valorMagia('artifice', restauracao), 'Restauração Menor · Reagentes Restauradores') : '') +
    grupo('Efeitos ativos', (temEfeito('Flame Blade') ? opcao('atacar:lamina-flamejante', 'Atacar com Lâmina Flamejante') : '') +
      porEconomia('acao')) + porTipo(['acao']);
  if ([...$('acao').options].some(item => item.value === anterior)) $('acao').value = anterior;
  const bonusAnterior = $('acao-bonus').value;
  const emFuria = efeitosDoTurno(ficha,turno?.aplicado ? null : turno).furiaRodadas > 0;
  const estadoClasse = estadoDasSubclasses(ficha,turno).efeitos;
  const magiasAnciao = estadoClasse.campeaoAnciao && r.porClasse.paladino ? catalogoPersonagem(ficha,r,'paladino').filter(m=>
    tipoDeConjuracao(m)==='acao' && estaPreparada(ficha,r,m.id,'paladino') && podeConjurar(r,m,'paladino')).map(m=>
    opcao(valorMagia('paladino','anciao:'+m.id),escapar(m.nome))).join('') : '';
  const magiasSelvagens=estadoClasse.surtoAcelera?r.classesAtivas.flatMap(c=>catalogoPersonagem(ficha,r,c.id).filter(m=>
    tipoDeConjuracao(m)==='acao'&&estaPreparada(ficha,r,m.id,c.id)&&podeConjurar(r,m,c.id)).map(m=>
      opcao(valorMagia(c.id,'selvagem:'+m.id),escapar(m.nome)))).join(''):'';
  const encarnacao=estadoDasSubclasses(ficha,turno).recursos.incorporacaoLei?.saldo;
  const magiasLei=encarnacao>0?r.classesAtivas.flatMap(classe=>catalogoPersonagem(ficha,r,classe.id).filter(m=>
    m.nivel&&m.escola==='Encantamento'&&tipoDeConjuracao(m)==='acao'&&estaPreparada(ficha,r,m.id,classe.id)&&
    podeConjurar(r,m,classe.id)).map(m=>opcao(valorMagia(classe.id,'lei:'+m.id),escapar(m.nome)))).join(''):'';
  $('acao-bonus').innerHTML = opcao('', 'Escolha uma ação bônus') +
    grupo('Bárbaro',r.furiaMax ? (emFuria ? opcao('fimFuria','Encerrar Fúria') : opcao('furia','Fúria')) : '') +
    grupo('Canalizar Divindade',poderes('bonus',true)) + grupo('Habilidades de classe',poderes('bonus',false)) +
    grupo('Efeitos ativos',
      (temEfeito('Spiritual Weapon') ? opcao('atacar:arma-espiritual', 'Atacar com Arma Espiritual') : '') +
      (temEfeito('Aura of Vitality')?opcao('curar:aura-vitalidade','Aura de Vitalidade · Curar'):'')+moverMarca + comandos + porEconomia('bonus')) +
    porTipo(['bonus']) + grupo('Campeão Ancião',magiasAnciao) + grupo('Surto de Magia Selvagem',magiasSelvagens) + grupo('Encarnação da Lei',magiasLei) +
    (ficha.metamagias.includes('acelerada') && saldoFeiticaria(ficha,turno) >= 2 ? porTipo(['acao'],true) : '');
  if ([...$('acao-bonus').options].some(item => item.value === bonusAnterior)) $('acao-bonus').value = bonusAnterior;
  const anteriorReacao = $('acao-reacao').value;
  $('acao-reacao').innerHTML = opcao('', 'Escolha uma reação') + grupo('Habilidades de subclasse',poderes('reacao')) + porTipo(['reacao']);
  $('acao-reacao').value = [...$('acao-reacao').options].some(item => item.value === anteriorReacao) ? anteriorReacao : '';
  $('simular-reacao').hidden = $('acao-reacao').options.length <= 1;
}

function valorMagia(origem, id) {
  return ficha.multiclasse.length ? origem + '/' + id : id;
}

function escolhaSimulador(valor) {
  const [primeiro, segundo] = valor.split('/');
  return segundo ? { id: segundo, origem: primeiro } : { id: primeiro, origem: ficha.classe };
}

const truqueComArma = magia => ['Booming Blade','Green-Flame Blade'].includes(magia?.original);
const magiasEmReuso = { 'atacar:arma-espiritual':'Spiritual Weapon', 'atacar:lamina-flamejante':'Flame Blade','curar:aura-vitalidade':'Aura of Vitality' };
const opcoesDefesa = () => Object.entries(textoDefesa).map(([valor,texto]) => opcao(valor,texto)).join('');
const rotuloTipo = tipo => tipo.charAt(0).toUpperCase() + tipo.slice(1);
const efeitosSimulados = () => buffsDaFicha(ficha, turno?.aplicado ? null : turno);

function renderConfigInvocacao(painel,magia,circulo,necromante=false) {
  const modelo = modeloInvocacao(magia);
  painel.hidden = !modelo;
  const chave = (magia?.id || '') + '/' + circulo + '/' + necromante;
  if (painel.dataset.escolha !== chave) {
    painel.dataset.escolha = chave;
    painel.replaceChildren();
  }
  if (!modelo) return;
  const formas = formasDaInvocacao(magia,circulo);
  const campo = (rotulo,conteudo)=>'<label class="form-field">'+rotulo+conteudo+'</label>';
  const input = (nome,valor,min,max)=>'<input data-inv="'+nome+'" type="number" value="'+valor+'" min="'+min+'" max="'+max+'" inputmode="numeric" required>';
  if (!painel.firstElementChild) painel.innerHTML = '<div class="form-row">'+
    campo('Forma da criatura','<select data-inv="forma">'+formas.map(forma=>opcao(escapar(forma.id),
      escapar(forma.nome)+(forma.nd!==undefined?' · ND '+forma.nd:''))).join('')+'</select>')+
    campo('Quantidade em jogo',input('quantidade',1,1,32))+'</div>'+
    '<div data-cadastro class="form-row">'+
    campo('Nome na ficha oficial','<input data-inv="nome" maxlength="55" required>')+
    campo('Nível de desafio','<input data-inv="nd" type="number" min="0" max="30" step="0.125" value="0" required inputmode="decimal">')+
    campo('Rolagem','<select data-inv="teste">'+opcao('ataque','Jogada de ataque')+
      Object.entries(nomesResistencia).map(([id,nome])=>opcao(id,'Resistência de '+nome)).join('')+'</select>')+
    campo('Bônus de ataque ou CD',input('bonus',5,-10,40))+
    campo('Ataques na ação',input('ataques',1,1,6))+
    campo('Quantidade de dados',input('qtdDados',1,0,30))+
    campo('Dado','<select data-inv="dado">'+[4,6,8,10,12,20].map(n=>opcao(n,'d'+n)).join('')+'</select>')+
    campo('Bônus fixo de dano',input('fixo',0,-20,50))+
    campo('Tipo de dano','<select data-inv="tipo">'+tiposDeInvocacao.map(tipo=>opcao(tipo,rotuloTipo(tipo))).join('')+'</select>')+
    '<label class="check-row"><input type="checkbox" data-inv="metade"> Resistiu e sofre metade</label>'+
    (modelo.tipo?.match(/beast|fey/)?campo('PV da ficha oficial',input('pvBase',0,0,999))+
      campo('Dados de vida da criatura',input('dadosVida',0,0,40))+
      '<label class="check-row"><input type="checkbox" data-inv="natural"> O ataque usa uma arma natural</label>':'')+'</div>'+
    (modelo.independente?'<label class="check-row"><input type="checkbox" data-inv="independente"> A montaria age de forma independente</label>':'')+
    (modelo.familiar?'<label class="check-row"><input type="checkbox" data-inv="corrente"> Usa as regras do Pacto da Corrente de 2014</label>':'');
  const select=painel.querySelector('[data-inv=forma]');
  const nd=painel.querySelector('[data-inv=nd]');
  const quantidade=painel.querySelector('[data-inv=quantidade]');
  const atualizar=()=>{
    const cadastro=select.value==='cadastro';
    const dados=painel.querySelector('[data-cadastro]');
    dados.hidden=!cadastro;
    dados.querySelectorAll('input,select').forEach(el=>{el.disabled=!cadastro});
    const codigo = cadastro ? Number(nd.value) : formas.find(forma=>forma.id===select.value)?.nd || 0;
    quantidade.max=limiteDaInvocacao(magia,circulo,select.value,codigo,necromante);
    if (quantidade.max>0 && Number(quantidade.value)>Number(quantidade.max)) quantidade.value=quantidade.max;
  };
  select.onchange=atualizar;
  nd.oninput=atualizar;
  atualizar();
}

function lerInvocacao(painel) {
  return Object.fromEntries([...painel.querySelectorAll('[data-inv]')].filter(campo=>!campo.disabled)
    .map(campo=>[campo.dataset.inv,campo.type==='checkbox'?campo.checked:campo.value]));
}

function renderBuffMagia(painel, magia, transferir = false) {
  const modelo = modeloBuff(magia);
  const marca = modelo?.gatilho.startsWith('marca') && magia.original !== 'Bestow Curse';
  const chave = (magia?.id || '') + (transferir ? '/transferir' : '');
  painel.hidden = !(marca || modelo?.tipos || modelo?.opcoes);
  if (painel.dataset.magia === chave) return;
  painel.dataset.magia = chave;
  painel.innerHTML = (marca ? '<label class="form-field">' + (transferir ? 'Nome do novo alvo' : 'Nome do alvo marcado') +
    '<input data-buff="alvoBuff" maxlength="48" required></label>' : '') +
    (modelo?.tipos ? '<label class="form-field">Tipo de dano<select data-buff="tipoBuff">' +
      modelo.tipos.map(tipo => opcao(tipo, rotuloTipo(tipo))).join('') + '</select></label>' : '') +
    (modelo?.opcoes ? '<label class="form-field">Efeito<select data-buff="escolhaBuff">' +
      modelo.opcoes.map(escolha => opcao(escolha, escolha)).join('') + '</select></label>' : '') +
    (magia?.original==='Bestow Curse'?seletorAtributoMaldicao('data-buff'):'');
  if(magia?.original==='Bestow Curse') mostrarAtributoMaldicao(painel,'data-buff');
}

function seletorAtributoMaldicao(campo) {
  return '<label class="form-field" hidden>Atributo amaldiçoado<select '+campo+'="atributoMaldicao">'+
    atributos.map(([k,n])=>opcao(k,n)).join('')+'</select></label>';
}

function mostrarAtributoMaldicao(painel,campo) {
  const escolha=painel.querySelector('['+campo+'=escolhaBuff]');
  const atributo=painel.querySelector('['+campo+'=atributoMaldicao]');
  const mostrar=()=>{atributo.parentElement.hidden=escolha.value!=='Desvantagem em testes e resistências de atributo';};
  escolha.onchange=mostrar;
  mostrar();
}

function lerBuff(painel) {
  return Object.fromEntries([...painel.querySelectorAll('[data-buff]')].map(campo => [campo.dataset.buff, campo.value]));
}

function lerDefesas(painel) {
  return Object.fromEntries([...painel.querySelectorAll('[data-tipo]')].map(campo => [campo.dataset.tipo, campo.value]));
}

function renderDefesas(painel, tipos) {
  const chaves = [...new Set(tipos.filter(Boolean))];
  painel.hidden = !chaves.length;
  if (painel.dataset.tipos === chaves.join('/')) return;
  painel.dataset.tipos = chaves.join('/');
  const anteriores = lerDefesas(painel);
  painel.querySelector('.form-row').innerHTML = chaves.map(tipo => '<label class="form-field">' + rotuloTipo(tipo) +
    '<select data-tipo="' + tipo + '">' + opcoesDefesa() + '</select></label>').join('');
  painel.querySelectorAll('[data-tipo]').forEach(select => { select.value = anteriores[select.dataset.tipo] || 'normal'; });
}

function lerAlvosDeDano(painel) {
  return [...painel.querySelectorAll('.damage-target')].map(linha => ({
    ...Object.fromEntries([...linha.querySelectorAll('[data-campo]')].map(campo =>
      [campo.dataset.campo, campo.type === 'checkbox' ? campo.checked : campo.value])),
    defesas:Object.fromEntries([...linha.querySelectorAll('[data-tipo-alvo]')].map(campo => [campo.dataset.tipoAlvo,campo.value]))
  }));
}

function lerDano(painel) {
  const alvos = lerAlvosDeDano(painel);
  return painel.dataset.manual === 'true' ?
    { danoManual: painel.querySelector('details')?.open ? alvos : [] } :
    { alvosMagia:alvos, tipoDano:painel.querySelector('[data-tipo]')?.value,
      tipoEscala:painel.querySelector('[data-tipo-escala]')?.value,
      semImpacto:Boolean(painel.querySelector('[data-sem-impacto]')?.checked),
      condicao:Boolean(painel.querySelector('[data-condicao]')?.checked) };
}

function renderMagiaComMeta(tipo, magia, regras, custo, reuso, ativo, soEfeito, acelerada = false) {
  const painel = $('metamagia-' + tipo);
  const alvo = soEfeito || magia;
  const disponiveis = reuso ? [] : opcoesMetamagia(ficha,alvo,custo,turno);
  const opcoes = acelerada ? [] : disponiveis.filter(item => item.id !== 'acelerada');
  const chave = (alvo?.id || '') + '/' + acelerada + '/' + disponiveis.map(item=>item.id + item.pontos).join('/');
  if (painel.dataset.chave !== chave) {
    const anterior = painel.querySelector('select')?.value;
    const mesmaMagia = painel.dataset.chave?.split('/')[0] === alvo?.id;
    painel.dataset.chave = chave;
    painel.innerHTML = opcoes.length ? '<label class="form-field">Metamagia<select data-meta>' + opcao('','Sem Metamagia') +
      opcoes.map(item => opcao(item.id,item.nome + ' · ' + item.pontos + ' ponto(s)')).join('') + '</select></label>' : '';
    if (mesmaMagia && opcoes.some(item => item.id === anterior)) painel.querySelector('select').value = anterior;
  }
  const meta = painel.querySelector('[data-meta]')?.value || '';
  const saldo = saldoFeiticaria(ficha,turno) - (acelerada ? 2 : opcoes.find(item=>item.id === meta)?.pontos || 0);
  const combinaveis = meta || acelerada ? disponiveis.filter(item=>item.id !== meta && item.pontos <= saldo &&
    ['potencializada','perseguidora'].includes(item.id)) : [];
  painel.hidden = !(opcoes.length || combinaveis.length);
  const lista = painel.querySelector('[data-meta-combos]');
  const ids = combinaveis.map(item=>item.id).join(',');
  if (lista?.dataset.metaCombos !== ids) {
    const marcadas = [...(lista?.querySelectorAll('input:checked') || [])].map(el=>el.value);
    lista?.remove();
    if (ids) painel.insertAdjacentHTML('beforeend','<div data-meta-combos="' + ids + '" class="form-row">' + combinaveis.map(item =>
      '<label class="check-row"><input type="checkbox" data-meta-combo value="' + item.id + '"' +
      (marcadas.includes(item.id) ? ' checked' : '') + '> Combinar com ' + item.nome + ' · ' + item.pontos + ' ponto(s)</label>').join('') + '</div>');
  }
  const extra = painel.querySelector('[data-meta-extra]');
  if (extra?.dataset.metaExtra !== meta) {
    extra?.remove();
    if (meta === 'transmutada') {
      const tipos = tiposDoPerfil(modeloDanoMagia(magia)).filter(item => elementosTransmutaveis.includes(item));
      painel.insertAdjacentHTML('beforeend','<div data-meta-extra="transmutada" class="form-row">' +
        '<label class="form-field">Trocar tipo<select data-meta-de>' + tipos.map(item=>opcao(item,rotuloTipo(item))).join('') + '</select></label>' +
        '<label class="form-field">Novo tipo<select data-meta-para>' +
        elementosTransmutaveis.map(item=>opcao(item,rotuloTipo(item))).join('') + '</select></label></div>');
      painel.querySelector('[data-meta-para]').value = elementosTransmutaveis.find(item => item !== tipos[0]);
    }
  }
  const potencializar = meta === 'potencializada' || painel.querySelector('[data-meta-combo][value="potencializada"]:checked');
  const dados = painel.querySelector('[data-meta-dados]');
  if (!potencializar) dados?.parentElement.remove();
  else if (!dados) painel.insertAdjacentHTML('beforeend','<label class="form-field">Máximo de dados baixos a relançar' +
    '<input data-meta-dados type="number" min="1" max="' + Math.max(1,regras.mods.car) + '" value="' + Math.max(1,regras.mods.car) + '"></label>');
  renderDanoMagia($('dano-' + tipo),magia,regras,custo,reuso,ativo,meta);
  const m=regras.porClasse.mago, f=regras.porClasse.feiticeiro;
  const c=regras.porClasse.clerigo,b=regras.porClasse.bardo;
  const {id,origem}=escolhaSimulador($({acao:'acao',bonus:'acao-bonus',reacao:'acao-reacao'}[tipo]).value);
  const {efeitos,recursos}=estadoDasSubclasses(ficha,turno);
  const anteriorMF=painel.querySelector('[data-magia-mf]');
  const campos = [];
  const marca=(id,nome)=>campos.push(marcaSubclasse(id,nome));
  const ataqueTasha=(ativo?perfilDeEvento(alvo,ativo.evento):modeloDanoMagia(alvo))?.teste==='ataque';
  if(ataqueTasha) campos.push(...camposAtaquePatrulheiro(regras,efeitos,recursos,{}));
  if(alvo&&!reuso){
    if(alvo.alcance==='Toque'&&homunculoDoTurno(ficha,turno)?.pv>0&&!efeitos.homunculoReacao)
      marca('canalizarHomunculo','Canalizar pelo homúnculo a até 36 m · ele está apto a usar a própria reação');
    const compartilhavel=regras.porClasse.patrulheiro?.subclasseId==='mestre-das-feras'&&regras.porClasse.patrulheiro.nivel>=15&&
      opcoesMagiaCompartilhada(alvo.original);
    if(compartilhavel&&!modeloBuff(alvo)?.tipos&&alvo.original!=='Absorb Elements')
      campos.push('<label class="form-field">Opção da magia<select data-sub="escolhaCompartilhavel">'+
        Object.entries(compartilhavel).map(([id,nome])=>opcao(escapar(id),escapar(nome))).join('')+'</select></label>');
    const perfil=modeloDanoMagia(alvo)||((c||b)&&perfilResistenciaCB(alvo));
    if(perfil?.teste==='ataque'&&temOpcional(ficha,'miraFocada')&&recursos.ki?.saldo>0)
      campos.push(numeroSubclasse('miraFocada','Ki para Mira Focada se errar',0,Math.min(3,recursos.ki.saldo),0));
    if(perfil?.teste==='ataque'&&efeitos.veuNatureza) marca('alvoEnxergaInvisivel','O alvo consegue me ver invisível');
    if(perfil&&!perfil.somenteTeste&&!alvo.nivel&&temOpcional(ficha,'golpesAbencoados')&&!efeitos.golpesAbencoados){
      marca('golpesAbencoados','Golpes Abençoados · acrescentar 1d8 radiante a um alvo ferido');
      campos.push('<label class="form-field">Alvo de Golpes Abençoados, se houver mais de um<input data-sub="alvoGolpesAbencoados" maxlength="48"></label>');
    }
    const circulo=Number(custo.replace('pacto:',''))||alvo.nivel;
    if(m?.subclasseId==='evoker'&&m.nivel>=14&&perfil&&!perfil.somenteTeste&&circulo>=1&&circulo<=5&&origem==='mago')
      marca('sobrecargaMF','Sobrecarga · maximizar os dados de dano');
    if(m?.subclasseId==='magia-da-cronurgia'&&m.nivel>=10&&circulo>=1&&circulo<=4&&recursos.suspensaoArcana?.saldo>0&&origem==='mago')
      marca('suspensaoMF','Suspensão Arcana · guardar a magia para liberar depois');
    if(m?.subclasseId==='war-magic'&&m.nivel>=6&&efeitos.surtoPoder?.dado&&perfil&&!efeitos.magiaPotenteTurno)
      marca('usarSurtoPoderMF','Surto de Poder · acrescentar dano de força a um alvo');
    if(m?.subclasseId==='order-of-scribes'&&origem==='mago'){
      if(efeitos.manifestarMente&&recursos.conjurarDaMente?.saldo>0) marca('conjurarDaMenteMF','Conjurar da posição da Mente Manifestada');
      const referencias=perfil&&circulo&&magias.filter(x=>x.nivel===circulo&&x.id!==alvo.id&&
        estaPreparada(ficha,regras,x.id,'mago')&&tiposDoPerfil(modeloDanoMagia(x)).length);
      if(referencias?.length){
        campos.push('<label class="form-field">Grimório Desperto<select data-sub="magiaReferenciaMF">'+opcao('','Manter o tipo de dano')+
          referencias.flatMap(x=>[...new Set(tiposDoPerfil(modeloDanoMagia(x)))].map(t=>opcao(escapar(x.id+'|'+t),escapar(x.nome+' · '+rotuloTipo(t))))).join('')+'</select></label>');
      }
    }
    if(m?.subclasseId==='magia-da-graviturgia'&&m.nivel>=6) marca('pocoGravidadeMF','Deslocar alvos elegíveis com Poço Gravitacional');
    if(f?.subclasseId==='draconic-sorcery'&&f.nivel>=6&&perfil&&saldoFeiticaria(ficha,turno)>0)
      marca('resistenciaElementalMF','Afinidade Elemental · se o tipo corresponder ao ancestral, ganhar resistência por 1 ponto');
    if(efeitos.caoMauAgouro&&perfil?.teste&&perfil.teste!=='ataque') marca('caoPertoMF','O Cão de Mau Agouro está adjacente à presa');
    if(f?.subclasseId==='feiticeiro-da-tempestade'&&f.nivel>=6&&alvo.nivel&&perfil)
      campos.push('<label class="form-field">Coração da Tempestade · criaturas a até 3 m (separe por vírgulas)<input data-sub="alvosTempestadeMF" maxlength="180"></label>');
    if(perfil?.teste==='ataque'){
      if(recursos.maresCaos?.saldo>0) marca('maresCaosMF','Marés do Caos · vantagem no primeiro ataque da magia');
      if(recursos.favorDeuses?.saldo>0) marca('favorDeusesMF','Favorecido pelos Deuses · somar 2d4 se errar');
    }
    if(['curar','srd14-healing-word'].includes(alvo.id)&&f?.subclasseId==='alma-favorecida'&&f.nivel>=6&&saldoFeiticaria(ficha,turno)>0)
      marca('curaPotenteMF','Cura Potencializada · relançar dados baixos por 1 ponto');
    if(['Counterspell','Dispel Magic'].includes(alvo.original))
      campos.push(numeroSubclasse('circuloAlvoMF','Círculo da magia alvo (0 para resolver na mesa)',0,9,0));
    if(perfil&&!efeitos.portentoTurno&&idsPortento.some(k=>efeitos[k]?.dado)){
      campos.push('<label class="form-field">Portento<select data-sub="portentoMF">'+opcao('','Rolar normalmente')+
        idsPortento.filter(k=>efeitos[k]?.dado).map(k=>opcao(k,efeitos[k].dado)).join('')+'</select></label>');
    }
    if(c?.subclasseId==='tempestade'&&c.nivel>=2&&perfil&&!perfil.somenteTeste&&saldoCanal(regras,turno)>0)
      marca('iraDestrutivaCB','Ira Destrutiva · Maximizar uma rolagem de dano elétrico ou trovejante');
    if(c?.subclasseId==='tempestade'&&c.nivel>=6&&tiposDoPerfil(perfil).includes('elétrico'))
      marca('empurrarTempestadeCB','Golpe Trovejante · Alvo de dano elétrico é Grande ou menor');
    if(c?.subclasseId==='dominio-da-morte'&&c.nivel>=2&&(perfil?.corpo||perfil?.ataqueCorpoACorpo)&&saldoCanal(regras,turno)>0)
      marca('toqueMorteCB','Toque da Morte · Acrescentar dano necrótico no acerto corpo a corpo');
    if(efeitos.coroaLuz&&perfil?.teste&&perfil.teste!=='ataque'&&tiposDoPerfil(perfil).some(t=>['de fogo','radiante'].includes(t)))
      marca('coroaLuzCB','Os alvos estão sob a luz plena da Coroa de Luz');
    if(efeitos.vinculoCoragem?.lados&&perfil?.teste==='ataque'&&!efeitos.dadoVinculoTurno)
      marca('vinculoPertoCB','Estou a alcance de outro vinculado · somar 1d4 à jogada');
  }
  if(alvo?.original==='Eldritch Blast'&&origem==='bruxo'){
    const inv=regras.porClasse.bruxo?.invocacoes||[];
    if(inv.includes('agonizante')) campos.push('<p>Rajada Agonizante · Carisma no dano de cada raio que acertar.</p>');
    if(inv.includes('lancaMistico')) campos.push('<p>Lança Mística · Alcance de 90 m.</p>');
    if(inv.includes('repulsiva')) campos.push(marcaSubclasse('repulsivaCombate','Pode empurrar o alvo até 3 m em cada acerto',true));
    if(inv.includes('hadar')&&!efeitos.hadarTurno) campos.push(marcaSubclasse('hadarCombate','Garras de Hadar · Puxar o primeiro alvo atingido até 3 m'));
    if(inv.includes('letargia')&&!efeitos.letargiaTurno) campos.push(marcaSubclasse('letargiaCombate','Lança da Letargia · Reduzir o deslocamento do primeiro alvo atingido'));
  }
  const cura=alvo&&curaMagiaCB[alvo.original];
  if(alvo&&modeloDanoMagia(alvo)?.teste==='ataque'&&regras.porClasse.bruxo?.subclasseId==='patrono-morto-vivo'&&regras.porClasse.bruxo.nivel>=6)
    campos.push(marcaSubclasse('toqueDBA','Aplicar Toque do Túmulo no primeiro acerto',true));
  if(cura&&(!cura.efeito||id==='curar:aura-vitalidade')){
    if(c||b||cura.alvos||cura.completa||cura.pool) campos.push('<label class="form-field">Aliados curados (separe por vírgulas)'+
      '<input data-sub="alvosCuraCB" maxlength="260"></label>');
    if(cura.pool) campos.push(numeroSubclasse('curaDistribuidaCB','PV reservados para meu personagem',0,700,0),
      numeroSubclasse('curaAliadosCB','PV para o aliado informado',0,700,0));
    if(cura.completa) campos.push(numeroSubclasse('pvFaltantesCB','PV que faltam ao aliado',0,9999,0));
    if(c?.subclasseId==='dominio-da-sepultura'&&cura.dados){
      if(cura.alvos) campos.push('<label class="form-field">Aliados a 0 PV (separe por vírgulas)<input data-sub="alvosZeroCB" maxlength="260"></label>');
      else marca('alvoZeroCB','O aliado está a 0 PV');
    }
  }
  if(alvo&&b?.subclasseId==='colegio-dos-espiritos'&&b.nivel>=6&&(cura?.dados||modeloDanoMagia(alvo)&&!modeloDanoMagia(alvo).somenteTeste))
    marca('focoEspiritualCB','Conjurei através do Foco Espiritual · +1d6 a uma rolagem');
  if(ativo&&c?.subclasseId==='tempestade'&&c.nivel>=2&&saldoCanal(regras,turno)>0&&
     tiposDoPerfil(perfilDeEvento(alvo,ativo.evento)).some(t=>['elétrico','trovejante'].includes(t)))
    marca('iraDestrutivaCB','Ira Destrutiva · Maximizar os dados elétricos ou trovejantes');
  if(cura&&efeitos.formaEstrelas?.alvo==='cal') campos.push('<label class="form-field">Cura do Cálice<select data-sub="alvoCaliceDBA">'+
    opcao('eu','Meu personagem')+opcao('aliado','Aliado a até 9 m')+'</select></label>');
  if(cura&&efeitos.totemPastor?.alvo==='unicornio') marca('auraCuraDBA','Estou dentro da aura do Totem do Unicórnio');
  if(regras.porClasse.artifice?.subclasseId==='artillerist'&&regras.porClasse.artifice.nivel>=5&&origem==='artifice'&&alvo&&modeloDanoMagia(alvo))
    campos.push(marcaSubclasse('focoArtilheiroDBA','Usar Arma de Fogo Arcana · +1d8',true));
  const chaveMF=[id,custo,...campos].join('/');
  if (anteriorMF?.dataset.magiaMf!==chaveMF){
    const antigos=anteriorMF?lerSubCampos(anteriorMF):{};
    anteriorMF?.remove();
    if(campos.length){
      const div=document.createElement('div');
      div.dataset.magiaMf=chaveMF;
      div.innerHTML=campos.join('');
      painel.append(div);
      for(const el of div.querySelectorAll('[data-sub]')){
        if(!Object.hasOwn(antigos,el.dataset.sub)) continue;
        if(el.type==='checkbox') el.checked=antigos[el.dataset.sub];
        else el.value=antigos[el.dataset.sub];
      }
    }
  }
  painel.hidden = !(opcoes.length || combinaveis.length || campos.length);
}

function lerMetamagia(tipo) {
  const painel = $('metamagia-' + tipo);
  const classe=lerSubCampos(painel);
  const [magiaReferenciaMF,tipoEscribaMF] = (classe.magiaReferenciaMF||'').split('|');
  return { ...classe, magiaReferenciaMF, tipoEscribaMF, duploMF:true, metamagia:painel.querySelector('[data-meta]')?.value || '',
    metamagiasExtras:[...painel.querySelectorAll('[data-meta-combo]:checked')].map(el=>el.value),
    alvosMetamagia:lerAlvosDeDano($('dano-' + tipo)).flatMap((alvo, i) => alvo.metamagiaAlvo ? [i] : []),
    transmutarDe:painel.querySelector('[data-meta-de]')?.value,
    transmutar:painel.querySelector('[data-meta-para]')?.value,
    dadosMetamagia:painel.querySelector('[data-meta-dados]')?.value };
}

function renderDanoMagia(painel, magia, regras, custo, reuso = false, ativo, meta = '') {
  const c=regras.porClasse.clerigo, b=regras.porClasse.bardo;
  const controleMagia=perfilControleMagia(magia);
  const perfil = ativo ? perfilDeEvento(magia, ativo.evento) : modeloDanoMagia(magia)||controleMagia||((c||b)&&perfilResistenciaCB(magia));
  const modelo = perfil?.somenteEfeito && !reuso ? null : perfil;
  const tiposAtivos = !reuso && eventosDeDano(magia).find(evento => evento.tiposFixos)?.tiposFixos;
  const manual = Boolean(magia && !modelo && !modeloBuff(magia) && !truqueComArma(magia) &&
    !perfil?.somenteEfeito && !eventosDeDano(magia).length && !curaMagiaCB[magia.original]&& !['curar','bencao','srd14-healing-word','srd14-haste'].includes(magia.id));
  const m=regras.porClasse.mago, f=regras.porClasse.feiticeiro;
  const esculpir=!reuso&&m?.subclasseId==='evoker'&&magia?.escola==='Evocação'&&perfil?.area;
  const duplo=!reuso&&(f?.subclasseId==='feiticaria-lunar'&&magia?.original==='Sacred Flame'||
    m?.subclasseId==='encantamento'&&m.nivel>=10&&magia?.escola==='Encantamento'&&magia.nivel>0||
    c?.subclasseId==='dominio-da-morte'&&magia?.escola==='Necromancia'&&(!magia.nivel||c.nivel>=17&&magia.nivel<=5));
  const golpesTasha=Boolean(modelo&&!modelo.somenteTeste&&!magia.nivel&&temOpcional(ficha,'golpesAbencoados'));
  const chave = (ativo?.id || magia?.id || '') + (reuso ? '/reuso' : '')+'/'+Boolean(esculpir)+'/'+Boolean(duplo)+'/'+golpesTasha;
  painel.hidden = !modelo && !manual && !tiposAtivos;
  if (painel.dataset.magia !== chave) {
    painel.innerHTML = '';
    painel.dataset.magia = chave;
  }
  if (painel.hidden) return;
  const selectTipos = (rotulo, tipos, atributo) => '<label class="form-field">' + rotulo + '<select ' + atributo + '>' +
    tipos.map(tipo => opcao(tipo, rotuloTipo(tipo))).join('') + '</select></label>';
  painel.dataset.manual = String(manual);
  if (!modelo && !manual) {
    if (!painel.firstElementChild) painel.innerHTML = selectTipos('Tipo de dano do efeito',tiposAtivos,'data-tipo');
    return;
  }
  const circulo = Number(custo?.replace('pacto:', '')) || magia.nivel;
  const raios = modelo ? quantidadeDeRaios(modelo, regras.nivelTotal, circulo) : 0;
  const dardos = modelo?.dardos ? modelo.dardos + circulo - magia.nivel : 0;
  const ligados = ativo?.evento.alvosDoAcerto || ativo?.evento.alvosQueFalharam ? ativo.reuso.alvos : [];
  const adicional = Math.max(0,circulo-magia.nivel);
  const maximo = meta === 'geminada' && modelo ? 2 : ligados.length ? Math.min(ligados.length,maximoDoPerfil(modelo,adicional)) :
    dardos || (manual ? maximoAlvos : modelo?.maximoAtaques ? Math.min(regras.ataques,ativo.reuso.cargas) :
      modelo?.objetos ? 10 + 2 * adicional : Math.max(duplo?2:1,maximoDoPerfil(modelo,adicional)));
  const alvoArea = Boolean(modelo?.area || modelo?.maximo);
  const ataque = modelo?.teste === 'ataque';
  const efeitosClasse = estadoDasSubclasses(ficha,turno).efeitos;
  const checarDistancia = Boolean(efeitosClasse.campeaoAnciao && !ataque) ||
    (ataque || modelo?.impacto) && !modelo.corpo && efeitosSimulados().some(item => item.original === 'Spirit Shroud' && !item.buff.estado);
  const checarExtraplanar = Boolean(efeitosClasse.baluarteMortal && ataque);
  const resistencia = nomesResistencia[modelo?.teste];
  const checarAlcanceCondicao=ataque&&Object.values(efeitosClasse).some(e=>{
    const condicoes=condicoesDaCriatura(efeitosClasse,e.alvo);
    return condicoes.has('caido')||condicoes.has('paralisado')||condicoes.has('inconsciente');
  });
  const checarVisao=ataque&&Object.keys(efeitosClasse).some(id=>id.startsWith('condicaoCriatura:destacado:'));
  if (!painel.firstElementChild) {
    const campos = '<div class="form-row">' + (maximo > 1 || modelo?.maximoPorCirculo ?
      '<label class="form-field" data-campo-quantidade>Quantidade de alvos<input data-quantidade type="number" inputmode="numeric" min="1" max="' + maximo + '" value="1" required></label>' : '') +
      ((modelo?.tipos || modelo?.adicionais?.find(parte=>parte.tipos)?.tipos) && !ativo?.evento.tiposFixos ?
        selectTipos(modelo.caos ? 'Tipo preferido dentre os rolados' : 'Tipo de dano',modelo.tipos || modelo.adicionais.find(parte=>parte.tipos).tipos,'data-tipo') : '') +
      (modelo?.escalarTipo ? selectTipos('Tipo que aumenta com o círculo',tiposDoPerfil(modelo),'data-tipo-escala') : '') +
      (modelo?.opcional && !reuso ? '<label class="check-row"><input data-sem-impacto type="checkbox">' +
        escapar(modelo.opcional) + '</label>' : '') +
      (modelo?.condicao && !ativo?.evento.condicaoFixa ? '<label class="check-row"><input data-condicao type="checkbox">' +
        escapar(modelo.condicao) + '</label>' : '') +
      '</div><p data-orientacao></p><div class="damage-targets"></div>';
    painel.innerHTML = manual ? '<details class="spell-description"' + (conjuracaoTemDano(magia) ? ' open' : '') +
      '><summary>Registrar dano resolvido na mesa</summary><div class="damage-log">' + campos + '</div></details>' :
      '<h3>' + (raios ? 'Alvos dos raios' : maximo > 1 ? 'Alvos da magia' : 'Alvo da magia') + '</h3>' + campos;
    const alternarManual = painel.querySelector('details');
    if (alternarManual) alternarManual.addEventListener('toggle', () => {
      alternarManual.querySelectorAll('input').forEach(el => { el.disabled = !alternarManual.open; });
    });
  }
  const entrada = painel.querySelector('[data-quantidade]');
  const orientacao = painel.querySelector('[data-orientacao]');
  orientacao.textContent = manual ? 'Informe o dano final após resistências e outros ajustes.' :
    dardos ? 'Distribua ' + dardos + ' dardos entre os alvos.' :
    modelo?.orientacao || (duplo&&maximo===2?'Se usar o segundo alvo concedido pela subclasse, confirme que ele está no alcance e próximo do primeiro.':
      alvoArea && resistencia && !modelo?.somenteTeste ? 'Cada alvo faz seu teste. A rolagem de dano é compartilhada.' : ativo?.evento.nome || '');
  orientacao.hidden = !orientacao.textContent;
  const linhas = painel.querySelector('.damage-targets');
  const desenharAlvos = () => {
    const quantidade = meta === 'geminada' && modelo ? 2 : raios || limite(entrada?.value, 1, maximo, 1);
    if (linhas.children.length === quantidade && linhas.dataset.dardos === String(dardos) &&
      linhas.dataset.perto === String(checarDistancia) && linhas.dataset.extraplanar === String(checarExtraplanar) &&
      linhas.dataset.ligados === ligados.join('|') && linhas.dataset.meta === meta && linhas.dataset.alcanceCondicao===String(checarAlcanceCondicao)&&
      linhas.dataset.visao===String(checarVisao)) return;
    const anteriores = lerAlvosDeDano(painel);
    linhas.dataset.dardos = String(dardos);
    linhas.dataset.perto = String(checarDistancia);
    linhas.dataset.extraplanar = String(checarExtraplanar);
    linhas.dataset.ligados = ligados.join('|');
    linhas.dataset.meta = meta;
    linhas.dataset.alcanceCondicao=String(checarAlcanceCondicao);
    linhas.dataset.visao=String(checarVisao);
    linhas.innerHTML = Array.from({ length: quantidade }, (_, i) => {
      const anterior = anteriores[i] || {};
      const rotulo = modelo?.impacto && i === 0 ? 'Alvo da lâmina' : (raios ? 'Alvo do ataque ' : 'Nome do alvo ') + (i + 1);
      const numero = (campo, label, minimo, max, valor, obrigatorio = true) => '<label class="form-field">' + label +
        '<input type="number" inputmode="numeric" data-campo="' + campo + '" min="' + minimo + '" max="' + max + '" value="' +
        escapar(valor) + '"' + (obrigatorio ? ' required' : '') + '></label>';
      const modos = [['normal','Normal'],['vantagem','Vantagem'],['desvantagem','Desvantagem']];
      const modo = campo => '<label class="form-field">' + (campo === 'modoImpacto' ? 'Rolagem do ataque' : 'Rolagem') + '<select data-campo="' + campo + '">' +
        modos.map(([valor,texto])=>opcao(valor,texto)).join('') + '</select></label>';
      const tipos = modelo?.prisma ? tiposPrismaticos : [...new Set([...tiposDoPerfil(modelo),...(golpesTasha?['radiante']:[])])];
      return '<div class="damage-target"><label class="form-field">' + rotulo + (ligados.length ?
        '<select data-campo="nome">' + ligados.map(nome => opcao(escapar(nome),escapar(nome))).join('') + '</select>' :
        '<input maxlength="48" data-campo="nome" placeholder="Alvo ' + (i + 1) + '" value="' + escapar(anterior.nome || '') + '"' +
        (controleMagia||['Bestow Curse','Elemental Bane'].includes(magia.original) ? ' required' : '') + '>') + '</label>' +
        (manual ? numero('dano', 'Dano final', 0, 9999, anterior.dano ?? '', false) :
          (modelo.impacto && i === 0 ? numero('ca','CA do alvo da lâmina',1,40,anterior.ca ?? 16) + modo('modoImpacto') +
            '<label class="form-field">Defesa contra perfuração<select data-campo="defesaImpacto">' + opcoesDefesa() + '</select></label>' : '') +
          (ataque ? numero('ca', 'CA base do alvo', 1, 40, anterior.ca ?? 16)+
            '<label class="check-row"><input type="checkbox" data-campo="meiaCobertura"'+(anterior.meiaCobertura?' checked':'')+'> Alvo sob meia cobertura</label>' :
            resistencia ? numero('mod', 'Bônus de ' + resistencia, -20, 30, anterior.mod ?? 0) : '') +
          (dardos ? numero('dardos', 'Dardos', 1, dardos, i === 0 ? dardos - quantidade + 1 : 1) : '') +
          (ataque || resistencia ? modo('modo') : '') +
          (magia.original==='Ray of Sickness'?numero('modVeneno','Bônus de Constituição contra envenenamento',-20,30,anterior.modVeneno??0)+
            '<label class="form-field">Rolagem da resistência de Constituição<select data-campo="modoVeneno">'+modoSubclasse()+'</select></label>'+
            '<label class="check-row"><input type="checkbox" data-campo="imuneVeneno"'+(anterior.imuneVeneno?' checked':'')+'> Imune à condição Envenenado</label>':'')+
          (controleMagia?.escolherCondicao?'<label class="form-field">Condição<select data-campo="condicaoMagia">'+
            opcao('cego','Cegueira')+opcao('surdo','Surdez')+'</select></label>':'')+
          (['enfeiticado','paralisado'].includes(controleMagia?.condicaoAplicada)?'<label class="check-row"><input type="checkbox" data-campo="imuneControle"'+
            (anterior.imuneControle?' checked':'')+'> Imune à condição '+rotulosCondicoes[controleMagia.condicaoAplicada]+'</label>':'')+
          (checarVisao?'<label class="check-row"><input type="checkbox" data-campo="alvoForaDeVista"'+
            (anterior.alvoForaDeVista?' checked':'')+'> O alvo está fora da minha visão</label>':'')+
          (checarAlcanceCondicao?'<label class="check-row"><input type="checkbox" data-campo="alcanceCondicaoAlvo"'+
            (anterior.alcanceCondicaoAlvo?' checked':'')+'> Estou a até 1,5 m deste alvo</label>':'')+
          (esculpir ? '<label class="check-row"><input type="checkbox" data-campo="esculpidoMF"'+
            (anterior.esculpidoMF?' checked':'')+'> Proteger com Esculpir Magias</label>' : '') +
          (!ataque&&resistencia&&m?.subclasseId==='adivinhacao'?'<label class="check-row"><input type="checkbox" data-campo="portentoAlvoMF"'+
            (anterior.portentoAlvoMF?' checked':'')+'> Aplicar o Portento escolhido a este alvo</label>':'') +
          (['cuidadosa','elevada'].includes(meta) ? '<label class="check-row"><input type="checkbox" data-campo="metamagiaAlvo"' +
            ((anterior.metamagiaAlvo ?? i === 0) ? ' checked' : '') + '> Aplicar ' + metamagias[meta].nome + ' a este alvo</label>' : '') +
          (modelo.minimoPV ? numero('pv','PV atuais do alvo',modelo.minimoPV,9999,anterior.pv ?? '') : '') +
          (modelo.distancia ? numero('passos','Trechos de 1,5 m atravessados',1,50,anterior.passos ?? 1) : '') +
          (modelo.repeticoes ? '<label class="form-field">Área do meteoro<select data-campo="grupo">' + opcao('1','Primeiro meteoro') +
            opcao('2','Segundo meteoro') + opcao('ambos','Ambas as explosões') + '</select></label>' : '') +
          (modelo.objetos ? '<label class="form-field">Tamanho do objeto<select data-campo="tamanhoObjeto">' +
            Object.keys(objetosAnimados).map(tamanho=>opcao(tamanho,tamanho)).join('') + '</select></label>' : '') +
          (!modelo.somenteTeste ? (modelo.adicionais || modelo.prisma || golpesTasha ?
            tipos.map(tipo => '<label class="form-field">Defesa · ' + rotuloTipo(tipo) + '<select data-tipo-alvo="' + tipo + '">' +
              opcoesDefesa() + '</select></label>').join('') :
            '<label class="form-field">Defesa contra o dano<select data-campo="defesa">' + opcoesDefesa() + '</select></label>') : '') +
          (checarDistancia ? '<label class="check-row"><input type="checkbox" data-campo="perto"' +
            (anterior.perto ? ' checked' : '') + '> Alvo a até 3 m</label>' : '') +
          (checarExtraplanar ? '<label class="check-row"><input type="checkbox" data-campo="extraplanar"' +
            (anterior.extraplanar ? ' checked' : '') + '> Aberração, celestial, elemental, feérico ou ínfero</label>' : '') +
          (modelo.dadoFerido ? '<label class="check-row"><input type="checkbox" data-campo="ferido"' +
            (anterior.ferido ? ' checked' : '') + '> O alvo já perdeu PV</label>' : '')) + '</div>';
    }).join('');
    [...linhas.children].forEach((linha, i) => {
      for (const campo of ['nome','modo','defesa','modoImpacto','defesaImpacto','modoVeneno','condicaoMagia','grupo','tamanhoObjeto']) {
        const select = linha.querySelector('[data-campo="' + campo + '"]');
        if (select?.tagName === 'SELECT') select.value = campo === 'nome' ? (ligados.includes(anteriores[i]?.nome) ? anteriores[i].nome : ligados[i]) :
          anteriores[i]?.[campo] || select.options[0].value;
      }
      linha.querySelectorAll('[data-tipo-alvo]').forEach(select => { select.value = anteriores[i]?.defesas?.[select.dataset.tipoAlvo] || 'normal'; });
    });
    const detalhe = painel.querySelector('details');
    if (detalhe && !detalhe.open) detalhe.querySelectorAll('input').forEach(el => { el.disabled = true; });
  };
  if (entrada) {
    entrada.max = maximo;
    painel.querySelector('[data-campo-quantidade]').hidden = maximo === 1 || meta === 'geminada';
    if (Number(entrada.value) > maximo) entrada.value = maximo;
    entrada.oninput = () => { if (entrada.validity.valid) desenharAlvos(); };
  }
  desenharAlvos();
}

const modoSubclasse = () => opcao('normal','Normal')+opcao('vantagem','Vantagem')+opcao('desvantagem','Desvantagem');
const numeroSubclasse = (key,rotulo,min,max,valor) => '<label class="form-field">'+rotulo+
  '<input data-sub="'+key+'" type="number" min="'+min+'" max="'+max+'" value="'+valor+'" inputmode="numeric"></label>';
const marcaSubclasse = (key,rotulo,marcada=false) => '<label class="check-row"><input data-sub="'+key+
  '" type="checkbox"'+(marcada?' checked':'')+'> '+rotulo+'</label>';

function renderPoder(tipo,id) {
  const painel = $('poder-'+tipo);
  const poder = acoesDeSubclasse(ficha,turno,tipo).find(p=>p.id===id);
  const chave = poder?.id || '';
  const r = calcular(ficha);
  const bar = r.porClasse.barbaro;
  const efeitosBr = estadoDasSubclasses(ficha,turno).efeitos;
  const furia = id==='furia' ? bar?.subclasseId : '';
  const magia = tipo==='acao' && !poder ? magias.find(m=>m.id===id) : null;
  const arcano = r.porClasse.ladino?.subclasseId==='trapaceiro-arcano' && r.porClasse.ladino.nivel>=9;
  const emboscada = arcano && magia && modeloDanoMagia(magia)?.teste && modeloDanoMagia(magia)?.teste!=='ataque';
  const pertoAnciao = poder?.canal && poder.teste && Boolean(estadoDasSubclasses(ficha,turno).efeitos.campeaoAnciao);
  const espacosTasha=poder?.escolherEspaco?espacosParaPoderDivino(ficha,turno):[];
  const boteTasha=id==='furia'&&temOpcional(ficha,'boteInstintivo');
  const magiaComungar=poder?.comungarNaturezaTasha?magias.find(m=>m.original==='Commune With Nature'):null;
  const custosComungar=magiaComungar?custosMagia(ficha,r,magiaComungar,turno,'patrulheiro'):[];
  const variante = [chave,espacosTasha.join(','),boteTasha,custosComungar.join(','),poder?.magiaToque?magiasParaToquePurificador(ficha,turno).map(m=>m.id).join(','):'',emboscada && id,furia,furia?bar.nivel:'',furia==='arauto-da-tempestade'?ficha.escolhasBarbaro.ambiente:'',
    poder?.alvosPossiveis?.join('|'),poder?.fontes?.join('|'),(poder?.id==='sub:menteSerena'||poder?.repetirMedoCriatura||poder?.repetirControleMagia||poder?.id==='sub:encerrarCondicaoCriatura')?Object.keys(poder.escolhas).join(','):'',pertoAnciao,poder?.id==='sub:escolherSurto'?
      [efeitosBr.escolhaSurto?.dado,efeitosBr.escolhaSurto?.lados].join(','):'',
    poder?.lampejo?Boolean(turno?.ultimoTeste?.cd):'',poder?.magiaFera?magiasParaCompartilhar(ficha,turno).map(m=>m.magia.id).join(','):'',
    poder?.mp?[companheiroDoTurno(ficha,turno)?.formaMetamorfose?.id,r.porClasse.monge?.nivel,r.porClasse.patrulheiro?.nivel,ficha.escolhasMP.companheiro,ficha.escolhasMP.fera,
      efeitosBr.invocarDraco?.alvo,!!(efeitosBr.bracosAstrais||efeitosBr.despertarAstral)].join(','): '',
    poder?.mf?[r.porClasse.mago?.nivel,r.porClasse.feiticeiro?.nivel,efeitosBr.escolherCaos?.dado,efeitosBr.escolherCaos?.lados,
      ...idsPortento.map(k=>efeitosBr[k]?.dado)].join(','):'',
    poder?.dba?[poder.origemDBA,Object.keys(poder.escolhas||{}).join(','),efeitosBr.canhaoDBA?.alvo,efeitosBr.segundoCanhaoDBA?.alvo].join(','):'',
    poder?.cb?[r.porClasse.clerigo?.nivel,r.porClasse.bardo?.nivel,efeitosBr.rolarConto?.dado,efeitosBr.rolarConto?.lados].join(','):'',
    magia?.original==='Summon Fey'&&r.porClasse.patrulheiro?.subclasseId==='fey-wanderer'?magia.id:''].join('/');
  if (painel.dataset.chave !== variante) {
    painel.dataset.chave = variante;
    const nome = poder?.alvosPossiveis?.length ? '<label class="form-field">Alvo<select data-sub="alvoHabilidade">'+
      poder.alvosPossiveis.map(n=>opcao(escapar(n),escapar(n))).join('')+'</select></label>' :
      '<label class="form-field">Nome do alvo<input data-sub="alvoHabilidade" maxlength="48"></label>';
    let html = '';
    if (emboscada) html += marcaSubclasse('emboscadaMagica','Eu estava escondido dos alvos desta magia ao conjurá-la');
    if(magia?.original==='Summon Fey'&&r.porClasse.patrulheiro?.subclasseId==='fey-wanderer'&&r.porClasse.patrulheiro.nivel>=11)
      html+=marcaSubclasse('semConcentracaoFada','Dispensar concentração e reduzir a duração para 1 minuto');
    const selecionar = (campo,rotulo,valores) => '<label class="form-field">'+rotulo+'<select data-sub="'+campo+'">'+
      Object.entries(valores).map(([k,v])=>opcao(escapar(k),escapar(v))).join('')+'</select></label>';
    if(boteTasha) html+=marcaSubclasse('boteInstintivo','Usar Bote Instintivo como parte da Fúria')+
      '<label class="form-field">Deslocamento atual confirmado em metros<input data-sub="deslocamentoConfirmadoTasha" type="number" min="0" max="300" step="any" value="'+(ficha.deslocamento+(ficha.armaduraPesada?0:3))*(estadoVelocidade(ficha,turno).ativa?2:1)*(ficha.exaustao>=5?0:ficha.exaustao>=2?.5:1)+'"></label>';
    const ambiente = ficha.escolhasBarbaro.ambiente;
    if (furia==='path-of-the-berserker') html += marcaSubclasse('frenesi','Entrar em Frenesi');
    if (furia==='path-of-the-beast') html += selecionar('formaBesta','Forma da Besta',formasBesta)+
      (bar.nivel>=14?numeroSubclasse('aliadosCaca','Aliados que aceitam o Chamado da Caçada',0,Math.max(1,r.mods.con),0):'');
    if (furia==='caminho-do-gigante' && bar.nivel>=6) html += selecionar('elementoGigante','Cutelo Elemental',{'':'Sem infusão',...elementosGigante});
    if (furia==='arauto-da-tempestade' || chave==='sub:auraTempestade') {
      if (ambiente==='mar') html += '<label class="form-field">Alvo visível na aura<input data-sub="alvoHabilidade" maxlength="48"></label>'+
        numeroSubclasse('valorHabilidade','Bônus de Destreza do alvo',-20,30,0)+
        '<label class="form-field">Rolagem da resistência<select data-sub="modoTesteHabilidade">'+modoSubclasse()+'</select></label>';
      else if (ambiente==='deserto') html += numeroSubclasse('quantidadeBr','Outras criaturas a até 3 m',0,30,0);
      else html += marcaSubclasse('incluiEu','Receber PV temporários',true)+numeroSubclasse('quantidadeBr','Outras criaturas escolhidas',0,30,0);
      if (ambiente!=='tundra') html += '<label class="form-field">Defesa das criaturas contra o dano<select data-sub="defesaHabilidade">'+opcoesDefesa()+'</select></label>';
    }
    if (poder) {
      if (poder.fontes.length>1 || poder.fontes.length === 1 && poder.fontes[0]!=='livre') {
        html += '<label class="form-field">Recurso usado<select data-sub="fonteHabilidade">'+poder.fontes.map(c=>
          opcao(c,c==='livre'?'Uso próprio disponível':c==='psi'?'Dado de energia psiônica':
            c==='psiLadino'?(chave==='sub:rasgarMente'?'3 dados psiônicos do Ladino':'Dado psiônico do Ladino'):
            c==='fichasAlma'?'Destruir uma ficha da alma':c==='tecnicaSuperior'?'Dado de Técnica Superior':
            c==='ki'?poder.altKi+' pontos de ki':custoMagia(c))).join('')+'</select></label>';
      }
      if (poder.alvo && chave!=='sub:almaVinganca'||chave==='sub:curvarFlecha'||poder.alvosInspiradosCB) html += nome;
      if (poder.teste && !poder.alvo && !poder.alvosEfeito && (poder.maximo || 30)>1) {
        const zero=poder.areaDBA||chave==='sub:bracosAstrais'||poder.mf&&['sub:fenomenoLunar','sub:resolverSurtoMagia'].includes(chave);
        html += numeroSubclasse('quantidadeHabilidade','Quantidade de alvos elegíveis',zero?0:1,30,zero?0:1)+'<div data-alvos-poder class="damage-targets"></div>';
      } else if (poder.teste) {
        if (!poder.alvo) html += nome;
        html += numeroSubclasse('testeMod','Bônus de resistência de '+poder.teste,-20,30,0)+
          '<label class="form-field">Rolagem da resistência<select data-sub="modoTesteHabilidade">'+modoSubclasse()+'</select></label>';
      }
      if (chave==='sub:testeMaldicao'&&!poder.efeito.includes('início de turno')) html+=numeroSubclasse('ca','CD do teste ou resistência',1,60,15);
      if (poder.infernal) html += marcaSubclasse('infernal','O alvo é ínfero ou morto-vivo')+marcaSubclasse('imuneMedo','O alvo é imune a amedrontado');
      if (pertoAnciao && (poder.maximo===1 || poder.alvo)) html += marcaSubclasse('pertoHabilidade','Inimigo a até 3 m do Campeão Ancião');
      if (poder.nd) html += '<label class="form-field">ND do morto-vivo<input data-sub="ndAlvo" type="number" min="0" max="30" step="any" value="0"></label>';
      if (poder.entrada && chave!=='sub:auraTempestade') html += numeroSubclasse('valorHabilidade',poder.entrada,
        ['sub:escudoRunico','sub:previsaoRunica','sub:estiloProtecao','sub:soltarSurto','sub:talentoPsi',
          'sub:defenderMare','sub:esquivaObscura','sub:escaparHorda','sub:portentoAlheio','sub:restaurarEquilibrio',
          'sub:deslocarCronal','sub:dobrarSorte','sub:favorDeusesExterno','sub:deflexaoArcana'].includes(chave)||poder.compararCB?-20:0,9999,'');
      if (poder.arma&&!poder.listaAtaques || poder.defesaCA || poder.ataqueMagico) {
        html += numeroSubclasse('ca','CA do alvo',1,40,16);
        if (poder.arma || poder.ataqueMagico) html += '<label class="form-field">Rolagem do ataque<select data-sub="modo">'+modoSubclasse()+'</select></label>';
        if (['sub:manobraProtetora','sub:runa-nuvem','sub:defesaGloriosa','sub:defesaCauda','sub:desviarAtaque'].includes(chave)) html += marcaSubclasse('criticoRecebido','O ataque recebido é crítico');
      }
      if (poder.br && poder.arma && r.furtivoDados) html += marcaSubclasse('furtivo','Aplicar Ataque Furtivo quando elegível',true)+
        marcaSubclasse('aliadoFurtivo','Outro inimigo do alvo está adjacente e pode agir');
      if (poder.escolhas) {
        let escolhas = poder.escolhas;
        const surto = efeitosBr.escolhaSurto;
        if (chave==='sub:escolherSurto') escolhas = Object.fromEntries(Object.entries(surtosSelvagens).filter(([n])=>
          surto && (surto.dado===surto.lados || [surto.dado,surto.lados].includes(Number(n)))));
        html += selecionar('escolhaBr','Opção',escolhas);
      }
      if (poder.alvoOpcional && chave!=='sub:auraTempestade') html += nome;
      if (poder.qtdBr && !['sub:auraTempestade','sub:rouboArcano'].includes(chave)) html += numeroSubclasse('quantidadeBr',poder.qtdBr,0,120,
        chave==='sub:escaramuca'?Math.round(ficha.deslocamento/0.3):chave==='sub:soltarSurto'?1:0);
      if (chave==='sub:rouboArcano') html += '<label class="form-field">Magia conjurada contra mim<select data-sub="magiaRoubada">'+
        opcao('','Outra magia · registrar apenas a defesa')+magias.filter(m=>m.nivel>0 && m.nivel<=r.porClasse.ladino.maxCirculo)
          .map(m=>opcao(m.id,escapar(m.nome)+' · '+m.nivel+'º círculo')).join('')+'</select></label>';
      if (poder.defesaBr && chave!=='sub:auraTempestade') html += '<label class="form-field">Defesa contra este dano<select data-sub="defesaHabilidade">'+opcoesDefesa()+'</select></label>';
      if(poder.escutarInvisivelPatrulheiro) html+='<label class="form-field">Distância até a criatura invisível, em metros<input data-sub="distanciaInvisivelPatrulheiro" type="number" min="0" max="9" step="any" value="3"></label>'+
        marcaSubclasse('invisivelPatrulheiro','A criatura está invisível')+marcaSubclasse('escondeuInvisivelPatrulheiro','A criatura está escondida de mim')+
        marcaSubclasse('cegoSurdoPatrulheiro','Estou sob efeito de cegueira ou surdez');
      if(poder.movimentoDaCriatura) html+=numeroSubclasse('deslocamentoCriatura','Deslocamento da criatura em metros',0,300,9)+
        marcaSubclasse('aproximaFonteMedo','A criatura tenta se aproximar voluntariamente da fonte do medo')+
        (poder.conquistaPerto?marcaSubclasse('naAuraConquista','A criatura está na Aura de Conquista e sem cobertura total'):'');
      if(poder.repetirMedoCriatura) html+=numeroSubclasse('testeMod','Bônus de Sabedoria da criatura',-20,30,0)+
        '<label class="form-field">Rolagem<select data-sub="modoTesteHabilidade">'+modoSubclasse()+'</select></label>';
      if(poder.repetirControleMagia) html+=numeroSubclasse('testeMod','Bônus da resistência da criatura',-20,30,0)+
        '<label class="form-field">Rolagem<select data-sub="modoTesteHabilidade">'+modoSubclasse()+'</select></label>';
      if(['sub:auraConquista','sub:danoPavor'].includes(chave)) html+=marcaSubclasse('comecouNaAura','A criatura começou o turno na aura sem cobertura total')+
        marcaSubclasse('medoDaMesa','A mesa confirmou que a criatura está amedrontada por mim');
      if(poder.passoDaTerra) html+='<label class="form-field">Distância do trecho em metros<input data-sub="terraDistancia" type="number" min="0.1" max="300" step="any" value="3"></label>'+
        marcaSubclasse('terraMagico','Este terreno difícil é criado por magia');
      if(poder.desaparecerPatrulheiro) html+=marcaSubclasse('confirmouEsconderPatrulheiro','O mestre confirma que este alvo não me vê claramente e posso me esconder')+
        numeroSubclasse('percepcaoPassivaPatrulheiro','Percepção passiva do alvo',1,40,10)+
        '<label class="form-field">Rolagem de Furtividade<select data-sub="modoTesteHabilidade">'+modoSubclasse()+'</select></label>'+
        marcaSubclasse('furtividadePatrulheiro','Tenho proficiência em Furtividade')+marcaSubclasse('especialistaPatrulheiro','Tenho especialização em Furtividade');
      if(poder.conscienciaPrimitiva){
        html+=marcaSubclasse('confirmouPresenca','O mestre verificou a presença dos tipos de criaturas na área')+
          (!temOpcional(ficha,'exploradorHabil')?marcaSubclasse('terrenoPrimitivo','Estou no meu terreno favorito · alcance de até 6 milhas'):'')+
          Object.entries(criaturasConsciencia).map(([id,nome])=>marcaSubclasse('presenca-'+id,nome+' presentes')).join('');
      }
      if(poder.comungarNaturezaTasha) html+=selecionar('custoComungar','Custo da conjuração',Object.fromEntries(custosComungar.map(c=>[c,custoMagia(c)])))+
        marcaSubclasse('confirmouComungar','Concluí 1 minuto de conjuração com os componentes exigidos')+
        '<label class="form-field">Até três fatos revelados pelo mestre, um por linha<textarea data-sub="descobertasComungar" maxlength="360"></textarea></label>';
      if(poder.escolherEspaco) html+=selecionar('espacoTasha','Espaço a recuperar',Object.fromEntries(espacosTasha.map(k=>[k,k==='pacto'?'Magia de Pacto':k+'º círculo'])));
      if(poder.familiarTasha) html+='<div data-config-tasha></div>';
      if(poder.inspiracaoTasha) html+=selecionar('tipoInspiracaoTasha','Efeito da magia',{dano:'Dano',cura:'Cura'})+
        '<label class="form-field">Alvo da magia<input data-sub="alvoDaMagiaTasha" maxlength="48"></label>'+
        marcaSubclasse('gatilhoTasha','O aliado conjurou a magia e gasta o dado de Inspiração');
      if(chave==='sub:ataqueImpulsionado') html+=selecionar('armaMP','Arma do ataque',{desarmado:'Golpe desarmado',equipada:'Arma de monge equipada'});
      if (poder.marcasBr) html += Object.entries(poder.marcasBr).map(([k,rotulo])=>marcaSubclasse(k,rotulo)).join('');
      if (poder.disputaBr) html += numeroSubclasse('profBr','Bônus situacional e de proficiência em '+poder.disputaBr,0,12,0)+
        numeroSubclasse('testeMod','Bônus do teste oposto',-20,30,0)+
        '<label class="form-field">Minha rolagem<select data-sub="modoTesteHabilidade">'+modoSubclasse()+'</select></label>'+
        '<label class="form-field">Rolagem oposta<select data-sub="modoOponenteBr">'+modoSubclasse()+'</select></label>';
      if (poder.comparacaoMentor) for (const i of [1,2]) html += selecionar('comparar'+i,'Característica '+i,
        {int:'Inteligência',sab:'Sabedoria',car:'Carisma',nivel:'Níveis de classe'})+
        numeroSubclasse('valorComparar'+i,'Valor do alvo',0,999,10);
      if (chave==='sub:reacaoInstavel') html += marcaSubclasse('gatilhoExterno','Sofri dano ou falhei numa resistência agora na mesa');
      if (chave==='sub:recuperarEspacoSelvagem') html += marcaSubclasse('incluiEu','Recuperar um espaço meu')+
        numeroSubclasse('circuloRecuperar','Círculo desejado (0 usa o maior disponível)',0,3,0);
      if (poder.contraAtaque) html += marcaSubclasse('contraAtacar','Contra-atacar se o agressor estiver ao alcance e o ataque passar a errar')+
        '<label class="form-field">Nome do agressor<input data-sub="alvoHabilidade" maxlength="48"></label>'+
        numeroSubclasse('caAgressor','CA do agressor',1,40,16)+
        '<label class="form-field">Rolagem do contra-ataque<select data-sub="modo">'+modoSubclasse()+'</select></label>';
      if (poder.externo) html += marcaSubclasse('aliadoAtaca','Simular o ataque da reação do aliado')+
        '<label class="form-field">Nome do aliado<input data-sub="nomeAliado" maxlength="48"></label>'+nome+
        numeroSubclasse('ca','CA do alvo',1,40,16)+
        '<label class="form-field">Rolagem do aliado<select data-sub="modo">'+modoSubclasse()+'</select></label>'+
        numeroSubclasse('bonusAliado','Bônus para acertar do aliado',-20,40,5)+
        numeroSubclasse('qtdDadosAliado','Quantidade de dados da arma do aliado',1,12,1)+
        numeroSubclasse('dadoAliado','Lados do dado da arma',4,20,8)+
        numeroSubclasse('danoFixoAliado','Modificador fixo do dano',-10,30,3)+
        '<label class="form-field">Defesa contra o dano<select data-sub="defesaHabilidade">'+opcoesDefesa()+'</select></label>';
      if (poder.pericias) html += '<label class="form-field">Teste<select data-sub="pericia">'+
        poder.pericias.map(item=>opcao(escapar(item),escapar(item))).join('')+'</select></label>'+
        numeroSubclasse('testeMod','Meu bônus no teste',-20,30,0)+numeroSubclasse('ca','CD do teste',1,40,15)+
        '<label class="form-field">Rolagem<select data-sub="modoTesteHabilidade">'+modoSubclasse()+'</select></label>';
      if (poder.disputa) html += numeroSubclasse('bonusAtletismo','Meu bônus de proficiência em Atletismo',0,12,0)+
        numeroSubclasse('testeMod','Bônus de Atletismo ou Acrobacia do alvo',-20,30,0)+
        '<label class="form-field">Minha rolagem de Atletismo<select data-sub="modoTesteHabilidade">'+modoSubclasse()+'</select></label>';
      if (chave==='sub:trocaTatica') html += marcaSubclasse('incluiEu','Aplicar o bônus de CA a mim',true);
      if (poder.cobertura) html += marcaSubclasse('incluiEu','Incluir meu personagem na meia cobertura');
      if (poder.aliadosCura) html += numeroSubclasse('qtdAliadosCura','Aliados elegíveis para Grito de Mobilização',0,3,0);
      if (poder.comparacao) {
        const campos = [['for','Força'],['des','Destreza'],['con','Constituição'],['ca','CA'],['pv','PV atuais'],
          ['nivel','Nível total'],['nivelGuerreiro','Nível de guerreiro']];
        for (const i of [1,2]) html += '<label class="form-field">Característica '+i+'<select data-sub="comparar'+i+'">'+
          campos.map(([k,v],n)=>opcao(k,v,n===i-1)).join('')+'</select></label>'+
          numeroSubclasse('valorComparar'+i,'Valor do alvo',0,999,10);
      }
      if (poder.rerrolagem) html += '<label class="form-field">Atributo da resistência<select data-sub="atributoTeste">'+
        atributos.map(([id,rotulo])=>opcao(id,rotulo)).join('')+'</select></label>'+
        numeroSubclasse('testeMod','Bônus da resistência',-20,30,0)+numeroSubclasse('ca','CD da resistência',1,40,15)+
        '<label class="form-field">Rolagem<select data-sub="modoTesteHabilidade">'+modoSubclasse()+'</select></label>';
      if (poder.disputaPsi) html += marcaSubclasse('objetoPsi','Mover objeto elegível sem disputa')+nome+
        numeroSubclasse('testeMod','Bônus de Força do alvo',-20,30,0)+
        '<label class="form-field">Minha rolagem de Inteligência<select data-sub="modoTesteHabilidade">'+modoSubclasse()+'</select></label>';
      if (poder.armaVinculada) html += '<label class="form-field">Arma vinculada<select data-sub="armaVinculada">'+
        ficha.armasVinculadas.map(k=>opcao(k,armas[k].nome)).join('')+'</select></label>';
      if (chave==='sub:manifestarEco' && calcular(ficha).nivelGuerreiro>=18) html += marcaSubclasse('doisEcos','Manifestar dois ecos',true);
      if (poder.previsao) html += '<label class="form-field">Mudança na jogada<select data-sub="modoTesteHabilidade">'+
        opcao('vantagem','Vantagem')+opcao('desvantagem','Desvantagem')+'</select></label>';
      if (chave==='sub:estiloProtecao') html += '<label class="form-field">Rolagem antes da Proteção<select data-sub="modoTesteHabilidade">'+modoSubclasse()+'</select></label>';
      if (poder.segundaArma) html += '<label class="form-field">Outra arma leve<select data-sub="armaSecundaria">'+
        Object.entries(armas).filter(([,arma])=>arma.leve&&!arma.distancia).map(([k,arma])=>opcao(k,arma.nome)).join('')+'</select></label>';
      if (poder.temporarios) html += marcaSubclasse('incluiEu','Reservar PV temporários para meu personagem')+
        numeroSubclasse('pvParaMim','Quanto reservar (em branco usa o total)',0,99,'');
      if (poder.cura || poder.reduz) html += marcaSubclasse('incluiEu','Aplicar no meu personagem',chave==='sub:aparar');
      if (poder.eventos || poder.ataqueMagico&&!poder.defesaBr || ['sub:repreenderViolento','sub:repreensaoVigilante'].includes(chave)) {
        html += '<label class="form-field">Defesa contra o dano<select data-sub="defesaHabilidade">'+opcoesDefesa()+'</select></label>';
      }
      if(poder.reduzirAtaque==='projetil') html+=marcaSubclasse('capturaProj','O projétil cabe na minha mão e tenho uma mão livre');
      if(poder.lampejo){
        if(turno?.ultimoTeste?.cd) html+=selecionar('testeAnterior','Teste a modificar',{sim:'Último teste do meu personagem',nao:'Outra jogada da mesa'});
        html+=numeroSubclasse('valorLampejo','Total se usar outra jogada',-30,100,'')+numeroSubclasse('cdLampejo','CD se usar outra jogada',1,60,15);
      }
      if(poder.invocacaoCombate){
        const magiaInv=magias.find(m=>m.original===poder.invocacaoCombate);
        const perfil=modeloDanoMagia(magiaInv);
        if(perfil?.teste==='ataque') html+=numeroSubclasse('ca','CA do alvo',1,40,16);
        if(perfil?.teste&&perfil.teste!=='ataque'&&perfil.teste!=='direto') html+=numeroSubclasse('testeMod','Bônus da resistência do alvo',-20,30,0);
        if(perfil) html+='<label class="form-field">Defesa contra o dano<select data-sub="defesaHabilidade">'+opcoesDefesa()+'</select></label>';
        if(modeloInvocacao(magiaInv)) html+='<div data-config-bruxo></div>';
        if(magiaInv?.original==='Bestow Curse') html+=selecionar('escolhaBuff','Maldição',Object.fromEntries(modeloBuff(magiaInv).opcoes.map(x=>[x,x])))+
          seletorAtributoMaldicao('data-sub');
      }
      if(poder.areaInvocacao&&!poder.teste) html+=numeroSubclasse('quantidadeHabilidade','Outras criaturas elegíveis junto ao alvo',0,30,0)+'<div data-alvos-poder class="damage-targets"></div>';
      if(poder.invocacaoPastor) html+='<div data-config-pastor></div>';
      if(poder.circulosInfusao){
        html+=selecionar('espacoInfusao','Espaço gasto para recuperar',{'':'Escolha um espaço',...Object.fromEntries(
          ficha.gastos.slice(0,3).flatMap((n,i)=>n?[[i+1,(i+1)+'º círculo']]:[])),
          ...(r.pactoCirculo&&r.pactoCirculo<=3&&ficha.pactoGasto?{pacto:'Magia de Pacto · '+r.pactoCirculo+'º círculo'}:{})});
      }
      if(poder.almaArtifice&&ficha.escolhasDBA.itensInfundidos.itens.length) html+=selecionar('encerrarInfusao','Infusão que termina',
        {'':'Escolha uma infusão',...Object.fromEntries(ficha.escolhasDBA.itensInfundidos.itens.map(i=>[i.id,i.nomeItem||infusoesArtifice[i.id].nome]))});
      if(poder.homunculoAcao) html+=nome+numeroSubclasse('ca','CA do alvo visível a até 9 m',1,60,15)+
        '<label class="form-field">Rolagem do homúnculo<select data-sub="modo">'+modoSubclasse()+'</select></label>'+
        '<label class="form-field">Defesa contra força<select data-sub="defesaHabilidade">'+opcoesDefesa()+'</select></label>';
      if(poder.homunculoVida) html+=selecionar('tipoInfusao','Tipo de dano',Object.fromEntries(tiposBuff.map(t=>[t,rotuloTipo(t)])))+
        '<label class="form-field">Defesa<select data-sub="defesaHabilidade">'+opcoesDefesa()+'</select></label>'+
        marcaSubclasse('evasaoHomunculo','A fonte causa metade do dano num sucesso de Destreza')+
        marcaSubclasse('passouEvasaoHomunculo','O homúnculo passou na resistência')+
        marcaSubclasse('incapacitadoHomunculo','O homúnculo estava incapacitado');
      if(poder.magiaToque){
        const ativas=magiasParaToquePurificador(ficha,turno);
        html+='<div data-toque-eu>'+selecionar('magiaToque','Magia ativa',{'':'Escolha uma magia',...Object.fromEntries(ativas.map(m=>[m.id,m.nome]))})+'</div>'+
          '<div data-toque-aliado hidden>'+nome+
          selecionar('magiaToqueAliado','Magia no alvo',{'':'Escolha uma magia',...Object.fromEntries(magias.map(m=>[m.id,m.nome]))})+
          marcaSubclasse('alvoVoluntarioToque','A criatura é voluntária e está ao alcance do toque')+'</div>';
      }
      if(poder.magiaFera) html+=selecionar('magiaFeraId','Conjuração a compartilhar',Object.fromEntries(
        magiasParaCompartilhar(ficha,turno).map(m=>[m.id,m.magia.nome])))+'<div data-opcao-compartilhar></div>';
      if(poder.dba){
        if(poder.areaDBA&&!poder.teste) html+=numeroSubclasse('quantidadeHabilidade','Alvos elegíveis',0,20,0)+
          '<div data-alvos-poder class="damage-targets"></div>';
        if(poder.circulosDBA) html+='<label class="form-field">Círculos dos espaços (ex. 1, 1, 3)<input data-sub="circulosDBA" maxlength="36"></label>';
        if(poder.magiaListaDBA) html+=selecionar('magiaDBAId','Magia duplicada',{'':'Escolha uma magia',...Object.fromEntries(magias.filter(m=>m.nivel<=6&&tipoDeConjuracao(m)==='acao').map(m=>[m.id,m.nome]))});
        if(chave==='sub:armaduraPerfeita') html+=numeroSubclasse('ca','CA para o contra-ataque',1,40,16);
        if(chave==='sub:desejoGenio') html+=numeroSubclasse('testeMod','Bônus da resistência do alvo',-20,30,0);
      }
      if(poder.mp) html+=camposDoPoderMP(poder,chave,r,efeitosBr,selecionar,nome);
      if(poder.cb){
        const b=r.porClasse.bardo, c=r.porClasse.clerigo;
        if(poder.compararCB||poder.ataqueAliadoCB||poder.tabelaCB)
          html+=numeroSubclasse('ca',poder.ataqueAliadoCB||poder.tabelaCB?'CA do alvo':'CA ou CD da jogada (valor a comparar)',1,50,15);
        if(poder.modoCB||poder.ataqueAliadoCB) html+='<label class="form-field">Rolagem original<select data-sub="'+
          (poder.ataqueAliadoCB?'modo':'modoTesteHabilidade')+'">'+modoSubclasse()+'</select></label>';
        if(poder.linhasCB==='nomes'||chave==='sub:atuacaoCriacao'&&b.nivel>=14) html+=
          '<label class="form-field">'+(chave==='sub:atuacaoCriacao'?'Outros objetos Pequenos ou Menores':'Criaturas elegíveis')+
          ' (separe por vírgulas)<input data-sub="nomesCB" maxlength="260"></label>';
        if(poder.linhasCB==='vida'||poder.linhasCB==='area'){
          const vida=poder.linhasCB==='vida';
          const qtd=vida?6:30;
          html+=numeroSubclasse('quantidadeHabilidade',vida?'Criaturas que recebem cura':'Criaturas adicionais na área',vida?1:0,qtd,vida?1:0)+
            '<div data-alvos-poder class="damage-targets"></div>';
        }
        if(poder.dadosCB) html+=numeroSubclasse('quantidadeCB','Quantidade de dados do dano',1,50,2)+
          selecionar('ladosCB','Dado',{4:'d4',6:'d6',8:'d8',10:'d10',12:'d12',20:'d20'});
        if(chave==='sub:duplicidadeClerigo'&&c.nivel>=17) html+=numeroSubclasse('quantidadeCB','Duplicatas criadas',1,4,4);
        if(poder.ataqueAliadoCB) html+=
          '<label class="form-field">Aliado que vai atacar<input data-sub="nomeAliado" maxlength="48"></label>'+
          numeroSubclasse('bonusAliado','Bônus para acertar do aliado',-20,40,5)+
          numeroSubclasse('qtdDadosAliado','Quantidade de dados da arma do aliado',1,12,1)+
          numeroSubclasse('dadoAliado','Lados do dado da arma',4,20,8)+
          numeroSubclasse('danoFixoAliado','Modificador fixo do dano',-10,30,3)+
          '<label class="form-field">Defesa contra o dano<select data-sub="defesaHabilidade">'+opcoesDefesa()+'</select></label>';
        if(poder.tabelaCB){
          const e=efeitosBr.rolarConto;
          const opcoes=e?.lados===e?.dado?Array.from({length:ladosInspiracao(b)},(_,i)=>i+1):[e?.dado,e?.lados].filter(Boolean);
          html+=selecionar('contoCB','Conto armazenado',Object.fromEntries(opcoes.map(n=>[n,n+' · '+nomeConto(n)])))+
            numeroSubclasse('testeMod','Bônus da resistência do alvo do conto',-20,30,0)+
            '<label class="form-field">Rolagem da resistência<select data-sub="modoTesteHabilidade">'+modoSubclasse()+'</select></label>'+
            '<label class="form-field">Defesa contra o dano<select data-sub="defesaHabilidade">'+opcoesDefesa()+'</select></label>';
        }
        if(poder.magiaEscolhidaCB){
          const candidatas=magias.filter(m=>m.nivel<=Math.min(r.prof,b.maxCirculo)&&['Adivinhação','Necromancia'].includes(m.escola));
          html+=selecionar('magiaSubclasseCB','Magia da sessão',Object.fromEntries(candidatas.map(m=>[m.id,m.nome])));
        }
      }
      if(poder.mf){
        if(poder.confirmarMF) html+=marcaSubclasse('confirmarMF',poder.confirmarMF);
        if(poder.compararMF) html+=numeroSubclasse('ca',chave==='sub:mordidaCao'?'CA da presa':'CD ou CA da jogada',1,50,15);
        if(poder.spMax) html+=numeroSubclasse('gastoSPMF','Pontos de feitiçaria a gastar',poder.sp,poder.spMax,poder.sp);
        if(poder.intAlvo) html+=numeroSubclasse('intAlvoMF','Inteligência do alvo',0,30,10);
        if(poder.qtdMF) html+=numeroSubclasse('quantidadeMF',poder.qtdMF,0,120,1);
        if(poder.tipoMF) html+=selecionar('tipoDanoMF','Tipo de dano',Object.fromEntries(tiposBuff.map(t=>[t,rotuloTipo(t)])));
        if(chave==='sub:deflexaoArcana') html+=numeroSubclasse('ca','CA ou CD da resistência',1,50,r.armadura);
        if(chave==='sub:deslocarCronal') html+='<label class="form-field">Rolagem original<select data-sub="modoTesteHabilidade">'+modoSubclasse()+'</select></label>';
        if(poder.variosMF) html+=Object.entries(poder.variosMF).map(([k,v])=>marcaSubclasse(k,v)).join('');
        if(poder.portento) html+=selecionar('portentoMF','Dado de Portento',Object.fromEntries(idsPortento.filter(k=>efeitosBr[k]?.dado).map(k=>[k,efeitosBr[k].dado])));
        if(poder.opcoesCaos) html+=selecionar('escolhaBr','Resultado do surto',Object.fromEntries(
          [efeitosBr.escolherCaos?.dado,efeitosBr.escolherCaos?.lados].filter(Boolean).map(n=>[n,n+' · '+resumoSurtoMF(n)])));
        if(poder.escolherMagiaMF||poder.truqueLamina){
          const lista=magias.filter(m=>estaPreparada(ficha,r,m.id,'mago')&&(poder.truqueLamina?!m.nivel&&tipoDeConjuracao(m)==='acao':
            poder.escolherMagiaMF==='ritual'?m.ritual:[1,2].includes(m.nivel)&&tipoDeConjuracao(m)==='acao'));
          html+=selecionar('magiaSubclasseMF','Magia',{'':'Escolha uma magia',...Object.fromEntries(lista.map(m=>[m.id,m.nome]))});
          if(poder.truqueLamina) html+=numeroSubclasse('modTruqueMF','Bônus da resistência contra o truque',-20,30,0);
        }
        if(!poder.teste&&['sub:deflexaoArcana','sub:mudarFase'].includes(chave)&&
            (chave==='sub:deflexaoArcana'?r.porClasse.mago.nivel>=14:r.porClasse.feiticeiro.nivel>=18))
          html+=numeroSubclasse('quantidadeHabilidade','Alvos elegíveis',0,chave==='sub:deflexaoArcana'?3:30,0)+'<div data-alvos-poder class="damage-targets"></div>';
      }
    }
    painel.innerHTML = html;
    if(poder?.invocacaoCombate==='Bestow Curse') mostrarAtributoMaldicao(painel,'data-sub');
    if(poder?.magiaToque){
      const alvo=painel.querySelector('[data-sub=escolhaBr]');
      const mostrar=()=>{
        painel.querySelector('[data-toque-eu]').hidden=alvo.value!=='eu';
        painel.querySelector('[data-toque-aliado]').hidden=alvo.value!=='aliado';
      };
      alvo.onchange=mostrar;
      mostrar();
    }
    const configTasha=painel.querySelector('[data-config-tasha]');
    if(configTasha){
      renderConfigInvocacao(configTasha,magias.find(m=>m.original==='Find Familiar'),1);
      const formas=configTasha.querySelector('[data-inv="forma"]');
      for(const item of [...formas.options]) if(['imp','pseudodragon','quasit','sprite','custom'].includes(item.value)) item.remove();
      configTasha.querySelector('[data-inv="quantidade"]').closest('label').hidden=true;
    }
    const configBruxo=painel.querySelector('[data-config-bruxo]');
    if(configBruxo){
      const magiaInv=magias.find(m=>m.original===poder.invocacaoCombate);
      const fonte=painel.querySelector('[data-sub=fonteHabilidade]');
      const configurar=()=>renderConfigInvocacao(configBruxo,magiaInv,Number(fonte?.value.replace('pacto:',''))||magiaInv.nivel);
      if(fonte) fonte.onchange=configurar;
      configurar();
    }
    const opcaoFera=painel.querySelector('[data-opcao-compartilhar]');
    if(opcaoFera){
      const conjuracao=painel.querySelector('[data-sub=magiaFeraId]');
      const configurar=()=>{
        const item=magiasParaCompartilhar(ficha,turno).find(m=>m.id===conjuracao.value);
        if(item?.magia.original==='Polymorph'){
          const formas=formasMetamorfoseFera(companheiroDoTurno(ficha,turno));
          const definir=nd=>opcao('','Escolha a fera')+formas.filter(f=>f.nd<=nd).map(f=>
            opcao(f.id,escapar(f.nome+' · ND '+(f.nd<1&&f.nd>0?'1/'+1/f.nd:f.nd)))).join('');
          opcaoFera.innerHTML=(ficha.escolhasMP.fera==='outro'?
            selecionar('ndMetamorfoseFera','ND original da fera',{'0':'0','0.125':'1/8','0.25':'1/4'}):'')+
            selecionar('opcaoCompartilhar','Forma da fera',{'':'Escolha a fera'});
          const limiteFera=opcaoFera.querySelector('[data-sub=ndMetamorfoseFera]');
          const listaFeras=opcaoFera.querySelector('[data-sub=opcaoCompartilhar]');
          const alterar=()=>{listaFeras.innerHTML=definir(limiteFera?Number(limiteFera.value):.25);};
          if(limiteFera) limiteFera.onchange=alterar;
          alterar();
          return;
        }
        const opcoes=item&&!item.uso.opcaoCompartilhar?opcoesMagiaCompartilhada(item.magia.original):null;
        opcaoFera.innerHTML=opcoes?selecionar('opcaoCompartilhar','Opção usada na conjuração',opcoes):'';
      };
      conjuracao.onchange=configurar;
      configurar();
    }
    const configPastor=painel.querySelector('[data-config-pastor]');
    if(configPastor){
      renderConfigInvocacao(configPastor,magias.find(m=>m.original==='Conjure Animals'),9);
      const quantidade=configPastor.querySelector('[data-inv=quantidade]');
      quantidade.value='4';quantidade.disabled=true;quantidade.parentElement.hidden=true;
    }
    const quantidade = painel.querySelector('[data-sub=quantidadeHabilidade]');
    if (quantidade) {
      const alvos = painel.querySelector('[data-alvos-poder]');
      const desenhar = () => {
        const anteriores = [...alvos.children].map(linha=>lerSubCampos(linha));
        const numero = limite(quantidade.value,Number(quantidade.min),Number(quantidade.max),Number(quantidade.min));
        const preservar=poder.linhasCB==='vida';
        const tipoTeste=poder.teste||(poder.tabelaCB?testesConto[Number(painel.querySelector('[data-sub=contoCB]')?.value)]:'')||
          (chave==='sub:rolarInspiracaoAliado'?'Constituição':'Destreza');
        alvos.innerHTML = Array.from({length:numero},(_,i)=>'<div class="damage-target"><label class="form-field">Nome do alvo '+
          (i+1)+'<input data-sub="nome" maxlength="48" value="'+escapar(anteriores[i]?.nome||'')+'"></label>'+
          (preservar?marcaSubclasse('incluiEu','Este alvo é meu personagem',anteriores[i]?.incluiEu)+
            marcaSubclasse('naoElegivel','É um morto-vivo ou constructo',anteriores[i]?.naoElegivel)+
            numeroSubclasse('pv','PV atuais',0,999,anteriores[i]?.pv||0)+numeroSubclasse('pvMax','PV máximos',1,999,anteriores[i]?.pvMax||20)+
            numeroSubclasse('pedido','PV de cura a distribuir',0,100,anteriores[i]?.pedido||0):
          ((poder.areaDBA||poder.areaInvocacao)&&!poder.teste?'':numeroSubclasse('mod','Bônus de '+tipoTeste,-20,30,anteriores[i]?.mod || 0))+
          (poder.areaInvocacao&&!poder.teste?'':'<label class="form-field">Rolagem da resistência<select data-sub="modo">'+modoSubclasse()+'</select></label>')+
          (poder.mp||poder.mf||poder.cb||poder.dba||poder.areaInvocacao?'<label class="form-field">Defesa contra dano<select data-sub="defesa">'+opcoesDefesa()+'</select></label>':'')+
          (pertoAnciao?marcaSubclasse('perto','Inimigo a até 3 m',anteriores[i]?.perto):''))+'</div>').join('');
        [...alvos.children].forEach((linha,i)=>{
          if(preservar) return;
          const rolagem=linha.querySelector('[data-sub=modo]');
          if(rolagem) rolagem.value=anteriores[i]?.modo||'normal';
          if(poder.mp||poder.mf||poder.cb||poder.dba||poder.areaInvocacao) linha.querySelector('[data-sub=defesa]').value=anteriores[i]?.defesa||'normal';
        });
      };
      quantidade.oninput = () => { if (quantidade.validity.valid) desenhar(); };
      const conto=painel.querySelector('[data-sub=contoCB]');
      if(conto) conto.onchange=desenhar;
      desenhar();
    }
    const quantidadeMP=painel.querySelector('[data-sub=quantidadeAtaquesMP]');
    if(quantidadeMP && painel.querySelector('[data-ataques-mp]')){
      const conteudo = painel.querySelector('[data-ataques-mp]');
      const redesenhar=()=>{
        const anteriores=[...conteudo.children].map(lerSubCampos);
        conteudo.innerHTML=Array.from({length:limite(quantidadeMP.value,Number(quantidadeMP.min),Number(quantidadeMP.max),2)},(_,i)=>
          '<div class="damage-target"><label class="form-field">Alvo do ataque '+(i+1)+'<input data-sub="nome" maxlength="48" value="'+
          escapar(anteriores[i]?.nome||'')+'"></label>'+numeroSubclasse('ca','CA',1,40,anteriores[i]?.ca||16)+
          '<label class="form-field">Rolagem<select data-sub="modo">'+modoSubclasse()+'</select></label>'+
          (r.porClasse.monge?.subclasseId==='warrior-of-the-open-hand'&&chave==='sub:rajadaGolpes'?
            selecionar('tecnMao','Técnica deste ataque',opcoesMaoAberta):'')+'</div>').join('');
        [...conteudo.children].forEach((linha,i)=>{
          linha.querySelector('[data-sub=modo]').value=anteriores[i]?.modo||'normal';
          const tecnica=linha.querySelector('[data-sub=tecnMao]');
          if(tecnica) tecnica.value=anteriores[i]?.tecnMao||'';
        });
      };
      quantidadeMP.oninput=()=>{if(quantidadeMP.validity.valid) redesenhar();};
      redesenhar();
    }
  }
  painel.hidden = !painel.childElementCount;
  return poder;
}

const opcoesMaoAberta = {'':'Nenhuma',derrubar:'Derrubar · Destreza',empurrar:'Empurrar · Força',reacoes:'Impedir reações'};

function camposDoPoderMP(p,id,r,efeitos,selecionar,nome) {
  let html='';
  const m=r.porClasse.monge, ptr=r.porClasse.patrulheiro;
  const defesa=(key='defesaHabilidade',rotulo='Defesa contra este dano')=>
    '<label class="form-field">'+rotulo+'<select data-sub="'+key+'">'+opcoesDefesa()+'</select></label>';
  if(p.confirmar) html+=marcaSubclasse('confirmarMP',p.confirmar);
  if(p.escalar){
    const max={dado:20,morte:10,afiar:3,sol:3,solar:Math.floor(m.nivel/2),circulo:limiteKiMagia2014(m.nivel)}[p.escalar];
    const min=p.ki||0;
    html+=numeroSubclasse('kiMP','Pontos de ki a gastar',min,Number.isFinite(max)?max:min,min);
  }
  if(p.dano&&p.alvo&&!p.defesaBr) html+=defesa();
  if(p.curaMP) html+=marcaSubclasse('incluiEu','Aplicar os PV ao meu personagem',id==='sub:maosCura')+
    (m.nivel>=6&&id==='sub:maosCura'?selecionar('condicaoCuraMP','Também remover',
      {'':'Nenhuma condição',doenca:'Uma doença',cego:'Cego',surdo:'Surdo',paralisado:'Paralisado',veneno:'Envenenado',atordoado:'Atordoado'}):'');
  const rajada=id==='sub:rajadaGolpes';
  if(p.listaAtaques||rajada||id==='sub:raiosSolares'){
    const bebado=rajada&&m.subclasseId==='mestre-bebado'&&m.nivel>=17;
    const min=p.listaAtaques?1:2;
    const max=p.listaAtaques?30:bebado?5:2;
    html+=numeroSubclasse('quantidadeAtaquesMP','Quantidade de ataques',min,max,min)+'<div data-ataques-mp class="damage-targets"></div>';
    if(rajada&&m.nivel>=5) html+=marcaSubclasse('golpeAtordoanteMP','Tentar Golpe Atordoante em acertos elegíveis enquanto houver ki')+
      numeroSubclasse('modResistMarcial','Bônus de Constituição do alvo para Golpe Atordoante',-20,30,0);
    if(rajada&&m.subclasseId==='way-of-mercy') html+=
      numeroSubclasse('curasRajadaMP','Golpes substituídos por Mãos de Cura',0,m.nivel>=11?2:1,0)+
      marcaSubclasse('incluiEu','Aplicar a cura da Rajada ao meu personagem')+
      marcaSubclasse('maosDanoMP','Aplicar Mãos de Dano no primeiro acerto elegível');
    if(rajada&&(efeitos.bracosAstrais||efeitos.despertarAstral))
      html+=selecionar('armaMP','Forma dos golpes',{desarmado:'Golpes desarmados',astral:'Braços Astrais'});
  }
  if(id==='sub:bracosAstrais'&&m.nivel>=6) html+=marcaSubclasse('manifestarRostoMP','Manifestar também o Rosto do Eu Astral por +1 ki');
  if(id==='sub:soproMonge'&&m.nivel>=17) html+=marcaSubclasse('ampliarSopro','Ampliar alcance e dano do sopro por +1 ki');
  if(id==='sub:aspectoDragao'){
    html+=numeroSubclasse('testeMod','Bônus de Sabedoria da criatura amedrontada',-20,30,0);
    if(m.nivel>=17) html+=marcaSubclasse('explodirAura','Aplicar a explosão de 3d10 a criaturas escolhidas na aura')+
      selecionar('tipoDanoMP','Tipo da explosão',elementosDraconicos)+
      numeroSubclasse('quantidadeHabilidade','Criaturas na explosão',0,30,0)+'<div data-alvos-poder class="damage-targets"></div>';
  }
  if(id==='sub:reforcoFeerico') html+=selecionar('formaFadaMP','Temperamento da fada',{Furioso:'Furiosa',Travesso:'Travessa',Alegre:'Alegre'})+
    marcaSubclasse('semConcentracaoFada','Dispensar concentração e reduzir a duração para 1 minuto');
  if(id==='sub:redirecionarBebado') html+=selecionar('tipoDanoMP','Tipo de dano do ataque redirecionado',
    Object.fromEntries(tiposBuff.map(k=>[k,rotuloTipo(k)])));
  const origensFera={'':'Outra criatura',...Object.fromEntries(salvosProtegidos.map(t=>[t,t]))};
  if(p.saudeFera) html+=selecionar('tipoDanoFera','Tipo de dano',Object.fromEntries(
    ['contundente',...tiposCompartilhados.filter(t=>t!=='contundente')].map(t=>[t,rotuloTipo(t)])))+
    marcarDanoFera() + selecionar('fonteFera','Tipo do agressor',origensFera) +
    '<label class="form-field">Rolagem do agressor<select data-sub="modo">'+modoSubclasse()+'</select></label>'+
    numeroSubclasse('bonusAtaqueFera','Bônus de ataque do agressor',-20,40,5)+
    numeroSubclasse('ca','CA da fera (quando a ficha não tiver esse valor)',1,60,15)+
    '<label class="form-field">Nome do agressor<input data-sub="nomeAgressorFera" maxlength="48"></label>'+
    defesa('defesaHabilidade','Defesa do agressor contra retaliação');
  if(p.testeFera) html+=selecionar('tipoTesteFera','Tipo de rolagem',{resistencia:'Resistência',teste:'Teste de atributo'})+
    selecionar('atributoTesteFera','Atributo',Object.fromEntries(atributos.map(([id,nome])=>[id,nome])))+numeroSubclasse('bonusTesteFera','Bônus da fera (vazio usa o bônus da forma)',-20,40,'')+
    numeroSubclasse('ca','CD',1,60,15)+'<label class="form-field">Rolagem<select data-sub="modoTesteHabilidade">'+modoSubclasse()+
      '</select></label>'+selecionar('condicaoFera','Condição',{'':'Nenhuma',amedrontado:'Amedrontado',envenenado:'Envenenado',
      enfeiticado:'Enfeitiçado',possessao:'Possessão'})+selecionar('fonteFera','Tipo da fonte',origensFera)+
    marcaSubclasse('usarResistenciaFera','Somar o d4 de Resistência, se ativo');
  if(p.comando){
    const fera=companheiroDoTurno(ficha,turno);
    const acoes={atacar:'Atacar',disparar:'Disparar',desengajar:'Desengajar',esquivar:'Esquivar',ajudar:'Ajudar',outro:'Outra ação'};
    if(id!=='sub:cederPrimal') html+=selecionar('comandoMP',p.acaoVelocidadeFera?'Ação adicional do companheiro':'Ordem para o companheiro',
      p.acaoVelocidadeFera?{atacar:'Um ataque com arma',disparar:acoes.disparar,desengajar:acoes.desengajar,esconder:'Esconder-se',objeto:'Usar Objeto'}:
        p.comando==='treino'?{disparar:acoes.disparar,desengajar:acoes.desengajar,ajudar:acoes.ajudar}:acoes);
    if(p.comando==='treino') return html;
    if(fera?.formaMetamorfose&&!Object.keys(fera.formaMetamorfose.acoes).length)
      html+='<p class="selected-action">Esta forma não possui ataque no bloco oficial. Escolha outra ação da fera.</p>';
    html+=nome+numeroSubclasse('caCompanheiroMP','CA do alvo do companheiro',1,40,16)+
      '<label class="form-field">Rolagem do companheiro<select data-sub="modoCompanheiroMP">'+modoSubclasse()+'</select></label>'+defesa();
    if(fera?.magiasAtivas?.length) html+=marcaSubclasse('alvoVeFera','O alvo vê a fera quando ela está invisível');
    const forma=fera?.formaMetamorfose;
    if(forma) html+=selecionar('ataqueFeraMetamorfose','Ataque da forma',Object.fromEntries(
      Object.entries(forma.acoes).map(([k,a])=>[k,a.nome])))+
      (forma.matilha?marcaSubclasse('matilhaFeraMetamorfose','A forma tem um aliado apto adjacente ao alvo (Táticas de Matilha)'):'');
    const toxina=forma&&Object.values(forma.acoes).some(a=>a.secundario);
    if(fera?.tipo==='draco'||fera?.veneno||toxina) html+=defesa('defesaElementalMP','Defesa contra o dano adicional');
    if(fera?.tipo==='terra') html+=marcaSubclasse('investidaFera','A fera avançou 6 m em linha reta antes de atacar');
    if(fera?.tipo==='mar') html+=marcaSubclasse('marContundente','Golpe de agarrar causa contundente');
    if(fera?.tipo==='terra'||fera?.caida||fera?.veneno||toxina) html+=numeroSubclasse('testeMod','Bônus da resistência do alvo',-20,30,0);
    if(!p.acaoVelocidadeFera&&(forma?.multi||!forma&&fera?.multi)&&ptr.nivel>=11) html+=marcaSubclasse('multiFera','Usar Multiataque da ficha da fera');
    if(!p.acaoVelocidadeFera&&ptr.nivel>=11&&fera?.tipo!=='draco') html+='<label class="form-field">Segundo alvo (opcional)<input data-sub="alvoSecundarioMP" maxlength="48"></label>'+
      numeroSubclasse('caSecundariaMP','CA do segundo alvo',1,40,16);
    if(p.comando==='classico'&&ptr.nivel>=5) html+=marcaSubclasse('meuAtaqueFera','Fazer também meu ataque com arma');
    if(fera?.tipo==='classico'&&fera.acerto===undefined) html+=
      numeroSubclasse('bonusAliado','Bônus base para acertar da fera',-20,30,4)+
      numeroSubclasse('qtdDadosAliado','Dados base de dano',1,8,1)+numeroSubclasse('dadoAliado','Lados do dado base',4,20,6)+
      numeroSubclasse('danoFixoAliado','Bônus fixo base da fera',-10,30,2)+selecionar('tipoDanoFeraMP','Dano da arma da fera',
        {perfurante:'Perfurante',cortante:'Cortante',contundente:'Contundente'});
  }
  return html;
}

function marcarDanoFera() {
  return marcaSubclasse('ehArma','O dano veio de um ataque com arma')+
    marcaSubclasse('armaComum','A arma era não mágica')+
    marcaSubclasse('armaCorporalFera','O ataque foi corpo a corpo')+
    marcaSubclasse('corpoPertoFera','O ataque foi corpo a corpo a até 1,5 m da fera')+
    marcaSubclasse('misseisMagicos','O dano veio de Mísseis Mágicos')+
    marcaSubclasse('rolarAtaqueFera','Rolar o ataque antes de aplicar o dano')+
    marcaSubclasse('enxergaFera','O agressor vê a fera invisível')+
    marcaSubclasse('ignoraEspelhosFera','O agressor percebe as duplicatas de Reflexos como ilusões')+
    marcaSubclasse('ignoraVisao','O agressor ignora o efeito visual de Nublar');
}

function opcoesMagiaCompartilhada(original) {
  if(original==='Enlarge/Reduce') return {Aumentar:'Aumentar',Reduzir:'Reduzir'};
  if(original==='Enhance Ability') return Object.fromEntries(atributos.map(([id,nome])=>[id,nome]));
  const elementos=original==='Fire Shield'?['de frio','de fogo']:
    ['Absorb Elements','Protection from Energy'].includes(original)?['ácido','de frio','de fogo','elétrico','trovejante']:null;
  return elementos?Object.fromEntries(elementos.map(t=>[t,rotuloTipo(t)])):null;
}

function lerSubCampos(painel) {
  return Object.fromEntries([...painel.querySelectorAll('[data-sub]')].map(el=>[
    el.dataset.sub, el.type==='checkbox'?el.checked:el.value
  ]));
}

function lerPoder(tipo) {
  const painel = $('poder-'+tipo);
  return {...lerSubCampos(painel),invocacaoTasha:painel.querySelector('[data-config-tasha]')?lerInvocacao(painel.querySelector('[data-config-tasha]')):undefined,entradaPastor:painel.querySelector('[data-config-pastor]')?lerInvocacao(painel.querySelector('[data-config-pastor]')):undefined,
    invocacaoBruxo:painel.querySelector('[data-config-bruxo]')?lerInvocacao(painel.querySelector('[data-config-bruxo]')):undefined,
    alvosHabilidade:[...painel.querySelectorAll('[data-alvos-poder] > div')].map(lerSubCampos),
    ataquesMP:[...painel.querySelectorAll('[data-ataques-mp] > div')].map(lerSubCampos)};
}

function camposAtaquePatrulheiro(regras,efeitos,recursos,estado){
  const patrulheiro=regras.porClasse.patrulheiro;
  if(!patrulheiro) return [];
  const campos=[];
  if(recursos.inimigoMarcadoTasha?.saldo>0) campos.push(marcaSubclasse('marcarInimigoTasha',
    efeitos.inimigoMarcadoTasha?'Marcar outro alvo ao acertar · substitui a marca atual':'Marcar o alvo nomeado ao acertar · exige concentração',estado.marcarInimigoTasha));
  const lutaCega=regras.estilosAtivos.has('lutaCega');
  if(lutaCega||patrulheiro.nivel>=18) campos.push(marcaSubclasse('alvoNaoVisivelTasha','O alvo está fora da minha visão',estado.alvoNaoVisivelTasha));
  if(lutaCega) campos.push(marcaSubclasse('alcanceLutaCegaTasha','Alvo a até 3 m, sem cobertura total e sem se esconder de mim',estado.alcanceLutaCegaTasha));
  if(patrulheiro.nivel===20&&!efeitos.matadorFavorecidoTurno&&(!temOpcional(ficha,'inimigoMarcadoTasha')||efeitos.inimigoMarcadoTasha||recursos.inimigoMarcadoTasha?.saldo>0))
    campos.push('<label class="form-field">Matador de Inimigos<select data-sub="matadorFavorecido">'+
      opcao('','Não usar')+opcao('ataque','Alvo favorecido · bônus no acerto')+opcao('dano','Alvo favorecido · bônus no dano')+'</select></label>');
  return campos;
}

function renderMarciais(painel,acao,{arma=false,ataqueMagico=false,disparo=false,encarnacao=false,rapido=false}={}) {
  const sub = opcoesMarciaisDeAtaque(ficha,turno,acao);
  const anterior = {...(painel.id==='marciais-proximo'?acaoEmAndamento()?.ataqueConfig:{}),...lerSubCampos(painel)};
  const mp=sub.mp;
  const escolha = (key,titulo,itens) => itens.length ? '<label class="form-field">'+titulo+'<select data-sub="'+key+'">'+
    opcao('','Nenhum')+itens.map(item=>opcao(item.id,escapar(item.nome))).join('')+'</select></label>' : '';
  const secoes = [];
  if (arma) {
    const regras=calcular(ficha), efeitos=estadoDasSubclasses(ficha,turno).efeitos;
    const bruxo=regras.porClasse.bruxo;
    if(Object.values(efeitos).some(e=>{
      const condicoes=condicoesDaCriatura(efeitos,e.alvo);
      return condicoes.has('caido')||condicoes.has('paralisado')||condicoes.has('inconsciente');
    })) secoes.push(marcaSubclasse('alcanceCondicaoAlvo','Estou a até 1,5 m do alvo da jogada',anterior.alcanceCondicaoAlvo));
    if(Object.keys(efeitos).some(id=>id.startsWith('condicaoCriatura:destacado:')))
      secoes.push(marcaSubclasse('alvoForaDeVista','O alvo está fora da minha visão',anterior.alvoForaDeVista));
    if(Object.keys(efeitos).some(id=>id.startsWith('medoPessoal:')))
      secoes.push(marcaSubclasse('veFonteMedo','A fonte do medo está na minha linha de visão',anterior.veFonteMedo));
    if(regras.porClasse.monge?.nivel>=5) secoes.push(marcaSubclasse('golpeAtordoanteMP','Golpe Atordoante · 1 ki no acerto corpo a corpo',anterior.golpeAtordoanteMP));
    if(regras.arma.recarga&&!regras.infusoesAtivas.tiroRepetido)
      secoes.push(marcaSubclasse('ignoraRecargaInfusao','Uma habilidade me permite ignorar a propriedade Recarga',anterior.ignoraRecargaInfusao));
    if(regras.infusoesAtivas.propulsaoArcana||regras.infusoesAtivas.replica_bracoPropulsao)
      secoes.push(marcaSubclasse('armaPropulsao','Usar a manopla de propulsão com a mão livre',anterior.armaPropulsao),
        marcaSubclasse('arremessoPropulsao','Arremessar a manopla de propulsão',anterior.arremessoPropulsao));
    if(regras.armaPactuada&&bruxo?.invocacoes.includes('golpeMistico')&&!efeitos.golpeMisticoTurno)
      secoes.push(marcaSubclasse('golpeMisticoInv','Golpe Místico · gastar um espaço de Pacto no acerto',anterior.golpeMisticoInv),
        marcaSubclasse('derrubaMistico','O alvo é Enorme ou menor e pode ser derrubado',anterior.derrubaMistico));
    if(bruxo?.invocacoes.includes('vistaDiabo'))
      secoes.push(marcaSubclasse('alvoEscuro','O alvo está na escuridão a até 36 m',anterior.alvoEscuro));
    if(temOpcional(ficha,'miraFocada')&&estadoDasSubclasses(ficha,turno).recursos.ki?.saldo>0)
      secoes.push(numeroSubclasse('miraFocada','Ki para Mira Focada se errar',0,Math.min(3,estadoDasSubclasses(ficha,turno).recursos.ki.saldo),anterior.miraFocada||0));
    if(temOpcional(ficha,'golpesAbencoados')&&!efeitos.golpesAbencoados) secoes.push(marcaSubclasse('golpesAbencoados','Golpes Abençoados · acrescentar 1d8 radiante no acerto',anterior.golpesAbencoados));
    if(efeitos.corpoVazio||efeitos.umaComSombras||efeitos.veuNatureza) secoes.push(marcaSubclasse('alvoEnxergaInvisivel','O alvo consegue ver meu personagem invisível',anterior.alvoEnxergaInvisivel));
    secoes.push(...camposAtaquePatrulheiro(regras,efeitos,estadoDasSubclasses(ficha,turno).recursos,anterior));
    if(regras.porClasse.artifice?.subclasseId==='armorer'&&efeitos.armaduraArcana) secoes.push(marcaSubclasse('armaDBA',
      efeitos.armaduraArcana.alvo==='guardiao'?'Usar Manoplas Trovejantes':'Usar Lançador Elétrico',Boolean(anterior.armaDBA)));
    if(regras.porClasse.bruxo?.subclasseId==='patrono-morto-vivo'&&regras.porClasse.bruxo.nivel>=6)
      secoes.push(marcaSubclasse('toqueDBA','Aplicar Toque do Túmulo no primeiro acerto',anterior.toqueDBA!==false));
    const atacar=['arma','sub:soproMonge','sub:cederPrimal'].includes(acao) &&
      ['marciais-acao','marciais-proximo'].includes(painel.id);
    if(mp.monge&&(atacar||painel.id==='marciais-reacao')){
      secoes.push('<label class="form-field">Forma do ataque<select data-sub="armaMP">'+opcao('','Arma equipada')+
        opcao('desarmado','Ataque desarmado',anterior.armaMP==='desarmado')+
        (mp.astral?opcao('astral','Braços Astrais',anterior.armaMP==='astral'):'')+
        (mp.solar&&atacar?opcao('solar','Raio Solar',anterior.armaMP==='solar'):'')+'</select></label>');
    }
    if(mp.presencaSolar) secoes.push(escolha('elementoGolpeMP','Elemento do golpe desarmado',
      Object.entries(elementosDraconicos).map(([id,nome])=>({id,nome}))));
    if(mp.palma) secoes.push(marcaSubclasse('palmaMP','Marcar com Palma Vibrante no acerto desarmado · 3 ki',anterior.palmaMP));
    if(mp.mercy&&painel.id!=='marciais-bonus') secoes.push(marcaSubclasse('maosDanoMP','Mãos de Dano no acerto desarmado · 1 ki',anterior.maosDanoMP));
    if(mp.presas&&atacar){
      if(painel.id==='marciais-acao') secoes.push(marcaSubclasse('presasMP','Ativar Presas da Serpente de Fogo ao Atacar · 1 ki',anterior.presasMP));
      secoes.push(marcaSubclasse('danoPresasMP','No acerto de Presas, somar 1d10 de fogo · 1 ki',anterior.danoPresasMP));
    }
    if(mp.golpeKensei) secoes.push(marcaSubclasse('golpeKenseiMP','Golpe Hábil no acerto com arma de Kensei · 1 ki',anterior.golpeKenseiMP));
    if(mp.precisaoKensei) secoes.push(marcaSubclasse('precisaoKenseiMP','Se errar com arma de monge, usar Precisão Infalível',anterior.precisaoKenseiMP));
    if(mp.sorteBebado) secoes.push(marcaSubclasse('sorteBebadoMP','Cancelar desvantagem com Sorte do Bêbado · 2 ki',anterior.sorteBebadoMP));
    if(mp.colosso) secoes.push(marcaSubclasse('alvoFeridoMP','O alvo já perdeu PV · Matador de Colossos',anterior.alvoFeridoMP));
    if(mp.horda&&atacar) secoes.push(marcaSubclasse('hordaMP','Usar Destruidor de Hordas contra outra criatura próxima',anterior.hordaMP));
    if(mp.emboscador&&atacar&&painel.id==='marciais-acao')
      secoes.push(marcaSubclasse('primeiroTurnoObscuro','Primeiro turno do combate · Emboscador Aterrador',anterior.primeiroTurnoObscuro));
    if(mp.rajadaObscura&&atacar) secoes.push(marcaSubclasse('rajadaObscuraMP','Se errar, usar Rajada do Perseguidor',anterior.rajadaObscuraMP));
    if(mp.golpeDistante&&atacar) secoes.push(marcaSubclasse('golpeDistanteMP','Após atacar dois alvos diferentes, usar Ataque Distante',anterior.golpeDistanteMP));
    if(mp.enxame) secoes.push(escolha('enxameMP','Enxame Reunido',[{id:'dano',nome:'Causar dano perfurante'},
      {id:'alvo',nome:'Mover o alvo · Força'},{id:'mover',nome:'Mover-me 1,5 m'}]));
    if(mp.draco) secoes.push(marcaSubclasse('infusaoDracoMP','O draco usa a reação dele para infundir meu acerto com arma',anterior.infusaoDracoMP));
    if (sub.armaEspecial && ['marciais-acao','marciais-proximo'].includes(painel.id) && acao==='arma') {
      const op = armasDeSubclasse[sub.armaEspecial];
      secoes.push('<label class="form-field">Arma usada<select data-sub="armaEspecial">'+
        opcao('','Arma equipada')+opcao(sub.armaEspecial,op.nome,anterior.armaEspecial===sub.armaEspecial)+'</select></label>');
    }
    if (sub.arremessoBr) secoes.push(marcaSubclasse('arremesso','Arremessar a arma',anterior.arremesso));
    if (sub.furtivoSolo) secoes.push(marcaSubclasse('espadachimSolo','Estou a até 1,5 m do alvo e sem outra criatura adjacente',anterior.espadachimSolo));
    if (sub.assassinar) secoes.push(marcaSubclasse('alvoSemTurno','O alvo ainda não teve turno neste combate',anterior.alvoSemTurno),
      marcaSubclasse('alvoSurpreso','O alvo está surpreso neste momento',anterior.alvoSurpreso));
    if (sub.descuidado) secoes.push(marcaSubclasse('descuidado','Ataque Descuidado no primeiro ataque do meu turno',anterior.descuidado));
    if (sub.emboscadaBatedor) secoes.push(marcaSubclasse('primeiraRodadaBr','Esta é a primeira rodada do combate',anterior.primeiraRodadaBr));
    if (sub.duelista) secoes.push(marcaSubclasse('duelista','Se errar, usar Mestre Duelista para rerrolar com vantagem',anterior.duelista));
    if (sub.teleguiado) secoes.push(marcaSubclasse('teleguiado','Se a Lâmina Psíquica errar, tentar Golpe Teleguiado',anterior.teleguiado));
    if (sub.infecciosa) secoes.push('<label class="form-field">Fúria Infecciosa<select data-sub="infecciosa">'+
      opcao('','Não usar')+opcao('dano','Causar 2d12 psíquico',anterior.infecciosa==='dano')+
      opcao('reacao','Forçar o alvo a usar a reação',anterior.infecciosa==='reacao')+'</select></label>');
    secoes.push(escolha('manobra','Manobra',sub.manobras));
    if (rapido && sub.rapido) secoes.push(marcaSubclasse('rapido',
      'Ataque Rápido · Trocar a vantagem por outro ataque contra o mesmo alvo',anterior.rapido));
    if (sub.lenda) secoes.push(marcaSubclasse('lenda','Usar Lenda Viva para transformar um erro em acerto',anterior.lenda));
    if (sub.baluarte) secoes.push(marcaSubclasse('alvoExtraplanar','Alvo é aberração, celestial, elemental, feérico ou ínfero',anterior.alvoExtraplanar));
    if (sub.investida) secoes.push(marcaSubclasse('investida','Investida Feroz · Avancei 3 m em linha reta antes deste ataque',anterior.investida));
    if (disparo) secoes.push(escolha('disparo','Disparo Arcano',sub.disparos));
    if (sub.psi) secoes.push(marcaSubclasse('psi','Golpe Psiônico no acerto, com alvo a até 9 m',anterior.psi),
      calcular(ficha).nivelGuerreiro>=7 ? marcaSubclasse('empurraoPsi','Tentar derrubar ou mover o alvo com o Golpe Psiônico',anterior.empurraoPsi) : '');
    if (sub.gigante) secoes.push(marcaSubclasse('gigante','Aplicar o dano do Poder do Gigante no acerto',anterior.gigante??true));
    if (sub.fogo) secoes.push(marcaSubclasse('runaFogo','Invocar Runa de Fogo no acerto',anterior.runaFogo));
    if (sub.marca) secoes.push(marcaSubclasse('marcar','Marcar o alvo nomeado no acerto',anterior.marcar??true));
    if (sub.encarnacao && encarnacao) secoes.push(marcaSubclasse('encarnacao','Liberar Encarnação · +1 ataque corpo a corpo da posição do eco',anterior.encarnacao));
  }
  if (sub.guiado && (arma || ataqueMagico)) secoes.push(marcaSubclasse('guiado','Usar Ataque Guiado se +10 transformar o erro em acerto',anterior.guiado));
  const cb=sub.cb;
  if(arma&&cb.golpe){
    secoes.push(marcaSubclasse('golpeDivinoCB','Aplicar Golpe Divino no primeiro acerto elegível',anterior.golpeDivinoCB??true));
    if(calcular(ficha).porClasse.clerigo.subclasseId==='natureza') secoes.push('<label class="form-field">Elemento de Golpe Divino'+
      '<select data-sub="elementoDivinoCB">'+['de frio','de fogo','elétrico'].map(t=>opcao(t,rotuloTipo(t),anterior.elementoDivinoCB===t)).join('')+'</select></label>');
  }
  if(arma&&cb.toque) secoes.push(marcaSubclasse('toqueMorteCB','Toque da Morte no acerto corpo a corpo · Canalizar Divindade',anterior.toqueMorteCB));
  if(arma&&cb.ira) secoes.push(marcaSubclasse('iraDestrutivaCB','Usar Ira Destrutiva se causar dano elétrico ou trovejante',anterior.iraDestrutivaCB));
  if(arma&&cb.psi&&cb.inspiracao) secoes.push(marcaSubclasse('laminasPsiquicasCB','Lâminas Psíquicas no acerto · Inspiração de Bardo',anterior.laminasPsiquicasCB));
  if(arma&&cb.espadas&&(cb.mestre||cb.inspiracao)&&['marciais-acao','marciais-proximo'].includes(painel.id)){
    const floreios={'':'Sem floreio',defensivo:'Defensivo · Bônus de CA',cortante:'Cortante · Dano secundário',movel:'Móvel · Empurrar'};
    secoes.push('<label class="form-field">Floreio de Lâmina<select data-sub="floreioCB">'+
      Object.entries(floreios).map(([k,v])=>opcao(k,v,k===(anterior.floreioCB||''))).join('')+'</select></label>'+
      (cb.mestre?marcaSubclasse('floreioMestreCB','Floreio do Mestre · d6 sem gastar Inspiração',anterior.floreioMestreCB??true):'')+
      '<label class="form-field">Alvo opcional do Floreio Cortante<input data-sub="alvoFloreioCB" maxlength="48" value="'+escapar(anterior.alvoFloreioCB||'')+'"></label>'+
      '<label class="form-field">Defesa do segundo alvo<select data-sub="defesaFloreioCB">'+opcoesDefesa()+'</select></label>');
  }
  if(arma&&cb.vinculo) secoes.push(marcaSubclasse('vinculoPertoCB','Estou a alcance de outro vinculado · somar 1d4 à jogada',anterior.vinculoPertoCB));
  if(arma&&cb.duplicata) secoes.push(marcaSubclasse('pertoDuplicataCB','Eu e a duplicata estamos adjacentes ao alvo e ele vê a ilusão',anterior.pertoDuplicataCB));
  painel.hidden = !secoes.some(Boolean);
  if (painel.hidden) { painel.replaceChildren(); return; }
  const mostraResistencia = arma && (mp.enxame || sub.golpeMortal || sub.infecciosa || sub.investida || sub.fogo || sub.manobras.some(m=>m.teste) || disparo && sub.disparos.length ||
    sub.psi && calcular(ficha).nivelGuerreiro>=7);
  const campos = secoes.join('')+(mostraResistencia||arma&&calcular(ficha).porClasse.monge?.nivel>=5?
    numeroSubclasse('modResistMarcial','Bônus da resistência do alvo contra a habilidade',-20,30,anterior.modResistMarcial||0)+
    '<label class="form-field">Rolagem da resistência<select data-sub="modoResistMarcial">'+modoSubclasse()+'</select></label>' : '')+
    (disparo && sub.disparos.some(x=>x.id==='perfuracao'||x.area) ? '<div data-disparo-area class="form-row" hidden>'+
      numeroSubclasse('alvosDisparo','Criaturas adicionais na explosão',0,30,anterior.alvosDisparo || 0)+
      '<label class="form-field" data-defesa-explosao>Defesa das criaturas adicionais<select data-sub="defesaDisparo">'+opcoesDefesa()+'</select></label></div>' : '')+
    (arma && sub.manobras.some(m=>m.secundario)?'<div data-varredura class="form-row" hidden>'+
      '<label class="form-field">Segundo alvo ao alcance<input data-sub="varrerAlvo" maxlength="48" value="'+escapar(anterior.varrerAlvo||'')+'"></label>'+
      numeroSubclasse('varrerCA','CA do segundo alvo',1,40,anterior.varrerCA || 16)+
      '<label class="form-field">Defesa do segundo alvo<select data-sub="varrerDefesa">'+opcoesDefesa()+'</select></label></div>':'')+
    (arma && sub.manobras.some(m=>m.teste)?marcaSubclasse('cdComDestreza','Usar Destreza para a CD das manobras',
      anterior.cdComDestreza??(ficha.des>ficha.for))+marcaSubclasse('alvoMaior','O alvo é Enorme ou maior',anterior.alvoMaior):'');
  painel.innerHTML = campos;
  for (const key of ['manobra','disparo','modoResistMarcial','defesaDisparo','varrerDefesa','elementoGolpeMP','enxameMP']) {
    const select = painel.querySelector('[data-sub='+key+']');
    if (select && [...select.options].some(o=>o.value===anterior[key])) select.value = anterior[key];
  }
  const varredura = painel.querySelector('[data-varredura]');
  const manobra = painel.querySelector('[data-sub=manobra]');
  if (varredura && manobra) {
    const atualizar = () => { varredura.hidden = manobra.value!=='varrer'; };
    manobra.addEventListener('change',atualizar);
    atualizar();
  }
  const disparoSelect = painel.querySelector('[data-sub=disparo]');
  const area = painel.querySelector('[data-disparo-area]');
  if (disparoSelect && area) {
    const atualizar = () => {
      const explosiva = disparoSelect.value==='explosao';
      const perfurante = disparoSelect.value==='perfuracao';
      area.hidden = !explosiva && !perfurante;
      const contagem = area.querySelector('input');
      contagem.disabled = area.hidden;
      contagem.min = perfurante?'1':'0';
      if (perfurante && Number(contagem.value)<1) contagem.value = '1';
      contagem.parentElement.firstChild.textContent = perfurante?'Criaturas na linha':'Criaturas adicionais na explosão';
      area.querySelector('[data-defesa-explosao]').hidden = !explosiva;
    };
    disparoSelect.addEventListener('change',atualizar);
    atualizar();
  }
}

function tiposMarciaisDeDano(r) {
  const id = r.porClasse.guerreiro?.subclasseId;
  const c=r.porClasse.clerigo,b=r.porClasse.bardo;
  return [...(id==='psi-warrior'?['de força']:id==='rune-knight'?['de fogo']:
    id==='arqueiro-arcano'?['de força','psíquico','necrótico','de veneno']:[]),
    ...(temOpcional(ficha,'golpesAbencoados')?['radiante']:
      c?.subclasseId==='natureza'&&c.nivel>=8?['de frio','de fogo','elétrico']:[golpeDivinoCB(c,r.arma.tipo)]),
    ...(c?.subclasseId==='dominio-da-morte'?['necrótico']:[]),...(b?.subclasseId==='colegio-dos-sussurros'?['psíquico']:[])].filter(Boolean);
}

function renderAcao() {
  const r = calcular(ficha);
  const { id: escolhida, origem } = escolhaSimulador($('acao').value);
  const pocao = escolhida.startsWith('pocao:') && pocoesDisponiveis(ficha, turno).find(item => item.id === escolhida.slice(6));
  $('campo-alvo-pocao').hidden = !pocao;
  const ativo = opcoesDanoAtivo(ficha, turno?.aplicado ? null : turno).find(item => item.id === escolhida);
  const reuso = Boolean(ativo || magiasEmReuso[escolhida]);
  const magia = ativo?.magia || magias.find(m => reuso ? m.original === magiasEmReuso[escolhida] : m.id === escolhida);
  const poder = renderPoder('acao',escolhida);
  const ataquesAtivos = efeitosSimulados();
  const usaArma = escolhida === 'arma' || escolhida === 'arma-sombria' || poder?.substituiMP || poder?.truqueLamina || truqueComArma(magia);
  const br = opcoesMarciaisDeAtaque(ficha,turno,escolhida);
  renderMarciais($('marciais-acao'),escolhida,{arma:usaArma,ataqueMagico:modeloDanoMagia(magia)?.teste==='ataque',
    disparo:escolhida==='arma',encarnacao:['arma','arma-sombria'].includes(escolhida),rapido:['arma','arma-sombria'].includes(escolhida)});
  $('campo-atacar-forca').hidden = !usaArma || !(br.mp.monge || r.arma.finesse || escolhida === 'arma-sombria' || br.armaEspecial==='laminaPsi');
  $('campo-furtivo').hidden = $('campo-aliado-furtivo').hidden = !usaArma || !br.furtivoDisponivel;
  $('controles-ataque-arma').hidden = !usaArma;
  $('campo-alvo-perto').hidden = !r.arma.distancia || !ataquesAtivos.some(item => item.original === 'Spirit Shroud');
  $('campo-usar-zephyr').hidden = !ataquesAtivos.some(item => item.original === 'Zephyr Strike' && !item.buff.estado);
  $('campo-vinhas-for').hidden = $('campo-vinhas-grande').hidden = !ataquesAtivos.some(item => item.original === 'Ensnaring Strike' && !item.buff.estado);
  $('campo-alvo-moveu').hidden = magia?.original !== 'Booming Blade';
  $('campo-segundo-alvo').hidden = magia?.original !== 'Green-Flame Blade';
  $('campo-ca').hidden = $('campo-modo').hidden = !usaArma;
  $('campo-bencao').hidden = !usaArma && modeloDanoMagia(magia)?.teste !== 'ataque' && !modeloDanoMagia(magia)?.impacto;
  $('alvo-ca').disabled = !usaArma;
  $('campo-circulo').hidden = reuso || !(magia?.nivel > 0);
  const imposicao = escolhida === 'imposicao';
  $('campo-alvo-magico').hidden = !imposicao && !(curaMagiaCB[magia?.original]&&!curaMagiaCB[magia.original].efeito) &&
    !(!reuso && (magiasPropriasDeToque.has(magia?.original)|| (modeloBuff(magia) ? modeloBuff(magia).alvoPessoal : magia?.concentracao)));
  const alvo = $('alvo-magico');
  const pontos = $('pontos-imposicao');
  alvo.options[0].disabled = imposicao && ficha.pv >= ficha.pvMax;
  if (alvo.options[0].disabled) alvo.value = 'aliado';
  $('campo-imposicao').hidden = pontos.disabled = !imposicao;
  pontos.max = Math.min(r.imposicao - (turno?.imposicao || 0), alvo.value === 'aliado' ? 100 : ficha.pvMax - ficha.pv);
  if (Number(pontos.value) > Number(pontos.max) && Number(pontos.max) > 0) pontos.value = pontos.max;
  const expulsa = ['repelir','expulsarMortos'].includes(escolhida);
  $('campo-repelir-alvos').hidden = $('campo-repelir-sab').hidden = !expulsa;
  $('campo-repelir-nd').hidden=$('repelir-nd').disabled=escolhida!=='expulsarMortos'||!(r.porClasse.clerigo?.nivel>=5);
  $('repelir-alvos').disabled = $('repelir-sab').disabled = !expulsa;
  const canal = saldoCanal(r, turno);
  const custos = !reuso && magia?.nivel ? custosMagia(ficha, r, magia, turno, origem) : [];
  preencherCustos($('circulo'), custos);
  renderBuffMagia($('buff-acao'), magia);
  const invoca = !reuso && modeloInvocacao(magia);
  renderConfigInvocacao($('campos-invocar'),invoca?magia:null,Number($('circulo').value.replace('pacto:','')) || magia?.nivel || 0);
  renderMagiaComMeta('acao',invoca ? null : magia, r, ativo ? String(ativo.reuso.circulo) : $('circulo').value, reuso, ativo, invoca ? magia : null);
  renderDefesas($('defesas-acao'), usaArma ? [escolhida === 'arma-sombria' ? 'psíquico' : r.arma.tipo, ...(r.ataqueRadiante ? ['radiante'] : []),
    ...(escolhida === 'arma-sombria' ? [] : (r.arma.adicionais || []).map(parte => parte.tipo)),
    ...(br.armaEspecial ? [armasDeSubclasse[br.armaEspecial].tipo] : []),
    ...(br.infecciosa ? ['psíquico'] : []),...(br.giganteElemental ? [br.giganteElemental] : []),
    ...(br.mp.monge?['contundente']:[]),...(br.mp.astral||r.porClasse.patrulheiro?.subclasseId==='andarilho-do-horizonte'?['de força']:[]),
    ...(br.mp.solar?['radiante']:[]),...(br.mp.mercy?['necrótico']:[]),...(br.mp.presas?['de fogo']:[]),
    ...(br.mp.presencaSolar?Object.keys(elementosDraconicos):[]),...(br.mp.enxame?['perfurante']:[]),
    ...(r.porClasse.patrulheiro?.subclasseId==='fey-wanderer'?['psíquico']:[]),
    ...(r.porClasse.artifice?.subclasseId==='armorer'?['elétrico','trovejante']:[]),
    ...(r.porClasse.bruxo?.invocacoes.includes('bebeVida')?['necrótico']:[]),
    ...(br.mp.draco?[companheiroDoTurno(ficha,turno)?.elemento].filter(Boolean):[]),
    ...(r.porClasse.barbaro?.subclasseId==='fanatico' ? [ficha.escolhasBarbaro.divina] : []),
    ...(magia?.original === 'Booming Blade' ? ['trovejante'] : magia?.original === 'Green-Flame Blade' ? ['de fogo'] : []),
    ...ataquesAtivos.map(item => item.buff.tipo),...tiposMarciaisDeDano(r)] : modeloDanoMagia(magia)?.teste === 'ataque' ?
    ataquesAtivos.filter(item => ['marca','perto','geral'].includes(item.modelo.gatilho)).map(item => item.buff.tipo) : []);
  let aviso = poder?.aviso || (reuso ? '' : bloqueioConjuracao(magia, turno));
  if (!reuso && magia && efeitosDoTurno(ficha,turno?.aplicado ? null : turno).furiaRodadas) aviso = 'Fúria impede conjurar.';
  if (!reuso && magia && ataquesAtivos.some(item => item.original === "Tenser's Transformation")) aviso = 'A Transformação de Tenser impede conjurar.';
  if (truqueComArma(magia) && r.arma.distancia) aviso = 'Requer uma arma corpo a corpo.';
  if (!aviso && !reuso && magia?.nivel > 0 && !custos.length) aviso = 'Sem espaço ou uso disponível.';
  if ((expulsa || escolhida === 'sagrada') && canal < 1) aviso = 'Canalizar Divindade está esgotado.';
  if (imposicao && r.imposicao <= (turno?.imposicao || 0)) aviso = 'A reserva de cura está esgotada.';
  if (escolhida === 'sentido' && !r.sentido) aviso = 'Sentido Divino está esgotado.';
  if (escolhida === 'nimbus' && ficha.recursos.nimbus) aviso = 'Nimbus Sagrado já foi usado.';
  $('botao-acao').disabled = Boolean(aviso);
  let descricao;
  if (escolhida === 'arma' || escolhida === 'arma-sombria') {
    const ataques = Math.max(r.ataques, ataquesAtivos.some(item => ["Tenser's Transformation","Tasha's Otherworldly Guise"].includes(item.original)) ? 2 : 1);
    descricao = ataques + (ataques === 1 ? ' ataque nesta ação' : ' ataques na mesma ação') +
      (escolhida === 'arma-sombria' ? ' · Use vantagem se o alvo estiver na penumbra ou escuridão.' :
        ' · ' + sinal(r.acerto + (r.armaSagrada ? r.bonusSagrada : 0)) + ' para acertar') +
      ataquesAtivos.filter(item => !item.buff.estado && item.buff.pessoal)
        .map(item => ' · ' + item.magia.nome + (item.buff.alvo ? ' (' + item.buff.alvo + ')' : '')).join('');
  } else if (pocao) {
    const modelo = pocoes2014[pocao.pocao];
    descricao = modelo.dados + 'd4 + ' + modelo.fixo + ' PV · 1 ação · 1 unidade do inventário';
  } else if (expulsa) {
    descricao = 'Canalizar Divindade · 1 uso · Resistência de Sabedoria, CD ' + r.porClasse[escolhida === 'repelir' ? 'paladino' : 'clerigo'].cd;
  } else {
    descricao = poder?.efeito || ativo?.evento.nome || habilidadesTurno[escolhida]?.efeito || resumoDeMagia(magia);
  }
  $('acao-resumo').innerHTML = icone('info') + escapar(aviso || descricao);
}

function linhasVisiveis() { return turno?.linhas || []; }
const acaoEmAndamento = () => turno?.acaoSurto || turno;
const temAtaquePendente = acao => acao?.linhas.length < acao?.totalAtaques;
const podeUsarSurto = () => turno?.surtoAtivado && turno.acao && !turno.acaoSurto && !temAtaquePendente(turno);
function usoDaAcao() {
  return turno?.acao === 'arma' ? 'Atacar' : nomeDaOpcao(turno?.acao);
}
function nomeDaOpcao(id) {
  if (id?.startsWith('pocao:')) return ficha.inventario.itens.find(item => item.id === id.slice(6))?.nome || 'Usar poção';
  if (id?.startsWith('anciao:')) return 'Campeão Ancião · '+magias.find(m=>m.id===id.split(':')[1])?.nome;
  if (id?.startsWith('sub:')) return ['acao','bonus','reacao','livre'].flatMap(tipo=>acoesDeSubclasse(ficha,turno,tipo)).find(p=>p.id===id)?.nome;
  if (id?.startsWith('acelerada:')) return 'Magia Acelerada · ' + magias.find(item=>item.id===id.slice(10))?.nome;
  if (id?.startsWith('comandar:')) return 'Comandar · ' + magias.find(item=>item.id===id.slice('comandar:'.length))?.nome;
  if (id === 'arma-sombria') return 'Atacar · Lâmina Sombria';
  if (id?.startsWith('efeito:')) {
    const [,magia,evento] = id.split(':');
    const registro = magias.find(item => item.id === magia);
    return registro?.nome + ' · ' + eventosDeDano(registro).find(item => item.id === evento)?.nome;
  }
  if (magiasEmReuso[id]) return 'Atacar com ' + magias.find(item => item.original === magiasEmReuso[id]).nome;
  if (id?.startsWith('transferir:')) return 'Transferir · ' + magias.find(item => item.id === id.slice('transferir:'.length))?.nome;
  return habilidadesTurno[id]?.nome ?? magias.find(magia => magia.id === id)?.nome;
}
function usoDoBonus() { return nomeDaOpcao(turno?.bonus?.id); }
const custoMagia = custo => custo.startsWith('primalTasha-')?'Consciência Primal · uso sem espaço':({livre:'Uso sem espaço',arcanoSexto:'Arcano Místico · 6º círculo',arcanoSetimo:'Arcano Místico · 7º círculo',
  arcanoOitavo:'Arcano Místico · 8º círculo',arcanoNono:'Arcano Místico · 9º círculo',maestriaMagia:'Maestria em Magia · sem espaço',
  assinaturaPrimeira:'Magia Característica · 1º uso',assinaturaSegunda:'Magia Característica · 2º uso','origem-psi':'Feitiçaria Psiônica · pontos iguais ao círculo',
  'origem-sombra':'Olhos da Escuridão · 2 pontos de feitiçaria','origem-lua':'Uso gratuito da fase lunar',feiticariaMF:'Pontos de feitiçaria'})[custo] || (custo.startsWith('pacto:') ? 'Pacto · ' : 'Espaço de ') +
  custo.replace('pacto:', '') + 'º círculo';

function preencherCustos(select, custos) {
  const anterior = select.value;
  select.innerHTML = custos.map(custo => opcao(custo, custoMagia(custo))).join('') || opcao('', 'Indisponível');
  if (custos.includes(anterior)) select.value = anterior;
}

function indiceDoUltimoAtaque() {
  return linhasVisiveis().findLastIndex(linha => linha.corpoACorpo);
}

function favoravelAoGolpe() {
  return acertosParaGolpe().length > 0;
}

function acertosParaGolpe() {
  if (!turno || turno.aplicado) return [];
  const indice = indiceDoUltimoAtaque();
  const acertos = [];
  if (indice>=0 && linhasVisiveis()[indice].acerto && !turno.golpes?.some(golpe=>!golpe.economia && !golpe.velocidade && !golpe.surto && golpe.indice===indice)) {
    acertos.push({id:String(indice),indice,linha:linhasVisiveis()[indice]});
  }
  const indiceSurto = turno.acaoSurto?.linhas.findLastIndex(linha=>linha.corpoACorpo) ?? -1;
  if (indiceSurto >= 0 && turno.acaoSurto.linhas[indiceSurto].acerto &&
    !turno.golpes?.some(golpe=>golpe.surto && golpe.indice===indiceSurto)) {
    acertos.push({id:'surto:' + indiceSurto,indice:indiceSurto,surto:true,linha:turno.acaoSurto.linhas[indiceSurto]});
  }
  const extra=turno.velocidade?.linhas[0];
  if (extra?.acerto && extra.corpoACorpo && !turno.golpes?.some(golpe=>golpe.velocidade)) {
    const acerto={id:'velocidade',indice:0,velocidade:true,linha:extra};
    if (turno.velocidadeAntesDaAcao || turno.velocidadeDepoisDe<turno.linhas.length) acertos.unshift(acerto);
    else acertos.push(acerto);
  }
  for (const economia of ['bonus','reacao']) {
    const linha = turno[economia]?.linhas?.[0];
    if (linha?.acerto && linha.corpoACorpo && !turno.golpes?.some(g=>g.economia===economia)) {
      acertos.push({id:economia,indice:0,economia,linha});
    }
  }
  return acertos;
}

function renderGolpe() {
  const r = calcular(ficha);
  $('simular-golpe').hidden = !favoravelAoGolpe() || turno?.aplicado || r.nivelPaladino < 2;
  if ($('simular-golpe').hidden) return;
  const custos = opcoesGolpeDivino(ficha, r, turno);
  preencherCustos($('golpe-custo'), custos);
  const alvos=acertosParaGolpe();
  const select=$('ataque-golpe');
  const anterior=select.value;
  select.innerHTML=alvos.map(alvo=>opcao(alvo.id,escapar(alvo.linha.nome))).join('');
  select.value=alvos.some(alvo=>alvo.id===anterior)?anterior:alvos.at(-1).id;
  $('campo-ataque-golpe').hidden=alvos.length<2;
  $('botao-golpe').disabled = !custos.length;
  $('golpe-resumo').textContent = custos.length ?
    'Gaste um espaço de magia para somar dano ao acerto.' : 'Sem espaços de magia para este acerto.';
}

function renderBonus() {
  const r = calcular(ficha);
  const select = $('acao-bonus');
  const { id, origem } = escolhaSimulador(select.value);
  const transferir = id.startsWith('transferir:');
  const comandar = id.startsWith('comandar:');
  const acelerada = id.startsWith('acelerada:');
  const anciao = id.startsWith('anciao:')||id.startsWith('selvagem:')||id.startsWith('lei:');
  const poder = renderPoder('bonus',id);
  const ativo = opcoesDanoAtivo(ficha, turno?.aplicado ? null : turno).find(item => item.id === id);
  const reuso = Boolean(ativo || magiasEmReuso[id] || transferir || comandar);
  const magia = ativo?.magia || magias.find(m => transferir || comandar || acelerada || anciao ? m.id === id.split(':')[1] :
    reuso ? m.original === magiasEmReuso[id] : m.id === id);
  const trava = usoDoBonus() || turno?.aplicado;
  $('controles-bonus').disabled = Boolean(trava);
  const mostrarAlvo = id==='curar:aura-vitalidade'||!reuso && (Boolean(curaMagiaCB[magia?.original]&&!curaMagiaCB[magia.original].efeito) ||
    Boolean(magiasPropriasDeToque.has(magia?.original)|| (modeloBuff(magia) ? modeloBuff(magia).alvoPessoal : magia?.concentracao && magia.alcance !== 'Pessoal')));
  const custos = !reuso && magia?.nivel ? custosMagia(ficha, r, magia, turno, origem,'bonus') : [];
  preencherCustos($('bonus-custo'), custos);
  renderBuffMagia($('buff-bonus'), magia, transferir);
  const invoca = (acelerada || anciao) && modeloInvocacao(magia);
  const circulo = ativo ? String(ativo.reuso.circulo) : $('bonus-custo').value;
  renderConfigInvocacao($('campos-invocar-bonus'),invoca ? magia : null,Number(circulo.replace('pacto:','')) || magia?.nivel || 0);
  renderMagiaComMeta('bonus',transferir || comandar || invoca ? null : magia,r,circulo,reuso,ativo,invoca ? magia : null,acelerada);
  $('arma-bonus').hidden = !((acelerada || anciao) && truqueComArma(magia));
  $('ca-arma-bonus').disabled = $('arma-bonus').hidden;
  renderMarciais($('marciais-bonus'),'arma',{arma:Boolean(poder?.arma || !$('arma-bonus').hidden),
    ataqueMagico:modeloDanoMagia(magia)?.teste==='ataque'});
  const ativos = efeitosSimulados();
  const tiposMonge = id==='sub:raiosSolares'?['radiante']:['sub:rajadaGolpes','sub:arteMarcial'].includes(id)?
    ['contundente','necrótico','de força','de fogo']:[];
  renderDefesas($('defesas-bonus'), poder?.arma || !$('arma-bonus').hidden ?
    [armasDeSubclasse[poder?.armaEspecial]?.tipo || r.arma.tipo, ...tiposMonge, ...tiposMarciaisDeDano(r),
      ...(r.arma.adicionais || []).map(parte => parte.tipo)] : modeloDanoMagia(magia)?.teste === 'ataque' ?
    ativos.filter(item => ['marca','perto','geral'].includes(item.modelo.gatilho)).map(item => item.buff.tipo) : []);
  $('bonus-opcoes').hidden = !(mostrarAlvo || (!reuso && magia?.nivel));
  $('campo-bonus-alvo').hidden = !mostrarAlvo;
  $('campo-bonus-custo').hidden = reuso||!magia?.nivel;
  $('texto-botao-bonus').textContent = usoDoBonus() ? 'Ação bônus já usada' : 'Usar ação bônus';
  const aviso = poder ? poder.aviso : id === 'furia' && (!r.furia || !ficha.pv) ? 'Fúria está indisponível.' :
    !reuso && magia && efeitosDoTurno(ficha,turno?.aplicado ? null : turno).furiaRodadas ? 'Fúria impede conjurar.' :
    reuso ? (efeitosDoTurno(ficha, turno?.aplicado ? null : turno).efeitos.some(item => item.id === magia?.id) ? '' : 'Esta magia encerrou.') :
    magia && ativos.some(item => item.original === "Tenser's Transformation") ? 'A Transformação de Tenser impede conjurar.' :
    bloqueioConjuracao(magia, turno,'bonus') || (magia?.nivel && !custos.length ? 'Sem espaço de magia disponível.' : '');
  const surpresa=estadoSurpresa(ficha,turno);
  $('botao-bonus').disabled = !id || Boolean(aviso) || surpresa.bloqueada&&!(surpresa.podeFuria&&id==='furia');
  const descricao = aviso || (comandar ? 'Use a ação bônus para dar uma nova ordem à invocação.' :
    transferir ? 'Transfira o efeito para outro alvo se o alvo anterior chegou a 0 PV.' :
    reuso ? 'Use o efeito ativo sem gastar um novo espaço.' : poder?.efeito || habilidadesTurno[id]?.efeito || resumoDeMagia(magia)) ||
    (select.options.length > 1 ? 'Escolha uma ação bônus.' : 'As opções aparecem conforme a classe, o nível e as magias da ficha.');
  $('bonus-resumo').innerHTML = icone('info') + escapar(descricao);
}

function renderReacao() {
  const {id,origem} = escolhaSimulador($('acao-reacao').value);
  const magia = magias.find(item => item.id === id);
  const poder = renderPoder('reacao',id);
  const regras = calcular(ficha);
  const custos = magia ? custosMagia(ficha, regras, magia, turno, origem) : [];
  const bloqueio = $('reacao-mesmo-turno').checked && turno?.bonus?.magiaNivel !== undefined;
  preencherCustos($('reacao-custo'), custos);
  renderBuffMagia($('buff-reacao'), magia);
  renderMagiaComMeta('reacao', magia, regras, $('reacao-custo').value);
  renderMarciais($('marciais-reacao'),'arma',{arma:Boolean(poder?.arma || poder?.contraAtaque),ataqueMagico:modeloDanoMagia(magia)?.teste==='ataque'});
  $('campo-reacao-custo').hidden = !magia?.nivel;
  $('controles-reacao').disabled = Boolean(turno?.reacao || turno?.aplicado);
  const emFuria = efeitosDoTurno(ficha,turno?.aplicado ? null : turno).furiaRodadas > 0;
  $('botao-reacao').disabled = poder ? Boolean(poder.aviso) : !magia || bloqueio || emFuria || Boolean(magia.nivel && !custos.length);
  $('reacao-resumo').textContent = poder ? poder.aviso || poder.efeito :
    emFuria ? 'Fúria impede conjurar.' : bloqueio ? 'Uma magia de ação bônus limita as outras conjurações neste mesmo turno.' :
    resumoDeMagia(magia) || 'Escolha a reação quando o gatilho acontecer.';
}

function renderDanoAtivo() {
  const ativos = turno?.aplicado ? [] : opcoesDanoAtivo(ficha, turno).filter(item => !item.evento.economia);
  const form = $('rolar-efeito-ativo');
  form.hidden = !ativos.length;
  const campo = $('escolher-efeito-ativo');
  const anterior = campo.value;
  campo.innerHTML = ativos.map(item => opcao(item.id, escapar(item.magia.nome + ' · ' + item.evento.nome))).join('');
  if (ativos.some(item => item.id === anterior)) campo.value = anterior;
  const ativo = ativos.find(item => item.id === campo.value);
  const r=calcular(ficha), c=r.porClasse.clerigo;
  renderDanoMagia($('dados-dano-ativo'), ativo?.magia,r,String(ativo?.reuso.circulo || 0),true,ativo);
  const campos=$('opcoes-efeito-cb');
  const ira=ativo&&c?.subclasseId==='tempestade'&&c.nivel>=2&&saldoCanal(r,turno)>0&&
    tiposDoPerfil(perfilDeEvento(ativo.magia,ativo.evento)).some(t=>['elétrico','trovejante'].includes(t));
  campos.hidden=!ira;
  if(!ira) campos.replaceChildren();
  else if(!campos.firstElementChild) campos.innerHTML=marcaSubclasse('iraDestrutivaCB','Ira Destrutiva · Maximizar os dados elétricos ou trovejantes');
}

function renderEconomia() {
  const acao = usoDaAcao();
  const bonus = usoDoBonus();
  const {ativa,letargia} = estadoVelocidade(ficha,turno);
  const agirNoSurto = podeUsarSurto();
  const tumba=Boolean(estadoDasSubclasses(ficha,turno).efeitos.tumbaLevistus);
  const surpresa=estadoSurpresa(ficha,turno);
  const bloqueadas=letargia||tumba||surpresa.bloqueada;
  const movimento=$('registrar-movimento');
  const efeitos=estadoDasSubclasses(ficha,turno).efeitos;
  movimento.disabled=Boolean(turno?.aplicado||turno?.moveuPersonagem||bloqueadas||efeitos.miraFirme||efeitos.miraFirmeGasta||ficha.exaustao>=5);
  movimento.textContent=turno?.moveuPersonagem?'Movimento registrado':'Registrar movimento';
  $('surpresa-turno').checked=Boolean(turno?.surpresa);
  $('surpresa-turno').disabled=Boolean(turno?.aplicado||turno?.acao||turno?.bonus||turno?.reacao||turno?.surtoAtivado||turno?.velocidade||turno?.moveuPersonagem);
  $('campo-surpresa-incapacitado').hidden=!turno?.surpresa;
  $('surpresa-incapacitado').checked=Boolean(turno?.incapacitadoNaSurpresa);
  $('surpresa-incapacitado').disabled=$('surpresa-turno').disabled;
  $('aviso-surpresa').hidden=!(surpresa.bloqueada||surpresa.evitada);
  $('aviso-surpresa').textContent=surpresa.evitada?'O personagem tem imunidade à surpresa.':surpresa.podeFuria?
    'Instinto Selvagem permite começar pela Fúria. Até lá, você fica sem movimento, ação e reação.':
    'Surpreso. Encerre o primeiro turno para voltar a se mover, agir e reagir.';
  $('controles-acao').disabled = Boolean(acao && !agirNoSurto || turno?.aplicado || bloqueadas);
  if (bloqueadas) $('controles-reacao').disabled = $('controles-velocidade').disabled = true;
  if (bloqueadas&&!(surpresa.podeFuria&&!letargia&&!tumba)) $('controles-bonus').disabled=true;
  $('aviso-letargia').hidden = !letargia;
  $('aviso-tumba').hidden = !tumba;
  $('rotulo-acao').textContent = agirNoSurto ? 'Ação de Surto' : 'Ação';
  const usandoPocao = $('acao').value.startsWith('pocao:');
  $('texto-botao-acao').textContent = turno?.aplicado ? 'Turno encerrado' :
    agirNoSurto && !usandoPocao ? 'Rolar ação de Surto' :
    acao && !agirNoSurto ? 'Ação já usada neste turno' : usandoPocao ? 'Usar poção' : 'Rolar ação';
  const acoes = [
    ['Ação', 'swords', turno?.acao, acao, true],
    ['Ação bônus', 'spark', turno?.bonus, bonus, $('acao-bonus').options.length > 1],
    ['Reação', 'shield', turno?.reacao, nomeDaOpcao(turno?.reacao?.id), !$('simular-reacao').hidden],
  ];
  if (ativa || turno?.velocidade) acoes.push(['Ação de Velocidade', 'flash', turno?.velocidade, acoesDeVelocidade[turno?.velocidade?.id], true]);
  if (turno?.surtoAtivado) acoes.push([turno.surtoSelvagemMF ? 'Ação extra de Magia Selvagem' : 'Ação de Surto',
    'flash', turno.acaoSurto, turno.acaoSurto?.acao === 'arma' ? 'Atacar' : nomeDaOpcao(turno.acaoSurto?.acao), true]);
  const motivo = tumba ? 'Tumba de Levistus' : letargia ? 'Letargia' : surpresa.bloqueada ? 'Surpresa' : '';
  const html = acoes.map(([rotulo, iconeNome, gasto, uso, temOpcoes]) => {
    const apenasFuria = rotulo === 'Ação bônus' && surpresa.podeFuria && !tumba && !letargia;
    const [estado, texto, detalhe] = gasto ? ['usada', 'Usada', uso] :
      turno?.aplicado ? ['encerrada', 'Não usada'] :
      apenasFuria ? ['disponivel', 'Apenas Fúria'] :
      motivo ? ['bloqueada', 'Bloqueada', motivo] :
      temOpcoes ? ['disponivel', 'Disponível'] : ['sem-opcoes', 'Sem opção'];
    return '<div class="turno-acao" data-estado="' + estado + '"><strong>' + icone(iconeNome) + escapar(rotulo) + '</strong>' +
      '<span class="turno-acao-estado">' + escapar(texto) + '</span>' +
      (detalhe ? '<span class="turno-acao-detalhe" title="' + escapar(detalhe) +
        '"><span class="visually-hidden"> · </span>' + escapar(detalhe) + '</span>' : '') + '</div>';
  }).join('');
  if ($('economia').innerHTML !== html) $('economia').innerHTML = html;
}

function renderRecursosTurno() {
  const r = calcular(ficha);
  renderEspacos('turno',r,turno);
  const estado = efeitosDoTurno(ficha,turno?.aplicado ? null : turno);
  const marcial = estadoDasSubclasses(ficha,turno);
  $('amanhecer-infusoes').hidden=!(marcial.efeitos.intervencaoEspera||ficha.escolhasDBA.itensInfundidos.itens.some(i=>infusoesArtifice[i.id]?.amanhecer));
  $('amanhecer-infusoes').disabled=Boolean(turno&&!turno.aplicado);
  const saldos = [
    r.furiaMax ? 'Fúria · ' + (r.furiaMax === Infinity ? 'usos ilimitados' :
      Math.max(0,r.furia - Number(!turno?.aplicado && turno?.bonus?.id === 'furia')) + ' / ' + r.furiaMax + ' usos') : '',
    estado.furiaRodadas ? 'Fúria ativa · ' + estado.furiaRodadas + ' rodada(s)' +
      (r.defesa.armaduraPesada ? ' · Armadura pesada suprime os benefícios' : ' · Resistência a contundente, cortante e perfurante') : '',
    r.furtivoDados ? 'Ataque Furtivo · ' + r.furtivoDados + 'd6 · ' +
      ([turno,turno?.acaoSurto,turno?.bonus,turno?.velocidade].some(uso=>uso?.linhas?.some(linha=>linha.furtivoUsado)) ? 'usado' : 'disponível') : '',
    r.surtoMax ? 'Surto de Ação · ' + Math.max(0,r.surto - Number(!turno?.aplicado && Boolean(turno?.surtoAtivado))) + ' / ' + r.surtoMax + ' usos' : '',
    r.feiticariaMax ? 'Pontos de feitiçaria · ' + saldoFeiticaria(ficha,turno) + ' / ' + r.feiticariaMax : '',
    marcial.efeitos.barreiraArcana?'Barreira Arcana · '+marcial.efeitos.barreiraArcana.dado+' PV':'',
    marcial.efeitos.surtoPoder?'Surtos de Poder · '+marcial.efeitos.surtoPoder.dado:'',
    idsPortento.some(k=>marcial.efeitos[k]?.dado)?'Portentos · '+idsPortento.flatMap(k=>marcial.efeitos[k]?.dado||[]).join(', '):'',
    r.porClasse.feiticeiro?.subclasseId==='feiticaria-lunar'?'Fase atual · '+fasesLunares[faseAtual(ficha,marcial.efeitos)]:'',
    ficha.exaustao ? 'Exaustão · nível '+ficha.exaustao : '',
    marcial.efeitos.fichasAlma?.dado ? 'Fichas da alma · '+marcial.efeitos.fichasAlma.dado+' / '+r.prof : '',
    ...Object.values(marcial.recursos).map(rec=>rec.nome+' · '+Math.max(0,rec.saldo)+' / '+rec.max)
  ].filter(Boolean);
  const titulos = {armaSagrada:'Arma Sagrada',nimbus:'Nimbus Sagrado',votoInimizade:'Voto de Inimizade',
    ...rotulosEfeitosCB,...rotulosDBA,...rotulosCombate,...rotulosTasha,
    emissarioPaz:'Emissário da Paz',atletaInigualavel:'Atleta Inigualável',vontadeVigilante:'Vontade dos Vigilantes',
    conquistadorInvencivel:'Conquistador Invencível',espirito:'Espírito de Luta',gigante:'Poder do Gigante',
    manifestarEco:'Eco manifestado',finta:'Finta',marcaInabalavel:'Marca Inabalável','runa-gelo':'Runa de Gelo','runa-colina':'Runa da Colina',
    campeaoAnciao:'Campeão Ancião',anjoVingador:'Anjo Vingador',campeaoExaltado:'Campeão Exaltado',lendaViva:'Lenda Viva',
    baluarteMortal:'Baluarte Mortal',senhorPavor:'Senhor do Pavor',turnoAntesMorte:'Força Antes da Morte · Turno extra',
    ecoAvatar:'Avatar do Eco',saltoPsi:'Salto Psiônico',baluarteForca:'Baluarte de Força · Meia cobertura',trocaTatica:'Finta e Troca',
    frenesi:'Frenesi',formaBesta:'Forma da Besta',armaElemental:'Cutelo Elemental',surtoSelvagem:'Surto Selvagem',
    escolhaSurto:'Escolha um Surto Controlado no painel de efeitos',protetoresAncestrais:'Protetores Ancestrais',
    chamadoCaca:'Chamado da Caçada',focoFanatico:'Foco Fanático usado',adaptacaoBesta:'Adaptação Bestial',
    presencaIntimidante:'Presença Intimidante',conscienciaMagica:'Consciência Mágica',reforcoSelvagem:'Reforço Mágico',
    presencaZeal:'Presença Zelosa',combatePerspicaz:'Combate Perspicaz',panache:'Panache',manobraElegante:'Manobra Elegante',
    maosMagicas:'Mãos Mágicas',miraVersatil:'Trapaceiro Versátil',passoFantasma:'Caminhada Fantasmagórica',
    veuPsi:'Véu Psíquico',atordoamentoPsi:'Atordoado · Rasgar a Mente',emboscadaBatedor:'Mestre da Emboscada',
    reflexosLadrao:'Reflexos de Ladrão · Turno adicional pendente',periciaFantasma:'Sussurros dos Mortos',
    rouboArcano:'Magia roubada por até 8 horas',identidadeLadina:'Identidade de Infiltração',
    defesaPaciente:'Defesa Paciente · Esquivar',palmaVibrante:'Palma Vibrante · Alvo marcado',passoSombrio:'Passo Sombrio · Vantagem corpo a corpo',
    mantoSombras:'Manto das Sombras · Invisível',escudoSolar:'Escudo Solar · Luz ativa',tiroKensei:'Tiro de Kensei',apararKensei:'Aparo Ágil · CA +2',
    afiarKensei:'Afiar a Lâmina',bracosAstrais:'Braços do Eu Astral',rostoAstral:'Rosto do Eu Astral',
    despertarAstral:'Eu Astral Desperto · CA +2',asasDragao:'Asas Libertas',aspectoDragao:'Aspecto da Serpe',
    medoDragao:'Amedrontado pelo Aspecto da Serpe',guerreiroPlanar:'Guerreiro Planar · Próximo acerto',passoEtereo:'Passo Etéreo',
    presaExterminador:'Presa do Exterminador',mareEnxame:'Maré do Enxame · Voo e pairar',
    coberturaEnxame:'Enxame Poderoso · Meia cobertura',invocarDraco:'Draco · Essência',
    tranquilidade:'Tranquilidade · Santuário',presasMonge:'Presas da Serpente de Fogo',passoVento:'Passo do Vento',
    primalAgarrado:'Golpe da Fera do Mar · Agarrado',defesaMultiataque:'Defesa contra Multiataque · CA +4',
    torcaoFeerica:'Afetado pela Torção Sedutora',maosDano:'Envenenado pelas Mãos de Dano',
    terceiroOlho:'Terceiro Olho',conjuracaoMenor:'Objeto conjurado',olharHipnotico:'Olhar Hipnótico',alterarMemorias:'Alterar Memórias',
    realidadeIlusoria:'Realidade Ilusória',comandarMorto:'Morto-vivo comandado',pedraTransmutador:'Pedra do Transmutador',
    pedraDestruida:'Pedra do Transmutador destruída',deflexaoArcana:'Deflexão Arcana · Só pode conjurar truques',
    cancaoLamina:'Canção da Lâmina',penaMagica:'Pena de Mago',manifestarMente:'Mente Manifestada',livroPerdeuMagias:'Magias removidas do grimório',
    estaseMomentanea:'Estase Momentânea',esferaArcana:'Magia armazenada por Suspensão Arcana',ajustarDensidade:'Ajustar Densidade',
    horizonteEventos:'Horizonte de Eventos',presencaDraconica:'Presença Dracônica',asasLinhagem:'Asas de Dragão',resistenciaLinhagem:'Afinidade Elemental',
    escolherCaos:'Caos Controlado · Escolha o resultado',resolverSurtoMagia:'Surto · Efeito a resolver',surtoRepetido:'Surto · Role no início de cada turno',
    surtoVigor:'Surto · Recupera 5 PV no início do turno',surtoEscudo:'Surto · Escudo espectral',surtoResistencia:'Surto · Resistência a todo dano',
    surtoDesvantagem:'Surto · Próxima magia impõe desvantagem a resistências',surtoMaximo:'Surto · Próximo dano de magia maximizado',
    surtoTeleporte:'Surto · Teletransporte disponível',surtoInvisivel:'Surto · Invisibilidade',surtoAcelera:'Surto · Magias de uma ação usam ação bônus',
    surtoAcao:'Surto · Ação adicional disponível',surtoPlanta:'Surto · Planta em vaso',surtoPercepcao:'Surto · Vantagem em Percepção visual',
    surtoPerfurante:'Surto · Vulnerável a dano perfurante',surtoAstral:'Surto · Plano Astral',surtoReencarnar:'Surto · Reencarnação',
    surtoTamanho:'Surto · Tamanho maior',surtoOlhos:'Surto · Vê criaturas invisíveis',
    formaAngelical:'Forma Angelical',caoMauAgouro:'Cão de Mau Agouro',formaUmbral:'Forma Umbral',olhosNaSombra:'Visão na Escuridão conjurada',
    deterChuva:'Chuva detida',guiarVento:'Direção do vento alterada',partilharVento:'Voo compartilhado',falaTelepatica:'Fala Telepática',
    revelacaoCarne:'Revelação na Carne',bastiaoLei:'Bastião da Lei',transeOrdem:'Transe da Ordem',luzLua:'Luz da Lua Cheia',
    luaNovaOculta:'Fenômeno Lunar · Invisibilidade',luaCrescenteResiste:'Fenômeno Lunar · Resistência a todo dano',...rotulosInvocacoes};
  const internos = new Set(['itemReservado','hadarTurno','letargiaTurno','velocidadeFeraUsada','vidaHomunculo','homunculoReacao','furiaImplacavelCD','matadorFavorecidoTurno','vidaFera','vidaFeraTransformada','iraGenioTurno','toqueTumuloTurno','medoPavorTurno','projecaoCurou','descargaArcanaTurno',
    'desviarAcoTurno','canhoesComando','estrelaTrocada','raioInfiltradorTurno','fichasAlma','espinhosTemp','abreClarao','espiritoPendente','claraoResolvido','escolhaAdaptacao','escolhaSussurros','dracoReagiu','escudoSolarOff',
    'barreiraArcana','surtoPoder','faseLunar','portentoTurno',...idsPortento,'bombardeioTurno','magiaPotenteTurno','curaPotenteTurno',
    'guardarAlmaTurno','dadoVinculoTurno','vozAutoridadeTurno','quebrarMagiaTurno','golpeDivinoCB','laminasPsiquicasTurno',
    'floreioTurno','ataqueAnimadoTurno','golpeMisticoTurno','heroismoFeraUsado','tempFera','espelhosFera']);
  const efeitos = Object.entries(marcial.efeitos).filter(([id])=>!internos.has(id) &&
    !['magiaFera:','maldicaoAcao:','carceri:','testouAnjo:','imuneIntimidacao:','reforcoEspaco:','olharHipnoticoImune:','encantoInstintivoImune:','comandarMortoImune:',
      'presencaDraconicaTesteImune:','lerPensamentosImuneCB:','santuarioUsadoCB:','majestadeUsadaCB:'].some(p=>id.startsWith(p))).map(([id,e])=>'<div class="selected-action">'+
    escapar(rotulosCondicoes[identificarCondicao(id,e.alvo)?.tipo] || titulos[id] || titulos[id.split(':')[0]] || (id.startsWith('cavaleiro:')?'Marca Inabalável':id.startsWith('fogo:')?'Grilhões de Fogo':
      id.startsWith('medoAnjo:')?'Amedrontado pelo Anjo Vingador':id.startsWith('baluarteImune:')?'Imune ao banimento do Baluarte':'Golpe Místico'))+
    (e.alvo && id!=='armaSagrada'?' · '+escapar(id==='esferaArcana'?magias.find(m=>m.id===e.alvo)?.nome||e.alvo:e.alvo):'')+
    (id==='tumbaLevistus'?' · '+e.dado+' PV temporários do gelo':'')+
    (id==='intervencaoEspera'?' · '+e.dado+' dia(s)':'')+
    (id==='bastiaoLei'?' · '+e.dado+'d8 restantes':'')+
    (id.startsWith('inspiradoCB:')?' · 1d'+e.dado:'')+
    (id==='floreioCA'?' · CA +'+e.dado:'')+
    (id==='atuacaoAnimada'?' · '+e.dado+' PV · CA 16':'')+
    (id==='palavrasInquietantes'?' · −'+e.dado+' na próxima resistência':'')+
    (id==='sessaoEspiritos'?' · '+escapar(magias.find(m=>m.id===e.alvo)?.nome||''):'')+
    (id==='rolarConto'?' · '+escapar([e.dado,e.lados].filter(Boolean).map(n=>n+' · '+nomeConto(n)).join(' | ')):'')+
    (id==='afiarKensei'?' · +'+e.dado+' para acertar e causar dano':'')+
    (id==='surtoSelvagem'?' · '+escapar(surtosSelvagens[e.dado]||''):id==='armaElemental'?
      ' · '+escapar(Object.values(elementosGigante)[e.dado-1]||''):id==='chamadoCaca'?' · '+e.dado+' aliado(s)':'')+
    (id==='manifestarEco' && e.dado===2?' · Dois ecos':'')+(id==='trocaTatica'?' · CA +'+e.dado:'')+
    (e.rodadas===null?'':' · '+e.rodadas+' rodada(s)')+
    ((!turno||turno.aplicado) && (['veuPsi','palmaVibrante','primalAgarrado','mantoSombras','invocarDraco','ajustarDensidade',
      'horizonteEventos','presencaDraconica','manifestarMente','olharHipnotico','estaseMomentanea','caoMauAgouro','cancaoLamina',
      'formaSelvagem','formaEstrelas','espiritoIncendio','projecaoEspirito','entidadeEsporos','espalharEsporos','defensorAco','canhaoDBA','segundoCanhaoDBA'].includes(id) ||
      ['duplicidadeClerigo','mantoMajestade','santuarioCrepusculo','atuacaoAnimada','visoesPassado'].includes(id) ||
      !Object.hasOwn(duracoesBarbaroLadino,id) && !Object.hasOwn(duracoesMP,id) && !Object.hasOwn(duracoesMF,id) &&
        !Object.hasOwn(duracoesCB,id)&&id!=='tumbaLevistus'&&!Object.hasOwn(rotulosDBA,id)&&!Object.hasOwn(rotulosEfeitosCB,id.split(':')[0])&&id!=='escolhaSurto') ?
      ' <button class="button subtle" type="button" data-encerrar-sub="'+escapar(id)+'">Encerrar efeito</button>' : '')+'</div>');
  const companheiro = companheiroDoTurno(ficha,turno);
  const fichaCompanheiro = companheiro ? '<div class="selected-action"><strong>'+escapar(companheiro.nome)+'</strong> · '+
    [companheiro.ca?'CA '+companheiro.ca:'',(companheiro.pvAtual===undefined||companheiro.pvAtual===companheiro.pv)?companheiro.pv+' PV máximos':companheiro.pvAtual+' / '+companheiro.pv+' PV',
      companheiro.pvTemp?companheiro.pvTemp+' PV temporários':'',companheiro.espelhos?companheiro.espelhos+' duplicata(s)':'',...(companheiro.magiasAtivas||[]),companheiro.acerto!==undefined?'Ataque '+sinal(companheiro.acerto):'',
      companheiro.movimento||'',marcial.efeitos.dracoReagiu?'Reação do draco usada':''].filter(Boolean).map(escapar).join(' · ')+'</div>' : '';
  const forma=dadosAtivosDBA(marcial.efeitos);
  const fichaForma=forma?'<div class="selected-action"><strong>'+escapar(forma.nome)+'</strong> · '+forma.pv+'/'+forma.pvMax+' PV · CA '+forma.ca+' · Ataque '+sinal(forma.acerto)+'</div>':'';
  const dadosCanhao=(id,e)=>['canhaoDBA','segundoCanhaoDBA'].includes(id)?' · '+canhoesDBA[e.alvo]:'';
  const constelacao=marcial.efeitos.formaEstrelas?'<div class="selected-action">Constelação · '+escapar(constelacoesDBA[marcial.efeitos.formaEstrelas.alvo])+'</div>':'';
  const totemDruida=marcial.efeitos.totemPastor?'<div class="selected-action">Totem · '+escapar(totensDBA[marcial.efeitos.totemPastor.alvo])+'</div>':'';
  const invocados=['defensorAco','canhaoDBA','segundoCanhaoDBA','espiritoIncendio','espectroLamina'].flatMap(id=>{
    const e=marcial.efeitos[id];
    return e?['<div class="selected-action"><strong>'+escapar(rotulosDBA[id]+dadosCanhao(id,e))+'</strong> · '+e.dado+' PV · CA '+e.lados+'</div>']:[];
  }).join('');
  const homunculo=homunculoDoTurno(ficha,turno);
  const estadoHomunculo=homunculo?'<div class="selected-action">Servo Homúnculo · '+homunculo.pv+' / '+homunculo.maximo+
    ' PV · CA '+homunculo.ca+' · Golpe '+sinal(homunculo.ataque)+'</div>':'';
  $('efeitos-subclasses').innerHTML = fichaForma+fichaCompanheiro+invocados+estadoHomunculo+constelacao+totemDruida+efeitos.join('');
  $('efeitos-subclasses').hidden = !(efeitos.length||companheiro||forma||invocados||homunculo);
  $('recursos-turno-classe').hidden = !(saldos.length||efeitos.length||companheiro||homunculo||ficha.escolhasDBA.itensInfundidos.itens.length);
  const alacridade = r.porClasse.paladino?.subclasseId==='oath-of-glory' && r.nivelPaladino>=7;
  const acelerado = estadoVelocidade(ficha,turno).ativa;
  const lad = r.porClasse.ladino;
  const bar = r.porClasse.barbaro;
  const totem = bar?.subclasseId==='caminho-do-guerreiro-totemico' && estado.furiaRodadas;
  const alce = totem && ficha.escolhasBarbaro.totem==='alce' && !r.defesa.armaduraPesada ? 4.5 : 0;
  const batedor = lad?.subclasseId==='batedor' && lad.nivel>=9 ? 3 : 0;
  const monge=r.porClasse.monge;
  const movMonge=monge?.nivel>=2&&!r.defesa.usaArmadura&&!r.defesa.usaEscudo?3+[6,10,14,18].filter(n=>monge.nivel>=n).length*1.5:0;
  const movSubclasse=Math.max(turno?.deslocamentoExtraMP||0,turno?.acaoSurto?.deslocamentoExtraMP||0)+(turno?.bonus?.deslocamentoExtraMP||0)+
    Math.max(turno?.deslocamentoExtraCB||0,turno?.acaoSurto?.deslocamentoExtraCB||0)+(marcial.efeitos.contoViajante&&ficha.pvTemp?3:0);
  const pedra=marcial.efeitos.pedraTransmutador?.dado&&marcial.efeitos.pedraTransmutador.alvo==='velocidade'?3:0;
  const densidade=marcial.efeitos.ajustarDensidade?.dado?(marcial.efeitos.ajustarDensidade.alvo==='leve'?3:-3):0;
  const bonusMF=(marcial.efeitos.cancaoLamina?3:0)+pedra+densidade;
  const bonusPropulsao=r.infusoesAtivas.propulsaoArcana?1.5:0;
  const roving=temOpcional(ficha,'exploradorHabil')&&r.porClasse.patrulheiro?.nivel>=6;
  const movBarbaro=bar?.nivel>=5&&!r.defesa.armaduraPesada?3:0;
  const semMovimento=estadoSurpresa(ficha,turno).bloqueada||marcial.efeitos.tumbaLevistus||estado.letargia||marcial.efeitos.miraFirme||marcial.efeitos.miraFirmeGasta;
  const velocidade = semMovimento?0:Math.max(0,ficha.deslocamento+(alacridade?3:0)+alce+batedor+movMonge+movSubclasse+bonusMF+bonusPropulsao+movBarbaro+(roving?1.5:0))*
    (acelerado?2:1)*(ficha.exaustao>=5?0:ficha.exaustao>=2?0.5:1);
  const opcoesCarne=marcial.efeitos.revelacaoCarne?.alvo.split(',')||[];
  const vooMF=marcial.efeitos.asasLinhagem||opcoesCarne.includes('voar')?velocidade:marcial.efeitos.formaAngelical||marcial.efeitos.partilharVento?9:
    r.porClasse.feiticeiro?.subclasseId==='feiticeiro-da-tempestade'&&r.porClasse.feiticeiro.nivel>=18?18:0;
  const voo = (marcial.efeitos.passosNoite?velocidade:0)||vooMF || (marcial.efeitos.saltoPsi ? velocidade*2 : marcial.efeitos.anjoVingador ? 18 : marcial.efeitos.passoFantasma ? 3 :
    marcial.efeitos.mareEnxame?3:marcial.efeitos.asasDragao?velocidade:
      totem && bar.nivel>=14 && ficha.escolhasBarbaro.sintonia==='aguia'?velocidade:0);
  const adaptacao = marcial.efeitos.adaptacaoBesta?.alvo;
  $('deslocamento-turno').hidden = !(semMovimento || bonusPropulsao || alacridade || voo || acelerado || batedor || alce || adaptacao || movMonge || movSubclasse || bonusMF ||
    roving || movBarbaro || opcoesCarne.includes('nadar') || ficha.exaustao>=2);
  $('deslocamento-turno').textContent = 'Caminhada '+velocidade+' m'+(voo&&!semMovimento?' · Voo '+voo+' m':'')+
    (opcoesCarne.includes('nadar')?' · Natação '+2*velocidade+' m':
      adaptacao==='nadar'||roving?' · Natação '+velocidade+' m':'')+
    (adaptacao==='escalar'||roving?' · Escalada '+velocidade+' m':'');
  $('espirito-protetor').hidden = Boolean(turno?.aplicado) || r.porClasse.paladino?.subclasseId!=='juramento-da-redencao' || r.nivelPaladino<15;
  $('saldo-turno-classe').textContent = saldos.join(' | ');
  $('ativar-surto').hidden = !r.surtoMax&&!marcial.efeitos.surtoAcao || Boolean(turno?.surtoAtivado);
  $('ativar-surto').disabled = !r.surto&&!marcial.efeitos.surtoAcao || Boolean(turno?.aplicado) || Boolean(estado.letargia);
  $('ativar-surto').textContent=marcial.efeitos.surtoAcao?'Usar ação extra de Magia Selvagem':'Ativar Surto de Ação';
  $('manter-furia').hidden = !estado.furiaRodadas || r.nivelBarbaro >= 15 || Boolean(turno?.aplicado);
  const g = r.porClasse.guerreiro;
  $('nova-iniciativa').hidden = Boolean(turno && !turno.aplicado) || !(lad?.subclasseId==='thief' && lad.nivel>=17 ||
    monge?.nivel===20&&!marcial.recursos.ki?.saldo || [
    ['mestre-de-batalha','superioridade',15],['arqueiro-arcano','disparo',15],['samurai','espirito',10],
    ['cavaleiro-do-eco','encarnacao',18]
  ].some(([id,rec,nivel])=>g?.subclasseId===id && g.nivel>=nivel && !marcial.recursos[rec]?.saldo));
}

function renderEfeitosDeSubclasse() {
  const itens = acoesDeSubclasse(ficha,turno,'livre');
  const select = $('acao-livre');
  const anterior = select.value;
  select.innerHTML = itens.map(p=>opcao(p.id,escapar(p.nome))).join('');
  if (itens.some(p=>p.id===anterior)) select.value = anterior;
  const poder = renderPoder('livre',select.value);
  $('subclasse-livre').hidden = !itens.length || Boolean(turno?.aplicado);
  $('botao-livre').disabled = !poder || Boolean(poder.aviso);
  $('resumo-livre').textContent = poder?.aviso || poder?.efeito || '';
}

function renderVelocidade() {
  const {ativa,letargia} = estadoVelocidade(ficha,turno);
  $('registrar-velocidade').hidden = ativa || Boolean(turno);
  $('simular-velocidade').hidden = !ativa && !turno?.velocidade;
  $('controles-velocidade').disabled = Boolean(turno?.velocidade || turno?.aplicado || letargia || estadoDasSubclasses(ficha,turno).efeitos.tumbaLevistus);
  const ataca = $('acao-velocidade').value === 'atacar';
  $('alvo-velocidade').hidden = !ataca;
  $('ca-velocidade').disabled = !ataca;
  const temLamina = efeitosDoTurno(ficha,turno?.aplicado ? null : turno).efeitos.some(item=>item.id==='dnd14-shadow-blade');
  $('campo-arma-velocidade').hidden = !temLamina;
  if (!temLamina) $('arma-velocidade').value='arma';
  const r = calcular(ficha);
  const acuidade = r.arma.finesse || $('arma-velocidade').value === 'sombria';
  renderMarciais($('marciais-velocidade'),$('arma-velocidade').value==='sombria'?'arma-sombria':'arma',
    {arma:ataca,disparo:ataca && $('arma-velocidade').value!=='sombria'});
  $('campo-forca-velocidade').hidden = !acuidade;
  $('campo-furtivo-velocidade').hidden = $('campo-aliado-velocidade').hidden = !r.furtivoDados || !(acuidade || r.arma.distancia);
}

function renderInvocacaoAnterior() {
  const regras=calcular(ficha);
  const escolhas=regras.classesAtivas.flatMap(classe=>catalogoPersonagem(ficha,regras,classe.id)
    .filter(magia=>modeloInvocacao(magia) && estaPreparada(ficha,regras,magia.id,classe.id) && podeConjurar(regras,magia,classe.id))
    .map(magia=>({magia,valor:valorMagia(classe.id,magia.id)})));
  $('painel-invocacao-anterior').hidden = Boolean(turno) || !escolhas.length;
  const select=$('magia-invocacao-anterior');
  const anterior=select.value;
  select.innerHTML=escolhas.map(item=>opcao(item.valor,escapar(item.magia.nome))).join('');
  if (escolhas.some(item=>item.valor===anterior)) select.value=anterior;
  const magia=escolhas.find(item=>item.valor===select.value)?.magia;
  const circulo=$('circulo-invocacao-anterior');
  const nivelAnterior=circulo.value;
  const nivelAtivo=ficha.recursos.efeitos.find(efeito=>efeito.id===magia?.id)?.reuso?.circulo;
  const maximo=Math.max(regras.slots.length,regras.pactoCirculo,magia?.nivel || 0);
  const niveis=!magia ? [] : nivelAtivo ? [nivelAtivo] :
    Array.from({length:maximo-magia.nivel+1},(_,i)=>magia.nivel+i);
  circulo.innerHTML=niveis.map(nivel=>opcao(nivel,nivel+'º círculo')).join('');
  if (niveis.includes(Number(nivelAnterior))) circulo.value=nivelAnterior;
  const mago=regras.porClasse.mago;
  const necromante=escolhaSimulador(select.value).origem==='mago'&&mago?.subclasseId==='necromancia'&&mago.nivel>=6;
  renderConfigInvocacao($('campos-invocacao-anterior'),magia,Number(circulo.value),necromante);
}

function renderInvocacoes() {
  const ativas=turno?.aplicado ? [] : invocacoesDoTurno(ficha,turno);
  $('simular-invocacao').hidden=!ativas.length;
  if (!ativas.length) return;
  const select=$('invocacao-ativa');
  const anterior=select.value;
  select.innerHTML=ativas.map(item=>opcao(item.id,escapar(item.magia.nome +
    (item.fichaCriatura?' · '+item.fichaCriatura.nome:'')+
    (item.pvExtraLacaio?' · +'+item.pvExtraLacaio+' PV máximos e +'+item.bonusLacaio+' ao dano de arma':'')+
    (item.pvTempConjuracao?' · '+item.pvTempConjuracao+' PV temporários por criatura':'')))).join('');
  if (ativas.some(item=>item.id===anterior)) select.value=anterior;
  const item=ativas.find(ativa=>ativa.id===select.value);
  const ataque=$('ataque-invocacao');
  const anteriorAtaque=ataque.dataset.invocacao===item.id?ataque.value:'';
  ataque.dataset.invocacao=item.id;
  ataque.innerHTML=item.acoes.map(acao=>opcao(acao.id,escapar(acao.nome))).join('');
  if (item.acoes.some(acao=>acao.id===anteriorAtaque)) ataque.value=anteriorAtaque;
  const acao=item.acoes.find(item=>item.id===ataque.value);
  const qtd=$('qtd-invocacao-ataca');
  const chave=item.id+'|'+(acao?.perfil.adicional?acao.id:'ataque');
  const usos=(turno?.danos || []).filter(linha=>linha.usoInvocacao===chave).reduce((s,l)=>s+l.contagemInvocacao,0);
  const restante=acao?.perfil.repetivel?item.invocacao.quantidade:Math.max(0,(item.invocacao?.quantidade || 0)-usos);
  qtd.max=Math.max(1,restante);
  if (Number(qtd.value)>Number(qtd.max)) qtd.value=qtd.max;
  $('controles-invocacao').hidden=!acao;
  $('controles-invocacao').disabled=!acao;
  $('botao-invocacao').disabled=!restante;
  $('campo-matilha').hidden=!item.fichaCriatura?.matilha;
  $('campo-ordem-invocacao').hidden=!item.modelo.comando || turno?.bonus?.id==='comandar:'+item.id;
  const secundario=acao?.serie.find(perfil=>perfil.secundario)?.secundario;
  $('invocacao-secundario').hidden=!secundario;
  $('invocacao-mod-secundario').disabled=!secundario;
  const secundarioDefesa=$('invocacao-defesa-secundario');
  if (!secundarioDefesa.options.length) secundarioDefesa.innerHTML=opcoesDefesa();
  if (acao) {
    renderDanoMagia($('alvos-invocacao'),item.magia,calcular(ficha),String(item.reuso.circulo),true,{
      id:item.id+'/'+acao.id,reuso:item.reuso,evento:{perfil:{...acao.perfil,quantidadeOpcional:true}}
    });
  }
  const investido=item.modelo.familiar&&calcular(ficha).porClasse.bruxo?.invocacoes.includes('investimentoCorrente');
  const comandou=investido&&estadoDasSubclasses(ficha,turno).efeitos.comandarFamiliarInv;
  const descricao = item.pvAtual===0?'O familiar caiu a 0 PV e desapareceu. Conjure Convocar Familiar para trazê-lo de volta.':!item.invocacao ? 'Preencha a ficha da criatura em “Registrar invocação já conjurada”.' :
    !acao ? item.modelo.familiar ? 'O familiar comum não pode atacar. O Pacto da Corrente permite ceder um dos seus ataques.' :
      'A montaria controlada pode Disparar, Desengajar ou Esquivar. Uma montaria independente tem o próprio turno.' :
    !restante ? 'As criaturas selecionadas já usaram esta opção na rodada.' :
    (comandou?'O familiar usa a própria ação Atacar porque você o comandou com a ação bônus.':item.modelo.familiar ? 'O familiar faz o ataque com a reação dele. Um ataque da sua ação Atacar é cedido.' :
      'Resolva no turno da criatura. As rolagens entram no resultado da rodada.') +
    (acao?.serie.some(perfil=>perfil.limitada) ? ' Confirme na mesa que a recarga ou o uso está disponível.' : '') +
    (item.modelo.semComando ? ' Os alvos são definidos na mesa.' : '');
  const vida=item.fichaCriatura?.pvBase||0;
  const bonusPastor=item.pvExtraPastor||0;
  $('campo-defesa-invocacao-nao-magica').hidden=!(item.invocadorPoderoso||investido);
  $('dados-invocacao-ativa').textContent=descricao+(item.modelo.familiar&&vida?' '+item.pvAtual+' / '+vida+' PV.':vida?' '+(vida+bonusPastor)+' PV máximos por criatura.':'')+
    (bonusPastor?' Invocador Poderoso · +'+bonusPastor+' PV máximos por criatura.':'')+
    (item.invocadorPoderoso?' Ataques com armas naturais contam como mágicos.':'');
}

function renderEfeitos() {
  const podeEditar = !turno || turno.aplicado;
  const queimou = turno?.danos?.some(linha => linha.queimadura);
  for (const [id, simulador] of [['efeitos-ficha',false],['efeitos-turno',true]]) {
    const { efeitos, concentracao, letargia } = simulador && !turno?.aplicado ? efeitosDoTurno(ficha, turno) : ficha.recursos;
    const queimadura = simulador && !turno?.aplicado && !queimou && efeitos.find(item => item.buff?.estado === 'queimando');
    const painel = $(id);
    painel.hidden = !efeitos.length && !letargia;
    if (painel.hidden) { painel.replaceChildren(); continue; }
    const chave = JSON.stringify([efeitos, letargia, podeEditar, Boolean(turno), Boolean(turno?.aplicado), Boolean(queimadura)]);
    if (painel.dataset.estado === chave && painel.firstElementChild) continue;
    painel.dataset.estado = chave;
    const lista = efeitos.map(efeito => {
      const magia = magias.find(item => item.id === efeito.id);
      return '<div class="active-effect"><div><strong>' + escapar(magia.nome) + '</strong><p>' +
        (efeito.id === concentracao ? 'Concentração · ' : '') +
        (efeito.externo ? 'Concentração de outro conjurador · ' : '') +
        (efeito.rodadas === null ? 'Duração acompanhada na mesa' : efeito.rodadas + (efeito.rodadas === 1 ? ' rodada restante' : ' rodadas restantes')) +
        (efeito.buff?.alvo ? ' · ' + escapar(efeito.buff.alvo) : '') +
        (efeito.personalizado ? ' · ' + efeito.personalizado.dados + 'd' + efeito.personalizado.lados + ' ' +
          escapar(efeito.personalizado.tipo) : '') +
        (efeito.buff?.estado === 'queimando' ? ' · Em chamas' : efeito.buff?.estado === 'gasto' ? ' · Bônus de dano já usado' : '') +
        (efeito.buff?.estado === 'espera' ? ' · Dano extra na próxima rodada' : '') +
        '</p></div><button class="button subtle" type="button" data-encerrar="' + efeito.id + '" aria-label="Encerrar ' + escapar(magia.nome) + '"' +
        (podeEditar ? '' : ' disabled') + '>Encerrar</button></div>';
    }).join('');
    const causamDano = efeitos.map(efeito => magias.find(magia => magia.id === efeito.id)).filter(conjuracaoTemDano);
    const configuraveis = efeitos.map(efeito => magias.find(magia => magia.id === efeito.id)).filter(magia => !modeloBuff(magia));
    painel.innerHTML = '<h3>Efeitos ativos</h3>' + lista + (letargia ? '<p>Letargia de Velocidade · Até depois do próximo turno.</p>' : '') +
      (!turno && (letargia || efeitos.some(efeito => efeito.rodadas !== null)) ?
        '<button class="button subtle" type="button" data-avancar>Avançar rodada</button>' : '') +
      (queimadura ? '<details class="spell-description"><summary>Resolver queimadura no início do turno do alvo</summary>' +
        '<form id="dano-queimadura" class="damage-log"><div class="form-row"><label class="form-field">Bônus de Constituição' +
        '<input name="mod" type="number" value="0" min="-20" max="30" inputmode="numeric" required></label>' +
        '<label class="form-field">Defesa contra fogo<select name="defesa">' + opcoesDefesa() + '</select></label></div>' +
        '<button class="button subtle" type="submit">Rolar queimadura</button></form></details>' : '') +
      (simulador && !turno?.aplicado && configuraveis.length ?
        '<details class="spell-description"><summary>Configurar dados extras de uma magia ativa</summary>' +
        '<form id="configurar-dano-buff" class="damage-log"><p>Preencha se a magia acrescentar dados ao ataque. Os próximos acertos elegíveis somam esse dano.</p>' +
        '<label class="form-field">Magia<select name="magia">' + configuraveis.map(magia => opcao(magia.id, escapar(magia.nome))).join('') + '</select></label>' +
        '<div class="form-row"><label class="form-field">Quantidade de dados<input name="dados" type="number" min="1" max="20" value="1" inputmode="numeric" required></label>' +
        '<label class="form-field">Dado<select name="lados">' + [4,6,8,10,12,20].map(lados => opcao(lados,'d' + lados)).join('') + '</select></label>' +
        '<label class="form-field">Tipo de dano<select name="tipo">' + tiposBuff.map(tipo => opcao(tipo, rotuloTipo(tipo))).join('') + '</select></label>' +
        '<label class="form-field">Aplica em<select name="gatilho">' + Object.entries(gatilhosPersonalizados).map(([valor,texto]) => opcao(valor,texto)).join('') + '</select></label>' +
        '<label class="form-field">Limitar ao alvo (opcional)<input name="alvo" maxlength="48"></label></div>' +
        '<label class="check-row"><input name="umaVez" type="checkbox"> Somente no primeiro acerto</label>' +
        '<button class="button subtle" type="submit">Configurar dano</button></form></details>' : '') +
      (simulador && !turno?.aplicado && causamDano.length ? '<details class="spell-description"><summary>Registrar dano de um efeito ativo</summary>' +
        '<form id="dano-efeito" class="damage-log"><p>Resolva o dano e eventuais ações exigidas na mesa. Este registro soma o dano ao turno.</p>' +
        '<label class="form-field">Magia<select name="magia">' + causamDano.map(magia => opcao(magia.id, escapar(magia.nome))).join('') + '</select></label>' +
        '<div class="form-row"><label class="form-field">Nome do alvo<input name="alvo" maxlength="48"></label>' +
        '<label class="form-field">Dano final<input name="dano" type="number" min="0" max="9999" inputmode="numeric" required></label></div>' +
        '<button class="button subtle" type="submit">Somar dano ao turno</button></form></details>' : '');
  }
}

function linhaResultado(linha, cura = false) {
  const dano = !cura && (!linha.estado || linha.dano);
  const estado = linha.estado ?? (linha.acerto === undefined ? '' : !linha.acerto ? 'Errou' : linha.critico ? 'Crítico' : 'Acertou');
  const unidade = (cura ? ' PV de cura' : ' de dano') + (linha.tipo ? ' ' + linha.tipo : '');
  return '<div class="result-line"><div class="turno-rolagem"><strong>' + escapar(linha.nome) + '</strong>' +
    (estado ? ' · <b' + (estado === 'Errou' ? ' class="miss"' : '') + '>' + escapar(estado) + '</b>' : '') +
    (!linha.estado && linha.total !== undefined ? ' · ' + linha.total : '') + '</div>' +
    (cura || dano ? '<div class="turno-valor' + (cura ? ' turno-valor-cura' : '') + '"><strong>' + linha.valor +
      '</strong><span>' + escapar(unidade) + '</span></div>' : '') +
    '<small>' + (linha.curaExtra ? linha.curaExtra + ' PV de cura · ' : '') +
    (linha.tituloDano ? escapar(linha.tituloDano) + ' · ' : '') + escapar(linha.detalhe) + '</small></div>';
}

function renderDanoTurno(dano) {
  const total = String(dano);
  if ($('dano-turno-total').textContent !== total) $('dano-turno-total').textContent = total;
}

function renderResultado() {
  $('aviso-sim').hidden = !mensagem;
  $('aviso-sim').textContent = mensagem;
  renderAcoes();
  renderAcao();
  renderBonus();
  renderReacao();
  renderDanoAtivo();
  renderGolpe();
  renderEconomia();
  renderRecursosTurno();
  renderEfeitosDeSubclasse();
  renderVelocidade();
  renderInvocacaoAnterior();
  renderInvocacoes();
  renderEfeitos();
  $('painel-dano-extra').hidden = Boolean(turno?.aplicado);
  const regras = calcular(ficha);
  const monge = regras.porClasse.monge, patrulheiro = regras.porClasse.patrulheiro;
  const mago=regras.porClasse.mago, feit=regras.porClasse.feiticeiro;
  const clerigo=regras.porClasse.clerigo, bardo=regras.porClasse.bardo;
  const {druida,bruxo,artifice}=regras.porClasse;
  $('painel-dano-recebido').hidden = Boolean(turno?.aplicado) || !(
    regras.nivelPaladino || regras.nivelGuerreiro || regras.nivelBarbaro || regras.furtivoDados||monge||patrulheiro||mago||feit||clerigo||bardo||druida||bruxo||artifice);
  $('painel-testes-pessoais').hidden = !(regras.nivelPaladino || regras.nivelGuerreiro || regras.nivelBarbaro || regras.furtivoDados||monge||patrulheiro||mago||feit||clerigo||bardo||druida||bruxo||artifice);
  const ladino = regras.porClasse.ladino;
  const testes = $('opcoes-testes-subclasses');
  const tipoLadino = ladino?.subclasseId || '';
  const {efeitos,recursos}=estadoDasSubclasses(ficha,turno);
  const portentos=idsPortento.filter(k=>efeitos[k]?.dado&&!efeitos.portentoTurno);
  const orientacao=temOpcional(ficha,'orientacaoMagica')&&saldoFeiticaria(ficha,turno)>0;
  const chaveTestes=[orientacao,ficha.opcionaisTasha.habilitadas.join(','),tipoLadino,monge?.subclasseId,monge?.nivel,patrulheiro?.subclasseId,patrulheiro?.nivel,
    mago?.subclasseId,feit?.subclasseId,feit?.nivel,...portentos.map(k=>k+efeitos[k].dado),recursos.maresCaos?.saldo,recursos.favorDeuses?.saldo,
    clerigo?.subclasseId,bardo?.subclasseId,bardo?.nivel,recursos.inspiracaoBardo?.saldo,efeitos.vinculoCoragem?.lados,efeitos.vestirSombra?.alvo,
    druida?.subclasseId,bruxo?.subclasseId,ficha.escolhasCombate.portadorTalisma,recursos.talismTeste?.saldo,recursos.protecaoTalisma?.saldo,recursos['infusao-forcaMagica']?.saldo,Object.keys(efeitos).some(k=>k.startsWith('medoPessoal:')),artifice?.subclasseId,efeitos.totemPastor?.alvo,efeitos.esquivarBasico,efeitos.contraencanto,efeitos.canhaoDBA?.alvo,efeitos.segundoCanhaoDBA?.alvo,regras.nivelBarbaro].join('/');
  if (testes.dataset.chave!==chaveTestes) {
    testes.dataset.chave = chaveTestes;
    testes.innerHTML = (orientacao?'<label class="check-row"><input type="checkbox" name="orientacaoMagica">Gastar 1 ponto de feitiçaria para rerrolar um teste de atributo se falhar</label>':'')+(['inquiridor','thief'].includes(tipoLadino)?
      '<label class="check-row"><input type="checkbox" name="meioDeslocamento">Usei até metade do deslocamento neste turno</label>':'')+
      (tipoLadino==='inquiridor'?'<label class="check-row"><input type="checkbox" name="mentira">Intuição para detectar uma mentira</label>':'')+
      (tipoLadino==='assassino'?'<label class="check-row"><input type="checkbox" name="impostor">Enganação para sustentar a imitação estudada</label>':'')+
      (monge?.subclasseId==='way-of-the-astral-self'?'<label class="check-row"><input type="checkbox" name="usarSabedoriaMP">Usar Sabedoria no teste ou resistência de Força dos braços</label>':'')+
      (monge?.subclasseId==='mestre-bebado'&&monge.nivel>=11?'<label class="check-row"><input type="checkbox" name="sorteBebadoMP">Gastar 2 ki para cancelar desvantagem</label>':'')+
      (patrulheiro?.subclasseId==='exterminador-de-monstros'&&patrulheiro.nivel>=7?
        '<label class="check-row"><input type="checkbox" name="testeDaPresaMP">Minha presa exigiu este teste</label>'+
        '<label class="check-row"><input type="checkbox" name="escaparPresaMP">Estou escapando do agarrão da presa</label>':'')+
      (mago||feit||clerigo||bardo||druida||bruxo||artifice||patrulheiro?'<label class="check-row"><input type="checkbox" name="concentracaoMF">Resistência para manter concentração</label>':'')+
      (patrulheiro&&!temOpcional(ficha,'inimigoMarcadoTasha')?'<label class="check-row"><input type="checkbox" name="testeInimigoFavorito">Estou rastreando um inimigo favorito ou recordando informações sobre ele</label>':'')+
      (patrulheiro&&!temOpcional(ficha,'exploradorHabil')?'<label class="check-row"><input type="checkbox" name="testeTerrenoFavorito">O teste está relacionado ao meu terreno favorito</label>':'')+
      (patrulheiro?.nivel>=8?'<label class="check-row"><input type="checkbox" name="plantasMagicas">A resistência é contra plantas mágicas que dificultam movimento</label>':'')+
      (Object.keys(efeitos).some(k=>k.startsWith('medoPessoal:'))?'<label class="check-row"><input type="checkbox" name="veFonteMedo"> A fonte do medo está na minha linha de visão</label>':'')+
      (recursos['infusao-forcaMagica']?.saldo>0?'<label class="check-row"><input type="checkbox" name="usarForcaMagica"> Gastar 1 carga para somar Inteligência à jogada de Força</label>':'')+
      (ficha.escolhasCombate.portadorTalisma&&(recursos.talismTeste?.saldo>0||recursos.protecaoTalisma?.saldo>0)?
        '<label class="check-row"><input type="checkbox" name="usarTalisma"> Usar o d4 do Talismã se falhar na rolagem elegível</label>':'')+
      (regras.nivelBarbaro>=2?'<label class="check-row"><input type="checkbox" name="vejoPerigo"> Vejo a fonte do perigo e posso agir (Sentido de Perigo)</label>':'')+
      (monge?.nivel>=14?'<label class="check-row"><input type="checkbox" name="almaDiamante"> Gastar 1 ki se falhar nesta resistência (Alma de Diamante)</label>':'')+
      (artifice?.subclasseId==='artillerist'&&artifice.nivel>=15&&(efeitos.canhaoDBA||efeitos.segundoCanhaoDBA)?
        '<label class="check-row"><input type="checkbox" name="pertoCanhao"> Estou a até 3 m de um canhão (meia cobertura)</label>':'')+
      (efeitos.totemPastor?.alvo==='urso'?'<label class="check-row"><input type="checkbox" name="auraUrsoDBA">Estou na aura do Urso · vantagem em Força</label>':'')+
      (efeitos.vinculoCoragem?.lados?'<label class="check-row"><input type="checkbox" name="vinculoPertoCB">Estou a alcance de outro vinculado</label>':'')+
      (efeitos.vestirSombra?'<label class="check-row"><input type="checkbox" name="disfarceCB">Estou sustentando o disfarce do Manto dos Sussurros</label>':'')+
      (bardo?.subclasseId==='college-of-lore'&&bardo.nivel>=14&&recursos.inspiracaoBardo?.saldo>0?
        '<label class="check-row"><input type="checkbox" name="periciaInigualavelCB">Usar Perícia Inigualável · 1 Inspiração</label>':'')+
      (feit?.subclasseId==='draconic-sorcery'?'<label class="check-row"><input type="checkbox" name="dragaoMF">Interação com dragão</label>':'')+
      (feit?.subclasseId==='magia-selvagem'?'<label class="check-row"><input type="checkbox" name="visaoMF">Teste de Percepção que depende da visão</label>':'')+
      (recursos.favorDeuses?.saldo>0?'<label class="check-row"><input type="checkbox" name="favorDeusesMF">Usar Favorecido pelos Deuses se falhar na resistência</label>':'')+
      (recursos.maresCaos?.saldo>0?'<label class="check-row"><input type="checkbox" name="maresCaosMF">Usar Marés do Caos</label>':'')+
      (portentos.length?'<label class="form-field">Portento<select name="portentoMF">'+opcao('','Rolar normalmente')+
        portentos.map(k=>opcao(k,efeitos[k].dado)).join('')+'</select></label>':'');
  }
  const pal = regras.porClasse.paladino?.subclasseId;
  const opRecebidas=Object.fromEntries(new FormData($('dano-recebido')));
  $('opcoes-dano-recebido').innerHTML =
    (regras.infusoesAtivas.replica_brocheEscudo?'<label class="check-row"><input type="checkbox" name="misseisMagicosInfusao"> Dano de Mísseis Mágicos</label>':'')+
    (recursos.domProtetores?.saldo>0?'<label class="check-row"><input type="checkbox" name="usarDomProtetor"> Usar Dádiva dos Protetores se meu nome estiver no livro e eu cair a 0 PV</label>':'')+
    (artifice?.subclasseId==='artillerist'&&artifice.nivel>=15&&(efeitos.canhaoDBA||efeitos.segundoCanhaoDBA)?
      '<label class="check-row"><input type="checkbox" name="pertoCanhao"> O alvo está a até 3 m de um canhão (meia cobertura)</label>':'')+
    (bruxo?.subclasseId==='grande-antigo'&&bruxo.nivel>=10?
      '<label class="form-field">Defesa do agressor contra o reflexo psíquico<select name="defesaReflexo">'+opcoesDefesa()+'</select></label>':'')+
    (pal==='ancioes' && regras.nivelPaladino>=15 && estadoDasSubclasses(ficha,turno).recursos.sentinelaImortal?.saldo>0 ?
      '<label class="check-row"><input type="checkbox" name="sentinela"> Usar Sentinela Imortal se este dano me derrubar sem morte instantânea</label>' : '')+
    (pal==='juramento-da-redencao' && regras.nivelPaladino===20 ?
      '<label class="check-row"><input type="checkbox" name="fontePacifica"> Dano de criatura contra a qual Emissário da Redenção está valendo</label>' : '')+
    (efeitosDoTurno(ficha,turno).efeitos.some(e=>e.id==='srd14-bestow-curse'&&e.buff?.escolha==='Resistência para agir')||
      Object.keys(efeitos).some(id=>id.startsWith('condicaoCriatura:semReacoes:'))?
      '<label class="check-row"><input type="checkbox" name="foraDaAcaoInimiga"> Dano fora da ação do alvo (por exemplo, uma reação)</label>':'')+
    '<label class="check-row"><input type="checkbox" name="deAtaque"> O ataque acertou e vejo o agressor</label>'+
    (Object.values(efeitos).some(e=>condicoesDaCriatura(efeitos,e.alvo).has('amedrontado'))?
      '<label class="check-row"><input type="checkbox" name="ameacadorVisivel"> O agressor vê a fonte do medo</label>':'')+
    (Object.keys(efeitos).some(id=>id.startsWith('cavaleiro:'))?
      '<label class="check-row"><input type="checkbox" name="marcaCavaleiroPerto"> O agressor está a até 1,5 m do meu personagem</label>':'')+
    (efeitos.panache?.dado?'<label class="check-row"><input type="checkbox" name="oportunidadeInimiga"> É um ataque de oportunidade</label>':'')+
    ((efeitos.corpoVazio||efeitos.umaComSombras||efeitos.veuNatureza)?'<label class="check-row"><input type="checkbox" name="ignoraInvisivel"> O agressor consegue me ver invisível</label>':'')+
    (ladino?.nivel>=18||pal==='juramento-da-conquista'&&regras.nivelPaladino>=15?'<label class="check-row"><input type="checkbox" name="personagemIncapacitado"> Meu personagem está incapacitado</label>':'')+
    (pal==='juramento-da-conquista'&&regras.nivelPaladino>=15?'<label class="form-field">Defesa do agressor contra Repreensão Desdenhosa<select name="defesaReflexoConquista">'+opcoesDefesa()+'</select></label>':'')+
    (regras.nivelBarbaro>=11?'<label class="check-row"><input type="checkbox" name="usarFuriaImplacavel"> Rolar Fúria Implacável se este dano me derrubar sem morte instantânea</label>':'')+
    (!ficha.pv||feit?.subclasseId==='adepto-das-sombras' ? '<label class="check-row"><input type="checkbox" name="criticoRecebido"> Dano de um acerto crítico</label>' : '')+
    (recursos.forcaSepultura?.saldo>0?'<label class="check-row"><input type="checkbox" name="forcaSepultura"> Tentar Força da Sepultura se este dano me levar a 0 PV</label>':'')+
    (monge?.subclasseId==='way-of-the-long-death'&&monge.nivel>=11?
      '<label class="check-row"><input type="checkbox" name="dominioMorte"> Usar Maestria sobre a Morte se o dano me levar a 0 PV · 1 ki</label>':'')+
    (druida?.subclasseId==='circle-of-spores'&&druida.nivel>=14?'<label class="check-row"><input type="checkbox" name="incapacitadoDBA">Estou incapacitado (Corpo Fúngico não cancela críticos)</label>':'')+
    (monge?.nivel>=7 || patrulheiro?.subclasseId==='hunter'&&patrulheiro.nivel>=15&&ficha.escolhasMP.cacador.defesa==='evasao'?
      '<label class="check-row"><input type="checkbox" name="evasaoMP"> Aplicar Evasão: esta fonte dá metade do dano num sucesso de Destreza</label>'+
      '<label class="check-row"><input type="checkbox" name="passouEvasaoMP"> Passei na resistência de Destreza</label>':'');
  for(const campo of $('opcoes-dano-recebido').querySelectorAll('[name]')) if(Object.hasOwn(opRecebidas,campo.name)){
    if(campo.type==='checkbox') campo.checked=true;
    else campo.value=opRecebidas[campo.name];
  }
  const linhas = linhasVisiveis();
  const sobrevivente = turno?.aplicado ? 0 : Math.min(ficha.pvMax-ficha.pv,curaInicioTurno(ficha));
  const podeTesteMorte = !ficha.pv && ficha.falhasMorte<3 && ficha.sucessosMorte<3 && !turno?.aplicado && !turno?.testeMorte;
  const testeMorte = podeTesteMorte ?
    '<button class="button subtle" type="button" id="teste-morte">Rolar teste contra a morte</button>':'';
  if (!turno) {
    renderDanoTurno(0);
    $('resultado').innerHTML = '<div class="result-empty"><span class="result-icon">' + icone('dice') +
      '</span><div><h3>Resultado do turno</h3><p>Escolha uma ação ou ação bônus para ver o efeito.</p></div></div>' +
      (efeitos.tumbaLevistus?'<button class="button subtle" id="avancar-tumba" type="button">Passar o turno incapacitado</button>':'')+
      (sobrevivente ? '<p>Recupera '+sobrevivente+' PV no início do turno por uma habilidade de subclasse.</p>' : '')+
      ((ficha.recursos.furiaRodadas || sobrevivente || testeMorte) ? '<div class="turn-actions">'+testeMorte+
        '<button class="button subtle" type="button" id="aplicar">Confirmar turno sem agir</button></div>' : '');
    return;
  }
  const golpes = turno.golpes || [];
  const bonusUsado = turno.bonus;
  const reacao = turno.reacao;
  const velocidade = turno.velocidade;
  const surto = turno.acaoSurto;
  const saldo = saldoCanal(regras, turno);
  const total = linhas.reduce((soma, linha) => soma + linha.valor, 0);
  const bonus = golpes.reduce((soma, golpe) => soma + golpe.dano, 0);
  const danos = turno.danos || [];
  const recebidos = (turno.recebidos||[]).map((linha,i)=>danoAposReacao(turno,linha,i));
  const linhasDeDano = [...(turno.cura ? [] : linhas), ...(surto?.cura ? [] : surto?.linhas || []),
    ...(bonusUsado?.linhas || []), ...(reacao?.linhas || []), ...(velocidade?.linhas || []), ...danos]
    .filter(linha => !linha.estado || linha.dano);
  const refletiu = recebidos.reduce((total,linha)=>total+(linha.reflexo||0)+(linha.reflexoPsi?.valor||0)+(linha.reflexoConquista?.valor||0),0);
  const danoTotal = linhasDeDano.reduce((soma, linha) => soma + linha.valor, bonus+refletiu);
  renderDanoTurno(danoTotal);
  const curaTotal = (turno.cura ? total : 0) + (bonusUsado?.cura || 0) +
    (surto?.cura ? surto.linhas.reduce((soma,linha)=>soma+linha.valor,0) : 0) +
    (turno.curaOutra || 0) + (bonusUsado?.curaOutra || 0) + (surto?.curaOutra || 0) +
    linhasDeDano.reduce((soma,linha) => soma + (linha.curaExtra || 0),0);
  const acaoAtual = acaoEmAndamento();
  const ataquePendente = acaoAtual?.rapidoPendente || acaoAtual?.ataqueConfig;
  const continuar = temAtaquePendente(acaoAtual) && !estadoVelocidade(ficha,turno).letargia;
  const usarZephyr = continuar && efeitosSimulados().some(item => item.original === 'Zephyr Strike' && !item.buff.estado);
  const totais = [
    [danoTotal, 'de dano total', linhasDeDano.length || bonus || refletiu],
    [curaTotal, 'de cura rolada', turno.cura || bonusUsado?.cura !== undefined || curaTotal],
  ].filter(([, , mostrar]) => mostrar).map(([valor, rotulo]) =>
    '<div class="turno-placar"><strong>' + valor + '</strong><span> ' + rotulo + '</span></div>').join('');
  const controles = turno.aplicado ? '<button class="button primary" type="button" id="reiniciar-turno">'+
    (turno.reacao?.turnoExtra && ficha.recursos.subclasses.efeitos.turnoAntesMorte || ficha.recursos.subclasses.efeitos.reflexosLadrao?
      'Iniciar turno extra':'Nova rodada')+'</button>' :
    (continuar ? '<button class="button primary" type="button" id="proximo-ataque">Rolar próximo ataque</button>' : turno.acao || bonusUsado ||
      reacao || velocidade || turno.surtoAtivado || turno.testeMorte || turno.surpresa || turno.moveuPersonagem || danos.length || recebidos.length ?
      '<button class="button primary" type="button" id="aplicar">Confirmar turno</button>' : '') +
      testeMorte+'<button class="button subtle" type="button" id="reiniciar-turno">Recomeçar prévia</button>';
  $('resultado').innerHTML = '<div class="result-total"><h3>Resultado do turno</h3></div>' +
    (totais ? '<div class="turno-placares">' + totais + '</div>' : '') +
    (sobrevivente ? '<p>Recupera '+sobrevivente+' PV no início do turno por uma habilidade de subclasse.</p>' : '')+
    (ficha.falhasMorte || ficha.sucessosMorte ? '<p>Testes contra a morte · '+ficha.falhasMorte+' falha(s) e '+ficha.sucessosMorte+' sucesso(s).</p>' : '')+
    (turno.testeMorte ? '<p>'+escapar(turno.testeMorte.nota)+'</p>' : '')+
    (turno.surtoNota ? '<p>'+escapar(turno.surtoNota)+'</p>' : '')+
    linhas.map(linha => linhaResultado(linha, turno.cura)).join('') +
    notaDoUso(turno) +
    (turno.cura && !turno.aplicado ? (turno.pocao ?
      (turno.alvo !== 'aliado' ? '<p>A cura entra nos PV do personagem ao confirmar o turno.</p>' : '') :
      turno.alvo === 'aliado' ? '<p>Registre a cura do outro alvo na mesa.</p>' :
        '<p>Recupera ' + Math.min(ficha.pvMax - ficha.pv, total) + ' PV na ficha.</p>') : '') +
    golpes.map((golpe,i) => '<div class="turn-bonus"><h4>Golpe Divino · ' +
      (golpe.economia ? (golpe.economia==='bonus'?'Ação bônus':'Reação') : golpe.velocidade ? 'Ataque de Velocidade' :
        (golpe.surto ? 'Surto · ' : '') + 'Ataque '+(golpe.indice+1)) + '</h4><p>+' + golpe.dano +
      ' radiante · ' + golpe.dados.length + 'd8 [' + golpe.dados.join(', ') + '] · ' + custoMagia(golpe.custo) + '</p>' +
      ((golpe.economia || golpe.velocidade || golpe.surto || golpe.indice === indiceDoUltimoAtaque()) && !turno.aplicado &&
        bonusUsado?.id!=='sub:golpeInspirador' ?
        '<div class="turn-actions"><button class="button subtle" type="button" data-remover-golpe="' + i + '">Remover Golpe Divino</button></div>' : '') + '</div>').join('') +
    (bonusUsado ? '<div class="turn-bonus"><h4>' + escapar(usoDoBonus()) + '</h4>' +
      (bonusUsado.linhas || []).map(linha => linhaResultado(linha,linha.estado==='Cura do aliado')).join('') +
      notaDoUso(bonusUsado) +
      (podeRemoverBonus() ?
        '<div class="turn-actions"><button class="button subtle" type="button" id="remover-bonus">Remover ação bônus</button></div>' : '') + '</div>' : '') +
    (reacao ? '<div class="turn-bonus"><h4>' + escapar(nomeDaOpcao(reacao.id)) + ' · Reação</h4>' +
      (reacao.linhas || []).map(linha => linhaResultado(linha)).join('') +
      notaDoUso(reacao) + '</div>' : '') +
    (surto ? '<div class="turn-bonus"><h4>Surto de Ação · ' + escapar(surto.acao === 'arma' ? 'Atacar' : nomeDaOpcao(surto.acao)) +
      '</h4>' + surto.linhas.map(linha=>linhaResultado(linha,surto.cura)).join('') + notaDoUso(surto) + '</div>' : '') +
    (velocidade ? '<div class="turn-bonus"><h4>Ação de Velocidade · ' + acoesDeVelocidade[velocidade.id] + '</h4>' +
      velocidade.linhas.map(linha=>linhaResultado(linha)).join('') + '</div>' : '') +
    (danos.length ? '<div class="turn-bonus"><h4>Dano adicional</h4>' + danos.map((linha, i) => linhaResultado(linha) +
      (turno.aplicado ? '' : '<button class="button subtle" type="button" data-remover-dano="' + i + '">Remover dano</button>')).join('') + '</div>' : '') +
    (recebidos.length ? '<div class="turn-bonus"><h4>Dano recebido</h4>'+recebidos.map((l,i)=>
      '<p>'+l.valor+' '+escapar(l.tipo)+(l.danoContraOutra||l.ataque?.aliado?' contra '+escapar(l.alvoExterno||'outra criatura'):'')+(l.fontes.length?' · '+l.bruto+' antes da resistência · '+escapar(l.fontes.join(', ')):'')+
      (l.barreiraAbsorveu?' · Barreira Arcana absorveu '+l.barreiraAbsorveu:'')+
      (l.reflexo?' · Reflete '+l.reflexo+' de dano radiante.':'')+
      (l.reflexoConquista?' · Repreensão Desdenhosa · '+escapar(l.reflexoConquista.alvo)+' sofre '+l.reflexoConquista.valor+' de dano psíquico.':'')+
      (l.reflexoPsi?' · Escudo do Pensamento · '+escapar(l.reflexoPsi.alvo)+' sofre '+l.reflexoPsi.valor+' de dano psíquico.':'')+'</p>'+
      (l.ataque?'<p>'+escapar(l.ataque.detalhe)+'</p>':'')+
      (turno.aplicado?'':'<button class="button subtle" type="button" data-remover-recebido="'+i+'">Remover dano recebido</button>')).join('')+'</div>' : '')+
    (saldo !== regras.canal && !turno.aplicado ?
      '<p>Canalizar Divindade após confirmar: ' + saldo + ' / ' + regras.canalMax + ' usos.</p>' : '') +
    (!turno.aplicado && (turno.gasto || turno.gastoPacto || golpes.length || bonusUsado || reacao || turno.canal || turno.imposicao || turno.reagentes || turno.surtoAtivado) ?
      '<p>Os recursos são consumidos ao confirmar o turno.</p>' : '') +
    (turno.aplicado ? '<p>Turno confirmado.</p>' : '') +
    (continuar ? '<div class="form-row"><label class="form-field">'+(acaoAtual.rapidoPendente?'Mesmo alvo do Ataque Rápido':'Alvo do próximo ataque')+
      '<input id="proximo-alvo" maxlength="48" value="' + escapar(ataquePendente.nomeAlvo || '') + '"' +
      (acaoAtual.rapidoPendente?' readonly':'') + '></label><label class="form-field">CA do próximo alvo' +
      '<input id="proxima-ca" type="number" min="1" max="40" inputmode="numeric" value="' + ataquePendente.ca + '"' +
      (acaoAtual.rapidoPendente?' readonly':'') + '></label>' +
      (!$('campo-furtivo').hidden ? '<label class="check-row"><input id="proximo-aliado-furtivo" type="checkbox"' +
        (acaoAtual.ataqueConfig.aliadoFurtivo ? ' checked' : '') + '> Outro inimigo do alvo a até 1,5 m, sem estar incapacitado</label>' : '') +
      (usarZephyr ? '<label class="check-row"><input id="proximo-zephyr" type="checkbox"> Usar Golpe de Zephyr neste ataque</label>' : '') + '</div>' : '') +
    (continuar && acaoAtual.extraPendenteMP ? '<p>'+({
      horda:'Escolha outra criatura a até 1,5 m do alvo original e ao alcance.',
      golpeDistante:'Escolha uma terceira criatura, diferente das duas já atacadas.',
      rajadaObscura:'Role o ataque extra da Rajada do Perseguidor.'
    })[acaoAtual.extraPendenteMP.tipo]+'</p>' : '')+
    (continuar ? '<div id="marciais-proximo" class="form-row"></div>' : '') +
    '<div class="turn-actions">' + controles + '</div>';
  if (continuar) renderMarciais($('marciais-proximo'),acaoAtual.acao,{arma:true,disparo:acaoAtual.acao==='arma',rapido:true});
}

function notaDoUso(uso) {
  return [uso.notaMetamagia && uso.custoMetamagia ? uso.notaMetamagia + ' ' + uso.custoMetamagia + ' ponto(s) de feitiçaria.' : '', uso.nota,
    uso.pvTemp && !uso.id?.endsWith('golpeInspirador') ? uso.pvTemp+' PV temporários para seu personagem.' : '']
    .filter(Boolean).map(nota=>'<p>' + escapar(nota) + '</p>').join('');
}

function podeRemoverBonus() {
  return turno?.bonus && !turno.aplicado &&
    !turno.bonus.cedeuAtaque &&
    !turno.golpes?.some(g=>g.economia==='bonus') &&
    (!turno.bonus.id?.startsWith('comandar:') || !turno.danos?.some(linha=>linha.usoInvocacao?.startsWith(turno.bonus.id.slice(9)+'|'))) &&
    (turno.bonusOrdem || 0) >= Math.max(turno.velocidadeOrdem || 0,turno.reacaoOrdem || 0) &&
    (turno.bonusNoSurto ? turno.bonusDepoisDe === turno.acaoSurto.linhas.length :
      !turno.acaoSurto && (turno.bonusAntesDaAcao ? !turno.acao : turno.bonusDepoisDe === turno.linhas.length));
}

const formatoDataDiario = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'long', timeZone: 'UTC' });
const dialogoDiario = $('dialogo-diario');
let fichaDoDiario = '';
let capituloSelecionado = '';
let edicaoDiario = null;

function mostrarDataDiario(elemento, data) {
  elemento.dateTime = data;
  elemento.textContent = formatoDataDiario.format(new Date(data + 'T00:00:00Z'));
}

function renderDiario() {
  if (fichaDoDiario !== ativo) {
    fichaDoDiario = ativo;
    capituloSelecionado = '';
  }
  const capitulos = ficha.diario.toSorted((a, b) => b.data.localeCompare(a.data));
  const selecionado = capitulos.find(capitulo => capitulo.id === capituloSelecionado) || capitulos[0];
  capituloSelecionado = selecionado?.id || '';
  $('diario-vazio').hidden = Boolean(selecionado);
  $('diario-conteudo').hidden = !selecionado;

  const lista = document.createDocumentFragment();
  for (const capitulo of capitulos) {
    const item = document.createElement('li');
    const botao = document.createElement('button');
    const titulo = document.createElement('strong');
    const data = document.createElement('time');
    botao.type = 'button';
    botao.className = 'diary-entry';
    botao.dataset.capitulo = capitulo.id;
    if (capitulo.id === capituloSelecionado) botao.setAttribute('aria-current', 'true');
    titulo.textContent = capitulo.titulo;
    mostrarDataDiario(data, capitulo.data);
    botao.append(titulo, data);
    item.append(botao);
    lista.append(item);
  }
  $('capitulos-diario').replaceChildren(lista);
  if (selecionado) {
    $('capitulo-titulo').textContent = selecionado.titulo;
    mostrarDataDiario($('capitulo-data'), selecionado.data);
    $('capitulo-texto').textContent = selecionado.texto;
    $('capitulo-sem-texto').hidden = Boolean(selecionado.texto.trim());
  }
}

function abrirEditorDiario(capitulo = null) {
  if (!registros.has(ativo) || dialogoDiario.open) return;
  edicaoDiario = { personagem: ativo, capitulo };
  const hoje = new Date();
  const dataLocal = [hoje.getFullYear(), hoje.getMonth() + 1, hoje.getDate()].map(n => String(n).padStart(2, '0')).join('-');
  $('titulo-editor-diario').textContent = capitulo ? 'Editar capítulo' : 'Novo capítulo';
  $('diario-titulo').value = capitulo?.titulo || '';
  $('diario-data').value = capitulo?.data || dataLocal;
  $('diario-texto').value = capitulo?.texto || '';
  $('diario-erro').hidden = true;
  dialogoDiario.showModal();
  $('diario-titulo').focus();
}

$('novo-capitulo').addEventListener('click', () => abrirEditorDiario());
$('editar-capitulo').addEventListener('click', () => {
  const capitulo = ficha.diario.find(item => item.id === capituloSelecionado);
  if (capitulo) abrirEditorDiario(capitulo);
});
$('cancelar-capitulo').addEventListener('click', () => dialogoDiario.close());
dialogoDiario.addEventListener('close', () => { edicaoDiario = null; });
$('capitulos-diario').addEventListener('click', ev => {
  const botao = ev.target.closest('[data-capitulo]');
  if (!botao) return;
  capituloSelecionado = botao.dataset.capitulo;
  renderDiario();
  $('capitulo-diario').focus();
});

$('form-diario').addEventListener('submit', ev => {
  ev.preventDefault();
  if (!edicaoDiario || edicaoDiario.personagem !== ativo) return;
  const registro = registros.get(ativo);
  if (!registro) return;
  const dados = new FormData(ev.currentTarget);
  const titulo = dados.get('titulo').trim();
  const data = dados.get('data');
  const texto = dados.get('texto');
  const erro = mensagem => {
    $('diario-erro').textContent = mensagem;
    $('diario-erro').hidden = false;
  };
  if (!titulo) return erro('Informe o título da sessão.');
  if (!dataDeSessaoValida(data)) return erro('Informe uma data válida.');
  const original = edicaoDiario.capitulo;
  if (original) {
    const atual = ficha.diario.find(capitulo => capitulo.id === original.id);
    if (!atual || atual.titulo !== original.titulo || atual.data !== original.data || atual.texto !== original.texto)
      return erro('O capítulo mudou em outro dispositivo. Copie suas anotações antes de fechar e reabra o capítulo.');
  }
  const capitulo = { id: original?.id || crypto.randomUUID(), titulo, data, texto };
  const diario = original ? ficha.diario.map(item => item.id === original.id ? capitulo : item) : [capitulo, ...ficha.diario];
  const atualizada = { ...ficha, diario };
  if (corpoFicha(registro.revisao, JSON.stringify(atualizada)).length > limiteEnvioFicha) {
    return erro('Esta ficha ultrapassou o espaço de salvamento. Reduza o texto deste capítulo.');
  }
  ficha = atualizada;
  capituloSelecionado = capitulo.id;
  salvar();
  dialogoDiario.close();
  renderDiario();
  $('capitulo-diario').focus();
});

function renderizar() { renderInicio(); renderFicha(); renderMagias(); renderResultado(); }

const telasDoPersonagem = ['ficha', 'inventario', 'magias', 'diario', 'turno'];

function navegar() {
  const hash = location.hash.slice(1);
  const vista = hash === 'compendio' || (ativo && telasDoPersonagem.includes(hash)) ? hash : 'inicio';
  document.body.dataset.tela = vista;
  for (const tela of ['inicio', ...telasDoPersonagem, 'compendio']) {
    $(tela).hidden = tela !== vista;
  }
  const vendoPersonagem = Boolean(ativo) && telasDoPersonagem.includes(vista);
  $('heroi').hidden = !vendoPersonagem;
  $('subir-nivel').hidden = vista !== 'ficha';
  $('conteudo-personagem').hidden = vista === 'inicio';
  $('avatar').hidden = !vendoPersonagem;
  if (vista === 'diario') renderDiario();
  document.querySelectorAll('[data-tab]').forEach(el => {
    const ativo = el.dataset.tab === vista;
    el.hidden = (vista === 'inicio' || !registros.size) && telasDoPersonagem.includes(el.dataset.tab);
    el.classList.toggle('active', ativo);
    if (ativo) el.setAttribute('aria-current', 'page'); else el.removeAttribute('aria-current');
  });
}
function abrirPersonagem(id) {
  const item = registros.get(id);
  if (!item) return;
  if (id !== ativo) {
    ativo = id;
    ficha = item.ficha;
    limparSimulacao();
    $('origem-magias').value = 'ficha';
    $('classe-magias').selectedIndex = -1;
    $('buscar').value = '';
    $('so-preparadas').checked = false;
    $('circulo-filtro').value = '';
    $('livro-magias').value = '';
    $('classe-catalogo-magias').value = '';
    $('subclasse-catalogo-magias').value = '';
    renderFiltroSubclassesMagias();
    limiteExibicao = 30;
    salvarLocal();
  }
  history.pushState(null, '', '#ficha');
  navegar();
  renderizar();
  atualizarStatus();
  window.scrollTo({ top: 0, behavior: 'instant' });
}
$('personagens').addEventListener('click', ev => {
  const botao = ev.target.closest('[data-personagem]');
  if (botao) abrirPersonagem(botao.dataset.personagem);
});
if (!leituraMestre) window.addEventListener('hashchange', navegar);
if (!leituraMestre) document.querySelectorAll('[data-tab],[data-go],.brand').forEach(el => el.addEventListener('click', ev => {
  ev.preventDefault();
  history.pushState(null, '', el.getAttribute('href'));
  navegar();
  if (matchMedia('(max-width: 790px)').matches) window.scrollTo({ top: 0, behavior: 'instant' });
  else if (el.dataset.tab === 'turno' && ativo) $('acao').focus({ preventScroll: true });
}));

const opcoesClasses = Object.entries(classes).map(([id, classe]) => opcao(id, classe.nome)).join('');
$('classes').innerHTML = opcoesClasses;
const fontesDoEditor=new Set(['ldj',...magias.flatMap(livrosDaMagia),...Object.entries(classes).flatMap(([id,c])=>
  [...livrosDaClasse(id),...Object.entries(c.subclasses).flatMap(([chave,sub])=>livrosDaSubclasse(chave,sub))]),
  ...Object.entries(racas2014).flatMap(([id,raca])=>variantesDeRaca(id).map(([, variante])=>livroDaVariante(raca,variante)))]);
const livrosDoEditor=Object.entries(livrosDaFicha).filter(([id])=>fontesDoEditor.has(id));
$('opcoes-livros-ficha').innerHTML=livrosDoEditor.map(([id,livro])=>'<label class="check-row"><input type="checkbox" data-livro-ficha value="'+id+'"'+
  (id==='ldj'?' checked disabled':'')+'> '+escapar(livro.nome)+'</label>').join('');
$('livro-magias').innerHTML = opcao('', 'Todos os livros') + livrosDoCatalogo
  .map(([id, livro]) => opcao(id, escapar(livro.nome))).join('');
$('classe-catalogo-magias').innerHTML=opcao('','Todas as classes')+opcoesClasses;
renderFiltroSubclassesMagias();
$('armas').innerHTML = Object.entries(armas).map(([id, arma]) => opcao(id, arma.nome)).join('');
$('tipo-dano-recebido').innerHTML = tiposBuff.map(tipo=>opcao(tipo,rotuloTipo(tipo))).join('');
$('atributo-pessoal').innerHTML = atributos.map(([id,nome])=>opcao(id,nome)).join('');
$('modo-pessoal').innerHTML = modoSubclasse();
$('pericia-pessoal').innerHTML = opcao('','Sem perícia')+[
  'Acrobacia','Arcanismo','Atletismo','Atuação','Enganação','Furtividade','História','Intimidação','Intuição','Investigação',
  'Lidar com Animais','Medicina','Natureza','Percepção','Persuasão','Prestidigitação','Religião','Sobrevivência'
].map(p=>opcao(p,p)).join('');
$('condicao-pessoal').innerHTML = opcao('','Nenhum efeito específico')+
  [['enfeiticado','Enfeitiçado'],['amedrontado','Amedrontado'],['posse','Possessão'],['envenenado','Envenenado'],
    ['paralisado','Paralisado'],['atordoado','Atordoado'],['cego','Cego'],['surdo','Surdo'],['doenca','Doença'],['montaria','Queda da montaria'],
    ['moverObjeto','Mover, carregar, empurrar ou quebrar objeto']].map(([id,nome])=>opcao(id,nome)).join('');
$('fonte-pessoal').innerHTML = opcao('','Fonte não especificada')+
  [['aberracao','Aberração'],['celestial','Celestial'],['elemental','Elemental'],['feerico','Feérico'],
    ['infero','Ínfero'],['morto-vivo','Morto-vivo']].map(([id,nome])=>opcao(id,nome)).join('');
$('opcoes-metamagias').innerHTML = Object.entries(metamagias).map(([id, meta]) =>
  '<label class="check-row"><input name="metamagias" type="checkbox" value="' + id + '"> ' + meta.nome + '</label>').join('');
$('estilos').innerHTML = opcao('', 'Estilo ainda não escolhido') + Object.entries(estilos).map(([id, estilo]) => opcao(id, estilo.nome)).join('');
document.querySelectorAll('.escolha-truque select').forEach(el => {
  el.innerHTML = opcao('', 'Escolher truque') + truquesClerigo.map(magia => opcao(magia.id, magia.nome)).join('');
});
$('editar-atributos').innerHTML = atributos.map(([id, nome]) =>
  '<div class="form-field"><label for="atributo-editor-'+id+'">'+nome+'</label><div class="editor-atributo">'+
  '<input id="atributo-editor-'+id+'" name="'+id+'" type="number" min="1" max="30" required aria-describedby="mod-editor-'+id+'">'+
  '<output id="mod-editor-'+id+'" for="atributo-editor-'+id+'" aria-label="Modificador de '+nome+'">+0</output></div></div>').join('');
const formulario = $('form-ficha');
for (const campoEstilo of ['estiloGuerreiro1','estiloGuerreiro2']) formulario.elements.namedItem(campoEstilo).innerHTML =
  opcao('','Sem estilo escolhido')+Object.entries(estilosDeGuerreiro).map(([id,nome])=>opcao(id,nome)).join('');
formulario.elements.namedItem('manobraEstilo').innerHTML = opcao('','Escolher manobra')+
  Object.entries(manobras).map(([id,m])=>opcao(id,m.nome)).join('');
for (const campoArma of ['vinculo1','vinculo2']) formulario.elements.namedItem(campoArma).innerHTML =
  opcao('','Sem arma vinculada')+$('armas').innerHTML;
const dialogo = $('dialogo');
const campo = nome => formulario.elements.namedItem(nome);

function explicarCampanha() {
  const id = campo('campanha').value;
  const mesa = campanhas.find(item => item.id === id);
  $('ajuda-campanha').textContent = mesa
    ? 'Ao salvar, ' + mesa.mestre + ' poderá consultar a ficha. Só você pode editar e ler seu diário.'
    : id === 'sem' ? 'Apenas você terá acesso a esta ficha.' : 'Escolha uma mesa ou selecione Sem campanha.';
}

if (contaPrivada) {
  $('campo-campanha').hidden = false;
  campo('campanha').disabled = false;
  campo('campanha').innerHTML = '<option value="" disabled>Selecione uma opção</option>' +
    campanhas.map(item => opcao(item.id, rotuloCampanha(item.id))).join('') + opcao('sem', 'Sem campanha');
  campo('campanha').addEventListener('change', explicarCampanha);
}
let classesSalvasNoEditor = new Map();
let magiasNoEditor = new Map();
let escolhasDeMagiaSalvas = new Set();

const caixasDeLivros = () => [...$('opcoes-livros-ficha').querySelectorAll('[data-livro-ficha]')];
function livrosNoEditor() {
  const caixas=caixasDeLivros();
  return caixas.every(el=>el.checked)?null:caixas.filter(el=>el.checked).map(el=>el.value);
}

function resumoDosLivros() {
  const livros=livrosNoEditor();
  $('resumo-livros-ficha').textContent=livros===null?'· Todos':livros.length===1?'· Livro do Jogador':'· '+livros.length+' selecionados';
  $('alternar-livros-ficha').textContent=livros===null?'Usar só o Livro do Jogador':'Selecionar todos';
}

function preencherClassesEditor(select,principal=false) {
  const atual=select.value;
  const livros=livrosNoEditor();
  const html=(principal?'':opcao('','Escolher classe'))+Object.entries(classes).flatMap(([id,c])=>{
    const permitido=livroPermitido(livros,livrosDaClasse(id));
    return permitido||classesSalvasNoEditor.has(id)?[opcao(id,escapar(c.nome)+(permitido?'':' · já na ficha'))]:[];
  }).join('');
  if(select.dataset.opcoes===html) return;
  select.dataset.opcoes=html;
  select.innerHTML=html;
  if([...select.options].some(op=>op.value===atual)) select.value=atual;
  else if(principal) select.value='paladino';
}

function comporEditor() {
  return [classeInicialForm(),...[...$('classes-adicionais').children].map(lerClasseAdicional)].filter(item=>item.classe);
}

function regrasDaPrevia() {
  const anterior=criandoFicha?fichaNova():ficha;
  const dados=Object.fromEntries(new FormData(formulario));
  const [principal,...adicionais]=comporEditor().map(item=>({...item,magias:magiasNoEditor.get(item.classe)||[]}));
  const rascunho=normalizar({...anterior,...dados,...principal,multiclasse:adicionais,
    livrosFicha:livrosNoEditor(), raca:racasUI.ler(), pvAutomatico:campo('pvAutomatico').checked, pvRobusto:campo('pvRobusto').checked,
    calcularPVDraconico: campo('calcularPVDraconico')?.checked === true,
    usaArmadura:campo('usaArmadura').checked, usaEscudo:campo('usaEscudo').checked,
    armaduraPesada:campo('armaduraPesada').checked,armaduraMedia:campo('armaduraMedia').checked,usaArmaSozinha:campo('usaArmaSozinha').checked,
    estilosGuerreiro:[dados.estiloGuerreiro1,dados.estiloGuerreiro2].filter(Boolean),manobraEstilo:dados.manobraEstilo,
    escolhasCB:{...anterior.escolhasCB,estiloEspadas:dados['cb-estilo']||anterior.escolhasCB.estiloEspadas},
    escolhasDBA:{...anterior.escolhasDBA,armaHex:dados['dba-hex']||'',armaMagica:Object.hasOwn(dados,'dba-arma-magica'),itensInfundidos:lerInfusoes(dados)},
    escolhasCombate:{...anterior.escolhasCombate,estiloPatrulheiro:dados['estilo-patrulheiro']||'',pacto:dados['bruxo-pacto'],armaPacto:dados['bruxo-arma-pacto']},
    truques:campo('truque1').disabled?anterior.truques:[dados.truque1,dados.truque2]});
  return {rascunho,regras:calcular(rascunho)};
}

function atualizarPreviaFicha() {
  for(const [id] of atributos) {
    const entrada=campo(id);
    $('mod-editor-'+id).textContent=entrada.value&&entrada.validity.valid?sinal(modificador(entrada.valueAsNumber)):'—';
  }
  const automatico = campo('pvAutomatico').checked;
  campo('pvMax').readOnly = automatico;
  $('campo-pv-robusto').hidden = !automatico;
  const draconico = campo('calcularPVDraconico');
  if (draconico) exibirCampo(draconico.parentElement, !automatico);
  const {rascunho,regras}=regrasDaPrevia();
  if (automatico) {
    if (campo('pv').value && campo('pv').validity.valid) {
      campo('pv').value = pvReferencia.atual > 0 ?
        Math.max(0, Math.min(rascunho.pvMax, pvReferencia.atual + rascunho.pvMax - pvReferencia.maximo)) : 0;
    }
    campo('pvMax').value = rascunho.pvMax;
  }
  const linhas=[['Proficiência',sinal(regras.prof)],['Classe de Armadura',regras.armadura],['Iniciativa',sinal(regras.iniciativa)],
    [regras.arma.nome,sinal(regras.acerto+(regras.armaSagrada?regras.bonusSagrada:0))+' para acertar · '+regras.dadoDano+' '+sinal(regras.bonusDano)],
    ...regras.classesAtivas.filter(c=>c.cd!==null).map(c=>['Magias de '+c.classe.nome,'CD '+c.cd+' · '+sinal(c.acertoMagia)+' para acertar'])];
  $('previa-ficha').innerHTML=linhas.map(([nome,valor])=>'<div><dt>'+escapar(nome)+'</dt><dd>'+escapar(valor)+'</dd></div>').join('');
}

function magiasDisponiveisNoEditor(rascunho,regras,classe,livros) {
  const escolhidas=magiasNoEditor.get(classe)||[];
  const busca=termo($('buscar-edicao-magias').value);
  const candidatas=$('buscar-outras-listas').checked?magias:catalogoPersonagem(rascunho,regras,classe);
  return candidatas.filter(m=>podeConjurar(regras,m,classe)&&magiaNosLivros(livros,m)&&
    !escolhidas.includes(m.id)&&!regras.porClasse[classe].sempre.has(m.id)&&
    termo([m.nome,m.original,...(m.nomesAlternativos||[])].join(' ')).includes(busca))
    .sort((a,b)=>a.nivel-b.nivel||a.nome.localeCompare(b.nome,'pt-BR'));
}

function escolhasDeMagiaDosLivros(livros) {
  return livros===null?magias:magias.filter(m=>magiaNosLivros(livros,m)||escolhasDeMagiaSalvas.has(m.id));
}

function atualizarMagiasEditor() {
  const {rascunho,regras}=regrasDaPrevia();
  const conjuradores=regras.classesAtivas.filter(c=>c.cd!==null||c.sempre.size||magiasNoEditor.get(c.id)?.length);
  $('edicao-magias').hidden=!conjuradores.length;
  if(!conjuradores.length) return;
  const classe=$('classe-edicao-magias');
  const anterior=classe.value;
  classe.innerHTML=conjuradores.map(c=>opcao(c.id,escapar(c.classe.nome))).join('');
  if(conjuradores.some(c=>c.id===anterior)) classe.value=anterior;
  $('campo-classe-edicao-magias').hidden=conjuradores.length===1;
  const livros=livrosNoEditor();
  const disponiveis=magiasDisponiveisNoEditor(rascunho,regras,classe.value,livros);
  const selecao=$('escolher-edicao-magia');
  selecao.innerHTML=disponiveis.length?disponiveis.map(m=>{
    const fonte=livrosDaMagia(m).find(id=>livroPermitido(livros,[id]));
    const rotulo=[m.nome,m.nivel?m.nivel+'º círculo':'Truque',livrosDaFicha[fonte]?.nome].filter(Boolean).join(' · ');
    return opcao(m.id,escapar(rotulo));
  }).join(''):opcao('','Nenhuma magia disponível');
  $('adicionar-edicao-magia').disabled=!disponiveis.length;
  selecao.disabled=!disponiveis.length;
  const escolhidas=magiasNoEditor.get(classe.value)||[];
  $('magias-selecionadas-editor').innerHTML=[...new Set([...escolhidas,...regras.porClasse[classe.value].sempre])].map(id=>{
    const m=magias.find(item=>item.id===id);
    if(!m) return '';
    const nome=escapar(m.nome);
    const tipo=escolhidas.includes(id)&&!regras.porClasse[classe.value].sempre.has(id)?'<button type="button" data-retirar-magia="'+id+'" aria-label="Remover '+nome+'">'+icone('x')+'</button>':' <small>Da classe</small>';
    const fora=!magiaNosLivros(livros,m)&&escolhidas.includes(id)?' <small>Fora dos livros</small>':'';
    return '<li>'+nome+fora+tipo+'</li>';
  }).join('');
}

campo('nome').addEventListener('input', () => campo('nome').setCustomValidity(''));
function exibirCampo(el, visivel) {
  el.hidden = !visivel;
  el.querySelectorAll('input,select').forEach(campo => { campo.disabled = !visivel; });
}

const rotulosMarciais = {manobras:'Manobras conhecidas',disparos:'Disparos Arcanos conhecidos',runas:'Runas conhecidas'};
function atualizarEscolhasMarciais(guerreiro,selecionadas) {
  const n = guerreiro?.nivel || 0;
  const [grupo,max] = Object.entries(limitesMarciais(guerreiro?.subclasse,n))[0] || [];
  const painel = $('opcoes-marciais');
  const valores = selecionadas?.[grupo] || (painel.dataset.grupo===grupo ? [...painel.querySelectorAll('input:checked')].map(el=>el.value):[]);
  const chave = (grupo||'')+'/'+n;
  if (selecionadas || painel.dataset.chave!==chave) {
    painel.dataset.chave = chave;
    painel.dataset.grupo = grupo || '';
    painel.innerHTML = Object.entries(escolhasMarciais[grupo] || {}).filter(([,opcao])=>n>=(opcao.nivel || 3))
      .map(([id,item])=>'<label class="check-row" title="'+escapar(item.efeito||item.falha||'')+'"><input type="checkbox" name="escolhaMarcial" value="'+id+'"'+
        (valores.includes(id)?' checked':'')+'> '+escapar(item.nome)+'</label>').join('');
  }
  $('titulo-escolhas-marciais').textContent = rotulosMarciais[grupo] || 'Habilidades marciais';
  $('limite-marciais').textContent = grupo ? 'Escolha até '+max+'.' : '';
  exibirCampo($('edicao-marciais'),Boolean(grupo));
}

function preencherSubclasses(select, classe, escolha) {
  const atual=escolha??(select.dataset.fonteSubclasse===classe?select.value:'');
  const livros=livrosNoEditor();
  const preservada=classesSalvasNoEditor.get(classe)?.subclasse;
  const html=opcao('',classe==='paladino'?'Sem juramento definido':'Sem subclasse definida')+
    Object.entries(classes[classe]?.subclasses||{}).flatMap(([id,sub])=>{
      const permitido=livroPermitido(livros,livrosDaSubclasse(id,sub));
      return permitido||id===preservada?[opcao(id,escapar(sub.nome)+(permitido?'':' · já na ficha'))]:[];
    }).join('');
  if(select.dataset.opcoes!==html) select.innerHTML=html;
  select.dataset.opcoes=html;
  select.dataset.fonteSubclasse=classe;
  select.value=[...select.options].some(op=>op.value===atual)?atual:'';
}

function classeInicialForm() {
  const classe = campo('classe').value;
  return { classe, nivel: Number(campo('nivel').value), subclasse: campo(classe === 'paladino' ? 'juramento' : 'subclasse').value };
}

function lerClasseAdicional(linha) {
  return {
    classe: linha.querySelector('[data-classe]').value,
    nivel: Number(linha.querySelector('[data-nivel]').value),
    subclasse: linha.querySelector('[data-subclasse]').value
  };
}

function preencherClasseAdicional(linha, item) {
  linha.querySelector('[data-classe]').value = item.classe || '';
  linha.querySelector('[data-nivel]').value = item.nivel || 1;
  preencherSubclasses(linha.querySelector('[data-subclasse]'), item.classe || '', item.subclasse || '');
}

function adicionarClasse(item = {}) {
  const linha = document.createElement('div');
  linha.className = 'secondary-class';
  linha.innerHTML = '<div class="edit-grid"><label class="form-field">Classe adicional<select data-classe required>' +
    opcao('', 'Escolher classe') + opcoesClasses + '</select></label>' +
    '<label class="form-field">Nível adicional<input data-nivel type="number" min="1" max="20" required></label>' +
    '<label class="form-field wide" hidden>Subclasse adicional<select data-subclasse></select></label></div>' +
    '<footer><button type="button" class="button subtle" data-inicial>Tornar inicial</button>' +
    '<button type="button" class="button subtle" data-remover>Remover</button></footer>';
  preencherClasseAdicional(linha, item);
  $('classes-adicionais').append(linha);
  return linha;
}

function atualizarEscolhasMF(mago,feiticeiro) {
  const painel=$('edicao-mago-feiticeiro');
  const livros=livrosNoEditor();
  const chave=[mago?.subclasse,mago?.nivel,feiticeiro?.subclasse,feiticeiro?.nivel,livros].join('/');
  if(painel.dataset.chave===chave) return;
  painel.dataset.chave=chave;
  const valores=painel.valores??={};
  for(const el of painel.querySelectorAll('select')) valores[el.name]=el.value;
  const caixa=painel.querySelector('[name=calcularPVDraconico]');
  if(caixa) valores.calcularPVDraconico=caixa.checked;
  const html=[];
  const seletor=(k,t,lista,padrao)=>'<label class="form-field">'+t+'<select name="'+escapar(k)+'">'+
    Object.entries(lista).map(([id,nome])=>opcao(escapar(id),escapar(nome),id===(valores[k]??padrao))).join('')+'</select></label>';
  if(mago?.subclasse==='bladesinging'&&mago.nivel>=2) html.push(seletor('mf-armaLamina','Arma de treinamento da Canção da Lâmina',
    Object.fromEntries(Object.entries(armas).filter(([,a])=>!a.distancia&&!a.duasMaos&&!a.desarmado).map(([id,a])=>[id,a.nome])),'curta'));
  if(feiticeiro?.subclasse==='draconic-sorcery') html.push(seletor('mf-ancestral','Ancestral dracônico',elementosLinhagem,'de fogo'),
    '<label class="check-row"><input name="calcularPVDraconico" type="checkbox"'+(valores.calcularPVDraconico?' checked':'')+
    '> Acrescentar Resiliência Dracônica aos PV informados</label>');
  if(feiticeiro?.subclasse==='alma-favorecida') html.push(seletor('mf-afinidade','Afinidade divina',
    Object.fromEntries(Object.entries({bem:'Bem',mal:'Mal',lei:'Lei',caos:'Caos',neutro:'Neutralidade'}).map(([id,nome])=>
      [id,nome+' · '+(magias.find(m=>m.original===afinidadesDivinas[id])?.nome||afinidadesDivinas[id])])),'bem'));
  if(feiticeiro?.subclasse==='feiticaria-lunar') html.push(seletor('mf-fase','Fase lunar após descanso longo',fasesLunares,'cheia'));
  const psi=feiticeiro?.subclasse==='aberrant-mind';
  if(psi||feiticeiro?.subclasse==='clockwork-soul'){
    const escolas=psi?['Adivinhação','Encantamento']:['Abjuração','Transmutação'];
    const grupo=psi?disciplinasPsi:relogioMagias;
    const escolhas=escolhasDeMagiaDosLivros(livros);
    for(const original of Object.entries(grupo).filter(([n])=>n<=feiticeiro.nivel).flatMap(([,nomes])=>nomes)){
      const magia=magias.find(m=>m.original===original);
      if(!magia?.nivel) continue;
      const candidatas=escolhas.filter(m=>m.id!==magia.id&&m.nivel===magia.nivel&&escolas.includes(m.escola)&&
        m.classes.some(c=>['feiticeiro','bruxo','mago'].includes(c)));
      html.push(seletor('mf-troca:'+original,'Trocar '+magia.nome,{'':'Manter '+magia.nome,...Object.fromEntries(candidatas.map(m=>[m.id,m.nome]))},''));
    }
  }
  painel.innerHTML=html.join('');
}

function atualizarEscolhasCB(c,b){
  const painel=$('edicao-clerigo-bardo');
  const livros=livrosNoEditor();
  const chave=[c?.subclasse,c?.nivel,b?.subclasse,b?.nivel,livros].join('/');
  if(painel.dataset.chave===chave) return;
  painel.dataset.chave=chave;
  const valores=painel.valores??={};
  for(const el of painel.querySelectorAll('select')) valores[el.name]=el.value;
  const selecao=(id,rotulo,opcoes,omissao='')=>'<label class="form-field">'+rotulo+'<select name="'+id+'">'+
    Object.entries(opcoes).map(([k,v])=>opcao(escapar(k),escapar(v),(valores[id]??omissao)===k)).join('')+'</select></label>';
  const escolhas=escolhasDeMagiaDosLivros(livros);
  const porMagia=cond=>({'':'Escolha uma magia',...Object.fromEntries(escolhas.filter(cond).map(m=>[m.id,m.nome+' · '+(m.nivel?m.nivel+'º círculo':'Truque')]))});
  const html=[];
  if(c?.subclasse==='conhecimento') for(let i=0;i<2;i++) html.push(selecao('cb-conhecimento'+i,'Bênçãos do Conhecimento · Perícia '+(i+1),
    {'':'Escolha a perícia',...Object.fromEntries(periciasConhecimento.map(p=>[p,p]))}));
  if(c?.subclasse==='natureza') html.push(selecao('cb-natureza','Acólito da Natureza · Perícia',
    {'Lidar com Animais':'Lidar com Animais',Natureza:'Natureza','Sobrevivência':'Sobrevivência'},'Natureza'));
  if(['arcana-domain','natureza','dominio-da-morte'].includes(c?.subclasse)){
    const arcano=c.subclasse==='arcana-domain', daMorte=c.subclasse==='dominio-da-morte';
    const opcoes=porMagia(m=>!m.nivel&&(daMorte?m.escola==='Necromancia':arcano?m.classes.includes('mago'):truqueDeDruidaCB(m)));
    for(let i=0;i<(arcano?2:1);i++) html.push(selecao('cb-truque'+i,(daMorte?'Ceifador':arcano?'Iniciado Arcano':'Acólito da Natureza')+' · Truque '+(i+1),opcoes));
    if(arcano&&c.nivel>=17) for(let n=6;n<=9;n++)
      html.push(selecao('cb-maestria'+n,'Maestria Arcana · '+n+'º círculo',porMagia(m=>m.nivel===n&&m.classes.includes('mago'))));
  }
  if(b?.subclasse==='colegio-das-espadas') html.push(selecao('cb-estilo','Estilo do Colégio das Espadas',{duelo:'Duelo',duasArmas:'Combate com Duas Armas'},'duelo'));
  const niveis=b?[...(b.subclasse==='college-of-lore'?[6]:[]),10,14,18].filter(n=>n<=b.nivel):[];
  for(const [i,nivel] of niveis.entries()) for(let j=0;j<2;j++){
    const max=Math.ceil(nivel/2);
    html.push(selecao('cb-segredo'+(2*i+j),'Segredos Mágicos · Nível '+nivel+' · Escolha '+(j+1),porMagia(m=>m.nivel<=max)));
  }
  painel.innerHTML=html.join('');
}

function editarInfusoes(a,valores,seletor){
  const limites=limitesInfusao(a.nivel,a.subclasse==='armorer');
  const opcoes=Object.entries(infusoesArtifice).filter(([,def])=>def.nivel<=a.nivel);
  return '<details class="spell-description" data-editar-infusoes><summary>Infusões do Artífice · '+limites.conhecidas+
    ' conhecidas, '+limites.ativas+' ativas'+(limites.pecas?' e +'+limites.pecas+' na Armadura Arcana':'')+'</summary>'+
    '<p>Marque as infusões conhecidas e escolha onde aplicar cada uma. Arme-se ou vista o item na ficha para receber seus efeitos.</p>'+
    opcoes.map(([id,def])=>{
      const k='infundir-'+id;
      const marcado=valores[k+'-conhecida']===true;
      const alvos=def.alvos.filter(alvo=>alvo!=='armaArcana'||a.subclasse==='armorer');
      const escolhas=Object.fromEntries(['',...alvos,...(id==='homunculo'?[]:['aliado'])].map(alvo=>[alvo,alvosInfusao[alvo]||'Conhecida sem infundir']));
      const caixa=(campo,rotulo)=>'<label class="check-row"><input type="checkbox" name="'+k+'-'+campo+
        '"'+(valores[k+'-'+campo]?' checked':'')+'> '+rotulo+'</label>';
      return '<div class="damage-target" data-infusao="'+id+'">'+caixa('conhecida',escapar(def.nome))+
        '<div class="form-row" data-infusao-opcoes'+(marcado?'':' hidden')+'>'+seletor(k+'-alvo','Onde foi aplicada',escolhas)+
        (def.sintonia?caixa('sintonizada','Item sintonizado pelo personagem'):'')+
        (a.subclasse==='armorer'&&alvos.some(alvo=>['armadura','armaArcana','botas','elmo'].includes(alvo))?
          caixa('peca','Aplicada em uma peça da Armadura Arcana'):'')+
        (def.elemento?seletor(k+'-elemento','Tipo de dano',Object.fromEntries(elementosInfusao.map(t=>[t,rotuloTipo(t)])),'de fogo'):'')+
        (id==='replica_comum'?'<label class="form-field">Nome do item comum oficial<input name="'+k+
          '-nome" maxlength="60" value="'+escapar(valores[k+'-nome']||'')+'"></label>':'')+'</div></div>';
    }).join('')+'</details>';
}

function lerInfusoes(novos){
  const conhecidas=Object.keys(infusoesArtifice).filter(id=>Object.hasOwn(novos,'infundir-'+id+'-conhecida'));
  const itens=conhecidas.flatMap(id=>{
    const k='infundir-'+id,alvo=novos[k+'-alvo'];
    return alvo?[{id,alvo,elemento:novos[k+'-elemento'],sintonizado:Object.hasOwn(novos,k+'-sintonizada'),
      pecaArcana:Object.hasOwn(novos,k+'-peca'),nomeItem:novos[k+'-nome']}]:[];
  });
  return {conhecidas,itens};
}

function atualizarEscolhasDBA(d,b,a,m,p){
  const painel=$('edicao-druida-bruxo-artifice');
  const livros=livrosNoEditor();
  const chave=[d?.subclasse,d?.nivel,b?.subclasse,b?.nivel,a?.subclasse,a?.nivel,m?.nivel,p?.nivel,livros].join('/');
  if(painel.dataset.chave===chave) return;
  painel.dataset.chave=chave;
  const valores=painel.valores??={};
  for(const el of painel.querySelectorAll('select,input')) valores[el.dataset.invocacao||el.name]=el.type==='checkbox'?el.checked:el.value;
  const seletor=(id,rotulo,opcoes,padrao='')=>'<label class="form-field">'+rotulo+'<select name="'+id+'">'+
    Object.entries(opcoes).map(([k,v])=>opcao(escapar(k),escapar(v),(valores[id]??padrao)===k)).join('')+'</select></label>';
  const linhas=[];
  const escolhas=escolhasDeMagiaDosLivros(livros);
  if(d?.nivel>=2&&d.subclasse?.startsWith('circle-of-the-land')) linhas.push(seletor('dba-terra','Círculo da Terra · Truque adicional',
    {'':'Escolha um truque',...Object.fromEntries(escolhas.filter(m=>!m.nivel&&m.classes.includes('druida')).map(m=>[m.id,m.nome]))}));
  if(b?.subclasse==='the-genie') linhas.push(seletor('dba-genio','Tipo de patrono',geniosDBA,'dao'));
  if(b?.subclasse==='a-lamina-maldita'){
    linhas.push(seletor('dba-hex','Arma escolhida para Guerreiro Maldito',{'':'Nenhuma',...Object.fromEntries(Object.entries(armas)
      .filter(([,arma])=>!arma.desarmado&&!arma.base&&(b.nivel>=3||!arma.duasMaos)).map(([k,v])=>[k,v.nome]))}));
    if(b.nivel>=3) linhas.push('<label class="check-row"><input type="checkbox" name="dba-pacto"'+(valores['dba-pacto']?' checked':'')+'>A arma escolhida é do Pacto da Lâmina</label>');
  }
  if(a?.subclasse==='battle-smith'&&a.nivel>=3) linhas.push('<label class="check-row"><input type="checkbox" name="dba-arma-magica"'+
    (valores['dba-arma-magica']?' checked':'')+'>A arma equipada é mágica mesmo sem bônus numérico</label>');
  const magiasDesteCirculo=(n,filtro)=>({'':'Escolha uma magia',...Object.fromEntries(escolhas.filter(m=>m.nivel===n&&filtro(m)).map(m=>[m.id,m.nome]))});
  if(b?.nivel>=11) for(let i=0;i<=3&&b.nivel>=11+2*i;i++) linhas.push(seletor('arcano-'+i,'Arcano Místico · '+(6+i)+'º círculo',
    magiasDesteCirculo(6+i,m=>m.classes.includes('bruxo')||i===3&&b.subclasse==='the-genie'&&m.original==='Wish')));
  if(m?.nivel>=18) for(const n of [1,2]) linhas.push(seletor('maestria-'+n,'Maestria em Magia · '+n+'º círculo · adicione a magia na aba Magias',
    magiasDesteCirculo(n,m=>m.classes.includes('mago'))));
  if(m?.nivel>=20) for(const n of [0,1]) linhas.push(seletor('assinatura-'+n,'Magia Característica · escolha '+(n+1),
    magiasDesteCirculo(3,m=>m.classes.includes('mago'))));
  if(p?.nivel>=2){
    linhas.push(seletor('estilo-patrulheiro','Estilo de Combate do Patrulheiro',{'':'Escolha um estilo',...estilosPatrulheiro}));
    const truques=magiasDesteCirculo(0,m=>m.classes.includes('druida'));
    linhas.push('<div data-truques-patrulheiro>',seletor('truque-patrulheiro-1','Guerreiro Druídico · Primeiro truque',truques),
      seletor('truque-patrulheiro-2','Guerreiro Druídico · Segundo truque',truques),'</div>');
  }
  if(a?.nivel>=11) linhas.push(seletor('artifice-item-magia','Item Armazenador · magia carregada após descanso longo',
    {'':'Nenhuma magia',...Object.fromEntries(escolhas.filter(m=>[1,2].includes(m.nivel)&&m.classes.includes('artifice')&&tipoDeConjuracao(m)==='acao').map(m=>[m.id,m.nome]))}));
  if(b?.nivel>=3) linhas.push(seletor('bruxo-pacto','Dádiva do Pacto',{'':'Sem pacto definido',...pactosCombate}),
    '<label class="form-field" data-arma-pacto>Arma pactuada<select name="bruxo-arma-pacto">'+opcao('','Nenhuma')+
    Object.entries(armas).filter(([,a])=>!a.desarmado&&!a.base).map(([id,a])=>opcao(id,escapar(a.nome),valores['bruxo-arma-pacto']===id)).join('')+'</select></label>');
  if(b?.nivel>=3) linhas.push(
    '<label class="check-row" data-config-pacto="corrente"><input type="checkbox" name="familiar-perto"'+(valores['familiar-perto']?' checked':'')+'> Meu familiar está a até 30 m (Dádiva dos Eternamente Vivos)</label>',
    '<label class="check-row" data-config-pacto="talisma"><input type="checkbox" name="portador-talisma"'+(valores['portador-talisma']?' checked':'')+'> Meu personagem está usando o talismã</label>');
  if(b?.nivel>=9) linhas.push('<label class="form-field" data-config-pacto="tomo">Nomes no livro da Dádiva dos Protetores (separe por vírgulas)<input name="nomes-protegidos" maxlength="240" value="'+escapar(valores['nomes-protegidos']||'')+'"></label>');
  if(b?.nivel>=2){
    linhas.push('<fieldset class="damage-log" data-invocacoes-bruxo><legend>Invocações Místicas de combate · até '+limiteInvocacoes(b.nivel)+'</legend>'+
      Object.entries(invocacoesCombate).filter(([,i])=>b.nivel>=(i.nivel||2)).map(([id,inv])=>'<label class="check-row" data-pacto-invocacao="'+(inv.pacto||'')+'"><input type="checkbox" name="invocacao-bruxo" data-invocacao="'+id+'" value="'+id+'"'+
        (valores[id]?' checked':'')+'> '+escapar(inv.nome)+(inv.truque?' · Rajada Mística':'')+'</label>').join('')+'</fieldset>');
  }
  if(a?.nivel>=2) linhas.push(editarInfusoes(a,valores,seletor));
  if(a?.nivel>=20) linhas.push('<label class="form-field">Itens em sintonia<input name="dba-sintonias" type="number" min="0" max="6" value="'+Number(valores['dba-sintonias']||0)+'"></label>',
    '<label class="form-field">Infusões ativas sem cadastro de itens<input name="dba-infusoes" type="number" min="0" max="'+(a.subclasse==='armorer'?8:6)+'" value="'+Number(valores['dba-infusoes']||0)+'"></label>');
  painel.innerHTML=linhas.join('');
  for(const linha of painel.querySelectorAll('[data-infusao]')){
    const checkbox=linha.querySelector('input[type=checkbox]');
    const campos=linha.querySelector('[data-infusao-opcoes]');
    checkbox.onchange=()=>{campos.hidden=!checkbox.checked;};
  }
  const estiloPatrulheiro=painel.querySelector('[name=estilo-patrulheiro]');
  if(estiloPatrulheiro){
    const mostrar=()=>exibirCampo(painel.querySelector('[data-truques-patrulheiro]'),estiloPatrulheiro.value==='guerreiroDruidico');
    estiloPatrulheiro.onchange=mostrar;
    mostrar();
  }
  const pacto=painel.querySelector('[name=bruxo-pacto]');
  const atualizarInvocacoes=()=>{
    const arma=painel.querySelector('[data-arma-pacto]');
    if(arma) exibirCampo(arma,pacto?.value==='lamina');
    for(const el of painel.querySelectorAll('[data-config-pacto]')) exibirCampo(el,el.dataset.configPacto===pacto?.value);
    const escolhas=[...painel.querySelectorAll('[data-pacto-invocacao]')];
    for(const el of escolhas) exibirCampo(el,invocacaoElegivel(invocacoesCombate[el.firstElementChild.value],b?.nivel||0,pacto?.value));
    const visiveis=escolhas.filter(el=>!el.hidden).map(el=>el.firstElementChild);
    const limite=limiteInvocacoes(b?.nivel||0);
    const cheio=visiveis.filter(el=>el.checked).length>=limite;
    for(const el of visiveis) el.disabled=cheio&&!el.checked;
  };
  if(pacto) pacto.onchange=atualizarInvocacoes;
  painel.querySelector('[data-invocacoes-bruxo]')?.addEventListener('change',atualizarInvocacoes);
  atualizarInvocacoes();
}

function atualizarOpcionaisTasha(composicao){
  const painel=$('edicao-opcionais-tasha');
  const permitido=livroPermitido(livrosNoEditor(),['tasha']);
  const opcoes=opcionaisDeClasses(composicao).filter(([id])=>permitido||!criandoFicha&&ficha.opcionaisTasha.habilitadas.includes(id));
  const chave=opcoes.map(([id])=>id).join(',');
  if(painel.dataset.chave===chave) return;
  painel.dataset.chave=chave;
  const escolhas=painel.escolhas??=new Set();
  for(const el of painel.querySelectorAll('[name="opcionalTasha"]')){
    if(el.checked) escolhas.add(el.value);
    else escolhas.delete(el.value);
  }
  const pericia=painel.querySelector('[name="pericia-explorador-tasha"]')?.value??painel.pericia??'';
  painel.pericia=pericia;
  painel.hidden=!opcoes.length;
  painel.innerHTML=opcoes.length?'<details><summary>Características opcionais de Tasha</summary>'+opcoes.map(([id,op])=>
    '<label class="check-row"><input name="opcionalTasha" type="checkbox" value="'+id+'"'+(escolhas.has(id)?' checked':'')+'>'+escapar(op.nome)+' · Nível '+op.nivel+'</label>').join('')+
    (opcoes.some(([id])=>id==='exploradorHabil')?'<label class="form-field">Perícia em que já tem proficiência para Explorador Hábil<select name="pericia-explorador-tasha">'+
      opcao('','Escolher na ficha')+['Acrobacia','Arcanismo','Atletismo','Atuação','Enganação','Furtividade','História','Intimidação','Intuição','Investigação','Lidar com Animais','Medicina','Natureza','Percepção','Persuasão','Prestidigitação','Religião','Sobrevivência'].map(n=>opcao(escapar(n),escapar(n))).join('')+'</select></label>':'')+'</details>':'';
  const campoPericia=painel.querySelector('[name="pericia-explorador-tasha"]');
  if(campoPericia) campoPericia.value=pericia;
}

function atualizarCamposClasse(subclasseInicial) {
  preencherClassesEditor($('classes'),true);
  const classe = campo('classe').value;
  const nivel = Number(campo('nivel').value);
  preencherSubclasses(classe==='paladino'?$('juramento'):$('subclasse'),classe,subclasseInicial);
  exibirCampo($('edicao-juramento'), classe === 'paladino' && nivel >= 3);
  exibirCampo($('edicao-subclasse'), classe !== 'paladino' && nivel >= classes[classe].subNivel);
  const linhas = [...$('classes-adicionais').children];
  const adicionais = linhas.map(linha => {
    preencherClassesEditor(linha.querySelector('[data-classe]'));
    const {classe,nivel}=lerClasseAdicional(linha);
    const select = linha.querySelector('[data-subclasse]');
    preencherSubclasses(select,classe);
    exibirCampo(select.parentElement,Boolean(classe)&&nivel>=classes[classe].subNivel);
    linha.querySelector('[data-inicial]').disabled=!classe;
    return lerClasseAdicional(linha);
  });
  atualizarOpcionaisTasha([classeInicialForm(),...adicionais]);
  const nivelPaladino = classe === 'paladino' ? nivel : adicionais.find(item => item.classe === 'paladino')?.nivel || 0;
  const nivelFeiticeiro = classe === 'feiticeiro' ? nivel : adicionais.find(item => item.classe === 'feiticeiro')?.nivel || 0;
  const maximoMeta = limiteMetamagias(nivelFeiticeiro);
  atualizarEscolhasMarciais(classe==='guerreiro' ? classeInicialForm() : adicionais.find(item=>item.classe==='guerreiro'));
  const guerreiro = classe==='guerreiro' ? classeInicialForm() : adicionais.find(item=>item.classe==='guerreiro');
  const barbaro = classe==='barbaro' ? classeInicialForm() : adicionais.find(item=>item.classe==='barbaro');
  const monge=classe==='monge'?classeInicialForm():adicionais.find(item=>item.classe==='monge');
  const patr=classe==='patrulheiro'?classeInicialForm():adicionais.find(item=>item.classe==='patrulheiro');
  const mago=classe==='mago'?classeInicialForm():adicionais.find(item=>item.classe==='mago');
  const feit=classe==='feiticeiro'?classeInicialForm():adicionais.find(item=>item.classe==='feiticeiro');
  atualizarEscolhasMP(monge,patr);
  atualizarEscolhasMF(mago,feit);
  const clerigo=classe==='clerigo'?classeInicialForm():adicionais.find(item=>item.classe==='clerigo');
  const bardo=classe==='bardo'?classeInicialForm():adicionais.find(item=>item.classe==='bardo');
  atualizarEscolhasCB(clerigo,bardo);
  const dadosClasse=id=>classe===id?classeInicialForm():adicionais.find(item=>item.classe===id);
  atualizarEscolhasDBA(dadosClasse('druida'),dadosClasse('bruxo'),dadosClasse('artifice'),mago,patr);
  const painelBarbaro = $('edicao-barbaro');
  const escolhaAnterior = {...(painelBarbaro.escolhas || {}),...Object.fromEntries([...painelBarbaro.querySelectorAll('select')].map(el=>[el.dataset.br,el.value]))};
  const escolhas = escolhasBarbaro.filter(([, ,sub,n])=>barbaro?.subclasse===sub && barbaro.nivel>=n);
  painelBarbaro.innerHTML = escolhas.map(([id,rotulo,,,opcoes,padrao])=>'<label class="form-field">'+rotulo+
    '<select data-br="'+id+'" name="barbaro-'+id+'">'+Object.entries(opcoes).map(([k,v])=>
      opcao(escapar(k),escapar(v),(escolhaAnterior[id] || padrao)===k)).join('')+'</select></label>').join('');
  painelBarbaro.escolhas = escolhaAnterior;
  painelBarbaro.hidden = !escolhas.length;
  exibirCampo($('edicao-armas-vinculadas'),guerreiro?.subclasse==='cavaleiro-arcano' && guerreiro.nivel>=3);
  exibirCampo($('edicao-estilos-guerreiro'),Boolean(guerreiro));
  exibirCampo($('edicao-segundo-estilo'),guerreiro?.subclasse==='champion' && guerreiro.nivel>=10);
  exibirCampo($('edicao-tecnica-superior'),Boolean(guerreiro) &&
    (campo('estiloGuerreiro1').value==='tecnicaSuperior' ||
    !campo('estiloGuerreiro2').disabled && campo('estiloGuerreiro2').value==='tecnicaSuperior'));
  exibirCampo($('edicao-truque-arqueiro'),guerreiro?.subclasse==='arqueiro-arcano' && guerreiro.nivel>=3);
  exibirCampo($('edicao-resistencia-samurai'),guerreiro?.subclasse==='samurai' && guerreiro.nivel>=7 &&
    ['clerigo','druida','bruxo','mago','paladino'].includes(classe));
  const estilo = nivelPaladino >= 2 ? campo('estilo').value : '';
  exibirCampo($('edicao-estilo'), nivelPaladino >= 2);
  exibirCampo($('edicao-armadura'), estilo === 'defesa' || Boolean(guerreiro||monge||mago||feit||clerigo||bardo));
  exibirCampo($('edicao-escudo'), Boolean(guerreiro||monge) || nivelPaladino>0);
  const bladesinger=mago?.subclasse==='bladesinging';
  exibirCampo($('edicao-armadura-media'),bladesinger);
  exibirCampo($('edicao-armadura-pesada'), bladesinger||Boolean(clerigo)||classe === 'barbaro' || adicionais.some(item => item.classe === 'barbaro'));
  exibirCampo($('edicao-metamagias'), maximoMeta > 0);
  $('limite-metamagias').textContent = 'Escolha até ' + maximoMeta + '.';
  exibirCampo($('edicao-duelo'), estilo === 'duelo' || Boolean(guerreiro));
  document.querySelectorAll('.escolha-truque').forEach(el => exibirCampo(el, estilo === 'abencoado'));
  const total = nivel + adicionais.filter(item => item.classe).reduce((soma, item) => soma + item.nivel, 0);
  $('nivel-total').textContent = 'Nível total ' + total + ' / 20';
  $('adicionar-classe').disabled = linhas.length >= Object.keys(classes).length - 1;
  atualizarPreviaFicha();
  atualizarMagiasEditor();
}

function atualizarEscolhasMP(monge,patrulheiro){
  const painel=$('edicao-monge-patrulheiro');
  const chave=[monge?.subclasse,monge?.nivel,patrulheiro?.subclasse,patrulheiro?.nivel].join('/');
  if(painel.dataset.chave===chave) return;
  painel.dataset.chave=chave;
  const antigas=painel.escolhas||{};
  const escolhas=painel.querySelector('select, input') ? {
    ...antigas,...Object.fromEntries([...painel.querySelectorAll('select')].map(el=>[el.dataset.mp,el.value])),
    disciplinas:painel.querySelector('[name=disciplinasMP]')?[...painel.querySelectorAll('[name=disciplinasMP]:checked')].map(el=>el.value):antigas.disciplinas,
    kensei:painel.querySelector('[name=kenseiMP]')?[...painel.querySelectorAll('[name=kenseiMP]:checked')].map(el=>el.value):antigas.kensei
  }:antigas;
  const selecionar=(id,titulo,opcoes)=>'<label class="form-field">'+titulo+'<select data-mp="'+id+'" name="mp-'+id+'">'+
    Object.entries(opcoes).map(([k,v])=>opcao(escapar(k),escapar(v),escolhas[id]===k)).join('')+'</select></label>';
  const lista=(id,titulo,limite,itens,selecionados)=>'<fieldset class="damage-log"><legend>'+titulo+'</legend><p>Escolha até '+limite+'.</p>'+
    '<div class="check-grid">'+itens.map(([k,v])=>'<label class="check-row"><input name="'+id+'" type="checkbox" value="'+
      escapar(k)+'"'+(selecionados?.includes(k)?' checked':'')+'> '+escapar(v)+'</label>').join('')+'</div></fieldset>';
  let html='';
  if(monge?.subclasse==='quatro-elementos'&&monge.nivel>=3) html+=lista('disciplinasMP','Disciplinas elementais',
    limitesDisciplinas(monge.nivel),Object.entries(alcanceElemental).filter(([id,p])=>id!=='afinidade'&&p.nivel<=monge.nivel)
      .map(([id,p])=>[id,p.nome]),escolhas.disciplinas);
  if(monge?.subclasse==='kensei'&&monge.nivel>=3) html+=lista('kenseiMP','Armas de Kensei',
    limiteKensei(monge.nivel),Object.entries(armas).filter(([,a])=>permiteKensei(a)).map(([id,a])=>[id,a.nome]),escolhas.kensei);
  if(patrulheiro?.subclasse==='hunter') html+='<div class="form-row">'+escolhasCacador.filter(([,n])=>n<=patrulheiro.nivel)
    .map(([id,,titulo,opcoes])=>selecionar(id,titulo,opcoes)).join('')+'</div>';
  if(patrulheiro?.subclasse==='mestre-das-feras'&&patrulheiro.nivel>=3) html+='<div class="form-row">'+
    selecionar('companheiro','Companheiro de Patrulheiro',tiposCompanheiro)+
    selecionar('fera','Ficha do companheiro clássico',Object.fromEntries(Object.entries(ferasBasicas).map(([id,f])=>[id,f.nome])))+'</div>';
  if(patrulheiro?.subclasse==='perseguidor-obscuro'&&patrulheiro.nivel>=7) html+=selecionar('menteFerro',
    'Mente de Ferro, se já tiver proficiência em Sabedoria',{int:'Inteligência',car:'Carisma'});
  if(patrulheiro?.subclasse==='fey-wanderer'&&patrulheiro.nivel>=3)
    html+=selecionar('glamour','Proficiência de Glamour Sobrenatural',{'Persuasão':'Persuasão','Atuação':'Atuação','Enganação':'Enganação'});
  painel.innerHTML=html;
  painel.hidden=!html;
  painel.escolhas=escolhas;
  const companheiro=painel.querySelector('[data-mp=companheiro]');
  if(companheiro) {
    const atualizar=()=>exibirCampo(painel.querySelector('[data-mp=fera]').parentElement,companheiro.value==='classico');
    companheiro.onchange=atualizar;
    atualizar();
  }
}
function fichaNova() {
  return { ...normalizar({ classe: 'paladino', nivel: 1, arma: 'adaga', ca: 10, pv: 10, pvMax: 10, pvAutomatico: true, magias: [],livrosFicha:['ldj'],
    ...Object.fromEntries(atributos.map(([id]) => [id, 10])) }), nome: '' };
}

let retratoNoEditor = '';
let selecaoRetrato = 0;
let pvReferencia;

function atualizarRetratoEditor() {
  exibirRetrato('retrato-previa', retratoNoEditor);
  $('remover-retrato').hidden = !retratoNoEditor;
}

function fichaParaSubirNivel(classe) {
  const dados = { ...ficha,
    nivel: ficha.nivel + Number(ficha.classe === classe),
    multiclasse: ficha.multiclasse.map(item => item.classe === classe ? { ...item, nivel: item.nivel + 1 } : item),
  };
  if (!dados.pvAutomatico) {
    const bonusRacial = Number(dados.raca?.id === 'anao' && dados.raca.variante === 'colinas');
    const ganho = ganhoDePV(classe, dados.con) + bonusRacial + 2 * Number(dados.pvRobusto);
    dados.pvMax = Math.min(999, dados.pvMax + ganho);
    if (dados.pv > 0) dados.pv = Math.min(dados.pvMax, dados.pv + ganho);
  }
  return dados;
}

function abrirEditor(nova = false, subirClasse = '') {
  if (!nova && !ativo) return;
  criandoFicha = nova;
  entradaEmCurso = true;
  const dados = nova ? fichaNova() : subirClasse ? fichaParaSubirNivel(subirClasse) : ficha;
  pvReferencia = { atual: dados.pv, maximo: dados.pvMax };
  selecaoRetrato++;
  retratoNoEditor = dados.retrato;
  $('arquivo-retrato').value = '';
  $('aviso-retrato').hidden = true;
  $('salvar-ficha').disabled = false;
  atualizarRetratoEditor();
  classesSalvasNoEditor=new Map(nova?[]:classesDaFicha(dados).map(item=>[item.classe,item]));
  magiasNoEditor=new Map(classesDaFicha(dados).map(item=>[item.classe,[...item.magias]]));
  escolhasDeMagiaSalvas=new Set([...dados.escolhasCB.truques,...dados.escolhasCB.maestrias,...dados.escolhasCB.segredos,
    ...dados.escolhasCombate.arcanos,...dados.escolhasCombate.maestrias,...dados.escolhasCombate.assinaturas,
    ...dados.escolhasCombate.truquesPatrulheiro,dados.escolhasCombate.itemArmazenado,dados.escolhasDBA.truqueTerra,...Object.values(dados.escolhasMF.trocas)]);
  for(const el of caixasDeLivros()) el.checked=dados.livrosFicha===null||dados.livrosFicha.includes(el.value);
  resumoDosLivros();
  racasUI.abrir(dados.raca);
  $('livros-ficha').open=false;
  $('classes').innerHTML=opcoesClasses;
  delete $('classes').dataset.opcoes;
  $('classe-edicao-magias').replaceChildren();
  $('buscar-edicao-magias').value='';
  $('buscar-outras-listas').checked=false;
  $('edicao-barbaro').replaceChildren();
  $('edicao-barbaro').escolhas = dados.escolhasBarbaro;
  const painelMP=$('edicao-monge-patrulheiro');
  painelMP.replaceChildren();
  painelMP.dataset.chave='';
  painelMP.escolhas={...dados.escolhasMP,...dados.escolhasMP.cacador};
  const painelMF=$('edicao-mago-feiticeiro');
  painelMF.replaceChildren();
  painelMF.dataset.chave='';
  painelMF.valores=Object.fromEntries(Object.entries(dados.escolhasMF).filter(([k])=>k!=='trocas')
    .map(([k,v])=>['mf-'+k,v]).concat(Object.entries(dados.escolhasMF.trocas).map(([k,v])=>['mf-troca:'+k,v])));
  painelMF.valores.calcularPVDraconico=dados.calcularPVDraconico;
  const painelDBA=$('edicao-druida-bruxo-artifice');
  painelDBA.replaceChildren();
  painelDBA.dataset.chave='';
  const painelTasha=$('edicao-opcionais-tasha');
  painelTasha.replaceChildren();
  painelTasha.dataset.chave='';
  painelTasha.escolhas=new Set(dados.opcionaisTasha.habilitadas);
  painelTasha.pericia=dados.opcionaisTasha.periciaExplorador;
  painelDBA.valores={'dba-genio':dados.escolhasDBA.genio,'dba-hex':dados.escolhasDBA.armaHex,'dba-terra':dados.escolhasDBA.truqueTerra,
    'dba-pacto':dados.escolhasDBA.pactoLaminaDBA,'dba-arma-magica':dados.escolhasDBA.armaMagica,
    'dba-sintonias':dados.escolhasDBA.sintonias,'dba-infusoes':dados.escolhasDBA.infusoes,'estilo-patrulheiro':dados.escolhasCombate.estiloPatrulheiro,
    'truque-patrulheiro-1':dados.escolhasCombate.truquesPatrulheiro[0]||'','truque-patrulheiro-2':dados.escolhasCombate.truquesPatrulheiro[1]||'',
    'artifice-item-magia':dados.escolhasCombate.itemArmazenado,'bruxo-pacto':dados.escolhasCombate.pacto,'bruxo-arma-pacto':dados.escolhasCombate.armaPacto,
    'familiar-perto':dados.escolhasCombate.familiarPerto,'portador-talisma':dados.escolhasCombate.portadorTalisma,'nomes-protegidos':dados.escolhasCombate.nomesProtegidos,
    ...Object.fromEntries(dados.escolhasDBA.itensInfundidos.conhecidas.map(id=>['infundir-'+id+'-conhecida',true])),
    ...Object.fromEntries(dados.escolhasDBA.itensInfundidos.itens.flatMap(i=>{
      const k='infundir-'+i.id;
      return [[k+'-alvo',i.alvo],[k+'-sintonizada',i.sintonizado],[k+'-peca',i.pecaArcana],[k+'-elemento',i.elemento],[k+'-nome',i.nomeItem]];
    })),
    ...Object.fromEntries(dados.escolhasCombate.invocacoes.map(id=>[id,true])),
    ...Object.fromEntries(dados.escolhasCombate.arcanos.map((id,i)=>['arcano-'+i,id])),
    ...Object.fromEntries(dados.escolhasCombate.maestrias.map((id,i)=>['maestria-'+(i+1),id])),
    ...Object.fromEntries(dados.escolhasCombate.assinaturas.map((id,i)=>['assinatura-'+i,id]))};
  const painelCB=$('edicao-clerigo-bardo'), cb=dados.escolhasCB;
  painelCB.replaceChildren();
  painelCB.dataset.chave='';
  painelCB.valores={'cb-natureza':cb.periciaNatureza,'cb-estilo':cb.estiloEspadas,
    ...Object.fromEntries(cb.conhecimento.map((p,i)=>['cb-conhecimento'+i,p])),
    ...Object.fromEntries(cb.truques.map((m,i)=>['cb-truque'+i,m])),
    ...Object.fromEntries(cb.maestrias.map(id=>['cb-maestria'+magias.find(m=>m.id===id)?.nivel,id])),
    ...Object.fromEntries(cb.segredos.map((m,i)=>['cb-segredo'+i,m]))};
  $('titulo-editar').textContent = nova ? 'Novo personagem' : subirClasse ?
    'Subir para o nível ' + classesDaFicha(dados).reduce((total, item) => total + item.nivel, 0) : 'Editar ficha';
  $('salvar-ficha').textContent = nova ? 'Criar personagem' : subirClasse ? 'Confirmar nível' : 'Salvar ficha';
  campo('nome').setCustomValidity('');
  [...formulario.elements].filter(el => el.name && Object.hasOwn(dados, el.name) && el.type !== 'checkbox').forEach(el => { el.value = dados[el.name]; });
  if (contaPrivada) {
    campo('campanha').value = nova ? '' : dados.campanha || 'sem';
    explicarCampanha();
  }
  campo('usaArmadura').checked = dados.usaArmadura;
  campo('armaduraPesada').checked = dados.armaduraPesada;
  campo('armaduraMedia').checked = dados.armaduraMedia;
  campo('usaEscudo').checked = dados.usaEscudo;
  campo('usaArmaSozinha').checked = dados.usaArmaSozinha;
  campo('pvAutomatico').checked = dados.pvAutomatico;
  campo('pvRobusto').checked = dados.pvRobusto;
  $('opcoes-metamagias').querySelectorAll('input').forEach(el => { el.checked = dados.metamagias.includes(el.value); });
  $('classes-adicionais').replaceChildren();
  dados.multiclasse.forEach(adicionarClasse);
  $('erro-multiclasse').hidden = true;
  for (let i = 0; i < 2; i++) {
    campo('truque' + (i + 1)).value = dados.truques[i] || '';
  }
  atualizarCamposClasse(dados.subclasse);
  atualizarEscolhasMarciais(classesDaFicha(dados).find(item=>item.classe==='guerreiro'),dados.escolhasMarciais);
  campo('vinculo1').value = dados.armasVinculadas[0] || '';
  campo('vinculo2').value = dados.armasVinculadas[1] || '';
  campo('estiloGuerreiro1').value = dados.estilosGuerreiro[0] || '';
  campo('estiloGuerreiro2').value = dados.estilosGuerreiro[1] || '';
  campo('manobraEstilo').value = dados.manobraEstilo;
  atualizarCamposClasse(dados.subclasse);
  dialogo.showModal();
  if (subirClasse) {
    const nivelEscolhido = subirClasse === dados.classe ? campo('nivel') :
      [...$('classes-adicionais').children].find(linha => lerClasseAdicional(linha).classe === subirClasse)?.querySelector('[data-nivel]');
    nivelEscolhido?.focus();
  }
}
$('classes').addEventListener('change', () => atualizarCamposClasse());
campo('nivel').addEventListener('input', () => atualizarCamposClasse());
$('estilos').addEventListener('change', () => atualizarCamposClasse());
for (const nome of ['estiloGuerreiro1','estiloGuerreiro2']) campo(nome).addEventListener('change',()=>atualizarCamposClasse());
$('adicionar-classe').addEventListener('click', () => {
  const linha = adicionarClasse();
  atualizarCamposClasse();
  linha.querySelector('[data-classe]').focus();
});
$('classes-adicionais').addEventListener('input', () => atualizarCamposClasse());
$('subclasse').addEventListener('change',()=>atualizarCamposClasse());
$('juramento').addEventListener('change',()=>atualizarCamposClasse());
$('classes-adicionais').addEventListener('click', ev => {
  const botao = ev.target.closest('[data-inicial],[data-remover]');
  if (!botao) return;
  const linha = botao.closest('.secondary-class');
  if (botao.hasAttribute('data-remover')) {
    linha.remove();
    atualizarCamposClasse();
    $('adicionar-classe').focus();
  } else {
    const novo = lerClasseAdicional(linha);
    preencherClasseAdicional(linha, classeInicialForm());
    campo('classe').value = novo.classe;
    campo('nivel').value = novo.nivel;
    atualizarCamposClasse(novo.subclasse);
    campo('classe').focus();
  }
});
function atualizarLivrosEditor() {
  resumoDosLivros();
  racasUI.atualizar();
  const livros=livrosNoEditor();
  for(const [classe,ids] of magiasNoEditor) {
    const salvas=classesSalvasNoEditor.get(classe)?.magias||[];
    magiasNoEditor.set(classe,ids.filter(id=>salvas.includes(id)||magias.some(m=>m.id===id&&magiaNosLivros(livros,m))));
  }
  atualizarCamposClasse();
}
$('opcoes-livros-ficha').addEventListener('change',atualizarLivrosEditor);
$('alternar-livros-ficha').addEventListener('click',()=>{
  const selecionar=livrosNoEditor()!==null;
  for(const caixa of caixasDeLivros()) caixa.checked=caixa.disabled||selecionar;
  atualizarLivrosEditor();
});
$('classe-edicao-magias').addEventListener('change',atualizarMagiasEditor);
$('buscar-edicao-magias').addEventListener('input',atualizarMagiasEditor);
$('buscar-outras-listas').addEventListener('change',atualizarMagiasEditor);
$('adicionar-edicao-magia').addEventListener('click',()=>{
  const classe=$('classe-edicao-magias').value;
  const id=$('escolher-edicao-magia').value;
  if(!classe||!id) return;
  magiasNoEditor.set(classe,[...(magiasNoEditor.get(classe)||[]),id]);
  atualizarMagiasEditor();
  $('buscar-edicao-magias').focus({preventScroll:true});
});
$('magias-selecionadas-editor').addEventListener('click',ev=>{
  const id=ev.target.closest('[data-retirar-magia]')?.dataset.retirarMagia;
  if(!id) return;
  const classe=$('classe-edicao-magias').value;
  magiasNoEditor.set(classe,(magiasNoEditor.get(classe)||[]).filter(m=>m!==id));
  atualizarMagiasEditor();
  $('buscar-edicao-magias').focus({preventScroll:true});
});
formulario.addEventListener('input', ev=>{
  $('erro-multiclasse').hidden=true;
  if (ev.target.matches('[name="pv"],[name="pvMax"]') && campo('pv').value && campo('pvMax').value &&
    campo('pv').validity.valid && campo('pvMax').validity.valid)
    pvReferencia = { atual: campo('pv').valueAsNumber, maximo: campo('pvMax').valueAsNumber };
  if(ev.target.matches('#editar-atributos input,[name="arma"],[name="bonusArma"],[name="ca"],[name="pv"],[name="pvAutomatico"],[name="pvRobusto"],[name="calcularPVDraconico"],[name="usaArmadura"],[name="usaEscudo"],[name="armaduraPesada"],[name="armaduraMedia"],[name="usaArmaSozinha"],select[name="cb-estilo"],select[name="estilo-patrulheiro"],[data-infusao] input,[data-infusao] select'))
    atualizarPreviaFicha();
});
for (const id of ['raca-editor', 'variante-raca-editor']) $(id).addEventListener('change', atualizarPreviaFicha);

$('arquivo-retrato').addEventListener('change', async ev => {
  const arquivo = ev.target.files[0];
  if (!arquivo) return;
  const atual = ++selecaoRetrato;
  $('aviso-retrato').hidden = true;
  $('salvar-ficha').disabled = true;
  try {
    const retrato = await prepararRetrato(arquivo);
    if (atual !== selecaoRetrato) return;
    retratoNoEditor = retrato;
    atualizarRetratoEditor();
  } catch (erro) {
    if (atual === selecaoRetrato) {
      $('aviso-retrato').textContent = erro.message;
      $('aviso-retrato').hidden = false;
    }
  } finally {
    if (atual === selecaoRetrato) {
      $('arquivo-retrato').value = '';
      $('salvar-ficha').disabled = false;
    }
  }
});
$('remover-retrato').addEventListener('click', () => {
  selecaoRetrato++;
  retratoNoEditor = '';
  $('arquivo-retrato').value = '';
  $('aviso-retrato').hidden = true;
  $('salvar-ficha').disabled = false;
  atualizarRetratoEditor();
});

const dialogoNivel = $('dialogo-nivel');
const classeDoNivel = $('classe-subir-nivel');
$('subir-nivel').addEventListener('click', () => {
  if (!ativo || $('subir-nivel').disabled) return;
  const composicao = classesDaFicha(ficha);
  if (composicao.length === 1) return abrirEditor(false, composicao[0].classe);
  classeDoNivel.innerHTML = composicao.map(item => opcao(item.classe,
    escapar(classes[item.classe].nome) + ' · nível ' + item.nivel + ' → ' + (item.nivel + 1))).join('');
  dialogoNivel.showModal();
});
$('cancelar-subir-nivel').addEventListener('click', () => dialogoNivel.close());
$('form-subir-nivel').addEventListener('submit', ev => {
  ev.preventDefault();
  const classe = classeDoNivel.value;
  const composicao = classesDaFicha(ficha);
  if (!ativo || !composicao.some(item => item.classe === classe) ||
    composicao.reduce((total, item) => total + item.nivel, 0) >= 20) return;
  dialogoNivel.close();
  abrirEditor(false, classe);
});

$('editar').addEventListener('click', () => abrirEditor());
$('avatar').addEventListener('click', () => abrirEditor());
function criarPersonagem(dados) {
  const id = crypto.randomUUID();
  registros.set(id, { id, ficha: dados, revisao: null });
  abrirPersonagem(id);
  salvar();
}

if (!convidado && !leituraMestre) montarArquivos({
  $, contaPrivada, fichaAtual: () => registros.get(ativo)?.ficha, rotuloClasses, criar: criarPersonagem,
});

$('novo-personagem').addEventListener('click', () => abrirEditor(true));
['fechar', 'cancelar'].forEach(id => $(id).addEventListener('click', () => dialogo.close()));
dialogo.addEventListener('close', () => { entradaEmCurso = false; selecaoRetrato++; });
formulario.addEventListener('submit', ev => {
  ev.preventDefault();
  if ($('salvar-ficha').disabled) return;
  const novos = Object.fromEntries(new FormData(formulario));
  if (!novos.nome.trim()) {
    campo('nome').setCustomValidity('Informe o nome do personagem.');
    campo('nome').reportValidity();
    return;
  }
  const anterior = criandoFicha ? fichaNova() : ficha;
  const composicao = [classeInicialForm(), ...[...$('classes-adicionais').children].map(lerClasseAdicional)];
  const conhecidas = new FormData(formulario).getAll('metamagias');
  const maximoMeta = limiteMetamagias(composicao.find(item => item.classe === 'feiticeiro')?.nivel || 0);
  const gue = composicao.find(item=>item.classe==='guerreiro');
  const [grupoMarc,maxMarc] = Object.entries(limitesMarciais(gue?.subclasse,gue?.nivel || 0))[0] || [];
  const marciais = new FormData(formulario).getAll('escolhaMarcial');
  const dadosMP=new FormData(formulario);
  const monge=composicao.find(item=>item.classe==='monge');
  const disciplinasMP=dadosMP.getAll('disciplinasMP'), kenseiMP=dadosMP.getAll('kenseiMP');
  const estilosComGuerreiro = [novos.estiloGuerreiro1,novos.estiloGuerreiro2,novos.estilo].filter(Boolean);
  const erro = validarMulticlasse(composicao, novos) || (conhecidas.length > maximoMeta ? 'Escolha até ' + maximoMeta + ' Metamagias.' : '') ||
    (monge?.subclasse==='quatro-elementos'&&disciplinasMP.length>limitesDisciplinas(monge.nivel)?'O limite de disciplinas elementais foi excedido.':'') ||
    (monge?.subclasse==='kensei'&&kenseiMP.length>limiteKensei(monge.nivel)?'O limite de armas de Kensei foi excedido.':'') ||
    (monge?.subclasse==='kensei'&&kenseiMP.length>=2&&
      (kenseiMP.every(id=>armas[id].distancia)||kenseiMP.every(id=>!armas[id].distancia))?
      'Escolha pelo menos uma arma de Kensei corpo a corpo e uma à distância.':'') ||
    (grupoMarc && marciais.length>maxMarc ? 'Escolha até '+maxMarc+' em '+rotulosMarciais[grupoMarc].toLowerCase()+'.' : '') ||
    (new Set(estilosComGuerreiro).size!==estilosComGuerreiro.length ? 'Escolha estilos de luta diferentes.' : '');
  if (erro) {
    $('erro-multiclasse').textContent = erro;
    $('erro-multiclasse').hidden = false;
    $('erro-multiclasse').scrollIntoView({ block: 'nearest' });
    return;
  }
  const anteriores = new Map(classesDaFicha(anterior).map(item => [item.classe, item]));
  for (const item of composicao) item.magias = magiasNoEditor.get(item.classe) || [];
  const [principal, ...multiclasse] = composicao;
  const antigasRegras = calcular(anterior);
  const continuaConjuracao = composicao.some(item => antigasRegras.porClasse[item.classe]?.maxCirculo && item.classe !== 'bruxo');
  const temBruxo = composicao.some(item => item.classe === 'bruxo');
  const fimPaladino = !composicao.some(item => item.classe === 'paladino' && item.subclasse === anteriores.get('paladino')?.subclasse);
  const recursos = composicao.some(item => anteriores.has(item.classe)) ? { ...anterior.recursos } : {};
  if (fimPaladino) {
    recursos.armaSagrada = '';
    recursos.nimbus = false;
    const ids = ['armaSagrada','nimbus','votoInimizade','emissarioPaz','atletaInigualavel','vontadeVigilante','conquistadorInvencivel'];
    recursos.subclasses = {usos:{...recursos.subclasses?.usos},efeitos:Object.fromEntries(
      Object.entries(recursos.subclasses?.efeitos || {}).filter(([id])=>!ids.includes(id)))};
    delete recursos.subclasses.usos.conquistador;
  }
  if (gue?.subclasse !== anteriores.get('guerreiro')?.subclasse && recursos.subclasses) {
    const ids = ['espirito','manifestarEco','gigante','finta','marcaInabalavel','runa-gelo','runa-colina','runa-tempestade'];
    const gastosGuerreiro = new Set(['espirito','forcaAntesMorte','superioridade','tecnicaSuperior','disparo','encarnacao',
      'martir','recuperarEco','punir','protetora','psi','recuperarPsi','movimentoPsi','saltoPsi','baluarteForca',
      'telecinesePsi','gigante','escudoRunico']);
    recursos.subclasses = {usos:Object.fromEntries(Object.entries(recursos.subclasses.usos).filter(([id])=>
      !gastosGuerreiro.has(id) && !id.startsWith('runa-'))),
      efeitos:Object.fromEntries(Object.entries(recursos.subclasses.efeitos).filter(([id])=>!ids.includes(id) &&
        !['mistico:','cavaleiro:','fogo:'].some(prefixo=>id.startsWith(prefixo))))};
  }
  if (!composicao.some(item => item.classe === 'paladino')) Object.assign(recursos, { imposicao: 0, sentido: 0 });
  if (!composicao.some(item => ['paladino','clerigo'].includes(item.classe))) recursos.canal = 0;
  if (!composicao.some(item => item.classe === 'artifice' && item.subclasse === 'alquimista')) recursos.reagentes = 0;
  const usosPacto = antigasRegras.somentePacto ? anterior.gastos.reduce((soma, uso) => soma + uso, 0) : anterior.pactoGasto;
  let gastos = continuaConjuracao ? anterior.gastos : [];
  if (temBruxo && !multiclasse.length) gastos = classes.bruxo.progressao[principal.nivel - 1].slots.map(
    (quantidade, i, slots) => i === slots.length - 1 ? Math.min(quantidade, usosPacto) : 0);
  const infusoesSolicitadas=lerInfusoes(novos);
  const editada = normalizar({
    ...anterior, ...novos, ...principal, raca:racasUI.ler(), retrato:retratoNoEditor, pvAutomatico:campo('pvAutomatico').checked,
    pvRobusto:campo('pvRobusto').checked, multiclasse,livrosFicha:livrosNoEditor(),recursos,gastos,pactoGasto: temBruxo && multiclasse.length ? usosPacto : 0,
    opcionaisTasha:{habilitadas:new FormData(formulario).getAll('opcionalTasha'),periciaExplorador:novos['pericia-explorador-tasha']},
    usaArmadura: campo('usaArmadura').checked,
    usaEscudo:campo('usaEscudo').checked,
    armaduraPesada: campo('armaduraPesada').checked,
    armaduraMedia: campo('armaduraMedia').checked,
    escolhasCombate:{arcanos:Array.from({length:4},(_,i)=>novos['arcano-'+i]||''),
      maestrias:[novos['maestria-1']||'',novos['maestria-2']||''],assinaturas:[novos['assinatura-0'],novos['assinatura-1']].filter(Boolean),
      estiloPatrulheiro:novos['estilo-patrulheiro']||'',truquesPatrulheiro:[novos['truque-patrulheiro-1'],novos['truque-patrulheiro-2']].filter(Boolean),pacto:novos['bruxo-pacto']||'',armaPacto:novos['bruxo-arma-pacto']||'',
      familiarPerto:Object.hasOwn(novos,'familiar-perto'),portadorTalisma:Object.hasOwn(novos,'portador-talisma'),nomesProtegidos:novos['nomes-protegidos']||'',
      invocacoes: [...formulario.querySelectorAll('[name=invocacao-bruxo]:checked:not(:disabled)')].map(el=>el.value),itemArmazenado:novos['artifice-item-magia']||''},
    escolhasDBA:{genio:novos['dba-genio']||anterior.escolhasDBA.genio,armaHex:novos['dba-hex']||'',
      truqueTerra:novos['dba-terra']||'',pactoLaminaDBA:Object.hasOwn(novos,'dba-pacto'),armaMagica:Object.hasOwn(novos,'dba-arma-magica'),
      sintonias:novos['dba-sintonias'],infusoes:novos['dba-infusoes'],itensInfundidos:infusoesSolicitadas},
    escolhasCB:{
      conhecimento:[novos['cb-conhecimento0'],novos['cb-conhecimento1']].filter(Boolean),
      periciaNatureza:novos['cb-natureza']||anterior.escolhasCB.periciaNatureza,
      truques:[novos['cb-truque0'],novos['cb-truque1']].filter(Boolean),
      maestrias:[6,7,8,9].map(n=>novos['cb-maestria'+n]).filter(Boolean),
      segredos:Array.from({length:8},(_,i)=>novos['cb-segredo'+i]).filter(Boolean),
      estiloEspadas:novos['cb-estilo']||anterior.escolhasCB.estiloEspadas
    },
    calcularPVDraconico:Object.hasOwn(novos,'calcularPVDraconico'),
    escolhasMF:{...anterior.escolhasMF,...Object.fromEntries(['ancestral','afinidade','fase','armaLamina']
      .filter(k=>Object.hasOwn(novos,'mf-'+k)).map(k=>[k,novos['mf-'+k]])),
      trocas:{...anterior.escolhasMF.trocas,...Object.fromEntries(Object.entries(novos)
        .filter(([k])=>k.startsWith('mf-troca:')).map(([k,v])=>[k.slice(9),v]))}},
    metamagias: conhecidas,
    escolhasMarciais:grupoMarc ? {[grupoMarc]:marciais} : {},
    escolhasMP:{...anterior.escolhasMP,disciplinas:disciplinasMP,kensei:kenseiMP,
      ...Object.fromEntries(['companheiro','fera','menteFerro','glamour'].filter(k=>Object.hasOwn(novos,'mp-'+k)).map(k=>[k,novos['mp-'+k]])),
      cacador:{...anterior.escolhasMP.cacador,...Object.fromEntries(escolhasCacador.filter(([k])=>Object.hasOwn(novos,'mp-'+k))
        .map(([k])=>[k,novos['mp-'+k]]))}},
    escolhasBarbaro:{...anterior.escolhasBarbaro,...Object.fromEntries(escolhasBarbaro.filter(([id])=>
      Object.hasOwn(novos,'barbaro-'+id)).map(([id])=>[id,novos['barbaro-'+id]]))},
    armasVinculadas:[novos.vinculo1,novos.vinculo2].filter(Boolean),
    estilosGuerreiro:[novos.estiloGuerreiro1,novos.estiloGuerreiro2].filter(Boolean),
    manobraEstilo:novos.manobraEstilo,
    usaArmaSozinha: campo('usaArmaSozinha').checked,
    truques: campo('truque1').disabled ? anterior.truques : [novos.truque1, novos.truque2]
  });
  const infusoesValidas=editada.escolhasDBA.itensInfundidos;
  if(infusoesValidas.conhecidas.length!==infusoesSolicitadas.conhecidas.length||infusoesValidas.itens.length!==infusoesSolicitadas.itens.length){
    const aviso=$('erro-multiclasse');
    aviso.textContent='Revise o limite de infusões, o tipo do item e onde foi aplicado. Cada item elegível recebe uma única infusão.';
    aviso.hidden=false;
    aviso.scrollIntoView({block:'nearest'});
    return;
  }
  if (new TextEncoder().encode(corpoFicha(registros.get(ativo)?.revisao ?? null, JSON.stringify(editada))).length > limiteEnvioFicha) {
    const aviso = $('erro-multiclasse');
    aviso.textContent = 'A ficha ultrapassou o limite de salvamento. Reduza o retrato ou o conteúdo da ficha.';
    aviso.hidden = false;
    aviso.scrollIntoView({ block: 'nearest' });
    return;
  }
  dialogo.close();
  if (criandoFicha) return criarPersonagem(editada);
  ficha = editada;
  limparSimulacao();
  renderizar();
  salvar();
});

const refiltrarMagias = () => { limiteExibicao = 30; renderMagias(); };
$('buscar').addEventListener('input', refiltrarMagias);
['so-preparadas','origem-magias','classe-magias','circulo-filtro','livro-magias','subclasse-catalogo-magias'].forEach(id => $(id).addEventListener('change', refiltrarMagias));
$('classe-catalogo-magias').addEventListener('change',()=>{renderFiltroSubclassesMagias();refiltrarMagias();});
$('mais-magias').addEventListener('click', () => { limiteExibicao += 30; renderMagias(); });
$('edicao-classes').addEventListener('change', listarClassesCompendio);
$('classe-compendio').addEventListener('change', renderCompendio);
$('lista-magias').addEventListener('click', ev => {
  const botao = ev.target.closest('[data-magia]');
  if (!botao) return;
  const id = botao.dataset.magia;
  const origem = $('classe-magias').value || ficha.classe;
  const item = origem === ficha.classe ? ficha : ficha.multiclasse.find(item => item.classe === origem);
  if (!item) return;
  const desmarcar = estaPreparada(ficha, calcular(ficha), id, origem);
  if(!desmarcar&&!magiaNosLivros(ficha.livrosFicha,magias.find(m=>m.id===id))) return;
  item.magias = item.magias.filter(m => m !== id);
  if (!desmarcar) item.magias.push(id);
  turno = null;
  mensagem = '';
  salvar();
  renderizar();
  $('lista-magias').querySelector('[data-magia="' + id + '"]')?.focus({ preventScroll: true });
});
function salvarRecursos() {
  turno = null;
  mensagem = '';
  salvar();
  renderizar();
}

$('slots').addEventListener('click', ev => {
  const tipo = ev.target.closest('[data-descanso]')?.dataset.descanso;
  if (!['longo','curto'].includes(tipo)||ficha.falhasMorte>=3) return;
  ficha = descansar(ficha, tipo === 'longo');
  salvarRecursos();
});

$('ficha').addEventListener('click', ev => {
  const botao = ev.target.closest('[data-recurso]');
  if (!botao || botao.disabled) return;
  if (ficha.falhasMorte>=3 && botao.dataset.recurso.startsWith('descanso')) return;
  switch (botao.dataset.recurso) {
    case 'descansoCurto': ficha = descansar(ficha, false); break;
    case 'descansoLongo': ficha = descansar(ficha, true); break;
    case 'canal': ficha.recursos.canal++; break;
    case 'fimSagrada': ficha = encerrarEfeitoDeSubclasse(ficha,'armaSagrada'); break;
    case 'sentido': ficha.recursos.sentido++; break;
    case 'nimbus': ficha.recursos.nimbus = true; break;
    case 'imposicao': {
      const entrada = $('gasto-imposicao');
      if (!entrada.reportValidity() || !entrada.value) return;
      ficha.recursos.imposicao += Number(entrada.value);
      break;
    }
    default: return;
  }
  salvarRecursos();
});

$('acao').addEventListener('change', () => { mensagem = ''; renderResultado(); });
$('acao-bonus').addEventListener('change', () => { mensagem = ''; renderResultado(); });
$('ver-resultado-turno').addEventListener('click', () => {
  const resultado = $('resultado');
  resultado.focus({ preventScroll: true });
  resultado.scrollIntoView({ block: 'start' });
});
$('acao-velocidade').innerHTML = Object.entries(acoesDeVelocidade).map(([id,nome])=>opcao(id,nome)).join('');
$('acao-velocidade').addEventListener('change',renderVelocidade);
$('arma-velocidade').addEventListener('change',renderVelocidade);
$('invocacao-ativa').addEventListener('change',renderInvocacoes);
$('ataque-invocacao').addEventListener('change',renderInvocacoes);
$('magia-invocacao-anterior').addEventListener('change',renderInvocacaoAnterior);
$('circulo-invocacao-anterior').addEventListener('change',renderInvocacaoAnterior);
$('acao-reacao').addEventListener('change', () => { mensagem = ''; renderResultado(); });
$('reacao-custo').addEventListener('change', renderReacao);
$('reacao-mesmo-turno').addEventListener('change', renderReacao);
$('escolher-efeito-ativo').addEventListener('change', renderDanoAtivo);
$('circulo').addEventListener('change', renderAcao);
$('bonus-custo').addEventListener('change', renderBonus);
$('bonus-alvo').addEventListener('change', renderBonus);
$('alvo-magico').addEventListener('change', renderAcao);
for (const [tipo,render] of [['acao',renderAcao],['bonus',renderBonus],['reacao',renderReacao]]) {
  $('metamagia-' + tipo).addEventListener('change', ev => {
    if (ev.target.hasAttribute('data-meta') || ev.target.hasAttribute('data-meta-combo')) render();
  });
}
$('ativar-surto').addEventListener('click', () => {
  try {
    turno = ativarSurto(ficha,turno);
    mensagem = '';
    $('aviso-turno').textContent = 'Surto de Ação ativado.';
  } catch (erro) { mensagem = erro.message; }
  renderResultado();
  if (podeUsarSurto()) $('acao').focus();
});
$('amanhecer-infusoes').addEventListener('click',()=>{
  const resultado=registrarAmanhecer(ficha);
  ficha=resultado.ficha;
  salvar();
  renderizar();
  const alteracoes=resultado.recargas.map(r=>r.nome+' +'+r.volta);
  if(resultado.intervencao!==null) alteracoes.push(resultado.intervencao?'Intervenção Divina · '+resultado.intervencao+' dia(s) restantes':'Intervenção Divina · voltou a ficar disponível');
  $('aviso-turno').textContent=alteracoes.length?alteracoes.join(' · '):'As cargas já estão completas.';
});
$('nova-iniciativa').addEventListener('click',()=>{
  if (turno && !turno.aplicado) return;
  try {
    ficha = novaIniciativa(ficha);
    salvarRecursos();
    $('aviso-turno').textContent = 'Recurso recuperado ao rolar iniciativa.';
  } catch (erro) { mensagem = erro.message; renderResultado(); }
});
$('efeitos-subclasses').addEventListener('click',ev=>{
  const id = ev.target.closest('[data-encerrar-sub]')?.dataset.encerrarSub;
  if (!id || turno && !turno.aplicado) return;
  ficha = encerrarEfeitoDeSubclasse(ficha,id);
  salvar();
  renderizar();
});
$('acao-livre').addEventListener('change',renderEfeitosDeSubclasse);
$('subclasse-livre').addEventListener('submit',ev=>{
  ev.preventDefault();
  try {
    const uso = rolarEfeitoDeSubclasse(ficha,turno,{id:$('acao-livre').value,...lerPoder('livre')});
    adicionarDano(...uso.linhas);
  } catch (erro) { mensagem = erro.message; renderResultado(); }
});
const escolhasDeAtaqueDeClasse = () => ({
  furtivo:$('usar-furtivo').checked,
  aliadoFurtivo:$('aliado-furtivo').checked,
  usarForca:!$('campo-atacar-forca').hidden && $('atacar-forca').checked
});
let momentoSaude = 0;
$('simular').addEventListener('submit', ev => {
  ev.preventDefault();
  if (turno?.aplicado || turno?.acao && !podeUsarSurto() || $('botao-acao').disabled) return;
  try {
    mensagem = '';
    const { id: acao, origem } = escolhaSimulador($('acao').value);
    const noSurto = Boolean(podeUsarSurto());
    const rolado = rolarTurno(ficha, {
      acao, origem, ca: limite($('alvo-ca').value, 1, 40, 16), modo: $('modo').value,
      bencao: $('bencao').checked, circulo: $('circulo').value, turno,
      alvo: acao.startsWith('pocao:') ? $('alvo-pocao').value : $('alvo-magico').value,
      pontos: $('pontos-imposicao').value,
      alvos: $('repelir-alvos').value, resistenciaAlvo: $('repelir-sab').value,ndMortos:$('repelir-nd').disabled?'':$('repelir-nd').value,
      umAtaquePorVez:true, nomeAlvo:$('nome-alvo-arma').value, segundoAlvo:$('nome-alvo-secundario').value,
      perto:!$('campo-alvo-perto').hidden && $('alvo-perto').checked,
      zephyr:!$('campo-usar-zephyr').hidden && $('usar-zephyr').checked, moveu:$('alvo-moveu').checked,
      modFor:$('vinhas-for').value, alvoGrande:$('vinhas-grande').checked,
      invocacao:lerInvocacao($('campos-invocar')),
      defesas:lerDefesas($('defesas-acao')),
      noSurto, ...escolhasDeAtaqueDeClasse(), ...lerMetamagia('acao'),
      ...lerBuff($('buff-acao')),
      ...lerDano($('dano-acao')), ...lerSubCampos($('marciais-acao')), ...lerPoder('acao')
    });
    rolado.momentoSaude = ++momentoSaude;
    const bonus = turno?.bonus;
    const reacao = turno?.reacao;
    if (noSurto) turno.acaoSurto = rolado;
    else turno = { ...turno,...rolado, bonus, reacao,
      bonusAntesDaAcao:Boolean(bonus), reacaoAntesDaAcao:Boolean(reacao), velocidadeAntesDaAcao:Boolean(turno?.velocidade) };
    $('aviso-turno').textContent = noSurto ? 'Ação de Surto usada.' : 'Ação usada: ' + usoDaAcao() + '.';
  } catch (erro) { mensagem = erro.message; }
  renderResultado();
  if (!$('simular-golpe').hidden && !$('botao-golpe').disabled) $('botao-golpe').focus();
  else ($('proximo-ataque') || $('aplicar'))?.focus();
});

$('registrar-movimento').addEventListener('click',()=>{
  try { turno=registrarMovimentoDoTurno(ficha,turno); mensagem=''; }
  catch(erro){ mensagem=erro.message; }
  renderResultado();
});
for(const campo of ['surpresa-turno','surpresa-incapacitado']) $(campo).addEventListener('change',()=>{
  turno??={linhas:[],gasto:0,cura:false};
  turno.surpresa=$('surpresa-turno').checked;
  turno.incapacitadoNaSurpresa=turno.surpresa&&$('surpresa-incapacitado').checked;
  if(!turno.surpresa&&!turno.danos?.length&&!turno.recebidos?.length&&!turno.ultimoTeste&&!turno.moveuPersonagem) turno=null;
  if(estadoSurpresa(ficha,turno).podeFuria) $('acao-bonus').value='furia';
  renderResultado();
});

$('simular-bonus').addEventListener('submit', ev => {
  ev.preventDefault();
  if (usoDoBonus() || turno?.aplicado || $('botao-bonus').disabled) return;
  const { id, origem } = escolhaSimulador($('acao-bonus').value);
  try {
    mensagem = '';
    const bonus = rolarBonus(ficha, { bonus: id, origem, turno, circulo: $('bonus-custo').value, alvo: $('bonus-alvo').value,
      bencao: $('bencao').checked, defesas:lerDefesas($('defesas-bonus')),
      ca:limite($('ca-arma-bonus').value,1,40,16), modo:$('modo-arma-bonus').value, nomeAlvo:$('nome-arma-bonus').value,
      invocacao:lerInvocacao($('campos-invocar-bonus')), ...escolhasDeAtaqueDeClasse(), ...lerMetamagia('bonus'),
      ...lerBuff($('buff-bonus')), ...lerDano($('dano-bonus')), ...lerSubCampos($('marciais-bonus')), ...lerPoder('bonus') });
    bonus.momentoSaude = ++momentoSaude;
    if (bonus.cedeuAtaque) turno = cederAtaqueDaAcao(ficha,turno,{
      ca:limite($('alvo-ca').value,1,40,16),modo:$('modo').value,nomeAlvo:$('nome-alvo-arma').value
    });
    turno ??= { linhas: [], gasto: 0, cura: false };
    turno.bonus = bonus;
    turno.bonusOrdem = proximaOrdem();
    turno.bonusNoSurto = Boolean(turno.acaoSurto);
    turno.bonusDepoisDe = acaoEmAndamento().linhas.length;
    $('aviso-turno').textContent = 'Ação bônus usada: ' + usoDoBonus() + '.';
  } catch (erro) { mensagem = erro.message; }
  renderResultado();
  ($('proximo-ataque') || $('remover-bonus') || $('aplicar'))?.focus();
});

$('simular-golpe').addEventListener('submit', ev => {
  ev.preventDefault();
  if (!favoravelAoGolpe() || turno?.aplicado) return;
  try {
    mensagem = '';
    const custo = $('golpe-custo').value;
    if (!opcoesGolpeDivino(ficha, calcular(ficha), turno).includes(custo)) throw Error('Custo indisponível neste turno.');
    const alvo=acertosParaGolpe().find(item=>item.id===$('ataque-golpe').value);
    if (!alvo) return;
    const golpe = rolarGolpeDivino(ficha,alvo.linha,custo,$('alvo-sobrenatural').checked);
    (turno.golpes ??= []).push({...golpe,indice:alvo.indice,economia:alvo.economia,
      velocidade:Boolean(alvo.velocidade),surto:Boolean(alvo.surto)});
    $('aviso-turno').textContent = 'Golpe Divino aplicado · ' + alvo.linha.nome + '.';
  } catch (erro) { mensagem = erro.message; }
  renderResultado();
  ($('proximo-ataque') || $('aplicar'))?.focus();
});

$('simular-reacao').addEventListener('submit', ev => {
  ev.preventDefault();
  try {
    const {id,origem} = escolhaSimulador($('acao-reacao').value);
    const reacao = rolarReacao(ficha, { reacao:id, origem, turno, circulo:$('reacao-custo').value,
      noMesmoTurno:$('reacao-mesmo-turno').checked, ...escolhasDeAtaqueDeClasse(), ...lerMetamagia('reacao'),
      ...lerBuff($('buff-reacao')), ...lerDano($('dano-reacao')), ...lerSubCampos($('marciais-reacao')), ...lerPoder('reacao') });
    reacao.momentoSaude = ++momentoSaude;
    turno ??= { linhas:[], gasto:0, cura:false };
    turno.reacao = reacao;
    turno.reacaoOrdem = proximaOrdem();
    turno.reacaoNoSurto = Boolean(turno.acaoSurto);
    turno.reacaoDepoisDe = acaoEmAndamento().linhas.length;
    mensagem = '';
    $('aviso-turno').textContent = 'Reação usada · ' + nomeDaOpcao(reacao.id);
  } catch (erro) { mensagem = erro.message; }
  renderResultado();
});

function proximaOrdem() {
  return 1 + Math.max(turno?.bonusOrdem || 0,turno?.reacaoOrdem || 0,turno?.velocidadeOrdem || 0);
}

$('receber-velocidade').addEventListener('click',()=>{
  if (turno) return;
  ficha = receberVelocidade(ficha);
  salvar();
  renderizar();
  $('acao-velocidade').focus();
});

$('simular-velocidade').addEventListener('submit',ev=>{
  ev.preventDefault();
  try {
    const velocidade=rolarVelocidade(ficha,turno,{
      id:$('acao-velocidade').value, nomeAlvo:$('nome-alvo-velocidade').value,
      ca:limite($('ca-velocidade').value,1,40,16), modo:$('modo-velocidade').value,
      sombria:$('arma-velocidade').value==='sombria', bencao:$('bencao').checked,
      defesas:lerDefesas($('defesas-acao')), furtivo:$('furtivo-velocidade').checked,
      aliadoFurtivo:$('aliado-velocidade').checked, usarForca:!$('campo-forca-velocidade').hidden && $('forca-velocidade').checked,
      ...lerSubCampos($('marciais-velocidade'))
    });
    turno ??= {linhas:[],gasto:0,cura:false};
    turno.velocidade=velocidade;
    turno.velocidadeOrdem=proximaOrdem();
    turno.velocidadeNoSurto = Boolean(turno.acaoSurto);
    turno.velocidadeDepoisDe=acaoEmAndamento().linhas.length;
    mensagem='';
    $('aviso-turno').textContent='Ação de Velocidade usada · ' + acoesDeVelocidade[velocidade.id];
  } catch (erro) { mensagem=erro.message; }
  renderResultado();
});

$('form-invocacao-anterior').addEventListener('submit',ev=>{
  ev.preventDefault();
  if (turno) return;
  try {
    const {id,origem}=escolhaSimulador($('magia-invocacao-anterior').value);
    ficha=registrarInvocacaoAnterior(ficha,id,origem,$('circulo-invocacao-anterior').value,lerInvocacao($('campos-invocacao-anterior')));
    mensagem='';
    $('aviso-turno').textContent='Invocação registrada.';
    $('painel-invocacao-anterior').open=false;
    salvar();
    renderizar();
  } catch (erro) { mensagem=erro.message; renderResultado(); }
});

$('simular-invocacao').addEventListener('submit',ev=>{
  ev.preventDefault();
  try {
    const resultado=rolarAtaqueInvocado(ficha,turno,{
      invocacaoId:$('invocacao-ativa').value,acaoId:$('ataque-invocacao').value,
      quantidade:$('qtd-invocacao-ataca').value,
      matilha:!$('campo-matilha').hidden&&$('invocacao-matilha').checked,
      defesaNaoMagica:!$('campo-defesa-invocacao-nao-magica').hidden&&$('invocacao-defesa-nao-magica').checked,
      ordemMantida:!$('campo-ordem-invocacao').hidden&&$('invocacao-ordem').checked,
      modSecundario:$('invocacao-mod-secundario').value,defesaSecundario:$('invocacao-defesa-secundario').value,
      ...lerDano($('alvos-invocacao'))
    });
    turno ??= {linhas:[],gasto:0,cura:false};
    const lote = (turno.loteInvocacao || 0)+1;
    turno.loteInvocacao=lote;
    if (resultado.trocaFamiliar) {
      if (!turno.acao) {
        const acao=rolarTurno(ficha,{acao:'arma',ca:limite($('alvo-ca').value,1,40,16),modo:$('modo').value,
          iniciarSemAtaque:true,turno});
        turno={...turno,...acao,bonusAntesDaAcao:Boolean(turno.bonus),reacaoAntesDaAcao:Boolean(turno.reacao),
          velocidadeAntesDaAcao:Boolean(turno.velocidade)};
      }
      turno.linhas.push({nome:'Ataque cedido ao familiar',estado:'Pacto da Corrente',valor:0,
        detalhe:'A reação do familiar resolve esse ataque.',loteInvocacao:lote});
    }
    adicionarDano(...resultado.linhas.map(linha=>({...linha,loteInvocacao:lote})));
  } catch (erro) { mensagem=erro.message; renderResultado(); }
});

$('rolar-efeito-ativo').addEventListener('submit', ev => {
  ev.preventDefault();
  try {
    const {linhas} = rolarDanoAtivo(ficha, turno, $('escolher-efeito-ativo').value,
      {...lerDano($('dados-dano-ativo')),...lerSubCampos($('opcoes-efeito-cb'))});
    adicionarDano(...linhas);
  } catch (erro) { mensagem = erro.message; renderResultado(); }
});

function limparSimulacao() {
  turno = null;
  mensagem = '';
  $('acao').value = 'arma';
  $('acao-bonus').value = '';
  $('acao-reacao').value = '';
  $('acao-velocidade').value = 'atacar';
  $('nome-alvo-velocidade').value = '';
  $('invocacao-ordem').checked = $('invocacao-matilha').checked = false;
  $('ca-velocidade').value = '16';
  $('modo-velocidade').value = 'normal';
  $('reacao-mesmo-turno').checked = false;
  $('aviso-turno').textContent = 'Ação e ação bônus disponíveis.';
  $('alvo-ca').value = $('alvo-ca').defaultValue;
  $('modo').selectedIndex = 0;
  $('bencao').checked = false;
  $('alvo-perto').checked = $('alvo-moveu').checked = $('usar-zephyr').checked = false;
  $('vinhas-for').value = 0;
  $('vinhas-grande').checked = false;
  $('nome-alvo-arma').value = $('nome-alvo-secundario').value = '';
  $('bonus-alvo').selectedIndex = 0;
  $('alvo-magico').selectedIndex = 0;
  $('alvo-sobrenatural').checked = false;
  $('atacar-forca').checked = $('aliado-furtivo').checked = $('sofreu-dano-furia').checked = $('atacou-hostil-furia').checked = false;
  $('usar-furtivo').checked = true;
  $('em-combate').checked = false;
  $('surpresa-turno').checked=$('surpresa-incapacitado').checked=false;
  $('resultado-teste-pessoal').textContent = '';
  $('furtivo-velocidade').checked = true;
  $('forca-velocidade').checked = $('aliado-velocidade').checked = false;
  $('nome-arma-bonus').value = '';
  $('modo-arma-bonus').value = 'normal';
  $('ca-arma-bonus').value = '16';
  for (const tipo of ['acao','bonus','reacao']) $('metamagia-' + tipo).dataset.chave = '';
  for (const tipo of ['acao','bonus','reacao','livre']) $('poder-'+tipo).dataset.chave = '';
  for (const tipo of ['acao','bonus','reacao','velocidade']) $('marciais-'+tipo).replaceChildren();
}

function reiniciarTurno() {
  const avancou = Boolean(turno?.aplicado);
  const extra = avancou && turno.reacao?.turnoExtra && ficha.recursos.subclasses.efeitos.turnoAntesMorte;
  const reflexos = avancou && ficha.recursos.subclasses.efeitos.reflexosLadrao;
  if (reflexos) ficha = encerrarEfeitoDeSubclasse(ficha,'reflexosLadrao');
  if (avancou && !extra && !reflexos) ficha = avancarEfeitos(ficha);
  limparSimulacao();
  if (avancou) { salvar(); renderizar(); }
  else renderResultado();
  $('acao').focus();
}

for (const id of ['efeitos-ficha','efeitos-turno']) {
  $(id).addEventListener('click', ev => {
    const botao = ev.target.closest('button');
    if (!botao || botao.disabled) return;
    if (botao.hasAttribute('data-avancar') && !turno) ficha = avancarEfeitos(ficha);
    else if (botao.dataset.encerrar && (!turno || turno.aplicado)) ficha = encerrarEfeito(ficha, botao.dataset.encerrar);
    else return;
    mensagem = '';
    salvar();
    renderizar();
  });
}

$('efeitos-turno').addEventListener('submit', ev => {
  if (!['dano-efeito','dano-queimadura','configurar-dano-buff'].includes(ev.target.id)) return;
  ev.preventDefault();
  if (turno?.aplicado) return;
  const dados = new FormData(ev.target);
  if (ev.target.id === 'configurar-dano-buff') {
    const id = String(dados.get('magia'));
    try {
      const preparo = configurarDanoDeBuff(ficha, turno, id, { ...Object.fromEntries(dados), umaVez:dados.has('umaVez') });
      if (turno) (turno.preparos ??= {})[id] = preparo;
      else {
        ficha = normalizar({ ...ficha, recursos:{ ...ficha.recursos,
          ...efeitosDoTurno(ficha, {preparos:{[id]:preparo}}) } });
        salvar();
      }
      mensagem = '';
      $('aviso-turno').textContent = 'Dano adicional configurado.';
      renderizar();
    } catch (erro) { mensagem = erro.message; renderResultado(); }
    return;
  }
  if (ev.target.id === 'dano-queimadura') {
    try {
      const linha = rolarQueimadura(ficha, turno, Object.fromEntries(dados));
      adicionarDano(linha);
    } catch (erro) { mensagem = erro.message; renderResultado(); }
    return;
  }
  const id = dados.get('magia');
  const magia = magias.find(item => item.id === id);
  if (!magia || !efeitosDoTurno(ficha, turno).efeitos.some(efeito => efeito.id === id)) return;
  adicionarDano({ nome: String(dados.get('alvo')).trim() || 'Alvo', valor: Number(dados.get('dano')),
    detalhe: magia.nome + ' · Dano resolvido na mesa.', dano: true });
});

$('dano-extra').addEventListener('submit', ev => {
  ev.preventDefault();
  if (turno?.aplicado) return;
  const dados = new FormData(ev.target);
  adicionarDano({ nome: String(dados.get('alvo')).trim() || 'Alvo', valor: Number(dados.get('dano')),
    detalhe: String(dados.get('fonte')).trim() + ' · Dano resolvido na mesa.', dano: true });
  ev.target.reset();
});
const camposReceberAtaque=$('dano-recebido').elements.namedItem('rolarAtaque');
const outroAlvoRecebido=$('dano-recebido').elements.namedItem('alvoAliadoAtaque');
function atualizarDanoRecebido(){
  $('campos-ataque-recebido').hidden=!camposReceberAtaque.checked;
  $('nome-alvo-recebido').hidden=!outroAlvoRecebido.checked;
  $('ca-alvo-recebido').hidden=!outroAlvoRecebido.checked;
  $('distancia-alvo-recebido').hidden=!outroAlvoRecebido.checked;
}
camposReceberAtaque.addEventListener('change',atualizarDanoRecebido);
outroAlvoRecebido.addEventListener('change',atualizarDanoRecebido);
$('dano-recebido').addEventListener('submit',ev=>{
  ev.preventDefault();
  try {
    const dados = new FormData(ev.target);
    const linha = calcularDanoRecebido(ficha,turno,{...Object.fromEntries(dados),sentinela:dados.has('sentinela'),
      criticoRecebido:dados.has('criticoRecebido'),fontePacifica:dados.has('fontePacifica'),deAtaque:dados.has('deAtaque'),
      dominioMorte:dados.has('dominioMorte'),evasaoMP:dados.has('evasaoMP'),passouEvasaoMP:dados.has('passouEvasaoMP'),
      forcaSepultura:dados.has('forcaSepultura'),incapacitadoDBA:dados.has('incapacitadoDBA'),rolarAtaque:dados.has('rolarAtaque'),
      pertoCanhao:dados.has('pertoCanhao'),alvoAliadoAtaque:dados.has('alvoAliadoAtaque'),vejoAgressor:dados.has('vejoAgressor'),
      personagemIncapacitado:dados.has('personagemIncapacitado'),
      usarDomProtetor:dados.has('usarDomProtetor'),ignoraInvisivel:dados.has('ignoraInvisivel'),usarFuriaImplacavel:dados.has('usarFuriaImplacavel')});
    turno ??= {linhas:[],gasto:0,cura:false};
    (turno.recebidos ??= []).push({...linha,momentoSaude:++momentoSaude});
    mensagem = '';
    ev.target.reset();
    atualizarDanoRecebido();
  } catch (erro) { mensagem = erro.message; }
  renderResultado();
});
$('testes-pessoais').addEventListener('submit',ev=>{
  ev.preventDefault();
  const dados = new FormData(ev.target);
  try {
    const resultado = rolarTestePessoal(ficha,turno,{...Object.fromEntries(dados),proficiente:dados.has('proficiente'),
      especialista:dados.has('especialista'),ferramenta:dados.has('ferramenta'),magia:dados.has('magia')});
    if (!turno?.aplicado && (resultado.cd||resultado.falhou||resultado.consumiuElegancia||resultado.custoFeiticariaMF||resultado.gastosSubclasse?.length||resultado.efeitosDeClasse?.length)) {
      turno ??= {linhas:[],gasto:0,cura:false};
      turno.ultimoTeste = resultado;
      if(resultado.perdeuConcentracaoCB){
        if(turno.reacao?.salvouConcentracao){turno.reacao.salvouConcentracao=false;turno.falhasConcentracao=0;}
        turno.perdeuConcentracaoCB=true;
        turno.falhasConcentracao=(turno.falhasConcentracao||0)+1;
      }
      if (resultado.consumiuElegancia||resultado.custoFeiticariaMF||resultado.gastosSubclasse?.length||resultado.efeitosDeClasse?.length) (turno.danos ??= []).push({...resultado,valor:0});
      renderResultado();
    }
    $('resultado-teste-pessoal').textContent = resultado.estado+' · '+resultado.detalhe;
  } catch (erro) { $('resultado-teste-pessoal').textContent = erro.message; }
});

function adicionarDano(...linhas) {
  turno ??= { linhas: [], gasto: 0, cura: false };
  (turno.danos ??= []).push(...linhas.map(linha=>({...linha,momentoSaude:++momentoSaude})));
  mensagem = '';
  renderResultado();
  ($('proximo-ataque') || $('aplicar'))?.focus();
}

$('resultado').addEventListener('click', ev => {
  const botao = ev.target.closest('button');
  if (!botao) return;
  if (botao.id === 'reiniciar-turno') { reiniciarTurno(); return; }
  if (botao.id==='avancar-tumba'&&!turno&&ficha.recursos.subclasses.efeitos.tumbaLevistus){
    ficha=avancarEfeitos(ficha);
    salvar();
    renderizar();
    return;
  }
  if (turno?.aplicado) return;
  if (botao.dataset.removerGolpe!==undefined) {
    turno.golpes.splice(Number(botao.dataset.removerGolpe),1);
    renderResultado();
    return;
  }
  if (botao.dataset.removerRecebido!==undefined) {
    turno.recebidos.splice(Number(botao.dataset.removerRecebido),1);
    if (!turno.acao && !turno.bonus && !turno.reacao && !turno.velocidade && !turno.surtoAtivado &&
        !turno.danos?.length && !turno.recebidos.length && !turno.surpresa && !turno.moveuPersonagem) turno = null;
    renderResultado();
    return;
  }
  if (botao.dataset.removerDano !== undefined) {
    const indice=Number(botao.dataset.removerDano);
    const lote=turno.danos[indice]?.loteInvocacao;
    if (lote) {
      turno.danos=turno.danos.filter(linha=>linha.loteInvocacao!==lote);
      turno.linhas=turno.linhas.filter(linha=>linha.loteInvocacao!==lote);
    } else turno.danos.splice(indice, 1);
    if (!turno.acao && !turno.bonus && !turno.reacao && !turno.velocidade && !turno.surtoAtivado &&
        !turno.danos.length && !turno.recebidos?.length && !turno.surpresa && !turno.moveuPersonagem) turno = null;
    renderResultado();
    return;
  }
  let focar = '';
  mensagem = '';
  try {
    switch (botao.id) {
      case 'teste-morte': {
        const teste = rolarTesteMorte(ficha,turno);
        turno ??= {linhas:[],gasto:0,cura:false};
        turno.testeMorte = {...teste,momentoSaude:++momentoSaude};
        focar='aplicar';
        break;
      }
      case 'proximo-ataque': {
        const acao = acaoEmAndamento();
        if (!temAtaquePendente(acao) || !$('proxima-ca').reportValidity()) return;
        acao.ataqueConfig.nomeAlvo = $('proximo-alvo').value;
        acao.ataqueConfig.ca = limite($('proxima-ca').value, 1, 40, 16);
        acao.ataqueConfig.aliadoFurtivo = $('proximo-aliado-furtivo')?.checked ?? acao.ataqueConfig.aliadoFurtivo;
        const linha = adicionarAtaqueDaAcao(ficha, turno, {
          noSurto:acao === turno.acaoSurto, zephyr:Boolean($('proximo-zephyr')?.checked), defesas:lerDefesas($('defesas-acao')),
          ...lerSubCampos($('marciais-proximo'))
        });
        linha.momentoSaude = ++momentoSaude;
        $('aviso-turno').textContent = 'Ataque ' + acao.linhas.length + ' rolado.';
        focar = favoravelAoGolpe() ? 'botao-golpe' : '';
        break;
      }
      case 'remover-bonus':
        if (!podeRemoverBonus()) return;
        if (turno.acao || turno.reacao || turno.velocidade || turno.surtoAtivado || turno.surpresa || turno.moveuPersonagem || turno.danos?.length || turno.recebidos?.length) {
          turno.bonus = null;
        } else turno = null;
        $('aviso-turno').textContent = 'Ação bônus disponível.';
        focar = 'acao-bonus';
        break;
      case 'aplicar':
        if (temAtaquePendente(acaoEmAndamento()) && !estadoVelocidade(ficha,turno).letargia) return;
        turno ??= {linhas:[],gasto:0,cura:false};
        ficha = aplicarTurno(ficha, {...turno, sofreuDano:$('sofreu-dano-furia').checked ||
          turno.recebidos?.some(l=>l.valor>0&&!l.danoContraOutra&&!l.ataque?.aliado) || turno.reacao?.danoRecebido>0, atacouHostil:$('atacou-hostil-furia').checked,
          emCombate:$('em-combate').checked});
        turno.aplicado = true;
        $('aviso-turno').textContent = turno.pocao || turno.acaoSurto?.pocao ?
          'Turno confirmado. Estoque atualizado. PV na ficha: ' + ficha.pv + ' / ' + ficha.pvMax + '.' :
          'Turno confirmado.';
        salvar();
        renderizar();
        $('reiniciar-turno')?.focus();
        return;
      default: return;
    }
  } catch (erro) { mensagem = erro.message; }
  renderResultado();
  ($(focar) || $('proximo-ataque') || $('aplicar'))?.focus();
});
function mostrarFichaDoMestre() {
  const leitura = JSON.parse(leituraMestre.content.textContent);
  ficha = normalizar(leitura.ficha);
  document.body.dataset.tela = 'ficha';
  document.querySelector('.brand').href = '/mesa#inicio';
  const voltar = leitura.campanhaAdmin ? 'Campanhas' : 'Área do Mestre';
  document.title = ficha.nome + ' · ' + voltar;
  const link = '/mestre' + (leitura.campanhaAdmin ? '?campanha=' + encodeURIComponent(leitura.campanhaAdmin) : '');
  document.querySelector('.nav').innerHTML = '<a href="' + link + '">‹ ' + voltar + '</a><a href="/mesa#inicio">Meus personagens</a>';
  $('inicio').hidden = true;
  $('avatar').hidden = true;
  $('heroi').hidden = false;
  $('conteudo-personagem').hidden = false;
  $('ficha').hidden = false;
  renderFicha();
  renderEfeitos();
  document.querySelectorAll('.heroi-acoes, #ficha .resource-actions, #ficha button, #ficha [data-go]').forEach(el => el.remove());
  $('salvamento').textContent = 'Somente leitura · Jogador ' + leitura.usuario;
  const atualizar = document.createElement('a');
  atualizar.className = 'button subtle';
  atualizar.href = location.href;
  atualizar.textContent = 'Atualizar ficha';
  $('salvamento').after(atualizar);

  $('inventario-mestre').hidden = false;
  $('mochila-mestre').append($('titulo-itens-inventario').closest('section'));
}

function renderMagiasFicha(regras) {
  let total = 0;
  let fixas = 0;
  const grupos = regras.classesAtivas.map(({ id, classe, sempre }) => {
    const preparadas = catalogoPersonagem(ficha, regras, id)
      .filter(magia => estaPreparada(ficha, regras, magia.id, id));
    if (!preparadas.length) return '';
    total += preparadas.length;
    const linhas = preparadas.map(magia => {
      const fixa = sempre.has(magia.id);
      if (fixa) fixas++;
      const resumo = [magia.tempoDetalhe || magia.tempo, magia.alcance, magia.duracao].filter(Boolean).join(' · ');
      return '<details><summary><span class="circulo-ficha">' + (magia.nivel ? magia.nivel + 'º círculo' : 'Truque') +
        '</span> ' + escapar(magia.nome) + (fixa ? ' <small>✦ ' + (magia.nivel ? 'Sempre preparada' : 'Truque fixo') + '</small>' : '') +
        '</summary><p>' + escapar(resumo) + '</p><p>' + escapar(magia.descricao || magia.efeito || '') + '</p></details>';
    });
    return '<h4>' + escapar(classe.nome) + '</h4><div class="reference-list">' + linhas.join('') + '</div>';
  }).join('');
  $('total-magias-ficha').textContent = total ? total + (total === 1 ? ' magia' : ' magias') +
    (fixas ? ' · ' + fixas + (fixas === 1 ? ' fixa' : ' fixas') : '') : 'Nenhuma magia equipada';
  $('magias-ficha').innerHTML = grupos;
  $('detalhe-magias-ficha').hidden = !total && Boolean(leituraMestre);
}

if (contaPrivada || convidado) {
  window.addEventListener('pageshow', evento => { if (evento.persisted) location.reload(); });
}
if (contaPrivada) {
  window.addEventListener('beforeunload', evento => {
    if ([...registros.values()].some(registro => registro.pendente)) evento.preventDefault();
  });
}
if (leituraMestre) {
  mostrarFichaDoMestre();
} else {
  navegar();
  renderizar();
  listarClassesCompendio();
  atualizarStatus();
  if (!convidado) {
    window.addEventListener('focus', abrirNuvem);
    window.addEventListener('online', abrirNuvem);
    void abrirNuvem();
  }
}

