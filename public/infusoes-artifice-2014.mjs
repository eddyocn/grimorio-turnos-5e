import { tiposBuff } from './dano-buffs.mjs';
import { equipamentoDefensivo, itemEmpunhado } from './inventario.mjs';

const definicao=(nome,alvos,dados={})=>({nome,alvos,nivel:2,...dados});
export const elementosInfusao=tiposBuff.filter(t=>!['contundente','cortante','perfurante'].includes(t));
export const infusoesArtifice={
  focoAprimorado:definicao('Foco Arcano Aprimorado',['foco'],{sintonia:true,aprimora:true}),
  defesaAprimorada:definicao('Defesa Aprimorada',['armadura','escudo'],{aprimora:true}),
  armaAprimorada:definicao('Arma Aprimorada',['arma','armaArcana'],{aprimora:true}),
  forcaMagica:definicao('Armadura de Força Mágica',['armadura'],{sintonia:true,cargas:6,amanhecer:6}),
  menteAfiada:definicao('Mente Afiada',['armadura','vestes'],{cargas:4,amanhecer:4}),
  tiroRepetido:definicao('Tiro Repetido',['arma'],{sintonia:true,bonus:1}),
  armaRetorno:definicao('Arma Retornável',['arma'],{bonus:1}),
  homunculo:definicao('Servo Homúnculo',['gema']),
  armaRadiante:definicao('Arma Radiante',['arma','armaArcana'],{nivel:6,sintonia:true,bonus:1,cargas:4,amanhecer:4}),
  botasCaminho:definicao('Botas do Caminho Sinuoso',['botas'],{nivel:6,sintonia:true}),
  escudoRepulsao:definicao('Escudo de Repulsão',['escudo'],{nivel:6,sintonia:true,ca:1,cargas:4,amanhecer:4}),
  armaduraResistente:definicao('Armadura Resistente',['armadura'],{nivel:6,sintonia:true,elemento:true}),
  anelRecarga:definicao('Anel de Recuperação de Magia',['anel'],{nivel:6,sintonia:true,cargas:1,amanhecer:1}),
  elmoProntidao:definicao('Elmo de Prontidão',['elmo'],{nivel:10,sintonia:true}),
  propulsaoArcana:definicao('Armadura de Propulsão Arcana',['armadura'],{nivel:14,sintonia:true})
};

const replicar=(nivel,itens)=>Object.fromEntries(itens.map(([id,nome,alvo,sintonia=false,regra={}])=>
  ['replica_'+id,definicao('Replicar · '+nome,[alvo],{nivel,sintonia,replica:true,...regra})]));
Object.assign(infusoesArtifice,
  replicar(2,[
    ['jarro','Jarro Alquímico','item'],['bolsa','Bolsa de Carga','item'],['chapeuAgua','Chapéu de Respiração Aquática','elmo'],
    ['oculosNoite','Óculos Noturnos','olhos'],['corda','Corda de Escalada','item'],
    ['pedras','Pedras de Mensagem','item'],['varinhaMagia','Varinha de Detectar Magia','foco'],['varinhaSegredos','Varinha de Segredos','foco'],
    ['comum','Outro item mágico comum oficial','item']
  ]),
  replicar(6,[
    ['botasElficas','Botas Élficas','botas'],['mantoElfico','Manto Élfico','manto',true],['manta','Manto da Arraia','manto'],
    ['olhosEncanto','Olhos do Encantamento','olhos',true],['luvasLadrao','Luvas do Ladrão','luvas'],
    ['lanterna','Lanterna da Revelação','item'],['flautaAssombro','Flauta do Assombro','item'],
    ['andarAgua','Anel de Andar na Água','anel']
  ]),
  replicar(10,[
    ['botasPassadas','Botas de Passadas e Saltos','botas',true],['botasInverno','Botas das Terras Invernais','botas',true,{resistencia:'de frio'}],
    ['bracadeirasArqueiro','Braçadeiras de Arquearia','bracos',true],['brocheEscudo','Broche de Proteção','joia',true,{resistencia:'de força'}],
    ['mantoProtecao','Manto de Proteção','manto',true,{ca:1,salvacao:1}],['olhosAguia','Olhos da Águia','olhos',true],
    ['manoplasOgros','Manoplas do Poder do Ogro','luvas',true,{atributo:'for',valor:19}],
    ['luvasProjeteis','Luvas de Apanhar Projéteis','luvas',true],['luvasNatacao','Luvas de Natação e Escalada','luvas',true],
    ['chapeuDisfarce','Chapéu de Disfarce','elmo',true],['tiaraIntelecto','Tiara do Intelecto','elmo',true,{atributo:'int',valor:19}],
    ['elmoTelepatia','Elmo de Telepatia','elmo',true],['medalhao','Medalhão de Pensamentos','joia',true],
    ['colarAdaptacao','Colar da Adaptação','joia',true],['amuletoCicatrizacao','Amuleto de Cicatrização','joia',true],
    ['flautaEsgotos','Flauta dos Esgotos','item',true],['aljava','Aljava de Ehlonna','item'],
    ['anelSalto','Anel de Saltar','anel',true],['anelEscudoMental','Anel de Escudo Mental','anel',true],
    ['sapatilhas','Sapatilhas de Escalada de Aranha','botas',true],['botasAladas','Botas Aladas','botas',true],
    ['pulmoes','Pulmões Ventiladores (Eberron)','item',true]
  ]),
  replicar(14,[
    ['amuletoSaude','Amuleto de Saúde','joia',true,{atributo:'con',valor:19}],
    ['bracoPropulsao','Braço de Propulsão Arcana (Eberron)','bracos',true],
    ['cinturaoGigante','Cinturão de Força de Gigante da Colina','cinto',true,{atributo:'for',valor:21}],
    ['botasLevitacao','Botas de Levitação','botas',true],['botasVelocidade','Botas de Velocidade','botas',true],
    ['bracadeirasDefesa','Braçadeiras de Defesa','bracos',true,{ca:2,semArmadura:true}],['mantoMorcego','Manto do Morcego','manto',true],
    ['grilhoes','Grilhões Dimensionais','item'],['gemaVisao','Gema da Visão','item',true],['trombeta','Trombeta da Destruição','item'],
    ['anelAcaoLivre','Anel de Ação Livre','anel',true],['anelProtecao','Anel de Proteção','anel',true,{ca:1,salvacao:1}],
    ['anelCarneiro','Anel do Carneiro','anel',true]
  ]));
export const alvosInfusao={arma:'Arma equipada',armaArcana:'Arma da Armadura Arcana',armadura:'Armadura vestida',escudo:'Escudo empunhado',
  foco:'Foco empunhado',vestes:'Vestes',gema:'Gema do homúnculo',botas:'Botas',elmo:'Elmo',anel:'Anel',manto:'Manto',
  joia:'Joia',olhos:'Óculos',luvas:'Luvas',bracos:'Braçadeiras',cinto:'Cinturão',item:'Outro item',aliado:'Equipamento de outra criatura'};

export function limitesInfusao(nivel,armeiro){
  if(nivel<2) return {conhecidas:0,ativas:0,pecas:0};
  return {conhecidas:4+2*[6,10,14,18].filter(n=>nivel>=n).length,
    ativas:2+[6,10,14,18].filter(n=>nivel>=n).length,pecas:armeiro&&nivel>=9?2:0};
}

export const chaveInfusao=id=>'infusao-'+id;
const armasMunicao=new Set(['arcoCurto','arcoLongo','bestaLeve','bestaPesada','bestaMao']);
const pecasArmadura=new Set(['armadura','armaArcana','botas','elmo']);

export function normalizarInfusoes(dados,nivel,armeiro,armas,ficha){
  const limites=limitesInfusao(nivel,armeiro);
  const itens=Array.isArray(dados?.itens)?dados.itens:[];
  const chaves=Array.isArray(dados?.conhecidas)?dados.conhecidas:itens.map(x=>x?.id);
  const conhecidas=[...new Set(chaves)].filter(id=>Object.hasOwn(infusoesArtifice,id)&&
    infusoesArtifice[id].nivel<=nivel).slice(0,limites.conhecidas);
  const selecionadas=[], ids=new Set(), usados=new Set();
  let pecas=0;
  for(const item of itens){
    const id=item?.id, def=Object.hasOwn(infusoesArtifice,id)?infusoesArtifice[id]:null;
    if(!def||!conhecidas.includes(id)||ids.has(id)) continue;
    const {alvo}=item;
    const arma=armas[ficha.arma];
    const ferramenta=alvo==='armaArcana';
    if(alvo!=='aliado'&&!def.alvos.includes(alvo)||ferramenta&&(!armeiro||nivel<3)||
      alvo==='arma'&&(!arma||arma.desarmado||Number(ficha.bonusArma)>0)||
      alvo==='arma'&&id==='tiroRepetido'&&!armasMunicao.has(ficha.arma)||
      alvo==='arma'&&id==='armaRetorno'&&!arma.arremesso||
      alvo==='vestes'&&ficha.usaArmadura) continue;
    const pecaArcana=armeiro&&pecasArmadura.has(alvo)&&(alvo==='armadura'||alvo==='armaArcana'||item.pecaArcana===true);
    const chave=alvo==='aliado'||alvo==='item'||alvo==='anel'?alvo+'-'+id:armeiro&&nivel<9&&(ferramenta||pecaArcana)?'armadura-arcana':alvo;
    const elemento=def.elemento?item.elemento:'';
    const nomeItem=id==='replica_comum'?String(item.nomeItem||'').trim().slice(0,60):'';
    if(usados.has(chave)||def.elemento&&!elementosInfusao.includes(elemento)||id==='replica_comum'&&!nomeItem) continue;
    if(selecionadas.length>=limites.ativas+limites.pecas||selecionadas.length-pecas>=limites.ativas&&!pecaArcana) continue;
    if(pecaArcana&&pecas<limites.pecas) pecas++;
    ids.add(id);usados.add(chave);
    selecionadas.push({id,alvo,elemento,sintonizado:def.sintonia?item.sintonizado===true:true,pecaArcana,nomeItem});
  }
  return {conhecidas,itens:selecionadas};
}

export function infusoesEquipadas(ficha,artifice,efeitos){
  if(!artifice) return {};
  const defesa = equipamentoDefensivo(ficha);
  return Object.fromEntries((ficha.escolhasDBA?.itensInfundidos?.itens||[]).filter(item=>{
    if(item.alvo==='aliado'||!item.sintonizado) return false;
    if(item.alvo==='armadura') return defesa.usaArmadura && !defesa.armadura?.protecao.bonus;
    if(item.alvo==='escudo') return defesa.usaEscudo && !defesa.escudo?.protecao.bonus;
    if(item.alvo==='vestes') return !defesa.usaArmadura;
    if(item.alvo==='armaArcana') return Boolean(efeitos?.armaduraArcana);
    if(item.alvo==='arma'&&(ficha.bonusArma||itemEmpunhado(ficha))) return false;
    return true;
  }).map(item=>[item.id,{...infusoesArtifice[item.id],...item,bonus:infusoesArtifice[item.id].aprimora?artifice.nivel>=10?2:1:
    infusoesArtifice[item.id].bonus||0}]));
}

export function poderInfusao(ativos,id,def){
  return ativos[id]?{...def,infusao:id,...(ativos[id].cargas&&!def.semCarga?{recurso:chaveInfusao(id)}:{})}:null;
}

const confirmado=rotulo=>({marcasBr:{gatilhoInfusao:rotulo}});
export function poderesInfusoes(ativos){
  const op=(id,nome,economia,efeito,extra={})=>poderInfusao(ativos,id,{nome,economia,efeito,...extra});
  return Object.fromEntries(Object.entries({
    botasInfusao:op('botasCaminho','Botas do Caminho Sinuoso','bonus','Teleporte-se até um ponto elegível a até 4,5 m.',
      {...confirmado('Vejo um espaço desocupado a até 4,5 m que ocupei neste turno')}),
    luzInfusao:op('armaRadiante','Arma Radiante · Alternar luz','bonus','Acenda ou apague a luz da arma empunhada.',{semCarga:true}),
    cegarInfusao:op('armaRadiante','Arma Radiante · Cegar atacante','reacao','Quando um ataque acertar você, force resistência de Constituição.',
      {alvo:true,teste:'Constituição',...confirmado('O alvo acertou meu personagem com um ataque')}),
    empurrarInfusao:op('escudoRepulsao','Escudo de Repulsão','reacao','Após receber um acerto corpo a corpo, empurre o agressor até 4,5 m.',
      {alvo:true,...confirmado('O alvo acertou meu personagem com um ataque corpo a corpo')}),
    concentracaoInfusao:op('menteAfiada','Mente Afiada','reacao','Gaste uma carga para transformar a última falha de concentração em sucesso.'),
    firmarInfusao:op('forcaMagica','Armadura de Força Mágica · Impedir queda','reacao','Gaste uma carga para permanecer em pé.',
      {...confirmado('Um efeito acabaria de me deixar caído')}),
    espacoInfusao:op('anelRecarga','Anel de Recuperação de Magia','acao','Recupere um espaço de magia gasto de até 3º círculo.',
      {circulosInfusao:true}),
    luvasInfusao:op('replica_luvasProjeteis','Luvas de Apanhar Projéteis','reacao','Reduza o dano de um ataque com arma à distância em 1d10 + Destreza.',
      {...confirmado('Um ataque com arma à distância acertou meu personagem e tenho uma mão livre'),danoInfusao:true}),
    ataqueHomunculo:op('homunculo','Homúnculo · Comandar','bonus','Ordene a ação que o servo usa no turno imediatamente após o seu.',
      {homunculoAcao:true,escolhas:{atacar:'Golpe de Força',esquivar:'Esquivar',ajudar:'Ajudar',desengajar:'Desengajar',disparar:'Disparada'}}),
    renovarHomunculo:op('homunculo','Homúnculo · Reinfundir gema','livre','Recrie um servo que chegou a 0 PV.',
      {...confirmado('Terminei um descanso longo com a gema disponível')}),
    saudeHomunculo:op('homunculo','Homúnculo · PV e Reparos','livre','Registre dano, ou aplique Reparar ao homúnculo ativo.',
      {homunculoVida:true,escolhas:{dano:'Registrar dano',reparar:'Reparar (2d6)'},entrada:'Dano bruto'})
  }).filter(([,e])=>e));
}

export function fichaHomunculo(ativos,artifice,mods,efeitos){
  if(!ativos.homunculo) return null;
  const maximo=Math.max(1,1+mods.int+artifice.nivel);
  return {maximo,pv:Math.min(maximo,efeitos.vidaHomunculo?.dado??maximo),ca:13,ataque:artifice.acertoMagia};
}

export function reservasInfusao(ativos,incluir){
  for(const [id,infusao] of Object.entries(ativos)) if(infusao.cargas) incluir(chaveInfusao(id),infusao.nome+' · Cargas',infusao.cargas);
}

export function recarregarInfusoes(ficha,rng=Math.random){
  const usos={...ficha.recursos.subclasses.usos},recargas=[];
  for(const {id} of ficha.escolhasDBA?.itensInfundidos?.itens||[]){
    const def=infusoesArtifice[id],chave=chaveInfusao(id);
    if(!def?.amanhecer||!usos[chave]) continue;
    const volta=Math.min(usos[chave],1+Math.floor(rng()*def.amanhecer));
    usos[chave]-=volta;
    recargas.push({nome:def.nome,volta});
  }
  return {recargas,ficha:{...ficha,recursos:{...ficha.recursos,subclasses:{...ficha.recursos.subclasses,usos}}}};
}
