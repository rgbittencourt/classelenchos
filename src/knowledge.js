export const evidenceBase = {
  bloom: { label: 'Taxonomia de Bloom revisada', principle: 'Cruzar o processo cognitivo com o tipo de conhecimento e escolher uma evidência que realmente torne o objetivo observável.', source: 'Ferraz e Belhot (2010)', url: 'https://doi.org/10.1590/S0104-530X2010000200015', level: 'moderada' },
  feedback: { label: 'Feedback que faz avançar', principle: 'Explicitar a meta, indicar o que a resposta revela e propor um próximo passo executável; evitar julgamentos sobre a pessoa.', source: 'Hattie e Timperley (2007)', url: 'https://doi.org/10.3102/003465430298487', level: 'forte' },
  itemWriting: { label: 'Construção técnica de itens', principle: 'Avaliar conteúdo relevante e comportamento mental específico, com enunciado claro e distratores plausíveis baseados em erros reais.', source: 'Haladyna, Downing e Rodriguez (2002); Inep (2010)', url: 'https://doi.org/10.1207/S15324818AME1503_5', level: 'forte' },
  transparency: { label: 'Transparência no ensino e na aprendizagem', principle: 'Antes da atividade, tornar claros o propósito, a tarefa e os critérios de sucesso, usando linguagem simples e exemplos.', source: 'Winkelmes et al. (2016)', url: 'https://tilthighered.com/tiltexamplesandresources', level: 'moderada' },
  retrieval: { label: 'Prática de recuperação', principle: 'Perguntas frequentes, espaçadas e de baixo risco podem produzir aprendizagem, não apenas medi-la.', source: 'Roediger e Karpicke (2006)', url: 'https://doi.org/10.1111/j.1467-9280.2006.01693.x', level: 'forte' }
};

export const processCatalog = {
  Lembrar: { verbs: ['definir', 'listar', 'identificar', 'nomear', 'reconhecer', 'recordar'], evidence: 'recuperar uma informação sem consultar a fonte' },
  Entender: { verbs: ['explicar', 'resumir', 'comparar', 'classificar', 'exemplificar', 'interpretar'], evidence: 'explicar uma ideia com palavras próprias ou relacioná-la a um exemplo' },
  Aplicar: { verbs: ['aplicar', 'calcular', 'demonstrar', 'executar', 'resolver', 'usar'], evidence: 'usar um procedimento ou conceito em uma situação definida' },
  Analisar: { verbs: ['analisar', 'relacionar', 'distinguir', 'organizar', 'decompor', 'investigar'], evidence: 'separar elementos relevantes e explicar as relações entre eles' },
  Avaliar: { verbs: ['avaliar', 'argumentar', 'justificar', 'julgar', 'criticar', 'defender'], evidence: 'tomar posição com critérios e evidências explícitos' },
  Criar: { verbs: ['criar', 'elaborar', 'projetar', 'produzir', 'formular', 'planejar'], evidence: 'produzir algo novo que atenda a critérios definidos' }
};

export const formatCatalog = [
  { id: 'retrieval', title: 'Quiz de recuperação', processes: ['Lembrar', 'Entender'], evidence: 'forte', use: 'Revisão frequente e de baixo risco', tools: ['Uhuu!', 'Interlúdio (H5P)', 'Questionário do Moodle'], sourceKey: 'retrieval' },
  { id: 'multiple-choice', title: 'Múltipla escolha com situação-problema', processes: ['Entender', 'Aplicar', 'Analisar'], evidence: 'forte', use: 'Diagnóstico ou prova com distratores baseados em erros reais', tools: ['Questionário do Moodle', 'Interlúdio (H5P)', 'Papel / PDF'], sourceKey: 'itemWriting' },
  { id: 'true-false', title: 'Verdadeiro ou falso com justificativa', processes: ['Entender', 'Avaliar'], evidence: 'moderada', use: 'Checar concepções sem reduzir a resposta a um palpite', tools: ['Questionário do Moodle', 'Interlúdio (H5P)', 'Papel / PDF'], sourceKey: 'itemWriting' },
  { id: 'fill-blanks', title: 'Lacunas com variantes aceitas', processes: ['Lembrar', 'Entender'], evidence: 'moderada', use: 'Recuperar vocabulário ou relações essenciais, uma ideia por lacuna', tools: ['Questionário do Moodle', 'Interlúdio (H5P)', 'Papel / PDF'], sourceKey: 'retrieval' },
  { id: 'matching', title: 'Associação ou ordenação', processes: ['Entender', 'Aplicar'], evidence: 'moderada', use: 'Relacionar conceitos ou reconstruir etapas de um procedimento', tools: ['Questionário do Moodle', 'Interlúdio (H5P)', 'Papel / PDF'], sourceKey: 'itemWriting' },
  { id: 'crossword', title: 'Palavras cruzadas', processes: ['Lembrar'], evidence: 'moderada', use: 'Revisão lúdica e não avaliativa de vocabulário', tools: ['Interlúdio (H5P)', 'Papel / PDF'], sourceKey: 'retrieval' },
  { id: 'two-tier', title: 'Questão de dois níveis', processes: ['Entender', 'Aplicar', 'Analisar'], evidence: 'forte', use: 'Revelar a resposta e a razão que a sustenta', tools: ['Questionário do Moodle', 'Interlúdio (H5P)', 'Papel / PDF'], sourceKey: 'itemWriting' },
  { id: 'short-answer', title: 'Resposta curta', processes: ['Lembrar', 'Aplicar'], evidence: 'moderada', use: 'Definições, cálculos e respostas com variantes previstas', tools: ['Questionário do Moodle', 'Papel / PDF'], sourceKey: 'itemWriting' },
  { id: 'case', title: 'Estudo de caso ou situação-problema', processes: ['Aplicar', 'Analisar', 'Avaliar'], evidence: 'moderada', use: 'Transferir o conhecimento para uma situação real ou verossímil', tools: ['Tarefa', 'Questionário do Moodle', 'Papel / PDF'], sourceKey: 'bloom' },
  { id: 'discursive', title: 'Discursiva com rubrica', processes: ['Analisar', 'Avaliar', 'Criar'], evidence: 'moderada', use: 'Construir uma resposta extensa com critérios públicos', tools: ['Rubricas INOVALAB', 'Tarefa', 'Fórum do Moodle', 'Papel / PDF'], sourceKey: 'transparency' },
  { id: 'forum', title: 'Fórum socrático com papéis', processes: ['Analisar', 'Avaliar', 'Criar'], evidence: 'moderada', use: 'Argumentar, questionar pressupostos e sintetizar posições', tools: ['Fórum do Moodle'], sourceKey: 'feedback' },
  { id: 'peer', title: 'Avaliação por pares com rubrica', processes: ['Avaliar', 'Criar'], evidence: 'moderada', use: 'Desenvolver julgamento sobre a qualidade de um trabalho', tools: ['Rubricas INOVALAB', 'Laboratório de Avaliação', 'Tarefa'], sourceKey: 'transparency' },
  { id: 'reflection', title: 'Minuto de reflexão', processes: ['Entender', 'Analisar'], evidence: 'moderada', use: 'Fechar a aula e revelar o ponto mais confuso', tools: ['Fórum do Moodle', 'Tarefa', 'Papel / PDF'], sourceKey: 'feedback' },
  { id: 'portfolio', title: 'Diário de aprendizagem ou portfólio', processes: ['Analisar', 'Avaliar', 'Criar'], evidence: 'moderada', use: 'Acompanhar metas, progresso e dificuldades ao longo do tempo', tools: ['Tarefa', 'Wiki', 'Outra ferramenta'], sourceKey: 'feedback' }
];
