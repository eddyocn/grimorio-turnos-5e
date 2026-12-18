# Verificação antes de publicar

Rode os comandos na raiz do repositório.

```sh
npm run install:ci
npm run build
node --test
git diff --check
npm run dev
```

Abra [a mesa local](http://127.0.0.1:5173/mesa.html). Use personagens de teste no navegador. Se estiver mudando uma mecânica de combate, registre o resultado esperado e faça o caso específico além desta lista.

| Cenário | O que conferir |
| --- | --- |
| **Tema do Willow** | Confira o emblema junto ao nome no login, na Mesa e na aba do navegador. Entre na tela de Personagens e confira a ilustração do lago. Em uma janela estreita, confira o recorte da arte, o botão Novo personagem e os controles da conta. Abra a Ficha e volte para Personagens. |
| **Demais telas temáticas** | No celular, expanda o equipamento e as moedas do Inventário, abra os filtros do Grimório e confira a indicação de filtros ativos. Recolha o índice do Diário com um capítulo aberto. No Compêndio, confira as seções de subclasses e alterne para as referências agrupadas por livro. |
| **Resumo e detalhes da Ficha** | Abra um paladino com espaços de magia e um personagem com outro recurso, como Forma Selvagem ou ki. Confira PV, CA, atributos e saldos no topo. Abra e feche Raça, Equipamento, Moedas e as seções de habilidades. Registre um uso disponível na seção de classe e confira o saldo novo no topo. |
| **Imagem e progressão** | Selecione um PNG quadrado ou uma imagem horizontal e salve. Confira se ela ocupa todo o cabeçalho. Troque de personagem, volte e remova a imagem para reencontrar o cabeçalho padrão. Em uma ficha com PV automáticos, altere Constituição e confira o máximo. Use **Subir nível** numa multiclasse, escolha a classe adicional e confirme que apenas ela recebeu o nível. |
| **Campanhas e mestres** | Em Usuários, atribua uma conta por campanha. Com outra conta, crie uma ficha em cada mesa e uma sem campanha. Confira a lista, os PV e as magias pelo celular. O mestre deve ver somente a própria mesa, sem controles de edição. Troque a campanha, recarregue o link antigo e confira a revogação. Teste também a remoção do vínculo do mestre. |
| **Persistência** | Em um PostgreSQL de teste vazio, execute `npm ci --prefix servidor`, defina `DATABASE_URL` e rode `npm run dev:contas`. Crie um personagem, inclua retrato e diário, reinicie o servidor, entre novamente e confira as informações e os acessos. Repita no Render antes de liberar convites. |
| **Convidado** | Entre pelo login, crie uma ficha e um capítulo, troque de aba e volte. Confira que a API de fichas e o armazenamento local ficaram sem gravações. Recarregue e confira a lista vazia. |
| **Recuperação** | Guarde o código de cadastro, renove em Minha conta e confira que o anterior expirou. Use Esqueci minha senha e confirme que o código é aceito uma vez, que as outras sessões encerram e que as fichas continuam disponíveis com a nova senha. |
| **Login privado** | Rode `npm run dev:contas`, configure o administrador e crie dois usuários. Abra cada convite em um navegador ou perfil separado, defina as senhas e crie uma ficha em cada conta. Confira que cada lista contém só a ficha do próprio jogador. Redefina uma senha e confirme que as sessões e o convite anterior perdem o acesso. |
| **Cadastro e atributos** | Crie um paladino de nível 9 com Força 18. Confira o modificador `+4`, o valor de ataque calculado e dois ataques dentro da ação Atacar. Crie uma segunda ficha e confirme que cada personagem mantém seus dados. |
| **Inventário** | Cadastre uma espada com descrição, bônus +1 e 1d6 de fogo adicional. Equipe a arma, confira seu nome na ficha e use a espada no simulador. Teste um acerto, um crítico e resistência a fogo. Troque de arma e confirme que o orçamento de ações do turno continua correto. |
| **Moedas e quantidades** | Salve moedas em duas denominações, consuma uma unidade de um item e recarregue a página. Confira os valores salvos e alterne de personagem para verificar que cada carteira e mochila são independentes. |
| **CA automática** | Com Destreza 18, equipe um Peitoral e um Escudo comuns. Confira CA 18. Troque o Peitoral por Cota de Malha e confira que a Destreza sai do cálculo. Desequipe as peças e alterne para a CA manual para conferir as duas opções. |
| **Poções de cura** | Cadastre uma poção com estoque de duas unidades. Role a ação usando a poção em si, confirme o turno e confira o novo valor de PV e a quantidade na mochila. Recomece uma prévia pendente para verificar que o estoque é mantido. |
| **Livros e multiclasse** | Escolha apenas o Livro do Jogador na ficha. Acrescente um suplemento e confira as opções liberadas. Crie uma composição de duas classes e confira que os níveis e as habilidades de cada classe aparecem após recarregar. |
| **Raças** | Com apenas o Livro do Jogador, selecione uma variante de Anão. Depois habilite o Guia de Van Richten, escolha Dhampir Pequeno e copie o deslocamento. Salve e recarregue. Confira a fonte, os 10,5 m, os atributos preenchidos e a Mordida Vampírica. Confira o traço de escalada liberado no nível 3. |
| **Grimório** | Adicione uma magia à ficha. Confirme que há duas opções em Catálogo e que **Catálogo completo** também encontra magias fora da ficha. Combine livro, classe, subclasse e círculo. Abra uma magia e confira as referências. |
| **Economia de ações** | Use uma ação, uma ação bônus e uma reação. Confira o estado e o nome de cada uso no painel, inclusive ao rolar a tela em um celular. Avance para uma nova rodada e confira a disponibilidade. |
| **Resultado do turno** | Role um ataque, some um dano manual e verifique o total no painel e em Ver resultado. Remova o dano manual e confira a atualização. Verifique se a cura aparece separadamente e se o total zera na nova rodada. |
| **Espaços de magia** | Lance uma magia que consome espaço. Confira o saldo do círculo e o comportamento após descanso longo. Para bruxo, confira separadamente os espaços de Magia de Pacto após descanso curto. |
| **Dano, bônus e controle** | Lance uma magia de dano direto e confira o total mostrado. Com Destruição Lancinante ativa, confira o dano extra em um acerto elegível. Teste Imobilizar Pessoa com um humanoide e veja como a condição interfere no ataque seguinte. |
| **Habilidade de classe** | Use Surto de Ação ou Magia Acelerada e confira a ação disponível, o consumo do recurso e o comportamento quando o saldo acaba. |
| **Diário** | Crie um capítulo com título e data, recarregue e confirme que ele continua na ficha correta. |
| **Navegação** | Alterne entre Ficha, Magias, Diário, Simulador e Compêndio. Confira que cada tela aparece sozinha e que o turno continua do ponto em que parou ao voltar ao Simulador. |
| **Tela pequena** | No celular ou na visualização móvel do navegador, percorra Ficha, Magias, Diário e Simulador e confira o acesso aos botões e filtros. |

Para revisar a sincronização, use uma instância autenticada com D1. Edite a mesma ficha em duas abas carregadas no mesmo estado e confirme que uma gravação antiga recebe aviso de conflito em vez de substituir a edição mais nova.

## Cópias e consulta das campanhas

- Com uma ficha multiclasse, equipe uma magia e confira a seção **Magias equipadas**. Remova-a pelo grimório e confira a atualização da lista.
- Exporte uma ficha com retrato, inventário, moedas e diário. Importe como cópia, recarregue e confira o conteúdo das duas. Teste cancelar, arquivo inválido e a troca para **Sem campanha**.
- Confirme que o convidado e as fichas em leitura não oferecem exportação ou importação.
- Abra **Campanhas** com o administrador e alterne entre as mesas. Com o mestre, confira o isolamento por campanha, a pesquisa e os filtros da mochila. Em ambos, confirme que os diários, fichas sem campanha e ações de edição ficam ausentes.
- Baixe o arquivo administrativo em **Usuários**. Restaure em banco de teste vazio conforme o README e confira fichas, papéis e reativação. Confira a recusa de senha errada, cópia alterada, banco ocupado e usuário sem privilégios.
- Execute `node --test tests/contas.test.mjs tests/ficha-arquivo.test.mjs` para validar acesso, cópias e restauração.
