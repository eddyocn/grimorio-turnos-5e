import { subclassesOficiais } from './referencias-oficiais.mjs';
import { fichasDeHabilidades2014 } from './barbaro-ladino-2014.mjs';
import { recursosDaSubclasseMP } from './monge-patrulheiro-2014.mjs';
import { habilidadesDaSubclasseMF } from './mago-feiticeiro-2014.mjs';
import { habilidadesCB, magiasDosDominios } from './clerigo-bardo-2014.mjs';
import { habilidadesDBA, magiasDBA } from './druida-bruxo-artifice-2014.mjs';

export const livrosDeSubclasses = {
  bigby:{nome:'Bigby Presents: Glory of the Giants', ano:2023, link:'https://www.dndbeyond.com/sources/dnd/gotg'},
  ravenloft:{nome:"Van Richten’s Guide to Ravenloft", ano:2021, link:'https://www.dndbeyond.com/sources/dnd/vrgtr'},
  wildemount:{nome:"Explorer’s Guide to Wildemount", ano:2020, link:'https://www.dndbeyond.com/sources/dnd/egtw'},
  dragonlance:{nome:'Dragonlance: Shadow of the Dragon Queen', ano:2022, link:'https://www.dndbeyond.com/sources/dnd/sotdq'}
};

const complementos = {
  barbaro:[{nome:'Caminho do Gigante', livro:'bigby'}],
  bardo:[{nome:'Colégio dos Espíritos', livro:'ravenloft'}],
  bruxo:[{nome:'Patrono Morto-vivo', livro:'ravenloft'}],
  feiticeiro:[{nome:'Feitiçaria Lunar', livro:'dragonlance'}],
  guerreiro:[{nome:'Cavaleiro do Eco', livro:'wildemount'}],
  mago:[{nome:'Magia da Cronurgia', livro:'wildemount'}, {nome:'Magia da Graviturgia', livro:'wildemount'}]
};

export const referenciasDeSubclasse = id => [...(subclassesOficiais[id] || []), ...(complementos[id] || [])]
  .filter(ref => (ref.edicao ?? 2014) === 2014);

// Os IDs usados nas fichas existentes continuam válidos.
const anteriores = {
  'Caminho do Berserker':'path-of-the-berserker', 'Colégio do Conhecimento':'college-of-lore',
  Ínfero:'fiend-patron', Vida:'life-domain', 'Círculo da Terra':'circle-of-the-land',
  'Linhagem Dracônica':'draconic-sorcery', Campeão:'champion', Ladrão:'thief', Evocação:'evoker',
  'Mão Aberta':'warrior-of-the-open-hand', Devoção:'devocao', Caçador:'hunter', Alchemist:'alquimista'
};

const republicacoes = new Set(['Storm Sorcery', 'Mastermind', 'Swashbuckler', 'Way of the Sun Soul']);
const nomes = {
  'Caminho do Berserker':'Caminho do Furioso', 'Guardião Ancestral':'Caminho do Guardião Ancestral',
  'Arauto da Tempestade':'Caminho do Arauto da Tempestade', Fanático:'Caminho do Fanático',
  'Path of the Beast':'Caminho da Besta', 'Path of Wild Magic':'Caminho da Magia Selvagem',
  'Path of the Battlerager':'Caminho do Furioso de Batalha (Battlerager)',
  'College of Creation':'Colégio da Criação', 'College of Eloquence':'Colégio da Eloquência',
  'The Fathomless':'Patrono das Profundezas', 'The Genie':'Patrono Gênio', 'The Undying':'Patrono Imortal',
  'Order Domain':'Domínio da Ordem', 'Peace Domain':'Domínio da Paz', 'Twilight Domain':'Domínio do Crepúsculo',
  'Arcana Domain':'Domínio Arcano', 'Circle of Spores':'Círculo dos Esporos',
  'Circle of Stars':'Círculo das Estrelas', 'Circle of Wildfire':'Círculo do Fogo Selvagem',
  'Aberrant Mind':'Mente Aberrante', 'Clockwork Soul':'Alma Mecânica', 'Psi Warrior':'Guerreiro Psiônico',
  'Rune Knight':'Cavaleiro Rúnico', 'Purple Dragon Knight':'Cavaleiro do Dragão Púrpura (Estandarte)',
  Phantom:'Fantasma', Soulknife:'Lâmina da Alma', Bladesinging:'Canção da Lâmina',
  'Order of Scribes':'Ordem dos Escribas', 'Mão Aberta':'Caminho da Mão Aberta',
  'Way of Mercy':'Caminho da Misericórdia', 'Way of the Astral Self':'Caminho do Eu Astral',
  'Way of the Long Death':'Caminho da Morte Longa', 'Way of the Ascendant Dragon':'Caminho do Dragão Ascendente',
  'Oath of Glory':'Juramento da Glória', 'Oath of the Watchers':'Juramento dos Vigilantes',
  'Oath of the Crown':'Juramento da Coroa', 'Fey Wanderer':'Andarilho Feérico',
  Swarmkeeper:'Guardião do Enxame', Drakewarden:'Guardião Dracônico', Alchemist:'Alquimista',
  Armorer:'Armeiro', Artillerist:'Artilheiro', 'Battle Smith':'Ferreiro de Batalha'
};

const slug = nome => nome.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '');

export function subclassesDaClasse(id, existentes) {
  const opcoes = { ...existentes };
  for (const ref of referenciasDeSubclasse(id)) {
    if (republicacoes.has(ref.nome) ||
      (ref.nome === 'Bladesinging' && ref.livro === 'scag')) continue;
    const chave = anteriores[ref.nome] || slug(ref.nome);
    const prefixos = { clerigo:'Domínio de ', mago:'Escola de ', paladino:'Juramento de ', monge:'Caminho de ' };
    const prefixo = prefixos[id];
    const nome = nomes[ref.nome] || (prefixo && ref.livro === 'ldj' && id !== 'mago' ?
      prefixo + ref.nome : id === 'mago' && ref.livro === 'ldj' ? 'Escola de ' + ref.nome : ref.nome);
    const conjuracaoParcial = id === 'guerreiro' && ref.nome === 'Cavaleiro Arcano' ||
      id === 'ladino' && ref.nome === 'Trapaceiro Arcano';
    opcoes[chave] = { recursos:conjuracaoParcial ? [{nivel:3, nome:'Conjuração', efeito:'Usa Inteligência para conjurar magias de mago. Confira as restrições de escola ao escolher as magias na mesa.'}] : [],
      ...existentes[chave], nome, livro:ref.livro, pagina:ref.pagina, conjuracaoParcial };
    opcoes[chave].recursos = fichasDeHabilidades2014(id,chave,opcoes[chave].recursos);
    opcoes[chave].recursos = recursosDaSubclasseMP(id,chave,opcoes[chave].recursos);
    opcoes[chave].recursos = habilidadesDaSubclasseMF(id,chave,opcoes[chave].recursos);
    opcoes[chave].recursos = habilidadesCB(id,chave,opcoes[chave].recursos);
    opcoes[chave].recursos = habilidadesDBA(id,chave,opcoes[chave].recursos);
    const dba=magiasDBA(id,chave);
    if(dba.sempre) opcoes[chave].magias={...opcoes[chave].magias,...dba.sempre};
    if(dba.expandidas) opcoes[chave].magiasExpandidas=dba.expandidas;
    if(id==='clerigo'&&magiasDosDominios[chave]) opcoes[chave].magias=magiasDosDominios[chave];
  }
  if(id==='druida') for(const chave of Object.keys(opcoes).filter(k=>k.startsWith('circle-of-the-land-')))
    opcoes[chave]={...opcoes[chave],recursos:habilidadesDBA(id,chave,opcoes[chave].recursos)};
  if(id==='druida'&&opcoes['circle-of-the-land-underdark']) opcoes['circle-of-the-land-underdark'].magias={
    3:['Spider Climb','Web'],5:['Gaseous Form','Stinking Cloud'],7:['Greater Invisibility','Stone Shape'],9:['Cloudkill','Insect Plague']};
  return opcoes;
}
