import { criaturasSRD } from './criaturas-srd-2014.mjs';
import { vidaCriaturasSRD } from './pv-criaturas-srd-2014.mjs';
import { rolarDanoMagia } from './dano-magias.mjs';

const fisico = ['contundente','cortante','perfurante'];
export const tiposDeInvocacao = [...fisico,'ácido','de frio','de fogo','de força','elétrico','necrótico','de veneno','psíquico','radiante','trovejante'];

const arma = (nome, quantidade, dado, fixo, tipo, extras = {}) => ({
  nome, dados:[quantidade,dado], fixo, tipo, teste:'ataque', ...extras
});
const ataqueEspiritual = (nome, qtd, lado, fixo, tipo, extras = {}) =>
  arma(nome,qtd,lado,fixo,tipo,{usaConjuracao:true, somaCirculo:true, ...extras});
const salvar = (nome, qtd, lado, tipo, teste, extras = {}) =>
  ({nome,dados:[qtd,lado],tipo,teste,usaConjuracao:true,area:true,...extras});
const aura = (nome, qtd, lado, tipo) => ({nome,dados:[qtd,lado],tipo,teste:'direto',area:true,repetivel:true});
const forma = (nome, principal, especiais = {}) => ({nome, acoes:{principal,...especiais}, espirito:true});
const reunir = (duracao, formas) => ({duracao,formas});
const elementais = (nomes, principal) => Object.fromEntries(nomes.map(nome=>[nome,forma(nome,principal)]));
const soproElemental = ['ácido','de frio','de fogo','elétrico','de veneno'];
const soproGem = ['de força','necrótico','psíquico','radiante','trovejante'];

const perfis = {
  'Summon Beast': {...reunir(600,elementais(['Ar','Terra','Água'],ataqueEspiritual('Dilacerar',1,8,4,'perfurante',{natural:true}))),tipo:'beast'},
  'Summon Fey': {...reunir(600,elementais(['Furioso','Travesso','Alegre'],
    ataqueEspiritual('Espada curta',1,6,3,'perfurante',{adicionais:[{dados:[1,6],tipo:'de força'}]}))),tipo:'fey'},
  'Summon Shadowspawn': reunir(600,elementais(['Fúria','Desespero','Medo'],ataqueEspiritual('Talho gélido',1,12,3,'de frio'))),
  'Summon Undead': reunir(600,{
    fantasma:forma('Fantasmagórico',ataqueEspiritual('Toque mortal',1,8,3,'necrótico')),
    putrido:forma('Pútrido',ataqueEspiritual('Garra apodrecida',1,6,3,'cortante')),
    esqueleto:forma('Esquelético',ataqueEspiritual('Raio sepulcral',2,4,3,'necrótico'))
  }),
  'Summon Aberration': reunir(600,{
    observador:forma('Tipo observador',ataqueEspiritual('Raio ocular',1,8,3,'psíquico')),
    slaad:forma('Slaad',ataqueEspiritual('Garras',1,10,3,'cortante')),
    estelar:forma('Prole estelar',ataqueEspiritual('Pancada psíquica',1,8,3,'psíquico'),
      {aura:{...salvar('Aura sussurrante · Início do turno da aberração',2,6,'psíquico','sab'),adicional:true}})
  }),
  'Summon Construct': reunir(600,{
    argila:forma('Argila',ataqueEspiritual('Pancada',1,8,4,'contundente'),
      {reacao:{...ataqueEspiritual('Pancada da reação quando sofre dano',1,8,4,'contundente'),adicional:true}}),
    metal:forma('Metal',ataqueEspiritual('Pancada',1,8,4,'contundente'),
      {calor:{...aura('Corpo aquecido · Toque ou acerto corpo a corpo a até 1,5 m',1,10,'de fogo'),adicional:true}}),
    pedra:forma('Pedra',ataqueEspiritual('Pancada',1,8,4,'contundente'))
  }),
  'Summon Elemental': reunir(600,{
    ...elementais(['Ar','Terra','Água'],ataqueEspiritual('Pancada',1,10,4,'contundente')),
    Fogo:forma('Fogo',ataqueEspiritual('Pancada',1,10,4,'de fogo'))
  }),
  'Summon Celestial': reunir(600,{
    vingador:forma('Vingador',ataqueEspiritual('Arco radiante',2,6,2,'radiante')),
    defensor:forma('Defensor',ataqueEspiritual('Maça radiante',1,10,3,'radiante'))
  }),
  'Summon Fiend': reunir(600,{
    demonio:forma('Demônio',ataqueEspiritual('Mordida',1,12,3,'necrótico'),
      {morte:{...salvar('Explosão ao morrer',2,10,'de fogo','des',{metade:true,somaCirculo:true}),adicional:true,encerra:true}}),
    diabo:forma('Diabo',ataqueEspiritual('Arremessar chamas',2,6,3,'de fogo')),
    yugoloth:forma('Yugoloth',ataqueEspiritual('Garras',1,8,3,'cortante'))
  }),
  'Summon Draconic Spirit': reunir(600,Object.fromEntries([['Cromático',soproElemental],['Metálico',soproElemental],['Gema',soproGem]]
    .map(([nome,tipos])=>[nome,forma(nome,ataqueEspiritual('Dilacerar',1,6,4,'perfurante'),{
      sopro:{...salvar('Sopro',2,6,tipos[0],'des',{metade:true}),tipos,adicional:true}
    })]))),
  'Tiny Servant': {duracao:4800,formas:{servo:{nome:'Servo Minúsculo',acoes:{principal:arma('Pancada',1,4,3,'contundente',{acerto:5})}}},
    quantidade:n=>1+2*(n-3),comando:true},
  'Conjure Animals': {duracao:600,tipo:'beast',grupo:'animais'},
  'Conjure Minor Elementals': {duracao:600,tipo:'elemental',grupo:'menores'},
  'Conjure Woodland Beings': {duracao:600,tipo:'fey',grupo:'menores'},
  'Conjure Fey': {duracao:600,tipo:'fey beast',nd:n=>n},
  'Conjure Elemental': {duracao:600,tipo:'elemental',nd:n=>n},
  'Conjure Celestial': {duracao:600,tipo:'celestial',nd:n=>n>=9?5:4},
  'Summon Lesser Demons': {duracao:600,tipo:'fiend',subtipo:'demon',grupo:'demonios',semComando:true},
  'Summon Greater Demon': {duracao:600,tipo:'fiend',subtipo:'demon',nd:n=>n+1},
  'Infernal Calling': {duracao:600,tipo:'fiend',subtipo:'devil',nd:n=>n+1},
  'Planar Ally': {duracao:null,tipo:'celestial elemental fiend',semComando:true},
  'Animate Dead': {duracao:14400,lista:['skeleton','zombie'],quantidade:n=>1+2*(n-3),comando:true},
  'Danse Macabre': {duracao:600,lista:['skeleton','zombie'],quantidade:n=>5+2*(n-5),comando:true,bonusConjurador:true},
  'Create Undead': {duracao:14400,lista:['ghoul','ghast','wight','mummy'],comando:true,
    quantidade:(n,id)=>id==='ghoul'?n-3:id==='mummy'?Number(n>=9)*2:n>=8?n-6:0},
  'Find Steed': {duracao:null,lista:['warhorse','pony','camel','elk','mastiff'],independente:true},
  'Find Greater Steed': {duracao:null,lista:['griffon','pegasus','peryton','dire-wolf','rhinoceros','saber-toothed-tiger'],independente:true},
  'Find Familiar': {duracao:null,lista:['imp','pseudodragon','quasit','sprite','cat','owl','raven','bat','hawk','spider','crab',
    'octopus','weasel','rat','lizard','poisonous-snake','frog','sea-horse','quipper'],familiar:true},
  Simulacrum: {duracao:null,soCadastro:true}
};
const criaturas = new Map(criaturasSRD.map(criatura=>[criatura.id,criatura]));
// O peritão é uma opção oficial de Encontrar Montaria Maior em Xanathar.
criaturas.set('peryton',{id:'peryton',nome:'Peritão',tipo:'monstrosity',nd:2,acoes:{
  chifres:arma('Chifrada',1,8,3,'perfurante',{acerto:5}),
  garras:arma('Garras',2,4,3,'perfurante',{acerto:5})
},multi:['chifres','garras']});

export const modeloInvocacao = magia => Object.hasOwn(perfis,magia?.original) ? perfis[magia.original] : null;
const inteiro = (v,min,max,padrao=min) => v !== '' && v != null && Number.isFinite(Number(v)) ?
  Math.min(max,Math.max(min,Math.trunc(Number(v)))) : padrao;
const limparNome = v=>String(v || '').trim().slice(0,55);

function faixasDeGrupo(grupo,circulo) {
  const animais = grupo==='animais';
  const demonios = grupo==='demonios';
  const fator = animais ? 1+Number(circulo>=5)+Number(circulo>=7)+Number(circulo>=9) :
    1+Number(circulo>=6)+Number(circulo>=8);
  const faixas = [[1,2],[2,1],[4,.5],[8,.25]];
  return faixas.slice(demonios ? 1 : 0).map(([qtd,nd])=>[qtd*fator,nd]);
}

export function limiteDaInvocacao(magia,circulo,forma,nd,necromante=false) {
  const modelo = modeloInvocacao(magia);
  if (!modelo) return 0;
  if (modelo.grupo) return Math.max(0,...faixasDeGrupo(modelo.grupo,circulo).filter(([,maximo])=>nd<=maximo).map(([qtd])=>qtd));
  if (modelo.nd && nd>modelo.nd(circulo)) return 0;
  return (modelo.quantidade ? modelo.quantidade(circulo,forma) : 1) + Number(necromante&&magia.original==='Animate Dead');
}

export function formasDaInvocacao(magia,circulo) {
  const modelo = modeloInvocacao(magia);
  if (!modelo) return [];
  if (modelo.formas) return Object.entries(modelo.formas).map(([id,forma])=>({id,nome:forma.nome}));
  const formas = [...criaturas.values()].filter(criatura => {
    if (modelo.soCadastro || !limiteDaInvocacao(magia,circulo,criatura.id,criatura.nd)) return false;
    if (modelo.lista) return modelo.lista.includes(criatura.id);
    return modelo.tipo?.split(' ').includes(criatura.tipo) && (!modelo.subtipo || criatura.subtipo.includes(modelo.subtipo));
  });
  formas.sort((a,b)=>a.nome.localeCompare(b.nome,'pt-BR'));
  return [...formas.map(({id,nome,nd})=>({id,nome,nd})), {id:'cadastro',nome:'Outra ficha oficial da mesa'}];
}

export function criarInvocacao(magia,circulo,entrada,necromante=false) {
  const modelo = modeloInvocacao(magia);
  if (!modelo || !entrada?.forma) return null;
  const opcoes = formasDaInvocacao(magia,circulo);
  const forma=entrada.forma==='seahorse'?'sea-horse':entrada.forma==='fish-quipper'?'quipper':entrada.forma;
  const opcao = opcoes.find(item=>item.id===forma);
  if (!opcao) return null;
  const cadastro = forma==='cadastro';
  const tipoAtaque = ['for','des','con','int','sab','car'].includes(entrada.teste) ? entrada.teste : 'ataque';
  const nd = cadastro ? Number(entrada.nd) : opcao.nd || 0;
  if (!Number.isFinite(nd) || nd<0 || nd>30) return null;
  const limite = limiteDaInvocacao(magia,circulo,forma,nd,necromante);
  const nome = limparNome(entrada.nome);
  if (!limite || (cadastro && (!nome || !tiposDeInvocacao.includes(entrada.tipo)))) return null;
  return {
    forma, quantidade:inteiro(entrada.quantidade,1,limite),
    independente:entrada.independente===true, corrente:entrada.corrente===true,
    ...(cadastro ? {nome,nd,tipo:entrada.tipo,teste:tipoAtaque,fixo:inteiro(entrada.fixo,-20,50,0),
      qtdDados:inteiro(entrada.qtdDados,0,30,1), dado:inteiro(entrada.dado,4,20,6),
      bonus:inteiro(entrada.bonus,tipoAtaque==='ataque'?-10:1,40,tipoAtaque==='ataque'?5:13),
      ataques:inteiro(entrada.ataques,1,6),metade:entrada.metade===true,natural:entrada.natural===true,
      dadosVida:inteiro(entrada.dadosVida,0,40,0),pvBase:inteiro(entrada.pvBase,0,999,0)} : {})
  };
}

export function fichaDaInvocacao(magia, invocacao) {
  const modelo = modeloInvocacao(magia);
  if (!modelo || !invocacao) return null;
  if(invocacao.forma!=='cadastro'){
    const ficha=modelo.formas?.[invocacao.forma]||criaturas.get(invocacao.forma);
    if(!ficha) return null;
    const [pvBase=0,dadosVida=0]=vidaCriaturasSRD[invocacao.forma]||[];
    return {...ficha,tipo:ficha.tipo||modelo.tipo,pvBase,dadosVida};
  }
  const {nome,qtdDados,dado,fixo,tipo,teste,bonus,metade,ataques} = invocacao;
  const principal={nome:teste==='ataque'?'Ataque cadastrado':'Dano cadastrado',dados:[qtdDados,dado],fixo,tipo,teste,natural:invocacao.natural,
    ...(teste==='ataque'?{acerto:bonus}:{dc:bonus,area:true,metade})};
  return {nome,tipo:modelo.tipo,pvBase:invocacao.pvBase,dadosVida:invocacao.dadosVida,acoes:{principal},multi:ataques>1?Array(ataques).fill('principal'):undefined};
}

export const ataqueNaturalInvocado=(ficha,ataque)=>ataque.natural===true||
  ataque.natural===undefined&&ficha.tipo==='beast'&&!ficha.espirito&&!/pedra|rocha|arremess|espada|arco/i.test(ataque.nome);

export function acoesDaInvocacao(magia,invocacao,circulo) {
  const ficha = fichaDaInvocacao(magia,invocacao);
  if (!ficha) return [];
  const modelo = modeloInvocacao(magia);
  if (modelo.independente && !invocacao.independente || modelo.familiar && !invocacao.corrente) return [];
  const acoes = Object.entries(ficha.acoes).map(([id,acao])=>({id,nome:acao.nome,perfil:acao,serie:[acao]}));
  const rotina = ficha.espirito ? Array(Math.floor(circulo/2)).fill(ficha.acoes.principal) :
    (ficha.multi || []).map(id=>ficha.acoes[id]);
  if (!modelo.familiar && rotina.length>1) acoes.unshift({
    id:'multi',nome:'Ataques Múltiplos · '+rotina.length+' ataques',perfil:rotina[0],serie:rotina
  });
  return acoes;
}

export function danoDaInvocacao({magia, invocacao, efeito, conjurador, bonusLacaio=0, invocadorPoderoso=false, familiarInvestido=false}, acao, opcoes, rng) {
  const circulo = efeito.reuso.circulo;
  const ficha = fichaDaInvocacao(magia,invocacao);
  const modelo = modeloInvocacao(magia);
  const quantidade = inteiro(opcoes.quantidade,1,invocacao.quantidade);
  const alvos = opcoes.alvosMagia?.length ? opcoes.alvosMagia : [{}];
  const perfilPadrao = acao.perfil;
  const linhas = [];
  // Uma criatura tem o próprio resultado de ataque e a própria rolagem de dano.
  for (let i=0;i<quantidade;i++) {
    for (const [j,base] of acao.serie.entries()) {
      const {nome,tipo,dados,fixo,teste,adicionais} = base;
      const alvo = alvos[i*acao.serie.length+j] || alvos[i] || alvos[0];
      let modo = alvo.modo || 'normal';
      if (opcoes.matilha && ficha.matilha) modo = modo === 'desvantagem' ? 'normal' : 'vantagem';
      const bonus = modelo.bonusConjurador ? conjurador.atributoMagia : 0;
      const perfil = {dados,tipo,teste,adicionais,area:base.area,metade:base.metade,tipos:base.tipos,
        fixo:(fixo || 0)+(base.somaCirculo ? circulo : 0)+bonus+(teste==='ataque'&&!base.usaConjuracao?bonusLacaio:0)};
      const regrasCriatura={nivelTotal:1};
      const origem = { acertoMagia:base.usaConjuracao ? conjurador.acertoMagia : (base.acerto || 0)+bonus,
        cd:base.usaConjuracao||familiarInvestido ? conjurador.cd : base.dc, atributoMagia:0 };
      const magico=teste==='ataque'&&(familiarInvestido||invocadorPoderoso&&ataqueNaturalInvocado(ficha,base));
      const entrada={...opcoes,perfil,notaDefesaEspecial:'O ataque mágico supera essa resistência',alvosMagia:base.area?alvos:[{...alvo,modo}],
        defesaEspecial:(tipo,nome,defesa)=>opcoes.defesaNaoMagica&&magico&&fisico.includes(tipo)&&['imune','resistente'].includes(defesa)?'normal':defesa};
      const resultado=rolarDanoMagia(magia,regrasCriatura,origem,entrada,circulo,rng);
      for(const linha of resultado.linhas) {
        let detalheExtra='';
        if (linha.acerto && base.secundario) {
          const secundario=base.secundario;
          const adicional=rolarDanoMagia(magia,regrasCriatura,{...origem,cd:familiarInvestido?conjurador.cd:secundario.dc},{
            perfil:secundario,alvosMagia:[{...alvo,mod:opcoes.modSecundario,defesa:opcoes.defesaSecundario,modo:'normal'}]
          },circulo,rng).linhas[0];
          linha.valor+=adicional.valor;
          linha.tipo='';
          detalheExtra=' · '+adicional.valor+' '+adicional.tipo+' · '+adicional.detalhe;
        }
        linhas.push({...linha, tituloDano:ficha.nome+(quantidade>1?' '+(i+1):'')+' · '+nome,
          detalhe:linha.detalhe+detalheExtra+(magico?(familiarInvestido?' · Investimento da Corrente · ataque mágico':' · Invocador Poderoso · ataque natural mágico'):'')});
      }
    }
  }
  if (linhas.length && perfilPadrao.encerra) linhas.at(-1).mudancas.push({id:magia.id,encerrar:true});
  return {linhas,quantidade};
}
