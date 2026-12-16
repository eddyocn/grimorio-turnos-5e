import { modoConformeCondicoes } from './condicoes-combate-2014.mjs';
import { coresPrismaticas, eventosPorMagia, objetosAnimados, perfisNovos } from './dano-perfis-2014.mjs';
export { objetosAnimados } from './dano-perfis-2014.mjs';

// Perfis de dano imediato da 5e de 2014. Efeitos além do dano aparecem na descrição da magia.
const modelos = {
  ...perfisNovos,
  'Acid Splash': { dados:[1,6], tipo:'ácido', teste:'des', maximo:2 },
  'Chill Touch': { dados:[1,8], tipo:'necrótico', teste:'ataque' },
  'Eldritch Blast': { dados:[1,10], tipo:'de força', teste:'ataque', raiosPorNivel:true },
  'Fire Bolt': { dados:[1,10], tipo:'de fogo', teste:'ataque' },
  'Mind Sliver': { dados:[1,6], tipo:'psíquico', teste:'int' },
  'Poison Spray': { dados:[1,12], tipo:'de veneno', teste:'con' },
  'Ray of Frost': { dados:[1,8], tipo:'de frio', teste:'ataque' },
  'Sacred Flame': { dados:[1,8], tipo:'radiante', teste:'des' },
  'Shocking Grasp': { dados:[1,8], tipo:'elétrico', teste:'ataque' },
  Thunderclap: { dados:[1,6], tipo:'trovejante', teste:'con', area:true },
  'Toll the Dead': { dados:[1,8], tipo:'necrótico', teste:'sab', dadoFerido:12 },
  'Word of Radiance': { dados:[1,6], tipo:'radiante', teste:'con', area:true },
  'Burning Hands': { dados:[3,6], tipo:'de fogo', teste:'des', area:true, metade:true, porCirculo:1 },
  'Chromatic Orb': { dados:[3,8], tipos:['ácido','de frio','de fogo','elétrico','de veneno','trovejante'], teste:'ataque', porCirculo:1 },
  'Dissonant Whispers': { dados:[3,6], tipo:'psíquico', teste:'sab', metade:true, porCirculo:1 },
  'Guiding Bolt': { dados:[4,6], tipo:'radiante', teste:'ataque', porCirculo:1 },
  'Inflict Wounds': { dados:[3,10], tipo:'necrótico', teste:'ataque', porCirculo:1, corpo:true },
  'Magic Missile': { dados:[1,4], tipo:'de força', teste:'direto', dardos:3 },
  'Ray of Sickness': { dados:[2,8], tipo:'de veneno', teste:'ataque', porCirculo:1 },
  'Flame Blade': { dados:[3,6], tipo:'de fogo', teste:'ataque', corpo:true, porDoisCirculos:1, somenteEfeito:true },
  Thunderwave: { dados:[2,8], tipo:'trovejante', teste:'con', area:true, metade:true, porCirculo:1 },
  'Scorching Ray': { dados:[2,6], tipo:'de fogo', teste:'ataque', raios:3 },
  Shatter: { dados:[3,8], tipo:'trovejante', teste:'con', area:true, metade:true, porCirculo:1 },
  'Spiritual Weapon': { dados:[1,8], tipo:'de força', teste:'ataque', somaAtributo:true, porDoisCirculos:1 },
  Fireball: { dados:[8,6], tipo:'de fogo', teste:'des', area:true, metade:true, porCirculo:1 },
  'Lightning Bolt': { dados:[8,6], tipo:'elétrico', teste:'des', area:true, metade:true, porCirculo:1 },
  'Cone of Cold': { dados:[8,8], tipo:'de frio', teste:'con', area:true, metade:true, porCirculo:1 },
  'Vicious Mockery': { dados:[1,4], tipo:'psíquico', teste:'sab' },
  Frostbite: { dados:[1,6], tipo:'de frio', teste:'con' },
  'Sword Burst': { dados:[1,6], tipo:'de força', teste:'des', area:true },
  'Create Bonfire': { dados:[1,8], tipo:'de fogo', teste:'des', area:true },
  'Produce Flame': { dados:[1,8], tipo:'de fogo', teste:'ataque' },
  Catapult: { dados:[3,8], tipo:'contundente', teste:'des', porCirculo:1 },
  'Earth Tremor': { dados:[1,6], tipo:'contundente', teste:'des', area:true, porCirculo:1 },
  'Witch Bolt': { dados:[1,12], tipo:'elétrico', teste:'ataque', porCirculo:1 },
  'Aganazzar’s Scorcher': { dados:[3,8], tipo:'de fogo', teste:'des', area:true, metade:true, porCirculo:1 },
  'Mind Spike': { dados:[3,8], tipo:'psíquico', teste:'sab', metade:true, porCirculo:1 },
  'Tasha’s Mind Whip': { dados:[3,6], tipo:'psíquico', teste:'int', maximoPorCirculo:true, metade:true },
  'Erupting Earth': { dados:[3,12], tipo:'contundente', teste:'des', area:true, metade:true, porCirculo:1 },
  'Tidal Wave': { dados:[4,8], tipo:'contundente', teste:'des', area:true, metade:true },
  Blight: { dados:[8,8], tipo:'necrótico', teste:'con', metade:true, porCirculo:1 },
  'Vitriolic Sphere': { dados:[10,4], tipo:'ácido', teste:'des', area:true, metade:true, porCirculo:2 },
  'Synaptic Static': { dados:[8,6], tipo:'psíquico', teste:'int', area:true, metade:true },
  'Circle of Death': { dados:[8,6], tipo:'necrótico', teste:'con', area:true, metade:true, porCirculo:2 },
  Disintegrate: { dados:[10,6], tipo:'de força', teste:'des', porCirculo:3, fixo:40 },
  'Finger of Death': { dados:[7,8], tipo:'necrótico', teste:'con', metade:true, fixo:30 },
  Sunburst: { dados:[12,6], tipo:'radiante', teste:'con', area:true, metade:true },
  'Psychic Scream': { dados:[14,6], tipo:'psíquico', teste:'int', maximo:10, metade:true }
};

export const nomesResistencia = { for:'Força', des:'Destreza', con:'Constituição', int:'Inteligência', sab:'Sabedoria', car:'Carisma' };
export const maximoAlvos = 50;
export const textoDefesa = { normal:'Normal', resistente:'Resistência', vulneravel:'Vulnerabilidade', imune:'Imunidade' };
export const ajustarDefesa = (bruto, defesa) => defesa === 'imune' ? 0 : defesa === 'resistente' ? Math.floor(bruto / 2) :
  defesa === 'vulneravel' ? bruto * 2 : bruto;
export const modeloDanoMagia = magia => magia && Object.hasOwn(modelos, magia.original) ? modelos[magia.original] : null;
export const eventosDeDano = magia => magia && Object.hasOwn(eventosPorMagia, magia.original) ? eventosPorMagia[magia.original] : [];
export const perfilDeEvento = (magia, evento) => evento?.perfil || modeloDanoMagia(magia);
export const tiposDoPerfil = perfil => [perfil, ...(perfil?.adicionais || [])].flatMap(item => item?.tipos || (item?.tipo ? [item.tipo] : []));
export const tiposPrismaticos = coresPrismaticas.map(([,tipo])=>tipo).filter(Boolean);
export const maximoDoPerfil = (perfil, adicional = 0) => perfil
  ? perfil.maximoPorCirculo ? (perfil.maximo || 1) + adicional : perfil.maximo || (perfil.area || perfil.quantidadeOpcional ? maximoAlvos : 1)
  : 1;
export const conjuracaoTemDano = magia => Boolean(modeloDanoMagia(magia) || eventosDeDano(magia).length ||
  /\bdano\b/i.test((magia?.efeito || '') + ' ' + (magia?.descricao || '')));

const escalasTruque = nivel => 1 + [5,11,17].filter(faixa => nivel >= faixa).length;
const inteiro = (valor, min, max, fallback) => valor == null || valor === '' || !Number.isFinite(Number(valor)) ?
  fallback : Math.max(min, Math.min(max, Math.trunc(Number(valor))));
const sinal = n => n < 0 ? '−' + Math.abs(n) : '+' + n;

export function quantidadeDeRaios(modelo, nivelTotal, circulo) {
  if (modelo.raiosPorNivel) return escalasTruque(nivelTotal);
  return modelo.raios ? modelo.raios + (modelo.criticoMin ? 0 : Math.max(0, circulo - 2)) : 0;
}

export function linhasDanoRegistrado(alvos = []) {
  return alvos.slice(0, maximoAlvos).flatMap((item, i) => {
    const valor = inteiro(item.dano, 0, 9999, null);
    if (valor === null) return [];
    const alvo=String(item.nome || '').trim().slice(0,48);
    return [{ nome:alvo || 'Alvo ' + (i + 1), alvo, valor, detalhe:'Dano resolvido na mesa.', dano:true }];
  });
}

export function rolarDanoMagia(magia, regras, conjuracao, opcoes, circulo, rng) {
  const modelo = opcoes.perfil || modeloDanoMagia(magia);
  if (!modelo) {
    return { linhas: linhasDanoRegistrado(opcoes.danoManual), nota:'' };
  }
  if (modelo.opcional && opcoes.semImpacto) return {linhas:[],nota:'O efeito fica disponível depois da conjuração.',cargasUsadas:0};
  if (modelo.prisma) return rolarLequePrismatico(magia,regras,conjuracao,opcoes,circulo,rng);
  if (modelo.repeticoes) {
    const alvos = opcoes.alvosMagia?.length ? opcoes.alvosMagia : [{}];
    const fases = Array.from({length:modelo.repeticoes}, (_,i) => alvos.filter(alvo =>
      (alvo.grupo || '1') === String(i+1) || alvo.grupo === 'ambos'));
    let usouAlquimia = false;
    let cargasUsadas = 0;
    const linhas = fases.flatMap((grupo,i) => {
      if (!grupo.length) return [];
      cargasUsadas++;
      const origem = usouAlquimia ? {...conjuracao,bonusAlquimia:0} : conjuracao;
      const resultado = rolarDanoMagia(magia,regras,origem,{
        ...opcoes,perfil:{...modelo,repeticoes:0},alvosMagia:grupo
      },circulo,rng);
      usouAlquimia ||= resultado.usouAlquimia;
      return resultado.linhas.map(linha=>({...linha,nome:linha.nome + ' · Meteoro ' + (i+1)}));
    });
    return {linhas,nota:'Cada meteoro tem sua própria explosão e resistência.',usouAlquimia,cargasUsadas};
  }
  const adicionalCirculo = Math.max(0, circulo - magia.nivel);
  const truque = !magia.nivel;
  const raios = quantidadeDeRaios(modelo, regras.nivelTotal, circulo);
  const fornecidos = opcoes.alvosMagia || [];
  const totalDardos = modelo.dardos ? modelo.dardos + adicionalCirculo : 0;
  const quantidadeAlvos = opcoes.meta?.id === 'geminada' || opcoes.duploMF && fornecidos.length>=2 ? 2 : raios || inteiro(fornecidos.length, 1,
    totalDardos || (modelo.objetos ? 10 + 2*adicionalCirculo : maximoDoPerfil(modelo, adicionalCirculo)), 1);
  const objetoDe = alvo => Object.hasOwn(objetosAnimados,alvo.tamanhoObjeto) ? objetosAnimados[alvo.tamanhoObjeto] : objetosAnimados.Minúsculo;
  if (modelo.objetos && Array.from({length:quantidadeAlvos}, (_,i)=>objetoDe(fornecidos[i] || {}).peso)
      .reduce((soma,peso)=>soma+peso,0) > 10 + 2 * adicionalCirculo) {
    throw Error('A combinação de tamanhos excede o total de objetos permitido nesse círculo.');
  }
  const dardosPorAlvo = totalDardos && Array.from({ length: quantidadeAlvos }, (_, i) =>
    inteiro(fornecidos[i]?.dardos, 1, totalDardos, i === 0 ? totalDardos - quantidadeAlvos + 1 : 1));
  if (dardosPorAlvo && dardosPorAlvo.reduce((a, b) => a + b, 0) !== totalDardos) {
    throw Error('Distribua os ' + totalDardos + ' dardos entre os alvos.');
  }
  const dado = lados => 1 + Math.floor(rng() * lados);
  const soma = valores => valores.reduce((total, valor) => total + valor, 0);
  const ataques = modelo.teste === 'ataque';
  const direto = modelo.teste === 'direto';
  const partes = [modelo, ...(modelo.adicionais || [])];
  const tipoDe = parte => parte.tipos?.includes(opcoes.tipoDano) ? opcoes.tipoDano : parte.tipo || parte.tipos[0];
  const tipos = partes.map(tipoDe);
  const meta = opcoes.meta;
  const transformar = tipo => meta?.id === 'transmutada' && tipo === meta.de ? meta.para :
    opcoes.tipoEscribaMF && tipo===tipos[0] ? opcoes.tipoEscribaMF : tipo;
  const tipoBase = transformar(tipos[0]);
  const escala = tipos.includes(opcoes.tipoEscala) ? opcoes.tipoEscala : tipos[0];
  const primeiro = fornecidos[0] || {};
  if (modelo.caos) {
    const nomes = fornecidos.map(alvo => String(alvo.nome || '').trim().toLowerCase()).filter(Boolean);
    if (new Set(nomes).size !== nomes.length) throw Error('O Raio do Caos só pode atingir cada alvo uma vez.');
  }
  const impacto = modelo.impacto && rolarDanoMagia(magia, regras, conjuracao, {
    ...opcoes, perfil:modelo.impacto, alvosMagia:[{ nome:primeiro.nome, ca:primeiro.ca, perto:primeiro.perto,
      defesa:primeiro.defesaImpacto, modo:primeiro.modoImpacto, defesas:primeiro.defesas }]
  }, circulo, rng).linhas[0];
  let alquimiaDisponivel = conjuracao.bonusAlquimia || 0;
  const rolarPartes = (multiplicador, alvo, sucessoEspecial) => partes.map((parte, i) => {
    const tipo = transformar(tipos[i]);
    const objeto = modelo.objetos ? objetoDe(alvo) : null;
    const [dadosBase,dadoBase] = objeto?.dados || parte.dados;
    const adicional = (modelo.escalarTipo ? tipos[i] === escala ? modelo.porCirculo : 0 : parte.porCirculo) || 0;
    const q = sucessoEspecial ? modelo.dadosSucesso + adicional * adicionalCirculo :
      (truque && !raios && !modelo.semEscalaTruque ? escalasTruque(regras.nivelTotal) : 1) * dadosBase + adicional * adicionalCirculo +
      Math.floor(adicionalCirculo / 2) * (parte.porDoisCirculos || 0) + (opcoes.condicao ? (parte.dadosCondicao || 0) : 0);
    const lados = parte.dadoFerido && alvo.ferido ? parte.dadoFerido : dadoBase;
    const quantos = Math.min(q, parte.maximoDados || Infinity) * multiplicador;
    const maximoCB = quantos>0&&opcoes.maximizarTipoCB?.(tipo,alvo);
    const dados = Array.from({length:quantos}, () => opcoes.maximizarDanoMF||maximoCB?lados:dado(lados));
    const rerrolados = [];
    if (meta?.potencializar && meta.restantes) {
      const menores = dados.map((valor, indice) => ({valor,indice})).filter(item => 2*item.valor < lados + 1)
        .sort((a,b) => a.valor-b.valor).slice(0,meta.restantes);
      for (const {valor,indice} of menores) {
        dados[indice] = dado(lados);
        rerrolados.push(valor + '→' + dados[indice]);
      }
      meta.restantes -= menores.length;
      if (menores.length) meta.usouPotencializada = true;
    }
    const alquimia = !modelo.objetos && !parte.somenteTeste && ['ácido','de fogo','necrótico','de veneno'].includes(tipo) ? alquimiaDisponivel : 0;
    alquimiaDisponivel -= alquimia;
    const mf = !parte.somenteTeste && q>0 ? opcoes.bonusRolagemMF?.({tipo,lados,dados}) : null;
    const bonus = (objeto?.fixo || 0) + (parte.somaAtributo ? conjuracao.atributoMagia : 0) + (parte.fixo || 0) +
      (parte.fixoPorCirculo || 0) * circulo + Number(Boolean(totalDardos)) + alquimia + (mf?.valor||0);
    const texto = dados.length ? dados.length + 'd' + lados + ' [' + dados.join(', ') + ']' + (bonus ? ' ' + sinal(bonus) : '') +
      (rerrolados.length ? ' · Potencializada [' + rerrolados.join(', ') + ']' : '') : String(bonus);
    return { tipo, dados, lados, total:Math.max(0, soma(dados) + bonus), texto:texto+(mf?.nota?' · '+mf.nota:''), alquimia };
  });
  const danoComum = ataques || modelo.distancia || modelo.dadosSucesso ? null : rolarPartes(1, primeiro);
  const textoDano = rolagem => rolagem.map(item => item.texto + (rolagem.length > 1 ? ' ' + item.tipo : '')).join(' + ');
  const resolverAlvo = i => {
    const alvo = fornecidos[i] || {};
    const nome = String(alvo.nome || '').trim().slice(0,48) || 'Alvo ' + (raios ? 1 : i + 1);
    if(modelo.condicaoAplicada&&alvo.imuneControle) return {nome,alvo:nome,valor:0,imuneControle:true,estado:'Imune à condição'};
    const defeito = alvo.defesa;
    const ca = inteiro(alvo.ca ?? opcoes.ca, 1, 40, 16)+(ataques&&alvo.meiaCobertura&&!opcoes.ignorarMeiaCobertura?2:0);
    const modificador = ataques ? modelo.objetos ? objetoDe(alvo).acerto : conjuracao.acertoMagia : inteiro(alvo.mod, -20, 30, 0);
    const original = alvo.modo || opcoes.modo;
    const ajusteModo = direto ? null : opcoes.ajustarModo?.({alvo:alvo.nome,ataques,modo:original,perto:alvo.perto,extraplanar:alvo.extraplanar,atributo:modelo.teste});
    const elevada = !ataques && meta?.id === 'elevada' && meta.alvos.includes(i);
    const cuidadosa = !ataques && meta?.id === 'cuidadosa' && meta.alvos.includes(i);
    const esculpido = !ataques && modelo.area && opcoes.esculpirMF?.includes(i);
    const modoAjustado = ajusteModo?.modo || original;
    const condicoes = !direto&&opcoes.condicoesDaRolagem?.(alvo,modelo,ataques);
    const vantagemExtra=modoAjustado==='vantagem'||original==='desvantagem'&&modoAjustado==='normal';
    const desvantagemExtra=modoAjustado==='desvantagem'||original==='vantagem'&&modoAjustado==='normal';
    const modo=modoConformeCondicoes(original,vantagemExtra||condicoes?.vantagem?.length,desvantagemExtra||elevada||condicoes?.desvantagem?.length);
    const falhaAutomatica=!ataques&&!direto&&opcoes.falhaSalvacao?.(alvo.nome,modelo.teste);
    const substituto = !direto&&!falhaAutomatica && opcoes.substituirD20MF?.({alvo,ataques,indice:i});
    const d20 = direto||falhaAutomatica ? [] : substituto ? [substituto] : opcoes.testesPrisma?.[i] || Array.from({length:modo === 'vantagem' || modo === 'desvantagem' ? 2 : 1}, () => dado(20));
    let natural = falhaAutomatica?0:modo === 'vantagem' ? Math.max(...d20) : Math.min(...d20);
    const bencao = ataques && !modelo.objetos && opcoes.bencao ? dado(4) : 0;
    const erraria = valor => valor < (modelo.criticoMin || 20) && (valor === 1 || valor + modificador + bencao < ca);
    let novaTentativa = '';
    if (ataques && !substituto && meta?.perseguir && !meta.usouPerseguidora && erraria(natural)) {
      const indice = d20.indexOf(natural);
      const novo = dado(20);
      meta.usouPerseguidora = true;
      novaTentativa = 'Magia Perseguidora [' + natural + '→' + novo + ']';
      const depois = d20.map((valor,i) => i === indice ? novo : valor);
      natural = modo === 'vantagem' ? Math.max(...depois) : Math.min(...depois);
    }
    if(ataques && !substituto && !modelo.objetos && opcoes.pisoAtaqueMF) natural=Math.max(natural,opcoes.pisoAtaqueMF);
    const criticoNatural = ataques && natural >= Math.min(modelo.criticoMin||20,opcoes.criticoDBA?.(alvo.nome)||20);
    const cb = direto||falhaAutomatica?null:opcoes.ajusteJogadaCB?.({alvo,ataques});
    const brutoTeste = natural + modificador + bencao + (cb?.valor||0);
    const bonusAtaque = ataques ? opcoes.ajustarAtaque?.({natural,total:brutoTeste,ca,critico:criticoNatural}) || 0 : 0;
    const mfAtaque = ataques && !modelo.objetos ? opcoes.ajusteAtaqueMF?.({natural,total:brutoTeste+bonusAtaque,ca,critico:criticoNatural,alvo:alvo.nome}) : null;
    const totalTeste = brutoTeste + bonusAtaque + (mfAtaque?.valor||0);
    const acertou = ataques && (criticoNatural || (natural !== 1 && totalTeste >= ca));
    const critico = criticoNatural||Boolean(acertou&&condicoes?.critico);
    const resistiu = !ataques && !direto && (esculpido || cuidadosa || !falhaAutomatica&&totalTeste >= conjuracao.cd);
    const passos = modelo.distancia ? inteiro(alvo.passos, 1, 50, 1) : 1;
    const metadeErro = ataques && !acertou && modelo.metadeErro;
    const rolagem = ataques && !acertou && !metadeErro ? [] :
      danoComum || rolarPartes(critico ? modelo.vezesCritico || 2 : passos, alvo, modelo.dadosSucesso && resistiu);
    const caos = modelo.caos && rolagem[0];
    const tiposCaos = caos ? caos.dados.map(d8 => modelo.tipos[d8 - 1]) : [];
    if (caos) {
      const extrasCaos = Array.from({length:(1 + adicionalCirculo) * (critico ? 2 : 1)}, () => dado(6));
      caos.tipo = tiposCaos.includes(opcoes.tipoDano) ? opcoes.tipoDano : tiposCaos[0];
      caos.total += soma(extrasCaos);
      caos.texto += ' + ' + extrasCaos.length + 'd6 [' + extrasCaos.join(', ') + ']';
    }
    let tipoPrincipal = caos ? caos.tipo : tipoBase;
    const dardos = dardosPorAlvo ? dardosPorAlvo[i] : 1;
    const grupos = new Map((caos ? [caos.tipo] : tipos.map(transformar)).map(tipo => [tipo, 0]));
    for (const item of rolagem) {
      const dano = item.total * dardos;
      const bruto = esculpido ? 0 : resistiu && !modelo.danoSempre && !modelo.dadosSucesso ? modelo.metade || opcoes.truquePotenteMF ? Math.floor(dano / 2) : 0 :
        metadeErro ? Math.floor(dano / 2) : dano;
      grupos.set(item.tipo, (grupos.get(item.tipo) || 0) + bruto);
    }
    const temDano = !modelo.somenteTeste && [...grupos.values()].some(pontos => pontos > 0);
    const nomeInformado = String(alvo.nome || '').trim();
    const toqueDBA=acertou?opcoes.toqueDBA?.({rolagem,grupos,critico}):null;
    if(toqueDBA) tipoPrincipal=toqueDBA.tipo;
    const defesaDoTipo = tipo => {
      const defesa = alvo.defesas?.[tipo] || (tipo === tipoPrincipal ? defeito : opcoes.defesas?.[tipo]);
      return opcoes.defesaEspecial?.(tipo,nomeInformado,defesa) || defesa;
    };
    const {extras = [], mudancas = [], efeitosDeClasse=[], focoCB=false, notas=[]} = !modelo.objetos && (acertou || temDano) ? opcoes.danosExtras?.({ acerto:true, critico, tipo:tipoPrincipal, corpo:modelo.corpo,
      tipos:[...grupos].filter(([tipo,pontos])=>ajustarDefesa(pontos,defesaDoTipo(tipo)) > 0).map(([tipo])=>tipo),
      ataqueCorpoACorpo:modelo.ataqueCorpoACorpo, testeDeDano:!ataques, perto:alvo.perto, alvo:nomeInformado }) || {} : {};
    for (const extra of extras) grupos.set(extra.tipo, (grupos.get(extra.tipo) || 0) + extra.valor);
    const vulneravel=acertou&&opcoes.vulnerabilidadeCB?.(nomeInformado);
    const porTipo = [...grupos].map(([elemento, pontos]) => {
      const defesa=defesaDoTipo(elemento);
      return [elemento,ajustarDefesa(pontos,defesa)*(vulneravel&&defesa!=='vulneravel'?2:1)];
    });
    const brutoTotal = soma(porTipo.map(([,pontos]) => pontos));
    const pv = inteiro(alvo.pv, modelo.minimoPV || 0, 9999, null);
    const valor = modelo.minimoPV && pv !== null ? Math.min(brutoTotal, pv - modelo.minimoPV) : brutoTotal;
    const estado = ataques ? (critico ? 'Crítico' : acertou ? 'Acertou' : metadeErro ? 'Errou · metade do dano' : 'Errou') :
      direto ? 'Dano direto' : resistiu ? 'Resistiu' : 'Falhou na resistência';
    const teste = direto ? '' : esculpido ? 'Sucesso automático · Esculpir Magias' : cuidadosa ? 'Sucesso automático · Magia Cuidadosa' : falhaAutomatica?'Falha automática · '+falhaAutomatica:
      (ataques ? 'Ataque mágico' : nomesResistencia[modelo.teste]) + ' · d20 [' + d20.join(', ') + '] ' +
      sinal(modificador) + (bencao ? ' +' + bencao + ' de Bênção' : '') + (bonusAtaque ? ' +' + bonusAtaque + ' de Ataque Guiado' : '') + ' = ' + totalTeste +
      (ataques ? ' · CA ' + ca : ' · CD ' + conjuracao.cd);
    const bonusAlquimia = soma(rolagem.map(item => item.alquimia));
    const saltou = Boolean(caos && caos.dados[0] === caos.dados[1]);
    const detalhe = [teste, ataques?opcoes.notaFocoInfusao:'', ajusteModo?.nota,...(condicoes?.vantagem||[]),...(condicoes?.desvantagem||[]), cb?.nota,toqueDBA?.nota, vulneravel?'Caminho para a Sepultura':null, novaTentativa,
      substituto?'Portento':'',mfAtaque?.nota,elevada ? 'Magia Elevada' : '',
      !modelo.somenteTeste && rolagem.length ? 'Dano ' + textoDano(rolagem) + (totalDardos ? ' × ' + dardos + ' dardos' : '') : '',
      bonusAlquimia ? 'Especialista Alquímico ' + sinal(bonusAlquimia) : '',
      caos ? 'Tipos rolados: ' + [...new Set(tiposCaos)].join(' ou ') + (saltou ? ' · Pode saltar' : '') : '',
      grupos.size > 1 ? porTipo.map(([tipo,pontos]) => pontos + ' ' + tipo).join(' + ') : '',
      defeito === 'resistente' && defesaDoTipo(tipoPrincipal) === 'normal' ? opcoes.notaDefesaEspecial||'Flagelo Elemental removeu a resistência' :
        Object.hasOwn(textoDefesa, defeito) && defeito !== 'normal' ? textoDefesa[defeito] + ' ao tipo de dano' : '',
      ...notas, ...extras.map(extra => extra.nome + ' ' + sinal(extra.valor) + ' ' + extra.tipo + ' (' + extra.dados.join(', ') + ')')].filter(Boolean).join(' · ');
    return { nome: raios ? nome + ' · Ataque ' + (i + 1) : nome, estado, valor, tipo:grupos.size === 1 ? tipoPrincipal : '', detalhe, dano:!modelo.somenteTeste, mudancas,danoPorTipo:Object.fromEntries(porTipo),
      resistiu, saltou, curaExtra:modelo.curaMetade ? Math.floor(valor / 2) : 0,
      alvo:nomeInformado,efeitosDeClasse:[...(ajusteModo?.efeitos||[]),...efeitosDeClasse],...(focoCB?{focoCB:true}:{}),
      ...(ataques ? { total: totalTeste, acerto: acertou, critico, canalAtaque:Boolean(bonusAtaque),
        ataqueCorporal:Boolean(modelo.ataqueCorpoACorpo||modelo.corpo) } : {}) };
  };
  const linhas = [];
  for (let i = 0; i < quantidadeAlvos; i++) {
    const linha = resolverAlvo(i);
    linhas.push(linha);
    if (modelo.caos && !linha.saltou) break;
  }
  const compartilhado = danoComum && quantidadeAlvos > 1 ? 'Rolagem de dano compartilhada: ' +
    textoDano(danoComum) + ' = ' + soma(danoComum.map(item => item.total)) + '.' : '';
  if (impacto) linhas.unshift({ ...impacto, nome:impacto.nome + ' · Lâmina' });
  return { linhas, nota:[modelo.orientacao, compartilhado].filter(Boolean).join(' '),
    usouAlquimia:Boolean(conjuracao.bonusAlquimia && !alquimiaDisponivel), cargasUsadas:modelo.maximoAtaques ? linhas.length : undefined };
}

function rolarLequePrismatico(magia,regras,conjuracao,opcoes,circulo,rng) {
  const alvoLista = opcoes.alvosMagia?.length ? opcoes.alvosMagia.slice(0,maximoAlvos) : [{}];
  const alvos = alvoLista.map((alvo,i)=>{
    const dados = Array.from({length:['vantagem','desvantagem'].includes(alvo.modo) ? 2 : 1},()=>1+Math.floor(rng()*20));
    const cor = Math.floor(rng()*8);
    const cores = cor === 7 ? [Math.floor(rng()*7),Math.floor(rng()*7)] : [cor];
    return { dados, cores, alvo:{...alvo,nome:alvo.nome || 'Alvo '+(i+1)}, linhas:[] };
  });
  for (const [cor,[nome,tipo]] of coresPrismaticas.entries()) {
    const grupo = alvos.flatMap(item=>item.cores.filter(id=>id===cor).map(()=>item));
    if (!grupo.length) continue;
    const resultado = rolarDanoMagia(magia,regras,{...conjuracao,bonusAlquimia:0},{
      ...opcoes,perfil:{dados:[tipo ? 10 : 0,6],tipo:tipo || 'radiante',teste:'des',area:true,metade:true,somenteTeste:!tipo},
      alvosMagia:grupo.map(item=>item.alvo), testesPrisma:grupo.map(item=>item.dados)
    },circulo,rng);
    resultado.linhas.forEach((linha,i)=>grupo[i].linhas.push({...linha,nome:linha.nome + ' · ' + nome,
      detalhe:linha.detalhe + (tipo ? '' : cor===5 ? ' · Verifique o impedimento.' : ' · Verifique a cegueira.')}));
  }
  return {linhas:alvos.flatMap(item=>item.linhas),nota:'Os raios de anil e violeta têm efeitos além do dano.'};
}
