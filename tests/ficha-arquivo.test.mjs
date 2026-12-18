import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { test } from 'node:test';
import { demo, normalizar, classes } from '../public/regras.mjs';
import { exportarFicha, importarFicha } from '../public/ficha-arquivo.mjs';

test('a cópia preserva a ficha inteira, sem dados da sessão ou da conta', () => {
  const ficha = normalizar({
    ...demo, campanha: 'avernus', pv: 22, gastos: [1, 2], retrato: 'data:image/jpeg;base64,YWJj',
    multiclasse: [{ classe: 'mago', nivel: 3, magias: ['curar'] }],
    inventario: { moedas: { po: 27 }, itens: [
      { id: randomUUID(), nome: 'Lâmina lunar', categoria: 'arma', equipado: true, arma: { bonus: 2, base: 'longa' } },
      { id: randomUUID(), nome: 'Poção', categoria: 'consumivel', quantidade: 2, pocao: 'cura' },
    ] },
    diario: [{ id: randomUUID(), titulo: 'A lua', data: '2026-12-11', texto: 'O lago.' }],
  });
  const texto = exportarFicha(ficha);
  assert.deepEqual(Object.keys(JSON.parse(texto)), ['formato', 'versao', 'exportada', 'ficha']);
  assert.deepEqual(importarFicha(texto), ficha);
  for (const classe of Object.keys(classes)) {
    const outra = normalizar({ ...demo, classe });
    assert.deepEqual(importarFicha(exportarFicha(outra)), outra);
  }
});

test('arquivos incompletos, inválidos ou de outra edição não criam personagens', () => {
  const ficha = normalizar(demo);
  for (const texto of ['abc', '{}', 'null', exportarFicha({}), exportarFicha({ ...ficha, classe: 'outra' }),
    exportarFicha({ ...ficha, edicao: 2024 }), exportarFicha({ ...ficha, retrato: 'https://invalid.example' }),
    exportarFicha({ ...ficha, diario: [null] }), exportarFicha({ ...ficha, campanha: 'inexistente' }),
    exportarFicha({ ...ficha, inventario: undefined }), JSON.stringify({ ...JSON.parse(exportarFicha(ficha)), versao: 2 })]) {
    assert.throws(() => importarFicha(texto));
  }
});
