# Grimório de Turnos

Aplicação web em português para jogadores de **Dungeons & Dragons 5ª edição (2014)**. Organize vários personagens, consulte magias e habilidades, simule turnos de combate e anote o que aconteceu em cada sessão. A interface funciona no navegador de computador e celular.

[Abrir o Grimório hospedado](https://grimorio-turnos-5e.delightfulknack6.chatgpt.site/mesa) · [Como o código funciona](docs/ARQUITETURA.md) · [Roteiro de verificação](docs/VALIDACAO.md)

## O que dá para fazer

| Área | Recursos |
| --- | --- |
| **Personagens** | Crie várias fichas e alterne entre elas pela tela inicial. |
| **Ficha** | Defina classe, subclasse, níveis de multiclasse e atributos. Confira a classe de armadura, os equipamentos ativos, o resumo das moedas, os modificadores, as habilidades e os espaços de magia. |
| **Inventário** | Cadastre itens por personagem com descrição e quantidade. Busque por texto ou categoria, equipe armas, armaduras e escudos, configure poções de cura e acompanhe a carteira em cinco moedas. |
| **Grimório** | Alterne entre **Magias da ficha** e **Catálogo completo**. Combine busca por nome com filtros por livro, classe, subclasse e círculo. Consulte as fontes e os acessos de classe, inclusive os que dependem de uma subclasse ou opção de classe. |
| **Simulador** | Controle ação, ação bônus, reação, movimento e recursos de classe durante o turno. Role ataques, magias e habilidades implementadas e acompanhe dano, concentração, condições, efeitos ativos e ataques de companheiros e criaturas invocadas. |
| **Diário** | Crie capítulos com título, data e texto. Cada personagem tem seu próprio diário. |
| **Compêndio** | Consulte progressão, subclasses e habilidades de referência das classes disponíveis. |

## Comece pela ficha

1. Em **Personagens**, crie uma ficha. Selecione os livros da campanha, a classe, a subclasse e o nível. Adicione outras classes se o personagem usar multiclasse.
2. Preencha atributos e equipamento. Os modificadores são calculados a partir dos valores dos atributos. Por exemplo, **Força 18** dá **+4** de modificador. Com uma espada que use Força, entram também a proficiência, se aplicável, e os bônus da arma.
3. Adicione as magias na edição da ficha. A lista serve para organizar as magias do personagem e aceita quantas você precisar cadastrar. Os espaços por círculo continuam limitando as conjurações que consomem esse recurso no simulador.
4. Abra a aba **Simulador** para acessar os controles de combate. Configure o alvo e escolha a ação ou habilidade. Um paladino de nível 9, por exemplo, faz dois ataques ao usar a ação **Atacar** por causa de Ataque Extra. Os dois ataques fazem parte da mesma ação.
5. Depois da sessão, abra **Diário** e registre o capítulo com título, data e anotações.

## Rodar na sua máquina

Instale [Git](https://git-scm.com/downloads) e [Node.js](https://nodejs.org/) com npm. O projeto exige **Node.js 22.13 ou superior**. Use Node.js 24 LTS para seguir a configuração validada.

```sh
git clone https://github.com/eddyocn/grimorio-turnos-5e.git
cd grimorio-turnos-5e
npm run install:ci
npm run dev
```

Abra [http://127.0.0.1:5173/mesa.html](http://127.0.0.1:5173/mesa.html). Para acessar no celular, use a versão hospedada. O servidor de desenvolvimento escuta no próprio computador.

| Comando | Resultado |
| --- | --- |
| `npm run install:ci` | Instala as dependências registradas em `package-lock.json`. |
| `npm run dev` | Inicia o servidor de desenvolvimento. |
| `npm run build` | Gera o build do Worker e os arquivos do cliente em `dist/`. |
| `npm start` | Abre o build local, depois de `npm run build`. Use o endereço mostrado no terminal e abra `/mesa.html`. |

Em uma cópia local, fichas e diários ficam no armazenamento do navegador. Use o mesmo navegador, perfil e endereço para reencontrar os dados. Limpar os dados do site apaga a cópia local. No ChatGPT Sites, a sincronização usa a conta autenticada e o banco D1. Uma cópia local e a versão hospedada têm armazenamentos separados.

## Escopo das regras

O projeto segue as regras de **2014** e as opções oficiais dessa edição presentes nos catálogos, incluindo conteúdo selecionado de *Xanathar’s Guide to Everything*, *Tasha’s Cauldron of Everything* e outros suplementos. A cobertura do catálogo varia por livro. A ficha e o Compêndio registram habilidades de referência. No simulador, há automações para efeitos que influenciam o combate, como Fúria, Ataque Furtivo, Surto de Ação, Metamagia, Velocidade e Imobilizar Pessoa.

A disponibilidade de uma magia ou habilidade no catálogo indica que ela pode ser consultada. A resolução automática depende de uma implementação de combate para aquele efeito. Cenários que exigem posicionamento, decisão do mestre, estados detalhados de vários inimigos ou interações pouco comuns podem precisar de resolução manual.

## Usar o Inventário

Em **Inventário → Novo item**, escolha uma categoria e informe nome, quantidade e descrição. Use os controles da mochila para encontrar, editar, equipar ou consumir itens. As moedas são salvas por personagem. O total em ouro serve de referência e mantém as quantidades originais de cada moeda. [Equipamento e moedas nas regras de 2014](https://www.dndbeyond.com/sources/dnd/basic-rules-2014/equipment#Coinage)

Para uma arma, escolha o modelo que fornece as propriedades básicas e ajuste os dados de dano, o atributo, o bônus e os danos adicionais conforme o seu item. Marque **Equipar item** e escolha qual arma usar em **Arma nas rolagens**, na aba **Simulador**. Você também pode ativar a arma pela mochila. O simulador separa os tipos de dano para aplicar as defesas do alvo. A Ficha mostra um resumo do equipamento e a arma ativa.

Para calcular a classe de armadura, edite as peças, selecione o **Modelo de proteção** e equipe a armadura e o escudo. O modo **Calcular CA pelo equipamento** usa os valores do modelo, a Destreza quando aplicável e os bônus mágicos cadastrados. Você pode desligar esse modo no Inventário para usar a **CA base manual** da Ficha. Itens de versões antigas podem ser editados para receber um modelo de proteção. [Armaduras e escudos nas regras de 2014](https://www.dndbeyond.com/sources/dnd/basic-rules-2014/equipment#ArmorandShields)

Para simular uma poção, cadastre um **Consumível** e selecione o **Tipo de poção**. Em **Simulador → Ação → Poções do inventário**, escolha a poção e quem recebe a cura. Ao confirmar o turno, o Grimório desconta uma unidade e aplica a cura aos PV do seu personagem até o máximo. Para outra criatura, o resultado registra a cura para você aplicar na mesa. [Poções de cura nas regras de 2014](https://www.dndbeyond.com/sources/dnd/basic-rules-2014/magic-items#PotionofHealing)

Use a descrição do item para anotar condições especiais, cargas e requisitos de sintonização.

## Guia do código

| Caminho | O que encontrar |
| --- | --- |
| [`public/mesa.html`](public/mesa.html), [`mesa.css`](public/mesa.css), [`mesa.mjs`](public/mesa.mjs) | Estrutura das telas, visual e eventos da aplicação. |
| [`public/regras.mjs`](public/regras.mjs) | Normalização das fichas, valores derivados, recursos, rolagens e estado de turnos. |
| [`public/inventario.mjs`](public/inventario.mjs), [`inventario-ui.mjs`](public/inventario-ui.mjs) | Dados de inventário, moedas, equipamentos, perfis de armas e controles da aba. |
| [`public/catalogo-magias-2014.mjs`](public/catalogo-magias-2014.mjs), [`acessos-magias-2014.mjs`](public/acessos-magias-2014.mjs) | Fontes, filtros e acessos de classe e subclasse das magias. |
| [`public/dano-magias.mjs`](public/dano-magias.mjs), [`dano-buffs.mjs`](public/dano-buffs.mjs), [`condicoes-combate-2014.mjs`](public/condicoes-combate-2014.mjs) | Perfis de dano, bônus e condições de combate. |
| [`public/classes-2014.mjs`](public/classes-2014.mjs), [`subclasses-2014.mjs`](public/subclasses-2014.mjs), [`habilidades-subclasses.mjs`](public/habilidades-subclasses.mjs) | Catálogos das classes, subclasses e suas habilidades. |
| [`app/api/ficha/route.ts`](app/api/ficha/route.ts), [`drizzle/`](drizzle/) | API de sincronização e esquema do banco D1. |
| [`scripts/`](scripts/), [`vite.config.ts`](vite.config.ts), [`worker/index.ts`](worker/index.ts) | Instalação, servidor local, build, cache de módulos e Worker. |

Ao corrigir uma regra, inclua no relato a edição, o livro, a página quando souber, a configuração da ficha e a sequência de ações. Para conferir alterações antes de abrir um pull request, siga o [roteiro de verificação](docs/VALIDACAO.md).

## Fontes e créditos

Projeto independente para jogadores de D&D. O material adaptado do **System Reference Document 5.1**, de Wizards of the Coast LLC, inclui traduções e formatação para a interface e está sob **Creative Commons Attribution 4.0 International**. [SRD 5.1](https://media.wizards.com/2023/downloads/dnd/SRD_CC_v5.1.pdf) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

Os catálogos também contêm referências bibliográficas e resumos de suplementos. Consulte a fonte indicada nas entradas. A licença acima cobre o material do SRD 5.1. As dependências e arquivos de terceiros seguem seus próprios termos. A licença do código próprio ainda precisa ser escolhida.
