import { livrosOficiais } from './referencias-oficiais.mjs';
import { livrosDeSubclasses } from './subclasses-2014.mjs';
import { livrosDeRacas } from './racas-2014.mjs';

export const livrosDaFicha = {
  ...livrosOficiais,
  ...livrosDeSubclasses,
  ...livrosDeRacas,
  eberron:{nome:'Eberron: Rising from the Last War',ano:2019},
};

export function normalizarLivrosFicha(valores) {
  if(!Array.isArray(valores)) return null;
  const escolhidos=new Set(valores.filter(id=>typeof id==='string'));
  return Object.keys(livrosDaFicha).filter(id=>id==='ldj'||escolhidos.has(id));
}

export const livrosDaClasse = id => id==='artifice'?['tasha','eberron','wayfinder']:['ldj'];

const republicacoes = {
  mentor:['scag'], espadachim:['scag'], 'alma-solar':['scag'], 'feiticeiro-da-tempestade':['scag'],
  bladesinging:['scag'], alquimista:['eberron','wayfinder'], artillerist:['eberron'], 'battle-smith':['eberron'],
};

export const livrosDaSubclasse = (id,subclasse) => [subclasse.livro||'ldj',...(republicacoes[id]||[])];

export const livroPermitido = (selecionados,fontes) => selecionados==null||fontes.some(id=>selecionados.includes(id));
