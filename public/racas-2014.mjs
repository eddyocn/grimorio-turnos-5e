export const livrosDeRacas = {
  volo: { nome: "Volo’s Guide to Monsters", ano: 2016, link: 'https://www.dndbeyond.com/sources/dnd/vgtm' },
  mtof: { nome: "Mordenkainen’s Tome of Foes", ano: 2018, link: 'https://www.dndbeyond.com/sources/dnd/mtof' },
};

const traco = (nome, texto, nivel = 1) => ({ nome, texto, nivel });
const visao = alcance => traco('Visão no escuro',
  'Enxerga a ' + alcance + ' m na penumbra como sob luz plena e na escuridão como sob penumbra. Na escuridão, distingue tons de cinza.');
const ancestralFeerica = traco('Ancestral Feérico', 'Tem vantagem para resistir a encantamentos e magia não pode fazer você dormir.');
const transe = traco('Transe', 'Pode meditar por 4 horas para completar um descanso longo. Permanece parcialmente consciente.');
const percepcao = traco('Sentidos Aguçados', 'Tem proficiência em Percepção.');
const treinoElfico = traco('Treinamento Élfico com Armas', 'Tem proficiência com espadas longas, espadas curtas, arcos longos e arcos curtos.');
const resistenciaInfernal = traco('Resistência Infernal', 'Tem resistência a dano de fogo.');
const resistenciaCelestial = traco('Resistência Celestial', 'Tem resistência a dano necrótico e radiante.');
const portadorLuz = traco('Portador da Luz', 'Conhece o truque Luz. Carisma é o atributo de conjuração.');
const ajustesFlexiveis = '+2 e +1 em atributos diferentes, ou +1 em três atributos diferentes.';
const acessoriosAncestrais = traco('Legado Ancestral',
  'Ao substituir uma raça, pode conservar suas proficiências em perícias e seus deslocamentos de escalada, natação ou voo. Se não conservar nenhum desses benefícios, escolha duas perícias.');
const sensibilidadeSolar = traco('Sensibilidade à Luz Solar',
  'Tem desvantagem em ataques e em Percepção baseada na visão quando você, o alvo ou o objeto observado está sob luz solar direta.');
const tatoSubterraneo = traco('Camuflagem das Rochas', 'Tem vantagem em Furtividade para se esconder em terreno rochoso.');
const comum = 'Comum e um idioma à escolha';
const linhagem = { tamanho: ['Pequeno', 'Médio'], ajustes: ajustesFlexiveis, idiomas: comum, tracos: [acessoriosAncestrais] };
const moderno = { ajustes: ajustesFlexiveis, idiomas: comum };

function magiaRacial(nome, atributo, truque, terceiro, quinto) {
  const resultado = truque ? [traco(nome + ' · truque', 'Conhece ' + truque + '. Conjura com ' + atributo + '.')] : [];
  for (const [nivel, magia] of [[3, terceiro], [5, quinto]]) {
    if (magia) resultado.push(traco(nome + ' · ' + magia, 'Conjura ' + magia +
      ' uma vez com este traço por descanso longo. Usa ' + atributo + '.', nivel));
  }
  return resultado;
}

const ancestraisDraconicos = {
  azul: ['Azul', 'elétrico', 'linha', 'Destreza'],
  branco: ['Branco', 'frio', 'cone', 'Constituição'],
  bronze: ['Bronze', 'elétrico', 'linha', 'Destreza'],
  cobre: ['Cobre', 'ácido', 'linha', 'Destreza'],
  latao: ['Latão', 'fogo', 'linha', 'Destreza'],
  negro: ['Negro', 'ácido', 'linha', 'Destreza'],
  ouro: ['Ouro', 'fogo', 'cone', 'Destreza'],
  prata: ['Prata', 'frio', 'cone', 'Constituição'],
  verde: ['Verde', 'veneno', 'cone', 'Constituição'],
  vermelho: ['Vermelho', 'fogo', 'cone', 'Destreza'],
};

const ancestraisInfernais = {
  baalzebul: ['Baalzebul', 'Inteligência', 'Taumaturgia', 'Raio Nauseante (2º círculo)', 'Coroa da Loucura'],
  dispater: ['Dispater', 'Destreza', 'Taumaturgia', 'Disfarçar-se', 'Detectar Pensamentos'],
  fierna: ['Fierna', 'Sabedoria', 'Amizade', 'Enfeitiçar Pessoa (2º círculo)', 'Sugestão'],
  glasya: ['Glasya', 'Destreza', 'Ilusão Menor', 'Disfarçar-se', 'Invisibilidade'],
  levistus: ['Levistus', 'Constituição', 'Raio de Gelo', 'Armadura de Agathys (2º círculo)', 'Escuridão'],
  mammon: ['Mammon', 'Inteligência', 'Mãos Mágicas', 'Disco Flutuante de Tenser', 'Tranca Arcana (sem material)'],
  mephistopheles: ['Mephistopheles', 'Inteligência', 'Mãos Mágicas', 'Mãos Flamejantes (2º círculo)', 'Lâmina Flamejante'],
  zariel: ['Zariel', 'Força', 'Taumaturgia', 'Destruição Lancinante (2º círculo)', 'Marca da Punição'],
};

const legadoInfernal = magiaRacial('Legado Infernal', 'Carisma', 'Taumaturgia', 'Repreensão Infernal (2º círculo)', 'Escuridão');
const linhagensSCAG = {
  infernal: { nome: 'Legado Infernal', tracos: legadoInfernal },
  lingua: { nome: 'Língua do Diabo', tracos: magiaRacial('Língua do Diabo', 'Carisma', 'Zombaria Viciosa', 'Enfeitiçar Pessoa (2º círculo)', 'Cativar') },
  fogo: { nome: 'Fogo Infernal', tracos: magiaRacial('Fogo Infernal', 'Carisma', 'Taumaturgia', 'Mãos Flamejantes (2º círculo)', 'Escuridão') },
  alado: { nome: 'Alado', movimento: 'Voo de 9 m', tracos: [traco('Asas', 'Pode voar a 9 m enquanto estiver sem armadura pesada.')] },
};

const elfo = {
  ajustes: '+2 Destreza', idiomas: 'Comum e Élfico',
  tracos: [visao(18), percepcao, ancestralFeerica, transe],
};
export const estacoesEladrin = { outono: 'Outono', inverno: 'Inverno', primavera: 'Primavera', verao: 'Verão' };

function passoFeerico(multiverso) {
  return traco('Passo Feérico', 'Use uma ação bônus para se teleportar até 9 m a um lugar desocupado que possa ver. ' +
    (multiverso ? 'Tem usos iguais ao bônus de proficiência, recuperados em descanso longo.' :
      'Recupera o uso em descanso curto ou longo.'));
}

function efeitoDaEstacao(estacao, multiverso) {
  const cd = 'CD 8 + proficiência + ' + (multiverso ? 'o modificador de Inteligência, Sabedoria ou Carisma escolhido.' : 'Carisma.');
  const efeitos = {
    outono: 'Ao chegar, até duas criaturas escolhidas que veja a 3 m fazem resistência de Sabedoria. Em falha, ficam enfeitiçadas por 1 minuto ou até você ou seus aliados causarem dano a elas. ' + cd,
    inverno: 'Antes de partir, uma criatura escolhida que veja a 1,5 m faz resistência de Sabedoria. Em falha, fica amedrontada por você até o fim do seu próximo turno. ' + cd,
    primavera: 'Pode tocar uma criatura voluntária a 1,5 m para teleportá-la em seu lugar até um espaço desocupado que veja a até 9 m de você.',
    verao: 'Ao chegar, criaturas escolhidas que veja a 1,5 m sofrem dano de fogo igual ' +
      (multiverso ? 'ao seu bônus de proficiência.' : 'ao seu modificador de Carisma, com mínimo de 1.'),
  };
  return traco('Passo Feérico · ' + estacoesEladrin[estacao], efeitos[estacao], 3);
}

const transformacoes = {
  protetor: ['Protetor', 'Asas radiantes concedem voo'],
  flagelador: ['Flagelador', 'Luz se espalha a partir de você'],
  caido: ['Caído', 'Asas espectrais e olhos escuros podem assustar criaturas próximas'],
};

function revelacao(forma, multiverso) {
  const [nome, inicio] = transformacoes[forma];
  const voo = multiverso ? ' igual ao seu deslocamento de caminhada.' : ' de 9 m.';
  const aura = multiverso ? 'seu bônus de proficiência' : 'metade do nível, arredondada para cima';
  const efeito = forma === 'protetor' ? inicio + voo : forma === 'flagelador' ?
    inicio + '. Ao terminar cada turno, você e as criaturas a 3 m sofrem dano radiante igual a ' + aura + '.' :
    inicio + '. Ao se transformar, criaturas a 3 m que possam ver você fazem resistência de Carisma (CD 8 + proficiência + Carisma). ' +
    (multiverso ? 'Se falharem, ficam amedrontadas até o fim do seu próximo turno. Seus aliados são poupados.' :
      'Se falharem, ficam amedrontadas até o fim do seu próximo turno.');
  return traco((multiverso ? 'Revelação Celestial' : 'Transformação Celestial') + ' · ' + nome,
    'Gaste uma ' + (multiverso ? 'ação bônus' : 'ação') + ' para se transformar por 1 minuto, uma vez por descanso longo. ' + efeito +
    ' Uma vez em cada um dos seus turnos, ao causar dano com um ataque ou magia, acrescente dano ' +
    (forma === 'caido' ? 'necrótico' : 'radiante') + ' igual ' +
    (multiverso ? 'ao bônus de proficiência.' : 'ao seu nível.'), 3);
}

const maosCurativas = multiverso => traco('Mãos Curativas', 'Use uma ação e toque uma criatura para recuperar ' +
  (multiverso ? 'PV iguais à soma de um número de d4 igual ao seu bônus de proficiência.' : 'PV iguais ao seu nível.') +
  ' Recupera o uso em um descanso longo.');

export const racas2014 = {
  humano: {
    nome: 'Humano', idiomas: comum,
    variantes: {
      padrao: { nome: 'Padrão', ajustes: '+1 em cada um dos seis atributos.' },
      variante: { nome: 'Variante', ajustes: '+1 em dois atributos diferentes.',
        tracos: [traco('Perícia adicional', 'Escolha uma perícia para ganhar proficiência.'), traco('Talento inicial', 'Escolha um talento. Esta variante usa a regra opcional de talentos.')] },
    },
  },
  anao: {
    nome: 'Anão', deslocamento: 7.5, ajustes: '+2 Constituição', idiomas: 'Comum e Anão',
    tracos: [visao(18), traco('Velocidade Anã', 'Armaduras pesadas não reduzem o seu deslocamento de caminhada.'),
      traco('Resiliência Anã', 'Tem resistência a dano de veneno e vantagem nas resistências contra veneno.'),
      traco('Treinamento Anão em Combate', 'Tem proficiência com machado de batalha, machadinha, martelo leve e martelo de guerra.'),
      traco('Proficiência com Ferramentas', 'Escolha ferramentas de ferreiro, suprimentos de cervejeiro ou ferramentas de pedreiro.'),
      traco('Especialização em Rochas', 'Dobra o bônus de proficiência nos testes de História sobre a origem de trabalhos em pedra.')],
    variantes: {
      colinas: { nome: 'Colinas', ajustes: '+2 Constituição, +1 Sabedoria',
        tracos: [traco('Tenacidade Anã', 'Aumenta os PV máximos em 1 por nível de personagem.')] },
      montanhas: { nome: 'Montanhas', ajustes: '+2 Constituição, +2 Força',
        tracos: [traco('Treinamento Anão com Armaduras', 'Tem proficiência com armaduras leves e médias.')] },
      duergar: { nome: 'Duergar', livro: 'scag', ajustes: '+2 Constituição, +1 Força', idiomas: 'Comum, Anão e Subcomum',
        substitui: ['Visão no escuro'], tracos: [visao(36), sensibilidadeSolar,
          traco('Resiliência Duergar', 'Tem vantagem em resistências contra ilusões, encantamento e paralisia.'),
          traco('Magia Duergar · Aumentar', 'Pode aumentar seu tamanho com Aumentar/Reduzir, uma vez por descanso longo. Conjura sobre si com Inteligência, sem componentes materiais e fora da luz solar direta.', 3),
          traco('Magia Duergar · Invisibilidade', 'Pode conjurar Invisibilidade sobre si, uma vez por descanso longo. Usa Inteligência, sem componentes materiais e fora da luz solar direta.', 5)] },
    },
  },
  elfo: {
    ...elfo, nome: 'Elfo',
    variantes: {
      alto: { nome: 'Alto Elfo', ajustes: '+2 Destreza, +1 Inteligência', idiomas: 'Comum, Élfico e um idioma adicional',
        tracos: [treinoElfico, traco('Truque', 'Escolha um truque da lista de mago. Usa Inteligência para conjurá-lo.')] },
      floresta: { nome: 'Elfo da Floresta', ajustes: '+2 Destreza, +1 Sabedoria', deslocamento: 10.5,
        tracos: [treinoElfico, traco('Máscara da Natureza', 'Pode tentar se esconder sob obscurecimento leve provocado por fenômenos naturais, como folhagem, névoa ou chuva forte.')] },
      drow: { nome: 'Drow', ajustes: '+2 Destreza, +1 Carisma', substitui: ['Visão no escuro'], tracos: [visao(36), sensibilidadeSolar,
        traco('Treinamento Drow com Armas', 'Tem proficiência com floretes, espadas curtas e bestas de mão.'),
        ...magiaRacial('Magia Drow', 'Carisma', 'Luzes Dançantes', 'Fogo das Fadas', 'Escuridão')] },
      marinho: { nome: 'Elfo Marinho', livro: 'mtof', ajustes: '+2 Destreza, +1 Constituição', idiomas: 'Comum, Élfico e Aquan',
        movimento: 'Natação de 9 m', tracos: [
          traco('Filho do Mar', 'Pode respirar ar e água.'),
          traco('Treino com Armas Marinhas', 'Tem proficiência com lança, tridente, besta leve e rede.'),
          traco('Amigo do Mar', 'Pode transmitir ideias simples a feras com deslocamento de natação.')] },
      shadarKai: { nome: 'Shadar-kai', livro: 'mtof', ajustes: '+2 Destreza, +1 Constituição',
        tracos: [traco('Resistência Necrótica', 'Tem resistência a dano necrótico.'),
          traco('Bênção da Rainha Corvo', 'Uma vez por descanso longo, use uma ação bônus para se teleportar até 9 m a um local desocupado que possa ver.'),
          traco('Proteção da Rainha Corvo', 'Após usar o teleporte, tem resistência a todo dano até o início do seu próximo turno.', 3)] },
    },
  },
  halfling: {
    nome: 'Halfling', tamanho: ['Pequeno'], deslocamento: 7.5, ajustes: '+2 Destreza', idiomas: 'Comum e Halfling',
    tracos: [
      traco('Sortudo', 'Ao tirar 1 natural em ataque, teste de atributo ou resistência, role novamente o dado e fique com o novo resultado.'),
      traco('Bravura', 'Tem vantagem em resistências contra ficar amedrontado.'),
      traco('Agilidade Halfling', 'Pode passar pelo espaço ocupado por uma criatura de tamanho superior ao seu.'),
    ],
    variantes: {
      pesLeves: { nome: 'Pés-Leves', ajustes: '+2 Destreza, +1 Carisma',
        tracos: [traco('Furtividade Natural', 'Pode tentar se esconder atrás de uma criatura que esteja pelo menos uma categoria de tamanho acima da sua.')] },
      robusto: { nome: 'Robusto', ajustes: '+2 Destreza, +1 Constituição',
        tracos: [traco('Resiliência Robusta', 'Tem resistência a dano de veneno e vantagem em resistências contra veneno.')] },
      fantasma: { nome: 'Ghostwise', livro: 'scag', ajustes: '+2 Destreza, +1 Sabedoria',
        tracos: [traco('Fala Silenciosa', 'Fala telepaticamente com uma criatura a até 9 m por vez. Ela entende você se compartilharem um idioma.')] },
    },
  },
  draconato: {
    nome: 'Draconato', ajustes: '+2 Força, +1 Carisma', idiomas: 'Comum e Dracônico',
    variantes: Object.fromEntries(Object.entries(ancestraisDraconicos).map(([id, [nome, tipo, forma, teste]]) => [
      id, { nome, tracos: [
        traco('Resistência Dracônica', 'Tem resistência a dano de ' + tipo + '.'),
        traco('Arma de Sopro', 'Use uma ação para causar dano de ' + tipo + ' em ' +
          (forma === 'linha' ? 'uma linha de 1,5 m de largura por 9 m de comprimento.' : 'um cone de 4,5 m.') +
          ' O alvo faz resistência de ' + teste + ' (CD 8 + proficiência + Constituição). Sofre 2d6 de dano em falha ou metade em sucesso. ' +
          'O dano sobe para 3d6 no nível 6, 4d6 no 11 e 5d6 no 16. Recupera o uso em descanso curto ou longo.'),
      ] },
    ])),
  },
  gnomo: {
    nome: 'Gnomo', tamanho: ['Pequeno'], deslocamento: 7.5, ajustes: '+2 Inteligência', idiomas: 'Comum e Gnômico',
    tracos: [visao(18), traco('Esperteza Gnômica', 'Tem vantagem em resistências de Inteligência, Sabedoria e Carisma contra magia.')],
    variantes: {
      floresta: { nome: 'Floresta', ajustes: '+2 Inteligência, +1 Destreza',
        tracos: [traco('Ilusionista Nato', 'Conhece o truque Ilusão Menor e o conjura com Inteligência.'),
          traco('Falar com Feras Pequenas', 'Pode comunicar ideias simples a feras Pequenas e Miúdas com sons e gestos.')] },
      rochas: { nome: 'Rochas', ajustes: '+2 Inteligência, +1 Constituição',
        tracos: [traco('Conhecimento do Artífice', 'Aplica duas vezes o bônus de proficiência a testes de História ligados a itens mágicos, alquímicos ou tecnológicos.'),
          traco('Engenho', 'Tem proficiência com ferramentas de engenho. Pode construir pequenos mecanismos como brinquedos, caixas de música e acendedores.')] },
      profundezas: { nome: 'Profundezas', livro: 'scag', ajustes: '+2 Inteligência, +1 Destreza', idiomas: 'Comum, Gnômico e Subcomum',
        substitui: ['Visão no escuro'], tracos: [visao(36), tatoSubterraneo] },
    },
  },
  meioElfo: {
    nome: 'Meio-Elfo', ajustes: '+2 Carisma, +1 em dois outros atributos diferentes', idiomas: 'Comum, Élfico e um idioma adicional',
    tracos: [visao(18), ancestralFeerica, traco('Versatilidade em Perícias', 'Escolha duas perícias para ganhar proficiência.')],
    variantes: {
      padrao: { nome: 'Padrão' },
      alto: { nome: 'Herança de Alto Elfo', livro: 'scag', substitui: ['Versatilidade em Perícias'],
        tracos: [traco('Herança Élfica', 'Escolha entre o treinamento élfico com armas e um truque de mago conjurado com Inteligência.')] },
      floresta: { nome: 'Herança de Elfo da Floresta', livro: 'scag', substitui: ['Versatilidade em Perícias'],
        tracos: [traco('Herança Élfica', 'Escolha entre o treinamento élfico com armas, deslocamento de caminhada de 10,5 m ou a Máscara da Natureza.')] },
      drow: { nome: 'Herança Drow', livro: 'scag', substitui: ['Versatilidade em Perícias'],
        tracos: magiaRacial('Magia Drow', 'Carisma', 'Luzes Dançantes', 'Fogo das Fadas', 'Escuridão') },
      aquatico: { nome: 'Herança de Elfo Aquático', livro: 'scag', movimento: 'Natação de 9 m', substitui: ['Versatilidade em Perícias'],
        tracos: [traco('Natação', 'Ganha deslocamento de natação de 9 m.')] },
    },
  },
  meioOrc: {
    nome: 'Meio-Orc', ajustes: '+2 Força, +1 Constituição', idiomas: 'Comum e Orc',
    tracos: [visao(18), traco('Ameaçador', 'Tem proficiência em Intimidação.'),
      traco('Resistência Implacável', 'Ao cair a 0 PV sem morrer instantaneamente, pode ficar com 1 PV. Recupera o uso em um descanso longo.'),
      traco('Ataques Selvagens', 'Em um crítico com arma corpo a corpo, role mais um dado de dano da própria arma.')],
  },
  tiefling: {
    nome: 'Tiefling', ajustes: '+2 Carisma, +1 Inteligência', idiomas: 'Comum e Infernal',
    tracos: [visao(18), resistenciaInfernal],
    variantes: {
      asmodeus: { nome: 'Legado de Asmodeus', tracos: legadoInfernal },
      ...Object.fromEntries(Object.entries(ancestraisInfernais).map(([id, [nome, atributo, truque, terceiro, quinto]]) => [
        id, { nome, livro: 'mtof', ajustes: '+2 Carisma, +1 ' + atributo, tracos: magiaRacial('Legado de ' + nome, 'Carisma', truque, terceiro, quinto) },
      ])),
      ...Object.fromEntries(Object.entries(linhagensSCAG).flatMap(([id, variante]) => [
        ...(id === 'infernal' ? [] : [[id, { ...variante, livro: 'scag' }]]),
        ['feral-' + id, { ...variante, nome: id === 'infernal' ? 'Feral' : 'Feral · ' + variante.nome,
          livro: 'scag', ajustes: '+2 Destreza, +1 Inteligência' }],
      ])),
    },
  },
  dhampir: {
    ...linhagem, nome: 'Dhampir', livro: 'ravenloft', deslocamento: 10.5, movimento: 'Escalada igual à caminhada',
    tracos: [...linhagem.tracos, visao(18), traco('Natureza sem Vida', 'Não precisa respirar.'),
      traco('Escalada Aracnídea', 'Seu deslocamento de escalada é igual ao de caminhada.'),
      traco('Aderência Aracnídea', 'Pode andar em superfícies verticais e tetos com as mãos livres.', 3),
      traco('Mordida Vampírica', 'Ataque natural com proficiência, usando Constituição e causando 1d4 perfurante. Tem vantagem se estiver com metade dos PV máximos ou menos. Ao acertar um alvo que não seja morto-vivo nem constructo, pode recuperar PV ou somar ao próximo ataque ou teste de atributo o dano perfurante causado. Usos iguais à proficiência por descanso longo.')],
  },
  hexblood: {
    ...linhagem, nome: 'Hexblood', livro: 'ravenloft', tipo: 'Feérico',
    tracos: [...linhagem.tracos, visao(18),
      traco('Talismã Sinistro', 'Com uma ação bônus, separe um fio de cabelo, unha ou dente. A até cerca de 16 km, pode enviar uma mensagem mental para quem o carrega ou usar uma ação para perceber pelos sentidos do talismã por até 1 minuto. A percepção remota deixa você incapacitado e destrói o talismã ao terminar. Cria um por descanso longo.'),
      traco('Magia de Bruxaria', 'Pode conjurar Disfarçar-se e Maldição deste traço, cada uma uma vez por descanso longo, ou usar espaços de magia. Escolhe Inteligência, Sabedoria ou Carisma.')],
  },
  reborn: {
    ...linhagem, nome: 'Reborn', livro: 'ravenloft',
    tracos: [...linhagem.tracos,
      traco('Natureza Imortal', 'Tem resistência a dano de veneno, vantagem contra doença e envenenamento e vantagem nos testes contra a morte. Não precisa respirar, comer, beber ou dormir e magia não pode adormecê-lo. Pode completar um descanso longo com 4 horas imóvel e consciente.'),
      traco('Conhecimento de uma Vida Passada', 'Após rolar um teste de atributo que use uma perícia, pode acrescentar 1d6. Usos iguais ao bônus de proficiência por descanso longo.')],
  },
  eladrin: {
    ...elfo, nome: 'Eladrin',
    variantes: {
      variante: { nome: 'Variante do Guia do Mestre', livro: 'gm', ajustes: '+2 Destreza, +1 Inteligência',
        tracos: [treinoElfico, traco('Passo Feérico', 'Conjura Passo Nebuloso uma vez por descanso curto ou longo.')] },
      tomo: { nome: 'Estações · Tomo de Mordenkainen', livro: 'mtof', ajustes: '+2 Destreza, +1 Carisma', estacoes: true,
        tracos: [passoFeerico(false)] },
      multiverso: { ...moderno, nome: 'Estações · Monstros do Multiverso', livro: 'multiverse', estacoes: true, substitui: ['Transe'],
        tracos: [passoFeerico(true), traco('Transe', 'Medita 4 horas para um descanso longo. Ao terminar, escolha duas proficiências com armas ou ferramentas até o próximo descanso longo.')] },
    },
  },
  kenku: {
    nome: 'Kenku',
    variantes: {
      volo: { nome: 'Guia de Volo', livro: 'volo', ajustes: '+2 Destreza, +1 Sabedoria',
        idiomas: 'Lê e escreve Comum e Auran. Fala por Mimetismo.',
        tracos: [traco('Falsificação Perita', 'Pode reproduzir escrita e artesanato, com vantagem nos testes para produzir uma cópia.'),
          traco('Treinamento Kenku', 'Escolha duas proficiências entre Acrobacia, Enganação, Furtividade e Prestidigitação.'),
          traco('Mimetismo', 'Imita sons e vozes que já ouviu. Um ouvinte pode comparar seu teste de Intuição com a Enganação do Kenku para perceber a imitação.')] },
      multiverso: { ...moderno, nome: 'Monstros do Multiverso', livro: 'multiverse', tamanho: ['Pequeno', 'Médio'],
        tracos: [traco('Duplicação Perita', 'Tem vantagem em testes para produzir cópias de textos ou objetos.'),
          traco('Memória Kenku', 'Escolha duas perícias. Antes de rolar usando uma perícia em que é proficiente, pode escolher vantagem. Usos iguais à proficiência por descanso longo.'),
          traco('Mimetismo', 'Imita sons e vozes que já ouviu. Um ouvinte pode perceber a imitação com Intuição contra CD 8 + proficiência + Carisma do Kenku.')] },
    },
  },
  aasimar: {
    nome: 'Aasimar', idiomas: 'Comum e Celestial', tracos: [visao(18), resistenciaCelestial],
    variantes: {
      guia: { nome: 'Variante do Guia do Mestre', livro: 'gm', ajustes: '+2 Carisma, +1 Sabedoria',
        tracos: magiaRacial('Legado Celestial', 'Carisma', 'Luz', 'Restauração Menor', 'Luz do Dia') },
      ...Object.fromEntries(Object.entries({ protetor: 'Sabedoria', flagelador: 'Constituição', caido: 'Força' }).map(([id, atributo]) => [
        id, { nome: transformacoes[id][0] + ' · Guia de Volo', livro: 'volo', ajustes: '+2 Carisma, +1 ' + atributo,
          tracos: [maosCurativas(false), portadorLuz, revelacao(id, false)] },
      ])),
      ...Object.fromEntries(Object.keys(transformacoes).map(id => [
        id + '-multiverso', { ...moderno, nome: transformacoes[id][0] + ' · Monstros do Multiverso', livro: 'multiverse',
          tamanho: ['Pequeno', 'Médio'], tracos: [maosCurativas(true), portadorLuz, revelacao(id, true)] },
      ])),
    },
  },
};

export function variantesDeRaca(id) {
  const raca = Object.hasOwn(racas2014, id) ? racas2014[id] : null;
  return raca ? Object.entries(raca.variantes || { padrao: { nome: 'Padrão', livro: raca.livro } }) : [];
}

export const livroDaVariante = (raca, variante) => variante.livro || raca.livro || 'ldj';

export function normalizarRaca(dados) {
  if (!Object.hasOwn(racas2014, dados?.id)) return null;
  const variantes = variantesDeRaca(dados.id);
  const [variante, perfil] = variantes.find(([id]) => id === dados.variante) || variantes[0];
  const tamanhos = perfil.tamanho || racas2014[dados.id].tamanho || ['Médio'];
  return {
    id: dados.id, variante, tamanho: tamanhos.includes(dados.tamanho) ? dados.tamanho : tamanhos.at(-1),
    ...(perfil.estacoes ? { estacao: Object.hasOwn(estacoesEladrin, dados.estacao) ? dados.estacao : 'outono' } : {}),
  };
}

export function perfilRacial(dados) {
  const selecionada = normalizarRaca(dados);
  if (!selecionada) return null;
  const base = racas2014[selecionada.id];
  const variantes = variantesDeRaca(selecionada.id);
  const variante = variantes.find(([id]) => id === selecionada.variante)[1];
  const livro = livroDaVariante(base, variante);
  const { estacao } = selecionada;
  const tracos = (base.tracos || []).filter(traco => !variante.substitui?.includes(traco.nome)).concat(variante.tracos || []);
  if (estacao) tracos.push(efeitoDaEstacao(estacao, livro === 'multiverse'));
  return {
    nome: base.nome, variante: variantes.length > 1 ? variante.nome : '', livro,
    deslocamento: variante.deslocamento ?? base.deslocamento ?? 9,
    movimento: variante.movimento || base.movimento, idiomas: variante.idiomas || base.idiomas,
    ajustes: variante.ajustes || base.ajustes, tipo: base.tipo || 'Humanoide', tamanho: selecionada.tamanho,
    tamanhos: variante.tamanho || base.tamanho || ['Médio'], estacao, tracos,
  };
}
