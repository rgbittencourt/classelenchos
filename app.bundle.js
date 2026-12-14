/* Gerado por scripts/build-bundle.mjs. Não editar diretamente. */
const evidenceBase = {
  bloom: { label: 'Taxonomia de Bloom revisada', principle: 'Cruzar o processo cognitivo com o tipo de conhecimento e escolher uma evidência que realmente torne o objetivo observável.', source: 'Ferraz e Belhot (2010)', url: 'https://doi.org/10.1590/S0104-530X2010000200015', level: 'moderada' },
  feedback: { label: 'Feedback que faz avançar', principle: 'Explicitar a meta, indicar o que a resposta revela e propor um próximo passo executável; evitar julgamentos sobre a pessoa.', source: 'Hattie e Timperley (2007)', url: 'https://doi.org/10.3102/003465430298487', level: 'forte' },
  itemWriting: { label: 'Construção técnica de itens', principle: 'Avaliar conteúdo relevante e comportamento mental específico, com enunciado claro e distratores plausíveis baseados em erros reais.', source: 'Haladyna, Downing e Rodriguez (2002); Inep (2010)', url: 'https://doi.org/10.1207/S15324818AME1503_5', level: 'forte' },
  transparency: { label: 'Transparência no ensino e na aprendizagem', principle: 'Antes da atividade, tornar claros o propósito, a tarefa e os critérios de sucesso, usando linguagem simples e exemplos.', source: 'Winkelmes et al. (2016)', url: 'https://tilthighered.com/tiltexamplesandresources', level: 'moderada' },
  retrieval: { label: 'Prática de recuperação', principle: 'Perguntas frequentes, espaçadas e de baixo risco podem produzir aprendizagem, não apenas medi-la.', source: 'Roediger e Karpicke (2006)', url: 'https://doi.org/10.1111/j.1467-9280.2006.01693.x', level: 'forte' }
};

const processCatalog = {
  Lembrar: { verbs: ['definir', 'listar', 'identificar', 'nomear', 'reconhecer', 'recordar'], evidence: 'recuperar uma informação sem consultar a fonte' },
  Entender: { verbs: ['explicar', 'resumir', 'comparar', 'classificar', 'exemplificar', 'interpretar'], evidence: 'explicar uma ideia com palavras próprias ou relacioná-la a um exemplo' },
  Aplicar: { verbs: ['aplicar', 'calcular', 'demonstrar', 'executar', 'resolver', 'usar'], evidence: 'usar um procedimento ou conceito em uma situação definida' },
  Analisar: { verbs: ['analisar', 'relacionar', 'distinguir', 'organizar', 'decompor', 'investigar'], evidence: 'separar elementos relevantes e explicar as relações entre eles' },
  Avaliar: { verbs: ['avaliar', 'argumentar', 'justificar', 'julgar', 'criticar', 'defender'], evidence: 'tomar posição com critérios e evidências explícitos' },
  Criar: { verbs: ['criar', 'elaborar', 'projetar', 'produzir', 'formular', 'planejar'], evidence: 'produzir algo novo que atenda a critérios definidos' }
};

const formatCatalog = [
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
  { id: 'peer-instruction', title: 'Instrução por pares', processes: ['Entender', 'Aplicar', 'Analisar'], evidence: 'forte', use: 'Responder, argumentar com um colega e responder novamente', tools: ['Uhuu!', 'Questionário do Moodle', 'Papel / PDF'], sourceKey: 'retrieval' },
  { id: 'student-questions', title: 'Questões criadas pelos estudantes', processes: ['Analisar', 'Avaliar', 'Criar'], evidence: 'moderada', use: 'Transformar compreensão e dúvidas em boas perguntas avaliativas', tools: ['Tarefa', 'Fórum do Moodle', 'Papel / PDF'], sourceKey: 'bloom' },
  { id: 'confidence', title: 'Resposta com grau de confiança', processes: ['Lembrar', 'Entender', 'Aplicar', 'Analisar'], evidence: 'moderada', use: 'Separar acerto seguro, acerto incerto e erro convicto', tools: ['Questionário do Moodle', 'Interlúdio (H5P)', 'Papel / PDF'], sourceKey: 'feedback' },
  { id: 'reflection', title: 'Minuto de reflexão', processes: ['Entender', 'Analisar'], evidence: 'moderada', use: 'Fechar a aula e revelar o ponto mais confuso', tools: ['Fórum do Moodle', 'Tarefa', 'Papel / PDF'], sourceKey: 'feedback' },
  { id: 'portfolio', title: 'Diário de aprendizagem ou portfólio', processes: ['Analisar', 'Avaliar', 'Criar'], evidence: 'moderada', use: 'Acompanhar metas, progresso e dificuldades ao longo do tempo', tools: ['Tarefa', 'Wiki', 'Outra ferramenta'], sourceKey: 'feedback' }
];

const normalize = (text = '') => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('pt-BR');
const sentence = (text = '') => text.trim().replace(/^[A-ZÁÀÂÃÉÊÍÓÔÕÚÇ]/, (letter) => letter.toLocaleLowerCase('pt-BR')).replace(/[.!?]+$/, '');
const misconceptionIdea = (text = '') => {
  const quoted = text.match(/[“"]([^”"]+)[”"]/);
  return sentence(quoted?.[1] || text.split(/[.;]/)[0] || 'uma interpretação frequente, mas incompleta');
};
const bloomByVerb = Object.fromEntries(Object.entries(processCatalog).flatMap(([process, data]) => data.verbs.map((verb) => [verb, process])));

function normalizeProjectSnapshot(snapshot = {}) {
  if (!snapshot || typeof snapshot !== 'object' || Array.isArray(snapshot) || !snapshot.data || typeof snapshot.data !== 'object' || Array.isArray(snapshot.data)) {
    throw new Error('Este arquivo não contém um projeto válido do ClassElenchos.');
  }
  const requestedFormat = snapshot.selectedFormat || snapshot.data.selectedFormat || '';
  const selectedFormat = requestedFormat === 'quiz' ? 'retrieval' : requestedFormat;
  if (selectedFormat && !formatCatalog.some((format) => format.id === selectedFormat)) {
    throw new Error('O formato registrado neste projeto não é reconhecido.');
  }
  return {
    schemaVersion: Number(snapshot.schemaVersion) || 1,
    step: Math.min(4, Math.max(1, Number(snapshot.step) || 1)),
    selectedFormat,
    data: { ...snapshot.data, selectedFormat },
    alternatives: Array.isArray(snapshot.alternatives) ? snapshot.alternatives.map((alternative) => ({ ...alternative, feedback: typeof alternative.feedback === 'string' ? alternative.feedback : '' })) : [],
    questions: Array.isArray(snapshot.questions) ? snapshot.questions : (Array.isArray(snapshot.data.questions) ? snapshot.data.questions : []),
    currentQuestionIndex: Math.max(0, Number(snapshot.currentQuestionIndex) || 0),
    instructionOverrides: snapshot.instructionOverrides && typeof snapshot.instructionOverrides === 'object' && !Array.isArray(snapshot.instructionOverrides) ? snapshot.instructionOverrides : {}
  };
}

function inferObjective(text = '') {
  const normalized = normalize(text);
  const verb = Object.keys(bloomByVerb).find((candidate) => new RegExp(`\\b${candidate}\\b`, 'i').test(normalized)) || normalized.match(/[a-z]+/)?.[0] || '';
  return { verb, bloom: bloomByVerb[verb] || 'Entender' };
}

function analyzeObjective(text = '', knowledge = 'Conceitual') {
  const inferred = inferObjective(text);
  const issues = [];
  if (!text.trim()) issues.push('Escreva o que o estudante deverá demonstrar.');
  if (!bloomByVerb[inferred.verb]) issues.push('Use um verbo observável, como explicar, aplicar, analisar, argumentar ou criar.');
  if (text.trim().split(/\s+/).length < 5) issues.push('Acrescente o conteúdo ou a situação em que a aprendizagem será demonstrada.');
  if (/\b(compreender|aprender|conhecer|saber|entender)\b/i.test(text)) issues.push('O verbo é amplo; descreva o que o estudante fará para tornar a aprendizagem visível.');
  return { ...inferred, knowledge, evidence: processCatalog[inferred.bloom].evidence, issues, quality: issues.length ? 'revisar' : 'claro' };
}

function assessUseMode(state = {}) {
  const mode = state.mode || 'Aprender';
  if (mode === 'Certificar') return {
    title: 'Modo Certificar',
    summary: 'Produza evidência para uma decisão de desempenho, com segurança e critérios públicos.',
    checks: [
      { ok: Boolean(state.graded), text: 'A atividade está identificada como avaliativa e com nota' },
      { ok: Number(state.bankSize) >= 2, text: 'O banco possui pelo menos o dobro de itens que serão aplicados' },
      { ok: Boolean(state.randomize), text: 'Itens ou alternativas serão sorteados quando o formato permitir' },
      { ok: /1 tentativa/i.test(state.attempts || ''), text: 'O número de tentativas é coerente com certificação' }
    ]
  };
  return {
    title: 'Modo Aprender',
    summary: 'Use perguntas de baixo risco, feedback próximo e novas tentativas para produzir aprendizagem.',
    checks: [
      { ok: !state.graded, text: 'A atividade não vale nota ou tem peso mínimo' },
      { ok: !/1 tentativa/i.test(state.attempts || ''), text: 'O estudante terá oportunidade de tentar novamente' },
      { ok: Boolean(state.spacingPlan), text: 'Há uma retomada espaçada planejada' }
    ]
  };
}

function rankFormats({ bloom, barriers = [], purpose = 'Formativa', knowledge = 'Conceitual', moment = 'Assíncrono' }) {
  return formatCatalog.map((format) => {
    let score = format.processes.includes(bloom) ? 4 : -1;
    const reasons = [];
    const warnings = [];
    if (format.processes.includes(bloom)) reasons.push(`produz evidência compatível com ${bloom.toLocaleLowerCase('pt-BR')}`);
    if (knowledge === 'Metacognitivo' && ['portfolio', 'reflection', 'peer'].includes(format.id)) { score += 3; reasons.push('favorece autorregulação'); }
    if (purpose === 'Diagnóstica' && ['two-tier', 'multiple-choice', 'reflection'].includes(format.id)) { score += 2; reasons.push('torna concepções visíveis'); }
    if (purpose === 'Formativa' && ['retrieval', 'forum', 'peer', 'reflection'].includes(format.id)) { score += 2; reasons.push('abre espaço para feedback e nova tentativa'); }
    if (purpose === 'Somativa' && ['discursive', 'case', 'multiple-choice'].includes(format.id)) { score += 2; reasons.push('permite critérios verificáveis'); }
    if (moment === 'Síncrono' && format.id === 'retrieval') score += 1;
    if (barriers.some((item) => /tempo ampliado|leitura/i.test(item)) && format.id === 'retrieval') warnings.push('Evite cronômetro e placar por velocidade; mantenha a atividade de baixo risco.');
    if (barriers.some((item) => /leitor de tela/i.test(item)) && ['multiple-choice', 'two-tier'].includes(format.id)) warnings.push('Mantenha alternativas curtas, lineares e independentes da posição visual.');
    if (purpose === 'Somativa' && format.id === 'retrieval') warnings.push('Para certificação, use banco de itens, sorteio e tempo que não premie velocidade.');
    if (purpose === 'Somativa' && format.id === 'crossword') { score -= 4; warnings.push('Palavras cruzadas trabalham sobretudo recuperação de vocabulário. Não use este formato para certificar competências complexas.'); }
    const source = evidenceBase[format.sourceKey];
    return { ...format, score, reasons, warning: warnings.join(' '), description: format.use, source: source.source, principle: source.principle };
  }).sort((a, b) => b.score - a.score || a.title.localeCompare(b.title, 'pt-BR'));
}

function validateItem(item, bloom = 'Entender') {
  const alternatives = (item.alternatives || []).filter((alternative) => alternative.text.trim());
  const lengths = alternatives.map((alternative) => alternative.text.trim().length);
  const correct = alternatives.find((alternative) => alternative.correct);
  const stem = item.stem?.trim() || '';
  return [
    { ok: /[?.!]$/.test(stem) && stem.length > 20, text: 'O enunciado apresenta situação completa e tarefa clara' },
    { ok: !/\b(não|exceto|incorreta)\b/i.test(stem), text: 'A pergunta evita negação; se indispensável, ela deve ficar em destaque' },
    { ok: !/\bsempre|nunca|obviamente|simplesmente\b/i.test(stem), text: 'A linguagem evita absolutos e pistas involuntárias' },
    { ok: stem.split(/\s+/).length <= 55, text: 'A carga de leitura do enunciado está controlada' },
    { ok: alternatives.length >= 3 && alternatives.length <= 4, text: 'Há três ou quatro alternativas funcionais' },
    { ok: !alternatives.some((alternative) => /todas as anteriores|nenhuma das anteriores/i.test(alternative.text)), text: 'As alternativas não usam “todas/nenhuma das anteriores”' },
    { ok: alternatives.filter((alternative) => alternative.correct).length === 1, text: 'Há exatamente uma resposta defensável como correta' },
    { ok: alternatives.every((alternative) => alternative.correct || alternative.misconception.trim()), text: 'Cada distrator representa um raciocínio ou erro plausível' },
    { ok: !correct || Math.max(...lengths, 0) <= correct.text.length * 1.4, text: 'A resposta correta não se destaca pelo tamanho' },
    { ok: Boolean(processCatalog[bloom]), text: `O item está vinculado ao processo cognitivo ${bloom}` }
  ];
}

function humanizeText(text = '') {
  return text.replace(/\b[oO] estudante deverá proceder à leitura de\b/g, 'Leia').replace(/\b[oO] aluno deverá proceder à leitura de\b/g, 'Leia').replace(/\b[oO] aluno\b/g, 'você').replace(/\b[oO] estudante deverá\b/g, 'você vai').replace(/\bdeverá\b/g, 'vai').replace(/\bproceda à leitura de\b/gi, 'leia').replace(/\brealize a elaboração de\b/gi, 'elabore').replace(/\bresposta incorreta\b/gi, 'esta resposta ainda não explica completamente a situação').replace(/\bparabéns[!,. ]*/gi, '').replace(/\s{2,}/g, ' ').trim();
}

function buildFeedback({ correct = false, misconception = '', objective = '', evidence = '', nextStep = '' } = {}) {
  const goal = objective ? `A meta é ${sentence(objective)}.` : 'Retome o objetivo da atividade.';
  if (correct) return humanizeText(`${goal} Sua resposta apresenta o elemento central esperado${evidence ? `: ${sentence(evidence)}` : ''}. ${nextStep || 'Agora explique o raciocínio usado e verifique se ele também funciona em outra situação.'}`);
  const reading = misconception ? `Sua escolha sugere a ideia de que ${misconceptionIdea(misconception)}.` : 'Sua resposta mostra uma parte do caminho, mas ainda deixa um ponto sem explicação.';
  return humanizeText(`${goal} ${reading} ${nextStep || 'Volte à evidência principal, compare-a com sua resposta e tente novamente explicando o que mudou no seu raciocínio.'}`);
}

function buildItemDraft(state = {}) {
  const format = state.selectedFormat || 'multiple-choice';
  const course = state.course ? ` em ${state.course}` : '';
  const objective = sentence(state.objective || 'explicar a ideia central estudada');
  const misconception = misconceptionIdea(state.misconceptions || 'uma interpretação frequente, mas incompleta');
  const base = { title: `Atividade${course}: pensar com evidências`, feedbackCorrect: buildFeedback({ correct: true, objective: state.objective }), feedbackWrong: buildFeedback({ misconception, objective: state.objective }) };
  if (format === 'forum') return { ...base, stem: `Considere uma situação do seu contexto${course} em que seja necessário ${objective}. Que posição você defenderia? Apresente uma evidência, explique como ela sustenta sua posição e faça uma pergunta que ajude um colega a examinar o próprio argumento.` };
  if (format === 'discursive') return { ...base, stem: `Analise a situação apresentada e construa uma resposta que permita perceber como você chegou à conclusão. Sua resposta deve ${objective}, mobilizar pelo menos uma evidência e considerar uma possível objeção.` };
  if (format === 'case') return { ...base, stem: `Uma equipe precisa tomar uma decisão relacionada ao conteúdo estudado${course}, mas parte do grupo considera que ${misconception}. O que você recomendaria? Justifique a decisão com conceitos ou evidências e indique uma consequência provável.` };
  if (format === 'reflection') return { ...base, stem: `Ao final desta etapa, explique com suas palavras a ideia mais importante que você aprendeu e registre o ponto que ainda precisa de esclarecimento. Relacione sua reflexão ao objetivo: ${objective}.` };
  if (format === 'true-false') return { ...base, stem: `Examine a afirmação a seguir: “${misconception}”. Indique se ela se sustenta e justifique sua decisão com uma evidência ou princípio relacionado ao objetivo: ${objective}.` };
  if (format === 'fill-blanks') return { ...base, stem: `Complete a frase com o termo ou relação que melhor demonstra o objetivo “${objective}”. Depois, explique brevemente por que a palavra escolhida mantém o sentido da ideia.` };
  if (format === 'matching') return { ...base, stem: `Relacione cada conceito à descrição ou etapa correspondente. Ao final, escolha uma das relações e explique como ela ajuda a ${objective}.` };
  if (format === 'crossword') return { ...base, stem: `Resolva as pistas usando o vocabulário essencial para ${objective}. Depois de completar, escolha dois termos e explique a relação entre eles.` };
  if (format === 'peer-instruction') return { ...base, stem: `Responda individualmente à situação proposta e registre uma razão. Compare seu raciocínio com o de um colega, procure uma evidência capaz de decidir entre as explicações e responda novamente: qual posição você sustenta agora e por quê?` };
  if (format === 'student-questions') return { ...base, stem: `Crie uma questão que ajude outra pessoa a demonstrar que consegue ${objective}. Inclua a resposta esperada, um erro plausível e explique o que cada resposta revelaria sobre o raciocínio.` };
  if (format === 'confidence') return { ...base, stem: `Responda à questão e indique seu grau de confiança: baixo, médio ou alto. Em seguida, registre qual evidência sustentou sua escolha e o que faria você reconsiderá-la.` };
  return { ...base, stem: `Duas pessoas precisam decidir como agir em uma situação relacionada ao conteúdo estudado${course}. Uma delas considera que ${misconception}; a outra procura evidências antes de concluir. Qual alternativa apresenta o raciocínio mais consistente com este objetivo: ${objective}?` };
}

function buildQuestionSet(state = {}, requestedCount = 5) {
  const count = Math.min(20, Math.max(1, Number(requestedCount) || 5));
  const objective = sentence(state.objective || 'explicar a ideia central estudada');
  const topicFrame = [state.topic, state.topics].filter(Boolean).join('\n').trim();
  const source = String(state.effectiveSourceMaterial || (state.sourceMode === 'titles' ? topicFrame : state.sourceMaterial) || '').trim();
  const minimum = state.sourceMode === 'titles' ? 12 : 40;
  if (source.length < minimum) throw new Error(state.sourceMode === 'titles' ? 'Informe o tema e ao menos um tópico que as questões deverão abranger.' : 'Informe primeiro o conteúdo-base, texto, caso ou conceitos que devem sustentar as questões.');
  const misconception = misconceptionIdea(state.misconceptions || 'uma interpretação plausível, mas incompleta');
  const lenses = [
    ['Compreensão essencial', `Com base no conteúdo-base, qual ideia é indispensável para ${objective}? Explique com suas palavras e indique o trecho, dado ou princípio que sustenta sua resposta.`],
    ['Aplicação em contexto', `Imagine uma situação nova em que seja necessário ${objective}. Que decisão seria mais defensável? Use uma evidência do conteúdo-base para justificar.`],
    ['Exame de uma concepção', `Uma pessoa afirma que ${misconception}. Em que ponto esse raciocínio se sustenta ou falha? Responda usando uma evidência do conteúdo-base.`],
    ['Comparação de explicações', `Compare duas explicações possíveis para o problema estudado. Qual delas permite ${objective} com mais consistência? Explicite o critério usado.`],
    ['Transferência', `Em um contexto diferente do exemplo estudado, como você usaria o que aprendeu para ${objective}? Mostre o caminho do raciocínio.`],
    ['Limites da conclusão', 'Que conclusão o conteúdo-base permite sustentar e qual conclusão ainda não permite? Justifique os dois limites.'],
    ['Relação entre ideias', `Escolha duas ideias do conteúdo-base e explique como a relação entre elas ajuda a ${objective}.`],
    ['Tomada de posição', 'Que posição você defenderia diante do problema apresentado no conteúdo-base? Apresente uma razão, uma evidência e uma possível objeção.']
  ];
  const choiceFormat = ['retrieval', 'multiple-choice', 'two-tier', 'confidence', 'peer-instruction'].includes(state.selectedFormat);
  return Array.from({ length: count }, (_, index) => {
    const [label, stem] = lenses[index % lenses.length];
    return { id: `item-${Date.now()}-${index + 1}`, title: `${index + 1}. ${label}`, stem, alternatives: choiceFormat ? Array.from({ length: 3 }, () => ({ text: '', correct: false, misconception: '', feedback: '' })) : [], wrongFeedback: `Sua resposta ainda não torna visível a evidência necessária para ${objective}. Volte ao conteúdo-base, localize o ponto que sustenta sua conclusão e tente novamente explicando a relação.`, correctFeedback: `Sua resposta mobiliza uma evidência pertinente para ${objective}. Agora verifique se o mesmo raciocínio se mantém em outra situação.`, formatDetails: {}, sourceAnchor: source.slice(0, 240) };
  });
}

function educationalTextFromJson(value) {
  const lines = [];
  const seen = new Set();
  const blocked = /token|secret|password|credential|authorization|api.?key|base64|image|thumbnail|avatar|url|href/i;
  function visit(node, key = '', depth = 0) {
    if (depth > 12 || blocked.test(key)) return;
    if (typeof node === 'string') {
      const text = node.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
      if (text.length >= 3 && text.length <= 12000 && !/^https?:\/\//i.test(text) && !seen.has(text)) { seen.add(text); lines.push(key ? `${key}: ${text}` : text); }
      return;
    }
    if (Array.isArray(node)) return node.forEach((item) => visit(item, key, depth + 1));
    if (node && typeof node === 'object') Object.entries(node).forEach(([childKey, child]) => visit(child, childKey, depth + 1));
  }
  visit(value);
  return lines.join('\n');
}

const editorModels = {
  retrieval: ['Recuperação sem consulta', 'Prepare perguntas curtas que façam o estudante buscar a informação na memória. Evite velocidade como critério.', [['retrievalEvidence', 'Evidência que a resposta deve tornar visível', 'Que ideia, relação ou informação precisa ser recuperada?'], ['retrievalRetry', 'Como acontecerá a nova tentativa?', 'Descreva o intervalo, o feedback e o que muda na tentativa seguinte.']]],
  'multiple-choice': ['Distratores com sentido', 'Cada alternativa incorreta deve representar um raciocínio plausível, não uma armadilha.', [['expectedEvidence', 'Por que a resposta correta é defensável?', 'Registre a evidência ou o princípio que sustenta o gabarito.']]],
  'two-tier': ['Dois níveis de raciocínio', 'O primeiro nível registra a resposta; o segundo pergunta qual razão a sustenta.', [['levelTwoPrompt', 'Pergunta do segundo nível', 'Qual razão explica melhor sua resposta?'], ['levelTwoCorrectReason', 'Razão esperada', 'Explique o vínculo entre a evidência e a resposta.'], ['levelTwoDistractorReason', 'Razão alternativa plausível', 'Registre uma justificativa que revele uma concepção comum.'], ['levelTwoFeedbackCorrect', 'Feedback para resposta e razão consistentes', 'Reconheça a relação demonstrada e proponha uma transferência.'], ['levelTwoFeedbackMisconception', 'Feedback para razão baseada na concepção comum', 'Nomeie o raciocínio revelado e indique o que comparar antes da nova tentativa.']]],
  'true-false': ['Julgamento com justificativa', 'Sem justificativa, o estudante tem 50% de chance de acertar ao acaso. A evidência está na razão apresentada.', [['statement', 'Afirmação que será examinada', 'Escreva uma afirmação que revele uma concepção relevante, sem usar pegadinha.'], ['expectedJudgment', 'Julgamento esperado', 'A afirmação se sustenta? Em quais condições?'], ['requiredJustification', 'Evidência exigida na justificativa', 'O que precisa aparecer para demonstrar compreensão?'], ['trueFeedback', 'Feedback para quem marcar Verdadeiro', 'Explique o que essa escolha revela e indique o próximo passo.'], ['falseFeedback', 'Feedback para quem marcar Falso', 'Explique o que essa escolha revela e indique o próximo passo.']]],
  'fill-blanks': ['Uma ideia por lacuna', 'Use lacunas apenas para termos ou relações essenciais e aceite variantes que preservem o significado.', [['sentenceWithBlank', 'Frase com a lacuna', 'Use ______ para marcar uma única ideia ausente.'], ['acceptedAnswers', 'Respostas e sinônimos aceitos', 'Liste as variantes equivalentes que não devem ser marcadas como erro.'], ['blankContext', 'Contexto que evita ambiguidade', 'Que informação permite inferir a resposta sem adivinhação?']]],
  matching: ['Relações homogêneas', 'Mantenha os elementos do mesmo tipo e ofereça mais opções que pares para reduzir o acerto por eliminação.', [['matchingPairs', 'Pares ou sequência esperada', 'Ex.: conceito → definição; etapa 1 → ação correspondente.'], ['matchingDistractors', 'Opções adicionais plausíveis', 'Inclua opções do mesmo domínio que exijam compreensão da relação.'], ['matchingExplanation', 'Relação que será explicada', 'Qual associação o estudante deverá justificar depois de organizar os pares?']]],
  crossword: ['Vocabulário para recuperar', 'Use apenas como revisão de baixo risco. As pistas devem exigir significado, não detalhes triviais.', [['crosswordTerms', 'Termos e respostas', 'Liste um termo por linha.'], ['crosswordClues', 'Pistas conceituais', 'Escreva pistas que recuperem o significado de cada termo.'], ['crosswordConnection', 'Conexão posterior', 'Que dois termos o estudante deverá relacionar após completar a cruzadinha?']]],
  'short-answer': ['Correção previsível', 'Antecipe respostas equivalentes sem transformar variações de escrita em erro conceitual.', [['acceptedAnswers', 'Respostas aceitas ou variantes', 'Separe variantes equivalentes e indique unidades, quando houver.'], ['answerTolerance', 'Tolerância de correção', 'Explique o que pode variar sem alterar o sentido da resposta.']]],
  case: ['Decisão situada', 'Ofereça informação suficiente para decidir e critérios que permitam comparar caminhos.', [['caseContext', 'Contexto e dados do caso', 'Quais fatos o estudante precisa considerar?'], ['decisionCriteria', 'Critérios para a decisão', 'Que critérios tornam uma recomendação defensável?'], ['caseConsequences', 'Consequências a antecipar', 'Que efeitos ou riscos devem aparecer no raciocínio?']]],
  discursive: ['Rubrica antes da resposta', 'Torne públicos poucos critérios observáveis e mostre como será reconhecida uma resposta consistente.', [['rubricCriteria', 'Critérios da rubrica', 'Ex.: tese clara; uso de evidência; relação entre ideias; consideração de objeção.'], ['rubricImprovement', 'Orientação de melhoria por critério', 'Para cada critério, indique o que observar e uma ação concreta para melhorar.'], ['expectedEvidence', 'Evidências esperadas', 'O que precisa aparecer para demonstrar o objetivo?'], ['responseExample', 'Exemplo comentado ou início possível', 'Mostre a estrutura sem entregar a resposta completa.']]],
  forum: ['Diálogo socrático', 'A participação deve examinar razões, pressupostos e consequências — não apenas registrar opiniões.', [['forumRoles', 'Papéis no diálogo', 'Ex.: quem propõe; quem pergunta; quem procura contraexemplo; quem sintetiza.'], ['forumReplyRule', 'Regra para as réplicas', 'Cada réplica deve citar uma ideia do colega e formular uma pergunta genuína.'], ['forumMediation', 'Intervenção docente', 'Quando e como o professor ajudará o grupo a aprofundar o raciocínio?']]],
  peer: ['Julgamento com critérios', 'Antes de avaliar o colega, o estudante precisa compreender os critérios e praticar com um exemplo.', [['peerCriteria', 'Critérios compartilhados', 'Quais aspectos serão observados e como?'], ['peerCriterionFeedback', 'Orientação de melhoria por critério', 'Que pergunta ou ação ajudará o colega a avançar em cada critério?'], ['peerProtocol', 'Protocolo de devolutiva', 'Ex.: evidência observada; pergunta; sugestão específica.'], ['peerExample', 'Exemplo para calibrar', 'Que produção-modelo ajudará a turma a interpretar os critérios?']]],
  'peer-instruction': ['Pensar, dialogar e responder novamente', 'A mudança de resposta só tem valor quando o estudante explicita a razão. Não transforme a rodada em competição por velocidade.', [['peerFirstVote', 'Pergunta conceitual da primeira resposta', 'Que situação admite alternativas plausíveis e exige raciocínio?'], ['peerDialoguePrompt', 'Orientação para o diálogo', 'Que evidência os pares devem comparar, sem apenas revelar a letra escolhida?'], ['peerSecondVote', 'Pergunta para a nova resposta', 'Peça a nova escolha e o que mudou ou se fortaleceu no raciocínio.'], ['peerTeacherDecision', 'Decisão após a segunda resposta', 'Que padrão levará a explicar, exemplificar ou avançar?']]],
  'student-questions': ['Aprender criando perguntas', 'Avalie a qualidade da pergunta e a justificativa, não apenas se o estudante imitou um formato.', [['studentQuestionCriteria', 'Critérios da boa questão', 'Alinhamento ao objetivo, clareza, resposta defensável e erro plausível.'], ['studentQuestionAnswer', 'Resposta esperada e justificativa', 'O que sustentaria a resposta e por que ela demonstra o objetivo?'], ['studentQuestionDistractor', 'Erro plausível', 'Que alternativa ou resposta incompleta revelaria uma concepção relevante?'], ['studentQuestionReview', 'Revisão entre pares ou docente', 'Como a questão será testada e melhorada antes de entrar no banco?']]],
  confidence: ['Acerto e certeza não são a mesma coisa', 'Peça a confiança depois da resposta e use-a para localizar erros convictos e acertos frágeis, sem premiar autoconfiança.', [['confidenceScale', 'Escala de confiança', 'Ex.: baixa — estou em dúvida; média — tenho uma razão; alta — consigo defender com evidências.'], ['confidenceEvidence', 'Justificativa da confiança', 'Que evidência ou ponto de dúvida o estudante deverá registrar?'], ['confidenceFeedback', 'Feedback por combinação', 'Planeje retornos distintos para acerto seguro, acerto incerto, erro incerto e erro convicto.']]],
  reflection: ['Reflexão que orienta o próximo passo', 'Peça uma síntese e uma dúvida concreta; ambas devem servir à retomada do ensino.', [['reflectionLearning', 'Ideia mais importante', 'Com suas palavras, qual ideia mudou ou ficou mais clara?'], ['reflectionQuestion', 'Ponto ainda incerto', 'Que pergunta continua aberta e por que ela importa?']]],
  portfolio: ['Progresso ao longo do tempo', 'Defina quais evidências serão reunidas, com que frequência e como o estudante examinará a própria mudança.', [['portfolioEvidence', 'Evidências do percurso', 'Que produções, versões ou registros serão reunidos?'], ['portfolioFrequency', 'Frequência dos registros', 'Quando o estudante fará cada entrada?'], ['portfolioReflection', 'Pergunta de autorreflexão', 'O que mudou entre as versões e qual será o próximo passo?']]]
};

function getFormatEditorModel(formatId = 'multiple-choice') {
  const [title, guidance, fields] = editorModels[formatId] || editorModels['multiple-choice'];
  return { title, guidance, fields: fields.map(([name, label, placeholder]) => ({ name, label, placeholder })) };
}

function getDestinationGuidance(tool = '', moment = 'Assíncrono') {
  if (tool === 'Interlúdio (H5P)') return { name: 'Interlúdio', url: 'https://github.com/rgbittencourt/interludio', action: 'Conhecer e baixar o Interlúdio', note: 'Monte e teste a atividade H5P no navegador; depois exporte o pacote para o Moodle. O conteúdo permanece no seu dispositivo até a exportação.' };
  if (tool === 'Uhuu!') return { name: 'Uhuu!', url: 'https://github.com/rgbittencourt/TEDhoot', action: 'Abrir o projeto Uhuu!', note: moment === 'Síncrono' ? 'Use para uma rodada síncrona de baixo risco. Não premie velocidade e reserve tempo suficiente para pensar.' : 'O Uhuu! funciona melhor em encontro síncrono. Se mantiver o momento assíncrono, prefira Interlúdio ou Questionário do Moodle.' };
  if (tool === 'Rubricas INOVALAB') return { name: 'Rubricas INOVALAB', url: 'https://rubricas-inovalab.pages.dev/', action: 'Construir a rubrica no aplicativo', note: 'Leve os critérios projetados aqui para criar e revisar a rubrica completa. O ClassElenchos preserva o vínculo com o objetivo; o aplicativo Rubricas detalha níveis e descritores.' };
  return null;
}

const timeModels = {
  retrieval: { fields: [['items', 'Número de questões', 10], ['minutesPerItem', 'Minutos por questão', 1]], calculate: ({ items, minutesPerItem }) => { const duration = items * minutesPerItem / 60; return [duration, duration]; }, note: 'Na planilha adaptada, o tempo do teste compõe tanto EIA quanto ELA.' },
  'multiple-choice': { fields: [['items', 'Número de questões', 10], ['minutesPerItem', 'Minutos por questão', 2]], calculate: ({ items, minutesPerItem }) => { const duration = items * minutesPerItem / 60; return [duration, duration]; }, note: 'Inclui realização orientada e tempo equivalente de aprendizagem.' },
  'two-tier': { fields: [['items', 'Número de questões', 6], ['minutesPerItem', 'Minutos por questão', 4]], calculate: ({ items, minutesPerItem }) => { const duration = items * minutesPerItem / 60; return [duration, duration]; }, note: 'A justificativa exige mais tempo por item que uma questão objetiva simples.' },
  'true-false': { fields: [['items', 'Número de afirmações', 6], ['minutesPerItem', 'Minutos por justificativa', 3]], calculate: ({ items, minutesPerItem }) => { const duration = items * minutesPerItem / 60; return [duration, duration]; }, note: 'Inclui o julgamento e a justificativa; não use verdadeiro ou falso sem explicação.' },
  'fill-blanks': { fields: [['items', 'Número de lacunas', 8], ['minutesPerItem', 'Minutos por lacuna', 1]], calculate: ({ items, minutesPerItem }) => { const duration = items * minutesPerItem / 60; return [duration, duration]; }, note: 'Uma lacuna deve representar uma única ideia essencial.' },
  matching: { fields: [['items', 'Número de relações', 8], ['minutesPerItem', 'Minutos por relação', 1]], calculate: ({ items, minutesPerItem }) => { const duration = items * minutesPerItem / 60; return [duration, duration]; }, note: 'A estimativa inclui organizar os pares ou ordenar as etapas.' },
  crossword: { fields: [['items', 'Número de termos', 10], ['minutesPerItem', 'Minutos por termo', 1]], calculate: ({ items, minutesPerItem }) => { const duration = items * minutesPerItem / 60; return [duration, duration]; }, note: 'Use para revisão de vocabulário, sem certificação de competências complexas.' },
  'short-answer': { fields: [['items', 'Número de respostas', 6], ['minutesPerItem', 'Minutos por resposta', 5]], calculate: ({ items, minutesPerItem }) => { const duration = items * minutesPerItem / 60; return [duration, duration]; }, note: 'A estimativa usa o tempo efetivo previsto para produzir cada resposta.' },
  forum: { fields: [['discussions', 'Discussões', 1], ['repliesRequired', 'Os estudantes responderão aos colegas?', 1, [[1, 'Sim'], [0, 'Não']]]], calculate: ({ discussions, repliesRequired }) => [discussions * (repliesRequired > 0 ? 1 : .5), discussions], note: 'Sem respostas: 0,5 h EIA + 1 h ELA. Com respostas: 1 h EIA + 1 h ELA.' },
  case: { fields: [['cases', 'Casos analisados', 1], ['pages', 'Páginas de análise por caso', 1]], calculate: ({ cases, pages }) => [cases, cases * pages * 2], note: 'EIA: 1 h por caso. ELA: 2 h por página de análise.' },
  discursive: { fields: [['papers', 'Produções', 1], ['pages', 'Páginas por produção', 2]], calculate: ({ papers, pages }) => [papers, papers * pages * 2], note: 'EIA: 1 h por produção. ELA: 2 h por página de escrita formal.' },
  peer: { fields: [['reviews', 'Revisões realizadas', 2], ['pages', 'Páginas por revisão', 1]], calculate: ({ reviews, pages }) => [reviews * pages, reviews * .5], note: 'EIA: até 1 h por página. ELA: 30 min por revisão.' },
  'peer-instruction': { fields: [['rounds', 'Rodadas de pergunta e diálogo', 3], ['minutesPerRound', 'Minutos por rodada', 8]], calculate: ({ rounds, minutesPerRound }) => [rounds * minutesPerRound / 60, rounds * minutesPerRound / 60], note: 'Inclui resposta individual, diálogo entre pares e nova resposta em cada rodada.' },
  'student-questions': { fields: [['questions', 'Questões criadas', 2], ['minutesPerQuestion', 'Minutos por questão', 20]], calculate: ({ questions, minutesPerQuestion }) => [questions * minutesPerQuestion / 60, questions * minutesPerQuestion / 60], note: 'Inclui criação, justificativa do gabarito e revisão da qualidade do item.' },
  confidence: { fields: [['items', 'Questões com confiança', 8], ['minutesPerItem', 'Minutos por questão', 3]], calculate: ({ items, minutesPerItem }) => { const duration = items * minutesPerItem / 60; return [duration, duration]; }, note: 'Inclui resposta, grau de confiança e breve justificativa.' },
  reflection: { fields: [['entries', 'Registros reflexivos', 1], ['pages', 'Páginas por registro', 1], ['peerReading', 'Haverá leitura dos registros dos colegas?', 0, [[1, 'Sim'], [0, 'Não']]]], calculate: ({ entries, pages, peerReading }) => [entries * (peerReading > 0 ? 1 : .5), entries * pages * .5], note: 'EIA: 0,5 h em privado ou 1 h com leitura dos colegas. ELA: 0,5 h por página.' },
  portfolio: { fields: [['posts', 'Entradas no portfólio', 4], ['pages', 'Páginas por entrada', 1]], calculate: ({ posts, pages }) => [posts * pages * .5, posts * .5], note: 'EIA: 0,5 h por página. ELA: 0,5 h por entrada.' }
};

const roundHours = (value) => Math.round(Math.max(0, value) * 60) / 60;
function estimateActivityTime(formatId = 'multiple-choice', inputs = {}) {
  const model = timeModels[formatId] || timeModels['multiple-choice'];
  const normalized = Object.fromEntries(model.fields.map(([name, , fallback]) => [name, Number.isFinite(Number(inputs[name])) && Number(inputs[name]) >= 0 ? Number(inputs[name]) : fallback]));
  const [eia, ela] = model.calculate(normalized).map(roundHours);
  return { fields: model.fields.map(([name, label, defaultValue, options]) => ({ name, label, defaultValue, options })), values: normalized, eia, ela, total: roundHours(eia + ela), note: model.note, source: 'Planilha brasileira adaptada por Rogério Bittencourt, com fundamento no HIA Estimator da Penn State' };
}

const component = (group, label, fields, calculate, note) => ({ group, label, fields: fields.map(([name, fieldLabel, defaultValue, options]) => ({ name, label: fieldLabel, defaultValue, options })), calculate, note });
const timeComponentCatalog = {
  discussion: component('Escrita', 'Discussão ou fórum guiado', [['count', 'Discussões', 1], ['replies', 'Os estudantes responderão aos colegas?', 1, [[1, 'Sim'], [0, 'Não']]]], ({ count, replies }) => [count * (replies ? 1 : .5), count], 'Com respostas: 1 h EIA + 1 h ELA por discussão.'),
  reflectionArticle: component('Escrita', 'Reflexão de artigo', [['count', 'Artigos', 1], ['pages', 'Páginas', 1], ['peerReading', 'Haverá leitura dos textos dos colegas?', 0, [[1, 'Sim'], [0, 'Não']]]], ({ count, pages, peerReading }) => [count * (peerReading ? 1 : .5), .5 * pages * count], 'Reflexão privada ou com leitura de colegas.'),
  researchPaper: component('Escrita', 'Artigo de pesquisa', [['count', 'Produções', 1], ['pages', 'Páginas', 3]], ({ count, pages }) => [count, 2 * pages * count], '1 h EIA por produção e 2 h ELA por página.'),
  peerReview: component('Escrita', 'Revisão por pares', [['count', 'Revisões', 1], ['pages', 'Páginas por revisão', 1]], ({ count, pages }) => [pages * count, .5 * count], 'Até 1 h EIA por página e 0,5 h ELA por revisão.'),
  blog: component('Escrita', 'Entrada de blog', [['count', 'Posts', 1], ['pages', 'Páginas por post', 1]], ({ count, pages }) => [.5 * pages * count, .5 * count], '0,5 h por página e 0,5 h por post.'),
  journal: component('Escrita', 'Diário de aprendizagem', [['count', 'Inserções', 1], ['pages', 'Páginas', 1]], ({ count, pages }) => [.5 * pages * count, .5 * count], '0,5 h por página e 0,5 h por inserção.'),
  caseAnalysis: component('Escrita', 'Análise ou estudo de caso', [['count', 'Casos', 1], ['pages', 'Páginas por análise', 1]], ({ count, pages }) => [count, 2 * pages * count], '1 h EIA por caso e 2 h ELA por página.'),
  popularReading: component('Lendo e assistindo', 'Leitura indicada', [['words', 'Número de palavras (se souber)', 0], ['pages', 'Número de páginas (se souber)', 1]], ({ words, pages }) => [0, (words > 0 && pages > 0 ? words / 273 + pages * 1.5 : words > 0 ? words / 273 : pages * 1.3) / 60], 'A planilha brasileira usa 273 palavras por minuto e acréscimo de 1,5 min por página quando os dois dados são informados; usando apenas páginas, 1,3 min por página.'),
  academicReading: component('Lendo e assistindo', 'Leitura acadêmica', [['words', 'Número de palavras (se souber)', 0], ['pages', 'Número de páginas (se souber)', 1]], ({ words, pages }) => [0, (words / 173 + pages * 2.4) / 60], 'A planilha brasileira usa 173 palavras por minuto e 2,4 min por página acadêmica informada.'),
  problemSolving: component('Leitura e assistir', 'Resolução de problemas', [['count', 'Cenários', 1], ['pages', 'Páginas por cenário', 1]], ({ count, pages }) => [count, 2 * pages * count], '1 h EIA por cenário e 2 h ELA por página.'),
  lectureNotes: component('Leitura e assistir', 'Aula com anotações', [['count', 'Aulas', 1], ['minutes', 'Minutos por aula', 50], ['notePages', 'Páginas de notas', 1]], ({ count, minutes, notePages }) => [count * minutes / 60, .5 * notePages * count], 'Tempo real da aula mais 0,5 h por página de notas.'),
  instructionalContent: component('Leitura e assistir', 'Conteúdo didático ou slides', [['count', 'Postagens', 1]], ({ count }) => [count, 0], '1 h EIA por postagem de conteúdo mediado.'),
  videoLesson: component('Leitura e assistir', 'Videoaula', [['minutes', 'Tempo total em minutos', 20]], ({ minutes }) => [minutes / 60, 0], 'O tempo real do vídeo entra como EIA.'),
  synchronous: component('Comunicação', 'Comunicação síncrona', [['count', 'Encontros', 1], ['hours', 'Horas por encontro', 1]], ({ count, hours }) => [count * hours, count * hours], 'A duração entra igualmente em EIA e ELA.'),
  groupProject: component('Projetos', 'Projeto em grupo', [['count', 'Projetos', 1], ['weeks', 'Semanas', 1], ['size', 'Porte do projeto', 1, [[1, 'Pequeno'], [2, 'Médio'], [3, 'Grande']]]], ({ count, weeks, size }) => [count * weeks * ({ 1: 1, 2: 2, 3: 3 }[size] || 1), count * weeks * ({ 1: 1, 2: 5, 3: 10 }[size] || 1)], 'O porte ajusta a carga estimada sem exigir que o professor memorize os coeficientes.'),
  mediaVideo: component('Projetos', 'Projeto de mídia: vídeo', [['count', 'Vídeos', 1], ['minutes', 'Minutos produzidos', 3]], ({ count, minutes }) => [count, .6 * minutes * count], '1 h EIA por vídeo e 0,6 h ELA por minuto produzido.'),
  mediaPodcast: component('Projetos', 'Projeto de mídia: podcast', [['count', 'Podcasts', 1], ['minutes', 'Minutos produzidos', 10]], ({ count, minutes }) => [count, .3 * minutes * count], '1 h EIA por podcast e 0,3 h ELA por minuto produzido.'),
  mediaAlbum: component('Projetos', 'Álbum de mídia', [['uploads', 'Uploads', 1], ['replies', 'Respostas', 1]], ({ uploads, replies }) => [.5 * uploads, uploads + .5 * replies], 'Pesquisa, publicação e respostas a conteúdos.'),
  visit: component('Projetos', 'Visita ou excursão', [['count', 'Visitas', 1], ['hours', 'Horas por visita', 1]], ({ count, hours }) => [count * hours, count * hours], 'A duração entra igualmente em EIA e ELA.'),
  laboratory: component('Projetos', 'Laboratório e relatório', [['count', 'Laboratórios', 1], ['hours', 'Horas por laboratório', 1], ['report', 'Será solicitado relatório?', 1, [[1, 'Sim'], [0, 'Não']]]], ({ count, hours, report }) => [0, count * hours + (report ? .5 * count : 0)], 'Duração do laboratório mais 0,5 h por relatório.'),
  guidedProject: component('Projetos', 'Aprendizagem guiada ou serviço', [['count', 'Projetos', 1], ['weeks', 'Semanas', 1], ['size', 'Porte do projeto', 1, [[1, 'Pequeno'], [2, 'Médio'], [3, 'Grande']]]], ({ count, weeks, size }) => [count * weeks * ({ 1: 1, 2: 2, 3: 3 }[size] || 1), count * weeks * ({ 1: 1, 2: 5, 3: 10 }[size] || 1)], 'O porte ajusta a carga estimada sem exigir que o professor memorize os coeficientes.'),
  primarySources: component('Projetos', 'Investigação de fontes primárias', [['count', 'Investigações', 1], ['pages', 'Páginas', 1]], ({ count, pages }) => [count, 2 * pages * count], '1 h EIA por investigação e 2 h ELA por página.'),
  quiz: component('Avaliação', 'Quiz ou teste on-line', [['count', 'Testes', 1], ['minutes', 'Minutos por teste', 20]], ({ count, minutes }) => [count * minutes / 60, count * minutes / 60], 'O tempo do teste entra igualmente em EIA e ELA.'),
  onlineAssessment: component('Avaliação', 'Avaliação on-line', [['count', 'Avaliações', 1], ['minutes', 'Minutos por avaliação', 60]], ({ count, minutes }) => [count * minutes / 60, count * minutes / 60], 'A duração entra igualmente em EIA e ELA.'),
  custom: component('Outros', 'Atividade personalizada', [['eia', 'EIA informada', 0], ['ela', 'ELA informada', 0]], ({ eia, ela }) => [eia, ela], 'Use quando a atividade não se encaixa nas categorias anteriores.')
};

function estimateTimeComponent(componentId, inputs = {}) {
  const model = timeComponentCatalog[componentId] || timeComponentCatalog.custom;
  const values = Object.fromEntries(model.fields.map((field) => [field.name, Number.isFinite(Number(inputs[field.name])) && Number(inputs[field.name]) >= 0 ? Number(inputs[field.name]) : field.defaultValue]));
  const [eia, ela] = model.calculate(values).map(roundHours);
  return { id: componentId, group: model.group, label: model.label, fields: model.fields, values, eia, ela, total: roundHours(eia + ela), note: model.note };
}

function parseAvailableMinutes(text = '') {
  const normalized = String(text).toLocaleLowerCase('pt-BR').replace(',', '.');
  const hours = Number(normalized.match(/(\d+(?:\.\d+)?)\s*h/)?.[1] || 0);
  const compactMinutes = normalized.match(/\d+(?:\.\d+)?\s*h\s*(\d{1,2})/)?.[1];
  const minutes = Number(compactMinutes || normalized.match(/(\d+)\s*min/)?.[1] || 0);
  if (!hours && !minutes) return null;
  return Math.round(hours * 60 + minutes);
}

function assessTimeFit(durationText = '', totalHours = 0) {
  const availableMinutes = parseAvailableMinutes(durationText);
  const estimatedMinutes = Math.round(Math.max(0, totalHours) * 60);
  if (availableMinutes === null) return { status: 'unknown', availableMinutes: null, estimatedMinutes, differenceMinutes: null, message: 'Informe o tempo disponível com horas ou minutos para comparar a carga planejada.' };
  const differenceMinutes = estimatedMinutes - availableMinutes;
  if (differenceMinutes > 0) return { status: 'over', availableMinutes, estimatedMinutes, differenceMinutes, message: `A atividade ultrapassa o tempo disponível em cerca de ${differenceMinutes} minutos. Reduza a carga ou distribua-a em mais de um momento.` };
  return { status: 'within', availableMinutes, estimatedMinutes, differenceMinutes, message: `A estimativa cabe no tempo informado, com margem aproximada de ${Math.abs(differenceMinutes)} minutos.` };
}

function buildStudentInstructions(state) {
  const title = state.activityTitle || `Atividade de ${state.course || 'aprendizagem'}`;
  const objective = sentence(state.objective || 'mostrar o que você compreendeu');
  const format = formatCatalog.find((item) => item.id === state.selectedFormat);
  const barriers = state.barriers || [];
  const fields = [
    ['Para que serve', state.studentPurpose || `Nesta atividade, você vai ${objective}. O que você produzir ajudará a identificar o que já está consistente e qual deve ser o próximo passo da aprendizagem.`],
    ['O que fazer', state.studentTask || `1. Leia a situação inteira antes de responder.\n2. Produza sua resposta${format ? ` no formato “${format.title}”` : ''} e mostre o raciocínio usado.\n3. Antes de enviar, releia os critérios e revise o que puder ficar mais claro.`],
    ['Como fazer', state.studentHow || 'Use palavras próprias e apoie sua resposta em conceitos, dados ou exemplos pertinentes. Não basta apresentar a conclusão: mostre o caminho que levou você até ela.'],
    ['Quando e quanto', state.studentWhen || `Reserve cerca de ${state.estimatedTimeLabel || state.duration || '30 minutos'}. O prazo será informado no ambiente da atividade; se precisar de apoio ou adaptação, procure o professor antes do encerramento.`],
    ['Como será avaliado', state.studentCriteria || (state.graded ? 'A atividade vale nota. A avaliação observará o alinhamento ao objetivo, o uso de evidências, a clareza do raciocínio e a revisão da resposta.' : 'A atividade não vale nota. Ela será usada para orientar o feedback e a retomada do conteúdo; errar faz parte do diagnóstico e você poderá rever sua resposta.')],
    ['Exemplo', state.studentExample || 'Uma boa resposta não apenas afirma uma conclusão. Ela apresenta a ideia central, mostra uma evidência concreta e explica por que essa evidência sustenta a conclusão.'],
    ['Retorno', state.studentFeedback || 'O retorno indicará o que sua resposta já demonstra, o ponto que precisa de atenção e uma ação concreta para avançar. Quando houver nova tentativa, use esse retorno para revisar o raciocínio.'],
    ['Dúvidas e acessibilidade', state.studentAccess || `Se a proposta não estiver clara, pergunte no canal de dúvidas.${barriers.length ? ` Estão previstas as seguintes condições de acesso: ${barriers.join(', ')}.` : ' Se precisar de mais tempo, apoio de leitura ou outro modo de resposta, converse com o professor.'}`]
  ];
  return { title, fields: fields.map(([label, text]) => [label, humanizeText(text)]), source: evidenceBase.transparency };
}

function buildUsePlan(state = {}) {
  const misconception = misconceptionIdea(state.misconceptions || 'um raciocínio ainda incompleto');
  const evidence = processCatalog[state.bloom]?.evidence || 'demonstrar o objetivo de aprendizagem';
  const purpose = state.purpose || 'Formativa';
  const plans = {
    Diagnóstica: {
      decision: `Agrupe as respostas pelo raciocínio que revelam, especialmente quando aparecer a ideia de que ${misconception}. Não transforme o diagnóstico em nota.`,
      action: 'Retome a concepção mais frequente com um novo exemplo, peça que a turma compare explicações e recolha outra resposta curta para verificar a mudança.',
      returnMoment: 'Faça a retomada antes de avançar para o próximo conteúdo e repita uma pergunta equivalente ao final desse encontro.'
    },
    Formativa: {
      decision: 'Considere que a aprendizagem precisa de retomada quando a resposta não apresenta a evidência esperada ou quando o mesmo erro aparece em parte relevante da turma.',
      action: 'Dê feedback sobre o processo, ofereça uma nova tentativa e ajuste a explicação, o exemplo ou a atividade de acordo com o erro observado.',
      returnMoment: 'Retome no encontro seguinte e proponha uma nova recuperação alguns dias depois, sem repetir literalmente a mesma questão.'
    },
    Somativa: {
      decision: 'Separe o resultado usado para certificação da análise pedagógica: observe padrões por objetivo e por alternativa, não apenas a nota total.',
      action: 'Planeje recuperação para o objetivo com menor domínio, revise itens que produziram respostas inesperadas e ofereça uma atividade formativa antes da próxima certificação.',
      returnMoment: 'Comunique o retorno após a correção e programe a recuperação antes da próxima avaliação que dependa deste objetivo.'
    }
  };
  const plan = plans[purpose] || plans.Formativa;
  return {
    evidence: `Procure uma resposta que permita ao estudante ${evidence}. Registre também qual alternativa, justificativa ou trecho revelou o raciocínio usado.`,
    ...plan,
    source: 'Black e Wiliam (1998); Dunlosky et al. (2013); Hattie e Timperley (2007)'
  };
}

function buildInterpretationGuide(state = {}) {
  const formatId = state.selectedFormat || 'multiple-choice';
  const objective = sentence(state.objective || 'demonstrar o objetivo de aprendizagem');
  const common = { purpose: `Este exercício foi planejado para observar se o estudante consegue ${objective}.`, limit: 'Um resultado isolado não comprova aprendizagem, esforço, atenção ou capacidade. Considere o contexto, as oportunidades de aprender e outras evidências.' };
  const guides = {
    retrieval: { reveals: 'Mostra quais ideias o estudante consegue recuperar sem consultar e quais ainda dependem de apoio.', evidence: 'Observe acertos em perguntas equivalentes e se a recuperação melhora depois de intervalos, não a velocidade.', analysis: ['Agrupe erros pelo conceito que não foi recuperado.', 'Compare tentativas espaçadas, sem repetir literalmente a pergunta.', 'Retome a ideia antes de aumentar a dificuldade.'] },
    'multiple-choice': { reveals: 'Mostra qual raciocínio parece mais plausível ao estudante entre alternativas previamente planejadas.', evidence: 'A alternativa correta indica reconhecimento da melhor explicação; cada distrator deve representar uma concepção ou erro específico.', analysis: ['Calcule a frequência de escolha de cada alternativa.', 'Relacione o distrator mais frequente à concepção registrada.', 'Confira se algum distrator nunca é escolhido ou se o gabarito contém pistas.', 'Peça justificativa ou use outra evidência antes de concluir que houve domínio.'] },
    'two-tier': { reveals: 'Distingue uma resposta correta sustentada por boa razão de um acerto sem justificativa consistente.', evidence: 'Examine a combinação entre resposta e razão, não apenas o primeiro nível.', analysis: ['Não trate todo acerto como compreensão consolidada.', 'Agrupe as justificativas pela concepção que revelam.', 'Planeje feedback diferente para cada combinação de resposta e razão.'] },
    'true-false': { reveals: 'Mostra o julgamento do estudante e, principalmente, a razão usada para sustentá-lo.', evidence: 'O verdadeiro ou falso sozinho tem alta chance de acerto casual; a evidência está na justificativa e nas condições reconhecidas.', analysis: ['Separe julgamento e justificativa.', 'Procure generalizações, exceções ignoradas e uso de evidências.', 'Não certifique compreensão apenas pela marcação correta.'] },
    'fill-blanks': { reveals: 'Mostra recuperação de um termo ou relação essencial no contexto oferecido.', evidence: 'Considere sinônimos e variantes que preservem o significado; grafia não deve ser confundida automaticamente com conceito.', analysis: ['Agrupe variantes equivalentes antes de contar erros.', 'Verifique se o contexto admite mais de uma resposta defensável.', 'Use outra questão quando precisar avaliar explicação ou transferência.'] },
    matching: { reveals: 'Mostra se o estudante reconhece relações entre conceitos, descrições ou etapas.', evidence: 'Observe padrões de troca entre pares, não apenas a pontuação total.', analysis: ['Identifique quais relações foram confundidas.', 'Verifique se as opções são homogêneas e plausíveis.', 'Peça explicação de uma relação quando precisar de evidência mais profunda.'] },
    confidence: { reveals: 'Distingue acerto seguro, acerto incerto, erro reconhecido e erro sustentado com alta confiança.', evidence: 'Cruze correção e confiança; confiança não vale ponto e não deve ser tratada como traço pessoal.', analysis: ['Priorize erros com alta confiança para retomada conceitual.', 'Use acertos com baixa confiança para consolidar a justificativa.', 'Compare a calibração ao longo do tempo, sem premiar autoconfiança.'] },
    'peer-instruction': { reveals: 'Mostra o raciocínio inicial, a influência do diálogo com evidências e o que mudou na segunda resposta.', evidence: 'Compare as duas respostas e a justificativa; a mudança de letra, sozinha, não demonstra aprendizagem.', analysis: ['Observe quais razões circularam entre os pares.', 'Diferencie mudança fundamentada de simples concordância.', 'Se a turma continuar dividida, retome o conceito antes de avançar.'] },
    discursive: { reveals: 'Mostra como o estudante organiza ideias, usa evidências e sustenta uma conclusão segundo critérios públicos.', evidence: 'Analise cada critério da rubrica separadamente e registre evidências concretas no texto.', analysis: ['Evite reduzir a análise ao tamanho ou à fluência.', 'Compare padrões por critério, não apenas notas totais.', 'Use dificuldades recorrentes para planejar feedback.'] },
    case: { reveals: 'Mostra se o estudante transfere conceitos para uma situação e justifica uma decisão considerando consequências.', evidence: 'Procure seleção de dados relevantes, aplicação de critérios, justificativa e antecipação de efeitos.', analysis: ['Separe conclusão e qualidade do raciocínio.', 'Aceite caminhos diferentes quando forem defensáveis.', 'Retome o conceito quando a decisão se apoiar em pressupostos frágeis.'] },
    forum: { reveals: 'Mostra como o estudante argumenta, examina pressupostos, responde a objeções e modifica uma posição.', evidence: 'Observe a qualidade das razões, perguntas e réplicas; quantidade de mensagens não equivale a qualidade.', analysis: ['Identifique argumentos que avançaram após o diálogo.', 'Observe perguntas que revelaram pressupostos.', 'Não use frequência de participação isoladamente como medida de aprendizagem.'] },
    peer: { reveals: 'Mostra como o estudante reconhece qualidade em um trabalho e aplica critérios para sugerir melhorias.', evidence: 'Compare o feedback produzido com os critérios e com exemplos de calibração.', analysis: ['Verifique se a devolutiva cita evidências.', 'Diferencie opinião genérica de orientação executável.', 'Use divergências para recalibrar os critérios.'] },
    'student-questions': { reveals: 'Mostra se o estudante compreende o objetivo a ponto de criar pergunta, resposta defensável e erro plausível.', evidence: 'Analise alinhamento, clareza, gabarito, justificativa e qualidade do distrator.', analysis: ['Teste se outra pessoa entende a pergunta.', 'Examine o que o distrator revela.', 'Revise a questão antes de incorporá-la a um banco.'] },
  };
  const fallback = { reveals: 'Mostra uma evidência parcial do objetivo, conforme a produção e os critérios apresentados.', evidence: 'Examine o processo e o produto com critérios explícitos, procurando padrões e não apenas um total.', analysis: ['Agrupe respostas por tipo de raciocínio.', 'Compare o que aparece com a evidência prevista.', 'Use outra evidência antes de decisões de alto impacto.'] };
  const guide = guides[formatId] || fallback;
  const misconceptions = (state.alternatives || []).filter((item) => !item.correct && item.misconception?.trim()).map((item, index) => `${String.fromCharCode(65 + index)}: ${item.misconception.trim()}`);
  return { ...common, ...guide, misconceptions };
}

function reviewHumanization(text = '') {
  const findings = [];
  if (/\bdeverá|proceda|realize a elaboração\b/i.test(text)) findings.push('Troque comandos burocráticos por verbos diretos.');
  if (/\bparabéns\b/i.test(text)) findings.push('Reconheça o que a resposta demonstra, sem elogio genérico.');
  if (/\bfraco|incapaz|inteligente|excelente aluno\b/i.test(text)) findings.push('Comente a tarefa ou o processo, nunca rotule a pessoa.');
  if (text.split(/\s+/).length > 80) findings.push('Divida o texto em passos ou frases menores.');
  return findings;
}

const xmlEscape = (value = '') => String(value).replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[character]);

function buildMoodleXml(state = {}) {
  if (Array.isArray(state.questions) && state.questions.length) {
    const blocks = state.questions.map((question) => buildMoodleXml({ ...state, ...question, activityTitle: question.activityTitle || question.title, questions: [] }).match(/  <question type="(?!category)[\s\S]*?<\/question>/)?.[0]).filter(Boolean);
    return `<?xml version="1.0" encoding="UTF-8"?>\n<quiz>\n  <question type="category">\n    <category><text>$course$/top/ClassElenchos</text></category>\n  </question>\n${blocks.join('\n')}\n</quiz>`;
  }
  const title = state.activityTitle || 'Atividade ClassElenchos';
  const format = formatCatalog.find((item) => item.id === state.selectedFormat);
  const objectiveFormats = ['retrieval', 'multiple-choice', 'two-tier', 'confidence', 'peer-instruction'];
  const alternatives = (state.alternatives || []).filter((alternative) => alternative.text?.trim());
  const isMultipleChoice = objectiveFormats.includes(state.selectedFormat) && alternatives.length >= 2;
  const answers = isMultipleChoice ? alternatives.map((alternative) => {
    const feedback = alternative.feedback || (alternative.correct ? state.correctFeedback : state.wrongFeedback);
    return `    <answer fraction="${alternative.correct ? 100 : 0}" format="html">\n      <text>${xmlEscape(alternative.text)}</text>\n      <feedback format="html"><text>${xmlEscape(feedback || '')}</text></feedback>\n    </answer>`;
  }).join('\n') : '';
  const formatGuidance = format ? `Formato planejado: ${format.title}.` : '';
  const details = state.formatDetails?.[state.selectedFormat] || {};
  let questionType = isMultipleChoice ? 'multichoice' : 'essay';
  let typeBody = isMultipleChoice ? `    <single>true</single>\n    <shuffleanswers>true</shuffleanswers>\n    <answernumbering>abc</answernumbering>\n${answers}` : '    <responseformat>editor</responseformat>\n    <responserequired>1</responserequired>\n    <responsefieldlines>15</responsefieldlines>\n    <attachments>0</attachments>';
  if (state.selectedFormat === 'true-false') {
    questionType = 'truefalse';
    const isTrue = !/falso|não se sustenta/i.test(details.expectedJudgment || '');
    const trueFeedback = details.trueFeedback || (isTrue ? state.correctFeedback : state.wrongFeedback) || '';
    const falseFeedback = details.falseFeedback || (isTrue ? state.wrongFeedback : state.correctFeedback) || '';
    typeBody = `    <answer fraction="${isTrue ? 100 : 0}" format="html"><text>true</text><feedback format="html"><text>${xmlEscape(trueFeedback)}</text></feedback></answer>\n    <answer fraction="${isTrue ? 0 : 100}" format="html"><text>false</text><feedback format="html"><text>${xmlEscape(falseFeedback)}</text></feedback></answer>`;
  }
  if (['fill-blanks', 'short-answer'].includes(state.selectedFormat)) {
    const accepted = String(details.acceptedAnswers || '').split(/[;\n]/).map((answer) => answer.trim()).filter(Boolean);
    if (accepted.length) {
      questionType = 'shortanswer';
      typeBody = `${accepted.map((answer) => `    <answer fraction="100" format="moodle_auto_format"><text>${xmlEscape(answer)}</text><feedback format="html"><text>${xmlEscape(state.correctFeedback || '')}</text></feedback></answer>`).join('\n')}\n    <usecase>0</usecase>`;
    }
  }
  if (state.selectedFormat === 'matching') {
    const pairs = String(details.matchingPairs || '').split('\n').map((line) => line.split(/\s*(?:→|->|=)\s*/)).filter((pair) => pair.length >= 2 && pair[0] && pair[1]);
    if (pairs.length >= 2) {
      questionType = 'matching';
      typeBody = pairs.map(([prompt, answer]) => `    <subquestion format="html"><text>${xmlEscape(prompt)}</text><answer><text>${xmlEscape(answer)}</text></answer></subquestion>`).join('\n');
    }
  }
  return `<?xml version="1.0" encoding="UTF-8"?>
<quiz>
  <question type="category">
    <category><text>$course$/top/ClassElenchos</text></category>
  </question>
  <question type="${questionType}">
    <name><text>${xmlEscape(title)}</text></name>
    <questiontext format="html"><text>${xmlEscape(state.stem || '')}</text></questiontext>
    <generalfeedback format="html"><text>${xmlEscape(`${formatGuidance} ${state.studentFeedback || 'Use o feedback para revisar o raciocínio e planejar o próximo passo.'}`.trim())}</text></generalfeedback>
    <defaultgrade>1.0000000</defaultgrade>
    <penalty>0.3333333</penalty>
    <hidden>0</hidden>
${typeBody}
  </question>
</quiz>`;
}

const giftEscape = (value = '') => String(value).replace(/([~=#{}:])/g, '\\$1').replace(/\n/g, ' ');

function buildMoodleGift(state = {}) {
  if (Array.isArray(state.questions) && state.questions.length) return state.questions.map((question) => buildMoodleGift({ ...state, ...question, activityTitle: question.activityTitle || question.title, questions: [] }).replace(/^\$CATEGORY: ClassElenchos\s*/m, '').trim()).join('\n\n').replace(/^/, '$CATEGORY: ClassElenchos\n\n') + '\n';
  const title = giftEscape(state.activityTitle || 'Atividade ClassElenchos');
  const stem = giftEscape(state.stem || '');
  const alternatives = (state.alternatives || []).filter((alternative) => alternative.text?.trim());
  if (['retrieval', 'multiple-choice', 'two-tier', 'confidence'].includes(state.selectedFormat) && alternatives.length >= 2) {
    const answers = alternatives.map((alternative) => `${alternative.correct ? '=' : '~'}${giftEscape(alternative.text)}#${giftEscape(alternative.feedback || (alternative.correct ? state.correctFeedback : state.wrongFeedback) || '')}`).join(' ');
    return `$CATEGORY: ClassElenchos\n\n::${title}::${stem} { ${answers} }\n`;
  }
  return `$CATEGORY: ClassElenchos\n\n::${title}::${stem} {}\n`;
}

const crcTable = Array.from({ length: 256 }, (_, number) => {
  let value = number;
  for (let bit = 0; bit < 8; bit += 1) value = (value & 1) ? 0xedb88320 ^ (value >>> 1) : value >>> 1;
  return value >>> 0;
});
const crc32 = (bytes) => {
  let crc = 0xffffffff;
  bytes.forEach((byte) => { crc = crcTable[(crc ^ byte) & 0xff] ^ (crc >>> 8); });
  return (crc ^ 0xffffffff) >>> 0;
};
const u16 = (value) => [value & 255, (value >>> 8) & 255];
const u32 = (value) => [value & 255, (value >>> 8) & 255, (value >>> 16) & 255, (value >>> 24) & 255];

function buildZip(files = {}) {
  const encoder = new TextEncoder();
  const local = [];
  const central = [];
  let offset = 0;
  Object.entries(files).forEach(([name, content]) => {
    const filename = encoder.encode(name);
    const data = content instanceof Uint8Array ? content : encoder.encode(String(content));
    const crc = crc32(data);
    const localHeader = Uint8Array.from([...u32(0x04034b50), ...u16(20), ...u16(0x800), ...u16(0), ...u16(0), ...u16(0), ...u32(crc), ...u32(data.length), ...u32(data.length), ...u16(filename.length), ...u16(0), ...filename]);
    local.push(localHeader, data);
    central.push(Uint8Array.from([...u32(0x02014b50), ...u16(20), ...u16(20), ...u16(0x800), ...u16(0), ...u16(0), ...u16(0), ...u32(crc), ...u32(data.length), ...u32(data.length), ...u16(filename.length), ...u16(0), ...u16(0), ...u16(0), ...u16(0), ...u32(0), ...u32(offset), ...filename]));
    offset += localHeader.length + data.length;
  });
  const centralSize = central.reduce((sum, part) => sum + part.length, 0);
  const end = Uint8Array.from([...u32(0x06054b50), ...u16(0), ...u16(0), ...u16(central.length), ...u16(central.length), ...u32(centralSize), ...u32(offset), ...u16(0)]);
  const output = new Uint8Array(offset + centralSize + end.length);
  let cursor = 0;
  [...local, ...central, end].forEach((part) => { output.set(part, cursor); cursor += part.length; });
  return output;
}

function buildH5pPackage(state = {}) {
  const alternatives = (state.alternatives || []).filter((alternative) => alternative.text?.trim());
  const isChoice = ['retrieval', 'multiple-choice', 'two-tier', 'confidence', 'peer-instruction'].includes(state.selectedFormat) && alternatives.length >= 2;
  const content = isChoice ? { question: state.stem || '', answers: alternatives.map((alternative) => ({ text: alternative.text, correct: Boolean(alternative.correct), tipsAndFeedback: { tip: alternative.misconception || '', chosenFeedback: alternative.feedback || '' } })), behaviour: { enableRetry: state.mode !== 'Certificar', enableSolutionsButton: state.mode !== 'Certificar' } } : { taskDescription: state.stem || '', placeholderText: 'Escreva sua resposta mostrando o raciocínio e as evidências utilizadas.', solution: { introduction: state.correctFeedback || 'Compare sua resposta com os critérios apresentados.' } };
  const library = isChoice ? { machineName: 'H5P.MultiChoice', majorVersion: '1', minorVersion: '16' } : { machineName: 'H5P.Essay', majorVersion: '1', minorVersion: '5' };
  const metadata = { title: state.activityTitle || 'Atividade ClassElenchos', language: 'pt-BR', mainLibrary: library.machineName, embedTypes: ['div'], preloadedDependencies: [library] };
  return buildZip({ 'h5p.json': JSON.stringify(metadata, null, 2), 'content/content.json': JSON.stringify(content, null, 2) });
}

function buildScormPackage(state = {}) {
  const title = xmlEscape(state.activityTitle || 'Atividade ClassElenchos');
  const instruction = buildStudentInstructions(state);
  const body = instruction.fields.map(([label, text]) => `<section><h2>${xmlEscape(label)}</h2><p>${xmlEscape(text).replace(/\n/g, '<br>')}</p></section>`).join('');
  const manifest = `<?xml version="1.0" encoding="UTF-8"?><manifest identifier="classelenchos" version="1.2" xmlns="http://www.imsproject.org/xsd/imscp_rootv1p1p2" xmlns:adlcp="http://www.adlnet.org/xsd/adlcp_rootv1p2"><organizations default="ORG"><organization identifier="ORG"><title>${title}</title><item identifier="ITEM" identifierref="RES"><title>${title}</title></item></organization></organizations><resources><resource identifier="RES" type="webcontent" adlcp:scormtype="sco" href="index.html"><file href="index.html"/></resource></resources></manifest>`;
  const html = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${title}</title><style>body{max-width:780px;margin:40px auto;padding:0 20px;font:16px/1.55 system-ui;color:#18324a}h1{font-family:Georgia,serif}section{border-top:1px solid #dce3e8;padding:12px 0}h2{font-size:16px}</style></head><body><h1>${title}</h1><p>${xmlEscape(state.stem || '')}</p>${body}<script>try{var api=window.parent.API;if(api){api.LMSInitialize('');api.LMSSetValue('cmi.core.lesson_status','completed');api.LMSCommit('');}}catch(e){}</script></body></html>`;
  return buildZip({ 'imsmanifest.xml': manifest, 'index.html': html });
}

function buildSpacingSchedule(startDate, mode = 'Aprender') {
  const start = startDate ? new Date(`${startDate}T12:00:00`) : new Date();
  const offsets = mode === 'Certificar' ? [7, 21] : [1, 7, 21];
  return offsets.map((days, index) => {
    const date = new Date(start);
    date.setDate(date.getDate() + days);
    return { days, date: date.toISOString().slice(0, 10), label: index === 0 ? 'Primeira retomada' : index === offsets.length - 1 ? 'Verificação de transferência' : 'Recuperação espaçada', guidance: index === offsets.length - 1 ? 'Use uma situação nova que exija o mesmo objetivo.' : 'Use uma pergunta equivalente, sem repetir literalmente o item.' };
  });
}

function buildClassPuenteManifest(state = {}) {
  return {
    schema: 'classpuente.activity.v1',
    source: 'ClassElenchos',
    activity: {
      id: String(state.activityTitle || 'atividade').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('pt-BR').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
      title: state.activityTitle || 'Atividade ClassElenchos',
      type: state.selectedFormat || 'activity',
      objective: state.objective || '',
      graded: Boolean(state.graded),
      attemptLimit: /1 tentativa/i.test(state.attempts || '') ? 1 : null,
      estimatedMinutes: Math.round((Number(state.estimatedTime) || 0) * 60),
      spacing: buildSpacingSchedule(state.scheduleStart, state.mode)
    }
  };
}

const form = document.querySelector('#elenchos-form');
const screens = [...document.querySelectorAll('.screen')];
const stepButtons = [...document.querySelectorAll('.steps button')];
const storageKey = 'classelenchos:draft:v1';
const draftSchemaVersion = 2;
const aiEndpoint = 'https://classelenchos-api.rogerio-bittencourt-1a9.workers.dev/api/questions';
let step = 1;
let alternatives = [];
let questionItems = [];
let currentQuestionIndex = 0;
let instructionOverrides = {};
let formatDetails = {};
let timeDetails = {};
let timeComponents = [];
let selectedTimeComponent = 'academicReading';
let selectedFormat = '';

const $ = (selector) => document.querySelector(selector);
const escapeHtml = (value = '') => String(value).replace(/[&<>"]/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[character]);
const formatHours = (hours) => `${Math.floor(hours)}h${String(Math.round((hours % 1) * 60)).padStart(2, '0')}min`;

function effectiveSourceMaterial(data = Object.fromEntries(new FormData(form))) {
  const topicFrame = [data.topic, data.topics].filter(Boolean).join('\n').trim();
  if (data.sourceMode === 'titles') return topicFrame;
  if (data.sourceMode === 'moodle' || data.sourceMode === 'acervo') return String(data.moodleMaterial || '').trim();
  return String(data.sourceMaterial || '').trim();
}

function currentTimeSummary() {
  const formatId = form.querySelector('[name="format"]:checked')?.value || selectedFormat || 'multiple-choice';
  const base = estimateActivityTime(formatId, timeDetails[formatId]);
  const added = timeComponents.map((item) => estimateTimeComponent(item.id, item.values));
  const eia = base.eia + added.reduce((sum, item) => sum + item.eia, 0);
  const ela = base.ela + added.reduce((sum, item) => sum + item.ela, 0);
  return { eia, ela, total: eia + ela, label: formatHours(eia + ela) };
}

function values() {
  const data = Object.fromEntries(new FormData(form));
  data.effectiveSourceMaterial = effectiveSourceMaterial(data);
  data.barriers = [...form.querySelectorAll('[name="barrier"]:checked')].map((el) => el.value);
  data.graded = form.elements.graded.checked;
  data.alternatives = alternatives;
  data.selectedFormat = form.querySelector('[name="format"]:checked')?.value || selectedFormat;
  data.selectedTool = form.querySelector('[name="tool"]:checked')?.value || '';
  data.formatDetails = formatDetails;
  data.timeDetails = timeDetails;
  data.timeComponents = timeComponents;
  const timeSummary = currentTimeSummary();
  data.estimatedTime = timeSummary.total;
  data.estimatedTimeLabel = timeSummary.label;
  data.questions = questionItems;
  return { ...data, ...instructionOverrides };
}

function renderSourceMode() {
  const mode = form.querySelector('[name="sourceMode"]:checked')?.value || 'material';
  const titleOnly = mode === 'titles';
  const fromMoodle = mode === 'moodle';
  const fromAcervo = mode === 'acervo';
  $('#source-material-block').hidden = titleOnly || fromMoodle || fromAcervo;
  $('#moodle-material-block').hidden = !(fromMoodle || fromAcervo);
  const badge = $('#source-alignment-badge');
  badge.textContent = titleOnly ? 'Alinhamento geral' : fromMoodle ? 'Alinhamento ao material do Moodle' : fromAcervo ? 'Alinhamento ao conteúdo do ClassAcervo' : 'Alinhamento ao conteúdo ministrado';
  badge.classList.toggle('limited', titleOnly);
  const messages = {
    titles: '<b>O que isso permite:</b><span>A IA cria questões gerais sobre os títulos informados. O professor deverá conferir conceitos, profundidade e vocabulário, pois o ClassElenchos não conhece o que foi efetivamente ensinado.</span>',
    material: '<b>Melhor alinhamento pedagógico:</b><span>Inclua definições, relações, exemplos, dados e limites trabalhados. A IA será instruída a não ultrapassar essa base.</span>',
    moodle: '<b>Importação local, não conexão:</b><span>Importe HTML, TXT, Markdown ou JSON obtido com seu próprio acesso docente, ou cole o conteúdo. O ClassElenchos não consulta o Moodle.</span>',
    acervo: '<b>Ligação com o ClassAcervo:</b><span>No ClassAcervo, selecione um projeto JSON e use “Usar no ClassElenchos”. Também é possível importar um ou vários JSON manualmente.</span>'
  };
  $('#source-guidance').innerHTML = messages[mode];
  const importedNames = String(form.elements.moodleMaterialNames?.value || '').split('\n').map((name) => name.trim()).filter(Boolean);
  $('#moodle-material-list').innerHTML = importedNames.length
    ? `<b>${importedNames.length} ${importedNames.length === 1 ? 'material reunido' : 'materiais reunidos'}</b><ul>${importedNames.map((name) => `<li>${escapeHtml(name)}</li>`).join('')}</ul>`
    : '<span>Nenhum arquivo importado. Você também pode colar o conteúdo diretamente.</span>';
  $('#external-material-title').textContent = fromAcervo ? 'Trazer conteúdo do ClassAcervo' : 'Trazer materiais obtidos do Moodle';
  $('#external-material-description').textContent = fromAcervo ? 'Receba o projeto escolhido no ClassAcervo ou importe arquivos JSON. Apenas o texto pedagógico é aproveitado.' : 'Selecione juntos ou acrescente depois quantos materiais forem necessários para cobrir os tópicos da avaliação.';
  $('#open-classacervo').hidden = !fromAcervo;
  $('#external-material-note').textContent = fromAcervo ? 'A transferência ocorre diretamente entre as duas abas. Tokens, credenciais, imagens e metadados técnicos não são incorporados.' : 'Este modo não acessa nem consulta o Moodle. Ele apenas lê, neste navegador, materiais que o professor baixou ou copiou.';
  $('#generation-source-summary').textContent = titleOnly
    ? 'A IA usará somente o tema e os tópicos. As questões serão gerais e exigirão conferência cuidadosa do professor.'
    : fromMoodle
      ? 'A IA usará o material trazido do Moodle e entregará as questões como rascunho para revisão docente.'
      : fromAcervo
        ? 'A IA usará o conteúdo pedagógico selecionado no ClassAcervo e entregará as questões como rascunho para revisão docente.'
      : 'A IA usará somente o conteúdo ministrado informado, com gabaritos e feedbacks para revisão docente.';
}

function materialText(raw, name, type = '') {
  if (/\.json$/i.test(name) || type === 'application/json') return educationalTextFromJson(JSON.parse(raw));
  if (/\.html?$/i.test(name) || type === 'text/html') return new DOMParser().parseFromString(raw, 'text/html').body.textContent;
  return raw;
}

async function importMoodleMaterials(files) {
  const selected = [...(files || [])];
  if (!selected.length) return;
  if (selected.some((file) => file.size > 2_000_000)) throw new Error('Cada material deve ter no máximo 2 MB. Selecione apenas os trechos necessários.');
  if (selected.reduce((sum, file) => sum + file.size, 0) > 5_000_000) throw new Error('A seleção deve ter no máximo 5 MB. Divida o material e mantenha apenas o conteúdo necessário para a avaliação.');
  const existingNames = String(form.elements.moodleMaterialNames.value || '').split('\n').map((name) => name.trim()).filter(Boolean);
  const additions = [];
  for (const file of selected) {
    if (existingNames.includes(file.name)) continue;
    const raw = await file.text();
    let text;
    try { text = materialText(raw, file.name, file.type); } catch { throw new Error(`O arquivo “${file.name}” não contém JSON válido.`); }
    const cleaned = String(text || '').replace(/\s+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
    if (cleaned) additions.push({ name: file.name, text: cleaned });
  }
  if (!additions.length) return toast('Os materiais selecionados já estavam reunidos ou não continham texto utilizável.');
  const current = String(form.elements.moodleMaterial.value || '').trim();
  const combined = [current, ...additions.map((item) => `FONTE: ${item.name}\n${item.text}`)].filter(Boolean).join('\n\n---\n\n');
  if (combined.length > 30000) throw new Error('Os materiais reunidos excedem 30 mil caracteres. Reduza o recorte para manter a avaliação focada.');
  form.elements.moodleMaterial.value = combined;
  form.elements.moodleMaterialNames.value = [...existingNames, ...additions.map((item) => item.name)].join('\n');
  save();
  renderSourceMode();
  toast(`${additions.length} ${additions.length === 1 ? 'material importado' : 'materiais importados'} neste navegador.`);
}

async function receiveClassAcervoMaterial(payload) {
  if (!payload || typeof payload.name !== 'string' || !payload.project || typeof payload.project !== 'object') return;
  const text = educationalTextFromJson(payload.project).trim();
  if (!text) return toast('O projeto recebido do ClassAcervo não continha texto pedagógico utilizável.');
  const current = String(form.elements.moodleMaterial.value || '').trim();
  const combined = [current, `FONTE: ${payload.name}\n${text}`].filter(Boolean).join('\n\n---\n\n');
  if (combined.length > 30000) return toast('O projeto recebido excede o limite de 30 mil caracteres. Selecione um recorte menor.');
  form.querySelector('[name="sourceMode"][value="acervo"]').checked = true;
  form.elements.moodleMaterial.value = combined;
  const names = String(form.elements.moodleMaterialNames.value || '').split('\n').filter(Boolean);
  if (!names.includes(payload.name)) names.push(payload.name);
  form.elements.moodleMaterialNames.value = names.join('\n');
  renderSourceMode(); save();
  toast('Conteúdo recebido do ClassAcervo para revisão docente.');
}

function projectSnapshot() {
  captureCurrentQuestion();
  return { schemaVersion: draftSchemaVersion, step, selectedFormat, data: values(), alternatives, questions: questionItems, currentQuestionIndex, instructionOverrides };
}

function captureCurrentQuestion() {
  if (!form?.elements?.activityTitle) return;
  const item = { id: questionItems[currentQuestionIndex]?.id || `item-${Date.now()}`, title: form.elements.activityTitle.value, stem: form.elements.stem.value, alternatives: structuredClone(alternatives), wrongFeedback: form.elements.wrongFeedback.value, correctFeedback: form.elements.correctFeedback.value, formatDetails: structuredClone(formatDetails) };
  if (questionItems.length) questionItems[currentQuestionIndex] = item;
}

function loadQuestion(index, shouldCapture = true) {
  if (shouldCapture) captureCurrentQuestion();
  currentQuestionIndex = Math.max(0, Math.min(index, questionItems.length - 1));
  const item = questionItems[currentQuestionIndex];
  if (!item) return;
  form.elements.activityTitle.value = item.title || `Questão ${currentQuestionIndex + 1}`;
  form.elements.stem.value = item.stem || '';
  form.elements.wrongFeedback.value = item.wrongFeedback || '';
  form.elements.correctFeedback.value = item.correctFeedback || '';
  alternatives = structuredClone(item.alternatives || []);
  formatDetails = structuredClone(item.formatDetails || {});
  renderQuestionNavigator();
  renderFormatEditor();
  renderAlternatives();
  save();
}

function renderQuestionNavigator() {
  $('#question-navigator').innerHTML = questionItems.map((item, index) => `<button type="button" class="${index === currentQuestionIndex ? 'active' : ''}" data-question-index="${index}" aria-label="Editar questão ${index + 1}" title="${escapeHtml(item.title || `Questão ${index + 1}`)}">${index + 1}</button>`).join('');
  document.querySelectorAll('[data-question-index]').forEach((button) => button.addEventListener('click', () => loadQuestion(Number(button.dataset.questionIndex))));
}

function save() {
  localStorage.setItem(storageKey, JSON.stringify(projectSnapshot()));
  $('#save-label').textContent = 'Rascunho salvo agora';
  window.setTimeout(() => $('#save-label').textContent = 'Rascunho salvo neste dispositivo', 1200);
}

function restore() {
  let saved = null;
  try {
    saved = JSON.parse(localStorage.getItem(storageKey) || 'null');
  } catch {
    localStorage.removeItem(storageKey);
    return;
  }
  if (!saved) return;
  try {
    saved = normalizeProjectSnapshot(saved);
  } catch {
    localStorage.removeItem(storageKey);
    return;
  }
  selectedFormat = saved.selectedFormat;
  alternatives = saved.alternatives.length ? saved.alternatives : alternatives;
  questionItems = Array.isArray(saved.questions) ? saved.questions : [];
  currentQuestionIndex = questionItems.length ? Math.min(questionItems.length - 1, Math.max(0, Number(saved.currentQuestionIndex) || 0)) : 0;
  instructionOverrides = saved.instructionOverrides;
  formatDetails = saved.data.formatDetails && typeof saved.data.formatDetails === 'object' ? saved.data.formatDetails : {};
  timeDetails = saved.data.timeDetails && typeof saved.data.timeDetails === 'object' ? saved.data.timeDetails : {};
  timeComponents = Array.isArray(saved.data.timeComponents) ? saved.data.timeComponents : [];
  Object.entries(saved.data).forEach(([name, value]) => {
    const controls = [...form.querySelectorAll(`[name="${CSS.escape(name)}"]`)];
    controls.forEach((control) => {
      if (control.type === 'radio' || control.type === 'checkbox') control.checked = Array.isArray(value) ? value.includes(control.value) : (control.value === value || value === true);
      else if (typeof value === 'string' && controls.length) control.value = value;
    });
  });
  step = Math.min(4, Math.max(1, Number(saved.step) || 1));
  if (questionItems.length) {
    const item = questionItems[currentQuestionIndex];
    form.elements.activityTitle.value = item.title || '';
    form.elements.stem.value = item.stem || '';
    form.elements.wrongFeedback.value = item.wrongFeedback || '';
    form.elements.correctFeedback.value = item.correctFeedback || '';
    alternatives = structuredClone(item.alternatives || []);
    formatDetails = structuredClone(item.formatDetails || {});
  }
}

function projectFilename() {
  const title = form.elements.activityTitle.value || form.elements.course.value || 'atividade';
  const slug = title.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('pt-BR').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);
  return `classelenchos-${slug || 'atividade'}.json`;
}

function downloadProject() {
  save();
  const blob = new Blob([JSON.stringify(projectSnapshot(), null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = projectFilename();
  anchor.click();
  URL.revokeObjectURL(url);
  toast('Projeto baixado. Guarde o arquivo para continuar em outro dispositivo.');
}

function downloadTextFile(content, filename, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
}

function downloadMoodleXml() {
  save();
  const filename = projectFilename().replace(/\.json$/, '-moodle.xml');
  downloadTextFile(buildMoodleXml(values()), filename, 'application/xml');
  toast('Arquivo Moodle XML baixado. Importe-o no Banco de questões do curso.');
}

function downloadExport(content, suffix, type) {
  save();
  downloadTextFile(content, projectFilename().replace(/\.json$/, suffix), type);
}

function downloadBinary(bytes, suffix, type) {
  save();
  const blob = new Blob([bytes], { type });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = projectFilename().replace(/\.json$/, suffix);
  anchor.click();
  URL.revokeObjectURL(url);
}

async function openProject(file) {
  try {
    const snapshot = normalizeProjectSnapshot(JSON.parse(await file.text()));
    localStorage.setItem(storageKey, JSON.stringify(snapshot));
    location.reload();
  } catch (error) {
    toast(error instanceof SyntaxError ? 'Não foi possível ler este arquivo de projeto.' : error.message);
  }
}

function toast(message) {
  const element = $('#toast');
  element.textContent = message;
  element.classList.add('show');
  window.setTimeout(() => element.classList.remove('show'), 2200);
}

function renderStep() {
  screens.forEach((screen) => screen.classList.toggle('active', Number(screen.dataset.screen) === step));
  stepButtons.forEach((button) => {
    const current = Number(button.dataset.step);
    button.classList.toggle('active', current === step);
    button.classList.toggle('done', current < step);
    button.querySelector('b').textContent = current < step ? '✓' : String(current);
  });
  $('#back-button').hidden = step === 1;
  const labels = ['Próximo: formato', 'Próximo: construir item', 'Próximo: instruções', 'Baixar projeto'];
  $('#next-button').textContent = labels[step - 1];
  $('#step-help').textContent = step === 4 ? 'O rascunho fica neste navegador. Baixe o projeto para levá-lo com você.' : '';
  if (step === 2) renderFormats();
  if (step === 3) { renderQuestionNavigator(); renderFormatEditor(); renderAlternatives(); }
  if (step === 4) { renderUsePlan(false); renderInterpretationGuide(); renderSpacingSchedule(); renderInstructions(false); }
  window.scrollTo({ top: 0, behavior: 'smooth' });
  save();
}

function updateObjective() {
  const inferred = inferObjective(form.elements.objective.value);
  $('#verb-output').textContent = inferred.verb || '—';
  if (inferred.verb && !form.elements.bloom.dataset.edited) form.elements.bloom.value = inferred.bloom;
  const knowledge = form.querySelector('[name="knowledge"]:checked')?.value || 'Conceitual';
  const analysis = analyzeObjective(form.elements.objective.value, knowledge);
  $('#objective-review').innerHTML = analysis.issues.length
    ? `<b>Vale revisar o objetivo</b>${analysis.issues.map((issue) => `<span>• ${escapeHtml(issue)}</span>`).join('')}`
    : `<b>Objetivo observável</b><span>A evidência precisa permitir ao estudante ${escapeHtml(analysis.evidence)}.</span>`;
}

function renderUseMode() {
  const state = values();
  const guidance = assessUseMode(state);
  $('#mode-guidance').innerHTML = `<b>${escapeHtml(guidance.title)}</b><span>${escapeHtml(guidance.summary)}</span>${guidance.checks.map((check) => `<small class="${check.ok ? 'ok' : ''}">${check.ok ? '✓' : '!'} ${escapeHtml(check.text)}</small>`).join('')}`;
  $('#certification-options').hidden = state.mode !== 'Certificar';
  $('#learning-options').hidden = state.mode === 'Certificar';
}

function renderFormats() {
  const state = values();
  const formats = rankFormats({ bloom: state.bloom, barriers: state.barriers, purpose: state.purpose, knowledge: state.knowledge, moment: state.moment });
  selectedFormat = state.selectedFormat || formats[0]?.id || 'multiple-choice';
  $('#context-summary').innerHTML = `<strong>Tema:</strong> ${escapeHtml(state.topic || 'não informado')} · <strong>Objetivo:</strong> ${escapeHtml(state.bloom)} · ${escapeHtml(state.purpose)} · ${escapeHtml(state.modality)} ${escapeHtml(state.moment)} · ${escapeHtml(state.duration)} · ${state.graded ? 'com nota' : 'sem nota'}`;
  $('#format-options').innerHTML = formats.map((format) => `<label class="format-card ${format.warning && format.score < 0 ? 'disabled' : ''}"><input type="radio" name="format" value="${format.id}" ${selectedFormat === format.id ? 'checked' : ''}><span><b>${escapeHtml(format.title)}</b><i class="badge ${format.evidence}">evidência ${format.evidence}</i><p>${escapeHtml(format.description)} <small>(${escapeHtml(format.source)})</small></p>${format.reasons.length ? `<span class="recommendation-reason">Por que aparece aqui: ${escapeHtml(format.reasons.join('; '))}.</span>` : ''}${format.warning ? `<span class="warning">${escapeHtml(format.warning)}</span>` : ''}</span></label>`).join('');
  document.querySelectorAll('[name="format"]').forEach((el) => el.addEventListener('change', () => { selectedFormat = el.value; renderTools(); renderTimeEstimator(); save(); }));
  renderTools();
  renderTimeEstimator();
}

function renderTools() {
  const state = values();
  const format = rankFormats({ bloom: state.bloom, barriers: state.barriers, purpose: state.purpose, knowledge: state.knowledge, moment: state.moment }).find((item) => item.id === (form.querySelector('[name="format"]:checked')?.value || state.selectedFormat));
  const tools = [...new Set([...(format?.tools || []), 'Outra ferramenta'])];
  $('#tool-options').innerHTML = tools.map((tool, index) => `<label><input type="radio" name="tool" value="${escapeHtml(tool)}" ${state.selectedTool === tool || (!state.selectedTool && index === 0) ? 'checked' : ''}><span>${escapeHtml(tool)}</span></label>`).join('');
  document.querySelectorAll('[name="tool"]').forEach((el) => el.addEventListener('change', () => { renderDestinationGuidance(); save(); }));
  renderDestinationGuidance();
}

function renderDestinationGuidance() {
  const state = values();
  const destination = getDestinationGuidance(state.selectedTool, state.moment);
  $('#destination-guidance').innerHTML = destination ? `<div class="destination-card"><span class="eyebrow">DESTINO CONTEXTUAL</span><b>${escapeHtml(destination.name)}</b><p>${escapeHtml(destination.note)}</p><a href="${destination.url}" target="_blank" rel="noopener noreferrer">${escapeHtml(destination.action)}</a></div>` : '';
}

function renderTimeField(field, value, dataAttribute, step = 'any') {
  if (field.options) return `<label>${escapeHtml(field.label)}<select ${dataAttribute}="${field.name}">${field.options.map(([optionValue, optionLabel]) => `<option value="${optionValue}" ${Number(value) === Number(optionValue) ? 'selected' : ''}>${escapeHtml(optionLabel)}</option>`).join('')}</select></label>`;
  return `<label>${escapeHtml(field.label)}<input type="number" min="0" step="${step}" ${dataAttribute}="${field.name}" value="${value}"></label>`;
}

function renderTimeEstimator() {
  const formatId = values().selectedFormat || 'multiple-choice';
  const estimate = estimateActivityTime(formatId, timeDetails[formatId]);
  timeDetails[formatId] = estimate.values;
  const componentModel = estimateTimeComponent(selectedTimeComponent);
  const added = timeComponents.map((item) => estimateTimeComponent(item.id, item.values));
  const eia = estimate.eia + added.reduce((sum, item) => sum + item.eia, 0);
  const ela = estimate.ela + added.reduce((sum, item) => sum + item.ela, 0);
  const fit = assessTimeFit(form.elements.duration.value, eia + ela);
  const groups = Object.entries(timeComponentCatalog).reduce((result, entry) => { (result[entry[1].group] ||= []).push(entry); return result; }, {});
  const options = Object.entries(groups).map(([group, items]) => `<optgroup label="${escapeHtml(group)}">${items.map(([id, item]) => `<option value="${id}" ${id === selectedTimeComponent ? 'selected' : ''}>${escapeHtml(item.label)}</option>`).join('')}</optgroup>`).join('');
  $('#time-estimator').innerHTML = `<section class="time-card"><span class="eyebrow">TEMPO DO ESTUDANTE</span><h3>Estimativa EIA + ELA</h3><p class="time-intro">Comece pelo formato escolhido. Acrescente leituras, exercícios, encontros ou outras partes que também ocuparão o tempo do estudante.</p><div class="time-legend"><span><b>EIA</b> tempo de orientação, encontro ou mediação</span><span><b>ELA</b> tempo de estudo e produção do estudante</span></div><div class="time-fields">${estimate.fields.map((field) => renderTimeField(field, estimate.values[field.name], 'data-time-field', '1')).join('')}</div><div class="time-base"><b>Formato escolhido</b><span>${formatHours(estimate.eia)} EIA + ${formatHours(estimate.ela)} ELA</span></div>${added.length ? `<div class="time-added">${added.map((item, index) => `<div><span><b>${escapeHtml(item.label)}</b><small>${formatHours(item.eia)} EIA + ${formatHours(item.ela)} ELA</small></span><button type="button" data-remove-component="${index}" aria-label="Remover ${escapeHtml(item.label)}">Remover</button></div>`).join('')}</div>` : ''}<details class="time-builder"><summary>Acrescentar outra parte da atividade</summary><label>Tipo de atividade<select id="time-component-select">${options}</select></label><div class="time-fields">${componentModel.fields.map((field) => renderTimeField(field, field.defaultValue, 'data-component-field')).join('')}</div><p>${escapeHtml(componentModel.note)}</p><button type="button" class="button secondary small" id="add-time-component">Acrescentar ao cálculo</button></details><div class="time-totals"><span><small>EIA</small><strong>${formatHours(eia)}</strong></span><i>+</i><span><small>ELA</small><strong>${formatHours(ela)}</strong></span><i>=</i><span class="total"><small>Total estimado</small><strong>${formatHours(eia + ela)}</strong></span></div><div class="time-fit ${fit.status}"><b>${fit.status === 'over' ? 'Atenção à carga' : fit.status === 'within' ? 'Carga compatível' : 'Compare com o tempo disponível'}</b><span>${escapeHtml(fit.message)}</span></div><p>${escapeHtml(estimate.note)}</p><cite>${escapeHtml(estimate.source)}. Os coeficientes exibidos são os da adaptação brasileira registrada na planilha.</cite></section>`;
  document.querySelectorAll('[data-time-field]').forEach((field) => field.addEventListener('input', () => { timeDetails[formatId] ||= {}; timeDetails[formatId][field.dataset.timeField] = Number(field.value); renderTimeEstimator(); save(); }));
  $('#time-component-select').addEventListener('change', (event) => { selectedTimeComponent = event.target.value; renderTimeEstimator(); });
  $('#add-time-component').addEventListener('click', () => {
    const inputs = Object.fromEntries([...document.querySelectorAll('[data-component-field]')].map((field) => [field.dataset.componentField, Number(field.value)]));
    timeComponents.push({ id: selectedTimeComponent, values: inputs });
    renderTimeEstimator();
    save();
  });
  document.querySelectorAll('[data-remove-component]').forEach((button) => button.addEventListener('click', () => { timeComponents.splice(Number(button.dataset.removeComponent), 1); renderTimeEstimator(); save(); }));
}

function renderFormatEditor() {
  const formatId = values().selectedFormat || 'multiple-choice';
  const model = getFormatEditorModel(formatId);
  const current = formatDetails[formatId] || {};
  $('#format-specific-fields').innerHTML = `<section class="format-editor"><h3>${escapeHtml(model.title)}</h3><p>${escapeHtml(model.guidance)}</p>${model.fields.map((field) => `<label>${escapeHtml(field.label)}<textarea rows="2" data-format-field="${escapeHtml(field.name)}" placeholder="${escapeHtml(field.placeholder)}">${escapeHtml(current[field.name] || '')}</textarea></label>`).join('')}</section>`;
  document.querySelectorAll('[data-format-field]').forEach((field) => field.addEventListener('input', () => { formatDetails[formatId] ||= {}; formatDetails[formatId][field.dataset.formatField] = field.value; save(); }));
}

function renderAlternatives() {
  const format = values().selectedFormat;
  const objectiveFormats = ['retrieval', 'multiple-choice', 'two-tier', 'confidence', 'peer-instruction'];
  $('#alternatives-block').hidden = !objectiveFormats.includes(format);
  $('#item-editor-title').textContent = objectiveFormats.includes(format) ? 'Construção da questão' : 'Construção da proposta';
  $('#alternatives').innerHTML = alternatives.map((alternative, index) => `<div class="alternative"><label class="correct-radio" title="Marcar como correta"><input type="radio" name="correctAlternative" value="${index}" ${alternative.correct ? 'checked' : ''}></label><label>Alternativa ${String.fromCharCode(65 + index)}<input data-alt-text="${index}" value="${escapeHtml(alternative.text)}"></label><label>Erro ou concepção que revela<input data-alt-misconception="${index}" value="${escapeHtml(alternative.misconception)}" ${alternative.correct ? 'disabled placeholder="Resposta correta"' : ''}></label><label>Feedback para esta escolha<textarea rows="2" data-alt-feedback="${index}" placeholder="Comente o raciocínio e indique um próximo passo.">${escapeHtml(alternative.feedback || '')}</textarea></label></div>`).join('');
  document.querySelectorAll('[data-alt-text]').forEach((input) => input.addEventListener('input', () => { alternatives[Number(input.dataset.altText)].text = input.value; renderValidation(); save(); }));
  document.querySelectorAll('[data-alt-misconception]').forEach((input) => input.addEventListener('input', () => { alternatives[Number(input.dataset.altMisconception)].misconception = input.value; renderValidation(); save(); }));
  document.querySelectorAll('[data-alt-feedback]').forEach((input) => input.addEventListener('input', () => { alternatives[Number(input.dataset.altFeedback)].feedback = input.value; renderValidation(); save(); }));
  document.querySelectorAll('[name="correctAlternative"]').forEach((radio) => radio.addEventListener('change', () => { alternatives.forEach((item, index) => item.correct = index === Number(radio.value)); renderAlternatives(); save(); }));
  renderValidation();
}

function renderValidation() {
  const checks = validateItem({ stem: form.elements.stem.value, alternatives }, form.elements.bloom.value);
  $('#validation-list').innerHTML = checks.map((check) => `<div class="validation-item ${check.ok ? 'ok' : ''}"><i>${check.ok ? '✓' : '!'}</i><span>${escapeHtml(check.text)}</span></div>`).join('');
  const findings = reviewHumanization([form.elements.stem.value, form.elements.wrongFeedback.value, form.elements.correctFeedback.value].join(' '));
  $('#humanization-review').innerHTML = findings.length ? `<b>Linguagem a revisar</b>${findings.map((finding) => `<span>• ${escapeHtml(finding)}</span>`).join('')}` : '<b>Linguagem respeitosa e direta</b><span>O texto fala com o estudante e comenta o raciocínio, não a pessoa.</span>';
}

function renderInstructions(reset) {
  if (reset) instructionOverrides = {};
  const generated = buildStudentInstructions(values());
  const keyMap = ['studentPurpose', 'studentTask', 'studentHow', 'studentWhen', 'studentCriteria', 'studentExample', 'studentFeedback', 'studentAccess'];
  $('#instruction-fields').innerHTML = generated.fields.map(([label, text], index) => `<div class="instruction-field"><label for="instruction-${index}">${escapeHtml(label)}</label><textarea id="instruction-${index}" data-instruction="${keyMap[index]}">${escapeHtml(text)}</textarea></div>`).join('');
  document.querySelectorAll('[data-instruction]').forEach((textarea) => textarea.addEventListener('input', () => { instructionOverrides[textarea.dataset.instruction] = textarea.value; renderPreview(); save(); }));
  renderPreview();
}

function renderUsePlan(reset) {
  const plan = buildUsePlan(values());
  const fields = [
    ['resultEvidence', 'Evidência que será procurada', plan.evidence],
    ['resultDecisionRule', 'Como interpretar o resultado', plan.decision],
    ['resultAction', 'Qual ação docente será tomada', plan.action],
    ['resultReturn', 'Quando haverá retomada', plan.returnMoment]
  ];
  fields.forEach(([name, , suggestion]) => {
    const control = form.elements[name];
    if (reset || !control.value.trim()) control.value = suggestion;
  });
  $('#use-plan-source').textContent = plan.source;
  save();
}

function renderInterpretationGuide() {
  const guide = buildInterpretationGuide(values());
  $('#interpretation-guide').innerHTML = `<div class="interpretation-grid"><section><small>O que pode revelar</small><p>${escapeHtml(guide.reveals)}</p></section><section><small>Como a evidência aparece</small><p>${escapeHtml(guide.evidence)}</p></section></div><div class="interpretation-analysis"><b>Como o professor pode analisar</b><ol>${guide.analysis.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ol></div>${guide.misconceptions.length ? `<div class="planned-misconceptions"><b>Leitura planejada dos distratores</b>${guide.misconceptions.map((item) => `<span>${escapeHtml(item)}</span>`).join('')}</div>` : ''}<div class="interpretation-limit"><b>Cuidado com a conclusão</b><span>${escapeHtml(guide.limit)}</span></div>`;
}

function renderSpacingSchedule() {
  if (!form.elements.scheduleStart.value) form.elements.scheduleStart.value = new Date().toLocaleDateString('en-CA');
  const schedule = buildSpacingSchedule(form.elements.scheduleStart.value, values().mode);
  $('#spacing-schedule').innerHTML = schedule.map((item) => `<div><time datetime="${item.date}">${new Date(`${item.date}T12:00:00`).toLocaleDateString('pt-BR')}</time><span><b>${escapeHtml(item.label)}</b><small>${escapeHtml(item.guidance)}</small></span></div>`).join('');
}

function renderPreview() {
  const generated = buildStudentInstructions(values());
  $('#student-preview').innerHTML = `<h3>${escapeHtml(generated.title)}</h3>${generated.fields.map(([label, text]) => `<p class="preview-row"><b>${escapeHtml(label)}.</b> ${escapeHtml(text).replace(/\n/g, '<br>')}</p>`).join('')}`;
}

function previewPlainText() {
  const generated = buildStudentInstructions(values());
  return `${generated.title}\n\n${generated.fields.map(([label, text]) => `${label}. ${text}`).join('\n\n')}`;
}

form.addEventListener('input', (event) => {
  if (event.target.name === 'objective') updateObjective();
  if (event.target.name === 'stem') renderValidation();
  if (event.target.name === 'duration' && step === 2) renderTimeEstimator();
  if (['graded', 'attempts', 'bankSize', 'randomize', 'spacingPlan'].includes(event.target.name)) renderUseMode();
  if (event.target.name === 'scheduleStart') renderSpacingSchedule();
  if (['topic', 'topics', 'sourceMaterial', 'moodleMaterial'].includes(event.target.name)) renderSourceMode();
  save();
});
form.querySelectorAll('[name="sourceMode"]').forEach((control) => control.addEventListener('change', () => { renderSourceMode(); save(); }));
form.querySelectorAll('[name="knowledge"]').forEach((control) => control.addEventListener('change', updateObjective));
form.querySelectorAll('[name="mode"]').forEach((control) => control.addEventListener('change', () => {
  const learning = control.value === 'Aprender';
  form.elements.graded.checked = !learning;
  form.elements.attempts.value = learning ? 'Repetível' : '1 tentativa';
  renderUseMode();
  save();
}));
form.elements.bloom.addEventListener('change', () => form.elements.bloom.dataset.edited = 'true');
stepButtons.forEach((button) => button.addEventListener('click', () => { step = Number(button.dataset.step); renderStep(); }));
$('#back-button').addEventListener('click', () => { step = Math.max(1, step - 1); renderStep(); });
$('#next-button').addEventListener('click', () => { if (step < 4) { step += 1; renderStep(); } else downloadProject(); });
$('#add-alternative').addEventListener('click', () => { if (alternatives.length >= 5) return toast('O limite é de cinco alternativas. Use apenas opções plausíveis.'); alternatives.push({ text: '', correct: false, misconception: '', feedback: '' }); renderAlternatives(); });
$('#generate-set').addEventListener('click', () => {
  try {
    questionItems = buildQuestionSet(values(), $('#question-count').value);
    currentQuestionIndex = 0;
    loadQuestion(0, false);
    toast(`${questionItems.length} questões criadas para revisão docente.`);
  } catch (error) {
    toast(error.message);
    step = 1;
    renderStep();
    (form.elements.sourceMode.value === 'titles' ? form.elements.topics : ['moodle', 'acervo'].includes(form.elements.sourceMode.value) ? form.elements.moodleMaterial : form.elements.sourceMaterial).focus();
  }
});
$('#generate-ai-set').addEventListener('click', async () => {
  const button = $('#generate-ai-set');
  const status = $('#ai-generation-status');
  const state = values();
  button.disabled = true;
  status.textContent = 'A IA está preparando questões, alternativas e feedbacks para sua revisão…';
  try {
    const response = await fetch(aiEndpoint, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ count: Number($('#question-count').value), optionCount: Number($('#option-count').value), sourceMode: state.sourceMode, course: state.course, topic: state.topic, topics: state.topics, sourceMaterial: state.effectiveSourceMaterial, objective: state.objective, bloom: state.bloom, selectedFormat: state.selectedFormat, purpose: state.purpose, misconceptions: state.misconceptions }) });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || 'Não foi possível gerar as questões.');
    questionItems = result.questions.map((question, index) => ({ id: `ai-item-${Date.now()}-${index + 1}`, title: question.title, stem: question.stem, alternatives: (question.alternatives || []).slice(0, 5), correctFeedback: question.correctFeedback, wrongFeedback: question.wrongFeedback, formatDetails: { [state.selectedFormat]: { trueFeedback: question.trueFeedback || '', falseFeedback: question.falseFeedback || '', expectedEvidence: question.evidence || '', teacherNote: question.teacherNote || '' } }, aiGenerated: true, reviewStatus: 'rascunho' }));
    currentQuestionIndex = 0;
    loadQuestion(0, false);
    status.textContent = `${questionItems.length} questões criadas pela IA. Revise conteúdo, gabaritos, alternativas e feedbacks antes de exportar.`;
    toast('Conjunto criado como rascunho para revisão docente.');
  } catch (error) {
    status.textContent = error.message;
    if (/conteúdo-base|tema|tópico|material/i.test(error.message)) { step = 1; renderStep(); (state.sourceMode === 'titles' ? form.elements.topics : ['moodle', 'acervo'].includes(state.sourceMode) ? form.elements.moodleMaterial : form.elements.sourceMaterial).focus(); }
  } finally {
    button.disabled = false;
  }
});
$('#generate-draft').addEventListener('click', () => {
  const draft = buildItemDraft(values());
  form.elements.activityTitle.value = draft.title;
  form.elements.stem.value = draft.stem;
  form.elements.wrongFeedback.value = draft.feedbackWrong;
  form.elements.correctFeedback.value = draft.feedbackCorrect;
  if (questionItems.length) captureCurrentQuestion();
  renderValidation();
  renderFormatEditor();
  save();
  toast('Proposta criada para revisão docente.');
});
$('#fill-instructions').addEventListener('click', () => { renderInstructions(true); save(); toast('Instruções preenchidas com base no projeto.'); });
$('#fill-use-plan').addEventListener('click', () => { renderUsePlan(true); toast('Plano de uso atualizado conforme a finalidade da atividade.'); });
$('#copy-button').addEventListener('click', async () => { await navigator.clipboard.writeText(previewPlainText()); toast('Instruções copiadas para colar no Moodle.'); });
$('#print-button').addEventListener('click', () => window.print());
$('#moodle-xml-button').addEventListener('click', downloadMoodleXml);
$('#moodle-gift-button').addEventListener('click', () => { downloadExport(buildMoodleGift(values()), '-moodle.gift', 'text/plain'); toast('Arquivo GIFT baixado para importação no Banco de questões.'); });
$('#h5p-button').addEventListener('click', () => { downloadBinary(buildH5pPackage(values()), '.h5p', 'application/zip'); toast('Pacote H5P baixado. Revise-o no Interlúdio antes de publicar.'); });
$('#scorm-button').addEventListener('click', () => { downloadBinary(buildScormPackage(values()), '-scorm.zip', 'application/zip'); toast('Pacote SCORM baixado para adicionar como atividade no Moodle.'); });
$('#puente-manifest-button').addEventListener('click', () => { downloadExport(JSON.stringify(buildClassPuenteManifest(values()), null, 2), '-classpuente.json', 'application/json'); toast('Plano de retomada baixado para o ClassPuente.'); });
$('#open-project-button').addEventListener('click', () => $('#open-project-input').click());
$('#open-project-input').addEventListener('change', (event) => {
  const [file] = event.target.files;
  if (file) openProject(file);
  event.target.value = '';
});
$('#moodle-material-button').addEventListener('click', () => $('#moodle-material-input').click());
$('#moodle-material-input').addEventListener('change', async (event) => {
  try { await importMoodleMaterials(event.target.files); } catch (error) { toast(error.message); }
  event.target.value = '';
});
$('#reset-button').addEventListener('click', () => { localStorage.removeItem(storageKey); location.reload(); });

window.addEventListener('message', (event) => {
  if (event.origin !== 'https://rgbittencourt.github.io' || event.data?.type !== 'classelenchos:classacervo-material') return;
  receiveClassAcervoMaterial(event.data.payload);
});
if (new URLSearchParams(location.search).get('from') === 'classacervo' && window.opener) {
  window.opener.postMessage({ type: 'classelenchos:ready' }, 'https://rgbittencourt.github.io');
}

restore();
updateObjective();
renderUseMode();
renderSourceMode();
renderStep();
