# Critérios de Aceite

## CA-001 - Login com usuário válido

**Dado** que o cliente acessa a página de login  
**Quando** informa usuário e senha válidos  
**Então** deve ser redirecionado para a página de produtos.

## CA-002 - Login com usuário bloqueado

**Dado** que o cliente acessa a página de login  
**Quando** informa as credenciais de um usuário bloqueado  
**Então** deve visualizar uma mensagem informando que o usuário está bloqueado.

## CA-003 - Login sem usuário

**Dado** que o cliente acessa a página de login  
**Quando** tenta autenticar informando apenas a senha  
**Então** deve visualizar uma mensagem indicando que o usuário é obrigatório.

## CA-004 - Login sem senha

**Dado** que o cliente acessa a página de login  
**Quando** tenta autenticar informando apenas o usuário  
**Então** deve visualizar uma mensagem indicando que a senha é obrigatória.

## CA-005 - Listagem de produtos

**Dado** que o cliente está autenticado  
**Quando** acessa a página de produtos  
**Então** deve visualizar uma lista de produtos disponíveis com nome e preço.

## CA-006 - Ordenação de produtos por menor preço

**Dado** que o cliente está na página de produtos  
**Quando** seleciona a ordenação por menor preço  
**Então** os produtos devem ser exibidos em ordem crescente de preço.

## CA-007 - Adicionar produto ao carrinho

**Dado** que o cliente está na página de produtos  
**Quando** adiciona um produto ao carrinho  
**Então** o contador do carrinho deve ser atualizado  
**E** o produto deve aparecer na página do carrinho.

## CA-008 - Remover produto do carrinho

**Dado** que o cliente possui um produto no carrinho  
**Quando** remove o produto  
**Então** o item não deve mais aparecer no carrinho  
**E** o contador do carrinho não deve ser exibido.

## CA-009 - Checkout com dados válidos

**Dado** que o cliente possui um produto no carrinho  
**Quando** informa dados válidos no checkout e finaliza o pedido  
**Então** deve visualizar a confirmação de compra realizada com sucesso.

## CA-010 - Checkout sem primeiro nome

**Dado** que o cliente está na etapa de preenchimento de dados do checkout  
**Quando** tenta continuar sem informar o primeiro nome  
**Então** deve visualizar uma mensagem indicando que o primeiro nome é obrigatório.
