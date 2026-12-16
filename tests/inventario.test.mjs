import assert from 'node:assert/strict';
import { test } from 'node:test';
import { aplicarTurno, armas, calcular, normalizar, pocoesDisponiveis, rolarTurno } from '../public/regras.mjs';
import { chaveArma, mudarEquipamento, normalizarInventario, totalEmOuro } from '../public/inventario.mjs';

const espada = {
  id: '9be84efc-069c-4e18-a44f-be9bd7a75a32',
  nome: 'Espada da Brasa',
  descricao: 'A lâmina fica quente ao toque.',
  categoria: 'arma',
  quantidade: 1,
  equipado: true,
  arma: { base: 'longa', bonus: 1, adicionais: [{ dados: 1, dado: 6, tipo: 'de fogo', fixo: 2 }] },
};
const arco = {
  id: '01950a29-7046-48b7-b0b1-2a6ef8327891',
  nome: 'Arco da Vigília',
  categoria: 'arma',
  quantidade: 1,
  equipado: true,
  arma: { base: 'arcoLongo', dados: 2, dado: 6, bonus: 2 },
};
const fichas = {
  nivel: 9, classe: 'paladino', for: 18, des: 16, arma: 'longa', bonusArma: 0,
};
const atacar = (ficha, rng, defesas = {}) => rolarTurno(ficha, { acao: 'arma', ca: 16, modo: 'normal', defesas }, () => rng);

test('fichas antigas começam com uma mochila vazia e mantêm a arma da ficha', () => {
  const ficha = normalizar(fichas);
  assert.deepEqual(ficha.inventario, {
    versao: 2, itens: [], moedas: { pc: 0, pp: 0, pe: 0, po: 0, pl: 0 }, armaAtiva: '', modoCa: '',
  });
  assert.equal(calcular(ficha).arma.nome, 'Espada longa');
  assert.equal(calcular(ficha).acerto, 8);
});

test('arma ativa soma dados adicionais no acerto, resistência e crítico', () => {
  const ficha = normalizar({ ...fichas, inventario: { itens: [espada, arco], armaAtiva: espada.id } });
  assert.equal(calcular(ficha).acerto, 9);
  assert.equal(calcular(ficha).dadoDano, '1d8');
  assert.equal(chaveArma(ficha), 'item:' + espada.id);
  const acerto = atacar(ficha, 0.5, { 'de fogo': 'resistente' });
  assert.equal(acerto.totalAtaques, 2);
  assert.equal(acerto.linhas[0].valor, 13);
  assert.match(acerto.linhas[0].detalhe, /Espada da Brasa.*de fogo/);
  assert.equal(atacar(ficha, 0.99).linhas[0].valor, 35);
  assert.equal(atacar(ficha, 0).linhas[0].valor, 0);
});

test('troca de arma conserva objeto e bônus próprios e aceita voltar à arma da ficha', () => {
  const ficha = normalizar({ ...fichas, inventario: { itens: [espada, arco], armaAtiva: arco.id } });
  assert.equal(calcular(ficha).arma.nome, arco.nome);
  assert.equal(calcular(ficha).dadoDano, '2d6');
  assert.equal(calcular(ficha).atributoArma, 'des');
  assert.equal(calcular(ficha).acerto, 9);
  const semArco = normalizar({ ...ficha, inventario: mudarEquipamento(ficha.inventario, arco, false) });
  assert.equal(chaveArma(semArco), 'item:' + espada.id);
  const original = normalizar({ ...semArco, inventario: { ...semArco.inventario, armaAtiva: '' } });
  assert.equal(calcular(original).acerto, 8);
});

test('quantidade, moedas e equipamento são normalizados sem duplicar itens', () => {
  const escudo = { ...arco, categoria: 'escudo' };
  const dados = normalizarInventario({
    itens: [espada, espada, escudo, { ...espada, equipado: true, id: 'ab7a61aa-45cf-46b0-a803-ed0cc4b9fd0c', quantidade: 0 }],
    moedas: { pc: 5, pp: 2, pe: 1, po: 10, pl: 1 },
  }, armas);
  assert.equal(dados.itens.length, 3);
  assert.equal(dados.itens[0].descricao, espada.descricao);
  assert.equal(dados.itens[1].arma, undefined);
  assert.equal(dados.itens[2].equipado, false);
  assert.equal(totalEmOuro(dados.moedas), 20.75);
  assert.deepEqual(normalizarInventario(dados, armas), dados);
});

function protecao(modelo, bonus = 0) {
  const escudo = modelo === 'escudo';
  return {
    id: escudo ? espada.id : arco.id, nome: modelo, categoria: escudo ? 'escudo' : 'armadura',
    quantidade: 1, equipado: true, protecao: { modelo, bonus },
  };
}

test('CA de armaduras leves, médias e pesadas aplica os limites de 2014', () => {
  const fichaCa = (modelo, des) => normalizar({ ...fichas, ca: 25, des,
    inventario: { itens: [protecao(modelo), protecao('escudo', 1)] } });
  assert.equal(calcular(fichaCa('couroBatido', 20)).armadura, 20);
  assert.equal(calcular(fichaCa('meiaArmadura', 20)).armadura, 20);
  assert.equal(calcular(fichaCa('peitoral', 8)).armadura, 16);
  assert.equal(calcular(fichaCa('placas', 8)).armadura, 21);
  assert.equal(calcular(fichaCa('placas', 20)).armadura, 21);
  const ficha = fichaCa('cotaMalha', 16);
  const semArmadura = normalizar({ ...ficha,
    inventario: mudarEquipamento(ficha.inventario, ficha.inventario.itens[0], false) });
  assert.equal(calcular(semArmadura).armadura, 16);
  assert.equal(calcular(semArmadura).defesa.usaArmadura, false);
  const manual = normalizar({ ...ficha, inventario: { ...ficha.inventario, modoCa: 'manual' } });
  assert.equal(calcular(manual).armadura, 25);
});

test('defesa sem armadura usa a fórmula aplicável e soma o escudo uma vez', () => {
  const inventario = { itens: [protecao('escudo')] };
  const barbaro = normalizar({ classe: 'barbaro', nivel: 5, des: 16, con: 18, inventario, ca: 30 });
  assert.equal(calcular(barbaro).armadura, 19);
  const monge = normalizar({ classe: 'monge', nivel: 5, des: 16, sab: 18, inventario, ca: 30 });
  assert.equal(calcular(monge).armadura, 15);
  const mongeSemEscudo = normalizar({ ...monge, inventario: mudarEquipamento(monge.inventario, monge.inventario.itens[0], false) });
  assert.equal(calcular(mongeSemEscudo).armadura, 17);
  const armaduraArcana = normalizar({ ...barbaro, classe: 'mago', recursos: {
    ...barbaro.recursos, efeitos: [{ id: 'srd14-mage-armor', rodadas: null, usoPessoal: true }],
  } });
  assert.equal(calcular(armaduraArcana).armadura, 18);
});

const pocao = { id: espada.id, nome: 'Frasco vermelho', categoria: 'consumivel', quantidade: 1, pocao: 'cura' };
const beber = (ficha, opcoes = {}) => rolarTurno(ficha, { acao: 'pocao:' + pocao.id, ...opcoes }, () => 0.5);

test('as quatro poções de 2014 gastam a ação e recuperam PV até o máximo ao confirmar', () => {
  for (const [tipo, valor] of [['cura', 8], ['maior', 16], ['superior', 32], ['suprema', 50]]) {
    const ficha = normalizar({ ...fichas, pv: 26, pvMax: 30, inventario: { itens: [{ ...pocao, pocao: tipo }] } });
    const previa = beber(ficha);
    assert.equal(previa.linhas[0].valor, valor);
    assert.equal(ficha.inventario.itens[0].quantidade, 1);
    assert.equal(ficha.pv, 26);
    assert.equal(pocoesDisponiveis(ficha, previa).length, 0);
    assert.throws(() => beber(ficha, { turno: previa }), /ação já foi usada/);
    const salva = aplicarTurno(ficha, previa);
    assert.equal(salva.pv, 30);
    assert.equal(salva.inventario.itens[0].quantidade, 0);
    assert.deepEqual(salva.gastos, ficha.gastos.length ? ficha.gastos : calcular(ficha).slots.map(() => 0));
    assert.throws(() => aplicarTurno(salva, { ...previa, aplicado: true }), /já foi confirmado/);
  }
});

test('administrar a outra criatura consome a poção e mantém os PV do personagem', () => {
  const ficha = normalizar({ ...fichas, pv: 9, pvMax: 30, inventario: { itens: [pocao] } });
  const previa = beber(ficha, { alvo: 'aliado' });
  assert.equal(previa.alvo, 'aliado');
  const salva = aplicarTurno(ficha, previa);
  assert.equal(salva.pv, 9);
  assert.equal(salva.inventario.itens[0].quantidade, 0);
  assert.throws(() => aplicarTurno(salva, previa), /sem estoque/);
});

test('Surto de Ação permite uma segunda dose se ainda houver estoque', () => {
  const ficha = normalizar({ ...fichas, classe: 'guerreiro', nivel: 5, pv: 9, pvMax: 40,
    inventario: { itens: [{ ...pocao, quantidade: 2 }] } });
  const turno = { ...beber(ficha), surtoAtivado: true };
  assert.equal(pocoesDisponiveis(ficha, turno)[0].disponiveis, 1);
  turno.acaoSurto = beber(ficha, { turno, noSurto: true });
  const salva = aplicarTurno(ficha, turno);
  assert.equal(salva.pv, 25);
  assert.equal(salva.inventario.itens[0].quantidade, 0);
});
