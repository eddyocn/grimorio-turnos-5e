import { criaturasSRD } from './criaturas-srd-2014.mjs';
import { vidaCriaturasSRD } from './pv-criaturas-srd-2014.mjs';
import { estatisticasFerasMetamorfose } from './feras-metamorfose-2014.mjs';
import { ajustarDefesa } from './dano-magias.mjs';
import { nomeAlvo } from './dano-buffs.mjs';

const fisicos=['contundente','cortante','perfurante'];
export const tiposCompartilhados=['ácido','de frio','de fogo','de força','elétrico','necrótico','de veneno','psíquico','radiante','trovejante',...fisicos];
const tipoNormal=tipo=>tipo==='frio'?'de frio':tipo;
const camposEfeito=['opcao','origem','mod','ca','salvacao'];
export function dadosCompartilhados(e){
  const dados=e?.compartilhado;
  if(!dados||typeof dados!=='object') return {};
  const texto=k=>String(dados[k]||'').trim().slice(0,48);
  const num=(k,min,max)=>Number.isInteger(dados[k])?Math.min(max,Math.max(min,dados[k])):0;
  return {compartilhado:Object.fromEntries(camposEfeito.map(k=>[k,k==='mod'?num(k,-5,10):k==='ca'||k==='salvacao'?num(k,0,40):texto(k)]))};
}

export const fichaMagiasFera={
  'Bless':'Bônus em ataques e resistências',
  'Resistance':'1d4 em uma resistência',
  'Haste':'CA, deslocamento, Destreza e ação adicional',
  'Shield':'CA e imunidade a Mísseis Mágicos',
  'Shield of Faith':'CA',
  'Mage Armor':'CA sem armadura',
  'Barkskin':'CA mínima 16',
  'Aid':'PV atuais e máximos',
  'Heroism':'PV temporários recorrentes e imunidade a medo',
  'False Life':'PV temporários',
  'Armor of Agathys':'PV temporários e retaliação de frio',
  'Death Ward':'Permanece com 1 PV uma vez',
  'Protection from Poison':'Resistência a dano de veneno e vantagem contra envenenamento',
  'Protection from Energy':'Resistência ao tipo escolhido',
  'Absorb Elements':'Resistência e próximo ataque corpo a corpo',
  'Blade Ward':'Resistência a dano físico de ataques com armas',
  'Stoneskin':'Resistência a dano físico não mágico',
  'Fire Shield':'Resistência a fogo ou frio e retaliação',
  'Blur':'Desvantagem em ataques contra a fera quando o atacante depende da visão',
  'Mirror Image':'Três duplicatas que podem interceptar ataques',
  'Polymorph':'PV, CA, atributos, movimento e ataques da nova forma',
  'Invisibility':'Vantagem em ataques quando o alvo não a vê',
  'Greater Invisibility':'Vantagem em ataques quando o alvo não a vê',
  'Longstrider':'Deslocamento',
  'Jump':'Distância de salto',
  'Fly':'Deslocamento de voo',
  'Spider Climb':'Escalada em superfícies',
  'Freedom of Movement':'Deslocamento e condições',
  'Expeditious Retreat':'Disparada como ação bônus',
  'Water Walk':'Deslocamento sobre líquidos',
  'Water Breathing':'Respiração subaquática',
  'Enhance Ability':'Vantagem em testes do atributo escolhido',
  'Enlarge/Reduce':'Dano e testes de Força',
  'Protection from Evil and Good':'Proteção contra tipos de criatura',
  'Divine Favor':'Dano radiante nos ataques com arma',
  'Magic Weapon':'Somente uma arma não mágica elegível',
  'Elemental Weapon':'Somente uma arma não mágica elegível'
};
export const magiasPropriasDeToque=new Set([
  'Longstrider','Jump','Spider Climb','Fly','Freedom of Movement','Water Walk','Water Breathing',
  'Mage Armor','Barkskin','Resistance','Death Ward','Protection from Energy','Protection from Poison','Stoneskin',
  'Enhance Ability','Enlarge/Reduce','Shield of Faith','Invisibility','Greater Invisibility','Haste',
  'Bless','Aid','Heroism','Protection from Evil and Good','Expeditious Retreat','Mirror Image','Polymorph'
]);
const face=(n,rng)=>1+Math.floor(n*rng());
export const salvosProtegidos=['aberracao','celestial','elemental','feerico','infero','morto-vivo'];

const criaturasMetamorfose=new Map(criaturasSRD.filter(c=>Object.hasOwn(estatisticasFerasMetamorfose,c.id)).map(c=>[c.id,c]));
const chavesAtributo=['for','des','con','int','sab','car'];
const modosVelocidade={walk:'caminhada',fly:'voo',swim:'natação',climb:'escalada',burrow:'escavação'};

export function formasMetamorfoseFera(fera){
  if(fera?.tipo!=='classico'&&fera?.tipo!=='metamorfose') return [];
  return [...criaturasMetamorfose.values()].filter(c=>c.nd<=fera.ndNormal).sort((a,b)=>a.nome.localeCompare(b.nome,'pt-BR'));
}

function fichaMetamorfose(id){
  const criatura=criaturasMetamorfose.get(id);
  if(!criatura) return null;
  const [valores,velocidades,imunidades,resistencias,vulnerabilidades,proficiencias]=estatisticasFerasMetamorfose[id];
  const [pv,,ca]=vidaCriaturasSRD[id];
  const atributos=Object.fromEntries(chavesAtributo.map((key,i)=>[key,valores[i]]));
  const velocidadesMetros=Object.entries(velocidades).flatMap(([modo,distancia])=>{
    const passos=parseInt(distancia,10);
    return modosVelocidade[modo]&&passos?[modosVelocidade[modo]+' '+(passos*0.3).toLocaleString('pt-BR')+' m']:[];
  });
  const equivalentes={acid:'ácido',cold:'de frio',fire:'de fogo',force:'de força',lightning:'elétrico',poison:'de veneno',
    necrotic:'necrótico',psychic:'psíquico',radiant:'radiante',thunder:'trovejante',bludgeoning:'contundente',
    piercing:'perfurante',slashing:'cortante'};
  const traduzir=lista=>lista.map(t=>equivalentes[t]).filter(Boolean);
  const salvacoes=Object.fromEntries(proficiencias.map(([k,v])=>[
    {str:'for',dex:'des',con:'con',int:'int',wis:'sab',cha:'car'}[k],v]));
  return {...criatura,ca,pv,atributos,salvacoes,des:Math.floor((atributos.des-10)/2),movimento:velocidadesMetros.join(', '),
    imunidades:traduzir(imunidades),resistencias:traduzir(resistencias),vulnerabilidades:traduzir(vulnerabilidades)};
}

export function aplicarFichaFera(fera,magias,efeitos){
  const achar=nome=>magias.find(m=>m.original===nome);
  const tem=nome=>Boolean(achar(nome));
  const auxilio=achar('Aid');
  const pvExtra=auxilio?5*Math.max(1,auxilio.circulo-1):0;
  const vida=efeitos.vidaFera?.alvo===fera.perfil?efeitos.vidaFera:null;
  const pvOriginal=fera.pv+pvExtra;
  const pvAtualOriginal=vida?Math.min(pvOriginal,Math.max(0,vida.dado+pvExtra-(vida.lados||0))):pvOriginal;
  const forma=fichaMetamorfose(achar('Polymorph')?.compartilhado?.opcao);
  const vidaForma=forma&&efeitos.vidaFeraTransformada?.alvo===forma.id?efeitos.vidaFeraTransformada:null;
  if(forma) fera={...fera,nome:fera.nome+' · '+forma.nome,tipo:'metamorfose',pv:forma.pv,ca:forma.ca,des:forma.des,
    acerto:forma.acoes[Object.keys(forma.acoes)[0]]?.acerto||0,movimento:forma.movimento,formaMetamorfose:forma};
  const pv=forma?forma.pv+pvExtra:pvOriginal;
  const pvAtual=forma?vidaForma?Math.min(pv,Math.max(0,vidaForma.dado+pvExtra-(vidaForma.lados||0))):pv:pvAtualOriginal;
  const historicoTemp=efeitos.tempFera;
  const persistiu=historicoTemp&&(!historicoTemp.alvo||magias.some(m=>m.id===historicoTemp.alvo));
  const heroismo=achar('Heroism');
  const pvTemp=Math.max(persistiu?historicoTemp.dado:0,
    !efeitos.heroismoFeraUsado&&heroismo?Math.max(0,heroismo.compartilhado?.mod||0):0);
  const escudo=(tem('Haste')?2:0)+(tem('Shield of Faith')?2:0)+(tem('Shield')?5:0);
  const alternativa=tem('Mage Armor')&&fera.des!==undefined?13+fera.des:0;
  const ca=fera.ca===null?null:Math.max(tem('Barkskin')?16:0,Math.max(fera.ca,alternativa)+escudo);
  const velocidades=[
    fera.movimento,tem('Haste')?'deslocamentos dobrados':null,tem('Longstrider')?'+3 m de deslocamento':null,
    tem('Fly')?'voo de 18 m':null,tem('Spider Climb')?'escalada igual à caminhada':null,tem('Jump')?'distância de salto triplicada':null,
    tem('Water Walk')?'caminha sobre líquidos':null,tem('Freedom of Movement')?'movimento livre':null,
    tem('Water Breathing')?'respira debaixo d’água':null,efeitos.letargiaFera?'letárgico neste turno':null
  ].filter(Boolean);
  const espelhos=tem('Mirror Image')?efeitos.espelhosFera?.dado||3:0;
  return {...fera,ca,pv,pvAtual,pvOriginal,pvAtualOriginal,pvExtra,pvTemp,heroismo,espelhos,origemTemp:pvTemp&&pvTemp===historicoTemp?.dado&&persistiu?historicoTemp.alvo:heroismo?.id||'',
    movimento:velocidades.join(' · '),magiasAtivas:magias.map(m=>m.nome)};
}

export function tipoResistenciaFera(magias,tipo,opcoes){
  const t=tipoNormal(tipo);
  if(opcoes.misseisMagicos&&magias.some(m=>m.original==='Shield')) return 'imune';
  const protege=m=>m.original==='Protection from Poison'&&t==='de veneno'||
    ['Protection from Energy','Absorb Elements','Fire Shield'].includes(m.original)&&tipoNormal(m.compartilhado?.opcao)===t||
    m.original==='Stoneskin'&&fisicos.includes(t)&&opcoes.armaComum||
    m.original==='Blade Ward'&&fisicos.includes(t)&&opcoes.ehArma;
  return magias.some(protege)?'resistente':'normal';
}

export function rolarDanoFera(fera,magias,opcoes,rng){
  const bruto=Number(opcoes.valorHabilidade);
  const modoOrig=opcoes.modo||'normal';
  const golpe=opcoes.rolarAtaqueFera;
  const habilitado=m=>magias.some(x=>x.original===m);
  const desvantagem=!opcoes.enxergaFera&&(habilitado('Invisibility')||habilitado('Greater Invisibility'))||
    !opcoes.ignoraVisao&&habilitado('Blur')||salvosProtegidos.includes(opcoes.fonteFera)&&habilitado('Protection from Evil and Good');
  const duplicou=golpe&&fera.espelhos&&!opcoes.ignoraVisao&&!opcoes.ignoraEspelhosFera&&face(20,rng)>=(fera.espelhos===3?6:fera.espelhos===2?8:11);
  const modo=!duplicou&&desvantagem?modoOrig==='vantagem'?'normal':'desvantagem':modoOrig;
  const ca=duplicou?10+Number(fera.des||0):fera.ca??Number(opcoes.ca);
  if(golpe&&!Number.isFinite(ca)) throw Error('Informe a CA da criatura.');
  const dados=golpe?Array.from({length:modo==='normal'?1:2},()=>face(20,rng)):[];
  const nat=modo==='vantagem'?Math.max(...dados):Math.min(...dados);
  const total=nat+Number(opcoes.bonusAtaqueFera||0);
  const acerto=!golpe||nat===20||nat!==1&&total>=ca;
  const tipo=opcoes.tipoDanoFera||'contundente';
  const forma=fera.formaMetamorfose;
  const imunidade=forma?.imunidades.includes(tipoNormal(tipo));
  const vulneravel=forma?.vulnerabilidades.includes(tipoNormal(tipo));
  const defesaMagia=tipoResistenciaFera(magias,tipo,opcoes);
  const resistente=defesaMagia==='resistente'||forma?.resistencias.includes(tipoNormal(tipo));
  const defesa=imunidade||defesaMagia==='imune'?'imune':resistente&&vulneravel?'normal':resistente?'resistente':vulneravel?'vulneravel':'normal';
  const dano=acerto&&!duplicou?ajustarDefesa(bruto,defesa):0;
  const detalhe=golpe?'Ataque ['+dados.join(', ')+'] = '+total+' contra CA '+ca+' · '+(acerto?'Acertou':'Errou'):'';
  return {dano,acerto:acerto&&!duplicou,atingiuImagem:duplicou&&acerto,defesa,tipo,
    detalhe:duplicou?'Reflexos · Ataque redirecionado para uma duplicata. '+detalhe:detalhe};
}

export function testarFera(fera,magias,opcoes,rng){
  const atributo=opcoes.atributoTesteFera;
  if(!['for','des','con','int','sab','car'].includes(atributo)) throw Error('Escolha um atributo.');
  const resistencia=opcoes.tipoTesteFera!=='teste';
  const ativo=nome=>magias.find(m=>m.original===nome);
  const causa=opcoes.condicaoFera;
  const protegido=ativo('Protection from Evil and Good')&&salvosProtegidos.includes(opcoes.fonteFera);
  const imune=resistencia&&(causa==='amedrontado'&&ativo('Heroism')||protegido&&['enfeiticado','amedrontado','possessao'].includes(causa));
  if(imune) return {dado:0,total:0,detalhe:'Imunidade da magia compartilhada à condição selecionada.',estado:'Imune'};
  const en=ativo('Enlarge/Reduce')?.compartilhado?.opcao;
  const vantagem=opcoes.modoTesteHabilidade==='vantagem'||(resistencia?
    (atributo==='des'&&ativo('Haste')||causa==='envenenado'&&ativo('Protection from Poison')):
    certoAprimorar(ativo('Enhance Ability'),atributo))||atributo==='for'&&en==='Aumentar';
  const desvantagem=opcoes.modoTesteHabilidade==='desvantagem'||atributo==='for'&&en==='Reduzir';
  const dados=vantagem===desvantagem?[face(20,rng)]:[face(20,rng),face(20,rng)];
  const d20=vantagem&&!desvantagem?Math.max(...dados):Math.min(...dados);
  const bencao=resistencia&&ativo('Bless')?face(4,rng):0;
  const guardada=resistencia&&opcoes.usarResistenciaFera?ativo('Resistance'):null;
  const extra=guardada?face(4,rng):0;
  const forma=fera.formaMetamorfose;
  const modForma=forma?Math.floor((forma.atributos[atributo]-10)/2):0;
  const bonus=opcoes.bonusTesteFera===''||opcoes.bonusTesteFera==null?(resistencia?forma?.salvacoes[atributo]??modForma:modForma):Number(opcoes.bonusTesteFera);
  const total=d20+bonus+bencao+extra,cd=Number(opcoes.ca||15);
  return {total,consumiu:guardada?.id,estado:total>=cd?'Passou':'Falhou',
    detalhe:'d20 ['+dados.join(', ')+'] '+(bonus<0?'− ':'+ ')+Math.abs(bonus)+(bencao?' · Bênção +'+bencao:'')+
      (extra?' · Resistência +'+extra:'')+' · Total '+total+' contra CD '+cd};
}
function certoAprimorar(efeito,atributo){
  return Boolean(efeito&&efeito.compartilhado?.opcao===atributo);
}

export function ghiDanoCompartilhado(magias,tipo,critico,rng){
  const rostos=q=>Array.from({length:critico?2:1},()=>face(q,rng)).reduce((n,x)=>n+x,0);
  const grupos=new Map(),notas=[],consumidos=[];
  const acrescentar=(m,t,v)=>{grupos.set(t,(grupos.get(t)||0)+v);notas.push(m.nome+' '+(v>0?'+':'')+v+' '+t);};
  for(const m of magias){
    if(m.original==='Divine Favor') acrescentar(m,'radiante',rostos(4));
    if(m.original==='Enlarge/Reduce'){
      const reduzir=m.compartilhado?.opcao==='Reduzir';
      acrescentar(m,tipo,rostos(4)*(reduzir?-1:1));
    }
    if(m.original==='Absorb Elements'&&m.compartilhado?.opcao){
      const q=Math.max(1,m.circulo||1);
      acrescentar(m,m.compartilhado.opcao,Array.from({length:q},()=>rostos(6)).reduce((n,x)=>n+x,0));
      consumidos.push(m.id);
    }
  }
  return {grupos,notas,consumidos};
}
export const normalizarFonteDoEfeito=nomeAlvo;

