import { ajustarDefesa } from './dano-magias.mjs';
import { alvoIgual, nomeAlvo } from './dano-buffs.mjs';
import { chaveArma } from './inventario.mjs';

const poder = (nivel,nome,economia,efeito,dados={})=>({nivel,nome,economia,efeito,cb:true,...dados});
const passiva=(nivel,nome,efeito)=>poder(nivel,nome,'',efeito);
const alvo={alvo:true};
const entrada=(rotulo)=>({entrada:rotulo});
const teste=(atributo)=>({teste:atributo,maximo:1,...alvo});
const area=(atributo)=>({teste:atributo,areaCB:true});
const canal=(dados={})=>({canal:true,...dados});
const marcas=marcasBr=>({marcasBr});
const escolhas=escolhas=>({escolhas});
const condicao=(exige)=>({exige});
const elementos={ácido:'Ácido','de frio':'Frio','de fogo':'Fogo',elétrico:'Elétrico',trovejante:'Trovejante'};
const opcoesPericia = Object.fromEntries(['Acrobacia','Arcanismo','Atletismo','Atuação','Enganação','Furtividade','História','Intimidação','Intuição','Investigação','Lidar com Animais','Medicina','Natureza','Percepção','Persuasão','Prestidigitação','Religião','Sobrevivência','Ferramenta'].map(x=>[x,x]));
const golpeDivino = tipo=>passiva(8,'Golpe Divino','Uma vez no seu turno, some 1d8 '+tipo+' a um acerto com arma. No 14º nível, soma 2d8.');
const conjuracaoPotente=passiva(8,'Conjuração Potente','Some seu modificador de Sabedoria ao dano de truques de Clérigo.');

export const magiasDosDominios = Object.fromEntries(Object.entries({
  'life-domain':[['Bless','Cure Wounds'],['Lesser Restoration','Spiritual Weapon'],['Beacon of Hope','Revivify'],['Death Ward','Guardian of Faith'],['Mass Cure Wounds','Raise Dead']],
  conhecimento:[['Command','Identify'],['Augury','Suggestion'],['Nondetection','Speak with Dead'],['Arcane Eye','Confusion'],['Legend Lore','Scrying']],
  enganacao:[['Charm Person','Disguise Self'],['Mirror Image','Pass without Trace'],['Blink','Dispel Magic'],['Dimension Door','Polymorph'],['Dominate Person','Modify Memory']],
  guerra:[['Divine Favor','Shield of Faith'],['Magic Weapon','Spiritual Weapon'],["Crusader's Mantle",'Spirit Guardians'],['Freedom of Movement','Stoneskin'],['Flame Strike','Hold Monster']],
  luz:[['Burning Hands','Faerie Fire'],['Flaming Sphere','Scorching Ray'],['Daylight','Fireball'],['Guardian of Faith','Wall of Fire'],['Flame Strike','Scrying']],
  natureza:[['Animal Friendship','Speak with Animals'],['Barkskin','Spike Growth'],['Plant Growth','Wind Wall'],['Dominate Beast','Grasping Vine'],['Insect Plague','Tree Stride']],
  tempestade:[['Fog Cloud','Thunderwave'],['Gust of Wind','Shatter'],['Call Lightning','Sleet Storm'],['Control Water','Ice Storm'],['Destructive Wave','Insect Plague']],
  'dominio-da-forja':[['Identify','Searing Smite'],['Heat Metal','Magic Weapon'],['Elemental Weapon','Protection from Energy'],['Fabricate','Wall of Fire'],['Animate Objects','Creation']],
  'dominio-da-sepultura':[['Bane','False Life'],['Gentle Repose','Ray of Enfeeblement'],['Revivify','Vampiric Touch'],['Blight','Death Ward'],['Antilife Shell','Raise Dead']],
  'order-domain':[['Command','Heroism'],['Hold Person','Zone of Truth'],['Mass Healing Word','Slow'],['Compulsion','Locate Creature'],['Commune','Dominate Person']],
  'peace-domain':[['Heroism','Sanctuary'],['Aid','Warding Bond'],['Beacon of Hope','Sending'],['Aura of Purity','Resilient Sphere'],['Greater Restoration','Telepathic Bond']],
  'twilight-domain':[['Faerie Fire','Sleep'],['Moonbeam','See Invisibility'],['Aura of Vitality','Tiny Hut'],['Aura of Life','Greater Invisibility'],['Circle of Power','Mislead']],
  'arcana-domain':[['Detect Magic','Magic Missile'],['Magic Weapon',"Nystul's Magic Aura"],['Dispel Magic','Magic Circle'],['Arcane Eye','Secret Chest'],['Planar Binding','Teleportation Circle']],
  'dominio-da-morte':[['False Life','Ray of Sickness'],['Blindness/Deafness','Ray of Enfeeblement'],['Animate Dead','Vampiric Touch'],['Blight','Death Ward'],['Antilife Shell','Cloudkill']]
}).map(([id,lista])=>[id,Object.fromEntries(lista.map((par,i)=>[1+2*i,par]))]));

const clerigos={
  'life-domain':{
    disciplinaVida:passiva(1,'Discípulo da Vida','Quando uma magia de 1º círculo ou maior restaura PV, cada criatura recupera 2 + círculo PV adicionais. Proficiência em armadura pesada.'),
    preservarVida:poder(2,'Preservar a Vida','acao','Distribua até 5 × nível de Clérigo em PV entre criaturas elegíveis a até 9 m. Cada uma pode receber apenas o suficiente para chegar à metade dos PV máximos. Mortos-vivos e constructos são excluídos.',canal({linhasCB:'vida'})),
    curandeiroAbencoado:passiva(6,'Curandeiro Abençoado','Ao conjurar uma magia de cura de 1º círculo ou maior em outra criatura, recupere 2 + círculo PV uma vez para essa magia.'),
    golpeVida:golpeDivino('radiante'),
    curaSuprema:passiva(17,'Cura Suprema','Use o valor máximo de cada dado de cura de suas magias.')
  },
  conhecimento:{
    bencaosSaber:passiva(1,'Bênçãos do Conhecimento','Escolha dois idiomas e duas perícias entre Arcanismo, História, Natureza e Religião. Dobre a proficiência nos testes escolhidos.'),
    conhecimentoEras:poder(2,'Conhecimento das Eras','acao','Ganhe proficiência na perícia ou ferramenta escolhida por 10 minutos.',canal(escolhas(opcoesPericia))),
    lerPensamentos:poder(6,'Ler Pensamentos','acao','Uma criatura visível a até 18 m testa Sabedoria. Se falhar, você pode ler pensamentos superficiais por 1 minuto. Se passar, ela fica imune à habilidade até seu descanso longo.',canal(teste('Sabedoria'))),
    sugestaoSaber:poder(6,'Ler Pensamentos · Sugestão','acao','Enquanto lê os pensamentos, encerre esse efeito e lance Sugestão sem gastar espaço. O alvo lido falha automaticamente na resistência.',{...condicao('lerPensamentos'),magiaCB:'Suggestion'}),
    conjuracaoPotente,
    visoesPassado:poder(17,'Visões do Passado','livre','Medite ou ore durante pelo menos 1 minuto. A leitura de um objeto ou local dura até seu modificador de Sabedoria em minutos e exige concentração.',{recurso:'visoesPassado',alvoOpcional:true,...escolhas({objeto:'Ler um objeto',local:'Ler o local'})})
  },
  enganacao:{
    bencaoTrapaceiro:poder(1,'Bênção do Trapaceiro','acao','Toque outra criatura voluntária. Ela tem vantagem em Furtividade por 1 hora ou até você usar a bênção novamente.',alvo),
    duplicidadeClerigo:poder(2,'Invocar Duplicidade','acao','Crie uma ilusão sua a até 9 m, com concentração por 1 minuto. Conjure da posição da duplicata. Você tem vantagem no ataque quando ambos estão a até 1,5 m do alvo e ele pode ver a ilusão.',canal()),
    moverDuplicidade:poder(2,'Duplicidade · Mover','bonus','Mova a ilusão até 9 m. Ela deve terminar a até 36 m de você.',condicao('duplicidadeClerigo')),
    mantoTrapaceiro:poder(6,'Manto das Sombras','acao','Você fica invisível até o fim do próximo turno, até atacar ou até conjurar uma magia.',canal()),
    golpeEnganacao:golpeDivino('de veneno'),
    duplicidadeMaior:passiva(17,'Duplicidade Aprimorada','Crie até quatro duplicatas e mova qualquer número delas com a mesma ação bônus.')
  },
  guerra:{
    sacerdoteGuerra:poder(1,'Sacerdote da Guerra','bonus','Depois de usar a ação Atacar, faça um ataque com arma. Recupera após descanso longo.',{recurso:'sacerdoteGuerra',arma:true,...alvo}),
    golpeGuiadoClerigo:poder(2,'Golpe Guiado · Jogada registrada','livre','Depois de rolar o ataque e antes de saber o resultado, some +10 à jogada.',canal({...entrada('Total do ataque antes do bônus'),compararCB:true})),
    bencaoDeusGuerra:poder(6,'Bênção do Deus da Guerra','reacao','Dê +10 à jogada de ataque de uma criatura a até 9 m, antes de saber o resultado.',canal({...alvo,...entrada('Total do ataque antes do bônus'),compararCB:true})),
    golpeGuerra:golpeDivino('do tipo da arma'),
    avatarBatalha:passiva(17,'Avatar da Batalha','Resistência a dano contundente, cortante e perfurante de ataques não mágicos.')
  },
  luz:{
    truqueLuz:passiva(1,'Truque Adicional','Aprenda Luz como truque de Clérigo.'),
    claraoProtetor:poder(1,'Clarão Protetor','reacao','Imponha desvantagem antes do ataque de uma criatura visível a até 9 m. A partir do nível 6, pode proteger outra criatura. Criaturas imunes a cegueira ignoram o clarão.',{...alvo,recurso:'claraoClerigo',...entrada('Bônus do ataque'),compararCB:true,modoCB:true,...marcas({aliadoCB:'O alvo do ataque é um aliado',imuneCB:'O atacante é imune a cegueira'})}),
    radianciaAurora:poder(2,'Radiância da Aurora','acao','Dissipe escuridão mágica a até 9 m. Criaturas hostis sem cobertura total na área testam Constituição, sofrendo 2d10 + nível de Clérigo radiante em falha, ou metade.',canal(area('Constituição'))),
    claraoMaior:passiva(6,'Clarão Aprimorado','Clarão Protetor também pode proteger outra criatura.'),
    conjuracaoPotente,
    coroaLuz:poder(17,'Coroa de Luz','acao','Ative ou apague a aura. Na luz plena de 18 m, inimigos têm desvantagem em resistências contra magias de fogo ou radiantes. Dura 1 minuto.')
  },
  natureza:{
    acolitoNatureza:passiva(1,'Acólito da Natureza','Escolha um truque de Druida e ganhe proficiência em Lidar com Animais, Natureza ou Sobrevivência. Ganha proficiência em armadura pesada.'),
    encantarNatureza:poder(2,'Encantar Animais e Plantas','acao','Bestas e plantas que vejam você a até 9 m testam Sabedoria. Em falha, ficam enfeitiçadas por 1 minuto ou até sofrer dano.',canal(area('Sabedoria'))),
    amortecerElementos:poder(6,'Amortecer Elementos','reacao','Dê resistência a uma instância de dano ácido, frio, fogo, elétrico ou trovejante em você ou numa criatura a até 9 m.',{alvoOpcional:true,...entrada('Dano desta instância'),...escolhas(elementos),...marcas({incluiEu:'O dano é no meu personagem'})}),
    golpeNatureza:golpeDivino('frio, fogo ou elétrico'),
    mestreNatureza:poder(17,'Mestre da Natureza','bonus','Dê ordens verbais às criaturas ainda enfeitiçadas por Encantar Animais e Plantas.',condicao('encantarNatureza'))
  },
  tempestade:{
    iraTempestade:poder(1,'Ira da Tempestade','reacao','Ao receber um ataque de uma criatura visível a até 1,5 m, ela testa Destreza contra 2d8 elétrico ou trovejante, sofrendo metade em sucesso.',{recurso:'iraTempestade',...teste('Destreza'),defesaBr:true,...escolhas({elétrico:'Elétrico',trovejante:'Trovejante'}),...marcas({iraDestrutivaCB:'Usar Ira Destrutiva para maximizar o dano'})}),
    iraDestrutiva:poder(2,'Ira Destrutiva · Dano registrado','livre','Ao causar dano elétrico ou trovejante, use o máximo dos dados em vez de rolá-los.',canal({...alvo,...escolhas({elétrico:'Elétrico',trovejante:'Trovejante'}),dadosCB:true,defesaBr:true})),
    golpeTrovejante:passiva(6,'Golpe Trovejante','Quando causa dano elétrico a uma criatura Grande ou menor, pode empurrá-la até 3 m.'),
    golpeTempestade:golpeDivino('trovejante'),
    filhoTempestade:passiva(17,'Nascido da Tempestade','Ao ar livre e fora do subterrâneo, tem voo igual ao deslocamento de caminhada.')
  },
  'dominio-da-forja':{
    bencaoForja:poder(1,'Bênção da Forja','livre','Ao concluir um descanso longo, transforme sua arma ou armadura comum em item mágico +1 até o próximo descanso longo.',{recurso:'bencaoForja',...escolhas({arma:'Arma comum',armadura:'Armadura comum'}),...marcas({confirmarCB:'Apliquei a bênção após um descanso longo'})}),
    bencaoArtesao:poder(2,'Bênção do Artesão','livre','Em ritual de 1 hora, converta metal de igual valor num objeto que inclua metal e cujo valor seja de até 100 PO.',canal({...alvo,...entrada('Valor do objeto em PO')})),
    almaForja:passiva(6,'Alma da Forja','Resistência a fogo e +1 à CA usando armadura pesada.'),
    golpeForja:golpeDivino('de fogo'),
    santoForja:passiva(17,'Santo da Forja e do Fogo','Imunidade a fogo. Com armadura pesada, resistência a dano físico de ataques não mágicos.')
  },
  'dominio-da-sepultura':{
    circuloMortal:passiva(1,'Círculo da Mortalidade','Maximize dados de cura de magia para quem está a 0 PV. Aprenda Estabilizar e possa usá-la como ação bônus, a até 9 m.'),
    estabilizarSepultura:poder(1,'Estabilizar · Círculo da Mortalidade','bonus','Estabilize uma criatura viva a 0 PV a até 9 m, sem recuperar PV.',{...alvo,...marcas({confirmarCB:'A criatura está viva e a 0 PV'}),magiaCB:'Spare the Dying'}),
    olhosSepultura:poder(1,'Olhos da Sepultura','acao','Detecte mortos-vivos a até 18 m, fora de cobertura total e sem proteção contra adivinhação, até o fim de seu próximo turno.',{recurso:'olhosSepultura'}),
    caminhoSepultura:poder(2,'Caminho para a Sepultura','acao','Marque uma criatura visível a até 9 m. Ela fica vulnerável a todo dano do próximo ataque que a acertar até o fim do seu próximo turno.',canal(alvo)),
    sentinelaSepultura:poder(6,'Sentinela às Portas da Morte','reacao','Quando você ou criatura visível a até 9 m receber um crítico, converta-o em acerto normal. Efeitos que exigem crítico também são cancelados.',{...alvo,recurso:'sentinelaSepultura',...entrada('Dano com os dados de acerto normal'),...marcas({incluiEu:'O dano é no meu personagem'})}),
    conjuracaoPotente,
    guardarAlma:poder(17,'Guardião das Almas','livre','Ao ver um inimigo morrer a até 9 m, cure a si ou a um aliado no alcance pelos Dados de Vida dele. Recarrega no início do seu próximo turno.',{...alvo,...entrada('Dados de Vida do inimigo'),...marcas({incluiEu:'Receber a cura',confirmarCB:'Vi um inimigo morrer a até 9 m'})})
  },
  'order-domain':{
    vozAutoridade:poder(1,'Voz da Autoridade · Ataque do Aliado','livre','Logo após ser alvo de uma magia sua conjurada com espaço, um aliado escolhido pode gastar a própria reação para atacar com arma.',{...alvo,ataqueAliadoCB:true,...marcas({confirmarCB:'O aliado foi alvo da conjuração e usou a própria reação'})}),
    ordemDemanda:poder(2,'Exigência da Ordem','acao','Criaturas escolhidas a até 9 m que vejam ou ouçam você testam Sabedoria. Em falha, ficam enfeitiçadas até o fim do próximo turno ou até sofrer dano. Você também pode fazê-las soltarem objetos.',canal(area('Sabedoria'))),
    incorporacaoLei:passiva(6,'Encarnação da Lei','Ao conjurar um Encantamento de uma ação com um espaço, pode usar ação bônus. Usos iguais a Sabedoria (mínimo 1) por descanso longo.'),
    golpeOrdem:golpeDivino('psíquico'),
    iraOrdem:poder(17,'Ira da Ordem · Acerto do Aliado','livre','Quando um aliado acerta o alvo marcado por seu Golpe Divino, acrescente 2d8 psíquicos e encerre a marca.',{alvosEfeito:'iraOrdem',defesaBr:true,...marcas({criticoCB:'O ataque foi crítico'})})
  },
  'peace-domain':{
    vinculoCoragem:poder(1,'Vínculo Encorajador','acao','Vincule até proficiência criaturas voluntárias a até 9 m por 10 minutos. Perto de outro vinculado, cada criatura pode somar 1d4 a um ataque, teste ou resistência, uma vez por turno.',{recurso:'vinculoCoragem',linhasCB:'nomes',...marcas({incluiEu:'Incluir meu personagem no vínculo'})}),
    balsamoPaz:poder(2,'Bálsamo da Paz','acao','Mova-se até seu deslocamento sem provocar ataques de oportunidade, curando cada outra criatura que passar a até 1,5 m em 2d6 + Sabedoria, mínimo 1 PV. Uma cura por criatura.',canal({linhasCB:'nomes'})),
    vinculoProtetor:poder(6,'Vínculo Protetor','reacao','Como criatura vinculada, teletransporte-se adjacente a outra vinculada no alcance e tome todo o dano que seria dela.',{...condicao('vinculoCoragem'),...alvo,...entrada('Dano que a outra criatura sofreria'),...marcas({confirmarCB:'Estou no vínculo e no alcance do aliado vinculado'})}),
    conjuracaoPotente,
    vinculoExpansivo:passiva(17,'Vínculo Expansivo','Aumenta o alcance dos vínculos para 18 m e dá resistência ao dano recebido por Vínculo Protetor.')
  },
  'twilight-domain':{
    olhosNoite:poder(1,'Olhos da Noite','acao','Compartilhe visão no escuro de 90 m com até seu modificador de Sabedoria de criaturas voluntárias, por 1 hora. Depois do uso gratuito, gaste um espaço para repetir.',{recurso:'olhosNoite',slotMinimoMP:1,linhasCB:'nomes'}),
    bencaoVigilante:poder(1,'Bênção Vigilante','acao','Uma criatura tocada tem vantagem na próxima iniciativa. A bênção termina ao rolar ou quando for dada novamente.',{alvoOpcional:true,...marcas({incluiEu:'Aplicar a mim'})}),
    santuarioCrepusculo:poder(2,'Santuário do Crepúsculo','acao','Crie por 1 minuto uma esfera de penumbra de 9 m centrada em você. No fim do turno de cada criatura, dê 1d6 + nível de Clérigo em PV temporários ou encerre um efeito de medo ou encanto.',canal()),
    bencaoSantuario:poder(2,'Santuário · Fim do Turno','livre','Conceda o benefício à criatura que terminou o turno na esfera.',{...condicao('santuarioCrepusculo'),alvoOpcional:true,...escolhas({pv:'PV temporários',medo:'Encerrar um efeito que amedronta',encanto:'Encerrar um efeito que enfeitiça'}),...marcas({incluiEu:'Meu personagem terminou o turno na esfera'})}),
    passosNoite:poder(6,'Passos da Noite','bonus','Se estiver na penumbra ou escuridão, ganhe voo igual à caminhada por 1 minuto.',{recurso:'passosNoite',...marcas({confirmarCB:'Estou na penumbra ou escuridão'})}),
    golpeCrepusculo:golpeDivino('radiante'),
    mantoCrepusculo:passiva(17,'Manto do Crepúsculo','Você e aliados têm meia cobertura dentro do Santuário.')
  },
  'arcana-domain':{
    iniciadoArcano:passiva(1,'Iniciado Arcano','Ganhe proficiência em Arcanismo e escolha dois truques de Mago. Eles contam como truques de Clérigo.'),
    abjuracaoArcana:poder(2,'Abjuração Arcana','acao','Um celestial, elemental, feérico ou ínfero elegível a até 9 m testa Sabedoria. Em falha, é expulso ou, se estiver fora do plano nativo e dentro do limite de ND, banido por 1 minuto.',canal({...teste('Sabedoria'),nd:true,...marcas({extraplanarCB:'A criatura está fora do plano nativo'})})),
    quebrarMagia:poder(6,'Romper Magia','livre','Ao restaurar PV de um aliado com magia de 1º círculo ou maior, encerre uma magia que o afete de círculo até o espaço gasto.',{...alvo,...entrada('Círculo da magia que afeta o aliado')}),
    conjuracaoPotente,
    maestriaArcana:passiva(17,'Maestria Arcana','Escolha uma magia da lista de Mago de cada círculo de 6º a 9º. Elas contam como magias de domínio sempre preparadas.')
  },
  'dominio-da-morte':{
    ceifador:passiva(1,'Ceifador','Aprenda um truque de Necromancia de qualquer lista. Um truque de Necromancia que normalmente afeta só uma criatura pode afetar duas próximas entre si.'),
    toqueMorte:poder(2,'Toque da Morte · Acerto Registrado','livre','Ao acertar um ataque corpo a corpo, gaste Canalizar Divindade para somar 5 + duas vezes o nível de Clérigo em dano necrótico.',canal({...alvo,defesaBr:true,...marcas({confirmarCB:'Você acertou esta criatura com um ataque corpo a corpo'})})),
    destruicaoInevitavel:passiva(6,'Destruição Inevitável','Dano necrótico de suas magias de Clérigo e opções de Canalizar Divindade ignora resistência.'),
    golpeMorte:golpeDivino('necrótico'),
    ceifadorMaior:passiva(17,'Ceifador Aprimorado','Uma magia de Necromancia de círculo 1 a 5 de alvo único pode afetar duas criaturas próximas, fornecendo componentes consumidos para cada alvo.')
  }
};

const bardos={
  'college-of-lore':{
    periciasSaber:passiva(3,'Proficiências Adicionais','Escolha três perícias.'),
    palavrasCortantes:poder(3,'Palavras Cortantes','reacao','Subtraia Inspiração de Bardo de um ataque, teste de atributo ou rolagem de dano de uma criatura a até 18 m que ouça você e possa ser enfeitiçada.',{recurso:'inspiracaoBardo',...alvo,...entrada('Total antes de Palavras Cortantes'),compararCB:true,...escolhas({ataque:'Ataque',teste:'Teste de atributo',dano:'Dano'}),...marcas({incluiEu:'Registrar o dano reduzido em mim',imuneCB:'Não ouve você ou é imune a encanto'})}),
    segredosSaber:passiva(6,'Segredos Mágicos Adicionais','Escolha duas magias de qualquer lista que você possa conjurar no nível em que as aprendeu. Ambas contam como magias de Bardo.'),
    periciaInigualavel:passiva(14,'Perícia Inigualável','Gaste um uso de Inspiração para somar o dado a um teste de atributo próprio.')
  },
  'colegio-da-bravura':{
    treinoBravura:passiva(3,'Proficiências Adicionais','Proficiência em armaduras médias, escudos e armas marciais.'),
    inspiracaoCombate:passiva(3,'Inspiração de Combate','O aliado inspirado pode usar o dado para dano de arma ou gastar a própria reação para aumentar sua CA contra um ataque.'),
    ataqueBravura:passiva(6,'Ataque Extra','Pode fazer dois ataques na ação Atacar.'),
    magiaBatalha:poder(14,'Magia de Batalha','bonus','Após conjurar uma magia de Bardo usando sua ação, faça um ataque com arma com a ação bônus.',{arma:true,...alvo})
  },
  'colegio-do-glamour':{
    mantoInspiracao:poder(3,'Manto de Inspiração','bonus','Gaste Inspiração para dar PV temporários a até seu modificador de Carisma de criaturas visíveis que vejam você. Elas podem usar a reação para se moverem sem ataques de oportunidade.',{recurso:'inspiracaoBardo',linhasCB:'nomes',...marcas({incluiEu:'Incluir meu personagem'})}),
    atuacaoCativante:poder(3,'Atuação Cativante','livre','Após uma apresentação de 1 minuto, até Carisma humanoides que acompanharam tudo testam Sabedoria. Em falha, ficam enfeitiçados por 1 hora, até sofrerem dano ou presenciarem seus aliados ferindo outra criatura.',{recurso:'atuacaoCativante',...area('Sabedoria'),...marcas({confirmarCB:'As criaturas acompanharam a apresentação inteira'})}),
    mantoMajestade:poder(6,'Manto de Majestade','bonus','Conjure Comando sem espaço e ative uma forma feérica com concentração por 1 minuto. Um alvo já enfeitiçado por você falha na resistência.',{recurso:'mantoMajestade',...teste('Sabedoria'),magiaCB:'Command',...marcas({encantadoCB:'O alvo está enfeitiçado por mim'})}),
    comandoMajestade:poder(6,'Manto de Majestade · Comando','bonus','Enquanto mantém o manto, conjure Comando sem espaço. Um alvo já enfeitiçado por você falha.',{...condicao('mantoMajestade'),...teste('Sabedoria'),magiaCB:'Command',...marcas({encantadoCB:'O alvo está enfeitiçado por mim'})}),
    majestadeInquebravel:poder(14,'Majestade Inquebrável','bonus','Por 1 minuto, quando uma criatura tentar atacar você pela primeira vez em um turno, ela testa Carisma.',{recurso:'majestadeInquebravel'}),
    testarMajestade:poder(14,'Majestade · Ataque do Inimigo','livre','Em falha, a criatura não pode atacar você neste turno. Em sucesso, ela pode atacar, mas sofre desvantagem nas resistências contra suas magias no seu próximo turno.',{...condicao('majestadeInquebravel'),...teste('Carisma')})
  },
  'colegio-das-espadas':{
    treinoEspadas:passiva(3,'Proficiências Adicionais','Proficiência em armaduras médias e cimitarras. Uma arma simples ou marcial corpo a corpo com que tenha proficiência pode ser foco de Bardo.'),
    estiloEspadas:passiva(3,'Estilo de Combate','Escolha Duelo ou Combate com Duas Armas.'),
    floreioLamina:passiva(3,'Floreio de Lâmina','Atacar dá +3 m de caminhada neste turno. Uma vez por turno ao acertar nesta ação, gaste Inspiração em Floreio Defensivo, Cortante ou Móvel.'),
    seguirFloreio:poder(3,'Floreio Móvel · Aproximar','reacao','Após empurrar com Floreio Móvel, mova-se até seu deslocamento para um espaço desocupado a até 1,5 m do alvo.',condicao('floreioMovelCB')),
    ataqueEspadas:passiva(6,'Ataque Extra','Pode fazer dois ataques na ação Atacar.'),
    floreioMestre:passiva(14,'Floreio do Mestre','Pode usar 1d6 no floreio sem gastar Inspiração.')
  },
  'colegio-dos-sussurros':{
    laminasPsiquicas:passiva(3,'Lâminas Psíquicas','Uma vez por rodada no seu turno ao acertar com arma, gaste Inspiração para somar 2d6 psíquicos. Vira 3d6 no nível 5, 5d6 no 10 e 8d6 no 15.'),
    palavrasTerror:poder(3,'Palavras de Terror','livre','Após conversar a sós por pelo menos 1 minuto, o humanoide testa Sabedoria. Em falha, fica amedrontado por até 1 hora, até sofrer dano ou ver aliados sofrerem dano.',{recurso:'palavrasTerror',...teste('Sabedoria'),...marcas({confirmarCB:'Conversei a sós por pelo menos 1 minuto'})}),
    colherSombra:poder(6,'Manto dos Sussurros · Capturar Sombra','reacao','Quando um humanoide morrer a até 9 m de você, capture sua sombra até usá-la ou concluir um descanso longo.',{recurso:'colherSombra',...alvo,...marcas({confirmarCB:'Um humanoide morreu no alcance'})}),
    vestirSombra:poder(6,'Manto dos Sussurros · Adotar Disfarce','acao','Use a sombra capturada para imitar o humanoide por 1 hora. Você conhece suas informações comuns e tem +5 em Enganação para sustentar o disfarce.',condicao('colherSombra')),
    descartarSombra:poder(6,'Manto dos Sussurros · Encerrar','bonus','Encerre o disfarce.',condicao('vestirSombra')),
    segredosSombra:poder(14,'Segredos das Sombras','acao','Um alvo a até 9 m que ouça e compreenda você testa Carisma. Em falha, fica enfeitiçado por 8 horas ou até receber um ataque ou dano seu ou de seus aliados.',{recurso:'segredosSombra',...teste('Carisma')})
  },
  'college-of-creation':{
    particulaPotencial:passiva(3,'Partícula de Potencial','O dado de Inspiração repete a rolagem num teste de atributo, causa dano trovejante numa área pequena quando usado no ataque ou dá PV temporários quando usado numa resistência.'),
    atuacaoCriacao:poder(3,'Atuação da Criação','acao','Crie um objeto não mágico a até 3 m por proficiência horas. Até o 13º nível, valor máximo de 20 PO por nível de Bardo. Tamanho Médio, Grande a partir do nível 6 e Enorme no 14.',{recurso:'atuacaoCriacao',slotMinimoMP:2,...alvo,...entrada('Valor do objeto em PO'),...escolhas({pequeno:'Pequeno ou menor',medio:'Médio',grande:'Grande',enorme:'Enorme'})}),
    atuacaoAnimada:poder(6,'Atuação Animada','acao','Anime um objeto não mágico Grande ou menor a até 9 m por 1 hora, com 10 + 5 × nível de Bardo PV. Ele age imediatamente depois de você.',{recurso:'atuacaoAnimada',slotMinimoMP:3,...alvo}),
    ordenarAnimado:poder(6,'Atuação Animada · Comandar','bonus','Dê uma ordem ao item dançante. Também pode comandá-lo no mesmo bônus que concede Inspiração de Bardo.',condicao('atuacaoAnimada')),
    ataqueAnimado:poder(6,'Item Dançante · Pancada de Força','livre','No turno do item, após o comando, use seu bônus de ataque de magia. No acerto, causa 1d10 + proficiência de força.',{...condicao('atuacaoAnimada'),...alvo,ataqueMagico:true,defesaBr:true}),
    crescendoCriativo:passiva(14,'Crescendo Criativo','Crie até Carisma objetos (mínimo dois) de uma vez, sem limite de valor. Só um pode ter tamanho máximo. Os demais precisam ser Pequenos ou Menores.')
  },
  'college-of-eloquence':{
    linguaPrateada:passiva(3,'Língua de Prata','Em testes de Carisma (Persuasão ou Enganação), trate um d20 abaixo de 10 como 10.'),
    palavrasInquietantes:poder(3,'Palavras Inquietantes','bonus','Role Inspiração e subtraia o resultado da próxima resistência de uma criatura visível a até 18 m, antes de começar seu próximo turno.',{recurso:'inspiracaoBardo',...alvo}),
    inspiracaoInfalivel:passiva(6,'Inspiração Infalível','Se a jogada ainda falhar após somar o dado de Inspiração, a criatura conserva o dado.'),
    falaUniversal:poder(6,'Fala Universal','acao','Até Carisma criaturas escolhidas a 18 m compreendem você por 1 hora. Depois do uso gratuito, gaste um espaço para repetir.',{recurso:'falaUniversal',slotMinimoMP:1,linhasCB:'nomes'}),
    inspiracaoContagiante:poder(14,'Inspiração Contagiante','reacao','Quando uma criatura tiver sucesso usando sua Inspiração a até 18 m, inspire outra criatura que possa ouvi-lo, sem gastar Inspiração.',{recurso:'inspiracaoContagiante',...alvo,...marcas({confirmarCB:'A jogada anterior teve sucesso com minha Inspiração'})})
  },
  'colegio-dos-espiritos':{
    sussurrosGuia:passiva(3,'Sussurros Guias','Aprenda Orientação como truque de Bardo, com alcance de 18 m.'),
    focoEspiritual:passiva(3,'Foco Espiritual','Use um foco espiritual. A partir do nível 6, ao conjurar através dele, some 1d6 a uma rolagem de dano ou cura da magia.'),
    rolarConto:poder(3,'Contos do Além · Rolar','bonus','Gaste Inspiração e role na tabela. O conto permanece até ser contado ou até o descanso curto ou longo. No 14º nível, role duas vezes e escolha. Em resultados iguais, pode escolher qualquer conto disponível.',{recurso:'inspiracaoBardo'}),
    contarConto:poder(3,'Contos do Além · Contar','acao','Escolha um alvo a até 9 m. Aplique o conto armazenado, sem gastar outra Inspiração.',{...condicao('rolarConto'),alvoOpcional:true,tabelaCB:true,linhasCB:'area',...marcas({incluiEu:'Meu personagem é o alvo do conto'})}),
    vingarConto:poder(3,'Conto do Vingador · Retaliação','livre','Quando o alvo protegido for atingido por um ataque corpo a corpo, cause seu dado de Inspiração de força ao atacante.',{...condicao('contoVingador'),...alvo,defesaBr:true}),
    sessaoEspiritos:poder(6,'Sessão Espírita','livre','Faça um ritual de 1 hora no fim de um descanso. Aprenda uma magia de Adivinhação ou Necromancia até o próximo descanso longo. O círculo não pode exceder os participantes, limitados por proficiência, nem o que pode conjurar.',{recurso:'sessaoEspiritos',magiaEscolhidaCB:'sessao',...entrada('Participantes incluindo você')}),
    ligacaoMistica:passiva(14,'Ligação Mística','Role dois dados para o conto e escolha qual usar. Se forem iguais, pode escolher qualquer resultado que o dado comporta.')
  }
};

const inspiracaoBase={
  inspirarAliado:poder(1,'Inspiração de Bardo · Conceder','bonus','Dê um dado para outra criatura que possa ouvir você a até 18 m. Ela pode usá-lo em 10 minutos depois de rolar um ataque, teste ou resistência e antes de saber o resultado.',{recurso:'inspiracaoBardo',...alvo,...marcas({ordenarCB:'Também comandar meu item dançante, se animado'})}),
  rolarInspiracaoAliado:poder(1,'Inspiração de Bardo · Usar Dado','livre','Registre a jogada e aplique o dado. No Colégio da Bravura, o aliado também pode somar o dado ao dano de arma ou à CA usando a própria reação.',{alvosInspiradosCB:true,...entrada('Resultado original da jogada, dano ou CA'),compararCB:true,linhasCB:'area',...escolhas({ataque:'Ataque',teste:'Teste de atributo',resistencia:'Resistência',dano:'Dano de arma · Bravura',ca:'Defesa com a reação do aliado · Bravura'}),...marcas({criticoCB:'O ataque foi crítico'})})
};

export const ladosInspiracao = b=>b?.nivel>=15?12:b?.nivel>=10?10:b?.nivel>=5?8:6;
export const nomeConto = n=>['','Erudito Inteligente','Duelista Renomado','Amigos Amados','Fugitivo','Vingador','Viajante',
  'Embusteiro','Fantasma','Bruto','Dragão','Anjo','Dominador de Mentes'][n]||'';
export const testesConto = {7:'Sabedoria',9:'Força',10:'Destreza',12:'Inteligência'};
export const duracoesCB={
  conhecimentoEras:100,lerPensamentos:10,visoesPassado:100,bencaoTrapaceiro:600,duplicidadeClerigo:10,mantoTrapaceiro:2,
  coroaLuz:10,encantarNatureza:10,bencaoForja:null,olhosSepultura:2,caminhoSepultura:2,guardarAlmaTurno:1,
  ordemDemanda:2,iraOrdem:1,vinculoCoragem:100,dadoVinculoTurno:1,olhosNoite:600,bencaoVigilante:null,
  santuarioCrepusculo:10,passosNoite:10,bencaoSantuarioTurno:1,vozAutoridadeTurno:1,quebrarMagiaTurno:1,
  golpeDivinoCB:1,laminasPsiquicasTurno:1,floreioTurno:1,floreioCA:1,floreioMovelCB:1,encantadoGlamour:600,
  mantoMajestade:10,majestadeInquebravel:10,majestadePenalidade:2,colherSombra:null,vestirSombra:600,segredosSombra:4800,palavrasTerror:600,
  atuacaoCriacao:3600,atuacaoAnimada:600,ordenarAnimado:1,ataqueAnimadoTurno:1,palavrasInquietantes:1,falaUniversal:600,
  rolarConto:null,contoErudito:100,contoVingador:10,contoFantasma:2,contoViajante:null,sessaoEspiritos:null,contoDominador:2,
  abjuracaoArcana:10
};
export const focosCB=['duplicidadeClerigo','mantoMajestade','visoesPassado'];
export const prefixosCB = {inspiradoCB:100, lerPensamentosImuneCB:14400, santuarioUsadoCB:1, naturezaCB:10,
  ordemCB:2, majestadeUsadaCB:1, caminhoSepulturaCB:2};
export const rotulosEfeitosCB={
  ...Object.assign({},...Object.values(clerigos).concat(Object.values(bardos)).map(lista=>Object.fromEntries(
    Object.entries(lista).filter(([id])=>Object.hasOwn(duracoesCB,id)).map(([id,p])=>[id,p.nome])))),
  floreioCA:'Floreio Defensivo',iraOrdem:'Marca da Ira da Ordem',encantadoGlamour:'Atuação Cativante · Enfeitiçado',
  majestadePenalidade:'Majestade · Desvantagem nas próximas resistências',contoErudito:'Conto do Erudito',contoFantasma:'Conto do Fantasma',
  contoVingador:'Conto do Vingador',contoDominador:'Conto do Dominador de Mentes',contoViajante:'Conto do Viajante',
  inspiradoCB:'Inspiração de Bardo',caminhoSepulturaCB:'Caminho para a Sepultura',naturezaCB:'Encantado por Encantar Animais e Plantas',
  ordemCB:'Encantado por Exigência da Ordem'
};
export const marcaCB=(tipo,nome)=>tipo+':'+nome.toLocaleLowerCase('pt-BR');
export const efeitoCB=(id,alvo='',dado=0,rodadas=duracoesCB[id],lados=0)=>({id,alvo,dado,rodadas,lados});
const fim = id=>({id,encerrar:true});

export function habilidadesCB(classe,id,recursos){
  const lista=classe==='clerigo'?clerigos[id]:classe==='bardo'?bardos[id]:null;
  return lista?Object.values(lista).map(({nivel,nome,efeito})=>({nivel,nome,efeito})):recursos;
}

export function poderesCB(regras) {
  const c=regras.porClasse.clerigo, b=regras.porClasse.bardo;
  return Object.fromEntries([[c,clerigos[c?.subclasseId]],[b,{...inspiracaoBase,...bardos[b?.subclasseId]}]].flatMap(([origem,lista])=>
    Object.entries(lista||{}).filter(([,p])=>p.economia&&origem?.nivel>=p.nivel).map(([id,p])=>[id,{...p,origemCB:origem.id}])));
}

export function reservasCB(r,incluir){
  const c=r.porClasse.clerigo, b=r.porClasse.bardo;
  const sab=Math.max(1,r.mods.sab), car=Math.max(1,r.mods.car);
  if(b) incluir('inspiracaoBardo','Inspiração de Bardo',car,b.nivel>=5,ladosInspiracao(b));
  const porDominio={
    conhecimento:[['visoesPassado','Visões do Passado',17,1,true]], guerra:[['sacerdoteGuerra','Sacerdote da Guerra',1,sab]],
    luz:[['claraoClerigo','Clarão Protetor',1,sab]], tempestade:[['iraTempestade','Ira da Tempestade',1,sab]],
    'dominio-da-forja':[['bencaoForja','Bênção da Forja',1,1]],
    'dominio-da-sepultura':[['olhosSepultura','Olhos da Sepultura',1,sab],['sentinelaSepultura','Sentinela às Portas da Morte',6,sab]],
    'order-domain':[['incorporacaoLei','Encarnação da Lei',6,sab]], 'peace-domain':[['vinculoCoragem','Vínculo Encorajador',1,r.prof]],
    'twilight-domain':[['olhosNoite','Olhos da Noite',1,1],['passosNoite','Passos da Noite',6,r.prof]]
  };
  const porColegio={
    'colegio-do-glamour':[['atuacaoCativante','Atuação Cativante',3,1,true],['mantoMajestade','Manto de Majestade',6,1],['majestadeInquebravel','Majestade Inquebrável',14,1,true]],
    'colegio-dos-sussurros':[['palavrasTerror','Palavras de Terror',3,1,true],['colherSombra','Manto dos Sussurros',6,1,true],['segredosSombra','Segredos das Sombras',14,1]],
    'college-of-creation':[['atuacaoCriacao','Atuação da Criação',3,1],['atuacaoAnimada','Atuação Animada',6,1]],
    'college-of-eloquence':[['falaUniversal','Fala Universal',6,1],['inspiracaoContagiante','Inspiração Contagiante',14,car]],
    'colegio-dos-espiritos':[['sessaoEspiritos','Sessão Espírita',6,1]]
  };
  for(const [classe,tabela] of [[c,porDominio],[b,porColegio]]) for(const [id,nome,nivel,max,curto] of tabela[classe?.subclasseId]||[])
    if(classe.nivel>=nivel) incluir(id,nome,max,curto);
}

export const periciasConhecimento = ['Arcanismo','História','Natureza','Religião'];
const truquesDruidaAdicionais = new Set(['Control Flames','Create Bonfire','Frostbite','Gust','Infestation','Magic Stone',
  'Mold Earth','Primal Savagery','Shape Water','Thorn Whip','Thunderclap']);
export const truqueDeDruidaCB=m=>!m.nivel&&(m.classes.includes('druida')||truquesDruidaAdicionais.has(m.original));
const escolhasIds=(itens,n)=>Array.isArray(itens)?[...new Set(itens.filter(id=>typeof id==='string'&&/^[\w-]{1,75}$/.test(id)))].slice(0,n):[];
export function normalizarEscolhasCB(dados){
  return {truques:escolhasIds(dados?.truques,2),maestrias:escolhasIds(dados?.maestrias,4),segredos:escolhasIds(dados?.segredos,8),
    conhecimento: Array.isArray(dados?.conhecimento)?[...new Set(dados.conhecimento.filter(x=>periciasConhecimento.includes(x)))].slice(0,2):[],
    periciaNatureza:['Lidar com Animais','Natureza','Sobrevivência'].includes(dados?.periciaNatureza)?dados.periciaNatureza:'Natureza',
    estiloEspadas:dados?.estiloEspadas==='duasArmas'?'duasArmas':'duelo'};
}

export function magiasExtrasCB(classe,nivel,sub,ficha,catalogo,maxCirculo){
  const cfg=normalizarEscolhasCB(ficha.escolhasCB);
  let lista=[];
  const escolher=(lista,cond)=>lista.flatMap(id=>catalogo.find(m=>m.id===id&&cond(m))?.id||[]);
  if(classe==='clerigo'){
    const sozinho={luz:['Light'],'dominio-da-sepultura':['Spare the Dying']}[sub]||[];
    lista=catalogo.filter(m=>sozinho.includes(m.original)).map(m=>m.id);
    if(sub==='arcana-domain'){
      lista.push(...escolher(cfg.truques,m=>!m.nivel&&m.classes.includes('mago')));
      if(nivel>=17) for(let n=6;n<=9;n++){
        const id=escolher(cfg.maestrias,m=>m.nivel===n&&m.classes.includes('mago'))[0];
        if(id) lista.push(id);
      }
    }
    if(sub==='natureza'||sub==='dominio-da-morte')
      lista.push(...escolher(cfg.truques,m=>!m.nivel&&(sub==='natureza'?truqueDeDruidaCB(m):m.escola==='Necromancia')).slice(0,1));
  }
  if(classe==='bardo'){
    const max=2*[...(sub==='college-of-lore'?[6]:[]),10,14,18].filter(n=>nivel>=n).length;
    lista=escolher(cfg.segredos,m=>m.nivel<=maxCirculo).slice(0,max);
    const sessao=ficha.recursos?.subclasses?.efeitos.sessaoEspiritos?.alvo;
    if(sub==='colegio-dos-espiritos'&&nivel>=3){
      lista.push(...catalogo.filter(m=>m.original==='Guidance').map(m=>m.id));
      if(nivel>=6&&sessao) lista.push(...escolher([sessao],m=>m.nivel<=maxCirculo&&['Adivinhação','Necromancia'].includes(m.escola)));
    }
  }
  return lista;
}

export function golpeDivinoCB(c,tipo,opcao){
  if(!c||c.nivel<8) return '';
  return ({'life-domain':'radiante',enganacao:'de veneno',guerra:tipo,tempestade:'trovejante','dominio-da-forja':'de fogo',
    'dominio-da-morte':'necrótico','order-domain':'psíquico','twilight-domain':'radiante',
    natureza:['de frio','de fogo','elétrico'].includes(opcao)?opcao:'de frio'})[c.subclasseId]||'';
}
export const conjuracaoPotenteCB=c=>c?.nivel>=8&&['luz','conhecimento','peace-domain','arcana-domain','dominio-da-sepultura'].includes(c.subclasseId);
export const dominiosArmasMarciais = ['guerra','tempestade','dominio-da-morte','twilight-domain'];
export const colegiosAtaqueExtra = ['colegio-das-espadas','colegio-da-bravura'];
export const curaMagiaCB={
  'Cure Wounds':{dados:1,dado:8,adicional:1,atributo:true},'Healing Word':{dados:1,dado:4,adicional:1,atributo:true},
  'Mass Healing Word':{dados:1,dado:4,adicional:1,atributo:true,alvos:6},'Mass Cure Wounds':{dados:3,dado:8,adicional:1,atributo:true,alvos:6},
  'Heal':{fixo:70,porCirculo:10}, 'Mass Heal':{fixo:700,pool:true}, 'Regenerate':{dados:4,dado:8,fixo:15},
  'Prayer of Healing':{dados:2,dado:8,adicional:1,atributo:true,alvos:6},'Power Word Heal':{completa:true},
  'Healing Spirit':{dados:1,dado:6,adicional:1,efeito:true},'Aura of Vitality':{dados:2,dado:6,efeito:true}
};

const inteiro=(v,min,max,padrao=min)=>v!==''&&Number.isFinite(Number(v))?Math.max(min,Math.min(max,Math.trunc(Number(v)))):padrao;
const d=(lados,rng)=>1+Math.floor(lados*rng());
const dados=(q,lados,rng)=>Array.from({length:q},()=>d(lados,rng));
const soma=ns=>ns.reduce((s,n)=>s+n,0);
const linha=(nome,estado,detalhe='')=>({nome,valor:0,estado,detalhe});
const dano=(nome,tipo,bruto,defesa,detalhe='',estado='Dano')=>({...linha(nome,estado,detalhe),alvo:nome,valor:ajustarDefesa(Math.max(0,bruto),defesa),dano:true,tipo});
const sinal=n=>n>=0?'+'+n:String(n);
const vantagem=modo=>modo==='desvantagem'?'normal':'vantagem';
const desvantagem=modo=>modo==='vantagem'?'normal':'desvantagem';
const entradaAlvos=op=>(op.alvosHabilidade||[]).slice(0,30).map((a,i)=>({...a,nome:nomeAlvo(a.nome)||'Alvo '+(i+1)}));
const nomeados=op=>[...new Set(String(op.nomesCB||'').split(/[,\n]/).map(nomeAlvo).filter(Boolean))];
const marca=(tipo,nome,n=0,rodadas=prefixosCB[tipo])=>efeitoCB(marcaCB(tipo,nome),nome,n,rodadas);
function testeCB(atributo,op,cd,rng,forcado){
  const modo=op.modo;
  const ds=dados(['vantagem','desvantagem'].includes(modo)?2:1,20,rng);
  const natural=modo==='vantagem'?Math.max(...ds):Math.min(...ds);
  const mod=inteiro(op.mod,-30,40,0);
  const total=natural+mod;
  const passou=forcado===undefined?total>=cd:forcado;
  return {passou,total,natural,detalhe:forcado===undefined?atributo+' · d20 ['+ds.join(', ')+'] '+sinal(mod)+' = '+total+' · CD '+cd:
    (passou?'Sucesso':'Falha')+' automática · '+atributo};
}

export function avisoPoderCB(id,p,{turno,efeitos,ataques,acoes,usos}){
  if(p.alvosInspiradosCB&&!Object.keys(efeitos).some(k=>k.startsWith('inspiradoCB:')))
    return 'Conceda Inspiração de Bardo a outra criatura primeiro.';
  if(id==='sacerdoteGuerra'&&!acoes.some(a=>ataques.some(l=>a.linhas?.includes(l)&&typeof l.acerto==='boolean')&&a.totalAtaques))
    return 'Use a ação Atacar primeiro.';
  if(id==='magiaBatalha'&&!acoes.some(a=>a.origemConjuracao==='bardo'&&a.magiaNivel!==undefined)) return 'Conjure uma magia de Bardo com sua ação primeiro.';
  if(id==='toqueMorte'&&!ataques.some(l=>l.acerto&&(l.corpoACorpo||l.ataqueCorporal)))
    return 'Registre um acerto corpo a corpo ou use o Toque diretamente nas opções de ataque.';
  if(id==='vozAutoridade'&&(!usos.some(u=>u.gasto>0||u.gastoPacto>0)||efeitos.vozAutoridadeTurno))
    return 'Registre uma conjuração com espaço disponível para esta habilidade.';
  if(id==='quebrarMagia'&&(!usos.some(u=>u.aliadoCuradoCB>0)||efeitos.quebrarMagiaTurno))
    return 'Restaure PV de um aliado com uma magia de 1º círculo ou maior.';
  if(id==='guardarAlma'&&efeitos.guardarAlmaTurno) return 'A habilidade já foi usada neste turno.';
  if(id==='mestreNatureza'&&!Object.keys(efeitos).some(k=>k.startsWith('naturezaCB:'))) return 'É preciso haver uma besta ou planta enfeitiçada.';
  if(id==='ataqueAnimado'&&(!efeitos.ordenarAnimado||efeitos.ataqueAnimadoTurno)) return 'Comande o objeto e registre apenas uma pancada por turno.';
  if(id==='inspiracaoContagiante'&&!efeitos.inspiracaoSucessoCB&&!turno?.danos?.some(l=>l.inspiracaoSucessoCB))
    return 'Registre o sucesso da inspiração da criatura que inspira este uso.';
  if(id==='mantoMajestade'&&efeitos.mantoMajestade) return 'O manto já está ativo.';
  return '';
}

function inspirarCB(ctx){
  const {ficha,r,uso,alvo,efeitos,opcoes,poder}=ctx;
  if(alvoIgual(ficha.nome,alvo)) throw Error('Escolha outra criatura.');
  if(efeitos[marcaCB('inspiradoCB',alvo)]) throw Error('O alvo já tem um dado de Inspiração de Bardo.');
  const lados=ladosInspiracao(r.porClasse.bardo);
  const mudancas=[marca('inspiradoCB',alvo,lados)];
  if(opcoes.ordenarCB&&efeitos.atuacaoAnimada&&poder.economia==='bonus') mudancas.push(efeitoCB('ordenarAnimado'));
  return {...uso,efeitosDeClasse:mudancas,nota:alvo+' recebe 1d'+lados+' de Inspiração por até 10 minutos.'};
}

function resolverContoCB(ctx,numero){
  const {ficha,r,uso,alvo,opcoes,rng}=ctx;
  const b=r.porClasse.bardo, dB=ladosInspiracao(b), car=r.mods.car;
  const nome=opcoes.incluiEu?ficha.nome:alvo||ficha.nome;
  const mudancas=[fim('rolarConto')];
  const resultado={...uso,efeitosDeClasse:mudancas,nota:'Conto · '+nomeConto(numero)+' · '+nome+'.'};
  const rolagem=(q)=>dados(q,dB,rng);
  const alvos=entradaAlvos(opcoes);
  switch(numero){
    case 1:
      mudancas.push(efeitoCB('contoErudito',nome,0,100,Number(opcoes.incluiEu)));
      resultado.nota+=' Por 10 minutos, acrescente o dado de Inspiração nos testes de Inteligência, Sabedoria ou Carisma.';
      break;
    case 2:{
      const natural=d(20,rng), ca=inteiro(opcoes.ca,1,50,15);
      if(natural===20||natural!==1&&natural+b.acertoMagia>=ca){
        const ns=rolagem(natural===20?4:2);
        resultado.linhas=[dano(nome,'de força',soma(ns)+car,opcoes.defesaHabilidade,'Dano ['+ns.join(', ')+'] '+sinal(car),natural===20?'Crítico':'Acertou')];
      }else resultado.linhas=[linha(nome,'Errou','Ataque mágico · '+natural+' '+sinal(b.acertoMagia)+' contra CA '+ca)];
      break;
    }
    case 3:{
      const ns=rolagem(1), valor=soma(ns)+car;
      if(opcoes.incluiEu) resultado.pvTemp=Math.max(0,valor);
      resultado.linhas=[nome,...alvos.map(a=>a.nome).filter(a=>!alvoIgual(a,nome)).slice(0,1)].map(a=>linha(a,Math.max(0,valor)+' PV temporários','Dado '+ns[0]+' '+sinal(car)));
      break;
    }
    case 4:
      resultado.nota+=' O alvo e até '+Math.max(0,car)+' outras criaturas podem usar a própria reação para teleportar até 9 m.';
      break;
    case 5:
      mudancas.push(efeitoCB('contoVingador',nome));
      resultado.nota+=' Por 1 minuto, ataques corpo a corpo que o acertem provocam 1d'+dB+' de força.';
      break;
    case 6:{
      const temp=soma(rolagem(1))+b.nivel;
      if(opcoes.incluiEu){
        resultado.pvTemp=temp;
        resultado.pvContoCB=temp;
      }
      resultado.linhas=[linha(nome,temp+' PV temporários','Enquanto durar, +3 m de caminhada e +1 à CA.')];
      break;
    }
    case 8:
      mudancas.push(efeitoCB('contoFantasma',nome,0,2,Number(opcoes.incluiEu)));
      resultado.nota+=' O alvo fica invisível até o fim do próximo turno ou até acertar um ataque. Esse acerto soma 1d'+dB+' necrótico.';
      break;
    case 11:{
      const ns=rolagem(2), pv=Math.max(0,soma(ns)+car);
      if(opcoes.incluiEu) resultado.cura=pv;
      resultado.linhas=[linha(nome,pv+' PV de cura','Dados ['+ns.join(', ')+'] '+sinal(car)+' · Encerre uma condição elegível.')];
      break;
    }
    default:{
      const tipo={7:'psíquico',9:'trovejante',10:'de fogo',12:'psíquico'}[numero];
      const ns=rolagem({7:2,9:3,10:4,12:3}[numero]), bruto=soma(ns);
      const lista=[9,10].includes(numero)&&alvos.length?alvos:[{nome,mod:opcoes.testeMod,modo:opcoes.modoTesteHabilidade,defesa:opcoes.defesaHabilidade}];
      resultado.linhas=lista.map(a=>{
        const t=testeCB(testesConto[numero],a,b.cd,rng);
        if(!t.passou&&numero===12) mudancas.push(efeitoCB('contoDominador',a.nome));
        return dano(a.nome,tipo,t.passou?(numero===10?Math.floor(bruto/2):0):bruto,a.defesa,
          t.detalhe+' · ['+ns.join(', ')+']',t.passou?'Resistiu':{7:'Incapacitado',9:'Caído',10:'Falhou',12:'Atordoado'}[numero]);
      });
    }
  }
  return resultado;
}

export function resolverPoderCB(ctx){
  const {id,poder:p,opcoes:op,ficha,r:r,turno,uso,efeitos,recursos,alvo,rng,ataque,ataqueAliado,magia,usos,canalDisponivel}=ctx;
  const c=r.porClasse.clerigo, b=r.porClasse.bardo, conjurador=r.porClasse[p.origemCB];
  const sab=r.mods.sab, car=r.mods.car, mod=conjurador.atributoMagia;
  const valor=inteiro(op.valorHabilidade,-20,9999,0), cd=inteiro(op.ca,1,50,15), escolha=op.escolhaBr;
  const nome=alvo||nomeAlvo(op.nomeAlvo)||ficha.nome;
  const set=(e=id,a=alvo,v=0,rodadas,lados=0)=>({...uso,efeitosDeClasse:[efeitoCB(e,a,v,rodadas,lados)]});
  if(p.marcasBr?.confirmarCB&&!op.confirmarCB) throw Error('Confirme o gatilho da habilidade.');
  if(p.escolhas&&!Object.hasOwn(p.escolhas,escolha)) throw Error('Escolha uma opção.');
  if(p.arma) return {...uso,linhas:[ataque()]};
  switch(id){
    case 'seguirFloreio':return {...uso,efeitosDeClasse:[fim('floreioMovelCB')]};
    case 'preservarVida':{
      const entradas=entradaAlvos(op).filter(a=>a.incluiEu||a.nome);
      const limite=5*c.nivel;
      const eu=entradas.filter(a=>a.incluiEu);
      if(eu.length>1) throw Error('Informe seu personagem em apenas uma linha.');
      const resultados=entradas.map(a=>{
        const pvMax=a.incluiEu?ficha.pvMax:inteiro(a.pvMax,1,9999,1);
        const pv=a.incluiEu?ficha.pv:inteiro(a.pv,0,pvMax,0);
        const pedido=inteiro(a.pedido,0,limite,0);
        if(pedido>Math.max(0,Math.floor(pvMax/2)-pv)||a.naoElegivel&&pedido)
          throw Error('A cura de '+(a.incluiEu?ficha.nome:a.nome)+' deve respeitar a metade dos PV máximos e a elegibilidade.');
        return {nome:a.incluiEu?ficha.nome:a.nome,pedido,eu:a.incluiEu};
      });
      if(!resultados.length||soma(resultados.map(a=>a.pedido))>limite) throw Error('Distribua até '+limite+' PV de cura.');
      return {...uso,curaExtra:resultados.find(a=>a.eu)?.pedido||0,
        linhas:resultados.map(a=>linha(a.nome,a.pedido+' PV de cura','Preservar a Vida'))};
    }
    case 'balsamoPaz':{
      const nomes=nomeados(op).filter(n=>!alvoIgual(n,ficha.nome));
      if(!nomes.length) throw Error('Informe as outras criaturas elegíveis.');
      const linhas=nomes.map(n=>{
        const ns=dados(2,6,rng);
        return linha(n,Math.max(1,soma(ns)+sab)+' PV de cura','2d6 ['+ns.join(', ')+'] '+sinal(sab)+' de Sabedoria');
      });
      return {...uso,linhas};
    }
    case 'conhecimentoEras':return set(id,escolha);
    case 'visoesPassado':return {...set(id,alvo||escolha,0,Math.max(1,sab)*10),focoCB:true};
    case 'sugestaoSaber':return magia('Suggestion',{efeitosDeClasse:[fim('lerPensamentos')],forcado:false,alvo:efeitos.lerPensamentos.alvo});
    case 'bencaoTrapaceiro':
      if(alvoIgual(alvo,ficha.nome)) throw Error('Escolha outra criatura.');
      return set();
    case 'duplicidadeClerigo':return {...set(id,'',c.nivel>=17?inteiro(op.quantidadeCB,1,4,4):1),focoCB:true,
      nota:c.nivel>=17?'Duplicidade Aprimorada · Cria até 4 duplicatas.':'Invocar Duplicidade · Cria uma duplicata.'};
    case 'moverDuplicidade':case 'mestreNatureza':return uso;
    case 'golpeGuiadoClerigo':case 'bencaoDeusGuerra':
      return {...uso,linhas:[linha(nome,valor+10>=cd?'Acerto':'Erro','Total '+valor+' + 10 = '+(valor+10)+' contra CA '+cd)]};
    case 'claraoProtetor':{
      if(op.imuneCB) throw Error('O atacante é imune ao Clarão Protetor.');
      if(op.aliadoCB&&c.nivel<6) throw Error('Clarão Protetor só protege aliados a partir do 6º nível.');
      const t=testeCB('Ataque sob Clarão Protetor',{mod:valor,modo:desvantagem(op.modoTesteHabilidade)},cd,rng);
      return {...uso,linhas:[linha(nome,t.natural===20?'Crítico':t.natural!==1&&t.passou?'Acertou':'Errou',t.detalhe)]};
    }
    case 'coroaLuz':return efeitos.coroaLuz?{...uso,efeitosDeClasse:[fim('coroaLuz')],nota:'Coroa de Luz apagada.'}:set();
    case 'amortecerElementos':{
      const reduzido=Math.floor(Math.max(0,valor)/2);
      return {...uso,danoRecebido:op.incluiEu?reduzido:0,nota:nome+' sofre '+reduzido+' '+escolha+' de '+valor+' inicial.'};
    }
    case 'iraDestrutiva':{
      const qtd=inteiro(op.quantidadeCB,1,50,1), lados=inteiro(op.ladosCB,4,20,8);
      return {...uso,linhas:[dano(nome,escolha,qtd*lados,op.defesaHabilidade,'Ira Destrutiva · '+qtd+'d'+lados+' maximizados')]};
    }
    case 'bencaoForja':
      if(escolha==='arma'&&(ficha.bonusArma||r.arma.desarmado)||
        escolha==='armadura'&&(!r.defesa.usaArmadura||r.defesa.armadura?.protecao.bonus))
        throw Error('Equipe uma arma comum ou uma armadura comum para a bênção.');
      return set(id,escolha==='arma'?'arma:'+chaveArma(ficha):r.defesa.alvoBencao);
    case 'bencaoArtesao':
      if(valor<1||valor>100) throw Error('Informe um valor de 1 a 100 peças de ouro.');
      return {...uso,nota:'Bênção do Artesão · '+nome+' criado com '+valor+' PO em metal.'};
    case 'estabilizarSepultura':return magia('Spare the Dying',{alvo:nome});
    case 'caminhoSepultura':
      return {...uso,efeitosDeClasse:[marca('caminhoSepulturaCB',alvo)],nota:alvo+' · Vulnerável ao dano do próximo ataque que acertar.'};
    case 'sentinelaSepultura':
      return {...uso,danoRecebido:op.incluiEu?valor:0,nota:nome+' · Crítico cancelado. O acerto normal causa '+valor+' de dano.'};
    case 'guardarAlma':
      if(valor<1) throw Error('Informe pelo menos um Dado de Vida.');
      return {...set('guardarAlmaTurno',nome),curaExtra:op.incluiEu?valor:0,linhas:[linha(nome,valor+' PV de cura','Guardião das Almas')]};
    case 'vozAutoridade':return {...set('vozAutoridadeTurno',nome),linhas:[ataqueAliado()]};
    case 'iraOrdem':{
      const ns=dados(op.criticoCB?4:2,8,rng);
      return {...uso,efeitosDeClasse:[fim('iraOrdem')],linhas:[dano(nome,'psíquico',soma(ns),op.defesaHabilidade,'Ira da Ordem · ['+ns.join(', ')+']')]};
    }
    case 'vinculoCoragem':{
      const nomes=nomeados(op).filter(n=>!alvoIgual(n,ficha.nome)), total=nomes.length+Number(!!op.incluiEu);
      if(!total||total>r.prof) throw Error('Escolha de 1 a '+r.prof+' criaturas vinculadas.');
      return {...set(id,nomes.join(', '),total,100,Number(!!op.incluiEu)),
        nota:'Vínculo Encorajador · '+total+' criatura(s) vinculadas. Marque a proximidade nas jogadas elegíveis.'};
    }
    case 'vinculoProtetor':{
      if(!efeitos.vinculoCoragem.lados) throw Error('Seu personagem precisa estar no vínculo.');
      const final=c.nivel>=17?Math.floor(valor/2):valor;
      return {...uso,danoRecebido:final,nota:'Vínculo Protetor · Seu personagem sofre '+final+' de dano no lugar de '+nome+'.'};
    }
    case 'olhosNoite':case 'falaUniversal':{
      const max=Math.max(1,mod), nomes=nomeados(op);
      if(!nomes.length||nomes.length>max) throw Error('Escolha de 1 a '+max+' criaturas.');
      return {...set(id,nomes.join(', '),nomes.length),linhas:nomes.map(n=>linha(n,id==='olhosNoite'?'Visão no escuro de 90 m':'Entende sua fala','Duração de 1 hora'))};
    }
    case 'bencaoVigilante':return set(id,op.incluiEu?ficha.nome:nome,0,null,Number(!!op.incluiEu));
    case 'bencaoSantuario':{
      const alvoAtual=op.incluiEu?ficha.nome:nome;
      const chave=marcaCB('santuarioUsadoCB',alvoAtual);
      if(efeitos[chave]) throw Error('A criatura já recebeu o benefício neste turno.');
      const pv=escolha==='pv'?d(6,rng)+c.nivel:0;
      return {...uso,efeitosDeClasse:[marca('santuarioUsadoCB',alvoAtual)],pvTemp:op.incluiEu?pv:0,
        linhas:[linha(alvoAtual,pv?pv+' PV temporários':p.escolhas[escolha],'Santuário do Crepúsculo')]};
    }
    case 'quebrarMagia':{
      const cura=usos.find(u=>u.aliadoCuradoCB>0&&u.circuloMF>=valor&&
        (!u.aliadosCuradosCB?.length||u.aliadosCuradosCB.some(x=>alvoIgual(x,alvo))));
      if(!cura||valor<1) throw Error('Escolha um aliado curado e uma magia de círculo até o espaço gasto.');
      return {...set('quebrarMagiaTurno'),linhas:[linha(nome,'Magia de '+valor+'º círculo encerrada','Romper Magia')]};
    }
    case 'toqueMorte':
      if(!ctx.ataques.some(l=>l.acerto&&(l.corpoACorpo||l.ataqueCorporal)&&alvoIgual(l.alvo||l.nome,alvo)&&!l.toqueMorteCB))
        throw Error('Registre o acerto corpo a corpo nesse alvo.');
      if(turno?.danos?.some(l=>l.origemPoder===id&&alvoIgual(l.alvo,alvo))) throw Error('Este acerto já recebeu Toque da Morte.');
      return {...uso,linhas:[dano(nome,'necrótico',5+2*c.nivel,c.nivel>=6&&op.defesaHabilidade==='resistente'?'normal':op.defesaHabilidade,'Canalizar Divindade')]};
    case 'inspirarAliado':case 'inspiracaoContagiante':return inspirarCB(ctx);
    case 'rolarInspiracaoAliado':{
      const chave=marcaCB('inspiradoCB',alvo), e=efeitos[chave], lados=e?.dado;
      if(!lados) throw Error('Este aliado não tem um dado disponível.');
      const bravura=b.subclasseId==='colegio-da-bravura', criacao=b.subclasseId==='college-of-creation';
      if(['ca','dano'].includes(escolha)&&!bravura) throw Error('A opção exige Inspiração de Combate.');
      const ns=dados(escolha==='teste'&&criacao||escolha==='dano'&&op.criticoCB?2:1,lados,rng);
      const dado=escolha==='teste'&&criacao?Math.max(...ns):soma(ns);
      const total=valor+dado, passou=escolha==='ca'?valor<cd&&total>cd:escolha==='dano'||total>=cd;
      const guarda=b.subclasseId==='college-of-eloquence'&&b.nivel>=6&&!passou;
      const resultado={...uso,efeitosDeClasse:guarda?[]:[fim(chave)],inspiracaoSucessoCB:passou,
        linhas:[linha(alvo,escolha==='dano'?total+' de dano':escolha==='ca'?'CA '+total+' · '+(passou?'Atacante errou':'Atacante acertou'):passou?'Sucesso':'Falha',
          valor+' + '+dado+' ['+ns.join(', ')+'] = '+total+(guarda?' · Inspiração Infalível conservou o dado.':''))]};
      if(criacao&&escolha==='resistencia') resultado.linhas.push(linha(alvo,Math.max(1,dado+car)+' PV temporários','Partícula de Potencial'));
      if(criacao&&escolha==='ataque') for(const a of entradaAlvos(op)){
        const t=testeCB('Constituição',a,b.cd,rng);
        resultado.linhas.push(dano(a.nome,'trovejante',t.passou?0:dado,a.defesa,'Partícula de Potencial · '+t.detalhe,t.passou?'Resistiu':'Falhou'));
      }
      return resultado;
    }
    case 'palavrasCortantes':{
      if(op.imuneCB) throw Error('O alvo precisa ouvir e ser suscetível a encanto.');
      const ns=d(ladosInspiracao(b),rng), final=Math.max(escolha==='dano'?0:-100,valor-ns);
      return {...uso,danoRecebido:escolha==='dano'&&op.incluiEu?final:0,
        linhas:[linha(nome,escolha==='dano'?final+' de dano':final>=cd?'Sucesso':'Falha',valor+' − '+ns+' = '+final)]};
    }
    case 'mantoInspiracao':{
      const alvos=nomeados(op).filter(n=>!alvoIgual(n,ficha.nome));
      if(op.incluiEu) alvos.push(ficha.nome);
      if(!alvos.length||alvos.length>Math.max(1,car)) throw Error('Informe até '+Math.max(1,car)+' criaturas.');
      const temp=b.nivel>=15?14:b.nivel>=10?11:b.nivel>=5?8:5;
      return {...uso,pvTemp:op.incluiEu?temp:0,linhas:alvos.map(a=>linha(a,temp+' PV temporários','Pode se mover usando sua reação sem provocar ataques de oportunidade.'))};
    }
    case 'mantoMajestade':case 'comandoMajestade':
      return magia('Command',{alvo:nome,forcado:op.encantadoCB||alvoIgual(efeitos.encantadoGlamour?.alvo,nome)?false:undefined,
        ...(id==='mantoMajestade'?{focoCB:true,efeitosDeClasse:[efeitoCB('mantoMajestade')]}:{})});
    case 'colherSombra':return set();
    case 'vestirSombra':return {...uso,efeitosDeClasse:[fim('colherSombra'),efeitoCB(id,efeitos.colherSombra.alvo)]};
    case 'descartarSombra':return {...uso,efeitosDeClasse:[fim('vestirSombra')]};
    case 'atuacaoCriacao':{
      const nomes=[alvo,...nomeados(op)].filter(Boolean), limite=b.nivel>=14?Math.max(2,car):1;
      if(nomes.length>limite||b.nivel<14&&valor>b.nivel*20||b.nivel<6&&['grande','enorme'].includes(escolha)||b.nivel<14&&escolha==='enorme')
        throw Error('Confira o valor, tamanho e limite de objetos do seu nível.');
      return {...set(id,nomes.join(', '),nomes.length,r.prof*600),nota:'Atuação da Criação · '+nomes.join(', ')+' por '+r.prof+' hora(s).'};
    }
    case 'atuacaoAnimada':return {...set(id,alvo,10+5*b.nivel),nota:alvo+' · '+(10+5*b.nivel)+' PV, CA 16, deslocamento e voo de 9 m.'};
    case 'ataqueAnimado':{
      const t=testeCB('Ataque do item',{modo:op.modo,mod:b.acertoMagia},cd,rng);
      const acerto=t.natural===20||t.natural!==1&&t.passou;
      const ns=acerto?dados(t.natural===20?2:1,10,rng):[];
      return {...set('ataqueAnimadoTurno'),linhas:[dano(nome,'de força',acerto?soma(ns)+r.prof:0,op.defesaHabilidade,t.detalhe+
        (ns.length?' · ['+ns.join(', ')+'] + '+r.prof:''),acerto?t.natural===20?'Crítico':'Acertou':'Errou')]};
    }
    case 'palavrasInquietantes':{
      const v=d(ladosInspiracao(b),rng);
      return {...set(id,alvo,v),nota:alvo+' · −'+v+' na próxima resistência.'};
    }
    case 'rolarConto':{
      const lados=ladosInspiracao(b), a=d(lados,rng), z=b.nivel>=14?d(lados,rng):0;
      return {...set(id,'',a,null,z),nota:'Contos do Além · '+[a,z].filter(Boolean).map(n=>n+' · '+nomeConto(n)).join(' | ')+
        (a===z?' · Pode escolher qualquer resultado disponível.':'')};
    }
    case 'contarConto':{
      const e=efeitos.rolarConto;
      const n=inteiro(op.contoCB,1,ladosInspiracao(b),e.dado);
      if(!nomeConto(n)||n!==e.dado&&n!==e.lados&&e.dado!==e.lados) throw Error('Escolha um conto entre os resultados disponíveis.');
      return resolverContoCB(ctx,n);
    }
    case 'vingarConto':{
      const v=d(ladosInspiracao(b),rng);
      return {...uso,linhas:[dano(alvo,'de força',v,op.defesaHabilidade,'Retaliação do conto em '+efeitos.contoVingador.alvo)]};
    }
    case 'sessaoEspiritos':{
      const referencia=ctx.catalogo.find(m=>m.id===op.magiaSubclasseCB);
      if(valor<1||valor>r.prof||!referencia||referencia.nivel>Math.min(valor,b.maxCirculo)||
        !['Adivinhação','Necromancia'].includes(referencia.escola))
        throw Error('Escolha Adivinhação ou Necromancia em círculo disponível e participantes até sua proficiência.');
      return {...set(id,referencia.id),nota:referencia.nome+' conta como magia de Bardo até o descanso longo.'};
    }
  }
  if(p.teste){
    const max=id==='atuacaoCativante'?Math.max(1,car):30;
    const lista=(p.areaCB?entradaAlvos(op):[{nome,mod:op.testeMod,modo:op.modoTesteHabilidade,defesa:op.defesaHabilidade}]).slice(0,max);
    if(!lista.length) throw Error('Informe pelo menos um alvo da habilidade.');
    const mudancas=[];
    const maximiza=id==='iraTempestade'&&op.iraDestrutivaCB&&c.nivel>=2&&canalDisponivel>0;
    let nd=0;
    if(id==='abjuracaoArcana') nd=c.nivel>=17?4:c.nivel>=14?3:c.nivel>=11?2:c.nivel>=8?1:c.nivel>=5?.5:0;
    const ns=id==='radianciaAurora'?dados(2,10,rng):id==='iraTempestade'?maximiza?[8,8]:dados(2,8,rng):[];
    const linhas=lista.map(a=>{
      if(id==='lerPensamentos'&&efeitos[marcaCB('lerPensamentosImuneCB',a.nome)]) throw Error('O alvo já resistiu após seu último descanso longo.');
      if(id==='testarMajestade'&&efeitos[marcaCB('majestadeUsadaCB',a.nome)]) throw Error('O alvo já testou a Majestade neste turno.');
      const t=testeCB(p.teste,a,conjurador.cd,rng);
      if(ns.length){
        const total=soma(ns)+(id==='radianciaAurora'?c.nivel:0);
        return dano(a.nome,id==='radianciaAurora'?'radiante':escolha,t.passou?Math.floor(total/2):total,a.defesa,
          t.detalhe+' · ['+ns.join(', ')+']'+(maximiza?' · Ira Destrutiva':''),t.passou?'Resistiu · metade do dano':'Falhou');
      }
      let estado=t.passou?'Resistiu':'Falhou na resistência';
      if(!t.passou){
        if(id==='lerPensamentos'){mudancas.push(efeitoCB(id,a.nome));estado='Pensamentos superficiais acessíveis';}
        if(id==='encantarNatureza'){mudancas.push(marca('naturezaCB',a.nome),efeitoCB(id));estado='Enfeitiçado';}
        if(id==='ordemDemanda'){mudancas.push(marca('ordemCB',a.nome));estado='Enfeitiçado · Pode obrigá-lo a soltar objetos';}
        if(id==='abjuracaoArcana'){
          const banido=c.nivel>=5&&op.extraplanarCB&&Number(op.ndAlvo)<=nd;
          mudancas.push(efeitoCB(id,a.nome,Number(banido)));
          estado=banido?'Banido por 1 minuto':'Expulso por 1 minuto ou até sofrer dano';
        }
        if(id==='atuacaoCativante'||id==='segredosSombra'||id==='palavrasTerror'){
          mudancas.push(efeitoCB(id==='atuacaoCativante'?'encantadoGlamour':id,a.nome));
          estado=id==='palavrasTerror'?'Amedrontado':'Enfeitiçado';
        }
      } else if(id==='lerPensamentos') mudancas.push(marca('lerPensamentosImuneCB',a.nome));
      if(id==='testarMajestade'){
        mudancas.push(marca('majestadeUsadaCB',a.nome));
        if(t.passou) mudancas.push(efeitoCB('majestadePenalidade',a.nome));
        estado=t.passou?'Pode atacar · Desvantagem contra suas magias no próximo turno':'Escolhe outro alvo ou perde o ataque';
      }
      return {...linha(a.nome,estado,t.detalhe),resistiu:t.passou,resistenciaProvocada:true};
    });
    return {...uso,...(maximiza?{canal:1}:{}),linhas,efeitosDeClasse:mudancas};
  }
  return set();
}

const resistenciasCB={
  Command:['sab',1,true,'Segue o comando no próximo turno'], Bane:['car',3,true,'Subtrai 1d4 de ataques e resistências'],
  'Hold Person':['sab',1,true,'Paralisado · Repete ao fim do turno'], 'Hold Monster':['sab',1,true,'Paralisado · Repete ao fim do turno'],
  'Charm Person':['sab',1,true,'Enfeitiçado'], 'Charm Monster':['sab',1,true,'Enfeitiçado'],
  'Blindness/Deafness':['con',1,true,'Cego ou surdo · Repete ao fim do turno'], 'Cause Fear':['sab',1,true,'Amedrontado · Repete ao fim do turno'],
  Suggestion:['sab',1,false,'Segue a sugestão enquanto durar'], 'Mass Suggestion':['sab',12,false,'Segue a sugestão enquanto durar'],
  'Dominate Person':['sab',1,false,'Enfeitiçado e sob controle'], 'Dominate Beast':['sab',1,false,'Enfeitiçado e sob controle'],
  'Faerie Fire':['des',0,false,'Destacado · Ataques que o veem têm vantagem'], Slow:['sab',6,false,'Lento · Repete ao fim do turno'],
  'Zone of Truth':['car',0,false,'Não pode mentir deliberadamente'], 'Animal Friendship':['sab',1,true,'Enfeitiçado'],
  Polymorph:['sab',1,false,'Transformado'], 'Modify Memory':['sab',1,false,'Enfeitiçado e incapacitado']
};
export function perfilResistenciaCB(magia){
  const info=resistenciasCB[magia?.original];
  if(!info) return null;
  const [teste,maximo,maximoPorCirculo,falhaCB]=info;
  return {teste,maximo,maximoPorCirculo,falhaCB,area:!maximo,dados:[0,1],tipo:'psíquico',somenteTeste:true};
}
