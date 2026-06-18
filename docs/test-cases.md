# Casos de Teste

## Estratégia

Os casos de teste foram definidos com foco nos fluxos mais críticos para uma jornada de compra em e-commerce: autenticação, navegação em produtos, carrinho e checkout. A automação priorizou cenários regressivos, repetitivos e de alto impacto para o fluxo principal.

## Massa de Teste

| Tipo | Usuário | Senha | Finalidade |
|---|---|---|---|
| Usuário válido | `standard_user` | `secret_sauce` | Executar fluxo positivo |
| Usuário bloqueado | `locked_out_user` | `secret_sauce` | Validar mensagem de bloqueio |

Dados de checkout:

| Campo | Valor |
|---|---|
| First Name | Thiago |
| Last Name | QA |
| Zip/Postal Code | 88000000 |

## Casos de Teste Funcionais

| ID | Cenário | Prioridade | Pré-condição | Passos | Resultado Esperado | Automatizado |
|---|---|---|---|---|---|---|
| CT-001 | Login com usuário válido | Alta | Usuário na tela de login | Informar `standard_user`, informar `secret_sauce`, clicar em Login | Usuário deve ser redirecionado para a página Products | Sim |
| CT-002 | Login com usuário bloqueado | Alta | Usuário na tela de login | Informar `locked_out_user`, informar `secret_sauce`, clicar em Login | Sistema deve exibir mensagem de usuário bloqueado | Sim |
| CT-003 | Login sem usuário | Média | Usuário na tela de login | Informar apenas senha e clicar em Login | Sistema deve informar que o usuário é obrigatório | Sim |
| CT-004 | Login sem senha | Média | Usuário na tela de login | Informar apenas usuário e clicar em Login | Sistema deve informar que a senha é obrigatória | Sim |
| CT-005 | Listagem de produtos | Alta | Usuário autenticado | Acessar página Products | Sistema deve exibir produtos com nome e preço | Sim |
| CT-006 | Ordenação por menor preço | Média | Usuário autenticado na página Products | Selecionar ordenação Price low to high | Produtos devem ser exibidos em ordem crescente de preço | Sim |
| CT-007 | Adicionar produto ao carrinho | Alta | Usuário autenticado na página Products | Adicionar Sauce Labs Backpack ao carrinho e abrir carrinho | Carrinho deve exibir o item adicionado e contador igual a 1 | Sim |
| CT-008 | Remover produto do carrinho | Média | Produto adicionado ao carrinho | Remover Sauce Labs Backpack do carrinho | Carrinho não deve exibir itens e contador deve desaparecer | Sim |
| CT-009 | Checkout com sucesso | Alta | Produto no carrinho | Acessar checkout, preencher dados válidos, continuar e finalizar pedido | Sistema deve exibir mensagem de compra concluída | Sim |
| CT-010 | Checkout sem primeiro nome | Média | Produto no carrinho e usuário no checkout | Preencher sobrenome e CEP, deixar primeiro nome vazio e continuar | Sistema deve informar que First Name é obrigatório | Sim |

## Critério de Priorização para Automação

Foram automatizados os casos que atendem a pelo menos um dos critérios abaixo:

- Alto impacto no fluxo de compra.
- Alto potencial de regressão.
- Execução repetitiva em ciclos de validação.
- Cenário com resultado esperado objetivo e validável por assertivas.
- Baixa dependência de dados externos.

## Riscos Observados

| Risco | Impacto | Mitigação |
|---|---|---|
| Instabilidade do site público | Pode causar falha na execução automatizada | Documentar dependência externa e manter testes objetivos |
| Mudança em seletores da interface | Pode quebrar testes automatizados | Priorizar seletores `data-test` sempre que disponíveis |
| Ambiente sem Chrome instalado | Pode impedir execução em Chrome | Usar Electron headless como navegador padrão |
| Evidência insuficiente em falhas | Dificulta análise posterior | Gerar log textual, vídeos e screenshots em caso de erro |
