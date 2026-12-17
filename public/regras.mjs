import { estilos, juramentos, progressaoPaladino, truquesClerigo } from './paladino-2014.mjs';
import { normalizarDiario } from './diario.mjs';
import { normalizarRaca } from './racas-2014.mjs';
import { campanhas } from './campanhas.mjs';
import { normalizarRetrato } from './retrato.mjs';
import { armaAlternativa, baseArma, bonusArmaFicha, chaveArma, equipamentoDefensivo, itemEmpunhado,
  normalizarInventario, perfilArma, pocoes2014 } from './inventario.mjs';
import { magiasSrd2014 } from './compendio-srd.mjs';
import { aliasMagias2024, classesSrd2014 } from './classes-2014.mjs';
import { classeArtifice, nomesMagiasArtifice, referenciasMagiasArtifice } from './artifice-2014.mjs';
import { magiasLivros } from './referencias-oficiais.mjs';
import { nomesDeReferencia, resumosDosLivros } from './descricoes-magias.mjs';
import { ajustarDefesa, eventosDeDano, maximoDoPerfil, modeloDanoMagia, nomesResistencia, perfilDeEvento, rolarDanoMagia, tiposDoPerfil } from './dano-magias.mjs';
import { alvoIgual, bonusFixoDeArma, danoDosBuffs, dadosBuff, flageloAfeta, modeloBuff, modeloDoEfeito, modeloPersonalizado, nomeAlvo, nomeOriginal, regrasBuffAtivo, tiposBuff } from './dano-buffs.mjs';
import { acoesDaInvocacao, criarInvocacao, danoDaInvocacao, fichaDaInvocacao, modeloInvocacao } from './invocacoes-2014.mjs';
import { subclassesDaClasse } from './subclasses-2014.mjs';
import { livroPermitido, normalizarLivrosFicha } from './livros-ficha-2014.mjs';
import { acessosMagias2014 } from './acessos-magias-2014.mjs';
import { elementosTransmutaveis, metamagias, metamagiasPara, notaDaMetamagia } from './metamagia-2014.mjs';
import { arsenalMarcial, disparosArcanos, escolhasMarciais, estilosDeGuerreiro, limitesMarciais, manobras, manobrasConhecidas } from './marciais-2014.mjs';
import { alterarEfeitoMarcial, efeitoMarcial, estadoDeSubclasse, marcaAnjoTestado, marcaBaluarte, marcaDeCavaleiro,
  marcaDeFogo, marcaDoAnjo, marcaMistica, poderesDeSubclasse, recursosDeSubclasse } from './habilidades-subclasses.mjs';
import { armasDeSubclasse, avisoPoderBr, duracoesBarbaroLadino, efeitosDuranteFuria, elementosGigante,
  normalizarEscolhasBarbaro, poderesAoIniciarFuria, resolverPoderBr } from './barbaro-ladino-2014.mjs';
import { armaDeMonge, avisoPoderMP, camposAtaqueMP, dadoMarcial2014, efeitosAtaqueMP, efeitoMP, fichaCompanheiroMP, gastarKi,
  magiasPatrulheiroMP, normalizarEscolhasMP, opcoesAtaqueMP, prepararArmaMP, resolverPoderMP } from './monge-patrulheiro-2014.mjs';
import { avisoPoderMF, custosOrigemMF, escolasDaFase, faseAtual, focosMF, idsPortento, lerSurtoPoder, magiasDaOrigemMF,
  normalizarEscolhasMF, resolverPoderMF, rolarPortentos, usoLunar } from './mago-feiticeiro-2014.mjs';
import { avisoPoderCB, colegiosAtaqueExtra, conjuracaoPotenteCB, curaMagiaCB, dominiosArmasMarciais, efeitoCB, focosCB,
  golpeDivinoCB, ladosInspiracao, magiasExtrasCB, marcaCB, normalizarEscolhasCB, perfilResistenciaCB, resolverPoderCB } from './clerigo-bardo-2014.mjs';

import { avisoDBA,dadosAtivosDBA,descansoDBA,genioDBA,focosDBA,resolverDBA,sugestaoGenioDBA } from './druida-bruxo-artifice-2014.mjs';

import { invocacoesCombate,invocacaoElegivel,limiteInvocacoes,marcaCombate,meiaCoberturaCanhao,pactosCombate,reflexoDoPensamento,rolagemDoAgressor } from './combate-subclasses-2014.mjs';

import { aplicarFichaFera,fichaMagiasFera,formasMetamorfoseFera,magiasPropriasDeToque,rolarDanoFera,testarFera,tiposCompartilhados } from './magias-companheiros-2014.mjs';
import { ataqueContraCriatura, condicoesDaCriatura, efeitoDeCondicao, falhaAutomaticaDaCriatura, identificarCondicao,
  encerrarControleDeMagia, encerrarControlePorDano, modoConformeCondicoes, perfilControleMagia, rotulosCondicoes } from './condicoes-combate-2014.mjs';
import { chaveConscienciaPrimal,criaturasConsciencia,magiasPrimalNoNivel,normalizarOpcionais,poderDivinoMaximo,temOpcional,usouKiNaAcao } from './opcionais-tasha-2014.mjs';
import { chaveInfusao,fichaHomunculo,infusoesEquipadas,normalizarInfusoes,recarregarInfusoes } from './infusoes-artifice-2014.mjs';
import { maldicaoDoAlvo } from './dano-buffs.mjs';
import { alvosAmaldicoados,marcaCarceri,resolverInvocacao } from './invocacoes-bruxo-2014.mjs';

const focosDeClasse=[...focosMF,...focosCB,...focosDBA,'olharFantasmal','inimigoMarcadoTasha'];
const recursosArcanos=['arcanoSexto','arcanoSetimo','arcanoOitavo','arcanoNono'];
const recursosAssinaturas=['assinaturaPrimeira','assinaturaSegunda'];
const nomesDoLivro=(ficha,regras)=>ficha.escolhasCombate.nomesProtegidos.split(/[,;\n]/).map(nomeAlvo).filter(Boolean).slice(0,regras.prof);
const magiaArmazenavel=id=>magias.find(m=>m.id===id&&m.classes.includes('artifice')&&[1,2].includes(m.nivel)&&tipoDeConjuracao(m)==='acao');

export const estilosPatrulheiro={arquearia:'Arquearia',defesa:'Defesa',duelo:'Duelo',duasArmas:'Combate com Duas Armas',
  arremessoEstilo:'Combate com Armas de Arremesso',lutaCega:'Luta às Cegas',guerreiroDruidico:'Guerreiro Druídico'};

export const atributos = [
  ['for', 'Força', 'FOR'], ['des', 'Destreza', 'DES'], ['con', 'Constituição', 'CON'],
  ['int', 'Inteligência', 'INT'], ['sab', 'Sabedoria', 'SAB'], ['car', 'Carisma', 'CAR']
];

const idVelocidade = 'srd14-haste';
export const acoesDeVelocidade = {
  atacar:'Atacar uma vez com arma', disparar:'Disparada', desengajar:'Desengajar',
  esconder:'Esconder-se', objeto:'Usar um Objeto'
};

const velocidadePessoal = recursos => recursos.efeitos?.some(efeito => efeito.id === idVelocidade &&
  (efeito.externo || recursos.concentracao === idVelocidade && recursos.alvoPessoal));

export const armas = {
  desarmado: {nome:'Ataque desarmado',dado:0,tipo:'contundente',atributo:'for',desarmado:true},
  longa: { nome: 'Espada longa', dado: 8, tipo: 'cortante', atributo: 'for', marcial: true, categoria: 'longswords' },
  longa2: { nome: 'Espada longa (duas mãos)', dado: 10, tipo: 'cortante', atributo: 'for', marcial: true, duasMaos: true, base: 'longa' },
  grande: { nome: 'Espadão', dado: 6, dados: 2, tipo: 'cortante', atributo: 'for', marcial: true, pesada:true, duasMaos: true, categoria: 'greatswords' },
  curta: { nome: 'Espada curta', dado: 6, tipo: 'perfurante', finesse: true, marcial: true, leve: true, categoria: 'shortswords' },
  cimitarra: { nome:'Cimitarra', dado:6, tipo:'cortante', finesse:true, marcial:true, leve:true, categoria:'scimitars' },
  adaga: { nome: 'Adaga', dado: 4, tipo: 'perfurante', finesse: true, leve: true, categoria: 'daggers', arremesso:true },
  machadinha: {nome:'Machadinha',dado:6,tipo:'cortante',atributo:'for',categoria:'handaxes',leve:true,arremesso:true},
  azagaia: {nome:'Azagaia',dado:6,tipo:'perfurante',atributo:'for',categoria:'javelins',arremesso:true},
  marteloLeve: {nome:'Martelo leve',dado:4,tipo:'contundente',atributo:'for',categoria:'light-hammers',leve:true,arremesso:true},
  lanca: {nome:'Lança',dado:6,tipo:'perfurante',atributo:'for',categoria:'spears',arremesso:true},
  tridente: {nome:'Tridente',dado:6,tipo:'perfurante',atributo:'for',categoria:'tridents',marcial:true,arremesso:true},
  dardo: {nome:'Dardo',dado:4,tipo:'perfurante',atributo:'for',finesse:true,categoria:'darts',distancia:true,arremesso:true},
  clava: { nome: 'Clava', dado: 4, tipo: 'contundente', atributo: 'for', categoria: 'clubs' },
  bordao: { nome: 'Bordão', dado: 6, tipo: 'contundente', atributo: 'for', categoria: 'quarterstaffs' },
  arcoCurto: { nome: 'Arco curto', dado: 6, tipo: 'perfurante', atributo: 'des', categoria: 'shortbows', distancia: true, duasMaos: true },
  bestaLeve:{nome:'Besta leve',dado:8,tipo:'perfurante',atributo:'des',categoria:'crossbows-light',distancia:true,duasMaos:true,recarga:true},
  bestaPesada:{nome:'Besta pesada',dado:10,tipo:'perfurante',atributo:'des',categoria:'crossbows-heavy',distancia:true,duasMaos:true,marcial:true,pesada:true,recarga:true},
  bestaMao:{nome:'Besta de mão',dado:6,tipo:'perfurante',atributo:'des',categoria:'crossbows-hand',distancia:true,marcial:true,leve:true,recarga:true},
  arcoLongo: { nome: 'Arco longo', dado: 8, tipo: 'perfurante', atributo: 'des', categoria: 'longbows', distancia: true, duasMaos: true, marcial: true }
};

export const classes = Object.fromEntries(Object.entries({ ...classesSrd2014, artifice:classeArtifice }).map(([id, classe]) => {
  const subclasses = subclassesDaClasse(id,classe.subclasses);
  for (const [chave,sub] of Object.entries(subclasses)) {
    const recursos = id === 'paladino' ? juramentos[chave]?.habilidades : id === 'guerreiro' ? arsenalMarcial[chave] : null;
    if (recursos) subclasses[chave] = {...sub,recursos};
  }
  return [id, {...classe,subclasses}];
}));
const conjuradorTerco = [0,0,1,2,2,2,3,3,3,4,4,4,5,5,5,6,6,6,7,7];
export const limiteMetamagias = nivel => nivel >= 17 ? 4 : nivel >= 10 ? 3 : nivel >= 3 ? 2 : 0;
const extra = {
  barbaro: [[5, 2]], guerreiro: [[5, 2], [11, 3], [20, 4]], monge: [[5, 2]],
  paladino: [[5, 2]], patrulheiro: [[5, 2]]
};
const requisitosMulticlasse = {
  artifice: [['int']], barbaro: [['for']], bardo: [['car']], bruxo: [['car']],
  clerigo: [['sab']], druida: [['sab']], feiticeiro: [['car']], guerreiro: [['for', 'des']],
  ladino: [['des']], mago: [['int']], monge: [['des'], ['sab']],
  paladino: [['for'], ['car']], patrulheiro: [['des'], ['sab']]
};

export const demo = {
  nome: 'Aldren Valecobre', classe: 'paladino', nivel: 9, arma: 'longa', bonusArma: 0,
  for: 18, des: 10, con: 14, int: 10, sab: 12, car: 16,
  ca: 18, pvMax: 76, pv: 76, magias: ['bencao', 'curar', 'auxilio', 'revivificar'], gastos: [],
  juramento: 'devocao', estilo: '', usaArmadura: true, truques: []
};

const magiasSimulador = [
  { id:'bencao', original:'Bless', efeito:'Aliados abençoados somam 1d4 a ataques e resistências durante a concentração.' },
  { id:'curar', original:'Cure Wounds', efeito:'Recupera 1d8 + seu modificador de conjuração em PV. Some 1d8 por círculo acima do primeiro.', simulavel:true },
  { id:'srd14-healing-word', original:'Healing Word', efeito:'Recupera 1d4 + seu modificador de conjuração em PV. Some 1d4 por círculo acima do primeiro.', simulavel:true },
  { id:'auxilio', nome:'Auxílio', original:'Aid', efeito:'Aumenta os PV atuais e máximos de até três criaturas por 8 horas.' },
  { id:'revivificar', original:'Revivify' },
  { id:'fogo', original:'Fire Bolt', simulavel:true },
  { id:'misseis', nome:'Mísseis Mágicos', original:'Magic Missile', simulavel:true },
  { id:'escudo', original:'Shield' },
  { id:'bola', original:'Fireball' },
  { id:'escudoFe', original:'Shield of Faith' },
  { id:'favorDivino', nome:'Favor Divino', original:'Divine Favor', efeito:'Seus ataques com arma causam 1d4 radiante adicional enquanto você mantiver a concentração, por até 1 minuto.' }
];

const magiasDoLivro = [
  ['hex', 'Maldição', 'Hex', 'bruxo', 1, 'Amaldiçoa um alvo. Seus acertos contra ele causam dano necrótico extra, e ele recebe desvantagem em testes do atributo escolhido.'],
  ['searing-smite', 'Destruição Lancinante', 'Searing Smite', 'paladino', 1, 'O próximo acerto com arma corpo a corpo causa 1d6 extra de fogo, mais 1d6 por círculo acima do primeiro. O fogo pode continuar queimando o alvo.'],
  ['thunderous-smite', 'Golpe Trovejante', 'Thunderous Smite', 'paladino', 1, 'O próximo acerto com arma corpo a corpo causa dano trovejante extra e pode empurrar e derrubar o alvo.'],
  ['wrathful-smite', 'Golpe Colérico', 'Wrathful Smite', 'paladino', 1, 'O próximo acerto com arma corpo a corpo causa dano psíquico extra e pode amedrontar o alvo.'],
  ['blinding-smite', 'Golpe Cegante', 'Blinding Smite', 'paladino', 3, 'O próximo acerto com arma corpo a corpo causa dano radiante extra e pode cegar o alvo.'],
  ['staggering-smite', 'Golpe Atordoante', 'Staggering Smite', 'paladino', 4, 'O próximo acerto com arma corpo a corpo causa dano psíquico extra e pode prejudicar ataques, testes e reações do alvo.'],
  ['banishing-smite', 'Golpe Banidor', 'Banishing Smite', 'paladino', 5, 'O próximo acerto com arma causa dano de força extra e pode banir o alvo.']
].map(([slug,nome,original,classe,nivel,efeito]) => ({
  id:'dnd14-' + slug, nome, original, classes:[classe], nivel, efeito, tempo:'Ação bônus',
  alcance:classe === 'paladino' ? 'Pessoal' : '27 metros', concentracao:true, fonte:'Livro do Jogador (2014)',
  ...(slug === 'searing-smite' ? { nomesAlternativos:['Golpe Ardente'] } : {})
}));

const indiceMagia = nome => nome.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().replace(/[^a-z0-9]/g, '');
const nomesArtifice = new Set([...nomesMagiasArtifice].map(indiceMagia));
const porNome = new Map(magiasSimulador.map(magia => [indiceMagia(magia.original), magia]));
const nomesSRD = new Set(magiasSrd2014.map(magia => indiceMagia(magia.original)));
const magiasBase = magiasSrd2014.map(aberta => {
  const nome = indiceMagia(aberta.original);
  const classesMagia = nomesArtifice.has(nome) ? [...aberta.classes, 'artifice'] : aberta.classes;
  return { ...aberta, ...porNome.get(nome), classes: classesMagia };
}).concat([...referenciasMagiasArtifice,...magiasDoLivro].filter(magia => !nomesSRD.has(indiceMagia(magia.original))));
const catalogoPorNome = new Map();
for (const magia of magiasBase) {
  catalogoPorNome.set(indiceMagia(magia.original), magia);
  catalogoPorNome.set(indiceMagia(magia.nome), magia);
}
const refPorId = new Map(magiasLivros.map(magia => [magia.id, magia]));
const magiasDosSuplementos = [];
for (const [id, original, tempo, concentracao, descricao] of resumosDosLivros) {
  const ref = refPorId.get('livro-' + id);
  if (!ref) throw Error('Referência de magia não encontrada: ' + id);
  const chave = indiceMagia(original);
  const atual = catalogoPorNome.get(chave);
  const slug = original.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, '-');
  const magia = atual || {
    id: 'dnd14-' + slug, original, nome: ref.nome, nivel: ref.nivel, classes: [],
    escola: ref.escola, fonte: ref.fonte, livro: ref.livro, pagina: ref.pagina, paginaIndice: ref.paginaIndice
  };
  magia.descricao ||= descricao;
  magia.tempo ||= tempo;
  magia.concentracao ??= concentracao;
  if(original==='Beast Sense') Object.assign(magia,{duracao:'Até 1 hora',alcance:'Toque',componentes:'S',ritual:true});
  if (!atual) magiasDosSuplementos.push(magia);
  catalogoPorNome.set(chave, magia);
  catalogoPorNome.set(indiceMagia(ref.nome), magia);
}

export const magias = [...magiasBase, ...magiasDosSuplementos];
for(const magia of magias) {
  const acesso=acessosMagias2014[magia.id];
  if(acesso) magia.classes=acesso[0];
}
export const listasOpcionaisDaMagia = magia => acessosMagias2014[magia.id]?.[1]||[];
const idsDeReferencia = new Map();
const titulosCorrigidos = {
  'livro-ldj-16':'Antipatia/Simpatia', 'livro-ldj-31':'Aumentar/Reduzir', 'livro-ldj-55':'Cegueira/Surdez'
};
export const magiasPorLivro = magiasLivros.map(ref => {
  const nomeConhecido = nomesDeReferencia[ref.id] || ref.nome;
  const magia = catalogoPorNome.get(indiceMagia(nomeConhecido));
  if (!magia) throw Error('Descrição de magia não encontrada: ' + ref.id);
  const nome = titulosCorrigidos[ref.id] || ref.nome;
  const nomesAlternativos = magia.nomesAlternativos ??= [];
  if (!nomesAlternativos.includes(nome)) nomesAlternativos.push(nome);
  if (magia.livro === 'elemental' && ref.livro === 'xanathar') magia.nome = nome;
  idsDeReferencia.set(ref.id, magia.id);
  return { ...magia, nome, livro: ref.livro,
    pagina: ref.pagina, paginaIndice: ref.paginaIndice, fonte: ref.fonte };
});
const fontesDeMagias = new Map();
for(const magia of [...magias,...magiasPorLivro]) {
  if(!magia.livro) continue;
  if(!fontesDeMagias.has(magia.id)) fontesDeMagias.set(magia.id,new Set());
  fontesDeMagias.get(magia.id).add(magia.livro);
}
export const livrosDaMagia = magia => [...(fontesDeMagias.get(magia.id)||['ldj'])];
export const magiaNosLivros = (livros,magia) => livroPermitido(livros,livrosDaMagia(magia));
const idsPorNome = new Map(magias.map(magia => [indiceMagia(magia.original), magia.id]));
const aliasesAntigos = {
  ordem:'Command', heroismo:'Heroism', protecao:'Protection from Evil and Good', montaria:'Find Steed',
  zonaVerdade:'Zone of Truth', esperanca:'Beacon of Hope', dissipar:'Dispel Magic', movimento:'Freedom of Movement',
  guardiao:'Guardian of Faith', comunhao:'Commune', colunaChamas:'Flame Strike', 'art-chicote-espinhos':'Thorn Whip',
  'art-trovao':'Thunderclap', 'art-corda':'Rope Trick', 'art-arma-elemental':'Elemental Weapon', 'art-construto':'Summon Construct',
  ...Object.fromEntries(truquesClerigo.map(magia=>[magia.id,magia.original]))
};
const idsLegados = new Map(magiasSrd2014.map(magia => [magia.id, idsPorNome.get(indiceMagia(magia.original))]));
const restauracaoMenor = idsPorNome.get('lesserrestoration');
const lacaioNecromante = (mago,magia,origem) => (mago?.subclasseId||mago?.subclasse)==='necromancia'&&mago.nivel>=6&&
  origem==='mago'&&magia.escola==='Necromancia'&&['Animate Dead','Create Undead','Danse Macabre','Summon Undead'].includes(magia.original);

export const modificador = valor => Math.floor((valor - 10) / 2);
export function ganhoDePV(classe, constituicao, primeiroNivel = false) {
  const dado = classes[classe].dado;
  return Math.max(1, (primeiroNivel ? dado : Math.floor(dado / 2) + 1) + modificador(constituicao));
}
export const sinal = valor => valor >= 0 ? '+' + valor : '−' + Math.abs(valor);
const inteiro = (valor, minimo, maximo, fallback) => {
  const numero = Number(valor);
  return valor === '' || valor == null || !Number.isFinite(numero)
    ? fallback : Math.max(minimo, Math.min(maximo, Math.trunc(numero)));
};
export const limite = inteiro;

function escolhasValidas(valores, validar, maximo = 2) {
  return Array.isArray(valores) ? [...new Set(valores)].filter(validar).slice(0, maximo) : [];
}

function normalizarMagias(lista = []) {
  if (!Array.isArray(lista)) return [];
  return [...new Set(lista.filter(id=>typeof id === 'string' && /^[\w-]{1,75}$/.test(id)).map(id => {
    const original = aliasesAntigos[id] || aliasMagias2024[id];
    return (original && idsPorNome.get(indiceMagia(original))) || idsLegados.get(id) || idsDeReferencia.get(id) || id;
  }))];
}

export function classesDaFicha(ficha) {
  return [{ classe: ficha.classe, nivel: ficha.nivel, subclasse: ficha.subclasse, magias: ficha.magias }, ...(ficha.multiclasse || [])];
}

export function validarMulticlasse(composicao, valores) {
  if (composicao.length < 2) return '';
  if (new Set(composicao.map(item => item.classe)).size !== composicao.length) return 'Escolha uma classe diferente em cada linha.';
  if (composicao.reduce((soma, item) => soma + Number(item.nivel), 0) > 20) return 'A soma dos níveis deve ser 20 ou menos.';
  const faltam = composicao.flatMap(({ classe }) => {
    const grupos = requisitosMulticlasse[classe].filter(grupo => !grupo.some(id => Number(valores[id]) >= 13));
    if (!grupos.length) return [];
    const rotulos = grupos.map(grupo => grupo.map(id => atributos.find(([chave]) => chave === id)[1]).join(' ou '));
    return [classes[classe].nome + ' pede 13 em ' + rotulos.join(' e ')];
  });
  return faltam.length ? faltam.join('. ') + '.' : '';
}

export function normalizar(dados = {}) {
  const classe = Object.hasOwn(classes, dados.classe) ? dados.classe : demo.classe;
  const arma = Object.hasOwn(armas, dados.arma) ? dados.arma : demo.arma;
  const inventario = normalizarInventario(dados.inventario, armas);
  const armaAtual = chaveArma({ arma, inventario });
  const entradaSubclasse = dados.subclasse ?? (classe === 'paladino' ? dados.juramento : '');
  const subclasse = Object.hasOwn(classes[classe].subclasses, entradaSubclasse) ? entradaSubclasse : '';
  const nivel = inteiro(dados.nivel, 1, 20, demo.nivel);
  const vistas = new Set([classe]);
  let restante = 20 - nivel;
  const multiclasse = (Array.isArray(dados.multiclasse) ? dados.multiclasse : []).flatMap(item => {
    if (!restante || !item || !Object.hasOwn(classes, item.classe) || vistas.has(item.classe)) return [];
    const secundarios = inteiro(item.nivel, 1, restante, 1);
    const sub = Object.hasOwn(classes[item.classe].subclasses, item.subclasse) ? item.subclasse : '';
    vistas.add(item.classe);
    restante -= secundarios;
    return [{ classe: item.classe, nivel: secundarios, subclasse: sub, magias: normalizarMagias(item.magias) }];
  });
  const migrando = dados.edicao !== 2014;
  const recursos = dados.recursos || {};
  const guerreiro = classe === 'guerreiro' ? {nivel,subclasse} : multiclasse.find(item=>item.classe === 'guerreiro');
  const limitesMarciaisAtivos = limitesMarciais(guerreiro?.subclasse,guerreiro?.nivel || 0);
  const escolhasGuerreiro = Object.fromEntries(Object.entries(limitesMarciaisAtivos).map(([grupo,max]) => [grupo,
    escolhasValidas(dados.escolhasMarciais?.[grupo], id=>Object.hasOwn(escolhasMarciais[grupo],id) &&
      guerreiro.nivel>=(escolhasMarciais[grupo][id].nivel || 3),max)]));
  const estadoMarcial = estadoDeSubclasse(recursos.subclasses,nomeAlvo,inteiro);
  const opcionaisTasha=normalizarOpcionais(dados.opcionaisTasha,[{classe,nivel},...multiclasse]);
  for(const [opcao,ids] of [['armaDedicada',['armaDedicadaTasha']],['inimigoMarcadoTasha',['inimigoMarcadoTasha','danoInimigoTasha']]]){
    if(!opcionaisTasha.habilitadas.includes(opcao)) for(const id of ids) delete estadoMarcial.efeitos[id];
  }
  const artificeBase=classe==='artifice'?{nivel,subclasse}:multiclasse.find(c=>c.classe==='artifice');
  const itensInfundidos=normalizarInfusoes(dados.escolhasDBA?.itensInfundidos,artificeBase?.nivel||0,artificeBase?.subclasse==='armorer',armas,
    {...dados,arma,usaArmadura:dados.usaArmadura||dados.armaduraMedia||dados.armaduraPesada});
  const idsInfundidos=new Set(itensInfundidos.itens.map(i=>i.id));
  if(classe!=='clerigo'&&!multiclasse.some(c=>c.classe==='clerigo')) delete estadoMarcial.efeitos.intervencaoEspera;
  for(const id of Object.keys(estadoMarcial.usos)) if(id.startsWith('infusao-')&&!idsInfundidos.has(id.slice(8))) delete estadoMarcial.usos[id];
  if(!idsInfundidos.has('homunculo')) delete estadoMarcial.efeitos.vidaHomunculo;
  if(!idsInfundidos.has('armaRadiante')) delete estadoMarcial.efeitos.luzArmaInfusao;
  const paladino = classe === 'paladino' ? {nivel,subclasse} : multiclasse.find(item=>item.classe === 'paladino');
  const barbaro = classe==='barbaro'?{nivel,subclasse}:multiclasse.find(item=>item.classe==='barbaro');
  const ladino = classe==='ladino'?{nivel,subclasse}:multiclasse.find(item=>item.classe==='ladino');
  const monge = classe==='monge'?{nivel,subclasse}:multiclasse.find(item=>item.classe==='monge');
  const patr = classe==='patrulheiro'?{nivel,subclasse}:multiclasse.find(item=>item.classe==='patrulheiro');
  if(!patr||patr.nivel<14) delete estadoMarcial.efeitos.escondidoPatrulheiro;
  if(!patr||patr.nivel<3||opcionaisTasha.habilitadas.includes('conscienciaPrimalTasha')) delete estadoMarcial.efeitos.conscienciaPrimitivaAtiva;
  if(!patr||patr.nivel<10||opcionaisTasha.habilitadas.includes('veuNatureza')) delete estadoMarcial.efeitos.camuflagemPatrulheiro;
  const mago = classe==='mago'?{nivel,subclasse}:multiclasse.find(item=>item.classe==='mago');
  const feiticeiro = classe==='feiticeiro'?{nivel,subclasse}:multiclasse.find(item=>item.classe==='feiticeiro');
  const raca = normalizarRaca(dados.raca);
  const pvAutomatico = dados.pvAutomatico === true;
  const pvRobusto = dados.pvRobusto === true;
  const calcularPVDraconico = (pvAutomatico || dados.calcularPVDraconico === true) && feiticeiro?.subclasse === 'draconic-sorcery';
  const pvExtraDraconico=calcularPVDraconico?feiticeiro.nivel:0;
  const maxInformado = inteiro(dados.pvMax, 1, 999, demo.pvMax);
  let variacaoPV = pvExtraDraconico - inteiro(dados.pvExtraDraconico, 0, 20, 0);
  if (pvAutomatico) {
    const con = inteiro(dados.con, 1, 30, demo.con);
    const bonusPorNivel = 2 * Number(pvRobusto) + Number(raca?.id === 'anao' && raca.variante === 'colinas');
    const pvClasses = ganhoDePV(classe, con, true) + (nivel - 1) * ganhoDePV(classe, con) + nivel * bonusPorNivel +
      multiclasse.reduce((total, item) => total + item.nivel * (ganhoDePV(item.classe, con) + bonusPorNivel), 0);
    variacaoPV = pvClasses + pvExtraDraconico - maxInformado;
  }
  const pvMax=inteiro(maxInformado+variacaoPV,1,999,demo.pvMax);
  const informado=inteiro(dados.pv,0,999,pvMax);
  const ajustePV = dados.pv === undefined || (pvAutomatico && !(Number(dados.pvMax) > 0)) ? 0 : variacaoPV;
  const pv=informado===0?0:inteiro(informado+ajustePV,0,pvMax,pvMax);
  const estilosGuerreiro = guerreiro ? escolhasValidas(dados.estilosGuerreiro,id=>Object.hasOwn(estilosDeGuerreiro,id) &&
    (!paladino || paladino.nivel<2 || dados.estilo!==id),guerreiro.subclasse==='champion' && guerreiro.nivel>=10 ? 2 : 1) : [];
  const poderesLigados = [
    [mago,'abjuracao',2,['barreiraArcana']],
    [mago,'adivinhacao',2,[...idsPortento,'portentoTurno','terceiroOlho']],
    [mago,'conjuracao',2,['conjuracaoMenor']],
    [mago,'encantamento',2,['olharHipnotico','olharHipnoticoImune:','encantoInstintivoImune:','alterarMemorias']],
    [mago,'ilusao',14,['realidadeIlusoria']],
    [mago,'necromancia',14,['comandarMorto','comandarMortoImune:']],
    [mago,'transmutacao',6,['pedraTransmutador','pedraDestruida']],
    [mago,'bladesinging',2,['cancaoLamina']],
    [mago,'mago-de-guerra',2,['deflexaoArcana','surtoPoder','magiaPotenteTurno']],
    [mago,'order-of-scribes',2,['penaMagica','manifestarMente','livroPerdeuMagias']],
    [mago,'magia-da-cronurgia',6,['estaseMomentanea','esferaArcana']],
    [mago,'magia-da-graviturgia',2,['ajustarDensidade','horizonteEventos']],
    [feiticeiro,'draconic-sorcery',1,['resistenciaLinhagem','asasLinhagem','presencaDraconica','presencaDraconicaTesteImune:']],
    [feiticeiro,'magia-selvagem',1,['resolverSurtoMagia','escolherCaos','surtoRepetido','surtoVigor','surtoEscudo','surtoResistencia',
      'surtoDesvantagem','surtoMaximo','surtoTeleporte','surtoInvisivel','surtoAcelera','surtoAcao','surtoPlanta','surtoPercepcao',
      'surtoPerfurante','surtoAstral','surtoReencarnar','surtoTamanho','surtoOlhos','bombardeioTurno']],
    [feiticeiro,'alma-favorecida',6,['curaPotenteTurno','formaAngelical']],
    [feiticeiro,'adepto-das-sombras',3,['olhosNaSombra','caoMauAgouro','formaUmbral']],
    [feiticeiro,'feiticeiro-da-tempestade',6,['deterChuva','guiarVento','partilharVento']],
    [feiticeiro,'aberrant-mind',1,['falaTelepatica','revelacaoCarne']],
    [feiticeiro,'clockwork-soul',6,['bastiaoLei','transeOrdem']],
    [feiticeiro,'feiticaria-lunar',1,['faseLunar','luzLua','luaNovaOculta','luaCrescenteResiste']],
    [monge,'warrior-of-the-open-hand',11,['tranquilidade','palmaVibrante']],
    [monge,'sombra',6,['passoSombrio','mantoSombras']],
    [monge,'quatro-elementos',3,['presasMonge']],
    [monge,'alma-solar',17,['escudoSolar','escudoSolarOff']],
    [monge,'kensei',3,['apararKensei','tiroKensei','afiarKensei']],
    [monge,'way-of-mercy',6,['maosDano']],
    [monge,'way-of-the-astral-self',3,['bracosAstrais','rostoAstral','despertarAstral']],
    [monge,'way-of-the-ascendant-dragon',6,['asasDragao','aspectoDragao','medoDragao']],
    [patr,'mestre-das-feras',3,['primalAgarrado']],
    [patr,'hunter',7,['defesaMultiataque']],
    [patr,'andarilho-do-horizonte',3,['guerreiroPlanar','passoEtereo']],
    [patr,'exterminador-de-monstros',3,['presaExterminador']],
    [patr,'fey-wanderer',7,['torcaoFeerica']],
    [patr,'swarmkeeper',7,['mareEnxame','coberturaEnxame']],
    [patr,'drakewarden',3,['invocarDraco','dracoReagiu']],
    [barbaro,'path-of-the-berserker',3,['frenesi','presencaIntimidante','imuneIntimidacao:']],
    [barbaro,'path-of-the-beast',3,['formaBesta','adaptacaoBesta','escolhaAdaptacao','chamadoCaca']],
    [barbaro,'caminho-do-gigante',6,['armaElemental']],
    [barbaro,'guardiao-ancestral',3,['protetoresAncestrais']],
    [barbaro,'fanatico',3,['focoFanatico','presencaZeal']],
    [barbaro,'path-of-the-battlerager',6,['espinhosTemp']],
    [barbaro,'path-of-wild-magic',3,['surtoSelvagem','escolhaSurto','abreClarao','claraoResolvido','espiritoPendente',
      'conscienciaMagica','reforcoSelvagem','reforcoEspaco:']],
    [ladino,'inquiridor',3,['combatePerspicaz']],
    [ladino,'espadachim',9,['panache','manobraElegante']],
    [ladino,'trapaceiro-arcano',3,['maosMagicas','miraVersatil','rouboArcano']],
    [ladino,'thief',17,['reflexosLadrao']],
    [ladino,'soulknife',13,['veuPsi','atordoamentoPsi']],
    [ladino,'batedor',13,['emboscadaBatedor']],
    [ladino,'phantom',3,['periciaFantasma','escolhaSussurros','fichasAlma','passoFantasma']],
    [ladino,'assassino',9,['identidadeLadina']],
    [paladino,'devocao',3,['armaSagrada']], [paladino,'devocao',20,['nimbus']],
    [paladino,'ancioes',20,['campeaoAnciao']], [paladino,'vinganca',3,['votoInimizade']],
    [paladino,'vinganca',20,['anjoVingador','medoAnjo:','testouAnjo:']],
    [paladino,'juramento-da-conquista',20,['conquistadorInvencivel']],
    [paladino,'juramento-da-redencao',3,['emissarioPaz']], [paladino,'oath-of-the-crown',20,['campeaoExaltado']],
    [paladino,'oath-of-glory',3,['atletaInigualavel']], [paladino,'oath-of-glory',20,['lendaViva']],
    [paladino,'oath-of-the-watchers',3,['vontadeVigilante']], [paladino,'oath-of-the-watchers',20,['baluarteMortal','baluarteImune:']],
    [paladino,'quebrador-de-juramento',20,['senhorPavor']],
    [guerreiro,'samurai',3,['espirito']], [guerreiro,'samurai',18,['turnoAntesMorte']],
    [guerreiro,'cavaleiro-do-eco',3,['manifestarEco']], [guerreiro,'cavaleiro-do-eco',7,['ecoAvatar']],
    [guerreiro,'cavaleiro-arcano',10,['mistico:']], [guerreiro,'cavaleiro',3,['cavaleiro:']],
    [guerreiro,'psi-warrior',7,['saltoPsi']], [guerreiro,'psi-warrior',15,['baluarteForca']],
    [guerreiro,'rune-knight',3,['gigante','runa-gelo','fogo:']], [guerreiro,'rune-knight',7,['runa-colina','runa-tempestade']]
  ];
  for (const [origem,id,nivelMinimo,ids] of poderesLigados) {
    if (origem?.subclasse===id && origem.nivel>=nivelMinimo) continue;
    for (const chave of Object.keys(estadoMarcial.efeitos)) {
      if (ids.some(item=>item===chave || item.endsWith(':') && chave.startsWith(item))) delete estadoMarcial.efeitos[chave];
    }
  }
  if(monge?.subclasse==='alma-solar'&&monge.nivel>=17&&!estadoMarcial.efeitos.escudoSolarOff)
    estadoMarcial.efeitos.escudoSolar={rodadas:null,alvo:''};
  if (!escolhasGuerreiro.manobras?.includes('finta') && !(estilosGuerreiro.includes('tecnicaSuperior') && dados.manobraEstilo==='finta')) {
    delete estadoMarcial.efeitos.finta;
  }
  if (!escolhasGuerreiro.manobras?.includes('trocaTatica') && !(estilosGuerreiro.includes('tecnicaSuperior') && dados.manobraEstilo==='trocaTatica')) {
    delete estadoMarcial.efeitos.trocaTatica;
  }
  if (!migrando && recursos.armaSagrada === arma && !recursos.subclasses && paladino?.subclasse === 'devocao') {
    estadoMarcial.efeitos.armaSagrada = efeitoMarcial('armaSagrada',arma);
  }
  const idConcentracao = normalizarMagias([recursos.concentracao])[0];
  const concentracao = magias.find(magia => magia.concentracao && magia.id === idConcentracao)?.id || '';
  const idsAtivos = new Set();
  const efeitos = (Array.isArray(recursos.efeitos) ? recursos.efeitos : []).flatMap(efeito => {
    const magia = magias.find(item => item.id === efeito?.id);
    const curseSuperior = magia?.original === 'Bestow Curse' && efeito?.reuso?.circulo >= 5;
    const externo = magia?.id === idVelocidade && efeito?.externo === true;
    const fielPastor=magia?.original==='Conjure Animals'&&efeito.reuso?.fielPastor===true;
    if (!magia || idsAtivos.has(magia.id) || (magia.concentracao && magia.id !== concentracao && !curseSuperior && !externo&&!fielPastor)) return [];
    if (efeito.rodadas !== null && (!Number.isInteger(efeito.rodadas) || efeito.rodadas < 1)) return [];
    idsAtivos.add(magia.id);
    const personalizado = !modeloBuff(magia) && modeloPersonalizado(efeito.personalizado);
    const buff = efeito.buff && dadosBuff(magia, efeito.buff, personalizado);
    const invocacao = criarInvocacao(magia,efeito.reuso?.circulo || magia.nivel,efeito.invocacao,lacaioNecromante(mago,magia,efeito.reuso?.origem));
    return [{ id: magia.id, rodadas: efeito.rodadas, ...(efeito.usoPessoal===true?{usoPessoal:true}:{}),...(externo ? {externo} : {}), ...(buff ? {buff} : {}),
      ...(invocacao ? {invocacao} : {}),
      ...(personalizado ? {personalizado} : {}),
      ...(efeito.reuso && typeof efeito.reuso === 'object' && Object.hasOwn(classes, efeito.reuso.origem) ?
        { reuso:{ origem:efeito.reuso.origem,fielPastor, circulo:inteiro(efeito.reuso.circulo, magia.nivel, 9, magia.nivel),
          tipo:nomeAlvo(efeito.reuso.tipo), pessoal:efeito.reuso.pessoal !== false, condicao:efeito.reuso.condicao === true,
          ...(magia.original==='Find Familiar'&&Number.isInteger(efeito.reuso.pvFamiliar)?{pvFamiliar:inteiro(efeito.reuso.pvFamiliar,0,999,0)}:{}),
          familiarFeerico:magia.original==='Find Familiar'&&efeito.reuso.familiarFeerico===true,
          alquimiaGasta:efeito.reuso.alquimiaGasta === true, cargas:inteiro(efeito.reuso.cargas,0,100,0),
          ...(elementosTransmutaveis.includes(efeito.reuso.transmutarDe) && elementosTransmutaveis.includes(efeito.reuso.transmutar) ?
            {transmutarDe:efeito.reuso.transmutarDe,transmutar:efeito.reuso.transmutar} : {}),
          danoAcumulado:inteiro(efeito.reuso.danoAcumulado,0,9999,0), rodadaUsada:inteiro(efeito.reuso.rodadaUsada,0,10,0),
          alvosUsados:Array.isArray(efeito.reuso.alvosUsados) ? efeito.reuso.alvosUsados.slice(0,50).map(nomeAlvo).filter(Boolean) : [],
          alvos:Array.isArray(efeito.reuso.alvos) ? efeito.reuso.alvos.slice(0,50).map(nomeAlvo).filter(Boolean) : [] } } : {}) }];
  });
  if (concentracao && !idsAtivos.has(concentracao)) efeitos.push({ id: concentracao, rodadas: null });
  return {
    edicao: 2014, nome: String(dados.nome ?? demo.nome).trim().slice(0, 50) || demo.nome, classe, arma,
    nivel, multiclasse, diario: normalizarDiario(dados.diario), livrosFicha: normalizarLivrosFicha(dados.livrosFicha), inventario,
    campanha: campanhas.some(item => item.id === dados.campanha) ? dados.campanha : '',
    raca, retrato: normalizarRetrato(dados.retrato),
    bonusArma: inteiro(dados.bonusArma, 0, 3, 0),
    ...Object.fromEntries(atributos.map(([id]) => [id, inteiro(dados[id], 1, 30, demo[id])])),
    ca: inteiro(dados.ca, 1, 40, demo.ca), pvMax, pv, pvAutomatico, pvRobusto, calcularPVDraconico, pvExtraDraconico,
    pvTemp:inteiro(dados.pvTemp,0,999,0),
    deslocamento:Math.min(120,Math.max(0,Number(dados.deslocamento ?? 9) || 0)),
    falhasMorte:pv>0 ? 0 : inteiro(dados.falhasMorte,0,3,0),
    sucessosMorte:pv>0 ? 0 : inteiro(dados.sucessosMorte,0,3,0),
    subclasse, juramento: classe === 'paladino' ? subclasse : '',
    estilo: Object.hasOwn(estilos, dados.estilo) ? dados.estilo : '',
    usaArmadura: dados.usaArmadura === true || dados.armaduraPesada === true || dados.armaduraMedia===true,
    armaduraPesada: dados.armaduraPesada === true,
    armaduraMedia: dados.armaduraMedia===true,
    usaEscudo:dados.usaEscudo===true,
    usaArmaSozinha: dados.usaArmaSozinha !== false,
    truques: escolhasValidas(dados.truques, id => truquesClerigo.some(magia => magia.id === id)),
    metamagias: escolhasValidas(dados.metamagias, id => Object.hasOwn(metamagias,id),
      limiteMetamagias(classe === 'feiticeiro' ? nivel : multiclasse.find(item => item.classe === 'feiticeiro')?.nivel || 0)),
    escolhasMarciais:escolhasGuerreiro,opcionaisTasha,
    escolhasBarbaro:normalizarEscolhasBarbaro(dados.escolhasBarbaro),
    escolhasMP:normalizarEscolhasMP(dados,monge,patr,armas),
    escolhasMF:normalizarEscolhasMF(dados.escolhasMF),
    escolhasCB:normalizarEscolhasCB(dados.escolhasCB),
    escolhasCombate:{arcanos:Array.from({length:4},(_,i)=>normalizarMagias([dados.escolhasCombate?.arcanos?.[i]])[0]||''),
      maestrias:Array.from({length:2},(_,i)=>normalizarMagias([dados.escolhasCombate?.maestrias?.[i]])[0]||''),
      assinaturas:normalizarMagias(dados.escolhasCombate?.assinaturas).slice(0,2),
      estiloPatrulheiro:Object.hasOwn(estilosPatrulheiro,dados.escolhasCombate?.estiloPatrulheiro)?dados.escolhasCombate.estiloPatrulheiro:'',
      truquesPatrulheiro:patr?.nivel>=2&&dados.escolhasCombate?.estiloPatrulheiro==='guerreiroDruidico'?
        escolhasValidas(dados.escolhasCombate?.truquesPatrulheiro,id=>magias.some(m=>m.id===id&&!m.nivel&&m.classes.includes('druida')),2):[],
      pacto:Object.hasOwn(pactosCombate,dados.escolhasCombate?.pacto)?dados.escolhasCombate.pacto:'',armaPacto:armas[dados.escolhasCombate?.armaPacto]?dados.escolhasCombate.armaPacto:'',
      familiarPerto:dados.escolhasCombate?.familiarPerto===true,portadorTalisma:dados.escolhasCombate?.portadorTalisma===true,
      nomesProtegidos:String(dados.escolhasCombate?.nomesProtegidos||'').slice(0,320),
      invocacoes:escolhasValidas(dados.escolhasCombate?.invocacoes,id=>Object.hasOwn(invocacoesCombate,id),8),
      itemArmazenado:normalizarMagias([dados.escolhasCombate?.itemArmazenado])[0]||''},
    escolhasDBA:{genio:genioDBA(dados),armaHex:armas[dados.escolhasDBA?.armaHex]?dados.escolhasDBA.armaHex:'',
      pactoLaminaDBA:dados.escolhasDBA?.pactoLaminaDBA===true,armaMagica:dados.escolhasDBA?.armaMagica===true,truqueTerra:String(dados.escolhasDBA?.truqueTerra||''),
      sintonias:inteiro(dados.escolhasDBA?.sintonias,0,6,0),infusoes:inteiro(dados.escolhasDBA?.infusoes,0,8,0),
      itensInfundidos},
    exaustao:inteiro(dados.exaustao,0,6,0),
    armasVinculadas:guerreiro?.subclasse==='cavaleiro-arcano' && guerreiro.nivel>=3 ?
      escolhasValidas(dados.armasVinculadas,id=>Object.hasOwn(armas,id)) : [],
    estilosGuerreiro,
    manobraEstilo:estilosGuerreiro.includes('tecnicaSuperior') && Object.hasOwn(manobras,dados.manobraEstilo)?dados.manobraEstilo:'',
    resistenciaSamurai:dados.resistenciaSamurai==='car'?'car':'int',
    truqueArqueiro:['Druidcraft','Prestidigitation'].includes(dados.truqueArqueiro)?dados.truqueArqueiro:'',
    recursos: {
      imposicao: inteiro(dados.recursos?.imposicao, 0, 100, 0),
      canal: inteiro(dados.recursos?.canal, 0, 3, 0),
      sentido: inteiro(dados.recursos?.sentido, 0, 20, 0),
      nimbus: !migrando && dados.recursos?.nimbus === true,
      reagentes: inteiro(dados.recursos?.reagentes, 0, 20, 0),
      furiaGasta: vistas.has('barbaro') ? inteiro(recursos.furiaGasta, 0, 6, 0) : 0,
      furiaRodadas: vistas.has('barbaro') && (inteiro(dados.pv,0,pvMax,pvMax) > 0 ||
        (classe==='barbaro' ? subclasse==='fanatico' && nivel>=14 : multiclasse.some(c=>c.classe==='barbaro' && c.subclasse==='fanatico' && c.nivel>=14))) ?
        inteiro(recursos.furiaRodadas, 0, 10, 0) : 0,
      surtoGasto: vistas.has('guerreiro') ? inteiro(recursos.surtoGasto,0,2,0) : 0,
      pontosFeiticariaGastos: vistas.has('feiticeiro') ? inteiro(recursos.pontosFeiticariaGastos,0,20,0) : 0,
      subclasses:estadoMarcial,
      concentracao, efeitos,
      letargia:inteiro(recursos.letargia,0,2,0),
      alvoPessoal: Boolean(concentracao && recursos.alvoPessoal === true),
      armaSagrada: !migrando && estadoMarcial.efeitos.armaSagrada?.alvo === armaAtual && paladino?.subclasse === 'devocao' ? armaAtual : ''
    },
    magias: normalizarMagias(dados.magias ?? demo.magias),
    gastos: Array.isArray(dados.gastos) ? dados.gastos.slice(0, 9).map(v => inteiro(v, 0, 4, 0)) : [],
    pactoGasto: inteiro(dados.pactoGasto, 0, 4, 0)
  };
}

function calcularClasse(item, ficha, mods, prof) {
  const { classe: id, nivel } = item;
  const classe = classes[id];
  const subclasse = nivel >= classe.subNivel ? classe.subclasses[item.subclasse] : null;
  const parcial = Boolean(subclasse?.conjuracaoParcial);
  const atributo = parcial ? 'int' : classe.atributo;
  const progressao = parcial ? { ...classe.progressao[nivel - 1],
    slots:classes.mago.progressao[conjuradorTerco[nivel - 1] - 1].slots } : classe.progressao[nivel - 1];
  const maxCirculo = progressao.slots.length;
  const atributoMagia = atributo && maxCirculo ? mods[atributo] : null;
  const paladino = id === 'paladino';
  const juramento = paladino && subclasse ? juramentos[item.subclasse] : null;
  const estilo = paladino && nivel >= 2 ? ficha.estilo : '';
  const idsDesbloqueados = tabela => Object.entries(tabela || {}).filter(([obtida]) => Number(obtida) <= nivel)
    .flatMap(([, nomes]) => nomes.map(nome => idsPorNome.get(indiceMagia(nome))).filter(Boolean));
  const sempre = new Set(idsDesbloqueados(juramento?.magias || subclasse?.magias));
  const expandidas = new Set(idsDesbloqueados(subclasse?.magiasExpandidas));
  if(item.subclasse==='the-genie') for(const nome of sugestaoGenioDBA(nivel,genioDBA(ficha))){
    const magia=idsPorNome.get(indiceMagia(nome));
    if(magia) expandidas.add(magia);
  }
  if(id==='druida'&&nivel>=2&&item.subclasse.startsWith('circle-of-the-land')&&magias.some(m=>
      m.id===ficha.escolhasDBA.truqueTerra&&!m.nivel&&m.classes.includes('druida'))) sempre.add(ficha.escolhasDBA.truqueTerra);
  if (id==='guerreiro' && item.subclasse==='arqueiro-arcano' && nivel>=3 && ficha.truqueArqueiro) {
    const truque = idsPorNome.get(indiceMagia(ficha.truqueArqueiro));
    if (truque) sempre.add(truque);
  }
  if (id==='barbaro' && item.subclasse==='caminho-do-gigante' && nivel>=3) {
    const truque = idsPorNome.get(indiceMagia(ficha.escolhasBarbaro.truqueGigante));
    if (truque) sempre.add(truque);
  }
  if (id==='ladino' && item.subclasse==='trapaceiro-arcano' && nivel>=3) {
    const mao = idsPorNome.get(indiceMagia('Mage Hand'));
    if (mao) sempre.add(mao);
    const roubada = ficha.recursos?.subclasses?.efeitos.rouboArcano;
    const idRoubada = roubada && idsPorNome.get(indiceMagia(roubada.alvo));
    if (nivel>=17 && idRoubada) sempre.add(idRoubada);
  }
  if(id==='monge' && item.subclasse==='sombra' && nivel>=3) {
    const ilusao=idsPorNome.get(indiceMagia('Minor Illusion'));
    if(ilusao) sempre.add(ilusao);
  }
  const magiasPrimal=id==='patrulheiro'&&temOpcional(ficha,'conscienciaPrimalTasha')?Object.fromEntries(
    magiasPrimalNoNivel(nivel).flatMap(([n,nome])=>{
      const magia=idsPorNome.get(indiceMagia(nome));
      return magia?[[magia,chaveConscienciaPrimal(n)]]:[];
    })):{};
  Object.keys(magiasPrimal).forEach(id=>sempre.add(id));
  if(id==='patrulheiro'){
    idsDesbloqueados(magiasPatrulheiroMP[item.subclasse]).forEach(magia=>sempre.add(magia));
    if(nivel>=2&&ficha.escolhasCombate.estiloPatrulheiro==='guerreiroDruidico')
      for(const magia of ficha.escolhasCombate.truquesPatrulheiro) sempre.add(magia);
  }
  const magiasOrigemMF=(id==='mago'||id==='feiticeiro')?magiasDaOrigemMF(id,nivel,item.subclasse,ficha,magias):new Set();
  magiasOrigemMF.forEach(magia=>sempre.add(magia));
  if(id==='clerigo'||id==='bardo') magiasExtrasCB(id,nivel,item.subclasse,ficha,magias,maxCirculo).forEach(id=>sempre.add(id));
  const escolhasCombate=ficha.escolhasCombate||{};
  const assinaturaValida=id=>magias.some(m=>m.id===id&&m.nivel===3&&m.classes.includes('mago'));
  const pacto=id==='bruxo'&&nivel>=3?escolhasCombate.pacto||'':'';
  const invocacoes=id==='bruxo'?(escolhasCombate.invocacoes||[]).filter(i=>invocacaoElegivel(invocacoesCombate[i],nivel,pacto)).slice(0,limiteInvocacoes(nivel)):[];
  const itemArmazenado=id==='artifice'&&nivel>=11?
    magiaArmazenavel(ficha.recursos.subclasses.efeitos.itemReservado?.alvo)?.original||'':'';
  const assinaturas=id==='mago'&&nivel>=20?(escolhasCombate.assinaturas||[]).filter(assinaturaValida):[];
  const arcanos=id==='bruxo'?(escolhasCombate.arcanos||[]).map((magia,i)=>
    nivel>=11+i*2&&magias.some(m=>m.id===magia&&m.nivel===i+6&&(m.classes.includes('bruxo')||expandidas.has(magia)))?magia:''):[];
  for(const magia of [...assinaturas,...arcanos]) if(magia) sempre.add(magia);
  if (estilo === 'abencoado') normalizarMagias(ficha.truques).forEach(id => sempre.add(id));
  const alquimista = id === 'artifice' && item.subclasse === 'alquimista' && nivel >= 3;
  return {
    id, nivel, classe, progressao, maxCirculo, atributo, atributoMagia, parcial, subclasse,
    subclasseId:subclasse ? item.subclasse : '', juramento, estilo, sempre, expandidas,magiasOrigemMF,magiasPrimal,arcanos,assinaturas,pacto,invocacoes,itemArmazenado,
    bonusAlquimia: alquimista && nivel >= 5 ? Math.max(1, mods.int) : 0,
    reagentesMax: alquimista && nivel >= 9 ? Math.max(1, mods.int) : 0,
    preparadasEscolhidas: new Set(item.magias),
    cd: atributoMagia === null ? null : 8 + prof + atributoMagia,
    acertoMagia: atributoMagia === null ? null : prof + atributoMagia
  };
}

function calcularBaseDaCA(ficha, defesa, mods, composicao, draconica, armaduraArcana) {
  const formulas = [];
  if (defesa.automatico && defesa.modelo) {
    const { tipo, ca, nome } = defesa.modelo;
    const destreza = tipo === 'pesada' ? 0 : tipo === 'media' ? Math.min(2, mods.des) : mods.des;
    formulas.push({ valor: ca + destreza + defesa.armadura.protecao.bonus, nome });
  } else if (defesa.automatico) {
    formulas.push({ valor: 10 + mods.des, nome: 'Sem armadura' });
    const classe = composicao.find(({ classe }) => classe === 'barbaro' || classe === 'monge')?.classe;
    if (classe === 'barbaro' || classe === 'monge' && !defesa.usaEscudo) {
      formulas.push({ valor: 10 + mods.des + (classe === 'barbaro' ? mods.con : mods.sab), nome: 'Defesa sem Armadura' });
    }
  } else {
    formulas.push({ valor: ficha.ca, nome: 'CA informada na ficha' });
  }
  if (!defesa.usaArmadura && draconica) formulas.push({ valor: 13 + mods.des, nome: 'Resiliência Dracônica' });
  if (armaduraArcana) formulas.push({ valor: 13 + mods.des, nome: 'Armadura Arcana' });
  const melhor = formulas.reduce((a, b) => b.valor > a.valor ? b : a);
  const escudo = defesa.escudo ? 2 + defesa.escudo.protecao.bonus : 0;
  return { base: melhor.valor + escudo, formula: melhor.nome, bonusEscudo: escudo };
}

export function calcular(ficha) {
  const composicao = classesDaFicha(ficha);
  const nivelTotal = composicao.reduce((soma, item) => soma + item.nivel, 0);
  const infusoesAtivas=infusoesEquipadas(ficha,composicao.find(c=>c.classe==='artifice'),ficha.recursos.subclasses.efeitos);
  const itensInfundidos=Object.values(infusoesAtivas);
  const atributosEfetivos=Object.fromEntries(atributos.map(([id])=>[id,Math.max(ficha[id],...itensInfundidos.filter(i=>i.atributo===id).map(i=>i.valor))]));
  const mods = Object.fromEntries(atributos.map(([id]) => [id, modificador(atributosEfetivos[id])]));
  const prof = 2 + Math.floor((nivelTotal - 1) / 4);
  const classesAtivas = composicao.map(item => calcularClasse(item, ficha, mods, prof));
  const porClasse = Object.fromEntries(classesAtivas.map(item => [item.id, item]));
  const inicial = classesAtivas[0];
  const paladino = porClasse.paladino;
  const nivelPaladino = paladino?.nivel || 0;
  const juramento = paladino?.juramento;
  const estilo = paladino?.estilo || '';
  const patrEstilo=porClasse.patrulheiro?.nivel>=2?ficha.escolhasCombate.estiloPatrulheiro:'';
  const estilosAtivos = new Set([...(ficha.estilosGuerreiro || []),estilo,patrEstilo].filter(Boolean));
  const c=porClasse.clerigo, b=porClasse.bardo;
  const espadas=b?.subclasseId==='colegio-das-espadas';
  if(espadas) estilosAtivos.add(ficha.escolhasCB?.estiloEspadas||'duelo');
  const feitos=ficha.recursos.subclasses?.efeitos;
  const forja=c?.subclasseId==='dominio-da-forja';
  const efeitosMagicos=ficha.recursos.efeitos;
  const defesa = equipamentoDefensivo(ficha);
  const temArmaduraArcana=!defesa.usaArmadura&&efeitosMagicos.some(e=>e.id==='srd14-mage-armor'&&e.usoPessoal===true);
  const temEscudoArcano=efeitosMagicos.some(e=>e.id==='escudo'&&e.usoPessoal===true);
  const caBase = calcularBaseDaCA(ficha, defesa, mods, composicao,
    porClasse.feiticeiro?.subclasseId === 'draconic-sorcery', temArmaduraArcana);
  const reagentesMax = porClasse.artifice?.reagentesMax || 0;
  const armaBase = perfilArma(ficha, armas);
  const chave = chaveArma(ficha);
  const bonusEquipamento = bonusArmaFicha(ficha);
  let arma = armaBase.desarmado && estilosAtivos.has('desarmadoEstilo') ?
    {...armaBase,dado:defesa.usaEscudo?6:8} : armaBase;
  const m = porClasse.monge;
  const armaMarcialMonge = m && !defesa.usaArmadura && !defesa.usaEscudo && armaDeMonge(arma,ficha);
  if(armaMarcialMonge && (arma.dados||1)===1 && dadoMarcial2014(m.nivel)>arma.dado)
    arma={...arma,dado:dadoMarcial2014(m.nivel)};
  const atributoOriginal = arma.atributoFixo ||
    ((arma.finesse || armaMarcialMonge) && mods.des > mods.for ? 'des' : arma.atributo ?? 'for');
  const hexHabilitado=porClasse.bruxo?.subclasseId==='a-lamina-maldita';
  const armaHexEscolhida=hexHabilitado&&!arma.desarmado&&ficha.escolhasDBA.armaHex===(arma.base||ficha.arma)&&
    (!arma.duasMaos||ficha.escolhasDBA.pactoLaminaDBA&&porClasse.bruxo.nivel>=3);
  const smith=porClasse.artifice?.subclasseId==='battle-smith';
  const armaPactuada=porClasse.bruxo?.pacto==='lamina'&&!arma.desarmado&&ficha.escolhasCombate.armaPacto===(arma.base||ficha.arma)&&
    (!arma.distancia||porClasse.bruxo.invocacoes.includes('armaPacto')||bonusEquipamento>0||arma.magicaInventario||ficha.escolhasDBA.armaMagica);
  const hex=armaHexEscolhida||hexHabilitado&&armaPactuada;
  const infusaoArma=itensInfundidos.find(i=>i.alvo==='arma');
  const magica=Boolean(infusaoArma||armaPactuada||bonusEquipamento||arma.magicaInventario||ficha.escolhasDBA.armaMagica||ficha.escolhasDBA.pactoLaminaDBA&&hex&&porClasse.bruxo.nivel>=3);
  const atributoArma=hex&&mods.car>=mods[atributoOriginal]&&!(smith&&magica&&mods.int>mods.car)?'car':
    smith&&magica&&!arma.desarmado&&mods.int>=mods[atributoOriginal]?'int':atributoOriginal;
  const categoria = armas[arma.base || ficha.arma].categoria;
  const profArma = arma.desarmado || porClasse.mago?.subclasseId==='bladesinging'&&(arma.base||ficha.arma)===ficha.escolhasMF.armaLamina ||
    m?.subclasseId==='kensei' && ficha.escolhasMP.kensei.includes(arma.base||ficha.arma) ||
    arma.marcial && (dominiosArmasMarciais.includes(c?.subclasseId)||b?.subclasseId==='colegio-da-bravura') ||
    espadas && categoria==='scimitars' || armaPactuada || arma.marcial&&(smith||porClasse.bruxo?.subclasseId==='a-lamina-maldita') ||
    classesAtivas.some(({ id, classe }) => {
    const armasTreinadas = id === inicial.id ? classe.armas : classe.armasMulticlasse;
    return armasTreinadas.includes(categoria) || armasTreinadas.includes(arma.marcial ? 'martial-weapons' : 'simple-weapons');
  }) ? prof : 0;
  const duelo = estilosAtivos.has('duelo') && !arma.desarmado && !arma.distancia && !arma.duasMaos && ficha.usaArmaSozinha;
  const bonusDaArma = arma.desarmado ? 0 : Math.max(bonusEquipamento,infusaoArma?.bonus||0,Number(armaPactuada&&porClasse.bruxo.invocacoes.includes('armaPacto')),
    Number(forja&&feitos?.bencaoForja?.alvo==='arma:'+chave));
  const bonusDano = mods[atributoArma] + bonusDaArma + (duelo ? 2 : 0) + Number(Boolean(arma.desarmado && !arma.dado));
  const ataques = Math.max(armaPactuada&&porClasse.bruxo.invocacoes.includes('sedeLamina')?2:1,porClasse.mago?.subclasseId==='bladesinging'&&porClasse.mago.nivel>=6||b?.nivel>=6&&colegiosAtaqueExtra.includes(b.subclasseId)||porClasse.artifice?.nivel>=5&&
    ['armorer','battle-smith'].includes(porClasse.artifice.subclasseId)?2:1,...classesAtivas.map(item => (extra[item.id] || []).reduce((total, [nivel, quantidade]) =>
    item.nivel >= nivel ? quantidade : total, 1)));
  const pactos = porClasse.bruxo?.progressao.slots || [];
  const somentePacto = classesAtivas.length === 1 && pactos.length > 0;
  const conjuradores = classesAtivas.filter(item => !item.classe.pacto && item.maxCirculo);
  const nivelConjurador = conjuradores.reduce((total, item) => {
    if (item.id === 'artifice') return total + Math.ceil(item.nivel / 2);
    if (item.id === 'paladino' || item.id === 'patrulheiro') return total + Math.floor(item.nivel / 2);
    if (item.parcial) return total + Math.floor(item.nivel / 3);
    return total + item.nivel;
  }, 0);
  const slots = somentePacto ? pactos : conjuradores.length > 1 ? classes.mago.progressao[nivelConjurador - 1].slots :
    conjuradores[0]?.progressao.slots || [];
  const nivelClerigo = porClasse.clerigo?.nivel || 0;
  const canalClerigo = nivelClerigo >= 18 ? 3 : nivelClerigo >= 6 ? 2 : Number(nivelClerigo >= 2);
  const canalMax = Math.max(canalClerigo, Number(Boolean(juramento)));
  const imposicaoMax = nivelPaladino * 5;
  const sentidoMax = nivelPaladino ? Math.max(0, 1 + mods.car) : 0;
  const recursos = ficha.recursos || {};
  const nivelBarbaro = porClasse.barbaro?.nivel || 0;
  const nivelLadino = porClasse.ladino?.nivel || 0;
  const nivelGuerreiro = porClasse.guerreiro?.nivel || 0;
  const idPal = paladino?.subclasseId;
  const idGue = porClasse.guerreiro?.subclasseId;
  const nivelFeiticeiro = porClasse.feiticeiro?.nivel || 0;
  const furiaMax = nivelBarbaro === 20 ? Infinity : nivelBarbaro ?
    2 + [3,6,12,17].filter(nivel => nivelBarbaro >= nivel).length : 0;
  const surtoMax = nivelGuerreiro >= 17 ? 2 : Number(nivelGuerreiro >= 2);
  const feiticariaMax = nivelFeiticeiro >= 2 ? nivelFeiticeiro : 0;
  return {
    ...inicial, arma, mods, atributosEfetivos,infusoesAtivas,infusaoArma,prof, atributoArma, profArma, bonusDano, ataques, slots, somentePacto,armaMagicaDBA:magica,armaPactuada,
    pactoCirculo: somentePacto ? 0 : pactos.length, pactoMax: somentePacto ? 0 : pactos.at(-1) || 0,
    classesAtivas, porClasse, nivelTotal, nivelPaladino, nivelGuerreiro,
    nivelBarbaro, furiaMax, furia:Math.max(0, furiaMax - (recursos.furiaGasta || 0)),
    danoFuria:nivelBarbaro ? 2 + Number(nivelBarbaro >= 9) + Number(nivelBarbaro >= 16) : 0,
    furtivoDados:Math.ceil(nivelLadino / 2), surtoMax, surto:Math.max(0, surtoMax - (recursos.surtoGasto || 0)),
    feiticariaMax, feiticaria:Math.max(0, feiticariaMax - (recursos.pontosFeiticariaGastos || 0)),
    acerto: mods[atributoArma] + bonusDaArma + profArma + (estilosAtivos.has('arquearia') && arma.distancia ? 2 : 0),
    iniciativa:mods.des + (ficha.pv > 0 && idPal === 'oath-of-the-watchers' && nivelPaladino >= 7 ? prof : 0) +
      (porClasse.ladino?.subclasseId==='espadachim' ? mods.car : 0) +
      (porClasse.patrulheiro?.subclasseId==='perseguidor-obscuro'?mods.sab:0) +
      (['mago-de-guerra','magia-da-cronurgia'].includes(porClasse.mago?.subclasseId)?mods.int:0) +
      (idGue === 'champion' && nivelGuerreiro >= 7 ? Math.ceil(prof/2) :
        b?.nivel>=2&&!(ficha.pv>0&&idPal==='oath-of-the-watchers'&&nivelPaladino>=7)?Math.floor(prof/2):0),
    criticoArma:idGue === 'champion' ? nivelGuerreiro >= 15 ? 18 : 19 : 20,
    dadoDano: arma.dado ? (arma.dados || 1) + 'd' + arma.dado : '1',
    odio:idPal === 'quebrador-de-juramento' && nivelPaladino >= 7 ? Math.max(1,mods.car) : 0,
    aura: nivelPaladino >= 6 ? Math.max(1, mods.car) : null,
    defesa: { ...defesa, ...caBase },
    armadura: dadosAtivosDBA(feitos||{})?.ca ?? (itensInfundidos.reduce((total,i)=>total+
      (i.semArmadura&&(defesa.usaArmadura||defesa.usaEscudo)?0:i.ca||0),0)+
      (infusoesAtivas.defesaAprimorada?.bonus||0)+caBase.base +
      (forja?Number(Boolean(defesa.usaArmadura&&defesa.alvoBencao&&feitos?.bencaoForja?.alvo===defesa.alvoBencao))+
        Number(defesa.armaduraPesada&&c.nivel>=6):0) +
      (feitos?.floreioCA?.dado||0)+Number(Boolean(feitos?.contoViajante&&ficha.pvTemp))+
      (c?.subclasseId==='twilight-domain'&&c.nivel>=17&&feitos?.santuarioCrepusculo?2:0) +
      Number(estilosAtivos.has('defesa') && defesa.usaArmadura) + (velocidadePessoal(recursos) ? 2 : 0) +
      Number(recursos.furiaRodadas>0 && recursos.subclasses?.efeitos.surtoSelvagem?.dado===6) +
      (recursos.subclasses?.efeitos.apararKensei?.alvo===chave?2:0) +
      (recursos.subclasses?.efeitos.despertarAstral?2:0) +
      (recursos.subclasses?.efeitos.coberturaEnxame?2:0) +
      (recursos.subclasses?.efeitos.cancaoLamina&&!defesa.usaEscudo&&!defesa.armaduraMedia&&!defesa.armaduraPesada?Math.max(1,mods.int):0) +
      (recursos.subclasses?.efeitos.surtoEscudo?2:0) +
      (porClasse.mago?.subclasseId==='mago-de-guerra'&&porClasse.mago.nivel>=10&&(recursos.concentracao||feitos?.inimigoMarcadoTasha)?2:0) +
      (recursos.subclasses?.efeitos.baluarteForca ? 2 : 0) + (recursos.subclasses?.efeitos.trocaTatica?.dado || 0) +
      (recursos.concentracao === 'escudoFe' && recursos.alvoPessoal ? 2 : 0)+5*Number(temEscudoArcano)+Number(Boolean(feitos?.elixirResiliencia))),
    juramento, estilo, estilosAtivos, canalMax, canalClerigo, imposicaoMax, sentidoMax,
    reagentesMax, reagentes: Math.max(0, reagentesMax - (recursos.reagentes || 0)),
    armaSagrada: juramento === juramentos.devocao && (recursos.subclasses?.efeitos.armaSagrada?.alvo || recursos.armaSagrada) === chave,
    podeArmaSagrada: juramento === juramentos.devocao,
    nimbus: juramento === juramentos.devocao && nivelPaladino >= 20,
    bonusSagrada: Math.max(1, mods.car),
    ataqueRadiante: nivelPaladino >= 11,
    combateGrandes: estilosAtivos.has('armasGrandes') && !arma.distancia && Boolean(arma.duasMaos),
    canal: Math.max(0, canalMax - (recursos.canal || 0)),
    imposicao: Math.max(0, imposicaoMax - (recursos.imposicao || 0)),
    sentido: Math.max(0, sentidoMax - recursos.sentido),
    habilidades: (paladino ? [...progressaoPaladino, ...(juramento?.habilidades || [])] : [])
      .filter(item => item.nivel <= nivelPaladino).sort((a, b) => a.nivel - b.nivel)
  };
}

export function catalogoPersonagem(ficha, regras = calcular(ficha), origem = ficha.classe) {
  const conjuracao = regras.porClasse[origem];
  if (!conjuracao) return [];
  const classeDaLista=conjuracao.parcial?'mago':origem;
  const usaTasha=livroPermitido(ficha.livrosFicha,['tasha']);
  return magias.filter(magia => conjuracao.sempre.has(magia.id) || conjuracao.preparadasEscolhidas.has(magia.id) ||
    ((magia.classes.includes(classeDaLista) || usaTasha&&!conjuracao.parcial&&listasOpcionaisDaMagia(magia).includes(origem) || conjuracao.expandidas.has(magia.id) ||
      conjuracao.subclasseId==='alma-favorecida'&&magia.classes.includes('clerigo')) && magia.nivel <= conjuracao.maxCirculo))
    .sort((a, b) => a.nivel - b.nivel || a.nome.localeCompare(b.nome, 'pt-BR'));
}

export function podeConjurar(regras, magia, origem) {
  const conjuracao = regras.porClasse[origem];
  return Boolean(conjuracao && (conjuracao.sempre.has(magia.id) ||
    (conjuracao.cd !== null && magia.nivel <= conjuracao.maxCirculo)));
}

export function estaPreparada(ficha, regras, id, origem = ficha.classe) {
  const conjuracao = regras.porClasse[origem];
  return Boolean(conjuracao && (conjuracao.sempre.has(id) || conjuracao.preparadasEscolhidas.has(id)));
}

export const habilidadesTurno = {
  furia:{nome:'Fúria', nivel:1, efeito:'Ação bônus. Enquanto durar, você não pode conjurar nem manter concentração. Sem armadura pesada, ganha resistência a dano contundente, cortante e perfurante, vantagem em testes e resistências de Força e dano extra nos ataques corpo a corpo com arma usando Força.'},
  fimFuria:{nome:'Encerrar Fúria', nivel:1, efeito:'Use uma ação bônus para encerrar a Fúria voluntariamente.'},
  repelir: { nome: 'Expulsar os Profanos', nivel: 3, efeito: 'Ínferos e mortos-vivos que veem ou ouvem você a até 9 m fazem resistência de Sabedoria. Quem falhar é expulso por 1 minuto ou até sofrer dano.' },
  expulsarMortos: { nome: 'Expulsar Mortos-vivos', nivel: 2, efeito: 'Mortos-vivos que veem ou ouvem você a até 9 m fazem resistência de Sabedoria. Quem falhar é expulso por 1 minuto ou até sofrer dano. Confira na mesa se Destruir Mortos-vivos se aplica.' },
  sagrada: { nome: 'Arma Sagrada', nivel: 3, efeito: 'Gaste um uso de Canalizar Divindade para tornar mágica a arma empunhada e somar Carisma (mínimo +1) ao acerto por 1 minuto.' },
  sentido: { nome: 'Sentido Divino', nivel: 1, efeito: 'Até o fim do próximo turno, detecte celestiais, ínferos e mortos-vivos a até 18 m que não estejam sob cobertura total, além de locais e objetos consagrados ou profanados no alcance.' },
  imposicao: { nome: 'Poço de Poder Curativo', nivel: 1, efeito: 'Gaste pontos da reserva de cura em você ou em outra criatura ao alcance do toque.' },
  nimbus: { nome: 'Nimbus Sagrado', nivel: 20, efeito: 'Emita luz solar por 1 minuto. Inimigos que começam o turno na luz plena sofrem 10 de dano radiante. Você tem vantagem em resistências contra magias de ínferos e mortos-vivos.' }
};

export function tipoDeConjuracao(magia) {
  if (!magia) return null;
  if (!magia?.tempo || magia.tempo === 'Ação') return 'acao';
  if (magia.tempo === 'Ação bônus') return 'bonus';
  if (magia.tempo === 'Reação') return 'reacao';
  return null;
}

const acoesPrincipais = turno => [turno, turno?.acaoSurto].filter(Boolean);
const pocoesUsadas = turno => acoesPrincipais(turno).flatMap(acao => acao.pocao ? [acao.pocao] : []);

export function pocoesDisponiveis(ficha, turno) {
  const usadas = turno?.aplicado ? [] : pocoesUsadas(turno);
  return (ficha.inventario?.itens || []).flatMap(item => {
    if (!item.pocao) return [];
    const disponiveis = item.quantidade - usadas.filter(uso => uso.id === item.id).length;
    return disponiveis > 0 ? [{ ...item, disponiveis }] : [];
  });
}

function consumirPocoes(inventario, turno) {
  const usadas = pocoesUsadas(turno);
  if (!usadas.length) return inventario;
  for (const uso of usadas) {
    const item = inventario.itens.find(item => item.id === uso.id);
    if (!item || item.pocao !== uso.modelo || item.quantidade < usadas.filter(p => p.id === uso.id).length)
      throw Error('A poção mudou ou está sem estoque. Recomece a prévia para usar o estoque atual.');
  }
  return { ...inventario, itens: inventario.itens.map(item => {
    const quantidade = usadas.filter(p => p.id === item.id).length;
    return quantidade ? { ...item, quantidade: item.quantidade - quantidade } : item;
  }) };
}

const usosDoTurno = turno => [...acoesPrincipais(turno), turno?.bonus, turno?.reacao].filter(Boolean);
const ataquesDoTurno = turno => [...usosDoTurno(turno), turno?.velocidade].flatMap(uso => uso?.linhas || []);
const somaDosUsos = (turno, campo) => usosDoTurno(turno).reduce((soma, uso) => soma + (Number(uso[campo]) || 0), 0);
const registrosMarciais = turno => [...usosDoTurno(turno), ...ataquesDoTurno(turno), ...(turno?.danos || [])];
const gastoFeiticaria = turno => registrosMarciais(turno).reduce((s,u)=>s+(u.custoMetamagia||0)+(u.custoFeiticariaMF||0),0);
const gastosDeSubclasse = turno => registrosMarciais(turno).flatMap(uso=>uso.gastosSubclasse || []);
const reservas = (ficha, turno, regras = calcular(ficha)) => Object.fromEntries(
  Object.entries(recursosDeSubclasse(regras,ficha)).map(([id,rec])=>[id,{
    ...rec,saldo:rec.saldo - (turno?.aplicado ? 0 : gastosDeSubclasse(turno).filter(usado=>usado===id).length)
  }]));

export function estadoDasSubclasses(ficha,turno) {
  const emCurso = turno?.aplicado ? null : turno;
  const efeitos = efeitosDoTurno(ficha,emCurso).subclasses.efeitos;
  if(emCurso && (efeitos.barreiraArcana||efeitos.formaSelvagem||efeitos.entidadeEsporos||usosDoTurno(emCurso).some(uso=>uso.restaurarBarreiraMF))) {
    const vida=resolverVida(ficha,emCurso,calcular(ficha),emCurso.recebidos||[]);
    if(vida.barreira!==null) efeitos.barreiraArcana={rodadas:null,dado:vida.barreira};
    if(efeitos.formaSelvagem){if(vida.forma) efeitos.formaSelvagem.dado=vida.forma.pv;else delete efeitos.formaSelvagem;}
    if(!vida.esporaAtiva){delete efeitos.entidadeEsporos;delete efeitos.espalharEsporos;}
  }
  return {recursos:reservas(ficha,emCurso),efeitos};
}

function gastosDoTurno(turno) {
  const custos = usosDoTurno(turno).flatMap(uso => uso.gasto ? [String(uso.gasto)] :
    uso?.gastoPacto ? ['pacto:' + uso.gastoPacto] : []);
  return custos.concat((turno?.golpes || []).map(golpe => golpe.custo),ataquesDoTurno(turno).flatMap(l=>l.custoGolpeMistico?[l.custoGolpeMistico]:[]),
    (turno?.danos||[]).flatMap(l=>l.gasto?[String(l.gasto)]:l.gastoPacto?['pacto:'+l.gastoPacto]:[]));
}

function espacosDePacto(ficha,regras,minimo,turno){
  const slots=espacosDisponiveis(ficha,regras,minimo,turno);
  return regras.somentePacto?slots:slots.filter(k=>k.startsWith('pacto:'));
}

export function saldosEspacosMagia(ficha, regras = calcular(ficha), turno = null) {
  const usados = turno?.aplicado ? [] : gastosDoTurno(turno);
  const reserva = (custo, circulo, total, gastos, pacto) => ({custo,circulo,total,pacto,
    disponivel:Math.max(0,total-gastos-usados.filter(uso=>uso===custo).length)});
  const saldos = regras.slots.flatMap((total,i)=>total ?
    [reserva(String(i+1),i+1,total,ficha.gastos[i]||0,regras.somentePacto)] : []);
  if(regras.pactoMax) saldos.push(reserva('pacto:'+regras.pactoCirculo,regras.pactoCirculo,regras.pactoMax,ficha.pactoGasto,true));
  return saldos;
}

function espacosDisponiveis(ficha, regras, minimo, turno) {
  return saldosEspacosMagia(ficha,regras,turno).filter(saldo=>saldo.circulo>=minimo&&saldo.disponivel).map(saldo=>saldo.custo);
}

export function custosMagia(ficha, regras, magia, turno, origem = ficha.classe, tipo = tipoDeConjuracao(magia)) {
  const emCurso=efeitosDoTurno(ficha,turno?.aplicado?null:turno);
  if(bloqueioConjuracao(magia,turno,tipo)||emCurso.furiaRodadas||emCurso.subclasses.efeitos.formaSelvagem&&
    (regras.porClasse.druida?.nivel<18||regras.porClasse.druida.nivel<20&&/\bM\b/.test(magia.componentes||''))) return [];
  if(magia.nivel&&efeitosDoTurno(ficha,turno?.aplicado?null:turno).subclasses.efeitos.deflexaoArcana) return [];
  const disponiveis = estaPreparada(ficha, regras, magia.id, origem) && podeConjurar(regras, magia, origem) ?
    espacosDisponiveis(ficha, regras, magia.nivel, turno) : [];
  if (origem === 'artifice' && magia.id === restauracaoMenor && regras.reagentes > somaDosUsos(turno,'reagentes')) {
    return ['livre', ...disponiveis];
  }
  const estado=estadoDasSubclasses(ficha,turno);
  if(!estaPreparada(ficha,regras,magia.id,origem)||!podeConjurar(regras,magia,origem)) return [];
  const classe=regras.porClasse[origem];
  const arcano=classe.arcanos?.indexOf(magia.id)??-1;
  if(arcano>=0) return estado.recursos[recursosArcanos[arcano]]?.saldo>0?[recursosArcanos[arcano]]:[];
  const assinatura=classe.assinaturas?.indexOf(magia.id)??-1;
  const gratis=[...(assinatura>=0&&estado.recursos[recursosAssinaturas[assinatura]]?.saldo>0?[recursosAssinaturas[assinatura]]:[]),
    ...(origem==='mago'&&classe.nivel>=18&&[1,2].includes(magia.nivel)&&ficha.escolhasCombate.maestrias[magia.nivel-1]===magia.id&&
      magia.classes.includes('mago')?['maestriaMagia']:[])];
  const primal=classe.magiasPrimal[magia.id];
  if(primal&&estado.recursos[primal]?.saldo>0) gratis.push(primal);
  return [...gratis,...custosOrigemMF(ficha,regras,estado.efeitos,estado.recursos,magia,origem,saldoFeiticaria(ficha,turno)),...disponiveis];
}

export function bloqueioConjuracao(magia, turno, tipo = tipoDeConjuracao(magia)) {
  if (!magia) return '';
  if ((tipo === 'bonus' && (acoesPrincipais(turno).some(acao => acao.magiaNivel > 0) || turno?.reacao?.noMesmoTurno)) ||
      (magia.nivel > 0 && tipo === 'acao' && turno?.bonus?.magiaNivel !== undefined)) {
    return 'Com uma magia de ação bônus, a outra magia do turno precisa ser um truque de uma ação.';
  }
  return '';
}

export function saldoCanal(regras, turno) {
  return regras.canal - somaDosUsos(turno, 'canal') -
    [...ataquesDoTurno(turno),...(turno?.danos||[])].reduce((s,linha)=>s+Number(linha.canalAtaque||0),0);
}

export function ativarSurto(ficha, turno) {
  exigirAcao(ficha, turno);
  const regras = calcular(ficha);
  const selvagem=Boolean(estadoDasSubclasses(ficha,turno).efeitos.surtoAcao);
  if (turno?.aplicado || turno?.surtoAtivado || !regras.surto&&!selvagem) throw Error('A ação extra está indisponível.');
  if(selvagem) return {linhas:[],gasto:0,cura:false,...turno,surtoAtivado:true,surtoSelvagemMF:true,surtoNota:'Uma ação adicional do Surto de Magia Selvagem.'};
  const gue = regras.porClasse.guerreiro;
  const surtoNota = gue.subclasseId === 'cavaleiro-arcano' && gue.nivel >= 15 ? 'Investida Arcana · Pode teleportar até 9 m.' :
    gue.subclasseId === 'purple-dragon-knight' && gue.nivel >= 10 ?
      'Surto Inspirador · ' + (gue.nivel >= 18 ? 'Até dois aliados podem atacar' : 'Um aliado pode atacar') + ' usando a própria reação.' : '';
  return { linhas:[], gasto:0, cura:false, ...turno, surtoAtivado:true,surtoNota };
}

export function opcoesGolpeDivino(ficha, regras = calcular(ficha), turno = null) {
  return regras.nivelPaladino >= 2 ? espacosDisponiveis(ficha, regras, 1, turno) : [];
}

export function rolarGolpeDivino(ficha, linha, custo, alvoSobrenatural, rng = Math.random) {
  if (!linha?.acerto || !linha.corpoACorpo || !opcoesGolpeDivino(ficha).includes(custo)) {
    throw Error('Golpe Divino precisa de um acerto corpo a corpo e de um uso disponível.');
  }
  const circulo = Number(custo.replace('pacto:', ''));
  const quantidade = (Math.min(5, 1 + circulo) + Number(Boolean(alvoSobrenatural))) * (linha.critico ? 2 : 1);
  const dados = Array.from({ length: quantidade }, () => 1 + Math.floor(rng() * 8));
  return { custo, dados, dano: somar(dados)*(linha.caminhoSepulturaCB?2:1) };
}

const duracoesAlternativas = {
  'Banishing Smite': '1 minuto', 'Blinding Smite': '1 minuto', 'Searing Smite': '1 minuto',
  'Staggering Smite': '1 minuto', 'Thunderous Smite': '1 minuto', 'Wrathful Smite': '1 minuto',
  'Booming Blade': '1 rodada', Hex: '1 hora', 'Absorb Elements': '1 rodada', 'Armor of Agathys': '1 hora',
  'Shadow Blade': '1 minuto', 'Hail of Thorns': '1 minuto', 'Ensnaring Strike': '1 minuto', 'Lightning Arrow': '1 minuto',
  'Blade of Disaster': '1 minuto', 'Swift Quiver': '1 minuto', 'Dragon’s Breath': '1 minuto'
};

const duracaoEmRodadas = (magia, circulo) => {
  if (['Hex', "Hunter's Mark"].includes(magia.original) && circulo >= 3) return (circulo >= 5 ? 24 : 8) * 600;
  if (magia.original === 'Bestow Curse' && circulo >= 3) {
    if (circulo === 3) return 10;
    if (circulo === 4) return 100;
    if (circulo < 7) return 4800;
    return circulo < 9 ? 14400 : null;
  }
  if (!magia.duracao && modeloBuff(magia)?.duracao) return modeloBuff(magia).duracao;
  const duracao = magia.duracao || duracoesAlternativas[magia.original];
  const medida = /^(?:Até )?(\d+) (rodada|minuto|hora|dia)s?$/i.exec(duracao || '');
  if (medida) return Number(medida[1]) * { rodada:1, minuto:10, hora:600, dia:14400 }[medida[2].toLowerCase()];
  if (magia.concentracao || duracao === 'Até ser dissipada' || duracao === 'Especial') return null;
  return undefined;
};

export function encerrarEfeito(ficha, id) {
  const recursos = ficha.recursos;
  const compartilhada='magiaFera:'+id;
  const efeitos={...recursos.subclasses.efeitos};
  if(recursos.concentracao===id) encerrarControleDeMagia(efeitos,id);
  if(id===idVelocidade&&efeitos[compartilhada]) efeitos.letargiaFera={rodadas:2};
  delete efeitos[compartilhada];
  return normalizar({ ...ficha, recursos: { ...recursos,
    subclasses:{...recursos.subclasses,efeitos},
    concentracao: recursos.concentracao === id ? '' : recursos.concentracao,
    letargia:id === idVelocidade && velocidadePessoal(recursos) ? 2 : recursos.letargia,
    efeitos: recursos.efeitos.filter(efeito => efeito.id !== id)
  } });
}

export function avancarEfeitos(ficha, rodadas = 1) {
  const recursos = ficha.recursos;
  const efeitos = recursos.efeitos.map(efeito => ({
    ...efeito, rodadas:efeito.rodadas === null ? null : efeito.rodadas - rodadas,
    ...(efeito.reuso?.alvosUsados?.length ? {reuso:{...efeito.reuso,alvosUsados:[]}} : {}),
    ...(efeito.buff?.estado === 'espera' ? {buff:{ ...efeito.buff, estado:'' }} : {})
  })).filter(efeito => efeito.rodadas === null || efeito.rodadas > 0);
  const concentracao = efeitos.some(efeito => efeito.id === recursos.concentracao) ? recursos.concentracao : '';
  const terminouVelocidade = velocidadePessoal(recursos) && !efeitos.some(efeito=>efeito.id===idVelocidade);
  const letargia = Math.max(0,(recursos.letargia || 0) - rodadas, terminouVelocidade && rodadas === 1 ? 1 : 0);
  const efeitosMarc = Object.fromEntries(Object.entries(recursos.subclasses.efeitos)
    .map(([id,e])=>[id,{...e,rodadas:e.rodadas === null ? null : e.rodadas-rodadas}])
    .filter(([,e])=>e.rodadas === null || e.rodadas>0));
  if(!concentracao&&recursos.concentracao) encerrarControleDeMagia(efeitosMarc,recursos.concentracao);
  const fonteVelocidadeFera='magiaFera:'+idVelocidade;
  if(rodadas===1&&recursos.subclasses.efeitos[fonteVelocidadeFera]&&!efeitosMarc[fonteVelocidadeFera]) efeitosMarc.letargiaFera={rodadas:1};
  const acabouFuria = recursos.furiaRodadas>0 && recursos.furiaRodadas<=rodadas;
  if (acabouFuria) for (const id of efeitosDuranteFuria) delete efeitosMarc[id];
  return normalizar({ ...ficha,
    exaustao:ficha.exaustao+Number(acabouFuria&&!!recursos.subclasses.efeitos.frenesi),
    pvTemp:acabouFuria&&recursos.subclasses.efeitos.espinhosTemp||recursos.subclasses.efeitos.tumbaLevistus?.dado&&!efeitosMarc.tumbaLevistus?0:ficha.pvTemp,
    recursos: { ...recursos, concentracao, efeitos, letargia,
    subclasses:{...recursos.subclasses,efeitos:efeitosMarc},
    furiaRodadas:Math.max(0, recursos.furiaRodadas - rodadas) } });
}

export function efeitosDoTurno(ficha, turno) {
  let { concentracao, alvoPessoal } = ficha.recursos;
  let letargia = ficha.recursos.letargia || 0;
  let furiaRodadas = ficha.recursos.furiaRodadas || 0;
  const subclasses = {...ficha.recursos.subclasses,efeitos:{...ficha.recursos.subclasses.efeitos}};
  let armaConvocada = '';
  const preparar = efeito => ({...efeito, ...turno?.preparos?.[efeito.id]});
  let efeitos = ficha.recursos.efeitos.map(preparar);
  const eventosFamiliar=[];
  const encerrarCompartilhada=id=>{
    if(id) encerrarControleDeMagia(subclasses.efeitos,id);
    if(id===idVelocidade&&subclasses.efeitos['magiaFera:'+id]) subclasses.efeitos.letargiaFera={rodadas:2};
    delete subclasses.efeitos['magiaFera:'+id];
  };
  if(turno?.moveuPersonagem) delete subclasses.efeitos.umaComSombras;
  const mudar = ({id, encerrar, reuso, ...buff}) => {
    if (encerrar) {
      if (id === idVelocidade && velocidadePessoal({concentracao,alvoPessoal,efeitos})) letargia = 2;
      efeitos = efeitos.filter(efeito => efeito.id !== id);
      if (concentracao === id) { concentracao = ''; alvoPessoal = false; }
      encerrarCompartilhada(id);
    } else {
      efeitos = efeitos.map(efeito => efeito.id === id ? { ...efeito,
        ...(reuso ? {reuso:{...efeito.reuso,...reuso}} : {}),
        ...(Object.keys(buff).length ? {buff:{...efeito.buff,...buff}} : {}) } : efeito);
    }
  };
  const conjurar = uso => {
    if (!uso) return;
    if(uso.acao||uso.id&&uso.id!=='sub:umaComSombras') delete subclasses.efeitos.umaComSombras;
    if((uso.acao||uso.id)&&uso.id!=='sub:desaparecerPatrulheiro') delete subclasses.efeitos.camuflagemPatrulheiro;
    if(uso.id==='sub:tumbaLevistus'){delete subclasses.efeitos.mantoMoscas;delete subclasses.efeitos.umaComSombras;}
    if(uso.focoMF||uso.focoCB){
      if(concentracao) mudar({id:concentracao,encerrar:true});
      for(const id of focosDeClasse) delete subclasses.efeitos[id];
    }
    if (uso.armaConvocada) armaConvocada = uso.armaConvocada;
    if (uso.ativouSagrada) alterarEfeitoMarcial(subclasses.efeitos,efeitoMarcial('armaSagrada',armaConvocada || chaveArma(ficha)));
    if (uso.acao === 'nimbus') alterarEfeitoMarcial(subclasses.efeitos,efeitoMarcial('nimbus'));
    for (const efeito of uso.efeitosDeClasse || []) alterarEfeitoMarcial(subclasses.efeitos,efeito);
    if (uso.magiaNivel!==undefined) {
      delete subclasses.efeitos.mantoSombras;
      delete subclasses.efeitos.luaNovaOculta;
      delete subclasses.efeitos.surtoInvisivel;
      delete subclasses.efeitos.mantoTrapaceiro;
      delete subclasses.efeitos.fugaNebulosa;
      if (uso.magiaHostil || uso.linhas?.some(l=>l.dano||l.resistenciaProvocada)) delete subclasses.efeitos.tranquilidade;
    }
    if (uso.id === 'furia') {
      if (concentracao) mudar({id:concentracao, encerrar:true});
      for(const id of focosDeClasse) delete subclasses.efeitos[id];
      furiaRodadas = 10;
    }
    if (uso.id === 'fimFuria') {
      furiaRodadas = 0;
      for (const id of efeitosDuranteFuria) delete subclasses.efeitos[id];
    }
    if (uso.concentracao) {
      for(const id of focosDeClasse) delete subclasses.efeitos[id];
      if (concentracao === idVelocidade && alvoPessoal) letargia = 2;
      efeitos = efeitos.filter(efeito => efeito.id !== concentracao);
      encerrarCompartilhada(concentracao);
      concentracao = uso.concentracao;
      alvoPessoal = uso.alvoPessoal;
    }
    if (uso.encerrouAoConjurar && concentracao === uso.concentracao) { concentracao = ''; alvoPessoal = false; }
    if (uso.efeitoAtivo) {
      efeitos = efeitos.filter(efeito => efeito.id !== uso.efeitoAtivo.id);
      efeitos.push(preparar(uso.efeitoAtivo));
    }
  };
  const impactos = linhas => linhas.forEach(linha => {
    if(linha.focoCB) conjurar({focoCB:true});
    if(linha.magiaDoEfeitoMF) conjurar(linha.magiaDoEfeitoMF);
    linha.mudancas?.forEach(mudar);
    if(linha.eventoFamiliar) eventosFamiliar.push(linha.eventoFamiliar);
    const alvo = nomeAlvo(linha.alvo);
    const sofreuDano=linha.dano&&linha.valor>0;
    if(alvo&&!linha.externo&&(sofreuDano||typeof linha.acerto==='boolean')&&alvoIgual(alvo,subclasses.efeitos.segredosSombra?.alvo))
      delete subclasses.efeitos.segredosSombra;
    if (alvo && sofreuDano) {
      encerrarControlePorDano(subclasses.efeitos,alvo);
      delete subclasses.efeitos[marcaDoAnjo(alvo)];
      for(const id of ['olharHipnotico','estaseMomentanea']) if(alvoIgual(alvo,subclasses.efeitos[id]?.alvo)) delete subclasses.efeitos[id];
      for(const id of ['encantadoGlamour','palavrasTerror','abjuracaoArcana'])
        if(alvoIgual(alvo,subclasses.efeitos[id]?.alvo)&&!(id==='abjuracaoArcana'&&subclasses.efeitos[id].dado)) delete subclasses.efeitos[id];
      for(const id of ['naturezaCB','ordemCB']) delete subclasses.efeitos[marcaCB(id,alvo)];
    }
    for (const efeito of linha.efeitosDeClasse || []) alterarEfeitoMarcial(subclasses.efeitos,efeito);
    if (!linha.externo&&!linha.companheiro && (linha.ataqueArma || linha.total!==undefined && typeof linha.acerto==='boolean')) {
      delete subclasses.efeitos.mantoSombras;
      delete subclasses.efeitos.tranquilidade;
      delete subclasses.efeitos.luaNovaOculta;
      delete subclasses.efeitos.surtoInvisivel;
      delete subclasses.efeitos.mantoTrapaceiro;
      delete subclasses.efeitos.fugaNebulosa;
      delete subclasses.efeitos.escondidoPatrulheiro;
    }
    if(!linha.externo&&sofreuDano) delete subclasses.efeitos.tranquilidade;
  });
  const impactosExternos=(turno?.recebidos||[]).flatMap((original,i)=>{
    const l=danoAposReacao(turno,original,i);
    return l.danoContraOutra&&l.alvoExterno&&l.valor>0?
      [{alvo:l.alvoExterno,dano:true,valor:l.valor,momentoSaude:l.momentoSaude,externo:true}]:[];
  });
  const registros=[...(turno?.danos||[]),...impactosExternos];
  const livres=registros.filter(l=>Number.isFinite(l.momentoSaude)).sort((a,b)=>a.momentoSaude-b.momentoSaude);
  const semHorario=registros.filter(l=>!Number.isFinite(l.momentoSaude));
  let indiceLivre=0;
  const ate=momento=>{
    while(indiceLivre<livres.length&&livres[indiceLivre].momentoSaude<momento) impactos([livres[indiceLivre++]]);
  };
  const impactarLinhas=linhas=>{
    for(const linha of linhas){ate(linha.momentoSaude);impactos([linha]);}
  };
  const usar = uso => { ate(uso.momentoSaude); conjurar(uso); impactarLinhas(uso.linhas || []); };
  if (turno) {
    const usos = [
      [turno.bonus, turno.bonusAntesDaAcao, turno.bonusDepoisDe, turno.bonusOrdem || 0, turno.bonusNoSurto],
      [turno.reacao, turno.reacaoAntesDaAcao, turno.reacaoDepoisDe, turno.reacaoOrdem || 0, turno.reacaoNoSurto],
      [turno.velocidade, turno.velocidadeAntesDaAcao, turno.velocidadeDepoisDe, turno.velocidadeOrdem || 0, turno.velocidadeNoSurto]
    ].filter(([uso]) => uso);
    for (const acao of acoesPrincipais(turno)) {
      const linhas = acao.linhas || [];
      const fase = usos.filter(uso => Boolean(uso[4]) === (acao === turno.acaoSurto));
      fase.filter(([,antes]) => antes).sort((a,b)=>a[3]-b[3]).forEach(([uso]) => usar(uso));
      if (acao.acao) {
        const focoContinuo = efeitos.find(efeito => efeito.id === concentracao && magias.some(magia =>
          magia.id === efeito.id && ['Witch Bolt','Enervation'].includes(magia.original)));
        if (focoContinuo && !acao.acao.startsWith('efeito:' + focoContinuo.id + ':')) mudar({id:focoContinuo.id,encerrar:true});
      }
      ate(acao.momentoSaude);
      conjurar(acao);
      let inicio = 0;
      for (const [uso,,pos] of fase.filter(([,antes]) => !antes).sort((a,b) => (a[2] ?? linhas.length) - (b[2] ?? linhas.length) || a[3]-b[3])) {
        const fim = pos ?? linhas.length;
        impactarLinhas(linhas.slice(inicio, fim));
        usar(uso);
        inicio = fim;
      }
      impactarLinhas(linhas.slice(inicio));
    }
    ate(Infinity);
    impactos(semHorario);
    if(turno.moveuPersonagem||turno.acao||turno.velocidade||turno.reacao||turno.bonus&&turno.bonus.id!=='sub:desaparecerPatrulheiro')
      delete subclasses.efeitos.camuflagemPatrulheiro;
    for(const evento of eventosFamiliar.sort((a,b)=>a.ordem-b.ordem)){
      const ativo=efeitos.find(e=>e.id===evento.id&&e.invocacao?.forma===evento.forma);
      if(!ativo) continue;
      const pv=ativo.reuso?.pvFamiliar??evento.maximo;
      if(pv>0) mudar({id:evento.id,reuso:{pvFamiliar:Math.max(0,Math.min(evento.maximo,pv+evento.variacao))}});
    }
    if(turno.perdeuConcentracaoCB&&!turno.reacao?.salvouConcentracao){
      for(const id of focosDeClasse) delete subclasses.efeitos[id];
      if(concentracao) mudar({id:concentracao,encerrar:true});
    }
    if (subclasses.efeitos.veuPsi && registrosMarciais(turno).some(l=>l.dano&&l.valor>0 || l.resistenciaProvocada))
      delete subclasses.efeitos.veuPsi;
  }
  const empunhada = armaConvocada || chaveArma(ficha);
  const armaSagrada = subclasses.efeitos.armaSagrada?.alvo === empunhada ? empunhada : '';
  return { concentracao, alvoPessoal, efeitos, letargia, furiaRodadas, subclasses, armaSagrada,armaConvocada };
}

export function estadoVelocidade(ficha, turno) {
  const estado = efeitosDoTurno(ficha, turno?.aplicado ? null : turno);
  return { ativa:Boolean(velocidadePessoal(estado)), letargia:estado.letargia };
}

export function receberVelocidade(ficha) {
  if (estadoVelocidade(ficha).ativa) return ficha;
  const efeitos = [...ficha.recursos.efeitos.filter(efeito=>efeito.id!==idVelocidade),
    {id:idVelocidade, rodadas:10, externo:true}];
  return normalizar({...ficha, recursos:{...ficha.recursos,efeitos}});
}

export function estadoSurpresa(ficha,turno){
  if(!turno?.surpresa||turno.aplicado) return {bloqueada:false,podeFuria:false,instinto:false};
  const r=calcular(ficha), efeitos=estadoDasSubclasses(ficha,turno).efeitos;
  const incapacitado=turno.incapacitadoNaSurpresa||!ficha.pv||efeitos.tumbaLevistus;
  if(!incapacitado&&(ficha.escolhasMarciais.runas?.includes('tempestade')||r.infusoesAtivas?.elmoProntidao))
    return {bloqueada:false,podeFuria:false,instinto:false,evitada:true};
  const antes=turno.acao||turno.reacao||turno.velocidade||turno.surtoAtivado||turno.moveuPersonagem;
  const instinto=r.nivelBarbaro>=7&&!incapacitado;
  const aberta=instinto&&turno.bonus?.id==='furia'&&turno.bonus.abriuSurpresa===true;
  return {bloqueada:!aberta,instinto,podeFuria:instinto&&!turno.bonus&&!antes&&r.furia>0&&!ficha.recursos.furiaRodadas};
}

function exigirAcao(ficha, turno, acao) {
  const surpresa=estadoSurpresa(ficha,turno);
  if(surpresa.bloqueada&&!(acao==='furia'&&surpresa.podeFuria)) throw Error('Você está surpreso. '+(surpresa.podeFuria?
    'Use Fúria como a primeira coisa neste turno para agir com Instinto Selvagem.':'Encerre o primeiro turno para voltar a agir.'));
  const estado = efeitosDoTurno(ficha,turno?.aplicado ? null : turno);
  if(estado.subclasses.efeitos.tumbaLevistus) throw Error('A Tumba de Levistus impede agir até o fim deste turno.');
  if (estado.letargia) throw Error('A letargia de Velocidade impede agir até depois do seu próximo turno.');
  if(estado.subclasses.efeitos.surtoPlanta||estado.subclasses.efeitos.surtoAstral) throw Error('O resultado do surto impede agir neste turno.');
  const barbaro = calcular(ficha).porClasse.barbaro;
  const alemMorte = estado.furiaRodadas && barbaro?.subclasseId==='fanatico' && barbaro.nivel>=14;
  if ((!ficha.pv && !estado.subclasses.efeitos.turnoAntesMorte && !alemMorte) ||
      (ficha.falhasMorte>=3 && !alemMorte) || ficha.exaustao>=6) throw Error('Seu personagem está sem condições de agir.');
}

const idsDeAcaoQueAtacam = new Set(['arma','arma-sombria','sub:soproMonge','sub:cederPrimal','sub:truqueLamina']);
const idTelecinese = magias.find(m=>m.original==='Telekinesis')?.id;
const arcoDaFicha = ficha => ['arcoCurto','arcoLongo'].includes(baseArma(ficha));
const usarVantagem = modo => modo === 'desvantagem' ? 'normal' : 'vantagem';
const usaDesvantagem = modo => modo === 'vantagem' ? 'normal' : 'desvantagem';
const d = (lados,rng) => 1+Math.floor(rng()*lados);
const dados = (q,lados,rng) => Array.from({length:q},()=>d(lados,rng));
const somar = numeros => numeros.reduce((total,n)=>total+n,0);

function testeDeHabilidade(teste, mod, cd, modo, rng, piso=0) {
  const rolagem = dados(modo === 'vantagem' || modo === 'desvantagem' ? 2 : 1,20,rng);
  const natural = modo === 'vantagem' ? Math.max(...rolagem) : Math.min(...rolagem);
  const total = Math.max(piso,natural)+mod;
  return {total,rolagem,natural,resistiu:total>=cd,detalhe:teste+' · d20 ['+rolagem.join(', ')+']'+(piso>natural?' → '+piso:'')+
    ' '+sinal(mod)+' = '+total+' · CD '+cd};
}

export function acoesDeSubclasse(ficha,turno,economia) {
  const regras = calcular(ficha);
  const {efeitos,recursos} = estadoDasSubclasses(ficha,turno);
  const furia = efeitosDoTurno(ficha,turno?.aplicado?null:turno).furiaRodadas;
  const fichasAlma = efeitos.fichasAlma?.dado || 0;
  if (fichasAlma) recursos.fichasAlma = {saldo:fichasAlma};
  const cd = saldoCanal(regras,turno);
  const marcados = Object.entries(ficha.recursos.subclasses.efeitos).filter(([chave,efeito])=>
    chave.startsWith('cavaleiro:') && efeito.rodadas===1).map(([,e])=>e.alvo);
  const presos = Object.entries(efeitos).filter(([chave])=>chave.startsWith('fogo:')).map(([,e])=>e.alvo);
  const lista = poderesDeSubclasse(regras,ficha,efeitos);
  const patrulheiro=regras.porClasse.patrulheiro;
  if(patrulheiro?.nivel>=3&&!temOpcional(ficha,'conscienciaPrimalTasha')) lista.conscienciaPrimitiva={
    nome:'Consciência Primitiva',economia:'acao',tasha:true,slotMinimoMP:1,slotSomenteRanger:true,conscienciaPrimitiva:true,
    efeito:'Gaste um espaço e registre os tipos de criaturas cuja presença o mestre confirmou na região.'};
  if(patrulheiro?.nivel>=8) lista.passoDaTerra={nome:'Passo da Terra · Travessia',economia:'livre',tasha:true,passoDaTerra:true,
    efeito:'Calcule o deslocamento consumido por um trecho de terreno difícil. Plantas comuns não impõem custo extra nem ferem você ao atravessar.'};
  if(patrulheiro?.nivel>=10&&!temOpcional(ficha,'veuNatureza')) lista.camuflagemPatrulheiro={
    nome:'Esconder-se à Vista de Todos · Camuflar',economia:'livre',tasha:true,foraAcaoDBA:true,
    marcasBr:{confirmouCamuflagem:'Passei 1 minuto me camuflando com materiais naturais e me encostei numa superfície sólida'},
    efeito:'Enquanto permanecer imóvel e sem agir, some +10 à Furtividade.'};
  if(patrulheiro?.nivel>=14) lista.desaparecerPatrulheiro={nome:'Desaparecer · Esconder-se',economia:'bonus',tasha:true,alvo:true,
    desaparecerPatrulheiro:true,efeito:'Tente se esconder de uma criatura com uma ação bônus após confirmar as condições na mesa.'};
  if(patrulheiro?.nivel>=18) lista.escutarInvisivelPatrulheiro={nome:'Sentidos Selvagens · Localizar criatura',economia:'livre',
    tasha:true,alvo:true,escutarInvisivelPatrulheiro:true,efeito:'Detecte a posição de uma criatura invisível a até 9 m que não se escondeu de você.'};
  if(patrulheiro?.nivel>=17&&temOpcional(ficha,'conscienciaPrimalTasha')) lista.comungarNaturezaTasha={
    nome:'Comunhão com a Natureza',economia:'livre',tasha:true,foraAcaoDBA:true,comungarNaturezaTasha:true,
    efeito:'Registre a conjuração concluída de 1 minuto e os fatos revelados pelo mestre.'};
  if(regras.porClasse.monge?.nivel>=7){
    const condicoes=['medoPessoal:','encantoPessoal:'];
    const ativas=Object.entries(efeitos).filter(([id])=>condicoes.some(prefixo=>id.startsWith(prefixo)));
    const nomes={medoPessoal:'Amedrontado',encantoPessoal:'Enfeitiçado'};
    lista.condicaoPessoal={nome:'Registrar condição pessoal',economia:'livre',alvo:true,escolhas:nomes,
      efeito:'Registre uma condição já imposta pela mesa. No campo Alvo, informe o nome da criatura que causou a condição ou o nome do efeito.'};
    if(ativas.length) lista.menteSerena={nome:'Mente Serena',economia:'acao',
      escolhas:Object.fromEntries(ativas.map(([id,e])=>[id,nomes[id.split(':')[0]]+' · '+e.alvo])),
      efeito:'Encerre um efeito que esteja causando Enfeitiçado ou Amedrontado em você.'};
  }
  if(economia==='livre'){
    const condicoes=Object.entries(efeitos).flatMap(([id,e])=>{
      const condicao=identificarCondicao(id,e.alvo);
      return condicao?[[id,{...condicao,alvo:e.alvo}]]:[];
    });
    if(condicoes.length) lista.encerrarCondicaoCriatura={nome:'Criatura · Encerrar condição',economia:'livre',foraAcaoDBA:true,
      escolhas:Object.fromEntries(condicoes.map(([id,e])=>[id,e.alvo+' · '+rotulosCondicoes[e.tipo]])),
      marcasBr:{fimCondicaoConfirmado:'A mesa confirmou que a condição selecionada terminou'},
      efeito:'Use quando a criatura se levantar ou quando terminar o efeito selecionado.'};
    const medoComTeste=condicoes.filter(([,e])=>['presencaConquistadora','aspectoAterrador','medoDragao','torcaoFeerica'].includes(e.origem));
    if(medoComTeste.length) lista.repetirMedoCriatura={nome:'Criatura · Repetir resistência de Sabedoria',economia:'livre',foraAcaoDBA:true,
      repetirMedoCriatura:true,escolhas:Object.fromEntries(medoComTeste.map(([id,e])=>[id,e.alvo+' · '+rotulosCondicoes[e.tipo]])),
      marcasBr:{fimTurnoCriatura:'É o fim do turno da criatura',longeParaAspecto:'Se for Aspecto Aterrador, está a mais de 9 m de mim'},
      efeito:'Role Sabedoria no fim do turno da criatura para verificar se a condição termina.'};
    const magiasComTeste=condicoes.filter(([,e])=>e.magia?.repete);
    if(magiasComTeste.length) lista.repetirControleMagia={nome:'Criatura · Resistência contra magia ativa',economia:'livre',foraAcaoDBA:true,
      repetirControleMagia:true,escolhas:Object.fromEntries(magiasComTeste.map(([id,e])=>[id,e.alvo+' · '+rotulosCondicoes[e.tipo]+' · '+nomesResistencia[e.magia.teste]])),
      marcasBr:{fimTurnoCriatura:'É o fim do turno da criatura'},
      efeito:'Em caso de sucesso, a magia termina para a criatura selecionada.'};
    const criaturas=[...new Set(Object.values(efeitos).flatMap(e=>e.alvo&&condicoesDaCriatura(efeitos,e.alvo).size?[e.alvo]:[]))];
    if(criaturas.length) lista.movimentoDaCriatura={nome:'Criatura · Calcular movimento',economia:'livre',foraAcaoDBA:true,alvo:true,
      alvosPossiveis:criaturas,movimentoDaCriatura:true,conquistaPerto:regras.porClasse.paladino?.subclasseId==='juramento-da-conquista'&&regras.nivelPaladino>=7,
      efeito:'Calcule o movimento da criatura nas condições atuais.'};
  }
  const estado=efeitosDoTurno(ficha,turno?.aplicado?null:turno);
  const maldicao=economia==='livre'&&estado.efeitos.find(e=>e.id==='srd14-bestow-curse'&&e.buff?.alvo);
  const familiar=ficha.recursos.efeitos.some(e=>e.id==='srd14-find-familiar')||estado.efeitos.some(e=>e.id==='srd14-find-familiar');
  if(economia==='livre'&&familiar&&invocacoesDoTurno(ficha,turno).some(i=>i.modelo.familiar&&i.fichaCriatura&&i.pvAtual>0))
    lista.saudeFamiliarInv={nome:'Familiar · Registrar dano ou cura',economia:'livre',defesaBr:true,
      entrada:'Dano bruto ou cura',escolhas:{dano:'Recebeu dano',cura:'Recuperou PV'},efeito:'Aplique dano sofrido ou cura ao familiar ativo.'};
  if(['Desvantagem em testes e resistências de atributo','Resistência para agir'].includes(maldicao?.buff?.escolha)){
    const perder=maldicao.buff.escolha==='Resistência para agir';
    lista.testeMaldicao={nome:perder?'Rogar Maldição · Início do turno do alvo':'Rogar Maldição · Teste do alvo',economia:'livre',
      alvo:true,alvosPossiveis:[maldicao.buff.alvo],teste:perder?'Sabedoria':atributos.find(([k])=>k===maldicao.buff.atributo)?.[1],
      avisoMaldicao:perder&&efeitos[marcaCombate('maldicaoAcao',maldicao.buff.alvo)],
      efeito:perder?'Role a resistência de Sabedoria de início de turno. Uma falha impede o alvo de usar a ação nesse turno.':
        'Resolva a jogada do atributo amaldiçoado com desvantagem.'};
  }
  if (regras.porClasse.paladino?.subclasseId==='oath-of-the-watchers' && regras.nivelPaladino===20) lista.banirBaluarte = {
    nome:'Baluarte Mortal · Banir',economia:'livre',alvo:true,exige:'baluarteMortal',teste:'Carisma',
    maximo:1,falha:'Banido ao plano natal',efeito:'Após acertar e causar dano ao alvo fora do plano natal, force resistência de Carisma.'
  };
  return Object.entries(lista).filter(([,p])=>p.economia===economia).map(([id,p])=>{
    const sp=saldoFeiticaria(ficha,turno);
    const conjInvocacao=p.slotDePacto?magias.find(m=>m.original===p.invocacaoCombate):null;
    const fontes = p.slotDePacto ? recursos[p.recurso]?.saldo>0&&conjInvocacao?espacosDePacto(ficha,regras,conjInvocacao.nivel,turno):[] : p.recurso || p.slotMinimoMP ? [
      ...(recursos[p.recurso]?.saldo>0 ? ['livre'] : []),
      ...(p.alternativo && recursos[p.alternativo]?.saldo>=(p.altKi || (id==='rasgarMente'?3:1)) &&
        (id!=='soproMonge'||!recursos.soproMonge.saldo) ? [p.alternativo] : []),
      ...(p.slotRenova ? espacosDisponiveis(ficha,regras,p.slotRenova,turno)
        .filter(k=>Number(k.replace('pacto:',''))===p.slotRenova) : []),
      ...(p.slotMinimoMP ? espacosDisponiveis(ficha,regras,p.slotMinimoMP,turno).filter(c=>!p.slotSomenteRanger||!c.startsWith('pacto:')):[]),
      ...(p.alternativoSP && sp>=p.alternativoSP ? ['feiticariaMF'] : [])
    ] : [];
    let aviso = p.avisoMaldicao ? 'Este início de turno já foi resolvido.' : p.canal && cd<=0 ? 'Canalizar Divindade está esgotado.' :
      (p.recurso || p.slotMinimoMP) && !fontes.length ? 'O recurso está esgotado.' : p.exige && !efeitos[p.exige] ? 'Ative o efeito necessário primeiro.' : '';
    if (!aviso && p.br) aviso = avisoPoderBr(id,p,ficha,turno,{efeitos,recursos,furia,
      ataques:ataquesDoTurno(turno),acoes:acoesPrincipais(turno)});
    if (!aviso && p.mp) aviso = avisoPoderMP(id,p,{regras,ficha,turno,efeitos,recursos,furia,
      ataques:ataquesDoTurno(turno),acoes:acoesPrincipais(turno)});
    if(id==='miraFirme'&&turno?.moveuPersonagem) aviso='Você já se moveu neste turno.';
    if(id==='ataqueImpulsionado'&&![...acoesPrincipais(turno),turno?.velocidade].some(usouKiNaAcao)) aviso='Gaste ki como parte de uma ação neste turno primeiro.';
    if(id==='curaAcelerada'&&recursos.ki?.saldo<2) aviso='São necessários 2 pontos de ki.';
    if(p.escolherEspaco&&!espacosParaPoderDivino(ficha,turno).length) aviso=aviso||'Nenhum espaço gasto está dentro do limite.';
    if(p.comungarNaturezaTasha){
      const magia=magias.find(m=>m.original==='Commune With Nature');
      if(!custosMagia(ficha,regras,magia,turno,'patrulheiro').length) aviso='Nenhum espaço ou uso gratuito disponível para esta magia.';
    }
    if(id==='inspiracaoMagica'&&!Object.keys(efeitos).some(k=>k.startsWith('inspiradoCB:'))) aviso='Inspire uma criatura primeiro.';
    if(id==='intervencaoDivina'&&efeitos.intervencaoEspera?.dado) aviso='Aguarde '+efeitos.intervencaoEspera.dado+' dia(s) para pedir nova intervenção.';
    if(!aviso&&id==='concentracaoInfusao'&&!turno?.ultimoTeste?.perdeuConcentracaoCB) aviso='Registre primeiro a falha em uma resistência de concentração.';
    if(!aviso&&p.infusao==='homunculo'&&id!=='renovarHomunculo'&&fichaHomunculo(regras.infusoesAtivas,regras.porClasse.artifice,regras.mods,efeitos)?.pv===0)
      aviso='O homúnculo caiu a 0 PV. Use novamente a infusão na gema para recriá-lo.';
    if(!aviso && p.mf) aviso=avisoPoderMF(id,p,{ficha,r:regras,turno,efeitos,recursos,sp,magiasLancadas:usosDoTurno(turno)});
    if(!aviso && p.cb) aviso=avisoPoderCB(id,p,{ficha,r:regras,turno,efeitos,
      ataques:ataquesDoTurno(turno),acoes:acoesPrincipais(turno),usos:usosDoTurno(turno)});
    if(!aviso&&p.dba) aviso=avisoDBA(id,p,{r:regras,ficha,turno,efeitos,recursos,ataques:ataquesDoTurno(turno)});
    if(!aviso&&p.efeitoInvocacao){
      if(id==='tumbaLevistus'&&!turno?.recebidos?.some(l=>l.valor>0&&!l.danoContraOutra&&!l.ataque?.aliado)) aviso='Registre primeiro o dano sofrido.';
      if(id==='mantoMoscas'&&efeitos.mantoMoscas) aviso='A aura já está ativa.';
      if(['maldicaoEnlouquecedora','maldicaoImplacavel'].includes(id)&&!alvosAmaldicoados(efeitosDoTurno(ficha,turno),efeitos).length) aviso='É preciso ter um alvo amaldiçoado.';
    }
    if(!aviso&&p.acaoVelocidadeFera&&(efeitos.velocidadeFeraUsada||!efeitosCompartilhados(ficha,turno).some(m=>m.original==='Haste')))
      aviso='É preciso Velocidade compartilhada e uma ação adicional do companheiro disponível.';
    if(!aviso&&p.retiradaFera&&(efeitos.retiradaFera||efeitos.letargiaFera||!efeitosCompartilhados(ficha,turno).some(m=>m.original==='Expeditious Retreat')))
      aviso='A ação bônus da fera exige Retirada Acelerada compartilhada.';
    if(!aviso&&id==='compartilharFera'&&!magiasParaCompartilhar(ficha,turno).length) aviso='Conjure uma magia em você neste turno.';
    if(!aviso&&p.reduzirAtaque&&!turno?.recebidos?.some(l=>l.valor>0&&!l.danoContraOutra&&!l.ataque?.aliado)) aviso='Registre o dano do ataque contra você antes de usar a reação.';
    if(!aviso&&p.mestreMistico&&!(regras.somentePacto?ficha.gastos.some(Boolean):ficha.pactoGasto)) aviso='Nenhum espaço de pacto foi gasto.';
    if(!aviso&&id==='corpoVazio'&&recursos.ki?.saldo<4) aviso='Corpo Vazio exige 4 pontos de ki.';
    if(!aviso&&p.almaArtifice){
      const vida=resolverVida(ficha,turno,regras,turno?.recebidos||[]);
      if(!ficha.pv||vida.pv||vida.morteInstantanea) aviso='A reação exige cair a 0 PV sem morte instantânea nesta prévia.';
    }
    if (!aviso && p.telecinese && efeitosDoTurno(ficha,turno).concentracao!==idTelecinese) aviso = 'Concentre-se em Telecinese primeiro.';
    if (!aviso) switch (id) {
      case 'nimbusDano': if (!efeitos.nimbus) aviso = 'Ative Nimbus Sagrado primeiro.'; break;
      case 'manifestarEco': if (efeitos.manifestarEco) aviso = 'O eco já está manifestado.'; break;
      case 'trocarEco':
      case 'martirSombras': if (!efeitos.manifestarEco) aviso = 'Manifeste o eco primeiro.'; break;
      case 'recuperarPsi': if (!recursos.psi.gasto) aviso = 'Todos os dados psiônicos estão disponíveis.'; break;
      case 'magiaGuerra': if (!acoesPrincipais(turno).some(a=>a.magiaNivel!==undefined &&
        (!a.magiaNivel || regras.nivelGuerreiro>=18))) aviso = 'Use sua ação para conjurar '+(regras.nivelGuerreiro>=18?'uma magia.':'um truque.'); break;
      case 'curvarFlecha': if (!arcoDaFicha(ficha) || !ataquesDoTurno(turno).some(l=>l.flecha && l.acerto===false)) aviso = 'É preciso errar um ataque com arco antes.'; break;
      case 'punirMarca': if (!marcados.length) aviso = 'Use contra a marca do turno anterior.'; break;
      case 'golpeInspirador': if (!turno?.golpes?.some(g=>g.dano>0)) aviso = 'Aplique Golpe Divino primeiro.'; break;
      case 'almaVinganca': if (!efeitos.votoInimizade || regras.arma.distancia) aviso = 'É preciso um alvo do Voto ao alcance da arma.'; break;
      case 'previsaoRunica': if (!efeitos['runa-tempestade']) aviso = 'Invoque a Runa da Tempestade primeiro.'; break;
      case 'ferrosQuentes':
      case 'soltarGrilhoes': if (!presos.length) aviso = 'A Runa de Fogo precisa prender um alvo primeiro.'; break;
      case 'arremesso': if (!regras.arma.arremesso) aviso = 'Equipe uma arma com a propriedade Arremesso.'; break;
      case 'comandarAtaque': {
        const ataque = turno?.acaoSurto || turno;
        if (ataque?.acao && (!idsDeAcaoQueAtacam.has(ataque.acao) || ataque.linhas.length>=ataque.totalAtaques ||
            ataque.rapidoPendente)) aviso = 'É preciso ter um ataque da ação Atacar por fazer.';
        break;
      }
      case 'agarrar': {
        const ultimo = ataquesDoTurno(turno).filter(l=>(l.corpoACorpo || l.ataqueCorporal)&&!l.turnoAlheio).at(-1);
        if (!ultimo?.acerto || ultimo.manobraUsada) aviso = 'É preciso um acerto corpo a corpo recente sem outra manobra.';
        break;
      }
      case 'ataqueInspirador':
        if (!turno?.surtoAtivado) aviso = 'Ative Surto de Ação primeiro.';
        else if ((turno.danos || []).filter(l=>l.origemPoder===id).length >= (regras.nivelGuerreiro>=18?2:1)) aviso = 'O limite de aliados deste Surto já foi atingido.';
        break;
      case 'baluarteEstandarte':
        if (!turno?.danos?.some(l=>l.indomavelMental)) aviso = 'Use Indomável em uma resistência mental primeiro.';
        break;
      case 'armaVinculada':
      case 'chamarArma':
        if (!ficha.armasVinculadas.length) aviso = 'Vincule a arma em Editar ficha.';
        break;
      case 'recuperarEco':
        if (ficha.pvTemp || somaDosUsos(turno,'pvTemp') || turno?.danos?.some(l=>l.pvTemp)) aviso = 'Você já tem PV temporários.';
        break;
      case 'forcaAntesMorte': {
        const dano = (turno?.recebidos || []).at(-1);
        const antes = pvAntesDoUltimoDano(ficha,turno);
        if (!dano?.valor || antes.pv<=0 || dano.valor<antes.pv+antes.temp || dano.valor>=antes.pv+antes.temp+ficha.pvMax) {
          aviso = 'Registre o dano que leva a 0 PV, sem morte instantânea.';
        }
        break;
      }
      case 'estiloProtecao': if (!regras.defesa.usaEscudo) aviso = 'Empunhe um escudo para usar Proteção.'; break;
      case 'segundaArma':
        if (ficha.usaArmaSozinha || !acoesPrincipais(turno).some(a=>idsDeAcaoQueAtacam.has(a.acao) && a.linhas.some(l=>typeof l.acerto==='boolean'))) {
          aviso = 'Empunhe duas armas leves e faça um ataque com a primeira na ação Atacar.';
        }
        break;
    }
    return {...p,id:'sub:'+id,aviso,fontes,...(id==='punirMarca'?{alvosPossiveis:marcados}:
      p.alvosInspiradosCB?{alvosPossiveis:Object.entries(efeitos).filter(([k])=>k.startsWith('inspiradoCB:')).map(([,e])=>e.alvo)}:
      p.alvosEfeito && efeitos[p.alvosEfeito]?{alvosPossiveis:[efeitos[p.alvosEfeito].alvo]}:
      ['ferrosQuentes','soltarGrilhoes'].includes(id)?{alvosPossiveis:presos}:{})};
  });
}

function ataqueDeHabilidade(ficha,turno,opcoes,rng) {
  const recursos = {...ficha.recursos,...efeitosDoTurno(ficha,turno)};
  const simulacao = {acao:'arma',linhas:[],totalAtaques:1,ataqueConfig:opcoes};
  return rolarProximoAtaque(armarParaPrevia(ficha,recursos),simulacao,{
    historico:[...ataquesDoTurno(turno),...(opcoes.extraHistoricoMP||[])],turnoAnterior:turno,foraDeAtacar:true
  },rng);
}

const armarParaPrevia = (ficha,recursos) =>
  ({ ...(recursos.armaConvocada ? armaAlternativa(ficha, recursos.armaConvocada) : ficha), recursos });

function ataqueDoAliado(opcoes,ladosSuperioridade,rng) {
  const aliado = nomeAlvo(opcoes.nomeAliado);
  const alvo = nomeAlvo(opcoes.alvoHabilidade);
  if (!aliado || !alvo) throw Error('Informe quem faz o ataque e quem é o alvo.');
  const ca = inteiro(opcoes.ca,1,40,16);
  const acerto = inteiro(opcoes.bonusAliado,-20,40,0);
  const modo = opcoes.modo;
  const d20 = dados(['vantagem','desvantagem'].includes(modo)?2:1,20,rng);
  const natural = modo==='vantagem'?Math.max(...d20):Math.min(...d20);
  const critico = natural===20;
  const acertou = critico || (natural!==1 && natural+acerto>=ca);
  const lados = [4,6,8,10,12,20].includes(Number(opcoes.dadoAliado)) ? Number(opcoes.dadoAliado) : 8;
  const qtd = inteiro(opcoes.qtdDadosAliado,1,12,1);
  const fixo = inteiro(opcoes.danoFixoAliado,-10,30,0);
  const dano = acertou ? dados(qtd*(critico?2:1),lados,rng) : [];
  const superior = acertou && ladosSuperioridade ? dados(critico?2:1,ladosSuperioridade,rng) : [];
  const bruto = acertou ? Math.max(0,somar(dano)+somar(superior)+fixo) : 0;
  return {nome:aliado+' → '+alvo,alvo,acerto:acertou,critico,companheiro:true,dano:true,estado:critico?'Crítico':acertou?'Acertou':'Errou',
    valor:ajustarDefesa(bruto,opcoes.defesaHabilidade),
    detalhe:'d20 ['+d20.join(', ')+'] '+sinal(acerto)+' contra CA '+ca+(acertou ?
      ' · '+dano.length+'d'+lados+' ['+dano.join(', ')+'] '+sinal(fixo)+(superior.length?' · Superioridade ['+superior.join(', ')+']':''):'')};
}

function executarPoderDeSubclasse(ficha,economia,opcoes,rng) {
  const {turno} = opcoes;
  const idCompleto = opcoes.acao || opcoes.bonus || opcoes.reacao || opcoes.id;
  const poder = acoesDeSubclasse(ficha,turno,economia).find(x=>x.id===idCompleto);
  if (!poder || turno?.aplicado) throw Error('Esta habilidade não está disponível.');
  if (poder.aviso) throw Error(poder.aviso);
  const id = idCompleto.slice(4);
  if (economia==='livre' && id!=='renovarHomunculo' && id!=='saudeHomunculo' && id!=='testeMaldicao' && id!=='saudeFamiliarInv' && id!=='condicaoPessoal' && !poder.foraAcaoDBA && !poder.saudeFera && !poder.testeFera && !poder.retiradaFera && !poder.acaoVelocidadeFera && !poder.mestreMistico && !poder.foraAcaoInvocacao && !['nimbusDano','danoPavor','ferrosQuentes','soltarGrilhoes','ataqueInspirador','baluarteEstandarte'].includes(id)) {
    exigirAcao(ficha,turno);
  }
  const regras = calcular(ficha);
  const {nivelPaladino:np,nivelGuerreiro:ng,mods} = regras;
  const {efeitos,recursos} = estadoDasSubclasses(ficha,turno);
  let eventoEscudo;
  if(id==='escudoEspiritual'&&opcoes.usarDanoAliadoRegistrado){
    const indice=turno?.recebidos?.findLastIndex(l=>l.valor>0&&(l.danoContraOutra||l.ataque?.aliado))??-1;
    if(indice<0||!opcoes.confirmouEscudoAliado) throw Error('Registre o dano de outra criatura visível a até 9 m e confirme o alcance.');
    const linha=turno.recebidos[indice];
    eventoEscudo={indice,linha};
    opcoes={...opcoes,valorHabilidade:linha.bruto,alvoHabilidade:linha.ataque?.fonte||linha.agressor||'Agressor',
      ataqueAliado:linha.ataque?.acertou??linha.ataqueConfirmado,marcaAncestral:linha.fontes.includes('Protetores Ancestrais')};
  }
  const alvo = nomeAlvo(opcoes.alvoHabilidade || poder.alvosPossiveis?.[0]);
  if ((poder.alvo || id === 'curvarFlecha') && !alvo && id !== 'almaVinganca') throw Error('Informe o nome do alvo.');
  if (poder.alvosPossiveis && !poder.alvosPossiveis.some(nome=>alvoIgual(alvo,nome))) throw Error('Escolha um alvo elegível.');
  const mod = inteiro(opcoes.testeMod,-20,30,0);
  const entrada = Number(opcoes.valorHabilidade);
  const cd = id.startsWith('runa-') || id==='soltarGrilhoes' ? 8+regras.prof+mods.con : regras.porClasse.paladino?.cd;
  if (poder.entrada && !(poder.homunculoVida&&opcoes.escolhaBr==='reparar') && (opcoes.valorHabilidade==='' || !Number.isInteger(entrada) ||
    entrada<(['escudoRunico','previsaoRunica','estiloProtecao','auraTempestade','soltarSurto','talentoPsi','defenderMare','esquivaObscura','escaparHorda',
      'portentoAlheio','restaurarEquilibrio','deslocarCronal','dobrarSorte','favorDeusesExterno','deflexaoArcana'].includes(id)||poder.compararCB?-20:0) || entrada>9999)) {
    if (!['auraTempestade','soltarSurto'].includes(id)) throw Error('Informe um valor válido para a habilidade.');
  }
  const exigeFonte=poder.recurso||poder.slotMinimoMP;
  const fonte = exigeFonte ? opcoes.fonteHabilidade || poder.fontes[0] : '';
  if (exigeFonte && !poder.fontes.includes(fonte)) throw Error('Escolha um recurso disponível para a habilidade.');
  const uso = {id:idCompleto,linhas:[],cura:false,nota:poder.efeito,
    ...(poder.canal ? {canal:1} : {}),
    ...(fonte==='livre' ? {gastosSubclasse:[poder.recurso]} : fonte===poder.alternativo && fonte ?
      {gastosSubclasse:[fonte]} : fonte?.startsWith('pacto:') ? {gastoPacto:Number(fonte.slice(6))} : fonte ? {gasto:Number(fonte)} : {})};
  if(id==='intervencaoDivina'){
    const nivel=regras.porClasse.clerigo.nivel;
    const dado=nivel===20?null:d(100,rng);
    const passou=nivel===20||dado<=nivel;
    return {...uso,linhas:[{nome:poder.nome,valor:0,estado:passou?'Intervenção concedida':'Sem intervenção',
      detalhe:[dado===null?'Sucesso automático de nível 20':'d100 ['+dado+'] contra nível '+nivel,
        passou?'O mestre estabelece o auxílio.':'Tente novamente após um descanso longo.'].join(' · ')}],
      efeitosDeClasse:passou?[{id:'intervencaoEspera',rodadas:null,dado:7}]:[]};
  }
  if(poder.tasha) return resolverOpcionalTasha(ficha,turno,regras,efeitos,poder,id,opcoes,uso,alvo,rng);
  if(poder.infusao) return resolverInfusao(ficha,turno,regras,efeitos,poder,id,opcoes,uso,alvo,rng);
  if(id==='encerrarCondicaoCriatura'){
    if(!opcoes.fimCondicaoConfirmado||!Object.hasOwn(poder.escolhas,opcoes.escolhaBr)) throw Error('Confirme que a condição selecionada terminou.');
    return {...uso,efeitosDeClasse:[{id:opcoes.escolhaBr,encerrar:true}],nota:poder.escolhas[opcoes.escolhaBr]+' · condição encerrada.'};
  }
  if(poder.repetirMedoCriatura){
    const chave=opcoes.escolhaBr, registro=efeitos[chave];
    if(!registro||!Object.hasOwn(poder.escolhas,chave)||!opcoes.fimTurnoCriatura) throw Error('Escolha uma condição ativa e confirme o fim do turno da criatura.');
    if(identificarCondicao(chave,registro.alvo).origem==='aspectoAterrador'&&!opcoes.longeParaAspecto)
      throw Error('Aspecto Aterrador só permite nova resistência a mais de 9 m de você.');
    if(turno?.danos?.some(l=>l.medicaoMedo===chave)) throw Error('Esta resistência já foi registrada para a criatura.');
    const teste=testeDeHabilidade('Sabedoria',inteiro(opcoes.testeMod,-20,30,0),registro.dado,opcoes.modoTesteHabilidade,rng);
    return {...uso,linhas:[{...teste,nome:registro.alvo,alvo:registro.alvo,valor:0,medicaoMedo:chave,estado:teste.resistiu?'Condição encerrada':rotulosCondicoes[identificarCondicao(chave,registro.alvo).tipo],
      efeitosDeClasse:teste.resistiu?[{id:chave,encerrar:true}]:[]}]};
  }
  if(poder.repetirControleMagia){
    const id=opcoes.escolhaBr, registro=efeitos[id];
    if(!registro||!Object.hasOwn(poder.escolhas,id)||!opcoes.fimTurnoCriatura) throw Error('Escolha uma condição ativa e confirme o fim do turno da criatura.');
    if(turno?.danos?.some(l=>l.resistenciaMagiaAtiva===id)) throw Error('Esta resistência já foi registrada para a criatura nesta rodada.');
    const {tipo,magia}=identificarCondicao(id,registro.alvo);
    const perdicao=afetadoPorPerdicao(efeitosDoTurno(ficha,turno),registro.alvo)?d(4,rng):0;
    const mod=inteiro(opcoes.testeMod,-20,30,0)-perdicao;
    const teste=testeDeHabilidade(nomesResistencia[magia.teste],mod,registro.dado,opcoes.modoTesteHabilidade,rng);
    return {...uso,linhas:[{...teste,nome:registro.alvo,alvo:registro.alvo,valor:0,resistenciaMagiaAtiva:id,
      estado:teste.resistiu?'Condição encerrada':rotulosCondicoes[tipo],
      efeitosDeClasse:teste.resistiu?[{id,encerrar:true}]:[]}]};
  }
  if(poder.movimentoDaCriatura){
    const condicoes=condicoesDaCriatura(efeitos,alvo);
    const conquista=poder.conquistaPerto&&opcoes.naAuraConquista&&condicoes.has('amedrontado')&&ficha.pv>0&&!efeitos.tumbaLevistus;
    const deslocamento=conquista||condicoes.has('deslocamentoZero')?0:inteiro(opcoes.deslocamentoCriatura,0,300,9);
    const teme=condicoes.has('amedrontado');
    const impedido=teme&&opcoes.aproximaFonteMedo;
    const custo=condicoes.has('caido')?2:1;
    const pode=impedido?0:deslocamento/custo;
    const motivo=conquista?'Aura de Conquista · deslocamento zero':impedido?'Amedrontado · não pode se aproximar voluntariamente':
      custo===2?'Caído · rastejar custa o dobro':condicoes.has('deslocamentoZero')?'Deslocamento zero':'Movimento disponível';
    return {...uso,nota:alvo+' · '+pode.toLocaleString('pt-BR')+' m · '+motivo};
  }
  if(id==='condicaoPessoal'){
    if(!Object.hasOwn(poder.escolhas,opcoes.escolhaBr)) throw Error('Escolha a condição aplicada na mesa.');
    return {...uso,efeitosDeClasse:[{id:marcaCombate(opcoes.escolhaBr,alvo),alvo,rodadas:null}],nota:poder.escolhas[opcoes.escolhaBr]+' · '+alvo};
  }
  if(id==='menteSerena'){
    if(!Object.hasOwn(poder.escolhas,opcoes.escolhaBr)) throw Error('Escolha o efeito que será encerrado.');
    return {...uso,efeitosDeClasse:[{id:opcoes.escolhaBr,encerrar:true}],nota:'Mente Serena · encerrou '+poder.escolhas[opcoes.escolhaBr]};
  }
  if(id==='toquePurificador'){
    const eu=opcoes.escolhaBr!=='aliado';
    if(!eu&&(!alvo||!opcoes.alvoVoluntarioToque)) throw Error('Confirme o alvo voluntário ao alcance do toque.');
    const idMagia=eu?opcoes.magiaToque:opcoes.magiaToqueAliado;
    const magia=magias.find(m=>m.id===idMagia);
    if(!magia||eu&&!magiasParaToquePurificador(ficha,turno).some(m=>m.id===magia.id))
      throw Error('Selecione a magia a encerrar.');
    const nome=eu?ficha.nome:alvo;
    return {...uso,linhas:[{nome,valor:0,estado:'Magia encerrada',detalhe:magia.nome+' · Toque Purificador',
      ...(eu?{mudancas:[{id:magia.id,encerrar:true}]}:{})}]};
  }
  if(id==='testeMaldicao'){
    const maldicao=maldicaoDoAlvo(efeitosDoTurno(ficha,turno),alvo);
    const perder=maldicao.escolha==='Resistência para agir';
    const cd=perder?maldicao.cd:inteiro(opcoes.ca,1,60,15);
    const teste=testeDeHabilidade(poder.teste,mod,cd,perder?opcoes.modoTesteHabilidade:usaDesvantagem(opcoes.modoTesteHabilidade),rng);
    const idMarca=marcaCombate('maldicaoAcao',alvo);
    return {...uso,linhas:[{nome:alvo,valor:0,detalhe:teste.detalhe,estado:perder?
      teste.resistiu?'Pode usar a ação':'Perde a ação neste turno':teste.resistiu?'Passou':'Falhou'}],
      efeitosDeClasse:perder?[{id:idMarca,rodadas:1,alvo,dado:Number(!teste.resistiu)}]:[]};
  }
  if(id==='resistirFamiliarInv'||id==='saudeFamiliarInv') return resolverVidaFamiliar(ficha,turno,poder,id,uso,opcoes);
  if(id==='esquivarBasico'||id==='contraencanto') return {...uso,efeitosDeClasse:[efeitoMarcial(id)]};
  if(id==='corpoVazio') return {...uso,gastosSubclasse:gastarKi(4),efeitosDeClasse:[efeitoMarcial(id)]};
  if(poder.mestreMistico){
    if(!opcoes.suplicouPatrono) throw Error('Confirme que passou 1 minuto suplicando ao patrono.');
    return {...uso,recuperarPacto:true,nota:'Mestre Místico · Todos os espaços da Magia de Pacto recuperados.'};
  }
  if(poder.efeitoInvocacao){
    if(id==='domProtetores'&&!nomesDoLivro(ficha,regras).some(n=>alvoIgual(n,alvo))) throw Error('O aliado precisa estar inscrito no livro.');
    return resolverInvocacao({id,poder,opcoes,uso,alvo,efeitos,regras,turno,rng,estado:efeitosDoTurno(ficha,turno),
      temFamiliar:invocacoesDoTurno(ficha,turno).some(i=>i.modelo.familiar&&i.invocacao?.corrente&&i.pvAtual>0),efeito:efeitoMarcial});
  }
  if(poder.invocacaoCombate){
    const magia=magias.find(m=>m.original===poder.invocacaoCombate);
    if(!magia) throw Error('Magia indisponível no compêndio.');
    if(magia.original==='Mage Armor'&&regras.defesa.usaArmadura) throw Error('Armadura Arcana exige um alvo sem armadura.');
    if(poder.tempo&&!opcoes.completouTempo) throw Error('Confirme que concluiu o tempo de conjuração.');
    if(poder.slotDePacto) (uso.gastosSubclasse??=[]).push(poder.recurso);
    if(poder.carceri){
      if(!opcoes.confirmaCarceri) throw Error('Confirme o tipo da criatura para Correntes de Cárceri.');
      if(efeitos[marcaCarceri(alvo)]) throw Error('Você já usou as correntes nessa criatura desde o último descanso longo.');
      (uso.efeitosDeClasse??=[]).push({id:marcaCarceri(alvo),alvo,rodadas:null});
    }
    const alvos=(opcoes.alvosHabilidade||[]).filter(a=>a.nome);
    const efetivo=uso.gasto||uso.gastoPacto||magia.nivel;
    return conjurarDBA(ficha,regras,poder,magia.original,efetivo,opcoes,uso,alvos,poder.armazenadaCombate,rng);
  }
  if(poder.reduzirAtaque) return reagirAoAtaque(ficha,regras,turno,poder,opcoes,uso,alvo,rng);
  if(id==='acaoArdilosa'){
    if(!Object.hasOwn(poder.escolhas,opcoes.escolhaBr)) throw Error('Escolha Disparar, Desengajar ou Esconder-se.');
    return {...uso,nota:'Ação Ardilosa · '+poder.escolhas[opcoes.escolhaBr]+'.'};
  }
  if(poder.lampejo){
    const pessoal=opcoes.testeAnterior==='sim'&&turno?.ultimoTeste?.cd;
    const informado=opcoes.valorLampejo;
    const cdLampejo=pessoal?turno.ultimoTeste.cd:inteiro(opcoes.cdLampejo,1,60,15);
    const totalOriginal=pessoal?turno.ultimoTeste.valor:Number(informado);
    if(!pessoal&&(informado===''||informado==null||!Number.isInteger(totalOriginal)||totalOriginal< -30||totalOriginal>100))
      throw Error('Informe o total do teste antes de Lampejo de Genialidade.');
    const total=totalOriginal+mods.int;
    return {...uso,salvouConcentracao:Boolean(pessoal&&turno.ultimoTeste.perdeuConcentracaoCB&&total>=cdLampejo&&
        (turno.falhasConcentracao||0)<=1),
      linhas:[{nome:pessoal?ficha.nome:alvo||ficha.nome,valor:0,estado:total>=cdLampejo?'Passou':'Falhou',
        detalhe:'Lampejo de Genialidade · '+totalOriginal+' '+sinal(mods.int)+' = '+total+' · CD '+cdLampejo}]};
  }
  if(poder.almaArtifice){
    const itens=ficha.escolhasDBA.itensInfundidos.itens;
    if(itens.length&&!itens.some(i=>i.id===opcoes.encerrarInfusao)) throw Error('Escolha a infusão que termina.');
    return {...uso,curaPropria:1,encerrouInfusao:opcoes.encerrarInfusao,nota:'Uma infusão foi encerrada. Você ficou com 1 PV.'};
  }
  if(poder.dba){
    return resolverDBA({id,poder,opcoes,ficha,r:regras,turno,uso,efeitos,recursos,alvo,rng,catalogo:magias,
      tipoMagia:tipoDeConjuracao,ataques:ataquesDoTurno(turno),vida:()=>resolverVida(ficha,turno,regras,turno?.recebidos||[]),
      receber:(u,valor)=>{if(turno?.recebidos?.length) u.reducaoDBA=valor;},
      magia:(nome,n,uso,alvos,desejo)=>conjurarDBA(ficha,regras,poder,nome,n,opcoes,uso,alvos,desejo,rng),
      invocarPastor:u=>invocacaoFiel(u,opcoes),
      ataqueArmadura:()=>ataqueDeHabilidade(ficha,turno,{...opcoes,armaDBA:true,nomeAlvo:alvo,ca:inteiro(opcoes.ca,1,40,16),emOutroTurno:true},rng)});
  }
  if(poder.mf){
    if(fonte==='feiticariaMF') delete uso.gasto;
    const conjurar=(nome,circulo,config)=>conjurarPoderMF(ficha,regras,poder,nome,circulo,opcoes,config,rng);
    return resolverPoderMF({id,poder,opcoes:{...opcoes,fonteHabilidade:fonte},ficha,r:regras,turno,uso,efeitos,recursos,alvo,
      rng,barreira:efeitos.barreiraArcana?.dado||0,sp:saldoFeiticaria(ficha,turno),conjurar,magiasLancadas:usosDoTurno(turno)});
  }
  if(poder.cb){
    const magia=(nome,dados)=>conjurarPoderCB(ficha,regras,poder,nome,opcoes,uso,dados,rng);
    const ataque=()=>ataqueDeHabilidade(ficha,turno,{...opcoes,nomeAlvo:alvo,ca:inteiro(opcoes.ca,1,40,16)},rng);
    const ataqueAliado=()=>{
      const l=ataqueDoAliado(opcoes,0,rng);
      const marca=marcaCB('caminhoSepulturaCB',alvo);
      if(l.acerto&&efeitos[marca]){
        l.valor*=opcoes.defesaHabilidade==='vulneravel'?1:2;
        l.efeitosDeClasse=[{id:marca,encerrar:true}];
        l.detalhe+=' · Caminho para a Sepultura';
      }
      return l;
    };
    return resolverPoderCB({id,poder,opcoes,ficha,r:regras,turno,uso,efeitos,recursos,alvo,rng,
      ataque,ataqueAliado,magia,usos:usosDoTurno(turno),ataques:ataquesDoTurno(turno),catalogo:magias,
      canalDisponivel:saldoCanal(regras,turno)});
  }
  if (poder.br) {
    const gastarFicha = fonte==='fichasAlma' || fonte==='livre' && poder.recurso==='fichasAlma';
    if (gastarFicha) uso.gastosSubclasse = [];
    if (id==='rasgarMente' && fonte==='psiLadino') uso.gastosSubclasse = ['psiLadino','psiLadino','psiLadino'];
    const magiaRoubada = id==='rouboArcano' && magias.find(m=>m.id===opcoes.magiaRoubada);
    const resultado = resolverPoderBr({id,poder,opcoes,ficha,regras,turno,uso,efeitos,recursos,alvo,magiaRoubada,ataques:ataquesDoTurno(turno),rng});
    if (resultado) {
      if (poder.teste && resultado.linhas?.length) resultado.linhas[0].resistenciaProvocada = !opcoes.voluntario;
      if(eventoEscudo) resultado.reducaoCombate={indice:eventoEscudo.indice,momento:eventoEscudo.linha.momentoSaude,
        bruto:Math.max(0,eventoEscudo.linha.bruto-resultado.reducaoEscudoEspiritual)};
      if (gastarFicha) (resultado.efeitosDeClasse ??= []).push({id:'fichasAlma',rodadas:null,
        dado:Math.max(0,(efeitos.fichasAlma?.dado||0)-1)});
      return resultado;
    }
  }
  if (poder.mp) {
    const ataque = (campos,anteriores=[])=>ataqueDeHabilidade(ficha,turno,{...campos,ca:inteiro(campos.ca,1,40,16),
      emOutroTurno:economia==='reacao'&&!opcoes.noMesmoTurno,extraHistoricoMP:anteriores,
      gastosAntesMP:uso.gastosSubclasse},rng);
    const conjurar=(nome,adicional,config)=>conjurarPoderMP(ficha,regras,poder,nome,adicional,opcoes,config,rng);
    const resolvido=resolverPoderMP({id,poder,opcoes,ficha,regras,turno,uso,efeitos,recursos,alvo,atacar:ataque,conjurar,rng,
      magiasFera:efeitosCompartilhados(ficha,turno),companheiro:companheiroDoTurno(ficha,turno),
      ajustarCompanheiro:()=>ajustarCompanheiro(ficha,regras,turno,id,opcoes,uso,efeitos,rng)});
    if (resolvido) return resolvido;
    if(id==='contraExterminador' && !alvoIgual(alvo,efeitos.presaExterminador?.alvo)) throw Error('O contra-ataque precisa ter como alvo sua presa.');
  }
  const dadoManobra = recursos[fonte==='tecnicaSuperior'?'tecnicaSuperior':'superioridade']?.dado;
  if (Object.hasOwn(poder,'rodadas')) uso.efeitosDeClasse = [efeitoMarcial(id,alvo,id==='finta'?d(dadoManobra,rng):undefined)];
  if (id==='finta') uso.efeitosDeClasse[0].lados = dadoManobra;
  if (id==='comandarAtaque') {
    return {...uso,cedeuAtaque:true,linhas:opcoes.aliadoAtaca?[ataqueDoAliado(opcoes,dadoManobra,rng)]:[],
      nota:opcoes.aliadoAtaca?'O aliado usou a própria reação para este ataque.':'O aliado pode usar a própria reação para atacar e somar um dado de superioridade.'};
  }
  if (id==='evasivo' || id==='trocaTatica') {
    const ganho = d(dadoManobra,rng);
    if (id==='trocaTatica' && opcoes.incluiEu) uso.efeitosDeClasse = [efeitoMarcial(id,'',ganho)];
    return {...uso,nota:'Dado de superioridade ['+ganho+'] · CA '+sinal(ganho)+
      (id==='evasivo'?' enquanto você se move.':opcoes.incluiEu?' para você até o início do seu próximo turno.':' para a criatura escolhida até o início do seu próximo turno.')};
  }
  if (poder.pericias) {
    const pericia = poder.pericias.includes(opcoes.pericia) ? opcoes.pericia : poder.pericias[0];
    const sorte = d(dadoManobra,rng);
    const teste = testeDeHabilidade(pericia,inteiro(opcoes.testeMod,-20,30,0)+sorte,
      inteiro(opcoes.ca,1,40,15),opcoes.modoTesteHabilidade,rng);
    return {...uso,linhas:[{nome:pericia,estado:teste.resistiu?'Passou':'Falhou',valor:0,
      detalhe:teste.detalhe+' · Superioridade +'+sorte}]};
  }
  if (id==='agarrar') {
    const ultimo = ataquesDoTurno(turno).filter(l=>(l.corpoACorpo || l.ataqueCorporal)&&!l.turnoAlheio).at(-1);
    const sorte = d(dadoManobra,rng);
    const oponente = d(20,rng)+inteiro(opcoes.testeMod,-20,30,0);
    const vantagem = efeitos.gigante || efeitos.atletaInigualavel;
    const modo = vantagem ? usarVantagem(opcoes.modoTesteHabilidade) : opcoes.modoTesteHabilidade;
    const teste = testeDeHabilidade('Atletismo',mods.for+inteiro(opcoes.bonusAtletismo,0,12,0)+sorte,oponente+1,modo,rng);
    return {...uso,linhas:[{nome:ultimo.alvo || 'Alvo do último acerto',estado:teste.resistiu?'Agarrado':'Escapou',valor:0,
      efeitosDeClasse:teste.resistiu&&ultimo.alvo?[efeitoDeCondicao('agarrado','golpeAgarrador',ultimo.alvo,null)]:[],
      detalhe:teste.detalhe+' · Oponente '+oponente+' · Superioridade +'+sorte}]};
  }
  if (poder.rerrolagem) {
    const atributo = opcoes.atributoTeste || 'sab';
    const rotulo = atributos.find(([chave])=>chave===atributo)?.[1] || 'Sabedoria';
    const teste = testeDeHabilidade(rotulo,mod,inteiro(opcoes.ca,1,40,15),opcoes.modoTesteHabilidade,rng);
    return {...uso,linhas:[{nome:alvo || rotulo,valor:0,estado:teste.resistiu?'Resistiu':'Falhou na resistência',
      detalhe:teste.detalhe,indomavelMental:id==='indomavel' && ['int','sab','car'].includes(atributo)}]};
  }
  if (id==='ataqueInspirador') {
    if (!opcoes.aliadoAtaca) throw Error('Marque que o aliado usará a própria reação.');
    const nome = nomeAlvo(opcoes.nomeAliado);
    if (turno?.danos?.some(l=>l.origemPoder===id && alvoIgual(l.aliado,nome))) throw Error('Escolha outro aliado para esse Surto.');
    return {...uso,linhas:[{...ataqueDoAliado(opcoes,0,rng),aliado:nome}]};
  }
  if (poder.comparacao) {
    const valores = {for:ficha.for,des:ficha.des,con:ficha.con,ca:regras.armadura,pv:ficha.pv,nivel:regras.nivelTotal,nivelGuerreiro:ng};
    const campos = [['Força','for'],['Destreza','des'],['Constituição','con'],['CA','ca'],['PV atuais','pv'],
      ['Nível total','nivel'],['Nível de guerreiro','nivelGuerreiro']];
    const chaves = [opcoes.comparar1,opcoes.comparar2];
    if (new Set(chaves).size!==2 || chaves.some(k=>!Object.hasOwn(valores,k))) throw Error('Escolha duas características diferentes.');
    uso.linhas = chaves.map((chave,i)=>{
      const adversario = inteiro(opcoes['valorComparar'+(i+1)],0,999,0);
      const proprio = valores[chave];
      return {nome:campos.find(([,k])=>k===chave)[0],estado:adversario===proprio?'Igual':adversario>proprio?'Superior ao seu':'Inferior ao seu',valor:0};
    });
    return uso;
  }
  if (id==='chamarArma') {
    if (!ficha.armasVinculadas.includes(opcoes.armaVinculada)) throw Error('Escolha uma das armas vinculadas.');
    return {...uso,armaConvocada:opcoes.armaVinculada,nota:armas[opcoes.armaVinculada].nome+' convocada para sua mão.'};
  }
  if (id==='manifestarEco' && ng>=18) {
    uso.efeitosDeClasse=[efeitoMarcial(id,'',opcoes.doisEcos?2:1)];
    return {...uso,nota:opcoes.doisEcos?'Dois ecos manifestados.':'Um eco manifestado.'};
  }
  if (id==='recuperarEco') {
    const rolados = dados(2,6,rng);
    const total = Math.max(0,somar(rolados)+mods.con);
    const atual = efeitos.manifestarEco.dado || 1;
    const mudancas = atual>1 ? [efeitoMarcial('manifestarEco','',atual-1)] :
      [{id:'manifestarEco',encerrar:true},{id:'ecoAvatar',encerrar:true}];
    return {...uso,pvTemp:total,efeitosDeClasse:mudancas,nota:'Eco destruído · 2d6 ['+rolados.join(', ')+'] '+sinal(mods.con)+' = '+total+' PV temporários.'};
  }
  if (id==='forcaAntesMorte') return {...uso,efeitosDeClasse:[efeitoMarcial('turnoAntesMorte')],turnoExtra:true};
  if (id==='baluarteForca') return {...uso,efeitosDeClasse:opcoes.incluiEu?[efeitoMarcial(id)]:[],
    nota:'Meia cobertura (+2 na CA e nas resistências de Destreza) para até '+Math.max(1,mods.int)+' criaturas elegíveis.'};
  if (poder.disputaPsi) {
    const conjurou = id==='telecinesePsi';
    if (conjurou && (efeitosDoTurno(ficha,turno).furiaRodadas ||
      buffsDaFicha(ficha,turno).some(e=>e.original==="Tenser's Transformation") || turno?.bonus?.magiaNivel!==undefined)) {
      throw Error('Você não pode conjurar Telecinese com as condições atuais do turno.');
    }
    if (conjurou) Object.assign(uso,{
      magiaNivel:5,concentracao:idTelecinese,alvoPessoal:false,efeitoAtivo:{id:idTelecinese,rodadas:100}
    });
    if (!opcoes.objetoPsi) {
      const alvo = nomeAlvo(opcoes.alvoHabilidade);
      if (!alvo) throw Error('Informe o alvo da Telecinese.');
      const adversario = d(20,rng)+mod;
      const disputa = testeDeHabilidade('Inteligência',mods.int,adversario+1,opcoes.modoTesteHabilidade,rng);
      uso.linhas = [{nome:alvo,estado:disputa.resistiu?'Movido até 9 m e impedido até o fim do próximo turno':'Resistiu à disputa',
        detalhe:disputa.detalhe+' · Força do alvo '+adversario,valor:0}];
    }
    return uso;
  }
  if (id === 'martirSombras') return uso;
  if (id === 'segundoFolego') {
    const dado = d(10,rng);
    const qAliados = poder.aliadosCura ? inteiro(opcoes.qtdAliadosCura,0,3,0) : 0;
    const aliados = Array.from({length:qAliados},(_,i)=>({nome:'Aliado '+(i+1),estado:'Cura do aliado',valor:ng,detalhe:'Grito de Mobilização'}));
    return {...uso,linhas:aliados,cura:dado+ng,curaOutra:qAliados*ng,alvo:'eu',nota:'Retomar o Fôlego · 1d10 ['+dado+'] + '+ng+' = '+(dado+ng)+' PV.'+
      (regras.porClasse.guerreiro.subclasseId==='purple-dragon-knight' ? ' Grito de Mobilização · Até três aliados a 18 m que vejam ou ouçam você recuperam '+ng+' PV cada.' : '')};
  }
  if (id === 'espirito') return {...uso,pvTemp:ng>=15?15:ng>=10?10:5};
  if (id === 'golpeInspirador') {
    const dadosTemp = dados(2,8,rng);
    const max = np+somar(dadosTemp);
    const proprio = opcoes.incluiEu ? Math.min(max,inteiro(opcoes.pvParaMim || max,0,99,max)) : 0;
    return {...uso,pvTemp:proprio,nota:'PV temporários · 2d8 ['+dadosTemp.join(', ')+'] + '+np+' = '+max+
      '. Para você: '+proprio+'. Distribua '+(max-proprio)+' entre os outros alvos.'};
  }
  if (id === 'virarMare') {
    const rolagem = d(6,rng), valor = Math.max(1,rolagem+mods.car);
    if (opcoes.incluiEu && (!ficha.pv || 2*ficha.pv > ficha.pvMax)) throw Error('Seu personagem precisa ouvir você e estar com metade dos PV ou menos.');
    return {...uso,cura:opcoes.incluiEu ? valor : 0,alvo:opcoes.incluiEu ? 'eu' : 'aliado',
      nota:'1d6 ['+rolagem+'] '+sinal(mods.car)+' · '+valor+' PV para cada criatura elegível.'};
  }
  if (id === 'encorajar') {
    const preco = d(dadoManobra,rng);
    return {...uso,nota:alvo+' ganha '+Math.max(0,preco+mods.car)+' PV temporários · d'+dadoManobra+
      ' ['+preco+'] '+sinal(mods.car)+'.'};
  }
  if (id === 'auraGuardiao' || id === 'lealdadeDivina') return {...uso,danoRecebido:entrada,
    nota:'Seu personagem absorve '+entrada+' de dano no lugar do aliado.'};
  if (poder.reduz) {
    const laterais = poder.recurso==='superioridade'?dadoManobra:recursos[poder.recurso].dado;
    const ajuste = poder.recurso==='psi' ? mods.int : mods.des;
    const rolagem = d(laterais,rng);
    const reducao = Math.max(poder.recurso==='psi'?1:0,rolagem+ajuste);
    const restante = Math.max(0,entrada-reducao);
    return {...uso,danoRecebido:opcoes.incluiEu ? restante : 0,
      nota:'d'+laterais+' ['+rolagem+'] '+sinal(ajuste)+' · '+Math.min(entrada,reducao)+' de dano evitado. Dano final '+restante+'.'};
  }
  if (poder.defesaCA) {
    const ca = inteiro(opcoes.ca,1,40,16);
    if (id==='estiloProtecao') {
      const modo = usaDesvantagem(opcoes.modoTesteHabilidade);
      const rolados = dados(modo==='desvantagem'?2:1,20,rng);
      const natural = Math.min(...rolados);
      const total = natural+entrada;
      return {...uso,nota:'d20 ['+rolados.join(', ')+'] '+sinal(entrada)+' = '+total+' contra CA '+ca+' · '+
        (natural===20?'Crítico':natural!==1&&total>=ca?'Acertou':'Errou')+'.'};
    }
    if (id==='defesaGloriosa') {
      if (!opcoes.criticoRecebido && entrada<ca) throw Error('O ataque precisa ter acertado antes do bônus.');
      const aumento = Math.max(1,mods.car);
      const desviou = !opcoes.criticoRecebido && entrada<ca+aumento;
      const contra = desviou && opcoes.contraAtacar;
      if (contra && !alvo) throw Error('Informe o nome do agressor ao alcance da arma.');
      const linhas = contra ? [ataqueDeHabilidade(ficha,turno,{...opcoes,nomeAlvo:alvo,ca:inteiro(opcoes.caAgressor,1,40,16),
        emOutroTurno:!opcoes.noMesmoTurno},rng)] : [];
      return {...uso,linhas,nota:'CA '+ca+' '+sinal(aumento)+' = '+(ca+aumento)+' · '+(desviou?'O ataque passou a errar.':'O ataque ainda acerta.')};
    }
    if (id==='runa-nuvem') return {...uso,nota:alvo+' recebe a jogada '+entrada+' contra CA '+ca+' · '+
      (opcoes.criticoRecebido?'Crítico':entrada>=ca?'Acertou':'Errou')+'.'};
    if (id==='escudoRunico') {
      const natural = d(20,rng), total = natural + entrada;
      return {...uso,nota:'Novo d20 ['+natural+'] '+sinal(entrada)+' = '+total+' contra CA '+ca+' · '+
        (natural===20?'Crítico':natural!==1&&total>=ca?'Acertou':'Errou')+'.'};
    }
    const bonus = d(8,rng);
    const acerto = opcoes.criticoRecebido || entrada>=ca+bonus;
    return {...uso,nota:'CA '+ca+' + 1d8 ['+bonus+'] = '+(ca+bonus)+' · '+
      (acerto?'Acertou. O alvo tem resistência ao dano deste ataque.':'Errou.')};
  }
  if (id==='previsaoRunica') {
    const modo = opcoes.modoTesteHabilidade === 'desvantagem' ? 'desvantagem' : 'vantagem';
    const rolados = dados(2,20,rng);
    const total = (modo==='vantagem'?Math.max(...rolados):Math.min(...rolados))+entrada;
    return {...uso,nota:alvo+' · '+modo+' · d20 ['+rolados.join(', ')+'] '+sinal(entrada)+' = '+total+'.'};
  }
  if (id==='estiloInterceptacao') {
    const rolagem = d(10,rng);
    const reducao = Math.min(entrada,rolagem+regras.prof);
    return {...uso,nota:'Intercepção · 1d10 ['+rolagem+'] + '+regras.prof+' · Dano do aliado reduzido de '+entrada+' para '+(entrada-reducao)+'.'};
  }
  if (poder.arma) {
    const nome = id==='almaVinganca' ? efeitos.votoInimizade.alvo : alvo;
    if (id==='curvarFlecha' && ataquesDoTurno(turno).filter(l=>l.flecha && l.acerto===false).every(l=>alvoIgual(l.alvo,nome))) {
      throw Error('Escolha uma criatura diferente do alvo da flecha que errou.');
    }
    if (['ripostar','interceptar','almaVinganca','punirMarca','oportunidade','oportunidadeVigilante','oportunidadeEco',
      'golpeFrenesi','retaliacaoFurioso','ataqueTotem','oportunista','giganteCacador'].includes(id) && regras.arma.distancia) {
      throw Error('Equipe uma arma corpo a corpo.');
    }
    if (id==='oportunidadeVigilante' && (turno?.danos?.some(l=>l.origemPoder===id && alvoIgual(l.alvo,nome)) ||
      turno?.reacao && (!turno.reacao.alvoDeReacao || alvoIgual(turno.reacao.alvoDeReacao,nome)))) {
      throw Error('Você já usou uma reação neste turno alheio.');
    }
    const outraArma = id==='segundaArma'?opcoes.armaSecundaria:'';
    if (id==='segundaArma' && !armas[outraArma]?.leve) throw Error('Escolha a outra arma corpo a corpo leve.');
    const atacante = outraArma ? { ...armaAlternativa(ficha, outraArma), bonusArma: 0 } : ficha;
    if (id==='ataqueTotem' && !ataquesDoTurno(turno).some(l=>l.corpoACorpo&&alvoIgual(l.alvo,nome)))
      throw Error('Ataque o mesmo alvo da investida.');
    uso.linhas = [ataqueDeHabilidade(atacante,turno,{...opcoes,ca:inteiro(opcoes.ca,1,40,16),nomeAlvo:nome,
      armaEspecial:poder.armaEspecial || opcoes.armaEspecial,ataqueSubito:id==='ataqueSubito',
      segundaArma:id==='segundaArma',
      emOutroTurno:economia==='livre' || economia==='reacao' && !opcoes.noMesmoTurno,
      ...(id==='punirMarca' ? {modo:usarVantagem(opcoes.modo),danoFixoSubclasse:Math.floor(ng/2)} : {}),
      ...(['ripostar','interceptar','arremesso'].includes(id) ? {riposta:dadoManobra,
        rotuloSuperioridade:poder.nome,arremesso:id==='arremesso'} : {})
    },rng)];
    uso.alvoDeReacao = nome;
    if(id==='contraExterminador' && uso.linhas[0].acerto) uso.nota='O ataque acertou. Você passa automaticamente na resistência contra sua presa.';
    if (['oportunidade','oportunidadeVigilante'].includes(id) && uso.linhas[0].acerto) {
      if (regras.porClasse.paladino?.subclasseId==='vinganca' && np>=7) uso.nota += ' Vingador Implacável: pode mover até metade do deslocamento sem provocar ataques.';
      if (regras.porClasse.guerreiro?.subclasseId==='cavaleiro' && ng>=10) uso.nota += ' Manter a Linha: deslocamento do alvo passa a 0 neste turno.';
    }
    return uso;
  }
  if (id==='ataqueSombras') {
    const resultado = rolarDanoMagia({nivel:0},regras,regras.porClasse.paladino,{
      perfil:{dados:[3,10],tipo:'necrótico',teste:'ataque',somaAtributo:true,semEscalaTruque:true},
      alvosMagia:[{nome:alvo,ca:opcoes.ca,modo:opcoes.modo,defesa:opcoes.defesaHabilidade}]
    },0,rng);
    return {...uso,...resultado};
  }
  if (id === 'repreensaoVigilante' || poder.eventos) {
    if(['auraConquista','danoPavor'].includes(id)&&(!opcoes.comecouNaAura||
      (!condicoesDaCriatura(efeitos,alvo).has('amedrontado')&&!opcoes.medoDaMesa)))
      throw Error('Confirme que a criatura começou o turno na aura e está amedrontada por você.');
    const rolados = id==='repreensaoVigilante' ? dados(2,8,rng) : id==='ferrosQuentes' ? dados(2,6,rng) :
      id==='danoPavor' ? dados(4,10,rng) : id==='danoAgarrado' ? dados(1,4,rng) : [];
    const bruto = id==='nimbusDano' ? 10 : id==='auraConquista' ? Math.floor(np/2) :
      id==='repreensaoVigilante' ? Math.max(0,somar(rolados)+mods.car) : rolados.length ? somar(rolados) : Math.max(1,mods.car);
    const tipo = id==='nimbusDano' ? 'radiante' : id==='repreensaoVigilante' ? 'de força' : id==='ferrosQuentes' ? 'de fogo' :
      id==='danoAgarrado' ? 'contundente' : 'psíquico';
    if (['nimbusDano','auraConquista','ferrosQuentes','danoPavor','danoAgarrado'].includes(id) &&
      turno?.danos?.some(l=>l.efeitoMarcial===id && (id==='danoAgarrado' || alvoIgual(l.nome,alvo)))) {
      throw Error('Este começo de turno do alvo já foi registrado.');
    }
    return {...uso,linhas:[{nome:alvo,valor:ajustarDefesa(bruto,opcoes.defesaHabilidade),tipo,dano:true,efeitoMarcial:id,
      detalhe:poder.nome+(id==='danoAgarrado'?' · 1d4 ['+rolados[0]+']':id==='danoPavor'?' · 4d10 ['+rolados.join(', ')+']':id==='ferrosQuentes'?' · 2d6 ['+rolados.join(', ')+']':
        rolados.length?' · 2d8 ['+rolados.join(', ')+'] '+sinal(mods.car):'')}]};
  }
  if (!poder.teste) return uso;
  if (id==='medoAnjo' && efeitos[marcaAnjoTestado(alvo)]) throw Error('Esse alvo já fez o teste da aura nesta batalha.');
  if (id==='banirBaluarte' && (efeitos[marcaBaluarte(alvo)] || !ataquesDoTurno(turno).some(l=>
    l.acerto && l.valor>0 && alvoIgual(l.alvo || l.nome,alvo)))) {
    throw Error('O alvo precisa ter sofrido dano de um acerto neste turno e estar livre da imunidade.');
  }
  if (poder.nd && Number(opcoes.ndAlvo)>=np) throw Error('O ND do morto-vivo precisa ser menor que seu nível de paladino.');
  const quantidade = inteiro(opcoes.quantidadeHabilidade,1,poder.maximo || 30,1);
  uso.linhas = Array.from({length:quantidade},(_,i)=>{
    const inf = opcoes.alvosHabilidade?.[i] || {};
    const nome = nomeAlvo(inf.nome) || alvo || 'Alvo '+(i+1);
    if (poder.infernal && opcoes.imuneMedo) return {nome,estado:'Imune a amedrontado',valor:0,detalhe:'O alvo não faz o teste.'};
    const original = inf.modo || opcoes.modoTesteHabilidade;
    const modo = (poder.infernal && opcoes.infernal || poder.canal && efeitos.campeaoAnciao && (inf.perto || opcoes.pertoHabilidade)) ?
      usaDesvantagem(original) : original;
    const condicoes=condicoesDaCriatura(efeitos,nome);
    const falhaAuto=falhaAutomaticaDaCriatura(condicoes,poder.teste);
    const modoSalva=modoConformeCondicoes(modo,false,poder.teste==='Destreza'&&condicoes.has('impedido'));
    const teste = falhaAuto?{resistiu:false,detalhe:'Falha automática · '+falhaAuto}:
      testeDeHabilidade(poder.teste,inteiro(inf.mod,-20,30,mod),cd,modoSalva,rng);
    if (id==='repreenderViolento') return {nome,...teste,dano:true,tipo:'radiante',
      valor:ajustarDefesa(teste.resistiu ? Math.floor(entrada/2) : entrada,opcoes.defesaHabilidade),
      estado:teste.resistiu?'Resistiu · metade do dano':'Falhou na resistência'};
    const medoPaladino=['presencaConquistadora','aspectoAterrador'].includes(id)&&!teste.resistiu&&(nomeAlvo(inf.nome)||alvo);
    return {nome,alvo:nome,...teste,valor:0,estado:teste.resistiu?poder.sucesso || 'Resistiu':poder.falha,
      ...(medoPaladino?{efeitosDeClasse:[efeitoDeCondicao('amedrontado',id,nome,10,cd)]}:{}),
      ...(id==='medoAnjo' ? {efeitosDeClasse:[{id:marcaAnjoTestado(nome),alvo:nome,rodadas:efeitos.anjoVingador.rodadas},
        ...(!teste.resistiu?[{id:marcaDoAnjo(nome),alvo:nome,rodadas:10}]:[])]} : {}),
      ...(id==='banirBaluarte' && teste.resistiu ? {efeitosDeClasse:[{id:marcaBaluarte(nome),alvo:nome,rodadas:14400}]} : {}),
      ...(id==='soltarGrilhoes' && teste.resistiu ? {efeitosDeClasse:[{id:marcaDeFogo(nome),encerrar:true}]} : {})};
  });
  return uso;
}

export function rolarEfeitoDeSubclasse(ficha,turno,opcoes,rng=Math.random) {
  const uso = executarPoderDeSubclasse(ficha,'livre',{...opcoes,turno},rng);
  if (!uso.linhas.length) uso.linhas.push({nome:acoesDeSubclasse(ficha,turno,'livre').find(p=>p.id===opcoes.id).nome,
    valor:0,estado:'Registrado',detalhe:uso.nota});
  const primeira = uso.linhas[0];
  primeira.gastosSubclasse = [...(primeira.gastosSubclasse || []),...(uso.gastosSubclasse || [])];
  primeira.efeitosDeClasse = [...(primeira.efeitosDeClasse || []),...(uso.efeitosDeClasse || [])];
  primeira.origemPoder = opcoes.id.slice(4);
  if(uso.magiaCompartilhada!==undefined) primeira.magiaCompartilhada=uso.magiaCompartilhada;
  if (uso.pvTemp) primeira.pvTemp = uso.pvTemp;
  if (uso.pvContoCB) primeira.pvContoCB=uso.pvContoCB;
  if (uso.recuperaEspaco) primeira.recuperaEspaco = uso.recuperaEspaco;
  if(uso.comungouNaturezaTasha){
    primeira.gasto=uso.gasto;
    primeira.gastoPacto=uso.gastoPacto;
  }
  for(const k of ['curaExtra','danoProprio','custoFeiticariaMF','exaustaoMF','recuperaSPTotal','recuperarMares',
    'recuperarEspacoMF','restaurarBarreiraMF','recarregarTransposicaoMF','consumoBarreiraMF','recuperarDBA','reducaoDBA','formaDBA','curaFormaDBA','tempEsporosDBA','recuperarPacto'])
    if(uso[k]) primeira[k]=uso[k];
  if(uso.curaPropria) primeira.curaExtra=(primeira.curaExtra||0)+uso.curaPropria;
  if(uso.canal) primeira.canalAtaque=Number(primeira.canalAtaque||0)+uso.canal;
  if(uso.inspiracaoSucessoCB) primeira.inspiracaoSucessoCB=true;
  if(uso.focoCB) primeira.focoCB=true;
  if(uso.efeitoAtivo||uso.concentracao) primeira.magiaDoEfeitoMF={efeitoAtivo:uso.efeitoAtivo,concentracao:uso.concentracao,
    alvoPessoal:uso.alvoPessoal,magiaNivel:uso.magiaNivel};
  return uso;
}

function invocacaoFiel(uso,opcoes){
  const magia=magias.find(m=>m.original==='Conjure Animals');
  const invocacao=criarInvocacao(magia,9,{...opcoes.entradaPastor,quantidade:4});
  if(!invocacao) throw Error('Escolha uma besta oficial de ND até 2 para as Invocações Fiéis.');
  uso.focoCB=true;
  uso.efeitoAtivo={id:magia.id,rodadas:600,invocacao,reuso:{origem:'druida',circulo:9,fielPastor:true,pessoal:false,alvos:[]}};
  uso.nota='Invocações Fiéis · Quatro bestas · 1 hora, sem concentração.';
  return uso;
}

export function espacosParaPoderDivino(ficha,turno){
  const regras=calcular(ficha);
  const maximo=poderDivinoMaximo(regras.prof);
  const usados=gastosDoTurno(turno);
  return [...ficha.gastos.slice(0,maximo).flatMap((n,i)=>n>0||usados.includes(String(i+1))?[String(i+1)]:[]),
    ...(regras.pactoCirculo&&regras.pactoCirculo<=maximo&&(ficha.pactoGasto||usados.includes('pacto:'+regras.pactoCirculo))?['pacto']:[])];
}

export function registrarMovimentoDoTurno(ficha,turno){
  if(turno?.aplicado) throw Error('Comece uma nova rodada para registrar movimento.');
  exigirAcao(ficha,turno);
  const {efeitos}=estadoDasSubclasses(ficha,turno);
  if(efeitos.miraFirme||efeitos.miraFirmeGasta||ficha.exaustao>=5) throw Error('Seu deslocamento está zerado.');
  return {...turno,linhas:turno?.linhas||[],moveuPersonagem:true};
}

function resolverOpcionalTasha(ficha,turno,r,efeitos,poder,id,o,uso,alvo,rng){
  if(poder.escutarInvisivelPatrulheiro){
    const distancia=Number(o.distanciaInvisivelPatrulheiro);
    if(!o.invisivelPatrulheiro||o.escondeuInvisivelPatrulheiro||o.cegoSurdoPatrulheiro||o.distanciaInvisivelPatrulheiro===''||
      !Number.isFinite(distancia)||distancia<0||distancia>9) throw Error('O alvo deve estar invisível, a até 9 m e sem se esconder de você. Você precisa enxergar e ouvir normalmente.');
    return {...uso,nota:'Sentidos Selvagens · Localização de '+alvo+' percebida a '+distancia.toLocaleString('pt-BR')+' m.'};
  }
  if(poder.passoDaTerra){
    const distancia=Number(o.terraDistancia);
    if(!Number.isFinite(distancia)||distancia<=0||distancia>300) throw Error('Informe a distância do trecho entre 0 e 300 m.');
    const custo=distancia*(o.terraMagico?2:1);
    return {...uso,nota:'Passo da Terra · '+custo.toLocaleString('pt-BR')+' m de deslocamento para atravessar '+distancia.toLocaleString('pt-BR')+' m.'+
      (o.terraMagico?'':' Plantas comuns não causam dano por contato durante a travessia.')};
  }
  if(id==='camuflagemPatrulheiro'){
    if(!o.confirmouCamuflagem||turno?.moveuPersonagem||turno?.acao||turno?.bonus||turno?.reacao||turno?.velocidade)
      throw Error('Registre a preparação antes de se mover ou agir na rodada.');
    return {...uso,efeitosDeClasse:[{id,rodadas:null}]};
  }
  if(poder.desaparecerPatrulheiro){
    if(!o.confirmouEsconderPatrulheiro) throw Error('O mestre precisa confirmar que a criatura não vê você claramente e é possível se esconder.');
    const cd=inteiro(o.percepcaoPassivaPatrulheiro,1,40,10);
    const teste=rolarTestePessoal(ficha,turno,{tipo:'teste',atributo:'des',pericia:'Furtividade',cd,
      proficiente:o.furtividadePatrulheiro,especialista:o.especialistaPatrulheiro,modo:o.modoTesteHabilidade},rng);
    const escondeu=teste.valor>=cd;
    return {...uso,efeitosDeClasse:[...(teste.efeitosDeClasse||[]),escondeu?{id:'escondidoPatrulheiro',alvo,rodadas:null}:{id:'escondidoPatrulheiro',encerrar:true}],
      gastosSubclasse:teste.gastosSubclasse,custoFeiticariaMF:teste.custoFeiticariaMF,
      linhas:[{...teste,valor:0,alvo,nome:'Desaparecer · '+alvo,estado:escondeu?'Escondido':'Detectado'}]};
  }
  if(poder.conscienciaPrimitiva){
    if(!o.confirmouPresenca) throw Error('Confirme que o mestre verificou a presença de criaturas na região.');
    const presentes=Object.entries(criaturasConsciencia).filter(([id])=>o['presenca-'+id]).map(([,nome])=>nome);
    const alcance=o.terrenoPrimitivo&&!temOpcional(ficha,'exploradorHabil')?6:1;
    const nota='Até '+alcance+' milha(s) · '+uso.gasto+' minuto(s). '+(presentes.length?presentes.join(', ')+' presentes.':'Nenhum dos tipos detectado.');
    return {...uso,nota,efeitosDeClasse:[{id:'conscienciaPrimitivaAtiva',alvo:'Alcance de até '+alcance+' milha(s)',rodadas:10*uso.gasto}]};
  }
  if(poder.comungarNaturezaTasha){
    if(!o.confirmouComungar) throw Error('Confirme a conjuração concluída de 1 minuto.');
    const magia=magias.find(m=>m.original==='Commune With Nature');
    const magiaUso=registrarMagia(ficha,r,magia,{origem:'patrulheiro',circulo:o.custoComungar,turno},rng);
    const descobertas=String(o.descobertasComungar||'').split(/\n/).map(x=>x.trim().slice(0,120)).filter(Boolean).slice(0,3);
    return {...uso,...magiaUso,comungouNaturezaTasha:true,focoCB:true,nota:'Comunhão com a Natureza · '+
      (descobertas.length?descobertas.join(' · '):'Conjuração registrada.')};
  }
  if(poder.escolherEspaco){
    const espaco=o.espacoTasha;
    if(!espacosParaPoderDivino(ficha,turno).includes(espaco)) throw Error('Escolha um espaço gasto dentro do limite de círculo.');
    return {...uso,...(espaco==='pacto'?{recuperaUmPacto:true}:{recuperarDBA:[Number(espaco)]}),
      nota:espaco==='pacto'?'Recuperou um espaço de Magia de Pacto.':'Recuperou um espaço de '+espaco+'º círculo.'};
  }
  if(id==='miraFirme'||id==='veuNatureza') return {...uso,efeitosDeClasse:[{id,rodadas:1}]};
  if(id==='curaAcelerada'){
    const dado=d(dadoMarcial2014(r.porClasse.monge.nivel),rng);
    return {...uso,curaPropria:dado+r.prof,gastosSubclasse:gastarKi(2),nota:'Cura ['+dado+'] + '+r.prof+' de proficiência.'};
  }
  if(id==='folegoIncansavel'){
    const dado=d(8,rng);
    return {...uso,pvTemp:Math.max(1,dado+r.mods.sab),nota:'PV temporários · d8 ['+dado+'] '+sinal(r.mods.sab)+' de Sabedoria.'};
  }
  if(id==='ataqueImpulsionado'){
    const armaMonge=armaDeMonge(r.arma,ficha);
    const armaMP=o.armaMP==='desarmado'||!armaMonge?'desarmado':'';
    return {...uso,linhas:[ataqueDeHabilidade(ficha,turno,{...o,armaMP,nomeAlvo:alvo},rng)]};
  }
  if(id==='armaDedicada'){
    if(!o.descansoDedicado||r.arma.desarmado||r.arma.pesada||r.arma.especial||!r.profArma)
      throw Error('Confirme o descanso e equipe uma arma simples ou marcial elegível com a qual tem proficiência.');
    return {...uso,efeitosDeClasse:[{id:'armaDedicadaTasha',alvo:r.arma.base||ficha.arma,rodadas:null}],nota:'Arma Dedicada · '+r.arma.nome+'.'};
  }
  if(id==='companheiroSelvagem'){
    const magia=magias.find(m=>m.original==='Find Familiar');
    if(bloqueioConjuracao(magia,turno,'acao')||efeitosDoTurno(ficha,turno).furiaRodadas||efeitos.formaSelvagem&&r.porClasse.druida.nivel<18)
      throw Error('Você não pode conjurar esta magia agora.');
    const forma=o.invocacaoTasha?.forma;
    if(['imp','pseudodragon','quasit','sprite'].includes(forma)) throw Error('Escolha uma forma de familiar comum.');
    const invocacao=criarInvocacao(magia,1,{...o.invocacaoTasha,corrente:false,quantidade:1});
    if(!invocacao) throw Error('Escolha a forma do familiar feérico.');
    return {...uso,magiaNivel:1,magiaOriginalMF:magia.original,origemConjuracao:'druida',
      efeitoAtivo:{id:magia.id,rodadas:600*Math.floor(r.porClasse.druida.nivel/2),invocacao,
        reuso:{origem:'druida',circulo:1,familiarFeerico:true}},
      nota:'Familiar feérico conjurado por '+Math.floor(r.porClasse.druida.nivel/2)+' hora(s).'};
  }
  if(id==='inspiracaoMagica'){
    const marca=marcaCB('inspiradoCB',alvo), dado=efeitos[marca]?.dado;
    const nome=nomeAlvo(o.alvoDaMagiaTasha);
    if(!dado||!o.gatilhoTasha||!nome) throw Error('Confirme a magia da criatura inspirada e identifique o alvo beneficiado.');
    const valor=d(dado,rng);
    const cura=o.tipoInspiracaoTasha==='cura';
    if(cura&&alvoIgual(nome,ficha.nome)) uso.curaPropria=valor;
    return {...uso,efeitosDeClasse:[{id:marca,encerrar:true}],linhas:[{nome,alvo:nome,valor,dano:!cura,
      estado:cura?'Cura adicional':'Dano adicional',detalhe:'Inspiração Mágica · d'+dado+' ['+valor+'].'}]};
  }
  throw Error('Escolha uma característica opcional disponível.');
}

export function registrarAmanhecer(ficha,rng){
  const recarga=recarregarInfusoes(ficha,rng);
  const recursos=recarga.ficha.recursos;
  const efeitos={...recursos.subclasses.efeitos};
  const dias=efeitos.intervencaoEspera?.dado||0;
  if(dias>1) efeitos.intervencaoEspera={rodadas:null,dado:dias-1};
  else if(dias===1) delete efeitos.intervencaoEspera;
  return {recargas:recarga.recargas,intervencao:dias?dias-1:null,
    ficha:normalizar({...recarga.ficha,recursos:{...recursos,subclasses:{...recursos.subclasses,efeitos}}})};
}

export function homunculoDoTurno(ficha,turno){
  const r=calcular(ficha);
  return fichaHomunculo(r.infusoesAtivas,r.porClasse.artifice,r.mods,estadoDasSubclasses(ficha,turno).efeitos);
}

function resolverInfusao(ficha,turno,r,efeitos,poder,id,o,uso,alvo,rng){
  if(poder.marcasBr?.gatilhoInfusao&&!o.gatilhoInfusao) throw Error('Confirme o gatilho do item infundido.');
  if(id==='botasInfusao'||id==='empurrarInfusao'||id==='firmarInfusao') return uso;
  if(id==='luzInfusao') return {...uso,efeitosDeClasse:[efeitos.luzArmaInfusao?{id:'luzArmaInfusao',encerrar:true}:{id:'luzArmaInfusao',rodadas:null}],
    nota:efeitos.luzArmaInfusao?'A arma apagou sua luz.':'Luz plena em 9 m e penumbra por mais 9 m.'};
  if(id==='concentracaoInfusao') return {...uso,salvouConcentracao:true,nota:'A falha se torna sucesso. Concentração mantida.'};
  if(id==='espacoInfusao'){
    const pacto=o.espacoInfusao==='pacto';
    if(pacto){
      if(!r.pactoCirculo||r.pactoCirculo>3||!ficha.pactoGasto) throw Error('Escolha um espaço de Pacto gasto de até 3º círculo.');
      return {...uso,recuperaUmPacto:true,nota:'Recuperou um espaço de Magia de Pacto.'};
    }
    const nivel=Number(o.espacoInfusao);
    if(![1,2,3].includes(nivel)||!ficha.gastos[nivel-1]) throw Error('Escolha um espaço gasto de até 3º círculo.');
    return {...uso,recuperarDBA:[nivel],nota:'Recuperou um espaço de '+nivel+'º círculo.'};
  }
  if(id==='cegarInfusao'){
    const t=testeDeHabilidade('Constituição',inteiro(o.testeMod,-20,30,0),r.porClasse.artifice.cd,o.modoTesteHabilidade,rng);
    return {...uso,linhas:[{nome:alvo,valor:0,estado:t.resistiu?'Resistiu':'Cego até o fim do próximo turno',detalhe:t.detalhe}],
      efeitosDeClasse:t.resistiu?[]:[{id:marcaCombate('cegoInfusao',alvo),alvo,rodadas:2}]};
  }
  if(id==='luvasInfusao'){
    const linha=turno?.recebidos?.findLast(l=>l.valor>0&&!l.danoContraOutra&&!l.ataque?.aliado);
    if(!linha) throw Error('Registre primeiro o dano do ataque à distância.');
    const dado=d(10,rng),reducao=Math.max(0,dado+r.mods.des);
    return {...uso,reducaoDBA:reducao,nota:'Redução '+reducao+' (1d10 ['+dado+'] + Destreza).'};
  }
  const homunculo=fichaHomunculo(r.infusoesAtivas,r.porClasse.artifice,r.mods,efeitos);
  if(id==='renovarHomunculo'){
    if(fichaHomunculo(r.infusoesAtivas,r.porClasse.artifice,r.mods,efeitos)?.pv) throw Error('O homúnculo já está ativo.');
    return {...uso,efeitosDeClasse:[{id:'vidaHomunculo',encerrar:true}],nota:'A gema recebeu novamente a infusão. O homúnculo está com os PV máximos.'};
  }
  if(!homunculo?.pv) throw Error('O homúnculo precisa estar ativo.');
  if(id==='saudeHomunculo'){
    const cura=o.escolhaBr==='reparar';
    const tiposValidos=tiposBuff.includes(o.tipoInfusao);
    if(!cura&&!tiposValidos) throw Error('Informe o tipo de dano sofrido pelo homúnculo.');
    let qtd=cura?somar(dados(2,6,rng)):o.tipoInfusao==='de veneno'?0:ajustarDefesa(Number(o.valorHabilidade),o.defesaHabilidade);
    if(!cura&&o.evasaoHomunculo&&!o.incapacitadoHomunculo) qtd=o.passouEvasaoHomunculo?0:Math.floor(qtd/2);
    const pv=Math.max(0,Math.min(homunculo.maximo,homunculo.pv+(cura?qtd:-qtd)));
    return {...uso,nota:'Homúnculo · '+homunculo.pv+' → '+pv+' / '+homunculo.maximo+' PV.',
      efeitosDeClasse:[{id:'vidaHomunculo',rodadas:null,dado:pv}]};
  }
  if(id==='ataqueHomunculo'){
    if(o.escolhaBr&&o.escolhaBr!=='atacar') return {...uso,nota:'O homúnculo usa '+poder.escolhas[o.escolhaBr]+' depois do seu turno.'};
    const nome=nomeAlvo(o.alvoHabilidade);
    if(!nome) throw Error('Informe o alvo visível do golpe do homúnculo.');
    return {...uso,linhas:[ataqueDoAliado({...o,alvoHabilidade:nome,nomeAliado:'Servo Homúnculo',bonusAliado:homunculo.ataque,
      dadoAliado:4,qtdDadosAliado:1,danoFixoAliado:r.prof},0,rng)].map(l=>({...l,tipo:'de força'}))};
  }
  throw Error('Escolha uma propriedade ativa do item.');
}


export function magiasParaToquePurificador(ficha,turno){
  const estado=efeitosDoTurno(ficha,turno?.aplicado?null:turno);
  const efeitos=estado.efeitos.filter(e=>e.usoPessoal||e.externo||estado.concentracao===e.id&&estado.alvoPessoal);
  return magias.filter(m=>efeitos.some(e=>e.id===m.id));
}

function resolverVidaFamiliar(ficha,turno,poder,id,uso,opcoes){
  const familiar=invocacoesDoTurno(ficha,turno).find(i=>i.modelo.familiar&&i.fichaCriatura&&i.pvAtual>0);
  if(!familiar) throw Error('Registre um familiar com PV antes de usar esta opção.');
  const reacao=id==='resistirFamiliarInv';
  if(reacao&&(!opcoes.confirmaInvocacao||!familiar.invocacao.corrente))
    throw Error('Confirme o dano sofrido pelo familiar do Pacto da Corrente.');
  const danoBruto=Number(opcoes.valorHabilidade);
  if(danoBruto<=0) throw Error('Informe um valor maior que zero.');
  const curou=!reacao&&opcoes.escolhaBr==='cura';
  const defesa=opcoes.defesaHabilidade==='imune'?'imune':opcoes.defesaHabilidade==='vulneravel'&&reacao?'normal':
    reacao?'resistente':opcoes.defesaHabilidade;
  const variacao=curou?danoBruto:-ajustarDefesa(danoBruto,defesa);
  const pv=Math.max(0,Math.min(familiar.pvAtual+variacao,familiar.fichaCriatura.pvBase));
  const detalhe=[poder.nome,curou?'+ '+variacao+' de cura':String(-variacao)+' de dano',
    familiar.pvAtual+' → '+pv+' / '+familiar.fichaCriatura.pvBase+' PV',pv===0?'O familiar desapareceu.':''].filter(Boolean).join(' · ');
  const ordem=1+Math.max(0,...[...ataquesDoTurno(turno),...(turno?.danos||[])].map(l=>l.eventoFamiliar?.ordem||0));
  const eventoFamiliar={id:familiar.id,forma:familiar.invocacao.forma,maximo:familiar.fichaCriatura.pvBase,variacao,ordem};
  return {...uso,nota:detalhe,linhas:[{nome:familiar.fichaCriatura.nome,valor:0,estado:curou?'Cura':'Dano ao familiar',detalhe,eventoFamiliar}]};
}

function afetadoPorPerdicao(estado,nome){
  return condicoesDaCriatura(estado.subclasses.efeitos,nome).has('perdicao') || Boolean(nome&&estado.efeitos.find(e=>e.id===estado.concentracao&&
    magias.find(m=>m.id===e.id)?.original==='Bane')?.reuso?.alvos?.some(alvo=>alvoIgual(alvo,nome)));
}

function conjurarDBA(ficha,regras,poder,nome,nivel,opcoes,uso,alvos,desejo,rng){
  const magia=magias.find(m=>m.original===nome);
  if(!magia) throw Error('Esta magia está indisponível no compêndio de 2014.');
  const origem=poder.origemDBA, c=regras.porClasse[origem];
  if(!desejo&&poder.economia!=='livre'&&bloqueioConjuracao(magia,opcoes.turno,poder.economia)) throw Error('A conjuração está indisponível neste turno.');
  if((!desejo||magia.concentracao)&&efeitosDoTurno(ficha,opcoes.turno).furiaRodadas) throw Error('A Fúria impede a conjuração.');
  if(!desejo&&efeitosDoTurno(ficha,opcoes.turno).subclasses.efeitos.formaSelvagem&&regras.porClasse.druida?.nivel<18)
    throw Error('A Forma Selvagem impede conjurar magias antes do 18º nível de druida.');
  const pessoal=Boolean(opcoes.incluiEu||!opcoes.alvoHabilidade||alvoIgual(opcoes.alvoHabilidade,ficha.nome)||magia.alcance==='Pessoal');
  const rodadas=duracaoDaConjuracao(magia,nivel);
  const buff=modeloBuff(magia)&&dadosBuff(magia,{circulo:nivel,pessoal,arma:chaveArma(ficha),origem,cd:c.cd,alvo:opcoes.alvoHabilidade,
    escolha:opcoes.escolhaBuff,atributo:opcoes.atributoMaldicao,tipo:opcoes.tipoBuff});
  const invocacao=modeloInvocacao(magia)&&criarInvocacao(magia,nivel,opcoes.invocacaoBruxo);
  const alvoPessoal=poder.pessoal||pessoal&&!poder.teste;
  if(buff?.escolha==='Desvantagem em testes e resistências de atributo'&&!buff.atributo) throw Error('Escolha o atributo amaldiçoado.');
  const exigeConcentracao=magia.concentracao&&!(magia.original==='Bestow Curse'&&nivel>=5);
  const conjuracao={...uso,...!desejo&&{magiaNivel:magia.nivel},circuloMF:nivel,magiaOriginalMF:magia.original,origemConjuracao:poder.armazenadaCombate?'':origem,
    concentracao:exigeConcentracao?magia.id:'',alvoPessoal,conjurouEmSi:alvoPessoal,
    efeitoAtivo:rodadas===undefined?null:{id:magia.id,rodadas,usoPessoal:alvoPessoal,...buff&&{buff},...invocacao&&{invocacao},
      ...(invocacao||poder.teste||eventosDeDano(magia).length)&&{reuso:{origem,circulo:nivel,alvos:[],pessoal:alvoPessoal}}},nota:magia.nome+' · '+poder.efeito};
  if(magia.original==='False Life'){
    return {...conjuracao,pvTemp:d(4,rng)+4+5*(nivel-1),nota:magia.nome+' · PV temporários aplicados.'};
  }
  if(curaMagiaCB[magia.original]&&!curaMagiaCB[magia.original].efeito){
    return {...conjuracao,cura:true,...curaDaConjuracao(ficha,regras,magia,conjuracao,
      {...opcoes,origem,alvo:pessoal?'eu':'aliado',itemArmazenado:poder.armazenadaCombate,alvosCuraCB:opcoes.alvoHabilidade},rng)};
  }
  if(modeloDanoMagia(magia)&&!modeloDanoMagia(magia).somenteEfeito){
    const alvosMagia=(alvos.some(a=>a.nome)?alvos:[{nome:opcoes.alvoHabilidade,mod:opcoes.testeMod,defesa:opcoes.defesaHabilidade}]).map(a=>({...a,ca:opcoes.ca,modo:opcoes.modo||a.modo}));
    return {...conjuracao,...finalizarDano(magia,conjuracao,danoDaConjuracao(ficha,regras,magia,conjuracao,
      {...opcoes,origem,alvosMagia,itemArmazenado:poder.armazenadaCombate,modo:opcoes.modo||opcoes.modoTesteHabilidade},rng))};
  }
  if(poder.teste){
    const lista=alvos.length?alvos:[{nome:opcoes.alvoHabilidade,mod:opcoes.testeMod,modo:opcoes.modoTesteHabilidade}];
    const maximo=magia.original==='Bane'?2+nivel:magia.original==='Slow'?6:magia.original==='Hold Monster'?nivel-4:magia.original==='Polymorph'||magia.original==='Bestow Curse'?1:20;
    conjuracao.linhas=lista.filter(a=>a.nome).slice(0,maximo).map(a=>{
      const voluntario=magia.original==='Polymorph'&&opcoes.alvoVoluntarioInv;
      const l=voluntario?null:testeDeHabilidade(poder.teste,inteiro(a.mod,-20,30,0),c.cd,a.modo,rng);
      const resistiu=l?.resistiu||false;
      return {nome:nomeAlvo(a.nome),valor:0,resistiu,estado:resistiu?'Resistiu':'Afetado por '+magia.nome,
        detalhe:voluntario?'Alvo voluntário':l.detalhe};
    });
    const afetados=conjuracao.linhas.filter(l=>!l.resistiu).map(l=>l.nome);
    if(conjuracao.efeitoAtivo?.reuso) conjuracao.efeitoAtivo.reuso.alvos=afetados;
    if(!afetados.length){conjuracao.efeitoAtivo=null;conjuracao.encerrouAoConjurar=true;}
  }
  return conjuracao;
}

function conjurarPoderCB(ficha,regras,poder,nome,opcoes,uso,config,rng){
  const magia=magias.find(m=>m.original===nome), origem=poder.origemCB, conjurador=regras.porClasse[origem];
  const bloqueio=bloqueioConjuracao(magia,opcoes.turno,poder.economia);
  if(bloqueio) throw Error(bloqueio);
  const estado=efeitosDoTurno(ficha,opcoes.turno);
  if(estado.furiaRodadas||magia.nivel&&estado.subclasses.efeitos.deflexaoArcana)
    throw Error('A conjuração está indisponível neste momento.');
  const alvo=config.alvo, concentracao=magia.concentracao?magia.id:'';
  const teste=poder.teste&&config.forcado===undefined?
    testeDeHabilidade(poder.teste,inteiro(opcoes.testeMod,-20,30,0),conjurador.cd,opcoes.modoTesteHabilidade,rng):null;
  const resistiu=teste?.resistiu??config.forcado??false;
  const rodadas=duracaoEmRodadas(magia,magia.nivel);
  return {...uso,origemConjuracao:origem,magiaNivel:magia.nivel,magiaOriginalMF:magia.original,circuloMF:magia.nivel,
    ...config, concentracao:resistiu?'':concentracao,alvoPessoal:false,
    efeitoAtivo:!resistiu&&rodadas?{id:magia.id,rodadas,reuso:{origem,circulo:magia.nivel,pessoal:false,alvos:[alvo]}}:null,
    linhas:[{nome:alvo,valor:0,estado:magia.nivel?resistiu?'Resistiu':'Falhou na resistência':'Estabilizado',
      detalhe:teste?.detalhe||(config.forcado===false?'Falha automática · '+magia.nome:poder.efeito)}]};
}

export function encerrarEfeitoDeSubclasse(ficha,id) {
  const atuais = ficha.recursos.subclasses;
  const efeitos = {...atuais.efeitos};
  delete efeitos[id];
  return normalizar({...ficha,recursos:{...ficha.recursos,subclasses:{...atuais,efeitos}}});
}

export function magiasParaCompartilhar(ficha,turno){
  const simuladas=(turno?.danos||[]).filter(l=>l.origemPoder==='compartilharFera').map(l=>l.magiaCompartilhada);
  return usosDoTurno(turno).flatMap((uso,i)=>{
    const magia=magias.find(m=>m.original===uso.magiaOriginalMF);
    const pessoal=uso.conjurouEmSi||uso.curaPropria>0;
    const elegivel=magia?.original!=='Polymorph'||ficha.escolhasMP.companheiro==='classico';
    return magia&&pessoal&&elegivel&&(uso.curaPropria>0||uso.efeitoAtivo?.rodadas>0)&&!simuladas.includes(String(i))?[{id:String(i),magia,uso}]:[];
  });
}

function efeitosCompartilhados(ficha,turno){
  const estado=efeitosDoTurno(ficha,turno?.aplicado?null:turno);
  return Object.entries(estado.subclasses.efeitos).filter(([id])=>id.startsWith('magiaFera:')).flatMap(([id,e])=>{
    const magia=magias.find(m=>m.id===id.slice(10));
    return magia&&(!magia.concentracao||estado.concentracao===magia.id)?[{...magia,circulo:e.dado,rodadas:e.rodadas,compartilhado:e.compartilhado}]:[];
  });
}

export function companheiroDoTurno(ficha,turno){
  const {efeitos}=estadoDasSubclasses(ficha,turno);
  const companheiro=fichaCompanheiroMP(ficha,calcular(ficha),efeitos);
  if(!companheiro||companheiro.tipo==='draco') return companheiro;
  return aplicarFichaFera(companheiro,efeitosCompartilhados(ficha,turno),efeitos);
}

function ajustarCompanheiro(ficha,regras,turno,id,opcoes,uso,efeitos,rng){
  const fera=companheiroDoTurno(ficha,turno);
  if(!fera||fera.tipo==='draco') throw Error('Somente o companheiro do Mestre das Feras é elegível.');
  const compartilhadas=efeitosCompartilhados(ficha,turno);
  const pendentes=uso.efeitosDeClasse??=[];
  const registrarVida=(delta)=>{
    const restante=fera.pvAtual+delta;
    const pv=Math.max(0,Math.min(fera.pv,restante));
    const forma=fera.formaMetamorfose;
    if(forma&&restante<=0){
      const magia=compartilhadas.find(m=>m.original==='Polymorph');
      finalizar(magia);
      pendentes.push({id:'vidaFeraTransformada',encerrar:true});
      const excedente=Math.max(0,-restante),original=Math.max(0,fera.pvAtualOriginal-excedente);
      pendentes.push({...efeitoMP('vidaFera',fera.perfil,original),lados:fera.pvExtra});
      uso.nota=fera.nome+' volta à forma original com '+original+' / '+fera.pvOriginal+' PV. Dano excedente: '+excedente+'.';
      return uso;
    }
    pendentes.push({...efeitoMP(forma?'vidaFeraTransformada':'vidaFera',forma?.id||fera.perfil,pv),lados:fera.pvExtra});
    uso.nota=fera.nome+' · '+fera.pvAtual+' → '+pv+' / '+fera.pv+' PV.';
    return uso;
  };
  const finalizar=magia=>pendentes.push({id:'magiaFera:'+magia.id,encerrar:true});
  if(id==='retiradaFera'){
    pendentes.push(efeitoMP('retiradaFera'));
    return {...uso,nota:fera.nome+' usou a própria ação bônus para Disparar.'};
  }
  if(id==='testeFera'){
    const t=testarFera(fera,compartilhadas,opcoes,rng);
    if(t.consumiu) finalizar({id:t.consumiu});
    return {...uso,linhas:[{nome:fera.nome,valor:0,estado:t.estado,detalhe:t.detalhe}]};
  }
  if(id==='saudeFera'){
    if(opcoes.escolhaBr==='cura') return registrarVida(Number(opcoes.valorHabilidade));
    const resultado=rolarDanoFera(fera,compartilhadas,opcoes,rng);
    const duplicatas=compartilhadas.find(m=>m.original==='Mirror Image');
    if(resultado.atingiuImagem&&duplicatas){
      if(fera.espelhos>1) pendentes.push(efeitoMP('espelhosFera',duplicatas.id,fera.espelhos-1));
      else {finalizar(duplicatas);pendentes.push({id:'espelhosFera',encerrar:true});}
    }
    const temp=Math.max(0,fera.pvTemp-resultado.dano);
    let dano=Math.max(0,resultado.dano-fera.pvTemp);
    if(fera.pvTemp!==temp) pendentes.push(efeitoMP('tempFera',fera.origemTemp,temp));
    if(fera.heroismo&&resultado.dano) pendentes.push(efeitoMP('heroismoFeraUsado'));
    const ward=compartilhadas.find(m=>m.original==='Death Ward');
    if(ward&&fera.pvAtual>0&&dano>=fera.pvAtual){
      dano=fera.pvAtual-1;finalizar(ward);
      uso.linhas.push({nome:fera.nome,valor:0,estado:'Permaneceu com 1 PV',detalhe:'Proteção contra a Morte compartilhada.'});
    }
    if(resultado.detalhe||resultado.defesa!=='normal') uso.linhas.push({nome:fera.nome,valor:0,estado:resultado.dano+' de dano recebido',
      detalhe:[resultado.detalhe,resultado.defesa!=='normal'?resultado.defesa:''].filter(Boolean).join(' · ')});
    const agressor=nomeAlvo(opcoes.nomeAgressorFera);
    if(agressor&&(opcoes.armaCorporalFera||opcoes.corpoPertoFera)&&resultado.acerto){
      const agathys=compartilhadas.find(m=>m.original==='Armor of Agathys'&&m.id===fera.origemTemp&&fera.pvTemp);
      const escudo=opcoes.corpoPertoFera&&compartilhadas.find(m=>m.original==='Fire Shield');
      for(const magia of [agathys,escudo].filter(Boolean)){
        const tipo=magia.original==='Armor of Agathys'?'de frio':magia.compartilhado?.opcao==='de frio'?'de fogo':'de frio';
        const bruto=magia.original==='Armor of Agathys'?5*magia.circulo:somar(dados(2,8,rng));
        uso.linhas.push({nome:agressor,alvo:agressor,valor:ajustarDefesa(bruto,opcoes.defesaHabilidade),tipo,dano:true,
          detalhe:magia.nome+' compartilhada · Retaliação.'});
      }
    }
    return registrarVida(-dano);
  }
  if(!opcoes.confirmarMP) throw Error('Confirme que o companheiro está a até 9 m.');
  const escolhida=magiasParaCompartilhar(ficha,turno).find(item=>item.id===opcoes.magiaFeraId);
  if(!escolhida) throw Error('Escolha uma magia válida conjurada em você nesta prévia.');
  const {magia,uso:conjuracao}=escolhida;
  const classe=regras.porClasse[conjuracao.origemConjuracao]||regras.porClasse.patrulheiro;
  const nivel=conjuracao.circuloMF||magia.nivel;
  uso.magiaCompartilhada=escolhida.id;
  if(conjuracao.curaPropria>0) return registrarVida(magia.original==='Heal'?70:conjuracao.curaPropria);
  let opcao=conjuracao.opcaoCompartilhar||opcoes.opcaoCompartilhar||'';
  if(['Fire Shield','Absorb Elements','Protection from Energy'].includes(magia.original)){
    const validos=magia.original==='Fire Shield'?['de frio','de fogo']:tiposCompartilhados.slice(0,5).filter(t=>t!=='de força').concat('trovejante');
    if(!validos.includes(opcao)) throw Error('Escolha o tipo elemental usado na conjuração.');
  }
  if(magia.original==='Enlarge/Reduce'&&!['Aumentar','Reduzir'].includes(opcao)) throw Error('Informe se a magia aumenta ou reduz.');
  if(magia.original==='Enhance Ability'&&!['for','des','con','int','sab','car'].includes(opcao)) throw Error('Informe o atributo aprimorado.');
  if(magia.original==='Polymorph'){
    const nd=ficha.escolhasMP.fera==='outro'?
      ['0','0.125','0.25'].includes(String(opcoes.ndMetamorfoseFera))?Number(opcoes.ndMetamorfoseFera):-1:fera.ndNormal;
    const forma=formasMetamorfoseFera(fera).find(c=>c.id===opcao&&c.nd<=nd);
    if(!forma||fera.pvAtual===0) throw Error('Escolha uma forma oficial de ND igual ou inferior ao da fera, enquanto ela tiver PV.');
    pendentes.push({id:'vidaFeraTransformada',encerrar:true},{id:'primalAgarrado',encerrar:true});
  }
  pendentes.push({...efeitoMP('magiaFera:'+magia.id,magia.id,nivel,conjuracao.efeitoAtivo.rodadas),
    compartilhado:{opcao,origem:classe.id,mod:classe.atributoMagia||0,ca:fera.ca||0,salvacao:classe.cd||0}});
  const temp=magia.original==='Armor of Agathys'?5*nivel:magia.original==='False Life'?conjuracao.pvTemp||d(4,rng)+4+5*(nivel-1):
    magia.original==='Enhance Ability'&&opcao==='con'?somar(dados(2,6,rng)):0;
  if(temp>fera.pvTemp) pendentes.push(efeitoMP('tempFera',magia.id,temp));
  if(magia.original==='Mirror Image') pendentes.push(efeitoMP('espelhosFera',magia.id,3));
  if(!efeitos.vidaFera&&magia.original==='Aid') pendentes.push({...efeitoMP('vidaFera',fera.perfil,fera.pvAtual),lados:fera.pvExtra});
  uso.nota=magia.nome+' afeta '+fera.nome+' pela duração da conjuração.'+
    (fichaMagiasFera[magia.original]?' '+fichaMagiasFera[magia.original]+'.':' Registre na mesa os efeitos que dependem de alvo, condição ou posição.');
  return uso;
}

function conjurarPoderMF(ficha,regras,poder,nome,circulo,opcoes,uso,rng){
  const magia=magias.find(m=>m.original===nome||m.id===nome);
  if(!magia) throw Error('Escolha uma magia presente no compêndio de 2014.');
  const origem=poder.origemMF;
  const livre=uso.surtoMF;
  if(!livre&&(bloqueioConjuracao(magia,opcoes.turno,poder.economia)||
      magia.nivel>0&&efeitosDoTurno(ficha,opcoes.turno).subclasses.efeitos.deflexaoArcana))
    throw Error('Você só pode conjurar truques neste momento.');
  if(!uso.surtoMF&&efeitosDoTurno(ficha,opcoes.turno).furiaRodadas) throw Error('Fúria impede conjurar.');
  const conjurador=regras.porClasse[origem];
  if(poder.escolherMagiaMF||poder.truqueLamina){
    const conhecida=estaPreparada(ficha,regras,magia.id,'mago')&&magia.classes.includes('mago');
    if(!conhecida || poder.escolherMagiaMF==='ritual'&&!magia.ritual ||
       poder.escolherMagiaMF==='pergaminho'&&(![1,2].includes(magia.nivel)||tipoDeConjuracao(magia)!=='acao') ||
       poder.truqueLamina&&(magia.nivel||tipoDeConjuracao(magia)!=='acao'))
      throw Error('Escolha uma magia válida do seu grimório para a habilidade.');
  }
  const n=circulo===-1?magia.nivel+1:circulo||magia.nivel;
  const rodadas=duracaoDaConjuracao(magia,n);
  const perfil=modeloDanoMagia(magia);
  const alvos=opcoes.alvosHabilidade?.length?opcoes.alvosHabilidade:opcoes.alvosMagia?.length?opcoes.alvosMagia:
    [{nome:opcoes.alvoHabilidade||opcoes.nomeAlvo,ca:opcoes.ca,mod:opcoes.modTruqueMF??opcoes.testeMod,defesa:opcoes.defesaHabilidade,modo:opcoes.modo}];
  const efeitos=uso.efeitosDeClasse||[];
  const buff=modeloBuff(magia)&&dadosBuff(magia,{circulo:n,pessoal:true,arma:chaveArma(ficha),origem,cd:conjurador.cd,
    alvo:opcoes.alvoHabilidade||opcoes.nomeAlvo});
  const conjuracao={...uso,magiaNivel:magia.nivel,circuloMF:n,escolaMF:magia.escola,magiaOriginalMF:magia.original,
    origemConjuracao:origem,efeitosDeClasse:efeitos,concentracao:magia.concentracao&&!uso.surtoMF?magia.id:'',
    alvoPessoal:magia.alcance==='Pessoal'||['Polymorph','Levitate'].includes(magia.original),
    efeitoAtivo:rodadas===undefined?null:{id:magia.id,rodadas,...(buff?{buff}:{}),
      ...(eventosDeDano(magia).length?{reuso:{origem,circulo:n,alvos:[],pessoal:true}}:{})},
    nota:magia.nome+' · '+poder.efeito};
  let linhas=perfil&&!perfil.somenteEfeito?rolarDanoMagia(magia,regras,conjurador,{alvosMagia:alvos},n,rng).linhas:[];
  if(poder.truqueLamina&&['Booming Blade','Green-Flame Blade'].includes(magia.original))
    linhas=rolarConjuracao(ficha,regras,magia,{...opcoes,origem:'mago'},{linhas:[]},rng).linhas;
  if(uso.surtoMF&&opcoes.incluiEu&&['Fireball','Confusion','Grease'].includes(magia.original)){
    const eu=linhas.find(l=>alvoIgual(l.alvo||l.nome,ficha.nome));
    if(eu) {conjuracao.danoProprio=eu.valor; linhas=linhas.filter(l=>l!==eu);}
  }
  const recupera=origem==='mago' && magia.nivel && magia.escola==='Conjuração' && conjurador.subclasseId==='conjuracao'&&
    conjurador.nivel>=6;
  return {...conjuracao,linhas,...(recupera?{recarregarTransposicaoMF:true}:{}),
    restaurarBarreiraMF:regras.porClasse.mago?.subclasseId==='abjuracao'&&magia.escola==='Abjuração'?2*n:0};
}

function conjurarPoderMP(ficha,regras,poder,nome,adicional,opcoes,uso,rng) {
  if (efeitosDoTurno(ficha,opcoes.turno).furiaRodadas) throw Error('A Fúria impede conjurar.');
  const magia=magias.find(m=>m.original===nome);
  if(!magia) throw Error('A magia não está no compêndio de 2014.');
  if(bloqueioConjuracao(magia,opcoes.turno,poder.economia)) throw Error('Esta conjuração conflita com outra magia deste turno.');
  const circulo=magia.nivel+adicional;
  const origem=poder.recurso==='reforcoFeerico'||poder.recurso==='vagarNeblina'?'patrulheiro':'monge';
  const semConcentracao=nome==='Summon Fey'&&opcoes.semConcentracaoFada;
  const invocacao=nome==='Summon Fey'?criarInvocacao(magia,circulo,opcoes.invocacao?.forma ? opcoes.invocacao :
    {forma:opcoes.formaFadaMP||'Furioso'}):null;
  const rodadas=invocacao?(semConcentracao?10:600):duracaoDaConjuracao(magia,circulo);
  const cd=8+regras.prof+regras.mods.sab;
  const alvosMagia=(opcoes.alvosHabilidade||[]).map(a=>({nome:a.nome,mod:a.mod,modo:a.modo,defesa:a.defesa}));
  const conjurador={cd,acertoMagia:regras.prof+regras.mods.sab,atributoMagia:regras.mods.sab};
  const controleMagia=perfilControleMagia(magia);
  if(controleMagia){
    const conjuracao={...uso,magiaNivel:magia.nivel,circuloMF:circulo,magiaHostil:true,concentracao:magia.id,alvoPessoal:false,
      efeitoAtivo:{id:magia.id,rodadas}};
    return {...conjuracao,...resolverControleMagia(ficha,regras,magia,conjuracao,{...opcoes,origem,alvosMagia,cdControle:cd},controleMagia,rng)};
  }
  const perfil=modeloDanoMagia(magia);
  let linhas=perfil&&!perfil.somenteEfeito&&alvosMagia.length ?
    rolarDanoMagia(magia,regras,conjurador,{alvosMagia},circulo,rng).linhas:[];
  if(!linhas.length&&!perfil&&poder.teste&&alvosMagia.length) linhas=alvosMagia.map((a,i)=>{
    const teste=testeDeHabilidade(poder.teste,inteiro(a.mod,-20,30,0),cd,a.modo,rng);
    return {nome:nomeAlvo(a.nome)||'Alvo '+(i+1),valor:0,resistiu:teste.resistiu,resistenciaProvocada:true,
      estado:teste.resistiu?'Resistiu':'Falhou na resistência',detalhe:teste.detalhe};
  });
  const eventos=eventosDeDano(magia);
  const buff = modeloBuff(magia) && dadosBuff(magia,{circulo,pessoal:true,arma:chaveArma(ficha),origem,cd});
  return {...uso,magiaNivel:magia.nivel,linhas,magiaHostil:!!poder.teste,concentracao:magia.concentracao&&!semConcentracao?magia.id:'',
    alvoPessoal:magia.alcance==='Pessoal'||['Stoneskin','Fly','Gaseous Form'].includes(nome),
    ...(rodadas===undefined?{}:{efeitoAtivo:{id:magia.id,rodadas,...(buff?{buff}:{}),...(invocacao?{invocacao}:{}),
      ...(invocacao||eventos.length?{reuso:{origem,circulo,alvos:[],pessoal:true}}:{})}}),
    nota:magia.nome+(invocacao?(semConcentracao?' · 1 minuto sem concentração.':' · Mantém concentração.'):' · '+poder.efeito)};
}

function reagirAoAtaque(ficha,regras,turno,poder,opcoes,uso,alvo,rng){
  const indice=turno.recebidos.findLastIndex(l=>l.valor>0&&!l.danoContraOutra&&!l.ataque?.aliado);
  const evento=turno.recebidos[indice], monge=regras.porClasse.monge;
  const projetil=poder.reduzirAtaque==='projetil';
  if(projetil&&!opcoes.projetilElegivel) throw Error('Confirme que você sofreu um acerto de arma à distância com um projétil.');
  if(!projetil&&!(evento.ataque?.acertou||evento.ataqueConfirmado)) throw Error('Ao registrar o dano, indique que veio de um ataque que você pôde ver.');
  const reducao=projetil?d(10,rng)+regras.mods.des+monge.nivel:Math.ceil(evento.bruto/2);
  const bruto=Math.max(0,evento.bruto-reducao);
  uso.reducaoCombate={indice,momento:evento.momentoSaude,bruto};
  uso.nota=poder.nome+' · '+evento.bruto+' → '+bruto+' antes de resistências.';
  if(!projetil||bruto||!opcoes.arremessarProj) return uso;
  if(!opcoes.capturaProj) throw Error('Confirme a mão livre para pegar e devolver o projétil.');
  if(!(reservas(ficha,turno,regras).ki?.saldo>0)) throw Error('Devolver o projétil exige 1 ponto de ki.');
  if(!alvo) throw Error('Informe o alvo da devolução do projétil.');
  const dadoMP=dadoMarcial2014(monge.nivel), mod=regras.mods.des+regras.prof;
  const ns=dados(opcoes.modo==='vantagem'||opcoes.modo==='desvantagem'?2:1,20,rng);
  const natural=opcoes.modo==='vantagem'?Math.max(...ns):Math.min(...ns), ca=inteiro(opcoes.ca,1,40,16), critico=natural===20;
  const acerto=critico||natural!==1&&natural+mod>=ca;
  const dano=acerto?ajustarDefesa(Math.max(0,somar(dados(critico?2:1,dadoMP,rng))+regras.mods.des),opcoes.defesaHabilidade):0;
  return {...uso,gastosSubclasse:gastarKi(1),linhas:[{nome:alvo,valor:dano,tipo:evento.tipo,dano:true,acerto,critico,
    detalhe:'Projétil devolvido · d20 ['+ns.join(', ')+'] '+sinal(mod)+' · CA '+ca+(critico?' · Crítico':'')}]};
}

export function danoAposReacao(turno,linha,indice){
  const reducao=turno?.reacao?.reducaoCombate;
  if(!reducao||reducao.indice!==indice||linha.momentoSaude!==reducao.momento) return linha;
  const bruto=reducao.bruto, absorvido=Math.min(bruto,linha.barreiraAbsorveu||0);
  const valor=Math.floor((bruto-absorvido)*linha.fatorMF);
  return {...linha,bruto,valor,barreiraAbsorveu:absorvido,
    reflexo:linha.reflexo?Math.floor(valor/2):0,
    reflexoPsi:linha.reflexoPsi&&valor?{...linha.reflexoPsi,bruto:valor,valor:ajustarDefesa(valor,linha.defesaReflexo)}:null};
}

export function calcularDanoRecebido(ficha,turno,opcoes,rng=Math.random) {
  if (turno?.aplicado) throw Error('Comece uma nova rodada primeiro.');
  const tipo = opcoes.tipo;
  const informado = Number(opcoes.valor);
  if (opcoes.valor==='' || !Number.isInteger(informado) || informado<0 || informado>9999 || !tiposBuff.includes(tipo)) {
    throw Error('Informe o tipo e o valor do dano.');
  }
  const subclasses = estadoDasSubclasses(ficha,turno).efeitos;
  const regras = calcular({...ficha,recursos:{...ficha.recursos,...efeitosDoTurno(ficha,turno),subclasses:{...ficha.recursos.subclasses,efeitos:subclasses}}});
  const estado=efeitosDoTurno(ficha,turno);
  const fonte=nomeAlvo(opcoes.agressor);
  const maldicao=maldicaoDoAlvo(estado,fonte);
  if(maldicao?.escolha==='Resistência para agir'&&subclasses[marcaCombate('maldicaoAcao',fonte)]?.dado&&
      !opcoes.foraDaAcaoInimiga) throw Error(fonte+' perdeu a ação deste turno por Rogar Maldição.');
  const condicoes=condicoesDaCriatura(subclasses,fonte);
  const danoContraOutra=opcoes.alvoAliadoAtaque===true;
  const ataqueInformado=opcoes.rolarAtaque||opcoes.deAtaque;
  if(ataqueInformado){
    if(condicoes.has('incapacitado')) throw Error(fonte+(condicoes.has('atordoado')?' está atordoado':' está incapacitado')+' e não pode atacar.');
    if(!danoContraOutra&&condicoes.has('enfeiticado')) throw Error(fonte+' está enfeitiçado por você e não pode atacá-lo.');
    if(opcoes.foraDaAcaoInimiga&&condicoes.has('semReacoes')) throw Error(fonte+' está sem reações.');
    if(danoContraOutra&&opcoes.oportunidadeInimiga&&subclasses.panache?.dado&&alvoIgual(subclasses.panache.alvo,fonte))
      throw Error('Panache impede ataques de oportunidade contra outras criaturas.');
  }
  const bane=afetadoPorPerdicao(estado,fonte);
  const ataque=rolagemDoAgressor(regras,subclasses,{...opcoes,personagemIncapacitado:!ficha.pv||!!subclasses.tumbaLevistus||opcoes.personagemIncapacitado,maldicaoAtaques:maldicao?.escolha==='Desvantagem em ataques contra você'},rng,bane);
  const bruto=ataque&&!ataque.acertou?0:informado;
  const nPal = regras.nivelPaladino;
  const pal = regras.porClasse.paladino?.subclasseId;
  const gue = regras.porClasse.guerreiro?.subclasseId;
  const bar = regras.porClasse.barbaro;
  const emFuria = !!efeitosDoTurno(ficha,turno).furiaRodadas;
  const tempestade = {deserto:'de fogo',mar:'elétrico',tundra:'frio'};
  const patr = regras.porClasse.patrulheiro;
  const monge = regras.porClasse.monge;
  const fisico = ['contundente','cortante','perfurante'].includes(tipo);
  const m=regras.porClasse.mago, f=regras.porClasse.feiticeiro;
  const {clerigo:c,druida,bruxo,artifice}=regras.porClasse;
  const war=bruxo?.subclasseId;
  const venenoTerra=druida?.subclasseId?.startsWith('circle-of-the-land')&&druida.nivel>=10&&tipo==='de veneno';
  const necroPavor=war==='patrono-morto-vivo'&&bruxo.nivel>=10&&tipo==='necrótico'&&subclasses.formaPavor;
  const danoGenio={dao:'contundente',djinni:'trovejante',efreeti:'de fogo',marid:'frio'};
  const absorvido=danoContraOutra?0:Math.min(bruto,subclasses.barreiraArcana?.dado||0);
  const fonteInfusao=Object.values(regras.infusoesAtivas).find(i=>i.resistencia===tipo||i.elemento===tipo);
  const fontes = [
    fonteInfusao?.nome,
    subclasses.conquistadorInvencivel && 'Conquistador Invencível',
    subclasses.corpoVazio&&tipo!=='de força'&&'Corpo Vazio',
    fisico&&druida?.nivel>=14&&subclasses.formaEstrelas&&'Cheio de Estrelas',
    subclasses.resilienciaInfernal?.alvo===tipo&&!['arma-magica','arma-prata'].includes(opcoes.origem)&&'Resiliência Infernal',
    war==='grande-antigo'&&bruxo.nivel>=10&&tipo==='psíquico'&&'Escudo do Pensamento',
    war==='o-celestial'&&bruxo.nivel>=6&&tipo==='radiante'&&'Alma Radiante',
    war==='the-fathomless'&&bruxo.nivel>=6&&tipo==='frio'&&'Alma Oceânica',
    war==='the-genie'&&bruxo.nivel>=6&&tipo===danoGenio[genioDBA(ficha)]&&'Dádiva Elemental',
    war==='patrono-morto-vivo'&&bruxo.nivel>=10&&tipo==='necrótico'&&'Casco Necrótico',
    fisico&&subclasses.projecaoEspirito&&'Projeção Espiritual',
    artifice?.subclasseId==='alquimista'&&artifice.nivel>=15&&['ácido','de veneno'].includes(tipo)&&'Maestria Química',
    pal==='ancioes' && nPal>=7 && opcoes.origem==='magia' && 'Aura de Proteção contra Magias',
    pal==='quebrador-de-juramento' && nPal>=15 && fisico && opcoes.origem==='arma-comum' && 'Resistência Sobrenatural',
    subclasses.campeaoExaltado && fisico && opcoes.origem==='arma-comum' && 'Campeão Exaltado',
    gue==='psi-warrior' && regras.nivelGuerreiro>=10 && tipo==='psíquico' && 'Mente Protegida',
    (fisico && subclasses['runa-colina'] || tipo==='de veneno' && ficha.escolhasMarciais.runas?.includes('colina')) && 'Runa da Colina',
    fisico && !regras.defesa.armaduraPesada && efeitosDoTurno(ficha,turno).furiaRodadas && 'Fúria',
    danoContraOutra&&ataqueInformado&&subclasses.protetoresAncestrais&&alvoIgual(subclasses.protetoresAncestrais.alvo,fonte)&&'Protetores Ancestrais',
    emFuria && bar?.subclasseId==='caminho-do-guerreiro-totemico' && ficha.escolhasBarbaro.totem==='urso' && tipo!=='psíquico' && 'Totem do Urso',
    bar?.subclasseId==='arauto-da-tempestade' && bar.nivel>=6 && tipo===tempestade[ficha.escolhasBarbaro.ambiente] && 'Alma da Tempestade',
    subclasses.aspectoDragao?.alvo===tipo && 'Aspecto da Serpe',
    patr?.subclasseId==='drakewarden' && patr.nivel>=7 && subclasses.invocarDraco?.alvo===tipo && 'Elo de Presa e Escama',
    fisico && opcoes.origem==='arma-comum' && ficha.recursos.alvoPessoal &&
      magias.find(m=>m.id===efeitosDoTurno(ficha,turno).concentracao)?.original==='Stoneskin' && 'Pele de Pedra',
    pal==='juramento-da-redencao' && nPal===20 && opcoes.fontePacifica && 'Emissário da Redenção',
    m?.subclasseId==='abjuracao'&&m.nivel>=14&&opcoes.origem==='magia'&&'Resistência a Magias',
    m?.subclasseId==='necromancia'&&m.nivel>=10&&tipo==='necrótico'&&'Habituado à Morte',
    subclasses.pedraTransmutador?.alvo===tipo&&'Pedra do Transmutador',
    subclasses.resistenciaLinhagem?.alvo===tipo&&'Afinidade Elemental',
    subclasses.surtoResistencia&&'Surto de Magia Selvagem',
    subclasses.formaUmbral&&!['de força','radiante'].includes(tipo)&&'Forma Umbral',
    f?.subclasseId==='aberrant-mind'&&f.nivel>=6&&tipo==='psíquico'&&'Defesas Psíquicas',
    f?.subclasseId==='feiticeiro-da-tempestade'&&f.nivel>=6&&['elétrico','trovejante'].includes(tipo)&&'Coração da Tempestade',
    f?.subclasseId==='feiticaria-lunar'&&f.nivel>=14&&faseAtual(ficha,subclasses)==='crescente'&&
      ['radiante','necrótico'].includes(tipo)&&'Capacitação Lunar',
    subclasses.luaCrescenteResiste&&'Fenômeno Lunar',
    c?.subclasseId==='dominio-da-forja'&&c.nivel>=6&&tipo==='de fogo'&&'Alma da Forja',
    c?.nivel>=17&&fisico&&opcoes.origem==='arma-comum'&&(
      c.subclasseId==='guerra'?'Avatar da Batalha':c.subclasseId==='dominio-da-forja'&&regras.defesa.armaduraPesada?'Santo da Forja e do Fogo':'')
  ].filter(Boolean);
  const purezaCorpo=monge?.nivel>=10&&tipo==='de veneno';
  if(purezaCorpo) fontes.push('Pureza Corporal · Imunidade a veneno');
  const imuneForja=c?.subclasseId==='dominio-da-forja'&&c.nivel>=17&&tipo==='de fogo';
  if(venenoTerra) fontes.push('Proteção da Natureza · Imunidade a veneno');
  if(necroPavor) fontes.push('Forma do Pavor · Imunidade a necrótico');
  const broche=regras.infusoesAtivas.replica_brocheEscudo&&opcoes.misseisMagicosInfusao;
  if(broche) fontes.push('Broche de Proteção · Imune a Mísseis Mágicos');
  const imune=broche||purezaCorpo||venenoTerra||necroPavor||imuneForja||f?.subclasseId==='feiticeiro-da-tempestade'&&f.nivel>=18&&['elétrico','trovejante'].includes(tipo);
  if(imune&&!broche&&!purezaCorpo&&!venenoTerra&&!necroPavor) fontes.push(imuneForja?'Santo da Forja e do Fogo · Imunidade':'Alma do Vento · Imunidade');
  const evasao = opcoes.evasaoMP && (monge?.nivel>=7 || patr?.subclasseId==='hunter' && patr.nivel>=15 &&
    ficha.escolhasMP.cacador.defesa==='evasao');
  const vulneravel=Boolean(subclasses.tumbaLevistus&&tipo==='de fogo'||subclasses.surtoPlanta||subclasses.surtoPerfurante&&tipo==='perfurante');
  const fatorMF=imune||evasao&&opcoes.passouEvasaoMP?0:(fontes.length?0.5:1)*(evasao?0.5:1)*(vulneravel?2:1);
  if(vulneravel) fontes.push(subclasses.tumbaLevistus&&tipo==='de fogo'?'Tumba de Levistus · Vulnerabilidade a fogo':'Vulnerabilidade do Surto de Magia Selvagem');
  const fontesAplicadas=danoContraOutra?fontes.filter(f=>f==='Protetores Ancestrais'):fontes;
  const fator=danoContraOutra?(fontesAplicadas.length?0.5:1):fatorMF;
  const valor = Math.floor((bruto-absorvido)*fator);
  const reflexoPsi=danoContraOutra?null:reflexoDoPensamento(bruxo,tipo,valor,fonte,opcoes.defesaReflexo);
  const acertou=ataque?ataque.acertou:opcoes.deAtaque===true;
  const refleteConquista=!danoContraOutra&&acertou&&pal==='juramento-da-conquista'&&nPal>=15&&ficha.pv>0&&
    !subclasses.tumbaLevistus&&!opcoes.personagemIncapacitado;
  const reflexoConquista=refleteConquista?{alvo:fonte||'Agressor',valor:ajustarDefesa(Math.max(1,regras.mods.car),opcoes.defesaReflexoConquista)}:null;
  return {bruto,tipo,valor,fontes:fontesAplicadas,fatorMF:fator,barreiraAbsorveu:absorvido,ataque,danoContraOutra,
    alvoExterno:danoContraOutra?nomeAlvo(opcoes.nomeAlvoRecebido):'',agressor:fonte,reflexoPsi,reflexoConquista,defesaReflexo:opcoes.defesaReflexo,ataqueConfirmado:opcoes.deAtaque===true,
    furiaImplacavel:bar?.nivel>=11&&emFuria&&opcoes.usarFuriaImplacavel===true,critico:(ataque?.critico??opcoes.criticoRecebido===true)&&!(druida?.subclasseId==='circle-of-spores'&&druida.nivel>=14&&ficha.pv>0&&!opcoes.incapacitadoDBA),
    forcaSepultura:opcoes.forcaSepultura===true&&f?.subclasseId==='adepto-das-sombras'&&!opcoes.criticoRecebido&&tipo!=='radiante',
    sentinela:opcoes.sentinela===true,
    domProtetor:bruxo?.invocacoes.includes('domProtetores')&&nomesDoLivro(ficha,regras).some(n=>alvoIgual(n,ficha.nome))&&opcoes.usarDomProtetor===true,
    dominioMorte:opcoes.dominioMorte===true && monge?.subclasseId==='way-of-the-long-death' && monge.nivel>=11,
    reflexo:!danoContraOutra&&fontes.includes('Emissário da Redenção') && (opcoes.deAtaque||ataque?.acertou) ? Math.floor(valor/2):0};
}

const resistenciasIniciais = {
  barbaro:['for','con'],bardo:['des','car'],bruxo:['sab','car'],clerigo:['sab','car'],druida:['int','sab'],
  feiticeiro:['con','car'],guerreiro:['for','con'],ladino:['des','int'],mago:['int','sab'],monge:['for','des'],
  paladino:['sab','car'],patrulheiro:['for','des'],artifice:['con','int']
};

export function rolarTestePessoal(ficha,turno,opcoes,rng=Math.random) {
  const r = calcular(ficha);
  const {efeitos,recursos} = estadoDasSubclasses(ficha,turno);
  const m=r.porClasse.mago, f=r.porClasse.feiticeiro;
  const c=r.porClasse.clerigo,b=r.porClasse.bardo;
  const pal = r.porClasse.paladino;
  const gue = r.porClasse.guerreiro;
  const bar = r.porClasse.barbaro;
  const lad = r.porClasse.ladino;
  const monge = r.porClasse.monge;
  const patr = r.porClasse.patrulheiro;
  const emFuria = efeitosDoTurno(ficha,turno?.aplicado?null:turno).furiaRodadas>0;
  const atributo = opcoes.tipo==='iniciativa' ? 'des' : opcoes.atributo;
  const rotulo = atributos.find(([id])=>id===atributo)?.[1];
  if (!rotulo) throw Error('Escolha um atributo.');
  const resistencia = opcoes.tipo==='resistencia';
  const pericia = opcoes.pericia;
  const alvoEfeito = opcoes.condicao;
  const druidaDBA=r.porClasse.druida, bruxoDBA=r.porClasse.bruxo, artificeDBA=r.porClasse.artifice;
  const protegido = ['aberracao','celestial','elemental','feerico','infero','morto-vivo'].includes(opcoes.fonte);
  const imuneDBA=alvoEfeito==='enfeiticado'&&bruxoDBA?.subclasseId==='arquifada'&&bruxoDBA.nivel>=10||
    alvoEfeito==='amedrontado'&&efeitos.formaPavor||
    druidaDBA?.subclasseId==='circle-of-spores'&&druidaDBA.nivel>=14&&['cego','surdo','amedrontado','envenenado'].includes(alvoEfeito)||
    druidaDBA?.subclasseId?.startsWith('circle-of-the-land')&&druidaDBA.nivel>=10&&
      (['envenenado','doenca'].includes(alvoEfeito)||['feerico','elemental'].includes(opcoes.fonte)&&['amedrontado','enfeiticado'].includes(alvoEfeito))||
    artificeDBA?.subclasseId==='alquimista'&&artificeDBA.nivel>=15&&alvoEfeito==='envenenado';
  if(resistencia&&monge?.nivel>=10&&['envenenado','doenca'].includes(alvoEfeito))
    return {nome:rotulo,estado:'Imune ao efeito',valor:0,detalhe:'Pureza Corporal.'};
  if(resistencia&&r.nivelPaladino>=3&&alvoEfeito==='doenca')
    return {nome:rotulo,estado:'Imune ao efeito',valor:0,detalhe:'Saúde Divina.'};
  if(resistencia&&imuneDBA) return {nome:rotulo,estado:'Imune ao efeito',valor:0,detalhe:'Imunidade da subclasse aplicada à condição.'};
  if (resistencia && ficha.pv>0 &&
      (r.nivelPaladino>=10 && alvoEfeito==='amedrontado' ||
       pal?.subclasseId==='devocao' && (r.nivelPaladino>=7 && alvoEfeito==='enfeiticado' ||
       r.nivelPaladino>=15 && protegido && ['amedrontado','enfeiticado','possessao'].includes(alvoEfeito)))) {
    return {nome:rotulo,estado:'Imune ao efeito',valor:0,detalhe:'Imunidade do paladino aplicada ao gatilho informado.'};
  }
  if (resistencia && emFuria && bar?.subclasseId==='path-of-the-berserker' && bar.nivel>=6 &&
      ['amedrontado','enfeiticado'].includes(alvoEfeito))
    return {nome:rotulo,estado:'Imune ao efeito',valor:0,detalhe:'Fúria Inabalável também suspende condições anteriores enquanto durar.'};
  const fontes = [];
  const gastosSubclasse=[], efeitosDeClasse=[];
  let vantagem = false, proficienteIntegral=false;
  const bracoAstral = efeitos.bracosAstrais || efeitos.despertarAstral;
  let mod = atributo==='for'&&bracoAstral&&opcoes.usarSabedoriaMP ? r.mods.sab:r.mods[atributo];
  if (opcoes.tipo==='iniciativa') {
    mod=r.iniciativa;
    fontes.push('Iniciativa '+sinal(mod));
    vantagem = bar?.nivel>=7||lad?.subclasseId==='batedor'&&lad.nivel>=13;
    if(bar?.nivel>=7) fontes.push('Instinto Selvagem');
    if(efeitos.bencaoVigilante?.lados){
      vantagem=true;
      efeitosDeClasse.push({id:'bencaoVigilante',encerrar:true});
      fontes.push('Bênção Vigilante');
    }
    if(r.infusoesAtivas.elmoProntidao){vantagem=true;fontes.push('Elmo de Prontidão');}
    if (ficha.escolhasMarciais.runas?.includes('tempestade') && ficha.pv) fontes.push('Runa da Tempestade · Imune a surpresa');
  } else if (resistencia) {
    const entrenado = resistenciasIniciais[ficha.classe]?.includes(atributo);
    const menteFerro = patr?.subclasseId==='perseguidor-obscuro' && patr.nivel>=7 &&
      (atributo==='sab'||resistenciasIniciais[ficha.classe]?.includes('sab')&&atributo===ficha.escolhasMP.menteFerro);
    const treinado = entrenado || monge?.nivel>=14 || lad?.nivel>=15&&atributo==='sab' || menteFerro || atributo==='con'&&efeitos.pedraTransmutador?.dado&&efeitos.pedraTransmutador.alvo==='con' ||
      gue?.subclasseId==='samurai' && gue.nivel>=7 &&
      (atributo==='sab' || resistenciasIniciais[ficha.classe]?.includes('sab') && atributo===ficha.resistenciaSamurai);
    if (treinado) {mod+=r.prof; fontes.push('Proficiência');}
    const protecao=Object.values(r.infusoesAtivas).reduce((n,i)=>n+(i.salvacao||0),0);
    if(protecao){mod+=protecao;fontes.push('Proteção de itens infundidos +'+protecao);}
    if (r.aura!==null && ficha.pv) {mod+=r.aura; fontes.push('Aura de Proteção');}
    if(artificeDBA?.nivel>=20&&ficha.escolhasDBA.sintonias){mod+=ficha.escolhasDBA.sintonias; fontes.push('Alma do Artífice +'+ficha.escolhasDBA.sintonias);}
    if(atributo==='des'&&meiaCoberturaCanhao(r,efeitos,opcoes.pertoCanhao)){mod+=2; fontes.push('Posição Fortificada · meia cobertura');}
    if (atributo==='des' && (efeitos.baluarteForca||efeitos.coberturaEnxame||c?.subclasseId==='twilight-domain'&&c.nivel>=17&&efeitos.santuarioCrepusculo)) {
      mod+=2; fontes.push('Meia cobertura');
    }
    vantagem = Boolean(efeitos.vontadeVigilante && ['int','sab','car'].includes(atributo) ||
      efeitos.campeaoExaltado && atributo==='sab' || gue?.subclasseId==='cavaleiro' && alvoEfeito==='montaria' ||
      pal?.subclasseId==='oath-of-the-crown' && r.nivelPaladino>=15 && ['paralisado','atordoado'].includes(alvoEfeito) ||
      efeitos.nimbus && opcoes.magia && ['infero','morto-vivo'].includes(opcoes.fonte) ||
      efeitos.defesaPaciente && atributo==='des' ||
      (patr?.subclasseId==='fey-wanderer'&&patr.nivel>=7 ||
        patr?.subclasseId==='hunter'&&patr.nivel>=7&&ficha.escolhasMP.cacador.tatica==='vontade') &&
        (alvoEfeito==='amedrontado'||patr.subclasseId==='fey-wanderer'&&alvoEfeito==='enfeiticado'));
  } else {
    const envoy = gue?.subclasseId==='purple-dragon-knight' && gue.nivel>=7 && pericia==='Persuasão';
    const sobrevivencialista = lad?.subclasseId==='batedor' && ['Natureza','Sobrevivência'].includes(pericia);
    const sussurro = lad?.subclasseId==='phantom' && alvoIgual(efeitos.periciaFantasma?.alvo,pericia);
    const treinoMP = monge?.subclasseId==='way-of-mercy'&&['Medicina','Intuição'].includes(pericia) ||
      monge?.subclasseId==='mestre-bebado'&&pericia==='Atuação' ||
      patr?.subclasseId==='fey-wanderer'&&pericia===ficha.escolhasMP.glamour;
    const saber=c?.subclasseId==='conhecimento'&&ficha.escolhasCB.conhecimento.includes(pericia);
    const astuto=temOpcional(ficha,'exploradorHabil')&&pericia&&ficha.opcionaisTasha.periciaExplorador===pericia;
    const terra=patr&&!temOpcional(ficha,'exploradorHabil')&&opcoes.testeTerrenoFavorito&&['int','sab'].includes(atributo)&&Boolean(pericia);
    const profCB=saber||astuto||c?.subclasseId==='natureza'&&ficha.escolhasCB.periciaNatureza===pericia||
      c?.subclasseId==='arcana-domain'&&pericia==='Arcanismo'||Boolean(pericia&&efeitos.conhecimentoEras?.alvo===pericia)||
      efeitos.conhecimentoEras?.alvo==='Ferramenta'&&opcoes.ferramenta;
    proficienteIntegral=Boolean(opcoes.proficiente||envoy||sobrevivencialista||sussurro||treinoMP||profCB);
    if (proficienteIntegral) mod+=r.prof*(opcoes.especialista||envoy||sobrevivencialista||saber||astuto||terra?2:1);
    else if (gue?.subclasseId==='champion' && gue.nivel>=7 && ['for','des','con'].includes(atributo)) {
      mod+=Math.ceil(r.prof/2); fontes.push('Atleta Notável');
    } else if(b?.nivel>=2){mod+=Math.floor(r.prof/2); fontes.push('Versatilidade de Bardo');}
    if(terra&&proficienteIntegral) fontes.push('Explorador Natural · proficiência dobrada');
    if(patr&&!temOpcional(ficha,'inimigoMarcadoTasha')&&opcoes.testeInimigoFavorito&&
      (atributo==='int'||atributo==='sab'&&pericia==='Sobrevivência')){vantagem=true; fontes.push('Inimigo Favorito');}
    if(pericia==='Enganação'&&efeitos.vestirSombra&&opcoes.disfarceCB){mod+=5; fontes.push('Manto dos Sussurros');}
    if (pericia==='Persuasão' && efeitos.emissarioPaz) {mod+=5; fontes.push('Emissário da Paz');}
    if (pericia==='Persuasão' && gue?.subclasseId==='samurai' && gue.nivel>=7) {mod+=r.mods.sab; fontes.push('Cortesão Elegante');}
    if (patr?.subclasseId==='fey-wanderer'&&atributo==='car') {
      mod+=Math.max(1,r.mods.sab);
      fontes.push('Glamour Sobrenatural');
    }
    const runas = ficha.escolhasMarciais.runas || [];
    vantagem = Boolean((efeitos.rostoAstral||efeitos.despertarAstral)&&['Intuição','Intimidação'].includes(pericia) ||
      efeitos.lendaViva && atributo==='car' || efeitos.atletaInigualavel && ['Atletismo','Acrobacia'].includes(pericia) ||
      efeitos.manobraElegante && !turno?.danos?.some(l=>l.consumiuElegancia) && ['Atletismo','Acrobacia'].includes(pericia) ||
      lad?.subclasseId==='thief' && lad.nivel>=9 && opcoes.meioDeslocamento && pericia==='Furtividade' ||
      lad?.subclasseId==='inquiridor' && lad.nivel>=9 && opcoes.meioDeslocamento && ['Percepção','Investigação'].includes(pericia) ||
      lad?.subclasseId==='assassino' && lad.nivel>=13 && opcoes.impostor && pericia==='Enganação' ||
      runas.includes('nuvem') && ['Prestidigitação','Enganação'].includes(pericia) ||
      runas.includes('gelo') && ['Lidar com Animais','Intimidação'].includes(pericia) ||
      runas.includes('pedra') && pericia==='Intuição');
    if (runas.includes('fogo') && opcoes.proficiente && opcoes.ferramenta && !opcoes.especialista) {
      mod+=r.prof; fontes.push('Runa de Fogo');
    }
  }
  if (opcoes.tipo!=='iniciativa') {
    if (emFuria && !r.defesa.armaduraPesada && atributo==='for') vantagem = true;
    if (efeitos.gigante && atributo==='for') vantagem=true;
    if (efeitos['runa-gelo'] && ['for','con'].includes(atributo)) {mod+=2; fontes.push('Runa de Gelo');}
  }
  if(resistencia&&atributo==='con'&&opcoes.concentracaoMF&&bruxoDBA?.invocacoes.includes('menteMistico')){vantagem=true; fontes.push('Mente Mística');}
  if(resistencia&&atributo==='des'&&efeitos.esquivarBasico&&!opcoes.semEsquiva) vantagem=true;
  if(resistencia&&efeitos.contraencanto&&['amedrontado','enfeiticado'].includes(alvoEfeito)&&!opcoes.incapacitadoCB) vantagem=true;
  if(resistencia&&atributo==='des'&&bar?.nivel>=2&&opcoes.vejoPerigo){vantagem=true; fontes.push('Sentido de Perigo');}
  if (resistencia && alvoEfeito==='envenenado' && ficha.escolhasMarciais.runas?.includes('colina')) vantagem = true;
  if (resistencia && ['con','des'].includes(atributo) && efeitos.fichasAlma?.dado>0) vantagem = true;
  if(resistencia){
    if(patr?.nivel>=8&&opcoes.plantasMagicas){vantagem=true; fontes.push('Passo da Terra · plantas mágicas');}
    if(m?.subclasseId==='abjuracao'&&m.nivel>=14&&opcoes.magia) vantagem=true;
    if(f?.subclasseId==='aberrant-mind'&&f.nivel>=6&&['enfeiticado','amedrontado'].includes(alvoEfeito)) vantagem=true;
    if(efeitos.cancaoLamina&&atributo==='con'&&opcoes.concentracaoMF){
      mod+=Math.max(1,r.mods.int);
      fontes.push('Canção da Lâmina');
    }
    if(m?.subclasseId==='mago-de-guerra'&&m.nivel>=10&&(efeitosDoTurno(ficha,turno).concentracao||efeitos.inimigoMarcadoTasha)){
      mod+=2;
      fontes.push('Magia Durável');
    }
  }
  if(!resistencia&&atributo==='des'&&pericia==='Furtividade'&&efeitos.camuflagemPatrulheiro){
    mod+=10;
    fontes.push('Esconder-se à Vista de Todos · +10');
  }
  if(!resistencia&&efeitos.cancaoLamina&&pericia==='Acrobacia') vantagem=true;
  if(!resistencia&&pericia==='Atuação'&&m?.subclasseId==='bladesinging'&&!opcoes.proficiente) mod+=r.prof;
  if(!resistencia&&opcoes.dragaoMF&&atributo==='car'&&f?.subclasseId==='draconic-sorcery'&&opcoes.proficiente&&!opcoes.especialista){
    mod+=r.prof;
    fontes.push('Ancestral Dracônico');
  }
  if(f?.subclasseId==='feiticaria-lunar'&&f.nivel>=14){
    const fase=faseAtual(ficha,efeitos);
    if(!resistencia&&fase==='cheia'&&['Investigação','Percepção'].includes(pericia)&&efeitos.luzLua||
       !resistencia&&fase==='nova'&&atributo==='des'&&pericia==='Furtividade') vantagem=true;
  }
  if(!resistencia&&pericia==='Percepção'&&opcoes.visaoMF&&efeitos.surtoPercepcao) vantagem=true;
  const densidade=atributo==='for'&&efeitos.ajustarDensidade?.dado?efeitos.ajustarDensidade.alvo:'';
  if(densidade==='pesado') vantagem=true;
  if (!resistencia && alvoEfeito==='moverObjeto' && atributo==='for' && bar?.subclasseId==='caminho-do-guerreiro-totemico' &&
      bar.nivel>=6 && ficha.escolhasBarbaro.aspecto==='urso') vantagem = true;
  if (vantagem) fontes.push('Vantagem de subclasse');
  if(atributo==='for'&&opcoes.usarForcaMagica&&r.infusoesAtivas.forcaMagica&&recursos[chaveInfusao('forcaMagica')]?.saldo>0){
    mod+=r.mods.int;
    gastosSubclasse.push(chaveInfusao('forcaMagica'));
    fontes.push('Armadura de Força Mágica '+sinal(r.mods.int));
  }
  mod += inteiro(opcoes.ajustePessoal,-20,30,0);
  let modo = ficha.exaustao>=3 && resistencia || ficha.exaustao && !resistencia ?
    usaDesvantagem(vantagem?usarVantagem(opcoes.modo):opcoes.modo) : vantagem ? usarVantagem(opcoes.modo) : opcoes.modo;
  if(densidade==='leve'||!resistencia&&opcoes.veFonteMedo&&Object.keys(efeitos).some(k=>k.startsWith('medoPessoal:'))) modo=usaDesvantagem(modo);
  const dc = inteiro(opcoes.cd,1,40,15);
  const prata=b?.subclasseId==='college-of-eloquence'&&!resistencia&&atributo==='car'&&['Persuasão','Enganação'].includes(pericia);
  const talentoConfiavel=!resistencia&&lad?.nivel>=11&&proficienteIntegral;
  if(talentoConfiavel) fontes.push('Talento Confiável');
  const piso = efeitos.transeOrdem||prata||talentoConfiavel?10:lad?.subclasseId==='inquiridor' && !resistencia && pericia==='Intuição' && opcoes.mentira ? 8 : 0;
  if(prata) fontes.push('Língua de Prata');
  const azarBebado=modo==='desvantagem'&&opcoes.sorteBebadoMP&&monge?.subclasseId==='mestre-bebado'&&monge.nivel>=11&&
    reservas(ficha,turno,r).ki?.saldo>=2;
  if(azarBebado) {modo='normal'; fontes.push('Sorte do Bêbado · 2 ki');}
  const presa=patr?.subclasseId==='exterminador-de-monstros'&&patr.nivel>=7&&efeitos.presaExterminador&&
    opcoes.testeDaPresaMP&&(resistencia||opcoes.escaparPresaMP)?d(6,rng):0;
  if(presa) {mod+=presa; fontes.push('Defesa Sobrenatural +'+presa);}
  if(azarBebado) gastosSubclasse.push(...gastarKi(2));
  let rngTeste=rng, pisoTeste=piso;
  if(!efeitos.portentoTurno&&idsPortento.includes(opcoes.portentoMF)&&efeitos[opcoes.portentoMF]?.dado) {
    const portento=efeitos[opcoes.portentoMF].dado;
    rngTeste=()=> (portento-0.5)/20;
    modo='normal';
    pisoTeste=0;
    efeitosDeClasse.push({id:opcoes.portentoMF,encerrar:true},{id:'portentoTurno',rodadas:1});
    fontes.push('Portento');
  } else if(opcoes.maresCaosMF&&recursos.maresCaos?.saldo>0){
    modo=usarVantagem(modo);
    gastosSubclasse.push('maresCaos');
    fontes.push('Marés do Caos');
  }
  const dragao=efeitos.formaEstrelas?.alvo==='dra';
  if(dragao&&(!resistencia&&['int','sab'].includes(atributo)||resistencia&&atributo==='con'&&opcoes.concentracaoMF)) {
    pisoTeste=Math.max(pisoTeste,10);fontes.push('Dragão da Forma Estrelada');
  }
  if(efeitos.totemPastor?.alvo==='urso'&&atributo==='for'&&opcoes.auraUrsoDBA) modo=usarVantagem(modo);
  const teste = testeDeHabilidade(opcoes.tipo==='iniciativa'?'Iniciativa':pericia && !resistencia?pericia:rotulo,mod,dc,modo,rngTeste,pisoTeste);
  const bencao = resistencia && efeitosDoTurno(ficha,turno).concentracao==='bencao' && efeitosDoTurno(ficha,turno).alvoPessoal;
  const adicional = bencao ? d(4,rng) : 0;
  const reforco = !resistencia && efeitos.reforcoSelvagem ? d(3,rng) : 0;
  const favor=resistencia&&opcoes.favorDeusesMF&&recursos.favorDeuses?.saldo>0&&teste.total+adicional<dc?d(4,rng)+d(4,rng):0;
  if(favor){gastosSubclasse.push('favorDeuses'); fontes.push('Favorecido pelos Deuses +'+favor);}
  let cb=0;
  if(opcoes.vinculoPertoCB&&efeitos.vinculoCoragem?.lados&&!efeitos.dadoVinculoTurno){
    cb+=d(4,rng); fontes.push('Vínculo Encorajador +'+cb);
    efeitosDeClasse.push(efeitoCB('dadoVinculoTurno'));
  }
  if(opcoes.periciaInigualavelCB&&!resistencia&&b?.subclasseId==='college-of-lore'&&b.nivel>=14&&recursos.inspiracaoBardo?.saldo>0){
    const valor=d(ladosInspiracao(b),rng);
    cb+=valor; fontes.push('Perícia Inigualável +'+valor);
    gastosSubclasse.push('inspiracaoBardo');
  }
  if(!resistencia&&efeitos.contoErudito?.lados&&['int','sab','car'].includes(atributo)){
    const valor=d(ladosInspiracao(b),rng);
    cb+=valor; fontes.push('Conto do Erudito +'+valor);
  }
  const ousadia=resistencia&&efeitos.elixirOusadia?d(4,rng):0;
  if(ousadia) fontes.push('Elixir de Ousadia +'+ousadia);
  const tentaculos=magias.find(m=>m.id===efeitosDoTurno(ficha,turno).concentracao)?.original==='Black Tentacles';
  const tentaculoProtege=tentaculos&&r.porClasse.bruxo?.subclasseId==='the-fathomless'&&r.porClasse.bruxo.nivel>=10;
  const externos=adicional+reforco+favor+cb+ousadia;
  let total=teste.total+externos;
  if(resistencia&&total<dc&&monge?.nivel>=14&&opcoes.almaDiamante&&recursos.ki?.saldo>0){
    const segundo=testeDeHabilidade(rotulo,mod,dc,modo,rng,piso);
    total=segundo.total+externos;
    gastosSubclasse.push('ki');fontes.push('Alma de Diamante · '+segundo.detalhe+' · Total '+total);
  }
  if(!resistencia&&atributo==='for'&&bar?.nivel>=18&&total<ficha.for){total=ficha.for;fontes.push('Força Indomável · Total '+total);}
  const escudoTal=bruxoDBA?.pacto==='talisma'&&ficha.escolhasCombate.portadorTalisma&&opcoes.usarTalisma&&total<dc&&opcoes.tipo!=='iniciativa'&&
    (!resistencia||bruxoDBA.invocacoes.includes('protecaoTalisma'));
  const reservaTal=resistencia?'protecaoTalisma':'talismTeste';
  if(escudoTal&&recursos[reservaTal]?.saldo>0){const n=d(4,rng);total+=n;gastosSubclasse.push(reservaTal);fontes.push('Talismã +'+n+' · Total '+total);}
  const orientada=opcoes.tipo==='teste'&&total<dc&&opcoes.orientacaoMagica&&
    temOpcional(ficha,'orientacaoMagica')&&saldoFeiticaria(ficha,turno)>0&&rngTeste===rng;
  if(orientada){
    const rolagens=[...teste.rolagem];
    const novo=d(20,rng);
    rolagens[rolagens.indexOf(teste.natural)]=novo;
    const melhor=modo==='vantagem'?Math.max(...rolagens):Math.min(...rolagens);
    total+=Math.max(pisoTeste,melhor)-Math.max(pisoTeste,teste.natural);
    fontes.push('Orientação Mágica · '+teste.natural+' → '+novo+' · Total '+total);
  }
  return {nome:opcoes.tipo==='iniciativa'?'Iniciativa':rotulo,valor:total,cd:dc,
    gastosSubclasse,efeitosDeClasse,custoFeiticariaMF:orientada?1:0,
    falhou:resistencia && total<dc,perdeuConcentracaoCB:resistencia&&total<dc&&opcoes.concentracaoMF&&atributo==='con'&&!tentaculoProtege,
    consumiuElegancia:!resistencia && !!efeitos.manobraElegante &&
      !turno?.danos?.some(l=>l.consumiuElegancia) && ['Atletismo','Acrobacia'].includes(pericia),
    estado:opcoes.tipo==='iniciativa'?'Iniciativa '+total:total>=dc?'Passou':'Falhou',
    detalhe:[opcoes.tipo==='iniciativa'?teste.detalhe.split(' · CD ')[0]:teste.detalhe,
      adicional?'Bênção +'+adicional+' · Total '+total:'',reforco?'Reforço Mágico +'+reforco+' · Total '+total:'',...fontes].filter(Boolean).join(' · ')};
}

function resolverVida(ficha,turno,regras,recebidos,rng,antesDe=Infinity) {
  const eventos = [
    ...[...usosDoTurno(turno),turno?.velocidade].filter(Boolean).map((uso,i)=>{
      const curaPropria = uso.curaPropria ?? (uso.alvo==='aliado' ? 0 : typeof uso.cura==='number' ? uso.cura :
        uso.cura ? somar((uso.linhas || []).map(l=>l.valor)) : 0);
      return {momento:uso.momentoSaude??(uso.id==='sub:almaArtifice'?Number.MAX_SAFE_INTEGER-1:-100+i),cura:curaPropria+Number(uso.curaExtra||0),
        formaDBA:uso.formaDBA,curaFormaDBA:uso.curaFormaDBA,tempEsporosDBA:uso.tempEsporosDBA,
        pvTemp:uso.pvTemp,pvContoCB:uso.pvContoCB,dano:uso.danoRecebido||uso.danoProprio,restaura:uso.restaurarBarreiraMF,consome:uso.consumoBarreiraMF};
    }),
    ...[...ataquesDoTurno(turno),...(turno?.danos || [])].map(l=>({momento:l.momentoSaude,cura:l.curaExtra,formaDBA:l.formaDBA,curaFormaDBA:l.curaFormaDBA,tempEsporosDBA:l.tempEsporosDBA,pvTemp:l.pvTemp,pvContoCB:l.pvContoCB,dano:l.danoProprio,
      restaura:l.restaurarBarreiraMF,consome:l.consumoBarreiraMF})),
    ...recebidos.map((original,i)=>{
      const l=danoAposReacao(turno,original,i);
      if(l.danoContraOutra||l.ataque?.aliado) return null;
      const reacao=turno?.reacao;
      const tumba=reacao?.tumbaEvento;
      const pvTumba=tumba?.indice===i&&tumba.momento===l.momentoSaude?tumba.pv:0;
      const reducao=reacao?.reducaoDBA&&i===recebidos.findLastIndex(x=>(x.momentoSaude??0)<(reacao.momentoSaude??Infinity))?reacao.reducaoDBA:0;
      return {momento:l.momentoSaude,tumba:pvTumba,dano:Math.max(0,l.valor-reducao),bruto:l.bruto,fator:l.fatorMF,reducao,critico:l.critico,
        sentinela:l.sentinela,domProtetor:l.domProtetor,dominioMorte:l.dominioMorte,forcaSepultura:l.forcaSepultura,furiaImplacavel:l.furiaImplacavel};
    }),
    ...(turno?.testeMorte?[{momento:turno.testeMorte.momentoSaude,testeMorte:turno.testeMorte.dado}]:[])
  ].filter(e=>e&&(e.momento ?? 0)<antesDe).sort((a,b)=>(a.momento ?? 0)-(b.momento ?? 0));
  let pv = Math.min(ficha.pvMax,ficha.pv+curaInicioTurno(ficha,regras));
  let temp = ficha.pvTemp;
  let tempTumba=Boolean(ficha.recursos.subclasses.efeitos.tumbaLevistus?.dado&&temp);
  const efeitosIniciais=ficha.recursos.subclasses.efeitos;
  const besta=dadosAtivosDBA(efeitosIniciais);
  let forma=besta?{pv:besta.pv,max:besta.pvMax}:null;
  let esporaAtiva=Boolean(efeitosIniciais.entidadeEsporos&&temp);
  let pvContoCB=Boolean(ficha.recursos.subclasses.efeitos.contoViajante&&temp);
  let barreira=ficha.recursos.subclasses.efeitos.barreiraArcana?.dado ?? null;
  const maxBarreira=2*(regras.porClasse.mago?.nivel||0)+regras.mods.int;
  let forcaSepultura=false;
  let usouSentinela = false;
  let falhas = pv>0 ? 0 : ficha.falhasMorte;
  let sucessos = pv>0 ? 0 : ficha.sucessosMorte;
  const alemMorte = regras.porClasse.barbaro?.subclasseId==='fanatico' && regras.nivelBarbaro>=14 &&
    (ficha.recursos.furiaRodadas || turno?.bonus?.id==='furia');
  let morteInstantanea = false;
  let kiMorte=0;
  let domGastou=false;
  const domDisponivel=reservas(ficha,turno,regras).domProtetores?.saldo>0;
  let cdFuria=efeitosIniciais.furiaImplacavelCD?.dado||10;
  const saldoKi=reservas(ficha,turno,regras).ki?.saldo||0;
  const sentinela = reservas(ficha,turno,regras).sentinelaImortal?.saldo>0;
  for (const evento of eventos) {
    if (falhas>=3 && !alemMorte || morteInstantanea) break;
    if(evento.formaDBA) forma=evento.formaDBA.encerrar?null:{pv:evento.formaDBA.pv,max:evento.formaDBA.max};
    if(evento.tempEsporosDBA){temp=evento.tempEsporosDBA;pvContoCB=false;esporaAtiva=true;tempTumba=false;}
    if(evento.pvTemp>temp) {temp=evento.pvTemp;pvContoCB=Boolean(evento.pvContoCB);esporaAtiva=false;tempTumba=false;}
    if(forma) forma.pv=Math.min(forma.max,forma.pv+(evento.curaFormaDBA||0)+(evento.cura||0));
    else pv = Math.min(ficha.pvMax,pv+(evento.cura || 0));
    if (pv>0) { falhas = 0; sucessos = 0; }
    if (evento.testeMorte && !pv) {
      if (evento.testeMorte===20) { pv=1; falhas=0; sucessos=0; }
      else if (evento.testeMorte>=10) {
        sucessos=Math.min(3,sucessos+1);
        if (sucessos===3) falhas=0;
      } else falhas=Math.min(3,falhas+(evento.testeMorte===1?2:1));
    }
    if(evento.restaura) barreira=barreira===null?maxBarreira:Math.min(maxBarreira,barreira+evento.restaura);
    if(evento.consome && barreira!==null) barreira=Math.max(0,barreira-evento.consome);
    let dano=evento.dano;
    if(evento.fator!==undefined && barreira!==null){
      const reduzido=Math.min(barreira,evento.bruto);
      barreira-=reduzido;
      dano=Math.max(0,Math.floor((evento.bruto-reduzido)*evento.fator)-(evento.reducao||0));
    }
    if (!dano) continue;
    if(evento.tumba>temp){temp=evento.tumba;tempTumba=true;pvContoCB=false;esporaAtiva=false;}
    let aoPV = Math.max(0,dano-temp);
    temp = Math.max(0,temp-dano);
    if(!temp) {pvContoCB=false;esporaAtiva=false;}
    if(forma&&aoPV){
      const absorvido=Math.min(forma.pv,aoPV);
      forma.pv-=absorvido;
      aoPV-=absorvido;
      if(!forma.pv) forma=null;
    }
    if (!aoPV) continue;
    if(pv>0&&aoPV>=pv&&aoPV<pv+ficha.pvMax&&evento.furiaImplacavel&&rng){
      const teste=d(20,rng)+regras.mods.con+(ficha.classe==='barbaro'?regras.prof:0)+(regras.aura||0);
      pv=teste>=cdFuria?1:0;
      cdFuria+=5;
    } else if(pv>0&&aoPV>=pv&&aoPV<pv+ficha.pvMax&&evento.forcaSepultura&&rng&&!forcaSepultura&&
      reservas(ficha,turno,regras).forcaSepultura?.saldo>0&&
      d(20,rng)+regras.mods.car+(ficha.classe==='feiticeiro'?regras.prof:0)>=5+dano){
      forcaSepultura=true;
      pv=1;
    } else if(pv>0&&aoPV>=pv&&aoPV<pv+ficha.pvMax&&evento.domProtetor&&domDisponivel&&!domGastou){
      pv=1;domGastou=true;
    } else if(pv>0&&aoPV>=pv&&evento.dominioMorte&&kiMorte<saldoKi){
      kiMorte++;
      pv=1;
    } else if (aoPV>=pv+ficha.pvMax) {
      pv = 0;
      falhas = 3;
      morteInstantanea = true;
    } else if (pv>0) {
      if (aoPV>=pv && evento.sentinela && sentinela && !usouSentinela) {
        usouSentinela = true;
        pv = 1;
      } else pv = Math.max(0,pv-aoPV);
    } else {
      if (sucessos===3) sucessos=0;
      falhas = Math.min(3,falhas+(evento.critico?2:1));
    }
  }
  const espiritoProtetor = turno?.emCombate && !turno?.incapacitado && regras.porClasse.paladino?.subclasseId==='juramento-da-redencao' &&
    regras.nivelPaladino>=15 && pv>0 && pv*2<ficha.pvMax && rng;
  if (espiritoProtetor) pv = Math.min(ficha.pvMax,pv+d(6,rng)+Math.floor(regras.nivelPaladino/2));
  return {pv,temp,usouSentinela,falhas,sucessos,morteInstantanea,kiMorte,barreira,forcaSepultura,pvContoCB,forma,esporaAtiva,cdFuria,domGastou,tempTumba:tempTumba?temp:0};
}

export function rolarTesteMorte(ficha,turno,rng=Math.random) {
  if (turno?.aplicado || turno?.testeMorte || ficha.pv || ficha.falhasMorte>=3 || ficha.sucessosMorte>=3)
    throw Error('O teste contra a morte está indisponível neste turno.');
  const dado = d(20,rng);
  return {dado,nota:'Teste contra a morte · d20 ['+dado+'] · '+(dado===20?'Recupera 1 PV.':dado>=10?'Sucesso.':dado===1?'Duas falhas.':'Uma falha.')};
}

function pvAntesDoUltimoDano(ficha,turno) {
  const recebidos = turno?.recebidos || [];
  return resolverVida(ficha,turno,calcular(ficha),recebidos.slice(0,-1),undefined,recebidos.at(-1)?.momentoSaude);
}

export function rolarVelocidade(ficha, turno, opcoes, rng = Math.random) {
  exigirAcao(ficha,turno);
  if (turno?.velocidade || turno?.aplicado) throw Error('A ação de Velocidade já foi usada.');
  if (!estadoVelocidade(ficha,turno).ativa) throw Error('Velocidade precisa estar ativa no seu personagem.');
  const id = opcoes.id;
  if (!Object.hasOwn(acoesDeVelocidade,id)) throw Error('Escolha uma ação permitida por Velocidade.');
  if (id !== 'atacar') return {id, linhas:[]};
  const recursos = {...ficha.recursos,...efeitosDoTurno(ficha,turno)};
  const simulacao = { acao:opcoes.sombria ? 'arma-sombria' : 'arma', linhas:[], totalAtaques:1, ataqueConfig:opcoes };
  const linha = rolarProximoAtaque(armarParaPrevia(ficha,recursos),simulacao,
    {historico:ataquesDoTurno(turno),turnoAnterior:turno,semRapido:true},rng);
  return {id, linhas:[{...linha,nome:'Velocidade · ' + linha.nome}]};
}

export function buffsDaFicha(ficha, turno) {
  return efeitosDoTurno(ficha, turno).efeitos.flatMap(efeito => {
    const magia = magias.find(item => item.id === efeito.id);
    const modelo = modeloDoEfeito(magia, efeito.personalizado);
    if (!modelo) return [];
    const buff = efeito.buff || dadosBuff(magia, { arma:chaveArma(ficha), origem:ficha.classe,
      pessoal:!modelo.alvoPessoal || ficha.recursos.alvoPessoal }, efeito.personalizado);
    return [{ ...efeito, magia, modelo, buff, original:nomeOriginal(magia) }];
  });
}

export function configurarDanoDeBuff(ficha, turno, id, dados) {
  const magia = magias.find(item => item.id === id);
  if (!magia || modeloBuff(magia) || !efeitosDoTurno(ficha, turno).efeitos.some(efeito => efeito.id === id)) {
    throw Error('Escolha uma magia ativa para configurar.');
  }
  const personalizado = modeloPersonalizado(dados);
  if (!personalizado) throw Error('Confira os dados e o tipo do dano adicional.');
  const anterior = buffsDaFicha(ficha, turno).find(item => item.id === id)?.buff;
  return { personalizado, buff:dadosBuff(magia, { ...anterior, alvo:personalizado.alvo }, personalizado) };
}

export function rolarQueimadura(ficha, turno, opcoes, rng = Math.random) {
  const efeito = buffsDaFicha(ficha, turno?.aplicado ? null : turno).find(item => item.buff.estado === 'queimando');
  if (!efeito || turno?.aplicado || turno?.danos?.some(linha => linha.queimadura === efeito.id)) {
    throw Error('A queimadura já foi resolvida nesta rodada ou encerrou.');
  }
  const natural = 1 + Math.floor(rng() * 20);
  const mod = inteiro(opcoes.mod, -20, 30, 0);
  const passou = natural + mod >= efeito.buff.cd;
  const d6 = passou ? 0 : 1 + Math.floor(rng() * 6);
  return {
    nome:efeito.buff.alvo, estado:passou ? 'Apagou o fogo' : 'Sofreu a queimadura', dano:true, tipo:'de fogo',
    valor:ajustarDefesa(d6, opcoes.defesa), queimadura:efeito.id,
    detalhe:efeito.magia.nome + ' · Constituição ' + natural + ' ' + sinal(mod) + ' · CD ' + efeito.buff.cd +
      (passou ? '' : ' · 1d6 [' + d6 + ']'),
    mudancas:passou ? [{id:efeito.id, encerrar:true}] : []
  };
}

export function aplicarTurno(ficha, turno, rng = Math.random) {
  const regras = calcular(ficha);
  const bonus = turno.bonus;
  const golpes = turno.golpes || [];
  if (turno.aplicado) throw Error('Este turno já foi confirmado.');
  const inventario = consumirPocoes(ficha.inventario, turno);
  if(estadoSurpresa(ficha,turno).bloqueada&&(turno.acao||turno.reacao||turno.bonus||turno.velocidade||turno.surtoAtivado||turno.moveuPersonagem))
    throw Error('Um turno surpreso não permite essas ações.');
  if (bonus?.id==='sub:golpeInspirador' && !golpes.some(g=>g.dano>0)) throw Error('Golpe Inspirador precisa de um Golpe Divino.');
  if (bonus?.cedeuAtaque && !acoesPrincipais(turno).some(a=>a.linhas?.some(l=>l.estado==='Ataque do Comandante'))) {
    throw Error('Ceda um ataque da ação Atacar para usar Ataque do Comandante.');
  }
  if ((turno.surtoAtivado || turno.acaoSurto) && (!turno.surtoAtivado ||
      (turno.surtoSelvagemMF?!estadoDasSubclasses(ficha,turno).efeitos.surtoAcao:!regras.surto))) throw Error('A ação extra está indisponível.');
  if (bonus?.magiaNivel !== undefined && (acoesPrincipais(turno).some(acao => acao.magiaNivel > 0) || turno.reacao?.noMesmoTurno)) {
    throw Error('Com uma magia de ação bônus, a outra magia do turno precisa ser um truque de uma ação.');
  }
  if (golpes.length && (regras.nivelPaladino < 2 || new Set(golpes.map(golpe => golpe.economia || (golpe.velocidade ? 'velocidade' :
      (golpe.surto ? 'surto:' : 'acao:') + golpe.indice))).size !== golpes.length ||
      golpes.some(golpe => {
        const linha = golpe.economia ? turno[golpe.economia]?.linhas[golpe.indice] : golpe.velocidade ? turno.velocidade?.linhas[0] :
          (golpe.surto ? turno.acaoSurto : turno)?.linhas[golpe.indice];
        return !linha?.acerto || !linha.corpoACorpo;
      }))) {
    throw Error('Use Golpe Divino uma vez por acerto com arma corpo a corpo.');
  }
  const custos = gastosDoTurno(turno);
  const disponiveis = espacosDisponiveis(ficha, regras, 1, null);
  if (custos.some(custo => !disponiveis.includes(custo))) throw Error('Um espaço de magia já foi gasto.');
  const gastos = regras.slots.map((quantidade, i) => {
    const usado = custos.filter(custo => custo === String(i + 1)).length;
    const anterior = ficha.gastos[i] || 0;
    if (usado > Math.max(0, quantidade - anterior)) throw Error('Um espaço de magia já foi gasto.');
    return anterior + usado;
  });
  const pacto = custos.filter(custo => custo.startsWith('pacto:')).length;
  if (pacto > Math.max(0, regras.pactoMax - ficha.pactoGasto)) throw Error('O espaço de pacto já foi gasto.');
  const sagrada = acoesPrincipais(turno).some(acao => acao.ativouSagrada);
  const sentido = acoesPrincipais(turno).filter(acao => acao.acao === 'sentido').length;
  const nimbus = acoesPrincipais(turno).filter(acao => acao.acao === 'nimbus').length;
  const reagentes = somaDosUsos(turno, 'reagentes');
  if ((sagrada && !regras.podeArmaSagrada) || saldoCanal(regras, turno) < 0) throw Error('Canalizar Divindade está indisponível.');
  if (reagentes > regras.reagentes) throw Error('Os Reagentes Restauradores já foram usados.');
  if (sentido > regras.sentido) throw Error('Sentido Divino está esgotado.');
  if (nimbus && (!regras.nimbus || ficha.recursos.nimbus || nimbus > 1)) throw Error('Nimbus Sagrado está indisponível.');
  const imposicao = somaDosUsos(turno,'imposicao');
  const feiticaria = gastoFeiticaria(turno);
  if (feiticaria > regras.feiticaria) throw Error('Os pontos de feitiçaria disponíveis mudaram.');
  if (bonus?.id === 'furia' && !regras.furia) throw Error('Os usos de Fúria acabaram.');
  if (imposicao > regras.imposicao) throw Error('A reserva do Poço de Poder Curativo mudou.');
  const gastosMarc = gastosDeSubclasse(turno);
  const saldosMarc = reservas(ficha,turno,regras);
  if (gastosMarc.some(id=>!saldosMarc[id] || saldosMarc[id].saldo<0)) throw Error('Um recurso da subclasse está esgotado.');
  const vida = resolverVida(ficha,turno,regras,turno.recebidos || [],rng);
  const recursos = {
    ...ficha.recursos,
    imposicao: ficha.recursos.imposicao + imposicao,
    sentido: ficha.recursos.sentido + sentido,
    reagentes: ficha.recursos.reagentes + reagentes,
    canal: ficha.recursos.canal + regras.canal - saldoCanal(regras, turno),
    nimbus: ficha.recursos.nimbus || Boolean(nimbus),
    furiaGasta:ficha.recursos.furiaGasta + Number(bonus?.id === 'furia' && Number.isFinite(regras.furiaMax)),
    surtoGasto:ficha.recursos.surtoGasto + Number(Boolean(turno.surtoAtivado&&!turno.surtoSelvagemMF)),
    pontosFeiticariaGastos:ficha.recursos.pontosFeiticariaGastos + feiticaria,
    ...efeitosDoTurno(ficha, turno)
  };
  for (const id of [...gastosMarc.filter(id=>id!=='formaSelvagem'||regras.porClasse.druida?.nivel<20),...gastarKi(vida.kiMorte),...(vida.usouSentinela?['sentinelaImortal']:[])]) recursos.subclasses.usos = {...recursos.subclasses.usos,
    [id]:(recursos.subclasses.usos[id] || 0)+1};
  if (bonus?.id === 'sub:recuperarPsi') recursos.subclasses.usos = {...recursos.subclasses.usos,
    psi:Math.max(0,(recursos.subclasses.usos.psi || 0)-1)};
  if (bonus?.id === 'sub:recuperarPsiLadino') recursos.subclasses.usos = {...recursos.subclasses.usos,
    psiLadino:Math.max(0,(recursos.subclasses.usos.psiLadino || 0)-1)};
  if(vida.esporaAtiva===false){delete recursos.subclasses.efeitos.entidadeEsporos;delete recursos.subclasses.efeitos.espalharEsporos;}
  if(recursos.subclasses.efeitos.formaSelvagem){
    if(vida.forma) recursos.subclasses.efeitos.formaSelvagem.dado=vida.forma.pv;
    else delete recursos.subclasses.efeitos.formaSelvagem;
  }
  if(vida.barreira!==null) recursos.subclasses.efeitos.barreiraArcana={rodadas:null,dado:vida.barreira};
  if(vida.forcaSepultura) recursos.subclasses.usos.forcaSepultura=1;
  if(vida.domGastou) recursos.subclasses.usos.domProtetores=1;
  if(recursos.subclasses.efeitos.tumbaLevistus) recursos.subclasses.efeitos.tumbaLevistus.dado=vida.tempTumba;
  if(!vida.pv) delete recursos.subclasses.efeitos.mantoMoscas;
  if(vida.cdFuria>10) recursos.subclasses.efeitos.furiaImplacavelCD=efeitoMarcial('furiaImplacavelCD','',vida.cdFuria);
  if(vida.pvContoCB) recursos.subclasses.efeitos.contoViajante={rodadas:null};
  else delete recursos.subclasses.efeitos.contoViajante;
  if(turno.surtoSelvagemMF) delete recursos.subclasses.efeitos.surtoAcao;
  for(const uso of registrosMarciais(turno)){
    for(const circulo of uso.recuperarDBA||[]) if(gastos[circulo-1]>0) gastos[circulo-1]--;
    if(uso.recarregarTransposicaoMF) delete recursos.subclasses.usos.transposicaoBenigna;
    if(uso.recuperarMares) delete recursos.subclasses.usos.maresCaos;
    if(uso.recuperaSPTotal) recursos.pontosFeiticariaGastos=0;
    const recuperado=uso.recuperarEspacoMF?.modo==='menor'?gastos.findIndex(n=>n>0)+1:Number(uso.recuperarEspacoMF)||0;
    if(recuperado && gastos[recuperado-1]>0) gastos[recuperado-1]--;
  }
  for (const uso of usosDoTurno(turno)) {
    if (!uso.recuperaEspaco) continue;
    const {max,preferencia} = uso.recuperaEspaco;
    const gastosAte = gastos.slice(0,max);
    const indice = preferencia<=max && gastos[preferencia-1]>0?preferencia-1:gastosAte.findLastIndex(n=>n>0);
    if (indice>=0) gastos[indice]--;
  }
  const antesFuria = ficha.recursos.furiaRodadas || bonus?.id==='furia';
  const fanatico = regras.porClasse.barbaro?.subclasseId==='fanatico' && regras.nivelBarbaro>=14;
  const frenesi = ficha.recursos.subclasses.efeitos.frenesi || recursos.subclasses.efeitos.frenesi;
  const tempEspinhos = ficha.recursos.subclasses.efeitos.espinhosTemp || recursos.subclasses.efeitos.espinhosTemp;
  if (recursos.furiaRodadas && regras.nivelBarbaro < 15 && !turno.sofreuDano && !turno.atacouHostil &&
      !ataquesDoTurno(turno).some(linha => typeof linha.acerto === 'boolean')) recursos.furiaRodadas = 0;
  if (!vida.pv && (!fanatico || vida.morteInstantanea)) recursos.furiaRodadas=0;
  if (!recursos.furiaRodadas) for (const id of efeitosDuranteFuria) delete recursos.subclasses.efeitos[id];
  if (ficha.recursos.subclasses.efeitos.turnoAntesMorte || vida.falhas>=3) delete recursos.subclasses.efeitos.turnoAntesMorte;
  if (!vida.pv) {
    const foco=recursos.concentracao;
    if(foco){
      const velo=velocidadePessoal(recursos);
      recursos.efeitos=recursos.efeitos.filter(e=>e.id!==foco);
      recursos.concentracao='';recursos.alvoPessoal=false;
      delete recursos.subclasses.efeitos['magiaFera:'+foco];
      if(velo) recursos.letargia=2;
    }
    for(const id of [...focosDeClasse,'contraencanto','esquivarBasico']) delete recursos.subclasses.efeitos[id];
    delete recursos.subclasses.efeitos.cancaoLamina;
    delete recursos.subclasses.efeitos.campeaoExaltado;
    delete recursos.subclasses.efeitos.baluarteForca;
    for(const id of ['bracosAstrais','rostoAstral','despertarAstral','mareEnxame','defesaPaciente','apararKensei']) delete recursos.subclasses.efeitos[id];
    if(vida.falhas>=3) delete recursos.subclasses.efeitos.invocarDraco;
  }
  const recuperarPacto=registrosMarciais(turno).some(uso=>uso.recuperarPacto);
  if(recuperarPacto&&regras.somentePacto) gastos.fill(0);
  const encerrarInfusoes=gastosMarc.filter(id=>id==='infusoesAlma').length;
  const infusoes=Math.max(0,ficha.escolhasDBA.infusoes-encerrarInfusoes);
  const fichaInfusoes=ficha.escolhasDBA.itensInfundidos;
  const itensInfundidos={...fichaInfusoes,itens:fichaInfusoes.itens.filter(i=>!registrosMarciais(turno).some(u=>u.encerrouInfusao===i.id))};
  const recuperaUmPacto=registrosMarciais(turno).some(u=>u.recuperaUmPacto);
  delete recursos.subclasses.usos.infusoesAlma;
  return normalizar({ ...(recursos.armaConvocada ? armaAlternativa(ficha, recursos.armaConvocada) : ficha),
    recursos, gastos, inventario: recursos.armaConvocada ? { ...inventario, armaAtiva: '' } : inventario,
    escolhasDBA:{...ficha.escolhasDBA,infusoes,itensInfundidos},pactoGasto:recuperarPacto?0:Math.max(0,ficha.pactoGasto+pacto-Number(recuperaUmPacto)),
    exaustao:ficha.exaustao+Number(!!antesFuria && !recursos.furiaRodadas && !!frenesi)+
      registrosMarciais(turno).reduce((total,uso)=>total+(uso.exaustaoMF||0),0),
    pvTemp:!recursos.furiaRodadas&&tempEspinhos&&vida.temp<=tempEspinhos.dado?0:vida.temp,pv:vida.pv,
    falhasMorte:vida.falhas,sucessosMorte:vida.sucessos });
}

export function curaDeSobrevivente(ficha,regras = calcular(ficha)) {
  return regras.porClasse.guerreiro?.subclasseId === 'champion' && regras.nivelGuerreiro>=18 &&
    ficha.pv>0 && 2*ficha.pv<=ficha.pvMax ? 5+regras.mods.con : 0;
}

export function curaInicioTurno(ficha,regras = calcular(ficha)) {
  return curaDeSobrevivente(ficha,regras) + (ficha.recursos.subclasses.efeitos.campeaoAnciao ? 10 : 0) +
    (ficha.recursos.subclasses.efeitos.surtoVigor ? 5 : 0);
}

export function novaIniciativa(ficha) {
  const regras = calcular(ficha);
  const g = regras.porClasse.guerreiro;
  const recursos = recursosDeSubclasse(regras,ficha);
  const recupera = [['mestre-de-batalha','superioridade',15],['arqueiro-arcano','disparo',15],['samurai','espirito',10],
    ['cavaleiro-do-eco','encarnacao',18]].find(([id,rec,nivel])=>g?.subclasseId===id && g.nivel>=nivel && recursos[rec].saldo===0);
  const lad = regras.porClasse.ladino;
  const recuperaKi=regras.porClasse.monge?.nivel===20&&recursos.ki?.saldo===0;
  if (!recupera && !recuperaKi && !(lad?.subclasseId==='thief' && lad.nivel>=17)) throw Error('Nenhum recurso se recupera com a iniciativa neste momento.');
  const id = recupera?.[1];
  return normalizar({...ficha,recursos:{...ficha.recursos,subclasses:{...ficha.recursos.subclasses,
    usos:{...ficha.recursos.subclasses.usos,reflexosLadrao:0,...(recuperaKi?{ki:16}:{}),...(id?{[id]:recursos[id].max-1}:{})}}}});
}

export function descansar(ficha, longo, rng = Math.random) {
  if (ficha.falhasMorte>=3) throw Error('O descanso não recupera os PV de um personagem morto.');
  const avancada = avancarEfeitos(ficha, longo ? 4800 : 600);
  const depois = avancada.recursos;
  const regras = calcular(ficha);
  if (regras.porClasse.barbaro?.subclasseId==='path-of-the-beast' && regras.nivelBarbaro>=6)
    depois.subclasses.efeitos.escolhaAdaptacao = {rodadas:null};
  if (regras.porClasse.ladino?.subclasseId==='phantom') depois.subclasses.efeitos.escolhaSussurros = {rodadas:null};
  const dba=descansoDBA(regras,depois.subclasses.efeitos,longo,rng);
  delete depois.subclasses.efeitos.presaExterminador;
  delete depois.subclasses.efeitos.furiaImplacavelCD;
  if (longo) return normalizar({ ...avancada, exaustao:Math.max(0,avancada.exaustao-1), gastos: [], pactoGasto: 0, recursos: {
    efeitos: depois.efeitos.filter(efeito => efeito.id !== depois.concentracao),
    subclasses:{usos:Object.fromEntries(Object.entries(depois.subclasses.usos).filter(([id])=>id.startsWith('infusao-'))),efeitos:{...Object.fromEntries(Object.entries(depois.subclasses.efeitos)
      .filter(([id])=>id.startsWith('baluarteImune:') || id.startsWith('comandarMortoImune:') ||
        [...dba.manter,'periciaFantasma','adaptacaoBesta','identidadeLadina','escolhaAdaptacao','escolhaSussurros','comandarMorto','pedraTransmutador',
        'asasLinhagem','formaAngelical',
        'invocarDraco','escudoSolar','escudoSolarOff','palmaVibrante','vidaHomunculo','luzArmaInfusao','intervencaoEspera','armaDedicadaTasha'].includes(id))),
      ...(regras.porClasse.monge?.subclasseId==='warrior-of-the-open-hand'&&regras.porClasse.monge.nivel>=11?
        {tranquilidade:{rodadas:null}}:{}),
      ...dba.atualizar,
      ...(regras.porClasse.artifice?.nivel>=11&&magiaArmazenavel(ficha.escolhasCombate.itemArmazenado)?
        {itemReservado:efeitoMarcial('itemReservado',ficha.escolhasCombate.itemArmazenado)}:{}),
      ...rolarPortentos(regras.porClasse.mago,rng),
      ...(regras.porClasse.mago?.subclasseId==='mago-de-guerra'&&regras.porClasse.mago.nivel>=6?{surtoPoder:{rodadas:null,dado:1}}:{}),
      ...(regras.porClasse.ladino?.subclasseId==='phantom' && regras.porClasse.ladino.nivel>=9 ? {
        fichasAlma:{rodadas:null,dado:depois.subclasses.efeitos.fichasAlma?.dado || Number(regras.porClasse.ladino.nivel>=17)}
      }:{})}}
  }, pv: ficha.pvMax, pvTemp:0 });
  const reservasMarciais = recursosDeSubclasse(regras,ficha);
  const usos = Object.fromEntries(Object.entries(depois.subclasses.usos).filter(([id])=>!reservasMarciais[id]?.curto));
  if(regras.porClasse.mago?.subclasseId==='mago-de-guerra'&&regras.porClasse.mago.nivel>=6&&!depois.subclasses.efeitos.surtoPoder?.dado)
    depois.subclasses.efeitos.surtoPoder={rodadas:null,dado:1};
  delete depois.subclasses.efeitos.terceiroOlho;
  delete depois.subclasses.efeitos.rolarConto;
  const tireless=temOpcional(ficha,'exploradorHabil')&&regras.porClasse.patrulheiro?.nivel>=10;
  return normalizar({ ...avancada, exaustao:Math.max(0,avancada.exaustao-Number(tireless)),pactoGasto: 0, gastos: ficha.classe === 'bruxo' && !ficha.multiclasse?.length ? [] : ficha.gastos,
    recursos: { ...depois, canal: 0, armaSagrada: '', surtoGasto:0, subclasses:{...depois.subclasses,usos},
      pontosFeiticariaGastos:Math.max(0,depois.pontosFeiticariaGastos -
        (regras.porClasse.feiticeiro?.nivel === 20 ? 4 : 0)) } });
}

export const resumoDeMagia = magia => magia?.efeito || magia?.descricao?.split(/\n\s*\n/)[0]?.slice(0, 400) || '';

const circuloUsado = (magia, custo = '') => Number(String(custo).replace('pacto:', '')) || magia.nivel;
const custoDaMetamagia = (id, circulo) => id === 'geminada' ? Math.max(1,circulo) : metamagias[id].pontos;
const duracaoDaConjuracao = (magia, circulo) =>
  eventosDeDano(magia).find(item => item.rodadas)?.rodadas ?? duracaoEmRodadas(magia,circulo);

export function saldoFeiticaria(ficha, turno) {
  return calcular(ficha).feiticaria - (turno?.aplicado ? 0 : gastoFeiticaria(turno));
}

function descontoLunar(ficha,regras,magia,turno) {
  const f=regras.porClasse.feiticeiro;
  if(f?.subclasseId!=='feiticaria-lunar'||f.nivel<6) return 0;
  const {efeitos,recursos}=estadoDasSubclasses(ficha,turno);
  return Number(recursos.bencaosLua.saldo>0&&escolasDaFase[faseAtual(ficha,efeitos)].includes(magia.escola));
}

export function opcoesMetamagia(ficha, magia, custo, turno, tipo = tipoDeConjuracao(magia)) {
  if (!magia || !ficha.metamagias?.length) return [];
  const circulo = circuloUsado(magia,custo);
  const saldo = saldoFeiticaria(ficha,turno);
  const desconto=descontoLunar(ficha,calcular(ficha),magia,turno);
  return metamagiasPara(magia,tipo,circulo,modeloDanoMagia(magia),duracaoDaConjuracao(magia,circulo))
    .filter(id => ficha.metamagias.includes(id) && custoDaMetamagia(id,circulo)-desconto <= saldo)
    .map(id => ({id, nome:metamagias[id].nome, pontos:custoDaMetamagia(id,circulo)}));
}

function registrarMagia(ficha, regras, magia, opcoes, rng) {
  const custo = String(opcoes.circulo ?? '');
  const tipo = opcoes.metamagia === 'acelerada' || opcoes.bonusAnciao || opcoes.bonusSelvagemMF || opcoes.bonusLeiCB ? 'bonus' : tipoDeConjuracao(magia);
  const bloqueio = bloqueioConjuracao(magia, opcoes.turno, tipo);
  if (bloqueio) throw Error(bloqueio);
  const estadoDBA=estadoDasSubclasses(ficha,opcoes.turno).efeitos;
  if(estadoDBA.formaSelvagem&&(regras.porClasse.druida?.nivel<18||regras.porClasse.druida.nivel<20&&/\bM\b/.test(magia.componentes||'')))
    throw Error('Esta magia está indisponível na Forma Selvagem.');
  if (efeitosDoTurno(ficha,opcoes.turno).furiaRodadas) throw Error('Fúria impede conjurar enquanto estiver ativa.');
  const origem = opcoes.origem || ficha.classe;
  const modelo = modeloBuff(magia);
  const buffAtivo = buffsDaFicha(ficha, opcoes.turno).some(efeito => efeito.original === "Tenser's Transformation");
  if (buffAtivo) throw Error('A Transformação de Tenser impede conjurar enquanto estiver ativa.');
  const reagentes = origem === 'artifice' && magia.id === restauracaoMenor && custo === 'livre' && regras.reagentes > 0;
  if (!reagentes && !estaPreparada(ficha, regras, magia.id, origem)) throw Error('Adicione esta magia à ficha.');
  if (!reagentes && !podeConjurar(regras, magia, origem)) throw Error('Este círculo ainda está indisponível para a classe escolhida.');
  if (magia.nivel && !custosMagia(ficha, regras, magia, opcoes.turno, origem, tipo).includes(custo)) {
    throw Error('Escolha um espaço ou um uso disponível.');
  }
  const circulo = circuloUsado(magia,custo);
  const {efeitos,recursos}=estadoDasSubclasses(ficha,opcoes.turno);
  if(tipo==='acao'&&efeitos.surtoAcelera) throw Error('O surto muda esta conjuração para uma ação bônus.');
  const m=regras.porClasse.mago, f=regras.porClasse.feiticeiro;
  const mago=origem==='mago'?m:null;
  const gastosSubclasse=[], efeitosDeClasse=[];
  if(opcoes.bonusLeiCB){
    if(regras.porClasse.clerigo?.subclasseId!=='order-domain'||regras.porClasse.clerigo.nivel<6||
        !recursos.incorporacaoLei?.saldo||!magia.nivel||!(/^(?:pacto:)?[1-9]$/).test(custo)||magia.escola!=='Encantamento')
      throw Error('Encarnação da Lei exige um espaço de magia e um Encantamento de uma ação.');
    gastosSubclasse.push('incorporacaoLei');
  }
  let custoFeiticariaMF=custo==='origem-psi'?magia.nivel:custo==='origem-sombra'?2:0;
  if(custo==='origem-lua') gastosSubclasse.push(usoLunar[faseAtual(ficha,efeitos)]);
  if([...recursosArcanos,...recursosAssinaturas].includes(custo)||regras.porClasse[origem]?.magiasPrimal[magia.id]===custo)
    gastosSubclasse.push(custo);
  if(custo==='origem-sombra') efeitosDeClasse.push({id:'olhosNaSombra',rodadas:100});
  const modeloDano=modeloDanoMagia(magia);
  const evoca=mago?.subclasseId==='evoker'&&magia.escola==='Evocação';
  const maximizar=Boolean(opcoes.sobrecargaMF&&mago?.subclasseId==='evoker'&&mago.nivel>=14&&circulo>=1&&circulo<=5&&modeloDano&&!modeloDano.somenteTeste);
  const usoAnterior=maximizar?recursos.sobrecarga.max-recursos.sobrecarga.saldo:0;
  if(maximizar) gastosSubclasse.push('sobrecarga');
  const danoProprio=usoAnterior?Array.from({length:circulo*(usoAnterior+1)},()=>d(12,rng)).reduce((a,b)=>a+b,0):0;
  const guardou=Boolean(opcoes.suspensaoMF&&mago?.subclasseId==='magia-da-cronurgia'&&mago.nivel>=10&&circulo>=1&&circulo<=4&&recursos.suspensaoArcana.saldo>0);
  if(guardou){
    gastosSubclasse.push('suspensaoArcana');
    efeitosDeClasse.push({id:'esferaArcana',rodadas:600,alvo:magia.id,dado:circulo});
  }
  if(opcoes.conjurarDaMenteMF&&mago?.subclasseId==='order-of-scribes'&&mago.nivel>=6&&efeitos.manifestarMente&&recursos.conjurarDaMente.saldo>0)
    gastosSubclasse.push('conjurarDaMente');
  const referencia=mago?.subclasseId==='order-of-scribes'&&circulo&&opcoes.magiaReferenciaMF&&
    magias.find(x=>x.id===opcoes.magiaReferenciaMF&&x.id!==magia.id&&x.nivel===circulo&&estaPreparada(ficha,regras,x.id,'mago'));
  const tipoEscribaMF=referencia&&tiposDoPerfil(modeloDanoMagia(referencia)).includes(opcoes.tipoEscribaMF)?opcoes.tipoEscribaMF:'';
  if(opcoes.resistenciaElementalMF && f?.subclasseId==='draconic-sorcery'&&f.nivel>=6&&
      tiposDoPerfil(modeloDano).some(t=>(opcoes.metamagia==='transmutada'&&opcoes.transmutarDe===t?opcoes.transmutar:t)===ficha.escolhasMF.ancestral)){
    custoFeiticariaMF++;
    efeitosDeClasse.push({id:'resistenciaLinhagem',alvo:ficha.escolhasMF.ancestral,rodadas:600});
  }
  const meta = opcoes.metamagia;
  const disponiveis = opcoesMetamagia(ficha,magia,custo,opcoes.turno);
  const escolhaMeta = meta && disponiveis.find(item => item.id === meta);
  if (meta && !escolhaMeta) throw Error('Esta Metamagia está indisponível para a conjuração.');
  const rerrolagens = ['potencializada','perseguidora'];
  const extras = Array.isArray(opcoes.metamagiasExtras) ? [...new Set(opcoes.metamagiasExtras)].filter(id=>id !== meta) : [];
  const custoExtras = extras.reduce((soma,id)=>soma + (metamagias[id]?.pontos || 0),0);
  const desconto = (escolhaMeta || extras.length) && opcoes.bencaoLunarMF!==false ? descontoLunar(ficha,regras,magia,opcoes.turno):0;
  const metaInicial = escolhaMeta && !rerrolagens.includes(meta) ? escolhaMeta.pontos : 0;
  if(metaInicial&&desconto) gastosSubclasse.push('bencaosLua');
  if (extras.some(id=>!rerrolagens.includes(id) || !disponiveis.some(item=>item.id === id)) ||
      (escolhaMeta?.pontos || 0) + custoExtras - desconto + custoFeiticariaMF > saldoFeiticaria(ficha,opcoes.turno)) {
    throw Error('A combinação de Metamagias está indisponível.');
  }
  const alvosMeta = Array.isArray(opcoes.alvosMetamagia) ? [...new Set(opcoes.alvosMetamagia)] : [];
  const limiteAlvos = meta === 'elevada' ? 1 : Math.max(1,regras.mods.car);
  if (['cuidadosa','elevada'].includes(meta) && (!alvosMeta.length || alvosMeta.length > limiteAlvos ||
    alvosMeta.some(i => !Number.isInteger(i) || i < 0 || i >= Math.max(1,opcoes.alvosMagia?.length || 0)))) {
    throw Error('Escolha até ' + limiteAlvos + ' alvo(s) para a Metamagia.');
  }
  const transmutar = opcoes.transmutar;
  const de = opcoes.transmutarDe;
  const tipos = modeloDanoMagia(magia);
  if (meta === 'transmutada' && (!elementosTransmutaveis.includes(transmutar) || de === transmutar ||
      !elementosTransmutaveis.includes(de) || ![tipos,...(tipos?.adicionais || [])].some(parte =>
        parte?.tipo === de || parte?.tipos?.includes(de) && opcoes.tipoDano === de))) {
    throw Error('Escolha dois tipos elementais diferentes e use como origem um tipo do dano conjurado.');
  }
  const eventos = eventosDeDano(magia);
  const comCargas = eventos.find(item => item.cargas);
  const invoca = modeloInvocacao(magia);
  const entradaInvocacao=magia.original==='Find Familiar'&&regras.porClasse.bruxo?.pacto==='corrente'?{...opcoes.invocacao,corrente:true}:opcoes.invocacao;
  const invocacao = criarInvocacao(magia,circulo,entradaInvocacao,lacaioNecromante(m,magia,origem));
  if (invoca && opcoes.invocacao?.forma && !invocacao) throw Error('Confira a ficha e a quantidade das criaturas invocadas.');
  const feySemConcentracao=opcoes.semConcentracaoFada&&magia.original==='Summon Fey'&&origem==='patrulheiro'&&
    regras.porClasse.patrulheiro?.subclasseId==='fey-wanderer'&&regras.porClasse.patrulheiro.nivel>=11;
  const baseRodadas = invoca ? feySemConcentracao?10:invoca.duracao : duracaoDaConjuracao(magia,circulo);
  const rodadas = meta === 'estendida' ? Math.max(baseRodadas,Math.min(14400,2*baseRodadas)) : baseRodadas;
  if(opcoes.canalizarHomunculo){
    const homunculo=fichaHomunculo(regras.infusoesAtivas,regras.porClasse.artifice,regras.mods,efeitos);
    if(magia.alcance!=='Toque'||!homunculo?.pv||efeitos.homunculoReacao) throw Error('A reação do homúnculo só pode transmitir uma magia de toque válida.');
    efeitosDeClasse.push({id:'homunculoReacao',rodadas:1});
  }
  const pessoal = magia.alcance === 'Pessoal' || opcoes.alvo !== 'aliado';
  const buff = modelo && dadosBuff(magia, {
    circulo, pessoal:!modelo.alvoPessoal || pessoal, arma:chaveArma(ficha), origem,
    alvo:opcoes.alvoBuff || opcoes.alvosMagia?.[0]?.nome, tipo:opcoes.tipoBuff, escolha:opcoes.escolhaBuff, atributo:opcoes.atributoMaldicao,
    estado:magia.original === 'Absorb Elements' ? 'espera' : '',
    cd:regras.porClasse[origem]?.cd, municao:12 + 2 * Math.max(0, circulo - 3)
  });
  if(buff?.escolha==='Desvantagem em testes e resistências de atributo'&&!buff.atributo) throw Error('Escolha o atributo amaldiçoado.');
  if (modelo?.gatilho.startsWith('marca') && !buff.alvo) throw Error('Informe o nome do alvo marcado.');
  if (modelo?.armaComum && pessoal && (bonusArmaFicha(ficha) > 0 || itemEmpunhado(ficha)?.arma.magica))
    throw Error('Essa magia exige uma arma não mágica.');
  return {
    gasto: magia.nivel ? Number(custo) || 0 : 0,
    gastoPacto: magia.nivel && custo.startsWith('pacto:') ? Number(custo.slice(6)) : 0,
    magiaNivel: magia.nivel, circuloMF:circulo, escolaMF:magia.escola, magiaOriginalMF:magia.original, origemConjuracao:origem,
    gastosSubclasse, efeitosDeClasse, custoFeiticariaMF, danoProprio, guardouMagiaMF:guardou, tipoEscribaMF,
    truquePotenteMF:Boolean(m?.subclasseId==='evoker'&&m.nivel>=6&&!magia.nivel),
    esculpirMF:evoca&&mago.nivel>=2?(opcoes.alvosMagia||[]).flatMap((a,i)=>a.esculpidoMF?[i]:[]).slice(0,1+circulo):[],
    maximizarDanoMF:maximizar, descontoPendenteMF:desconto&&!metaInicial,
    restaurarBarreiraMF:m?.subclasseId==='abjuracao'&&magia.escola==='Abjuração'?2*circulo:0,
    recarregarTransposicaoMF:m?.subclasseId==='conjuracao'&&magia.escola==='Conjuração'&&circulo>0,
    recuperarEspacoMF:m?.subclasseId==='adivinhacao'&&m.nivel>=6&&magia.escola==='Adivinhação'&&Number(custo)>=2?
      (ficha.gastos.slice(0,Math.min(5,circulo-1)).findLastIndex(n=>n>0)+1):0,
    ...(escolhaMeta || extras.length ? { metamagia:meta, metamagiasExtras:extras,
      custoMetamagia:Math.max(0,metaInicial-desconto),
      notaMetamagia:meta && !rerrolagens.includes(meta) ? notaDaMetamagia(meta,magia,rodadas) : '' } : {}),
    reagentes,
    efeitoAtivo: guardou || rodadas === undefined ? null : { id:magia.id, rodadas, usoPessoal:pessoal,...(buff ? {buff} : {}), ...(invocacao ? {invocacao} : {}),
      ...(invoca || eventos.length || ['Spiritual Weapon','Flame Blade','Bestow Curse','Shadow Blade','Elemental Bane','Aura of Vitality'].includes(magia.original) ? {reuso:{
        origem, circulo, pessoal:!eventos.some(evento => evento.beneficiaAlvo) || pessoal, condicao:Boolean(opcoes.condicao),
        ...(meta === 'transmutada' ? {transmutarDe:de,transmutar} : {}),
        tipo:nomeAlvo(opcoes.tipoDano), alvos:[], cargas:comCargas ?
          comCargas.cargas + (comCargas.cargasPorCirculo || 0) * Math.max(0,circulo-magia.nivel) : 0
      }} : {}) },
    concentracao: !guardou && magia.concentracao && !feySemConcentracao && !(magia.original === 'Bestow Curse' && circulo >= 5) ? magia.id : '',
    alvoPessoal: magia.concentracao && pessoal,
    opcaoCompartilhar:opcoes.escolhaCompartilhavel||opcoes.tipoBuff||'',
    conjurouEmSi:!['Magic Weapon','Elemental Weapon','Holy Weapon','Flame Arrows','Hex',"Hunter's Mark",'Bestow Curse'].includes(magia.original)&&
      (magia.alcance?.startsWith('Pessoal')&&!modeloDano||pessoal&&Boolean(buff||magiasPropriasDeToque.has(magia.original)||['Shield','Absorb Elements','False Life','Armor of Agathys','Blade Ward','Fire Shield','Blur'].includes(magia.original)))
  };
}

function sobBencao(recursos, opcoes) {
  return opcoes.bencao || (recursos.concentracao === 'bencao' && recursos.alvoPessoal);
}

function miraFocadaTasha(ficha,escolha,saldo,gastos){
  if(!temOpcional(ficha,'miraFocada')) return 0;
  const disponivel=Math.max(0,saldo-gastos.filter(id=>id==='ki').length);
  const pontos=inteiro(escolha,0,Math.min(3,disponivel),0);
  gastos.push(...gastarKi(pontos));
  return pontos;
}

function consumirMiraFirme(efeitos,resultado){
  delete efeitos.miraFirme;
  resultado.push({id:'miraFirme',encerrar:true},{id:'miraFirmeGasta',rodadas:1});
}

function alvoInvisivelAoPatrulheiro(regras,opcoes){
  return Boolean(opcoes.alvoNaoVisivelTasha&&!(regras.porClasse.patrulheiro?.nivel>=18||
    regras.estilosAtivos.has('lutaCega')&&opcoes.alcanceLutaCegaTasha));
}

function alvoDeMatador(ficha,efeitos,alvo,opcoes){
  return temOpcional(ficha,'inimigoMarcadoTasha')?alvoIgual(efeitos.inimigoMarcadoTasha?.alvo,alvo):!!opcoes.matadorFavorecido;
}

function modificarAcertoPatrulheiro({regras,opcoes,efeitos,furia,alvo,causouDano,saldo,critico,emOutroTurno,rng}){
  const nivel=regras.porClasse.patrulheiro?.nivel;
  const nome=nomeAlvo(alvo);
  if(!nivel||!nome||furia) return null;
  const marcar=opcoes.marcarInimigoTasha&&saldo>0&&!alvoIgual(efeitos.inimigoMarcadoTasha?.alvo,nome);
  if(!marcar&&!alvoIgual(efeitos.inimigoMarcadoTasha?.alvo,nome)) return null;
  const alteracoes=[];
  if(marcar){
    efeitos.inimigoMarcadoTasha={id:'inimigoMarcadoTasha',alvo:nome,rodadas:10};
    alteracoes.push(efeitos.inimigoMarcadoTasha);
  }
  const lados=nivel>=14?8:nivel>=6?6:4;
  const rolados=!emOutroTurno&&causouDano&&!efeitos.danoInimigoTasha?dados(critico?2:1,lados,rng):[];
  if(rolados.length){
    efeitos.danoInimigoTasha={id:'danoInimigoTasha',rodadas:1};
    alteracoes.push(efeitos.danoInimigoTasha);
  }
  return {marcar,alteracoes,lados,rolados};
}

function danoDaConjuracao(ficha, regras, magia, uso, opcoes, rng) {
  const conjurador = {...regras.porClasse[opcoes.origem || ficha.classe]};
  if(opcoes.cdControle!==undefined) conjurador.cd=opcoes.cdControle;
  const focoInfundido=regras.infusoesAtivas.focoAprimorado;
  if(focoInfundido){
    conjurador.acertoMagia+=focoInfundido.bonus;
    opcoes={...opcoes,ignorarMeiaCobertura:true,notaFocoInfusao:'Foco Arcano Aprimorado +'+focoInfundido.bonus};
  }
  if (opcoes.alquimiaGasta||opcoes.itemArmazenado) conjurador.bonusAlquimia = 0;
  const anterior = efeitosDoTurno(ficha, opcoes.turno);
  const estado = efeitosDoTurno({ ...ficha, recursos:{ ...ficha.recursos, ...anterior } }, uso);
  const efeitosMarc = {...estado.subclasses.efeitos};
  const m=regras.porClasse.mago, f=regras.porClasse.feiticeiro;
  const c=regras.porClasse.clerigo, b=regras.porClasse.bardo;
  const origem=opcoes.origem||ficha.classe;
  const {druida:druidaDBA,bruxo:bruxoDBA,artifice:artDBA}=regras.porClasse;
  let radianteDBA=Boolean(uso.origemConjuracao)&&bruxoDBA?.subclasseId==='o-celestial'&&bruxoDBA.nivel>=6&&!opcoes.radianteGastoDBA;
  let ataqueIluminado='';
  let focoArtilheiroDBA=uso.origemConjuracao==='artifice'&&artDBA?.subclasseId==='artillerist'&&artDBA.nivel>=5&&opcoes.focoArtilheiroDBA!==false;
  let incendioDBA=Boolean(uso.origemConjuracao)&&druidaDBA?.subclasseId==='circle-of-wildfire'&&druidaDBA.nivel>=6&&Boolean(efeitosMarc.espiritoIncendio)&&!opcoes.incendioGastoDBA;
  const golpesTasha=!magia.nivel&&temOpcional(ficha,'golpesAbencoados')&&opcoes.golpesAbencoados;
  const potenteCB=origem==='clerigo'&&!magia.nivel&&!temOpcional(ficha,'golpesAbencoados')&&conjuracaoPotenteCB(c);
  const escolaMorte=origem==='clerigo'&&c?.subclasseId==='dominio-da-morte';
  const doisMortos=escolaMorte&&magia.escola==='Necromancia'&&(!magia.nivel||c.nivel>=17&&magia.nivel<=5)&&
    maximoDoPerfil(opcoes.perfil||modeloDanoMagia(magia),Math.max(0,(uso.circuloMF||magia.nivel)-magia.nivel))===1;
  const tempCB=c?.subclasseId==='tempestade';
  const tiposMagia=tiposDoPerfil(opcoes.perfil||modeloDanoMagia(magia));
  let focoCB=opcoes.focoEspiritualCB&&origem==='bardo'&&b?.subclasseId==='colegio-dos-espiritos'&&b.nivel>=6;
  let usouPotenteCB=false;
  const reservasMF=reservas(ficha,opcoes.turno,regras);
  const emOutroTurno=Boolean(opcoes.reacao&&!opcoes.noMesmoTurno);
  const bonusMatador=regras.porClasse.patrulheiro?.nivel===20&&!emOutroTurno?Math.max(0,regras.mods.sab):0;
  const feiticeiro=uso.origemConjuracao==='feiticeiro';
  const afinidade=f?.subclasseId==='draconic-sorcery'&&f.nivel>=6?ficha.escolhasMF.ancestral:'';
  const evocacao=m?.subclasseId==='evoker'&&m.nivel>=10&&uso.origemConjuracao==='mago'&&magia.escola==='Evocação';
  const faseLua=f?.subclasseId==='feiticaria-lunar'?faseAtual(ficha,efeitosMarc):'';
  let somaInt=evocacao, somaCar=Boolean(afinidade);
  let maximo=Boolean(efeitosMarc.surtoMaximo);
  let bombardeio=f?.subclasseId==='magia-selvagem'&&f.nivel>=18&&!efeitosMarc.bombardeioTurno&&opcoes.bombardeioMF!==false;
  let surto=opcoes.usarSurtoPoderMF&&m?.subclasseId==='mago-de-guerra'&&m.nivel>=6&&lerSurtoPoder(regras,efeitosMarc)>0&&!efeitosMarc.magiaPotenteTurno;
  let favor=opcoes.favorDeusesMF&&reservasMF.favorDeuses?.saldo>0, mares=opcoes.maresCaosMF&&reservasMF.maresCaos?.saldo>0;
  let portento=!efeitosMarc.portentoTurno&&idsPortento.includes(opcoes.portentoMF)&&efeitosMarc[opcoes.portentoMF]?.dado;
  const efeitos = uso.efeitosDeClasse ??= [];
  const gastos = uso.gastosSubclasse ??= [];
  let canal=saldoCanal(regras,opcoes.turno);
  let canalGuiado = opcoes.guiado && (regras.porClasse.paladino?.subclasseId==='juramento-da-conquista'||c?.subclasseId==='guerra'&&c.nivel>=2) && canal>0;
  let iraCB=opcoes.iraDestrutivaCB&&tempCB&&c.nivel>=2&&canal>0;
  let alvoMaximizadoCB;
  let toque=opcoes.toqueMorteCB&&c?.subclasseId==='dominio-da-morte'&&c.nivel>=2;
  let buffs = buffsDaFicha({ ...ficha, recursos:{ ...ficha.recursos, ...estado } });
  const id = uso.metamagia;
  const extrasMeta = uso.metamagiasExtras || [];
  const meta = id || extrasMeta.length ? { id, alvos:opcoes.alvosMetamagia || [], de:opcoes.transmutarDe, para:opcoes.transmutar,
    potencializar:id === 'potencializada' || extrasMeta.includes('potencializada'),
    perseguir:id === 'perseguidora' || extrasMeta.includes('perseguidora'),
    restantes:inteiro(opcoes.dadosMetamagia,1,Math.max(1,regras.mods.car),Math.max(1,regras.mods.car)) } : null;
  const resultado = rolarDanoMagia(magia, regras, conjurador, { ...opcoes, meta, bencao:sobBencao(estado, opcoes),
    truquePotenteMF:uso.truquePotenteMF, esculpirMF:uso.esculpirMF, tipoEscribaMF:uso.tipoEscribaMF,
    duploMF:opcoes.duploCB!==false&&doisMortos||opcoes.duploMF&&(feiticeiro&&faseLua&&magia.original==='Sacred Flame'||m?.subclasseId==='encantamento'&&m.nivel>=10&&
      magia.escola==='Encantamento'&&magia.nivel>0&&maximoDoPerfil(modeloDanoMagia(magia),Math.max(0,uso.circuloMF-magia.nivel))===1),
    maximizarTipoCB:(tipo,alvo)=>{
      if(!iraCB||!['elétrico','trovejante'].includes(tipo)) return false;
      if(alvoMaximizadoCB===undefined){
        if(canal<=0) return false;
        canal--;
        uso.canal=(uso.canal||0)+1;
        alvoMaximizadoCB=alvo;
      }
      return alvoMaximizadoCB===alvo;
    },
    ajusteJogadaCB:({alvo,ataques})=>{
      if(ataques&&efeitosMarc.elixirOusadia){const valor=d(4,rng);return {valor,nota:'Elixir de Ousadia +'+valor};}
      if(ataques&&opcoes.vinculoPertoCB&&efeitosMarc.vinculoCoragem?.lados&&!efeitosMarc.dadoVinculoTurno){
        const valor=d(4,rng);
        efeitosMarc.dadoVinculoTurno=true;
        efeitos.push(efeitoCB('dadoVinculoTurno'));
        return {valor,nota:'Vínculo Encorajador +'+valor};
      }
      const bane=!ataques&&afetadoPorPerdicao(efeitosDoTurno(ficha,opcoes.turno),alvo.nome)?d(4,rng):0;
      const notaBane=bane?'Perdição −'+bane:'';
      if(!ataques&&alvoIgual(efeitosMarc.palavrasInquietantes?.alvo,nomeAlvo(alvo.nome))){
        const valor=-efeitosMarc.palavrasInquietantes.dado;
        delete efeitosMarc.palavrasInquietantes;
        efeitos.push({id:'palavrasInquietantes',encerrar:true});
        return {valor:valor-bane,nota:['Palavras Inquietantes '+valor,notaBane].filter(Boolean).join(' · ')};
      }
      return bane?{valor:-bane,nota:notaBane}:null;
    },
    vulnerabilidadeCB:nome=>{
      if(!nome) return false;
      const chave=marcaCB('caminhoSepulturaCB',nome);
      if(!efeitosMarc[chave]) return false;
      delete efeitosMarc[chave];
      efeitos.push({id:chave,encerrar:true});
      return true;
    },
    get maximizarDanoMF(){return uso.maximizarDanoMF||maximo;},
    pisoAtaqueMF:efeitosMarc.transeOrdem?10:0,
    criticoDBA:alvo=>alvoIgual(efeitosMarc.maldicaoLamina?.alvo,alvo)?19:20,
    toqueDBA:({rolagem,grupos,critico})=>{
      if(bruxoDBA?.subclasseId!=='patrono-morto-vivo'||bruxoDBA.nivel<6||efeitosMarc.toqueTumuloTurno||opcoes.toqueDBA===false||opcoes.reacao&&!opcoes.noMesmoTurno) return;
      const parte=rolagem.find(p=>(grupos.get(p.tipo)||0)>0);
      if(!parte) return;
      efeitosMarc.toqueTumuloTurno=true;
      efeitos.push({id:'toqueTumuloTurno',rodadas:1});
      const convertido=grupos.get(parte.tipo);
      if(parte.tipo!=='necrótico') grupos.delete(parte.tipo);
      const faces=efeitosMarc.formaPavor?parte.lados:0;
      const ns=faces?dados(critico?2:1,faces,rng):[];
      grupos.set('necrótico',(parte.tipo==='necrótico'?0:grupos.get('necrótico')||0)+convertido+somar(ns));
      return {tipo:'necrótico',nota:'Toque do Túmulo'+(ns.length?' +'+somar(ns):'')};
    },
    substituirD20MF:({alvo,ataques,indice})=>{
      if(!portento||!ataques&&!alvo.portentoAlvoMF||ataques&&indice>0) return 0;
      const resultado=portento;
      portento=0;
      efeitos.push({id:opcoes.portentoMF,encerrar:true},{id:'portentoTurno',rodadas:1});
      return resultado;
    },
    ajusteAtaqueMF:({natural,total,ca,critico,alvo})=>{
      if(critico||natural===1||total>=ca) return null;
      const mira=miraFocadaTasha(ficha,opcoes.miraFocada,reservasMF.ki?.saldo||0,gastos);
      let valor=mira*2;
      const notas=mira?['Mira Focada +'+valor]:[];
      if(opcoes.matadorFavorecido==='ataque'&&bonusMatador&&!efeitosMarc.matadorFavorecidoTurno&&
        total+valor<ca&&total+valor+bonusMatador>=ca&&alvoDeMatador(ficha,efeitosMarc,alvo,opcoes)){
        valor+=bonusMatador;
        notas.push('Matador de Inimigos +'+bonusMatador);
        efeitosMarc.matadorFavorecidoTurno=true;
        efeitos.push(efeitoMarcial('matadorFavorecidoTurno'));
      }
      if(favor&&total+valor<ca){
        favor=false;
        gastos.push('favorDeuses');
        const bonus=d(4,rng)+d(4,rng);
        valor+=bonus;
        notas.push('Favorecido pelos Deuses +'+bonus);
      }
      return notas.length?{valor,nota:[...notas,'Total '+(total+valor)].join(' · ')}:null;
    },
    bonusRolagemMF:({tipo,lados,dados})=>{
      let valor=0;
      const notas=[];
      if(somaInt){somaInt=false; valor+=regras.mods.int; notas.push('Evocação Potencializada');}
      if(somaCar&&tipo===afinidade){somaCar=false; valor+=regras.mods.car; notas.push('Afinidade Elemental');}
      if(focoArtilheiroDBA){focoArtilheiroDBA=false;const adicional=d(8,rng);valor+=adicional;notas.push('Arma de Fogo Arcana +'+adicional);}
      if(incendioDBA&&tipo==='de fogo'){incendioDBA=false;const adicional=d(8,rng);valor+=adicional;notas.push('Vínculo Aprimorado +'+adicional);}
      if(focoCB){focoCB=false; const adicional=d(6,rng); valor+=adicional; notas.push('Foco Espiritual +'+adicional);}
      if(potenteCB&&!usouPotenteCB){usouPotenteCB=true; valor+=regras.mods.sab; notas.push('Conjuração Potente');}
      if(bombardeio&&dados.includes(lados)){
        bombardeio=false;
        const adicional=d(lados,rng);
        valor+=adicional;
        notas.push('Bombardeio Mágico +'+adicional);
        efeitos.push({id:'bombardeioTurno',rodadas:1});
      }
      if(maximo) efeitos.push({id:'surtoMaximo',encerrar:true});
      return {valor,nota:notas.join(' · ')};
    },
    falhaSalvacao:(alvo,atributo)=>falhaAutomaticaDaCriatura(condicoesDaCriatura(efeitosMarc,nomeAlvo(alvo)),atributo),
    condicoesDaRolagem:(alvo,perfil,ataques)=>{
      const condicoes=condicoesDaCriatura(efeitosMarc,alvo.nome);
      if(ataques) return ataqueContraCriatura(condicoes,alvo.alcanceCondicaoAlvo||opcoes.alcanceCondicaoAlvo,!alvo.alvoForaDeVista);
      return perfil.teste==='des'&&condicoes.has('impedido')?{desvantagem:['Alvo impedido · Resistência de Destreza']}:null;
    },
    ajustarModo:({alvo,ataques,modo,perto,extraplanar,atributo}) => {
      const alvoOculto=ataques&&alvoInvisivelAoPatrulheiro(regras,opcoes);
      const vantagemInformada=modo==='vantagem';
      if(alvoOculto) modo='desvantagem';
      const nome = nomeAlvo(alvo);
      if(nome&&(ataques||uso.magiaHostil)&&efeitosMarc[marcaCombate('encantoPessoal',nome)]) throw Error('Você está enfeitiçado por esse alvo.');
      ataqueIluminado='';
      const firme=ataques&&efeitosMarc.miraFirme&&(!opcoes.reacao||opcoes.noMesmoTurno);
      if(firme) consumirMiraFirme(efeitosMarc,efeitos);
      const veu=ataques&&efeitosMarc.veuNatureza&&!opcoes.alvoEnxergaInvisivel;
      const escondido=ataques&&alvoIgual(efeitosMarc.escondidoPatrulheiro?.alvo,nome);
      if(ataques) delete efeitosMarc.escondidoPatrulheiro;
      const chave = nome && marcaMistica(nome);
      if(ataques&&mares&&!portento){
        mares=false;
        gastos.push('maresCaos');
        return {modo:usarVantagem(modo),nota:'Marés do Caos'};
      }
      const vantagem = alvoIgual(efeitosMarc.votoInimizade?.alvo,nome) ? 'Voto de Inimizade' :
        nome && efeitosMarc[marcaDoAnjo(nome)] ? 'Anjo Vingador' : efeitosMarc.baluarteMortal && extraplanar ? 'Baluarte Mortal' : '';
      const luzChave=nome&&marcaCombate('proximoArmeiro',nome);
      if(ataques&&efeitosMarc[luzChave]){
        ataqueIluminado=luzChave;
        delete efeitosMarc[luzChave];
        efeitos.push({id:luzChave,encerrar:true});
        return {modo:usarVantagem(modo),nota:'Armadura Aperfeiçoada'};
      }
      if(ataques&&alvoIgual(efeitosMarc.alvoFalcao?.alvo,nome)){
        delete efeitosMarc.alvoFalcao;efeitos.push({id:'alvoFalcao',encerrar:true});
        return {modo:usarVantagem(modo),nota:'Totem do Falcão'};
      }
      if(ataques&&alvoIgual(efeitosMarc.guardaEntropica?.alvo,nome)){
        delete efeitosMarc.guardaEntropica;efeitos.push({id:'guardaEntropica',encerrar:true});
        return {modo:usarVantagem(modo),nota:'Guarda Entrópica'};
      }
      if(ataques&&efeitosMarc.fugaNebulosa) return {modo:usarVantagem(modo),nota:'Fuga Nebulosa'};
      if(ataques&&vantagem) return {modo:usarVantagem(modo),nota:vantagem};
      if(firme||veu||escondido) return {modo:usarVantagem(modo),nota:firme?'Mira Firme':veu?'Véu da Natureza':'Desaparecer'};
      if(alvoOculto) return {modo:vantagemInformada?'normal':modo,nota:'Alvo fora da sua visão'};
      if(ataques&&opcoes.alvoNaoVisivelTasha) return {modo,nota:regras.porClasse.patrulheiro?.nivel>=18?'Sentidos Selvagens':'Luta às Cegas'};
      const anciao = efeitosMarc.campeaoAnciao && (perto || opcoes.pertoHabilidade) &&
        (opcoes.origem || ficha.classe)==='paladino' && uso.magiaNivel!==undefined;
      const emboscada = opcoes.emboscadaMagica && (opcoes.origem || ficha.classe)==='ladino' &&
        regras.porClasse.ladino?.subclasseId==='trapaceiro-arcano' && regras.porClasse.ladino.nivel>=9 &&
        uso.magiaNivel!==undefined;
      if (!ataques && uso.magiaNivel!==undefined && efeitosMarc[chave] &&
          regras.porClasse.guerreiro?.subclasseId==='cavaleiro-arcano' && regras.nivelGuerreiro>=10) {
        delete efeitosMarc[chave];
        return {modo:usaDesvantagem(modo),nota:'Golpe Místico',efeitos:[{id:chave,encerrar:true}]};
      }
      if (!ataques && anciao) return {modo:usaDesvantagem(modo),nota:'Campeão Ancião'};
      if (!ataques && emboscada) return {modo:usaDesvantagem(modo),nota:'Emboscada Mágica'};
      if(!ataques&&efeitosMarc.coroaLuz&&opcoes.coroaLuzCB&&tiposMagia.some(t=>['de fogo','radiante'].includes(t)))
        return {modo:usaDesvantagem(modo),nota:'Coroa de Luz'};
      if(!ataques&&origem==='bardo'&&efeitosMarc.majestadePenalidade?.rodadas===1&&alvoIgual(efeitosMarc.majestadePenalidade.alvo,nome))
        return {modo:usaDesvantagem(modo),nota:'Majestade Inquebrável'};
      if(!ataques&&opcoes.caoPertoMF&&alvoIgual(efeitosMarc.caoMauAgouro?.alvo,nome))
        return {modo:usaDesvantagem(modo),nota:'Cão de Mau Agouro'};
      const maldicao=!ataques&&maldicaoDoAlvo(estado,nome);
      if(maldicao?.escolha==='Desvantagem em testes e resistências de atributo'&&maldicao.atributo===atributo)
        return {modo:usaDesvantagem(modo),nota:'Rogar Maldição · '+atributos.find(([k])=>k===atributo)?.[1]};
      if(!ataques&&efeitosMarc.surtoDesvantagem&&uso.magiaNivel){
        delete efeitosMarc.surtoDesvantagem;
        efeitos.push({id:'surtoDesvantagem',encerrar:true});
        return {modo:usaDesvantagem(modo),nota:'Surto de Magia Selvagem'};
      }
      return null;
    },
    ajustarAtaque:({natural,total,ca,critico}) => {
      if (!canalGuiado || canal<=0 || critico || natural===1 || total>=ca || total+10<ca) return 0;
      canalGuiado = false;
      canal--;
      return 10;
    },
    defesaEspecial:(tipo,alvo,defesa) => defesa === 'resistente' && (escolaMorte&&c.nivel>=6&&tipo==='necrótico'||
      buffs.some(item=>flageloAfeta(item,alvo,tipo))) ? 'normal' : defesa,
    danosExtras:ataque => {
      const elegiveis = ataque.testeDeDano ? buffs.filter(item => ['Bestow Curse','Elemental Bane'].includes(item.original)) : buffs;
      const resultado = danoDosBuffs(regrasBuffAtivo(elegiveis, ficha, ataque), ataque, rng);
      const extra=(nome,tipo,valor,ns=[])=>resultado.extras.push({nome,tipo,valor,dados:ns});
      if(!ataque.testeDeDano){
        const marca=modificarAcertoPatrulheiro({regras,opcoes,efeitos:efeitosMarc,furia:estado.furiaRodadas,
          alvo:ataque.alvo,causouDano:ataque.tipos.length>0,saldo:gastos.includes('inimigoMarcadoTasha')?0:reservasMF.inimigoMarcadoTasha?.saldo,
          emOutroTurno,critico:ataque.critico,rng});
        if(marca){
          resultado.efeitosDeClasse=marca.alteracoes;
          if(marca.marcar){
            resultado.focoCB=true;
            resultado.notas=['Inimigo Favorecido · '+ataque.alvo+' marcado por até 1 minuto'];
            gastos.push('inimigoMarcadoTasha');
          }
          if(marca.rolados.length) extra('Inimigo Favorecido',ataque.tipos[0],somar(marca.rolados),marca.rolados);
        }
        if(ataque.tipos.length&&opcoes.matadorFavorecido==='dano'&&bonusMatador&&!efeitosMarc.matadorFavorecidoTurno&&
          alvoDeMatador(ficha,efeitosMarc,ataque.alvo,opcoes)){
          extra('Matador de Inimigos',ataque.tipos[0],bonusMatador);
          efeitosMarc.matadorFavorecidoTurno=true;
          efeitos.push(efeitoMarcial('matadorFavorecidoTurno'));
        }
      }
      if(golpesTasha&&!efeitosMarc.golpesAbencoados&&ataque.tipos.length&&
        (!opcoes.alvoGolpesAbencoados||alvoIgual(ataque.alvo,opcoes.alvoGolpesAbencoados))){
        const radiante=d(8,rng);
        extra('Golpes Abençoados','radiante',radiante,[radiante]);
        efeitosMarc.golpesAbencoados=true;
        efeitos.push({id:'golpesAbencoados',rodadas:1});
      }
      if(magia.original==='Eldritch Blast'&&origem==='bruxo'&&!ataque.testeDeDano&&bruxoDBA.invocacoes.includes('agonizante'))
        extra('Rajada Agonizante','de força',regras.mods.car);
      const luzChave=ataque.alvo&&marcaCombate('proximoArmeiro',ataque.alvo);
      if(!ataque.testeDeDano&&ataqueIluminado&&ataqueIluminado===luzChave){
        const ns=dados(ataque.critico?2:1,6,rng);
        extra('Armadura Aperfeiçoada','elétrico',somar(ns),ns);
      }
      if(alvoIgual(efeitosMarc.maldicaoLamina?.alvo,ataque.alvo)) extra('Maldição da Lâmina Maldita',ataque.tipo,regras.prof);
      if(radianteDBA&&ataque.tipos.some(t=>['de fogo','radiante'].includes(t))){
        radianteDBA=false;
        extra('Alma Radiante',ataque.tipos.find(t=>['de fogo','radiante'].includes(t)),regras.mods.car);
      }
      if(!ataque.testeDeDano&&(!opcoes.reacao||opcoes.noMesmoTurno)&&Boolean(uso.origemConjuracao)&&opcoes.semIraDBA!==true&&bruxoDBA?.subclasseId==='the-genie'&&!efeitosMarc.iraGenioTurno){
        const tipo={dao:'contundente',djinni:'trovejante',efreeti:'de fogo',marid:'frio'}[genioDBA(ficha)];
        extra('Ira do Gênio',tipo,regras.prof);
        efeitosMarc.iraGenioTurno=true;
        efeitos.push({id:'iraGenioTurno',rodadas:1});
      }
      if(toque&&canal>0&&!ataque.testeDeDano&&(ataque.ataqueCorpoACorpo||ataque.corpo)){
        toque=false;
        canal--;
        uso.canal=(uso.canal||0)+1;
        resultado.extras.push({nome:'Toque da Morte',tipo:'necrótico',dados:[],valor:5+2*c.nivel});
      }
      if(surto){
        surto=false;
        resultado.extras.push({nome:'Surto de Poder',tipo:'de força',dados:[],valor:Math.floor(m.nivel/2)});
        efeitos.push({id:'surtoPoder',rodadas:null,dado:lerSurtoPoder(regras,efeitosMarc)-1},{id:'magiaPotenteTurno',rodadas:1});
      }
      buffs = buffs.flatMap(item => {
        const mudanca = resultado.mudancas.find(ajuste=>ajuste.id===item.id);
        return mudanca ? mudanca.reuso && !mudanca.encerrar ? [{...item,reuso:{...item.reuso,...mudanca.reuso}}] : [] : [item];
      });
      return resultado;
    } },
    uso.circuloMF ?? (uso.gasto || uso.gastoPacto || magia.nivel), rng);
  if(magia.original==='Eldritch Blast'&&origem==='bruxo'){
    for(const linha of resultado.linhas.filter(l=>l.acerto)){
      if(bruxoDBA.invocacoes.includes('repulsiva')&&opcoes.repulsivaCombate!==false) linha.detalhe+=' · Rajada Repulsiva: pode empurrar até 3 m.';
      if(bruxoDBA.invocacoes.includes('hadar')&&opcoes.hadarCombate&&!efeitosMarc.hadarTurno){
        linha.detalhe+=' · Garras de Hadar: pode puxar até 3 m.';efeitosMarc.hadarTurno=true;efeitos.push(efeitoMarcial('hadarTurno'));
      }
      if(bruxoDBA.invocacoes.includes('letargia')&&opcoes.letargiaCombate&&!efeitosMarc.letargiaTurno){
        linha.detalhe+=' · Lança da Letargia: −3 m de deslocamento até o fim do seu próximo turno.';
        efeitosMarc.letargiaTurno=true;efeitos.push(efeitoMarcial('letargiaTurno'));
      }
    }
  }
  if(efeitosMarc.projecaoEspirito&&efeitosMarc.formaPavor&&!efeitosMarc.projecaoCurou){
    const necrotico=resultado.linhas.reduce((s,l)=>s+(l.danoPorTipo?.['necrótico']||0),0);
    if(necrotico>=2){uso.curaExtra=(uso.curaExtra||0)+Math.floor(necrotico/2);efeitos.push({id:'projecaoCurou',rodadas:1});}
  }
  if(feiticeiro&&f?.subclasseId==='feiticeiro-da-tempestade'&&f.nivel>=6&&magia.nivel>0){
    const tipos=tiposDoPerfil(modeloDanoMagia(magia)).map(t=>id==='transmutada'&&meta.de===t?meta.para:t);
    const tipo=['elétrico','trovejante'].includes(opcoes.tipoTempestadeMF)?opcoes.tipoTempestadeMF:tipos.find(t=>['elétrico','trovejante'].includes(t));
    if(tipo&&tipos.some(t=>['elétrico','trovejante'].includes(t))) for(const nome of String(opcoes.alvosTempestadeMF||'').split(',').map(nomeAlvo).filter(Boolean))
      resultado.linhas.push({nome,estado:'Coração da Tempestade',tipo,dano:true,valor:Math.floor(f.nivel/2),detalhe:'Criatura escolhida a até 3 m'});
  }
  if(m?.subclasseId==='magia-da-graviturgia'&&m.nivel>=6&&opcoes.pocoGravidadeMF){
    for(const linha of resultado.linhas) if(linha.acerto||linha.resistiu===false&&!linha.estado?.includes('Dano direto'))
      linha.detalhe+=' · Poço Gravitacional: pode deslocar o alvo 1,5 m.';
  }
  if(tempCB&&c.nivel>=6&&opcoes.empurrarTempestadeCB&&tiposMagia.includes('elétrico'))
    for(const linha of resultado.linhas) if(linha.dano&&linha.valor>0) linha.detalhe+=' · Golpe Trovejante: pode empurrar até 3 m.';
  if(alvoMaximizadoCB!==undefined&&resultado.linhas[0]) resultado.linhas[0].detalhe+=' · Ira Destrutiva';
  if (meta) for (const [id,usada] of [['potencializada',meta.usouPotencializada],['perseguidora',meta.usouPerseguidora]]) {
    if (!usada) continue;
    uso.custoMetamagia += metamagias[id].pontos-Number(Boolean(uso.descontoPendenteMF));
    if(uso.descontoPendenteMF){gastos.push('bencaosLua'); uso.descontoPendenteMF=false;}
    uso.notaMetamagia = [uso.notaMetamagia,notaDaMetamagia(id,magia)].filter(Boolean).join(' ');
  }
  if(magia.original==='Ray of Sickness'){
    for(const [indice,linha] of resultado.linhas.entries()){
      const alvo=opcoes.alvosMagia?.[indice];
      if(!linha.acerto||!linha.alvo) continue;
      if(alvo?.imuneVeneno){linha.detalhe+=' · Imune à condição Envenenado';continue;}
      const penalidade=afetadoPorPerdicao(estado,linha.alvo)?d(4,rng):0;
      const mod=inteiro(alvo?.modVeneno,-20,30,0)-penalidade;
      const teste=testeDeHabilidade('Constituição',mod,conjurador.cd,alvo?.modoVeneno,rng);
      linha.resistenciaProvocada=true;
      linha.detalhe+=' · '+teste.detalhe+(penalidade?' · Perdição −'+penalidade:'');
      if(!teste.resistiu){
        linha.estado+=' · Envenenado';
        linha.efeitosDeClasse.push(efeitoDeCondicao('envenenado','raioAdoecente',linha.alvo,emOutroTurno?1:2));
      }
    }
  }
  return resultado;
}

function resolverControleMagia(ficha,regras,magia,uso,opcoes,perfil,rng){
  const alvos=(opcoes.alvosMagia||[]).map(alvo=>({...alvo,nome:nomeAlvo(alvo.nome)}));
  if(!alvos.length||alvos.some(alvo=>!alvo.nome)) throw Error('Informe o nome de cada criatura afetada.');
  if(new Set(alvos.map(alvo=>alvo.nome.toLocaleLowerCase('pt-BR'))).size!==alvos.length) throw Error('Informe cada criatura uma única vez.');
  const resultado=danoDaConjuracao(ficha,regras,magia,uso,{...opcoes,perfil,alvosMagia:alvos},rng);
  const cd=opcoes.cdControle??regras.porClasse[opcoes.origem||ficha.classe].cd;
  const rodadas=uso.efeitoAtivo?.rodadas||10;
  let afetados=0;
  const linhas=resultado.linhas.map((linha,i)=>{
    const alvo=alvos[i];
    if(!alvo||linha.imuneControle) return linha;
    if(linha.resistiu) return linha;
    const tipo=perfil.escolherCondicao&&alvo.condicaoMagia==='surdo'?'surdo':perfil.condicaoAplicada;
    const efeito=efeitoDeCondicao(tipo,perfil.origem,alvo.nome,rodadas,cd);
    const anterior=perfil.escolherCondicao?efeitoDeCondicao(tipo==='surdo'?'cego':'surdo',perfil.origem,alvo.nome):null;
    afetados++;
    return {...linha,resistenciaProvocada:true,estado:rotulosCondicoes[tipo],efeitosDeClasse:[...(linha.efeitosDeClasse||[]),
      ...(anterior?[{id:anterior.id,encerrar:true}]:[]),efeito]};
  });
  return {...resultado,linhas,magiaHostil:true,...(!afetados&&perfil.concentracao?{efeitoAtivo:null,encerrouAoConjurar:true}:{})};
}

function finalizarDano(magia, uso, resultado) {
  const evento = ['Elemental Bane','Bestow Curse'].includes(magia.original) ? {alvosQueFalharam:true} :
    eventosDeDano(magia).find(item => item.alvosDoAcerto || item.alvosQueFalharam);
  const efeito = uso.efeitoAtivo;
  if (!efeito?.reuso) return resultado;
  if (!evento) return { ...resultado, efeitoAtivo:{...efeito,reuso:{...efeito.reuso,alquimiaGasta:resultado.usouAlquimia,
    cargas:efeito.reuso.cargas-(resultado.cargasUsadas || 0)}} };
  const alvos = resultado.linhas.filter(linha => evento.alvosDoAcerto ? linha.acerto : !linha.resistiu).map(linha => linha.nome);
  if (!alvos.length) return { ...resultado, efeitoAtivo:null, encerrouAoConjurar:true };
  return { ...resultado, efeitoAtivo:{ ...efeito, reuso:{...efeito.reuso,alvos,alquimiaGasta:resultado.usouAlquimia} } };
}

export function opcoesDanoAtivo(ficha, turno) {
  return efeitosDoTurno(ficha, turno).efeitos.flatMap(efeito => {
    const magia = magias.find(item => item.id === efeito.id);
    if (!magia) return [];
    const reuso = efeito.reuso || { origem:ficha.classe, circulo:magia.nivel, pessoal:true, alvos:[] };
    const rodada = 11 - efeito.rodadas;
    return eventosDeDano(magia).filter(evento =>
      (!evento.beneficiaAlvo || reuso.pessoal) &&
      (!evento.requerImpacto || efeito.buff?.estado === 'gasto') &&
      (!evento.cargas || reuso.cargas > 0) &&
      (!evento.deRodada || rodada >= evento.deRodada && rodada <= evento.ateRodada && rodada !== reuso.rodadaUsada) &&
      (!(evento.alvosDoAcerto || evento.alvosQueFalharam) || reuso.alvos.length) &&
      (!evento.posterior || !usosDoTurno(turno).some(uso => uso.efeitoAtivo?.id === magia.id))
    ).map(evento => ({ id:'efeito:' + magia.id + ':' + evento.id, magia, evento, reuso, rodadas:efeito.rodadas, rodada }));
  });
}

export function rolarDanoAtivo(ficha, turno, id, opcoes, economia = null, rng = Math.random) {
  if (turno?.aplicado) throw Error('A rodada já foi confirmada.');
  const ativo = opcoesDanoAtivo(ficha, turno).find(item => item.id === id && (item.evento.economia || null) === economia);
  if (!ativo) throw Error('Esse efeito não está disponível nesta rodada.');
  const { magia, evento, reuso } = ativo;
  const regras = calcular(ficha);
  if (!regras.porClasse[reuso.origem]) throw Error('A classe que conjurou a magia deixou a ficha.');
  const ligados = evento.alvosDoAcerto || evento.alvosQueFalharam;
  const informados = opcoes.alvosMagia || [];
  let alvosMagia = informados;
  if (ligados) {
    const valido = nome => reuso.alvos.find(alvo => alvoIgual(alvo, nome));
    alvosMagia = informados.length ? informados.map((alvo, indice) => ({...alvo,
      nome:valido(nomeAlvo(alvo.nome)) || (!nomeAlvo(alvo.nome) && reuso.alvos[indice]) || ''
    })) : reuso.alvos.map(nome => ({nome}));
    if (alvosMagia.some(alvo => !alvo.nome)) throw Error('Escolha um alvo atingido por esta conjuração.');
    if (new Set(alvosMagia.map(alvo => alvo.nome)).size !== alvosMagia.length) throw Error('Informe cada alvo apenas uma vez.');
  }
  const perfil = perfilDeEvento(magia, evento);
  const dados = evento.acumulaDados ? [perfil.dados[0] + Math.max(0, 10 - ativo.rodadas),perfil.dados[1]] : perfil.dados;
  const maximo = perfil.maximoAtaques ? Math.min(regras.ataques,reuso.cargas) : perfil.maximo;
  const uso={circuloMF:reuso.circulo,metamagia:reuso.transmutar?'transmutada':'',custoMetamagia:0};
  const resultado = danoDaConjuracao(ficha, regras, magia, uso, { ...opcoes, turno, alvosMagia,
    transmutar:reuso.transmutar, transmutarDe:reuso.transmutarDe,
    perfil:{...perfil,dados,maximo}, origem:reuso.origem, alquimiaGasta:reuso.alquimiaGasta,
    tipoDano:evento.tiposFixos ? reuso.tipo || evento.tiposFixos[0] : opcoes.tipoDano,
    condicao:evento.condicaoFixa ? reuso.condicao : opcoes.condicao }, rng);
  const ultima = resultado.linhas.at(-1);
  if(resultado.linhas.length){
    const linha=resultado.linhas[0];
    linha.gastosSubclasse=[...(linha.gastosSubclasse||[]),...(uso.gastosSubclasse||[])];
    linha.efeitosDeClasse=[...(linha.efeitosDeClasse||[]),...(uso.efeitosDeClasse||[])];
    if(uso.canal) linha.canalAtaque=Number(linha.canalAtaque||0)+uso.canal;
  }
  if (ultima) {
    const adicional = {};
    if (evento.cargas) {
      adicional.cargas = reuso.cargas - (resultado.cargasUsadas ?? 1);
      if (adicional.cargas < 0) throw Error('O efeito não tem tantas cargas disponíveis.');
    }
    if (evento.deRodada) adicional.rodadaUsada = ativo.rodada;
    if (evento.limiteDano) adicional.danoAcumulado = (reuso.danoAcumulado || 0) + resultado.linhas.reduce((total,linha)=>total+linha.valor,0);
    if (resultado.usouAlquimia) adicional.alquimiaGasta = true;
    if (Object.keys(adicional).length) ultima.mudancas.push({ id:magia.id, reuso:adicional,
      encerrar:adicional.cargas === 0 || adicional.danoAcumulado >= evento.limiteDano });
    const restante = ligados ? reuso.alvos.filter(alvo => !resultado.linhas.some(linha =>
      alvoIgual(alvo, linha.nome) && (evento.encerrar || (evento.encerrarSeTodosResistirem && linha.resistiu)))) : [];
    if (ligados && restante.length !== reuso.alvos.length) ultima.mudancas.push({ id:magia.id, encerrar:!restante.length, reuso:{alvos:restante} });
    else if (!ligados && (evento.encerrar || evento.encerrarSeTodosResistirem && resultado.linhas.every(linha => linha.resistiu))) {
      ultima.mudancas.push({ id:magia.id, encerrar:true });
    }
  }
  return { ...resultado, linhas:resultado.linhas.map(linha => ({ ...linha, tituloDano:magia.nome + ' · ' + evento.nome })) };
}

export function rolarReacao(ficha, opcoes, rng = Math.random) {
  exigirAcao(ficha,opcoes.turno);
  if (opcoes.turno?.reacao || opcoes.turno?.aplicado) throw Error('A reação já foi usada.');
  if (opcoes.reacao?.startsWith('sub:')) {
    return {...executarPoderDeSubclasse(ficha,'reacao',opcoes,rng),ocorreNoMeuTurno:Boolean(opcoes.noMesmoTurno)};
  }
  const magia = magias.find(item => item.id === opcoes.reacao);
  if (tipoDeConjuracao(magia) !== 'reacao') throw Error('Escolha uma magia de reação.');
  if (opcoes.noMesmoTurno && opcoes.turno?.bonus?.magiaNivel !== undefined) {
    throw Error('Depois de conjurar como ação bônus, você só pode conjurar um truque de uma ação no mesmo turno.');
  }
  const regras = calcular(ficha);
  const uso = registrarMagia(ficha, regras, magia, opcoes, rng);
  if(magia.original==='Counterspell'){
    const nota=resolverContramagia(ficha,regras,magia,uso,opcoes,rng);
    if(nota) return {id:magia.id,noMesmoTurno:opcoes.noMesmoTurno,...uso,nota};
  }
  const resultado = modeloDanoMagia(magia) || opcoes.danoManual?.length ? danoDaConjuracao(ficha, regras, magia, uso, opcoes, rng) :
    { nota:resumoDeMagia(magia) };
  return { id:magia.id, noMesmoTurno:opcoes.noMesmoTurno, ...uso, ...resultado };
}

function curaDaConjuracao(ficha,regras,magia,uso,opcoes,rng){
  const baseConjurador=regras.porClasse[opcoes.origem||ficha.classe];
  const conjurador=opcoes.itemArmazenado?{...baseConjurador,bonusAlquimia:0}:baseConjurador;
  const {clerigo:c,bardo:b,feiticeiro:f}=regras.porClasse;
  const vida=c?.subclasseId==='life-domain', sepultura=c?.subclasseId==='dominio-da-sepultura';
  const perfil=curaMagiaCB[magia.original];
  const circulo=uso.circuloMF??magia.nivel, extra=Math.max(0,circulo-magia.nivel);
  const {efeitos}=estadoDasSubclasses(ficha,opcoes.turno);
  const eu=opcoes.alvo!=='aliado';
  const lista=campo=>String(opcoes[campo]||'').split(/[,\n]/).map(nomeAlvo).filter(Boolean);
  const nomeados=lista('alvosCuraCB').filter(n=>!alvoIgual(n,ficha.nome));
  const nomes=perfil.alvos?[...new Set([...(eu?[ficha.nome]:[]),...nomeados])].slice(0,perfil.alvos):
    [eu?ficha.nome:nomeados[0]||'Aliado'];
  if(!nomes.length) nomes.push('Aliado');
  if(perfil.pool){
    const proprio=eu?inteiro(opcoes.curaDistribuidaCB,0,perfil.fixo,0):0;
    const aliado=inteiro(opcoes.curaAliadosCB,0,perfil.fixo-proprio,0), nome=nomeados[0]||'Aliado';
    return {curaPropria:proprio,aliadoCuradoCB:aliado?circulo:0,aliadosCuradosCB:aliado?[nome]:[],
      linhas:[...(proprio?[{nome:ficha.nome,valor:proprio,detalhe:'Cura distribuída de '+perfil.fixo+' PV.'}]:[]),
        ...(aliado?[{nome,valor:aliado,detalhe:'Cura distribuída a outra criatura.'}]:[])]};
  }
  const quantidade=(perfil.dados||0)+extra*(perfil.adicional||0);
  const suprema=vida&&c.nivel>=17;
  const domVida=Boolean(regras.porClasse.bruxo?.invocacoes.includes('domVida')&&ficha.escolhasCombate.familiarPerto);
  const zerados=lista('alvosZeroCB');
  const maximiza=(nome,i)=>suprema||domVida&&eu&&i===0||sepultura&&(eu&&i===0?ficha.pv===0:
    opcoes.alvoZeroCB&&nomes.length===1||zerados.some(a=>alvoIgual(nome,a)));
  const ns=nomes.every(maximiza)?Array(quantidade).fill(perfil.dado):dados(quantidade,perfil.dado,rng);
  const alterados=[];
  if(opcoes.curaPotenteMF&&f?.subclasseId==='alma-favorecida'&&f.nivel>=6&&!efeitos.curaPotenteTurno&&
      saldoFeiticaria(ficha,opcoes.turno)>(uso.custoFeiticariaMF||0)+(uso.custoMetamagia||0)){
    for(let i=0;i<ns.length;i++) if(ns[i]<=perfil.dado/2){
      const valor=d(perfil.dado,rng);
      alterados.push(ns[i]+'→'+valor);
      ns[i]=valor;
    }
    if(alterados.length){
      uso.custoFeiticariaMF=(uso.custoFeiticariaMF||0)+1;
      (uso.efeitosDeClasse??=[]).push({id:'curaPotenteTurno',rodadas:1});
    }
  }
  const disciplina=vida&&magia.nivel?2+circulo:0;
  const foco=conjurador.id==='bardo'&&b?.subclasseId==='colegio-dos-espiritos'&&b.nivel>=6&&opcoes.focoEspiritualCB&&quantidade?d(6,rng):0;
  const druida=regras.porClasse.druida;
  const incendio=efeitos.espiritoIncendio&&druida?.subclasseId==='circle-of-wildfire'&&druida.nivel>=6?d(8,rng):0;
  const fixo=(perfil.atributo?conjurador.atributoMagia:0)+(conjurador.bonusAlquimia||0)+(perfil.fixo||0)+extra*(perfil.porCirculo||0);
  const linhas=nomes.map((nome,i)=>{
    const max=maximiza(nome,i), rolagem=max?Array(quantidade).fill(perfil.dado):ns;
    const detalhe=['Cura '+(rolagem.length?'['+rolagem.join(', ')+'] '+sinal(fixo):fixo),
      max?(suprema?'Cura Suprema':domVida&&eu&&i===0?'Dádiva dos Eternamente Vivos':'Círculo da Mortalidade'):'',disciplina?'Discípulo da Vida +'+disciplina:'',
      foco&&i===0?'Foco Espiritual +'+foco:'',incendio?'Vínculo Aprimorado +'+incendio:'',conjurador.bonusAlquimia?'Especialista Alquímico':'',
      alterados.length&&!max?'Cura Potencializada ['+alterados.join(', ')+']':''].filter(Boolean).join(' · ');
    const completa=eu&&i===0?ficha.pvMax-ficha.pv:inteiro(opcoes.pvFaltantesCB,0,9999,0);
    return {nome,valor:perfil.completa?completa:Math.max(0,somar(rolagem)+fixo+disciplina+incendio+(!i?foco:0)),
      detalhe:perfil.completa?'Restaure todos os PV.':detalhe};
  });
  let extraDruida=0;
  if(efeitos.formaEstrelas?.alvo==='cal'&&magia.nivel&&(uso.gasto||uso.gastoPacto)&&!opcoes.curaDeEfeitoCB){
    const proprio=opcoes.alvoCaliceDBA!=='aliado';
    const valor=Math.max(0,somar(dados(druida.nivel>=10?2:1,8,rng))+regras.mods.sab);
    if(proprio) extraDruida+=valor;
    linhas.push({nome:proprio?ficha.nome:'Aliado a até 9 m',valor,detalhe:'Cálice da Forma Estrelada'});
  }
  if(efeitos.totemPastor?.alvo==='unicornio'&&magia.nivel&&(uso.gasto||uso.gastoPacto)&&!opcoes.curaDeEfeitoCB){
    if(opcoes.auraCuraDBA) extraDruida+=druida.nivel;
    linhas.push({nome:'Escolhidos na aura do Unicórnio',valor:druida.nivel,detalhe:'Cura por criatura'});
  }
  const outros=linhas.filter((l,i)=>l.valor>0&&!(eu&&i===0)&&!l.detalhe.includes('Forma Estrelada')&&!l.nome.includes('aura do Unicórnio'));
  const curaOutra=uso.metamagia==='geminada'?linhas[0].valor:0;
  if(vida&&c.nivel>=6&&magia.nivel&&!opcoes.curaDeEfeitoCB&&(outros.length||curaOutra)) uso.curaExtra=disciplina;
  return {linhas,curaPropria:extraDruida+(eu?linhas[0]?.valor||0:0),curaOutra,
    aliadoCuradoCB:outros.length||curaOutra?circulo:0,aliadosCuradosCB:nomeados.length?outros.map(l=>l.nome):[]};
}

function resolverContramagia(ficha,regras,magia,uso,opcoes,rng){
  const circulo=inteiro(opcoes.circuloAlvoMF,0,9,0);
  if(!circulo) return null;
  const origem=regras.porClasse[uso.origemConjuracao];
  const abjuracao=regras.porClasse.mago?.subclasseId==='abjuracao'&&regras.porClasse.mago.nivel>=10&&uso.origemConjuracao==='mago';
  const teste=circulo>uso.circuloMF?testeDeHabilidade(magia.nome,origem.atributoMagia+(abjuracao?regras.prof:0),10+circulo,opcoes.modo,rng):null;
  const passou=!teste||teste.resistiu;
  const mago=regras.porClasse.mago, {efeitos}=estadoDasSubclasses(ficha,opcoes.turno);
  const surtos=lerSurtoPoder(regras,efeitos);
  if(passou&&mago?.subclasseId==='mago-de-guerra'&&mago.nivel>=6&&surtos<Math.max(1,regras.mods.int))
    uso.efeitosDeClasse.push({id:'surtoPoder',rodadas:null,dado:surtos+1});
  uso.resolveuContramagiaMF=true;
  return [passou?'Magia interrompida ou dissipada.':'A magia alvo continua ativa.',
    teste?.detalhe,abjuracao&&teste?'Abjuração Aprimorada · proficiência incluída.':''].filter(Boolean).join(' ');
}

export function registrarInvocacaoAnterior(ficha, id, origem, circulo, dados) {
  const magia = magias.find(item=>item.id===id);
  const modelo = modeloInvocacao(magia);
  const regras = calcular(ficha);
  if (!modelo || !podeConjurar(regras,magia,origem) || !estaPreparada(ficha,regras,id,origem)) {
    throw Error('Adicione uma magia de invocação disponível à ficha primeiro.');
  }
  const efeitoAnterior = ficha.recursos.efeitos.find(efeito=>efeito.id===id);
  const nivel = efeitoAnterior?.reuso?.circulo ?? Number(circulo);
  if (!Number.isInteger(nivel) || nivel<magia.nivel || nivel>9 ||
    (!efeitoAnterior && nivel>Math.max(regras.slots.length,regras.pactoCirculo))) {
    throw Error('Escolha o círculo usado na conjuração.');
  }
  const invocacao = criarInvocacao(magia,nivel,dados,lacaioNecromante(regras.porClasse.mago,magia,efeitoAnterior?.reuso?.origem||origem));
  if (!invocacao) throw Error('Preencha a ficha, o ataque e a quantidade de criaturas.');
  const reuso = { ...efeitoAnterior?.reuso, origem:efeitoAnterior?.reuso?.origem || origem,circulo:nivel };
  if(efeitoAnterior?.invocacao?.forma!==invocacao.forma) delete reuso.pvFamiliar;
  const previa = ficha.recursos.efeitos.filter(efeito=>efeito.id!==id);
  const concentracao = magia.concentracao ? id : ficha.recursos.concentracao;
  const troca = magia.concentracao && ficha.recursos.concentracao && ficha.recursos.concentracao!==id;
  const base = troca ? encerrarEfeito(ficha,ficha.recursos.concentracao).recursos : ficha.recursos;
  const efeitos = previa.filter(efeito=>!troca || efeito.id!==ficha.recursos.concentracao);
  efeitos.push({id,rodadas:efeitoAnterior ? efeitoAnterior.rodadas : modelo.duracao,invocacao,reuso});
  const subclasses={...base.subclasses,efeitos:{...base.subclasses.efeitos}};
  if(magia.concentracao) for(const foco of focosDeClasse) delete subclasses.efeitos[foco];
  return normalizar({...ficha,recursos:{...base,concentracao,efeitos,subclasses,alvoPessoal:magia.concentracao ? false : base.alvoPessoal}});
}

export function invocacoesDoTurno(ficha,turno) {
  const regras=calcular(ficha);
  const mago=regras.porClasse.mago;
  return efeitosDoTurno(ficha,turno?.aplicado ? null : turno).efeitos.flatMap(efeito=>{
    const magia = magias.find(item=>item.id===efeito.id);
    const modelo = modeloInvocacao(magia);
    if (!modelo) return [];
    const {invocacao,reuso} = efeito;
    if (!invocacao || !reuso) return [{id:efeito.id,magia,modelo,efeito,acoes:[]}];
    const lacaio=lacaioNecromante(mago,magia,reuso.origem);
    const pvTempConjuracao=mago?.subclasseId==='conjuracao'&&mago.nivel>=14&&magia.escola==='Conjuração'?30:0;
    const criatura=fichaDaInvocacao(magia,invocacao);
    const fichaCriatura=reuso.familiarFeerico&&criatura?{...criatura,tipo:'fey'}:criatura;
    const pvAtual=modelo.familiar?Math.min(fichaCriatura?.pvBase||0,reuso.pvFamiliar??fichaCriatura?.pvBase??0):undefined;
    const acoes=pvAtual===0?[]:acoesDaInvocacao(magia,invocacao,reuso.circulo);
    const druida=regras.porClasse.druida;
    const invocadorPoderoso=druida?.subclasseId==='circulo-do-pastor'&&druida.nivel>=6&&
      ['Conjure Animals','Conjure Woodland Beings','Conjure Fey','Summon Beast','Summon Fey'].includes(magia.original);
    const pvExtraPastor=invocadorPoderoso?2*(fichaCriatura?.dadosVida||0):0;
    return [{id:efeito.id,magia,modelo,efeito,invocacao,reuso,acoes,fichaCriatura,pvAtual,invocadorPoderoso,pvExtraPastor,
      bonusLacaio:lacaio?regras.prof:0,pvExtraLacaio:lacaio?mago.nivel:0,pvTempConjuracao}];
  });
}

export function rolarAtaqueInvocado(ficha,turno,opcoes,rng=Math.random) {
  if (turno?.aplicado) throw Error('A rodada já foi confirmada.');
  const item = invocacoesDoTurno(ficha,turno).find(candidato=>candidato.id===opcoes.invocacaoId);
  const acao = item?.acoes.find(perfil=>perfil.id===opcoes.acaoId);
  if (!acao) throw Error('Escolha o ataque de uma invocação ativa.');
  const regras = calcular(ficha);
  const origem = regras.porClasse[item.reuso.origem];
  if (!origem) throw Error('A classe que conjurou a magia deixou a ficha.');
  if (item.modelo.comando && !opcoes.ordemMantida && turno?.bonus?.id!=='comandar:'+item.id) {
    throw Error('Use a ação bônus para comandar, ou indique que a criatura já segue uma ordem ou está se defendendo.');
  }
  const comandou=item.modelo.familiar&&estadoDasSubclasses(ficha,turno).efeitos.comandarFamiliarInv;
  const investido=item.modelo.familiar&&regras.porClasse.bruxo?.invocacoes.includes('investimentoCorrente');
  if (item.modelo.familiar) {
    if(!comandou) exigirAcao(ficha,turno);
    if ((regras.porClasse.bruxo?.nivel || 0)<3) throw Error('O ataque do familiar exige o Pacto da Corrente.');
    if (!comandou&&turno?.acao && (turno.acao!=='arma' && turno.acao!=='arma-sombria' || turno.linhas.length>=turno.totalAtaques)) {
      throw Error('Reserve um ataque da sua ação Atacar para o familiar.');
    }
  }
  const chave = item.id+'|'+(acao.perfil.adicional ? acao.id : 'ataque');
  const usaram = (turno?.danos || []).filter(linha=>linha.usoInvocacao===chave).reduce((s,l)=>s+l.contagemInvocacao,0);
  const quantidade = Number(opcoes.quantidade);
  if (!Number.isInteger(quantidade) || quantidade<1 ||
    (!acao.perfil.repetivel && quantidade>item.invocacao.quantidade-usaram) || quantidade>item.invocacao.quantidade) {
    throw Error('Essa quantidade excede as criaturas disponíveis para esse ataque na rodada.');
  }
  const resultado = danoDaInvocacao({...item,conjurador:origem,familiarInvestido:investido},acao,opcoes,rng);
  if (resultado.linhas.length) Object.assign(resultado.linhas[0],{usoInvocacao:chave,contagemInvocacao:quantidade});
  return {...resultado,trocaFamiliar:item.modelo.familiar&&!comandou};
}

export function rolarBonus(ficha, opcoes, rng = Math.random) {
  const regras = calcular(ficha);
  const { bonus:id = '', turno } = opcoes;
  exigirAcao(ficha,turno,id);
  if (turno?.aplicado || turno?.bonus) throw Error('A ação bônus já foi usada.');
  if (id.startsWith('sub:')) return executarPoderDeSubclasse(ficha,'bonus',opcoes,rng);
  const emFuria = efeitosDoTurno(ficha,turno).furiaRodadas > 0;
  if (id === 'furia' || id === 'fimFuria') {
    const iniciar = id === 'furia';
    if (!regras.nivelBarbaro || iniciar === emFuria || (iniciar && (!regras.furia || !ficha.pv))) {
      throw Error('Fúria está indisponível.');
    }
    const efeitos = iniciar ? poderesAoIniciarFuria(ficha,regras,opcoes,rng,reservas(ficha,turno,regras)) : {};
    const abriuSurpresa=iniciar&&estadoSurpresa(ficha,turno).podeFuria;
    const movimentoTasha=iniciar&&opcoes.boteInstintivo&&temOpcional(ficha,'boteInstintivo')&&ficha.exaustao<5&&
      !estadoDasSubclasses(ficha,turno).efeitos.miraFirmeGasta;
    const deslocamento=movimentoTasha?Math.max(0,Math.min(300,Number(opcoes.deslocamentoConfirmadoTasha)||0))/2:0;
    const pulo=deslocamento ? 'Bote Instintivo · Pode se mover até '+deslocamento.toLocaleString('pt-BR')+' m com esta ação bônus.' : '';
    return { id, ...efeitos, abriuSurpresa, nota:[abriuSurpresa?'Instinto Selvagem · A Fúria libera o restante do turno.':'',habilidadesTurno[id].efeito, efeitos.nota,pulo,
      iniciar && regras.defesa.armaduraPesada ? 'A armadura pesada impede os benefícios básicos da Fúria.' : ''].filter(Boolean).join(' ') };
  }
  if (id.startsWith('acelerada:') || id.startsWith('anciao:') || id.startsWith('selvagem:') || id.startsWith('lei:')) {
    const anciao = id.startsWith('anciao:');
    const selvagem=id.startsWith('selvagem:');
    const lei=id.startsWith('lei:');
    const magia = magias.find(m => m.id === id.split(':')[1]);
    if (!magia || tipoDeConjuracao(magia) !== 'acao') throw Error('Escolha uma magia de uma ação para acelerar.');
    if (anciao && (!(opcoes.origem === 'paladino' || !opcoes.origem && ficha.classe==='paladino') ||
        !estadoDasSubclasses(ficha,turno).efeitos.campeaoAnciao)) throw Error('Campeão Ancião só acelera magias de paladino durante a transformação.');
    if(selvagem&&!estadoDasSubclasses(ficha,turno).efeitos.surtoAcelera) throw Error('O surto de aceleração terminou.');
    const uso = rolarConjuracao(ficha,regras,magia,
      lei?{...opcoes,bonusLeiCB:true}:selvagem?{...opcoes,bonusSelvagemMF:true}:
        anciao?{...opcoes,bonusAnciao:true}:{...opcoes,metamagia:'acelerada'},{linhas:[],gasto:0,cura:false},rng);
    const cura = uso.cura ? uso.curaPropria??uso.linhas.reduce((soma,linha) => soma + linha.valor,0) : undefined;
    return {...uso,id,linhas:uso.cura ? [] : uso.linhas,cura,
      nota:[uso.nota, uso.cura ? cura + ' PV de cura.' : ''].filter(Boolean).join(' ')};
  }
  if (id.startsWith('comandar:')) {
    const ativo=invocacoesDoTurno(ficha,turno).find(item=>item.id===id.slice('comandar:'.length));
    if (!ativo?.modelo.comando) throw Error('Escolha uma invocação que aceite uma ordem por ação bônus.');
    return {id, nota:'A criatura executa a ordem no turno dela. Registre o ataque no painel de invocações.'};
  }
  if (id.startsWith('efeito:')) return {id, ...rolarDanoAtivo(ficha, turno, id, opcoes, 'bonus', rng)};
  if (id.startsWith('transferir:')) {
    const idMagia = id.slice('transferir:'.length);
    const efeito = buffsDaFicha(ficha, turno).find(item => item.id === idMagia && item.modelo.gatilho.startsWith('marca'));
    const alvo = nomeAlvo(opcoes.alvoBuff);
    if (!efeito || !alvo || alvoIgual(efeito.buff.alvo, alvo)) throw Error('Informe um novo alvo para o efeito ativo.');
    const { rodadas, buff } = efeito;
    return { id, efeitoAtivo:{ id:idMagia, rodadas, buff:{...buff, alvo} }, nota:'Novo alvo: ' + alvo + '.' };
  }
  if (id === 'atacar:arma-espiritual') {
    const magia = magias.find(item => item.original === 'Spiritual Weapon');
    return { id, ...danoDoEfeito(ficha, regras, magia, opcoes, rng) };
  }
  if(id==='curar:aura-vitalidade'){
    const efeito=efeitosDoTurno(ficha,turno).efeitos.find(e=>magias.find(m=>m.id===e.id)?.original==='Aura of Vitality');
    if(!efeito?.reuso) throw Error('Conjure Aura de Vitalidade primeiro.');
    const magia=magias.find(m=>m.id===efeito.id);
    const uso={id,circuloMF:efeito.reuso.circulo};
    const cura=curaDaConjuracao(ficha,regras,magia,uso,{...opcoes,origem:efeito.reuso.origem,curaDeEfeitoCB:true},rng);
    return {...uso,...cura,cura:cura.curaPropria,alvo:opcoes.alvo,nota:cura.linhas.map(l=>l.nome+' · '+l.valor+' PV · '+l.detalhe).join(' | '),linhas:[]};
  }
  const magia = magias.find(m => m.id === id);
  if (!magia || tipoDeConjuracao(magia) !== 'bonus') throw Error('Escolha uma magia de ação bônus.');
  const conjuracao = registrarMagia(ficha, regras, magia, opcoes, rng);
  if (curaMagiaCB[magia.original]&&!curaMagiaCB[magia.original].efeito) {
    const cura=curaDaConjuracao(ficha,regras,magia,conjuracao,opcoes,rng);
    return {id,...conjuracao,...cura,alvo:opcoes.alvo,cura:cura.curaPropria,
      nota:cura.linhas.map(l=>l.nome+' · '+l.valor+' PV · '+l.detalhe).join(' | ')+
        (cura.curaOutra?' · A segunda criatura recebe a mesma cura na mesa.':''),linhas:[]};
  }
  if ((modeloDanoMagia(magia) && !modeloDanoMagia(magia).somenteEfeito) || (!modeloBuff(magia) && opcoes.danoManual?.length)) {
    const resultado = finalizarDano(magia, conjuracao, danoDaConjuracao(ficha, regras, magia, conjuracao, opcoes, rng));
    return { id, ...conjuracao, ...resultado };
  }
  return { id, ...conjuracao, nota: resumoDeMagia(magia) + (id === 'escudoFe' ? (conjuracao.alvoPessoal ?
    ' O bônus entra na CA da sua ficha ao confirmar.' : ' Registre a CA do outro alvo na mesa.') : modeloBuff(magia) ?
    ' O bônus se aplica às próximas rolagens elegíveis.' : '') };
}

function danoDoEfeito(ficha, regras, magia, opcoes, rng) {
  const efeito = efeitosDoTurno(ficha, opcoes.turno).efeitos.find(item => item.id === magia.id);
  if (!efeito?.reuso || !regras.porClasse[efeito.reuso.origem]) throw Error('Conjure a magia antes de usar este ataque.');
  const uso={gasto:efeito.reuso.circulo};
  const resultado=danoDaConjuracao(ficha,regras,magia,uso,{...opcoes,origem:efeito.reuso.origem},rng);
  return {...resultado,gastosSubclasse:uso.gastosSubclasse,efeitosDeClasse:uso.efeitosDeClasse,canal:uso.canal};
}

export function opcoesMarciaisDeAtaque(ficha,turno,acao = 'arma') {
  const r = calcular(ficha);
  const {efeitos,recursos} = estadoDasSubclasses(ficha,turno);
  const gue = r.porClasse.guerreiro?.subclasseId;
  const corpo = acao==='arma-sombria' || !r.arma.distancia;
  const historico = ataquesDoTurno(turno);
  const ladino = r.porClasse.ladino;
  const bar = r.porClasse.barbaro;
  const classeBesta = bar?.subclasseId==='path-of-the-beast' && efeitos.formaBesta;
  const armaEspecial = classeBesta ? efeitos.formaBesta.alvo :
    ladino?.subclasseId==='soulknife' && acao==='arma' ? 'laminaPsi' : '';
  const estado = efeitosDoTurno(ficha,turno?.aplicado?null:turno);
  return {
    mp:opcoesAtaqueMP(ficha,r,efeitos,recursos),
    armaEspecial,arremessoBr:bar?.subclasseId==='caminho-do-gigante' &&
      (r.arma.arremesso || efeitos.armaElemental?.alvo===chaveArma(ficha)) || efeitos.surtoSelvagem?.dado===4 || armaEspecial==='laminaPsi',
    furtivoSolo:ladino?.subclasseId==='espadachim',
    assassinar:ladino?.subclasseId==='assassino',golpeMortal:ladino?.subclasseId==='assassino' && ladino.nivel>=17,
    descuidado:bar?.nivel>=2,duelista:recursos.mestreDuelista?.saldo>0,
    teleguiado:ladino?.subclasseId==='soulknife' && ladino.nivel>=9 && recursos.psiLadino?.saldo>0,
    infecciosa:classeBesta && recursos.furiaInfecciosa?.saldo>0,
    furtivoDisponivel:r.furtivoDados>0 && (r.arma.finesse || r.arma.distancia || acao==='arma-sombria' || ladino?.subclasseId==='soulknife'),
    emboscadaBatedor:ladino?.subclasseId==='batedor' && ladino.nivel>=13 && !historico.some(l=>l.acerto&&!l.turnoAlheio),
    giganteElemental:estado.furiaRodadas?Object.keys(elementosGigante)[(efeitos.armaElemental?.dado||0)-1]:'',
    manobras:recursos.superioridade?.saldo>0 || recursos.tecnicaSuperior?.saldo>0 ? manobrasConhecidas(ficha)
      .filter(id=>!manobras[id].economia && (!(manobras[id].antes || manobras[id].secundario) || corpo)).map(id=>({id,...manobras[id]})) : [],
    disparos:acao==='arma' && arcoDaFicha(ficha) && recursos.disparo?.saldo>0 &&
      !historico.some(l=>l.disparoUsado) ? (ficha.escolhasMarciais.disparos || []).map(id=>({id,...disparosArcanos[id]})) : [],
    psi:recursos.psi?.saldo>0 && !historico.some(l=>l.psiUsado),
    guiado:(r.porClasse.paladino?.subclasseId==='juramento-da-conquista'||
      r.porClasse.clerigo?.subclasseId==='guerra'&&r.porClasse.clerigo.nivel>=2) && saldoCanal(r,turno)>0,
    cb:{golpe:!temOpcional(ficha,'golpesAbencoados')&&golpeDivinoCB(r.porClasse.clerigo,r.arma.tipo), inspiracao:recursos.inspiracaoBardo?.saldo>0,
      toque:corpo&&r.porClasse.clerigo?.subclasseId==='dominio-da-morte'&&r.porClasse.clerigo.nivel>=2&&saldoCanal(r,turno)>0,
      ira:r.porClasse.clerigo?.subclasseId==='tempestade'&&r.porClasse.clerigo.nivel>=2&&saldoCanal(r,turno)>0,
      espadas:r.porClasse.bardo?.subclasseId==='colegio-das-espadas',mestre:r.porClasse.bardo?.nivel>=14,
      psi:r.porClasse.bardo?.subclasseId==='colegio-dos-sussurros',vinculo:Boolean(efeitos.vinculoCoragem?.lados&&!efeitos.dadoVinculoTurno),
      duplicata:Boolean(efeitos.duplicidadeClerigo&&corpo),fantasma:Boolean(efeitos.contoFantasma?.lados)},
    fogo:recursos['runa-fogo']?.saldo>0,
    gigante:!!efeitos.gigante && !historico.some(l=>l.giganteUsado),
    encarnacao:corpo && !!efeitos.manifestarEco && recursos.encarnacao?.saldo>0,
    marca:corpo && gue==='cavaleiro',
    investida:gue==='cavaleiro' && r.nivelGuerreiro>=15 && !historico.some(l=>l.investidaUsada),
    lenda:Boolean(efeitos.lendaViva) && !historico.some(l=>l.lendaUsada),
    baluarte:Boolean(efeitos.baluarteMortal),anciao:Boolean(efeitos.campeaoAnciao),
    rapido:gue==='samurai' && r.nivelGuerreiro>=15 && !historico.some(l=>l.rapidoUsado),
    mistico:gue==='cavaleiro-arcano' && r.nivelGuerreiro>=10
  };
}

const opcoesMarciaisRecebidas = ({manobra,disparo,psi,guiado,runaFogo,gigante,marcar,empurraoPsi,modResistMarcial,
  modoResistMarcial,cdComDestreza,alvoMaior,alvosDisparo,defesaDisparo,rapido,varrerAlvo,varrerCA,varrerDefesa,lenda,alvoExtraplanar,investida,
  armaEspecial,arremesso,espadachimSolo,alvoSemTurno,alvoSurpreso,primeiraRodadaBr,descuidado,duelista,teleguiado,infecciosa,...demais}) =>
  ({manobra,disparo,psi,guiado,runaFogo,gigante,marcar,empurraoPsi,modResistMarcial,modoResistMarcial,cdComDestreza,alvoMaior,
    alvosDisparo,defesaDisparo,rapido,varrerAlvo,varrerCA,varrerDefesa,lenda,alvoExtraplanar,investida,
    armaEspecial,arremesso,espadachimSolo,alvoSemTurno,alvoSurpreso,primeiraRodadaBr,descuidado,duelista,teleguiado,infecciosa,
    ...Object.fromEntries([...camposAtaqueMP,'armaDBA','toqueDBA','semIraDBA','armaPropulsao','arremessoPropulsao','ignoraRecargaInfusao','matadorFavorecido','alvoEnxergaInvisivel','golpeMisticoInv','derrubaMistico','alvoEscuro','alvoEscuroTotal','veFonteMedo','golpeDivinoCB','elementoDivinoCB','toqueMorteCB','iraDestrutivaCB',
      'empurrarTempestadeCB','laminasPsiquicasCB','floreioCB','floreioMestreCB','alvoFloreioCB','defesaFloreioCB',
      'vinculoPertoCB','pertoDuplicataCB','golpesAbencoados','miraFocada','marcarInimigoTasha','alvoNaoVisivelTasha','alcanceLutaCegaTasha','alcanceCondicaoAlvo','alvoForaDeVista'].map(id=>[id,demais[id]]))});

function resolverFlechaSemAtaque(regras,config,disparo,rng) {
  const tipoArma = regras.arma.tipo;
  const arma = dados(regras.arma.dados || 1,regras.arma.dado,rng);
  const extra = dados(regras.nivelGuerreiro>=18?2:1,6,rng);
  const bruto = Math.max(0,somar(arma)+regras.bonusDano);
  const nome = nomeAlvo(config.nomeAlvo);
  const quantidade = disparo.tipo==='perfurante' ? inteiro(config.alvosDisparo,1,30,1) : 1;
  const linhas = Array.from({length:quantidade},(_,i)=>{
    const teste = testeDeHabilidade('Destreza',inteiro(config.modResistMarcial,-20,30,0),
      8+regras.prof+regras.mods.int,config.modoResistMarcial,rng);
    const reduzir = valor => teste.resistiu ? Math.floor(valor/2) : valor;
    const defesa = config.defesas?.[disparo.tipo];
    const total = disparo.tipo===tipoArma ? ajustarDefesa(reduzir(bruto+somar(extra)),defesa) :
      ajustarDefesa(reduzir(bruto),config.defesas?.[tipoArma])+ajustarDefesa(reduzir(somar(extra)),defesa);
    return {total,detalhe:(i===0&&nome?nome:'Alvo '+(i+1))+' · '+teste.detalhe+' · '+total+' de dano'+
      (!teste.resistiu && disparo.tipo==='de força'?' · Localização revelada':'')};
  });
  return {nome:disparo.nome,dano:true,valor:somar(linhas.map(l=>l.total)),gastosSubclasse:['disparo'],disparoUsado:true,
    detalhe:'Dano da arma ['+arma.join(', ')+'] '+sinal(regras.bonusDano)+' + '+extra.length+'d6 ['+extra.join(', ')+'] '+disparo.tipo+
      ' · '+linhas.map(l=>l.detalhe).join(' · ')};
}

function complementarAtaqueMarcial({ficha,regras,config,ataque,turno,estado,acerto,critico,total,extras,notas,gastos,efeitos,disparoDisponivel,rng}) {
  const reservasAtuais = reservas(ficha,config.turnoAnterior || turno,regras);
  const consumidosNestaAcao = config.turnoAnterior ? gastosDeSubclasse(turno) : [];
  const saldo = id => (reservasAtuais[id]?.saldo || 0)-consumidosNestaAcao.filter(k=>k===id).length;
  const registros = [...ataquesDoTurno(turno),...(config.historico || [])];
  const mods = regras.mods;
  const pertenceAoTurno = !config.emOutroTurno;
  const acrescentar = (nome,q,dado,tipo=ataque.tipo,fixo=0,multiplica=true) => {
    const sairam = q && dado ? dados(q*(critico&&multiplica?2:1),dado,rng) : [];
    extras.push({nome,tipo,dados:sairam,dado,valor:Math.max(0,somar(sairam)+fixo)});
  };
  const aplicarTeste = (item,atributo,cd) => {
    if (!item.teste || item.tamanho && config.alvoMaior) return;
    const condicoes=condicoesDaCriatura(estado.subclasses.efeitos,ataque.alvo);
    const falhaAuto=falhaAutomaticaDaCriatura(condicoes,item.teste);
    const modoSalva=modoConformeCondicoes(config.modoResistMarcial,false,item.teste==='Destreza'&&condicoes.has('impedido'));
    const teste = falhaAuto?{resistiu:false,detalhe:'Falha automática · '+falhaAuto}:
      testeDeHabilidade(item.teste,inteiro(atributo,-20,30,0),cd,modoSalva,rng);
    notas.push(item.nome+' · '+(teste.resistiu?'Resistiu':item.falha)+' · '+teste.detalhe);
    return teste;
  };
  const temFinta = alvoIgual(estado.subclasses.efeitos.finta?.alvo,ataque.alvo);
  const manobraRecurso = ['superioridade','tecnicaSuperior'].find(id=>saldo(id)>0);
  const m = !config.riposta && !temFinta && manobraRecurso && manobrasConhecidas(ficha).includes(config.manobra) ?
    manobras[config.manobra] : null;
  if (m?.antes && ataque.corpo && pertenceAoTurno) gastos.push(manobraRecurso);
  if (!acerto) return {manobraUsada:gastos.some(id=>['superioridade','tecnicaSuperior'].includes(id)) || Boolean(config.riposta)};
  let danoVarredura = 0;
  if (m?.secundario && ataque.corpo) {
    const alvo = nomeAlvo(config.varrerAlvo);
    if (!alvo || alvoIgual(alvo,ataque.alvo)) throw Error('Informe um segundo alvo ao alcance para o Ataque de Varredura.');
    gastos.push(manobraRecurso);
    const ca = inteiro(config.varrerCA,1,40,16);
    const atingiu = critico || total>=ca;
    const die = atingiu ? d(reservasAtuais[manobraRecurso].dado,rng) : 0;
    danoVarredura = ajustarDefesa(die,config.varrerDefesa);
    notas.push(m.nome+' · '+alvo+' · '+(atingiu ? danoVarredura+' '+ataque.tipo : 'Errou contra CA '+ca));
  } else if (m && !m.economia && config.manobra!=='precisao' && !m.secundario &&
    (!m.antes || ataque.corpo && pertenceAoTurno)) {
    if (!m.antes) gastos.push(manobraRecurso);
    const die = reservasAtuais[manobraRecurso].dado;
    acrescentar(m.nome,1,die);
    const resistiu=aplicarTeste(m,config.modResistMarcial,8+regras.prof+(config.cdComDestreza?mods.des:mods.for))?.resistiu;
    if(resistiu===false&&ataque.alvo){
      if(config.manobra==='provocar') efeitos.push({id:marcaCombate('ataqueProvocador',ataque.alvo),alvo:ataque.alvo,rodadas:2});
      if(config.manobra==='ameacar') efeitos.push(efeitoDeCondicao('amedrontado','ataqueAmeacador',ataque.alvo,2));
      if(config.manobra==='derrubar') efeitos.push(efeitoDeCondicao('caido','ataqueDerrubador',ataque.alvo,null));
    }
    if (!m.teste) notas.push(m.efeito);
  }
  if (config.riposta) acrescentar(config.rotuloSuperioridade || manobras.ripostar.nome,1,config.riposta);
  if (config.danoFixoSubclasse) acrescentar('Punir a Marca',0,0,ataque.tipo,config.danoFixoSubclasse);
  if (estado.subclasses.efeitos.finta && alvoIgual(estado.subclasses.efeitos.finta.alvo,ataque.alvo)) {
    const dadosFinta = [estado.subclasses.efeitos.finta.dado];
    const lados = estado.subclasses.efeitos.finta.lados || reservasAtuais.superioridade?.dado || 6;
    if (critico) dadosFinta.push(d(lados,rng));
    extras.push({nome:'Finta',tipo:ataque.tipo,dados:dadosFinta,dado:lados,valor:somar(dadosFinta)});
  }
  const psiUsado = Boolean(pertenceAoTurno && config.psi && saldo('psi')>0 && !registros.some(l=>l.psiUsado));
  if (psiUsado) {
    gastos.push('psi');
    acrescentar('Golpe Psiônico',1,reservasAtuais.psi.dado,'de força',mods.int,false);
    if (regras.nivelGuerreiro>=7 && config.empurraoPsi) aplicarTeste({
      nome:'Impulso Telecinético',teste:'Força',falha:'Caído ou movido até 3 m'
    },config.modResistMarcial,8+regras.prof+mods.int);
  }
  const giganteUsado = Boolean(pertenceAoTurno && config.gigante && estado.subclasses.efeitos.gigante &&
    reservasAtuais.gigante && !registros.some(l=>l.giganteUsado));
  if (giganteUsado) acrescentar('Poder do Gigante',1,reservasAtuais.gigante.dado);
  if (config.runaFogo && saldo('runa-fogo')>0) {
    gastos.push('runa-fogo');
    acrescentar('Runa de Fogo',2,6,'de fogo');
    const teste = aplicarTeste({nome:'Runa de Fogo',teste:'Força',falha:'Impedido · 2d6 de fogo no início do turno enquanto preso'},
      config.modResistMarcial,8+regras.prof+mods.con);
    if (!teste.resistiu && ataque.alvo) efeitos.push({id:marcaDeFogo(ataque.alvo),alvo:ataque.alvo,rodadas:10});
  }
  const disparo = disparoDisponivel && saldo('disparo')>0 && !registros.some(l=>l.disparoUsado) &&
    ficha.escolhasMarciais.disparos?.includes(config.disparo) ? disparosArcanos[config.disparo] : null;
  let danoOutrosAlvos = 0;
  if (disparo) {
    gastos.push('disparo');
    const arred = regras.nivelGuerreiro>=18;
    if (disparo.dadoInicial!==false || arred) acrescentar(disparo.nome,arred && disparo.dadoInicial!==false ? 4 : 2,6,
      disparo.tipo,0,!disparo.area && disparo.dadoInicial!==false);
    aplicarTeste(disparo,config.modResistMarcial,8+regras.prof+mods.int);
    if (disparo.area) {
      const extrasArea = inteiro(config.alvosDisparo,0,30,0);
      danoOutrosAlvos = extrasArea*ajustarDefesa(extras.at(-1).valor,config.defesaDisparo);
      notas.push(extrasArea?extrasArea+' alvos adicionais · '+danoOutrosAlvos+' de dano de força.':
        'Outras criaturas a até 3 m podem sofrer a mesma rolagem de dano de força.');
    }
    if (config.disparo==='aprisionamento') notas.push(disparo.falha+' O dano ao se mover é '+(arred?4:2)+'d6.');
  }
  if (config.marcar && ataque.corpo && ataque.alvo && regras.porClasse.guerreiro?.subclasseId==='cavaleiro') {
    efeitos.push({id:marcaDeCavaleiro(ataque.alvo),alvo:ataque.alvo,rodadas:2});
    notas.push('Marca Inabalável · '+ataque.alvo+' tem desvantagem ao atacar outros alvos enquanto estiver a até 1,5 m de você.');
  }
  if (ataque.alvo && regras.porClasse.guerreiro?.subclasseId==='cavaleiro-arcano' && regras.nivelGuerreiro>=10) {
    efeitos.push({id:marcaMistica(ataque.alvo),alvo:ataque.alvo,rodadas:2});
    notas.push('Golpe Místico · Desvantagem na próxima resistência do alvo contra sua conjuração.');
  }
  const investidaUsada = pertenceAoTurno && config.investida && regras.porClasse.guerreiro?.subclasseId==='cavaleiro' &&
    regras.nivelGuerreiro>=15 && !registros.some(l=>l.investidaUsada);
  if (investidaUsada){
    const teste=aplicarTeste({nome:'Investida Feroz',teste:'Força',falha:'Caído'},config.modResistMarcial,8+regras.prof+mods.for);
    if(!teste.resistiu&&ataque.alvo) efeitos.push(efeitoDeCondicao('caido','investidaFeroz',ataque.alvo,null));
  }
  return {psiUsado,giganteUsado,disparoUsado:Boolean(disparo),danoOutrosAlvos:danoOutrosAlvos+danoVarredura,
    investidaUsada,manobraUsada:gastos.some(id=>['superioridade','tecnicaSuperior'].includes(id)) || Boolean(config.riposta) || temFinta};
}

export function rolarProximoAtaque(ficha, turno, opcoes = {}, rng = Math.random) {
  exigirAcao(ficha,turno);
  const acao = opcoes.noSurto ? turno?.acaoSurto : turno;
  if (!acao?.ataqueConfig || turno.aplicado || acao.linhas.length >= acao.totalAtaques) throw Error('A ação já foi usada.');
  const estado = efeitosDoTurno(ficha, turno);
  if (estado.armaConvocada) ficha = armarParaPrevia(ficha,{...ficha.recursos,...estado});
  let regras = calcular(ficha);
  const config = { ...acao.ataqueConfig, ...opcoes, ...(acao.rapidoPendente || {}) };
  if (acao.astralTresMP) config.armaMP = 'astral';
  const sombria = acao.acao === 'arma-sombria';
  const bar = regras.porClasse.barbaro;
  const lad = regras.porClasse.ladino;
  const efeitosMarc = estado.subclasses.efeitos;
  if(estadoDasSubclasses(ficha,turno).efeitos.formaSelvagem) throw Error('Use o ataque da Forma Selvagem enquanto estiver transformado.');
  const historico = [...ataquesDoTurno(turno),...(config.historico || [])];
  const atacar = !config.foraDeAtacar && idsDeAcaoQueAtacam.has(acao.acao);
  if (acao.extraPendenteMP?.tipo==='horda' &&
      (!nomeAlvo(config.nomeAlvo) || alvoIgual(acao.extraPendenteMP.alvo,config.nomeAlvo)))
    throw Error('Escolha outro alvo a até 1,5 m do alvo original e ao alcance da arma.');
  if (acao.extraPendenteMP?.tipo==='golpeDistante' &&
      (!nomeAlvo(config.nomeAlvo) || acao.linhas.some(l=>l.ataqueArma&&alvoIgual(l.alvo,config.nomeAlvo))))
    throw Error('O ataque adicional de Ataque Distante precisa ter um terceiro alvo.');
  const especial = armasDeSubclasse[acao.garrasPendente?'garras':config.armaEspecial];
  const forma = estado.furiaRodadas && bar?.subclasseId==='path-of-the-beast' ? efeitosMarc.formaBesta?.alvo:'';
  const espinhos = estado.furiaRodadas && bar?.subclasseId==='path-of-the-battlerager' && ficha.escolhasBarbaro.espinhos==='sim';
  const laminaPsi = lad?.subclasseId==='soulknife';
  const usaEspecial = !sombria && especial && (especial.besta && forma===(acao.garrasPendente?'garras':config.armaEspecial) ||
    especial===armasDeSubclasse.espinhos && espinhos && config.foraDeAtacar ||
    especial===armasDeSubclasse.laminaPsi && laminaPsi && atacar || especial===armasDeSubclasse.laminaPsiBonus && laminaPsi &&
      config.foraDeAtacar && historico.some(l=>l.armaEspecial==='laminaPsi'&&!l.turnoAlheio));
  if (especial && !usaEspecial) throw Error('A arma de subclasse não está disponível nesta ação.');
  if (usaEspecial) {
    const atributoArma = especial.finesse && regras.mods.des>regras.mods.for ? 'des' : 'for';
    regras = {...regras,arma:especial,atributoArma,bonusDano:regras.mods[atributoArma],combateGrandes:false,
      podeArmaSagrada:false,acerto:regras.prof+regras.mods[atributoArma]};
  }
  const especialId = usaEspecial ? (acao.garrasPendente?'garras':config.armaEspecial) : '';
  const cutelo = !sombria && !usaEspecial && !regras.arma.desarmado && estado.furiaRodadas &&
    bar?.subclasseId==='caminho-do-gigante' && efeitosMarc.armaElemental?.alvo===chaveArma(ficha);
  const armaSelvagem = !sombria && !usaEspecial && !regras.arma.desarmado && estado.furiaRodadas &&
    efeitosMarc.surtoSelvagem?.dado===4 && efeitosMarc.surtoSelvagem?.alvo===chaveArma(ficha);
  if (config.arremesso && !regras.arma.arremesso && !cutelo && !armaSelvagem) throw Error('Esta arma não pode ser arremessada.');
  const infoDisparo = disparosArcanos[config.disparo];
  const permiteDisparo = !sombria && arcoDaFicha(ficha) && !config.foraDeAtacar && idsDeAcaoQueAtacam.has(acao.acao);
  if (permiteDisparo && infoDisparo?.substitui && ficha.escolhasMarciais.disparos?.includes(config.disparo) &&
    ![...ataquesDoTurno(turno),...(config.historico || [])].some(l=>l.disparoUsado) &&
    reservas(ficha,config.turnoAnterior || turno,regras).disparo?.saldo>0) return resolverFlechaSemAtaque(regras,config,infoDisparo,rng);
  if (sombria) {
    const lamina = estado.efeitos.find(efeito => magias.find(magia => magia.id === efeito.id)?.original === 'Shadow Blade');
    if (!lamina) throw Error('A Lâmina Sombria deixou de estar ativa.');
    const nivel = lamina.reuso?.circulo || 2;
    const atributoArma = regras.mods.des > regras.mods.for ? 'des' : 'for';
    const bonusDano = regras.mods[atributoArma] + (regras.estilo === 'duelo' && ficha.usaArmaSozinha ? 2 : 0);
    regras = { ...regras, acerto:regras.mods[atributoArma] + regras.prof, atributoArma, bonusDano,
      combateGrandes:false, armaSagrada:false, arma:{finesse:true, dado:8, dados:Math.min(5, 2 + Math.floor((nivel-1)/2)), tipo:'psíquico'} };
  }
  if (regras.arma.finesse && config.usarForca && regras.atributoArma !== 'for') {
    const diferenca = regras.mods.for - regras.mods.des;
    regras = {...regras, atributoArma:'for', acerto:regras.acerto + diferenca, bonusDano:regras.bonusDano + diferenca};
  }
  const modeloDBA=efeitosMarc.armaduraArcana?.alvo;
  const usaArmaduraDBA=Boolean(config.armaDBA&&!sombria&&!usaEspecial&&modeloDBA&&regras.porClasse.artifice?.subclasseId==='armorer');
  if(usaArmaduraDBA){
    const guardiao=modeloDBA==='guardiao', atributoArma=regras.mods.int>=regras.mods[guardiao?'for':'des']?'int':guardiao?'for':'des';
    const infusao=Object.values(regras.infusoesAtivas).find(i=>i.alvo==='armaArcana')?.bonus||0;
    regras={...regras,arma:{dado:guardiao?8:6,tipo:guardiao?'trovejante':'elétrico',distancia:!guardiao},atributoArma,
      acerto:regras.prof+regras.mods[atributoArma]+infusao,bonusDano:regras.mods[atributoArma]+infusao,armaSagrada:false,podeArmaSagrada:false,combateGrandes:false};
  }
  const propulsao=Boolean(config.armaPropulsao&&(regras.infusoesAtivas.propulsaoArcana||regras.infusoesAtivas.replica_bracoPropulsao)&&
    !sombria&&!usaEspecial&&!usaArmaduraDBA);
  if(propulsao){
    const forca=regras.mods.for;
    regras={...regras,arma:{nome:'Manopla de Propulsão',dado:8,tipo:'de força',distancia:!!config.arremessoPropulsao},
      atributoArma:'for',acerto:forca+regras.prof,bonusDano:forca,armaMagicaDBA:true,armaSagrada:false,podeArmaSagrada:false,combateGrandes:false};
  }
  const armaEquipada=regras.arma;
  const armaMP=!usaEspecial&&!propulsao?prepararArmaMP(ficha,regras,efeitosMarc,config,sombria):null;
  if(armaMP) regras=armaMP.regras;
  const elemento = cutelo ? Object.keys(elementosGigante)[efeitosMarc.armaElemental.dado-1] : '';
  const ataque = { arma:!armaMP?.solar,
    armaId: sombria ? 'arma-sombria' : especialId || (armaMP?.desarmado ? 'desarmado' : chaveArma(ficha)),
    armaBase: regras.arma.base || ficha.arma,
    armaMagica: Boolean(regras.arma.magicaInventario || bonusArmaFicha(ficha)),
    corpo:!regras.arma.distancia && !config.arremesso,
    municao:Boolean(regras.arma.distancia), modFor:config.modFor, alvoGrande:config.alvoGrande,
    perto:config.perto, alvo:nomeAlvo(config.nomeAlvo), tipo:elemento || (armaSelvagem?'de força':regras.arma.tipo), zephyr:config.zephyr };
  if(ataque.alvo&&efeitosMarc[marcaCombate('encantoPessoal',ataque.alvo)]) throw Error('Você está enfeitiçado por esse alvo e não pode atacá-lo.');
  if (config.truque && !ataque.corpo) throw Error('Este truque precisa de uma arma corpo a corpo.');
  const ativos = regrasBuffAtivo(buffsDaFicha(ficha, turno), ficha, ataque);
  const tem = original => ativos.find(efeito => efeito.original === original);
  const ataqueComConjuracao = ativos.find(efeito => efeito.modelo.usaAtributo);
  const atributo = regras.porClasse[ataqueComConjuracao?.buff.origem]?.atributoMagia;
  const podeTrocar = Number.isInteger(atributo) && !config.usarForca &&
    (ataqueComConjuracao.original !== 'Shillelagh' || atributo > regras.mods[regras.atributoArma]);
  const troca = podeTrocar ? atributo - regras.mods[regras.atributoArma] : 0;
  const shillelagh = tem('Shillelagh');
  const formaGuardiao = buffsDaFicha(ficha, turno).find(efeito => efeito.original === 'Guardian of Nature')?.buff.escolha;
  const alvoAmedrontado = ataque.alvo && efeitosMarc[marcaDoAnjo(ataque.alvo)];
  const assassino = lad?.subclasseId==='assassino';
  const surpresa = assassino && config.alvoSurpreso;
  const descuidadoAgora = bar?.nivel>=2 && !config.emOutroTurno && config.descuidado &&
    !historico.some(l=>l.ataqueArma&&!l.turnoAlheio);
  const descuidado = !config.emOutroTurno && (descuidadoAgora || historico.some(l=>l.descuidadoAgora));
  const marcaArmeiro=ataque.alvo&&marcaCombate('proximoArmeiro',ataque.alvo);
  const sombraInv=!historico.some(l=>l.ataqueArma)&&ficha.recursos.subclasses.efeitos.umaComSombras&&!config.alvoEnxergaInvisivel;
  const vantagemDBA=sombraInv||efeitosMarc.corpoVazio&&!config.alvoEnxergaInvisivel||alvoIgual(efeitosMarc.alvoFalcao?.alvo,ataque.alvo)||alvoIgual(efeitosMarc.guardaEntropica?.alvo,ataque.alvo)||efeitosMarc[marcaArmeiro]||efeitosMarc.fugaNebulosa;
  const firme=efeitosMarc.miraFirme&&!config.emOutroTurno;
  const veu=efeitosMarc.veuNatureza&&!config.alvoEnxergaInvisivel;
  const escondido=alvoIgual(efeitosMarc.escondidoPatrulheiro?.alvo,ataque.alvo);
  const condicoesAlvo=condicoesDaCriatura(efeitosMarc,ataque.alvo);
  const situacaoAlvo=ataqueContraCriatura(condicoesAlvo,config.alcanceCondicaoAlvo,!config.alvoForaDeVista);
  const vantagem = firme||veu||escondido||situacaoAlvo.vantagem.length>0||vantagemDBA || (efeitosMarc.espirito && !config.emOutroTurno) || alvoIgual(efeitosMarc.votoInimizade?.alvo,ataque.alvo) ||
    alvoAmedrontado || (efeitosMarc.baluarteMortal && config.alvoExtraplanar) ||
    alvoIgual(efeitosMarc.finta?.alvo,ataque.alvo) || alvoIgual(efeitosMarc.miraVersatil?.alvo,ataque.alvo) ||
    alvoIgual(efeitosMarc.emboscadaBatedor?.alvo,ataque.alvo) || efeitosMarc.veuPsi || efeitosMarc.mantoSombras ||
    efeitosMarc.passoSombrio&&ataque.corpo&&!config.emOutroTurno ||
    assassino && config.alvoSemTurno || descuidado && ataque.corpo && regras.atributoArma==='for' ||
    tem('Zephyr Strike') || tem("Tenser's Transformation") ||
    (!podeTrocar && (formaGuardiao === 'Besta Primitiva' && regras.atributoArma === 'for' ||
      formaGuardiao === 'Grande Árvore' && regras.atributoArma === 'des'));
  const veEscuro=regras.porClasse.bruxo?.invocacoes.includes('vistaDiabo')||efeitosMarc.olharFantasmal;
  const medoVisivel=config.veFonteMedo&&Object.keys(efeitosMarc).some(id=>id.startsWith('medoPessoal:'));
  const alvoForaDeVista=alvoInvisivelAoPatrulheiro(regras,config);
  const escuro=config.alvoEscuro&&!veEscuro&&(regras.porClasse.patrulheiro?.nivel||0)<18;
  const desvantagem=escuro||medoVisivel||alvoForaDeVista||ficha.exaustao>=3||situacaoAlvo.desvantagem.length>0;
  const vantagemCB=config.pertoDuplicataCB&&ataque.corpo&&efeitosMarc.duplicidadeClerigo||efeitosMarc.contoFantasma?.lados;
  let modoComEfeitos=modoConformeCondicoes(config.modo,vantagem||vantagemCB,desvantagem);
  const custosRecebidos = [...(config.gastosAntesMP||[]),...(config.extraHistoricoMP||[]).flatMap(l=>l.gastosSubclasse||[])];
  const saldoKi = (reservas(ficha,config.turnoAnterior||turno,regras).ki?.saldo||0) -
    (config.turnoAnterior?gastosDeSubclasse(turno).filter(id=>id==='ki').length:0) - custosRecebidos.filter(id=>id==='ki').length;
  const sorteMonge = modoComEfeitos==='desvantagem' && config.sorteBebadoMP && saldoKi>=2 &&
    regras.porClasse.monge?.subclasseId==='mestre-bebado' && regras.porClasse.monge.nivel>=11;
  if(sorteMonge) modoComEfeitos='normal';
  const rapidoUsado = Boolean(config.rapido && !config.foraDeAtacar && !config.semRapido && !config.emOutroTurno &&
    idsDeAcaoQueAtacam.has(acao.acao) && regras.porClasse.guerreiro?.subclasseId==='samurai' && regras.nivelGuerreiro>=15 &&
    modoComEfeitos==='vantagem' && ![...ataquesDoTurno(turno),...(config.historico || [])].some(l=>l.rapidoUsado));
  let modo = rapidoUsado ? 'normal' : modoComEfeitos;
  const dado = lados => 1 + Math.floor(rng() * lados);
  const varios = (quantidade, lados) => Array.from({ length: quantidade }, () => dado(lados));
  const soma = valores => valores.reduce((t, v) => t + v, 0);
  const fixo = bonusFixoDeArma(ativos);
  const afiar = !sombria&&!armaMP&&!usaEspecial&&efeitosMarc.afiarKensei?.alvo===chaveArma(ficha) ? efeitosMarc.afiarKensei.dado:0;
  const bonus = regras.acerto + (!sombria && regras.podeArmaSagrada && estado.armaSagrada ? regras.bonusSagrada : 0) + fixo + troca + afiar;
  const flecha = tem('Lightning Arrow');
  const furia = estado.furiaRodadas && !regras.defesa.armaduraPesada &&
    (ataque.corpo || bar?.subclasseId==='caminho-do-gigante' && config.arremesso) &&
    regras.atributoArma === 'for' && !podeTrocar ? regras.danoFuria : 0;
  const odio = ataque.corpo && ficha.pv>0 ? regras.odio : 0;
  const ajusteSecundaria = config.segundaArma && !regras.estilosAtivos.has('duasArmas') ?
    -Math.max(0,regras.mods[regras.atributoArma]+troca) : 0;
  const estiloArremesso = config.arremesso && regras.estilosAtivos.has('arremessoEstilo') ? 2 : 0;
  const encerrouCancao=Boolean(efeitosMarc.cancaoLamina&&regras.arma.duasMaos);
  const vitoria=!encerrouCancao&&estado.subclasses.efeitos.cancaoLamina&&regras.porClasse.mago?.subclasseId==='bladesinging'&&
    regras.porClasse.mago.nivel>=14&&!regras.arma.distancia&&!regras.arma.desarmado?Math.max(1,regras.mods.int):0;
  const bonusDano = flecha ? 0 : regras.bonusDano + fixo + troca + furia + odio + ajusteSecundaria + estiloArremesso + afiar + vitoria;
  let rolados = varios(modo === 'normal' ? 1 : 2, 20);
  let natural = modo === 'vantagem' ? Math.max(...rolados) : Math.min(...rolados);
  const bencao = sobBencao(estado, config) ? dado(4) : 0;
  const reforco = efeitosMarc.reforcoSelvagem ? dado(3) : 0;
  const maldicaoDBA=alvoIgual(efeitosMarc.maldicaoLamina?.alvo,ataque.alvo);
  const limiarCritico = maldicaoDBA?Math.min(19,regras.criticoArma):armaMP?.solar ? 20 : ataque.corpo && efeitosMarc.conquistadorInvencivel ?
    Math.min(19,regras.criticoArma) : regras.criticoArma;
  const gastosSubclasse = sorteMonge?gastarKi(2):[];
  const efeitosDeClasse = [];
  if(firme) consumirMiraFirme(efeitosMarc,efeitosDeClasse);
  if(encerrouCancao){
    efeitosDeClasse.push({id:'cancaoLamina',encerrar:true});
  }
  const antes = config.turnoAnterior || turno;
  const res = reservas(ficha,antes,regras);
  const cd = saldoCanal(regras,antes) - (config.turnoAnterior ?
    ataquesDoTurno(turno).reduce((s,l)=>s+Number(l.canalAtaque||0),0) : 0);
  const recursosNaJogada = id => res[id]?.saldo - (config.turnoAnterior ?
    gastosDeSubclasse(turno).filter(usado=>usado===id).length : 0);
  const ousadiaDBA=efeitosMarc.elixirOusadia?dado(4):0;
  let total = natural + bonus + bencao + reforco + ousadiaDBA;
  const favorecido=regras.porClasse.patrulheiro?.nivel===20&&!config.emOutroTurno&&!efeitosMarc.matadorFavorecidoTurno&&regras.mods.sab>0?regras.mods.sab:0;
  const focarAcerto=favorecido&&config.matadorFavorecido==='ataque'&&alvoDeMatador(ficha,efeitosMarc,ataque.alvo,config)&&natural>1&&natural<limiarCritico&&total<config.ca&&total+favorecido>=config.ca;
  if(focarAcerto){total+=favorecido;efeitosDeClasse.push(efeitoMarcial('matadorFavorecidoTurno'));}
  const errouInicial = natural===1 || natural<limiarCritico && total<config.ca;
  const precisaoMonge = errouInicial && config.precisaoKenseiMP && !armaMP && armaDeMonge(regras.arma,ficha) &&
    regras.porClasse.monge?.subclasseId==='kensei' && regras.porClasse.monge.nivel>=17 &&
    !config.emOutroTurno&&!historico.some(l=>l.precisaoKenseiMP);
  if(precisaoMonge){
    rolados=varios(modo==='normal'?1:2,20);
    natural=modo==='vantagem'?Math.max(...rolados):Math.min(...rolados);
    total=natural+bonus+(bencao?dado(4):0)+(reforco?dado(3):0);
  }
  const tentouDuelista = errouInicial && config.duelista && recursosNaJogada('mestreDuelista')>0;
  if (tentouDuelista) {
    gastosSubclasse.push('mestreDuelista');
    modo='vantagem';
    rolados=varios(2,20);
    natural=Math.max(...rolados);
    total=natural+bonus+(bencao?dado(4):0)+(reforco?dado(3):0);
  }
  let critico = natural >= limiarCritico;
  const dadoPsi = especial?.psi && usaEspecial && lad?.nivel>=9 && config.teleguiado && natural!==1 &&
    !critico && total<config.ca && recursosNaJogada('psiLadino')>0 ? dado(res.psiLadino.dado):0;
  if (dadoPsi && total+dadoPsi>=config.ca) {
    total += dadoPsi;
    gastosSubclasse.push('psiLadino');
  }
  const c=regras.porClasse.clerigo,b=regras.porClasse.bardo;
  let dadoVinculoCB=0;
  if(config.vinculoPertoCB&&efeitosMarc.vinculoCoragem?.lados&&!efeitosMarc.dadoVinculoTurno){
    dadoVinculoCB=d(4,rng);
    total+=dadoVinculoCB;
    efeitosDeClasse.push(efeitoCB('dadoVinculoTurno'));
  }
  const guiadoCB = Boolean(config.guiado&&(regras.porClasse.paladino?.subclasseId==='juramento-da-conquista'||c?.subclasseId==='guerra'&&c.nivel>=2) &&
    cd>0 && !critico && natural!==1 && total<config.ca && total+10>=config.ca);
  let canalAtaque=Number(guiadoCB);
  if (guiadoCB) total += 10;
  const recursoPrecisao = ['superioridade','tecnicaSuperior'].find(id=>res[id]?.saldo>
    (config.turnoAnterior ? gastosDeSubclasse(turno).filter(usado=>usado===id).length : 0));
  const precisao = !config.riposta && !alvoIgual(efeitosMarc.finta?.alvo,ataque.alvo) &&
    config.manobra==='precisao' && manobrasConhecidas(ficha).includes('precisao') && recursoPrecisao &&
    !critico && natural!==1 && total<config.ca && total+res[recursoPrecisao].dado>=config.ca ? dado(res[recursoPrecisao].dado) : 0;
  if (precisao) { total += precisao; gastosSubclasse.push(recursoPrecisao); }
  const miraKi=!critico&&natural!==1&&total<config.ca?miraFocadaTasha(ficha,config.miraFocada,saldoKi,gastosSubclasse):0;
  total+=miraKi*2;
  const acertouAntesDaLenda = critico || (natural !== 1 && total >= config.ca);
  const lendaUsada = Boolean(!acertouAntesDaLenda && config.lenda && !config.emOutroTurno && efeitosMarc.lendaViva &&
    ![...ataquesDoTurno(turno),...(config.historico || [])].some(l=>l.lendaUsada));
  const acerto = acertouAntesDaLenda || lendaUsada;
  if (acerto && (surpresa||situacaoAlvo.critico)) critico = true;
  if (flecha) ataque.tipo = 'elétrico';
  const lados = flecha || shillelagh ? 8 : regras.arma.dado;
  const quantidadeDados = flecha ? 4 + Math.max(0,flecha.buff.circulo - 3) : regras.arma.dados || 1;
  const dados = (acerto || flecha) && lados ? varios((critico ? 2 : 1) * quantidadeDados, lados) : [];
  const danoArma = ataque.corpo && regras.combateGrandes ? dados.map(valor => valor <= 2 ? dado(lados) : valor) : dados;
  const radiante = ataque.corpo && !regras.arma.desarmado && acerto && regras.ataqueRadiante ? varios(critico ? 2 : 1, 8) : [];
  const { extras, mudancas, notas } = danoDosBuffs(ativos, { ...ataque, acerto, critico }, rng);
  if (acerto && !flecha) {
    for (const adicional of regras.arma.adicionais || []) {
      const rolados = varios(adicional.dados * (critico ? 2 : 1), adicional.dado);
      const dados = ataque.corpo && regras.combateGrandes ?
        rolados.map(valor => valor <= 2 ? dado(adicional.dado) : valor) : rolados;
      extras.push({ nome: regras.arma.nome, tipo: adicional.tipo, dados, dado: adicional.dado, valor: soma(dados) + adicional.fixo });
    }
  }
  if(miraKi) notas.push('Mira Focada +'+miraKi*2);
  if(config.alvoNaoVisivelTasha&&!alvoForaDeVista) notas.push(regras.porClasse.patrulheiro?.nivel>=18?'Sentidos Selvagens':'Luta às Cegas');
  if(firme) notas.push('Mira Firme');
  if(escondido) notas.push('Desaparecer');
  notas.push(...situacaoAlvo.vantagem,...situacaoAlvo.desvantagem);
  if(veu) notas.push('Véu da Natureza');
  if(encerrouCancao) notas.push('Canção da Lâmina encerrou pelo ataque com duas mãos.');
  if(dadoVinculoCB) notas.push('Vínculo Encorajador +'+dadoVinculoCB);
  const marcial = complementarAtaqueMarcial({ficha,regras,config,ataque,turno,estado,acerto,critico,total,extras,notas,
    gastos:gastosSubclasse,efeitos:efeitosDeClasse,disparoDisponivel:permiteDisparo,rng});
  if (alvoIgual(efeitosMarc.finta?.alvo,ataque.alvo)) efeitosDeClasse.push({id:'finta',encerrar:true});
  const combatePerspicaz = lad?.subclasseId==='inquiridor' && alvoIgual(efeitosMarc.combatePerspicaz?.alvo,ataque.alvo);
  const furtivoSolo = lad?.subclasseId==='espadachim' && config.espadachimSolo;
  const furtivoUsado = Boolean(acerto && config.furtivo && regras.furtivoDados && (regras.arma.finesse || regras.arma.distancia) &&
    (modo === 'vantagem' || modo !== 'desvantagem' && (config.aliadoFurtivo || combatePerspicaz || furtivoSolo)) &&
    !historico.some(linha => linha.furtivoUsado && Boolean(linha.turnoAlheio)===Boolean(config.emOutroTurno) &&
      (!config.ataqueSubito || !linha.alvo || !ataque.alvo || alvoIgual(linha.alvo,ataque.alvo))));
  if (furtivoUsado) {
    const adicional = combatePerspicaz && lad.nivel>=17 ? 3 : 0;
    const dados = varios((regras.furtivoDados+adicional) * (critico ? 2 : 1),6);
    extras.push({nome:adicional?'Ataque Furtivo · Olho para Fraquezas':'Ataque Furtivo', tipo:ataque.tipo, dados, dado:6, valor:soma(dados)});
  }
  const extraBr = (nome,tipo,q,lados,fixo=0) => {
    const dados = varios(q,lados);
    extras.push({nome,tipo,dados,dado:lados,valor:soma(dados)+fixo});
  };
  const noMeuTurno=!config.emOutroTurno;
  const nomeAlvoGrave=ataque.alvo&&marcaCB('caminhoSepulturaCB',ataque.alvo);
  const marcouGrave=acerto&&efeitosMarc[nomeAlvoGrave];
  const golpesTasha=temOpcional(ficha,'golpesAbencoados');
  const tipoDivino=!golpesTasha&&golpeDivinoCB(c,ataque.tipo,config.elementoDivinoCB);
  const multiCritico=critico?2:1;
  const bruxoDBA=regras.porClasse.bruxo;
  if(ousadiaDBA) notas.push('Elixir de Ousadia +'+ousadiaDBA);
  if(focarAcerto) notas.push('Matador de Inimigos +'+favorecido+' para acertar');
  const marcaTasha=acerto&&modificarAcertoPatrulheiro({regras,opcoes:config,efeitos:efeitosMarc,furia:estado.furiaRodadas,alvo:ataque.alvo,
    causouDano:ajustarDefesa(soma(danoArma)+bonusDano,config.defesas?.[ataque.tipo])>0,saldo:recursosNaJogada('inimigoMarcadoTasha'),
    emOutroTurno:!noMeuTurno,critico,rng});
  if(marcaTasha){
    efeitosDeClasse.push(...marcaTasha.alteracoes);
    if(marcaTasha.marcar){
      gastosSubclasse.push('inimigoMarcadoTasha');
      notas.push('Inimigo Favorecido · '+ataque.alvo+' marcado por até 1 minuto');
    }
    if(marcaTasha.rolados.length) extras.push({nome:'Inimigo Favorecido',tipo:ataque.tipo,dado:marcaTasha.lados,
      dados:marcaTasha.rolados,valor:soma(marcaTasha.rolados)});
  }
  if(acerto&&favorecido&&config.matadorFavorecido==='dano'&&alvoDeMatador(ficha,efeitosMarc,ataque.alvo,config)){
    extraBr('Matador de Inimigos',ataque.tipo,0,0,favorecido);
    efeitosDeClasse.push(efeitoMarcial('matadorFavorecidoTurno'));
  }
  if(alvoIgual(efeitosMarc.alvoFalcao?.alvo,ataque.alvo)) efeitosDeClasse.push({id:'alvoFalcao',encerrar:true});
  if(alvoIgual(efeitosMarc.guardaEntropica?.alvo,ataque.alvo)) efeitosDeClasse.push({id:'guardaEntropica',encerrar:true});
  if(efeitosMarc[marcaArmeiro]){
    efeitosDeClasse.push({id:marcaArmeiro,encerrar:true});
    if(acerto) extraBr('Armadura Aperfeiçoada','elétrico',multiCritico,6);
  }
  let custoGolpeMistico='';
  if(acerto&&config.golpeMisticoInv&&regras.armaPactuada&&!config.segundaArma&&!usaEspecial&&!armaMP&&!usaArmaduraDBA&&!sombria&&
    bruxoDBA?.invocacoes.includes('golpeMistico')&&!efeitosMarc.golpeMisticoTurno&&!historico.some(l=>l.custoGolpeMistico)){
    const anterior=config.turnoAnterior||turno;
    const disponivel=espacosDePacto(ficha,regras,1,anterior).at(-1);
    const maximo=bruxoDBA.progressao.slots.at(-1)||0;
    const gastosNestaAcao=config.turnoAnterior?acao.linhas.filter(l=>l.custoGolpeMistico===disponivel).length:0;
    const jaGastos=(regras.somentePacto?ficha.gastos[bruxoDBA.maxCirculo-1]||0:ficha.pactoGasto)+
      gastosDoTurno(anterior).filter(k=>k===disponivel).length+gastosNestaAcao;
    if(disponivel&&jaGastos<maximo){
      custoGolpeMistico=disponivel;
      const nivel=Number(disponivel.replace('pacto:',''));
      extraBr('Golpe Místico','de força',(1+nivel)*multiCritico,8);
      efeitosDeClasse.push(efeitoMarcial('golpeMisticoTurno'));
      if(config.derrubaMistico) notas.push('Golpe Místico · Alvo derrubado.');
    }
  }
  if(acerto&&regras.armaPactuada&&!usaEspecial&&!armaMP&&!usaArmaduraDBA&&!sombria&&bruxoDBA?.invocacoes.includes('bebeVida'))
    extraBr('Bebedor de Vida','necrótico',0,0,Math.max(1,regras.mods.car));
  if(acerto&&maldicaoDBA) extraBr('Maldição da Lâmina Maldita',ataque.tipo,0,0,regras.prof);
  if(acerto&&ataque.arma&&ataque.corpo&&efeitosMarc.entidadeEsporos&&!regras.arma.desarmado)
    extraBr('Entidade Simbiótica','necrótico',multiCritico,6);
  if(acerto&&bruxoDBA?.subclasseId==='the-genie'&&noMeuTurno&&!efeitosMarc.iraGenioTurno&&config.semIraDBA!==true){
    const tipo={dao:'contundente',djinni:'trovejante',efreeti:'de fogo',marid:'frio'}[genioDBA(ficha)];
    extraBr('Ira do Gênio',tipo,0,0,regras.prof);
    efeitosDeClasse.push({id:'iraGenioTurno',rodadas:1});
  }
  if(acerto&&usaArmaduraDBA){
    if(modeloDBA==='guardiao'){
      if(ataque.alvo) efeitosDeClasse.push({id:marcaCombate('manoplasGuardiao',ataque.alvo),alvo:ataque.alvo,rodadas:1});
      notas.push('Manoplas Trovejantes · Desvantagem para atacar outras criaturas até seu próximo turno.');
    }
    else {
      if(noMeuTurno&&!efeitosMarc.raioInfiltradorTurno){extraBr('Lançador Elétrico','elétrico',multiCritico,6);efeitosDeClasse.push({id:'raioInfiltradorTurno',rodadas:1});}
      if(regras.porClasse.artifice.nivel>=15&&ataque.alvo) for(const marca of ['luzArmeiro','proximoArmeiro'])
        efeitosDeClasse.push({id:marcaCombate(marca,ataque.alvo),alvo:ataque.alvo,rodadas:1});
    }
  }
  if(acerto&&ataque.arma&&golpesTasha&&config.golpesAbencoados&&!efeitosMarc.golpesAbencoados&&
    ajustarDefesa(soma(danoArma)+bonusDano,config.defesas?.[ataque.tipo])>0){
    extraBr('Golpes Abençoados','radiante',1,8);
    efeitosDeClasse.push({id:'golpesAbencoados',rodadas:1});
  }
  let toqueMorteCB=false;
  if(acerto&&ataque.arma&&noMeuTurno&&tipoDivino&&config.golpeDivinoCB&&!efeitosMarc.golpeDivinoCB){
    extraBr('Golpe Divino',tipoDivino,(c.nivel>=14?2:1)*multiCritico,8);
    efeitosDeClasse.push(efeitoCB('golpeDivinoCB'));
    if(ataque.alvo&&c.subclasseId==='order-domain'&&c.nivel>=17) efeitosDeClasse.push(efeitoCB('iraOrdem',ataque.alvo));
  }
  if(acerto&&ataque.corpo&&c?.subclasseId==='dominio-da-morte'&&c.nivel>=2&&config.toqueMorteCB&&cd>canalAtaque){
    toqueMorteCB=true;
    canalAtaque++;
    extraBr('Toque da Morte','necrótico',0,0,5+2*c.nivel);
  }
  if(acerto&&ataque.arma&&noMeuTurno&&b?.subclasseId==='colegio-dos-sussurros'&&config.laminasPsiquicasCB&&
      !efeitosMarc.laminasPsiquicasTurno&&recursosNaJogada('inspiracaoBardo')>0){
    extraBr('Lâminas Psíquicas','psíquico',(b.nivel>=15?8:b.nivel>=10?5:b.nivel>=5?3:2)*multiCritico,6);
    gastosSubclasse.push('inspiracaoBardo');
    efeitosDeClasse.push(efeitoCB('laminasPsiquicasTurno'));
  }
  let danoFloreio=0;
  if(acerto&&ataque.arma&&atacar&&noMeuTurno&&b?.subclasseId==='colegio-das-espadas'&&
      ['defensivo','cortante','movel'].includes(config.floreioCB)&&!efeitosMarc.floreioTurno){
    const gratuito=b.nivel>=14&&config.floreioMestreCB!==false;
    if(gratuito||recursosNaJogada('inspiracaoBardo')>0){
      const lados=gratuito?6:ladosInspiracao(b), ns=varios(multiCritico,lados);
      const floreio=config.floreioCB;
      extras.push({nome:'Floreio '+{defensivo:'Defensivo',cortante:'Cortante',movel:'Móvel'}[floreio],tipo:ataque.tipo,dados:ns,dado:lados,valor:soma(ns)});
      if(!gratuito) gastosSubclasse.push('inspiracaoBardo');
      efeitosDeClasse.push(efeitoCB('floreioTurno'));
      if(floreio==='defensivo') efeitosDeClasse.push(efeitoCB('floreioCA','',ns[0]));
      const outro=nomeAlvo(config.alvoFloreioCB);
      if(floreio==='cortante'&&outro&&!alvoIgual(outro,ataque.alvo)){
        danoFloreio=ajustarDefesa(ns[0],config.defesaFloreioCB);
        notas.push(outro+' · '+danoFloreio+' '+ataque.tipo+' de Floreio Cortante');
      }
      if(floreio==='movel'){
        efeitosDeClasse.push(efeitoCB('floreioMovelCB',ataque.alvo,ns[0]));
        notas.push('Pode empurrar até '+(1.5+0.3*ns[0]).toFixed(1).replace('.',',')+' m e usar sua reação para se aproximar.');
      }
    }
  }
  if(acerto&&efeitosMarc.contoFantasma?.lados&&b){
    extraBr('Conto do Fantasma','necrótico',multiCritico,ladosInspiracao(b));
    efeitosDeClasse.push({id:'contoFantasma',encerrar:true});
  }
  if(marcouGrave){efeitosDeClasse.push({id:nomeAlvoGrave,encerrar:true}); notas.push('Caminho para a Sepultura');}
  const furiaDivina = acerto && estado.furiaRodadas && bar?.subclasseId==='fanatico' && !regras.arma.desarmado &&
    !config.emOutroTurno && !historico.some(l=>l.furiaDivina);
  if (furiaDivina) extraBr('Fúria Divina',ficha.escolhasBarbaro.divina,critico?2:1,6,Math.floor(bar.nivel/2));
  if (acerto && elemento) extraBr('Cutelo Elemental',elemento,(critico?2:1)*(bar.nivel>=14?2:1),6);
  if (acerto && ataque.alvo && estado.furiaRodadas && bar?.subclasseId==='guardiao-ancestral' && !config.emOutroTurno &&
      !historico.some(l=>l.acerto&&l.ataqueArma&&!l.turnoAlheio))
    efeitosDeClasse.push({id:'protetoresAncestrais',alvo:ataque.alvo,rodadas:1});
  if (acerto && ataque.alvo && lad?.subclasseId==='batedor' && lad.nivel>=13 && config.primeiraRodadaBr &&
      !config.emOutroTurno && !historico.some(l=>l.acerto&&l.ataqueArma&&!l.turnoAlheio))
    efeitosDeClasse.push({id:'emboscadaBatedor',alvo:ataque.alvo,rodadas:1});
  if (acerto && especial?.besta && usaEspecial && config.infecciosa && bar.nivel>=10 && recursosNaJogada('furiaInfecciosa')>0) {
    gastosSubclasse.push('furiaInfecciosa');
    const teste = testeDeHabilidade('Sabedoria',inteiro(config.modResistMarcial,-20,30,0),8+regras.prof+regras.mods.con,config.modoResistMarcial,rng);
    notas.push('Fúria Infecciosa · '+teste.detalhe+(teste.resistiu?' · Resistiu':config.infecciosa==='reacao'?
      ' · O alvo usa a própria reação para atacar corpo a corpo outra criatura escolhida.':' · Falhou'));
    if (!teste.resistiu && config.infecciosa!=='reacao') extraBr('Fúria Infecciosa','psíquico',2,12);
  }
  const armasTruques = { 'Booming Blade':'trovejante', 'Green-Flame Blade':'de fogo' };
  const dadosTruque = [5,11,17].filter(nivel => regras.nivelTotal >= nivel).length;
  if (acerto && config.truque && dadosTruque) {
    const impacto = varios(dadosTruque * (critico ? 2 : 1), 8);
    extras.push({ nome:config.nomeTruque, tipo:armasTruques[config.truque], dados:impacto, dado:8, valor:soma(impacto) });
  }
  const mp=efeitosAtaqueMP({ficha,regras,estado,config,acao,historico,atacar,ataque,acerto,critico,especial:armaMP,
    saldoKi,extras,notas,gastos:gastosSubclasse,efeitos:efeitosDeClasse,rng,linhasDaAcao:acao.linhas.length,armaEquipada});
  if(mp.converteForca) {
    ataque.tipo='de força';
    extras.forEach(extra=>{ extra.tipo='de força'; });
  }
  if(acerto&&noMeuTurno&&config.toqueDBA!==false&&bruxoDBA?.subclasseId==='patrono-morto-vivo'&&bruxoDBA.nivel>=6&&!efeitosMarc.toqueTumuloTurno){
    const original=ataque.tipo;
    ataque.tipo='necrótico';
    for(const extra of extras) if(extra.tipo===original) extra.tipo='necrótico';
    if(efeitosMarc.formaPavor&&lados>0) extraBr('Toque do Túmulo','necrótico',multiCritico,lados);
    efeitosDeClasse.push({id:'toqueTumuloTurno',rodadas:1});
  }
  const ajusteArma = dados.some((valor, i) => valor !== danoArma[i]) ? ' → [' + danoArma.join(', ') + ']' : '';
  const grupos = new Map([[ataque.tipo, acerto ? Math.max(0, soma(danoArma) + bonusDano) : flecha ? Math.floor(soma(danoArma)/2) : 0]]);
  if (radiante.length) {
    const tipo=mp.converteForca?'de força':'radiante';
    grupos.set(tipo,(grupos.get(tipo)||0)+soma(radiante));
  }
  for (const extra of extras) {
    const valor = (grupos.get(extra.tipo) || 0) + extra.valor;
    grupos.set(extra.tipo, Math.max(extra.valor < 0 ? 1 : 0, valor));
  }
  let multiplicador = 1;
  if (acerto && surpresa && lad.nivel>=17) {
    const teste = testeDeHabilidade('Constituição',inteiro(config.modResistMarcial,-20,30,0),8+regras.prof+regras.mods.des,config.modoResistMarcial,rng);
    notas.push('Golpe Mortal · '+teste.detalhe+(teste.resistiu?' · Resistiu':' · Dano do ataque dobrado'));
    if (!teste.resistiu) multiplicador=2;
  }
  if(acerto&&c?.subclasseId==='tempestade'&&c.nivel>=2&&config.iraDestrutivaCB&&cd>canalAtaque&&
      extras.some(x=>x.dados.length&&['elétrico','trovejante'].includes(x.tipo))){
    canalAtaque++;
    for(const x of extras.filter(x=>x.dados.length&&['elétrico','trovejante'].includes(x.tipo))){
      grupos.set(x.tipo,grupos.get(x.tipo)+x.dados.length*x.dado-soma(x.dados));
      x.valor+=x.dados.length*x.dado-soma(x.dados);
      x.dados=x.dados.map(()=>x.dado);
    }
    notas.push('Ira Destrutiva');
  }
  if(acerto&&c?.subclasseId==='tempestade'&&c.nivel>=6&&config.empurrarTempestadeCB&&grupos.get('elétrico')>0)
    notas.push('Golpe Trovejante · Pode empurrar até 3 m.');
  const valor = [...grupos].reduce((totalDano, [tipo, bruto]) => {
    const defesa=config.defesas?.[tipo];
    const normaliza=tipo==='necrótico'&&toqueMorteCB&&c.nivel>=6&&defesa==='resistente';
    const danoIgnorado=normaliza?5+2*c.nivel:0;
    return totalDano+(ajustarDefesa(Math.max(0,bruto-danoIgnorado)*multiplicador,defesa)+danoIgnorado)*
      (marcouGrave&&defesa!=='vulneravel'?2:1);
  },(marcial.danoOutrosAlvos||0)+danoFloreio);
  const curaProjecaoDBA=acerto&&efeitosMarc.projecaoEspirito&&efeitosMarc.formaPavor&&!efeitosMarc.projecaoCurou?
    Math.floor(ajustarDefesa((grupos.get('necrótico')||0)*multiplicador,config.defesas?.['necrótico'])/2):0;
  if(curaProjecaoDBA) efeitosDeClasse.push({id:'projecaoCurou',rodadas:1});
  const nomeExtra = {horda:'Destruidor de Hordas',rajadaObscura:'Rajada do Perseguidor',golpeDistante:'Ataque Distante'};
  const nome = (acao.rapidoPendente ? 'Ataque adicional do Samurai' : acao.garrasPendente ? 'Garras · Ataque adicional' :
    acao.extraPendenteMP ? nomeExtra[acao.extraPendenteMP.tipo] :
      (usaEspecial ? especial.nome : armaMP ? regras.arma.nome : config.nomeTruque ||
        (regras.arma.adicionais ? regras.arma.nome : 'Ataque ' + (acao.linhas.length + 1)))) +
    (ataque.alvo ? ' · ' + ataque.alvo : '');
  const textoExtras = extras.map(extra => extra.nome + ' ' + sinal(extra.valor) + ' ' + extra.tipo +
    (extra.dados.length?' (' + extra.dados.length + 'd' + extra.dado + ' [' + extra.dados.join(', ') + '])':''));
  if (fixo && acerto) textoExtras.push(ativos.find(item => item.modelo.fixo || item.modelo.escala === 'elemental').magia.nome + ' ' + sinal(fixo));
  if (furia && acerto) textoExtras.push('Fúria ' + sinal(furia));
  if (vitoria && acerto) textoExtras.push('Canção da Vitória ' + sinal(vitoria));
  if(afiar&&acerto) textoExtras.push('Afiar a Lâmina '+sinal(afiar));
  if(precisaoMonge) notas.push('Precisão Infalível · Ataque rerrolado.');
  if(sorteMonge) notas.push('Sorte do Bêbado · Desvantagem cancelada por 2 ki.');
  if(mp.extraMP) notas.push(nomeExtra[mp.extraMP]+' · Ataque adicional disponível.');
  if (odio && acerto) textoExtras.push('Aura de Ódio ' + sinal(odio));
  if (precisao) notas.push('Ataque de Precisão +'+precisao);
  if (guiadoCB) notas.push('Ataque Guiado +10');
  if (critico && natural<20) notas.push('Crítico com '+natural);
  if (tentouDuelista) notas.push('Mestre Duelista · Nova jogada com vantagem.');
  if (dadoPsi) notas.push('Golpes Teleguiados · ['+dadoPsi+']'+(gastosSubclasse.includes('psiLadino')?' aplicados':' · O ataque ainda errou, dado conservado'));
  if (reforco) notas.push('Reforço Mágico · d3 ['+reforco+']');
  if (descuidadoAgora) notas.push('Ataque Descuidado · Ataques contra você têm vantagem até seu próximo turno.');
  if (lad?.subclasseId==='espadachim' && ataque.corpo && !config.emOutroTurno)
    notas.push('Passos Elegantes · Este alvo não faz ataques de oportunidade contra você neste turno.');
  const garrasExtra = especialId==='garras' && atacar && !config.semRapido && !config.emOutroTurno &&
    !historico.some(l=>l.garrasExtra);
  const vidaAtual = especialId==='mordida' && acerto && valor>0 && !config.emOutroTurno ?
    resolverVida(ficha,config.turnoAnterior?{...turno,recebidos:config.turnoAnterior.recebidos}:turno,regras,
      (config.turnoAnterior || turno).recebidos || []).pv : Infinity;
  const curaMordida = vidaAtual*2<ficha.pvMax && !historico.some(l=>l.curaMordida) ? regras.prof : 0;
  if (curaMordida) notas.push('Mordida · Recupera '+curaMordida+' PV.');
  const tempEspinhos = descuidadoAgora && estado.furiaRodadas && bar?.subclasseId==='path-of-the-battlerager' && bar.nivel>=6 ?
    Math.max(1,regras.mods.con):0;
  if (tempEspinhos) efeitosDeClasse.push({id:'espinhosTemp',rodadas:10,dado:tempEspinhos});
  if (lendaUsada) notas.push('Lenda Viva · Erro convertido em acerto.');
  if (rapidoUsado) notas.push('Ataque Rápido · Sem vantagem nesta jogada, com mais um ataque contra o mesmo alvo.');
  const detalhe = 'd20 [' + rolados.join(', ') + '] ' + sinal(bonus) + (bencao ? ' + ' + bencao + ' da Bênção' : '') +
    (acerto || flecha ? ' · ' + (flecha ? flecha.magia.nome + (acerto ? '' : ' · metade no erro') : 'Dano') +
      ' [' + dados.join(', ') + ']' + ajusteArma + (bonusDano ? ' ' + sinal(bonusDano) : '') : '') +
    (radiante.length ? ' · Ataques Radiantes [' + radiante.join(', ') + ']' : '') +
    (textoExtras.length || notas.length ? ' · ' + [...textoExtras,...notas].join(' · ') : '');
  return { nome, total, acerto, critico, dano:true, corpoACorpo:ataque.corpo && !regras.arma.desarmado,ataqueCorporal:ataque.corpo,
    tipo:grupos.size === 1 ? ataque.tipo : '',
    valor, detalhe, mudancas, extras, furtivoUsado, gastosSubclasse, efeitosDeClasse,custoGolpeMistico,canalAtaque:canalAtaque>1?canalAtaque:!!canalAtaque,toqueMorteCB,
    caminhoSepulturaCB:Boolean(marcouGrave), ...(marcaTasha?.marcar?{focoCB:true}:{}),
    ataqueArma:!armaMP?.solar,armaMonge:!!(!armaMP?.solar&&regras.porClasse.monge&&armaDeMonge(regras.arma,ficha)),
    raioSolar:!!armaMP?.solar,precisaoKenseiMP:precisaoMonge,extraMP:mp.extraMP,...mp.marcadores,
    armaEspecial:especialId,garrasExtra,furiaDivina,curaMordida,descuidadoAgora,pvTemp:tempEspinhos,
    ...(curaMordida||curaProjecaoDBA?{curaExtra:(curaMordida||0)+curaProjecaoDBA}:{}),
    alvo:ataque.alvo,flecha:!sombria && arcoDaFicha(ficha),turnoAlheio:Boolean(config.emOutroTurno),lendaUsada, ...marcial,
    ...(rapidoUsado ? {rapidoUsado,rapidoPendente:{nomeAlvo:ataque.alvo,ca:config.ca,modo:config.modo,rapido:false}} : {}) };
}

export function adicionarAtaqueDaAcao(ficha,turno,opcoes={},rng=Math.random) {
  const acao = opcoes.noSurto ? turno.acaoSurto : turno;
  const linha = rolarProximoAtaque(ficha,turno,opcoes,rng);
  acao.linhas.push(linha);
  delete acao.extraPendenteMP;
  if(linha.extraMP){
    acao.totalAtaques++;
    acao.extraPendenteMP={tipo:linha.extraMP,alvo:linha.alvo};
  }
  if (acao.garrasPendente) acao.garrasPendente = false;
  if (linha.garrasExtra) {
    acao.totalAtaques++;
    acao.garrasPendente = true;
  }
  delete acao.rapidoPendente;
  if (linha.rapidoUsado) {
    acao.totalAtaques++;
    acao.rapidoPendente = linha.rapidoPendente;
  }
  return linha;
}

export function cederAtaqueDaAcao(ficha,turno,opcoes = {}) {
  let previa = turno || {linhas:[],gasto:0,cura:false};
  if (!previa.acao) previa = {...previa,...rolarTurno(ficha,{...opcoes,acao:'arma',turno:previa,iniciarSemAtaque:true}),
    bonusAntesDaAcao:Boolean(previa.bonus),reacaoAntesDaAcao:Boolean(previa.reacao),velocidadeAntesDaAcao:Boolean(previa.velocidade)};
  const acao = previa.acaoSurto || previa;
  if (!idsDeAcaoQueAtacam.has(acao.acao) || acao.linhas.length>=acao.totalAtaques || acao.rapidoPendente) {
    throw Error('É preciso ter um ataque da ação Atacar por fazer.');
  }
  acao.linhas.push({nome:'Ataque cedido ao aliado',estado:'Ataque do Comandante',valor:0,detalhe:'O ataque do aliado usa a reação dele.'});
  return previa;
}

export function rolarTurno(ficha, opcoes, rng = Math.random) {
  exigirAcao(ficha,opcoes.turno);
  const regras = calcular(ficha);
  const anterior = opcoes.turno;
  if (anterior?.aplicado || (opcoes.noSurto ? !anterior?.surtoAtivado || !regras.surto&&!anterior.surtoSelvagemMF || !anterior.acao ||
      anterior.acaoSurto || anterior.linhas.length < anterior.totalAtaques : anterior?.acao)) throw Error('A ação já foi usada ou está indisponível.');
  const dado = lados => 1 + Math.floor(rng() * lados);
  const execucao = { linhas: [], gasto: 0, cura: false, acao: opcoes.acao };
  if (opcoes.acao.startsWith('pocao:')) {
    const item = pocoesDisponiveis(ficha, anterior).find(item => 'pocao:' + item.id === opcoes.acao);
    if (!item) throw Error('Não há outra unidade desta poção no inventário.');
    const modelo = pocoes2014[item.pocao];
    const rolados = dados(modelo.dados, 4, rng);
    const valor = somar(rolados) + modelo.fixo;
    const alvo = opcoes.alvo === 'aliado' ? 'aliado' : 'eu';
    return { ...execucao, cura: true, alvo, pocao: { id: item.id, modelo: item.pocao },
      nota: (alvo === 'aliado' ? 'Aplique a cura na outra criatura. ' : '') +
        'O inventário desconta uma unidade ao confirmar o turno.',
      linhas: [{ nome: item.nome, valor, detalhe: modelo.dados + 'd4 [' + rolados.join(', ') + '] + ' + modelo.fixo }] };
  }
  const substituiMP=['sub:soproMonge','sub:cederPrimal','sub:truqueLamina'].includes(opcoes.acao);
  if (opcoes.acao.startsWith('sub:') && !substituiMP) return {...execucao,...executarPoderDeSubclasse(ficha,'acao',opcoes,rng)};
  if (opcoes.acao.startsWith('efeito:')) return { ...execucao, ...rolarDanoAtivo(ficha, opcoes.turno, opcoes.acao, opcoes, 'acao', rng) };
  if (idsDeAcaoQueAtacam.has(opcoes.acao)) {
    const dois = buffsDaFicha(ficha, opcoes.turno).some(item => ["Tenser's Transformation","Tasha's Otherworldly Guise"].includes(item.original));
    execucao.totalAtaques = Math.max(regras.ataques, dois ? 2 : 1);
    execucao.ataqueConfig = { ca:opcoes.ca, modo:opcoes.modo, bencao:opcoes.bencao, nomeAlvo:opcoes.nomeAlvo,
      perto:opcoes.perto, zephyr:opcoes.zephyr, defesas:opcoes.defesas, modFor:opcoes.modFor, alvoGrande:opcoes.alvoGrande,
      furtivo:opcoes.furtivo, aliadoFurtivo:opcoes.aliadoFurtivo, usarForca:opcoes.usarForca };
    const recursos = {...ficha.recursos,...efeitosDoTurno(ficha,anterior)};
    if (recursos.subclasses.efeitos.conquistadorInvencivel) execucao.totalAtaques++;
    if (opcoes.encarnacao) {
      if (!opcoesMarciaisDeAtaque(ficha,anterior,opcoes.acao).encarnacao) throw Error('Liberar Encarnação está indisponível.');
      execucao.totalAtaques++;
      execucao.gastosSubclasse = ['encarnacao'];
      execucao.nota = 'Liberar Encarnação · O ataque adicional ocorre da posição do eco.';
    }
    Object.assign(execucao.ataqueConfig, opcoesMarciaisRecebidas(opcoes));
    if(regras.porClasse.bardo?.subclasseId==='colegio-das-espadas') execucao.deslocamentoExtraCB=3;
    if(recursos.subclasses.efeitos.despertarAstral&&opcoes.armaMP==='astral'&&opcoes.acao!=='arma-sombria'){
      execucao.totalAtaques=Math.max(execucao.totalAtaques,3);
      execucao.astralTresMP=true;
    }
    if(opcoes.primeiroTurnoObscuro&&regras.porClasse.patrulheiro?.subclasseId==='perseguidor-obscuro'){
      execucao.emboscadorIndice=execucao.totalAtaques++;
      execucao.deslocamentoExtraMP=3;
    }
    if(opcoes.presasMP && regras.porClasse.monge?.subclasseId==='quatro-elementos' &&
        ficha.escolhasMP.disciplinas.includes('presas') && !recursos.subclasses.efeitos.presasMonge){
      if(reservas(ficha,anterior,regras).ki?.saldo<1) throw Error('Falta 1 ponto de ki para Presas da Serpente de Fogo.');
      execucao.efeitosDeClasse=[efeitoMP('presasMonge')];
      (execucao.gastosSubclasse??=[]).push('ki');
    }
    if(substituiMP){
      const uso=executarPoderDeSubclasse(ficha,'acao',opcoes,rng);
      execucao.gastosSubclasse=[...(execucao.gastosSubclasse||[]),...(uso.gastosSubclasse||[])];
      execucao.nota=uso.nota;
      const detalhes=uso.linhas.map(l=>l.nome+' · '+l.detalhe+' · '+(l.estado||l.valor));
      if(opcoes.acao==='sub:truqueLamina'){
        execucao.magiaNivel=0;
        execucao.efeitosDeClasse=[...(execucao.efeitosDeClasse||[]),...(uso.efeitosDeClasse||[])];
        execucao.efeitoAtivo=uso.efeitoAtivo;
        execucao.concentracao=uso.concentracao;
        execucao.alvoPessoal=uso.alvoPessoal;
      }
      execucao.linhas.push({nome:opcoes.acao==='sub:soproMonge'?'Sopro do Dragão':opcoes.acao==='sub:truqueLamina'?'Truque da Canção da Lâmina':'Ataque cedido à fera',
        valor:somar(uso.linhas.map(l=>l.valor)),dano:true,estado:'Substituiu um ataque',
        detalhe:detalhes.join(' | ')||uso.nota,companheiro:opcoes.acao==='sub:cederPrimal',
        efeitosDeClasse:uso.linhas.flatMap(l=>l.efeitosDeClasse||[])});
    }
    if(regras.arma.recarga&&opcoes.acao==='arma'&&!regras.infusoesAtivas.tiroRepetido&&!opcoes.ignoraRecargaInfusao&&!opcoes.armaDBA&&!opcoes.armaMP)
      execucao.totalAtaques=1;
    while (execucao.linhas.length < (opcoes.iniciarSemAtaque ? 0 : opcoes.umAtaquePorVez ? 1 : execucao.totalAtaques)) {
      adicionarAtaqueDaAcao(armarParaPrevia(ficha,recursos),execucao,{historico:ataquesDoTurno(anterior),turnoAnterior:anterior},rng);
    }
    return execucao;
  }
  if (opcoes.acao === 'atacar:lamina-flamejante') {
    return { ...execucao, ...danoDoEfeito(ficha, regras, magias.find(item => item.original === 'Flame Blade'), opcoes, rng) };
  }
  if (opcoes.acao === 'sagrada') {
    if (!regras.podeArmaSagrada || saldoCanal(regras,anterior) < 1 || regras.arma.desarmado) throw Error('Arma Sagrada está indisponível.');
    return { ...execucao, canal: 1, ativouSagrada: true, nota: habilidadesTurno.sagrada.efeito };
  }
  if (opcoes.acao === 'sentido' || opcoes.acao === 'nimbus') {
    if (opcoes.acao === 'sentido' ? regras.sentido <= Number(anterior?.acao === 'sentido') :
      !regras.nimbus || ficha.recursos.nimbus || anterior?.acao === 'nimbus') throw Error('Habilidade indisponível.');
    return { ...execucao, nota: habilidadesTurno[opcoes.acao].efeito };
  }
  if (opcoes.acao === 'imposicao') {
    const pontos = Number(opcoes.pontos);
    const emAliado = opcoes.alvo === 'aliado';
    if (!Number.isInteger(pontos) || pontos < 1 || pontos > regras.imposicao - somaDosUsos(anterior,'imposicao') ||
        (!emAliado && pontos > ficha.pvMax - ficha.pv)) {
      throw Error('Informe um valor dentro da reserva e dos PV que faltam.');
    }
    return { ...execucao, cura: true, imposicao: pontos, alvo: opcoes.alvo,
      linhas: [{ nome: habilidadesTurno.imposicao.nome, detalhe: emAliado ? 'Registre a cura do aliado na mesa.' : 'Cura da reserva do paladino.', valor: pontos }] };
  }
  if (opcoes.acao === 'repelir' || opcoes.acao === 'expulsarMortos') {
    const divindade = opcoes.acao === 'repelir' ? 'paladino' : 'clerigo';
    const podeExpulsar = divindade === 'paladino' ? regras.podeArmaSagrada : regras.canalClerigo > 0;
    if (!podeExpulsar || saldoCanal(regras,anterior) < 1) throw Error('Canalizar Divindade está indisponível.');
    const quantidade = inteiro(opcoes.alvos, 1, 30, 1);
    const mod = inteiro(opcoes.resistenciaAlvo, -10, 20, 0);
    const nivelClerigo=regras.porClasse.clerigo?.nivel||0;
    const limiteND=divindade==='clerigo'?(nivelClerigo>=17?4:nivelClerigo>=14?3:nivelClerigo>=11?2:nivelClerigo>=8?1:nivelClerigo>=5?.5:-1):-1;
    const nds=String(opcoes.ndMortos||'').trim().split(/\s*(?:;|\n)\s*/).map(n=>n===''?NaN:Number(n.replace(',','.')));
    execucao.canal = 1;
    execucao.nota = habilidadesTurno[opcoes.acao].efeito;
    const cd = regras.porClasse[divindade].cd;
    execucao.linhas = Array.from({ length: quantidade }, (_, i) => {
      const natural = dado(20);
      const falhou=natural+mod<cd, nd=nds.length===1?nds[0]:nds[i];
      if(falhou&&Number.isFinite(nd)&&nd>=0&&nd<=limiteND) return {nome:'Alvo '+(i+1),estado:'Destruído',valor:0,
        detalhe:'Destruir Mortos-vivos · ND '+nd+' · Falhou na resistência contra CD '+cd+'.'};
      return { nome: 'Alvo ' + (i + 1), estado: falhou ? 'Expulso' : 'Resistiu',
        detalhe: 'Sabedoria · d20 [' + natural + '] ' + sinal(mod) + ' = ' + (natural + mod) + ' · CD ' + cd, valor: 0 };
    });
    return execucao;
  }
  const magia = magias.find(m => m.id === opcoes.acao);
  if (!magia || tipoDeConjuracao(magia) !== 'acao') throw Error('Escolha uma magia de uma ação.');
  if (opcoes.metamagia === 'acelerada') throw Error('Escolha a versão acelerada no painel de ação bônus.');
  return rolarConjuracao(ficha,regras,magia,opcoes,execucao,rng);
}

function rolarConjuracao(ficha, regras, magia, opcoes, execucao, rng) {
  const dado = lados => 1 + Math.floor(rng() * lados);
  Object.assign(execucao, registrarMagia(ficha, regras, magia, opcoes, rng));
  if(execucao.guardouMagiaMF){
    execucao.nota='Suspensão Arcana · magia armazenada por até 1 hora.';
    return execucao;
  }
  const conjuracao = regras.porClasse[opcoes.origem || ficha.classe];
  if(magia.original==='Dispel Magic'){
    const nota=resolverContramagia(ficha,regras,magia,execucao,opcoes,rng);
    if(nota){execucao.nota=nota; return execucao;}
  }
  if (magia.original==='Mage Hand' && conjuracao?.subclasseId==='trapaceiro-arcano') {
    execucao.efeitosDeClasse = [{id:'maosMagicas',rodadas:10}];
  }
  const nivel = execucao.circuloMF;
  if(magia.original==='Armor of Agathys'){
    execucao.pvTemp=5*nivel;
    execucao.nota=magia.nome+' · '+execucao.pvTemp+' PV temporários.';
    return execucao;
  }
  if(magia.original==='False Life'){
    execucao.pvTemp=d(4,rng)+4+5*(nivel-1);
    execucao.nota=magia.nome+' · '+execucao.pvTemp+' PV temporários.';
    return execucao;
  }
  if (magia.original==='Polymorph'&&opcoes.alvo==='eu') {
    if(ficha.pv===0) throw Error('Metamorfose exige um alvo com pelo menos 1 PV.');
    execucao.nota='Metamorfose em si mesmo. A forma do personagem é resolvida na mesa.';
    return execucao;
  }
  if (curaMagiaCB[magia.original]&&!curaMagiaCB[magia.original].efeito) {
    execucao.cura = true;
    execucao.alvo = opcoes.alvo;
    Object.assign(execucao,curaDaConjuracao(ficha,regras,magia,execucao,opcoes,rng));
    if (execucao.metamagia === 'geminada') {
      execucao.curaOutra = execucao.linhas[0].valor;
      execucao.nota = 'A segunda criatura recebe a mesma cura na mesa.';
    }
  } else if (magia.id === 'bencao') {
    execucao.nota = 'Até ' + (2 + nivel) + ' criaturas somam 1d4 a ataques e resistências durante a concentração. ' +
      (execucao.alvoPessoal ? 'O simulador aplicará o bônus ao personagem nos próximos ataques.' : 'Aplique o bônus aos outros alvos na mesa.');
  } else if (['Booming Blade','Green-Flame Blade'].includes(magia.original)) {
    const recursos = {...ficha.recursos, ...efeitosDoTurno(ficha,opcoes.turno)};
    const simulacao = { ...execucao, totalAtaques:1,
      ataqueConfig:{ ca:opcoes.ca, modo:opcoes.modo, bencao:opcoes.bencao, nomeAlvo:opcoes.nomeAlvo, zephyr:opcoes.zephyr,
        defesas:opcoes.defesas, truque:magia.original, nomeTruque:magia.nome, usarForca:opcoes.usarForca,
        furtivo:opcoes.furtivo, aliadoFurtivo:opcoes.aliadoFurtivo,...opcoesMarciaisRecebidas(opcoes) } };
    execucao.linhas.push(rolarProximoAtaque(armarParaPrevia(ficha,recursos),simulacao,{
      historico:ataquesDoTurno(opcoes.turno),turnoAnterior:opcoes.turno,foraDeAtacar:true},rng));
    if (execucao.linhas[0].acerto) {
      const escalas = [5,11,17].filter(n => regras.nivelTotal >= n).length;
      const estrondo = magia.original === 'Booming Blade';
      const secundario = estrondo ? opcoes.moveu : nomeAlvo(opcoes.segundoAlvo);
      if (secundario) {
        const tipo = estrondo ? 'trovejante' : 'de fogo';
        const quantidade = escalas + Number(estrondo);
        const dados = Array.from({length:quantidade}, () => dado(8));
        const modificador = estrondo ? 0 : conjuracao.atributoMagia;
        const valor = dados.reduce((soma, d) => soma + d, modificador);
        execucao.linhas.push({ nome:estrondo ? nomeAlvo(opcoes.nomeAlvo) || 'Alvo em movimento' : secundario, tipo,
          valor:ajustarDefesa(Math.max(0, valor), estrondo ? opcoes.defesas?.[tipo] : opcoes.defesaSecundario), dano:true,
          detalhe:estrondo ? 'Dano se o alvo se mover voluntariamente antes do seu próximo turno.' :
            'Dano secundário ' + (quantidade ? quantidade + 'd8 [' + dados.join(', ') + '] ' : '') + sinal(modificador) });
      }
    }
  } else if (modeloDanoMagia(magia) || (!modeloBuff(magia) && opcoes.danoManual?.length)) {
    Object.assign(execucao, finalizarDano(magia, execucao, danoDaConjuracao(ficha, regras, magia, execucao, opcoes, rng)));
  } else if(perfilControleMagia(magia)) {
    Object.assign(execucao,resolverControleMagia(ficha,regras,magia,execucao,opcoes,perfilControleMagia(magia),rng));
  } else if((regras.porClasse.clerigo||regras.porClasse.bardo)&&perfilResistenciaCB(magia)){
    const perfil=perfilResistenciaCB(magia);
    Object.assign(execucao,finalizarDano(magia,execucao,danoDaConjuracao(ficha,regras,magia,execucao,{...opcoes,perfil},rng)));
    for(const l of execucao.linhas) if(!l.resistiu) l.estado=perfil.falhaCB;
  } else {
    execucao.nota = (execucao.reagentes ? 'Reagentes Restauradores · 1 uso. ' : '') +
      (magia.id === 'auxilio' ? 'Até três criaturas ganham +' + (5 * (nivel - 1)) + ' PV atuais e máximos por 8 horas.' : resumoDeMagia(magia)) +
      ' Resolva o efeito na mesa. O simulador registra a conjuração e seu custo.';
  }
  if (estadoDasSubclasses(ficha,opcoes.turno).efeitos.veuPsi &&
    (modeloDanoMagia(magia)?.teste && modeloDanoMagia(magia).teste!=='ataque' || opcoes.magiaExigeResistencia)) {
    execucao.resistenciaProvocada=true;
  }
  return execucao;
}

