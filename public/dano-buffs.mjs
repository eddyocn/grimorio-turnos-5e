export const tiposElementais = ['ácido', 'de frio', 'de fogo', 'elétrico', 'trovejante'];
const tiposSudario = ['de frio', 'necrótico', 'radiante'];

const modelos = {
  'Divine Favor': { gatilho:'arma', dados:[1,4], tipo:'radiante' },
  'Searing Smite': { gatilho:'corpo', dados:[1,6], tipo:'de fogo', uso:'queimando', porCirculo:true, duracao:10 },
  'Thunderous Smite': { gatilho:'corpo', dados:[2,6], tipo:'trovejante', uso:'encerrar', duracao:10 },
  'Wrathful Smite': { gatilho:'corpo', dados:[1,6], tipo:'psíquico', uso:'gasto', duracao:10 },
  'Branding Smite': { gatilho:'arma', dados:[2,6], tipo:'radiante', uso:'gasto', porCirculo:true },
  'Blinding Smite': { gatilho:'corpo', dados:[3,8], tipo:'radiante', uso:'gasto', duracao:10 },
  'Staggering Smite': { gatilho:'corpo', dados:[4,6], tipo:'psíquico', uso:'gasto', duracao:10 },
  'Banishing Smite': { gatilho:'arma', dados:[5,10], tipo:'de força', uso:'gasto', duracao:10 },
  Hex: { gatilho:'marca', dados:[1,6], tipo:'necrótico', duracao:600 },
  "Hunter's Mark": { gatilho:'marcaArma', dados:[1,6] },
  "Crusader's Mantle": { gatilho:'arma', dados:[1,4], tipo:'radiante', duracao:10 },
  'Holy Weapon': { gatilho:'arma', dados:[2,8], tipo:'radiante', equipamento:true, alvoPessoal:true, duracao:600 },
  'Spirit Shroud': { gatilho:'perto', dados:[1,8], tipos:tiposSudario, escala:'pares', duracao:10 },
  'Zephyr Strike': { gatilho:'escolhido', dados:[1,8], tipo:'de força', uso:'gasto', duracao:10 },
  'Elemental Weapon': { gatilho:'arma', dados:[1,4], tipos:tiposElementais, escala:'elemental', equipamento:true,
    alvoPessoal:true, armaComum:true, duracao:600 },
  'Magic Weapon': { gatilho:'arma', fixo:'magica', equipamento:true, alvoPessoal:true, armaComum:true },
  'Enlarge/Reduce': { gatilho:'arma', dados:[1,4], alvoPessoal:true, opcoes:['Aumentar','Reduzir'] },
  'Guardian of Nature': { gatilho:'corpo', dados:[1,6], tipo:'de força', opcoes:['Besta Primitiva','Grande Árvore'], duracao:10 },
  "Tenser's Transformation": { gatilho:'arma', dados:[2,12], tipo:'de força', duracao:100 },
  "Tasha's Otherworldly Guise": { gatilho:'arma', usaAtributo:true, duracao:10 },
  Shillelagh: { gatilho:'arma', usaAtributo:true, equipamento:true },
  'Absorb Elements': { gatilho:'corpoQualquer', dados:[1,6], tipos:tiposElementais, uso:'encerrar', porCirculo:true, duracao:2 },
  'Ensnaring Strike': { gatilho:'arma', uso:'prender', duracao:10 },
  'Hail of Thorns': { gatilho:'distancia', uso:'gasto', duracao:10 },
  'Lightning Arrow': { gatilho:'distancia', uso:'gasto', duracao:10 },
  'Bestow Curse': { gatilho:'marca', dados:[1,8], tipo:'necrótico', opcoes:['Dano necrótico adicional','Desvantagem em testes e resistências de atributo','Desvantagem em ataques contra você','Resistência para agir','Outro efeito'] },
  'Elemental Bane': { gatilho:'elemento', dados:[2,6], tipos:tiposElementais, uso:'primeiroElemento', duracao:10 },
  'Flame Arrows': { gatilho:'municao', dados:[1,6], tipo:'de fogo', alvoPessoal:true, duracao:600 }
};

export const nomeOriginal = magia => magia?.original?.replaceAll('’', "'");
export const modeloBuff = magia => Object.hasOwn(modelos, nomeOriginal(magia)) ? modelos[nomeOriginal(magia)] : null;
export const tiposBuff = [...tiposElementais, 'contundente','cortante','perfurante','de força','de veneno','necrótico','psíquico','radiante'];
export const gatilhosPersonalizados = { corpo:'Acerto com arma corpo a corpo', arma:'Qualquer acerto com arma', geral:'Qualquer jogada de ataque' };
export const nomeAlvo = valor => String(valor || '').trim().slice(0, 48);
export const alvoIgual = (a, b) => Boolean(a && b && a.toLocaleLowerCase('pt-BR') === b.toLocaleLowerCase('pt-BR'));
export const flageloAfeta = (efeito, alvo, tipo) => efeito.original === 'Elemental Bane' && efeito.buff.tipo === tipo &&
  efeito.reuso?.alvos.some(nome => alvoIgual(nome, alvo));
export const maldicaoDoAlvo = (estado,alvo) => estado.efeitos.find(e=>e.id==='srd14-bestow-curse'&&
  (e.reuso?.alvos?.length?e.reuso.alvos.some(n=>alvoIgual(n,alvo)):alvoIgual(e.buff?.alvo,alvo)))?.buff;
export const quantidade = (valor, minimo, maximo, padrao = minimo) =>
  Number.isFinite(Number(valor)) && valor !== '' && valor != null ? Math.max(minimo, Math.min(maximo, Math.trunc(Number(valor)))) : padrao;

export function modeloPersonalizado(dados) {
  if (!dados || !Object.hasOwn(gatilhosPersonalizados, dados.gatilho) || !tiposBuff.includes(dados.tipo)) return null;
  const lados = Number(dados.lados);
  if (![4,6,8,10,12,20].includes(lados)) return null;
  return { gatilho:dados.gatilho, tipo:dados.tipo, lados, dados:quantidade(dados.dados, 1, 20), umaVez:dados.umaVez === true,
    alvo:nomeAlvo(dados.alvo) };
}

export function modeloDoEfeito(magia, personalizado) {
  const proprio = modeloBuff(magia);
  if (proprio || !personalizado) return proprio;
  return { gatilho:personalizado.gatilho, tipo:personalizado.tipo, dados:[personalizado.dados, personalizado.lados],
    uso:personalizado.umaVez ? 'gasto' : '', personalizado:true };
}

export function dadosBuff(magia, dados = {}, personalizado) {
  const modelo = modeloDoEfeito(magia, personalizado);
  if (!modelo) return null;
  return {
    circulo: quantidade(dados.circulo, magia.nivel, 9),
    tipo: modelo.tipos?.includes(dados.tipo) ? dados.tipo : modelo.tipos?.[0] || modelo.tipo || '',
    alvo: nomeAlvo(dados.alvo),
    escolha: modelo.opcoes?.includes(dados.escolha) ? dados.escolha : modelo.opcoes?.[0] || '',
    arma: String(dados.arma || '').slice(0, 48),
    origem: String(dados.origem || '').slice(0, 24),
    pessoal: dados.pessoal !== false,
    estado: modelo.uso && ['gasto','queimando','espera'].includes(dados.estado) ? dados.estado : '',
    municao: nomeOriginal(magia) === 'Flame Arrows' ? quantidade(dados.municao, 0, 30, 12) : 0,
    cd: quantidade(dados.cd, 1, 35, 10),
    ...(nomeOriginal(magia)==='Bestow Curse'&&['for','des','con','int','sab','car'].includes(dados.atributo)?{atributo:dados.atributo}:{})
  };
}

export function regrasBuffAtivo(efeitos, ficha, ataque) {
  return efeitos.filter(efeito => {
    const { modelo, buff, original } = efeito;
    if (buff.estado || !buff.pessoal || (modelo.equipamento && buff.arma !== (ataque.armaId || ficha.arma))) return false;
    if (modelo.armaComum && (ataque.armaMagica ?? ficha.bonusArma > 0)) return false;
    if (original === 'Shillelagh' && !['clava','bordao','bordao2'].includes(ataque.armaBase || ficha.arma)) return false;
    if (modelo.personalizado && buff.alvo && !alvoIgual(buff.alvo, ataque.alvo)) return false;
    if (modelo.gatilho === 'geral') return true;
    if (original === 'Bestow Curse' && buff.escolha !== 'Dano necrótico adicional') return false;
    if (modelo.gatilho === 'elemento') return (ataque.tipos || [ataque.tipo]).includes(buff.tipo) &&
      flageloAfeta(efeito, ataque.alvo, buff.tipo) && !efeito.reuso?.alvosUsados?.some(alvo => alvoIgual(alvo,ataque.alvo));
    if (modelo.gatilho === 'marca') return alvoIgual(buff.alvo, ataque.alvo);
    if (modelo.gatilho === 'perto') return ataque.corpo || ataque.perto;
    if (modelo.gatilho === 'corpoQualquer') return ataque.corpo || ataque.ataqueCorpoACorpo;
    if (!ataque.arma) return false;
    if (modelo.gatilho === 'marcaArma') return alvoIgual(buff.alvo, ataque.alvo);
    if (modelo.gatilho === 'corpo') return ataque.corpo;
    if (modelo.gatilho === 'distancia') return !ataque.corpo;
    if (modelo.gatilho === 'escolhido') return ataque.zephyr;
    if (modelo.gatilho === 'municao') return ataque.municao && buff.municao > 0;
    return true;
  });
}

export function danoDosBuffs(efeitos, ataque, rng) {
  const extras = [];
  const mudancas = [];
  const notas = [];
  for (const { magia, modelo, buff, original, reuso } of efeitos) {
    if (modelo.gatilho === 'escolhido') mudancas.push({ id:magia.id, estado:'gasto' });
    if (modelo.gatilho === 'municao') mudancas.push({ id:magia.id, municao:buff.municao - 1, encerrar:buff.municao <= 1 });
    if (original === 'Lightning Arrow') mudancas.push({id:magia.id,estado:'gasto'});
    if (!ataque.acerto) continue;
    if (modelo.dados && !(original === 'Guardian of Nature' && buff.escolha !== 'Besta Primitiva')) {
      const [base, lados] = modelo.dados;
      const nivel = buff.circulo;
      const adicional = modelo.porCirculo ? nivel - magia.nivel : modelo.escala === 'pares' ?
        Math.floor((nivel - magia.nivel) / 2) : modelo.escala === 'elemental' ? Number(nivel >= 5) + Number(nivel >= 7) : 0;
      const reducao = buff.escolha === 'Reduzir';
      const dados = Array.from({ length:(base + adicional) * (ataque.critico && !reducao && original !== 'Elemental Bane' ? 2 : 1) },
        () => 1 + Math.floor(rng() * lados));
      const tipo = buff.tipo || ataque.tipo;
      const valor = dados.reduce((soma, dado) => soma + dado, 0);
      extras.push({ nome:magia.nome, tipo, dado:lados, dados, valor:reducao ? -valor : valor });
    }
    if (modelo.uso === 'primeiroElemento') {
      mudancas.push({id:magia.id,reuso:{alvosUsados:[...(reuso.alvosUsados || []),ataque.alvo]}});
    } else if (modelo.uso === 'prender') {
      const testes = Array.from({length:ataque.alvoGrande ? 2 : 1}, () => 1 + Math.floor(rng() * 20));
      const resultado = Math.max(...testes) + quantidade(ataque.modFor, -20, 30, 0);
      const falhou = resultado < buff.cd;
      notas.push(magia.nome + ' · Força ' + resultado + ' vs. CD ' + buff.cd + (falhou ? ' · Alvo impedido' : ' · Resistiu'));
      mudancas.push({ id:magia.id, encerrar:!falhou, reuso:{alvos:[ataque.alvo || 'Alvo atingido']}, estado:'gasto' });
    } else if (modelo.uso && modelo.gatilho !== 'escolhido' && original !== 'Lightning Arrow') {
      mudancas.push({ id:magia.id, encerrar:modelo.uso === 'encerrar', estado:modelo.uso === 'queimando' ? 'queimando' : 'gasto',
        ...(modelo.uso === 'queimando' ? { alvo:ataque.alvo || 'Alvo atingido' } : {}) });
    }
  }
  return { extras, mudancas, notas };
}

export function bonusFixoDeArma(efeitos) {
  return Math.max(0, ...efeitos.map(({modelo,buff}) => {
    if (modelo.fixo === 'magica') return 1 + Number(buff.circulo >= 4) + Number(buff.circulo >= 6);
    if (modelo.escala === 'elemental') return 1 + Number(buff.circulo >= 5) + Number(buff.circulo >= 7);
    return 0;
  }));
}
