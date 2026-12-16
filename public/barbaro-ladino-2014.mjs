import { ajustarDefesa } from './dano-magias.mjs';
import { alvoIgual, nomeAlvo } from './dano-buffs.mjs';
import { chaveArma, equipamentoDefensivo } from './inventario.mjs';

const poder = (nivel,nome,economia,efeito,extra = {}) => ({nivel,nome,economia,efeito,br:true,...extra});
const passiva = (nivel,nome,efeito) => poder(nivel,nome,'',efeito);

export const animaisTotem = {urso:'Urso',aguia:'Águia',alce:'Alce',tigre:'Tigre',lobo:'Lobo'};
export const ambientesTempestade = {deserto:'Deserto',mar:'Mar',tundra:'Tundra'};
export const elementosGigante = {'ácido':'Ácido','frio':'Frio','de fogo':'Fogo','elétrico':'Elétrico','trovejante':'Trovão'};
export const formasBesta = {mordida:'Mordida · 1d8 perfurante',garras:'Garras · 1d6 cortante',cauda:'Cauda · 1d8 perfurante'};
export const armasDeSubclasse = {
  mordida:{nome:'Mordida',dado:8,tipo:'perfurante',besta:true},
  garras:{nome:'Garras',dado:6,tipo:'cortante',besta:true},
  cauda:{nome:'Cauda',dado:8,tipo:'perfurante',alcance:true,besta:true},
  espinhos:{nome:'Espinhos da armadura',dado:4,tipo:'perfurante'},
  laminaPsi:{nome:'Lâmina Psíquica',dado:6,tipo:'psíquico',finesse:true,arremesso:true,psi:true},
  laminaPsiBonus:{nome:'Segunda Lâmina Psíquica',dado:4,tipo:'psíquico',finesse:true,arremesso:true,psi:true}
};

export const escolhasBarbaro = [
  ['totem','Totem do nível 3','caminho-do-guerreiro-totemico',3,animaisTotem,'urso'],
  ['aspecto','Aspecto do nível 6','caminho-do-guerreiro-totemico',6,animaisTotem,'urso'],
  ['sintonia','Sintonia do nível 14','caminho-do-guerreiro-totemico',14,animaisTotem,'urso'],
  ['ambiente','Ambiente da Aura da Tempestade','arauto-da-tempestade',3,ambientesTempestade,'deserto'],
  ['divina','Tipo de dano da Fúria Divina','fanatico',3,{radiante:'Radiante','necrótico':'Necrótico'},'radiante'],
  ['truqueGigante','Truque do Gigante','caminho-do-gigante',3,{Druidcraft:'Arte Druídica',Thaumaturgy:'Taumaturgia'},'Druidcraft'],
  ['espinhos','Vestindo armadura com espinhos','path-of-the-battlerager',3,{nao:'Não',sim:'Sim'},'nao']
];

export const normalizarEscolhasBarbaro = dados => Object.fromEntries(escolhasBarbaro.map(([id,,,,valores,padrao])=>
  [id,Object.hasOwn(valores,dados?.[id]) ? dados[id] : padrao]));

export const efeitosDuranteFuria = new Set(['frenesi','formaBesta','armaElemental','surtoSelvagem','protetoresAncestrais',
  'chamadoCaca','focoFanatico','espinhosTemp','escolhaSurto','claraoResolvido','abreClarao','espiritoPendente']);
export const duracoesBarbaroLadino = {
  frenesi:10,formaBesta:10,armaElemental:10,surtoSelvagem:10,protetoresAncestrais:1,
  chamadoCaca:10,focoFanatico:10,espinhosTemp:10,presencaZeal:1,adaptacaoBesta:null,
  conscienciaMagica:2,reforcoSelvagem:100,presencaIntimidante:2,
  combatePerspicaz:10,panache:10,manobraElegante:1,maosMagicas:10,miraVersatil:1,
  passoFantasma:100,veuPsi:600,atordoamentoPsi:10,fichasAlma:null,emboscadaBatedor:1,
  reflexosLadrao:1,rouboArcano:4800,identidadeLadina:null,periciaFantasma:null,
  escolhaAdaptacao:null,escolhaSussurros:null
};

const habilidades = {
  'path-of-the-berserker':{
    frenesi:passiva(3,'Frenesi','Escolha ao iniciar a Fúria. Pode atacar com arma corpo a corpo como ação bônus em cada turno posterior. Ao fim da Fúria, ganha um nível de exaustão.'),
    golpeFrenesi:poder(3,'Ataque de Frenesi','bonus','Faça um ataque com arma corpo a corpo em uma Fúria com Frenesi, após o turno de ativação.',{furia:true,arma:true,alvo:true}),
    furiaInconsciente:passiva(6,'Fúria Inabalável','Durante a Fúria, não pode ficar enfeitiçado ou amedrontado. Efeitos já ativos ficam suspensos.'),
    presencaIntimidante:poder(10,'Presença Intimidante','acao','Uma criatura visível a até 9 m que veja ou ouça você testa Sabedoria. Se falhar, fica amedrontada até o fim do seu próximo turno. Se passar, fica imune por 24 horas.',{alvo:true,teste:'Sabedoria',modoBr:'intimidar'}),
    prolongarIntimidacao:poder(10,'Prolongar Presença Intimidante','acao','Prolongue o medo de um alvo ainda elegível até o fim do seu próximo turno.',{alvosEfeito:'presencaIntimidante'}),
    retaliacaoFurioso:poder(14,'Retaliação','reacao','Após sofrer dano de uma criatura a até 1,5 m, faça um ataque corpo a corpo contra ela.',{arma:true,alvo:true})
  },
  'caminho-do-guerreiro-totemico':{
    buscadorEspiritual:poder(3,'Buscador de Espíritos','livre','Conjure Sentido Bestial ou Falar com Animais como ritual fora da Fúria.',{ritual:true,escolhas:{'Sentido Bestial':'Sentido Bestial','Falar com Animais':'Falar com Animais'}}),
    espiritoTotem:passiva(3,'Espírito Totêmico','Urso resiste a todo dano salvo psíquico. Águia permite Disparada bônus e dificulta ataques de oportunidade sem armadura pesada. Alce soma 4,5 m ao deslocamento sem armadura pesada. Tigre amplia saltos. Lobo favorece ataques corpo a corpo dos aliados.'),
    disparadaTotem:poder(3,'Águia · Disparada','bonus','Faça Disparada enquanto estiver em Fúria sem armadura pesada.',{furia:true,escolhaFicha:['totem','aguia']}),
    aspectoBesta:passiva(6,'Aspecto da Besta','Urso ajuda a carregar e mover objetos, Águia melhora a visão, Alce duplica o ritmo de viagem, Tigre concede duas perícias e Lobo melhora rastreamento e furtividade em viagem.'),
    andarilhoEspiritual:poder(10,'Andarilho Espiritual','livre','Conjure Comunhão com a Natureza como ritual fora da Fúria.',{ritual:true}),
    sintoniaTotem:passiva(14,'Sintonia Totêmica','Urso protege outros alvos de ataques próximos. Águia pode voar durante o movimento e cai se terminar no ar. Alce, Tigre e Lobo desbloqueiam ações bônus durante a Fúria.'),
    atropelarTotem:poder(14,'Alce · Atropelar','bonus','Passe pelo espaço de um alvo Grande ou menor. Em falha de Força, ele cai e sofre 1d12 + Força contundente.',{alvo:true,teste:'Força',furia:true,escolhaFicha:['sintonia','alce'],modoBr:'atropelar'}),
    ataqueTotem:poder(14,'Tigre · Ataque após Investida','bonus','Após avançar 6 m em linha reta e atacar corpo a corpo um alvo Grande ou menor, ataque-o de novo.',{arma:true,alvo:true,furia:true,escolhaFicha:['sintonia','tigre'],aposCorpo:true}),
    derrubarTotem:poder(14,'Lobo · Derrubar','bonus','Derrube um alvo Grande ou menor logo após acertá-lo com arma corpo a corpo.',{alvo:true,furia:true,escolhaFicha:['sintonia','lobo'],aposCorpo:true})
  },
  'path-of-the-battlerager':{
    armaduraFurioso:passiva(3,'Armadura do Furioso de Batalha','Em Faerûn, a tradição é de anões salvo permissão do mestre. Equipe armadura com espinhos na ficha para usá-la no simulador.'),
    atacarEspinhos:poder(3,'Armadura · Ataque de Espinhos','bonus','Em Fúria, ataque um alvo a até 1,5 m. Usa Força e causa 1d4 perfurante.',{arma:true,alvo:true,furia:true,espinhos:true,armaEspecial:'espinhos'}),
    agarrarEspinhos:poder(3,'Armadura · Agarrão com Espinhos','acao','Faça a disputa de agarrão na ação Atacar. Um sucesso causa 3 perfurante.',{alvo:true,disputaBr:'Atletismo',espinhos:true}),
    abandonoImprudente:passiva(6,'Abandono Imprudente','Ao usar Ataque Descuidado em Fúria, ganhe PV temporários iguais à Constituição, mínimo 1. Somem quando a Fúria termina.'),
    investidaFurioso:poder(10,'Investida do Furioso de Batalha','bonus','Faça Disparada durante a Fúria.',{furia:true}),
    respostaEspinhos:poder(14,'Retaliação dos Espinhos','livre','Quando for acertado corpo a corpo por um agressor a até 1,5 m, cause 3 perfurante. Exige Fúria e armadura com espinhos.',{alvo:true,furia:true,espinhos:true,modoBr:'espinhos'})
  },
  'guardiao-ancestral':{
    protetoresAncestrais:passiva(3,'Protetores Ancestrais','Em Fúria, o primeiro inimigo que você acerta no seu turno fica marcado até o início do próximo. Contra outros alvos, ataca com desvantagem e o dano desses ataques é resistido.'),
    escudoEspiritual:poder(6,'Escudo Espiritual','reacao','Reduza o dano sofrido por outra criatura visível a até 9 m. No nível 14, se veio de um ataque, o agressor sofre dano de força igual ao dano prevenido.',{furia:true,entrada:'Dano sofrido pelo aliado',alvo:true,defesaBr:true,marcasBr:{ataqueAliado:'O dano veio de um ataque',marcaAncestral:'O agressor está marcado por Protetores Ancestrais',
      usarDanoAliadoRegistrado:'Usar o último dano registrado contra outra criatura',confirmouEscudoAliado:'A criatura que recebeu o dano está visível e a até 9 m'}}),
    consultarEspiritos:poder(10,'Consultar os Espíritos','livre','Conjure Augúrio ou Clarividência sem espaço nem componentes materiais. Respeite o tempo da magia. Recupera em descanso curto ou longo.',{recurso:'consultarEspiritos',ritual:true,escolhas:{Augúrio:'Augúrio',Clarividência:'Clarividência'}}),
    ancestraisVingativos:passiva(14,'Ancestrais Vingativos','O Escudo Espiritual reflete o dano de ataque que os espíritos impediram.')
  },
  'arauto-da-tempestade':{
    auraTempestade:poder(3,'Aura da Tempestade','bonus','A aura de 3 m ativa ao entrar em Fúria e pode ser repetida como ação bônus. Deserto causa fogo, Mar testa Destreza contra relâmpago, Tundra concede PV temporários.',{furia:true,alvoOpcional:true,entrada:'Bônus de Destreza do alvo (Mar)',defesaBr:true,qtdBr:'Outras criaturas na aura (Deserto) ou escolhidas (Tundra)'}),
    almaTempestade:passiva(6,'Alma da Tempestade','Deserto resiste a fogo, Mar a elétrico e Tundra a frio mesmo fora da Fúria. Os ambientes também concedem adaptações de exploração.'),
    objetoTempestade:poder(6,'Alma da Tempestade · Objeto','acao','No Deserto, incendeie um objeto inflamável livre. Na Tundra, congele um cubo de água de 1,5 m por 1 minuto.',{alvo:true}),
    escudoTempestade:passiva(10,'Tempestade Protetora','Enquanto a aura está ativa, criaturas escolhidas nela também recebem a resistência da sua Alma da Tempestade.'),
    tempestadeMar:poder(14,'Tempestade Furiosa · Mar','reacao','Ao acertar uma criatura na aura, ela testa Força ou fica caída.',{furia:true,alvo:true,teste:'Força',escolhaFicha:['ambiente','mar'],modoBr:'cair'}),
    tempestadeDeserto:poder(14,'Tempestade Furiosa · Deserto','reacao','Ao ser acertado por uma criatura na aura, ela testa Destreza. Falha causa fogo igual à metade do seu nível de Bárbaro.',{furia:true,alvo:true,teste:'Destreza',escolhaFicha:['ambiente','deserto'],modoBr:'deserto',defesaBr:true}),
    tempestadeTundra:poder(14,'Tempestade Furiosa · Tundra','livre','Ao ativar a aura, uma criatura visível nela testa Força ou tem deslocamento 0 até o início do seu próximo turno.',{furia:true,alvo:true,teste:'Força',escolhaFicha:['ambiente','tundra'],modoBr:'tundra'})
  },
  fanatico:{
    furiaDivina:passiva(3,'Fúria Divina','O primeiro acerto com arma em cada turno seu durante a Fúria soma 1d6 + metade do nível de Bárbaro. Escolha radiante ou necrótico na ficha.'),
    guerreiroDeuses:passiva(3,'Guerreiro dos Deuses','Magias usadas apenas para restaurar sua vida dispensam componentes materiais.'),
    focoFanatico:poder(6,'Foco Fanático','livre','Rerrole uma resistência que acabou de falhar e use o novo resultado. Uma vez por Fúria.',{furia:true,rerrolagem:true}),
    presencaZeal:poder(10,'Presença Zelosa','bonus','Até dez outras criaturas a até 18 m que possam ouvi-lo têm vantagem em ataques e resistências até o início do seu próximo turno.',{recurso:'presencaZeal',alvo:true,qtdBr:'Aliados elegíveis'}),
    furiaAlemMorte:passiva(14,'Fúria Além da Morte','A 0 PV em Fúria, continua consciente e ainda faz testes contra a morte. A morte por três falhas espera o fim da Fúria e só ocorre se continuar a 0 PV.')
  },
  'path-of-the-beast':{
    formaBesta:passiva(3,'Forma da Besta','Ao entrar em Fúria, escolha Mordida, Garras ou Cauda. As armas naturais usam Força.'),
    defesaCauda:poder(3,'Cauda · Defesa','reacao','Ao ser acertado por um agressor visível a até 3 m, some 1d8 à sua CA contra aquele ataque.',{furia:true,entrada:'Total do ataque recebido',defesaCA:true}),
    almaBestial:poder(6,'Alma Bestial · Adaptação','livre','Escolha ao fim do descanso curto ou longo. As armas da Forma já contam como mágicas desde este nível.',{escolhas:{nadar:'Natação e respiração subaquática',escalar:'Escalada, inclusive pelo teto',saltar:'Saltos estendidos com Atletismo'}}),
    saltoBestial:poder(6,'Alma Bestial · Salto','livre','Faça Atletismo e acrescente ao salto o resultado em pés. Uma vez por turno.',{pericias:['Atletismo']}),
    furiaInfecciosa:passiva(10,'Fúria Infecciosa','Em acerto da Forma, force Sabedoria. Em falha, cause 2d12 psíquico ou obrigue o alvo a gastar a reação em um ataque corpo a corpo contra outra criatura.'),
    chamadoCaca:passiva(14,'Chamado da Caçada','Escolha aliados ao entrar em Fúria. Ganhe 5 PV temporários por aliado que aceite. Eles podem somar 1d6 de dano em um acerto por turno próprio.')
  },
  'path-of-wild-magic':{
    conscienciaMagica:poder(3,'Consciência Mágica','acao','Até o fim do próximo turno, detecte magias e itens mágicos a até 18 m que não estejam atrás de cobertura total.',{recurso:'conscienciaMagica'}),
    surtoSelvagem:passiva(3,'Surto Selvagem','Ao iniciar a Fúria, role 1d8 para determinar o efeito de magia selvagem.'),
    soltarSurto:poder(3,'Surto Selvagem · Aplicar resultado','livre','Resolva o dano inicial ou a explosão do espírito após um surto elegível.',{furia:true,alvoOpcional:true,entrada:'Bônus de resistência do alvo',qtdBr:'Criaturas elegíveis',defesaBr:true}),
    repetirSurto:poder(3,'Surto Selvagem · Repetir efeito','bonus','Repita o teletransporte, o espírito ou o clarão conforme o resultado vigente.',{furia:true}),
    reforcoSelvagem:poder(6,'Reforço Mágico · Ataques e Testes','acao','Uma criatura tocada soma 1d3 em ataques e testes de atributo por 10 minutos.',{recurso:'reforcoSelvagem',alvo:true,marcasBr:{incluiEu:'Aplicar no meu personagem'}}),
    recuperarEspacoSelvagem:poder(6,'Reforço Mágico · Recuperar Espaço','acao','Role 1d3 para determinar o maior círculo recuperável. Uma vez por criatura por descanso longo.',{recurso:'reforcoSelvagem',alvo:true}),
    reacaoInstavel:poder(10,'Reação Instável','reacao','Imediatamente após sofrer dano ou falhar numa resistência em Fúria, substitua o surto vigente por nova rolagem.',{furia:true}),
    escolherSurto:poder(14,'Surto Controlado · Escolher Efeito','livre','Escolha um dos efeitos rolados. Se os dados empataram, qualquer resultado serve.',{exige:'escolhaSurto',escolhas:surtosNumerados()}),
    reflexoSelvagem:poder(3,'Surto Selvagem · Retaliação','livre','Após ser acertado por uma jogada de ataque, cause 1d6 de força ao agressor.',{furia:true,alvo:true,defesaBr:true}),
    surtoControlado:passiva(14,'Surto Controlado','Role dois d8 e escolha um resultado. Com dados iguais, pode escolher qualquer efeito.')
  },
  'caminho-do-gigante':{
    truqueGigante:passiva(3,'Poder do Gigante','Aprende idioma de gigante e Arte Druídica ou Taumaturgia, conjurada com Sabedoria.'),
    devastacaoGigante:passiva(3,'Devastação do Gigante','Em Fúria, ganha 1,5 m de alcance, pode tornar-se Grande e soma o bônus de Fúria a arremessos usando Força.'),
    armaElemental:passiva(6,'Cutelo Elemental','Na entrada da Fúria, infunda a arma empunhada. Converte o tipo do dano da arma, soma 1d6 do elemento e a arma lançada retorna de imediato.'),
    trocarElemento:poder(6,'Cutelo Elemental · Mudar Elemento','bonus','Altere o tipo de dano da arma infundida enquanto a empunha.',{furia:true,escolhas:elementosGigante}),
    arremessarCriatura:poder(10,'Arremesso Poderoso','bonus','Arremesse uma criatura elegível a até 9 m. Uma criatura involuntária testa Força. A queda causa dano e deixa caída conforme a altura.',{furia:true,alvo:true,teste:'Força',modoBr:'lancar',marcasBr:{voluntario:'O alvo aceita o arremesso'},qtdBr:'Altura de queda em pés',defesaBr:true}),
    colosso:passiva(14,'Colosso da Demiurgia','Em Fúria pode se tornar Enorme, o alcance extra vira 3 m, o Cutelo soma 2d6 e o Arremesso aceita criaturas Grandes.')
  },
  thief:{
    maosRapidas:poder(3,'Mãos Rápidas','bonus','Use Objeto, ferramentas de ladrão ou faça Prestidigitação. Confirme a CD ou registre apenas a interação. Ativar item mágico geralmente não é Usar Objeto.',{escolhas:{objeto:'Usar Objeto',ferramenta:'Ferramentas de ladrão',pericia:'Prestidigitação'},pericias:['Destreza']}),
    escaladaLadrao:passiva(3,'Trabalho em Andares Superiores','Escalar não custa deslocamento extra. Some o modificador de Destreza em pés aos saltos em distância com corrida.'),
    furtividadeSuprema:passiva(9,'Furtividade Suprema','Vantagem em Furtividade se usar no máximo metade do deslocamento no turno.'),
    usarDispositivo:passiva(13,'Usar Dispositivo Mágico','Ignore requisitos de classe, espécie e nível para usar itens mágicos.'),
    reflexosLadrao:poder(17,'Reflexos de Ladrão','livre','Na primeira rodada, se não começou surpreso, registre um segundo turno na iniciativa original menos 10.',{marcasBr:{semSurpresa:'O combate começou e meu Ladino não estava surpreso'}})
  },
  assassino:{
    ferramentasAssassinas:passiva(3,'Proficiências do Assassino','Ganha proficiência no kit de disfarce e no kit de venenos.'),
    assassinar:passiva(3,'Assassinar','Vantagem contra alvo que ainda não teve turno no combate. Qualquer acerto contra alvo surpreso é crítico.'),
    identidadeLadina:poder(9,'Especialização em Infiltração','livre','Registre uma identidade inventada após sete dias e 25 PO. O disfarce se sustenta até surgir motivo evidente de suspeita.',{alvo:true}),
    impostor:passiva(13,'Impostor','Após estudar fala, escrita e comportamento por três horas, imite a pessoa. Vantagem em Enganação para evitar que desconfiados descubram o disfarce.'),
    golpeMortal:passiva(17,'Golpe Mortal','Se acertar um alvo surpreso, ele testa Constituição contra 8 + proficiência + Destreza. Falha dobra o dano do ataque.')
  },
  'trapaceiro-arcano':{
    maosMagicas:poder(3,'Mãos Mágicas · Conjurar','acao','Conjure Mãos Mágicas invisíveis por 1 minuto. Exige componentes do truque e pode guardar, retirar, destrancar ou desarmar à distância.',{ritual:true}),
    controlarMao:poder(3,'Mãos Mágicas · Controlar','bonus','Controle a mão com a ação bônus da Ação Ardilosa. Para passar despercebido, dispute Prestidigitação contra Percepção.',{exige:'maosMagicas',disputaBr:'Prestidigitação',alvo:true}),
    emboscadaMagica:passiva(9,'Emboscada Mágica','Se estiver escondido do alvo ao conjurar, ele tem desvantagem nas resistências contra a magia neste turno.'),
    miraVersatil:poder(13,'Trapaceiro Versátil','bonus','Escolha uma criatura a até 1,5 m da mão. Tenha vantagem em ataques contra ela até o fim do turno.',{exige:'maosMagicas',alvo:true}),
    rouboArcano:poder(17,'Ladrão de Magias','reacao','Quando uma magia o tem como alvo ou o inclui na área, o conjurador testa o atributo de conjuração. Na falha, você nega o efeito em si e pode roubar a magia conforme seu círculo.',{recurso:'rouboArcano',alvo:true,teste:'Atributo de conjuração',qtdBr:'Círculo da magia (0 para truque)',modoBr:'roubo'})
  },
  inquiridor:{
    ouvidoEngano:passiva(3,'Ouvido para Enganos','Ao usar Intuição para perceber uma mentira, trate 7 ou menos no d20 como 8.'),
    olhoDetalhe:poder(3,'Olho para Detalhes','bonus','Use Percepção para encontrar algo escondido ou Investigação para revelar ou decifrar uma pista.',{pericias:['Percepção','Investigação'],marcasBr:{meioDeslocamento:'Usei até metade do deslocamento neste turno'}}),
    combatePerspicaz:poder(3,'Combate Perspicaz','bonus','Dispute Intuição contra Enganação de uma criatura visível e capaz de agir. Se vencer, pode usar Furtivo contra ela sem vantagem por 1 minuto, desde que não tenha desvantagem.',{alvo:true,disputaBr:'Intuição'}),
    olharFirme:passiva(9,'Olhar Firme','Vantagem em Percepção e Investigação se usar no máximo metade do deslocamento no turno.'),
    olharInfalivel:poder(13,'Olhar Infalível','acao','Sem estar cego ou surdo, detecte a presença de ilusões, metamorfos e enganos mágicos a até 9 m. Não identifica o que está oculto.',{recurso:'olharInfalivel'}),
    fraquezaPerspicaz:passiva(17,'Olho para Fraquezas','Soma 3d6 ao Ataque Furtivo contra o alvo de Combate Perspicaz.')
  },
  mentor:{
    mestreIntriga:passiva(3,'Mestre da Intriga','Ganha kit de disfarce, falsificação, um jogo e dois idiomas. Pode imitar um sotaque após ouvi-lo por 1 minuto em um idioma conhecido.'),
    mestreTaticas:poder(3,'Mestre de Táticas · Ajudar','bonus','Ajude um aliado. Para ajudar num ataque, o inimigo pode estar a até 9 m de você se puder vê-lo ou ouvi-lo.',{alvo:true}),
    manipulador:poder(9,'Manipulador Perspicaz','livre','Após observar por 1 minuto fora de combate, compare dois entre Inteligência, Sabedoria, Carisma e níveis de classe.',{comparacaoMentor:true}),
    desviarAtaque:poder(13,'Desorientação','reacao','Se uma criatura adjacente lhe dá cobertura contra o ataque que o tem como alvo, redirecione o ataque para ela.',{alvo:true,entrada:'Total do ataque redirecionado',defesaCA:true}),
    almaEngano:poder(17,'Alma de Engano','livre','Leitura mental e compulsão de dizer a verdade falham. Para oferecer pensamentos falsos, dispute Enganação contra Intuição.',{alvo:true,disputaBr:'Enganação'})
  },
  batedor:{
    escaramuca:poder(3,'Escaramuçador','reacao','Se um inimigo termina o turno a até 1,5 m, mova até metade do deslocamento sem provocar ataques de oportunidade.',{qtdBr:'Seu deslocamento em pés'}),
    sobrevivencialista:passiva(3,'Sobrevivencialista','Ganha proficiência e dobra o bônus em Natureza e Sobrevivência.'),
    mobilidadeBatedor:passiva(9,'Mobilidade Superior','Some 3 m ao deslocamento de caminhada e aos deslocamentos de natação e escalada que possua.'),
    emboscadaBatedor:passiva(13,'Mestre da Emboscada','Vantagem em iniciativa. A primeira criatura acertada por você na primeira rodada concede vantagem a ataques contra ela até o início do seu próximo turno.'),
    ataqueSubito:poder(17,'Ataque Súbito','bonus','Depois da ação Atacar, faça um ataque. Pode usar Furtivo novamente, mas não no alvo que já o sofreu neste turno.',{arma:true,alvo:true})
  },
  espadachim:{
    passosElegantes:passiva(3,'Passos Elegantes','Quem você atacou corpo a corpo no seu turno não pode fazer ataque de oportunidade contra você pelo restante do turno, mesmo se você errou.'),
    audacia:passiva(3,'Audácia','Some Carisma à iniciativa. Permite Furtivo sem vantagem se estiver adjacente ao alvo e sem nenhuma outra criatura adjacente. Desvantagem continua impedindo.'),
    panache:poder(9,'Panache','acao','Dispute Persuasão contra Intuição de um alvo que ouve você e compartilha um idioma. Hostis ficam distraídos; não hostis ficam enfeitiçados.',{alvo:true,disputaBr:'Persuasão',marcasBr:{hostil:'O alvo é hostil'}}),
    manobraElegante:poder(13,'Manobra Elegante','bonus','Vantagem no próximo Atletismo ou Acrobacia deste turno.'),
    mestreDuelista:passiva(17,'Mestre Duelista','Após errar um ataque, refaça a jogada com vantagem. Uma vez por descanso curto ou longo.')
  },
  phantom:{
    periciaFantasma:poder(3,'Sussurros dos Mortos','livre','Ao terminar um descanso curto ou longo, escolha uma perícia ou ferramenta que ainda não domina. A proficiência dura até a próxima escolha.',{alvo:true}),
    lamentosSepultura:poder(3,'Lamentos da Sepultura','livre','Logo após causar Furtivo no seu turno, cause dano necrótico a uma segunda criatura visível a até 9 m da primeira. Usa metade dos dados de Furtivo, arredondada para cima.',{alvo:true,recurso:'lamentosSepultura',alternativo:'fichasAlma',defesaBr:true,marcasBr:{lamentoPrimeiro:'No nível 17, atingir também o primeiro alvo'}}),
    criarFichaAlma:poder(9,'Ficha da Alma · Capturar','reacao','Quando uma criatura visível a até 9 m morre, use a reação e uma mão livre para capturar uma ficha da alma.',{alvo:true}),
    consultarFichaAlma:poder(9,'Ficha da Alma · Consultar','acao','Destrua uma ficha para fazer uma pergunta ao espírito que ela contém.',{recurso:'fichasAlma',alvo:true}),
    passoFantasma:poder(13,'Caminhada Fantasmagórica','bonus','Por 10 minutos, voe a 3 m, paire, atravesse sólidos como terreno difícil e imponha desvantagem a ataques contra você. Terminar dentro de algo causa 1d10 de força.',{recurso:'passoFantasma',alternativo:'fichasAlma'}),
    fimPassoFantasma:poder(13,'Encerrar Caminhada Fantasmagórica','bonus','Encerre a forma espectral.',{exige:'passoFantasma'}),
    danoPassoFantasma:poder(13,'Forma Espectral · Dentro de um Sólido','livre','Se terminar seu turno dentro de criatura ou objeto, sofra 1d10 de força.',{exige:'passoFantasma'}),
    amigoMorte:passiva(17,'Amigo da Morte','Lamentos também pode atingir o primeiro alvo. No fim de descanso longo, ganha uma ficha caso esteja sem nenhuma.')
  },
  soulknife:{
    talentoPsi:poder(3,'Talento Psiônico Aprimorado','livre','Depois de falhar num teste com proficiência, some um dado psiônico. Gaste-o só se o teste passar.',{recurso:'psiLadino',entrada:'Total do teste que falhou',pericias:['Teste com proficiência']}),
    sussurrosPsi:poder(3,'Sussurros Psíquicos','acao','Conecte até seu bônus de proficiência em criaturas visíveis. A duração em horas é o resultado do dado psiônico. O primeiro uso por descanso longo é gratuito.',{recurso:'sussurrosPsi',alternativo:'psiLadino',alvo:true,qtdBr:'Criaturas elegíveis'}),
    recuperarPsiLadino:poder(3,'Recuperar Dado Psiônico','bonus','Recupere um dado. Este poder recarrega em descanso curto ou longo.',{recurso:'recuperarPsiLadino'}),
    laminaPsi:passiva(3,'Lâminas Psíquicas','Ao Atacar com uma mão livre, use uma lâmina de 1d6 psíquico, acuidade e arremesso de 18 m. Depois, com a outra mão livre, pode atacar com uma segunda lâmina de 1d4 na ação bônus.'),
    laminaPsiBonus:poder(3,'Segunda Lâmina Psíquica','bonus','Depois de atacar com a primeira lâmina, manifeste a segunda com sua outra mão livre.',{arma:true,alvo:true,armaEspecial:'laminaPsiBonus'}),
    golpeTeleguiado:passiva(9,'Golpes Teleguiados','Ao errar com uma Lâmina Psíquica, some um dado psiônico. Só gaste se ele transformar o erro em acerto.'),
    teleportePsiLadino:poder(9,'Teletransporte Psíquico','bonus','Gaste um dado psiônico e multiplique seu resultado por 3 m para determinar o alcance.',{recurso:'psiLadino'}),
    veuPsi:poder(13,'Véu Psíquico','acao','Fique invisível por 1 hora. Encerra ao causar dano a uma criatura, forçá-la a fazer resistência ou ser dispensado.',{recurso:'veuPsi',alternativo:'psiLadino'}),
    rasgarMente:poder(17,'Rasgar a Mente','livre','Após causar Furtivo com Lâmina Psíquica, force Sabedoria. Falha deixa atordoado por 1 minuto, repetindo no fim de cada turno. Reuso custa três dados.',{alvo:true,teste:'Sabedoria',recurso:'rasgarMente',alternativo:'psiLadino',modoBr:'atordoar'}),
    repetirMente:poder(17,'Rasgar a Mente · Nova Resistência','livre','No fim do turno do alvo, ele repete Sabedoria e encerra o atordoamento se passar.',{alvosEfeito:'atordoamentoPsi',teste:'Sabedoria',modoBr:'soltarAtordoamento'})
  }
};

export function fichasDeHabilidades2014(classe,sub,existentes) {
  if (!['barbaro','ladino'].includes(classe) || !habilidades[sub]) return existentes;
  const base = sub==='trapaceiro-arcano' ? existentes : [];
  return [...base,...Object.values(habilidades[sub]).map(({nivel,nome,efeito})=>({nivel,nome,efeito}))];
}

export function poderesBarbaroLadino(regras,ficha) {
  const escolhidos = ['barbaro','ladino'].flatMap(classe=>{
    const info = regras.porClasse[classe];
    return Object.entries(habilidades[info?.subclasseId] || {}).filter(([,p])=>p.economia && info.nivel>=p.nivel &&
      (!p.escolhaFicha || ficha.escolhasBarbaro[p.escolhaFicha[0]]===p.escolhaFicha[1]));
  });
  return Object.fromEntries(escolhidos);
}

export function reservasBarbaroLadino(regras,incluir) {
  const b = regras.porClasse.barbaro, l = regras.porClasse.ladino, prof = regras.prof;
  if (b?.subclasseId==='guardiao-ancestral' && b.nivel>=10) incluir('consultarEspiritos','Consultar os Espíritos',1,true);
  if (b?.subclasseId==='fanatico' && b.nivel>=10) incluir('presencaZeal','Presença Zelosa',1);
  if (b?.subclasseId==='path-of-the-beast') {
    if (b.nivel>=10) incluir('furiaInfecciosa','Fúria Infecciosa',prof);
    if (b.nivel>=14) incluir('chamadoCaca','Chamado da Caçada',prof);
  }
  if (b?.subclasseId==='path-of-wild-magic') {
    incluir('conscienciaMagica','Consciência Mágica',prof);
    if (b.nivel>=6) incluir('reforcoSelvagem','Reforço Mágico',prof);
  }
  if (l?.subclasseId==='trapaceiro-arcano' && l.nivel>=17) incluir('rouboArcano','Ladrão de Magias',1);
  if (l?.subclasseId==='thief' && l.nivel>=17) incluir('reflexosLadrao','Reflexos de Ladrão',1);
  if (l?.subclasseId==='inquiridor' && l.nivel>=13) incluir('olharInfalivel','Olhar Infalível',Math.max(1,regras.mods.sab));
  if (l?.subclasseId==='espadachim' && l.nivel>=17) incluir('mestreDuelista','Mestre Duelista',1,true);
  if (l?.subclasseId==='phantom') {
    incluir('lamentosSepultura','Lamentos da Sepultura',prof);
    if (l.nivel>=13) incluir('passoFantasma','Caminhada Fantasmagórica',1);
  }
  if (l?.subclasseId==='soulknife') {
    incluir('psiLadino','Dados psiônicos do Ladino',prof*2,false,l.nivel>=17 ? 12 : l.nivel>=11 ? 10 : l.nivel>=5 ? 8 : 6);
    incluir('sussurrosPsi','Sussurros Psíquicos · Uso gratuito',1);
    incluir('recuperarPsiLadino','Recuperar Dado Psiônico do Ladino',1,true);
    if (l.nivel>=13) incluir('veuPsi','Véu Psíquico',1);
    if (l.nivel>=17) incluir('rasgarMente','Rasgar a Mente',1);
  }
}

export const surtosSelvagens = {
  1:'Explosão necrótica · 1d12 em alvos elegíveis e 1d12 PV temporários',
  2:'Teletransporte de até 9 m para espaço visível livre',
  3:'Espírito explosivo · 1d6 de força no fim do turno',
  4:'Arma de energia · dano de força, leve, arremesso 6/18 m',
  5:'Retaliação de energia · 1d6 de força em quem acertar você',
  6:'Luzes protetoras · +1 CA para você e aliados a até 3 m',
  7:'Vegetação · terreno difícil para inimigos a até 4,5 m',
  8:'Clarão · 1d6 radiante e cega quem falhar em Constituição'
};

function surtosNumerados() {
  return Object.fromEntries(Array.from({length:8},(_,i)=>[i+1,'Resultado '+(i+1)]));
}

const inteiroBr = (n,min,max,base = min) => Number.isFinite(Number(n)) && n!=='' ?
  Math.min(max,Math.max(min,Math.floor(Number(n)))) : base;
const d = (lados,rng) => 1+Math.floor(rng()*lados);
const rolar = (q,lados,rng) => Array.from({length:q},()=>d(lados,rng));
const soma = dados => dados.reduce((a,b)=>a+b,0);
const dadoBr = (modo,rng) => {
  const dados = rolar(modo==='vantagem'||modo==='desvantagem'?2:1,20,rng);
  return {dados,valor:modo==='vantagem'?Math.max(...dados):Math.min(...dados)};
};
const efeito = (id,alvo='',dado=0,rodadas=duracoesBarbaroLadino[id],lados=0) => ({id,alvo,dado,rodadas,lados});
const fim = id => ({id,encerrar:true});
const registro = (nome,detalhe,estado='Registrado') => ({nome,detalhe,estado,valor:0});
const marca = (id,alvo) => id+':'+alvo.toLocaleLowerCase('pt-BR');

function dano(nome,bruto,tipo,defesa,detalhe,estado) {
  return {nome,alvo:nome,valor:ajustarDefesa(Math.max(0,bruto),defesa),dano:true,tipo,detalhe,estado};
}

export function iniciarSurtoSelvagem(nivel,rng) {
  const a = d(8,rng);
  if (nivel<14) return resolverSurto(a,rng);
  const b = d(8,rng);
  return {efeitosDeClasse:[fim('surtoSelvagem'),fim('espiritoPendente'),fim('abreClarao'),fim('claraoResolvido'),
    efeito('escolhaSurto','',a,10,b)],nota:'Surto Controlado · d8 ['+a+', '+b+']. '+
    (a===b?'Dados iguais, escolha qualquer efeito.':'Escolha '+a+' ou '+b+'.')};
}

function resolverSurto(numero,rng,arma='') {
  return {efeitosDeClasse:[fim('escolhaSurto'),fim('espiritoPendente'),fim('abreClarao'),fim('claraoResolvido'),
    efeito('surtoSelvagem',numero===4 ? arma : '',numero),...(numero===3?[efeito('espiritoPendente','',1,1)]:[]),
    ...(numero===8?[efeito('abreClarao','',1,1)]:[])],
    ...(numero===1?{pvTemp:d(12,rng)}:{}),nota:'Surto '+numero+' · '+surtosSelvagens[numero]+'.'};
}

export function resolverAuraTempestade(ficha,regras,opcoes,rng) {
  const ambiente = ficha.escolhasBarbaro.ambiente;
  const n = regras.nivelBarbaro;
  const estavel = 2+[5,10,15,20].filter(x=>n>=x).length;
  const mod = inteiroBr(opcoes.valorHabilidade ?? opcoes.tempestadeMod,-20,30,0);
  const qtd = inteiroBr(opcoes.quantidadeBr ?? opcoes.tempestadeQtd,0,30,0);
  const alvo = nomeAlvo(opcoes.alvoHabilidade || opcoes.alvoTempestade);
  const defesa = opcoes.defesaHabilidade;
  if (ambiente==='tundra') return {pvTemp:opcoes.incluiEu===false ? 0 : estavel,
    nota:'Tundra · '+estavel+' PV temporários para cada criatura escolhida'+(qtd?' ('+qtd+' escolhidas)':'')+'.'};
  if (ambiente==='deserto') return {linhas:Array.from({length:qtd},(_,i)=>
    dano(i===0&&alvo || 'Criatura '+(i+1),estavel,'de fogo',defesa,'Deserto · dano de aura sem resistência de atributo.')),
    nota:'Deserto · '+estavel+' de fogo a cada outra criatura na aura.'};
  if (!alvo) return {nota:'Mar · Nenhuma criatura escolhida para a aura.'};
  const cd = 8+regras.prof+regras.mods.con;
  const {valor,dados} = dadoBr(opcoes.modoTesteHabilidade,rng);
  const intensidade = 1+[10,15,20].filter(x=>n>=x).length;
  const eletrico = rolar(intensidade,6,rng);
  const resistiu = valor+mod>=cd;
  return {linhas:[dano(alvo,resistiu?Math.floor(soma(eletrico)/2):soma(eletrico),'elétrico',defesa,
    'Destreza ['+dados.join(', ')+'] + '+mod+' contra CD '+cd+' · '+intensidade+'d6 ['+eletrico.join(', ')+']',
    resistiu?'Resistiu · metade do dano':'Falhou na resistência')],nota:'Mar · Aura da Tempestade.'};
}

export function poderesAoIniciarFuria(ficha,regras,opcoes,rng,recursos) {
  const b = regras.porClasse.barbaro;
  const uso = {id:'furia',efeitosDeClasse:[],gastosSubclasse:[],linhas:[]};
  if (b.subclasseId==='path-of-the-berserker' && opcoes.frenesi) {
    uso.efeitosDeClasse.push(efeito('frenesi'));
    uso.nota = 'Frenesi ativo. O ataque bônus começa no seu próximo turno.';
  }
  if (b.subclasseId==='path-of-the-beast') {
    const forma = opcoes.formaBesta || 'garras';
    if (Object.hasOwn(formasBesta,forma)) uso.efeitosDeClasse.push(efeito('formaBesta',forma));
    const aliados = inteiroBr(opcoes.aliadosCaca,0,Math.max(1,regras.mods.con),0);
    if (b.nivel>=14 && aliados && recursos.chamadoCaca?.saldo>0) {
      uso.pvTemp = aliados*5;
      uso.gastosSubclasse.push('chamadoCaca');
      uso.efeitosDeClasse.push(efeito('chamadoCaca','',aliados));
      uso.nota = 'Chamado da Caçada · '+aliados+' aliados aceitaram. Cada um pode somar 1d6 no próprio turno.';
    }
  }
  if (b.subclasseId==='caminho-do-gigante') {
    if (b.nivel>=6 && Object.hasOwn(elementosGigante,opcoes.elementoGigante))
      uso.efeitosDeClasse.push(efeito('armaElemental',chaveArma(ficha),Object.keys(elementosGigante).indexOf(opcoes.elementoGigante)+1));
    uso.nota = 'Devastação do Gigante · alcance +'+(b.nivel>=14?'3 m':'1,5 m')+' e arremessos com Força recebem o bônus de Fúria.';
  }
  if (b.subclasseId==='arauto-da-tempestade') Object.assign(uso,resolverAuraTempestade(ficha,regras,opcoes,rng));
  if (b.subclasseId==='path-of-wild-magic') {
    const surto = b.nivel>=14?iniciarSurtoSelvagem(b.nivel,rng):resolverSurto(d(8,rng),rng,chaveArma(ficha));
    Object.assign(uso,surto);
  }
  return uso;
}

export function avisoPoderBr(id,p,ficha,turno,{efeitos,recursos,furia,ataques,acoes}) {
  if (p.furia && !furia) return 'Ative a Fúria primeiro.';
  if (p.ritual && furia) return 'Não é possível conjurar durante a Fúria.';
  if (p.espinhos && ficha.escolhasBarbaro.espinhos!=='sim') return 'Equipe a armadura com espinhos na ficha.';
  if (p.alvosEfeito && !efeitos[p.alvosEfeito]) return 'Ative a habilidade que afeta o alvo primeiro.';
  if (id==='disparadaTotem' && equipamentoDefensivo(ficha).armaduraPesada) return 'A Águia requer que você esteja sem armadura pesada.';
  if (id==='golpeFrenesi' && !efeitos.frenesi) return 'Escolha Frenesi ao iniciar a Fúria.';
  if (id==='focoFanatico' && efeitos.focoFanatico) return 'O Foco Fanático já foi usado nesta Fúria.';
  if (id==='defesaCauda' && efeitos.formaBesta?.alvo!=='cauda') return 'A Forma da Besta precisa ser Cauda.';
  if (id==='saltoBestial' && (efeitos.adaptacaoBesta?.alvo!=='saltar' ||
      turno?.danos?.some(l=>l.origemPoder===id))) return 'Escolha a adaptação de salto após o descanso. Uma vez por turno.';
  if (id==='trocarElemento' && efeitos.armaElemental?.alvo!==chaveArma(ficha)) return 'Empunhe a arma infundida nesta Fúria.';
  if (id==='objetoTempestade' && ficha.escolhasBarbaro.ambiente==='mar') return 'O Mar concede natação e respiração subaquática.';
  if (p.aposCorpo && !ataques.some(l=>l.corpoACorpo && !l.turnoAlheio && (id!=='derrubarTotem'||l.acerto)))
    return 'Faça primeiro o ataque corpo a corpo contra o alvo elegível.';
  if (id==='tempestadeMar' && !ataques.some(l=>l.acerto && !l.turnoAlheio)) return 'Acerte uma criatura na aura primeiro.';
  if (id==='tempestadeTundra' && (!['furia','sub:auraTempestade'].includes(turno?.bonus?.id) ||
      turno?.danos?.some(l=>l.origemPoder===id))) return 'Ative a aura de Tundra primeiro. Um alvo por ativação.';
  if (id==='repetirSurto' && ![2,3,8].includes(efeitos.surtoSelvagem?.dado)) return 'Apenas os surtos 2, 3 e 8 podem ser repetidos.';
  if (id==='soltarSurto' && !(efeitos.surtoSelvagem?.dado===1 && !efeitos.claraoResolvido ||
      efeitos.espiritoPendente || efeitos.abreClarao)) return 'Role ou repita um surto com dano primeiro.';
  if (id==='reflexoSelvagem' && efeitos.surtoSelvagem?.dado!==5) return 'A retaliação só existe no resultado 5.';
  if (id==='ataqueSubito' && !acoes.some(a=>a.ataqueConfig && !a.ataqueConfig.truque && a.linhas.length>=a.totalAtaques))
    return 'Conclua sua ação Atacar primeiro.';
  if (id==='laminaPsiBonus' && !ataques.some(l=>l.armaEspecial==='laminaPsi' && !l.turnoAlheio))
    return 'Ataque com a primeira Lâmina Psíquica antes.';
  if (id==='recuperarPsiLadino' && !recursos.psiLadino?.gasto &&
      !(recursos.psiLadino?.saldo<recursos.psiLadino?.max)) return 'Todos os dados psiônicos estão disponíveis.';
  if (id==='lamentosSepultura' && !ataques.some(l=>l.furtivoUsado && l.valor>0 && !l.turnoAlheio))
    return 'Cause dano com Ataque Furtivo no seu turno primeiro.';
  if (id==='rasgarMente' && !ataques.some(l=>l.furtivoUsado && l.valor>0 && l.armaEspecial?.startsWith('laminaPsi')))
    return 'Causar dano furtivo com Lâmina Psíquica libera Rasgar a Mente.';
  if (id==='passoFantasma' && efeitos.passoFantasma) return 'A forma espectral já está ativa.';
  if (id==='almaBestial' && efeitos.adaptacaoBesta && !efeitos.escolhaAdaptacao) return 'A adaptação só pode mudar ao terminar um descanso.';
  if (id==='periciaFantasma' && efeitos.periciaFantasma && !efeitos.escolhaSussurros) return 'Só pode mudar a proficiência depois de descansar.';
  if(id==='reflexosLadrao'&&turno?.surpresa) return 'Reflexos de Ladrão exige começar o combate sem surpresa.';
  if (id==='reflexosLadrao' && (ficha.recursos.subclasses.usos.reflexosLadrao || turno?.danos?.some(l=>l.origemPoder===id)))
    return 'Só é possível registrar um turno adicional de Reflexos de Ladrão por combate.';
  return '';
}

export function resolverPoderBr(ctx) {
  const {id,poder,opcoes,ficha,regras,turno,uso,efeitos,recursos,alvo,ataques,rng} = ctx;
  const b = regras.porClasse.barbaro, l = regras.porClasse.ladino, mods = regras.mods;
  const mod = inteiroBr(opcoes.testeMod,-20,35,0);
  const cd = 8+regras.prof+(id==='presencaIntimidante'?mods.car:id==='atropelarTotem'||id==='arremessarCriatura'?mods.for:
    ['rasgarMente','repetirMente'].includes(id)?mods.des:id==='rouboArcano'?mods.int:mods.con);
  const rolarTeste = (nome,b,modo=opcoes.modoTesteHabilidade) => {
    const {dados,valor} = dadoBr(modo,rng);
    return {total:valor+b,detalhe:nome+' · d20 ['+dados.join(', ')+'] + ('+b+') = '+(valor+b)};
  };
  const efeitoNoAlvo = (nome,dado,rodadas) => ({...uso,efeitosDeClasse:[efeito(nome,alvo,dado,rodadas)]});
  const entrada = inteiroBr(opcoes.valorHabilidade,-20,9999,0);
  if (poder.arma) return null;
  if (poder.disputaBr) {
    const [at,oponente] = {Atletismo:['for','Atletismo ou Acrobacia'],Intuição:['sab','Enganação'],
      Persuasão:['car','Intuição'],Prestidigitação:['des','Percepção'],Enganação:['car','Intuição']}[poder.disputaBr];
    const meu = rolarTeste(poder.disputaBr,mods[at]+inteiroBr(opcoes.profBr,0,12,0));
    const dele = rolarTeste(oponente,mod,opcoes.modoOponenteBr || 'normal');
    const detalhe = meu.detalhe+' · '+dele.detalhe;
    if (meu.total<=dele.total) return {...uso,linhas:[registro(alvo,detalhe,'Disputa perdida')]};
    if (id==='agarrarEspinhos') return {...uso,linhas:[dano(alvo,3,'perfurante',opcoes.defesaHabilidade,detalhe,'Agarrado')]};
    return {...uso,linhas:[registro(alvo,detalhe,id==='panache'?(opcoes.hostil?'Distraído':'Enfeitiçado'):'Disputa vencida')],
      ...(['panache','combatePerspicaz'].includes(id)?{efeitosDeClasse:[efeito(id,alvo,Number(!!opcoes.hostil))]}:{})};
  }
  if (['auraTempestade','focoFanatico','defesaCauda','escudoEspiritual'].includes(id)) {
    if (id==='auraTempestade') return {...uso,...resolverAuraTempestade(ficha,regras,opcoes,rng)};
    if (id==='focoFanatico') {
      const teste = rolarTeste('Nova resistência',mod);
      return {...efeitoNoAlvo(id),linhas:[registro('Foco Fanático',teste.detalhe,teste.total>=Number(opcoes.ca)?'Passou':'Falhou')]};
    }
    if (id==='defesaCauda') {
      const ca = inteiroBr(opcoes.ca,1,40,16);
      if (!opcoes.criticoRecebido && entrada<ca) throw Error('O ataque precisa ter acertado antes do bônus.');
      const extra = d(8,rng), acertou = opcoes.criticoRecebido || entrada>=ca+extra;
      return {...uso,nota:'Cauda · CA '+ca+' + 1d8 ['+extra+'] = '+(ca+extra)+'. '+(acertou?'O ataque ainda acerta.':'O ataque passa a errar.')};
    }
    const dados = rolar(b.nivel>=14?4:b.nivel>=10?3:2,6,rng);
    const protegido = Math.max(0,entrada);
    const reducao = Math.min(protegido,soma(dados));
    const restante = protegido-reducao;
    return {...uso,reducaoEscudoEspiritual:reducao,linhas:b.nivel>=14&&opcoes.ataqueAliado?[dano(alvo,reducao,'de força',opcoes.defesaHabilidade,'Ancestrais Vingativos')]:[],
      nota:'Escudo Espiritual · ['+dados.join(', ')+'] · Previne '+reducao+' de '+protegido+'; dano final do aliado '+(opcoes.marcaAncestral&&opcoes.ataqueAliado?Math.floor(restante/2):restante)+'.'};
  }
  if (id==='reacaoInstavel') {
    if (!turno?.recebidos?.some(l=>l.valor>0) && !turno?.ultimoTeste?.falhou && !opcoes.gatilhoExterno)
      throw Error('Registre um dano, uma resistência falha ou confirme o gatilho ocorrido na mesa.');
    return {...uso,...(b.nivel>=14?iniciarSurtoSelvagem(b.nivel,rng):resolverSurto(d(8,rng),rng,chaveArma(ficha)))};
  }
  if (id==='escolherSurto') {
    const {dado,lados} = efeitos.escolhaSurto;
    const escolha = Number(opcoes.escolhaBr);
    if (!(escolha>=1&&escolha<=8) || dado!==lados && ![dado,lados].includes(escolha)) throw Error('Escolha um dos resultados dos dados.');
    return {...uso,...resolverSurto(escolha,rng,chaveArma(ficha))};
  }
  if (id==='repetirSurto') {
    const numero = efeitos.surtoSelvagem.dado;
    return {...uso,nota:surtosSelvagens[numero],efeitosDeClasse:numero===3?[efeito('espiritoPendente','',1,1)]:
      numero===8?[efeito('abreClarao','',1,1)]:[]};
  }
  if (id==='soltarSurto') {
    const numero = efeitos.surtoSelvagem.dado;
    const [q,lados,tipo,test] = numero===1?[1,12,'necrótico','Constituição']:
      numero===3?[1,6,'de força','Destreza']:[1,6,'radiante','Constituição'];
    const valor = soma(rolar(q,lados,rng));
    const quantidade = numero===8?1:inteiroBr(opcoes.quantidadeBr,1,30,1);
    const linhas = Array.from({length:quantidade},(_,i)=>{
      const teste = rolarTeste(test,entrada);
      return dano(i===0&&alvo || 'Criatura '+(i+1),teste.total>=cd?0:valor,tipo,opcoes.defesaHabilidade,
        teste.detalhe+' · CD '+cd+' · d'+lados+' ['+valor+']',teste.total>=cd?'Resistiu':numero===8?'Cego até o próximo turno':'Falhou');
    });
    return {...uso,linhas,efeitosDeClasse:[numero===1?efeito('claraoResolvido','',1,10):fim(numero===3?'espiritoPendente':'abreClarao')]};
  }
  if (id==='reflexoSelvagem' || id==='respostaEspinhos') {
    if (id==='respostaEspinhos' && opcoes.incapacitado) throw Error('A Retaliação dos Espinhos exige que você não esteja incapacitado.');
    const valor = id==='reflexoSelvagem'?d(6,rng):3;
    return {...uso,linhas:[dano(alvo,valor,id==='reflexoSelvagem'?'de força':'perfurante',opcoes.defesaHabilidade,poder.nome)]};
  }
  if (id==='maosRapidas' && opcoes.escolhaBr==='objeto') return uso;
  if (id==='talentoPsi') {
    const alvoCD = inteiroBr(opcoes.ca,1,50,15);
    if (entrada>=alvoCD) throw Error('Informe um teste com proficiência que tenha falhado.');
    const bonus = d(recursos.psiLadino.dado,rng);
    return {...uso,gastosSubclasse:entrada+bonus>=alvoCD?['psiLadino']:[],
      nota:'Talento Psiônico · '+entrada+' + '+bonus+' = '+(entrada+bonus)+' · '+(entrada+bonus>=alvoCD?'Passou.':'Ainda falhou. O dado foi conservado.')};
  }
  if (poder.pericias) {
    const modo = id==='olhoDetalhe' && l.nivel>=9 && opcoes.meioDeslocamento ?
      opcoes.modoTesteHabilidade==='desvantagem'?'normal':'vantagem':opcoes.modoTesteHabilidade;
    const teste = rolarTeste(opcoes.pericia || poder.pericias[0],mod,modo);
    return {...uso,linhas:[registro(poder.nome,teste.detalhe,id==='saltoBestial'?
      'Distância adicional de salto: '+Math.max(0,teste.total)*0.3+' m':teste.total>=inteiroBr(opcoes.ca,1,40,15)?'Passou':'Falhou')]};
  }
  if (poder.teste) {
    if (id==='presencaIntimidante' && efeitos[marca('imuneIntimidacao',alvo)]) throw Error('O alvo ainda está imune à sua Presença Intimidante.');
    if (id==='tempestadeMar' && !ataques.some(a=>a.acerto && alvoIgual(a.alvo,alvo))) throw Error('Escolha a criatura que você acertou na aura.');
    if (id==='rasgarMente' && !ataques.some(a=>a.furtivoUsado && a.armaEspecial?.startsWith('laminaPsi') &&
      alvoIgual(a.alvo,alvo) && !turno?.danos?.some(l=>l.rasgou===a))) throw Error('Escolha um alvo de Furtivo de uma Lâmina Psíquica que ainda não sofreu esta tentativa.');
    const teste = rolarTeste(poder.teste,mod);
    const passou = !opcoes.voluntario && teste.total>=cd;
    const detalhe = teste.detalhe+' · CD '+cd;
    const falha = {intimidar:'Amedrontado',atropelar:'Caído',cair:'Caído',tundra:'Deslocamento 0 até o próximo turno',
      deserto:'Falhou',lancar:'Arremessado',roubo:'Magia negada no Ladino',atordoar:'Atordoado',
      soltarAtordoamento:'Continua atordoado'}[poder.modoBr];
    if (id==='arremessarCriatura' && opcoes.voluntario) teste.detalhe = 'Alvo voluntário · sem resistência.';
    let linha = registro(alvo,id==='arremessarCriatura'&&opcoes.voluntario?teste.detalhe:detalhe,passou?'Resistiu':falha);
    if (!passou && id==='atropelarTotem') linha = dano(alvo,d(12,rng)+mods.for,'contundente',opcoes.defesaHabilidade,detalhe,'Caído');
    if (!passou && id==='tempestadeDeserto') linha = dano(alvo,Math.floor(b.nivel/2),'de fogo',opcoes.defesaHabilidade,detalhe,'Falhou');
    if (!passou && id==='arremessarCriatura') {
      const dados = rolar(Math.floor(inteiroBr(opcoes.quantidadeBr,0,30,0)/10),6,rng);
      if (dados.length) linha = dano(alvo,soma(dados),'contundente',opcoes.defesaHabilidade,
        linha.detalhe+' · Queda ['+dados.join(', ')+']','Arremessado e caído');
    }
    const ativos = [];
    if (id==='presencaIntimidante') ativos.push(passou?efeito(marca('imuneIntimidacao',alvo),alvo,0,14400):efeito(id,alvo));
    if (id==='rouboArcano' && !passou) {
      const magia = ctx.magiaRoubada;
      const n = magia?.nivel ?? inteiroBr(opcoes.quantidadeBr,0,9,0);
      if (n>0 && n<=l.maxCirculo) {
        ativos.push(efeito(id,magia?.nome || alvo,n));
        linha.estado = 'Magia negada e roubada por 8 horas';
      }
    }
    if (id==='rasgarMente') {
      linha.rasgou = ataques.find(a=>a.furtivoUsado && a.armaEspecial?.startsWith('laminaPsi') && alvoIgual(a.alvo,alvo));
      if (!passou) ativos.push(efeito('atordoamentoPsi',alvo));
    }
    if (id==='repetirMente' && passou) ativos.push(fim('atordoamentoPsi'));
    return {...uso,linhas:[linha],efeitosDeClasse:[...(uso.efeitosDeClasse||[]),...ativos]};
  }
  switch (id) {
    case 'prolongarIntimidacao': return efeitoNoAlvo('presencaIntimidante');
    case 'desviarAtaque': {
      const acertou = opcoes.criticoRecebido || entrada>=inteiroBr(opcoes.ca,1,40,16);
      return {...uso,nota:alvo+' recebe o ataque redirecionado · '+(acertou?'Acertou.':'Errou.')};
    }
    case 'derrubarTotem':
      if (!ataques.some(a=>a.acerto&&a.corpoACorpo&&alvoIgual(alvo,a.alvo))) throw Error('Escolha um alvo acertado corpo a corpo.');
      return {...uso,linhas:[registro(alvo,'O alvo precisa ser Grande ou menor.','Caído')]};
    case 'trocarElemento': {
      const indice = Object.keys(elementosGigante).indexOf(opcoes.escolhaBr)+1;
      if (!indice) throw Error('Escolha um dos elementos.');
      return {...uso,efeitosDeClasse:[efeito('armaElemental',chaveArma(ficha),indice)]};
    }
    case 'escaramuca': return {...uso,nota:'Deslocamento de reação disponível: '+inteiroBr(opcoes.quantidadeBr,0,400,30)*0.15+' m sem ataques de oportunidade.'};
    case 'reflexosLadrao':
      if (!opcoes.semSurpresa) throw Error('Confirme a primeira rodada e que o Ladino não foi surpreendido.');
      return {...uso,efeitosDeClasse:[efeito('reflexosLadrao')],gastosSubclasse:['reflexosLadrao'],
        nota:'Reflexos de Ladrão · Segundo turno na iniciativa original −10. Confirme o turno atual antes de iniciar o adicional.'};
    case 'teleportePsiLadino': {
      const dado = d(recursos.psiLadino.dado,rng);
      return {...uso,nota:'Teletransporte Psíquico · d'+recursos.psiLadino.dado+' ['+dado+'] · alcance de '+dado*3+' m.'};
    }
    case 'sussurrosPsi': {
      const dado = d(recursos.psiLadino.dado,rng);
      const total = inteiroBr(opcoes.quantidadeBr,1,regras.prof,1);
      return {...uso,nota:'Sussurros Psíquicos · '+total+' criaturas conectadas por '+dado+' hora(s), a até 1,6 km quando se comunicam.'};
    }
    case 'criarFichaAlma':
      if ((efeitos.fichasAlma?.dado||0)>=regras.prof) throw Error('A quantidade máxima de fichas da alma já foi atingida.');
      return {...uso,efeitosDeClasse:[efeito('fichasAlma','',(efeitos.fichasAlma?.dado||0)+1)]};
    case 'lamentosSepultura': {
      const primeiro = [...ataques].reverse().find(a=>a.furtivoUsado&&a.valor>0&&!a.turnoAlheio &&
        a!==turno?.danos?.find(l=>l.lamentoDe===a)?.lamentoDe);
      if (!primeiro) throw Error('Não há um Ataque Furtivo novo neste turno.');
      if (alvoIgual(alvo,primeiro.alvo)) throw Error('Escolha uma segunda criatura diferente da atingida pelo Furtivo.');
      const dados = rolar(Math.ceil(regras.furtivoDados/2),6,rng);
      const linhas = [dano(alvo,soma(dados),'necrótico',opcoes.defesaHabilidade,'Lamentos · ['+dados.join(', ')+']')];
      if (l.nivel>=17 && opcoes.lamentoPrimeiro) linhas.push(dano(primeiro.alvo||'Primeiro alvo',soma(dados),'necrótico',
        opcoes.defesaPrimariaBr,'Amigo da Morte · ['+dados.join(', ')+']'));
      linhas[0].lamentoDe = primeiro;
      return {...uso,linhas};
    }
    case 'danoPassoFantasma': return {...uso,linhas:[{...registro('Forma Espectral','Dano de força ao terminar o turno dentro de um sólido.'),
      danoProprio:d(10,rng)}]};
    case 'fimPassoFantasma': return {...uso,efeitosDeClasse:[fim('passoFantasma')]};
    case 'recuperarEspacoSelvagem': {
      const chave = marca('reforcoEspaco',alvo);
      if (efeitos[chave]) throw Error('Este alvo já recuperou um espaço com Reforço Mágico neste descanso longo.');
      const max = d(3,rng);
      const magias = inteiroBr(opcoes.circuloRecuperar,0,3,0);
      return {...uso,efeitosDeClasse:[efeito(chave,alvo,0,14400)],recuperaEspaco:opcoes.incluiEu ? {max,preferencia:magias}:null,
        nota:'Reforço Mágico · d3 ['+max+'] · Recupere um espaço gasto deste círculo ou menor.'};
    }
    case 'reforcoSelvagem': return opcoes.incluiEu?efeitoNoAlvo(id):uso;
    case 'almaBestial':
      if (!['nadar','escalar','saltar'].includes(opcoes.escolhaBr)) throw Error('Escolha a adaptação.');
      return {...uso,efeitosDeClasse:[efeito('adaptacaoBesta',opcoes.escolhaBr),fim('escolhaAdaptacao')]};
    case 'periciaFantasma': return {...uso,efeitosDeClasse:[efeito('periciaFantasma',alvo),fim('escolhaSussurros')]};
    case 'manipulador': {
      const valores = {int:ficha.int,sab:ficha.sab,car:ficha.car,nivel:regras.nivelTotal};
      const linhas = [1,2].map(i=>{
        const k = opcoes['comparar'+i], deles = Number(opcoes['valorComparar'+i]);
        if (!Object.hasOwn(valores,k) || !Number.isInteger(deles) || deles<0) throw Error('Informe duas comparações válidas.');
        return registro({int:'Inteligência',sab:'Sabedoria',car:'Carisma',nivel:'Níveis de classe'}[k],
          'Em comparação com o seu personagem.',deles>valores[k]?'Superior':deles<valores[k]?'Inferior':'Igual');
      });
      if (opcoes.comparar1===opcoes.comparar2) throw Error('Escolha características diferentes.');
      return {...uso,linhas};
    }
    default: return Object.hasOwn(duracoesBarbaroLadino,id) ? efeitoNoAlvo(id) : uso;
  }
}
