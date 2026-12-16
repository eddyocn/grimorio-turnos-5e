const opcional=(classe,nivel,nome,efeito,dados={})=>({classe,nivel,nome,efeito,...dados});

export const opcionaisTasha={
  boteInstintivo:opcional('barbaro',7,'Bote Instintivo','Ao entrar em Fúria, você pode se deslocar até metade do seu deslocamento como parte da mesma ação bônus.'),
  miraFirme:opcional('ladino',3,'Mira Firme','Se ainda não se moveu, use uma ação bônus para ter vantagem no próximo ataque deste turno. Seu deslocamento fica zerado até o fim do turno.',{economia:'bonus'}),
  armaDedicada:opcional('monge',2,'Arma Dedicada','Escolha uma arma simples ou marcial com a qual tem proficiência ao terminar um descanso. Ela se torna arma de monge se não tiver as propriedades pesada ou especial.',{economia:'livre'}),
  ataqueImpulsionado:opcional('monge',3,'Ataque Impulsionado por Ki','Após gastar ki como parte da sua ação, use a ação bônus para atacar com uma arma de monge ou com um golpe desarmado.',{economia:'bonus',arma:true,alvo:true}),
  curaAcelerada:opcional('monge',4,'Cura Acelerada','Como ação, gaste 2 ki para se curar em um dado de Artes Marciais mais proficiência.',{economia:'acao',recurso:'ki'}),
  miraFocada:opcional('monge',5,'Mira Focada','Ao errar um ataque, gaste de 1 a 3 ki para somar +2 ao resultado por ponto gasto.'),
  poderDivinoClerigo:opcional('clerigo',2,'Canalizar Poder Divino','Use ação bônus e Canalizar Divindade para recuperar um espaço gasto até metade do bônus de proficiência, arredondado para cima.',
    {economia:'bonus',canal:true,escolherEspaco:true}),
  poderDivinoPaladino:opcional('paladino',3,'Canalizar Poder Divino','Use ação bônus e Canalizar Divindade para recuperar um espaço gasto até metade do bônus de proficiência, arredondado para cima.',
    {economia:'bonus',canal:true,escolherEspaco:true}),
  golpesAbencoados:opcional('clerigo',8,'Golpes Abençoados','Uma vez até o início do seu próximo turno, acrescente 1d8 radiante ao dano de um truque ou de um ataque com arma. Substitui Golpe Divino ou Conjuração Potente do domínio.'),
  orientacaoMagica:opcional('feiticeiro',5,'Orientação Mágica','Ao falhar em um teste de atributo, gaste 1 ponto de feitiçaria para rerrolar um d20 da jogada. Use o novo dado.'),
  exploradorHabil:opcional('patrulheiro',1,'Explorador Hábil','Substitui Explorador Natural. Escolha uma perícia em que já tem proficiência e dobre seu bônus nela no 1º nível. A partir do 6º, ganhe deslocamento adicional, escalada e natação. Do 10º em diante, ganhe Fôlego Incansável.'),
  inimigoMarcadoTasha:opcional('patrulheiro',1,'Inimigo Favorecido · Tasha','Ao acertar uma criatura, você pode marcá-la por até 1 minuto com concentração. O primeiro acerto que causa dano no seu turno recebe 1d4 extra, 1d6 no nível 6 e 1d8 no nível 14. Substitui Inimigo Favorito.'),
  conscienciaPrimalTasha:opcional('patrulheiro',3,'Consciência Primal','Aprenda novas magias de percepção conforme ganha níveis de patrulheiro. Cada uma pode ser conjurada sem espaço uma vez por descanso longo. Substitui Consciência Primitiva.'),
  veuNatureza:opcional('patrulheiro',10,'Véu da Natureza','Fique invisível até o início do seu próximo turno usando uma ação bônus. Substitui Esconder-se à Vista de Todos.',{economia:'bonus',recurso:'veuNatureza'}),
  companheiroSelvagem:opcional('druida',2,'Companheiro Selvagem','Use uma ação e um uso de Forma Selvagem para conjurar Encontrar Familiar sem materiais. O familiar feérico dura meia hora por nível de druida.',
    {economia:'acao',recurso:'formaSelvagem',familiarTasha:true}),
  inspiracaoMagica:opcional('bardo',2,'Inspiração Mágica','O aliado inspirado pode gastar o dado após conjurar uma magia que causa dano ou cura. Some o dado ao valor para um dos alvos.',
    {economia:'livre',inspiracaoTasha:true})
};

export const magiasConscienciaPrimal={3:'Speak with Animals',5:'Beast Sense',9:'Speak with Plants',13:'Locate Creature',17:'Commune With Nature'};
export const magiasPrimalNoNivel=nivel=>Object.entries(magiasConscienciaPrimal).filter(([n])=>nivel>=Number(n));
export const chaveConscienciaPrimal=nivel=>'primalTasha-'+nivel;
export const criaturasConsciencia={aberracao:'Aberrações',celestial:'Celestiais',dragao:'Dragões',elemental:'Elementais',
  feerico:'Feéricos',infero:'Ínferos',mortoVivo:'Mortos-vivos'};

export const duracoesTasha={inimigoMarcadoTasha:10,danoInimigoTasha:1,escondidoPatrulheiro:null,camuflagemPatrulheiro:null,conscienciaPrimitivaAtiva:90,miraFirme:1,miraFirmeGasta:1,veuNatureza:1,golpesAbencoados:1,armaDedicadaTasha:null};
export const rotulosTasha={inimigoMarcadoTasha:'Inimigo Favorecido · Concentração',danoInimigoTasha:'Inimigo Favorecido · Dano aplicado',escondidoPatrulheiro:'Desaparecer · Escondido',
  camuflagemPatrulheiro:'Esconder-se à Vista de Todos · Camuflado',conscienciaPrimitivaAtiva:'Consciência Primitiva ativa',armaDedicadaTasha:'Arma Dedicada',miraFirme:'Mira Firme · Vantagem no próximo ataque',miraFirmeGasta:'Mira Firme · Deslocamento zero',
  veuNatureza:'Véu da Natureza · Invisível',golpesAbencoados:'Golpes Abençoados · Já usado'};
export const temOpcional=(ficha,id)=>Boolean(ficha.opcionaisTasha?.habilitadas?.includes(id));

export function opcionaisDeClasses(composicao){
  return Object.entries(opcionaisTasha).filter(([,op])=>composicao.some(c=>c.classe===op.classe&&Number(c.nivel)>=op.nivel));
}

export function normalizarOpcionais(dados,composicao){
  const permitidas=new Set(opcionaisDeClasses(composicao).map(([id])=>id));
  const habilitadas=Array.isArray(dados?.habilitadas)?[...new Set(dados.habilitadas)].filter(id=>permitidas.has(id)):[];
  return {
    habilitadas,
    periciaExplorador:habilitadas.includes('exploradorHabil')?String(dados?.periciaExplorador||'').slice(0,40):''
  };
}

export function poderesOpcionais(ficha,regras){
  const poderes=Object.fromEntries(Object.entries(opcionaisTasha).filter(([id,p])=>p.economia&&temOpcional(ficha,id))
    .map(([id,p])=>[id,{...p,tasha:true,...(id==='inspiracaoMagica'?{foraAcaoDBA:true}:{}),...(p.escolherEspaco?{recurso:id,nome:p.nome+' · '+regras.porClasse[p.classe].classe.nome}:{}),
      ...(id==='inspiracaoMagica'?{alvo:true,alvosInspiradosCB:true}:{}),...(id==='armaDedicada'?{foraAcaoDBA:true}:{}),
      ...(id==='companheiroSelvagem'&&regras.porClasse.druida?.nivel>=20?{recurso:''}:{}),
      ...(id==='armaDedicada'?{marcasBr:{descansoDedicado:'Terminei um descanso e toquei esta arma com a qual tenho proficiência'}}:{})}]));
  if(temOpcional(ficha,'exploradorHabil')&&regras.porClasse.patrulheiro?.nivel>=10) poderes.folegoIncansavel={
    nome:'Fôlego Incansável',efeito:'Ganhe 1d8 + Sabedoria em PV temporários, mínimo de 1.',economia:'acao',tasha:true,recurso:'folegoIncansavel'};
  return poderes;
}

export function reservasOpcionais(ficha,regras,incluir){
  for(const id of ['poderDivinoClerigo','poderDivinoPaladino']){
    if(!temOpcional(ficha,id)) continue;
    const opcional=opcionaisTasha[id], c=regras.porClasse[opcional.classe];
    const niveis=id==='poderDivinoClerigo'?[6,18]:[7,15];
    incluir(id,opcional.nome+' · '+c.classe.nome,1+niveis.filter(n=>c.nivel>=n).length);
  }
  if(temOpcional(ficha,'inimigoMarcadoTasha')) incluir('inimigoMarcadoTasha','Inimigo Favorecido',regras.prof);
  if(temOpcional(ficha,'conscienciaPrimalTasha')) for(const [nivel,nome] of magiasPrimalNoNivel(regras.porClasse.patrulheiro.nivel))
    incluir(chaveConscienciaPrimal(nivel),'Consciência Primal · '+nome,1);
  if(temOpcional(ficha,'veuNatureza')) incluir('veuNatureza','Véu da Natureza',regras.prof);
  if(temOpcional(ficha,'exploradorHabil')&&regras.porClasse.patrulheiro?.nivel>=10) incluir('folegoIncansavel','Fôlego Incansável',regras.prof);
}

export function caracteristicasTasha(ficha,classe,habilidades){
  const novas=Object.entries(opcionaisTasha).filter(([id,op])=>op.classe===classe&&temOpcional(ficha,id)).map(([,op])=>op);
  const remover=classe==='patrulheiro'?[
    ...(temOpcional(ficha,'exploradorHabil')?['Natural Explorer','Explorador Natural']:[]),
    ...(temOpcional(ficha,'inimigoMarcadoTasha')?['Favored Enemy','Inimigo Favorito','Inimigo Favorecido']:[]),
    ...(temOpcional(ficha,'conscienciaPrimalTasha')?['Primeval Awareness','Consciência Primitiva']:[]),
    ...(temOpcional(ficha,'veuNatureza')?['Hide in Plain Sight']:[])
  ]:[];
  return [...habilidades.filter(h=>!remover.some(n=>(h.original||h.nome).startsWith(n))),...novas].sort((a,b)=>a.nivel-b.nivel);
}

export const poderDivinoMaximo=prof=>Math.ceil(prof/2);

export function usouKiNaAcao(acao){
  return !!((acao?.acao||acao?.id==='atacar')&&(acao.gastosSubclasse?.includes('ki')||acao.linhas?.some(l=>l.gastosSubclasse?.includes('ki'))));
}
