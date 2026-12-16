import { juramentosAdicionais } from './juramentos-2014.mjs';
import { manobras, manobrasConhecidas, runas } from './marciais-2014.mjs';
import { duracoesBarbaroLadino, poderesBarbaroLadino, reservasBarbaroLadino } from './barbaro-ladino-2014.mjs';
import { duracoesMP, poderesMP, reservasMP } from './monge-patrulheiro-2014.mjs';
import { duracoesMF, poderesMF, reservasMF } from './mago-feiticeiro-2014.mjs';
import { duracoesCB, marcaCB, poderesCB, prefixosCB, reservasCB } from './clerigo-bardo-2014.mjs';
import { duracoesDBA,poderesDBA,reservasDBA } from './druida-bruxo-artifice-2014.mjs';
import { marcaCombate,marcasDeCombate,poderesCombate } from './combate-subclasses-2014.mjs';
import { dadosCompartilhados } from './magias-companheiros-2014.mjs';
import { identificarCondicao } from './condicoes-combate-2014.mjs';
import { chaveConscienciaPrimal, duracoesTasha, magiasConscienciaPrimal, poderesOpcionais, reservasOpcionais } from './opcionais-tasha-2014.mjs';
import { reservasInfusao } from './infusoes-artifice-2014.mjs';
import { duracoesInvocacoes,marcaCarceri,reservasInvocacoes } from './invocacoes-bruxo-2014.mjs';

const poder = (nome,economia,efeito,extra = {}) => ({nome,economia,efeito,...extra});

const guerreiro = {
  segundoFolego:poder('Retomar o Fôlego','bonus','Recupere 1d10 + nível de guerreiro em PV.',{recurso:'folego'}),
  espirito:poder('Espírito de Luta','bonus','Vantagem nos ataques com arma até o fim do turno. Gera PV temporários.',
    {sub:'samurai',recurso:'espirito',rodadas:1}),
  gigante:poder('Poder do Gigante','bonus','Cresce quando há espaço, tem vantagem em testes e resistências de Força e causa dano extra em um acerto por turno.',
    {sub:'rune-knight',recurso:'gigante',rodadas:10}),
  manifestarEco:poder('Manifestar Eco','bonus','Manifeste o eco para poder atacar da posição dele.',
    {sub:'cavaleiro-do-eco',rodadas:null}),
  trocarEco:poder('Trocar de Lugar com o Eco','bonus','Troca de posição e gasta 4,5 m do seu deslocamento.',{sub:'cavaleiro-do-eco'}),
  ecoAvatar:poder('Avatar do Eco','acao','Veja e ouça pelo eco por até 10 minutos. Seu corpo fica cego e surdo e o eco pode se afastar até 300 m.',
    {nivel:7,sub:'cavaleiro-do-eco',exige:'manifestarEco',rodadas:100}),
  recuperarEco:poder('Recuperar Potencial','livre','Quando um eco é destruído por dano e você está sem PV temporários, receba 2d6 + Constituição em PV temporários.',
    {nivel:15,sub:'cavaleiro-do-eco',exige:'manifestarEco',recurso:'recuperarEco'}),
  martirSombras:poder('Mártir das Sombras','reacao','O ataque contra outro alvo é redirecionado ao eco, antes da jogada de ataque.',
    {nivel:10,sub:'cavaleiro-do-eco',recurso:'martir'}),
  magiaGuerra:poder('Magia de Guerra','bonus','Faça um ataque com arma como ação bônus após conjurar com sua ação.',
    {nivel:7,sub:'cavaleiro-arcano',arma:true}),
  chamarArma:poder('Vínculo com Arma · Convocar','bonus','Traga para a mão uma arma vinculada que esteja no mesmo plano.',
    {nivel:3,sub:'cavaleiro-arcano',armaVinculada:true}),
  manobraProtetora:poder('Manobra Protetora','reacao','Some 1d8 à CA para aquele ataque. Se o ataque ainda acertar, o alvo tem resistência ao dano.',
    {nivel:7,sub:'cavaleiro',recurso:'protetora',entrada:'Total do ataque recebido',defesaCA:true}),
  campoProtetor:poder('Campo Protetor','reacao','Quando você ou uma criatura visível a até 9 m sofre dano, reduza o dano em um dado psiônico mais Inteligência, mínimo 1.',
    {sub:'psi-warrior',recurso:'psi',entrada:'Dano recebido',reduz:true}),
  recuperarPsi:poder('Recuperar Dado Psiônico','bonus','Recupere um dado de energia psiônica. Este uso volta em um descanso curto ou longo.',
    {sub:'psi-warrior',recurso:'recuperarPsi'}),
  movimentoPsi:poder('Movimento Telecinético','acao','Mova até 9 m um objeto Grande ou menor ou uma criatura voluntária, diferente de você, visível a até 9 m.',
    {sub:'psi-warrior',recurso:'movimentoPsi',alternativo:'psi',alvo:true}),
  saltoPsi:poder('Salto Psiônico','bonus','Até o fim do turno, seu deslocamento de voo é o dobro do deslocamento de caminhada.',
    {nivel:7,sub:'psi-warrior',recurso:'saltoPsi',alternativo:'psi',rodadas:1}),
  menteProtegida:poder('Mente Protegida','livre','No início do turno, gaste um dado para encerrar os efeitos que o deixam amedrontado ou enfeitiçado.',
    {nivel:10,sub:'psi-warrior',recurso:'psi'}),
  baluarteForca:poder('Baluarte de Força','bonus','Conceda meia cobertura a até seu modificador de Inteligência (mínimo 1) em criaturas visíveis a até 9 m, por 1 minuto ou até ficar incapacitado.',
    {nivel:15,sub:'psi-warrior',recurso:'baluarteForca',alternativo:'psi',rodadas:10,cobertura:true}),
  telecinesePsi:poder('Mestre Telecinético · Conjurar Telecinese','acao','Conjure Telecinese com Inteligência, sem componentes, mantendo concentração por até 10 minutos.',
    {nivel:18,sub:'psi-warrior',recurso:'telecinesePsi',alternativo:'psi',disputaPsi:true}),
  moverTelecinese:poder('Telecinese · Mover','acao','Enquanto mantiver concentração, teste Inteligência contra a Força da criatura ou mova um objeto elegível.',
    {nivel:18,sub:'psi-warrior',telecinese:true,disputaPsi:true}),
  ataqueTelecinese:poder('Ataque do Mestre Telecinético','bonus','Enquanto estiver concentrado em Telecinese, faça um ataque com arma.',
    {nivel:18,sub:'psi-warrior',telecinese:true,arma:true,alvo:true}),
  curvarFlecha:poder('Disparo Curvo','bonus','Após errar com uma flecha mágica, faça uma jogada de ataque contra outra criatura a até 18 m do alvo original.',
    {nivel:7,sub:'arqueiro-arcano',arma:true}),
  punirMarca:poder('Punir a Marca','bonus','Contra uma criatura marcada que causou dano a outra pessoa desde seu último turno. Um ataque com vantagem e metade do nível de guerreiro no dano.',
    {sub:'cavaleiro',recurso:'punir',arma:true,alvo:true}),
  escudoRunico:poder('Escudo Rúnico','reacao','Quando outra criatura visível a até 18 m é acertada, obrigue o atacante a rerrolar o d20.',
    {nivel:7,sub:'rune-knight',recurso:'escudoRunico',entrada:'Bônus do ataque',defesaCA:true}),
  forcaAntesMorte:poder('Força Antes da Morte','reacao','Ao cair a 0 PV sem morrer instantaneamente, adie a inconsciência e jogue um turno extra imediatamente.',
    {nivel:18,sub:'samurai',recurso:'forcaAntesMorte'}),
  indomavel:poder('Indomável','livre','Depois de falhar em uma resistência, rerrole e use o novo resultado.',
    {nivel:9,recurso:'indomavel',rerrolagem:true}),
  baluarteEstandarte:poder('Baluarte do Estandarte','livre','Se usou Indomável para Inteligência, Sabedoria ou Carisma, um aliado que veja ou ouça você e falhou contra o mesmo efeito pode rerrolar.',
    {nivel:15,sub:'purple-dragon-knight',rerrolagem:true,alvo:true}),
  ataqueInspirador:poder('Surto Inspirador · Ataque do aliado','livre','Um aliado a até 18 m usa a reação dele para atacar após seu Surto de Ação. A partir do nível 18, podem ser dois aliados.',
    {nivel:10,sub:'purple-dragon-knight',externo:true}),
  conhecerInimigo:poder('Conheça seu Inimigo','livre','Observe ou interaja durante 1 minuto fora do combate e compare duas características com as suas.',
    {nivel:7,sub:'mestre-de-batalha',comparacao:true}),
  montar:poder('Nascido na Sela','livre','Monte ou desmonte usando 1,5 m de deslocamento. Sem incapacitação, pode aterrissar em pé após uma queda da montaria de até 3 m.',
    {nivel:3,sub:'cavaleiro'}),
  oportunidadeVigilante:poder('Defensor Vigilante','livre','Faça um ataque de oportunidade usando a reação especial de um turno alheio em que não gastou a reação normal.',
    {nivel:18,sub:'cavaleiro',arma:true,alvo:true})
};

const reacoesPaladino = {
  almaVinganca:poder('Alma de Vingança','reacao','Quando o alvo do Voto faz um ataque e está ao alcance, faça um ataque com arma corpo a corpo contra ele.',
    {nivel:15,arma:true,alvo:true})
};
const extrasPaladino = {
  repreensaoDesdenhosa:poder('Repreensão Desdenhosa','livre','Uma criatura que acabou de acertar seu personagem sofre dano psíquico igual ao seu Carisma, mínimo 1.',
    {nivel:15,alvo:true,eventos:'Repreensão Desdenhosa'}),
  nimbusDano:poder('Nimbus Sagrado · Dano','livre','Um inimigo que começa o próprio turno na luz plena sofre 10 de dano radiante.',
    {nivel:20,alvo:true,eventos:'Nimbus Sagrado'})
};

export function poderesDeSubclasse(regras,ficha,efeitos=ficha.recursos.subclasses.efeitos) {
  const idPal = regras.porClasse.paladino?.subclasseId;
  const idGue = regras.porClasse.guerreiro?.subclasseId;
  const nPal = regras.nivelPaladino;
  const nGue = regras.porClasse.guerreiro?.nivel || 0;
  const juramento = juramentosAdicionais[idPal];
  const result = {
    ...poderesBarbaroLadino(regras,ficha),
    ...poderesMP(regras,ficha),
    ...poderesMF(regras,ficha),
    ...poderesCB(regras),
    ...poderesDBA(regras,efeitos),
    ...poderesCombate(regras),
    ...poderesOpcionais(ficha,regras),
    ...Object.fromEntries(Object.entries(juramento?.canal || {}).map(([id,p])=>[id,{...p,canal:true}])),
    ...Object.fromEntries(Object.entries(juramento?.outros || {}).filter(([,p])=>nPal>=p.nivel)),
    ...Object.fromEntries(Object.entries(guerreiro).filter(([,p])=>nGue>=(p.nivel || (p.sub ? 3 : 1)) && (!p.sub || idGue===p.sub)))
  };
  if (nGue || nPal || regras.nivelBarbaro || regras.porClasse.ladino || regras.porClasse.monge || regras.porClasse.patrulheiro || regras.porClasse.clerigo || regras.porClasse.bardo || regras.porClasse.druida || regras.porClasse.bruxo || regras.porClasse.artifice) result.oportunidade = poder('Ataque de Oportunidade','reacao','Quando uma criatura visível provoca um ataque de oportunidade, faça um ataque corpo a corpo.',
    {arma:true,alvo:true});
  if (idGue==='purple-dragon-knight') result.segundoFolego={...result.segundoFolego,aliadosCura:true};
  if (idGue==='cavaleiro-do-eco') result.oportunidadeEco=poder('Eco · Ataque de Oportunidade','reacao',
    'Se uma criatura visível próxima ao eco se afasta pelo menos 1,5 m dele, ataque como se estivesse no espaço do eco.',
    {arma:true,alvo:true,exige:'manifestarEco'});
  if (regras.estilosAtivos.has('protecao')) result.estiloProtecao = poder('Estilo Proteção','reacao',
    'Com escudo, imponha desvantagem antes que uma criatura visível role um ataque contra outro alvo a até 1,5 m de você.',
    {entrada:'Bônus do ataque',defesaCA:true});
  if (regras.estilosAtivos.has('interceptacao')) result.estiloInterceptacao = poder('Estilo Interceptação','reacao',
    'Com escudo ou arma, reduza em 1d10 mais proficiência o dano de um ataque contra outro alvo a até 1,5 m de você.',
    {entrada:'Dano do ataque contra o aliado'});
  if (regras.arma.leve && !regras.arma.distancia) result.segundaArma = poder('Combate com Duas Armas','bonus',
    'Após Atacar com uma arma corpo a corpo leve, use a outra arma leve para um ataque como ação bônus.',
    {alvo:true,arma:true,segundaArma:true});
  if (regras.estilosAtivos.has('desarmadoEstilo')) result.danoAgarrado = poder('Combate Desarmado · Agarrão','livre',
    'No início do seu turno, cause 1d4 contundente a uma criatura que esteja agarrada por você.',
    {alvo:true,eventos:'Combate Desarmado'});
  if (idPal === 'vinganca' && nPal >= 15) result.almaVinganca = reacoesPaladino.almaVinganca;
  if (idPal === 'juramento-da-conquista' && nPal >= 15) result.repreensaoDesdenhosa = extrasPaladino.repreensaoDesdenhosa;
  if (idPal === 'devocao' && nPal === 20) result.nimbusDano = extrasPaladino.nimbusDano;
  for (const id of manobrasConhecidas(ficha)) {
    const m = manobras[id];
    if (m?.economia) result[id] = {...m,recurso:'superioridade',
      ...(idGue==='mestre-de-batalha' && regras.estilosAtivos.has('tecnicaSuperior') ? {alternativo:'tecnicaSuperior'} : {}),
      alvo:['finta','encorajar','ripostar','interceptar','arremesso'].includes(id),
      ...(id==='finta' ? {rodadas:1} : {}), ...(id==='aparar' ? {entrada:'Dano recebido',reduz:true} : {}),
      ...(id==='ripostar' ? {arma:true} : {})};
  }
  if (idGue === 'rune-knight') for (const id of ficha.escolhasMarciais.runas || []) {
    const runa = runas[id];
    if (runa && nGue >= (runa.nivel || 3)) result['runa-' + id] = {...runa,recurso:'runa-' + id};
    if (id==='tempestade' && nGue>=7) result.previsaoRunica = poder('Previsão Rúnica','reacao',
      'Escolha aplicar vantagem ou desvantagem antes da jogada. Informe o bônus para rolar e compare com a CA ou CD da mesa.',
      {alvo:true,entrada:'Bônus da jogada',previsao:true});
    if (id==='fogo') {
      result.ferrosQuentes = poder('Grilhões de Fogo · Dano','livre','Um alvo preso pela Runa de Fogo sofre 2d6 de fogo no início do turno.',
        {alvo:true,eventos:'Runa de Fogo'});
      result.soltarGrilhoes = poder('Grilhões de Fogo · Nova resistência','livre','No fim do turno, o alvo repete a resistência de Força. Se passar, os grilhões se desfazem.',
        {alvo:true,teste:'Força',maximo:1,falha:'Continua impedido'});
    }
  }
  return result;
}

export function recursosDeSubclasse(regras,ficha) {
  const g = regras.porClasse.guerreiro;
  const n = g?.nivel || 0, id = g?.subclasseId, {mods,prof} = regras;
  const lista = {};
  const incluir = (id,nome,max,curto = false,dado = 0) => {
    const gasto = ficha.recursos.subclasses.usos[id] || 0;
    lista[id] = {nome,max,curto,dado,gasto,saldo:Math.max(0,max-gasto)};
  };
  reservasBarbaroLadino(regras,incluir);
  reservasMP(regras,incluir);
  reservasMF(regras,incluir);
  reservasCB(regras,incluir);
  reservasDBA(regras,incluir);
  reservasInvocacoes(regras.porClasse.bruxo,regras.prof,incluir);
  const artifice=regras.porClasse.artifice;
  if(artifice?.nivel>=7) incluir('lampejoGenialidade','Lampejo de Genialidade',Math.max(1,mods.int));
  reservasInfusao(regras.infusoesAtivas||{},incluir);
  reservasOpcionais(ficha,regras,incluir);
  if(artifice?.nivel>=20) incluir('infusoesAlma','Infusões ativas · Alma do Artífice',
    ficha.escolhasDBA.itensInfundidos.itens.length||ficha.escolhasDBA.infusoes);
  if(artifice?.nivel>=11&&artifice.itemArmazenado) incluir('itemArmazenado','Usos do Item Armazenador',Math.max(2,2*mods.int));
  if(regras.porClasse.bruxo?.nivel>=20) incluir('mestreMistico','Mestre Místico',1);
  for(const [i,id] of (regras.porClasse.bruxo?.arcanos||[]).entries()) if(id) incluir(['arcanoSexto','arcanoSetimo','arcanoOitavo','arcanoNono'][i], 'Arcano Místico · '+(i+6)+'º círculo',1);
  for(const [i,id] of (regras.porClasse.mago?.assinaturas||[]).entries()) if(id) incluir(i===0?'assinaturaPrimeira':'assinaturaSegunda', 'Magia Característica · '+(i+1),1,true);
  if(regras.porClasse.clerigo?.nivel>=10) incluir('intervencaoDivina','Intervenção Divina',1);
  if (regras.porClasse.mago) incluir('recuperacaoArcana','Recuperação Arcana',1);
  if (regras.nivelPaladino>=14) incluir('toquePurificador','Toque Purificador',Math.max(1,mods.car));
  if (n) incluir('folego','Retomar o Fôlego',1,true);
  if (n>=9) incluir('indomavel','Indomável',1+Number(n>=13)+Number(n>=17));
  if (id === 'mestre-de-batalha') incluir('superioridade','Dados de superioridade',4+Number(n>=7)+Number(n>=15),true,n>=18?12:n>=10?10:8);
  if (regras.estilosAtivos.has('tecnicaSuperior')) incluir(id==='mestre-de-batalha'?'tecnicaSuperior':'superioridade',
    'Dado de Técnica Superior',1,true,id==='mestre-de-batalha' && n>=10 ? n>=18 ? 12 : 10 : 6);
  if (id === 'samurai') {
    incluir('espirito','Espírito de Luta',3);
    if (n>=18) incluir('forcaAntesMorte','Força Antes da Morte',1);
  }
  if (id === 'arqueiro-arcano') incluir('disparo','Disparo Arcano',2,true);
  if (id === 'cavaleiro-do-eco') {
    incluir('encarnacao','Liberar Encarnação',Math.max(1,mods.con));
    if (n>=10) incluir('martir','Mártir das Sombras',1,true);
    if (n>=15) incluir('recuperarEco','Recuperar Potencial',Math.max(1,mods.con));
  }
  if (id === 'cavaleiro') {
    incluir('punir','Punir a Marca',Math.max(1,mods.for));
    if (n>=7) incluir('protetora','Manobra Protetora',Math.max(1,mods.con));
  }
  if (id === 'psi-warrior') {
    incluir('psi','Dados psiônicos',prof*2,false,n>=17?12:n>=11?10:n>=5?8:6);
    incluir('recuperarPsi','Recuperar Dado Psiônico',1,true);
    incluir('movimentoPsi','Movimento Telecinético',1,true);
    if (n>=7) incluir('saltoPsi','Salto Psiônico',1,true);
    if (n>=15) incluir('baluarteForca','Baluarte de Força',1);
    if (n>=18) incluir('telecinesePsi','Telecinese Psiônica',1);
  }
  if (id === 'rune-knight') {
    incluir('gigante','Poder do Gigante',prof,false,n>=18?10:n>=10?8:6);
    if (n>=7) incluir('escudoRunico','Escudo Rúnico',prof);
    for (const runa of ficha.escolhasMarciais.runas || []) {
      if (n>=(runas[runa].nivel || 3)) incluir('runa-'+runa,runas[runa].nome,n>=15?2:1,true);
    }
  }
  if (regras.porClasse.paladino?.subclasseId==='juramento-da-conquista' && regras.nivelPaladino===20) {
    incluir('conquistador','Conquistador Invencível',1);
  }
  if (regras.porClasse.paladino?.subclasseId==='oath-of-glory' && regras.nivelPaladino>=15) {
    incluir('defesaGloriosa','Defesa Gloriosa',Math.max(1,mods.car));
  }
  const p = regras.porClasse.paladino;
  if (p?.subclasseId==='ancioes' && p.nivel>=15) incluir('sentinelaImortal','Sentinela Imortal',1);
  const capstones = {ancioes:['campeaoAnciao','Campeão Ancião'],vinganca:['anjoVingador','Anjo Vingador'],
    'oath-of-the-crown':['campeaoExaltado','Campeão Exaltado'],'oath-of-glory':['lendaViva','Lenda Viva'],
    'oath-of-the-watchers':['baluarteMortal','Baluarte Mortal'],'quebrador-de-juramento':['senhorPavor','Senhor do Pavor']};
  if (p?.nivel===20 && capstones[p.subclasseId]) incluir(...capstones[p.subclasseId],1);
  return lista;
}

const duracoes = {
  ...duracoesTasha,
  luzArmaInfusao:null,vidaHomunculo:null,homunculoReacao:1,intervencaoEspera:null,
  ...duracoesBarbaroLadino,...duracoesMP,...duracoesMF,...duracoesCB,...duracoesDBA,...duracoesInvocacoes,contraencanto:2,esquivarBasico:1,corpoVazio:10,itemReservado:null,matadorFavorecidoTurno:1,furiaImplacavelCD:null,hadarTurno:1,letargiaTurno:1, escolhaSurto:10, claraoResolvido:10, espiritoPendente:1, abreClarao:1,
  armaSagrada:10, nimbus:10, votoInimizade:10, emissarioPaz:100, atletaInigualavel:100, vontadeVigilante:10,
  conquistadorInvencivel:10, espirito:1, gigante:10, manifestarEco:null, finta:1, marcaInabalavel:2,
  'runa-gelo':100, 'runa-colina':10, 'runa-tempestade':10, trocaTatica:1,
  campeaoAnciao:10, anjoVingador:600, campeaoExaltado:600, lendaViva:10, baluarteMortal:10, senhorPavor:10,
  ecoAvatar:100, saltoPsi:1, baluarteForca:10, turnoAntesMorte:null
};

export const marcaMistica = alvo => 'mistico:' + alvo.toLocaleLowerCase('pt-BR');
export const marcaDeCavaleiro = alvo => 'cavaleiro:' + alvo.toLocaleLowerCase('pt-BR');
export const marcaDeFogo = alvo => 'fogo:' + alvo.toLocaleLowerCase('pt-BR');
export const marcaDoAnjo = alvo => 'medoAnjo:' + alvo.toLocaleLowerCase('pt-BR');
export const marcaAnjoTestado = alvo => 'testouAnjo:' + alvo.toLocaleLowerCase('pt-BR');
export const marcaBaluarte = alvo => 'baluarteImune:' + alvo.toLocaleLowerCase('pt-BR');

const idsConscienciaPrimal=new Set(Object.keys(magiasConscienciaPrimal).map(chaveConscienciaPrimal));

export function estadoDeSubclasse(dados, nomeAlvo, limite) {
  const usos = Object.fromEntries(Object.entries(dados?.usos || {}).filter(([id])=>/^[a-zA-Z-]{1,32}$/.test(id)||idsConscienciaPrimal.has(id))
    .map(([id,gasto])=>[id,limite(gasto,0,id==='curaCelestial'?21:20,0)]));
  const efeitos = Object.fromEntries(Object.entries(dados?.efeitos || {}).flatMap(([id,e]) => {
    if (!e) return [];
    const alvo = nomeAlvo(e.alvo);
    const cb = alvo && Object.keys(prefixosCB).find(k=>id===marcaCB(k,alvo));
    const marca = alvo && Object.keys(marcasDeCombate).find(k=>id===marcaCombate(k,alvo));
    const magiaFera=/^magiaFera:[a-zA-Z0-9-]{1,52}$/.test(id);
    const condicao=identificarCondicao(id,alvo);
    const duracao = condicao?condicao.rodadas:alvo&&id===marcaCarceri(alvo)?null:magiaFera?14400:marca?marcasDeCombate[marca]:cb ? prefixosCB[cb] : alvo && id==='comandarMortoImune:'+alvo.toLocaleLowerCase('pt-BR') ? null :
      alvo && ['imuneIntimidacao:','reforcoEspaco:','olharHipnoticoImune:','encantoInstintivoImune:','presencaDraconicaTesteImune:']
        .some(prefixo=>id===prefixo+alvo.toLocaleLowerCase('pt-BR')) ? 14400 :
      alvo && (id === marcaMistica(alvo) || id === marcaDeCavaleiro(alvo)) ? 2 :
      alvo && (id === marcaDeFogo(alvo) || id === marcaDoAnjo(alvo)) ? 10 :
        alvo && id===marcaAnjoTestado(alvo) ? 600 : alvo && id===marcaBaluarte(alvo) ? 14400 :
          Object.hasOwn(duracoes,id) ? duracoes[id] : undefined;
    if (duracao === undefined) return [];
    const rodadas = duracao === null ? null : limite(e.rodadas,0,duracao,0);
    return rodadas !== 0 ? [[id,{rodadas,alvo,...(magiaFera?dadosCompartilhados(e):{}), ...(id==='finta' && e.lados ? {lados:limite(e.lados,4,12,6)} : {}),
      ...(Object.hasOwn(duracoesBarbaroLadino,id) || Object.hasOwn(duracoesMP,id) || Object.hasOwn(duracoesMF,id) || Object.hasOwn(duracoesCB,id) || Object.hasOwn(duracoesDBA,id) || Object.hasOwn(duracoesInvocacoes,id) || magiaFera || cb || marca || condicao || ['vidaHomunculo','intervencaoEspera','escolhaSurto','furiaImplacavelCD'].includes(id) ?
        {dado:limite(e.dado,0,999,0),lados:limite(e.lados,0,['escolherCaos','vidaFera','vidaFeraTransformada'].includes(id)?100:20,0)} : {}),
      ...(['finta','trocaTatica','manifestarEco'].includes(id) ?
      {dado:limite(e.dado,id==='manifestarEco'?1:0,id==='manifestarEco'?2:12,id==='manifestarEco'?1:0)} : {})}]] : [];
  }));
  return {usos,efeitos};
}

export const efeitoMarcial = (id,alvo = '',dado) => ({id,rodadas:duracoes[id],alvo,dado});

export function alterarEfeitoMarcial(efeitos,{id,encerrar,rodadas,alvo,dado,lados,compartilhado}) {
  if (encerrar) delete efeitos[id];
  else efeitos[id] = {rodadas,alvo,dado,lados,...(compartilhado?dadosCompartilhados({compartilhado}):{})};
}
