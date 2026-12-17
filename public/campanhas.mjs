export const campanhas = [
  { id: 'strahd', nome: 'Curse of Strahd', mestre: 'Gostoso' },
  { id: 'avernus', nome: 'Descida a Avernus', mestre: 'John' },
];

export function rotuloCampanha(id) {
  const campanha = campanhas.find(item => item.id === id);
  return campanha ? campanha.nome + ' · Mestre ' + campanha.mestre : 'Sem campanha';
}
