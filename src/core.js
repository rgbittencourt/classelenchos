import { evidenceBase, formatCatalog, processCatalog } from './knowledge.js';

const normalize = (text = '') => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('pt-BR');
const sentence = (text = '') => text.trim().replace(/^[A-ZÁÀÂÃÉÊÍÓÔÕÚÇ]/, (letter) => letter.toLocaleLowerCase('pt-BR')).replace(/[.!?]+$/, '');
const misconceptionIdea = (text = '') => {
  const quoted = text.match(/[“"]([^”"]+)[”"]/);
  return sentence(quoted?.[1] || text.split(/[.;]/)[0] || 'uma interpretação frequente, mas incompleta');
};
export const bloomByVerb = Object.fromEntries(Object.entries(processCatalog).flatMap(([process, data]) => data.verbs.map((verb) => [verb, process])));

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

export function getFormatEditorModel(formatId = 'multiple-choice') {
  const [title, guidance, fields] = editorModels[formatId] || editorModels['multiple-choice'];
  return { title, guidance, fields: fields.map(([name, label, placeholder]) => ({ name, label, placeholder })) };
}

export function getDestinationGuidance(tool = '', moment = 'Assíncrono') {
  if (tool === 'Interlúdio (H5P)') return { name: 'Interlúdio', url: 'https://github.com/rgbittencourt/interludio', action: 'Conhecer e baixar o Interlúdio', note: 'Monte e teste a atividade H5P no navegador; depois exporte o pacote para o Moodle. O conteúdo permanece no seu dispositivo até a exportação.' };
  if (tool === 'Uhuu!') return { name: 'Uhuu!', url: 'https://github.com/rgbittencourt/TEDhoot', action: 'Abrir o projeto Uhuu!', note: moment === 'Síncrono' ? 'Use para uma rodada síncrona de baixo risco. Não premie velocidade e reserve tempo suficiente para pensar.' : 'O Uhuu! funciona melhor em encontro síncrono. Se mantiver o momento assíncrono, prefira Interlúdio ou Questionário do Moodle.' };
  return null;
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
    ['Quando e quanto', state.studentWhen || `Reserve cerca de ${state.duration || '30 minutos'}. O prazo será informado no ambiente da atividade; se precisar de apoio ou adaptação, procure o professor antes do encerramento.`],
    ['Como será avaliado', state.studentCriteria || (state.graded ? 'A atividade vale nota. A avaliação observará o alinhamento ao objetivo, o uso de evidências, a clareza do raciocínio e a revisão da resposta.' : 'A atividade não vale nota. Ela será usada para orientar o feedback e a retomada do conteúdo; errar faz parte do diagnóstico e você poderá rever sua resposta.')],
    ['Exemplo', state.studentExample || 'Uma boa resposta não apenas afirma uma conclusão. Ela apresenta a ideia central, mostra uma evidência concreta e explica por que essa evidência sustenta a conclusão.'],
    ['Retorno', state.studentFeedback || 'O retorno indicará o que sua resposta já demonstra, o ponto que precisa de atenção e uma ação concreta para avançar. Quando houver nova tentativa, use esse retorno para revisar o raciocínio.'],
    ['Dúvidas e acessibilidade', state.studentAccess || `Se a proposta não estiver clara, pergunte no canal de dúvidas.${barriers.length ? ` Estão previstas as seguintes condições de acesso: ${barriers.join(', ')}.` : ' Se precisar de mais tempo, apoio de leitura ou outro modo de resposta, converse com o professor.'}`]
  ];
  return { title, fields: fields.map(([label, text]) => [label, humanizeText(text)]), source: evidenceBase.transparency };
}

export function reviewHumanization(text = '') {
  const findings = [];
  if (/\bdeverá|proceda|realize a elaboração\b/i.test(text)) findings.push('Troque comandos burocráticos por verbos diretos.');
  if (/\bparabéns\b/i.test(text)) findings.push('Reconheça o que a resposta demonstra, sem elogio genérico.');
  if (/\bfraco|incapaz|inteligente|excelente aluno\b/i.test(text)) findings.push('Comente a tarefa ou o processo, nunca rotule a pessoa.');
  if (text.split(/\s+/).length > 80) findings.push('Divida o texto em passos ou frases menores.');
  return findings;
}
