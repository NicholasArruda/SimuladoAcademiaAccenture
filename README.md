# Simulado de Quality Engineering (QE) + BDD

Aplicação web interativa em **HTML, CSS e JavaScript puro** para treinar conceitos de **Quality Assurance (QA)**, **Quality Control (QC)**, **Quality Engineering (QE)**, **Testes de Software** e **Behavior Driven Development (BDD / Gherkin)**, com base no material *Fundamentos de Quality Engineering — Academia QE (Accenture)*.

## Funcionalidades

- **Banco de 40 questões objetivas:** cobrindo qualidade de software, QA vs. QC vs. QE, erro/defeito/falha, testes positivos/negativos, testes funcionais e não funcionais, os 7 princípios de teste (ISTQB), níveis de teste, modelos de desenvolvimento e teste, TDD, BDD, ATDD, técnicas (caixa-preta, caixa-branca, caixa-cinza), ciclo de vida de testes, User Stories, gestão de testes, bug tracking e Gherkin.
- **Dois modos de execução:**
  - **Modo Prática:** sem cronômetro, com feedback imediato após cada resposta.
  - **Modo Prova:** contagem regressiva de **40 minutos**, com resultado e revisão ao final.
- **Feedback com alternativa correta e explicação:** ao errar no Modo Prática (ou ao inspecionar questões na revisão), o sistema exibe a alternativa correta e uma explicação detalhada do conceito.
- **Revisão interativa:** tela de resumo com percentual de acerto, gráfico circular animado, contagem de acertos/erros e acesso individual às questões.
- **Tema escuro e claro:** alternância com botão fixo (`Escuro` / `Claro`), detecção automática da preferência do sistema e persistência em `localStorage`.
- **Layout responsivo:** adaptado para desktop e dispositivos móveis, com espaçamento confortável entre enunciados e alternativas.

## Estrutura do projeto

```text
.
├── index.html   # Estrutura das telas (início, simulado e resultado) e botão de tema
├── style.css    # Variáveis de tema claro/escuro, espaçamentos, estados e responsividade
└── script.js    # Questões, explicações, lógica dos modos, timer, revisão e tema
