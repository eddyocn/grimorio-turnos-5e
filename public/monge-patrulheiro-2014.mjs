import { ajustarDefesa } from './dano-magias.mjs';
import { ataqueContraCriatura, condicoesDaCriatura, efeitoDeCondicao, falhaAutomaticaDaCriatura, modoConformeCondicoes } from './condicoes-combate-2014.mjs';
import { temOpcional } from './opcionais-tasha-2014.mjs';
import { marcaCombate } from './combate-subclasses-2014.mjs';
import { alvoIgual, nomeAlvo } from './dano-buffs.mjs';
import { ghiDanoCompartilhado } from './magias-companheiros-2014.mjs';
import { bonusArmaFicha, chaveArma, equipamentoDefensivo } from './inventario.mjs';

const p = (nivel,nome,economia,efeito,extra={})=>({nivel,nome,economia,efeito,mp:true,...extra});
const nota = (nivel,nome,efeito)=>p(nivel,nome,'',efeito);

export const elementosDraconicos = {'ácido':'Ácido','de frio':'Frio','de fogo':'Fogo','elétrico':'Elétrico','de veneno':'Veneno'};
export const escolhasCacador = [
  ['presa',3,'Presa do Caçador',{colosso:'Matador de Colossos',gigante:'Assassino de Gigantes',horda:'Destruidor de Hordas'}],
  ['tatica',7,'Tática Defensiva',{escapar:'Escapar da Horda',multiataque:'Defesa contra Multiataque',vontade:'Vontade de Aço'}],
  ['ataque',11,'Multiataque',{rajada:'Rajada',turbilhao:'Ataque Giratório'}],
  ['defesa',15,'Defesa Superior',{evasao:'Evasão',contra:'Defender-se da Maré',esquiva:'Esquiva Sobrenatural'}]
];
export const ferasBasicas = {
  lobo:{nome:'Lobo',ca:13,pv:11,acerto:4,dados:2,dado:4,fixo:2,tipo:'perfurante',caida:11},
  pantera:{nome:'Pantera',ca:12,pv:13,acerto:4,dado:6,fixo:2,tipo:'perfurante',bote:12},
  texugo:{nome:'Texugo gigante',ca:10,pv:13,acerto:3,dado:6,fixo:1,tipo:'perfurante',multi:true},
  doninha:{nome:'Doninha gigante',ca:13,pv:9,acerto:5,dado:4,fixo:3,tipo:'perfurante'},
  aranha:{nome:'Aranha-lobo gigante',ca:13,pv:11,acerto:3,dado:6,fixo:1,tipo:'perfurante',veneno:true},
  serpente:{nome:'Serpente venenosa gigante',ca:14,pv:11,acerto:6,dado:4,fixo:4,tipo:'perfurante',veneno:11},
  outro:{nome:'Outra fera oficial (informar ficha)'}
};
export const tiposCompanheiro = {classico:'Companheiro do Livro do Jogador',terra:'Fera Primal da Terra',mar:'Fera Primal do Mar',ceu:'Fera Primal do Céu'};
export const dadoMarcial2014 = nivel=>nivel>=17?10:nivel>=11?8:nivel>=5?6:4;
export const limiteKiMagia2014 = nivel=>nivel>=17?6:nivel>=13?5:nivel>=9?4:nivel>=5?3:Infinity;
export const limitesDisciplinas = nivel => 1+[6,11,17].filter(n=>nivel>=n).length;
export const limiteKensei = nivel => 2+[6,11,17].filter(n=>nivel>=n).length;
export const alcanceElemental = {
  afinidade:p(3,'Sintonia Elemental','acao','Produza um efeito sensorial inofensivo, acenda ou apague uma chama pequena, aqueça, esfrie ou molde uma pequena quantidade de matéria.'),
  presas:p(3,'Presas da Serpente de Fogo','', 'Ao Atacar, gaste 1 ki para ampliar em 3 m o alcance dos golpes desarmados e convertê-los em fogo neste turno. Pode gastar 1 ki por acerto para somar 1d10.'),
  rio:p(3,'Moldar o Rio','acao','Gaste 1 ki para alternar água e gelo e moldar uma área de até 9 m de lado a até 36 m, sem aprisionar ou ferir criaturas.',{ki:1}),
  punhoAr:p(3,'Punho do Ar Ininterrupto','acao','Força reduz o dano à metade. Em falha, pode empurrar até 6 m e derrubar. Cada ki extra soma 1d10.',{ki:2,escalar:'dado',teste:'Força',alvo:true,dano:[3,10,'contundente',true]}),
  chicoteAgua:p(3,'Chicote de Água','acao','Destreza reduz o dano à metade. Em falha, derrube ou puxe até 7,5 m. Cada ki extra soma 1d10.',{ki:2,escalar:'dado',teste:'Destreza',alvo:true,dano:[3,10,'contundente',true]}),
  trovoes:p(3,'Punho dos Quatro Trovões','acao','Conjure Onda Trovejante com ki.',{ki:2,magia:'Thunderwave',escalar:'circulo',teste:'Constituição',areaMP:true}),
  cinzas:p(3,'Golpe das Cinzas','acao','Conjure Mãos Flamejantes com ki.',{ki:2,magia:'Burning Hands',escalar:'circulo',teste:'Destreza',areaMP:true}),
  vendaval:p(3,'Investida dos Espíritos do Vento','acao','Conjure Rajada de Vento com ki.',{ki:2,magia:'Gust of Wind',teste:'Força',areaMP:true}),
  ventoNorte:p(6,'Abraço do Vento do Norte','acao','Conjure Imobilizar Pessoa com ki.',{ki:3,magia:'Hold Person',escalar:'circulo',teste:'Sabedoria',areaMP:true}),
  gongo:p(6,'Gongo do Cume','acao','Conjure Despedaçar com ki.',{ki:3,magia:'Shatter',escalar:'circulo',teste:'Constituição',areaMP:true}),
  fenix:p(11,'Chamas da Fênix','acao','Conjure Bola de Fogo com ki.',{ki:4,magia:'Fireball',escalar:'circulo',teste:'Destreza',areaMP:true}),
  nevoa:p(11,'Postura da Névoa','acao','Conjure Forma Gasosa em si com ki.',{ki:4,magia:'Gaseous Form'}),
  voar:p(11,'Cavalgar o Vento','acao','Conjure Voo em si com ki.',{ki:4,magia:'Fly'}),
  inverno:p(17,'Sopro do Inverno','acao','Conjure Cone de Frio com ki.',{ki:6,magia:'Cone of Cold',teste:'Constituição',areaMP:true}),
  montanha:p(17,'Defesa da Montanha Eterna','acao','Conjure Pele de Pedra em si com ki.',{ki:5,magia:'Stoneskin'}),
  chama:p(17,'Rio de Chamas Famintas','acao','Conjure Muralha de Fogo com ki.',{ki:5,magia:'Wall of Fire',escalar:'circulo',teste:'Destreza',areaMP:true}),
  terra:p(17,'Onda de Terra Revolvente','acao','Conjure Muralha de Pedra com ki.',{ki:6,magia:'Wall of Stone'})
};

const ataques = {arma:true,alvo:true};
const alvo = {alvo:true};
const area = teste => ({areaMP:true,teste});
const elemento = {escolhas:elementosDraconicos};
const despesas = (recurso,altKi=0)=>({recurso,...(altKi?{alternativo:'ki',altKi}:{} )});
const dano = (dados,lados,tipo,metade=false)=>({dano:[dados,lados,tipo,metade]});
const cura = {alvo:true,curaMP:true};
const baseMonge = {
  arteMarcial:p(1,'Artes Marciais · Ataque Desarmado','bonus','Após Atacar desarmado ou com arma de monge, faça um golpe desarmado como ação bônus.',ataques),
  rajadaGolpes:p(2,'Rajada de Golpes','bonus','Logo após a ação Atacar, use 1 ki para fazer dois golpes desarmados.',{...ataques,ki:1}),
  defesaPaciente:p(2,'Defesa Paciente','bonus','Gaste 1 ki para Esquivar. Enquanto puder se mover e ver o agressor, ataques contra você têm desvantagem; ganha vantagem nas resistências de Destreza.',{ki:1,efeitoId:'defesaPaciente'}),
  passoVento:p(2,'Passo do Vento','bonus','Gaste 1 ki para Disparar ou Desengajar. Dobra a distância de salto neste turno.',{ki:1,escolhas:{disparar:'Disparar',desengajar:'Desengajar'}})
};

const monges = {
  'warrior-of-the-open-hand':{
    tecnicaMao:nota(3,'Técnica da Mão Aberta','Em um acerto da Rajada, escolha derrubar (Destreza), empurrar 4,5 m (Força) ou impedir reações até o fim do seu próximo turno, sem resistência nesta terceira opção.'),
    integridadeCorporal:p(6,'Integridade Corporal','acao','Recupere PV iguais a três vezes seu nível de Monge. Uma vez por descanso longo.',{recurso:'integridadeCorporal'}),
    tranquilidade:nota(11,'Tranquilidade','Ao terminar um descanso longo, recebe Santuário até o início do próximo descanso longo. Desfaça a proteção ao atacar, causar dano ou conjurar magia que afete um inimigo.'),
    testarTranquilidade:p(11,'Tranquilidade · Defender-se com Santuário','livre','Quando uma criatura tentar atacá-lo ou afetá-lo com magia hostil de alvo único, ela testa Sabedoria. Em falha, deve escolher outro alvo ou perder a tentativa.',{exige:'tranquilidade',alvo:true,teste:'Sabedoria',falhaMP:'Precisa escolher outro alvo ou perder a tentativa'}),
    palmaVibrante:nota(17,'Palma Vibrante','Em um acerto desarmado, pode gastar 3 ki para marcar uma criatura. A marca dura em dias o seu nível de Monge e só pode afetar uma criatura por vez.'),
    encerrarPalma:p(17,'Palma Vibrante · Encerrar Vibrações','acao','No mesmo plano, force Constituição. Em falha o alvo cai a 0 PV, em sucesso sofre 10d10 necrótico.',{alvosEfeito:'palmaVibrante',teste:'Constituição',defesaBr:true})
  },
  sombra:{
    artesSombra:nota(3,'Artes das Sombras','Conhece Ilusão Menor. Gaste 2 ki para Escuridão, Visão no Escuro, Passos sem Pegadas ou Silêncio.'),
    sombraEscuridao:p(3,'Artes das Sombras · Escuridão','acao','Conjure Escuridão sem componentes materiais.',{ki:2,magia:'Darkness'}),
    sombraVisao:p(3,'Artes das Sombras · Visão no Escuro','acao','Conjure Visão no Escuro sem componentes materiais.',{ki:2,magia:'Darkvision',alvo:true}),
    sombraPassos:p(3,'Artes das Sombras · Passos sem Pegadas','acao','Conjure Passos sem Pegadas sem componentes materiais.',{ki:2,magia:'Pass without Trace'}),
    sombraSilencio:p(3,'Artes das Sombras · Silêncio','acao','Conjure Silêncio sem componentes materiais.',{ki:2,magia:'Silence'}),
    passoSombrio:p(6,'Passo Sombrio','bonus','Teletransporte-se até 18 m entre áreas de penumbra ou escuridão. Vantagem no primeiro ataque corpo a corpo antes do fim do turno.',{efeitoId:'passoSombrio',confirmar:'A origem e o destino estão em penumbra ou escuridão e vejo o destino'}),
    mantoSombras:p(11,'Manto das Sombras','acao','Fique invisível em penumbra ou escuridão. A invisibilidade termina ao atacar, conjurar ou entrar em luz plena.',{efeitoId:'mantoSombras',confirmar:'Estou em penumbra ou escuridão'}),
    oportunista:p(17,'Oportunista','reacao','Quando outra criatura acerta um alvo a até 1,5 m de você, use sua reação para atacá-lo corpo a corpo.',ataques)
  },
  'quatro-elementos':{
    discipulo:nota(3,'Discípulo dos Elementos','Configure as disciplinas na ficha. Escolha uma além de Sintonia Elemental no nível 3 e aprenda outras nos níveis 6, 11 e 17.'),
    ...Object.fromEntries(Object.entries(alcanceElemental).map(([id,info])=>['disc-'+id,info]))
  },
  'way-of-the-long-death':{
    toqueMorte:p(3,'Toque da Morte','livre','Ao reduzir uma criatura a 0 PV a até 1,5 m de você, ganhe PV temporários iguais ao nível de Monge + Sabedoria.',{confirmar:'Eu reduzi uma criatura a 0 PV a até 1,5 m'}),
    horaCeifa:p(6,'Hora da Ceifa','acao','Criaturas que vejam você a até 9 m testam Sabedoria ou ficam amedrontadas até o fim do seu próximo turno.',{...area('Sabedoria'),falhaMP:'Amedrontado até o fim do próximo turno'}),
    dominioMorte:nota(11,'Maestria sobre a Morte','Quando cair a 0 PV, pode gastar 1 ki para ficar com 1 PV. Selecione essa opção ao registrar o dano recebido.'),
    toqueMorteLonga:p(17,'Toque da Morte Longa','acao','Gaste de 1 a 10 ki. A criatura tocada sofre 2d10 necrótico por ponto gasto, com metade em sucesso de Constituição.',{ki:1,escalar:'morte',alvo:true,teste:'Constituição',...dano(2,10,'necrótico',true)})
  },
  'alma-solar':{
    raioSolar:nota(3,'Raio Solar Radiante','Pode usar os raios na ação Atacar. São ataques mágicos à distância de até 9 m, com Destreza e seu dado de Artes Marciais.'),
    raiosSolares:p(3,'Raios Solares · Dois Raios','bonus','Após usar um Raio Solar na ação Atacar, gaste 1 ki para disparar mais dois raios.',{ki:1,...ataques}),
    arcoArdente:p(6,'Arco Ardente','bonus','Logo após Atacar, gaste 2 ki para conjurar Mãos Flamejantes. Pode aumentar o círculo com ki, até metade do nível de Monge em pontos totais.',{ki:2,escalar:'solar',magia:'Burning Hands',...area('Destreza')}),
    explosaoSolar:p(11,'Explosão Solar','acao','Crie uma esfera radiante de 6 m a até 45 m. Constituição evita o dano. Gaste até 3 ki para acrescentar 2d6 por ponto.',{escalar:'sol',...area('Constituição'),...dano(2,6,'radiante')}),
    escudoSolar:p(17,'Escudo Solar · Alternar Luz','bonus','Ative ou apague sua luz. Enquanto ativa, um acerto corpo a corpo contra você pode disparar a reação do escudo.'),
    reflexoSolar:p(17,'Escudo Solar · Retaliação','reacao','Quando for acertado em combate corpo a corpo e sua luz estiver ativa, cause 5 + Sabedoria radiante.',{exige:'escudoSolar',alvo:true,defesaBr:true})
  },
  'mestre-bebado':{
    profBebado:nota(3,'Proficiências do Mestre Bêbado','Ganha proficiência em Atuação e suprimentos de cervejeiro.'),
    tecnicaBebado:nota(3,'Técnica Bêbada','Usar Rajada concede Desengajar e +3 m de caminhada até o fim do turno.'),
    levantarBebado:p(6,'Balanço Cambaleante · Levantar','livre','Levante-se gastando só 1,5 m de deslocamento.'),
    redirecionarBebado:p(6,'Balanço Cambaleante · Redirecionar','reacao','Quando um ataque corpo a corpo errar você, gaste 1 ki para fazê-lo acertar outra criatura elegível a até 1,5 m de você.',{ki:1,alvo:true,entrada:'Dano da jogada redirecionada',defesaBr:true}),
    sorteBebado:nota(11,'Sorte do Bêbado','Gaste 2 ki para cancelar desvantagem em um ataque, teste de atributo ou resistência.'),
    frenesiBebado:nota(17,'Frenesi Intoxicado','Pode fazer até cinco ataques com uma Rajada, se cada ataque dessa Rajada tiver alvo diferente.')
  },
  kensei:{
    armasKensei:nota(3,'Armas de Kensei','Escolha as armas na ficha. Elas são armas de monge e recebem os benefícios de suas Artes Marciais. Arcos longos são permitidos.'),
    apararKensei:nota(3,'Aparo Ágil','Ao usar um golpe desarmado na ação Atacar enquanto empunha arma corpo a corpo de Kensei, ganha +2 CA até o início do próximo turno, enquanto empunhá-la e puder agir.'),
    tiroKensei:p(3,'Tiro de Kensei','bonus','Acertos à distância com arma Kensei causam mais 1d4 do tipo da arma até o fim deste turno.',{efeitoId:'tiroKensei'}),
    laminasKensei:nota(6,'Um com a Lâmina','Ataques de Kensei contam como mágicos. Uma vez por turno pode gastar 1 ki no acerto para somar um dado de Artes Marciais.'),
    afiarKensei:p(11,'Afiar a Lâmina','bonus','Gaste até 3 ki para ganhar o mesmo bônus em ataques e dano por 1 minuto. A arma não pode já ter bônus mágico para acertar e causar dano.',{ki:1,escalar:'afiar'}),
    precisaoKensei:nota(17,'Precisão Infalível','Quando errar com uma arma de monge no seu turno, pode rerrolar uma vez por turno.')
  },
  'way-of-mercy':{
    medicoMercy:nota(3,'Instrumentos da Misericórdia','Proficiência em Intuição, Medicina e kit de herbalismo.'),
    maosCura:p(3,'Mãos de Cura','acao','Gaste 1 ki para curar um dado de Artes Marciais + Sabedoria. Na Rajada, substitua um golpe por cura sem custo adicional.',{ki:1,...cura}),
    maosDano:nota(3,'Mãos de Dano','Uma vez por turno, gaste 1 ki num acerto desarmado para somar um dado de Artes Marciais + Sabedoria em dano necrótico.'),
    toqueMedico:nota(6,'Toque do Médico','A cura pode remover uma doença ou as condições cego, surdo, paralisado, envenenado ou atordoado. As Mãos de Dano podem envenenar até o fim do próximo turno.'),
    rajadaMercy:nota(11,'Rajada de Cura e Dano','Pode curar com ambos os golpes da Rajada. Nela, use Mãos de Dano uma vez sem ki adicional.'),
    misericordiaFinal:p(17,'Mão da Misericórdia Suprema','acao','Gaste 5 ki para restaurar à vida uma criatura morta há até 24 horas. Ela retorna com 4d10 + Sabedoria PV. Um uso por descanso longo.',{ki:5,recurso:'misericordiaFinal',...cura})
  },
  'way-of-the-astral-self':{
    bracosAstrais:p(3,'Braços do Eu Astral','bonus','Gaste 1 ki. Ataques desarmados dos braços têm alcance extra de 1,5 m no seu turno, podem usar Sabedoria e causam força. Criaturas escolhidas até 3 m testam Destreza ou sofrem dois dados marciais.',{ki:1,...area('Destreza')}),
    rostoAstral:p(6,'Rosto do Eu Astral','bonus','Gaste 1 ki para enxergar através de escuridão a até 36 m, ter vantagem em Intuição e Intimidação e controlar o alcance da voz.',{ki:1,efeitoId:'rostoAstral'}),
    corpoAstral:nota(11,'Corpo do Eu Astral','Com braços e rosto, ganhe o corpo astral. Uma vez por turno no acerto dos braços, pode somar um dado marcial.'),
    desviarEnergia:p(11,'Corpo Astral · Desviar Energia','reacao','Contra ácido, frio, fogo, força, elétrico ou trovão, reduza o dano em 1d10 + Sabedoria.',{exige:'bracosAstrais',entrada:'Dano recebido do tipo elegível'}),
    despertarAstral:p(17,'Despertar do Eu Astral','bonus','Gaste 5 ki para manifestar braços, rosto e corpo. Ganha +2 CA e pode fazer três ataques com os braços na ação Atacar.',{ki:5,efeitoId:'despertarAstral'})
  },
  'way-of-the-ascendant-dragon':{
    golpesDragao:nota(3,'Discípulo Dracônico','Aprende Dracônico ou outro idioma. Pode trocar o tipo de dano dos golpes desarmados para ácido, frio, fogo, elétrico ou veneno.'),
    presencaDragao:p(3,'Presença Dracônica','reacao','Refaça uma falha em Intimidação ou Persuasão. O uso só é gasto quando a nova rolagem passa.',{recurso:'presencaDragao',pericias:['Intimidação','Persuasão']}),
    soproMonge:p(3,'Atacar · Sopro do Dragão','acao','Substitua um ataque por um sopro. Destreza reduz à metade. Quando esgotar os usos gratuitos, custa 2 ki.',{...despesas('soproMonge',2),...area('Destreza'),...elemento,substituiMP:true}),
    asasDragao:p(6,'Passo do Vento · Asas Libertas','bonus','Use Passo do Vento com 1 ki e um uso de Asas Libertas. Voe com a velocidade de caminhada até o fim do turno.',{ki:1,recurso:'asasDragao',efeitoId:'asasDragao',escolhas:{disparar:'Disparar',desengajar:'Desengajar'}}),
    aspectoDragao:p(11,'Aspecto da Serpe','bonus','Crie uma aura por 1 minuto. Escolha resistência de um elemento ou presença amedrontadora. Após o uso gratuito, custa 3 ki.',{...despesas('aspectoDragao',3),escolhas:{...elementosDraconicos,medo:'Presença Amedrontadora'},alvoOpcional:true}),
    medoDragao:p(11,'Aspecto · Amedrontar','bonus','Escolha uma criatura na aura. Ela testa Sabedoria ou fica amedrontada, repetindo ao fim de seus turnos.',{exige:'aspectoDragao',alvo:true,teste:'Sabedoria',falhaMP:'Amedrontado por 1 minuto'}),
    aspectoAscendente:nota(17,'Aspecto Ascendente','Visão às cegas de 3 m, sopro ampliável por 1 ki e explosão de 3d10 ao ativar o Aspecto da Serpe.')
  }
};

const patrulheiros = {
  hunter:{
    presaCacador:nota(3,'Presa do Caçador','Escolha Matador de Colossos, Assassino de Gigantes ou Destruidor de Hordas na ficha.'),
    giganteCacador:p(3,'Assassino de Gigantes','reacao','Após uma criatura Grande ou maior a até 1,5 m acertar ou errar um ataque contra você, pode atacá-la.',{...ataques,opcao:['presa','gigante']}),
    taticaCacador:nota(7,'Táticas Defensivas','Escolha Escapar da Horda, Defesa contra Multiataque ou Vontade de Aço na ficha.'),
    defesaMultiataque:p(7,'Defesa contra Multiataque','livre','Após uma criatura acertar você, ganhe +4 CA contra os ataques seguintes daquela mesma criatura pelo restante do turno dela.',{alvo:true,opcao:['tatica','multiataque'],efeitoId:'defesaMultiataque'}),
    escaparHorda:p(7,'Escapar da Horda · Ataque de Oportunidade Sofrido','livre','Simule um ataque de oportunidade contra você com desvantagem.',{opcao:['tatica','escapar'],entrada:'Bônus para acertar do agressor',defesaCA:true}),
    rajadaCacador:p(11,'Rajada do Caçador','acao','Faça um ataque à distância separado contra cada criatura escolhida até 3 m de um ponto no alcance da arma.',{...ataques,alvo:false,listaAtaques:true,opcao:['ataque','rajada']}),
    giroCacador:p(11,'Ataque Giratório','acao','Faça um ataque corpo a corpo separado contra cada criatura escolhida até 1,5 m.',{...ataques,alvo:false,listaAtaques:true,opcao:['ataque','turbilhao']}),
    defesaCacador:nota(15,'Defesa Superior do Caçador','Escolha Evasão, Defender-se da Maré ou Esquiva Sobrenatural na ficha.'),
    defenderMare:p(15,'Defender-se da Maré','reacao','Ao ser errado por um ataque corpo a corpo, force o agressor a repetir o mesmo ataque contra outra criatura elegível.',{alvo:true,defesaCA:true,entrada:'Bônus para acertar do atacante',opcao:['defesa','contra']}),
    esquivaCacador:p(15,'Esquiva Sobrenatural','reacao','Um atacante visível acertou. Reduza à metade o dano desse ataque.',{entrada:'Dano do ataque antes desta reação',opcao:['defesa','esquiva'],reduzMP:'metade'})
  },
  'mestre-das-feras':{
    companheiroFera:nota(3,'Companheiro do Patrulheiro','Escolha o companheiro clássico ou a opção Fera Primal de Tasha na ficha. A fera clássica deve ser Média ou menor e de ND até 1/4.'),
    comandarFera:p(3,'Companheiro Clássico · Comandar','acao','Ordene Atacar, Disparar, Desengajar, Esquivar ou Ajudar. A partir do nível 5, ao ordenar Atacar, o Patrulheiro também pode fazer um ataque com arma.',{comando:'classico'}),
    comandarPrimal:p(3,'Fera Primal · Comandar','bonus','Comande a fera a agir durante seu turno.',{comando:'primal'}),
    cederPrimal:p(3,'Atacar · Ceder Ataque à Fera Primal','acao','Abra a ação Atacar cedendo um dos seus ataques para que a fera use Atacar.',{comando:'primal',substituiMP:true}),
    treinoFera:p(7,'Treinamento Excepcional · Comandar','bonus','Se o companheiro clássico não atacar, ordene Disparar, Desengajar ou Ajudar. As armas da fera agora contam como mágicas.',{comando:'treino'}),
    furiaBestial:nota(11,'Fúria Bestial','Ao receber ordem de Atacar, a fera pode fazer dois ataques ou usar seu Multiataque, se o tiver.'),
    compartilharFera:p(15,'Compartilhar Magias','livre','Após conjurar uma magia em você, também aplique o efeito ao companheiro a até 9 m.',{confirmar:'Meu companheiro está a até 9 m',magiaFera:true}),
    velocidadeFera:p(15,'Companheiro · Ação de Velocidade','livre','Use a ação adicional da fera para um ataque, Disparar, Desengajar, Esconder-se ou Usar Objeto.',
      {acaoVelocidadeFera:true,ataqueMagico:true,alvoOpcional:true,comando:'primal'}),
    saudeFera:p(3,'Companheiro · Registrar dano ou cura','livre','Informe o valor bruto. O simulador aplica proteções, PV temporários e efeitos de queda.',{entrada:'Dano bruto ou cura',saudeFera:true,escolhas:{dano:'Recebeu dano',cura:'Recuperou PV'}}),
    testeFera:p(3,'Companheiro · Teste ou resistência','livre','Use o bônus de atributo da fera. O simulador aplica as magias compartilhadas ao teste.',{testeFera:true,compararCB:true}),
    retiradaFera:p(15,'Companheiro · Retirada Acelerada','livre','Use a ação bônus da fera para Disparar enquanto Retirada Acelerada estiver compartilhada.',{retiradaFera:true}),
    reviverPrimal:p(3,'Fera Primal · Reviver','acao','Toque a fera morta há até 1 hora e gaste espaço de 1º círculo ou maior. Ela retorna à vida após 1 minuto com todos os PV.',
      {apenasPrimal:true,slotMinimoMP:1,soEspacoMP:true,confirmar:'Minha fera morreu há até 1 hora e posso tocá-la'})
  },
  'perseguidor-obscuro':{
    emboscador:nota(3,'Emboscador Aterrador','Some Sabedoria à iniciativa. No primeiro turno de cada combate ganha 3 m de caminhada. Cada ação Atacar desse turno pode incluir um ataque extra cujo acerto soma 1d8.'),
    visaoObscura:nota(3,'Visão Umbral','Visão no escuro de 18 m, ou +9 m se já tiver. No escuro é invisível a quem dependa da visão no escuro para enxergá-lo.'),
    menteFerro:nota(7,'Mente de Ferro','Ganha proficiência em resistências de Sabedoria. Se já tiver, escolha Inteligência ou Carisma.'),
    rajadaObscura:nota(11,'Rajada do Perseguidor','Uma vez no seu turno, após errar com arma, faça outro ataque como parte da mesma ação.'),
    esquivaObscura:p(15,'Esquiva Sombria','reacao','Antes do resultado, imponha desvantagem a um ataque contra você que já esteja sem vantagem.',{entrada:'Bônus para acertar do agressor',defesaCA:true})
  },
  'andarilho-do-horizonte':{
    detectarPortal:p(3,'Detectar Portal','acao','Descubra a direção e distância do portal planar mais próximo num raio de 1,6 km. Uma vez por descanso curto ou longo.',{recurso:'detectarPortal'}),
    guerreiroPlanar:p(3,'Guerreiro Planar','bonus','Marque um alvo visível a até 9 m. O próximo acerto com arma neste turno converte todo o dano daquele ataque em força e soma 1d8 (2d8 a partir do nível 11).',{alvo:true,efeitoId:'guerreiroPlanar'}),
    passoEtereo:p(7,'Passo Etéreo','bonus','Conjure Forma Etérea até o fim deste turno e sem espaço. Um uso por descanso curto ou longo.',{recurso:'passoEtereo',efeitoId:'passoEtereo',magiaNivel:7}),
    golpeDistante:nota(11,'Ataque Distante','Antes de cada ataque da ação Atacar, pode teleportar 3 m para um espaço livre visível. Após atacar dois alvos diferentes na mesma ação, pode atacar um terceiro.'),
    defesaEspectral:p(15,'Defesa Espectral','reacao','Ao sofrer dano de ataque, ganhe resistência a todo o dano daquele ataque neste turno.',{entrada:'Dano do ataque antes desta reação',reduzMP:'metade'})
  },
  'exterminador-de-monstros':{
    sentidoCacador:p(3,'Sentido do Caçador','acao','Identifique as defesas de uma criatura visível a até 18 m. A mesa informa o resultado das defesas e se há proteção contra adivinhação.',{recurso:'sentidoCacador',alvo:true}),
    presaExterminador:p(3,'Presa do Exterminador','bonus','Marque um alvo visível a até 18 m. O primeiro acerto com arma contra ele em cada turno causa +1d6. Dura até o descanso ou uma nova marca.',{alvo:true,efeitoId:'presaExterminador'}),
    defesaSobrenatural:nota(7,'Defesa Sobrenatural','Some 1d6 a resistências exigidas pela presa e a testes para escapar do agarrão dela.'),
    nemeseMagica:p(11,'Nêmese do Conjurador','reacao','Quando vir alguém conjurar ou teleportar a até 18 m, force Sabedoria contra sua CD de Patrulheiro. Em falha a tentativa é desperdiçada.',{recurso:'nemeseMagica',alvo:true,teste:'Sabedoria',falhaMP:'Conjuração ou teleporte impedido'}),
    contraExterminador:p(15,'Contra-ataque do Exterminador','reacao','Quando sua presa exige uma resistência, faça um ataque com arma antes do teste. Um acerto garante sucesso na resistência.',ataques)
  },
  'fey-wanderer':{
    golpesPavor:nota(3,'Golpes Pavorosos','Some 1d4 psíquico em acertos com arma. Cada alvo recebe o dano apenas uma vez por turno. Vira 1d6 no nível 11.'),
    glamorFeerico:nota(3,'Glamour Sobrenatural','Some Sabedoria a testes de Carisma, mínimo +1; ganha uma proficiência entre Atuação, Enganação e Persuasão.'),
    torcaoFeerica:p(7,'Torção Sedutora','reacao','Quando você ou uma criatura visível a até 36 m resistir a medo ou encanto, outra criatura visível nessa distância testa Sabedoria ou fica amedrontada ou enfeitiçada.',{alvo:true,teste:'Sabedoria',escolhas:{medo:'Amedrontar',encanto:'Enfeitiçar'},falhaMP:'Afetado por 1 minuto, repete no fim do turno'}),
    reforcoFeerico:p(11,'Reforços Feéricos · Convocar Fada','acao','Conjure Convocar Fada gratuitamente uma vez por descanso longo. Pode dispensar concentração, reduzindo a duração a 1 minuto.',{recurso:'reforcoFeerico',magia:'Summon Fey'}),
    vagarNeblina:p(15,'Vagar na Névoa · Passo Nebuloso','bonus','Conjure Passo Nebuloso sem espaço e traga uma criatura voluntária adjacente. Usos gratuitos iguais a Sabedoria, mínimo 1.',{recurso:'vagarNeblina',magia:'Misty Step',alvoOpcional:true})
  },
  swarmkeeper:{
    enxameReunido:nota(3,'Enxame Reunido','Uma vez no seu turno após acertar, cause 1d6 perfurante, tente mover o alvo até 4,5 m com resistência de Força ou mova a si 1,5 m.'),
    mareEnxame:p(7,'Maré do Enxame','bonus','Voe a 3 m e paire por até 1 minuto. Dura até ficar incapacitado.',{recurso:'mareEnxame',efeitoId:'mareEnxame'}),
    enxamePoderoso:nota(11,'Enxame Poderoso','O dano sobe para 1d8. Ao mover o alvo, pode derrubá-lo. Ao mover a si, ganha meia cobertura até o começo do próximo turno.'),
    dispersarEnxame:p(15,'Dispersão do Enxame','reacao','Ganhe resistência a esta instância de dano e teleporte-se até 9 m para espaço livre e visível.',{recurso:'dispersarEnxame',entrada:'Dano antes desta reação',reduzMP:'metade'})
  },
  drakewarden:{
    domDraco:nota(3,'Dom Dracônico','Aprende Taumaturgia e Dracônico ou outro idioma.'),
    invocarDraco:p(3,'Invocar Companheiro Dracônico','acao','Invoque o draco por um uso gratuito ou um espaço de magia de 1º círculo ou maior. Escolha a essência.',{recurso:'invocarDraco',slotMinimoMP:1,...elemento}),
    comandarDraco:p(3,'Companheiro Dracônico · Comandar','bonus','Use sua ação bônus para ordenar o que o draco fará no turno dele, logo após o seu.',{exige:'invocarDraco',comando:'draco'}),
    infundirDraco:nota(3,'Golpes Infundidos','O draco pode usar a reação dele para somar 1d6 da sua essência a um acerto com arma feito por outra criatura visível que esteja a até 9 m dele.'),
    infundirAliadoDraco:p(3,'Draco · Infundir Acerto de um Aliado','livre','Registre a reação do draco após um aliado visível a até 9 m dele acertar com arma.',{exige:'invocarDraco',alvo:true,defesaBr:true,
      marcasBr:{criticoInfusao:'O ataque do aliado foi crítico'}}),
    eloDraco:nota(7,'Elo de Presa e Escama','Com o draco invocado, ganha resistência à essência. Ele cresce, voa, pode servir de montaria e soma 1d6 elemental na mordida.'),
    soproDraco:p(11,'Sopro do Draco','acao','Você ou o draco sopra em cone de 9 m. Destreza reduz à metade. Um uso gratuito ou espaço de 3º círculo ou maior.',{recurso:'soproDraco',slotMinimoMP:3,...elemento,...area('Destreza')}),
    eloPerfeito:nota(15,'Elo Aperfeiçoado','Draco Grande, pode voar montado, mordida passa a 2d6 elementais. O sopro passa a 10d6.'),
    resistenciaDraco:p(15,'Resistência Reflexiva','reacao','Enquanto você e o draco estiverem a até 9 m um do outro, dê resistência a uma instância de dano sofrida por um dos dois.',{exige:'invocarDraco',recurso:'resistenciaDraco',entrada:'Dano antes desta reação',reduzMP:'metade',marcasBr:{dracoRecebe:'O dano foi sofrido pelo draco'}})
  }
};

export const magiasPatrulheiroMP = {
  'perseguidor-obscuro':{3:['Disguise Self'],5:['Rope Trick'],9:['Fear'],13:['Greater Invisibility'],17:['Seeming']},
  'andarilho-do-horizonte':{3:['Protection from Evil and Good'],5:['Misty Step'],9:['Haste'],13:['Banishment'],17:['Teleportation Circle']},
  'exterminador-de-monstros':{3:['Protection from Evil and Good'],5:['Zone of Truth'],9:['Magic Circle'],13:['Banishment'],17:['Hold Monster']},
  'fey-wanderer':{3:['Charm Person'],5:['Misty Step'],9:['Dispel Magic'],11:['Summon Fey'],13:['Dimension Door'],17:['Mislead']},
  swarmkeeper:{3:['Mage Hand','Faerie Fire'],5:['Web'],9:['Gaseous Form'],13:['Arcane Eye'],17:['Insect Plague']},
  drakewarden:{3:['Thaumaturgy']}
};

export const duracoesMP = {vidaFera:null,vidaFeraTransformada:null,tempFera:null,espelhosFera:null,heroismoFeraUsado:1,letargiaFera:2,retiradaFera:1,velocidadeFeraUsada:1,defesaPaciente:1,palmaVibrante:288000,passoSombrio:1,mantoSombras:null,escudoSolar:null,escudoSolarOff:null,
  tiroKensei:1,apararKensei:1,afiarKensei:10,bracosAstrais:100,rostoAstral:100,despertarAstral:100,asasDragao:1,
  aspectoDragao:10,medoDragao:10,guerreiroPlanar:1,passoEtereo:1,presaExterminador:null,mareEnxame:10,coberturaEnxame:1,
  invocarDraco:null,tranquilidade:null,presasMonge:1,passoVento:1,dracoReagiu:1,primalAgarrado:null,defesaMultiataque:1,
  torcaoFeerica:10,maosDano:2};

export function recursosDaSubclasseMP(classe,id,anteriores) {
  const dados = classe==='monge'?monges[id]:classe==='patrulheiro'?patrulheiros[id]:null;
  if (!dados) return anteriores;
  return Object.values(dados).map(({nivel,nome,efeito})=>({nivel,nome,efeito}));
}

export function normalizarEscolhasMP(ficha,monge,patrulheiro,armas) {
  const dados = ficha.escolhasMP || {};
  const nivel = monge?.nivel||0;
  const disciplinas = Array.isArray(dados.disciplinas)?dados.disciplinas:[];
  const kensei = Array.isArray(dados.kensei)?dados.kensei:[];
  const valida = (escolha,tabela)=>Object.hasOwn(tabela,escolha)?escolha:Object.keys(tabela)[0];
  return {
    disciplinas:monge?.subclasse==='quatro-elementos'?[...new Set(disciplinas)].filter(id=>id!=='afinidade'&&
      Object.hasOwn(alcanceElemental,id)&&alcanceElemental[id].nivel<=nivel).slice(0,limitesDisciplinas(nivel)):[],
    kensei:monge?.subclasse==='kensei'?[...new Set(kensei)].filter(id=>Object.hasOwn(armas,id)&&
      permiteKensei(armas[id])).slice(0,limiteKensei(nivel)):[],
    cacador:Object.fromEntries(escolhasCacador.map(([id,,,tabela])=>[id,valida(dados.cacador?.[id],tabela)])),
    companheiro:valida(dados.companheiro,tiposCompanheiro),fera:valida(dados.fera,ferasBasicas),
    menteFerro:dados.menteFerro==='car'?'car':'int',
    glamour:['Atuação','Enganação','Persuasão'].includes(dados.glamour)?dados.glamour:'Persuasão'
  };
}

export const permiteKensei = arma => !arma.desarmado && !arma.base &&
  (!arma.pesada && !arma.especial || arma.categoria==='longbows');

export function poderesMP(regras,ficha) {
  const monge = regras.porClasse.monge, patr = regras.porClasse.patrulheiro;
  const lista = {...(monge?baseMonge:{}),...(monges[monge?.subclasseId]||{}),...(patrulheiros[patr?.subclasseId]||{})};
  return Object.fromEntries(Object.entries(lista).filter(([id,h])=>{
    const classe = Object.hasOwn(baseMonge,id) || Object.hasOwn(monges[monge?.subclasseId]||{},id)?monge:patr;
    return h.economia && classe.nivel>=h.nivel &&
      (!h.opcao || ficha.escolhasMP.cacador[h.opcao[0]]===h.opcao[1]) &&
      (!h.apenasPrimal||ficha.escolhasMP.companheiro!=='classico') &&
      (!id.startsWith('disc-') || id==='disc-afinidade' || ficha.escolhasMP.disciplinas.includes(id.slice(5))) &&
      (!h.comando || h.comando==='draco' || (ficha.escolhasMP.companheiro==='classico'?h.comando!=='primal':h.comando==='primal'));
  }));
}

export function reservasMP(r,incluir) {
  const m = r.porClasse.monge, p = r.porClasse.patrulheiro;
  if (m?.nivel>=2) incluir('ki','Pontos de ki',m.nivel,true);
  const lista = {
    'warrior-of-the-open-hand':[['integridadeCorporal','Integridade Corporal',6,1]],
    'way-of-mercy':[['misericordiaFinal','Misericórdia Suprema',17,1]],
    'way-of-the-ascendant-dragon':[['presencaDragao','Presença Dracônica',3,1],['soproMonge','Sopro do Dragão',3,r.prof],
      ['asasDragao','Asas Libertas',6,r.prof],['aspectoDragao','Aspecto da Serpe',11,1]],
    'andarilho-do-horizonte':[['detectarPortal','Detectar Portal',3,1,true],['passoEtereo','Passo Etéreo',7,1,true]],
    'exterminador-de-monstros':[['sentidoCacador','Sentido do Caçador',3,Math.max(1,r.mods.sab)],
      ['nemeseMagica','Nêmese do Conjurador',11,1,true]],
    'fey-wanderer':[['reforcoFeerico','Reforços Feéricos',11,1],['vagarNeblina','Vagar na Névoa',15,Math.max(1,r.mods.sab)]],
    swarmkeeper:[['mareEnxame','Maré do Enxame',7,r.prof],['dispersarEnxame','Dispersão do Enxame',15,r.prof]],
    drakewarden:[['invocarDraco','Invocar Draco',3,1],['soproDraco','Sopro do Draco',11,1],['resistenciaDraco','Resistência Reflexiva',15,r.prof]]
  };
  for(const classe of [m,p]) for(const [id,nome,nivel,max,curto] of lista[classe?.subclasseId]||[])
    if(classe.nivel>=nivel) incluir(id,nome,max,curto);
}

export const armaDeMonge = (arma,ficha) => Boolean(arma?.desarmado || arma && (
  arma.categoria==='shortswords' || !arma.marcial && !arma.distancia && !arma.duasMaos && !arma.pesada ||
  ficha.escolhasMP.kensei.includes(arma.base || ficha.arma) ||
  temOpcional(ficha,'armaDedicada')&&!arma.pesada&&!arma.especial&&
    ficha.recursos?.subclasses?.efeitos?.armaDedicadaTasha?.alvo===(arma.base||ficha.arma)));

const rolar = (lados,rng)=>1+Math.floor(rng()*lados);
const dados = (q,lados,rng)=>Array.from({length:q},()=>rolar(lados,rng));
const soma = ns=>ns.reduce((a,b)=>a+b,0);
const inteiro = (valor,min,max,padrao=min) => valor!=='' && Number.isFinite(Number(valor)) ?
  Math.min(max,Math.max(min,Math.trunc(Number(valor)))) : padrao;
const resultado = (nome,estado,detalhe)=>({nome,estado,detalhe,valor:0});
const tipoValido = tipo=>Object.hasOwn(elementosDraconicos,tipo);
export const gastarKi = n => Array(Math.max(0,n)).fill('ki');
export const efeitoMP = (id,alvo='',dado=0,rodadas=duracoesMP[id])=>({id,alvo,dado,rodadas});
const encerrar = id=>({id,encerrar:true});
const foi = (linhas,id,alheio=false)=>linhas.some(l=>l[id] && !!l.turnoAlheio===!!alheio);
const existeAlvo = (linhas,nome)=>linhas.some(l=>alvoIgual(l.alvo,nome));

export function avisoPoderMP(id,p,{regras,ficha,turno,acoes,ataques,efeitos,recursos,furia}) {
  if (p.ki && (recursos.ki?.saldo||0)<p.ki) return 'Faltam pontos de ki.';
  if ((p.magia || p.magiaNivel!==undefined) && furia) return 'A Fúria impede conjurar.';
  if (p.alvosEfeito && !efeitos[p.alvosEfeito]) return 'Marque primeiro um alvo elegível.';
  if (['rajadaGolpes','arteMarcial','raiosSolares','arcoArdente'].includes(id)) {
    const ultimo=acoes.at(-1);
    if (!ultimo?.ataqueConfig || ultimo.ataqueConfig.truque || ultimo.linhas.length<ultimo.totalAtaques)
      return 'Conclua a ação Atacar primeiro.';
    if (id==='raiosSolares' && !ultimo.linhas.some(l=>l.raioSolar)) return 'Use um Raio Solar na ação Atacar primeiro.';
    const defesa = equipamentoDefensivo(ficha);
    if (id==='arteMarcial' && (!ultimo.linhas.some(l=>l.armaMonge) || defesa.usaArmadura || defesa.usaEscudo))
      return 'O golpe de Artes Marciais exige ataque com arma de monge ou desarmado, sem armadura nem escudo.';
    if (turno?.poderDepoisDaAcao && id!=='arteMarcial') return 'Use este efeito imediatamente depois da ação Atacar.';
  }
  if (id==='desviarEnergia' && !efeitos.rostoAstral && !efeitos.despertarAstral) return 'Manifeste também o Rosto do Eu Astral.';
  if (id==='medoDragao' && efeitos.aspectoDragao?.alvo!=='medo') return 'Escolha a aura de Presença Amedrontadora.';
  if (id==='contraExterminador' && !efeitos.presaExterminador) return 'Marque a presa primeiro.';
  if (id==='infundirAliadoDraco' && efeitos.dracoReagiu) return 'A reação do draco já foi usada.';
  if (id==='afiarKensei' && (!ficha.escolhasMP.kensei.includes(regras.arma.base||ficha.arma) || bonusArmaFicha(ficha)))
    return 'Empunhe uma arma Kensei sem bônus mágico.';
  if (id==='tiroKensei' && (!ficha.escolhasMP.kensei.includes(regras.arma.base||ficha.arma) ||
      !(regras.arma.distancia||regras.arma.arremesso))) return 'Empunhe uma arma Kensei que possa atacar à distância.';
  if (id==='comandarPrimal' && acoes.some(a=>a.acao==='sub:cederPrimal') || id==='cederPrimal' && turno?.bonus?.id==='sub:comandarPrimal')
    return 'A fera já recebeu uma ordem para este turno.';
  if (id==='treinoFera' && acoes.some(a=>a.id==='sub:comandarFera' && a.companheiroAtacou)) return 'O companheiro já atacou neste turno.';
  if (id==='rajadaCacador' && !regras.arma.distancia && !regras.arma.arremesso ||
      id==='giroCacador' && (regras.arma.distancia || regras.arma.desarmado)) return 'Equipe uma arma compatível com esta habilidade.';
  if (id==='toqueMorte' && turno?.danos?.some(l=>l.origemPoder===id) && !ataques.some(l=>l.acerto)) return 'Registre um novo abate elegível.';
  return '';
}

function teste(rotulo,mod,cd,modo,rng) {
  const d = dados(modo==='vantagem'||modo==='desvantagem'?2:1,20,rng);
  const total = (modo==='vantagem'?Math.max(...d):Math.min(...d))+mod;
  return {total,passou:total>=cd,detalhe:rotulo+' · d20 ['+d.join(', ')+'] + ('+mod+') = '+total+' · CD '+cd};
}

function linhaDano(nome,tipo,bruto,defesa,detalhe,estado) {
  return {nome,alvo:nome,dano:true,tipo,valor:ajustarDefesa(Math.max(0,bruto),defesa),detalhe,estado};
}

function alvosDaHabilidade(poder,opcoes,alvo) {
  if (!poder.areaMP) return [{nome:alvo||'Alvo',mod:opcoes.testeMod,modo:opcoes.modoTesteHabilidade,defesa:opcoes.defesaHabilidade}];
  const n = inteiro(opcoes.quantidadeHabilidade,0,30,opcoes.alvosHabilidade?.length||1);
  return Array.from({length:n},(_,i)=>({...opcoes.alvosHabilidade?.[i],
    nome:nomeAlvo(opcoes.alvosHabilidade?.[i]?.nome) || 'Criatura '+(i+1)}));
}

function linhasResistencia(alvos,cd,rotulo,perfil,rng,atenuacao) {
  const [q,lados,tipo,metade]=perfil||[];
  if (!alvos.length) return [];
  const rolados=q!==undefined?dados(q,lados,rng):[];
  return alvos.map(a=>{
    const t=teste(rotulo,inteiro(a.mod,-20,30,0),cd,a.modo,rng);
    if (!perfil) return {...resultado(a.nome,t.passou?'Resistiu':atenuacao||'Falhou na resistência',t.detalhe),resistiu:t.passou};
    const bruto=t.passou?(metade?Math.floor(soma(rolados)/2):0):soma(rolados);
    return {...linhaDano(a.nome,tipo,bruto,a.defesa,t.detalhe+' · '+q+'d'+lados+' ['+rolados.join(', ')+']',
      t.passou?'Resistiu'+(metade?' · metade':''):atenuacao||'Falhou'),resistiu:t.passou};
  });
}

export function fichaCompanheiroMP(ficha,regras,efeitos) {
  const patr = regras.porClasse.patrulheiro;
  if (patr?.subclasseId==='drakewarden' && efeitos.invocarDraco) return {
    nome:'Companheiro Dracônico',tipo:'draco',ca:14+regras.prof,pv:5+5*patr.nivel,acerto:3+regras.prof,
    dano:regras.prof,elemento:efeitos.invocarDraco.alvo,extra:patr.nivel>=15?2:patr.nivel>=7?1:0,dado:6,tipoDano:'perfurante',
    movimento:patr.nivel>=7?'12 m e voo de 12 m':'12 m'};
  if (patr?.subclasseId!=='mestre-das-feras') return null;
  const tipo=ficha.escolhasMP.companheiro;
  const perfil=tipo==='classico'?ficha.escolhasMP.fera:tipo;
  const vital=pv=>({pv,pvAtual:efeitos.vidaFera?.alvo===perfil?Math.min(pv,efeitos.vidaFera.dado):pv,perfil});
  if(tipo==='classico') {
    const fera=ferasBasicas[ficha.escolhasMP.fera];
    const des={lobo:2,pantera:2,texugo:0,doninha:3,aranha:3,serpente:4}[ficha.escolhasMP.fera];
    return {...fera,tipo,des,ndNormal:ficha.escolhasMP.fera==='doninha'?.125:.25,tipoDano:fera.tipo,ca:fera.ca ? fera.ca+regras.prof:null,...vital(Math.max(fera.pv??0,4*patr.nivel)),
      acerto:fera.acerto===undefined?undefined:fera.acerto+regras.prof,dano:(fera.fixo||0)+regras.prof};
  }
  return {nome:tiposCompanheiro[tipo],tipo,des:tipo==='ceu'?3:2,ca:13+regras.prof,...vital((tipo==='ceu'?4:5)*(1+patr.nivel)),
    acerto:patr.acertoMagia,dano:(tipo==='ceu'?3:2)+regras.prof,dado:tipo==='ceu'?4:tipo==='mar'?6:8,
    tipoDano:tipo==='mar'?'perfurante':'cortante',movimento:tipo==='terra'?'12 m e escalada de 12 m':
      tipo==='mar'?'1,5 m e natação de 18 m':'3 m e voo de 18 m'};
}

function simularCompanheiro(ctx) {
  const {id,poder,ficha,regras,efeitos,opcoes,uso,rng,magiasFera=[]}=ctx;
  const info=ctx.companheiro||fichaCompanheiroMP(ficha,regras,efeitos);
  if(!info||info.pvAtual===0||efeitos.letargiaFera) throw Error('Este companheiro não está disponível para agir.');
  const comando = id==='cederPrimal'?'atacar':opcoes.comandoMP || 'atacar';
  const permitidos = poder.acaoVelocidadeFera?['atacar','disparar','desengajar','esconder','objeto']:poder.comando==='treino'?['disparar','desengajar','ajudar']:
    ['atacar','disparar','desengajar','esquivar','ajudar','outro'];
  if(!permitidos.includes(comando)) throw Error('Escolha uma ordem permitida.');
  if(poder.acaoVelocidadeFera) uso.efeitosDeClasse=[efeitoMP('velocidadeFeraUsada')];
  if(comando!=='atacar') return {...uso,nota:info.nome+' · '+({disparar:'Disparada',desengajar:'Desengajar',
    esquivar:'Esquivar',esconder:'Esconder-se',objeto:'Usar Objeto',ajudar:'Ajudar',outro:'Outra ação informada na mesa'})[comando]+'.'};
  const alvo = nomeAlvo(opcoes.alvoHabilidade);
  if(!alvo) throw Error('Informe o alvo do ataque do companheiro.');
  const pat = regras.porClasse.patrulheiro;
  const forma=info.formaMetamorfose;
  const ataqueEscolhido=forma?.acoes[opcoes.ataqueFeraMetamorfose||Object.keys(forma.acoes)[0]];
  if(forma&&!ataqueEscolhido) throw Error('Escolha um ataque da nova forma.');
  const multiForma=forma?.multi&&opcoes.multiFera&&pat.nivel>=11&&!poder.acaoVelocidadeFera?forma.multi:null;
  const quantidade = multiForma?.length??(info.tipo==='draco'||poder.acaoVelocidadeFera?1:pat.nivel>=11?2:1);
  const consumidas=new Set();
  const linhas=Array.from({length:quantidade},(_,i)=>{
    const secundario=i===1 && nomeAlvo(opcoes.alvoSecundarioMP);
    const nome=secundario||alvo;
    if(info.tipo==='mar' && (efeitos.primalAgarrado && !alvoIgual(efeitos.primalAgarrado.alvo,nome) ||
        secundario && !alvoIgual(secundario,alvo))) throw Error('A Fera do Mar precisa soltar a criatura antes de atacar outro alvo com o golpe de agarrar.');
    const original=opcoes.modoCompanheiroMP || opcoes.modo || 'normal';
    const ben=magiasFera.some(m=>m.original==='Bless');
    const invisivel=!opcoes.alvoVeFera&&magiasFera.some(m=>m.original==='Greater Invisibility'||m.original==='Invisibility'&&i===0);
    const matilha=forma?.matilha&&opcoes.matilhaFeraMetamorfose;
    const condicoes=condicoesDaCriatura(efeitos,nome);
    const situacao=ataqueContraCriatura(condicoes,opcoes.alcanceCondicaoAlvo??!forma);
    const modo=modoConformeCondicoes(original,invisivel||matilha||situacao.vantagem.length,situacao.desvantagem.length);
    const rolagem = dados(modo==='vantagem'||modo==='desvantagem'?2:1,20,rng);
    const natural=modo==='vantagem'?Math.max(...rolagem):Math.min(...rolagem);
    const bonusBencao=ben?rolar(4,rng):0;
    const ataqueForma=multiForma?forma.acoes[multiForma[i]]:ataqueEscolhido;
    const ataque = (ataqueForma?.acerto??info.acerto??(inteiro(opcoes.bonusAliado,-20,35,0)+regras.prof))+bonusBencao;
    const ca=inteiro(secundario?opcoes.caSecundariaMP:opcoes.caCompanheiroMP??opcoes.ca,1,40,16);
    const acertou=natural===20||natural!==1&&natural+ataque>=ca;
    const critico=natural===20||acertou&&situacao.critico;
    const multiTexugo=info.multi&&i===1&&opcoes.multiFera;
    const lados = ataqueForma?.dados[1]??(multiTexugo?4:info.dado || inteiro(opcoes.dadoAliado,4,20,6));
    const qtd = ataqueForma?.dados[0]??(multiTexugo?2:info.dados||inteiro(opcoes.qtdDadosAliado,1,8,1));
    const tipo = ataqueForma?.tipo??(multiTexugo?'cortante':info.tipo==='mar'&&opcoes.marContundente?'contundente':
      info.tipoDano||opcoes.tipoDanoFeraMP||'perfurante');
    const base = acertou?dados(qtd*(critico?2:1),lados,rng):[];
    const fixo=ataqueForma?.fixo??(info.acerto===undefined?inteiro(opcoes.danoFixoAliado,-10,30,0)+regras.prof:info.dano);
    const extras=acertou&&info.extra?dados(info.extra*(critico?2:1),6,rng):[];
    const investida=info.tipo==='terra'&&acertou&&i===0&&opcoes.investidaFera;
    const rastro = investida?dados(critico?2:1,6,rng):[];
    const detalhe=['d20 ['+rolagem.join(', ')+'] + '+ataque+' contra CA '+ca,acertou?
      'Dano ['+base.join(', ')+'] + '+fixo:'Errou'];
    if(extras.length) detalhe.push(info.elemento+' ['+extras.join(', ')+']');
    if(rastro.length) detalhe.push('Investida ['+rastro.join(', ')+']');
    if(ben) detalhe.push('Bênção compartilhada +'+bonusBencao);
    if(invisivel) detalhe.push('Invisibilidade compartilhada');
    detalhe.push(...situacao.vantagem,...situacao.desvantagem);
    const efeitosDeClasse=[];
    const invis=magiasFera.find(m=>m.original==='Invisibility');
    if(invis) efeitosDeClasse.push({id:'magiaFera:'+invis.id,encerrar:true});
    if(acertou&&info.tipo==='mar') {
      efeitosDeClasse.push(efeitoMP('primalAgarrado',nome));
      detalhe.push('Alvo agarrado · CD '+pat.cd+' para escapar');
    }
    if(acertou&&!forma&&(info.caida||investida)) {
      const falha=falhaAutomaticaDaCriatura(condicoes,'Força');
      const testeForca=falha?{passou:false,detalhe:'Falha automática · '+falha}:
        teste('Força',inteiro(opcoes.testeMod,-20,30,0),info.caida||pat.cd,opcoes.modoTesteHabilidade,rng);
      detalhe.push(testeForca.detalhe+(testeForca.passou?' · Ficou em pé':' · Caído'));
      if(!testeForca.passou&&nome) efeitosDeClasse.push(efeitoDeCondicao('caido','investidaCompanheiro',nome,null));
    }
    let veneno=0;
    if(acertou&&ataqueForma?.secundario){
      const p=ataqueForma.secundario;
      const t=teste('Constituição',inteiro(opcoes.testeMod,-20,30,0),p.dc,opcoes.modoTesteHabilidade,rng);
      const bruto=soma(dados(p.dados[0],p.dados[1],rng))+p.fixo;
      veneno=ajustarDefesa(t.passou?p.metade?Math.floor(bruto/2):0:bruto,opcoes.defesaElementalMP);
      detalhe.push(t.detalhe+' · '+p.tipo+' '+veneno);
    } else if(acertou&&!forma&&info.veneno) {
      const serpente=info.veneno===11;
      const toxina=rolar(serpente?6:8,rng)+(serpente?soma(dados(2,6,rng)):soma(dados(1,8,rng)));
      const testeVeneno=teste('Constituição',inteiro(opcoes.testeMod,-20,30,0),11,opcoes.modoTesteHabilidade,rng);
      veneno=ajustarDefesa(testeVeneno.passou?Math.floor(toxina/2):toxina,opcoes.defesaElementalMP);
      detalhe.push(testeVeneno.detalhe+' · Veneno '+veneno);
    }
    const buffs=acertou?ghiDanoCompartilhado(magiasFera.filter(m=>!consumidas.has(m.id)),tipo,critico,rng):null;
    let dano=0;
    if(acertou){
      const grupos=buffs.grupos;
      grupos.set(tipo,Math.max(0,soma(base)+fixo+soma(rastro)+(grupos.get(tipo)||0)));
      dano=[...grupos].reduce((total,[elemento,pontos])=>total+ajustarDefesa(pontos,
        elemento===tipo?opcoes.defesaHabilidade:opcoes.defesaElementalMP),0)+ajustarDefesa(soma(extras),opcoes.defesaElementalMP)+veneno;
      detalhe.push(...buffs.notas);
      for(const id of buffs.consumidos){consumidas.add(id);efeitosDeClasse.push({id:'magiaFera:'+id,encerrar:true});}
    }
    return {nome:info.nome+(ataqueForma?' · '+ataqueForma.nome:'')+' · '+nome,alvo:nome,companheiro:true,acerto:acertou,critico,dano:true,tipo,
      valor:dano,
      detalhe:detalhe.join(' · '),efeitosDeClasse};
  });
  if(poder.comando==='classico' && pat.nivel>=5 && opcoes.meuAtaqueFera) {
    const linha=ctx.atacar({...opcoes,nomeAlvo:alvo,ca:opcoes.caCompanheiroMP??opcoes.ca});
    linhas.push(linha);
  }
  return {...uso,linhas,companheiroAtacou:true,nota:info.tipo==='draco'?'O draco resolve a ordem no turno dele, após o seu.':poder.efeito};
}

function fazerRajada(ctx) {
  const {id,regras,opcoes,uso,rng,atacar}=ctx;
  const monge=regras.porClasse.monge;
  const solar=id==='raiosSolares';
  const mercy=monge.subclasseId==='way-of-mercy';
  const rajada=id==='rajadaGolpes';
  const max=monge.subclasseId==='mestre-bebado'&&monge.nivel>=17&&rajada?5:rajada||solar?2:1;
  const n=inteiro(opcoes.quantidadeAtaquesMP,rajada||solar?2:1,max,rajada||solar?2:1);
  const alvos=Array.from({length:n},(_,i)=>opcoes.ataquesMP?.[i]||{nome:opcoes.alvoHabilidade,ca:opcoes.ca,modo:opcoes.modo});
  if(n>2 && (alvos.some(a=>!nomeAlvo(a.nome)) ||
      new Set(alvos.map(a=>nomeAlvo(a.nome).toLocaleLowerCase('pt-BR'))).size!==n))
    throw Error('Frenesi Intoxicado exige um alvo diferente para cada ataque da Rajada.');
  const curas=mercy&&rajada?inteiro(opcoes.curasRajadaMP,0,monge.nivel>=11?2:1,0):0;
  const linhas=[];
  for(const [i,a] of alvos.entries()) {
    if(i<curas) {
      const pv=Math.max(0,rolar(dadoMarcial2014(monge.nivel),rng)+regras.mods.sab);
      linhas.push({...resultado(a.nome||'Mãos de Cura',pv+' PV de cura',monge.nivel>=6?opcoes.condicaoCuraMP||'Pode remover uma condição elegível.':'Substitui um golpe da Rajada.'),
        ...(opcoes.incluiEu?{curaExtra:pv}:{})});
      continue;
    }
    linhas.push(atacar({...opcoes,...a,nomeAlvo:a.nome||opcoes.alvoHabilidade,armaMP:solar?'solar':opcoes.armaMP==='astral'?'astral':'desarmado',
      tecnMao:a.tecnMao||opcoes.tecnMao,maosDanoMP:opcoes.maosDanoMP,emRajada:rajada},linhas));
  }
  return {...uso,linhas,nota:monge.subclasseId==='mestre-bebado'&&rajada?'Técnica Bêbada · Desengajar e +3 m de caminhada neste turno.':uso.nota,
    deslocamentoExtraMP:monge.subclasseId==='mestre-bebado'&&rajada?3:0};
}

export function resolverPoderMP(ctx) {
  const {id,poder,opcoes,ficha,regras,turno,uso,efeitos,recursos,alvo,rng,atacar,conjurar}=ctx;
  const m=regras.porClasse.monge, p=regras.porClasse.patrulheiro;
  const marcial = m ? dadoMarcial2014(m.nivel):4;
  const cd=8+regras.prof+regras.mods.sab;
  const escolha=opcoes.escolhaBr;
  const nEntrada=inteiro(opcoes.valorHabilidade,0,9999,0);
  const alvos = alvosDaHabilidade(poder,opcoes,alvo);
  if (poder.confirmar&&!opcoes.confirmarMP) throw Error('Confirme que o gatilho da habilidade ocorreu.');
  let ki=poder.ki||0;
  if(poder.escalar) {
    const max={dado:20,morte:10,afiar:3,sol:3,solar:Math.floor(m.nivel/2),circulo:limiteKiMagia2014(m.nivel)}[poder.escalar];
    ki=inteiro(opcoes.kiMP,ki,Number.isFinite(max)?max:ki,ki);
  }
  if(uso.gastosSubclasse?.includes('ki')) {
    uso.gastosSubclasse=uso.gastosSubclasse.filter(k=>k!=='ki');
    ki+=poder.altKi;
  }
  const ampliado=id==='soproMonge' && m.nivel>=17 && opcoes.ampliarSopro;
  if(ampliado) ki++;
  if(ki>(recursos.ki?.saldo??0)) throw Error('Faltam pontos de ki.');
  if(ki) uso.gastosSubclasse=[...(uso.gastosSubclasse||[]),...gastarKi(ki)];
  if(poder.efeitoId) uso.efeitosDeClasse=[efeitoMP(poder.efeitoId,alvo)];
  if(poder.magia) {
    const magia=conjurar(poder.magia,poder.escalar==='circulo'||poder.escalar==='solar'?ki-(poder.ki||0):0,uso);
    if(id==='vagarNeblina' && alvo) magia.nota+=' · '+alvo+' pode viajar junto se cumprir os requisitos.';
    return magia;
  }
  if(poder.comando) return simularCompanheiro(ctx);
  if(['arteMarcial','raiosSolares','rajadaGolpes'].includes(id)) return fazerRajada(ctx);
  if(poder.listaAtaques){
    const lista=opcoes.ataquesMP?.length?opcoes.ataquesMP:[{nome:alvo||opcoes.nomeAlvo,ca:opcoes.ca,modo:opcoes.modo}];
    const linhas=[];
    for(const a of lista) {
      if(!nomeAlvo(a.nome) || existeAlvo(linhas,a.nome)) throw Error('Informe alvos diferentes para cada ataque do Multiataque.');
      linhas.push(atacar({...opcoes,...a,nomeAlvo:a.nome,arremesso:id==='rajadaCacador'&&!regras.arma.distancia},linhas));
    }
    return {...uso,linhas};
  }
  if(poder.reduzMP) {
    const restante=Math.floor(nEntrada/2);
    return {...uso,danoRecebido:opcoes.dracoRecebe?0:restante,nota:poder.nome+' · Dano final '+restante+'.'+
      (opcoes.dracoRecebe?' Aplique ao draco.':'')+(id==='dispersarEnxame'?' Pode teleportar até 9 m.':'')};
  }
  if(id==='integridadeCorporal') return {...uso,cura:m.nivel*3,nota:'Integridade Corporal · '+m.nivel*3+' PV recuperados.'};
  if(id==='toqueMorte') return {...uso,pvTemp:Math.max(1,m.nivel+regras.mods.sab),nota:'Toque da Morte · '+Math.max(1,m.nivel+regras.mods.sab)+' PV temporários.'};
  if(id==='encerrarPalma') {
    const t=teste('Constituição',inteiro(opcoes.testeMod,-20,30,0),cd,opcoes.modoTesteHabilidade,rng);
    const linhas=t.passou?[linhaDano(alvo,'necrótico',soma(dados(10,10,rng)),opcoes.defesaHabilidade,t.detalhe,'Resistiu · 10d10 necrótico')]:
      [resultado(alvo,'Falhou · PV reduzidos a 0',t.detalhe)];
    return {...uso,linhas,efeitosDeClasse:[encerrar('palmaVibrante')]};
  }
  if(id==='passoEtereo') return {...uso,magiaNivel:7};
  if(id==='escudoSolar') return {...uso,efeitosDeClasse:efeitos.escudoSolar?[encerrar(id),efeitoMP('escudoSolarOff')]:
    [encerrar('escudoSolarOff'),efeitoMP(id)],
    nota:efeitos.escudoSolar?'A luz do Escudo Solar foi apagada.':'O Escudo Solar está iluminando a área.'};
  if(id==='reflexoSolar') return {...uso,linhas:[linhaDano(alvo,'radiante',5+regras.mods.sab,opcoes.defesaHabilidade,'Retaliação de Escudo Solar')]};
  if(id==='afiarKensei') return {...uso,efeitosDeClasse:[efeitoMP(id,chaveArma(ficha),ki)]};
  if(id==='redirecionarBebado') {
    const tipo=opcoes.tipoDanoMP||'contundente';
    return {...uso,linhas:[linhaDano(alvo,tipo,nEntrada,opcoes.defesaHabilidade,'O ataque que errou você foi redirecionado.')]};
  }
  if(id==='desviarEnergia'){
    const reducao=Math.min(nEntrada,Math.max(0,rolar(10,rng)+regras.mods.sab));
    return {...uso,danoRecebido:nEntrada-reducao,nota:'Desviar Energia · '+reducao+' de dano evitado.'};
  }
  if(id==='presencaDragao'){
    const t=teste(opcoes.pericia||'Persuasão',inteiro(opcoes.testeMod,-20,35,0),inteiro(opcoes.ca,1,40,15),opcoes.modoTesteHabilidade,rng);
    return {...uso,gastosSubclasse:t.passou?uso.gastosSubclasse:[],linhas:[resultado(poder.nome,t.passou?'Passou':'Falhou',t.detalhe)]};
  }
  if(id==='invocarDraco'){
    if(!tipoValido(escolha)) throw Error('Escolha a essência dracônica.');
    return {...uso,efeitosDeClasse:[efeitoMP(id,escolha)],nota:'Draco invocado · Essência '+elementosDraconicos[escolha]+'.'};
  }
  if(id==='infundirAliadoDraco'){
    const rolados=dados(opcoes.criticoInfusao?2:1,6,rng);
    return {...uso,linhas:[linhaDano(alvo,efeitos.invocarDraco.alvo,soma(rolados),opcoes.defesaHabilidade,
      'Golpes Infundidos · Dados ['+rolados.join(', ')+']')],efeitosDeClasse:[efeitoMP('dracoReagiu')]};
  }
  if(poder.curaMP){
    const valor=Math.max(0,(id==='misericordiaFinal'?soma(dados(4,10,rng)):rolar(marcial,rng))+regras.mods.sab);
    return {...uso,cura:!opcoes.incluiEu?0:valor,linhas:[resultado(alvo,valor+' PV '+(id==='misericordiaFinal'?'ao voltar à vida':'de cura'),
      m.nivel>=6&&id==='maosCura'?opcoes.condicaoCuraMP||'Pode remover uma doença ou condição elegível.':poder.efeito)]};
  }
  if(['defenderMare','esquivaObscura','escaparHorda'].includes(id)){
    const rolagem=dados(id==='defenderMare'?1:2,20,rng), natural=Math.min(...rolagem);
    const ca=inteiro(opcoes.ca,1,40,16),total=natural+inteiro(opcoes.valorHabilidade,-20,35,0);
    const estado=natural===20?'Crítico':natural!==1&&total>=ca?'Acertou':'Errou';
    return {...uso,linhas:[resultado(alvo||'Ataque recebido',estado,'d20 ['+rolagem.join(', ')+'] · Total '+total+' contra CA '+ca)]};
  }
  if(id==='aspectoDragao') {
    if(escolha!=='medo' && !tipoValido(escolha)) throw Error('Escolha uma resistência ou a presença amedrontadora.');
    const linhas=escolha==='medo'&&alvo?linhasResistencia([{nome:alvo,mod:opcoes.testeMod,modo:opcoes.modoTesteHabilidade}],cd,'Sabedoria',null,rng,'Amedrontado por 1 minuto'):[];
    if(m.nivel>=17&&opcoes.explodirAura) {
      const tipo=tipoValido(opcoes.tipoDanoMP)?opcoes.tipoDanoMP:tipoValido(escolha)?escolha:'de fogo';
      const alvosArea=alvosDaHabilidade({areaMP:true},opcoes,alvo);
      linhas.push(...linhasResistencia(alvosArea,cd,'Destreza',[3,10,tipo,false],rng));
    }
    const medo=escolha==='medo'&&linhas[0]?.nome===alvo&&linhas[0].resistiu===false?
      [efeitoDeCondicao('amedrontado','medoDragao',alvo,10,cd)]:[];
    return {...uso,linhas,efeitosDeClasse:[efeitoMP(id,escolha),...medo],nota:poder.efeito};
  }
  if(['compartilharFera','saudeFera','testeFera','retiradaFera'].includes(id)) return ctx.ajustarCompanheiro();
  if(poder.arma) return null;
  if(!poder.teste) return uso;
  let perfil=poder.dano?.slice();
  if(poder.escalar==='morte') perfil[0]=ki*2;
  if(poder.escalar==='dado') perfil[0]+=ki-poder.ki;
  if(id==='explosaoSolar') perfil[0]+=2*ki;
  if(id==='bracosAstrais') {
    uso.efeitosDeClasse=[efeitoMP(id)];
    if(opcoes.manifestarRostoMP && m.nivel>=6){
      if(ki+1>recursos.ki.saldo) throw Error('Falta 1 ki para manifestar o rosto junto aos braços.');
      uso.gastosSubclasse.push('ki');
      uso.efeitosDeClasse.push(efeitoMP('rostoAstral'));
    }
    perfil=[2,marcial,'de força',false];
  }
  if(id==='soproMonge'||id==='soproDraco'){
    if(!tipoValido(escolha)) throw Error('Escolha o tipo de dano do sopro.');
    perfil=id==='soproDraco'?[p.nivel>=15?10:8,6,escolha,true]:[ampliado?4:m.nivel>=11?3:2,marcial,escolha,true];
  }
  const linhas=linhasResistencia(alvos,cd,poder.teste,perfil,rng,
    id==='torcaoFeerica'?(escolha==='encanto'?'Enfeitiçado':'Amedrontado')+' por 1 minuto':poder.falhaMP||
    (id==='disc-punhoAr'?'Empurrado até 6 m e/ou caído':id==='disc-chicoteAgua'?'Puxado até 7,5 m ou caído':''));
  if(id==='medoDragao'||id==='torcaoFeerica' || id==='soproMonge') {
    if(id!=='soproMonge') uso.efeitosDeClasse=linhas.filter(l=>!l.resistiu).map(l=>
      efeitoDeCondicao(escolha==='encanto'&&id==='torcaoFeerica'?'enfeiticado':'amedrontado',id,l.nome,10,cd));
  }
  return {...uso,linhas};
}

export function opcoesAtaqueMP(ficha,regras,efeitos,recursos) {
  const m=regras.porClasse.monge, p=regras.porClasse.patrulheiro;
  const plano= p?.subclasseId;
  const caminho=m?.subclasseId;
  return {
    monge:!!m,solar:caminho==='alma-solar',astral:!!(efeitos.bracosAstrais||efeitos.despertarAstral),
    mao:caminho==='warrior-of-the-open-hand',mercy:caminho==='way-of-mercy',presencaSolar:caminho==='way-of-the-ascendant-dragon',
    palma:caminho==='warrior-of-the-open-hand'&&m.nivel>=17&&recursos.ki?.saldo>=3,
    presas:caminho==='quatro-elementos'&&ficha.escolhasMP.disciplinas.includes('presas')&&recursos.ki?.saldo>0,
    golpeKensei:caminho==='kensei'&&m.nivel>=6&&recursos.ki?.saldo>0,
    precisaoKensei:caminho==='kensei'&&m.nivel>=17,
    sorteBebado:caminho==='mestre-bebado'&&m.nivel>=11&&recursos.ki?.saldo>=2,
    coracaoAstral:caminho==='way-of-the-astral-self'&&m.nivel>=11,
    colosso:plano==='hunter'&&ficha.escolhasMP.cacador.presa==='colosso',
    horda:plano==='hunter'&&ficha.escolhasMP.cacador.presa==='horda',
    emboscador:plano==='perseguidor-obscuro',rajadaObscura:plano==='perseguidor-obscuro'&&p.nivel>=11,
    golpeDistante:plano==='andarilho-do-horizonte'&&p.nivel>=11,
    enxame:plano==='swarmkeeper',draco:!!efeitos.invocarDraco&&!efeitos.dracoReagiu
  };
}

export const camposAtaqueMP = ['armaMP','elementoGolpeMP','tecnMao','maosDanoMP','palmaMP','golpeKenseiMP','precisaoKenseiMP',
  'sorteBebadoMP','danoPresasMP','presasMP','alvoFeridoMP','hordaMP','primeiroTurnoObscuro','rajadaObscuraMP',
  'golpeDistanteMP','enxameMP','infusaoDracoMP','venenoMercyMP','golpeAtordoanteMP'];

export function prepararArmaMP(ficha,regras,efeitos,config,sombria) {
  const monge=regras.porClasse.monge;
  if(sombria || !monge) return null;
  const escolha=config.armaMP;
  if(!['desarmado','astral','solar'].includes(escolha) && !(regras.arma.desarmado&&monge)) return null;
  const solar=escolha==='solar';
  const astral=escolha==='astral';
  if(solar && monge.subclasseId!=='alma-solar') throw Error('Raios Solares exigem o Caminho da Alma Solar.');
  if(astral && !(efeitos.bracosAstrais||efeitos.despertarAstral)) throw Error('Manifeste os Braços do Eu Astral primeiro.');
  const artes=!regras.defesa.usaArmadura&&!regras.defesa.usaEscudo;
  const elemento=monge.subclasseId==='way-of-the-ascendant-dragon'&&tipoValido(config.elementoGolpeMP)?config.elementoGolpeMP:'';
  const atributo=solar?'des':astral&&!config.usarForca&&regras.mods.sab>=Math.max(regras.mods.for,artes?regras.mods.des:-Infinity)?
    'sab':!config.usarForca&&artes&&regras.mods.des>regras.mods.for?'des':'for';
  const tipo=solar?'radiante':astral?'de força':efeitos.presasMonge?'de fogo':elemento||'contundente';
  const fixo=regras.mods[atributo];
  const arma={nome:solar?'Raio Solar':astral?'Braço Astral':'Ataque desarmado',
    dado:solar||artes?dadoMarcial2014(monge.nivel):0,desarmado:!solar,distancia:solar,tipo};
  return {regras:{...regras,arma,atributoArma:atributo,acerto:fixo+regras.prof,bonusDano:fixo+Number(!arma.dado),
    podeArmaSagrada:false,combateGrandes:false},solar,astral,desarmado:!solar};
}

export function efeitosAtaqueMP(ctx) {
  const {ficha,regras,config,acao,ataque,acerto,critico,estado,historico,atacar,especial,saldoKi,extras,notas,
    gastos,efeitos,rng,linhasDaAcao}=ctx;
  const m=regras.porClasse.monge, p=regras.porClasse.patrulheiro;
  const mc=m?.subclasseId, ps=p?.subclasseId;
  const atq=estado.subclasses.efeitos;
  const arma=!especial?.solar&&!regras.arma.desarmado;
  const nivelM=m?.nivel||0, nivelP=p?.nivel||0;
  const meuTurno=!config.emOutroTurno;
  const marcial=m?dadoMarcial2014(nivelM):4;
  const kensei=mc==='kensei'&&arma&&ficha.escolhasMP.kensei.includes(regras.arma.base||ficha.arma);
  const magicoTipo=ataque.tipo;
  let converteForca=false;
  let extraMP='';
  const marcadores={};
  const ki=n=>{
    if(saldoKi-gastos.filter(id=>id==='ki').length<n) return false;
    gastos.push(...gastarKi(n));
    return true;
  };
  const adicionar=(nome,tipo,q,lados,fixo=0,crit=true)=>{
    const ns=dados(crit&&critico?2*q:q,lados,rng);
    extras.push({nome,tipo,dados:ns,dado:lados,valor:Math.max(0,soma(ns)+fixo)});
  };
  const salva=(atributo,cd,efeito)=>{
    const t=teste(atributo,inteiro(config.modResistMarcial,-20,30,0),cd,config.modoResistMarcial,rng);
    notas.push(t.detalhe+(t.passou?' · Resistiu':' · '+efeito));
    return !t.passou;
  };
  if(atq.passoSombrio&&meuTurno&&ataque.corpo) efeitos.push(encerrar('passoSombrio'));
  if(especial?.desarmado&&atacar&&ficha.escolhasMP.kensei.includes(ctx.armaEquipada.base || ficha.arma)&&!ctx.armaEquipada.distancia) {
    efeitos.push(efeitoMP('apararKensei',chaveArma(ficha)));
    notas.push('Aparo Ágil · +2 CA até o próximo turno.');
  }
  if(acerto&&nivelM>=5&&ataque.corpo&&!especial?.solar&&ataque.alvo&&config.golpeAtordoanteMP&&ki(1)&&
      salva('Constituição',8+regras.prof+regras.mods.sab,'Atordoado · Golpe Atordoante'))
    efeitos.push({id:marcaCombate('atordoadoMonge',ataque.alvo),alvo:ataque.alvo,rodadas:2});
  if(acerto&&especial?.desarmado){
    if(mc==='warrior-of-the-open-hand'&&config.emRajada&&config.tecnMao){
      if(config.tecnMao==='reacoes'){
        notas.push('Mão Aberta · O alvo fica sem reações até o fim do seu próximo turno.');
        if(ataque.alvo) efeitos.push(efeitoDeCondicao('semReacoes','maoAberta',ataque.alvo,2));
      }
      if(config.tecnMao==='derrubar'&&salva('Destreza',8+regras.prof+regras.mods.sab,'Caído')&&ataque.alvo)
        efeitos.push(efeitoDeCondicao('caido','maoAberta',ataque.alvo,null));
      if(config.tecnMao==='empurrar') salva('Força',8+regras.prof+regras.mods.sab,'Movido até 4,5 m para longe');
    }
    if(mc==='warrior-of-the-open-hand'&&nivelM>=17&&ataque.alvo&&config.palmaMP&&ki(3)){
      efeitos.push(efeitoMP('palmaVibrante',ataque.alvo,0,nivelM*14400));
      notas.push('Palma Vibrante · Alvo marcado por '+nivelM+' dias.');
    }
    if(mc==='way-of-mercy'&&config.maosDanoMP&&!foi(historico,'maosDanoMP',config.emOutroTurno)&&
      (config.emRajada&&nivelM>=11||ki(1))){
      marcadores.maosDanoMP=true;
      adicionar('Mãos de Dano','necrótico',1,marcial,regras.mods.sab);
      if(nivelM>=6&&ataque.alvo&&config.venenoMercyMP!==false) {
        efeitos.push(efeitoMP('maosDano',ataque.alvo));
        notas.push('Toque do Médico · Envenenado até o fim do próximo turno.');
      }
    }
    if(especial.astral&&nivelM>=11&&(atq.rostoAstral||atq.despertarAstral)&&!foi(historico,'corpoAstralMP',config.emOutroTurno)){
      marcadores.corpoAstralMP=true;
      adicionar('Corpo Astral','de força',1,marcial);
    }
    if(atq.presasMonge&&config.danoPresasMP&&ki(1)) adicionar('Presas da Serpente de Fogo','de fogo',1,10);
  }
  if(acerto&&kensei){
    if(!ataque.corpo&&atq.tiroKensei) adicionar('Tiro de Kensei',magicoTipo,1,4);
    if(nivelM>=6&&config.golpeKenseiMP&&!foi(historico,'golpeKenseiMP',config.emOutroTurno)&&ki(1)){
      marcadores.golpeKenseiMP=true;
      adicionar('Golpe Hábil',magicoTipo,1,marcial);
    }
  }
  if(p && acerto && !especial?.solar){
    if(arma && ps==='hunter'&&ficha.escolhasMP.cacador.presa==='colosso'&&!foi(historico,'colossoMP',config.emOutroTurno)&&
        (config.alvoFeridoMP || historico.some(l=>l.acerto&&l.valor>0&&alvoIgual(l.alvo,ataque.alvo)))){
      marcadores.colossoMP=true;
      adicionar('Matador de Colossos',magicoTipo,1,8);
    }
    if(arma&&ps==='perseguidor-obscuro'&&atacar&&acao.emboscadorIndice===linhasDaAcao&&!config.semRapido)
      adicionar('Emboscador Aterrador',magicoTipo,1,8);
    if(arma&&ps==='andarilho-do-horizonte'&&meuTurno&&alvoIgual(atq.guerreiroPlanar?.alvo,ataque.alvo)){
      adicionar('Guerreiro Planar','de força',nivelP>=11?2:1,8);
      efeitos.push(encerrar('guerreiroPlanar'));
      converteForca=true;
    }
    if(arma&&ps==='exterminador-de-monstros'&&alvoIgual(atq.presaExterminador?.alvo,ataque.alvo) &&
        !foi(historico,'presaExterminadorMP',config.emOutroTurno)){
      marcadores.presaExterminadorMP=true;
      adicionar('Presa do Exterminador',magicoTipo,1,6);
    }
    if(arma&&ps==='fey-wanderer'&&ataque.alvo&&!historico.some(l=>l.golpesPavorMP&&alvoIgual(l.alvo,ataque.alvo)&&
        Boolean(l.turnoAlheio)===Boolean(config.emOutroTurno))){
      marcadores.golpesPavorMP=true;
      adicionar('Golpes Pavorosos','psíquico',1,nivelP>=11?6:4);
    }
    if(arma&&ps==='drakewarden'&&atq.invocarDraco&&!atq.dracoReagiu&&config.infusaoDracoMP){
      efeitos.push(efeitoMP('dracoReagiu'));
      adicionar('Golpes Infundidos',atq.invocarDraco.alvo,1,6);
    }
  }
  if(p && acerto && ps==='swarmkeeper'&&meuTurno&&config.enxameMP&&!foi(historico,'enxameMP')){
    marcadores.enxameMP=true;
    if(config.enxameMP==='dano') adicionar('Enxame Reunido','perfurante',1,nivelP>=11?8:6,0,false);
    if(config.enxameMP==='alvo') salva('Força',8+regras.prof+regras.mods.sab,nivelP>=11?'Movido até 4,5 m e pode ficar caído':'Movido até 4,5 m');
    if(config.enxameMP==='mover') {
      notas.push('Enxame Reunido · Você pode se mover 1,5 m.');
      if(nivelP>=11) efeitos.push(efeitoMP('coberturaEnxame'));
    }
  }
  if(atacar&&arma&&meuTurno&&!config.semRapido&&ataque.alvo&&!acao.extraPendenteMP){
    if(ps==='hunter'&&ficha.escolhasMP.cacador.presa==='horda'&&config.hordaMP&&!foi(historico,'hordaMP')){
      marcadores.hordaMP=true;
      extraMP='horda';
    }
    if(ps==='perseguidor-obscuro'&&nivelP>=11&&!acerto&&config.rajadaObscuraMP&&!foi(historico,'rajadaObscuraMP')){
      marcadores.rajadaObscuraMP=true;
      extraMP='rajadaObscura';
    }
    if(ps==='andarilho-do-horizonte'&&nivelP>=11&&config.golpeDistanteMP&&
       new Set([...acao.linhas.filter(l=>l.ataqueArma&&l.alvo).map(l=>l.alvo.toLocaleLowerCase('pt-BR')),ataque.alvo.toLocaleLowerCase('pt-BR')]).size>=2&&
        !acao.linhas.some(l=>l.golpeDistanteMP)){
      marcadores.golpeDistanteMP=true;
      extraMP='golpeDistante';
    }
  }
  if(ps==='andarilho-do-horizonte'&&nivelP>=11&&atacar&&meuTurno) notas.push('Ataque Distante · Pode teleportar 3 m antes deste ataque.');
  return {marcadores,converteForca,extraMP};
}
