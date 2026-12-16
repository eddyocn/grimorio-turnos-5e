const lista = (...circulos) => Object.fromEntries(circulos.map((nomes,i) => [3+2*i,nomes.split('|')]));
const poder = (nome, economia, efeito, regras = {}) => ({nome,economia,efeito,...regras});
const passiva = (nivel, nome, efeito) => ({nivel,nome,efeito,tipo:'Passiva'});

export const juramentosAdicionais = {
  ancioes:{
    magias:lista('Ensnaring Strike|Speak with Animals','Moonbeam|Misty Step','Plant Growth|Protection from Energy',
      'Ice Storm|Stoneskin','Commune with Nature|Tree Stride'),
    canal:{
      iraNatureza:poder('Ira da Natureza','acao','Uma criatura visível a até 3 m escolhe Força ou Destreza. Se falhar, fica impedida e repete o teste ao fim dos próprios turnos.',
        {teste:'Força ou Destreza',falha:'Impedido',maximo:1}),
      expulsarInfieis:poder('Expulsar os Infiéis','acao','Afeta feéricos e ínferos a até 9 m que possam ouvir você. Dura até 1 minuto ou até o alvo sofrer dano.',
        {teste:'Sabedoria',falha:'Expulso'})
    },
    outros:{
      campeaoAnciao:poder('Campeão Ancião','acao','Durante 1 minuto, recupere 10 PV no início de cada turno, conjure magias de paladino de uma ação como ação bônus e imponha desvantagem a inimigos a até 3 m nas resistências contra essas magias e Canalizar Divindade.',
        {nivel:20,rodadas:10,recurso:'campeaoAnciao'})
    },
    habilidades:[
      passiva(7,'Aura de Proteção contra Magias','Você e aliados a até 3 m têm resistência ao dano de magias. Alcance de 9 m no nível 18.'),
      passiva(15,'Sentinela Imortal','Uma vez por descanso longo, pode cair para 1 PV em vez de 0 se o dano não matar instantaneamente.')
    ]
  },
  vinganca:{
    magias:lista('Bane|Hunter’s Mark','Hold Person|Misty Step','Haste|Protection from Energy','Banishment|Dimension Door','Hold Monster|Scrying'),
    canal:{
      abjurarInimigo:poder('Abjurar Inimigo','acao','Uma criatura visível a até 18 m. Ínferos e mortos-vivos têm desvantagem. Até sofrer dano ou completar 1 minuto, quem falhar e puder ficar amedrontado tem deslocamento 0, e quem passar tem deslocamento pela metade.',
        {teste:'Sabedoria',falha:'Amedrontado · deslocamento 0',sucesso:'Deslocamento pela metade',maximo:1,infernal:true}),
      votoInimizade:poder('Voto de Inimizade','bonus','Escolha uma criatura visível a até 3 m. Você tem vantagem nos ataques contra ela por 1 minuto, até ela cair a 0 PV ou ficar inconsciente.',
        {alvo:true,rodadas:10})
    },
    outros:{
      anjoVingador:poder('Anjo Vingador','acao','Durante 1 hora, ganhe voo de 18 m e uma aura de 9 m. Na primeira entrada ou no primeiro início de turno de um inimigo na aura durante a batalha, ele testa Sabedoria.',
        {nivel:20,rodadas:600,recurso:'anjoVingador'}),
      medoAnjo:poder('Anjo Vingador · Aura de Ameaça','livre','Um inimigo que entrou na aura ou começou o turno nela pela primeira vez na batalha testa Sabedoria.',
        {nivel:20,teste:'Sabedoria',falha:'Amedrontado por 1 minuto ou até sofrer dano. Ataques contra o alvo têm vantagem.',maximo:1,alvo:true,exige:'anjoVingador'})
    },
    habilidades:[
      passiva(7,'Vingador Implacável','Ao acertar um ataque de oportunidade, pode mover até metade do deslocamento sem provocar ataques de oportunidade.'),
      passiva(15,'Alma de Vingança','Quando o alvo do Voto faz um ataque, pode usar sua reação para atacá-lo com arma corpo a corpo, se estiver ao alcance.')
    ]
  },
  'juramento-da-conquista':{
    magias:lista('Armor of Agathys|Command','Hold Person|Spiritual Weapon','Bestow Curse|Fear',
      'Dominate Beast|Stoneskin','Cloudkill|Dominate Person'),
    canal:{
      presencaConquistadora:poder('Presença Conquistadora','acao','Criaturas à escolha a até 9 m que vejam você podem ficar amedrontadas por até 1 minuto. Repetem a resistência ao fim dos próprios turnos.',
        {teste:'Sabedoria',falha:'Amedrontado'}),
      ataqueGuiado:poder('Ataque Guiado','ataque','Some +10 à jogada de ataque depois de ver o d20 e antes de saber o resultado.')
    },
    outros:{
      auraConquista:poder('Aura de Conquista','livre','Um alvo amedrontado por você que começa o turno na aura sofre dano psíquico igual à metade do seu nível de paladino. Na aura, seu deslocamento é 0.',
        {nivel:7,alvo:true,eventos:'Aura de Conquista'}),
      conquistadorInvencivel:poder('Conquistador Invencível','acao','Por 1 minuto, recebe resistência a todo dano, um ataque adicional na ação Atacar e crítico com 19–20 em ataques com arma corpo a corpo.',
        {nivel:20,rodadas:10,recurso:'conquistador'})
    },
    habilidades:[
      passiva(7,'Aura de Conquista','Alcance de 3 m, ou 9 m a partir do nível 18. Use o painel para registrar o dano de começo de turno do alvo.'),
      passiva(15,'Repreensão Desdenhosa','Uma criatura que o acerta com um ataque sofre seu modificador de Carisma em dano psíquico, mínimo 1, se você estiver consciente.')
    ]
  },
  'juramento-da-redencao':{
    magias:lista('Sanctuary|Sleep','Calm Emotions|Hold Person','Counterspell|Hypnotic Pattern',
      'Resilient Sphere|Stoneskin','Hold Monster|Wall of Force'),
    canal:{
      emissarioPaz:poder('Emissário da Paz','bonus','Receba +5 nos testes de Carisma (Persuasão) durante 10 minutos.',{rodadas:100}),
      repreenderViolento:poder('Repreender o Violento','reacao','Uma criatura visível a até 9 m acabou de ferir outra criatura com um ataque. Ela sofre em dano radiante o dano que causou, ou metade se passar em Sabedoria.',
        {alvo:true,entrada:'Dano que o agressor causou',teste:'Sabedoria',maximo:1})
    },
    outros:{
      auraGuardiao:poder('Aura do Guardião','reacao','Quando um aliado estiver prestes a sofrer dano na aura, receba esse dano no lugar dele. O dano transferido não pode ser reduzido. Alcance de 3 m, ou 9 m a partir do nível 18.',
        {nivel:7,entrada:'Dano transferido'})
    },
    habilidades:[
      passiva(15,'Espírito Protetor','Se terminar o turno em combate abaixo da metade dos PV e consciente, recupera 1d6 + metade do nível de paladino.'),
      passiva(20,'Emissário da Redenção','Tem resistência ao dano de outras criaturas e devolve metade do dano recebido como radiante. Perde esses benefícios contra cada criatura que agride, até o próximo descanso longo.')
    ]
  },
  'oath-of-the-crown':{
    magias:lista('Command|Compelled Duel','Warding Bond|Zone of Truth','Aura of Vitality|Spirit Guardians',
      'Banishment|Guardian of Faith','Circle of Power|Geas'),
    canal:{
      desafioCampeao:poder('Desafio do Campeão','bonus','Escolha criaturas visíveis a até 9 m. Quem falhar não pode voluntariamente se afastar além desse raio.',
        {teste:'Sabedoria',falha:'Vinculado ao raio de 9 m'}),
      virarMare:poder('Virar a Maré','bonus','Criaturas à sua escolha a até 9 m que o ouçam e estejam com metade dos PV máximos ou menos recuperam 1d6 + Carisma (mínimo 1).',
        {cura:true})
    },
    outros:{
      lealdadeDivina:poder('Lealdade Divina','reacao','Receba todo o dano destinado a uma criatura a até 1,5 m. O dano transferido não pode ser reduzido.',
        {nivel:7,entrada:'Dano transferido'}),
      campeaoExaltado:poder('Campeão Exaltado','acao','Por 1 hora, resista ao dano físico de armas não mágicas. Aliados a até 9 m têm vantagem em testes contra a morte, e você e esses aliados têm vantagem em resistências de Sabedoria.',
        {nivel:20,rodadas:600,recurso:'campeaoExaltado'})
    },
    habilidades:[
      passiva(15,'Espírito Inflexível','Vantagem em testes de resistência para evitar ficar paralisado ou atordoado.')
    ]
  },
  'oath-of-glory':{
    magias:lista('Guiding Bolt|Heroism','Enhance Ability|Magic Weapon','Haste|Protection from Energy',
      'Compulsion|Freedom of Movement','Commune|Flame Strike'),
    canal:{
      atletaInigualavel:poder('Atleta Inigualável','bonus','Por 10 minutos, tem vantagem em Atletismo e Acrobacia, dobra a capacidade de carga e amplia saltos em 3 m.',{rodadas:100}),
      golpeInspirador:poder('Golpe Inspirador','bonus','Logo após causar dano com Golpe Divino, distribua 2d8 + nível de paladino em PV temporários entre criaturas escolhidas a até 9 m, incluindo você.',
        {temporarios:true})
    },
    outros:{
      defesaGloriosa:poder('Defesa Gloriosa','reacao','Quando você ou uma criatura visível a até 3 m é acertada, some Carisma (mínimo +1) à CA contra o ataque. Se passar a errar, pode atacar o agressor ao alcance da arma.',
        {nivel:15,recurso:'defesaGloriosa',entrada:'Total do ataque recebido',defesaCA:true,contraAtaque:true}),
      lendaViva:poder('Lenda Viva','bonus','Por 1 minuto, tem vantagem em testes de Carisma. Uma vez por turno próprio, pode converter um erro com arma em acerto e pode rerrolar resistências que falharam usando reação.',
        {nivel:20,recurso:'lendaViva',rodadas:10,slotRenova:5}),
      resistenciaLenda:poder('Lenda Viva · Rerrolar Resistência','reacao','Após falhar em uma resistência, role novamente e use o novo resultado.',
        {nivel:20,exige:'lendaViva',rerrolagem:true})
    },
    habilidades:[
      passiva(7,'Aura de Alacridade','Seu deslocamento de caminhada aumenta em 3 m. Aliados que iniciam o turno a até 1,5 m recebem o mesmo aumento no turno. No nível 18 a aura chega a 3 m.')
    ]
  },
  'oath-of-the-watchers':{
    magias:lista('Alarm|Detect Magic','Moonbeam|See Invisibility','Counterspell|Nondetection','Aura of Purity|Banishment','Hold Monster|Scrying'),
    canal:{
      vontadeVigilante:poder('Vontade dos Vigilantes','acao','Escolha até seu modificador de Carisma (mínimo 1) em criaturas visíveis a até 9 m. Você e essas criaturas ganham vantagem em resistências de Inteligência, Sabedoria e Carisma por 1 minuto.',{rodadas:10}),
      abjurarExtraplanares:poder('Abjurar os Extraplanares','acao','Aberrações, celestiais, elementais, feéricos e ínferos a até 9 m que o ouçam podem ser expulsos por até 1 minuto ou até sofrerem dano.',
        {teste:'Sabedoria',falha:'Expulso'})
    },
    outros:{
      repreensaoVigilante:poder('Repreensão Vigilante','reacao','Após você ou uma criatura que você vê a até 9 m passar em uma resistência de Inteligência, Sabedoria ou Carisma, causa 2d8 + Carisma de dano de força à fonte do teste.',
        {nivel:15,alvo:true}),
      baluarteMortal:poder('Baluarte Mortal','bonus','Durante 1 minuto, ganha visão verdadeira a até 36 m, vantagem nos ataques contra extraplanares específicos e pode banir alvos após causar dano com um acerto.',
        {nivel:20,recurso:'baluarteMortal',rodadas:10,slotRenova:5})
    },
    habilidades:[
      passiva(7,'Aura da Sentinela','Acrescente seu bônus de proficiência à sua iniciativa e à de aliados próximos no começo do combate. Aura de 3 m, ou 9 m no nível 18.')
    ]
  },
  'quebrador-de-juramento':{
    magias:lista('Hellish Rebuke|Inflict Wounds','Crown of Madness|Darkness','Animate Dead|Bestow Curse',
      'Blight|Confusion','Contagion|Dominate Person'),
    canal:{
      controlarMortos:poder('Controlar Morto-vivo','acao','Escolha um morto-vivo visível a até 9 m cujo ND seja menor que seu nível de paladino. Se falhar em Sabedoria, obedece por até 24 h ou até outro uso.',
        {teste:'Sabedoria',falha:'Sob seu comando',maximo:1,nd:true}),
      aspectoAterrador:poder('Aspecto Aterrador','acao','Criaturas à sua escolha a até 9 m que o vejam podem ficar amedrontadas por 1 minuto. Se terminarem o turno a mais de 9 m, repetem a resistência.',
        {teste:'Sabedoria',falha:'Amedrontado'})
    },
    outros:{
      senhorPavor:poder('Senhor do Pavor','acao','Durante 1 minuto, a aura de 9 m reduz luz plena a penumbra. Ataques que usam visão têm desvantagem contra criaturas que você protege com sombras.',
        {nivel:20,recurso:'senhorPavor',rodadas:10}),
      ataqueSombras:poder('Senhor do Pavor · Ataque das Sombras','bonus','Ataque mágico corpo a corpo contra uma criatura na aura. Causa 3d10 + Carisma de dano necrótico.',
        {nivel:20,exige:'senhorPavor',alvo:true,ataqueMagico:true}),
      danoPavor:poder('Senhor do Pavor · Dano da Aura','livre','Um inimigo amedrontado por você que começa o turno na aura sofre 4d10 de dano psíquico.',
        {nivel:20,exige:'senhorPavor',alvo:true,eventos:'Senhor do Pavor'})
    },
    habilidades:[
      passiva(7,'Aura de Ódio','Você e ínferos e mortos-vivos dentro da aura somam seu modificador de Carisma (mínimo 1) ao dano de armas corpo a corpo. Aura de 3 m ou 9 m no nível 18.'),
      passiva(15,'Resistência Sobrenatural','Resistência a dano contundente, cortante e perfurante de armas não mágicas.')
    ]
  }
};

export function prepararJuramentos(base) {
  return {...base,...Object.fromEntries(Object.entries(juramentosAdicionais).map(([id,juramento]) => [id,{
    ...juramento, habilidades:[
      ...Object.values(juramento.canal).map(p=>({...p,nivel:3,tipo:'Canalizar Divindade'})),
      ...juramento.habilidades,
      ...Object.values(juramento.outros || {}).map(p=>({...p,tipo:'Habilidade'}))
    ].sort((a,b)=>a.nivel-b.nivel)
  }]))};
}
