import assert from 'node:assert/strict';
import { test } from 'node:test';
import { livrosDaFicha } from '../public/livros-ficha-2014.mjs';
import { normalizarRaca, perfilRacial, racas2014, variantesDeRaca } from '../public/racas-2014.mjs';
import { descansar, normalizar } from '../public/regras.mjs';

test('cada perfil racial tem fonte conhecida, dados físicos e traços de referência', () => {
  assert.deepEqual(Object.keys(racas2014), [
    'humano', 'anao', 'elfo', 'halfling', 'draconato', 'gnomo', 'meioElfo', 'meioOrc', 'tiefling',
    'dhampir', 'hexblood', 'reborn', 'eladrin', 'kenku', 'aasimar',
  ]);
  for (const id of Object.keys(racas2014)) {
    for (const [variante] of variantesDeRaca(id)) {
      const perfil = perfilRacial({ id, variante });
      assert.ok(livrosDaFicha[perfil.livro], id + ' / ' + variante);
      assert.ok(perfil.deslocamento > 0 && perfil.idiomas && perfil.ajustes);
      assert.ok(perfil.tamanhos.includes(perfil.tamanho));
      assert.ok(perfil.tracos.length || (id === 'humano' && variante === 'padrao'));
      assert.ok(perfil.tracos.every(traco => traco.nome && traco.texto && traco.nivel > 0));
      assert.equal(new Set(perfil.tracos.map(traco => traco.nome)).size, perfil.tracos.length);
    }
  }
});

test('fichas antigas continuam válidas e o descanso mantém raça e atributos finais', () => {
  assert.equal(normalizar({ des: 18 }).raca, null);
  assert.equal(normalizarRaca({ id: 'constructor' }), null);
  assert.deepEqual(normalizarRaca({ id: 'dhampir', variante: 'desconhecida', tamanho: 'Grande' }),
    { id: 'dhampir', variante: 'padrao', tamanho: 'Médio' });

  const ficha = normalizar({ classe: 'paladino', nivel: 3, des: 18, deslocamento: 10.5,
    raca: { id: 'dhampir', tamanho: 'Pequeno' } });
  const descansada = descansar(ficha, true);
  assert.deepEqual(descansada.raca, { id: 'dhampir', variante: 'padrao', tamanho: 'Pequeno' });
  assert.equal(descansada.des, 18);
  assert.equal(descansada.deslocamento, 10.5);
  assert.equal(perfilRacial(descansada.raca).tracos.find(traco => traco.nome === 'Aderência Aracnídea').nivel, 3);
  assert.equal(perfilRacial({ id: 'hexblood' }).tipo, 'Feérico');
});

test('as variantes preservam a progressão das magias e o efeito sazonal da fonte', () => {
  const aasimar = perfilRacial({ id: 'aasimar', variante: 'guia' });
  assert.equal(aasimar.livro, 'gm');
  assert.deepEqual(aasimar.tracos.filter(traco => traco.nome.startsWith('Legado Celestial')).map(traco => traco.nivel), [1, 3, 5]);

  const eladrin = { id: 'eladrin', estacao: 'verao' };
  const efeito = variante => perfilRacial({ ...eladrin, variante }).tracos.at(-1);
  assert.equal(efeito('tomo').nivel, 3);
  assert.match(efeito('tomo').texto, /Carisma/);
  assert.match(efeito('multiverso').texto, /proficiência/);
});
