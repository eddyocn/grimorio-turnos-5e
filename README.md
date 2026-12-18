# Grimório do Willow

Aplicação web em português para jogadores de **Dungeons & Dragons 5ª edição (2014)**. Organize vários personagens, consulte magias e habilidades, simule turnos de combate e anote o que aconteceu em cada sessão. O tema estelar do druida Willow acompanha a interface no computador e no celular.

[Versão do ChatGPT Sites](https://grimorio-turnos-5e.delightfulknack6.chatgpt.site/mesa) · [Como o código funciona](docs/ARQUITETURA.md) · [Roteiro de verificação](docs/VALIDACAO.md)

## O que dá para fazer

| Área | Recursos |
| --- | --- |
| **Personagens** | Crie várias fichas e alterne entre elas pela tela inicial. |
| **Campanhas** | No modo com contas, escolha uma mesa ao criar ou editar a ficha. A Área do Mestre permite consultar as fichas da campanha vinculada à conta. |
| **Ficha** | Veja PV, CA, iniciativa, proficiência, atributos e recursos no topo. Configure um retrato, calcule os PV automaticamente e use **Subir nível** para revisar a progressão antes de salvar. |
| **Inventário** | Veja a CA e o equivalente em ouro acima da mochila. Expanda os detalhes para conferir o equipamento ou editar as moedas. Cadastre, busque e equipe itens e configure poções de cura. |
| **Grimório** | Alterne entre **Magias da ficha** e **Catálogo completo**. Mantenha a busca à vista e expanda os filtros de livro, classe, subclasse e círculo quando precisar. Consulte os espaços de magia e as fontes de cada magia. |
| **Simulador** | Acompanhe ação, ação bônus, reação e o total de dano num painel que fica à vista ao rolar. O resultado mostra o dano de cada rolagem e a cura em separado. Role ataques, magias e habilidades implementadas e acompanhe os recursos, condições, efeitos e ataques dos companheiros. |
| **Diário** | Consulte o capítulo aberto e recolha o índice para ler a sessão. Crie capítulos com título, data e texto para cada personagem. |
| **Compêndio** | Escolha uma classe e percorra a progressão e as subclasses em seções recolhíveis. As referências podem ser consultadas por livro. |

## Comece pela ficha

1. Em **Personagens**, crie uma ficha. Selecione os livros da campanha, a raça, a classe, a subclasse e o nível. Adicione outras classes se o personagem usar multiclasse.
2. Preencha atributos e equipamento. Os modificadores são calculados a partir dos valores dos atributos. Por exemplo, **Força 18** dá **+4** de modificador. Com uma espada que use Força, entram também a proficiência, se aplicável, e os bônus da arma.
3. Adicione as magias na edição da ficha. A lista serve para organizar as magias do personagem e aceita quantas você precisar cadastrar. Os espaços por círculo continuam limitando as conjurações que consomem esse recurso no simulador.
4. Abra a aba **Simulador** para acessar os controles de combate. Configure o alvo e escolha a ação ou habilidade. Um paladino de nível 9, por exemplo, faz dois ataques ao usar a ação **Atacar** por causa de Ataque Extra. Os dois ataques fazem parte da mesma ação.
5. Depois da sessão, abra **Diário** e registre o capítulo com título, data e anotações.

### Retrato, PV e progressão

Em **Editar ficha → Imagem do personagem**, escolha um JPG, PNG ou WebP de até 10 MB. Use de preferência uma arte horizontal de **1200 × 450 px**. Imagens quadradas também funcionam. O arquivo fica salvo com a ficha e preenche o cabeçalho, com um recorte que se ajusta à tela. Fichas sem imagem exibem o cabeçalho padrão.

As novas fichas calculam os **PV máximos** com o dado de vida cheio no primeiro nível de personagem e o valor fixo da classe nos demais. O cálculo usa a Constituição informada na Ficha e inclui a Tenacidade do Anão das Colinas e a Resiliência Dracônica. Marque **Talento Robusto (Tough)** quando aplicável. Em fichas antigas, habilite **Calcular PV máximos automaticamente** para migrar dos valores manuais. A opção manual permite registrar dados rolados na mesa. [Progressão de 2014](https://www.dndbeyond.com/sources/dnd/basic-rules-2014/step-by-step-characters) · [Regras de multiclasse](https://www.dndbeyond.com/sources/dnd/basic-rules-2014/customization-options#HitPointsandHitDice)

Use **Subir nível** na Ficha. Personagens multiclasse escolhem qual classe existente recebe o nível. Na revisão, confira os PV e faça as novas escolhas de atributos, subclasse ou magias conforme o personagem. Confirme para salvar. No modo manual, o editor sugere o ganho fixo, que pode ser ajustado.

## Escolher raça

O **Livro do Jogador de 2014** oferece Humano, Anão, Elfo, Halfling, Draconato, Gnomo, Meio-Elfo, Meio-Orc e Tiefling, com as variantes e ancestralidades correspondentes. Marque o livro oficial desejado em **Livros da ficha** para liberar Dhampir, Hexblood, Reborn, Eladrin, Kenku, Aasimar e as variantes suplementares das raças básicas. A ficha identifica a fonte da variante escolhida. [Raças nas regras de 2014](https://www.dndbeyond.com/sources/dnd/basic-rules-2014/races) · [Linhagens de Van Richten](https://www.dndbeyond.com/posts/1014-play-a-dhampir-hexblood-or-reborn-with-rules-from)

Na **Ficha**, consulte tamanho, tipo de criatura, deslocamento, idiomas, ajustes de atributos e traços raciais. As habilidades que exigem um nível mínimo indicam quando são liberadas. Os atributos preenchidos são os valores finais do personagem. Para copiar o deslocamento racial, use o botão na edição da Ficha. O Simulador usa o deslocamento salvo e os demais traços raciais ficam disponíveis para consulta.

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

## Testar o login privado

Na raiz do projeto, com Node.js 24, execute:

```sh
npm run dev:contas
```

Abra [o login local](http://127.0.0.1:5174/entrar) e clique em **Configurar administrador** para definir a senha inicial do usuário `admin`. A senha deve ter pelo menos 6 caracteres. Entre com essa conta e abra **Usuários → Criar acesso**. Informe um nome de usuário e abra o convite em uma janela privada para testar o primeiro acesso como jogador. Use **Gerar link de redefinição** para recuperar o acesso de um jogador. Cada link vale por sete dias e é encerrado após o uso. Por padrão, as contas e fichas deste modo ficam em `.grimorio-dados/grimorio.sqlite`.

O armazenamento por conta começa com uma lista vazia. Para transferir uma ficha entre versões que ofereçam exportação, use o arquivo individual descrito abaixo. No teste local, os links apontam para o próprio computador. Os convites para os jogadores entram na etapa de publicação.

### Convidados e recuperação de senha

Escolha **Entrar como convidado** para experimentar a mesa com personagens temporários. Fichas, inventário e diário ficam na memória da aba. É possível alternar entre as seções e os personagens. Sair, fechar ou recarregar a página descarta os dados. A mesa temporária começa vazia e fica fora das campanhas.

Ao definir ou recuperar a senha, guarde o código de recuperação mostrado uma única vez. Quem já tem uma conta pode abrir **Minha conta**, confirmar a senha atual e gerar o código. Isso também vale para o administrador. Gerar outro código invalida o anterior.

Em **Esqueci minha senha**, informe o usuário e o código, digite e confirme a nova senha e guarde o novo código. A troca encerra as sessões anteriores e invalida os links de redefinição pendentes. Um jogador que perder o código pode solicitar um link diretamente ao administrador.

### Campanhas e Área do Mestre

Em **Usuários → Mestres das campanhas**, vincule a conta de Gostoso a **Curse of Strahd** e a de John a **Descida a Avernus**. Salve cada vínculo. Escolha **Sem acesso atribuído** para revogar o acesso. A permissão depende do vínculo definido pelo administrador, independentemente do nome de usuário.

No primeiro cadastro de cada personagem, escolha uma campanha ou **Sem campanha**. Para mudar a mesa, abra **Editar ficha** e salve a nova escolha. Fichas antigas começam sem campanha. O dono pode editar seus personagens e ler seus diários. O mestre abre **Área do Mestre**, escolhe uma ficha e usa **Atualizar ficha** para consultar os valores mais recentes. A consulta inclui os atributos, recursos, habilidades, magias, moedas e equipamentos. Abra **Inventário do jogador** para pesquisar itens, conferir descrições, quantidades e filtrar os equipados.

O administrador abre **Campanhas** ou **Usuários → Consultar fichas por campanha** e escolhe uma das duas mesas. Essa tela e a Área do Mestre são de leitura. Nenhuma delas exibe diários ou personagens sem campanha. Somente o dono edita a ficha em **Personagens**.

Na ficha, abra **Magias equipadas** para consultar as escolhas do grimório por classe e círculo, inclusive truques e magias sempre preparadas. Expanda o nome para ver os detalhes.

### Cópias dos jogadores

1. Abra uma ficha própria e clique em **Exportar ficha**. Guarde o arquivo JSON em local privado. Ele contém o diário, retrato, inventário, recursos, efeitos, magias e os demais dados do personagem em texto legível. Aplique o turno antes de exportar se quiser guardar seus resultados.
2. Em **Personagens → Importar ficha**, selecione o arquivo, confira o personagem e a campanha. Escolher uma campanha dá acesso de leitura ao mestre dela e ao administrador.
3. Clique em **Importar cópia** e aguarde a confirmação do salvamento. Cada importação cria um personagem com outro ID. O original permanece intacto. O limite de gravação é de 1 MiB por ficha. Essas operações ficam indisponíveis no modo convidado e na consulta das campanhas.

### Backup administrativo

Em **Usuários → Backup administrativo**, confirme a senha do administrador e clique em **Baixar backup criptografado**. Faça isso antes de atualizações e guarde a cópia fora do servidor. O arquivo `.willow` inclui todas as contas, seus papéis, vínculos, fichas salvas e diários privados, inclusive de personagens sem campanha. Ele exclui as credenciais, sessões, convites e códigos de recuperação. Guarde também a senha usada no dia do download em um local seguro separado. Uma senha nova não abre backups antigos.

A restauração é feita pelo terminal em um banco vazio. Para testar em SQLite, rode `node servidor/restaurar.mjs "caminho/backup.willow" ".grimorio-dados/teste.sqlite"`. Para um novo banco PostgreSQL, defina a variável de ambiente privada `GRIMORIO_DESTINO` com a URL desse banco e rode `node servidor/restaurar.mjs "caminho/backup.willow" --postgres`. Digite a senha quando solicitado. A ferramenta recusa bancos que já têm contas.

Para conferir o resultado, inicie uma instância isolada configurando `GRIMORIO_DB` com o caminho restaurado e sem `DATABASE_URL` para SQLite, ou `DATABASE_URL` com o endereço do novo PostgreSQL. No Render, gere um **novo** `GRIMORIO_CODIGO_ADMIN` antes do primeiro acesso ao banco restaurado. Reative o administrador, confira as campanhas e gere novos convites para os jogadores existentes. Mantenha o banco anterior até verificar que tudo está correto.

## Publicar no Render com Neon

1. Crie um projeto gratuito no Neon com um banco vazio. Em **Connect**, copie a URL PostgreSQL com TLS. Guarde a URL como segredo. [Conexão do Neon](https://neon.com/docs/connect/connect-from-any-app)
2. Gere um código inicial privado com `node -e "console.log(require('node:crypto').randomBytes(32).toString('base64url'))"`.
3. Crie um Blueprint no Render a partir do repositório e do [render.yaml](render.yaml). Preencha `DATABASE_URL` com a URL do Neon e `GRIMORIO_CODIGO_ADMIN` com o código inicial. O Blueprint configura o plano gratuito, Node 24 e uma chave de formulário persistente, com novas publicações manuais. [Configuração do Render](https://render.com/docs/blueprint-spec)
4. Abra `https://SEU-SERVICO.onrender.com/convite?t=SEU_CODIGO` em particular e defina a senha de `admin`. O código perde a validade ao concluir o cadastro. Entre na conta para criar os convites.
5. Execute o [roteiro de validação](docs/VALIDACAO.md) antes de distribuir os convites. Guarde backups do banco fora do serviço e teste a restauração em um banco separado. [Backup com pg_dump](https://www.postgresql.org/docs/current/app-pgdump.html)

O serviço usa `npm ci --prefix servidor --omit=dev` e `node servidor/contas.mjs`. O Render fornece `PORT` e `RENDER_EXTERNAL_URL`. Para usar domínio próprio, defina `GRIMORIO_URL` com a origem HTTPS. A primeira visita após inatividade pode demorar cerca de um minuto. As contas e fichas ficam no PostgreSQL. [Limites do plano gratuito](https://render.com/docs/free)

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
