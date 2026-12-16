const traço = (nivel, nome, efeito) => ({nivel,nome,efeito});

export const estilosDeGuerreiro = {
  arquearia:'Arquearia',defesa:'Defesa',duelo:'Duelo',armasGrandes:'Combate com Armas Grandes',
  protecao:'Proteção',duasArmas:'Combate com Duas Armas',lutaCega:'Luta às Cegas (Tasha)',
  interceptacao:'Interceptação (Tasha)',arremessoEstilo:'Combate com Armas de Arremesso (Tasha)',
  desarmadoEstilo:'Combate Desarmado (Tasha)',tecnicaSuperior:'Técnica Superior (Tasha)'
};

export const manobras = {
  precisao:{nome:'Ataque de Precisão', efeito:'Adiciona o dado de superioridade ao acerto. A prévia gasta o dado se o ataque erraria e o dado puder fazer diferença.'},
  derrubar:{nome:'Ataque Derrubador', efeito:'Dano adicional e resistência de Força. Se falhar, uma criatura Grande ou menor fica caída.', teste:'Força', falha:'Caído', tamanho:true},
  desarmar:{nome:'Ataque Desarmante', efeito:'Dano adicional e resistência de Força para evitar soltar o objeto escolhido.', teste:'Força', falha:'Solta o objeto'},
  ameacar:{nome:'Ataque Ameaçador', efeito:'Dano adicional e resistência de Sabedoria para evitar ficar amedrontado até o fim do seu próximo turno.', teste:'Sabedoria', falha:'Amedrontado'},
  empurrar:{nome:'Ataque de Empurrão', efeito:'Dano adicional e resistência de Força de criaturas Grandes ou menores para evitar ser empurrado até 4,5 m.', teste:'Força', falha:'Empurrado até 4,5 m', tamanho:true},
  provocar:{nome:'Ataque Provocador', efeito:'Dano adicional e resistência de Sabedoria. Falha dá desvantagem a ataques contra outros alvos até o fim do seu próximo turno.', teste:'Sabedoria', falha:'Desvantagem contra outros alvos'},
  distrair:{nome:'Ataque Distraidor', efeito:'Dano adicional. A próxima jogada de ataque de outra criatura contra o alvo tem vantagem até o início do seu próximo turno.'},
  manobrar:{nome:'Ataque de Manobra', efeito:'Dano adicional. Um aliado que veja ou ouça você pode usar sua reação para se mover sem provocar ataque de oportunidade do alvo.'},
  estocar:{nome:'Ataque Estendido', efeito:'Aumenta o alcance deste ataque corpo a corpo em 1,5 m. Gasta o dado ao atacar e soma o dado ao dano se acertar.', antes:true},
  finta:{nome:'Finta', economia:'bonus', efeito:'Use ação bônus e um dado. Contra o alvo a até 1,5 m, o próximo ataque neste turno tem vantagem e o dado soma ao dano no acerto.'},
  encorajar:{nome:'Reagrupar', economia:'bonus', efeito:'Um aliado que veja ou ouça você recebe o dado de superioridade mais Carisma em PV temporários.'},
  aparar:{nome:'Aparar', economia:'reacao', efeito:'Ao sofrer dano de um ataque corpo a corpo de outra criatura, reduza o dano em um dado de superioridade mais Destreza.'},
  ripostar:{nome:'Ripostar', economia:'reacao', efeito:'Quando uma criatura erra um ataque corpo a corpo contra você, faça um ataque corpo a corpo contra ela. Se acertar, some o dado de superioridade ao dano.'},
  varrer:{nome:'Ataque de Varredura', secundario:true, efeito:'No acerto corpo a corpo, o mesmo total pode atingir outro alvo a até 1,5 m do primeiro e ao seu alcance. O segundo alvo sofre o dado de superioridade.'},
  comandarAtaque:{nome:'Ataque do Comandante', economia:'bonus', externo:true, efeito:'Ceda um ataque da sua ação Atacar. Um aliado que o veja ou ouça usa a própria reação para atacar e soma o dado de superioridade ao dano.'},
  evasivo:{nome:'Movimentação Evasiva', economia:'livre', efeito:'Some um dado de superioridade à sua CA enquanto estiver em movimento.'},
  emboscada:{nome:'Emboscada', economia:'livre', pericias:['Iniciativa','Furtividade'], efeito:'Some um dado de superioridade à iniciativa ou a um teste de Destreza (Furtividade), se puder agir.'},
  trocaTatica:{nome:'Finta e Troca', economia:'livre', efeito:'Troque de lugar com uma criatura voluntária a até 1,5 m, gastando esse deslocamento sem provocar ataques de oportunidade. Some o dado à CA de um dos dois até o início do seu próximo turno.'},
  interceptar:{nome:'Preparar a Arma', economia:'reacao', arma:true, efeito:'Quando uma criatura visível entra no alcance da sua arma corpo a corpo, ataque com ela. Se acertar, some o dado de superioridade ao dano.'},
  presenca:{nome:'Presença de Comando', economia:'livre', pericias:['Atuação','Intimidação','Persuasão'], efeito:'Some o dado a um teste de Carisma de Atuação, Intimidação ou Persuasão.'},
  agarrar:{nome:'Ataque de Agarrão', economia:'bonus', disputa:true, efeito:'Logo após um acerto corpo a corpo no seu turno, tente agarrar o alvo. Seu teste de Atletismo recebe o dado de superioridade.'},
  arremesso:{nome:'Arremesso Rápido', economia:'bonus', arma:true, efeito:'Saque e arremesse uma arma com a propriedade Arremesso. No acerto, some o dado de superioridade ao dano.'},
  avaliacao:{nome:'Avaliação Tática', economia:'livre', pericias:['História','Investigação','Intuição'], efeito:'Some o dado ao teste de Inteligência (História ou Investigação) ou Sabedoria (Intuição).'}
};

export const disparosArcanos = {
  banimento:{nome:'Flecha de Banimento', teste:'Carisma', falha:'Banido até o fim do próximo turno dele', tipo:'de força', dadoInicial:false},
  fascinio:{nome:'Flecha Encantadora', teste:'Sabedoria', falha:'Enfeitiçado pelo aliado escolhido', tipo:'psíquico'},
  explosao:{nome:'Flecha Explosiva', tipo:'de força', area:true},
  enfraquecimento:{nome:'Flecha Debilitante', teste:'Constituição', falha:'Metade do dano dos ataques com arma até o início do seu próximo turno', tipo:'necrótico'},
  aprisionamento:{nome:'Flecha Aprisionante', falha:'−3 m de deslocamento. No primeiro deslocamento de cada turno, sofre o dano cortante da flecha.', tipo:'de veneno'},
  perfuracao:{nome:'Flecha Perfurante', teste:'Destreza', tipo:'perfurante', substitui:true},
  perseguicao:{nome:'Flecha Perseguidora', teste:'Destreza', tipo:'de força', substitui:true},
  sombras:{nome:'Flecha Sombria', teste:'Sabedoria', falha:'Não enxerga além de 1,5 m até o início do seu próximo turno', tipo:'psíquico'}
};

export const runas = {
  nuvem:{nome:'Runa da Nuvem', economia:'reacao', alvo:true, entrada:'Total do ataque original', defesaCA:true,
    efeito:'Quando um ataque acerta você ou outra criatura a até 9 m, transfira a mesma jogada para outra criatura nesse alcance, diferente do atacante.'},
  pedra:{nome:'Runa de Pedra', economia:'reacao', alvo:true, teste:'Sabedoria',maximo:1, falha:'Enfeitiçado · incapacitado e deslocamento 0',
    efeito:'Quando uma criatura termina o turno a até 9 m, ela faz resistência de Sabedoria. Se falhar, fica enfeitiçada, incapacitada e imóvel por até 1 minuto, com novo teste no fim dos turnos.'},
  fogo:{nome:'Runa de Fogo', economia:'ataque', efeito:'Ao acertar com arma, 2d6 de fogo e resistência de Força para evitar ficar impedido. Repete o teste no fim do turno e pode sofrer fogo no começo.'},
  gelo:{nome:'Runa de Gelo', economia:'bonus', rodadas:100, efeito:'+2 aos testes de atributo e resistências de Força e Constituição por 10 minutos.'},
  colina:{nome:'Runa da Colina', economia:'bonus', nivel:7, rodadas:10, efeito:'Resistência a dano contundente, cortante e perfurante durante 1 minuto.'},
  tempestade:{nome:'Runa da Tempestade', economia:'bonus', nivel:7, rodadas:10,
    efeito:'Por 1 minuto, pode usar sua reação para impor vantagem ou desvantagem a uma jogada de ataque, teste de atributo ou resistência de uma criatura visível a até 18 m.'}
};

export const arsenalMarcial = {
  'mestre-de-batalha':[
    traço(3,'Superioridade em Combate','Escolha três manobras na ficha. A reserva de dados volta no descanso curto ou longo e é compartilhada entre as manobras.'),
    traço(3,'Estudioso da Guerra','Escolha uma proficiência com ferramentas de artesão.'),
    traço(7,'Conheça seu Inimigo','Depois de observar por 1 minuto, compare duas características de uma criatura com as suas.'),
    traço(10,'Superioridade Aprimorada','Seus dados de superioridade passam a d10 e depois a d12 no nível 18.'),
    traço(15,'Implacável','Se rolar iniciativa sem dados de superioridade, recupere um dado.')
  ],
  'cavaleiro-arcano':[
    traço(3,'Conjuração e Vínculo com Arma','Usa Inteligência e aprende magias de mago. Pode trazer uma arma vinculada à mão como ação bônus.'),
    traço(7,'Magia de Guerra','Ao usar a ação para conjurar um truque, pode atacar uma vez com arma como ação bônus.'),
    traço(10,'Golpe Místico','Um alvo acertado com arma tem desvantagem na próxima resistência contra uma magia que você conjurar antes do fim do seu próximo turno.'),
    traço(15,'Investida Arcana','Ao usar Surto de Ação, pode teleportar até 9 m, antes ou depois da ação adicional.'),
    traço(18,'Magia de Guerra Aprimorada','Magia de Guerra passa a aceitar qualquer magia conjurada com uma ação.')
  ],
  'arqueiro-arcano':[
    traço(3,'Disparo Arcano','Ao usar Atacar com arco curto ou longo, pode usar um disparo escolhido na ficha. Duas utilizações por descanso curto ou longo, uma por turno.'),
    traço(3,'Conhecimento do Arqueiro Arcano','Escolha Arcana ou Natureza e aprenda Prestidigitação ou Arte Druídica.'),
    traço(7,'Flechas Mágicas e Disparo Curvo','Suas flechas podem contar como mágicas. Ao errar com uma flecha mágica, pode redirecioná-la com ação bônus.'),
    traço(15,'Disparo Sempre Pronto','Se rolar iniciativa sem usos de Disparo Arcano, recupere um uso.'),
    traço(18,'Aprimoramento dos Disparos','Os disparos arcanos causam mais dano.')
  ],
  cavaleiro:[
    traço(3,'Marca Inabalável','Um acerto com arma corpo a corpo pode marcar. Uma marca próxima atrapalha ataques contra outros alvos e pode liberar um ataque especial no próximo turno.'),
    traço(3,'Nascido na Sela','Vantagem contra cair de montaria, aterrissagem em pé e embarque ou desembarque com menos deslocamento.'),
    traço(7,'Manobra Protetora','Use reação para adicionar 1d8 à CA contra um acerto. Se o ataque ainda acertar, o alvo tem resistência ao dano desse ataque.'),
    traço(10,'Manter a Linha','Mover-se dentro do seu alcance pode provocar ataque de oportunidade. Um acerto desse tipo zera o deslocamento do alvo no turno.'),
    traço(15,'Investida Feroz','Se avançar pelo menos 3 m em linha reta e acertar, pode derrubar o alvo após resistência de Força.'),
    traço(18,'Defensor Vigilante','Recebe uma reação especial em cada turno alheio para ataque de oportunidade.')
  ],
  samurai:[
    traço(3,'Espírito de Luta','Com ação bônus, ganha vantagem em ataques com arma até o fim do turno e PV temporários. Três usos por descanso longo.'),
    traço(7,'Cortesão Elegante','Some Sabedoria à Persuasão e ganhe proficiência em resistências de Sabedoria ou outra opção prevista pela classe.'),
    traço(10,'Espírito Incansável','Recupere um uso de Espírito de Luta se estiver sem usos ao rolar iniciativa.'),
    traço(15,'Ataque Rápido','Uma vez por turno, pode trocar vantagem por um ataque adicional contra o mesmo alvo ao usar Atacar.'),
    traço(18,'Força Antes da Morte','Use reação ao cair a 0 PV sem morrer instantaneamente para realizar um turno extra imediatamente.')
  ],
  'psi-warrior':[
    traço(3,'Poder Psiônico','Duas vezes a proficiência em dados de energia. Inclui Golpe Psiônico, Campo Protetor e Movimento Telecinético.'),
    traço(7,'Adepto Telecinético','Salto Psiônico para voo no turno e Impulso Telecinético associado ao Golpe Psiônico.'),
    traço(10,'Mente Protegida','Resistência psíquica e pode gastar um dado para encerrar amedrontado ou enfeitiçado ao terminar o turno.'),
    traço(15,'Baluarte de Força','Pode conceder meia cobertura temporária a criaturas escolhidas.'),
    traço(18,'Mestre Telecinético','Pode conjurar Telecinese com Inteligência e fazer um ataque com arma como ação bônus enquanto mantiver a concentração.')
  ],
  'rune-knight':[
    traço(3,'Entalhador de Runas','Ative runas inscritas no seu equipamento. Começa com duas escolhas e aprende mais nos níveis 7, 10 e 15.'),
    traço(3,'Poder do Gigante','Com ação bônus, cresce quando há espaço, ganha vantagem em Força e causa dano extra em um acerto por turno.'),
    traço(7,'Escudo Rúnico','Use reação para obrigar um atacante que acertou outra criatura próxima a rerrolar o d20.'),
    traço(10,'Estatura Gigantesca','Fica mais alto de forma permanente e o dado do Poder do Gigante passa a d8.'),
    traço(15,'Mestre das Runas','Pode invocar cada runa duas vezes por descanso curto ou longo.'),
    traço(18,'Colosso Rúnico','Poder do Gigante passa a d10 e pode aumentar o tamanho a Enorme e o alcance em 1,5 m.')
  ],
  'purple-dragon-knight':[
    traço(3,'Grito de Mobilização','Ao usar Retomar o Fôlego, pode curar até três aliados a até 18 m, cada um pelo seu nível de guerreiro.'),
    traço(7,'Enviado Real','Ganha proficiência e dobro da proficiência em Persuasão.'),
    traço(10,'Surto Inspirador','Ao usar Surto de Ação, pode permitir a um aliado a até 18 m atacar com a reação dele. No nível 18, pode escolher dois aliados.'),
    traço(15,'Baluarte','Ao usar Indomável em uma resistência mental, pode estender a rerrolagem a um aliado que falhou contra o mesmo efeito.')
  ],
  'cavaleiro-do-eco':[
    traço(3,'Manifestar Eco','Use ação bônus para criar o eco ou trocar de lugar com ele, gastando 4,5 m de deslocamento. Pode atacar a partir da posição dele.'),
    traço(3,'Liberar Encarnação','Uma vez por ação Atacar, faça um ataque adicional corpo a corpo da posição do eco. Usos iguais a Constituição, mínimo 1, por descanso longo.'),
    traço(7,'Avatar do Eco','Veja e ouça pelo eco durante até 10 minutos.'),
    traço(10,'Mártir das Sombras','Use reação para colocar o eco no caminho de um ataque antes da sua jogada.'),
    traço(15,'Recuperar Potencial','Se o eco for destruído por dano, pode ganhar 2d6 + Constituição PV temporários se ainda não tiver PV temporários.'),
    traço(18,'Legião de Um','Pode manter dois ecos e recuperar um uso de Liberar Encarnação se rolar iniciativa sem usos.')
  ]
};

export function limitesMarciais(id,nivel) {
  if (nivel < 3) return {};
  if (id === 'mestre-de-batalha') return {manobras:3+2*[7,10,15].filter(n=>nivel>=n).length};
  if (id === 'arqueiro-arcano') return {disparos:2+[7,10,15,18].filter(n=>nivel>=n).length};
  if (id === 'rune-knight') return {runas:2+[7,10,15].filter(n=>nivel>=n).length};
  return {};
}

export const escolhasMarciais = {manobras,disparos:disparosArcanos,runas};
export const manobrasConhecidas = ficha => [...new Set([...(ficha.escolhasMarciais.manobras || []),ficha.manobraEstilo].filter(Boolean))];
