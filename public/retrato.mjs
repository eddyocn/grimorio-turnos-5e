const tiposDeArquivo = new Set(['image/jpeg', 'image/png', 'image/webp']);
const limiteArquivo = 10 * 1024 * 1024;
const limiteRetrato = 180_000;

export function normalizarRetrato(valor) {
  return typeof valor === 'string' && valor.length <= limiteRetrato &&
    /^data:image\/jpeg;base64,[A-Za-z0-9+/]+={0,2}$/.test(valor) ? valor : '';
}

function lerImagemLocal(arquivo) {
  return new Promise((resolver, rejeitar) => {
    const leitor = new FileReader();
    leitor.onload = () => resolver(leitor.result);
    leitor.onerror = leitor.onabort = rejeitar;
    leitor.readAsDataURL(arquivo);
  });
}

export async function prepararRetrato(arquivo) {
  if (!tiposDeArquivo.has(arquivo.type) || arquivo.size > limiteArquivo)
    throw new Error('Escolha um JPG, PNG ou WebP de até 10 MB.');
  const imagem = new Image();
  try {
    imagem.src = await lerImagemLocal(arquivo);
    await imagem.decode();
  } catch {
    throw new Error('O arquivo não pôde ser aberto como imagem. Escolha outro JPG, PNG ou WebP.');
  }
  const largura = imagem.naturalWidth;
  const altura = imagem.naturalHeight;
  const maiorLado = Math.max(largura, altura);
  const tela = document.createElement('canvas');
  const contexto = tela.getContext('2d', { alpha: false });
  if (!contexto || !largura || !altura) throw new Error('Não foi possível preparar a imagem neste navegador.');
  const tamanhos = new Set([1440, 960, 600, 400].map(limite => Math.min(limite, maiorLado)));
  for (const tamanho of tamanhos) {
    const escala = tamanho / maiorLado;
    tela.width = Math.max(1, Math.round(largura * escala));
    tela.height = Math.max(1, Math.round(altura * escala));
    contexto.fillStyle = '#201a33';
    contexto.fillRect(0, 0, tela.width, tela.height);
    contexto.drawImage(imagem, 0, 0, tela.width, tela.height);
    for (const qualidade of [.87, .7, .5]) {
      const retrato = normalizarRetrato(tela.toDataURL('image/jpeg', qualidade));
      if (retrato) return retrato;
    }
  }
  throw new Error('A imagem ultrapassou o tamanho que a ficha pode guardar. Escolha uma imagem menor.');
}
