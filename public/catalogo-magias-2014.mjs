import { acessosMagias2014 } from './acessos-magias-2014.mjs';
import { livrosDaFicha } from './livros-ficha-2014.mjs';
import { alcanceElemental } from './monge-patrulheiro-2014.mjs';
import { classes, livrosDaMagia, listasOpcionaisDaMagia, magiasPorLivro } from './regras.mjs';

const publicacoes = new Map();
for(const ref of magiasPorLivro){
  if(!publicacoes.has(ref.id)) publicacoes.set(ref.id,new Map());
  publicacoes.get(ref.id).set(ref.livro,ref);
}

export const livrosDoCatalogo = Object.entries(livrosDaFicha)
  .filter(([id])=>id==='ldj'||magiasPorLivro.some(ref=>ref.livro===id));

export const nomeDaClasse = id => classes[id]?.nome||'';
const tiposDeGenio={Dao:'Dao',Djinni:'Djinn',Efreeti:'Efreet',Marid:'Marid'};
const magiasDosElementos = new Map(Object.values(alcanceElemental).filter(poder=>poder.magia).map(poder=>[poder.magia,poder.nome]));

export function acessosDaMagia(magia){
  const acessos=[...(acessosMagias2014[magia.id]?.[2]||[])];
  const disciplina=magiasDosElementos.get(magia.original);
  if(disciplina) acessos.push(['monge:quatro-elementos',[disciplina]]);
  return acessos.map(acesso=>{
    const [chave,restricoes]=Array.isArray(acesso)?acesso:[acesso,[]];
    const [classe,id]=chave.split(':');
    const subclasse=classes[classe].subclasses[id];
    const subtipo=restricoes.map(item=>tiposDeGenio[item]||item).join(' ou ');
    return {chave,classe,nome:subclasse.nome,subtipo};
  });
}

export function referenciasDaMagia(magia,livro=''){
  return livrosDaMagia(magia).sort((a,b)=>livrosDaFicha[a].ano-livrosDaFicha[b].ano)
    .map(id=>{
      const ref=publicacoes.get(magia.id)?.get(id);
      return {id,nome:livrosDaFicha[id].nome,selecionado:id===livro,pagina:ref?.pagina,paginaIndice:ref?.paginaIndice};
    });
}

export function referenciaNoLivro(magia,livro){
  return publicacoes.get(magia.id)?.get(livro)||magia;
}

export function magiaAtendeAcesso(magia,classe,subclasse){
  if(subclasse){
    const [origem,id]=subclasse.split(':');
    if(classe&&origem!==classe) return false;
    if(acessosDaMagia(magia).some(acesso=>acesso.chave===subclasse)) return true;
    if(classes[origem]?.subclasses[id]?.conjuracaoParcial) return magia.nivel<=4&&magia.classes.includes('mago');
    return magia.classes.includes(origem)||listasOpcionaisDaMagia(magia).includes(origem);
  }
  return !classe||magia.classes.includes(classe)||listasOpcionaisDaMagia(magia).includes(classe)||
    acessosDaMagia(magia).some(acesso=>acesso.classe===classe);
}
