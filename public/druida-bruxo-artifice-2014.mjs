import { ajustarDefesa } from './dano-magias.mjs';
import { efeitoDeCondicao } from './condicoes-combate-2014.mjs';
import { alvoIgual } from './dano-buffs.mjs';
import { criaturasSRD } from './criaturas-srd-2014.mjs';
import { vidaCriaturasSRD } from './pv-criaturas-srd-2014.mjs';

const p=(nivel,nome,economia,efeito,extra={})=>({nivel,nome,economia,efeito,dba:true,...extra});
const info=(nivel,nome,efeito)=>p(nivel,nome,'',efeito);
const recurso=recurso=>({recurso});
const exige=exige=>({exige});
const escolha=escolhas=>({escolhas});
const marca=(id,rotulo)=>({marcasBr:{[id]:rotulo}});
const entrada=entrada=>({entrada});
const ataque={alvo:true,ataqueMagico:true,defesaBr:true};
const alvo={alvo:true};
const auto={alvoOpcional:true,...marca('incluiEu','Aplicar no meu personagem')};
const teste=(teste,area=false)=>({teste,maximo:area?20:1,areaDBA:area,defesaBr:true,...!area&&alvo});
const forma={lobo:'Lobo · ND 1/4',aranha:'Aranha-lobo gigante · ND 1/4',cavalo:'Cavalo de guerra · ND 1/2',crocodilo:'Crocodilo · ND 1/2',
  aguia:'Águia gigante · ND 1',urso:'Urso pardo · ND 1',tigre:'Tigre · ND 1',cobra:'Serpente constritora gigante · ND 2',escorpiao:'Escorpião gigante · ND 3',
  elefante:'Elefante · ND 4',tubarao:'Tubarão gigante · ND 5',mamute:'Mamute · ND 6',
  ar:'Elemental do ar · ND 5',terra:'Elemental da terra · ND 5',fogo:'Elemental do fogo · ND 5',agua:'Elemental da água · ND 5'};
export const constelacoesDBA={arq:'Arqueiro',cal:'Cálice',dra:'Dragão'};
export const totensDBA={urso:'Urso',falcao:'Falcão',unicornio:'Unicórnio'};
export const geniosDBA={dao:'Dao · contundente',djinni:'Djinni · trovejante',efreeti:'Efreeti · fogo',marid:'Marid · frio'};
const danoGenio={dao:'contundente',djinni:'trovejante',efreeti:'de fogo',marid:'frio'};
const elixires={cura:'Cura',velocidade:'Rapidez',ca:'Resiliência',ousadia:'Ousadia',voo:'Voo',alterar:'Transformação'};
export const canhoesDBA={flamas:'Lança-chamas',balista:'Balista de força',protetor:'Protetor'};
const tipos=['ácido','contundente','cortante','elétrico','de fogo','de força','frio','necrótico','perfurante','psíquico','radiante','trovejante','de veneno'];
const escolhasTipos=Object.fromEntries(tipos.map(x=>[x,x]));
const conjurar=(nome,circulo)=>({magiaDBA:nome,circuloDBA:circulo});

const formaDruida={
  formaSelvagem:p(2,'Forma Selvagem','acao','Assuma a forma de uma criatura já vista. Escolha uma forma, gaste um uso e use a ficha da forma até revertê-la.',{...recurso('formaSelvagem'),...escolha(forma),formasDBA:true}),
  reverterForma:p(2,'Forma Selvagem · Reverter','bonus','Volte à forma normal.',exige('formaSelvagem')),
  atacarForma:p(2,'Forma Selvagem · Ataque da forma','acao','Ataque usando os dados físicos da forma. Para ataques com condição, alcance ou múltiplos golpes, consulte o perfil mostrado.',{...ataque,...exige('formaSelvagem'),...entrada('Quantidade de ataques desta ação')})
};

const druidas={
  'circle-of-the-land':{
    truqueTerra:info(2,'Truque Adicional','Escolha um truque adicional de druida na ficha. As magias do bioma ficam sempre preparadas.'),
    recuperacaoNatural:p(2,'Recuperação Natural','livre','Ao terminar um descanso curto, recupere espaços de até 5º círculo. A soma dos círculos não pode passar de metade do nível de druida, arredondada para cima.',{...recurso('recuperacaoNatural'),circulosDBA:true,foraAcaoDBA:true,...marca('gatilhoDBA','Terminei um descanso curto')}),
    passosTerra:info(6,'Passo da Terra','Ignore terreno difícil não mágico e plantas não mágicas. Vantagem em resistências contra plantas mágicas que impedem movimento.'),
    protecaoNatureza:info(10,'Proteção da Natureza','Imune a veneno e doença. Feéricos e elementais não podem enfeitiçar ou amedrontar você.'),
    santuarioNatureza:p(14,'Santuário da Natureza','livre','Antes de uma besta ou planta atacar você, ela resiste com Sabedoria. Se falhar, precisa escolher outro alvo ou perder o ataque. Se passar, fica imune por 24 horas.',teste('Sabedoria'))
  },
  'circulo-da-lua':{
    formaLua:p(2,'Forma Selvagem de Combate','bonus','Transforme-se com ação bônus. ND 1 a partir do 2º nível, depois até um terço do nível de druida, arredondado para baixo, a partir do 6º.',{...recurso('formaSelvagem'),...escolha(forma),formasDBA:true}),
    curaLua:p(2,'Forma Selvagem · Cura da Lua','bonus','Na forma, gaste um espaço de magia e recupere 1d8 PV por círculo.',{...exige('formaSelvagem'),slotMinimoMP:1}),
    ataquePrimordial:info(6,'Ataque Primordial','Os ataques da Forma Selvagem contam como mágicos para superar imunidade e resistência.'),
    elementalLua:info(10,'Forma Selvagem Elemental','As quatro formas elementais entram no seletor. Cada transformação elemental gasta dois usos.'),
    milFormas:p(14,'Mil Formas · Alterar-se','acao','Conjure Alterar-se sem gastar espaço, mantendo a concentração normalmente.',conjurar('Alter Self',2))
  },
  'circulo-dos-sonhos':{
    balsamoSonhos:p(2,'Bálsamo da Corte de Verão','bonus','Uma criatura visível a até 36 m recupera os d6 gastos e recebe 1 PV temporário por dado. Em um uso, gaste até metade do nível de druida, arredondada para baixo.',{...auto,...recurso('balsamoSonhos'),...entrada('Dados d6 a gastar')}),
    lareiraSonhos:p(6,'Lareira de Luar e Sombra','livre','Durante um descanso, crie o abrigo de 9 m. Aliados dentro ganham +5 em Percepção e Furtividade, e sua luz não é visível do lado de fora.'),
    caminhoSonhos:p(10,'Caminhos Ocultos · Você','bonus','Teleporte-se até 18 m para um espaço que você vê.',recurso('caminhosSonhos')),
    caminhoAliado:p(10,'Caminhos Ocultos · Aliado','acao','Toque um aliado voluntário e teleporte-o até 9 m para um ponto que você vê.',{...alvo,...recurso('caminhosSonhos')}),
    andarSonhos:p(14,'Andarilho dos Sonhos','livre','Ao fim de um descanso curto, escolha Sonho, Vidência ou Círculo de Teletransporte. Use Círculo para retornar ao local do último descanso longo no plano atual.',{...recurso('andarSonhos'),...escolha({sonho:'Sonho (você envia)',videncia:'Vidência',circulo:'Retorno ao local do descanso'}),...marca('gatilhoDBA','Terminei um descanso curto')})
  },
  'circulo-do-pastor':{
    falaBosque:info(2,'Fala dos Bosques','Você aprende Silvestre e pode trocar ideias simples com bestas.'),
    totemPastor:p(2,'Totem Espiritual','bonus','Crie uma aura de 9 m por 1 minuto. Urso dá PV temporários e vantagem em Força. Falcão habilita uma reação de vantagem. Unicórnio cura aliados na aura quando você conjura uma cura com espaço.',{...recurso('totemPastor'),...escolha(totensDBA),...marca('incluiEu','Estou na aura e recebo os PV temporários do Urso')}),
    moverTotem:p(2,'Totem Espiritual · Mover','bonus','Mova o centro do espírito até 18 m.',exige('totemPastor')),
    falcaoTotem:p(2,'Totem do Falcão · Vantagem','reacao','Quando o alvo de um ataque está na aura, dê vantagem à jogada.',{...alvo,...exige('totemPastor')}),
    invocadorPastor:info(6,'Invocador Poderoso','Bestas e feéricos criados por suas magias têm +2 PV por dado de vida e ataques naturais mágicos.'),
    guardiaoPastor:p(10,'Espírito Guardião','livre','A besta ou o feérico de uma magia sua que termina seu turno na aura recupera metade do seu nível de druida em PV.',{...alvo,...exige('totemPastor')}),
    fielPastor:p(14,'Invocações Fiéis','livre','Ao cair a 0 PV ou ficar incapacitado contra sua vontade, invoque quatro bestas de ND até 2 por 1 hora, sem concentração.',{...recurso('fielPastor'),...marca('gatilhoDBA','Caí a 0 PV ou fiquei incapacitado contra minha vontade'),foraAcaoDBA:true,invocacaoPastor:true})
  },
  'circle-of-spores':{
    haloEsporos:p(2,'Halo de Esporos','reacao','Quando uma criatura visível entra a 3 m ou começa o turno ali, ela testa Constituição. Em falha, sofre dano necrótico. A Entidade Simbiótica aumenta os dados.',teste('Constituição')),
    entidadeEsporos:p(2,'Entidade Simbiótica','acao','Gaste Forma Selvagem para ganhar 4 PV temporários por nível de druida. Por 10 minutos, ou enquanto esses PV durarem, dobre os dados do Halo e some 1d6 necrótico a acertos com arma corpo a corpo.',recurso('formaSelvagem')),
    infestacaoEsporos:p(6,'Infestação Fúngica','reacao','Uma besta ou um humanoide Pequeno ou Médio que acabou de morrer a até 3 m se ergue como zumbi com 1 PV por até 1 hora.',{...recurso('infestacaoEsporos'),...alvo}),
    zumbiEsporos:p(6,'Infestação Fúngica · Pancada do zumbi','livre','No turno dele, simule a pancada do zumbi. Ele só pode realizar um ataque.',{...ataque,...exige('infestacaoEsporos'),foraAcaoDBA:true}),
    espalharEsporos:p(10,'Espalhar Esporos','bonus','Espalhe um cubo por até 1 minuto. Na área, o Halo pode atingir cada criatura uma vez por turno, e o Halo como reação fica indisponível.',exige('entidadeEsporos')),
    danoEsporos:p(10,'Espalhar Esporos · Aplicar','livre','Quando a criatura entra no cubo ou começa o turno ali, teste Constituição contra o dano do Halo. A mesma criatura sofre o dano no máximo uma vez por turno.',{...teste('Constituição',true),...exige('espalharEsporos'),foraAcaoDBA:true}),
    corpoFungo:info(14,'Corpo Fúngico','Imunidade a cegueira, surdez, medo e envenenamento. Acertos críticos recebidos viram normais, exceto enquanto incapacitado.')
  },
  'circle-of-stars':{
    mapaEstrelas:info(2,'Mapa Estelar','Orientação e Raio Guiador sempre disponíveis. Você pode usar Raio Guiador sem espaço um número de vezes igual à proficiência por descanso longo.'),
    raioEstrelas:p(2,'Mapa Estelar · Raio Guiador','acao','Conjure Raio Guiador de 1º círculo sem espaço.',{...recurso('raioEstrelas'),...ataque,...conjurar('Guiding Bolt',1)}),
    formaEstrelas:p(2,'Forma Estrelada','bonus','Gaste Forma Selvagem e escolha uma constelação por até 10 minutos. O Arqueiro pode disparar já nesta ação bônus.',{...recurso('formaSelvagem'),...escolha(constelacoesDBA),alvoOpcional:true,ataqueMagico:true,defesaBr:true}),
    flechaEstrelas:p(2,'Arqueiro · Flecha Luminosa','bonus','Faça um ataque mágico à distância de até 18 m, com dano radiante.',{...ataque,...exige('formaEstrelas')}),
    pressagioEstrelas:p(6,'Presságio Cósmico','reacao','Ao fim do descanso longo é sorteado um presságio. Aplique 1d6 com esse sinal ao ataque, teste de atributo ou resistência de uma criatura a até 9 m, antes da jogada.',{...recurso('pressagioEstrelas'),...alvo,...entrada('Total da jogada sem o presságio'),compararCB:true}),
    trocarEstrelas:p(10,'Constelações Cintilantes · Trocar','livre','No início do seu turno, troque a constelação ativa. O Arqueiro e o Cálice passam a 2d8; Dragão concede voo de 6 m com flutuação.',{...exige('formaEstrelas'),...escolha(constelacoesDBA),foraAcaoDBA:true}),
    estrelasCorpo:info(14,'Cheio de Estrelas','Durante a Forma Estrelada, resista a dano contundente, cortante e perfurante.')
  },
  'circle-of-wildfire':{
    espiritoIncendio:p(2,'Invocar Espírito do Fogo Selvagem','acao','Gaste Forma Selvagem. Criaturas a até 3 m do ponto da invocação, exceto você, testam Destreza contra 2d6 de fogo.',{...recurso('formaSelvagem'),...teste('Destreza',true)}),
    sementeIncendio:p(2,'Espírito do Fogo · Semente Flamejante','bonus','Comande o espírito para atacar à distância com 1d6 + proficiência de fogo.',{...ataque,...exige('espiritoIncendio')}),
    teleporteIncendio:p(2,'Espírito do Fogo · Teleporte Ígneo','bonus','O espírito e aliados voluntários adjacentes teleportam até 4,5 m. Criaturas restantes próximas ao ponto de partida testam Destreza contra 1d6 + proficiência de fogo.',{...teste('Destreza',true),...exige('espiritoIncendio')}),
    vinculoIncendio:info(6,'Vínculo Aprimorado','Com o espírito presente, some 1d8 a uma rolagem de dano de fogo ou de cura de cada magia que você conjura.'),
    chamaCauterio:p(10,'Chamas Cauterizantes','reacao','Quando uma criatura toca a chama deixada por uma morte, escolha curar ou causar 2d10 + Sabedoria em dano de fogo.',{...auto,...recurso('chamaCauterio'),...escolha({cura:'Curar',dano:'Causar dano'}),defesaBr:true}),
    renascerIncendio:p(14,'Renascimento Flamejante','livre','Ao cair a 0 PV com o espírito a até 36 m, sacrifique-o para recuperar metade dos seus PV máximos.',{...recurso('renascerIncendio'),...exige('espiritoIncendio'),...marca('gatilhoDBA','Caí a 0 PV agora'),foraAcaoDBA:true})
  }
};

const bruxos={
  'fiend-patron':{
    bencaoObscura:p(1,'Bênção do Obscuro','livre','Quando você reduz uma criatura hostil a 0 PV, ganha PV temporários iguais ao nível de bruxo + Carisma, mínimo 1.',{...marca('gatilhoDBA','Reduzi uma criatura hostil a 0 PV'),foraAcaoDBA:true}),
    sorteObscura:p(6,'Sorte do Obscuro','livre','Some 1d10 a um teste de atributo ou de resistência, após ver a rolagem e antes da resolução.',{...recurso('sorteObscura'),...entrada('Total antes do d10'),compararCB:true,foraAcaoDBA:true}),
    resilienciaInfernal:p(10,'Resiliência Infernal','livre','Ao terminar um descanso, escolha um tipo de dano para resistir até escolher novamente. Armas mágicas ou de prata ignoram a resistência.',{...escolha(escolhasTipos),...marca('gatilhoDBA','Terminei um descanso curto ou longo'),foraAcaoDBA:true}),
    lancarInferno:p(14,'Arremessar pelo Inferno','livre','Após acertar, o alvo desaparece e retorna no fim do seu próximo turno. Se não for um ínfero, sofre 10d10 psíquico ao voltar.',{...alvo,...recurso('lancarInferno'),...marca('gatilhoDBA','Acertei o alvo neste ataque'),...marca('inimigoInfernal','O alvo é um ínfero'),foraAcaoDBA:true}),
    danoInferno:p(14,'Arremessar pelo Inferno · Retorno','livre','No fim do seu próximo turno, o alvo retorna. Se não for ínfero, aplique 10d10 psíquico.',{...exige('lancarInferno'),defesaBr:true,foraAcaoDBA:true})
  },
  arquifada:{
    presencaFeerica:p(1,'Presença Feérica','acao','Criaturas num cubo de 3 m originado em você testam Sabedoria. Em falha, enfeitiçadas ou amedrontadas por você até o fim do seu próximo turno.',{...recurso('presencaFeerica'),...teste('Sabedoria',true),...escolha({medo:'Amedrontar',encanto:'Enfeitiçar'})}),
    fugaNebulosa:p(6,'Fuga Nebulosa','reacao','Após sofrer dano, fique invisível e teleporte-se até 18 m. A invisibilidade dura até o início do próximo turno ou até atacar ou conjurar.',recurso('fugaNebulosa')),
    defesaFeerica:p(10,'Defesas Sedutoras','reacao','Você é imune a enfeitiçamento. Quando uma criatura tenta enfeitiçá-lo, ela testa Sabedoria contra ficar enfeitiçada por você por até 1 minuto ou até sofrer dano.',teste('Sabedoria')),
    delirioSombrio:p(14,'Delírio Sombrio','acao','A até 18 m, force resistência de Sabedoria. Em falha, enfeitiçado ou amedrontado por uma ilusão particular, com concentração, por até 1 minuto ou até sofrer dano.',{...recurso('delirioSombrio'),...teste('Sabedoria'),...escolha({medo:'Amedrontar',encanto:'Enfeitiçar'})})
  },
  'grande-antigo':{
    menteDesperta:info(1,'Mente Desperta','Envie palavras mentalmente a criaturas visíveis a até 9 m que entendam ao menos um idioma.'),
    guardaEntropica:p(6,'Guarda Entrópica','reacao','Imponha desvantagem a uma jogada de ataque contra você. Se errar, ganhe vantagem no próximo ataque contra a criatura até o fim de seu próximo turno.',{...recurso('guardaEntropica'),...alvo,...entrada('Bônus de ataque do agressor'),compararCB:true}),
    escudoPensamento:p(10,'Escudo do Pensamento · Refletir','livre','Você resiste a psíquico. Quando sofrer dano psíquico, devolva ao agressor o mesmo dano efetivamente sofrido, após a resistência.',{...alvo,...entrada('Dano psíquico que você sofreu'),defesaBr:true,foraAcaoDBA:true}),
    criarServo:p(14,'Criar Servo','acao','Toque um humanoide incapacitado e enfeitice-o até remover o efeito ou aplicar a habilidade a outro. Vocês podem se comunicar no mesmo plano.',alvo)
  },
  'o-celestial':{
    curaCelestial:p(1,'Luz Curativa','bonus','Cure uma criatura visível a até 18 m usando sua reserva de d6. Gaste até seu modificador de Carisma, mínimo 1 dado, por uso.',{...recurso('curaCelestial'),...auto,...entrada('Dados d6 a gastar')}),
    almaRadiante:info(6,'Alma Radiante','Resistência a radiante. Ao conjurar magia que causa fogo ou radiante, some Carisma a uma rolagem desse dano contra um alvo.'),
    resilienciaCelestial:p(10,'Resiliência Celestial','livre','Após um descanso, você ganha PV temporários iguais ao nível de bruxo + Carisma. Até cinco criaturas ganham metade do nível de bruxo + Carisma.',{...marca('gatilhoDBA','Terminei um descanso curto ou longo'),foraAcaoDBA:true}),
    vingancaCelestial:p(14,'Vingança Incandescente','livre','Quando faria uma salvaguarda contra a morte, levante-se e recupere metade dos seus PV máximos. Criaturas escolhidas a até 9 m sofrem 2d8 + Carisma radiante e ficam cegas até o fim do turno.',{...recurso('vingancaCelestial'),...teste('',true),...marca('gatilhoDBA','Eu faria a salvaguarda contra a morte agora'),foraAcaoDBA:true})
  },
  'a-lamina-maldita':{
    maldicaoLamina:p(1,'Maldição da Lâmina Maldita','bonus','Amaldiçoe uma criatura visível a até 9 m por 1 minuto. Suas rolagens de dano contra ela somam proficiência e seus ataques acertam crítico com 19–20. Quando ela morre, recupere nível de bruxo + Carisma em PV.',{...recurso('maldicaoLamina'),...alvo}),
    guerreiroLamina:info(1,'Guerreiro Maldito','Pode usar Carisma com uma arma proficiente elegível, sem a propriedade Duas Mãos. A arma do Pacto da Lâmina também pode usar Carisma.'),
    morteLamina:p(1,'Maldição da Lâmina · Alvo derrotado','livre','Ao morrer o alvo da maldição, encerre-a e recupere nível de bruxo + Carisma PV, ou transfira a maldição a partir do 14º nível.',{...exige('maldicaoLamina'),alvoOpcional:true,...escolha({cura:'Recuperar PV',transferir:'Transferir a maldição (nível 14)'}),...marca('gatilhoDBA','O alvo atual da maldição morreu'),foraAcaoDBA:true}),
    espectroLamina:p(6,'Espectro Amaldiçoado','livre','Ao matar um humanoide, crie um espectro até o próximo descanso longo. Ele recebe metade do seu nível de bruxo em PV temporários e soma Carisma aos ataques, mínimo +0.',{...recurso('espectroLamina'),...marca('gatilhoDBA','Matei um humanoide'),foraAcaoDBA:true}),
    ataqueEspectro:p(6,'Espectro · Drenar Vida','livre','No turno do espectro, faça seu ataque de 3d6 necrótico. Em acerto, o alvo testa Constituição CD 10 contra redução de PV máximos.',{...ataque,...exige('espectroLamina'),...entrada('Bônus de Constituição do alvo'),compararCB:true,foraAcaoDBA:true}),
    armaduraMaldicao:p(10,'Armadura de Maldições','reacao','Se o alvo da sua Maldição o acertar, 4 ou mais em 1d6 faz o ataque errar.',exige('maldicaoLamina')),
    mestreMaldicao:info(14,'Mestre das Maldições','Na morte da criatura amaldiçoada, você pode transferir a maldição a outra criatura visível a até 9 m sem receber a cura da morte anterior.')
  },
  'the-fathomless':{
    tentaculoAbissal:p(1,'Tentáculo das Profundezas','bonus','Crie um tentáculo por 1 minuto e ataque uma criatura a até 3 m dele. Em acerto, ela perde 3 m de deslocamento até o início do seu próximo turno.',{...recurso('tentaculoAbissal'),...ataque}),
    ataqueTentaculo:p(1,'Tentáculo · Mover e atacar','bonus','Mova o tentáculo até 9 m e ataque com frio uma criatura a até 3 m dele.',{...ataque,...exige('tentaculoAbissal')}),
    marAbissal:info(1,'Dádiva do Mar','Natação de 12 m e capacidade de respirar debaixo d’água.'),
    almaAbissal:info(6,'Alma Oceânica','Resistência a frio. Debaixo d’água, você se entende com outras criaturas submersas.'),
    espiralAbissal:p(6,'Espiral Guardiã','reacao','Ao sofrer dano, você ou um aliado a até 3 m do tentáculo reduz o dano em 1d8, ou 2d8 a partir do 10º nível.',{...auto,...exige('tentaculoAbissal'),...entrada('Dano recebido')}),
    tentaculosEvard:p(10,'Tentáculos Agarradores · Evard','acao','Conjure Tentáculos Negros de Evard sem gastar espaço. Ganhe PV temporários iguais ao nível de bruxo.',{...recurso('tentaculosEvard'),...teste('Destreza',true),...conjurar('Black Tentacles',4)}),
    mergulhoAbissal:p(14,'Mergulho Abissal','acao','Você e até cinco aliados voluntários a até 9 m teleportam até 1,6 km para um corpo d’água conhecido de tamanho adequado ou para sua margem.',recurso('mergulhoAbissal'))
  },
  'the-genie':{
    vasoGenio:p(1,'Receptáculo do Gênio · Entrar','acao','Entre em seu receptáculo por até proficiência em horas. A partir do 10º nível, leve até cinco aliados próximos e faça descanso curto em 10 minutos.',recurso('vasoGenio')),
    sairVaso:p(1,'Receptáculo do Gênio · Sair','bonus','Saia e encerre esta visita ao receptáculo.',exige('vasoGenio')),
    iraGenio:info(1,'Ira do Gênio','Uma vez em cada um de seus turnos, some sua proficiência ao dano de um acerto. O tipo depende do patrono.'),
    vooGenio:p(6,'Dádiva Elemental · Voar','bonus','Ganhe voo de 9 m com flutuação por 10 minutos. Você também resiste ao tipo de dano associado ao patrono.',recurso('vooGenio')),
    santuarioGenio:info(10,'Receptáculo Santuário','Leve até cinco aliados. Quem permanecer 10 minutos recebe descanso curto. Ao gastar Dados de Vida nesse descanso, some a sua proficiência aos PV recuperados.'),
    desejoGenio:p(14,'Desejo Limitado','acao','Produza o efeito de uma magia de qualquer lista, de até 6º círculo, cujo tempo de conjuração é uma ação. Recarga depois de 1d4 descansos longos.',{...recurso('desejoGenio'),magiaListaDBA:'desejo',alvoOpcional:true,ataqueMagico:true,defesaBr:true})
  },
  'the-undying':{
    entreMortos:p(1,'Entre os Mortos','livre','Um morto-vivo que mira você diretamente com ataque ou magia prejudicial testa Sabedoria. Em falha, escolhe outro alvo ou perde a tentativa. Se resistir ou você o atingir com ataque ou magia prejudicial, fica imune por 24 horas.',teste('Sabedoria')),
    desafiarMorte:p(6,'Desafiar a Morte','livre','Após passar em uma salvaguarda contra a morte ou estabilizar alguém com Poupar os Moribundos, recupere 1d8 + Constituição PV, mínimo 1.',{...recurso('desafiarMorte'),...marca('gatilhoDBA','Passei na salvaguarda contra a morte ou estabilizei alguém com Poupar os Moribundos'),foraAcaoDBA:true}),
    naturezaImortal:info(10,'Natureza Imortal','Sem necessidade de respirar, comer, beber ou dormir. Você ainda precisa de descanso e envelhece dez vezes mais devagar.'),
    vidaIndestrutivel:p(14,'Vida Indestrutível','bonus','Recupere 1d8 + nível de bruxo PV. Você também pode recolocar uma parte decepada do seu corpo.',recurso('vidaIndestrutivel'))
  },
  'patrono-morto-vivo':{
    formaPavor:p(1,'Forma do Pavor','bonus','Por 1 minuto, ganhe 1d10 + nível de bruxo em PV temporários, fique imune ao medo e possa amedrontar após acertar.',recurso('formaPavor')),
    medoPavor:p(1,'Forma do Pavor · Amedrontar','livre','Uma vez no seu turno após acertar, force o alvo a testar Sabedoria. Em falha, ele fica amedrontado até o fim do seu próximo turno.',{...exige('formaPavor'),...teste('Sabedoria'),...marca('gatilhoDBA','Acertei este alvo no meu turno'),foraAcaoDBA:true}),
    toqueTumulo:info(6,'Toque do Túmulo','Uma vez por turno seu, troque por necrótico o dano de um acerto. Na Forma do Pavor, acrescente um dado ao dano necrótico. Você dispensa comida, água e ar.'),
    cascoNecrotico:p(10,'Casco Necrótico','livre','Ao cair a 0 PV, fique com 1 PV, cause 2d10 + nível de bruxo em dano necrótico a criaturas escolhidas a até 9 m e ganhe um nível de exaustão. Recarga em 1d4 descansos longos. Você resiste a necrótico e é imune na Forma do Pavor.',{...recurso('cascoNecrotico'),...teste('',true),...marca('gatilhoDBA','Fui reduzido a 0 PV'),foraAcaoDBA:true}),
    projecaoEspirito:p(14,'Projeção Espiritual','acao','Deixe o corpo para trás por até 1 hora com concentração. Ganhe voo e resistência a dano físico. Na Forma do Pavor, uma vez por turno, cure metade do dano necrótico que você causou.',recurso('projecaoEspirito'))
  }
};

const artifices={
  alquimista:{
    elixirExperimental:info(3,'Elixir Experimental','Após descanso longo, receba elixires aleatórios. Para preparar outro de sua escolha, use uma ação e um espaço.'),
    elixirExtra:p(3,'Elixir Experimental · Criar com espaço','acao','Crie um elixir escolhido usando suas ferramentas e um espaço de 1º círculo ou maior.',{slotMinimoMP:1,...escolha(elixires)}),
    beberElixir:p(3,'Elixir Experimental · Beber ou administrar','acao','Beba um elixir ou administre-o a uma criatura incapacitada. A partir do 9º nível, também concede 2d6 + Inteligência PV temporários.',{...auto,elixiresDBA:true}),
    sabioAlquimico:info(5,'Sábio Alquímico','Com os utensílios alquímicos como foco, some Inteligência a uma rolagem de cura ou dano ácido, fogo, necrótico ou veneno da magia.'),
    reagentesRestauradores:info(9,'Reagentes Restauradores','Além dos PV temporários dos elixires, conjure Restauração Menor sem gastar espaço até Inteligência vezes por descanso longo.'),
    mestriaQuimica:info(15,'Maestria Química','Resistência a ácido e veneno e imunidade à condição envenenado. Pode usar Cura Completa e Restauração Maior uma vez cada por descanso longo, com os utensílios.'),
    curaAlquimista:p(15,'Maestria Química · Cura Completa','acao','Conjure Cura Completa sem gastar espaço usando seus utensílios.',{...recurso('curaAlquimista'),...auto,...conjurar('Heal',6)}),
    restaurarAlquimista:p(15,'Maestria Química · Restauração Maior','acao','Conjure Restauração Maior sem gastar espaço usando seus utensílios e sem componente material.',{...recurso('restaurarAlquimista'),...auto,...conjurar('Greater Restoration',5)})
  },
  armorer:{
    armaduraArcana:p(3,'Armadura Arcana · Configurar modelo','livre','Escolha Guardião ou Infiltrador com ferramentas de ferreiro ao terminar um descanso. O modelo fornece sua própria arma, usa Inteligência e dispensa o requisito de Força da armadura.',{...escolha({guardiao:'Guardião · manoplas trovejantes',infiltrador:'Infiltrador · lançador elétrico'}),...marca('gatilhoDBA','Estou configurando a armadura pela primeira vez ou terminei um descanso'),foraAcaoDBA:true}),
    campoArmadura:p(3,'Guardião · Campo Defensivo','bonus','O Campo Defensivo do Guardião concede PV temporários iguais ao nível de artífice.',recurso('campoArmadura')),
    ataqueExtraArmadura:info(5,'Ataque Extra','Quando você usa a ação Atacar, faça dois ataques.'),
    modificacoesArmadura:info(9,'Modificações da Armadura','Peitoral, botas, capacete e arma contam como itens separados para infusões. Seu limite aumenta em duas infusões dedicadas à armadura.'),
    armaduraPerfeita:p(15,'Guardião · Armadura Aperfeiçoada','reacao','Uma criatura Enorme ou menor que termina o turno a até 9 m testa Força. Em falha, puxe até 9 m e, se ficar a até 1,5 m, você pode atacar.',{...recurso('armaduraPerfeita'),...teste('Força'),...marca('puxouDBA','O alvo é elegível e, se falhar, ficará ao alcance da arma'),...marca('atacarDBA','Fazer o ataque com manopla se a resistência falhar')}),
    infiltradorPerfeito:info(15,'Infiltrador · Armadura Aperfeiçoada','Após acertar com o lançador, o alvo brilha e ataca você com desvantagem. O próximo ataque contra ele tem vantagem e, se acertar, causa mais 1d6 elétrico.')
  },
  artillerist:{
    criarCanhao:p(3,'Canhão Místico · Criar','acao','Crie um canhão Pequeno ou Miúdo de um dos três modelos por até 1 hora. Primeira criação após descanso longo sem espaço. Até dois canhões a partir do 15º nível.',{...recurso('criarCanhao'),slotMinimoMP:1,...escolha(canhoesDBA)}),
    flamasCanhao:p(3,'Canhão · Lança-chamas','bonus','Criaturas no cone do canhão testam Destreza. Sofrem 2d8 de fogo em falha ou metade em sucesso; 3d8 a partir do 9º nível.',teste('Destreza',true)),
    balistaCanhao:p(3,'Canhão · Balista de força','bonus','Faça um ataque mágico à distância de até 36 m do canhão. Causa dano de força e empurra 1,5 m.',ataque),
    protecaoCanhao:p(3,'Canhão · Protetor','bonus','Você escolhe criaturas a até 3 m do canhão para receber 1d8 + Inteligência de PV temporários, mínimo 1.',auto),
    segundoCanhao:p(15,'Fortificação · Segundo disparo','livre','Ao comandar os dois canhões com a mesma ação bônus, resolva a ativação do segundo. Selecione os alvos elegíveis do segundo canhão.',{...teste('Destreza',true),ataqueMagico:true,alvoOpcional:true,...marca('incluiEu','Receber PV temporários se o segundo canhão for Protetor'),foraAcaoDBA:true}),
    destruirCanhao:p(5,'Canhão Místico · Dispensar','acao','Dissipe um canhão.',{...escolha({primeiro:'Primeiro canhão',segundo:'Segundo canhão'})}),
    armaArcana:info(5,'Arma de Fogo Arcana','Some 1d8 a uma rolagem de dano quando conjurar uma magia de artífice usando a Arma de Fogo Arcana como foco.'),
    explodirCanhao:p(9,'Canhão Explosivo · Detonar','acao','Detone um canhão a até 18 m. Criaturas a até 6 m testam Destreza contra 3d8 de força, metade em sucesso.',{...teste('Destreza',true),...escolha({primeiro:'Primeiro canhão',segundo:'Segundo canhão'})}),
    fortificacaoCanhao:info(15,'Posição Fortificada','Você e aliados ganham meia cobertura a até 3 m de um canhão. Pode criar dois e comandá-los juntos.')
  },
  'battle-smith':{
    prontoBatalha:info(3,'Pronto para Batalha','Proficiência com armas marciais. Pode usar Inteligência com armas mágicas.'),
    defensorAco:p(3,'Defensor de Aço · Ativar','livre','Ao fim de um descanso longo, crie ou reative seu defensor. Se ele morreu na última hora, suas ferramentas e um espaço de magia podem restaurá-lo em 1 minuto.',{...marca('gatilhoDBA','Terminei o descanso longo'),...recurso('defensorAco'),foraAcaoDBA:true}),
    rendAco:p(3,'Defensor de Aço · Dilacerar','bonus','Comande o defensor para atacar um alvo a até 1,5 m dele. Use seu ataque mágico. Em acerto, cause 1d8 + proficiência de força.',{...ataque,...exige('defensorAco')}),
    repararAco:p(3,'Defensor de Aço · Reparar','bonus','O defensor cura a si mesmo, um constructo ou um objeto a até 1,5 m, em 2d8 + sua proficiência.',{alvoOpcional:true,...exige('defensorAco'),...recurso('repararAco')}),
    reviverAco:p(3,'Defensor de Aço · Reviver','acao','Se o defensor morreu na última hora, use ferramentas de ferreiro e um espaço de magia. A restauração leva 1 minuto.',{slotMinimoMP:1,...marca('gatilhoDBA','O Defensor de Aço morreu há menos de 1 hora')}),
    desviarAco:p(3,'Defensor de Aço · Desviar Ataque','livre','Use a reação do defensor. Imponha desvantagem a uma jogada de um agressor visível a até 1,5 m do defensor, se ele atacar outra criatura.',{...alvo,...entrada('Bônus de ataque do agressor'),compararCB:true,...exige('defensorAco'),foraAcaoDBA:true}),
    ataqueExtraAco:info(5,'Ataque Extra','Quando você usa a ação Atacar, faça dois ataques.'),
    descargaArcana:p(9,'Descarga Arcana','livre','Uma vez por turno, ao acertar com arma mágica ou por meio do defensor, adicione dano de força ou cure uma criatura ou objeto a até 9 m do alvo. Rola 2d6 ou 4d6 no nível 15.',{...auto,...recurso('descargaArcana'),...escolha({dano:'Dano de força',cura:'Cura'}),...marca('gatilhoDBA','Acertei com arma mágica ou com o defensor neste turno'),defesaBr:true,foraAcaoDBA:true}),
    defensorAprimorado:info(15,'Defensor Aprimorado','O defensor ganha +2 na CA, inflige 1d4 + Inteligência de força ao desviar um ataque, e a Descarga Arcana passa para 4d6.')
  }
};

const perfis={druida:druidas,bruxo:bruxos,artifice:artifices};
const chaveDruida=id=>id?.startsWith('circle-of-the-land-')?'circle-of-the-land':id;
const perfil=(classe,id)=>perfis[classe]?.[classe==='druida'?chaveDruida(id):id];

export function habilidadesDBA(classe,id,anteriores){
  const habilidades=perfil(classe,id);
  if(!habilidades) return anteriores;
  return [...classe==='druida'?Object.values(formaDruida).filter(poder=>poder.nome!=='Forma Selvagem · Reverter'&&poder.nome!=='Forma Selvagem · Ataque da forma'):[],
    ...Object.values(habilidades)].map(({nivel,nome,efeito})=>({nivel,nome,efeito}));
}


const armasForma={
  lobo:[11,13,4,.25,'','Mordida',[[2,4,2,'perfurante']]],
  aranha:[11,13,3,.25,'','Mordida',[[1,6,1,'perfurante']]],
  cavalo:[19,11,6,.5,'','Cascos',[[2,6,4,'contundente']]],
  crocodilo:[19,12,4,.5,'nado','Mordida',[[1,10,2,'perfurante']]],
  aguia:[26,13,5,1,'voo','Ataques Múltiplos',[[1,6,3,'perfurante'],[2,6,3,'cortante']]],
  urso:[34,11,5,1,'','Ataques Múltiplos',[[1,8,4,'perfurante'],[2,6,4,'cortante']]],
  tigre:[37,12,5,1,'','Garras',[[1,8,3,'cortante']]],
  cobra:[60,12,6,2,'nado','Constrição',[[2,8,4,'contundente']]],
  escorpiao:[52,15,4,3,'','Ataques Múltiplos',[[1,8,2,'contundente'],[1,8,2,'contundente'],[1,10,2,'perfurante']]],
  elefante:[76,12,8,4,'','Chifrada',[[3,8,6,'perfurante']]],
  tubarao:[126,13,9,5,'nado','Mordida',[[3,10,6,'perfurante']]],
  mamute:[126,13,10,6,'','Chifrada',[[4,8,7,'perfurante']]],
  ar:[90,15,8,5,'elemental','Pancadas',[[2,8,5,'contundente'],[2,8,5,'contundente']]],
  terra:[126,17,8,5,'elemental','Pancadas',[[2,8,5,'contundente'],[2,8,5,'contundente']]],
  fogo:[102,13,6,5,'elemental','Toques',[[2,6,3,'de fogo'],[2,6,3,'de fogo']]],
  agua:[114,14,7,5,'elemental','Pancadas',[[2,8,4,'contundente'],[2,8,4,'contundente']]]
};
const formasAntigas=new Set(['wolf','giant-wolf-spider','warhorse','crocodile','giant-eagle','brown-bear','tiger',
  'giant-constrictor-snake','giant-scorpion','elephant','giant-shark','mammoth']);
for(const criatura of criaturasSRD.filter(c=>c.tipo==='beast'&&!formasAntigas.has(c.id)&&vidaCriaturasSRD[c.id])){
  const [pv,,ca,modo]=vidaCriaturasSRD[criatura.id];
  const lista=(criatura.multi||Object.keys(criatura.acoes||{}).slice(0,1)).map(id=>criatura.acoes[id])
    .filter(a=>a?.teste==='ataque'&&Number.isFinite(a.acerto)&&a.dados?.length===2);
  const id='srd-'+criatura.id;
  const nd=({0.125:'1/8',0.25:'1/4',0.5:'1/2'})[criatura.nd]||criatura.nd;
  forma[id]=criatura.nome+' · ND '+nd;
  armasForma[id]=[pv,ca,lista[0]?.acerto||0,criatura.nd,modo,
    lista.length>1?'Ataques Múltiplos':lista[0]?.nome||'Sem ataque na ficha',
    lista.map(a=>[...a.dados,a.fixo||0,a.tipo,a.acerto])];
}
export const nomesFormaDBA=forma;
export const formasDBA=(n,lua)=>Object.fromEntries(Object.entries(forma).filter(([id])=>{
  const [,,,nd,modo]=armasForma[id];
  return modo==='elemental'?lua&&n>=10:nd<=(lua?Math.max(1,Math.floor(n/3)):n>=8?1:n>=4?.5:.25)&&
    (modo!=='voo'||n>=8)&&(modo!=='nado'||n>=4);
}));

const tiers=(inicio,lista,passo=2)=>Object.fromEntries(lista.map((nomes,i)=>[inicio+i*passo,nomes]));
const sempreBruxo={
  'o-celestial':{1:['Light','Sacred Flame']},
  'the-undying':{1:['Spare the Dying']},
  'the-fathomless':{10:['Black Tentacles']}
};
const sempreArtifice={
  armorer:{3:['Magic Missile','Thunderwave'],5:['Mirror Image','Shatter'],9:['Hypnotic Pattern','Lightning Bolt'],13:['Fire Shield','Greater Invisibility'],17:['Passwall','Wall of Force']},
  artillerist:{3:['Shield','Thunderwave'],5:['Scorching Ray','Shatter'],9:['Fireball','Wind Wall'],13:['Ice Storm','Wall of Fire'],17:['Cone of Cold','Wall of Force']},
  'battle-smith':{3:['Heroism','Shield'],5:['Branding Smite','Warding Bond'],9:['Aura of Vitality','Conjure Barrage'],13:['Aura of Purity','Fire Shield'],17:['Banishing Smite','Mass Cure Wounds']}
};
const sempreDruida={
  'circle-of-spores':{2:['Chill Touch'],...tiers(3,[['Blindness/Deafness','Gentle Repose'],['Animate Dead','Gaseous Form'],['Blight','Confusion'],['Cloudkill','Contagion']])},
  'circle-of-stars':{2:['Guidance','Guiding Bolt']},
  'circle-of-wildfire':{2:['Burning Hands','Cure Wounds'],
    ...tiers(3,[['Flaming Sphere','Scorching Ray'],['Plant Growth','Revivify'],['Aura of Life','Fire Shield'],['Flame Strike','Mass Cure Wounds']])}
};
const expandidasBruxo={
  arquifada:tiers(1,[['Faerie Fire','Sleep'],['Calm Emotions','Phantasmal Force'],['Blink','Plant Growth'],['Dominate Beast','Greater Invisibility'],['Dominate Person','Seeming']]),
  'grande-antigo':tiers(1,[['Dissonant Whispers','Hideous Laughter'],['Detect Thoughts','Phantasmal Force'],['Clairvoyance','Sending'],['Dominate Beast','Black Tentacles'],['Dominate Person','Telekinesis']]),
  'o-celestial':tiers(1,[['Cure Wounds','Guiding Bolt'],['Flaming Sphere','Lesser Restoration'],['Daylight','Revivify'],['Guardian of Faith','Wall of Fire'],['Flame Strike','Greater Restoration']]),
  'a-lamina-maldita':tiers(1,[['Shield','Wrathful Smite'],['Blur','Branding Smite'],['Blink','Elemental Weapon'],['Phantasmal Killer','Staggering Smite'],['Banishing Smite','Cone of Cold']]),
  'the-fathomless':tiers(1,[['Create or Destroy Water','Thunderwave'],['Gust of Wind','Silence'],['Lightning Bolt','Sleet Storm'],['Control Water','Summon Elemental'],['Arcane Hand','Cone of Cold']]),
  'the-undying':tiers(1,[['False Life','Ray of Sickness'],['Blindness/Deafness','Silence'],['Feign Death','Speak with Dead'],['Aura of Life','Death Ward'],['Contagion','Legend Lore']]),
  'patrono-morto-vivo':tiers(1,[['Bane','False Life'],['Blindness/Deafness','Phantasmal Force'],['Phantom Steed','Speak with Dead'],['Death Ward','Greater Invisibility'],['Antilife Shell','Cloudkill']])
};
const genioComum=['Detect Evil and Good','Phantasmal Force','Create Food and Water','Phantasmal Killer','Creation'];
const genioOpcoes={
  dao:['Sanctuary','Spike Growth','Meld into Stone','Stone Shape','Wall of Stone'],
  djinni:['Thunderwave','Gust of Wind','Wind Wall','Greater Invisibility','Seeming'],
  efreeti:['Burning Hands','Scorching Ray','Fireball','Fire Shield','Flame Strike'],
  marid:['Fog Cloud','Blur','Sleet Storm','Control Water','Cone of Cold']
};
export const sugestaoGenioDBA=(nivel,genio)=>Object.values(tiers(1,genioComum.map((m,i)=>[m,genioOpcoes[genio][i]])))
  .slice(0,Math.min(5,Math.ceil(nivel/2))).flat().concat(nivel>=17?['Wish']:[]);

export function magiasDBA(classe,id){
  return {sempre:classe==='druida'?sempreDruida[id]:classe==='bruxo'?sempreBruxo[id]:classe==='artifice'?sempreArtifice[id]:null,
    expandidas:classe==='bruxo'?expandidasBruxo[id]:null};
}
export const genioDBA=ficha=>Object.hasOwn(geniosDBA,ficha.escolhasDBA?.genio)?ficha.escolhasDBA.genio:'dao';

export function poderesDBA(r,efeitos={}){
  return Object.fromEntries(['druida','bruxo','artifice'].flatMap(origem=>{
    const c=r.porClasse[origem];
    if(!c) return [];
    const lista={...origem==='druida'&&formaDruida,...perfil(origem,c.subclasseId)};
    return Object.entries(lista).filter(([,p])=>p.economia&&c.nivel>=p.nivel).map(([id,p])=>[id,{...p,origemDBA:origem,
      ...p.formasDBA&&{escolhas:formasDBA(c.nivel,c.subclasseId==='circulo-da-lua')},
      ...p.elixiresDBA&&{escolhas:Object.fromEntries(Object.entries(elixires).filter(([nome])=>efeitos['frasco-'+nome]?.dado))}}]);
  }));
}

export function reservasDBA(r,incluir){
  const {druida:d,bruxo:b,artifice:a}=r.porClasse;
  const n=d?.nivel||0,w=b?.nivel||0,t=a?.nivel||0,{prof,mods}=r;
  const reg=(classe,nivel,recursos)=>{
    if(!classe) return;
    for(const [id,min,nome,total,curto=false,lados=0] of recursos) if(nivel>=min) incluir(id,nome,total,curto,lados);
  };
  if(n>=2) incluir('formaSelvagem','Forma Selvagem',n>=20?Infinity:2,true);
  reg(d,n,({
    'circle-of-the-land':[['recuperacaoNatural',2,'Recuperação Natural',1]],
    'circulo-dos-sonhos':[['balsamoSonhos',2,'Dados da Corte de Verão',n,false,6],['caminhosSonhos',10,'Caminhos Ocultos',Math.max(1,mods.sab)],['andarSonhos',14,'Andarilho dos Sonhos',1]],
    'circulo-do-pastor':[['totemPastor',2,'Totem Espiritual',1,true],['fielPastor',14,'Invocações Fiéis',1]],
    'circle-of-spores':[['infestacaoEsporos',6,'Infestação Fúngica',Math.max(1,mods.sab)]],
    'circle-of-stars':[['raioEstrelas',2,'Raio Guiador do Mapa',prof],['pressagioEstrelas',6,'Presságio Cósmico',prof,false,6]],
    'circle-of-wildfire':[['chamaCauterio',10,'Chamas Cauterizantes',prof],['renascerIncendio',14,'Renascimento Flamejante',1]]
  })[chaveDruida(d?.subclasseId)]||[]);
  reg(b,w,({
    'fiend-patron':[['sorteObscura',6,'Sorte do Obscuro',1,true,10],['lancarInferno',14,'Arremessar pelo Inferno',1]],
    arquifada:[['presencaFeerica',1,'Presença Feérica',1,true],['fugaNebulosa',6,'Fuga Nebulosa',1,true],['delirioSombrio',14,'Delírio Sombrio',1,true]],
    'grande-antigo':[['guardaEntropica',6,'Guarda Entrópica',1,true]],
    'o-celestial':[['curaCelestial',1,'Dados de Luz Curativa',w+1,false,6],['vingancaCelestial',14,'Vingança Incandescente',1]],
    'a-lamina-maldita':[['maldicaoLamina',1,'Maldição da Lâmina Maldita',1,true],['espectroLamina',6,'Espectro Amaldiçoado',1]],
    'the-fathomless':[['tentaculoAbissal',1,'Tentáculo das Profundezas',prof],['tentaculosEvard',10,'Tentáculos Negros de Evard',1],['mergulhoAbissal',14,'Mergulho Abissal',1,true]],
    'the-genie':[['vasoGenio',1,'Receptáculo do Gênio',1],['vooGenio',6,'Dádiva Elemental',prof],['desejoGenio',14,'Desejo Limitado',1]],
    'the-undying':[['desafiarMorte',6,'Desafiar a Morte',1],['vidaIndestrutivel',14,'Vida Indestrutível',1,true]],
    'patrono-morto-vivo':[['formaPavor',1,'Forma do Pavor',prof],['cascoNecrotico',10,'Casco Necrótico',1],['projecaoEspirito',14,'Projeção Espiritual',1]]
  })[b?.subclasseId]||[]);
  reg(a,t,({
    alquimista:[['curaAlquimista',15,'Cura Completa',1],['restaurarAlquimista',15,'Restauração Maior',1]],
    armorer:[['campoArmadura',3,'Campo Defensivo',prof],['armaduraPerfeita',15,'Armadura Aperfeiçoada',prof]],
    artillerist:[['criarCanhao',3,'Criação de canhão sem espaço',1]],
    'battle-smith':[['defensorAco',3,'Ativar Defensor de Aço',1],['repararAco',3,'Reparos do Defensor',3],['descargaArcana',9,'Descarga Arcana',Math.max(1,mods.int)]]
  })[a?.subclasseId]||[]);
}

export const duracoesDBA={
  alvoFalcao:1,santuarioNatureza:14400,entreMortos:14400,fielPastor:600,formaSelvagem:6000, totemPastor:10, entidadeEsporos:100, infestacaoEsporos:600, espalharEsporos:10, formaEstrelas:100,
  pressagioSinal:null, espiritoIncendio:600, resilienciaInfernal:null, lancarInferno:2, fugaNebulosa:1, delirioSombrio:10,
  guardaEntropica:2, criarServo:null, maldicaoLamina:10, espectroLamina:null, tentaculoAbissal:10, vasoGenio:3600, vooGenio:100,
  formaPavor:10, projecaoEspirito:600, desejoGenioEspera:null, cascoNecroticoEspera:null,
  armaduraArcana:null, elixirEfeito:600, canhaoDBA:600, segundoCanhaoDBA:600, defensorAco:null,
  estrelaTrocada:1, iraGenioTurno:1, medoPavorTurno:1, toqueTumuloTurno:1, projecaoCurou:1, descargaArcanaTurno:1,
  desviarAcoTurno:1, canhoesComando:1, luzInfiltrador:2, raioInfiltradorTurno:1, elixirOusadia:10, elixirResiliencia:100,
  'frasco-cura':null,'frasco-velocidade':null,'frasco-ca':null,'frasco-ousadia':null,'frasco-voo':null,'frasco-alterar':null
};
export const focosDBA=['delirioSombrio','projecaoEspirito'];
export const rotulosDBA={formaSelvagem:'Forma Selvagem',totemPastor:'Totem Espiritual',alvoFalcao:'Totem do Falcão · Próximo ataque com vantagem',entidadeEsporos:'Entidade Simbiótica',
  infestacaoEsporos:'Zumbi da Infestação Fúngica',espalharEsporos:'Esporos Espalhados',formaEstrelas:'Forma Estrelada',pressagioSinal:'Presságio Cósmico',
  espiritoIncendio:'Espírito do Fogo Selvagem',resilienciaInfernal:'Resiliência Infernal',lancarInferno:'Arremessado pelo Inferno',fugaNebulosa:'Fuga Nebulosa',
  delirioSombrio:'Delírio Sombrio',guardaEntropica:'Guarda Entrópica',criarServo:'Servo',maldicaoLamina:'Maldição da Lâmina Maldita',
  espectroLamina:'Espectro Amaldiçoado',tentaculoAbissal:'Tentáculo das Profundezas',vasoGenio:'Receptáculo do Gênio',vooGenio:'Voo da Dádiva Elemental',
  formaPavor:'Forma do Pavor',projecaoEspirito:'Projeção Espiritual',desejoGenioEspera:'Recarga de Desejo Limitado',
  cascoNecroticoEspera:'Recarga de Casco Necrótico',armaduraArcana:'Modelo de Armadura Arcana',elixirEfeito:'Efeito de Elixir',
  elixirOusadia:'Ousadia · +1d4 em ataques e resistências',elixirResiliencia:'Resiliência · +1 na CA',canhaoDBA:'Canhão Místico',
  segundoCanhaoDBA:'Segundo Canhão Místico',defensorAco:'Defensor de Aço',luzInfiltrador:'Alvo iluminado',
  ...Object.fromEntries(Object.entries(elixires).map(([id,nome])=>['frasco-'+id,'Elixir · '+nome]))};
const e=(id,alvo='',dado=0,rodadas=duracoesDBA[id],lados=0)=>({id,alvo,dado,rodadas,lados});
export function dadosAtivosDBA(efeitos){
  const f=efeitos.formaSelvagem,b=armasForma[f?.alvo];
  return b?{nome:forma[f.alvo],pv:f.dado,pvMax:b[0],ca:b[1],acerto:b[2]}:null;
}

export function descansoDBA(r,efeitos,longo,rng){
  const manter=['armaduraArcana','resilienciaInfernal','criarServo','espectroLamina','defensorAco','pressagioSinal','desejoGenioEspera','cascoNecroticoEspera'];
  if(!longo) return {manter,atualizar:{}};
  const atualizar={};
  if(r.porClasse.druida?.subclasseId==='circle-of-stars'&&r.porClasse.druida.nivel>=6)
    atualizar.pressagioSinal=e('pressagioSinal',rng()<.5?'Favorável · +1d6':'Desfavorável · −1d6',0,null);
  if(r.porClasse.artifice?.subclasseId==='alquimista'){
    const n=r.porClasse.artifice.nivel;
    for(let i=0;i<(n>=15?3:n>=6?2:1);i++){
      const id='frasco-'+Object.keys(elixires)[Math.floor(rng()*6)];
      atualizar[id]=e(id,'',1+(atualizar[id]?.dado||0));
    }
  }
  if(r.porClasse.artifice?.subclasseId==='battle-smith'){
    const n=r.porClasse.artifice.nivel;
    atualizar.defensorAco=e('defensorAco','',2+r.mods.int+5*n,null,n>=15?17:15);
  }
  for(const id of ['desejoGenioEspera','cascoNecroticoEspera']) if(efeitos[id]?.dado>1) atualizar[id]=e(id,'',efeitos[id].dado-1);
  return {manter:manter.filter(id=>!['espectroLamina','desejoGenioEspera','cascoNecroticoEspera'].includes(id)),atualizar};
}

const totais=(q,lados,rng)=>Array.from({length:q},()=>1+Math.floor(rng()*lados));
const soma=ns=>ns.reduce((a,b)=>a+b,0);
const limitado=(v,min,max,padrao)=>Number.isInteger(Number(v))&&v!==''?Math.min(max,Math.max(min,Number(v))):padrao;
const l=(nome,estado,detalhe,valor=0)=>({nome,estado,detalhe,valor});
const acaoCanhao={flamasCanhao:'flamas',balistaCanhao:'balista',protecaoCanhao:'protetor'};
const possuiCanhao=(ef,modelo)=>[ef.canhaoDBA,ef.segundoCanhaoDBA].some(c=>c?.alvo===modelo);
const ehArqueiro=ef=>ef.formaEstrelas?.alvo==='arq';

export function avisoDBA(id,p,{r,efeitos,recursos,turno,ataques,ficha}){
  if(p.formasDBA&&!Object.keys(p.escolhas).length) return 'Nenhuma forma elegível.';
  if(p.elixiresDBA&&!Object.keys(p.escolhas).length) return 'Nenhum elixir preparado.';
  if(id==='haloEsporos'&&efeitos.espalharEsporos) return 'Seus esporos estão espalhados.';
  if(id==='flechaEstrelas'&&!ehArqueiro(efeitos)) return 'Assuma a constelação do Arqueiro.';
  if(id==='trocarEstrelas'&&(efeitos.estrelaTrocada||turno?.acao||turno?.bonus)) return 'Troque no início do turno.';
  if(id==='pressagioEstrelas'&&!efeitos.pressagioSinal) return 'Termine um descanso longo para sortear o presságio.';
  if(id==='falcaoTotem'&&efeitos.totemPastor?.alvo!=='falcao') return 'Ative o Totem do Falcão.';
  if(id==='danoInferno'&&efeitos.lancarInferno?.rodadas!==1) return 'Resolva o retorno no fim do seu próximo turno.';
  if(id==='medoPavor'&&efeitos.medoPavorTurno||id==='descargaArcana'&&efeitos.descargaArcanaTurno||
     id==='desviarAco'&&efeitos.desviarAcoTurno) return 'Já foi usado neste turno.';
  if(id==='desejoGenio'&&efeitos.desejoGenioEspera||id==='cascoNecrotico'&&efeitos.cascoNecroticoEspera) return 'Aguarde os descansos longos restantes.';
  if((id==='campoArmadura'||id==='armaduraPerfeita')&&efeitos.armaduraArcana?.alvo!=='guardiao') return 'Configure a Armadura Arcana como Guardião.';
  if(id==='criarCanhao'&&((efeitos.canhaoDBA&&efeitos.segundoCanhaoDBA)||r.porClasse.artifice.nivel<15&&(efeitos.canhaoDBA||efeitos.segundoCanhaoDBA))) return 'Já está no limite de canhões ativos.';
  if(acaoCanhao[id]&&!possuiCanhao(efeitos,acaoCanhao[id])) return 'Crie um canhão desse modelo primeiro.';
  if(['destruirCanhao','explodirCanhao'].includes(id)&&!(efeitos.canhaoDBA||efeitos.segundoCanhaoDBA)) return 'Crie um canhão primeiro.';
  if(id==='segundoCanhao'&&!(efeitos.canhaoDBA&&efeitos.segundoCanhaoDBA&&efeitos.canhoesComando?.dado===1)) return 'Comande a primeira ativação com a ação bônus.';
  if(['defensorAco','reviverAco'].includes(id)&&efeitos.defensorAco) return 'Seu defensor já está ativo.';
  if(['recuperacaoNatural','recuperacaoArcana'].includes(id)&&!ficha.gastos.slice(0,5).some(Boolean)) return 'Nenhum espaço elegível foi gasto.';
  return '';
}


export function resolverDBA(ctx){
  const {id,poder:p,opcoes:o,ficha,r,uso:u,efeitos:ef,recursos,alvo,rng,turno,ataques,receber,magia,ataqueArmadura}=ctx;
  const c=r.porClasse[p.origemDBA], n=c.nivel, {mods,prof}=r;
  const escolha=o.escolhaBr||Object.keys(p.escolhas||{})[0]||'';
  if(p.escolhas&&!Object.hasOwn(p.escolhas,escolha)) throw Error('Escolha uma opção válida.');
  if(p.marcasBr?.gatilhoDBA&&!o.gatilhoDBA&&!(
    ['lancarInferno','medoPavor'].includes(id)&&ataques.some(a=>a.acerto&&alvoIgual(a.alvo,alvo)&&!a.turnoAlheio)||
    ['renascerIncendio','cascoNecrotico','vingancaCelestial'].includes(id)&&ctx.vida().pv===0))
    throw Error('Confirme o gatilho da habilidade.');
  const rolar=(q,d,fixo=0)=>soma(totais(q,d,rng))+fixo;
  const ativar=(...efeitos)=>{(u.efeitosDeClasse??=[]).push(...efeitos);return u;};
  const fim=(id)=>({id,encerrar:true});
  const dano=(nome,bruto,tipo,defesa=o.defesaHabilidade,detalhe='',estado='Dano')=>({
    ...l(nome,estado,detalhe||bruto+' '+tipo,ajustarDefesa(Math.max(0,bruto),defesa)),alvo:nome,dano:true,tipo
  });
  const cura=(valor,nome=alvo,eu=o.incluiEu||!nome,temp=0)=>{
    const total=Math.max(0,valor);
    u.curaPropria=eu?total:0;
    if(eu&&temp) u.pvTemp=temp;
    u.linhas.push(l(eu?ficha.nome:nome,'Cura',total+' PV'+(temp?' recuperados e '+temp+' PV temporários':' recuperados'),total));
    return u;
  };
  const temporarios=(total,eu=true)=>{
    if(eu) u.pvTemp=total;
    u.linhas.push(l(eu?ficha.nome:alvo||'Criaturas escolhidas','PV temporários',total+' PV temporários.'));
    return u;
  };
  const pagar=(id,q=1)=>{
    if(!Number.isInteger(q)||q<1||q>recursos[id]?.saldo) throw Error('A reserva não tem usos suficientes.');
    u.gastosSubclasse=Array(q).fill(id);
  };
  const registrados=()=>[...(o.alvosHabilidade||[])].slice(0,20).filter(a=>String(a.nome||'').trim());
  const alvos=(area=p.areaDBA)=>area?registrados():[{nome:alvo,mod:o.testeMod,modo:o.modoTesteHabilidade,defesa:o.defesaHabilidade}];
  const resistir=(alvo,cd=c.cd)=>{
    const ns=totais(['vantagem','desvantagem'].includes(alvo.modo)?2:1,20,rng);
    const total=(alvo.modo==='vantagem'?Math.max(...ns):Math.min(...ns))+limitado(alvo.mod,-20,30,0);
    return {passou:total>=cd,nota:(p.teste||'Resistência')+' · ['+ns.join(', ')+'] = '+total+' · CD '+cd};
  };
  const aplicar=(bruto,tipo,metade=false,lista=alvos())=>{
    for(const a of lista){
      const res=p.teste?resistir(a):null;
      u.linhas.push(dano(a.nome,!res?.passou?bruto:metade?Math.floor(bruto/2):0,tipo,a.defesa,res?.nota,
        res?res.passou?'Resistiu':'Falhou na resistência':'Dano'));
    }
    return u;
  };
  const condicao=(falha,sucesso='Resistiu')=>{
    for(const a of alvos()){
      const res=resistir(a);
      u.linhas.push({...l(a.nome,res.passou?sucesso:falha,res.nota),resistenciaProvocada:true});
    }
    return u.linhas.some(l=>l.estado===falha);
  };
  const acertar=(q,lados,fixo,tipo,bonus=c.acertoMagia,nome=alvo,nota='')=>{
    const ns=totais(['vantagem','desvantagem'].includes(o.modo)?2:1,20,rng);
    const natural=o.modo==='vantagem'?Math.max(...ns):Math.min(...ns);
    const total=natural+bonus, ca=limitado(o.ca,1,40,16);
    const critico=natural===20, acerto=natural!==1&&(critico||total>=ca);
    const linha={...dano(nome,acerto?rolar(q*(critico?2:1),lados,fixo):0,tipo,o.defesaHabilidade,
      'Ataque ['+ns.join(', ')+'] '+(bonus>=0?'+':'')+bonus+' = '+total+' · CA '+ca+(nota?' · '+nota:''),
      critico?'Crítico':acerto?'Acerto':'Erro'),acerto,critico,dbaAtaque:id};
    u.linhas.push(linha);
    return linha;
  };
  const guarda=(contra,ca)=>{
    const ns=totais(2,20,rng);
    const nat=Math.min(...ns), total=nat+Number(o.valorHabilidade);
    const errou=nat===1||nat!==20&&total<ca;
    const detalhe='Desvantagem ['+ns.join(', ')+'] = '+total+' · CA '+ca;
    u.linhas.push(l(contra,errou?'Errou':'Acertou',detalhe));
    return errou;
  };
  const danoAlvoQueEntrou=()=>['medo','encanto'].includes(escolha)?escolha==='medo'?'Amedrontado':'Enfeitiçado':'Enfeitiçado';
  const formaAtiva=ef.formaSelvagem;
  const fp=formaAtiva&&armasForma[formaAtiva.alvo];
  const estrela=(nivel)=>acertar(nivel>=10?2:1,8,mods.sab,'radiante');
  const canhaoDados=()=>n>=9?3:2;
  const canhaoSlot=()=>escolha==='segundo'?'segundoCanhaoDBA':'canhaoDBA';

  if(p.magiaDBA){
    if(id==='tentaculosEvard') u.pvTemp=n;
    return magia(p.magiaDBA,p.circuloDBA,u,alvos());
  }
  switch(id){
    case 'formaSelvagem':
    case 'formaLua': {
      const [pv,ca,, ,modo,acao]=armasForma[escolha];
      if(modo==='elemental') pagar('formaSelvagem',2);
      u.formaDBA={id:escolha,pv,max:pv};
      u.nota=forma[escolha]+' · '+pv+' PV · CA '+ca+' · '+acao;
      return ativar(e('formaSelvagem',escolha,pv,Math.floor(n/2)*600));
    }
    case 'reverterForma':
      u.formaDBA={encerrar:true};
      return ativar(fim('formaSelvagem'));
    case 'atacarForma': {
      const total=Number(o.valorHabilidade);
      if(!fp||total<1||total>fp[6].length) throw Error('Esta forma permite até '+(fp?.[6].length||0)+' ataques nesta ação.');
      for(const [q,d,fixo,tipo,bonus] of fp[6].slice(0,total)) acertar(q,d,fixo,tipo,bonus??fp[2],alvo,n>=6&&c.subclasseId==='circulo-da-lua'?'Ataque natural mágico':'');
      return u;
    }
    case 'curaLua': {
      const valor=rolar(u.gasto||u.gastoPacto,8);
      u.curaFormaDBA=valor;
      u.linhas.push(l(forma[formaAtiva.alvo],'Cura',valor+' PV restaurados na forma.',valor));
      return u;
    }
    case 'recuperacaoArcana':
    case 'recuperacaoNatural': {
      const circulos=String(o.circulosDBA||'').split(/[,\s]+/).filter(Boolean).map(Number);
      if(!circulos.length) throw Error('Informe os círculos dos espaços a recuperar.');
      if(circulos.some(x=>!Number.isInteger(x)||x<1||x>5)||soma(circulos)>Math.ceil(n/2)) throw Error('Distribuição acima do limite de '+p.nome+'.');
      if(circulos.some(x=>circulos.filter(y=>y===x).length>(ficha.gastos[x-1]||0))) throw Error('Não há espaços gastos suficientes nesse círculo.');
      u.recuperarDBA=circulos;
      u.nota='Espaços recuperados · '+circulos.map(x=>x+'º').join(', ');
      return u;
    }
    case 'santuarioNatureza':
    case 'entreMortos':
      if(ef[id]&&alvoIgual(ef[id].alvo,alvo)) throw Error('O alvo está imune a esta habilidade.');
      if(!condicao('Deve escolher outro alvo ou perder a tentativa')) ativar(e(id,alvo));
      return u;
    case 'balsamoSonhos':
    case 'curaCelestial': {
      const q=Number(o.valorHabilidade), max=id==='balsamoSonhos'?Math.floor(n/2):Math.max(1,mods.car);
      if(q>max) throw Error('Você pode gastar até '+max+' dados em um único uso.');
      pagar(id,q);
      return cura(rolar(q,6),alvo,undefined,id==='balsamoSonhos'?q:0);
    }
    case 'andarSonhos':
      if(escolha==='circulo') return {...u,nota:'Retorno ao local do último descanso longo neste plano.'};
      return magia(escolha==='sonho'?'Dream':'Scrying',5,u,[]);
    case 'totemPastor':
      ativar(e(id,escolha));
      if(escolha==='urso') temporarios(5+n,Boolean(o.incluiEu));
      return u;
    case 'falcaoTotem':
      return ativar(e('alvoFalcao',alvo));
    case 'guardiaoPastor':
      return cura(Math.floor(n/2),alvo,false);
    case 'fielPastor':
      return ctx.invocarPastor(u);
    case 'entidadeEsporos':
      u.tempEsporosDBA=4*n;
      return ativar(e(id,'',4*n));
    case 'haloEsporos':
    case 'danoEsporos': {
      const faces=n>=14?10:n>=10?8:n>=6?6:4;
      return aplicar(rolar(ef.entidadeEsporos?2:1,faces),'necrótico');
    }
    case 'espalharEsporos':
      return ativar(e(id,'',0,Math.min(10,ef.entidadeEsporos.rodadas)));
    case 'infestacaoEsporos':
      return ativar(e(id,alvo,1));
    case 'zumbiEsporos':
      acertar(1,6,1,'contundente',3);
      return u;
    case 'formaEstrelas':
      ativar(e(id,escolha));
      if(escolha==='arq'&&alvo) estrela(n);
      return u;
    case 'flechaEstrelas':
      estrela(n);
      return u;
    case 'trocarEstrelas':
      return ativar(e('formaEstrelas',escolha,0,ef.formaEstrelas.rodadas),e('estrelaTrocada'));
    case 'pressagioEstrelas':
    case 'sorteObscura': {
      const ganho=rolar(1,id==='sorteObscura'?10:6)*(id==='pressagioEstrelas'&&ef.pressagioSinal.alvo.startsWith('Des')?-1:1);
      u.nota='Modificador '+(ganho>0?'+':'')+ganho+' · Total da jogada '+(Number(o.valorHabilidade)+ganho);
      return u;
    }
    case 'espiritoIncendio':
      ativar(e(id,'',5+5*n,600,13));
      return aplicar(rolar(2,6),'de fogo');
    case 'sementeIncendio':
      acertar(1,6,prof,'de fogo');
      return u;
    case 'teleporteIncendio':
      return aplicar(rolar(1,6,prof),'de fogo');
    case 'chamaCauterio': {
      const valor=rolar(2,10,mods.sab);
      if(escolha==='cura') return cura(valor);
      if(!alvo) throw Error('Informe o alvo do dano.');
      u.linhas.push(dano(alvo,valor,'de fogo'));
      return u;
    }
    case 'renascerIncendio':
      ativar(fim('espiritoIncendio'));
      return cura(Math.floor(ficha.pvMax/2),ficha.nome,true);
    case 'bencaoObscura':
      return temporarios(Math.max(1,n+mods.car));
    case 'resilienciaInfernal':
      return ativar(e(id,escolha));
    case 'lancarInferno':
      return ativar(e(id,alvo,0,2,Number(o.inimigoInfernal)));
    case 'danoInferno':
      ativar(fim('lancarInferno'));
      u.linhas.push(dano(ef.lancarInferno.alvo,ef.lancarInferno.lados?0:rolar(10,10),'psíquico'));
      return u;
    case 'presencaFeerica': {
      const falha=danoAlvoQueEntrou();
      condicao(falha);
      return ativar(...u.linhas.filter(l=>l.estado===falha).map(l=>
        efeitoDeCondicao(escolha==='medo'?'amedrontado':'enfeiticado',id,l.nome,2)));
    }
    case 'fugaNebulosa':
      return ativar(e(id));
    case 'defesaFeerica':
      condicao('Enfeitiçado');
      return u;
    case 'delirioSombrio':
      if(condicao(danoAlvoQueEntrou())){
        u.focoCB=true;
        ativar(e(id,alvo));
      }
      return u;
    case 'guardaEntropica':
      if(guarda(alvo,r.armadura)) ativar(e(id,alvo));
      return u;
    case 'escudoPensamento':
      if(turno?.recebidos?.some(l=>l.reflexoPsi&&alvoIgual(l.reflexoPsi.alvo,alvo))) throw Error('O reflexo desse agressor já entrou no resultado do dano recebido.');
      u.linhas.push(dano(alvo,Number(o.valorHabilidade),'psíquico'));
      return u;
    case 'criarServo':
      return ativar(e(id,alvo));
    case 'resilienciaCelestial':
      u.nota='Você · '+(n+mods.car)+' PV temporários. Até cinco aliados · '+(Math.floor(n/2)+mods.car)+' cada.';
      return temporarios(Math.max(0,n+mods.car));
    case 'vingancaCelestial':
      cura(Math.floor(ficha.pvMax/2),ficha.nome,true);
      aplicar(rolar(2,8,mods.car),'radiante');
      for(const linha of u.linhas.filter(linha=>linha.dano)) linha.estado='Cego até o fim do turno';
      return u;
    case 'maldicaoLamina':
      return ativar(e(id,alvo));
    case 'morteLamina':
      if(escolha==='transferir'){
        if(n<14||!alvo||alvoIgual(alvo,ef.maldicaoLamina.alvo)) throw Error('Escolha outra criatura a até 9 m. A transferência exige nível 14 de bruxo.');
        return ativar(e('maldicaoLamina',alvo,0,ef.maldicaoLamina.rodadas));
      }
      ativar(fim('maldicaoLamina'));
      return cura(Math.max(0,n+mods.car),ficha.nome,true);
    case 'espectroLamina':
      return ativar(e(id,'',22,null,12));
    case 'ataqueEspectro':
      if(acertar(3,6,0,'necrótico',4+Math.max(0,mods.car)).acerto){
        const res=resistir({mod:o.valorHabilidade,modo:o.modoTesteHabilidade},10);
        u.linhas[0].detalhe+=' · Constituição CD 10 · '+(res.passou?'Resistiu':'Redução de PV máximos igual ao dano');
      }
      return u;
    case 'armaduraMaldicao': {
      const dado=rolar(1,6);
      u.nota='1d6 ['+dado+'] · '+(dado>=4?'O ataque da criatura amaldiçoada erra.':'O ataque continua acertando.');
      return u;
    }
    case 'tentaculoAbissal':
    case 'ataqueTentaculo':
      if(id==='tentaculoAbissal') ativar(e('tentaculoAbissal'));
      acertar(n>=10?2:1,8,0,'frio',c.acertoMagia,alvo,'Em acerto, −3 m de deslocamento até seu próximo turno.');
      return u;
    case 'espiralAbissal': {
      const reducao=Math.min(Number(o.valorHabilidade),rolar(n>=10?2:1,8));
      u.nota='Dano reduzido em '+reducao+' · '+(Number(o.valorHabilidade)-reducao)+' restantes.';
      if(o.incluiEu||!alvo) receber(u,reducao);
      return u;
    }
    case 'vasoGenio':
      return ativar(e(id,'',0,prof*600));
    case 'sairVaso':
      return ativar(fim('vasoGenio'));
    case 'vooGenio':
      return ativar(e(id,geniosDBA[genioDBA(ficha)]));
    case 'desejoGenio': {
      const escolhido=ctx.catalogo.find(m=>m.id===o.magiaDBAId);
      if(!escolhido||escolhido.nivel>6||ctx.tipoMagia(escolhido)!=='acao') throw Error('Escolha uma magia de ação de até 6º círculo.');
      ativar(e('desejoGenioEspera','',rolar(1,4)));
      return magia(escolhido.original,escolhido.nivel,u,alvos(),true);
    }
    case 'desafiarMorte':
      return cura(Math.max(1,rolar(1,8,mods.con)),ficha.nome,true);
    case 'vidaIndestrutivel':
      return cura(rolar(1,8,n),ficha.nome,true);
    case 'formaPavor':
      ativar(e(id));
      return temporarios(rolar(1,10,n));
    case 'medoPavor':
      ativar(e('medoPavorTurno'));
      if(condicao('Amedrontado')) ativar(efeitoDeCondicao('amedrontado',id,alvo,2));
      return u;
    case 'cascoNecrotico':
      cura(1,ficha.nome,true);
      u.exaustaoMF=1;
      ativar(e('cascoNecroticoEspera','',rolar(1,4)));
      return aplicar(rolar(2,10,n),'necrótico');
    case 'projecaoEspirito':
      u.focoCB=true;
      return ativar(e(id));
    case 'elixirExtra': {
      const id='frasco-'+escolha;
      return ativar(e(id,'',(ef[id]?.dado||0)+1));
    }
    case 'beberElixir': {
      const id='frasco-'+escolha, eu=o.incluiEu||!alvo;
      ativar(ef[id].dado>1?e(id,'',ef[id].dado-1):fim(id));
      const temp=n>=9?Math.max(0,rolar(2,6,mods.int)):0;
      if(escolha==='cura') return cura(rolar(2,4,mods.int),alvo,eu,temp);
      if(temp) temporarios(temp,eu);
      if(eu){
        if(escolha==='ousadia') ativar(e('elixirOusadia'));
        else if(escolha==='ca') ativar(e('elixirResiliencia'));
        else ativar(e('elixirEfeito',escolha,0,escolha==='velocidade'?600:100));
      }
      u.nota=({velocidade:'Deslocamento de caminhada +3 m por 1 hora.',ca:'CA +1 por 10 minutos.',
        ousadia:'+1d4 em ataques e salvaguardas por 1 minuto.',voo:'Voo de 3 m por 10 minutos.',
        alterar:'Escolha uma alteração de Alterar-se, por até 10 minutos.'})[escolha];
      return u;
    }
    case 'armaduraArcana':
      return ativar(e(id,escolha));
    case 'campoArmadura':
      return temporarios(n);
    case 'armaduraPerfeita':
      if(condicao('Pode ser puxado até 9 m')&&o.puxouDBA&&o.atacarDBA) u.linhas.push(ataqueArmadura());
      return u;
    case 'criarCanhao': {
      const chave=ef.canhaoDBA?'segundoCanhaoDBA':'canhaoDBA';
      if(ef.canhaoDBA&&ef.segundoCanhaoDBA) throw Error('Já há dois canhões.');
      u.nota=canhoesDBA[escolha]+' · CA 18 · '+5*n+' PV · até 1 hora.';
      return ativar(e(chave,escolha,5*n,600,18));
    }
    case 'flamasCanhao':
    case 'balistaCanhao':
    case 'protecaoCanhao':
    case 'segundoCanhao': {
      const modelo=id==='segundoCanhao'?ef.canhoesComando.alvo:acaoCanhao[id];
      if(id==='segundoCanhao'&&modelo==='balista'&&!alvo) throw Error('Informe o alvo da balista.');
      ativar(e('canhoesComando',id==='segundoCanhao'?'':ef.canhaoDBA?.alvo===modelo?ef.segundoCanhaoDBA?.alvo||'':ef.canhaoDBA?.alvo||'',id==='segundoCanhao'?2:1));
      if(modelo==='flamas') return aplicar(rolar(canhaoDados(),8),'de fogo',true);
      if(modelo==='protetor') return temporarios(Math.max(1,rolar(1,8,mods.int)),Boolean(o.incluiEu||!alvo));
      acertar(canhaoDados(),8,0,'de força',c.acertoMagia,alvo,'Em acerto, empurrado 1,5 m.');
      return u;
    }
    case 'destruirCanhao':
    case 'explodirCanhao': {
      const chave=canhaoSlot();
      if(!ef[chave]) throw Error('O canhão selecionado não está ativo.');
      ativar(fim(chave));
      return id==='explodirCanhao'?aplicar(rolar(3,8),'de força',true):u;
    }
    case 'reviverAco':
    case 'defensorAco':
      return ativar(e(id,'',2+mods.int+5*n,null,n>=15?17:15));
    case 'rendAco':
      acertar(1,8,prof,'de força');
      return u;
    case 'repararAco': {
      const valor=rolar(2,8,prof), defensor=ef.defensorAco;
      if(!alvo){const total=Math.min(2+mods.int+5*n,defensor.dado+valor);
        ativar(e('defensorAco','',total,null,defensor.lados));
        return cura(total-defensor.dado,'Defensor de Aço',false);
      }
      return cura(valor,alvo,false);
    }
    case 'desviarAco':
      guarda(alvo,limitado(o.ca,1,40,r.armadura));
      ativar(e('desviarAcoTurno'));
      if(n>=15) u.linhas.push(dano(alvo,rolar(1,4,mods.int),'de força'));
      return u;
    case 'descargaArcana': {
      const v=rolar(n>=15?4:2,6);
      ativar(e('descargaArcanaTurno'));
      if(escolha==='cura') return cura(v);
      if(!alvo) throw Error('Informe o alvo do acerto.');
      u.linhas.push(dano(alvo,v,'de força'));
      return u;
    }
    default:
      return u;
  }
}

