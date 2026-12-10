// ==================== THEME MANAGEMENT ====================
function initTheme() {
  const savedTheme = localStorage.getItem('qe-quiz-theme');
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const theme = savedTheme || (prefersDark ? 'dark' : 'light');
  applyTheme(theme);
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const iconEl = document.getElementById('theme-icon');
  const labelEl = document.getElementById('theme-label');
  if (iconEl && labelEl) {
    if (theme === 'dark') {
      iconEl.textContent = '☀️';
      labelEl.textContent = 'Claro';
    } else {
      iconEl.textContent = '🌙';
      labelEl.textContent = 'Escuro';
    }
  }
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme') || 'light';
  const next = current === 'dark' ? 'light' : 'dark';
  localStorage.setItem('qe-quiz-theme', next);
  applyTheme(next);
}

initTheme();

// ==================== QUESTIONS DATA (40 QUESTÕES) ====================
const questions = [
  {
    id: 1,
    text: "Qualidade de software é definida como a capacidade de um sistema:",
    options: [
      "Possuir uma interface visual moderna e atrativa.",
      "Atender aos requisitos definidos, funcionar corretamente e proporcionar boa experiência aos usuários.",
      "Ser desenvolvido apenas com metodologias ágeis.",
      "Não apresentar nenhum tipo de defeito após a entrega."
    ],
    correct: 1,
    explanation: "Qualidade de software não se limita a estética ou à ausência total de defeitos após a entrega, nem depende exclusivamente de metodologias ágeis. Segundo o material, é a capacidade de um sistema atender aos requisitos definidos, funcionar corretamente (com segurança, desempenho, confiabilidade e facilidade de uso) e proporcionar boa experiência aos usuários."
  },
  {
    id: 2,
    text: "Qual a principal diferença entre Quality Assurance (QA) e Quality Control (QC)?",
    options: [
      "QA foca na prevenção de problemas nos processos, enquanto QC foca na verificação da qualidade do produto.",
      "QA é responsável apenas por testes automatizados e QC por testes manuais.",
      "QA e QC são sinônimos e possuem o mesmo objetivo.",
      "QC previne problemas e QA apenas identifica defeitos."
    ],
    correct: 0,
    explanation: "Quality Assurance (QA) atua de forma preventiva nos processos para evitar que problemas surjam (padrões, revisão de código, planejamento, gestão de riscos), enquanto Quality Control (QC) atua na verificação do produto para identificar defeitos e checar se atende aos requisitos."
  },
  {
    id: 3,
    text: "O que caracteriza a abordagem de Quality Engineering (QE)?",
    options: [
      "Focar exclusivamente na execução de testes no final do projeto.",
      "Integrar qualidade durante todo o ciclo de desenvolvimento de software.",
      "Substituir completamente o trabalho de desenvolvedores.",
      "Realizar apenas testes de desempenho e segurança."
    ],
    correct: 1,
    explanation: "Quality Engineering (QE) integra engenharia e qualidade durante todo o ciclo de desenvolvimento de software — não apenas no final — construindo processos, automação, boas práticas e testes contínuos para reduzir falhas."
  },
  {
    id: 4,
    text: "Sobre os conceitos de Erro, Defeito e Falha, assinale a alternativa correta:",
    options: [
      "Erro é o problema no código, Defeito é a ação humana e Falha é o comportamento incorreto.",
      "Erro é a ação humana incorreta, Defeito é o problema no software e Falha é o comportamento incorreto observado na execução.",
      "Falha, Defeito e Erro são termos sinônimos.",
      "Defeito é sempre causado por uma falha de infraestrutura."
    ],
    correct: 1,
    explanation: "A sequência lógica do material é: Erro (ação humana incorreta, ex.: errar uma fórmula) → Defeito/Bug (problema presente no código, requisito ou artefato) → Falha (comportamento incorreto observado durante a execução do sistema)."
  },
  {
    id: 5,
    text: "Testes positivos têm como objetivo principal:",
    options: [
      "Verificar como o sistema reage a entradas inválidas.",
      "Verificar se o sistema funciona corretamente com informações válidas.",
      "Identificar problemas de desempenho sob carga.",
      "Avaliar a segurança do sistema contra ataques."
    ],
    correct: 1,
    explanation: "Testes positivos validam o caminho feliz/esperado quando o sistema recebe entradas e condições válidas (ex.: login com e-mail e senha corretos)."
  },
  {
    id: 6,
    text: "Qual dos testes abaixo é classificado como não funcional?",
    options: [
      "Teste de Unidade",
      "Teste de Integração",
      "Teste de Desempenho",
      "Teste de Aceitação"
    ],
    correct: 2,
    explanation: "Teste de Desempenho é um teste não funcional porque avalia como o sistema se comporta (velocidade, tempo de carregamento, concorrência), enquanto Unidade, Integração e Aceitação são níveis/tipos de testes funcionais."
  },
  {
    id: 7,
    text: "O princípio de teste que afirma que “testes demonstram a presença de defeitos, não sua ausência” significa que:",
    options: [
      "É possível garantir que o software está livre de erros após os testes.",
      "Mesmo com todos os testes aprovados, ainda podem existir defeitos não encontrados.",
      "Os testes devem ser realizados apenas no final do projeto.",
      "Não é necessário testar funcionalidades já aprovadas anteriormente."
    ],
    correct: 1,
    explanation: "Testar pode revelar defeitos existentes, mas não consegue provar matematicamente ou na prática que um software está 100% livre de bugs, já que nem todas as combinações e cenários podem ser cobertos."
  },
  {
    id: 8,
    text: "O princípio conhecido como Paradoxo do Pesticida indica que:",
    options: [
      "Os mesmos testes, quando executados repetidamente, tendem a encontrar menos defeitos novos.",
      "Quanto mais cedo o defeito for encontrado, maior será o custo da correção.",
      "A maioria dos defeitos se concentra em poucos módulos.",
      "Testes exaustivos são possíveis em sistemas simples."
    ],
    correct: 0,
    explanation: "O Paradoxo do Pesticida explica que repetir exatamente os mesmos casos de teste várias vezes perde eficácia para achar novos bugs; por isso, os testes precisam ser revisados, atualizados e ampliados."
  },
  {
    id: 9,
    text: "No Modelo V (V-Model), a principal característica é:",
    options: [
      "Desenvolvimento sequencial sem planejamento de testes.",
      "Cada etapa de desenvolvimento possui uma etapa correspondente de teste.",
      "Entregas frequentes e adaptação constante às mudanças.",
      "Análise de riscos em cada ciclo de desenvolvimento."
    ],
    correct: 1,
    explanation: "No Modelo V (V-Model), cada fase do desenvolvimento (requisitos, arquitetura, integração, componentes) tem uma etapa de teste correspondente planejada desde o início."
  },
  {
    id: 10,
    text: "A prática de escrever o teste antes de desenvolver o código da funcionalidade é característica de:",
    options: [
      "BDD",
      "ATDD",
      "TDD",
      "Teste Exploratório"
    ],
    correct: 2,
    explanation: "No TDD (Test Driven Development), o desenvolvedor escreve primeiro um teste automatizado antes de implementar o código da funcionalidade (ciclo Red → Green → Refactor)."
  },
  {
    id: 11,
    text: "BDD (Behavior Driven Development) tem como foco principal:",
    options: [
      "A estrutura interna do código.",
      "O comportamento esperado do sistema a partir das necessidades do usuário e regras de negócio.",
      "Apenas a automação de testes unitários.",
      "A realização de testes de desempenho."
    ],
    correct: 1,
    explanation: "O foco do BDD (Behavior Driven Development) é descrever e alinhar o comportamento esperado do sistema sob a ótica do usuário e das regras de negócio, em linguagem acessível a todos."
  },
  {
    id: 12,
    text: "Na linguagem Gherkin, a estrutura básica de um cenário utiliza:",
    options: [
      "Início – Meio – Fim",
      "Dado – Quando – Então",
      "Preparar – Executar – Validar",
      "Entrada – Processamento – Saída"
    ],
    correct: 1,
    explanation: "Na sintaxe Gherkin em português, os cenários são estruturados principalmente com Dado (Given — contexto/pré-condição), Quando (When — ação) e Então (Then — resultado esperado)."
  },
  {
    id: 13,
    text: "Qual a diferença entre Severidade e Prioridade em um relatório de defeito?",
    options: [
      "Severidade indica a urgência da correção e Prioridade o impacto técnico.",
      "Severidade representa o impacto técnico/funcional e Prioridade a urgência da correção.",
      "Os dois termos possuem o mesmo significado.",
      "Prioridade é definida apenas pelo cliente e Severidade apenas pelo desenvolvedor."
    ],
    correct: 1,
    explanation: "Severidade mede o impacto técnico ou funcional do defeito no sistema, enquanto Prioridade indica a urgência com que ele deve ser corrigido."
  },
  {
    id: 14,
    text: "Uma Suite de Teste é:",
    options: [
      "A descrição detalhada dos passos de um único teste.",
      "O agrupamento de cenários relacionados a uma funcionalidade ou requisito.",
      "A evidência que comprova a execução do teste.",
      "O relatório final de bugs encontrados."
    ],
    correct: 1,
    explanation: "Uma Suite de Teste agrupa cenários ou casos de teste relacionados a uma mesma funcionalidade, fluxo ou requisito."
  },
  {
    id: 15,
    text: "Em uma User Story, a estrutura clássica é:",
    options: [
      "Como [tipo de usuário], Quero [funcionalidade], Para [benefício].",
      "Dado [condição], Quando [ação], Então [resultado].",
      "Objetivo – Escopo – Critérios.",
      "Título – Descrição – Prioridade."
    ],
    correct: 0,
    explanation: "A estrutura clássica de uma User Story é: 'Como [tipo de usuário], Quero [funcionalidade], Para [benefício]'."
  },
  {
    id: 16,
    text: "O teste que verifica se alterações recentes não prejudicaram funcionalidades que já funcionavam corretamente é chamado de:",
    options: [
      "Teste de Aceitação",
      "Teste de Integração",
      "Teste de Regressão",
      "Teste Exploratório"
    ],
    correct: 2,
    explanation: "O Teste de Regressão verifica se mudanças, correções ou novas funcionalidades não quebraram comportamentos que já funcionavam antes."
  },
  {
    id: 17,
    text: "Qual das alternativas apresenta corretamente a ordem dos níveis de teste do mais baixo para o mais alto?",
    options: [
      "Sistema → Integração → Unidade → Aceitação",
      "Unidade → Integração → Sistema → Aceitação",
      "Aceitação → Sistema → Integração → Unidade",
      "Integração → Unidade → Aceitação → Sistema"
    ],
    correct: 1,
    explanation: "A ordem hierárquica do menor para o maior escopo é: Teste de Unidade (funções/componentes isolados) → Integração (comunicação entre módulos) → Sistema (aplicação completa) → Aceitação (validação de negócio/cliente)."
  },
  {
    id: 18,
    text: "No contexto de BDD, o Scenario Outline (Esquema do Cenário) serve para:",
    options: [
      "Documentar apenas os critérios de aceitação.",
      "Executar o mesmo cenário com diferentes conjuntos de dados.",
      "Substituir completamente os casos de teste tradicionais.",
      "Realizar testes de desempenho automatizados."
    ],
    correct: 1,
    explanation: "O Scenario Outline (Esquema do Cenário) permite rodar o mesmo fluxo de comportamento com múltiplos conjuntos de dados usando a tabela Exemplos."
  },
  {
    id: 19,
    text: "Qual das alternativas abaixo representa uma boa prática na escrita de cenários BDD?",
    options: [
      "Descrever detalhes técnicos de implementação do código.",
      "Escrever cenários longos e complexos com muitas validações.",
      "Utilizar linguagem clara, compreensível para técnicos e não técnicos, focando no comportamento.",
      "Evitar a criação de cenários negativos."
    ],
    correct: 2,
    explanation: "Bons cenários de BDD usam linguagem clara para pessoas técnicas e não técnicas, focam no comportamento/regra de negócio (não em detalhes internos de código) e evitam excesso de complexidade."
  },
  {
    id: 20,
    text: "O princípio “Testes dependem do contexto” significa que:",
    options: [
      "Todos os sistemas devem seguir exatamente a mesma estratégia de testes.",
      "A estratégia de testes deve ser adaptada ao tipo de software, riscos e características do projeto.",
      "Testes só devem ser realizados em sistemas bancários.",
      "Não é necessário planejar testes em projetos ágeis."
    ],
    correct: 1,
    explanation: "'Testes dependem do contexto' significa que a estratégia, o foco e o nível de rigor dos testes mudam conforme o domínio, os riscos e as características do projeto (ex.: sistema bancário vs. app de imagens)."
  },
  {
    id: 21,
    text: "O que verificam os Testes Negativos?",
    options: [
      "Se o sistema funciona apenas quando todas as entradas são válidas.",
      "Como o sistema reage diante de informações inválidas ou situações inesperadas, como saldo insuficiente ou senha incorreta.",
      "Se a interface do usuário está visualmente agradável.",
      "A velocidade de resposta sob alta carga de acessos simultâneos."
    ],
    correct: 1,
    explanation: "Testes negativos avaliam como o sistema reage a dados inválidos, campos vazios, permissões negadas ou regras de exceção (como tentar transferir sem saldo suficiente)."
  },
  {
    id: 22,
    text: "Qual tipo de teste não funcional avalia contraste, compatibilidade com leitores de tela e navegação pelo teclado?",
    options: [
      "Teste de Compatibilidade",
      "Teste de Confiabilidade",
      "Teste de Acessibilidade",
      "Teste de Usabilidade"
    ],
    correct: 2,
    explanation: "Teste de Acessibilidade avalia se pessoas com diferentes deficiências (visual, auditiva, motora) conseguem usar o sistema, verificando contraste, textos alternativos, leitores de tela e navegação por teclado."
  },
  {
    id: 23,
    text: "Qual é o objetivo do Teste de Confiabilidade (Reliability)?",
    options: [
      "Verificar se o sistema funciona continuamente e de forma estável durante determinado período, sem falhas inesperadas.",
      "Avaliar se o sistema impede acessos não autorizados e protege dados pessoais.",
      "Conferir se o aplicativo abre em diferentes versões de Android e iOS.",
      "Validar se o código-fonte segue os padrões de nomenclatura da equipe."
    ],
    correct: 0,
    explanation: "Teste de Confiabilidade (Reliability) verifica a estabilidade e a continuidade do funcionamento do sistema ao longo de um período, sem falhas inesperadas."
  },
  {
    id: 24,
    text: "O Teste de Compatibilidade tem como foco principal verificar se o sistema:",
    options: [
      "Suporta 5.000 usuários simultâneos sem travamentos.",
      "Funciona corretamente em diferentes dispositivos, navegadores, tamanhos de tela e sistemas operacionais.",
      "Possui mensagens de erro claras para o usuário final.",
      "Integra corretamente o módulo de transferência com o banco de dados."
    ],
    correct: 1,
    explanation: "Teste de Compatibilidade verifica se a aplicação funciona bem em diferentes dispositivos, tamanhos de tela, navegadores e sistemas operacionais."
  },
  {
    id: 25,
    text: "De acordo com os 7 Princípios de Teste (ISTQB), o que significa 'Agrupamento de Defeitos' (Defect Clustering)?",
    options: [
      "Defeitos só ocorrem quando os testes são executados manualmente.",
      "Uma pequena quantidade de módulos geralmente concentra a maior parte dos defeitos encontrados.",
      "Agrupar todos os testes em um único arquivo garante 100% de cobertura.",
      "Todos os módulos de um sistema possuem exatamente a mesma taxa de falhas."
    ],
    correct: 1,
    explanation: "Agrupamento de Defeitos (Defect Clustering) indica que os problemas tendem a se concentrar em um número menor de módulos ou áreas críticas do sistema, exigindo mais atenção nesses pontos."
  },
  {
    id: 26,
    text: "O princípio 'Ausência de defeitos não significa sucesso' (Absence-of-Errors Fallacy) alerta que:",
    options: [
      "Se nenhum bug foi encontrado, o projeto já pode ser encerrado sem validar com o usuário.",
      "Um software tecnicamente sem erros identificados pode ainda assim não ser útil nem atender às necessidades dos usuários.",
      "É obrigatório encontrar pelo menos um defeito antes de lançar qualquer sistema.",
      "Testes de aceitação são desnecessários quando os testes unitários passam."
    ],
    correct: 1,
    explanation: "Mesmo que um sistema não apresente defeitos encontrados nos testes, ele pode não atender às reais necessidades ou à usabilidade esperada pelo usuário final."
  },
  {
    id: 27,
    text: "Por que o princípio 'Testes antecipados economizam tempo e dinheiro' é fundamental em QE?",
    options: [
      "Porque elimina a necessidade de testar o sistema antes do lançamento.",
      "Porque quanto mais cedo um defeito é encontrado (como na análise de requisitos), menor tende a ser o custo para corrigi-lo.",
      "Porque permite pular a etapa de planejamento de testes.",
      "Porque reduz o número de desenvolvedores necessários no projeto."
    ],
    correct: 1,
    explanation: "Detectar problemas cedo (como na análise de requisitos) costuma ser muito mais barato e rápido do que corrigi-los em fases avançadas ou em produção."
  },
  {
    id: 28,
    text: "Qual modelo de desenvolvimento combina ciclos iterativos com análise de riscos em cada etapa?",
    options: [
      "Modelo Cascata (Waterfall)",
      "Modelo Espiral (Spiral)",
      "Modelo Incremental",
      "Modelo V (V-Model)"
    ],
    correct: 1,
    explanation: "O Modelo Espiral combina ciclos iterativos com análise e tratamento explícito de riscos em cada etapa do projeto."
  },
  {
    id: 29,
    text: "Qual é a diferença principal entre o Modelo Incremental e o Modelo Cascata?",
    options: [
      "No Cascata não existem requisitos definidos no início; no Incremental não existem testes.",
      "O Incremental entrega o sistema em pequenas partes funcionais por etapas, enquanto o Cascata segue fases sequenciais até uma entrega única final.",
      "O Cascata é focado em entregas ágeis semanais e o Incremental em documentação rígida.",
      "Não há diferença entre os dois modelos."
    ],
    correct: 1,
    explanation: "No Modelo Incremental, o sistema é construído e entregue em partes funcionais (incrementos) ao longo do tempo, enquanto o Cascata avança de forma sequencial até a entrega final."
  },
  {
    id: 30,
    text: "No TDD (Test Driven Development), qual é a sequência correta do ciclo de desenvolvimento?",
    options: [
      "Green → Red → Refactor",
      "Refactor → Green → Red",
      "Red (teste falha) → Green (código faz passar) → Refactor (melhoria do código)",
      "Deploy → Test → Fix"
    ],
    correct: 2,
    explanation: "O ciclo clássico do TDD segue Red (escreve o teste e vê falhar), Green (escreve o código mínimo para passar) e Refactor (refatora/melhora o código mantendo o comportamento)."
  },
  {
    id: 31,
    text: "Qual é o objetivo do ATDD (Acceptance Test Driven Development)?",
    options: [
      "Definir os critérios e testes de aceitação em conjunto com negócio, dev e QA antes de desenvolver a funcionalidade.",
      "Substituir todos os testes funcionais por testes de carga.",
      "Testar exclusivamente a estrutura interna de funções isoladas.",
      "Escrever relatórios de bugs apenas após a entrada em produção."
    ],
    correct: 0,
    explanation: "No ATDD, critérios e testes de aceitação são definidos antecipadamente em conjunto entre negócio, QA e desenvolvimento para alinhar o que significa 'pronto'."
  },
  {
    id: 32,
    text: "Sobre as técnicas de teste Caixa-preta, Caixa-branca e Caixa-cinza, assinale a afirmação correta:",
    options: [
      "Caixa-branca avalia apenas entradas e saídas sem acesso ao código.",
      "Caixa-preta foca nas entradas e saídas sem precisar conhecer a implementação interna, enquanto Caixa-branca analisa a estrutura interna do código.",
      "Caixa-cinza não permite conhecer endpoints nem estrutura de banco de dados.",
      "Caixa-preta só pode ser aplicada em testes de unidade."
    ],
    correct: 1,
    explanation: "Caixa-preta testa pelo comportamento (entradas e saídas) sem exigir conhecimento do código interno; Caixa-branca analisa a estrutura interna do código, fluxos e caminhos; Caixa-cinza usa conhecimento parcial interno."
  },
  {
    id: 33,
    text: "Qual é a ordem correta das etapas do Ciclo de Vida dos Testes?",
    options: [
      "Execução → Planejamento → Desenho → Encerramento → Análise",
      "Planejamento → Análise → Desenho → Implementação → Execução → Avaliação → Encerramento",
      "Análise → Encerramento → Implementação → Planejamento → Execução",
      "Desenho → Execução → Planejamento → Avaliação → Implementação"
    ],
    correct: 1,
    explanation: "O ciclo de vida dos testes percorre: Planejamento → Análise → Desenho → Implementação → Execução → Avaliação → Encerramento."
  },
  {
    id: 34,
    text: "No trabalho com Histórias de Usuário (User Stories), qual é o papel principal do QA/QE?",
    options: [
      "Priorizar o backlog e definir a visão estratégica do produto no lugar do PO.",
      "Analisar a história, questionar ambiguidades, identificar cenários e verificar critérios de aceitação.",
      "Aprovar financeiramente o orçamento da Sprint.",
      "Escrever apenas o código de produção da funcionalidade."
    ],
    correct: 1,
    explanation: "Na atuação com User Stories, o QA/QE analisa os requisitos e critérios de aceitação, identifica ambiguidades cedo e transforma regras em cenários e casos de teste."
  },
  {
    id: 35,
    text: "Na Gestão do Teste, qual artefato descreve os passos detalhados (ação e resultado esperado por passo) para executar um Caso de Teste?",
    options: [
      "Suite de Teste (Test Suite)",
      "Roteiro ou Script de Teste (Test Script)",
      "Evidência de Teste (Test Evidence)",
      "História de Usuário (User Story)"
    ],
    correct: 1,
    explanation: "O Roteiro ou Script de Teste detalha o passo a passo de execução, indicando cada ação e o resultado esperado correspondente."
  },
  {
    id: 36,
    text: "O que é uma Evidência de Teste (Test Evidence)?",
    options: [
      "O agrupamento de todos os requisitos do sistema.",
      "O artefato que comprova o teste realizado e seu resultado, como capturas de tela, vídeos, logs ou relatórios de execução.",
      "A lista de critérios de aceitação escritos pelo Product Owner.",
      "O planejamento inicial de riscos do projeto."
    ],
    correct: 1,
    explanation: "Evidência de Teste é o registro que comprova a execução e o resultado do teste, como prints de tela, vídeos, logs, respostas de API ou relatórios."
  },
  {
    id: 37,
    text: "Qual é a diferença fundamental entre um Cenário de Teste e um Caso de Teste?",
    options: [
      "Cenário de teste é uma situação/condição a ser verificada; Caso de teste é o detalhamento específico com entradas, pré-condições, passos e resultado esperado.",
      "Caso de teste é genérico e Cenário de teste contém o log de execução.",
      "Cenário de teste é usado apenas em Cascata e Caso de teste apenas em Ágil.",
      "Ambos são exatamente o mesmo documento, mudando apenas o nome."
    ],
    correct: 0,
    explanation: "Cenário de teste define a situação ou condição a ser testada; Caso de teste especifica os detalhes para executá-la (pré-condições, dados de entrada, passos e resultado esperado)."
  },
  {
    id: 38,
    text: "Em um Relatório de Defeito (Bug Report), quais informações são essenciais para que outra pessoa reproduza o problema?",
    options: [
      "Apenas o nome do desenvolvedor que escreveu o código.",
      "Título, descrição, ambiente, passos para reprodução, resultado esperado, resultado obtido, evidência, severidade e prioridade.",
      "Somente a captura de tela sem descrição.",
      "Apenas o cronograma de entregas do projeto."
    ],
    correct: 1,
    explanation: "Um bom relatório de defeito reúne informações para reprodução e triagem: título, descrição, ambiente, passos, resultado esperado vs. obtido, evidências, severidade e prioridade."
  },
  {
    id: 39,
    text: "Na sintaxe Gherkin em português, qual palavra-chave representa a condição ou contexto inicial de um cenário?",
    options: [
      "Quando (When)",
      "Então (Then)",
      "Dado (Given)",
      "Mas (But)"
    ],
    correct: 2,
    explanation: "Em Gherkin (pt-BR), 'Dado' (Given) estabelece o contexto ou pré-condição inicial antes da ação ('Quando') e do resultado ('Então')."
  },
  {
    id: 40,
    text: "Sobre o Teste Exploratório, é correto afirmar que:",
    options: [
      "Depende exclusivamente de roteiros rígidos escritos meses antes.",
      "O testador explora o sistema livremente, usando experiência e criatividade para encontrar comportamentos inesperados e falhas não previstas.",
      "Só pode ser realizado por ferramentas automatizadas sem intervenção humana.",
      "Serve apenas para validar a velocidade da conexão de internet."
    ],
    correct: 1,
    explanation: "No Teste Exploratório, o testador explora a aplicação de forma investigativa e criativa, guiado por experiência e hipóteses, para descobrir falhas fora dos roteiros tradicionais."
  }
];

// ==================== STATE ====================
const EXAM_DURATION_MINUTES = 40;
let currentMode = 'practice';
let currentIndex = 0;
let answers = [];
let locked = [];
let timerInterval = null;
let timeLeft = EXAM_DURATION_MINUTES * 60;

// ==================== MODE SELECTION ====================
function selectMode(el) {
  document.querySelectorAll('.option-card').forEach(c => c.classList.remove('selected'));
  el.classList.add('selected');
  currentMode = el.dataset.mode;
}

// ==================== START QUIZ ====================
function startQuiz() {
  currentIndex = 0;
  answers = new Array(questions.length).fill(null);
  locked = new Array(questions.length).fill(false);
  timeLeft = EXAM_DURATION_MINUTES * 60;

  document.getElementById('start-screen').classList.remove('active');
  document.getElementById('result-screen').classList.remove('active');
  document.getElementById('quiz-screen').classList.add('active');

  const timerEl = document.getElementById('timer');
  if (currentMode === 'exam') {
    timerEl.style.display = 'flex';
    startTimer();
  } else {
    timerEl.style.display = 'none';
  }

  renderQuestion();
}

// ==================== TIMER ====================
function startTimer() {
  clearInterval(timerInterval);
  updateTimerDisplay();
  timerInterval = setInterval(() => {
    timeLeft--;
    updateTimerDisplay();
    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      finishQuiz();
    }
  }, 1000);
}

function updateTimerDisplay() {
  const min = Math.floor(timeLeft / 60);
  const sec = timeLeft % 60;
  const display = `${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
  document.getElementById('timer-value').textContent = display;

  const timerEl = document.getElementById('timer');
  timerEl.classList.remove('warning', 'danger');
  if (timeLeft <= 60) {
    timerEl.classList.add('danger');
  } else if (timeLeft <= 300) {
    timerEl.classList.add('warning');
  }
}

// ==================== RENDER QUESTION ====================
function renderQuestion() {
  const q = questions[currentIndex];
  const letters = ['A', 'B', 'C', 'D'];

  document.getElementById('q-number').textContent = `Questão ${q.id}`;
  document.getElementById('q-text').textContent = q.text;
  document.getElementById('question-counter').textContent = `Questão ${currentIndex + 1} de ${questions.length}`;

  const progress = ((currentIndex) / questions.length) * 100;
  document.getElementById('progress-bar').style.width = `${progress}%`;

  const optionsEl = document.getElementById('q-options');
  optionsEl.innerHTML = '';

  q.options.forEach((opt, i) => {
    const div = document.createElement('div');
    div.className = 'option';
    if (answers[currentIndex] === i) div.classList.add('selected');

    if (currentMode === 'practice' && locked[currentIndex]) {
      div.classList.add('disabled');
      if (i === q.correct) div.classList.add('correct');
      else if (answers[currentIndex] === i) div.classList.add('incorrect');
    }

    div.innerHTML = `
      <div class="option-letter">${letters[i]}</div>
      <div class="option-content">${opt}</div>
    `;

    if (!(currentMode === 'practice' && locked[currentIndex])) {
      div.onclick = () => selectOption(i);
    }

    optionsEl.appendChild(div);
  });

  // Feedback area (practice mode or review detail)
  const feedbackArea = document.getElementById('feedback-area');
  feedbackArea.innerHTML = '';
  if (currentMode === 'practice' && locked[currentIndex]) {
    const isCorrect = answers[currentIndex] === q.correct;
    const correctOptionText = q.options[q.correct];
    feedbackArea.innerHTML = `
      <div class="feedback ${isCorrect ? 'correct-feedback' : 'incorrect-feedback'}">
        ${isCorrect
          ? `<div class="feedback-title">✅ Correto! Boa resposta.</div>
             <p class="feedback-explanation">${q.explanation}</p>`
          : `<div class="feedback-title">❌ Incorreto.</div>
             <div class="feedback-correct-answer">
               <strong>Alternativa correta:</strong> ${letters[q.correct]}) ${correctOptionText}
             </div>
             <p class="feedback-explanation"><strong>Por que essa é a correta:</strong> ${q.explanation}</p>`}
      </div>
    `;
  }

  // Buttons
  document.getElementById('btn-prev').disabled = currentIndex === 0;

  const btnNext = document.getElementById('btn-next');
  btnNext.onclick = nextQuestion;
  if (currentIndex === questions.length - 1) {
    btnNext.textContent = 'Finalizar ✓';
    btnNext.disabled = answers[currentIndex] === null;
  } else {
    btnNext.textContent = 'Próxima →';
    btnNext.disabled = answers[currentIndex] === null;
  }
}

// ==================== SELECT OPTION ====================
function selectOption(index) {
  if (currentMode === 'practice' && locked[currentIndex]) return;

  answers[currentIndex] = index;

  if (currentMode === 'practice') {
    locked[currentIndex] = true;
  }

  renderQuestion();
}

// ==================== NAVIGATION ====================
function nextQuestion() {
  if (answers[currentIndex] === null) return;

  if (currentIndex === questions.length - 1) {
    finishQuiz();
  } else {
    currentIndex++;
    renderQuestion();
  }
}

function prevQuestion() {
  if (currentIndex > 0) {
    currentIndex--;
    renderQuestion();
  }
}

// ==================== FINISH ====================
function finishQuiz() {
  clearInterval(timerInterval);
  document.getElementById('quiz-screen').classList.remove('active');
  document.getElementById('result-screen').classList.add('active');
  document.getElementById('review-section').style.display = 'none';

  let correct = 0;
  answers.forEach((ans, i) => {
    if (ans === questions[i].correct) correct++;
  });

  const total = questions.length;
  const incorrect = total - correct;
  const percent = Math.round((correct / total) * 100);

  const circumference = 2 * Math.PI * 70;
  const offset = circumference - (percent / 100) * circumference;
  const arc = document.getElementById('score-arc');
  arc.style.strokeDasharray = circumference;
  arc.style.strokeDashoffset = circumference;

  let color = '#ef4444';
  if (percent >= 80) color = '#10b981';
  else if (percent >= 60) color = '#f59e0b';
  else if (percent >= 40) color = '#f97316';
  arc.style.stroke = color;

  setTimeout(() => {
    arc.style.transition = 'stroke-dashoffset 1s ease';
    arc.style.strokeDashoffset = offset;
  }, 100);

  document.getElementById('score-value').textContent = percent + '%';
  document.getElementById('score-value').style.color = color;
  document.getElementById('stat-correct').textContent = correct;
  document.getElementById('stat-incorrect').textContent = incorrect;
  document.getElementById('stat-total').textContent = total;

  const msgEl = document.getElementById('result-message');
  if (percent >= 80) {
    msgEl.innerHTML = `<h2>Excelente! 🎉</h2><p>Você dominou bem os fundamentos de QE e BDD.</p>`;
  } else if (percent >= 60) {
    msgEl.innerHTML = `<h2>Bom trabalho! 👍</h2><p>Você está no caminho certo. Revise os pontos com erro.</p>`;
  } else if (percent >= 40) {
    msgEl.innerHTML = `<h2>Continue estudando 📖</h2><p>Revise o material e tente novamente.</p>`;
  } else {
    msgEl.innerHTML = `<h2>Não desanime! 💪</h2><p>Releia o material com atenção e refaça o simulado.</p>`;
  }
}

// ==================== REVIEW ====================
function showReview() {
  const section = document.getElementById('review-section');
  section.style.display = 'block';

  const list = document.getElementById('review-list');
  list.innerHTML = '';

  questions.forEach((q, i) => {
    const isCorrect = answers[i] === q.correct;
    const item = document.createElement('div');
    item.className = 'review-item';
    item.innerHTML = `
      <div class="review-item-header">
        <span class="review-item-num">Questão ${q.id}</span>
        <span class="review-badge ${isCorrect ? 'ok' : 'err'}">${isCorrect ? 'Correta' : 'Incorreta'}</span>
      </div>
      <div class="review-item-text">${q.text}</div>
    `;
    item.onclick = () => showReviewDetail(i);
    list.appendChild(item);
  });

  section.scrollIntoView({ behavior: 'smooth' });
}

function showReviewDetail(index) {
  currentIndex = index;
  document.getElementById('result-screen').classList.remove('active');
  document.getElementById('quiz-screen').classList.add('active');

  const prevMode = currentMode;
  currentMode = 'practice';
  locked[index] = true;
  if (answers[index] === null) answers[index] = -1;

  document.getElementById('timer').style.display = 'none';

  renderQuestion();

  const btnPrev = document.getElementById('btn-prev');
  btnPrev.disabled = true;

  const btnNext = document.getElementById('btn-next');
  btnNext.textContent = 'Voltar ao Resultado';
  btnNext.disabled = false;
  btnNext.onclick = () => {
    currentMode = prevMode;
    document.getElementById('quiz-screen').classList.remove('active');
    document.getElementById('result-screen').classList.add('active');
    btnNext.onclick = nextQuestion;
  };
}

// ==================== RESTART ====================
function restartQuiz() {
  clearInterval(timerInterval);
  document.getElementById('result-screen').classList.remove('active');
  document.getElementById('start-screen').classList.add('active');

  document.querySelectorAll('.option-card').forEach(c => c.classList.remove('selected'));
  document.querySelector('.option-card[data-mode="practice"]').classList.add('selected');
  currentMode = 'practice';
}