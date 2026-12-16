import { ajustarDefesa } from './dano-magias.mjs';
import { alvoIgual, nomeAlvo } from './dano-buffs.mjs';
import { equipamentoDefensivo } from './inventario.mjs';

const p = (nivel,nome,economia,efeito,dados={})=>({nivel,nome,economia,efeito,mf:true,...dados});
const info = (nivel,nome,efeito)=>p(nivel,nome,'',efeito);
const erudito = escola=>info(2,'Erudito de '+escola,'Copiar magias desta escola para seu grimório exige metade do tempo e do ouro.');
const alvo = {alvo:true};
const magia = (nome,escola)=>({magia:nome,escola});
const efeito = (id,alvo='',dado=0,rodadas=duracoesMF[id],lados=0)=>({id,alvo,dado,rodadas,lados});
const fim = id=>({id,encerrar:true});
const area = (teste,limite=30)=>({teste,maximo:limite,areaMF:true});
const defesa = {defesaBr:true};
const entrada = rotulo=>({entrada:rotulo});
const ajuste = (recurso,alternativoSP)=>({recurso,alternativoSP});

export const elementosLinhagem = {'ácido':'Ácido · negro ou cobre','elétrico':'Elétrico · azul ou bronze',
  'de fogo':'Fogo · latão, ouro ou vermelho','de frio':'Frio · prata ou branco','de veneno':'Veneno · verde'};
export const fasesLunares = {cheia:'Lua Cheia',nova:'Lua Nova',crescente:'Lua Crescente'};
export const magiasDaFase = {cheia:'Shield',nova:'Ray of Sickness',crescente:'Color Spray'};
export const escolasDaFase = {cheia:['Abjuração','Adivinhação'],nova:['Encantamento','Necromancia'],crescente:['Ilusão','Transmutação']};
export const afinidadesDivinas = {bem:'Cure Wounds',mal:'Inflict Wounds',lei:'Bless',caos:'Bane',neutro:'Protection from Evil and Good'};
export const disciplinasPsi = {1:['Arms of Hadar','Dissonant Whispers','Mind Sliver'],3:['Calm Emotions','Detect Thoughts'],
  5:['Hunger of Hadar','Sending'],7:["Evard's Black Tentacles",'Summon Aberration'],9:["Rary's Telepathic Bond",'Telekinesis']};
export const relogioMagias = {1:['Alarm','Protection from Evil and Good'],3:['Aid','Lesser Restoration'],5:['Dispel Magic','Protection from Energy'],
  7:['Freedom of Movement','Summon Construct'],9:['Greater Restoration','Wall of Force']};
const magiasLua = {1:['Shield','Ray of Sickness','Color Spray','Sacred Flame'],3:['Lesser Restoration','Blindness/Deafness','Alter Self'],
  5:['Dispel Magic','Vampiric Touch','Phantom Steed'],7:['Death Ward','Confusion','Hallucinatory Terrain'],9:["Rary's Telepathic Bond",'Hold Monster','Mislead']};
const pedra = {escuro:'Visão no escuro de 18 m',velocidade:'Deslocamento +3 m',con:'Proficiência em resistências de Constituição',
  'ácido':'Resistência a ácido','de frio':'Resistência a frio','de fogo':'Resistência a fogo',elétrico:'Resistência a elétrico',trovejante:'Resistência a trovão'};
export const poderLunar = {cheia:'fenomenoCheia',nova:'fenomenoNova',crescente:'fenomenoCrescente'};
export const usoLunar = {cheia:'usoCheia',nova:'usoNova',crescente:'usoCrescente'};

const magos = {
  abjuracao:{
    erudito:erudito('Abjuração'),
    barreiraArcana:info(2,'Barreira Arcana','Sua primeira abjuração de círculo 1 ou superior após o descanso longo cria uma barreira de 2 × nível de Mago + Inteligência. Novas abjurações restauram 2 PV por círculo, até o máximo. Ela absorve dano antes das suas resistências.'),
    projetarBarreira:p(6,'Barreira Projetada','reacao','Use os PV da barreira para absorver o dano sofrido por outra criatura visível a até 9 m.',{...alvo,...entrada('Dano sofrido pela outra criatura')}),
    abjuracaoMaior:info(10,'Abjuração Aprimorada','Some proficiência aos testes de atributo de magias de Abjuração, como Contramágica e Dissipar Magia.'),
    resistirMagias:info(14,'Resistência à Magia','Vantagem nas resistências contra magias e resistência ao dano de magias.')
  },
  adivinhacao:{
    erudito:erudito('Adivinhação'),
    portento:info(2,'Portento','Role dois d20 ao terminar o descanso longo. Você pode substituir, antes da jogada, o d20 de um ataque, teste ou resistência de um personagem que veja. Uma substituição por turno.'),
    portentoAlheio:p(2,'Portento · Jogada de outra criatura','livre','Antes do teste, substitua o d20 da jogada de uma criatura visível por um dos valores armazenados.',{...alvo,portento:true,...entrada('Bônus na jogada')}),
    adivinhacaoEspecialista:info(6,'Adivinhação Especialista','Quando gasta um espaço de 2º círculo ou superior em Adivinhação, recupere um espaço gasto de círculo menor, até o 5º.'),
    terceiroOlho:p(10,'Terceiro Olho','acao','Escolha um benefício, válido até o próximo descanso ou até ficar incapacitado.',{recurso:'terceiroOlho',escolhas:{escuro:'Visão no escuro de 18 m',etereo:'Ver no Plano Etéreo até 18 m',ler:'Ler qualquer idioma',invisivel:'Ver criaturas e objetos invisíveis até 3 m'}}),
    portentoMaior:info(14,'Portento Maior','Passe a rolar três d20 ao terminar o descanso longo.')
  },
  conjuracao:{
    erudito:erudito('Conjuração'),
    conjuracaoMenor:p(2,'Conjuração Menor','acao','Crie um objeto inanimado não mágico que já viu, de até 90 cm e 4,5 kg, na mão ou a até 3 m. Ele desaparece após 1 hora, ao repetir a habilidade, ou se causar ou sofrer dano.',alvo),
    transposicaoBenigna:p(6,'Transposição Benigna','acao','Teletransporte-se até 9 m para um espaço visível livre ou troque de lugar com uma criatura voluntária Pequena ou Média. Recarrega quando conjura Conjuração de círculo 1 ou maior, ou no descanso longo.',{recurso:'transposicaoBenigna',alvoOpcional:true}),
    conjuracaoFocada:info(10,'Conjuração Focada','Dano não rompe sua concentração sobre magias de Conjuração.'),
    invocacoesDuraveis:info(14,'Invocações Duráveis','Cada criatura conjurada ou criada por suas magias de Conjuração recebe 30 PV temporários.')
  },
  encantamento:{
    erudito:erudito('Encantamento'),
    olharHipnotico:p(2,'Olhar Hipnótico','acao','Uma criatura a até 1,5 m que veja ou ouça você testa Sabedoria. Em falha, fica incapacitada, enfeitiçada e sem deslocamento até o fim do próximo turno, ou até sofrer dano ou perder o contato.',{...alvo,teste:'Sabedoria'}),
    manterOlhar:p(2,'Olhar Hipnótico · Manter','acao','Sustente o olhar em uma criatura que ainda cumpra os requisitos e permaneça a até 1,5 m.',{alvosEfeito:'olharHipnotico'}),
    encantoInstintivo:p(6,'Encanto Instintivo','reacao','Antes de saber o resultado do ataque contra você, obrigue o agressor visível a até 9 m a testar Sabedoria. Em falha, ataca outra criatura elegível mais próxima. Imunidade a charme impede o efeito.',{...alvo,teste:'Sabedoria',marcasBr:{imuneMF:'O agressor é imune a enfeitiçado'}}),
    dividirEncantamento:info(10,'Dividir Encantamento','Uma magia de Encantamento de 1º círculo ou superior que tenha somente um alvo pode afetar uma segunda criatura.'),
    alterarMemorias:p(14,'Alterar Memórias','livre','Ao enfeitiçar uma criatura com Encantamento, pode ocultar o encanto. Antes do fim, use uma ação para exigir Inteligência e, em falha, apagar horas iguais a 1 + Carisma, mínimo 1.',{...alvo,confirmarMF:'Conjurei um encantamento que enfeitiça esta criatura'}),
    apagarMemorias:p(14,'Alterar Memórias · Apagar Horas','acao','Antes de terminar o encanto, faça a criatura testar Inteligência.',{...alvo,teste:'Inteligência'})
  },
  evoker:{
    erudito:erudito('Evocação'),
    esculpirMagias:info(2,'Esculpir Magias','Ao conjurar Evocação que afeta criaturas visíveis, proteja até 1 + círculo delas. Elas passam na resistência e sofrem zero se o sucesso normalmente daria metade do dano.'),
    truquePotente:info(6,'Truque Potente','Criaturas que passam na resistência contra um truque seu de dano sofrem metade do dano.'),
    evocacaoPotente:info(10,'Evocação Potencializada','Some Inteligência a uma rolagem de dano de cada magia de Mago da escola de Evocação.'),
    sobrecarga:info(14,'Sobrecarga','Maximize o dano de uma magia de Mago de 1º a 5º círculo. O primeiro uso após descanso longo é gratuito. Do segundo em diante, sofra dano necrótico crescente que ignora resistência e imunidade.')
  },
  ilusao:{
    erudito:erudito('Ilusão'),
    ilusaoMenorMaior:info(2,'Ilusão Menor Aprimorada','Aprende Ilusão Menor e pode produzir imagem e som na mesma conjuração.'),
    ilusaoMaleavel:p(6,'Ilusões Maleáveis','acao','Altere uma ilusão sua visível cuja duração original seja de pelo menos 1 minuto, respeitando os limites da magia.',alvo),
    duplicataIlusoria:p(10,'Eu Ilusório','reacao','Interponha uma duplicata quando uma criatura fizer um ataque contra você. O ataque erra automaticamente.',{recurso:'duplicataIlusoria'}),
    realidadeIlusoria:p(14,'Realidade Ilusória','bonus','Torne real por 1 minuto um objeto inanimado e não mágico de uma ilusão de 1º círculo ou maior. O objeto não pode ferir diretamente.',alvo)
  },
  necromancia:{
    erudito:erudito('Necromancia'),
    colheitaSombria:p(2,'Colheita Sombria','livre','Uma vez por turno, ao matar uma criatura viva com uma magia de 1º círculo ou maior, recupere 2 × círculo, ou 3 × círculo se for Necromancia.',{...alvo,confirmarMF:'A criatura morreu pela magia e não era morto-vivo nem constructo'}),
    lacaiosMortosVivos:info(6,'Lacaios Mortos-Vivos','Animar Mortos pode criar um morto-vivo adicional. Mortos-vivos criados por suas magias de Necromancia somam seu nível de Mago aos PV máximos e sua proficiência ao dano de arma.'),
    habituadoMorte:info(10,'Habituado à Morte','Resistência a dano necrótico. Seus PV máximos não podem ser reduzidos.'),
    comandarMorto:p(14,'Comandar Morto-Vivo','acao','Um morto-vivo visível a até 18 m testa Carisma. Em falha, obedece até você usar a habilidade de novo. Inteligência 8 ou mais dá vantagem. Inteligência 12 ou mais permite repetir a resistência após cada hora.',{...alvo,teste:'Carisma',intAlvo:true}),
    repetirComandoMorto:p(14,'Comandar Morto-Vivo · Resistência Horária','livre','Após uma hora, um alvo sob comando com Inteligência 12 ou mais repete a resistência com vantagem.',{alvosEfeito:'comandarMorto',teste:'Carisma'})
  },
  transmutacao:{
    erudito:erudito('Transmutação'),
    alquimiaMenor:p(2,'Alquimia Menor','livre','Em blocos de 10 minutos, transforme pequenas quantidades de madeira, pedra comum, ferro, cobre ou prata em outro material da lista. O efeito dura 1 hora ou até perder a concentração.',alvo),
    pedraTransmutador:p(6,'Pedra do Transmutador · Escolher benefício','livre','Faça a pedra em 8 horas. Escolha seu benefício ao criá-la ou ao conjurar Transmutação de círculo 1 ou maior enquanto a tiver.',{escolhas:pedra,confirmarMF:'Terminei de criar a pedra ou conjurei a Transmutação exigida',marcasBr:{incluiEu:'A pedra está comigo'}}),
    metamorfoMago:p(10,'Metamorfo · Polimorfia','acao','Conjure Polimorfia gratuitamente em si, assumindo forma de besta de ND 1 ou menor.',{recurso:'metamorfoMago',...magia('Polymorph','Transmutação')}),
    mestreTransmutador:p(14,'Mestre Transmutador','acao','Destrua a pedra e escolha cura completa e remoção de males, Ressuscitar Mortos, restaurar juventude ou transmutar um objeto.',{exige:'pedraTransmutador',alvoOpcional:true,escolhas:{cura:'Restauração Panaceia',vida:'Ressuscitar Mortos',juventude:'Restaurar Juventude',objeto:'Transformação Maior'},marcasBr:{incluiEu:'O efeito de cura é para mim'}})
  },
  'mago-de-guerra':{
    deflexaoArcana:p(2,'Deflexão Arcana','reacao','Depois de ser acertado ou falhar numa resistência, some +2 à CA contra aquele ataque ou +4 ao teste. Até o fim do próximo turno, só pode conjurar truques.',{...entrada('Resultado da jogada a comparar'),compararMF:true,escolhas:{ca:'Ataque contra minha CA',teste:'Minha resistência falhou'}}),
    raciocinioTatico:info(2,'Raciocínio Tático','Some Inteligência à iniciativa.'),
    surtoPoder:info(6,'Surto de Poder','Comece com um surto após descanso longo, e recupere um no descanso curto se estiver sem. Receba um ao interromper ou dissipar uma magia com sucesso, até seu modificador de Inteligência. Gaste um para somar dano de força igual à metade do nível de Mago a um alvo, uma vez por turno.'),
    colherSurtoPoder:p(6,'Surto de Poder · Absorver','livre','Confirme que a Contramágica ou Dissipar Magia encerrou uma magia. Registre o surto recuperado.',{confirmarMF:'Encerrei uma magia com Contramágica ou Dissipar Magia'}),
    magiaDuravel:info(10,'Magia Durável','Enquanto mantém concentração em uma magia, some +2 à CA e a todas as resistências.'),
    mantoDefletor:info(14,'Manto Defletor','Ao usar Deflexão Arcana, até três criaturas escolhidas a até 18 m podem sofrer dano de força igual à metade de seu nível de Mago.')
  },
  bladesinging:{
    treinamentoLamina:info(2,'Treinamento em Guerra e Canção','Proficiência em armaduras leves, Atuação e uma arma corpo a corpo de uma mão escolhida.'),
    cancaoLamina:p(2,'Canção da Lâmina','bonus','Por 1 minuto, some Inteligência à CA e às resistências para manter concentração, +3 m de caminhada e vantagem em Acrobacia. Termina cedo se usar escudo, armadura média ou pesada, ficar incapacitado ou atacar com duas mãos.',{recurso:'cancaoLamina'}),
    ataqueLamina:info(6,'Ataque Extra','Pode fazer dois ataques ao Atacar ou substituir um deles por um truque de uma ação.'),
    truqueLamina:p(6,'Atacar · Substituir um Ataque por Truque','acao','Conjure um de seus truques de uma ação na ação Atacar e conserve os ataques restantes.',{truqueLamina:true}),
    cancaoDefesa:p(10,'Canção da Defesa','reacao','Em Canção da Lâmina, gaste um espaço para reduzir o dano em cinco vezes seu círculo.',{exige:'cancaoLamina',slotMinimoMP:1,...entrada('Dano recebido antes desta redução')}),
    cancaoVitoria:info(14,'Canção da Vitória','Some Inteligência, mínimo +1, ao dano de ataques com arma corpo a corpo durante a Canção.')
  },
  'order-of-scribes':{
    penaMagica:p(2,'Pena de Mago','bonus','Crie a pena que escreve sem tinta e permite copiar magias ao grimório em 2 minutos por círculo.'),
    grimorioDesperto:info(2,'Grimório Desperto','Com o livro em mãos, pode trocar o tipo de dano de uma magia de Mago por um tipo presente em outra magia do grimório do círculo do espaço gasto. Um ritual por descanso longo pode usar o tempo normal.'),
    ritualEscriba:p(2,'Grimório Desperto · Ritual Acelerado','livre','Registre o uso diário de um ritual de Mago pelo seu tempo normal de conjuração, sem espaço.',{recurso:'ritualEscriba',escolherMagiaMF:'ritual'}),
    manifestarMente:p(6,'Manifestar Mente','bonus','Manifeste a mente do grimório em espaço livre a até 18 m. Ela vê e ouve. Pode servir de origem de magias de Mago até seu bônus de proficiência por descanso longo.',{recurso:'manifestarMente',slotMinimoMP:1}),
    moverMente:p(6,'Mover a Mente Manifestada','bonus','Mova a mente até 9 m para espaço visível livre. Desaparece se ficar a mais de 90 m de você.',{exige:'manifestarMente'}),
    pergaminhoEscriba:p(10,'Mestre Escriba · Usar Pergaminho','acao','Use o pergaminho pessoal preparado no descanso longo, com uma magia do grimório de 1º ou 2º círculo e tempo de uma ação. O pergaminho aumenta o círculo em um.',{recurso:'pergaminhoEscriba',escolherMagiaMF:'pergaminho'}),
    unoPalavra:p(14,'Uno com a Palavra','reacao','Com a mente manifestada, dispense-a e evite todo o dano desta instância. Role 3d6. Magias de Mago que somem esse número de círculos desaparecem do livro por 1d6 descansos longos.',{recurso:'unoPalavra',exige:'manifestarMente',...entrada('Dano a evitar')})
  },
  'magia-da-cronurgia':{
    deslocarCronal:p(2,'Deslocamento Cronal','reacao','Após ver o resultado, obrigue uma criatura visível a até 9 m a rerrolar um ataque, teste ou resistência. Ela usa o novo resultado.',{recurso:'deslocarCronal',...alvo,...entrada('Bônus na jogada'),compararMF:true}),
    percepcaoTemporal:info(2,'Consciência Temporal','Some Inteligência à iniciativa.'),
    estaseMomentanea:p(6,'Estase Momentânea','acao','Uma criatura visível Grande ou menor a até 18 m testa Constituição. Em falha, fica incapacitada e sem deslocamento até o fim do seu próximo turno ou até tomar dano.',{recurso:'estaseMomentanea',...alvo,teste:'Constituição'}),
    suspensaoArcana:info(10,'Suspensão Arcana','Ao conjurar com espaço de até 4º círculo, pode guardar a magia numa esfera por 1 hora. Um uso por descanso curto ou longo. Quem soltar precisa usar uma ação e assume a concentração, usando a sua CD e bônus de ataque.'),
    liberarEsfera:p(10,'Suspensão Arcana · Liberar Esfera','acao','Libere a magia guardada sem gastar outro espaço.',{exige:'esferaArcana',magiaGuardada:true}),
    futuroConvergente:p(14,'Futuro Convergente','reacao','Fixe o resultado de um ataque, teste ou resistência em sucesso ou falha. Receba um nível de exaustão.',{...alvo,escolhas:{sucesso:'Garantir sucesso',falha:'Garantir falha'},compararMF:true})
  },
  'magia-da-graviturgia':{
    ajustarDensidade:p(2,'Ajustar Densidade','acao','Por 1 minuto, com concentração, divida ou dobre o peso de um alvo. Leve ganha 3 m, pula o dobro e tem desvantagem em Força. Pesado perde 3 m e tem vantagem em Força.',{...alvo,escolhas:{leve:'Reduzir à metade',pesado:'Dobrar'},marcasBr:{incluiEu:'Aplicar em mim'}}),
    pocoGravidade:info(6,'Poço Gravitacional','Pode mover em 1,5 m uma criatura voluntária, atingida pela magia ou que falhou em sua resistência contra ela.'),
    atracaoViolenta:p(10,'Atração Violenta','reacao','Acrescente 1d10 do tipo da arma ao acerto de outra criatura ou 2d10 contundente à queda de uma criatura.',{recurso:'atracaoViolenta',...alvo,...defesa,escolhas:{arma:'Acerto de arma',queda:'Queda'},tipoMF:true,marcasBr:{criticoMF:'O acerto foi crítico'}}),
    horizonteEventos:p(14,'Horizonte de Eventos','acao','Por 1 minuto em concentração, inimigos a até 9 m testam Força no início dos turnos deles. Um uso gratuito por descanso longo ou um espaço de 3º círculo ou superior.',{recurso:'horizonteEventos',slotMinimoMP:3}),
    pulsoHorizonte:p(14,'Horizonte de Eventos · Turno do Inimigo','livre','Falha em Força causa 2d10 de força e reduz deslocamento a 0 até o próximo turno do inimigo. Em sucesso, ele sofre metade do dano e se move com custo triplicado neste turno.',{exige:'horizonteEventos',...alvo,...defesa,teste:'Força'})
  }
};

const feiticeiros = {
  'draconic-sorcery':{
    ancestralDraconico:info(1,'Ancestral Dracônico','Escolha o tipo de dano ligado ao seu ancestral. Aprende Dracônico e dobra proficiência quando ela se aplica a um teste de Carisma ao interagir com dragões.'),
    resilienciaDraconica:info(1,'Resiliência Dracônica','Sem armadura, sua CA base pode ser 13 + Destreza. Cada nível de Feiticeiro soma 1 aos PV máximos da ficha.'),
    afinidadeElemental:info(6,'Afinidade Elemental','Some Carisma a uma rolagem de dano de uma magia que cause o tipo do ancestral. Ao conjurá-la, pode gastar 1 ponto de feitiçaria para resistir a esse dano por 1 hora.'),
    asasLinhagem:p(14,'Asas de Dragão','bonus','Crie ou recolha as asas. O voo é igual ao seu deslocamento de caminhada. Armadura ou roupas só funcionam com asas se as acomodarem.'),
    presencaDraconica:p(18,'Presença Dracônica','acao','Com 5 pontos e concentração, emane aura de 18 m por até 1 minuto. Inimigos que iniciem o turno nela testam Sabedoria contra encanto ou medo.',{sp:5,escolhas:{medo:'Medo',encanto:'Encanto'}}),
    presencaDraconicaTeste:p(18,'Presença Dracônica · Turno do Inimigo','livre','Um alvo hostil na aura testa Sabedoria. Se passar, fica imune à sua aura por 24 horas.',{exige:'presencaDraconica',...alvo,teste:'Sabedoria'})
  },
  'magia-selvagem':{
    surtoMagia:p(1,'Surto de Magia Selvagem','livre','Após uma magia de Feiticeiro de 1º círculo ou maior, role o d20 quando o mestre pedir. Com 1, role o d100. Se o mestre disparar Marés do Caos, vá direto ao d100 e recupere Marés.',{escolhas:{teste:'Teste de surto · d20',mares:'O mestre disparou Marés do Caos',repetir:'Repetir pela tabela no início do turno'}}),
    maresCaos:info(1,'Marés do Caos','Use vantagem em uma jogada sua de ataque, teste de atributo ou resistência. Recupera no descanso longo ou quando o mestre provocar um surto após uma magia elegível.'),
    dobrarSorte:p(6,'Dobrar a Sorte','reacao','Gaste 2 pontos para somar ou subtrair 1d4 de uma jogada de outra criatura visível antes de suas consequências.',{sp:2,...alvo,...entrada('Total da jogada original'),compararMF:true,escolhas:{somar:'Somar 1d4',subtrair:'Subtrair 1d4'}}),
    caosControlado:info(14,'Caos Controlado','Role dois d100 na tabela de Magia Selvagem e escolha um dos resultados.'),
    escolherCaos:p(14,'Caos Controlado · Escolher Resultado','livre','Aplique um dos dois resultados rolados.',{exige:'escolherCaos',opcoesCaos:true}),
    resolverSurtoMagia:p(1,'Surto · Resolver Magia ou Dano','livre','Resolva a magia ou o efeito de dano que apareceu na tabela. O surto não gasta espaços, ignora Metamagia e não exige concentração.',{exige:'resolverSurtoMagia',surtoPendente:true,...area('da magia')}),
    saltoSelvagem:p(1,'Surto · Teletransporte','bonus','Se o surto concedeu esta opção, teletransporte-se até 6 m a um espaço visível e livre.',{exige:'surtoTeleporte'}),
    bombardeio:info(18,'Bombardeio Mágico','Uma vez por turno, se um dado de dano da magia sair no máximo, role outro dado igual e some o novo resultado.')
  },
  'alma-favorecida':{
    magiaDivina:info(1,'Magia Divina','Pode aprender e conjurar magias da lista do Clérigo como magias de Feiticeiro. A afinidade também concede uma magia adicional.'),
    favorDeuses:info(1,'Favorecido pelos Deuses','Quando erra um ataque ou falha em uma resistência, pode somar 2d4. Recupera no descanso curto ou longo.'),
    favorDeusesExterno:p(1,'Favorecido pelos Deuses · Jogada registrada','livre','Some 2d4 ao total de um ataque que errou ou de uma resistência que falhou.',{recurso:'favorDeuses',...entrada('Total da jogada original'),compararMF:true}),
    curaPotente:info(6,'Cura Potencializada','Uma vez por turno, gaste 1 ponto para rerrolar qualquer quantidade dos dados de cura de uma magia sua ou de aliado a até 1,5 m.'),
    formaAngelical:p(14,'Forma Angelical','bonus','Crie ou recolha asas espectrais. Com elas, você voa a 9 m.'),
    recuperacaoSobrenatural:p(18,'Recuperação Sobrenatural','bonus','Se estiver abaixo da metade dos PV, recupere metade dos PV máximos.',{recurso:'recuperacaoSobrenatural'})
  },
  'adepto-das-sombras':{
    olhosEscuridao:info(1,'Olhos da Escuridão','Tem visão no escuro de 36 m. No nível 3, aprende Escuridão. Se gastar 2 pontos de feitiçaria para conjurá-la, pode ver pela escuridão que ela cria.'),
    forcaSepultura:info(1,'Força da Sepultura','Ao cair a 0 PV, teste Carisma com CD 5 + o dano sofrido. Com sucesso, fique com 1 PV. Não funciona contra dano radiante ou crítico. Só um sucesso por descanso longo.'),
    caoMauAgouro:p(6,'Cão de Mau Agouro','bonus','Gaste 3 pontos para invocar um cão contra uma criatura visível a até 36 m. Enquanto o cão estiver adjacente à presa, ela tem desvantagem contra suas magias.',{sp:3,...alvo}),
    mordidaCao:p(6,'Cão de Mau Agouro · Mordida','livre','No turno do cão, faça uma mordida contra a presa. +5 para acertar, 2d6 + 3 perfurante e teste de Força CD 13 contra queda.',{alvosEfeito:'caoMauAgouro',compararMF:true,...defesa,teste:'Força'}),
    caminharSombras:p(14,'Caminhar nas Sombras','bonus','Teletransporte-se entre espaços visíveis em penumbra ou escuridão a até 36 m.',{confirmarMF:'Origem e destino estão em penumbra ou escuridão'}),
    formaUmbral:p(18,'Forma Umbral','bonus','Gaste 6 pontos para atravessar sólidos e resistir a todo dano exceto força e radiante, por 1 minuto.',{sp:6}),
    terminarUmbral:p(18,'Forma Umbral · Encerrar','bonus','Encerre a transformação sombria.',{exige:'formaUmbral'}),
    danoUmbral:p(18,'Forma Umbral · Dano no Sólido','livre','Se terminar seu turno dentro de um objeto, sofra 5 de força.',{exige:'formaUmbral'})
  },
  'feiticeiro-da-tempestade':{
    idiomaVento:info(1,'Falante do Vento','Aprende Primordial e pode conversar com falantes de seus dialetos.'),
    magiaTempestuosa:p(1,'Magia Tempestuosa','bonus','Voe até 3 m imediatamente antes ou depois de conjurar uma magia de círculo 1 ou maior, sem provocar ataques de oportunidade.',{confirmarMF:'Conjurei a magia agora ou vou conjurá-la imediatamente'}),
    coracaoTempestade:info(6,'Coração da Tempestade','Resiste a elétrico e trovão. Quando começa a conjurar uma magia de círculo 1 ou maior que cause um desses tipos, criaturas escolhidas a até 3 m sofrem metade de seu nível de Feiticeiro.'),
    deterChuva:p(6,'Guia da Tempestade · Deter Chuva','acao','Pare a chuva em um raio de 6 m de você. Encerre o efeito com ação bônus.'),
    guiarVento:p(6,'Guia da Tempestade · Guiar Vento ou Chuva','bonus','Mude a direção do vento em um raio de 30 m até o fim do próximo turno ou encerre a proteção contra chuva.',{escolhas:{vento:'Guiar vento',chuva:'Encerrar proteção contra chuva'}}),
    furiaTempestade:p(14,'Fúria da Tempestade','reacao','Se for acertado corpo a corpo, cause dano elétrico igual ao seu nível de Feiticeiro. O agressor testa Força ou é empurrado até 6 m.',{...alvo,...defesa,teste:'Força'}),
    almaVento:info(18,'Alma do Vento','Imunidade a dano elétrico e trovejante e deslocamento de voo de 18 m.'),
    partilharVento:p(18,'Alma do Vento · Compartilhar Voo','acao','Por uma hora, você e até 3 + Carisma aliados elegíveis ganham voo de 9 m. Enquanto isso, o seu voo maior é reduzido a 9 m.',{recurso:'partilharVento',qtdMF:'Aliados que recebem voo'})
  },
  'aberrant-mind':{
    magiasPsi:info(1,'Magias Psiônicas','Aprenda as magias adicionais da origem. A troca permitida ao subir de nível deve ser de Adivinhação ou Encantamento e manter o círculo original.'),
    falaTelepatica:p(1,'Fala Telepática','bonus','Vincule uma criatura visível a até 9 m por minutos iguais ao seu nível de Feiticeiro.',alvo),
    feiticariaPsi:info(6,'Feitiçaria Psiônica','Conjure magias de círculo 1 ou superior da lista psiônica usando pontos iguais ao círculo base, sem gasto de espaço.'),
    defesasPsi:info(6,'Defesas Psíquicas','Resistência a dano psíquico e vantagem contra medo e encanto.'),
    revelacaoCarne:p(14,'Revelação na Carne','bonus','Gaste 1 ponto por benefício para voar, nadar, ver invisíveis ou tornar-se maleável durante 10 minutos.',
      {variosMF:{voar:'Voar e pairar',nadar:'Nadar ao dobro da caminhada e respirar debaixo d’água',ver:'Ver invisíveis a até 18 m',moldar:'Atravessar frestas e escapar de contenção'}}),
    implosaoAberrante:p(18,'Implosão Distorcida','acao','Teletransporte-se até 36 m. Na origem, criaturas a até 9 m testam Força. Em falha sofrem 3d10 de força e são puxadas. Em sucesso sofrem metade e não se movem.',{...ajuste('implosaoAberrante',5),...area('Força')})
  },
  'clockwork-soul':{
    magiasOrdem:info(1,'Magia da Ordem','Aprende magias adicionais, com trocas de mesmo círculo por Abjuração ou Transmutação de Feiticeiro, Bruxo ou Mago.'),
    restaurarEquilibrio:p(1,'Restaurar Equilíbrio','reacao','Antes de um d20 ser rolado com vantagem ou desvantagem a até 18 m, cancele esse modo e faça uma jogada normal.',{recurso:'restaurarEquilibrio',...alvo,...entrada('Bônus na jogada'),compararMF:true}),
    bastiaoLei:p(6,'Bastião da Lei','acao','Gaste até 5 pontos para proteger uma criatura. Ela gasta os d8 da barreira para reduzir o próprio dano até seu próximo descanso longo ou nova ativação.',{...alvo,sp:1,spMax:5,marcasBr:{incluiEu:'O bastião é para mim'}}),
    consumirBastiao:p(6,'Bastião da Lei · Absorver Dano','livre','A criatura protegida gasta dados do bastião, sem gastar reação. Subtraia o resultado dos dados do dano.',{alvosEfeito:'bastiaoLei',...entrada('Dano antes da redução'),qtdMF:'Dados de proteção usados'}),
    transeOrdem:p(14,'Transe da Ordem','bonus','Por 1 minuto, seus d20 de ataques, resistências e testes podem ter mínimo 10 e ataques contra você perdem a vantagem.',ajuste('transeOrdem',5)),
    cavalgadaMecanica:p(18,'Cavalgada Mecânica','acao','Distribua 100 PV de cura. A cavalgada também repara objetos e encerra magias de até 6º círculo em alvos escolhidos no cubo de 9 m.',
      {...ajuste('cavalgadaMecanica',7),...entrada('Quantos dos 100 PV aplicar em mim')})
  },
  'feiticaria-lunar':{
    fasesEmbodimento:info(1,'Encarnação Lunar','Ao fim de descanso longo, escolha a fase. Você conhece as magias adicionais das três fases e pode conjurar a magia de 1º círculo da fase atual sem espaço, dentro do limite diário.'),
    fogoLunar:info(1,'Fogo Lunar','Chama Sagrada pode atingir dois alvos ao alcance que estejam a até 1,5 m um do outro.'),
    bencaosLua:info(6,'Bênçãos Lunares','Reduza em 1 ponto a Metamagia da escola da fase atual, até proficiência vezes por descanso longo.'),
    mudarFase:p(6,'Crescer e Minguar','bonus','Mude de fase por 1 ponto de feitiçaria. A partir deste nível, cada fase tem seu próprio uso gratuito da magia de 1º círculo.',{sp:1,escolhas:fasesLunares,marcasBr:{juntoFenomeno:'Usar também o fenômeno da nova fase'}}),
    faseInicial:p(1,'Fase Lunar · Escolher no Descanso','livre','Escolha a fase no final de um descanso longo.',{recurso:'faseInicial',escolhas:fasesLunares}),
    poderLua:info(14,'Fortalecimento Lunar','Lua Cheia melhora percepção e investigação na luz gerada. Lua Nova dá vantagem em Furtividade e dificulta ataques contra você quando estiver na escuridão. Lua Crescente resiste a necrótico e radiante.'),
    luzLua:p(14,'Lua Cheia · Alternar Luz','bonus','Em Lua Cheia, emita ou apague sua luz lunar de 3 m.'),
    fenomenoLunar:p(18,'Fenômeno Lunar','bonus','Lua Cheia cega alvos e cura 3d8 num alvo. Lua Nova causa 3d10 necrótico em falhas de Destreza e deixa você invisível. Lua Crescente teletransporta e protege você e um aliado.',{lunar:true,...area('da fase'),marcasBr:{incluiEu:'A cura de Lua Cheia é para mim'}})
  }
};

export const duracoesMF = {
  barreiraArcana:null,portentoUm:null,portentoDois:null,portentoTres:null,portentoTurno:1,terceiroOlho:null,conjuracaoMenor:600,
  olharHipnotico:2,alterarMemorias:10,realidadeIlusoria:10,comandarMorto:null,pedraTransmutador:null,pedraDestruida:null,
  deflexaoArcana:2,surtoPoder:null,cancaoLamina:10,penaMagica:null,manifestarMente:null,pergaminhoEscriba:null,livroPerdeuMagias:null,
  estaseMomentanea:2,esferaArcana:600,ajustarDensidade:10,horizonteEventos:10,presencaDraconica:10,asasLinhagem:null,
  resistenciaLinhagem:600,escolherCaos:1,surtoRepetido:10,surtoVigor:10,surtoEscudo:10,surtoResistencia:10,
  surtoDesvantagem:10,surtoMaximo:10,surtoTeleporte:10,surtoVoo:100,surtoInvisivel:10,surtoAcelera:10,surtoAcao:1,
  surtoPlanta:1,surtoPercepcao:10,surtoPerfurante:10,surtoAstral:2,surtoReencarnar:10,surtoTamanho:10,
  resolverSurtoMagia:2,
  surtoOlhos:10,formaAngelical:null,caoMauAgouro:50,formaUmbral:10,olhosNaSombra:100,deterChuva:null,guiarVento:2,partilharVento:600,
  falaTelepatica:200,revelacaoCarne:100,bastiaoLei:null,transeOrdem:10,faseLunar:null,luzLua:null,luaNovaOculta:2,luaCrescenteResiste:1,
  conjuracaoIlusoria:10,bombardeioTurno:1,magiaPotenteTurno:1,curaPotenteTurno:1
};

export function habilidadesDaSubclasseMF(classe,id,anteriores) {
  const lista=classe==='mago'?magos[id]:classe==='feiticeiro'?feiticeiros[id]:null;
  return lista?Object.values(lista).map(({nivel,nome,efeito})=>({nivel,nome,efeito})):anteriores;
}

export const normalizarEscolhasMF = dados => ({
  ancestral:Object.hasOwn(elementosLinhagem,dados?.ancestral)?dados.ancestral:'de fogo',
  afinidade:Object.hasOwn(afinidadesDivinas,dados?.afinidade)?dados.afinidade:'bem',
  fase:Object.hasOwn(fasesLunares,dados?.fase)?dados.fase:'cheia',
  armaLamina:typeof dados?.armaLamina==='string'?dados.armaLamina.slice(0,32):'curta',
  trocas:Object.fromEntries(Object.entries(dados?.trocas||{}).filter(([k,v])=>
    typeof v==='string'&&[...Object.values(disciplinasPsi).flat(),...Object.values(relogioMagias).flat()].includes(k)).slice(0,12))
});

export function magiasDaOrigemMF(id,nivel,subclasse,ficha,catalogo) {
  const tabela=id==='feiticeiro'? ({
    'adepto-das-sombras':{3:['Darkness']},'alma-favorecida':{1:[afinidadesDivinas[ficha.escolhasMF.afinidade]]},
    'aberrant-mind':disciplinasPsi,'clockwork-soul':relogioMagias,'feiticaria-lunar':magiasLua
  })[subclasse] : id==='mago'?({ilusao:{2:['Minor Illusion']},necromancia:{6:['Animate Dead']},transmutacao:{10:['Polymorph']}})[subclasse]:null;
  const escolas=subclasse==='aberrant-mind'?['Adivinhação','Encantamento']:
    subclasse==='clockwork-soul'?['Abjuração','Transmutação']:[];
  const escolhidas=Object.entries(tabela||{}).filter(([n])=>Number(n)<=nivel).flatMap(([,nomes])=>nomes)
    .map(nome=>{
      const original=catalogo.find(m=>m.original===nome);
      const troca=escolas.length&&catalogo.find(m=>m.id===ficha.escolhasMF.trocas[nome]);
      return troca&&original&&original.nivel>0&&troca.nivel===original.nivel&&escolas.includes(troca.escola)&&
        troca.classes.some(c=>['mago','bruxo','feiticeiro'].includes(c))?troca:original;
    }).filter(Boolean);
  return new Set(escolhidas.map(m=>m.id));
}

export function poderesMF(r,ficha) {
  const m=r.porClasse.mago, f=r.porClasse.feiticeiro;
  return Object.fromEntries([[m,magos],[f,feiticeiros]].flatMap(([c,t])=>Object.entries(t[c?.subclasseId]||{})
    .filter(([,p])=>p.economia&&c.nivel>=p.nivel).map(([k,p])=>[k,{...p,origemMF:c.id}])));
}

export function reservasMF(r,incluir) {
  const int=Math.max(1,r.mods.int);
  const lista={
    adivinhacao:[['terceiroOlho','Terceiro Olho',10,1,true]],
    conjuracao:[['transposicaoBenigna','Transposição Benigna',6,1]],
    evoker:[['sobrecarga','Usos de Sobrecarga',14,20]],
    ilusao:[['duplicataIlusoria','Eu Ilusório',10,1,true]],
    transmutacao:[['metamorfoMago','Polimorfia de Metamorfo',10,1,true]],
    bladesinging:[['cancaoLamina','Canção da Lâmina',2,r.prof]],
    'order-of-scribes':[['ritualEscriba','Ritual Acelerado',2,1],['manifestarMente','Manifestar Mente',6,1],
      ['conjurarDaMente','Conjurar pela Mente',6,r.prof],['pergaminhoEscriba','Pergaminho do Escriba',10,1],['unoPalavra','Uno com a Palavra',14,1]],
    'magia-da-cronurgia':[['deslocarCronal','Deslocamento Cronal',2,2],['estaseMomentanea','Estase Momentânea',6,int],
      ['suspensaoArcana','Suspensão Arcana',10,1,true]],
    'magia-da-graviturgia':[['atracaoViolenta','Atração Violenta',10,int],['horizonteEventos','Horizonte de Eventos',14,1]],
    'magia-selvagem':[['maresCaos','Marés do Caos',1,1]],
    'alma-favorecida':[['favorDeuses','Favorecido pelos Deuses',1,1,true],['recuperacaoSobrenatural','Recuperação Sobrenatural',18,1]],
    'adepto-das-sombras':[['forcaSepultura','Força da Sepultura',1,1]],
    'feiticeiro-da-tempestade':[['partilharVento','Compartilhar Voo',18,1,true]],
    'aberrant-mind':[['implosaoAberrante','Implosão Distorcida',18,1]],
    'clockwork-soul':[['restaurarEquilibrio','Restaurar Equilíbrio',1,r.prof],['transeOrdem','Transe da Ordem',14,1],['cavalgadaMecanica','Cavalgada Mecânica',18,1]],
    'feiticaria-lunar':[['faseInicial','Escolha Lunar do Descanso',1,1],['usoCheia','Magia gratuita · Lua Cheia',1,1],
      ['usoNova','Magia gratuita · Lua Nova',1,1],['usoCrescente','Magia gratuita · Lua Crescente',1,1],['bencaosLua','Bênçãos Lunares',6,r.prof],
      ['fenomenoCheia','Fenômeno · Lua Cheia',18,1],['fenomenoNova','Fenômeno · Lua Nova',18,1],['fenomenoCrescente','Fenômeno · Lua Crescente',18,1]]
  };
  for(const c of [r.porClasse.mago,r.porClasse.feiticeiro]) for(const [k,n,nivel,max,curto] of lista[c?.subclasseId]||[])
    if(c.nivel>=nivel) incluir(k,n,max,curto);
}

export const idsPortento=['portentoUm','portentoDois','portentoTres'];
export const faseAtual = (ficha,efeitos)=>efeitos.faseLunar?.alvo || ficha.escolhasMF.fase;
export const rolarPortentos = (m,rng) => m?.subclasseId==='adivinhacao' ? Object.fromEntries(idsPortento
  .slice(0,m.nivel>=14?3:2).map(id=>[id,{rodadas:null,dado:dado(20,rng)}])):{};
export const lerSurtoPoder = (r,e)=>Math.min(Math.max(1,r.mods.int),e.surtoPoder?.dado || 0);
export const focosMF = ['ajustarDensidade','horizonteEventos','presencaDraconica'];
const dado = (lados,rng)=>1+Math.floor(rng()*lados);
const dados = (q,lados,rng)=>Array.from({length:q},()=>dado(lados,rng));
const soma = ns=>ns.reduce((a,v)=>a+v,0);
const inteiro = (valor,min,max,padrao=min)=>valor!==''&&Number.isFinite(Number(valor))?
  Math.min(max,Math.max(min,Math.trunc(Number(valor)))):padrao;
const registro = (nome,estado,detalhe)=>({nome,estado,detalhe,valor:0});
const chaveAlvo = (id,alvo)=>id+':'+alvo.toLocaleLowerCase('pt-BR');
const def = (pontos,defesa)=>ajustarDefesa(Math.max(0,pontos),defesa);

export function custosOrigemMF(ficha,r,efeitos,recursos,magia,origem,sp) {
  if(origem!=='feiticeiro'||!magia.nivel) return [];
  const c=r.porClasse.feiticeiro;
  if(!c) return [];
  if(c.subclasseId==='aberrant-mind' && c.nivel>=6 && sp>=magia.nivel && c.magiasOrigemMF?.has(magia.id)) return ['origem-psi'];
  if(c.subclasseId==='adepto-das-sombras' && c.nivel>=3 && magia.original==='Darkness' && sp>=2) return ['origem-sombra'];
  const fase=faseAtual(ficha,efeitos);
  return c.subclasseId==='feiticaria-lunar'&&magiasDaFase[fase]===magia.original&&recursos[usoLunar[fase]]?.saldo>0?
    ['origem-lua']:[];
}

export function avisoPoderMF(id,p,ctx) {
  const {ficha,r,efeitos,sp,turno,recursos}=ctx;
  if(p.sp && sp<p.sp) return 'Faltam pontos de feitiçaria.';
  if(id==='projetarBarreira'&&!efeitos.barreiraArcana?.dado) return 'A barreira precisa ter PV para ser projetada.';
  if (id==='cancaoLamina') {
    const defesa = equipamentoDefensivo(ficha);
    if (defesa.armaduraPesada || defesa.armaduraMedia || defesa.usaEscudo) return 'Remova o escudo e a armadura média ou pesada.';
  }
  if(id==='cancaoLamina' && efeitos.cancaoLamina) return 'A Canção da Lâmina já está ativa.';
  if(id==='manifestarMente' && efeitos.manifestarMente) return 'A mente já está manifestada.';
  if(id==='recuperacaoSobrenatural' && ficha.pv*2>=ficha.pvMax) return 'Você precisa ter menos de metade dos PV.';
  if(id==='pedraTransmutador' && efeitos.pedraDestruida) return 'Termine um descanso longo antes de refazer a pedra.';
  if(id==='consumirBastiao' && !(efeitos.bastiaoLei?.dado>0)) return 'O bastião está sem dados de proteção.';
  if(id==='luzLua'&&faseAtual(ficha,efeitos)!=='cheia') return 'A luz está disponível em Lua Cheia.';
  if(p.lunar && recursos[poderLunar[faseAtual(ficha,efeitos)]]?.saldo<=0 && sp<5) return 'O uso gratuito desta fase acabou. Faltam 5 pontos de feitiçaria.';
  if(p.portento && (efeitos.portentoTurno || !idsPortento.some(id=>efeitos[id]?.dado))) return 'Portento indisponível neste turno.';
  if(id==='surtoMagia'&&!ctx.magiasLancadas.some(a=>a.origemConjuracao==='feiticeiro'&&a.magiaNivel>0)&&!efeitos.surtoRepetido)
    return 'Conjure primeiro uma magia de Feiticeiro de 1º círculo ou maior.';
  if(id==='surtoMagia'&&turno?.danos?.some(l=>l.origemPoder===id)) return 'O surto já foi verificado neste turno.';
  if(id==='colherSurtoPoder' && !ctx.magiasLancadas.some(a=>!a.resolveuContramagiaMF&&['Counterspell','Dispel Magic'].includes(a.magiaOriginalMF)) )
    return 'Registre uma Contramágica ou Dissipar Magia antes de colher o surto.';
  if(id==='colherSurtoPoder' && turno?.danos?.some(l=>l.origemPoder===id)) return 'O surto dessa conjuração já foi registrado.';
  if(id==='colheitaSombria'&&!ctx.magiasLancadas.some(a=>a.magiaNivel>0) && !turno?.danos?.some(l=>l.danoMagiaNivelMF>0))
    return 'Registre o dano de uma magia de 1º círculo ou superior primeiro.';
  if(id==='colheitaSombria'&&turno?.danos?.some(l=>l.origemPoder===id)) return 'A Colheita Sombria já foi usada neste turno.';
  if(id==='repetirComandoMorto'&&efeitos.comandarMorto?.dado<12) return 'Somente um morto-vivo com Inteligência 12 ou maior repete a resistência.';
  return '';
}

const eventosSelvagens = [
  ['Repita na tabela no início dos turnos por 1 minuto; ignore este mesmo resultado.','surtoRepetido'],
  ['Enxergue criaturas invisíveis na sua linha de visão por 1 minuto.','surtoOlhos'],
  ['Um modron controlado pelo mestre aparece por 1 minuto.'],
  ['Bola de Fogo de 3º círculo, centrada em você.','magia','Fireball',3],
  ['Mísseis Mágicos de 5º círculo.','magia','Magic Missile',5],
  ['A altura muda em 1d10 polegadas, diminuindo em ímpar ou aumentando em par.','altura'],
  ['Confusão centrada em você.','magia','Confusion',4],
  ['Recupere 5 PV no início de cada turno por 1 minuto.','surtoVigor'],
  ['Uma barba de penas cresce e se desfaz quando você espirra.'],
  ['Área Escorregadia centrada em você.','magia','Grease',1],
  ['A próxima magia que exigir resistência em até 1 minuto impõe desvantagem nesses testes.','surtoDesvantagem'],
  ['Sua pele fica azul até Remover Maldição.'],
  ['Um olho na testa dá vantagem em Percepção visual por 1 minuto.','surtoPercepcao'],
  ['Por 1 minuto, suas magias de uma ação passam a custar ação bônus.','surtoAcelera'],
  ['Teletransporte-se até 18 m para um espaço visível e livre.'],
  ['Vá ao Plano Astral até o fim do seu próximo turno.','surtoAstral'],
  ['Maximize o dano da próxima magia de dano no próximo minuto.','surtoMaximo'],
  ['Sua idade muda 1d10 anos. Ímpar rejuvenesce até o mínimo de um ano, par envelhece.','idade'],
  ['1d6 flumphs amedrontados aparecem sob controle do mestre por 1 minuto.','flumph'],
  ['Recupere 2d10 PV.','cura'],
  ['Vire uma planta em vaso até o próximo turno, incapacitado e vulnerável a todo dano.','surtoPlanta'],
  ['Por 1 minuto, pode teleportar 6 m como ação bônus.','surtoTeleporte'],
  ['Levitação em você.','magia','Levitate',2],
  ['Um unicórnio controlado pelo mestre aparece por 1 minuto.'],
  ['Só consegue produzir bolhas ao tentar falar por 1 minuto.'],
  ['Escudo espectral dá +2 CA e imunidade a Mísseis Mágicos por 1 minuto.','surtoEscudo'],
  ['Não pode se embriagar por 5d6 dias.','dias'],
  ['Seu cabelo cai e volta a crescer dentro de 24 horas.'],
  ['Por 1 minuto, objetos inflamáveis desocupados pegam fogo quando você os toca.'],
  ['Recupere seu menor espaço de magia gasto.','espaco'],
  ['Por 1 minuto, só consegue falar gritando.'],
  ['Névoa Obscurecente centrada em você.','magia','Fog Cloud',1],
  ['Até 3 criaturas escolhidas a 9 m sofrem 4d10 elétrico.','dano','elétrico',4],
  ['Fique amedrontado pela criatura mais próxima até o fim do próximo turno.'],
  ['Criaturas a até 9 m ficam invisíveis por 1 minuto ou até atacarem ou conjurarem.','surtoInvisivel'],
  ['Resistência a todo dano por 1 minuto.','surtoResistencia'],
  ['Uma criatura aleatória a até 18 m fica envenenada por 1d4 horas.','veneno'],
  ['Emita luz de 9 m por 1 minuto. Quem terminar o turno adjacente fica cego até o fim do próximo turno.'],
  ['Polimorfia em você. Se falhar na resistência, torna-se uma ovelha.','magia','Polymorph',4],
  ['Borboletas e pétalas ilusórias aparecem por 1 minuto.'],
  ['Ganhe imediatamente uma ação adicional.','surtoAcao'],
  ['Criaturas a até 9 m sofrem 1d10 necrótico. Recupere PV iguais ao dano causado.','dano','necrótico',1],
  ['Reflexos em você.','magia','Mirror Image',2],
  ['Voo em uma criatura aleatória a até 18 m.','magia','Fly',3],
  ['Por 1 minuto, fica invisível e inaudível até atacar ou conjurar.','surtoInvisivel'],
  ['Se morrer no próximo minuto, retorna como por Reencarnação.','surtoReencarnar'],
  ['Aumente uma categoria de tamanho por 1 minuto.','surtoTamanho'],
  ['Você e criaturas a até 9 m ficam vulneráveis a perfurante por 1 minuto.','surtoPerfurante'],
  ['Uma música etérea segue você por 1 minuto.'],
  ['Recupere todos os pontos de feitiçaria gastos.','sp']
];
export const resumoSurtoMF = n => eventosSelvagens[Math.ceil(n/2)-1]?.[0] || '';

function resolverSurtoMF(numero,uso,rng) {
  const [texto,id,argumento,valor]=eventosSelvagens[Math.ceil(numero/2)-1];
  const mudancas=[fim('escolherCaos')];
  const resultado={...uso,efeitosDeClasse:mudancas,nota:'Surto de Magia Selvagem · d100 ['+numero+'] · '+texto};
  if(id==='magia'||id==='dano') mudancas.push(efeito('resolverSurtoMagia',argumento,valor,2,id==='magia'?1:2));
  else if(id==='cura') resultado.curaExtra=soma(dados(2,10,rng));
  else if(id==='sp') resultado.recuperaSPTotal=true;
  else if(id==='espaco') resultado.recuperarEspacoMF={modo:'menor',max:9};
  else if(Object.hasOwn(duracoesMF,id)) mudancas.push(efeito(id));
  else if(['altura','idade','flumph','dias','veneno'].includes(id)) {
    const ns=id==='dias'?dados(5,6,rng):[dado(id==='flumph'?6:id==='veneno'?4:10,rng)];
    resultado.nota+=' Rolagem ['+ns.join(', ')+'].';
  }
  return resultado;
}

function danoLinha(nome,tipo,bruto,defesa,detalhe,estado) {
  return {nome,alvo:nome,valor:def(bruto,defesa),dano:true,tipo,detalhe,estado};
}

function testar(nome,mod,cd,modo,rng,natural) {
  const ds=natural?[natural]:dados(['vantagem','desvantagem'].includes(modo)?2:1,20,rng);
  const resultado=(modo==='vantagem'?Math.max(...ds):Math.min(...ds))+mod;
  return {passou:resultado>=cd,total:resultado,detalhe:nome+' · d20 ['+ds.join(', ')+'] '+(mod>=0?'+':'−')+Math.abs(mod)+' = '+resultado+' · CD '+cd};
}

const alvosMF = opcoes => (opcoes.alvosHabilidade||[]).slice(0,30).map((a,i)=>({
  nome:nomeAlvo(a.nome)||'Alvo '+(i+1),mod:inteiro(a.mod,-20,30,0),modo:a.modo,defesa:a.defesa
}));

function fenomeno(ctx,selecionada,uso) {
  const {opcoes,r,ficha,rng,recursos,sp}=ctx;
  const recurso=poderLunar[selecionada];
  if(recursos[recurso]?.saldo) (uso.gastosSubclasse??=[]).push(recurso);
  else uso.custoFeiticariaMF=(uso.custoFeiticariaMF||0)+5;
  if(uso.custoFeiticariaMF>sp) throw Error('Faltam pontos de feitiçaria para o fenômeno.');
  const cd=8+r.prof+r.mods.car;
  const mudancas=uso.efeitosDeClasse??[];
  uso.efeitosDeClasse=mudancas;
  if(selecionada==='crescente') {
    mudancas.push(efeito('luaCrescenteResiste',nomeAlvo(opcoes.alvoHabilidade)));
    return {...uso,nota:'Teletransporte de até 18 m. Resistência a todo dano para você e o aliado voluntário até o próximo turno.'};
  }
  const rolados=selecionada==='nova'?dados(3,10,rng):[];
  uso.linhas=alvosMF(opcoes).map(a=>{
    const t=testar(selecionada==='nova'?'Destreza':'Constituição',a.mod,cd,a.modo,rng);
    if(selecionada==='nova') return danoLinha(a.nome,'necrótico',t.passou?0:soma(rolados),a.defesa,t.detalhe+
      ' · 3d10 ['+rolados.join(', ')+']',t.passou?'Resistiu':'Deslocamento 0 até o fim do próximo turno');
    return registro(a.nome,t.passou?'Resistiu':'Cego até o fim do próximo turno',t.detalhe);
  });
  if(selecionada==='nova') {
    mudancas.push(efeito('luaNovaOculta'));
    uso.nota='Lua Nova · Você fica invisível até o fim do próximo turno ou até atacar ou conjurar.';
  } else {
    const cura=soma(dados(3,8,rng));
    if(opcoes.incluiEu) uso.cura=cura;
    uso.nota='Lua Cheia · '+cura+' PV de cura para uma criatura escolhida.';
  }
  return uso;
}

export function resolverPoderMF(ctx) {
  const {id,poder,opcoes,ficha,r,turno,uso,efeitos,recursos,alvo,rng,sp,barreira,conjurar,magiasLancadas}=ctx;
  const mago=r.porClasse.mago, feit=r.porClasse.feiticeiro;
  const mod=r.mods[poder.origemMF==='mago'?'int':'car'];
  const cd=8+r.prof+mod;
  const entrada=inteiro(opcoes.valorHabilidade,-20,9999,0);
  const limite=inteiro(opcoes.ca,1,50,15);
  const escolha=opcoes.escolhaBr;
  const cast = (nome,circulo,extra={})=>conjurar(nome,circulo,{...uso,...extra});
  const set = (chave,valor='',n=0,rodadas,lados=0)=>({...uso,efeitosDeClasse:[efeito(chave,valor,n,rodadas,lados)]});
  if(poder.confirmarMF&&!opcoes.confirmarMF) throw Error('Confirme o gatilho da habilidade.');
  uso.custoFeiticariaMF=poder.spMax?inteiro(opcoes.gastoSPMF,poder.sp,poder.spMax,poder.sp):poder.sp||0;
  if(opcoes.fonteHabilidade==='feiticariaMF') uso.custoFeiticariaMF+=poder.alternativoSP;
  if(uso.custoFeiticariaMF>sp) throw Error('Faltam pontos de feitiçaria.');
  if(poder.magia) return cast(poder.magia,0);
  if(poder.truqueLamina) return cast(opcoes.magiaSubclasseMF,0);
  if(poder.magiaGuardada) {
    const esfera=efeitos.esferaArcana;
    return cast(esfera.alvo,esfera.dado,{efeitosDeClasse:[fim('esferaArcana')]});
  }
  if(poder.escolherMagiaMF) {
    if(!opcoes.magiaSubclasseMF) throw Error('Escolha uma magia do grimório.');
    if(id==='pergaminhoEscriba') return cast(opcoes.magiaSubclasseMF,-1);
    return cast(opcoes.magiaSubclasseMF,0,{ritualEscriba:true});
  }
  if(id==='projetarBarreira'){
    const absorvido=Math.min(barreira,Math.max(0,entrada));
    if(!absorvido) throw Error('A barreira não tem PV suficientes para absorver dano.');
    return {...uso,consumoBarreiraMF:absorvido,nota:'Barreira Projetada · '+absorvido+' absorvido(s). '+alvo+' sofre '+(entrada-absorvido)+'.'};
  }
  if(id==='deflexaoArcana'){
    const teste=escolha==='teste', dc=limite;
    if(!opcoes.criticoMF&&(teste?entrada>=dc:entrada<dc)) throw Error('Informe uma resistência falha ou um ataque que acertou.');
    const total=teste?entrada+4:dc+2;
    const sucesso=teste?total>=dc:!opcoes.criticoMF&&entrada<total;
    const nomes=alvosMF(opcoes).slice(0,3);
    return {...set(id),nota:'Deflexão Arcana · '+(teste?'Resistência '+total+' contra CD '+dc:'CA '+total+' contra o ataque '+entrada)+
      ' · '+(sucesso?(teste?'Sucesso.':'Passou a errar.'):(teste?'Continua falhando.':'Ainda acerta.')),
      linhas:mago.nivel>=14?nomes.map(a=>danoLinha(a.nome,'de força',Math.floor(mago.nivel/2),a.defesa,'Manto Defletor')):[]};
  }
  if(id==='cancaoDefesa'){
    const circulo=uso.gasto||uso.gastoPacto;
    const restante=Math.max(0,entrada-circulo*5);
    return {...uso,danoRecebido:restante,nota:'Canção da Defesa · Redução '+Math.min(entrada,circulo*5)+' · Dano final '+restante+'.'};
  }
  if(id==='unoPalavra'){
    const perda=soma(dados(3,6,rng)), repousos=dado(6,rng);
    return {...uso,danoRecebido:0,efeitosDeClasse:[fim('manifestarMente'),efeito('livroPerdeuMagias','',perda,null,repousos)],
      nota:'Evita '+entrada+' de dano. Remova temporariamente inscrições que somem '+perda+' círculos por '+repousos+' descansos longos.'};
  }
  if(id==='restaurarEquilibrio'||id==='deslocarCronal'||id==='portentoAlheio'){
    const selecionado=opcoes.portentoMF;
    const valor=id==='portentoAlheio'&&idsPortento.includes(selecionado)?efeitos[selecionado]?.dado:0;
    if(id==='portentoAlheio'&&!valor) throw Error('Escolha um dado de Portento disponível.');
    const t=testar(poder.nome,entrada,limite,id==='deslocarCronal'?opcoes.modoTesteHabilidade:'normal',rng,valor);
    return {...uso,linhas:[registro(alvo,t.passou?'Sucesso':'Falha',t.detalhe)],
      efeitosDeClasse:valor?[fim(selecionado),efeito('portentoTurno')]:[]};
  }
  if(id==='futuroConvergente')
    return {...uso,exaustaoMF:1,linhas:[registro(alvo,escolha==='falha'?'Falha determinada':'Sucesso determinado',
      'Total ajustado para '+(escolha==='falha'?limite-1:limite)+'. Você recebe 1 nível de exaustão.')]};
  if(id==='dobrarSorte'||id==='favorDeusesExterno'){
    const ns=dados(id==='dobrarSorte'?1:2,4,rng), ajuste=soma(ns)*(escolha==='subtrair'?-1:1);
    return {...uso,linhas:[registro(alvo||ficha.nome,entrada+ajuste>=limite?'Sucesso':'Falha',
      entrada+' com ajuste '+ajuste+' ['+ns.join(', ')+'] = '+(entrada+ajuste)+' · CD '+limite)]};
  }
  if(id==='fenomenoLunar') return fenomeno(ctx,faseAtual(ficha,efeitos),uso);
  if(id==='mudarFase'||id==='faseInicial'){
    if(!Object.hasOwn(fasesLunares,escolha)) throw Error('Escolha a fase lunar.');
    if(id==='mudarFase'&&faseAtual(ficha,efeitos)===escolha) throw Error('Escolha uma fase diferente da atual.');
    const alterou={...set('faseLunar',escolha),nota:fasesLunares[escolha]+' ativa.'};
    if(id==='mudarFase'&&opcoes.juntoFenomeno&&feit.nivel>=18) return fenomeno(ctx,escolha,alterou);
    return alterou;
  }
  if(id==='surtoMagia'){
    const lancou=magiasLancadas.some(u=>u.magiaNivel>0&&u.origemConjuracao==='feiticeiro');
    if(escolha==='repetir'&&!efeitos.surtoRepetido || escolha!=='repetir'&&!lancou) throw Error('O gatilho selecionado está indisponível.');
    if(escolha==='mares'&&recursos.maresCaos.saldo) throw Error('Use Marés do Caos antes de restaurá-la com um surto.');
    if(escolha!=='mares'&&escolha!=='repetir'){
      const teste=dado(20,rng);
      if(teste!==1) return {...uso,nota:'Surto · d20 ['+teste+'] · Sem surto.'};
    }
    const rolar=()=>{const n=dado(escolha==='repetir'?98:100,rng);return n+(escolha==='repetir'?2:0);};
    const a=rolar();
    if(feit.nivel>=14){
      const b=rolar();
      return {...set('escolherCaos','',a,1,b),recuperarMares:escolha==='mares',nota:'Caos Controlado · d100 ['+a+', '+b+']. Escolha um resultado no painel.'};
    }
    return {...resolverSurtoMF(a,uso,rng),recuperarMares:escolha==='mares'};
  }
  if(id==='escolherCaos'){
    const numero=Number(escolha), visao=efeitos.escolherCaos;
    if(![visao.dado,visao.lados].includes(numero)) throw Error('Escolha um dos resultados rolados.');
    return resolverSurtoMF(numero,uso,rng);
  }
  if(id==='resolverSurtoMagia'){
    const pendente=efeitos.resolverSurtoMagia;
    const mudancas=[fim('resolverSurtoMagia')];
    if(pendente.lados===1) return cast(pendente.alvo,pendente.dado,{efeitosDeClasse:mudancas,surtoMF:true});
    const ns=dados(pendente.dado,10,rng), todos=alvosMF(opcoes);
    const linhas=(pendente.alvo==='elétrico'?todos.slice(0,3):todos).map(a=>danoLinha(a.nome,pendente.alvo,soma(ns),a.defesa,
      'Surto · Dados ['+ns.join(', ')+']'));
    return {...uso,linhas,efeitosDeClasse:mudancas,curaExtra:pendente.alvo==='necrótico'?soma(linhas.map(l=>l.valor)):0};
  }
  if(poder.teste || id==='mordidaCao'){
    const lista=poder.areaMF?alvosMF(opcoes):[{nome:alvo||'Alvo',modo:opcoes.modoTesteHabilidade,
      mod:inteiro(opcoes.testeMod,-20,30,0),defesa:opcoes.defesaHabilidade}];
    const efeitosDeClasse=[];
    if(id==='mordidaCao'){
      const atk= testar('Mordida',5,limite,opcoes.modo,rng);
      if(atk.total===6||!atk.passou&&atk.total!==25) return {...uso,linhas:[registro(alvo,'Errou',atk.detalhe)]};
      const teste=testar('Força',lista[0].mod,13,lista[0].modo,rng);
      return {...uso,linhas:[danoLinha(alvo,'perfurante',soma(dados(atk.total===25?4:2,6,rng))+3,
        opcoes.defesaHabilidade,atk.detalhe+' · '+teste.detalhe,teste.passou?'Acertou':'Acertou · Caído')]};
    }
    const dadosArea=id==='implosaoAberrante'?dados(3,10,rng):id==='pulsoHorizonte'?dados(2,10,rng):[];
    const linhas=lista.map(a=>{
      const modo=id==='comandarMorto'&&Number(opcoes.intAlvoMF)>=8||id==='repetirComandoMorto'?
        a.modo==='desvantagem'?'normal':'vantagem':a.modo;
      const t=testar(poder.teste,a.mod,cd,modo,rng);
      let estado=t.passou?'Resistiu':'Falhou na resistência';
      if(id==='encantoInstintivo'&&opcoes.imuneMF) return registro(a.nome,'Imune a enfeitiçado','A jogada permanece contra você.');
      if(['olharHipnotico','encantoInstintivo','comandarMorto','presencaDraconicaTeste'].includes(id)){
        const imune=id==='olharHipnotico'||id==='comandarMorto' || t.passou;
        const chave=chaveAlvo(id+'Imune',a.nome);
        if(efeitos[chave]) throw Error('O alvo está imune a esta habilidade.');
        if(imune) efeitosDeClasse.push(efeito(chave,a.nome,0,id==='comandarMorto'?null:14400));
      }
      if(!t.passou){
        if(id==='olharHipnotico'||id==='estaseMomentanea'){efeitosDeClasse.push(efeito(id,a.nome));estado='Incapacitado · Deslocamento 0';}
        if(id==='encantoInstintivo') estado='Redirecione o ataque para a outra criatura elegível';
        if(id==='comandarMorto'){efeitosDeClasse.push(efeito(id,a.nome,inteiro(opcoes.intAlvoMF,0,30,0)));estado='Sob seu comando';}
        if(id==='apagarMemorias') estado='Esquece até '+Math.max(1,1+r.mods.car)+' hora(s) sob o encanto';
        if(id==='presencaDraconicaTeste') estado=efeitos.presencaDraconica.alvo==='medo'?'Amedrontado':'Enfeitiçado';
      }
      if(id==='repetirComandoMorto'&&t.passou) efeitosDeClasse.push(fim('comandarMorto'));
      if(id==='furiaTempestade') return danoLinha(a.nome,'elétrico',feit.nivel,a.defesa,t.detalhe,t.passou?'Sofre dano, sem ser movido':'Empurrado até 6 m');
      if(id==='pulsoHorizonte') return danoLinha(a.nome,'de força',t.passou?Math.floor(soma(dadosArea)/2):soma(dadosArea),a.defesa,
        t.detalhe+' · 2d10 ['+dadosArea.join(', ')+']',
        t.passou?'Metade do dano · Movimento custa o triplo':'Deslocamento 0 até o próximo turno');
      if(id==='implosaoAberrante') return danoLinha(a.nome,'de força',t.passou?Math.floor(soma(dadosArea)/2):soma(dadosArea),a.defesa,
        t.detalhe+' · 3d10 ['+dadosArea.join(', ')+']',t.passou?'Metade, sem ser movido':'Puxado até a origem do teletransporte');
      return {...registro(a.nome,estado,t.detalhe),resistiu:t.passou,resistenciaProvocada:true};
    });
    if(id==='apagarMemorias') efeitosDeClasse.push(fim('alterarMemorias'));
    return {...uso,linhas,efeitosDeClasse};
  }
  switch(id){
    case 'manterOlhar': return set('olharHipnotico',alvo);
    case 'alterarMemorias': return set(id,alvo);
    case 'terceiroOlho': case 'conjuracaoMenor': case 'realidadeIlusoria': case 'manifestarMente': case 'falaTelepatica':
      return set(id,alvo||escolha,0,id==='falaTelepatica'?feit.nivel*10:undefined);
    case 'cancaoLamina': case 'penaMagica': case 'formaUmbral': case 'deterChuva': case 'partilharVento': case 'transeOrdem':
      return set(id);
    case 'asasLinhagem': case 'formaAngelical': case 'luzLua':
      return efeitos[id]?{...uso,efeitosDeClasse:[fim(id)],nota:poder.nome+' desativada.'}:set(id);
    case 'terminarUmbral': return {...uso,efeitosDeClasse:[fim('formaUmbral')]};
    case 'danoUmbral': return {...uso,danoProprio:5,nota:'Forma Umbral · 5 de dano de força.'};
    case 'ajustarDensidade': case 'horizonteEventos': case 'presencaDraconica':
      return {...set(id,escolha,Number(!!opcoes.incluiEu)),focoMF:true};
    case 'guiarVento': return escolha==='chuva'?{...uso,efeitosDeClasse:[fim('deterChuva')]}:set(id);
    case 'recuperacaoSobrenatural': return {...uso,cura:Math.floor(ficha.pvMax/2),nota:'Recuperação Sobrenatural · '+Math.floor(ficha.pvMax/2)+' PV.'};
    case 'cavalgadaMecanica': return {...uso,cura:inteiro(entrada,0,100),nota:'Cavalgada Mecânica · '+inteiro(entrada,0,100)+
      ' PV para seu personagem. Distribua os PV restantes e aplique os demais efeitos aos alvos na mesa.'};
    case 'bastiaoLei': return set(id,alvo,uso.custoFeiticariaMF,null,Number(!!opcoes.incluiEu));
    case 'consumirBastiao': {
      const anterior=efeitos.bastiaoLei;
      const q=inteiro(opcoes.quantidadeMF,1,anterior.dado,1);
      const ns=dados(q,8,rng), restante=Math.max(0,entrada-soma(ns));
      return {...set('bastiaoLei',alvo,anterior.dado-q,null,anterior.lados),
        danoProprio:anterior.lados?restante:0,nota:'Bastião da Lei · '+q+'d8 ['+ns.join(', ')+'] · Dano final '+restante+'.'};
    }
    case 'pedraTransmutador': return set(id,escolha,Number(!!opcoes.incluiEu));
    case 'mestreTransmutador': return {...uso,efeitosDeClasse:[fim('pedraTransmutador'),efeito('pedraDestruida')],
      ...(escolha==='cura'&&opcoes.incluiEu?{cura:ficha.pvMax}:{}),
      nota:escolha==='cura'?'Restaure todos os PV e remova maldições, doenças e venenos do alvo.':poder.efeito};
    case 'colherSurtoPoder': {
      const total=lerSurtoPoder(r,efeitos), max=Math.max(1,r.mods.int);
      if(total>=max) throw Error('Seu limite de surtos já foi atingido.');
      return {...set('surtoPoder','',total+1),nota:'Surto de Poder · '+(total+1)+' / '+max+'.'};
    }
    case 'atracaoViolenta': {
      const queda=escolha==='queda', q=queda?2:opcoes.criticoMF?2:1;
      const ds=dados(q,10,rng);
      return {...uso,linhas:[danoLinha(alvo,queda?'contundente':opcoes.tipoDanoMF||'contundente',soma(ds),
        opcoes.defesaHabilidade,poder.nome+' · '+q+'d10 ['+ds.join(', ')+']')]};
    }
    case 'colheitaSombria': {
      const acerto=magiasLancadas.find(u=>u.magiaNivel>0&&u.linhas?.some(l=>l.valor>0&&alvoIgual(l.alvo||l.nome,alvo)));
      const ativo=turno?.danos?.find(l=>l.danoMagiaNivelMF>0&&l.valor>0&&alvoIgual(l.alvo||l.nome,alvo));
      if(!acerto&&!ativo) throw Error('Escolha uma criatura que sofreu dano daquela magia.');
      const cura=(acerto?.circuloMF||acerto?.magiaNivel||ativo.danoMagiaNivelMF)*
        ((acerto?.escolaMF||ativo?.escolaMF)==='Necromancia'?3:2);
      return {...uso,curaExtra:cura,nota:'Colheita Sombria · Recupera '+cura+' PV.'};
    }
    case 'caoMauAgouro': return {...set('caoMauAgouro',alvo,Math.floor(feit.nivel/2)),nota:'Cão · iniciativa '+
      (dado(20,rng)+2)+' · 37 PV e '+Math.floor(feit.nivel/2)+' PV temporários.'};
    case 'revelacaoCarne': {
      const op=Object.keys(poder.variosMF).filter(k=>opcoes[k]);
      if(!op.length||op.length>sp) throw Error('Escolha benefícios dentro dos pontos disponíveis.');
      return {...set(id,op.join(',')),custoFeiticariaMF:op.length,nota:op.map(k=>poder.variosMF[k]).join(' · ')};
    }
    default: return uso;
  }
}
