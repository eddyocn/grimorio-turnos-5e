import { prepararJuramentos } from './juramentos-2014.mjs';

export const juramentos = prepararJuramentos({
  devocao: {
    nome: 'Juramento de Devoção',
    magias: {
      3: ['Protection from Evil and Good', 'Sanctuary'],
      5: ['Lesser Restoration', 'Zone of Truth'],
      9: ['Beacon of Hope', 'Dispel Magic'],
      13: ['Freedom of Movement', 'Guardian of Faith'],
      17: ['Commune', 'Flame Strike']
    },
    habilidades: [
      { nivel: 3, nome: 'Arma Sagrada', tipo: 'Ação', efeito: 'Use Canalizar Divindade para somar Carisma (mín. +1) ao acerto com uma arma que está empunhando por 1 minuto. Nesse período a arma conta como mágica.' },
      { nivel: 3, nome: 'Expulsar os Profanos', tipo: 'Ação', efeito: 'Use Canalizar Divindade para expulsar ínferos e mortos-vivos ao alcance. Cada alvo faz uma resistência de Sabedoria.' },
      { nivel: 7, nome: 'Aura de Devoção', tipo: 'Passiva', efeito: 'Enquanto estiver consciente, você e aliados a até 3 m não podem ser enfeitiçados. O alcance passa a 9 m no nível 18.' },
      { nivel: 15, nome: 'Pureza de Espírito', tipo: 'Passiva', efeito: 'Você está sempre sob o efeito de Proteção contra o Bem e o Mal.' },
      { nivel: 20, nome: 'Nimbus Sagrado', tipo: 'Ação', efeito: 'Uma vez por descanso longo, emita luz solar por 1 minuto. Inimigos que começam o turno na área de luz plena sofrem 10 de dano radiante e você tem vantagem em resistências contra magias de ínferos e mortos-vivos.' }
    ]
  }
});

export const estilos = {
  defesa: { nome: 'Defesa', efeito: '+1 na CA enquanto você usa armadura.' },
  duelo: { nome: 'Duelo', efeito: '+2 no dano com uma arma corpo a corpo empunhada em uma mão quando você não empunha outra arma.' },
  armasGrandes: { nome: 'Combate com Armas Grandes', efeito: 'Com uma arma apropriada em duas mãos, rerrole uma vez cada 1 ou 2 nos dados de dano da arma e use o novo resultado.' },
  protecao: { nome: 'Proteção', efeito: 'Com escudo, use sua reação para impor desvantagem ao ataque contra outra criatura a até 1,5 m de você.' },
  abencoado: { nome: 'Guerreiro Abençoado', efeito: 'Opção de Tasha. Conheça dois truques de clérigo que contam como magias de paladino e usam Carisma.' },
  lutaCega: { nome: 'Luta às Cegas', efeito: 'Opção de Tasha. Concede visão às cegas em um raio de 3 m.' },
  interceptacao: { nome: 'Interceptação', efeito: 'Opção de Tasha. Use a reação para reduzir o dano de um ataque contra outro alvo próximo, com escudo ou arma em mãos.' }
};

export const truquesClerigo = [
  { id:'orientacao', nome:'Orientação', original:'Guidance' },
  { id:'luz', nome:'Luz', original:'Light' },
  { id:'consertar', nome:'Consertar', original:'Mending' },
  { id:'resistencia', nome:'Resistência', original:'Resistance' },
  { id:'chamaSagrada', nome:'Chama Sagrada', original:'Sacred Flame' },
  { id:'estabilizar', nome:'Estabilizar', original:'Spare the Dying' },
  { id:'taumaturgia', nome:'Taumaturgia', original:'Thaumaturgy' }
];

export const progressaoPaladino = [
  [1, 'Sentido Divino', 'Ação', 'Detecte celestiais, ínferos, mortos-vivos e locais ou objetos consagrados ou profanados. Usos iguais a 1 + Carisma por descanso longo.'],
  [1, 'Poço de Poder Curativo', 'Ação', 'Use a reserva de cura de 5 × seu nível de paladino. Na mesa, 5 pontos também podem curar uma doença ou neutralizar um veneno. A reserva volta no descanso longo.'],
  [2, 'Estilo de Luta', 'Escolha', 'Escolha um dos estilos de luta disponíveis para paladino.'],
  [2, 'Conjuração', 'Recurso', 'Use Carisma. Prepare um número de magias igual ao seu modificador de Carisma mais metade do nível de paladino, arredondada para baixo, com mínimo de uma.'],
  [2, 'Golpe Divino', 'Após acerto', 'Quando acertar com uma arma corpo a corpo, gaste um espaço para causar dano radiante adicional.'],
  [3, 'Saúde Divina', 'Passiva', 'Você é imune a doenças.'],
  [3, 'Juramento Sagrado', 'Escolha', 'O juramento concede magias sempre preparadas e opções de Canalizar Divindade. Recupere o uso do canal no descanso curto ou longo.'],
  ...[4, 8, 12, 16, 19].map(nivel => [nivel, 'Aumento no Valor de Atributo', 'Escolha', 'Aumente atributos ou escolha um talento se a mesa usar essa regra.']),
  [5, 'Ataque Extra', 'Ação Atacar', 'Você pode realizar dois ataques com uma única ação Atacar.'],
  [6, 'Aura de Proteção', 'Passiva', 'Enquanto consciente, some Carisma (mín. +1) aos testes de resistência seus e dos aliados na aura.'],
  [10, 'Aura de Coragem', 'Passiva', 'Enquanto consciente, você e aliados na aura não podem ficar amedrontados.'],
  [11, 'Golpe Divino Aprimorado', 'Passiva', 'Acertos com sua arma corpo a corpo causam 1d8 radiante adicional.'],
  [14, 'Toque Purificador', 'Ação', 'Encerre uma magia em você ou em uma criatura voluntária que tocar. Os usos retornam após um descanso longo.'],
  [18, 'Expansão das Auras', 'Passiva', 'As auras passam a alcançar 9 m.']
].map(([nivel, nome, tipo, efeito]) => ({ nivel, nome, tipo, efeito }));
