const area = (dados, tipo, teste, opcoes = {}) => ({ dados, tipo, teste, area:true, metade:true, ...opcoes });
const ataque = (dados, tipo, opcoes = {}) => ({ dados, tipo, teste:'ataque', ...opcoes });
const direto = (dados, tipo, opcoes = {}) => ({ dados, tipo, teste:'direto', ...opcoes });
const porCirculo = { porCirculo:1 };
const sopros = ['ácido','elétrico','de fogo','de frio','de veneno'];
const espiritual = ['radiante','necrótico'];
export const objetosAnimados = {
  Minúsculo:{peso:1, acerto:8, dados:[1,4], fixo:4},
  Pequeno:{peso:1, acerto:6, dados:[1,8], fixo:2},
  Médio:{peso:2, acerto:5, dados:[2,6], fixo:1},
  Grande:{peso:4, acerto:6, dados:[2,10], fixo:2},
  Enorme:{peso:8, acerto:8, dados:[2,12], fixo:4}
};
export const coresPrismaticas = [
  ['Vermelho','de fogo'], ['Laranja','ácido'], ['Amarelo','elétrico'], ['Verde','de veneno'], ['Azul','de frio'],
  ['Anil',''], ['Violeta','']
];
const meteoro = area([2,6],'de fogo','des',{repeticoes:2});

export const perfisNovos = {
  'Thorn Whip': ataque([1,6], 'perfurante', {ataqueCorpoACorpo:true}),
  'Lightning Lure': { dados:[1,8], tipo:'elétrico', teste:'for', orientacao:'Inclua o alvo se ele ficar a até 1,5 m de você após o puxão.' },
  Infestation: { dados:[1,6], tipo:'de veneno', teste:'con' },
  'Primal Savagery': ataque([1,10], 'ácido', {corpo:true}),
  'Hellish Rebuke': { dados:[2,10], tipo:'de fogo', teste:'des', metade:true, porCirculo:1 },
  'Arms of Hadar': area([2,6], 'necrótico', 'for', porCirculo),
  'Ice Knife': area([2,6], 'de frio', 'des', {
    metade:false, porCirculo:1, impacto:{ dados:[1,10], tipo:'perfurante', teste:'ataque' },
    orientacao:'A lâmina explode mesmo se errar. O primeiro alvo sofre o ataque e faz a resistência.'
  }),
  'Chaos Bolt': ataque([2,8], null, {quantidadeOpcional:true, caos:true, tipos:['ácido','de frio','de fogo','de força','elétrico','de veneno','psíquico','trovejante'],
    orientacao:'Cadastre alvos distintos em ordem de salto. O raio só salta se os dois d8 iniciais coincidirem.'}),
  'Acid Arrow': ataque([4,4], 'ácido', {porCirculo:1, metadeErro:true}),
  'Melf’s Minute Meteors': { ...meteoro, opcional:'Preparar os meteoros sem lançar nenhum agora' },
  'Bestow Curse': {dados:[0,1],tipo:'necrótico',teste:'sab',somenteTeste:true},
  "Tasha's Caustic Brew": {dados:[0,1],tipo:'ácido',teste:'des',area:true,somenteTeste:true},
  'Phantasmal Killer': {dados:[0,1],tipo:'psíquico',teste:'sab',somenteTeste:true},
  'Snilloc’s Snowball Swarm': area([3,6], 'de frio', 'des', porCirculo),
  'Rime’s Binding Ice': area([3,8], 'de frio', 'con', porCirculo),
  'Wither and Bloom': area([2,6], 'necrótico', 'con', porCirculo),
  'Heat Metal': direto([2,8], 'de fogo', {area:true, porCirculo:1,
    orientacao:'Inclua quem está tocando o metal. A resistência de Constituição pode fazer a criatura soltar o objeto.'}),
  'Call Lightning': area([3,10], 'elétrico', 'des', {porCirculo:1, condicao:'A magia está aproveitando uma tempestade existente', dadosCondicao:1}),
  'Vampiric Touch': ataque([3,6], 'necrótico', {porCirculo:1, corpo:true, curaMetade:true}),
  'Wind Wall': area([3,8], 'contundente', 'for'),
  'Thunder Step': area([3,10], 'trovejante', 'con', porCirculo),
  'Ice Storm': area([2,8], 'contundente', 'des', {porCirculo:1, adicionais:[{dados:[4,6], tipo:'de frio'}]}),
  'Wall of Fire': area([5,8], 'de fogo', 'des', porCirculo),
  'Storm Sphere': area([2,6], 'contundente', 'for', {metade:false, porCirculo:1}),
  'Raulothim’s Psychic Lance': {dados:[7,6], tipo:'psíquico', teste:'int', metade:true, porCirculo:1},
  'Flame Strike': area([4,6], 'de fogo', 'des', {porCirculo:1, escalarTipo:true, adicionais:[{dados:[4,6],tipo:'radiante'}]}),
  'Arcane Hand': ataque([4,8],'de força',{porCirculo:2,ataqueCorpoACorpo:true,opcional:'Usar outra opção da mão nesta conjuração'}),
  'Wall of Light': area([4,8],'radiante','con',porCirculo),
  'Elemental Bane': {dados:[0,1],tipo:'ácido',teste:'con',maximoPorCirculo:true,somenteTeste:true},
  'Destructive Wave': area([5,6], 'trovejante', 'con', {adicionais:[{dados:[5,6], tipos:espiritual}]}),
  'Insect Plague': area([4,10], 'perfurante', 'con', porCirculo),
  Immolation: {dados:[8,6], tipo:'de fogo', teste:'des', metade:true},
  Enervation: {dados:[4,8], tipo:'necrótico', teste:'des', dadosSucesso:2, porCirculo:1, curaMetade:true},
  'Negative Energy Flood': {dados:[5,12], tipo:'necrótico', teste:'con', metade:true, orientacao:'Inclua alvos que não sejam mortos-vivos.'},
  Dawn: area([4,10], 'radiante', 'con'),
  'Steel Wind Strike': ataque([6,10], 'de força', {maximo:5,ataqueCorpoACorpo:true}),
  'Chain Lightning': area([10,8], 'elétrico', 'des', {maximo:4, maximoPorCirculo:true}),
  'Freezing Sphere': area([10,6], 'de frio', 'con', porCirculo),
  Harm: {dados:[14,6], tipo:'necrótico', teste:'con', metade:true, minimoPV:1},
  Sunbeam: area([6,8], 'radiante', 'con'),
  'Wall of Ice': area([10,6], 'de frio', 'des', {porCirculo:2}),
  'Wall of Thorns': area([7,8], 'perfurante', 'des', porCirculo),
  'Mental Prison': {dados:[5,10], tipo:'psíquico', teste:'int', danoSempre:true,
    orientacao:'Um alvo imune a ser enfeitiçado não pode ser aprisionado. O dano inicial ocorre mesmo em sucesso.'},
  'Arcane Sword': ataque([3,10], 'de força', {ataqueCorpoACorpo:true}),
  'Prismatic Spray': area([10,6], 'de fogo','des',{prisma:true,orientacao:'A cor é sorteada por alvo. Anil e violeta indicam efeitos sem dano imediato.'}),
  'Fire Storm': area([7,10], 'de fogo', 'des'),
  Whirlwind: area([10,6],'contundente','des'),
  'Incendiary Cloud': area([10,8],'de fogo','des'),
  Feeblemind: {dados:[4,6], tipo:'psíquico', teste:'int', danoSempre:true},
  'Abi-Dalzim’s Horrid Wilting': area([12,8], 'necrótico', 'con',
    {orientacao:'Não inclua constructos nem mortos-vivos. Plantas e elementais da água têm desvantagem.'}),
  'Meteor Swarm': area([20,6], 'de fogo', 'des', {adicionais:[{dados:[20,6], tipo:'contundente'}],
    orientacao:'Conte cada criatura uma única vez, mesmo se ela estiver em mais de uma explosão.'}),
  'Storm of Vengeance': area([2,6], 'trovejante', 'con', {metade:false}),
  'Blade of Disaster': ataque([4,12], 'de força', {raios:2, criticoMin:18, vezesCritico:3})
};

const evento = (id, nome, perfil, opcoes = {}) => ({id, nome, perfil, ...opcoes});
const repetir = (id, nome, economia, opcoes = {}) => evento(id, nome, null, {economia, ...opcoes});
const frioFogo = ['de fogo', 'de frio'];

export const eventosPorMagia = {
  'Magic Stone': [evento('arremessar','Atacar com as pedras encantadas',ataque([1,6],'contundente',
    {somaAtributo:true,semEscalaTruque:true,maximoAtaques:true}),{economia:'acao',cargas:3,cargasPorAtaque:true,rodadas:10})],
  'Acid Arrow': [evento('fim','Fim do próximo turno do alvo',direto([2,4],'ácido',porCirculo),{alvosDoAcerto:true, encerrar:true, rodadas:2})],
  'Armor of Agathys': [evento('retaliar','Agressor acertou corpo a corpo enquanto restam os PV temporários da magia',
    direto([0,1],'de frio',{fixoPorCirculo:5}),{rodadas:600})],
  'Ensnaring Strike': [evento('espinhos','Começou o turno impedido pelas vinhas',direto([1,6],'perfurante',{porCirculo:1}),
    {alvosDoAcerto:true,rodadas:10})],
  'Hail of Thorns': [evento('espinhos','Espinhos explodiram após o primeiro acerto à distância',
    area([1,10],'perfurante','des',{porCirculo:1,maximoDados:6}),{requerImpacto:true,encerrar:true,rodadas:10})],
  'Lightning Arrow': [evento('explosao','Descarga que acompanha a flecha relampejante',
    area([2,8],'elétrico','des',porCirculo),{requerImpacto:true,encerrar:true,rodadas:10})],
  "Tasha's Caustic Brew": [evento('inicio','Começou o turno coberto de ácido',
    direto([2,4],'ácido',{area:true,porCirculo:2}),{alvosQueFalharam:true,rodadas:10})],
  'Create Bonfire': [evento('fogo','Entrou na fogueira pela primeira vez no turno ou terminou o turno nela',
    {dados:[1,8],tipo:'de fogo',teste:'des'},{rodadas:10})],
  'Cloud of Daggers': [evento('laminas','Entrou na nuvem ou começou o turno nela',direto([4,4],'cortante',{area:true, porCirculo:2}))],
  'Flaming Sphere': [
    evento('colidir','Colidir com a esfera', {dados:[2,6],tipo:'de fogo',teste:'des',metade:true,porCirculo:1},{economia:'bonus'}),
    evento('fim','Terminou o turno a até 1,5 m da esfera', area([2,6],'de fogo','des',porCirculo))
  ],
  Moonbeam: [evento('raio','Entrou no raio pela primeira vez no turno ou começou o turno nele',
    area([2,10],'de frio','con',{porCirculo:1,orientacao:'Metamorfos têm desvantagem na resistência.'}))],
  'Heat Metal': [repetir('aquecer','Aquecer novamente','bonus',{posterior:true})],
  'Spike Growth': [evento('espinhos','Mover-se entre os espinhos',direto([2,4],'perfurante',{area:true,distancia:true}))],
  'Phantasmal Force': [evento('ilusao','A ilusão poderia causar dano neste turno',direto([1,6],'psíquico'),{rodadas:10})],
  'Dragon’s Breath': [evento('sopro','Usar o sopro',area([3,6],null,'des',{porCirculo:1,tipos:sopros}),
    {economia:'acao',tiposFixos:sopros, rodadas:10, beneficiaAlvo:true})],
  'Spirit Guardians': [evento('espiritos','Entrou na área pela primeira vez no turno ou começou o turno nela',
    area([3,8],null,'sab',{porCirculo:1,tipos:espiritual}),{tiposFixos:espiritual})],
  'Call Lightning': [repetir('raio','Convocar outro relâmpago','acao',{condicaoFixa:true,posterior:true})],
  'Vampiric Touch': [repetir('toque','Repetir o toque vampírico','acao',{posterior:true})],
  'Witch Bolt': [evento('raio','Manter o raio no alvo atingido',direto([1,12],'elétrico'),
    {economia:'acao',alvosDoAcerto:true,posterior:true})],
  'Hunger of Hadar': [
    evento('inicio','Começou o turno na área',direto([2,6],'de frio',{area:true}),{rodadas:10}),
    evento('fim','Terminou o turno na área',{dados:[2,6],tipo:'ácido',teste:'des',area:true},{rodadas:10})
  ],
  'Melf’s Minute Meteors': [evento('lançar','Lançar até dois meteoros',meteoro,
    {economia:'bonus',cargas:6,cargasPorCirculo:2,posterior:true,rodadas:100})],
  'Black Tentacles': [evento('tentaculos','Entrou na área ou começou o turno nela',
    {dados:[3,6],tipo:'contundente',teste:'des',area:true,orientacao:'Se a criatura já estiver impedida pelos tentáculos, use a opção correspondente.'}),
    evento('impedido','Começou o turno já impedido pelos tentáculos',direto([3,6],'contundente',{area:true}))],
  'Faithful Hound': [evento('morder','O cão ataca no início do seu turno',ataque([4,8],'perfurante'))],
  'Guardian of Faith': [evento('golpear','Criatura hostil se moveu a até 3 m pela primeira vez no turno',
    {dados:[0,1],fixo:20,tipo:'radiante',teste:'des',metade:true},{limiteDano:60})],
  'Fire Shield': [evento('retaliar','Agressor acertou corpo a corpo a até 1,5 m',direto([2,8],null,{tipos:frioFogo}),{tiposFixos:frioFogo})],
  'Phantasmal Killer': [evento('fim','Terminou o turno sob o efeito',{dados:[4,10],tipo:'psíquico',teste:'sab',porCirculo:1},
    {alvosQueFalharam:true,encerrarSeTodosResistirem:true})],
  'Wall of Fire': [evento('fogo','Entrou na muralha ou terminou o turno do lado quente',direto([5,8],'de fogo',{area:true,porCirculo:1}))],
  'Storm Sphere': [
    evento('fim','Terminou o turno na esfera',{dados:[2,6],tipo:'contundente',teste:'for',porCirculo:1,area:true}),
    evento('raio','Lançar um raio da esfera',ataque([4,6],'elétrico',{porCirculo:1}),{economia:'bonus'})
  ],
  'Sickening Radiance': [evento('radiancia','Entrou na área ou começou o turno nela',
    {dados:[4,10],tipo:'radiante',teste:'con',area:true},{rodadas:100})],
  'Shadow of Moil': [evento('sombras','Agressor a até 3 m acertou você',direto([2,8],'necrótico'),{rodadas:10})],
  Cloudkill: [evento('nevoa','Entrou na névoa ou começou o turno nela',area([5,8],'de veneno','con',porCirculo))],
  'Insect Plague': [repetir('enxame','Entrou no enxame ou terminou o turno nele',null)],
  Immolation: [evento('queimar','Terminou o turno em chamas',{dados:[4,6],tipo:'de fogo',teste:'des'},
    {alvosQueFalharam:true,encerrarSeTodosResistirem:true,rodadas:10})],
  Maelstrom: [evento('turbilhao','Começou o turno no turbilhão',{dados:[6,6],tipo:'contundente',teste:'for',area:true},{rodadas:10})],
  Enervation: [evento('drenar','Drenar novamente o alvo ligado',direto([4,8],'necrótico',{porCirculo:1,curaMetade:true}),
    {economia:'acao',alvosQueFalharam:true,posterior:true,rodadas:10})],
  Dawn: [repetir('luz','Terminou o turno no clarão',null,{rodadas:10})],
  'Holy Weapon': [evento('clarão','Encerrar a magia com um clarão',area([4,8],'radiante','con'),
    {economia:'bonus',encerrar:true})],
  'Arcane Hand': [
    repetir('soco','Dar um soco com a mão','bonus',{posterior:true}),
    evento('esmagar','Esmagar uma criatura já agarrada pela mão',
      direto([2,6],'contundente',{somaAtributo:true,porCirculo:2}),{economia:'bonus',posterior:true})
  ],
  'Animate Objects': [evento('objetos','Comandar ataques dos objetos animados',
    ataque([1,4],null,{objetos:true,quantidadeOpcional:true,tipos:['contundente','cortante','perfurante'],
      orientacao:'Cadastre um ataque para cada objeto vivo. O tamanho define o acerto e o dano do objeto.'}),
    {economia:'bonus'})],
  'Blade Barrier': [evento('laminas','Entrou na barreira ou começou o turno nela',area([6,10],'cortante','des'))],
  Sunbeam: [repetir('raio','Disparar outro raio solar','acao',{posterior:true})],
  'Wall of Ice': [evento('ar-frio','Atravessou o ar gelado',area([5,6],'de frio','con', {porCirculo:1}))],
  'Wall of Thorns': [evento('espinhos','Entrou na muralha ou terminou o turno nela',area([7,8],'cortante','des',porCirculo))],
  'Mental Prison': [evento('romper','O alvo rompeu a prisão',direto([10,10],'psíquico'),{alvosQueFalharam:true,encerrar:true,rodadas:10})],
  'Arcane Sword': [repetir('espada','Atacar com a espada arcana','bonus',{posterior:true})],
  Whirlwind: [
    repetir('entrar','A criatura entrou no vendaval',null,{rodadas:10}),
    repetir('mover','Mover o vendaval sobre os alvos','acao',{rodadas:10,posterior:true})
  ],
  'Incendiary Cloud': [repetir('fogo','Entrou na nuvem ou terminou o turno nela',null)],
  'Maddening Darkness': [evento('escuridao','Começou o turno na escuridão',area([8,8],'psíquico','sab'),{rodadas:100})],
  'Blade of Disaster': [repetir('lamina','Atacar com a lâmina planar','bonus',{posterior:true,rodadas:10})],
  'Crown of Stars': [evento('estrela','Disparar uma estrela',ataque([4,12],'radiante'),
    {economia:'bonus',cargas:7,cargasPorCirculo:2,rodadas:600})],
  'Delayed Blast Fireball': [evento('explodir','Detonar a esfera ao encerrar concentração',
    area([12,6],'de fogo','des',porCirculo),{acumulaDados:true, encerrar:true,rodadas:10})],
  'Prismatic Wall': coresPrismaticas.filter(([,tipo])=>tipo).map(([cor,tipo])=>
    evento(cor,'Atravessou a camada ' + cor.toLowerCase(),area([10,6],tipo,'des'))),
  'Storm of Vengeance': [
    evento('acido','Segunda rodada · Chuva ácida',direto([1,6],'ácido',{area:true}),{deRodada:2,ateRodada:2,rodadas:10}),
    evento('raios','Terceira rodada · Seis relâmpagos',area([10,6],'elétrico','des',{maximo:6}),{deRodada:3,ateRodada:3,rodadas:10}),
    evento('granizo','Quarta rodada · Granizo',direto([2,6],'contundente',{area:true}),{deRodada:4,ateRodada:4,rodadas:10}),
    evento('frio','Da quinta à décima rodada · Chuva gelada',direto([1,6],'de frio',{area:true}),{deRodada:5,ateRodada:10,rodadas:10})
  ],
  'Investiture of Flame': [
    evento('aura','Entrou na aura ou terminou o turno nela',direto([1,10],'de fogo',{area:true}),{rodadas:100}),
    evento('linha','Lançar uma linha de fogo',area([4,8],'de fogo','des'),{economia:'acao',rodadas:100})
  ],
  'Investiture of Ice': [evento('cone','Expelir um cone de frio',area([4,6],'de frio','con'),{economia:'acao',rodadas:100})],
  'Investiture of Wind': [evento('vento','Criar uma rajada de vento',area([2,10],'contundente','con'),{economia:'acao',rodadas:100})],
  'Ashardalon’s Stride': [evento('passar','Passou a até 1,5 m da criatura',direto([1,6],'de fogo',{area:true,porCirculo:1}),{rodadas:10})],
  'Illusory Dragon': [evento('sopro','Mover o dragão e usar o sopro',area([7,6],null,'int',{tipos:['ácido','de frio','de fogo','elétrico','necrótico','de veneno']}),
    {economia:'bonus',tiposFixos:['ácido','de frio','de fogo','elétrico','necrótico','de veneno'],rodadas:10})],
  'Wall of Light': [
    evento('fim','Terminou o turno na muralha',direto([4,8],'radiante',{area:true,porCirculo:1}),{rodadas:100}),
    evento('raio','Disparar um raio da muralha',ataque([4,8],'radiante',{porCirculo:1}),
      {economia:'acao',cargas:6,rodadas:100})
  ],
  Weird: [evento('fim','Terminou o turno amedrontado',{dados:[4,10],tipo:'psíquico',teste:'sab',area:true},{rodadas:10})],
  'Vitriolic Sphere': [evento('fim','Fim do próximo turno de quem falhou na resistência',
    direto([5,4],'ácido',{area:true}),{alvosQueFalharam:true,encerrar:true,rodadas:2})]
};
