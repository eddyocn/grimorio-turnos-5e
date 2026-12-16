import { alvoIgual,nomeAlvo } from './dano-buffs.mjs';
import { ajustarDefesa } from './dano-magias.mjs';

const conjuracoes={
  armaduraSombras:{nome:'Armadura de Sombras',magia:'Mage Armor',pessoal:true},
  vigorInfernal:{nome:'Vigor Infernal',magia:'False Life',pessoal:true},
  visoesNebulosas:{nome:'Visões Enevoadas',magia:'Silent Image'},
  mascaraFaces:{nome:'Máscara de Muitas Faces',magia:'Disguise Self',pessoal:true},
  visaoMistico:{nome:'Visão Mística',magia:'Detect Magic',pessoal:true},
  passoAscendente:{nome:'Passo Ascendente',nivel:9,magia:'Levitate',pessoal:true},
  saltoSobrenatural:{nome:'Salto Sobrenatural',nivel:9,magia:'Jump',pessoal:true},
  mestreFormas:{nome:'Mestre de Incontáveis Formas',nivel:15,magia:'Alter Self',pessoal:true},
  visoesDistantes:{nome:'Visões de Reinos Distantes',nivel:15,magia:'Arcane Eye'},
  mortalhaSombras:{nome:'Mortalha de Sombras',nivel:15,magia:'Invisibility'},
  correntesCarceri:{nome:'Correntes de Cárceri',nivel:15,pacto:'corrente',magia:'Hold Monster',teste:'Sabedoria',carceri:true,
    descricao:'Só funciona em celestiais, ínferos ou elementais. Cada criatura pode ser alvo uma vez por descanso longo.'},
  fugaTrapaceiro:{nome:'Fuga do Trapaceiro',nivel:7,magia:'Freedom of Movement',pessoal:true,uso:true},
  domProfundezas:{nome:'Dádiva das Profundezas',nivel:5,magia:'Water Breathing',uso:true,
    descricao:'Permite respirar debaixo d’água e concede deslocamento de natação igual ao de caminhada mesmo sem conjurar a magia.'},
  servidaoImortal:{nome:'Servidão Imortal',nivel:5,magia:'Animate Dead',uso:true,tempo:'1 minuto'},
  ladraoDestinos:{nome:'Ladrão de Cinco Destinos',magia:'Bane',pagaPacto:true,teste:'Carisma',area:true},
  menteAtolada:{nome:'Atolar a Mente',nivel:5,magia:'Slow',pagaPacto:true,teste:'Sabedoria',area:true},
  pressagioFunesto:{nome:'Sinal de Mau Agouro',nivel:5,magia:'Bestow Curse',pagaPacto:true,teste:'Sabedoria'},
  esculpirCarne:{nome:'Escultor da Carne',nivel:7,magia:'Polymorph',pagaPacto:true,teste:'Sabedoria'},
  sussurrosSedutores:{nome:'Sussurros Sedutores',nivel:7,magia:'Compulsion',pagaPacto:true,teste:'Sabedoria',area:true},
  palavraTerrivel:{nome:'Palavra Terrível',nivel:7,magia:'Confusion',pagaPacto:true,teste:'Sabedoria',area:true},
  servosCaos:{nome:'Servos do Caos',nivel:9,magia:'Conjure Elemental',pagaPacto:true,tempo:'1 minuto'}
};
const ativo=(nome,nivel,economia,efeito,dados={})=>({nome,nivel,economia,efeito,...dados});
const confirmacao=(rotulo='O gatilho descrito aconteceu na mesa')=>({marcasBr:{confirmaInvocacao:rotulo}});
const recursos={
  tumbaLevistus:{nome:'Tumba de Levistus',nivel:5,curto:true},mantoMoscas:{nome:'Manto de Moscas',nivel:5,curto:true},
  olharFantasmal:{nome:'Olhar Fantasmal',nivel:7,curto:true},ligacaoTalisma:{nome:'Ligação do Talismã',nivel:12,pacto:'talisma',prof:true},
  protecaoTalisma:{nome:'Proteção do Talismã',nivel:7,pacto:'talisma',prof:true},domProtetores:{nome:'Dádiva dos Protetores',nivel:9,pacto:'tomo'}
};
export const invocacoesCombate={
  agonizante:{nome:'Rajada Agonizante',truque:true},repulsiva:{nome:'Rajada Repulsiva',truque:true},
  lancaMistico:{nome:'Lança Mística',truque:true},hadar:{nome:'Garras de Hadar',truque:true},
  letargia:{nome:'Lança da Letargia',truque:true},menteMistico:{nome:'Mente Mística'},
  sedeLamina:{nome:'Sede da Lâmina',nivel:5,pacto:'lamina'},armaPacto:{nome:'Arma de Pacto Aprimorada',pacto:'lamina'},
  bebeVida:{nome:'Bebedor de Vida',nivel:12,pacto:'lamina'},
  golpeMistico:{nome:'Golpe Místico',nivel:5,pacto:'lamina'},
  vistaDiabo:{nome:'Visão do Diabo'},umaComSombras:{nome:'Uno com as Sombras'},
  visaoBruxa:{nome:'Visão da Bruxa',nivel:15},olharDuasMentes:{nome:'Olhar de Duas Mentes'},
  maldicaoEnlouquecedora:{nome:'Maldição Enlouquecedora',nivel:5},
  maldicaoImplacavel:{nome:'Maldição Implacável',nivel:7},
  domVida:{nome:'Dádiva dos Eternamente Vivos',pacto:'corrente'},
  investimentoCorrente:{nome:'Investimento do Mestre da Corrente',pacto:'corrente'},
  repreensaoTalisma:{nome:'Repreensão do Talismã',pacto:'talisma'},
  ...recursos,...conjuracoes
};

export const duracoesInvocacoes={tumbaLevistus:2,mantoMoscas:null,olharFantasmal:10,umaComSombras:null,
  olharDuasMentes:2,comandarFamiliarInv:1,golpeMisticoTurno:1};
export const rotulosInvocacoes={tumbaLevistus:'Tumba de Levistus · Incapacitado, deslocamento 0 e vulnerável a fogo',
  mantoMoscas:'Manto de Moscas',olharFantasmal:'Olhar Fantasmal · Concentração',umaComSombras:'Uno com as Sombras · Invisível',
  olharDuasMentes:'Olhar de Duas Mentes',comandarFamiliarInv:'Familiar comandado com a ação bônus'};

const outros={
  tumbaLevistus:ativo('Tumba de Levistus',5,'reacao','Ao sofrer dano, gaste a reação para receber 10 PV temporários por nível de bruxo antes do dano que disparou a reação. Depois, seu deslocamento é zero, você fica incapacitado e vulnerável a fogo até o fim do seu próximo turno.',{recurso:'tumbaLevistus'}),
  mantoMoscas:ativo('Manto de Moscas',5,'bonus','Crie uma aura de 1,5 m até ficar incapacitado ou dispensá-la. Criaturas que iniciam o próprio turno nela sofrem seu Carisma em dano de veneno, mínimo 0.',{recurso:'mantoMoscas'}),
  moscasDano:ativo('Manto de Moscas · Dano',5,'livre','Selecione a criatura que iniciou o próprio turno na aura.',{invocacaoPai:'mantoMoscas',exige:'mantoMoscas',alvo:true,defesaBr:true}),
  moscasFim:ativo('Manto de Moscas · Dispensar',5,'bonus','Encerre a aura.',{invocacaoPai:'mantoMoscas',exige:'mantoMoscas'}),
  olharFantasmal:ativo('Olhar Fantasmal',7,'acao','Veja através de objetos sólidos a até 9 m por 1 minuto com concentração.',{recurso:'olharFantasmal'}),
  umaComSombras:ativo('Uno com as Sombras',2,'acao','Na penumbra ou escuridão, fique invisível até se mover, usar ação, ação bônus ou reação.',confirmacao('Estou na penumbra ou na escuridão')),
  olharDuasMentes:ativo('Olhar de Duas Mentes',2,'acao','Toque um humanoide voluntário para usar os sentidos dele até o fim do seu próximo turno. Pode renovar com uma ação no mesmo plano. Você perde visão e audição de seu arredor.',{...confirmacao('O humanoide é voluntário e está ao alcance ou o vínculo já está ativo'),alvo:true}),
  maldicaoEnlouquecedora:ativo('Maldição Enlouquecedora',5,'bonus','Cause Carisma de dano psíquico, mínimo 1, ao alvo amaldiçoado visível a até 9 m e às criaturas escolhidas junto dele.',{alvo:true,defesaBr:true,areaInvocacao:true,...confirmacao('Vejo o alvo a até 9 m e as criaturas adicionais estão a até 1,5 m dele')}),
  maldicaoImplacavel:ativo('Maldição Implacável',7,'bonus','Teleporte-se até 9 m para um espaço desocupado visível a até 1,5 m do alvo amaldiçoado visível.',{alvo:true,...confirmacao('Vejo o alvo e há espaço elegível a até 9 m de mim')}),
  ligacaoTalisma:ativo('Ligação do Talismã',12,'acao','Teleporte-se ao portador do talismã ou registre a ação dele para se teleportar até você no mesmo plano.',{alvo:true,recurso:'ligacaoTalisma',...confirmacao('O talismã está com outra criatura no mesmo plano')}),
  protegeOutro:ativo('Proteção do Talismã · Portador',7,'livre','O portador que falhou numa resistência pode somar 1d4.',{invocacaoPai:'protecaoTalisma',recurso:'protecaoTalisma',alvo:true,entrada:'Total da resistência antes do d4',compararCB:true,...confirmacao('O portador falhou nessa resistência')}),
  talismaTesteOutro:ativo('Pacto do Talismã · Teste do portador',3,'livre','O portador que falhou num teste de atributo pode somar 1d4.',{pactoBase:'talisma',recurso:'talismTeste',alvo:true,entrada:'Total do teste antes do d4',compararCB:true,...confirmacao('O portador falhou nesse teste de atributo')}),
  repreensaoTalisma:ativo('Repreensão do Talismã',3,'reacao','Quando o portador é atingido por um agressor visível a até 9 m de você, cause sua proficiência em dano psíquico e empurre o agressor até 3 m para longe do portador.',{alvo:true,defesaBr:true,...confirmacao('O agressor visível acertou o portador e está a até 9 m de mim')}),
  domProtetores:ativo('Dádiva dos Protetores · Aliado',9,'livre','Um aliado com nome no livro fica com 1 PV quando cair a 0 sem morrer instantaneamente. O uso é compartilhado com os demais nomes no livro.',{recurso:'domProtetores',alvo:true,...confirmacao('O aliado cujo nome está no livro caiu a 0 PV sem morte instantânea')}),
  comandarFamiliarInv:ativo('Investimento da Corrente · Comandar familiar',3,'bonus','Ordene que o familiar use a ação Atacar no turno dele. Role na seção de invocações do simulador.',{invocacaoPai:'investimentoCorrente'}),
  resistirFamiliarInv:ativo('Investimento da Corrente · Defender familiar',3,'reacao','Quando seu familiar sofre dano, conceda resistência contra esta instância.',{invocacaoPai:'investimentoCorrente',entrada:'Dano do familiar antes da resistência',defesaBr:true,...confirmacao('O familiar pode receber resistência contra esse dano')})
};

export function poderesInvocacoes(bruxo){
  if(!bruxo) return {};
  const inv=bruxo.invocacoes;
  return Object.fromEntries([
    ...Object.entries(conjuracoes).flatMap(([id,x])=>inv.includes(id)?[[id,{...x,economia:'acao',
      efeito:'Conjure '+x.magia+(x.pagaPacto?' com um espaço de Pacto, uma vez por descanso longo.':x.uso?' sem espaço, uma vez por descanso longo.':' sem gastar espaço.')+
        (x.descricao?' '+x.descricao:''),alvo:!!(x.teste&&!x.area),alvoOpcional:!x.teste&&!x.pessoal,areaInvocacao:x.area,
      invocacaoCombate:x.magia,origemDBA:'bruxo',slotDePacto:x.pagaPacto,
      recurso:x.uso||x.pagaPacto?id:'',marcasBr:{...(x.tempo?{completouTempo:'Concluí o tempo de conjuração de '+x.tempo}:{}),
        ...(x.carceri?{confirmaCarceri:'O alvo é celestial, ínfero ou elemental'}:{}),
        ...(x.magia==='Polymorph'?{alvoVoluntarioInv:'O alvo é voluntário'}:{})}}]]:[]),
    ...Object.entries(outros).filter(([id,x])=>bruxo.nivel>=x.nivel&&(x.pactoBase?bruxo.pacto===x.pactoBase:inv.includes(x.invocacaoPai||id)))
      .map(([id,p])=>[id,{...p,efeitoInvocacao:true,foraAcaoInvocacao:id==='domProtetores'}])
  ]);
}

export function reservasInvocacoes(bruxo,prof,incluir){
  for(const id of bruxo?.invocacoes||[]){
    const spell=conjuracoes[id], rec=recursos[id];
    if(spell?.uso||spell?.pagaPacto) incluir(id,spell.nome,1);
    if(rec) incluir(id,rec.nome,rec.prof?prof:1,rec.curto===true);
  }
  if(bruxo?.pacto==='talisma') incluir('talismTeste','Talismã · Dados de teste',prof,false,4);
}

export const marcaCarceri=alvo=>'carceri:'+nomeAlvo(alvo).toLocaleLowerCase('pt-BR');
export const alvosAmaldicoados=(estado,efeitos)=>[...new Set([
  efeitos.maldicaoLamina?.alvo,
  ...estado.efeitos.filter(m=>m.buff?.gatilho==='marca-hex'||['dnd14-hex','srd14-bestow-curse'].includes(m.id)||m.reuso?.maleficioInvocacao)
    .flatMap(m=>[m.buff?.alvo,...(m.reuso?.alvos||[])])
].filter(Boolean))];

const dado=(n,rng)=>1+Math.floor(n*rng());
export function resolverInvocacao({id,poder,opcoes,uso,alvo,efeitos,regras,turno,estado,rng,temFamiliar,efeito}){
  const bruxo=regras.porClasse.bruxo;
  const ativar=(id,alvo,dado)=>({...uso,efeitosDeClasse:[efeito(id,alvo,dado)]});
  const dano=(nome,tipo,bruto,defesa)=>({nome,alvo:nome,dano:true,tipo,valor:ajustarDefesa(bruto,defesa),detalhe:poder.nome});
  if(poder.marcasBr?.confirmaInvocacao&&!opcoes.confirmaInvocacao) throw Error('Confirme o gatilho da invocação.');
  switch(id){
    case 'tumbaLevistus': {
      const linhas=turno?.recebidos||[];
      const i=linhas.findLastIndex(l=>l.valor>0&&!l.ataque?.aliado);
      if(i<0) throw Error('Registre primeiro o dano que dispara a Tumba de Levistus.');
      const pv=10*bruxo.nivel;
      return {...ativar(id,'',pv),focoCB:true,tumbaEvento:{indice:i,momento:linhas[i].momentoSaude,pv},
        nota:pv+' PV temporários absorvem o dano que ativou a Tumba. O gelo dura até o fim do seu próximo turno.'};
    }
    case 'mantoMoscas':
    case 'umaComSombras':
    case 'olharDuasMentes':
      return ativar(id,alvo);
    case 'olharFantasmal':
      return {...ativar(id),focoCB:true};
    case 'moscasFim':
      return {...uso,efeitosDeClasse:[{id:'mantoMoscas',encerrar:true}]};
    case 'moscasDano':
      return {...uso,linhas:[dano(alvo,'de veneno',Math.max(0,regras.mods.car),opcoes.defesaHabilidade)]};
    case 'maldicaoEnlouquecedora':
    case 'maldicaoImplacavel':{
      if(!alvosAmaldicoados(estado,efeitos).some(nome=>alvoIgual(nome,alvo))) throw Error('Escolha uma criatura com seu Malefício ou outra maldição de bruxo ativa.');
      if(id==='maldicaoImplacavel') return {...uso,nota:'Teleportou-se para um espaço visível junto de '+alvo+'.'};
      const nomes=[{nome:alvo,defesa:opcoes.defesaHabilidade},...(opcoes.alvosHabilidade||[])].filter(a=>nomeAlvo(a.nome));
      return {...uso,linhas:nomes.filter((a,i)=>nomes.findIndex(x=>alvoIgual(nomeAlvo(x.nome),nomeAlvo(a.nome)))===i)
        .map(a=>dano(nomeAlvo(a.nome),'psíquico',Math.max(1,regras.mods.car),a.defesa))};
    }
    case 'ligacaoTalisma':
      return {...uso,nota:'Teletransporte pelo talismã · '+alvo+'.'};
    case 'protegeOutro':
    case 'talismaTesteOutro': {
      const n=dado(4,rng), total=Number(opcoes.valorHabilidade)+n;
      return {...uso,linhas:[{nome:alvo,valor:0,estado:'Total '+total,detalhe:poder.nome+' · +'+n+' após a falha.'}]};
    }
    case 'repreensaoTalisma':
      return {...uso,linhas:[dano(alvo,'psíquico',regras.prof,opcoes.defesaHabilidade)]};
    case 'domProtetores':
      return {...uso,linhas:[{nome:alvo,valor:1,estado:'Permanece com 1 PV',detalhe:poder.nome+' · O uso compartilhado foi gasto.'}]};
    case 'comandarFamiliarInv':
      if(!temFamiliar) throw Error('Registre o familiar do Pacto da Corrente antes de comandar.');
      return ativar(id);
    default:
      throw Error('Invocação de combate indisponível.');
  }
}

