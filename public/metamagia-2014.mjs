export const metamagias = {
  acelerada:{nome:'Magia Acelerada', pontos:2},
  cuidadosa:{nome:'Magia Cuidadosa', pontos:1},
  distante:{nome:'Magia Distante', pontos:1},
  elevada:{nome:'Magia Elevada', pontos:3},
  estendida:{nome:'Magia Estendida', pontos:1},
  geminada:{nome:'Magia Geminada', pontos:1},
  potencializada:{nome:'Magia Potencializada', pontos:1},
  sutil:{nome:'Magia Sutil', pontos:1},
  perseguidora:{nome:'Magia Perseguidora (Tasha)', pontos:2},
  transmutada:{nome:'Magia Transmutada (Tasha)', pontos:1}
};

export const elementosTransmutaveis = ['ácido','elétrico','de fogo','de frio','de veneno','trovejante'];
const geminaveis = new Set([
  'Blight', 'Chill Touch', 'Cure Wounds', 'Disintegrate', 'Dominate Monster', 'Dominate Person', 'Enhance Ability',
  'Enlarge/Reduce', 'Finger of Death', 'Fly', 'Frostbite', 'Haste', 'Healing Word', 'Hold Monster', 'Hold Person',
  'Inflict Wounds', 'Invisibility', 'Levitate', 'Mind Sliver', 'Mind Spike', 'Polymorph', 'Ray of Enfeeblement',
  'Ray of Frost', 'Ray of Sickness', 'Sacred Flame', 'Shield of Faith', 'Shocking Grasp', 'Toll the Dead',
  'Vicious Mockery', 'Witch Bolt'
]);

const alcanceNumerico = magia => /^(\d+(?:[.,]\d+)?)\s*(metros?|m|pés|ft\.?)(?=\s|$)/i.exec(magia.alcance || '');

export function metamagiasPara(magia, tipo, circulo, perfil, rodadas) {
  if (!magia || !tipo) return [];
  const teste = perfil && !['ataque','direto'].includes(perfil.teste) && !perfil.somenteEfeito &&
    !perfil.prisma && !perfil.repeticoes && !perfil.impacto;
  const partes = perfil && [perfil, ...(perfil.adicionais || [])];
  const aumentaAlvos = perfil?.maximoPorCirculo || ['Enhance Ability','Fly','Hold Monster','Hold Person','Invisibility','Dominate Person'].includes(magia.original);
  return [
    tipo === 'acao' && 'acelerada',
    teste && 'cuidadosa',
    (magia.alcance === 'Toque' || Number(alcanceNumerico(magia)?.[1]?.replace(',', '.')) > 0) && 'distante',
    teste && 'elevada',
    Number.isFinite(rodadas) && rodadas >= 10 && 'estendida',
    geminaveis.has(magia.original) && !(aumentaAlvos && circulo > magia.nivel) && 'geminada',
    partes?.some(parte => parte.dados?.[0]) && !perfil.somenteEfeito && !perfil.caos && !perfil.repeticoes && !perfil.prisma && 'potencializada',
    'sutil',
    perfil?.teste === 'ataque' && !perfil.somenteEfeito && !perfil.caos && 'perseguidora',
    partes?.some(parte => elementosTransmutaveis.includes(parte.tipo) || parte.tipos?.some(tipo => elementosTransmutaveis.includes(tipo))) &&
      !perfil.caos && !perfil.prisma && 'transmutada'
  ].filter(Boolean);
}

export function notaDaMetamagia(id, magia, rodadas) {
  if (!id) return '';
  if (id === 'distante') {
    const medida = alcanceNumerico(magia);
    const alcance = medida ? (2 * Number(medida[1].replace(',', '.'))).toLocaleString('pt-BR') + ' ' + medida[2] : '9 m';
    return 'Magia Distante · Alcance de ' + alcance + '.';
  }
  if (id === 'sutil') return 'Magia Sutil · Componentes verbais e somáticos dispensados.';
  if (id === 'estendida') return 'Magia Estendida · Duração de ' + rodadas + ' rodadas.';
  if (id === 'geminada') return 'Magia Geminada · Duas criaturas na mesma conjuração.';
  return metamagias[id].nome + '.';
}
