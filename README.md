# Teste Técnico - Analista de Testes

Projeto de teste técnico utilizando **Cypress** para automação E2E de fluxos funcionais no site **SauceDemo**.

## Objetivo

Demonstrar uma entrega completa de QA contendo:

- História de usuário.
- Critérios de aceite.
- Casos de teste.
- Estimativa de tempo de teste com cálculo.
- Testes automatizados com Cypress.
- Pipeline para execução automatizada.
- Código versionado no GitHub.

## Site Escolhido

```text
https://www.saucedemo.com/
```

## Justificativa da Escolha

O SauceDemo foi escolhido por ser uma aplicação web demonstrativa com fluxos típicos de e-commerce, permitindo validar cenários de autenticação, listagem de produtos, carrinho e checkout sem dependência de pagamento real ou dados sensíveis.

## Fluxos Cobertos

- Login com usuário válido.
- Validação de login bloqueado.
- Validação de campos obrigatórios no login.
- Listagem de produtos.
- Ordenação por menor preço.
- Adição de produto ao carrinho.
- Remoção de produto do carrinho.
- Checkout com dados válidos.
- Validação de campo obrigatório no checkout.
- Finalização de compra.

## Tecnologias Utilizadas

- Cypress
- JavaScript
- Node.js
- Electron Headless
- GitHub Actions

## Estrutura do Projeto

```text
.
├── .github/
│   └── workflows/
│       └── cypress.yml
├── cypress/
│   ├── e2e/
│   │   ├── cart.cy.js
│   │   ├── checkout.cy.js
│   │   ├── login.cy.js
│   │   └── products.cy.js
│   ├── fixtures/
│   │   ├── checkout.json
│   │   └── users.json
│   └── support/
│       ├── commands.js
│       └── e2e.js
├── docs/
│   ├── acceptance-criteria.md
│   ├── test-cases.md
│   ├── test-estimation.md
│   └── user-story.md
├── cypress.config.js
├── package.json
└── README.md
```

## Pré-requisitos

- Node.js instalado.
- npm instalado.
- Acesso à internet para acessar o SauceDemo.

## Instalação

Na raiz do projeto, execute:

```bash
npm install
```

## Abrir Cypress em modo interativo

```bash
npm run cy:open
```

## Executar testes em modo headless

```bash
npm run cy:run
```

Esse comando executa os testes em **Electron headless** e gera log textual em:

```text
reports/cypress-run.log
```

Também gera vídeos da execução em:

```text
cypress/videos/
```

## Executar sem gerar vídeo

```bash
npm run cy:run:no-video
```

## Evidências Geradas

| Evidência | Local |
|---|---|
| Log textual | `reports/cypress-run.log` |
| Vídeos | `cypress/videos/` |
| Screenshots de falha | `cypress/screenshots/` |

## Pipeline

O projeto possui pipeline em GitHub Actions no arquivo:

```text
.github/workflows/cypress.yml
```

A pipeline executa os testes Cypress e publica evidências como artefatos, incluindo logs, vídeos e screenshots quando disponíveis.

## Documentação de Teste

A documentação solicitada no teste técnico está localizada na pasta `docs/`:

| Documento | Descrição |
|---|---|
| `user-story.md` | História de usuário e escopo |
| `acceptance-criteria.md` | Critérios de aceite em formato BDD |
| `test-cases.md` | Casos de teste funcionais |
| `test-estimation.md` | Estimativa de tempo com cálculo |

## Decisão sobre Automação

Foram automatizados os fluxos considerados mais relevantes para regressão funcional:

- Autenticação.
- Produtos.
- Carrinho.
- Checkout.

A escolha prioriza cenários críticos, repetitivos, objetivos e com alto impacto no fluxo de compra.

## Observações

- O navegador padrão utilizado é Electron, pois ele é suportado pelo Cypress e evita dependência de Chrome instalado no ambiente local.
- O projeto não versiona `node_modules`, vídeos, screenshots ou logs locais.
- Evidências de execução são geradas sob demanda durante a execução dos testes.
