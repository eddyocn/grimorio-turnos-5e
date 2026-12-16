import { alvoIgual, nomeAlvo } from './dano-buffs.mjs';

export const rotulosCondicoes = {
  amedrontado:'Amedrontado',enfeiticado:'Enfeitiçado',impedido:'Impedido',atordoado:'Atordoado',
  incapacitado:'Incapacitado',caido:'Caído',cego:'Cego',envenenado:'Envenenado',paralisado:'Paralisado',
  inconsciente:'Inconsciente',petrificado:'Petrificado',agarrado:'Agarrado',semReacoes:'Sem reações',
  deslocamentoZero:'Deslocamento zero',surdo:'Surdo',destacado:'Destacado por Fogo das Fadas',perdicao:'Perdição'
};

const efeitosPorCondicao = {
  amedrontado:['presencaIntimidante','medoAnjo','medoDragao','palavrasTerror'],
  enfeiticado:['encantadoGlamour','segredosSombra','olharHipnotico','naturezaCB','ordemCB'],
  impedido:['fogo'],agarrado:['primalAgarrado'],
  atordoado:['atordoadoMonge','atordoamentoPsi'],
  incapacitado:['olharHipnotico','estaseMomentanea'],
  deslocamentoZero:['olharHipnotico','estaseMomentanea'],
  cego:['cegoInfusao'],
  envenenado:['maosDano']
};

const duracoesPorCondicao = {
  amedrontado:600,enfeiticado:4800,impedido:600,atordoado:10,incapacitado:600,caido:null,cego:600,
  envenenado:600,paralisado:600,inconsciente:600,petrificado:600,agarrado:null,semReacoes:2,deslocamentoZero:600,
  surdo:600,destacado:600,perdicao:600
};

const controle = {
  'Hold Person': {id:'srd14-hold-person',origem:'imobilizarPessoa',teste:'sab',tipo:'paralisado',maximo:1,
    maximoPorCirculo:true,repete:true,concentracao:true,orientacao:'Inclua somente humanoides visíveis e no alcance. Em círculos superiores, os alvos devem estar a até 9 m uns dos outros.'},
  'Hold Monster': {id:'srd14-hold-monster',origem:'imobilizarMonstro',teste:'sab',tipo:'paralisado',maximo:1,
    maximoPorCirculo:true,repete:true,concentracao:true,orientacao:'Inclua criaturas visíveis e no alcance. A magia não afeta mortos-vivos. Em círculos superiores, os alvos devem estar a até 9 m uns dos outros.'},
  'Blindness/Deafness': {id:'srd14-blindness-deafness',origem:'cegueiraSurdez',teste:'con',tipo:'cego',maximo:1,
    maximoPorCirculo:true,repete:true,escolherCondicao:true,orientacao:'Inclua criaturas visíveis e no alcance e escolha cegueira ou surdez para cada alvo.'},
  'Faerie Fire': {id:'srd14-faerie-fire',origem:'fogoDasFadas',teste:'des',tipo:'destacado',area:true,
    concentracao:true,orientacao:'Inclua as criaturas na área da magia. Ataques contra alvos destacados têm vantagem quando o atacante os vê.'},
  Bane: {id:'srd14-bane',origem:'perdicao',teste:'car',tipo:'perdicao',maximo:3,maximoPorCirculo:true,
    concentracao:true,orientacao:'Inclua as criaturas visíveis e no alcance. Em caso de falha, o alvo subtrai 1d4 dos ataques e resistências.'},
  'Hypnotic Pattern': {id:'srd14-hypnotic-pattern',origem:'padraoHipnotico',teste:'sab',tipo:'enfeiticado',area:true,
    concentracao:true,terminaComDano:true,orientacao:'Inclua somente criaturas na área que viram o padrão. Marque as imunes a Enfeitiçado, se houver.'}
};
const controlePorOrigem = new Map(Object.values(controle).map(perfil => [perfil.origem,perfil]));

export function perfilControleMagia(magia){
  const nome=magia?.original;
  if(!Object.hasOwn(controle,nome)) return null;
  const {tipo,...perfil}=controle[nome];
  return {...perfil,condicaoAplicada:tipo,dados:[0,1],tipo:'psíquico',somenteTeste:true};
}

export function encerrarControleDeMagia(efeitos,id){
  for(const chave of Object.keys(efeitos)){
    const [, , origem]=chave.split(':');
    if(chave.startsWith('condicaoCriatura:')&&controlePorOrigem.get(origem)?.id===id) delete efeitos[chave];
  }
}

export function encerrarControlePorDano(efeitos,alvo){
  for(const [id,efeito] of Object.entries(efeitos)){
    if(!alvoIgual(alvo,efeito.alvo)) continue;
    if(identificarCondicao(id,efeito.alvo)?.magia?.terminaComDano) delete efeitos[id];
  }
}
const prefixo = 'condicaoCriatura';
const parteAlvo = nome => nomeAlvo(nome).toLocaleLowerCase('pt-BR');

export function efeitoDeCondicao(tipo,origem,alvo,rodadas,dado){
  return {id:[prefixo,tipo,origem,parteAlvo(alvo)].join(':'),alvo:nomeAlvo(alvo),rodadas,dado};
}

export function identificarCondicao(id,alvo){
  const [prefixoId,tipo,origem,...nomes]=id.split(':');
  if(prefixoId!==prefixo||!Object.hasOwn(rotulosCondicoes,tipo)||!/^[-a-zA-Z]{1,36}$/.test(origem)||!alvo||nomes.join(':')!==parteAlvo(alvo))
    return null;
  return {tipo,origem,rodadas:duracoesPorCondicao[tipo],magia:controlePorOrigem.get(origem)};
}

export function condicoesDaCriatura(efeitos,nome){
  const condicoes = new Set();
  if(!nome) return condicoes;
  for(const [id,e] of Object.entries(efeitos)){
    if(!alvoIgual(e.alvo,nome)) continue;
    const origem = id.split(':')[0];
    const registrada = identificarCondicao(id,e.alvo);
    if(registrada){
      condicoes.add(registrada.tipo);
      if(registrada.magia?.terminaComDano){condicoes.add('incapacitado'); condicoes.add('deslocamentoZero');}
    }
    for(const [condicao,origens] of Object.entries(efeitosPorCondicao)){
      if(origens.includes(origem)) condicoes.add(condicao);
    }
    if(id==='panache'&&!e.dado) condicoes.add('enfeiticado');
    if(id==='abjuracaoArcana'&&e.dado) condicoes.add('incapacitado');
  }
  if(['paralisado','atordoado','inconsciente','petrificado'].some(tipo=>condicoes.has(tipo))){
    condicoes.add('incapacitado');
    condicoes.add('deslocamentoZero');
  }
  if(condicoes.has('inconsciente')) condicoes.add('caido');
  if(condicoes.has('impedido')||condicoes.has('agarrado')) condicoes.add('deslocamentoZero');
  return condicoes;
}

export function ataqueContraCriatura(condicoes,perto,visivel=true){
  const favor=['cego','impedido','atordoado','paralisado','inconsciente','petrificado'].filter(tipo=>condicoes.has(tipo));
  if(condicoes.has('caido')&&perto) favor.push('caido');
  if(visivel&&condicoes.has('destacado')) favor.push('destacado');
  return {
    vantagem:favor.map(tipo=>rotulosCondicoes[tipo]),
    desvantagem:[...(!visivel?['Alvo fora da visão']:[]),...(condicoes.has('caido')&&!perto?['Caído · atacante a mais de 1,5 m']:[])],
    critico:perto&&(condicoes.has('paralisado')||condicoes.has('inconsciente'))
  };
}

export function penaDeAtaqueDaCriatura(condicoes,veFonteMedo){
  const tipos=['cego','impedido','caido','envenenado'].filter(tipo=>condicoes.has(tipo));
  if(veFonteMedo&&condicoes.has('amedrontado')) tipos.push('amedrontado');
  return tipos.map(tipo=>rotulosCondicoes[tipo]);
}

export function falhaAutomaticaDaCriatura(condicoes,atributo){
  if(!['for','des','Força','Destreza'].includes(atributo)) return '';
  const tipo=['atordoado','paralisado','petrificado','inconsciente'].find(tipo=>condicoes.has(tipo));
  return tipo?rotulosCondicoes[tipo]:'';
}

export const modoConformeCondicoes=(modo,vantagem,desvantagem)=>{
  const favor=Boolean(vantagem||modo==='vantagem');
  const contra=Boolean(desvantagem||modo==='desvantagem');
  return favor===contra?'normal':favor?'vantagem':'desvantagem';
};
