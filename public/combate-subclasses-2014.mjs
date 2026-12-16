import { alvoIgual, nomeAlvo } from './dano-buffs.mjs';
import { ajustarDefesa } from './dano-magias.mjs';
import { ataqueContraCriatura, condicoesDaCriatura, modoConformeCondicoes, penaDeAtaqueDaCriatura } from './condicoes-combate-2014.mjs';
import { poderesInfusoes } from './infusoes-artifice-2014.mjs';
import { poderesInvocacoes } from './invocacoes-bruxo-2014.mjs';
export { invocacoesCombate } from './invocacoes-bruxo-2014.mjs';
export const pactosCombate={lamina:'Pacto da Lâmina',corrente:'Pacto da Corrente',tomo:'Pacto do Tomo',talisma:'Pacto do Talismã'};
export const limiteInvocacoes=n=>n<2?0:2+[5,7,9,12,15,18].filter(x=>n>=x).length;
export const invocacaoElegivel=(dados,nivel,pacto)=>nivel>=(dados?.nivel||2)&&(!dados?.pacto||dados.pacto===pacto);
export const marcaCombate=(tipo,alvo)=>tipo+':'+nomeAlvo(alvo).toLocaleLowerCase('pt-BR');
export const marcasDeCombate={cegoInfusao:2,medoPessoal:null,encantoPessoal:null,atordoadoMonge:2,maldicaoAcao:1,manoplasGuardiao:1,luzArmeiro:1,proximoArmeiro:1,ataqueProvocador:2};
export const rotulosCombate={intervencaoEspera:'Intervenção Divina · Dias de recarga',cegoInfusao:'Cego · Arma Radiante',luzArmaInfusao:'Arma Radiante · Luz acesa',medoPessoal:'Amedrontado',encantoPessoal:'Enfeitiçado',atordoadoMonge:'Atordoado · Golpe Atordoante',manoplasGuardiao:'Manoplas Trovejantes · Desvantagem contra outras criaturas',
  luzArmeiro:'Lançador Elétrico · Desvantagem contra o artífice',proximoArmeiro:'Lançador Elétrico · Próximo ataque favorecido',
  contraencanto:'Contraencanto',esquivarBasico:'Esquivando',corpoVazio:'Corpo Vazio · Invisibilidade e resistência',
  ataqueProvocador:'Ataque Provocador · Desvantagem contra outras criaturas'};

export function meiaCoberturaCanhao(regras,efeitos,perto){
  return Boolean(perto&&regras.porClasse.artifice?.subclasseId==='artillerist'&&regras.porClasse.artifice.nivel>=15&&
    (efeitos.canhaoDBA||efeitos.segundoCanhaoDBA));
}

export function rolagemDoAgressor(regras,efeitos,opcoes,rng,perdicao=false){
  if(!opcoes.rolarAtaque) return null;
  const fonte=nomeAlvo(opcoes.agressor);
  const bonus=Number(opcoes.bonusAtaqueRecebido);
  if(!fonte||opcoes.bonusAtaqueRecebido===''||opcoes.bonusAtaqueRecebido==null||!Number.isInteger(bonus)||bonus< -20||bonus>40)
    throw Error('Informe o agressor e o bônus da jogada de ataque.');
  const aliado=opcoes.alvoAliadoAtaque===true;
  const caAliado=Number(opcoes.caDoAliado);
  if(aliado&&(!Number.isInteger(caAliado)||caAliado<1||caAliado>60)) throw Error('Informe a CA da outra criatura.');
  const condicoesAtacante=condicoesDaCriatura(efeitos,fonte);
  const condicoesAlvo=condicoesDaCriatura(efeitos,aliado?opcoes.nomeAlvoRecebido:'');
  const situacao=ataqueContraCriatura(condicoesAlvo,opcoes.alcanceAlvoRecebido);
  const cegoInfusao=efeitos[marcaCombate('cegoInfusao',fonte)];
  const desvantagens=[
    ...penaDeAtaqueDaCriatura(condicoesAtacante,opcoes.ameacadorVisivel).map(n=>n==='Cego'&&cegoInfusao?'Arma Radiante · agressor cego':n),
    ...situacao.desvantagem,
    !aliado&&opcoes.maldicaoAtaques&&'Rogar Maldição',
    aliado&&efeitos[marcaCombate('manoplasGuardiao',fonte)]&&'Manoplas Trovejantes',
    aliado&&efeitos[marcaCombate('ataqueProvocador',fonte)]&&'Ataque Provocador',
    aliado&&opcoes.marcaCavaleiroPerto&&efeitos[marcaCombate('cavaleiro',fonte)]&&'Marca Inabalável',
    aliado&&efeitos.panache?.dado&&alvoIgual(efeitos.panache.alvo,fonte)&&'Panache',
    !aliado&&efeitos[marcaCombate('luzArmeiro',fonte)]&&'Lançador Elétrico',
    !aliado&&(efeitos.esquivarBasico||efeitos.defesaPaciente)&&opcoes.vejoAgressor&&'Esquivar',
    !aliado&&efeitos.corpoVazio&&!opcoes.ignoraInvisivel&&'Corpo Vazio · Invisível',
    !aliado&&efeitos.veuNatureza&&!opcoes.ignoraInvisivel&&'Véu da Natureza · Invisível',
    !aliado&&efeitos.umaComSombras&&!opcoes.ignoraInvisivel&&'Uno com as Sombras',
    aliado&&efeitos.protetoresAncestrais&&alvoIgual(efeitos.protetoresAncestrais.alvo,fonte)&&'Protetores Ancestrais',
    opcoes.modoAtaqueRecebido==='desvantagem'&&'Desvantagem informada'
  ].filter(Boolean);
  const temVantagem=opcoes.modoAtaqueRecebido==='vantagem'||situacao.vantagem.length>0;
  const elusivo=!aliado&&regras.porClasse.ladino?.nivel>=18&&!opcoes.personagemIncapacitado&&temVantagem;
  const vantagem=temVantagem&&!elusivo;
  const emDesvantagem=desvantagens.length>0;
  const modo=modoConformeCondicoes('normal',vantagem,emDesvantagem);
  const dados=Array.from({length:modo==='normal'?1:2},()=>1+Math.floor(rng()*20));
  const natural=modo==='vantagem'?Math.max(...dados):Math.min(...dados);
  const canhao=meiaCoberturaCanhao(regras,efeitos,opcoes.pertoCanhao);
  const ca=(aliado?caAliado:regras.armadura)+Number(canhao)*2;
  const penalidade=perdicao?1+Math.floor(rng()*4):0;
  const total=natural+bonus-penalidade;
  const acertou=natural===20||natural!==1&&total>=ca;
  const critico=natural===20||acertou&&situacao.critico;
  return {fonte,aliado,alvo:nomeAlvo(opcoes.nomeAlvoRecebido),ca,total,critico,acertou,modo,detalhe:[
    'Ataque de '+fonte+' · d20 ['+dados.join(', ')+'] '+(bonus<0?'− '+Math.abs(bonus):'+ '+bonus)+(penalidade?' · Perdição −'+penalidade:'')+' = '+total+' contra CA '+ca,
    situacao.vantagem.join(' e '),emDesvantagem?desvantagens.join(' e '):null,vantagem&&emDesvantagem?'Vantagem e desvantagem se anulam':null,
    elusivo?'Elusivo · cancela vantagem':null,
    canhao?'Posição Fortificada · +2 CA':null,critico?'Crítico':acertou?'Acertou':'Errou'
  ].filter(Boolean).join(' · ')};
}

export function reflexoDoPensamento(bruxo,tipo,valor,fonte,defesa){
  if(bruxo?.subclasseId!=='grande-antigo'||bruxo.nivel<10||tipo!=='psíquico'||!fonte||valor<=0) return null;
  return {alvo:fonte,tipo,valor:ajustarDefesa(valor,defesa),bruto:valor,habilidade:'Escudo do Pensamento'};
}

export function poderesCombate(regras){
  const {artifice,ladino,bardo,monge,bruxo}=regras.porClasse;
  return {
    ...poderesInvocacoes(bruxo),
    ...poderesInfusoes(regras.infusoesAtivas||{}),
    ...regras.porClasse.clerigo?.nivel>=10&&{intervencaoDivina:{nome:'Intervenção Divina',economia:'acao',recurso:'intervencaoDivina',
      efeito:'Peça auxílio à sua divindade. Em caso de sucesso, o mestre determina o auxílio e o recurso fica indisponível por 7 dias.'}},
    ...regras.porClasse.mago&&{recuperacaoArcana:{nome:'Recuperação Arcana',economia:'livre',recurso:'recuperacaoArcana',
      origemDBA:'mago',dba:true,foraAcaoDBA:true,circulosDBA:true,marcasBr:{gatilhoDBA:'Terminei um descanso curto'},
      efeito:'Ao terminar um descanso curto, recupere espaços de até 5º círculo. A soma dos círculos pode chegar à metade do seu nível de mago, arredondada para cima. Use uma vez por dia.'}},
    ...regras.nivelPaladino>=14&&{toquePurificador:{nome:'Toque Purificador',economia:'acao',recurso:'toquePurificador',magiaToque:true,
      escolhas:{eu:'Em mim',aliado:'Em uma criatura voluntária'},
      efeito:'Encerre uma magia que afeta você ou uma criatura voluntária que você toca.'}},
    esquivarBasico:{nome:'Esquivar',economia:'acao',
      efeito:'Até o início do seu próximo turno, os ataques de criaturas que você vê têm desvantagem. Você tem vantagem em resistências de Destreza. Esses benefícios acabam se ficar incapacitado ou com deslocamento zero.'},
    ...ladino?.nivel>=2&&{acaoArdilosa:{nome:'Ação Ardilosa',economia:'bonus',
      efeito:'Use a ação bônus para Disparar, Desengajar ou Esconder-se.',escolhas:{disparar:'Disparar',desengajar:'Desengajar',esconder:'Esconder-se'}}},
    ...ladino?.nivel>=5&&{esquivaSobrenatural:{nome:'Esquiva Sobrenatural',economia:'reacao',reduzirAtaque:'metade',
      efeito:'Quando um atacante que você vê acerta, reduza pela metade o dano do ataque contra você.'}},
    ...monge?.nivel>=3&&{desviarProjeteis:{nome:'Desviar Projéteis',economia:'reacao',reduzirAtaque:'projetil',
      alvoOpcional:true,ataqueMagico:true,defesaBr:true,
      marcasBr:{projetilElegivel:'O ataque à distância atingiu e lançou um projétil',arremessarProj:'Se pegar o projétil, devolver por 1 ki'},
      efeito:'Reduza em 1d10 + Destreza + nível de monge. Se zerar o dano, pode pegar um projétil pequeno com a mão livre e devolvê-lo por 1 ki.'}},
    ...monge?.nivel>=18&&{corpoVazio:{nome:'Corpo Vazio',economia:'acao',
      efeito:'Gaste 4 ki para ficar invisível e resistir a todos os tipos de dano salvo força, por 1 minuto.'}},
    ...bardo?.nivel>=6&&{contraencanto:{nome:'Contraencanto',economia:'acao',
      efeito:'Você e aliados que possam ouvi-lo a até 9 m têm vantagem em resistências contra medo e enfeitiçamento até o fim do seu próximo turno.'}},
    ...artifice?.nivel>=11&&artifice.itemArmazenado&&{itemArmazenado:{nome:'Item Armazenador de Magia',economia:'acao',recurso:'itemArmazenado',
      efeito:'Uma criatura que segura o item usa uma ação para produzir o efeito da magia armazenada. Se houver concentração, quem usa o item a mantém.',
      invocacaoCombate:artifice.itemArmazenado,origemDBA:'artifice',alvoOpcional:true,armazenadaCombate:true}},
    ...bruxo?.nivel>=20&&{mestreMistico:{nome:'Mestre Místico','economia':'livre',recurso:'mestreMistico',
      efeito:'Após 1 minuto suplicando ao patrono, recupere todos os espaços da sua Magia de Pacto. Uma vez por descanso longo.',
      mestreMistico:true,marcasBr:{suplicouPatrono:'Passei 1 minuto suplicando ao patrono'}}},
    ...artifice?.nivel>=7&&{lampejoGenialidade:{nome:'Lampejo de Genialidade',economia:'reacao',recurso:'lampejoGenialidade',
      efeito:'Quando você ou uma criatura visível a até 9 m fizer um teste de atributo ou uma resistência, some seu modificador de Inteligência. Gaste uma reação.',
      lampejo:true,alvoOpcional:true}},
    ...artifice?.nivel>=20&&{almaArtifice:{nome:'Alma do Artífice · Evitar queda','economia':'reacao',recurso:'infusoesAlma',
      efeito:'Quando cair a 0 PV sem morrer instantaneamente, encerre uma infusão de artífice para ficar com 1 PV.',
      almaArtifice:true}}
  };
}

