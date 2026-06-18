# História de Usuário

## Contexto

O site escolhido para o teste técnico foi o **SauceDemo**, uma aplicação web de e-commerce demonstrativa que permite validar fluxos comuns de autenticação, listagem de produtos, carrinho e checkout.

## História de Usuário Principal

**Como** cliente autenticado de um e-commerce,  
**quero** visualizar produtos, adicionar itens ao carrinho e concluir uma compra,  
**para que** eu possa adquirir produtos de forma simples, segura e confiável.

## Valor de Negócio

O fluxo de compra representa uma jornada crítica em aplicações de e-commerce. Falhas nesse fluxo podem impedir conversões, afetar receita, gerar abandono de carrinho e comprometer a confiança do usuário.

## Escopo do Fluxo Avaliado

O escopo considerado para esta entrega inclui:

1. Login com usuário válido.
2. Validação de mensagens de erro no login.
3. Visualização da lista de produtos.
4. Ordenação de produtos.
5. Adição de produto ao carrinho.
6. Remoção de produto do carrinho.
7. Início do checkout.
8. Validação de campos obrigatórios no checkout.
9. Revisão do pedido.
10. Finalização da compra.

## Fora de Escopo

Os seguintes itens não foram considerados no escopo desta avaliação:

- Testes de performance.
- Testes de acessibilidade completos.
- Testes cross-browser amplos.
- Validação de pagamento real.
- Integração com APIs externas.
- Persistência de dados em banco.

## Premissas

- O site SauceDemo está disponível publicamente no momento da execução.
- Os usuários de teste fornecidos pelo próprio site permanecem válidos.
- O fluxo de checkout é simulado e não envolve pagamento real.
- A execução automatizada será feita com Cypress usando Electron em modo headless.
