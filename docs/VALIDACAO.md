# Verificação antes de publicar

Rode os comandos na raiz do repositório.

```sh
npm run install:ci
npm run build
node --test tests/inventario.test.mjs
git diff --check
npm run dev
```

Abra [a mesa local](http://127.0.0.1:5173/mesa.html). Use personagens de teste no navegador. Se estiver mudando uma mecânica de combate, registre o resultado esperado e faça o caso específico além desta lista.

| Cenário | O que conferir |
| --- | --- |
| **Cadastro e atributos** | Crie um paladino de nível 9 com Força 18. Confira o modificador `+4`, o valor de ataque calculado e dois ataques dentro da ação Atacar. Crie uma segunda ficha e confirme que cada personagem mantém seus dados. |
| **Inventário** | Cadastre uma espada com descrição, bônus +1 e 1d6 de fogo adicional. Equipe a arma, confira seu nome na ficha e use a espada no simulador. Teste um acerto, um crítico e resistência a fogo. Troque de arma e confirme que o orçamento de ações do turno continua correto. |
| **Moedas e quantidades** | Salve moedas em duas denominações, consuma uma unidade de um item e recarregue a página. Confira os valores salvos e alterne de personagem para verificar que cada carteira e mochila são independentes. |
| **CA automática** | Com Destreza 18, equipe um Peitoral e um Escudo comuns. Confira CA 18. Troque o Peitoral por Cota de Malha e confira que a Destreza sai do cálculo. Desequipe as peças e alterne para a CA manual para conferir as duas opções. |
| **Poções de cura** | Cadastre uma poção com estoque de duas unidades. Role a ação usando a poção em si, confirme o turno e confira o novo valor de PV e a quantidade na mochila. Recomece uma prévia pendente para verificar que o estoque é mantido. |
| **Livros e multiclasse** | Escolha apenas o Livro do Jogador na ficha. Acrescente um suplemento e confira as opções liberadas. Crie uma composição de duas classes e confira que os níveis e as habilidades de cada classe aparecem após recarregar. |
| **Grimório** | Adicione uma magia à ficha. Confirme que há duas opções em Catálogo e que **Catálogo completo** também encontra magias fora da ficha. Combine livro, classe, subclasse e círculo. Abra uma magia e confira as referências. |
| **Economia de ações** | Use uma ação e tente repetir uma opção que exija a mesma ação. Confira o bloqueio e a disponibilidade da ação bônus, se ainda estiver livre. Avance o turno e confira o estado dos recursos. |
| **Espaços de magia** | Lance uma magia que consome espaço. Confira o saldo do círculo e o comportamento após descanso longo. Para bruxo, confira separadamente os espaços de Magia de Pacto após descanso curto. |
| **Dano, bônus e controle** | Lance uma magia de dano direto e confira o total mostrado. Com Destruição Lancinante ativa, confira o dano extra em um acerto elegível. Teste Imobilizar Pessoa com um humanoide e veja como a condição interfere no ataque seguinte. |
| **Habilidade de classe** | Use Surto de Ação ou Magia Acelerada e confira a ação disponível, o consumo do recurso e o comportamento quando o saldo acaba. |
| **Diário** | Crie um capítulo com título e data, recarregue e confirme que ele continua na ficha correta. |
| **Navegação** | Alterne entre Ficha, Magias, Diário, Simulador e Compêndio. Confira que cada tela aparece sozinha e que o turno continua do ponto em que parou ao voltar ao Simulador. |
| **Tela pequena** | No celular ou na visualização móvel do navegador, percorra Ficha, Magias, Diário e Simulador e confira o acesso aos botões e filtros. |

Para revisar a sincronização, use uma instância autenticada com D1. Edite a mesma ficha em duas abas carregadas no mesmo estado e confirme que uma gravação antiga recebe aviso de conflito em vez de substituir a edição mais nova.
