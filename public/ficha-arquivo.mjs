import { atributos, calcular, classes, normalizar } from './regras.mjs';
import { campanhas, rotuloCampanha } from './campanhas.mjs';

const formato = 'grimorio-do-willow/ficha';
const versao = 1;
const limite = 1_048_576;

export function exportarFicha(ficha) {
  return JSON.stringify({ formato, versao, exportada: new Date().toISOString(), ficha });
}

export function importarFicha(texto) {
  const invalida = 'Escolha uma ficha completa do Grimório do Willow em formato .json.';
  let dados;
  try { dados = JSON.parse(texto); } catch { throw Error(invalida); }
  if (dados?.formato !== formato) throw Error(invalida);
  if (dados.versao !== versao || dados.ficha?.edicao !== 2014) throw Error('Versão de ficha incompatível com D&D 5e de 2014.');
  const f = dados.ficha;
  if (typeof f.nome !== 'string' || !f.nome.trim() || typeof f.classe !== 'string' || !Object.hasOwn(classes, f.classe) || !Number.isInteger(f.nivel) ||
      !atributos.every(([id]) => Number.isInteger(f[id])) || !Array.isArray(f.magias) ||
      !Array.isArray(f.multiclasse) || !Array.isArray(f.diario) || !Array.isArray(f.inventario?.itens) ||
      !f.inventario.moedas || !f.recursos || !Number.isInteger(f.pv) || !Number.isInteger(f.pvMax)) throw Error(invalida);
  let copia;
  try {
    copia = normalizar(f);
    calcular(copia);
    for (const chave of ['nome', 'nivel', 'classe', 'subclasse', 'multiclasse', 'magias', 'diario', 'inventario', 'retrato',
      'campanha', 'raca', 'ca', 'pv', 'pvMax', 'arma', 'livrosFicha', ...atributos.map(([id]) => id)]) {
      if (JSON.stringify(copia[chave]) !== JSON.stringify(f[chave])) throw Error(invalida);
    }
  } catch { throw Error(invalida); }
  return copia;
}

export function montarArquivos({ $, contaPrivada, fichaAtual, rotuloClasses, criar }) {
  const dialogo = $('dialogo-importar');
  const campo = $('arquivo-ficha');
  const campanha = $('campanha-importar');
  const confirmar = $('confirmar-importar');
  const erro = $('erro-importar');
  let copia;
  $('exportar-ficha').hidden = $('importar-ficha').hidden = false;
  $('exportar-ficha').addEventListener('click', () => {
    const ficha = fichaAtual();
    if (!ficha || !confirm('Exportar a ficha completa de ' + ficha.nome + '? O arquivo inclui seu diário e pode ser lido por quem tiver acesso a ele.')) return;
    const url = URL.createObjectURL(new Blob([exportarFicha(ficha)], { type: 'application/json' }));
    const link = document.createElement('a');
    const nome = ficha.nome.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-');
    link.download = 'willow-ficha-' + nome + '-' + new Date().toISOString().slice(0, 10) + '.json';
    link.href = url;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
  });

  for (const id of ['', ...campanhas.map(c => c.id)]) campanha.add(new Option(rotuloCampanha(id), id));
  $('rotulo-campanha-importar').hidden = !contaPrivada;
  const aviso = () => { $('aviso-campanha-importar').hidden = !contaPrivada || !campanha.value; };
  campanha.addEventListener('change', aviso);
  function limpar() {
    copia = null;
    confirmar.disabled = erro.hidden = $('previa-ficha').hidden = true;
  }
  $('importar-ficha').addEventListener('click', () => {
    limpar();
    campo.value = '';
    dialogo.showModal();
  });
  $('cancelar-importar').addEventListener('click', () => dialogo.close());
  campo.addEventListener('change', async () => {
    limpar();
    const arquivo = campo.files[0];
    if (!arquivo) return;
    try {
      if (arquivo.size > limite + 512) throw Error('O arquivo ultrapassa o limite de 1 MiB por ficha.');
      const texto = await arquivo.text();
      if (campo.files[0] !== arquivo) return;
      const ficha = importarFicha(texto);
      const r = calcular(ficha);
      $('nome-importar').textContent = ficha.nome;
      $('classe-importar').textContent = rotuloClasses(r) + ' · Nível ' + r.nivelTotal;
      const total = (n, singular, plural) => n + ' ' + (n === 1 ? singular : plural);
      $('conteudo-importar').textContent = [ficha.pv + ' / ' + ficha.pvMax + ' PV',
        total(ficha.inventario.itens.length, 'item', 'itens'), total(ficha.diario.length, 'capítulo', 'capítulos')].join(' · ');
      campanha.value = ficha.campanha;
      aviso();
      copia = ficha;
      confirmar.disabled = $('previa-ficha').hidden = false;
    } catch (e) {
      erro.textContent = e.message;
      erro.hidden = false;
    }
  });
  $('form-importar').addEventListener('submit', ev => {
    ev.preventDefault();
    if (!copia || confirmar.disabled) return;
    copia.campanha = campanha.value;
    const tamanho = new TextEncoder().encode(JSON.stringify({ revisao: crypto.randomUUID(), ficha: copia })).length;
    if (tamanho > limite) {
      erro.textContent = 'A ficha ultrapassa o limite de salvamento de 1 MiB.';
      erro.hidden = false;
      return;
    }
    confirmar.disabled = true;
    dialogo.close();
    criar(copia);
    copia = null;
  });
}
