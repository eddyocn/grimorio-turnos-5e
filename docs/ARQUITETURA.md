# Arquitetura do Grimório

## Fluxo da aplicação

O navegador carrega [`public/mesa.html`](../public/mesa.html), a folha de estilos e os módulos ES. [`public/mesa.mjs`](../public/mesa.mjs) liga eventos da interface às funções de regras e renderiza a ficha, o grimório, o simulador e o diário. A página inicial de Vinext em [`app/page.tsx`](../app/page.tsx) redireciona para a mesa.

1. A interface lê os registros locais e chama `normalizar` para completar e validar o formato da ficha, incluindo fichas antigas.
2. `calcular` produz valores derivados dos atributos, equipamento e níveis de classe. Os livros selecionados limitam as opções oferecidas pelo editor. As escolhas e os níveis do personagem determinam suas habilidades e recursos.
3. O simulador lê a ficha e mantém o estado do turno em memória. As funções de rolagem retornam os resultados de ataques, magias ou habilidades. O fluxo de aplicação atualiza recursos, efeitos e o registro do turno.
4. Alterações persistentes da ficha e do diário são gravadas em `localStorage`. Quando a API autenticada está disponível, a interface também envia essas versões ao servidor.

## Onde fazer cada mudança

| Mudança | Ponto de partida |
| --- | --- |
| Ajustar o cadastro ou a visualização da ficha | `mesa.html` e `mesa.mjs` para os campos. `normalizar` e `calcular`, em `regras.mjs`, para o formato e os cálculos. |
| Ajustar raças ou traços raciais | `racas-2014.mjs` registra variantes, livros, características, nível mínimo e escolhas aplicáveis. `racas-ui.mjs` usa os livros da campanha no editor e apresenta o perfil selecionado na ficha. |
| Adicionar ou corrigir uma entrada de magia | `compendio-srd.mjs`, `referencias-oficiais.mjs` e `descricoes-magias.mjs` para os dados correspondentes. `acessos-magias-2014.mjs` para classes e acessos opcionais. Aproveite o cadastro existente quando a magia foi republicada. |
| Corrigir dano, melhoria ou controle | `dano-perfis-2014.mjs` e `dano-magias.mjs` para dano direto ou por evento. `dano-buffs.mjs` para bônus ligados a ataques. `condicoes-combate-2014.mjs` para condições e seus efeitos nos dados. |
| Corrigir uma habilidade de classe | Catálogo de classes e subclasses para os requisitos e a exibição. Módulos da classe e `regras.mjs` para gatilhos, custos, duração, limite e resolução. `mesa.mjs` para conectar a habilidade ao controle apropriado. |
| Ajustar o filtro de livros | `livros-ficha-2014.mjs` para livros disponíveis durante a criação. `catalogo-magias-2014.mjs` para origens e filtros de acesso no grimório. |
| Alterar capítulos do diário | `diario.mjs` para validação e normalização e `mesa.mjs` para a interface. Os capítulos ficam dentro da ficha do personagem. |
| Alterar equipamentos, moedas ou poções | `inventario.mjs` contém os modelos de proteção e poções, e define os dados salvos dentro de cada ficha. `inventario-ui.mjs` liga o cadastro e a carteira ao resumo da ficha. `regras.mjs` usa o equipamento para calcular ataque, dano e CA, e registra o consumo e a cura no mesmo movimento de confirmação do turno. |

IDs de classe, subclasse, magia e personagem fazem parte dos dados gravados. Preserve a compatibilidade das fichas existentes se um identificador precisar mudar. Para efeitos de combate, registre também o que consome a ação, quando o recurso volta, o que encerra o efeito e como a falha ou o acerto crítico mudam o resultado.

## Persistência

A chave atual no navegador é `grimorio-personagens-v2`. A chave `grimorio-ficha-v1` é lida para recuperar fichas antigas. O navegador mantém uma cópia enquanto a sincronização estiver indisponível. O inventário grava itens, carteira e seleção da arma dentro da ficha, com a mesma revisão usada pelo diário e pelos demais dados do personagem.

A escolha racial é gravada em `raca`, que guarda o identificador, a variante, o tamanho e a estação quando aplicável. A API protege essa escolha de atualizações enviadas por clientes antigos que ainda omitem o campo.

`regras.mjs` calcula os PV máximos durante a normalização quando `pvAutomatico` está ativo. A prévia do editor usa as mesmas regras, e **Subir nível** preenche a revisão da ficha antes da gravação. `retrato.mjs` lê a imagem local no navegador e salva um JPEG com tamanho limitado junto à ficha. A proporção original é preservada no arquivo e o cabeçalho recorta a imagem conforme a tela.

Na publicação hospedada, [`/api/ficha`](../app/api/ficha/route.ts) usa a identidade fornecida pela camada de autenticação do ChatGPT Sites. As duas tabelas em [`drizzle/`](../drizzle/) guardam a ficha histórica e os personagens adicionais, respectivamente. A API usa uma revisão para cada gravação e retorna `409` quando outra versão já foi salva. Em um servidor próprio, a integração com a nuvem exige uma camada de autenticação confiável e configuração do D1. O modo local do navegador já funciona com o servidor de desenvolvimento.

| Operação | Comportamento |
| --- | --- |
| `GET /api/ficha?lista=1` | Lista personagens e suas revisões para a conta autenticada. |
| `GET /api/ficha` | Lê a ficha histórica da conta. |
| `POST /api/ficha?id=<uuid>` | Cadastra um personagem com `revisao: null` no JSON enviado. |
| `PUT /api/ficha?id=<uuid>` | Atualiza o personagem usando a revisão conhecida pelo navegador. O ID `principal` identifica a ficha histórica. |

## Modo com contas privadas

`servidor/contas.mjs` serve a mesma Mesa no Node.js e vincula a API de fichas a uma sessão verificada. O identificador da conta incluído na página vale apenas com a sessão correspondente, o que bloqueia gravações de uma aba que ficou aberta ao trocar de conta no mesmo navegador. O modo de contas lê e salva fichas no servidor. A consulta e a gravação combinam o dono com o identificador da ficha e, nas atualizações, com sua revisão.

`servidor/contas-db.mjs` guarda senhas derivadas com scrypt, sessões expiradas por tempo e convites que só podem ser usados uma vez. Somente a conta administradora cria usuários ou gera links de redefinição. A redefinição efetivada encerra as sessões antigas daquela conta. O banco fica em `.grimorio-dados/` por padrão. Quando existe `DATABASE_URL`, o adaptador em `servidor/armazenamento.mjs` conecta ao PostgreSQL com um pool limitado e verifica o certificado nas conexões remotas. O serviço no Render exige esse endereço.

`public/campanhas.mjs` define as mesas disponíveis. A coluna `personagens.campanha` acompanha a ficha na mesma gravação. A tabela `mestres` associa cada campanha a uma conta pelo ID. Em `GET /mestre`, a consulta de lista e detalhe restringe os mestres ao vínculo cadastrado. Para o administrador, o servidor aceita apenas uma campanha oficial por vez e verifica o papel na consulta. A busca no inventário usa os itens já recebidos e omite todas as ações de edição. A página de leitura usa o mesmo painel de atributos e habilidades, recebe a ficha sem o diário e fica fora da fila de salvamento. A rota de gravação continua vinculada ao dono da sessão.

O código de recuperação tem 128 bits aleatórios. O banco armazena seu hash SHA-256. A atualização condicional da senha troca o hash de recuperação e cancela convites e sessões na mesma transação. Uma conta criada antes dessa atualização pode cadastrar um código com a senha atual em `/conta`.

A rota `/convidado` entrega a mesa sem identidade de conta. O cliente inicializa uma lista vazia, mantém as fichas na memória e ignora o armazenamento do navegador e a sincronização com a API. O retorno pelo cache de navegação recarrega a mesa.

Os formulários usam um código assinado e vinculado ao cookie do navegador e à sessão nas páginas privadas. Assim, o convite e o login funcionam quando o navegador omite a origem, com validação do código em cada envio.

## Cópias e restauração

`public/ficha-arquivo.mjs` serializa a ficha individual em JSON versionado, sem dados de autenticação. Ao importar, valida a edição e a estrutura, normaliza os dados e mede o tamanho em bytes. A rotina de criação gera um UUID novo e envia a ficha pela mesma API autenticada de personagens. O simulador só altera a ficha depois da confirmação do turno.

`POST /usuarios` com a ação `backup` exige sessão de administrador, proteção do formulário e a senha atual. Uma única instrução SQL seleciona contas sem credenciais, mestres e personagens. `servidor/backup.mjs` deriva a chave com scrypt e usa AES-256-GCM. O arquivo guarda a assinatura de versão WILLOW-1, sal de 16 bytes, vetor de 12 bytes, conteúdo cifrado e etiqueta de autenticação de 16 bytes. A cópia é montada em memória e entregue sem armazenamento em cache. Para bases grandes, mantenha também uma rotina de backup nativo do PostgreSQL.

`servidor/restaurar.mjs` confere a integridade antes de abrir o destino. O adaptador de banco verifica a ausência de contas sob bloqueio e insere os registros em uma única transação. Os IDs, revisões e vínculos são preservados, as datas internas de criação das linhas são novas e o acesso exige reativação. Veja o [procedimento de recuperação](../README.md#backup-administrativo).

## Build e hospedagem

O projeto usa Node.js, Vinext e Vite. O código de servidor é iniciado pelo [Worker](../worker/index.ts). O build copia as migrações e o manifesto de hospedagem para `dist/.openai/`. [`scripts/versionar-modulos-mesa.mjs`](../scripts/versionar-modulos-mesa.mjs) gera nomes versionados para os módulos do cliente, incluindo o grafo de dependências, para atualizar o cache do site quando o código muda.

O repositório GitHub guarda o código-fonte. A publicação hospedada tem um ciclo próprio. Para publicar em outro projeto do ChatGPT Sites, configure o manifesto desse projeto e use o fluxo de publicação da plataforma com o recurso D1 associado.
