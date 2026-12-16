import { classesSrd2014 } from './classes-2014.mjs';

export const fonteArtifice = 'Tasha’s Cauldron of Everything';
const recurso = ([nivel,nome,efeito]) => ({ nivel,nome,efeito });

export const classeArtifice = {
  nome: 'Artífice', original: 'Artificer', atributo: 'int', dado: 8, armas: ['simple-weapons'],
  armasMulticlasse: [], pacto: false, subNivel: 3,
  progressao: classesSrd2014.paladino.progressao.map(({ slots }, i) => ({
    slots: i === 0 ? [2] : slots, preparadas: null, truques: i >= 13 ? 4 : i >= 9 ? 3 : 2
  })),
  features: [
    [1,'Conjuração','Use Inteligência e tenha as ferramentas exigidas em mãos. Prepare Inteligência + metade do nível de artífice arredondada para baixo, com mínimo de uma magia.'],
    [1,'Engenhoca Mágica','Com ferramentas, você pode imbuir pequenos objetos comuns com propriedades mágicas como luz, som ou uma mensagem.'],
    [2,'Infundir Item','Aprenda infusões e aplique-as a objetos não mágicos ao completar um descanso longo. Os limites crescem com o nível.'],
    [3,'Especialização de Artífice','Escolha uma especialização.'],
    [3,'A Ferramenta Certa','Com as ferramentas adequadas, crie um conjunto de ferramentas de artesão com 1 hora de trabalho.'],
    ...[4,8,12,16,19].map(nivel => [nivel,'Aumento no Valor de Atributo','Aumente atributos ou escolha um talento se a mesa usar essa regra.']),
    [6,'Especialista em Ferramentas','Dobre sua proficiência em testes de atributo que usem ferramentas nas quais você é proficiente.'],
    [7,'Lampejo de Genialidade','Use sua reação para somar Inteligência a um teste de atributo ou resistência seu ou de uma criatura próxima. Usos por descanso longo.'],
    [10,'Adepto de Itens Mágicos','Mantenha sintonia com até quatro itens e reduza tempo e custo de produção de itens comuns e incomuns.'],
    [11,'Item Armazenador de Magia','Ao completar um descanso longo, armazene em um item uma magia elegível de artífice de 1º ou 2º círculo com tempo de conjuração de uma ação.'],
    [14,'Erudito de Itens Mágicos','Mantenha sintonia com até cinco itens e ignore requisitos específicos da habilidade para usar itens ou sintonizar.'],
    [18,'Mestre de Itens Mágicos','Mantenha sintonia com até seis itens mágicos.'],
    [20,'Alma do Artífice','Ganhe +1 em resistências por item em sintonia e use sua reação para encerrar uma infusão e cair a 1 PV em circunstâncias elegíveis.']
  ].sort((a,b)=>a[0]-b[0]).map(recurso),
  subclasses: {
    alquimista: {
      nome:'Alquimista',
      magias:{3:['Healing Word','Ray of Sickness'],5:['Flaming Sphere','Acid Arrow'],9:['Gaseous Form','Mass Healing Word'],
        13:['Blight','Death Ward'],17:['Cloudkill','Raise Dead']},
      recursos: [
        [3,'Proficiência em Ferramentas','Ganhe proficiência com materiais de alquimista ou outro conjunto de ferramentas de artesão se já tiver essa proficiência.'],
        [3,'Magias de Alquimista','As magias concedidas no 3º, 5º, 9º, 13º e 17º níveis ficam sempre preparadas.'],
        [3,'Elixir Experimental','Ao fim de um descanso longo, role o efeito de um elixir. No nível 6, prepare dois, e no 15, três. Você pode gastar uma ação e um espaço para criar outro com efeito escolhido. Beber ou administrar a uma criatura incapacitada usa uma ação.'],
        [5,'Especialista Alquímico','Com materiais de alquimista como foco, some Inteligência (mín. +1) a uma rolagem de cura ou dano ácido, de fogo, necrótico ou de veneno da magia.'],
        [9,'Reagentes Restauradores','Seus elixires concedem 2d6 + Inteligência PV temporários, com mínimo de 1. Com o foco de alquimista, conjure Restauração Menor sem preparação ou espaço, um número de vezes igual a Inteligência (mín. 1) por descanso longo.'],
        [15,'Maestria Química','Ganhe resistência a ácido e veneno e imunidade a envenenado. Com seu foco, conjure Restauração Maior e Cura Completa, cada uma vez por descanso longo sem espaço, preparação ou componentes materiais.']
      ].map(recurso)
    }
  }
};

const lista = [
  'Acid Splash|Booming Blade|Create Bonfire|Dancing Lights|Fire Bolt|Frostbite|Green-Flame Blade|Guidance|Light|Lightning Lure|Mage Hand|Magic Stone|Mending|Message|Poison Spray|Prestidigitation|Ray of Frost|Resistance|Shocking Grasp|Spare the Dying|Sword Burst|Thorn Whip|Thunderclap',
  "Absorb Elements|Alarm|Catapult|Cure Wounds|Detect Magic|Disguise Self|Expeditious Retreat|Faerie Fire|False Life|Feather Fall|Grease|Identify|Jump|Longstrider|Purify Food and Drink|Sanctuary|Snare|Tasha's Caustic Brew",
  'Aid|Alter Self|Arcane Lock|Blur|Continual Flame|Darkvision|Enhance Ability|Enlarge/Reduce|Heat Metal|Invisibility|Lesser Restoration|Levitate|Magic Mouth|Magic Weapon|Protection from Poison|Pyrotechnics|Rope Trick|See Invisibility|Skywrite|Spider Climb|Web',
  'Blink|Catnap|Create Food and Water|Dispel Magic|Elemental Weapon|Flame Arrows|Fly|Glyph of Warding|Haste|Intellect Fortress|Protection from Energy|Revivify|Tiny Servant|Water Breathing|Water Walk',
  'Arcane Eye|Elemental Bane|Fabricate|Freedom of Movement|Secret Chest|Faithful Hound|Private Sanctum|Resilient Sphere|Stone Shape|Stoneskin|Summon Construct',
  'Animate Objects|Arcane Hand|Creation|Greater Restoration|Skill Empowerment|Transmute Rock|Wall of Stone'
];

export const nomesMagiasArtifice = new Set(lista.flatMap(circulo => circulo.split('|')));
export const referenciasMagiasArtifice = [
  ['booming-blade','Lâmina Estrondosa','Booming Blade',0,'Ação','Ataque com a arma usada como componente. A magia pode causar dano trovejante se o alvo se mover.'],
  ['create-bonfire','Criar Fogueira','Create Bonfire',0,'Ação','Cria uma fogueira que ameaça quem ocupar seu espaço.',true,'Xanathar’s Guide to Everything'],
  ['dancing-lights','Luzes Dançantes','Dancing Lights',0,'Ação','Cria luzes mágicas móveis que você pode controlar.',true,'Livro do Jogador (2014)'],
  ['frostbite','Mordida Gélida','Frostbite',0,'Ação','Um alvo que falha a resistência de Constituição sofre dano de frio e recebe desvantagem no próximo ataque com arma.',false,'Xanathar’s Guide to Everything'],
  ['green-flame-blade','Lâmina de Chama Verde','Green-Flame Blade',0,'Ação','Ataque com a arma usada como componente. A chama pode saltar para um segundo alvo.'],
  ['lightning-lure','Isca Elétrica','Lightning Lure',0,'Ação','Puxa um alvo que falhe a resistência de Força e causa dano elétrico se ele terminar perto.'],
  ['magic-stone','Pedra Mágica','Magic Stone',0,'Ação bônus','Encanta pedras que podem ser arremessadas como ataques mágicos.',false,'Xanathar’s Guide to Everything'],
  ['sword-burst','Explosão de Espadas','Sword Burst',0,'Ação','Lâminas espectrais ferem criaturas próximas que falhem a resistência de Destreza.'],
  ['thorn-whip','Chicote de Espinhos','Thorn Whip',0,'Ação','Um acerto de ataque mágico causa dano e pode puxar um alvo.',false,'Livro do Jogador (2014)'],
  ['thunderclap','Estrondo Trovejante','Thunderclap',0,'Ação','Criaturas próximas resistem com Constituição ou sofrem dano trovejante.',false,'Xanathar’s Guide to Everything'],
  ['absorb-elements','Absorver Elementos','Absorb Elements',1,'Reação','Oferece resistência ao dano elemental que disparou a reação e pode reforçar seu próximo ataque.',false,'Xanathar’s Guide to Everything'],
  ['catapult','Catapulta','Catapult',1,'Ação','Arremessa um objeto, que pode colidir com um alvo.',false,'Xanathar’s Guide to Everything'],
  ['snare','Laço','Snare',1,'1 minuto','Usa uma corda para criar uma armadilha quase invisível. Uma criatura elegível que pisa no laço e falha em Destreza fica suspensa de cabeça para baixo até escapar ou ser libertada.',false,'Xanathar’s Guide to Everything'],
  ['caustic-brew','Mistura Cáustica de Tasha',"Tasha's Caustic Brew",1,'Ação','Um jato envolve alvos em ácido se falharem na resistência.',true],
  ['ray-of-sickness','Raio Nauseante','Ray of Sickness',1,'Ação','Faça um ataque mágico à distância que causa dano de veneno e pode envenenar o alvo.',false,'Livro do Jogador (2014)'],
  ['pyrotechnics','Pirotecnia','Pyrotechnics',2,'Ação','Transforma chamas em fogos de artifício ou fumaça.',false,'Xanathar’s Guide to Everything'],
  ['rope-trick','Truque da Corda','Rope Trick',2,'Ação','Cria um espaço extradimensional temporário acessível por uma corda.',false,'Livro do Jogador (2014)'],
  ['skywrite','Escrita Celeste','Skywrite',2,'Ação','Forma até dez palavras com nuvens numa parte do céu que você consegue ver. A mensagem se desfaz ao fim da magia ou mais cedo, se o vento dispersar as nuvens.',true,'Xanathar’s Guide to Everything'],
  ['catnap','Cochilo','Catnap',3,'Ação','Coloca criaturas voluntárias para dormir brevemente, permitindo um descanso curto.',false,'Xanathar’s Guide to Everything'],
  ['elemental-weapon','Arma Elemental','Elemental Weapon',3,'Ação','Uma arma ganha bônus de acerto e causa dano elemental adicional.',true,'Livro do Jogador (2014)'],
  ['flame-arrows','Flechas Flamejantes','Flame Arrows',3,'Ação','Encanta as munições de uma aljava. Até doze flechas ou virotes retirados dela causam 1d6 de fogo adicional quando acertam. Espaços superiores aumentam a quantidade.',true,'Xanathar’s Guide to Everything'],
  ['intellect-fortress','Fortaleza Intelectual','Intellect Fortress',3,'Ação','Protege contra dano psíquico e favorece resistências mentais.',true],
  ['tiny-servant','Servo Minúsculo','Tiny Servant',3,'1 minuto','Anima temporariamente um objeto minúsculo e não mágico. Com uma ação bônus, você dá ordens ao servo, que usa o bloco de estatísticas da magia.',false,'Xanathar’s Guide to Everything'],
  ['elemental-bane','Flagelo Elemental','Elemental Bane',4,'Ação','Afeta a resistência do alvo ao elemento escolhido e pode causar dano extra.',true,'Xanathar’s Guide to Everything'],
  ['summon-construct','Invocar Construto','Summon Construct',4,'Ação','Invoca um construto. Consulte suas estatísticas na magia.',true],
  ['skill-empowerment','Aprimorar Perícia','Skill Empowerment',5,'Ação','Dobra a proficiência do alvo em uma perícia elegível.',true,'Xanathar’s Guide to Everything'],
  ['transmute-rock','Transmutar Rocha','Transmute Rock',5,'Ação','Transforma pedras em lama ou endurece lama, afetando criaturas na área.',false,'Xanathar’s Guide to Everything']
].map(([id,nome,original,nivel,tempo,efeito,concentracao,fonte = fonteArtifice]) => ({
  id:'dnd14-' + id,nome,original,nivel,tempo,efeito,concentracao,fonte,
  classes: nomesMagiasArtifice.has(original) ? ['artifice'] : ['feiticeiro','mago']
}));
