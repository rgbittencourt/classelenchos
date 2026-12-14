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
  { id: 'two-tier', title: 'Questão de dois níveis', processes: ['Entender', 'Aplicar', 'Analisar'], evidence: 'forte', use: 'Revelar a resposta e a razão que a sustenta', tools: ['Questionário do Moodle', 'Interlúdio (H5P)', 'Papel / PDF'], sourceKey: 'itemWriting' },
  { id: 'short-answer', title: 'Resposta curta', processes: ['Lembrar', 'Aplicar'], evidence: 'moderada', use: 'Definições, cálculos e respostas com variantes previstas', tools: ['Questionário do Moodle', 'Papel / PDF'], sourceKey: 'itemWriting' },
  { id: 'case', title: 'Estudo de caso ou situação-problema', processes: ['Aplicar', 'Analisar', 'Avaliar'], evidence: 'moderada', use: 'Transferir o conhecimento para uma situação real ou verossímil', tools: ['Tarefa', 'Questionário do Moodle', 'Papel / PDF'], sourceKey: 'bloom' },
  { id: 'discursive', title: 'Discursiva com rubrica', processes: ['Analisar', 'Avaliar', 'Criar'], evidence: 'moderada', use: 'Construir uma resposta extensa com critérios públicos', tools: ['Tarefa', 'Fórum do Moodle', 'Papel / PDF'], sourceKey: 'transparency' },
  { id: 'forum', title: 'Fórum socrático com papéis', processes: ['Analisar', 'Avaliar', 'Criar'], evidence: 'moderada', use: 'Argumentar, questionar pressupostos e sintetizar posições', tools: ['Fórum do Moodle'], sourceKey: 'feedback' },
  { id: 'peer', title: 'Avaliação por pares com rubrica', processes: ['Avaliar', 'Criar'], evidence: 'moderada', use: 'Desenvolver julgamento sobre a qualidade de um trabalho', tools: ['Laboratório de Avaliação', 'Tarefa'], sourceKey: 'transparency' },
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
  return { ...base, stem: `Duas pessoas precisam decidir como agir em uma situação relacionada ao conteúdo estudado${course}. Uma delas considera que ${misconception}; a outra procura evidências antes de concluir. Qual alternativa apresenta o raciocínio mais consistente com este objetivo: ${objective}?` };
}

const editorModels = {
  retrieval: ['Recuperação sem consulta', 'Prepare perguntas curtas que façam o estudante buscar a informação na memória. Evite velocidade como critério.', [['retrievalEvidence', 'Evidência que a resposta deve tornar visível', 'Que ideia, relação ou informação precisa ser recuperada?'], ['retrievalRetry', 'Como acontecerá a nova tentativa?', 'Descreva o intervalo, o feedback e o que muda na tentativa seguinte.']]],
  'multiple-choice': ['Distratores com sentido', 'Cada alternativa incorreta deve representar um raciocínio plausível, não uma armadilha.', [['expectedEvidence', 'Por que a resposta correta é defensável?', 'Registre a evidência ou o princípio que sustenta o gabarito.']]],
  'two-tier': ['Dois níveis de raciocínio', 'O primeiro nível registra a resposta; o segundo pergunta qual razão a sustenta.', [['levelTwoPrompt', 'Pergunta do segundo nível', 'Qual razão explica melhor sua resposta?'], ['levelTwoCorrectReason', 'Razão esperada', 'Explique o vínculo entre a evidência e a resposta.'], ['levelTwoDistractorReason', 'Razão alternativa plausível', 'Registre uma justificativa que revele uma concepção comum.']]],
  'short-answer': ['Correção previsível', 'Antecipe respostas equivalentes sem transformar variações de escrita em erro conceitual.', [['acceptedAnswers', 'Respostas aceitas ou variantes', 'Separe variantes equivalentes e indique unidades, quando houver.'], ['answerTolerance', 'Tolerância de correção', 'Explique o que pode variar sem alterar o sentido da resposta.']]],
  case: ['Decisão situada', 'Ofereça informação suficiente para decidir e critérios que permitam comparar caminhos.', [['caseContext', 'Contexto e dados do caso', 'Quais fatos o estudante precisa considerar?'], ['decisionCriteria', 'Critérios para a decisão', 'Que critérios tornam uma recomendação defensável?'], ['caseConsequences', 'Consequências a antecipar', 'Que efeitos ou riscos devem aparecer no raciocínio?']]],
  discursive: ['Rubrica antes da resposta', 'Torne públicos poucos critérios observáveis e mostre como será reconhecida uma resposta consistente.', [['rubricCriteria', 'Critérios da rubrica', 'Ex.: tese clara; uso de evidência; relação entre ideias; consideração de objeção.'], ['expectedEvidence', 'Evidências esperadas', 'O que precisa aparecer para demonstrar o objetivo?'], ['responseExample', 'Exemplo comentado ou início possível', 'Mostre a estrutura sem entregar a resposta completa.']]],
  forum: ['Diálogo socrático', 'A participação deve examinar razões, pressupostos e consequências — não apenas registrar opiniões.', [['forumRoles', 'Papéis no diálogo', 'Ex.: quem propõe; quem pergunta; quem procura contraexemplo; quem sintetiza.'], ['forumReplyRule', 'Regra para as réplicas', 'Cada réplica deve citar uma ideia do colega e formular uma pergunta genuína.'], ['forumMediation', 'Intervenção docente', 'Quando e como o professor ajudará o grupo a aprofundar o raciocínio?']]],
  peer: ['Julgamento com critérios', 'Antes de avaliar o colega, o estudante precisa compreender os critérios e praticar com um exemplo.', [['peerCriteria', 'Critérios compartilhados', 'Quais aspectos serão observados e como?'], ['peerProtocol', 'Protocolo de devolutiva', 'Ex.: evidência observada; pergunta; sugestão específica.'], ['peerExample', 'Exemplo para calibrar', 'Que produção-modelo ajudará a turma a interpretar os critérios?']]],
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
  return null;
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
    ['Quando e quanto', state.studentWhen || `Reserve cerca de ${state.duration || '30 minutos'}. O prazo será informado no ambiente da atividade; se precisar de apoio ou adaptação, procure o professor antes do encerramento.`],
    ['Como será avaliado', state.studentCriteria || (state.graded ? 'A atividade vale nota. A avaliação observará o alinhamento ao objetivo, o uso de evidências, a clareza do raciocínio e a revisão da resposta.' : 'A atividade não vale nota. Ela será usada para orientar o feedback e a retomada do conteúdo; errar faz parte do diagnóstico e você poderá rever sua resposta.')],
    ['Exemplo', state.studentExample || 'Uma boa resposta não apenas afirma uma conclusão. Ela apresenta a ideia central, mostra uma evidência concreta e explica por que essa evidência sustenta a conclusão.'],
    ['Retorno', state.studentFeedback || 'O retorno indicará o que sua resposta já demonstra, o ponto que precisa de atenção e uma ação concreta para avançar. Quando houver nova tentativa, use esse retorno para revisar o raciocínio.'],
    ['Dúvidas e acessibilidade', state.studentAccess || `Se a proposta não estiver clara, pergunte no canal de dúvidas.${barriers.length ? ` Estão previstas as seguintes condições de acesso: ${barriers.join(', ')}.` : ' Se precisar de mais tempo, apoio de leitura ou outro modo de resposta, converse com o professor.'}`]
  ];
  return { title, fields: fields.map(([label, text]) => [label, humanizeText(text)]), source: evidenceBase.transparency };
}

function reviewHumanization(text = '') {
  const findings = [];
  if (/\bdeverá|proceda|realize a elaboração\b/i.test(text)) findings.push('Troque comandos burocráticos por verbos diretos.');
  if (/\bparabéns\b/i.test(text)) findings.push('Reconheça o que a resposta demonstra, sem elogio genérico.');
  if (/\bfraco|incapaz|inteligente|excelente aluno\b/i.test(text)) findings.push('Comente a tarefa ou o processo, nunca rotule a pessoa.');
  if (text.split(/\s+/).length > 80) findings.push('Divida o texto em passos ou frases menores.');
  return findings;
}

const form = document.querySelector('#elenchos-form');
const screens = [...document.querySelectorAll('.screen')];
const stepButtons = [...document.querySelectorAll('.steps button')];
const storageKey = 'classelenchos:draft:v1';
const draftSchemaVersion = 2;
let step = 1;
let alternatives = [
  { text: 'Ana', correct: false, misconception: 'Confunde familiaridade com domínio' },
  { text: 'Bia', correct: true, misconception: '' },
  { text: 'As duas igualmente', correct: false, misconception: 'Acredita que apenas o tempo de estudo importa' }
];
let instructionOverrides = {};
let formatDetails = {};

const $ = (selector) => document.querySelector(selector);
const escapeHtml = (value = '') => String(value).replace(/[&<>"]/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[character]);

function values() {
  const data = Object.fromEntries(new FormData(form));
  data.barriers = [...form.querySelectorAll('[name="barrier"]:checked')].map((el) => el.value);
  data.graded = form.elements.graded.checked;
  data.alternatives = alternatives;
  data.selectedFormat = form.querySelector('[name="format"]:checked')?.value || '';
  data.selectedTool = form.querySelector('[name="tool"]:checked')?.value || '';
  data.formatDetails = formatDetails;
  return { ...data, ...instructionOverrides };
}

function save() {
  localStorage.setItem(storageKey, JSON.stringify({ schemaVersion: draftSchemaVersion, step, data: values(), alternatives, instructionOverrides }));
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
  if (!saved.data || typeof saved.data !== 'object') {
    localStorage.removeItem(storageKey);
    return;
  }
  if (saved.data.selectedFormat === 'quiz') saved.data.selectedFormat = 'retrieval';
  alternatives = saved.alternatives || alternatives;
  instructionOverrides = saved.instructionOverrides || {};
  formatDetails = saved.data.formatDetails && typeof saved.data.formatDetails === 'object' ? saved.data.formatDetails : {};
  Object.entries(saved.data).forEach(([name, value]) => {
    const controls = [...form.querySelectorAll(`[name="${CSS.escape(name)}"]`)];
    controls.forEach((control) => {
      if (control.type === 'radio' || control.type === 'checkbox') control.checked = Array.isArray(value) ? value.includes(control.value) : (control.value === value || value === true);
      else if (typeof value === 'string' && controls.length) control.value = value;
    });
  });
  step = Math.min(4, Math.max(1, Number(saved.step) || 1));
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
  const labels = ['Próximo: formato', 'Próximo: construir item', 'Próximo: instruções', 'Salvar projeto'];
  $('#next-button').textContent = labels[step - 1];
  $('#step-help').textContent = step === 4 ? 'O projeto permanece salvo neste dispositivo.' : '';
  if (step === 2) renderFormats();
  if (step === 3) { renderFormatEditor(); renderAlternatives(); }
  if (step === 4) renderInstructions(false);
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

function renderFormats() {
  const state = values();
  const formats = rankFormats({ bloom: state.bloom, barriers: state.barriers, purpose: state.purpose, knowledge: state.knowledge, moment: state.moment });
  $('#context-summary').innerHTML = `<strong>Objetivo:</strong> ${escapeHtml(state.bloom)} · ${escapeHtml(state.purpose)} · ${escapeHtml(state.modality)} ${escapeHtml(state.moment)} · ${escapeHtml(state.duration)} · ${state.graded ? 'com nota' : 'sem nota'}`;
  $('#format-options').innerHTML = formats.map((format, index) => `<label class="format-card ${format.warning && format.score < 0 ? 'disabled' : ''}"><input type="radio" name="format" value="${format.id}" ${state.selectedFormat === format.id || (!state.selectedFormat && index === 0) ? 'checked' : ''}><span><b>${escapeHtml(format.title)}</b><i class="badge ${format.evidence}">evidência ${format.evidence}</i><p>${escapeHtml(format.description)} <small>(${escapeHtml(format.source)})</small></p>${format.reasons.length ? `<span class="recommendation-reason">Por que aparece aqui: ${escapeHtml(format.reasons.join('; '))}.</span>` : ''}${format.warning ? `<span class="warning">${escapeHtml(format.warning)}</span>` : ''}</span></label>`).join('');
  document.querySelectorAll('[name="format"]').forEach((el) => el.addEventListener('change', () => { renderTools(); save(); }));
  renderTools();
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

function renderFormatEditor() {
  const formatId = values().selectedFormat || 'multiple-choice';
  const model = getFormatEditorModel(formatId);
  const current = formatDetails[formatId] || {};
  $('#format-specific-fields').innerHTML = `<section class="format-editor"><h3>${escapeHtml(model.title)}</h3><p>${escapeHtml(model.guidance)}</p>${model.fields.map((field) => `<label>${escapeHtml(field.label)}<textarea rows="2" data-format-field="${escapeHtml(field.name)}" placeholder="${escapeHtml(field.placeholder)}">${escapeHtml(current[field.name] || '')}</textarea></label>`).join('')}</section>`;
  document.querySelectorAll('[data-format-field]').forEach((field) => field.addEventListener('input', () => { formatDetails[formatId] ||= {}; formatDetails[formatId][field.dataset.formatField] = field.value; save(); }));
}

function renderAlternatives() {
  const format = values().selectedFormat;
  const objectiveFormats = ['retrieval', 'multiple-choice', 'two-tier'];
  $('#alternatives-block').hidden = !objectiveFormats.includes(format);
  $('#item-editor-title').textContent = objectiveFormats.includes(format) ? 'Construção da questão' : 'Construção da proposta';
  $('#alternatives').innerHTML = alternatives.map((alternative, index) => `<div class="alternative"><label class="correct-radio" title="Marcar como correta"><input type="radio" name="correctAlternative" value="${index}" ${alternative.correct ? 'checked' : ''}></label><label>Alternativa ${String.fromCharCode(65 + index)}<input data-alt-text="${index}" value="${escapeHtml(alternative.text)}"></label><label>Erro ou concepção que revela<input data-alt-misconception="${index}" value="${escapeHtml(alternative.misconception)}" ${alternative.correct ? 'disabled placeholder="Resposta correta"' : ''}></label></div>`).join('');
  document.querySelectorAll('[data-alt-text]').forEach((input) => input.addEventListener('input', () => { alternatives[Number(input.dataset.altText)].text = input.value; renderValidation(); save(); }));
  document.querySelectorAll('[data-alt-misconception]').forEach((input) => input.addEventListener('input', () => { alternatives[Number(input.dataset.altMisconception)].misconception = input.value; renderValidation(); save(); }));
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
  save();
});
form.querySelectorAll('[name="knowledge"]').forEach((control) => control.addEventListener('change', updateObjective));
form.elements.bloom.addEventListener('change', () => form.elements.bloom.dataset.edited = 'true');
stepButtons.forEach((button) => button.addEventListener('click', () => { step = Number(button.dataset.step); renderStep(); }));
$('#back-button').addEventListener('click', () => { step = Math.max(1, step - 1); renderStep(); });
$('#next-button').addEventListener('click', () => { if (step < 4) { step += 1; renderStep(); } else { save(); toast('Projeto salvo neste dispositivo.'); } });
$('#add-alternative').addEventListener('click', () => { if (alternatives.length >= 4) return toast('Use três ou quatro alternativas, conforme a recomendação técnica.'); alternatives.push({ text: '', correct: false, misconception: '' }); renderAlternatives(); });
$('#generate-draft').addEventListener('click', () => {
  const draft = buildItemDraft(values());
  form.elements.activityTitle.value = draft.title;
  form.elements.stem.value = draft.stem;
  form.elements.wrongFeedback.value = draft.feedbackWrong;
  form.elements.correctFeedback.value = draft.feedbackCorrect;
  renderValidation();
  renderFormatEditor();
  save();
  toast('Proposta criada para revisão docente.');
});
$('#fill-instructions').addEventListener('click', () => { renderInstructions(true); save(); toast('Instruções preenchidas com base no projeto.'); });
$('#copy-button').addEventListener('click', async () => { await navigator.clipboard.writeText(previewPlainText()); toast('Instruções copiadas para colar no Moodle.'); });
$('#print-button').addEventListener('click', () => window.print());
$('#reset-button').addEventListener('click', () => { localStorage.removeItem(storageKey); location.reload(); });

restore();
updateObjective();
renderStep();
