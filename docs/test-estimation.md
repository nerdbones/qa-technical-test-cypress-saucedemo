# Estimativa de Tempo de Teste

## Objetivo

Estimar o tempo necessário para planejar, executar e evidenciar os testes funcionais do fluxo de compra no SauceDemo, considerando login, produtos, carrinho e checkout.

## Premissas da Estimativa

- O site está disponível durante a execução.
- A massa de dados de teste é conhecida e estável.
- A execução considerada é funcional manual, sem incluir tempo de desenvolvimento da automação.
- Evidências consideradas: log textual, vídeo da execução automatizada e screenshots em caso de falha.
- Os casos de teste estão previamente documentados.

## Fórmula Utilizada

```text
Tempo Total = Preparação + Execução dos Casos + Registro de Evidências + Margem de Contingência
```

A margem de contingência foi definida em **20%** sobre o subtotal, para cobrir retestes simples, instabilidade pontual do ambiente e análise de evidências.

## Classificação de Complexidade

| Complexidade | Tempo médio por caso | Critério |
|---|---:|---|
| Baixa | 3 minutos | Poucos passos, validação direta |
| Média | 5 minutos | Fluxo com múltiplas ações ou validação intermediária |
| Alta | 8 minutos | Fluxo ponta a ponta com múltiplas etapas |

## Cálculo da Execução

| Grupo | Casos | Complexidade | Tempo unitário | Subtotal |
|---|---:|---|---:|---:|
| Login e validações básicas | 4 | Baixa | 3 min | 12 min |
| Produtos, ordenação e carrinho | 4 | Média | 5 min | 20 min |
| Checkout positivo e negativo | 2 | Alta | 8 min | 16 min |

```text
Tempo de execução dos casos = 12 + 20 + 16 = 48 minutos
```

## Cálculo Total

| Atividade | Tempo |
|---|---:|
| Preparação do ambiente e massa de teste | 20 min |
| Execução dos casos de teste | 48 min |
| Registro e análise de evidências | 15 min |
| Subtotal | 83 min |
| Contingência de 20% | 17 min |
| Total estimado | 100 min |

## Resultado da Estimativa

O tempo estimado para execução funcional completa dos testes é de aproximadamente:

```text
100 minutos, ou cerca de 1h40min
```

## Estimativa Complementar para Automação

Embora a estimativa principal seja voltada para execução dos testes, também foi considerada uma estimativa complementar para automação dos cenários selecionados.

| Atividade | Tempo estimado |
|---|---:|
| Configuração inicial do projeto Cypress | 30 min |
| Criação de comandos reutilizáveis | 20 min |
| Automação dos cenários de login | 40 min |
| Automação dos cenários de produtos e carrinho | 60 min |
| Automação dos cenários de checkout | 50 min |
| Configuração de logs, evidências e pipeline | 40 min |
| Revisão final e documentação | 40 min |
| Total estimado de automação | 280 min |

```text
280 minutos, ou cerca de 4h40min
```

## Observação

A automação não substitui a análise manual inicial. A execução manual foi utilizada como base para entender o comportamento esperado do sistema, identificar fluxos críticos e selecionar os cenários com maior valor para regressão automatizada.
