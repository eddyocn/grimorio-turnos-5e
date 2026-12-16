export function dataDeSessaoValida(data) {
  if (typeof data !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(data) || data.startsWith('0000')) return false;
  const instante = new Date(data + 'T00:00:00Z');
  return Number.isFinite(instante.getTime()) && instante.toISOString().slice(0, 10) === data;
}

export function normalizarDiario(dados) {
  if (!Array.isArray(dados)) return [];
  const capitulos = new Map();
  for (const item of dados) {
    if (!item || typeof item.id !== 'string' || !item.id || typeof item.titulo !== 'string') continue;
    const titulo = item.titulo.trim();
    if (!titulo || !dataDeSessaoValida(item.data) || capitulos.has(item.id)) continue;
    capitulos.set(item.id, {
      id: item.id,
      titulo,
      data: item.data,
      texto: typeof item.texto === 'string' ? item.texto : ''
    });
  }
  return [...capitulos.values()];
}
