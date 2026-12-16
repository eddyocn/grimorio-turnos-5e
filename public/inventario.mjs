import { tiposBuff } from './dano-buffs.mjs';

export const categoriasInventario = {
  arma: { nome: 'Arma', icone: 'swords', equipavel: true },
  armadura: { nome: 'Armadura', icone: 'shield', equipavel: true, exclusiva: true },
  escudo: { nome: 'Escudo', icone: 'shield', equipavel: true, exclusiva: true },
  acessorio: { nome: 'Acessório', icone: 'badge', equipavel: true },
  consumivel: { nome: 'Consumível', icone: 'heart' },
  ferramenta: { nome: 'Ferramenta', icone: 'edit' },
  outro: { nome: 'Outros', icone: 'bag' },
};

export const moedasInventario = [
  ['pc', 'Cobre', 1],
  ['pp', 'Prata', 10],
  ['pe', 'Electro', 50],
  ['po', 'Ouro', 100],
  ['pl', 'Platina', 1000],
];
export const limiteMoedas = 999_999_999;
export const limiteQuantidade = 9999;
export const limiteAdicionais = 5;
export const ladosInventario = [4, 6, 8, 10, 12, 20];

export const armaduras2014 = {
  acolchoada: { nome: 'Acolchoada', tipo: 'leve', ca: 11 },
  couro: { nome: 'Couro', tipo: 'leve', ca: 11 },
  couroBatido: { nome: 'Couro batido', tipo: 'leve', ca: 12 },
  gibaoPeles: { nome: 'Gibão de peles', tipo: 'media', ca: 12 },
  camisaMalha: { nome: 'Camisa de malha', tipo: 'media', ca: 13 },
  brunea: { nome: 'Brunea', tipo: 'media', ca: 14 },
  peitoral: { nome: 'Peitoral', tipo: 'media', ca: 14 },
  meiaArmadura: { nome: 'Meia armadura', tipo: 'media', ca: 15 },
  cotaAneis: { nome: 'Cota de anéis', tipo: 'pesada', ca: 14 },
  cotaMalha: { nome: 'Cota de malha', tipo: 'pesada', ca: 16 },
  cotaTalas: { nome: 'Cota de talas', tipo: 'pesada', ca: 17 },
  placas: { nome: 'Armadura de placas', tipo: 'pesada', ca: 18 },
};

export const pocoes2014 = {
  cura: { nome: 'Poção de Cura', dados: 2, fixo: 2 },
  maior: { nome: 'Poção de Cura Maior', dados: 4, fixo: 4 },
  superior: { nome: 'Poção de Cura Superior', dados: 8, fixo: 8 },
  suprema: { nome: 'Poção de Cura Suprema', dados: 10, fixo: 20 },
};

const idItem = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
const atributosDeArma = ['for', 'des', 'con', 'int', 'sab', 'car'];
const texto = (valor, limite) => typeof valor === 'string' ? valor.trim().slice(0, limite) : '';

function inteiro(valor, min, max, padrao = min) {
  if ((typeof valor !== 'number' && typeof valor !== 'string') || valor === '') return padrao;
  const numero = Number(valor);
  return Number.isInteger(numero) ? Math.max(min, Math.min(max, numero)) : padrao;
}

export function normalizarMoedas(dados) {
  return Object.fromEntries(moedasInventario.map(([id]) => [id, inteiro(dados?.[id], 0, limiteMoedas)]));
}

export function totalEmOuro(moedas) {
  return moedasInventario.reduce((total, [id, , cobre]) => total + (moedas?.[id] || 0) * cobre, 0) / 100;
}

export function normalizarItemInventario(item, armas) {
  if (typeof item?.id !== 'string' || !idItem.test(item.id)) return null;
  const nome = texto(item.nome, 80);
  if (!nome) return null;
  const categoria = Object.hasOwn(categoriasInventario, item.categoria) ? item.categoria : 'outro';
  const quantidade = inteiro(item.quantidade, 0, limiteQuantidade, 1);
  const ficha = {
    id: item.id, nome, categoria, descricao: texto(item.descricao, 2000),
    quantidade, equipado: Boolean(quantidade && categoriasInventario[categoria].equipavel && item.equipado === true),
  };
  if (categoria === 'consumivel' && Object.hasOwn(pocoes2014, item.pocao)) return { ...ficha, pocao: item.pocao };
  if (categoria === 'armadura' && Object.hasOwn(armaduras2014, item.protecao?.modelo))
    return { ...ficha, protecao: { modelo: item.protecao.modelo, bonus: inteiro(item.protecao.bonus, 0, 3) } };
  if (categoria === 'escudo' && item.protecao?.modelo === 'escudo')
    return { ...ficha, protecao: { modelo: 'escudo', bonus: inteiro(item.protecao.bonus, 0, 3) } };
  if (categoria !== 'arma') return ficha;

  const a = item.arma;
  const base = Object.hasOwn(armas, a?.base) && !armas[a.base].desarmado ? a.base : 'longa';
  const modelo = armas[base];
  const lados = Number(a?.dado);
  const adicionais = (Array.isArray(a?.adicionais) ? a.adicionais : []).slice(0, limiteAdicionais).flatMap(parte => {
    if (!tiposBuff.includes(parte?.tipo)) return [];
    const dado = ladosInventario.includes(Number(parte.dado)) ? Number(parte.dado) : 6;
    const dados = inteiro(parte.dados, 0, 20);
    const fixo = inteiro(parte.fixo, 0, 100);
    return dados || fixo ? [{ tipo: parte.tipo, dado, dados, fixo }] : [];
  });
  return { ...ficha, arma: {
    base, dado: ladosInventario.includes(lados) ? lados : modelo.dado,
    dados: inteiro(a?.dados, 1, 20, modelo.dados || 1),
    tipo: tiposBuff.includes(a?.tipo) ? a.tipo : modelo.tipo,
    atributo: atributosDeArma.includes(a?.atributo) ? a.atributo : '',
    bonus: inteiro(a?.bonus, 0, 10),
    magica: a?.magica === true || Number(a?.bonus) > 0,
    adicionais,
  } };
}

export function normalizarInventario(dados, armas) {
  const ids = new Set();
  const equipados = new Set();
  const itens = (Array.isArray(dados?.itens) ? dados.itens : []).flatMap(dado => {
    const item = normalizarItemInventario(dado, armas);
    if (!item || ids.has(item.id)) return [];
    ids.add(item.id);
    if (item.equipado && categoriasInventario[item.categoria].exclusiva) {
      item.equipado = !equipados.has(item.categoria);
      equipados.add(item.categoria);
    }
    return [item];
  });
  const armasEquipadas = itens.filter(item => item.equipado && item.arma);
  const armaAtiva = dados?.armaAtiva === '' ? '' :
    (armasEquipadas.find(item => item.id === dados?.armaAtiva) || armasEquipadas[0])?.id || '';
  const modoCa = ['auto', 'manual'].includes(dados?.modoCa) ? dados.modoCa :
    itens.some(item => item.equipado && item.protecao) ? 'auto' : '';
  return { versao: 2, itens, moedas: normalizarMoedas(dados?.moedas), armaAtiva, modoCa };
}

export function equipamentoDefensivo(ficha) {
  if (ficha.inventario?.modoCa !== 'auto') return {
    automatico: false, usaArmadura: ficha.usaArmadura, usaEscudo: ficha.usaEscudo,
    armaduraMedia: ficha.armaduraMedia, armaduraPesada: ficha.armaduraPesada, alvoBencao: 'armadura',
  };
  const { itens } = ficha.inventario;
  const armadura = itens.find(item => item.equipado && item.categoria === 'armadura' && item.protecao);
  const escudo = itens.find(item => item.equipado && item.categoria === 'escudo' && item.protecao);
  const modelo = armadura && armaduras2014[armadura.protecao.modelo];
  return {
    automatico: true, armadura, escudo, modelo, usaArmadura: Boolean(modelo), usaEscudo: Boolean(escudo),
    armaduraMedia: modelo?.tipo === 'media', armaduraPesada: modelo?.tipo === 'pesada',
    alvoBencao: armadura && 'arm:' + armadura.id,
  };
}

export const armasDoInventario = inventario => inventario?.itens.filter(item => item.equipado && item.arma) || [];
export function itemEmpunhado(ficha) {
  const inventario = ficha.inventario;
  if (!inventario?.armaAtiva) return undefined;
  return inventario.itens.find(item => item.id === inventario.armaAtiva && item.equipado && item.arma);
}
export const chaveArma = ficha => {
  const item = itemEmpunhado(ficha);
  return item ? 'item:' + item.id : ficha.arma;
};
export const baseArma = ficha => itemEmpunhado(ficha)?.arma.base || ficha.arma;
export const bonusArmaFicha = ficha => itemEmpunhado(ficha)?.arma.bonus ?? ficha.bonusArma;

export function perfilArma(ficha, armas) {
  const item = itemEmpunhado(ficha);
  if (!item) return armas[ficha.arma];
  const { base, dados, dado, tipo, atributo, magica, adicionais } = item.arma;
  const modelo = armas[base];
  return {
    ...modelo, nome: item.nome, base: modelo.base || base, dados, dado, tipo,
    atributoFixo: atributo, magicaInventario: magica, adicionais,
  };
}

export function mudarEquipamento(inventario, item, equipado) {
  const exclusiva = categoriasInventario[item.categoria].exclusiva;
  const itens = inventario.itens.map(atual => {
    if (atual.id === item.id) return { ...item, equipado };
    if (equipado && exclusiva && atual.categoria === item.categoria) return { ...atual, equipado: false };
    return atual;
  });
  const armaAtiva = item.arma && equipado && !inventario.armaAtiva ? item.id : inventario.armaAtiva;
  return { ...inventario, itens, armaAtiva };
}

export function armaAlternativa(ficha, arma) {
  return {
    ...ficha, arma,
    bonusArma: arma === ficha.arma ? ficha.bonusArma : 0,
    inventario: ficha.inventario && { ...ficha.inventario, armaAtiva: '' },
  };
}
