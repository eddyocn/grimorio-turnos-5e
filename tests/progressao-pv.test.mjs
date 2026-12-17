import assert from 'node:assert/strict';
import { test } from 'node:test';
import { descansar, normalizar } from '../public/regras.mjs';
import { normalizarRetrato } from '../public/retrato.mjs';

test('PV automáticos usam o dado cheio só no primeiro nível de personagem', () => {
  const ficha = normalizar({ classe: 'paladino', nivel: 3, multiclasse: [{ classe: 'mago', nivel: 2 }], con: 14, pvAutomatico: true });
  assert.equal(ficha.pvMax, 40);
  assert.equal(ficha.pv, 40);
  assert.equal(normalizar({ ...ficha, classe: 'mago', nivel: 2, multiclasse: [{ classe: 'paladino', nivel: 3 }] }).pvMax, 38);
  assert.equal(normalizar({ classe: 'mago', nivel: 3, con: 1, pvAutomatico: true }).pvMax, 3);
});

test('PV automáticos incluem características permanentes e acompanham a Constituição', () => {
  const ficha = normalizar({ classe: 'guerreiro', nivel: 2, con: 14, pvAutomatico: true, pvRobusto: true,
    raca: { id: 'anao', variante: 'colinas' },
    multiclasse: [{ classe: 'feiticeiro', nivel: 2, subclasse: 'draconic-sorcery' }] });
  assert.equal(ficha.pvMax, 46);
  const ferida = normalizar({ ...ficha, pv: 25, con: 16 });
  assert.equal(ferida.pvMax, 50);
  assert.equal(ferida.pv, 29);
  assert.deepEqual(normalizar(ferida), ferida);
  assert.equal(descansar(ferida, true).pv, 50);
  assert.equal(normalizar({ ...ferida, pv: 0, con: 18 }).pv, 0);
});

test('fichas antigas conservam PV manuais e o retrato tem tipo e tamanho limitados', () => {
  const original = normalizar({ classe: 'barbaro', nivel: 10, con: 18, pvMax: 71, pv: 34 });
  assert.equal(original.pvAutomatico, false);
  assert.equal(original.pvMax, 71);
  assert.equal(original.pv, 34);
  const retrato = 'data:image/jpeg;base64,/9j/2Q==';
  assert.equal(normalizar({ ...original, retrato }).retrato, retrato);
  assert.equal(normalizarRetrato('data:image/svg+xml;base64,AAAA'), '');
  assert.equal(normalizarRetrato('https://example.com/personagem.jpg'), '');
  assert.equal(normalizarRetrato('data:image/jpeg;base64,' + 'A'.repeat(180_000)), '');
});
