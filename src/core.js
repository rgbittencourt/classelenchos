import { evidenceBase, formatCatalog, processCatalog } from './knowledge.js';

const normalize = (text = '') => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('pt-BR');
const sentence = (text = '') => text.trim().replace(/^[A-ZÁÀÂÃÉÊÍÓÔÕÚÇ]/, (letter) => letter.toLocaleLowerCase('pt-BR')).replace(/[.!?]+$/, '');
const misconceptionIdea = (text = '') => {
  const quoted = text.match(/[“"]([^”"]+)[”"]/);
  return sentence(quoted?.[1] || text.split(/[.;]/)[0] || 'uma interpretação frequente, mas incompleta');
};
export const bloomByVerb = Object.fromEntries(Object.entries(processCatalog).flatMap(([process, data]) => data.verbs.map((verb) => [verb, process])));

export function normalizeProjectSnapshot(snapshot = {}) {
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

export function inferObjective(text = '') {
  const normalized = normalize(text);
  const verb = Object.keys(bloomByVerb).find((candidate) => new RegExp(`\\b${candidate}\\b`, 'i').test(normalized)) || normalized.match(/[a-z]+/)?.[0] || '';
  return { verb, bloom: bloomByVerb[verb] || 'Entender' };
}

export function analyzeObjective(text = '', knowledge = 'Conceitual') {
  const inferred = inferObjective(text);
  const issues = [];
  if (!text.trim()) issues.push('Escreva o que o estudante deverá demonstrar.');
  if (!bloomByVerb[inferred.verb]) issues.push('Use um verbo observável, como explicar, aplicar, analisar, argumentar ou criar.');
  if (text.trim().split(/\s+/).length < 5) issues.push('Acrescente o conteúdo ou a situação em que a aprendizagem será demonstrada.');
  if (/\b(compreender|aprender|conhecer|saber|entender)\b/i.test(text)) issues.push('O verbo é amplo; descreva o que o estudante fará para tornar a aprendizagem visível.');
  return { ...inferred, knowledge, evidence: processCatalog[inferred.bloom].evidence, issues, quality: issues.length ? 'revisar' : 'claro' };
}

export function assessUseMode(state = {}) {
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

export function rankFormats({ bloom, barriers = [], purpose = 'Formativa', knowledge = 'Conceitual', moment = 'Assíncrono' }) {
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

export function validateItem(item, bloom = 'Entender') {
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

export function humanizeText(text = '') {
  return text.replace(/\b[oO] estudante deverá proceder à leitura de\b/g, 'Leia').replace(/\b[oO] aluno deverá proceder à leitura de\b/g, 'Leia').replace(/\b[oO] aluno\b/g, 'você').replace(/\b[oO] estudante deverá\b/g, 'você vai').replace(/\bdeverá\b/g, 'vai').replace(/\bproceda à leitura de\b/gi, 'leia').replace(/\brealize a elaboração de\b/gi, 'elabore').replace(/\bresposta incorreta\b/gi, 'esta resposta ainda não explica completamente a situação').replace(/\bparabéns[!,. ]*/gi, '').replace(/\s{2,}/g, ' ').trim();
}

export function buildFeedback({ correct = false, misconception = '', objective = '', evidence = '', nextStep = '' } = {}) {
  const goal = objective ? `A meta é ${sentence(objective)}.` : 'Retome o objetivo da atividade.';
  if (correct) return humanizeText(`${goal} Sua resposta apresenta o elemento central esperado${evidence ? `: ${sentence(evidence)}` : ''}. ${nextStep || 'Agora explique o raciocínio usado e verifique se ele também funciona em outra situação.'}`);
  const reading = misconception ? `Sua escolha sugere a ideia de que ${misconceptionIdea(misconception)}.` : 'Sua resposta mostra uma parte do caminho, mas ainda deixa um ponto sem explicação.';
  return humanizeText(`${goal} ${reading} ${nextStep || 'Volte à evidência principal, compare-a com sua resposta e tente novamente explicando o que mudou no seu raciocínio.'}`);
}

export function buildItemDraft(state = {}) {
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

export function buildQuestionSet(state = {}, requestedCount = 5) {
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

export function educationalTextFromJson(value) {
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

export function getFormatEditorModel(formatId = 'multiple-choice') {
  const [title, guidance, fields] = editorModels[formatId] || editorModels['multiple-choice'];
  return { title, guidance, fields: fields.map(([name, label, placeholder]) => ({ name, label, placeholder })) };
}

export function getDestinationGuidance(tool = '', moment = 'Assíncrono') {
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
export function estimateActivityTime(formatId = 'multiple-choice', inputs = {}) {
  const model = timeModels[formatId] || timeModels['multiple-choice'];
  const normalized = Object.fromEntries(model.fields.map(([name, , fallback]) => [name, Number.isFinite(Number(inputs[name])) && Number(inputs[name]) >= 0 ? Number(inputs[name]) : fallback]));
  const [eia, ela] = model.calculate(normalized).map(roundHours);
  return { fields: model.fields.map(([name, label, defaultValue, options]) => ({ name, label, defaultValue, options })), values: normalized, eia, ela, total: roundHours(eia + ela), note: model.note, source: 'Planilha brasileira adaptada por Rogério Bittencourt, com fundamento no HIA Estimator da Penn State' };
}

const component = (group, label, fields, calculate, note) => ({ group, label, fields: fields.map(([name, fieldLabel, defaultValue, options]) => ({ name, label: fieldLabel, defaultValue, options })), calculate, note });
export const timeComponentCatalog = {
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

export function estimateTimeComponent(componentId, inputs = {}) {
  const model = timeComponentCatalog[componentId] || timeComponentCatalog.custom;
  const values = Object.fromEntries(model.fields.map((field) => [field.name, Number.isFinite(Number(inputs[field.name])) && Number(inputs[field.name]) >= 0 ? Number(inputs[field.name]) : field.defaultValue]));
  const [eia, ela] = model.calculate(values).map(roundHours);
  return { id: componentId, group: model.group, label: model.label, fields: model.fields, values, eia, ela, total: roundHours(eia + ela), note: model.note };
}

export function parseAvailableMinutes(text = '') {
  const normalized = String(text).toLocaleLowerCase('pt-BR').replace(',', '.');
  const hours = Number(normalized.match(/(\d+(?:\.\d+)?)\s*h/)?.[1] || 0);
  const compactMinutes = normalized.match(/\d+(?:\.\d+)?\s*h\s*(\d{1,2})/)?.[1];
  const minutes = Number(compactMinutes || normalized.match(/(\d+)\s*min/)?.[1] || 0);
  if (!hours && !minutes) return null;
  return Math.round(hours * 60 + minutes);
}

export function assessTimeFit(durationText = '', totalHours = 0) {
  const availableMinutes = parseAvailableMinutes(durationText);
  const estimatedMinutes = Math.round(Math.max(0, totalHours) * 60);
  if (availableMinutes === null) return { status: 'unknown', availableMinutes: null, estimatedMinutes, differenceMinutes: null, message: 'Informe o tempo disponível com horas ou minutos para comparar a carga planejada.' };
  const differenceMinutes = estimatedMinutes - availableMinutes;
  if (differenceMinutes > 0) return { status: 'over', availableMinutes, estimatedMinutes, differenceMinutes, message: `A atividade ultrapassa o tempo disponível em cerca de ${differenceMinutes} minutos. Reduza a carga ou distribua-a em mais de um momento.` };
  return { status: 'within', availableMinutes, estimatedMinutes, differenceMinutes, message: `A estimativa cabe no tempo informado, com margem aproximada de ${Math.abs(differenceMinutes)} minutos.` };
}

export function buildStudentInstructions(state) {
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

export function buildUsePlan(state = {}) {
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

export function buildInterpretationGuide(state = {}) {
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

export function reviewHumanization(text = '') {
  const findings = [];
  if (/\bdeverá|proceda|realize a elaboração\b/i.test(text)) findings.push('Troque comandos burocráticos por verbos diretos.');
  if (/\bparabéns\b/i.test(text)) findings.push('Reconheça o que a resposta demonstra, sem elogio genérico.');
  if (/\bfraco|incapaz|inteligente|excelente aluno\b/i.test(text)) findings.push('Comente a tarefa ou o processo, nunca rotule a pessoa.');
  if (text.split(/\s+/).length > 80) findings.push('Divida o texto em passos ou frases menores.');
  return findings;
}

const xmlEscape = (value = '') => String(value).replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[character]);

export function buildMoodleXml(state = {}) {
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

export function buildMoodleGift(state = {}) {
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

export function buildZip(files = {}) {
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

export function buildH5pPackage(state = {}) {
  const alternatives = (state.alternatives || []).filter((alternative) => alternative.text?.trim());
  const isChoice = ['retrieval', 'multiple-choice', 'two-tier', 'confidence', 'peer-instruction'].includes(state.selectedFormat) && alternatives.length >= 2;
  const content = isChoice ? { question: state.stem || '', answers: alternatives.map((alternative) => ({ text: alternative.text, correct: Boolean(alternative.correct), tipsAndFeedback: { tip: alternative.misconception || '', chosenFeedback: alternative.feedback || '' } })), behaviour: { enableRetry: state.mode !== 'Certificar', enableSolutionsButton: state.mode !== 'Certificar' } } : { taskDescription: state.stem || '', placeholderText: 'Escreva sua resposta mostrando o raciocínio e as evidências utilizadas.', solution: { introduction: state.correctFeedback || 'Compare sua resposta com os critérios apresentados.' } };
  const library = isChoice ? { machineName: 'H5P.MultiChoice', majorVersion: '1', minorVersion: '16' } : { machineName: 'H5P.Essay', majorVersion: '1', minorVersion: '5' };
  const metadata = { title: state.activityTitle || 'Atividade ClassElenchos', language: 'pt-BR', mainLibrary: library.machineName, embedTypes: ['div'], preloadedDependencies: [library] };
  return buildZip({ 'h5p.json': JSON.stringify(metadata, null, 2), 'content/content.json': JSON.stringify(content, null, 2) });
}

export function buildScormPackage(state = {}) {
  const title = xmlEscape(state.activityTitle || 'Atividade ClassElenchos');
  const instruction = buildStudentInstructions(state);
  const body = instruction.fields.map(([label, text]) => `<section><h2>${xmlEscape(label)}</h2><p>${xmlEscape(text).replace(/\n/g, '<br>')}</p></section>`).join('');
  const manifest = `<?xml version="1.0" encoding="UTF-8"?><manifest identifier="classelenchos" version="1.2" xmlns="http://www.imsproject.org/xsd/imscp_rootv1p1p2" xmlns:adlcp="http://www.adlnet.org/xsd/adlcp_rootv1p2"><organizations default="ORG"><organization identifier="ORG"><title>${title}</title><item identifier="ITEM" identifierref="RES"><title>${title}</title></item></organization></organizations><resources><resource identifier="RES" type="webcontent" adlcp:scormtype="sco" href="index.html"><file href="index.html"/></resource></resources></manifest>`;
  const html = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${title}</title><style>body{max-width:780px;margin:40px auto;padding:0 20px;font:16px/1.55 system-ui;color:#18324a}h1{font-family:Georgia,serif}section{border-top:1px solid #dce3e8;padding:12px 0}h2{font-size:16px}</style></head><body><h1>${title}</h1><p>${xmlEscape(state.stem || '')}</p>${body}<script>try{var api=window.parent.API;if(api){api.LMSInitialize('');api.LMSSetValue('cmi.core.lesson_status','completed');api.LMSCommit('');}}catch(e){}</script></body></html>`;
  return buildZip({ 'imsmanifest.xml': manifest, 'index.html': html });
}

export function buildSpacingSchedule(startDate, mode = 'Aprender') {
  const start = startDate ? new Date(`${startDate}T12:00:00`) : new Date();
  const offsets = mode === 'Certificar' ? [7, 21] : [1, 7, 21];
  return offsets.map((days, index) => {
    const date = new Date(start);
    date.setDate(date.getDate() + days);
    return { days, date: date.toISOString().slice(0, 10), label: index === 0 ? 'Primeira retomada' : index === offsets.length - 1 ? 'Verificação de transferência' : 'Recuperação espaçada', guidance: index === offsets.length - 1 ? 'Use uma situação nova que exija o mesmo objetivo.' : 'Use uma pergunta equivalente, sem repetir literalmente o item.' };
  });
}

export function buildClassPuenteManifest(state = {}) {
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
