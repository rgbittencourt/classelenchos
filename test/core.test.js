import test from 'node:test';
import assert from 'node:assert/strict';
import { analyzeObjective, inferObjective, rankFormats, validateItem, buildStudentInstructions, buildFeedback, buildItemDraft, buildQuestionSet, humanizeText, reviewHumanization, getFormatEditorModel, getDestinationGuidance, estimateActivityTime, estimateTimeComponent, parseAvailableMinutes, assessTimeFit, normalizeProjectSnapshot, buildMoodleXml, buildUsePlan, assessUseMode, buildMoodleGift, buildH5pPackage, buildScormPackage, buildSpacingSchedule, buildClassPuenteManifest, buildInterpretationGuide, educationalTextFromJson } from '../src/core.js';

test('infere o nível de Bloom a partir do verbo do objetivo', () => {
  assert.deepEqual(inferObjective('Argumentar com base em evidências'), { verb: 'argumentar', bloom: 'Avaliar' });
});

test('não recomenda quiz cronometrado quando há tempo ampliado', () => {
  const quiz = rankFormats({ bloom: 'Entender', barriers: ['Tempo ampliado'], purpose: 'Formativa' }).find((f) => f.id === 'retrieval');
  assert.match(quiz.warning, /Evite cronômetro/);
});

test('verificador acusa distrator sem concepção associada', () => {
  const checks = validateItem({ stem: 'Qual alternativa explica melhor este fenômeno?', alternatives: [
    { text: 'Resposta correta', correct: true, misconception: '' },
    { text: 'Distrator um', correct: false, misconception: '' },
    { text: 'Distrator dois', correct: false, misconception: 'Confusão conceitual' }
  ]}, 'Entender');
  assert.equal(checks.find((c) => c.text.includes('distrator')).ok, false);
});

test('gera os oito campos de instruções ao estudante', () => {
  assert.equal(buildStudentInstructions({ objective: 'analisar um caso' }).fields.length, 8);
});

test('analisa objetivo pela evidência e não apenas pelo verbo', () => {
  const analysis = analyzeObjective('argumentar com base em evidências sobre a decisão proposta', 'Conceitual');
  assert.equal(analysis.bloom, 'Avaliar');
  assert.match(analysis.evidence, /posição com critérios/);
  assert.deepEqual(analysis.issues, []);
});

test('avisa quando o objetivo usa verbo amplo e não observável', () => {
  assert.ok(analyzeObjective('compreender o conteúdo da aula').issues.length >= 1);
});

test('feedback descreve meta, interpretação e próximo passo sem julgar a pessoa', () => {
  const feedback = buildFeedback({ objective: 'explicar a relação entre causa e efeito', misconception: 'que coincidência prova causalidade' });
  assert.match(feedback, /A meta é/);
  assert.match(feedback, /Sua escolha sugere/);
  assert.match(feedback, /tente novamente/);
  assert.doesNotMatch(feedback, /fraco|incapaz|parabéns/i);
});

test('humanização remove burocratês e elogio genérico', () => {
  assert.equal(humanizeText('O estudante deverá proceder à leitura de o texto. Parabéns!'), 'Leia o texto.');
  assert.deepEqual(reviewHumanization('Sua resposta mostra a evidência principal.'), []);
});

test('rascunho muda conforme o formato escolhido', () => {
  const forum = buildItemDraft({ selectedFormat: 'forum', course: 'História', objective: 'argumentar com evidências' });
  const caseItem = buildItemDraft({ selectedFormat: 'case', objective: 'analisar uma decisão' });
  assert.match(forum.stem, /posição você defenderia/);
  assert.match(caseItem.stem, /O que você recomendaria/);
});

test('cria um conjunto com quantidade escolhida e variedade cognitiva', () => {
  const questions = buildQuestionSet({ selectedFormat: 'multiple-choice', objective: 'analisar evidências', sourceMaterial: 'Este conteúdo-base apresenta conceitos, dados, relações e exemplos suficientes para orientar a elaboração.' }, 6);
  assert.equal(questions.length, 6);
  assert.equal(new Set(questions.map((question) => question.title.replace(/^\d+\. /, ''))).size, 6);
  assert.ok(questions.every((question) => question.alternatives.length === 3));
});

test('não inventa questões sem conteúdo-base', () => {
  assert.throws(() => buildQuestionSet({ objective: 'analisar evidências', sourceMaterial: 'pouco' }, 5), /conteúdo-base/);
});

test('permite roteiro geral baseado somente em tema e tópicos', () => {
  const items = buildQuestionSet({ sourceMode: 'titles', topic: 'Fotossíntese', topics: 'Clorofila', objective: 'explicar transformações de energia' }, 2);
  assert.equal(items.length, 2);
  assert.match(items[0].sourceAnchor, /Fotossíntese/);
});

test('extrai texto pedagógico de JSON e ignora campos sensíveis', () => {
  const text = educationalTextFromJson({ title: 'Unidade 1', blocks: [{ text: 'Conceito trabalhado em aula.' }], token: 'segredo', image: 'base64' });
  assert.match(text, /Unidade 1/);
  assert.match(text, /Conceito trabalhado/);
  assert.doesNotMatch(text, /segredo|base64/);
});

test('transforma concepção citada em frase natural', () => {
  const draft = buildItemDraft({ selectedFormat: 'multiple-choice', misconceptions: '“Se eu reli, vou lembrar.” Confunde familiaridade com domínio.', objective: 'explicar a prática de recuperação' });
  assert.match(draft.stem, /considera que se eu reli, vou lembrar/);
  assert.doesNotMatch(draft.stem, /Confunde familiaridade/);
});

test('oferece campos próprios para diálogo socrático e questão de dois níveis', () => {
  assert.deepEqual(getFormatEditorModel('forum').fields.map((field) => field.name), ['forumRoles', 'forumReplyRule', 'forumMediation']);
  assert.ok(getFormatEditorModel('two-tier').fields.some((field) => field.name === 'levelTwoCorrectReason'));
});

test('explica o uso pedagógico de Interlúdio e Uhuu sem confundi-los', () => {
  assert.match(getDestinationGuidance('Interlúdio (H5P)').note, /H5P/);
  assert.match(getDestinationGuidance('Uhuu!', 'Assíncrono').note, /síncrono/);
});

test('encaminha critérios ao aplicativo Rubricas sem duplicar sua função', () => {
  const guidance = getDestinationGuidance('Rubricas INOVALAB');
  assert.equal(guidance.url, 'https://rubricas-inovalab.pages.dev/');
  assert.match(guidance.note, /detalha níveis e descritores/);
  assert.ok(rankFormats({ bloom: 'Criar' }).find((format) => format.id === 'discursive').tools.includes('Rubricas INOVALAB'));
});

test('calcula tempo total como soma de EIA e ELA', () => {
  const quiz = estimateActivityTime('retrieval', { items: 10, minutesPerItem: 2 });
  assert.equal(quiz.eia, 20 / 60);
  assert.equal(quiz.ela, 20 / 60);
  assert.equal(quiz.total, 40 / 60);
});

test('diferencia fórum com e sem respostas obrigatórias', () => {
  assert.deepEqual(estimateActivityTime('forum', { discussions: 1, repliesRequired: 1 }), expectTime(1, 1, 2));
  assert.deepEqual(estimateActivityTime('forum', { discussions: 1, repliesRequired: 0 }), expectTime(.5, 1, 1.5));
});

test('usa os coeficientes brasileiros da planilha para leituras', () => {
  const indicada = estimateTimeComponent('popularReading', { words: 273, pages: 2 });
  const academica = estimateTimeComponent('academicReading', { words: 173, pages: 1 });
  assert.equal(indicada.ela, 4 / 60);
  assert.equal(academica.ela, 3 / 60);
});

test('calcula exercícios, projetos e avaliações da planilha', () => {
  assert.deepEqual(pickTime(estimateTimeComponent('problemSolving', { count: 2, pages: 3 })), { eia: 2, ela: 12, total: 14 });
  assert.deepEqual(pickTime(estimateTimeComponent('groupProject', { count: 1, weeks: 2, size: 2 })), { eia: 4, ela: 10, total: 14 });
  assert.deepEqual(pickTime(estimateTimeComponent('quiz', { count: 2, minutes: 30 })), { eia: 1, ela: 1, total: 2 });
});

test('compara a carga calculada com o tempo informado pelo professor', () => {
  assert.equal(parseAvailableMinutes('1h30 na semana'), 90);
  assert.equal(parseAvailableMinutes('45 minutos'), 45);
  assert.equal(assessTimeFit('1h30 na semana', 2).status, 'over');
  assert.equal(assessTimeFit('2h', 1.5).status, 'within');
});

test('leva o tempo calculado para a instrução do estudante', () => {
  const instructions = buildStudentInstructions({ objective: 'analisar um caso', estimatedTimeLabel: '1h20min' });
  assert.match(instructions.fields.find(([label]) => label === 'Quando e quanto')[1], /1h20min/);
});

test('oferece escolhas humanizadas nos parâmetros categóricos', () => {
  assert.deepEqual(estimateActivityTime('forum').fields.find((field) => field.name === 'repliesRequired').options, [[1, 'Sim'], [0, 'Não']]);
  assert.deepEqual(estimateTimeComponent('groupProject').fields.find((field) => field.name === 'size').options.map((option) => option[1]), ['Pequeno', 'Médio', 'Grande']);
});

test('normaliza um projeto portátil e migra o identificador antigo do quiz', () => {
  const project = normalizeProjectSnapshot({ schemaVersion: 1, step: 9, selectedFormat: 'quiz', data: { course: 'História', timeComponents: [{ id: 'academicReading' }] }, alternatives: [{ text: 'A', correct: true }] });
  assert.equal(project.step, 4);
  assert.equal(project.selectedFormat, 'retrieval');
  assert.equal(project.data.selectedFormat, 'retrieval');
  assert.equal(project.data.timeComponents[0].id, 'academicReading');
});

test('recusa arquivo que não representa um projeto do ClassElenchos', () => {
  assert.throws(() => normalizeProjectSnapshot({ selectedFormat: 'forum' }), /projeto válido/);
  assert.throws(() => normalizeProjectSnapshot({ data: {}, selectedFormat: 'desconhecido' }), /não é reconhecido/);
});

test('exporta questão objetiva com gabarito e feedback em Moodle XML', () => {
  const xml = buildMoodleXml({ selectedFormat: 'multiple-choice', activityTitle: 'Causa e evidência', stem: 'Qual explicação é sustentada pelas evidências?', alternatives: [{ text: 'A primeira <hipótese>', correct: true }, { text: 'A segunda', correct: false }], correctFeedback: 'A evidência sustenta essa relação.', wrongFeedback: 'Compare novamente as duas evidências.' });
  assert.match(xml, /question type="multichoice"/);
  assert.match(xml, /answer fraction="100"/);
  assert.match(xml, /A primeira &lt;hipótese&gt;/);
  assert.match(xml, /Compare novamente as duas evidências/);
});

test('exporta todas as questões do conjunto no mesmo Moodle XML', () => {
  const xml = buildMoodleXml({ selectedFormat: 'multiple-choice', questions: [
    { title: 'Questão 1', stem: 'Primeira?', alternatives: [{ text: 'A', correct: true }, { text: 'B', correct: false }] },
    { title: 'Questão 2', stem: 'Segunda?', alternatives: [{ text: 'C', correct: false }, { text: 'D', correct: true }] }
  ] });
  assert.equal((xml.match(/question type="multichoice"/g) || []).length, 2);
  assert.match(xml, /Questão 1/);
  assert.match(xml, /Questão 2/);
});

test('prioriza o feedback específico de cada alternativa no Moodle XML', () => {
  const xml = buildMoodleXml({ selectedFormat: 'multiple-choice', stem: 'Escolha e justifique.', alternatives: [{ text: 'A', correct: true, feedback: 'Feedback exclusivo da alternativa A.' }, { text: 'B', correct: false, feedback: 'Feedback exclusivo da alternativa B.' }], correctFeedback: 'Geral correto', wrongFeedback: 'Geral incorreto' });
  assert.match(xml, /Feedback exclusivo da alternativa A/);
  assert.match(xml, /Feedback exclusivo da alternativa B/);
  assert.doesNotMatch(xml, /Geral correto|Geral incorreto/);
});

test('exporta questão e feedback no formato Moodle GIFT', () => {
  const gift = buildMoodleGift({ selectedFormat: 'multiple-choice', activityTitle: 'Raciocínio', stem: 'Qual opção se sustenta?', alternatives: [{ text: 'A', correct: true, feedback: 'Relação consistente.' }, { text: 'B', correct: false, feedback: 'Compare as evidências.' }] });
  assert.match(gift, /::Raciocínio::/);
  assert.match(gift, /=A#Relação consistente/);
  assert.match(gift, /~B#Compare as evidências/);
});

test('gera pacotes ZIP H5P e SCORM no navegador', () => {
  const state = { selectedFormat: 'multiple-choice', activityTitle: 'Teste', stem: 'Questão', alternatives: [{ text: 'A', correct: true }, { text: 'B', correct: false }] };
  const h5p = buildH5pPackage(state);
  const scorm = buildScormPackage(state);
  assert.deepEqual([...h5p.slice(0, 4)], [80, 75, 3, 4]);
  assert.deepEqual([...scorm.slice(0, 4)], [80, 75, 3, 4]);
  assert.ok(h5p.length > 200);
  assert.ok(scorm.length > 500);
});

test('planeja retomadas espaçadas sem repetir literalmente o item', () => {
  const schedule = buildSpacingSchedule('2026-12-14', 'Aprender');
  assert.deepEqual(schedule.map((item) => item.date), ['2026-12-15', '2026-12-21', '2027-01-04']);
  assert.match(schedule[2].guidance, /situação nova/);
});

test('exporta contrato de atividade para o ClassPuente', () => {
  const manifest = buildClassPuenteManifest({ activityTitle: 'Análise de evidências', selectedFormat: 'case', objective: 'analisar evidências', mode: 'Aprender', scheduleStart: '2026-12-14', estimatedTime: 1.5 });
  assert.equal(manifest.schema, 'classpuente.activity.v1');
  assert.equal(manifest.activity.id, 'analise-de-evidencias');
  assert.equal(manifest.activity.estimatedMinutes, 90);
  assert.equal(manifest.activity.spacing.length, 3);
});

test('exporta propostas abertas como questão dissertativa do Moodle', () => {
  const xml = buildMoodleXml({ selectedFormat: 'forum', activityTitle: 'Debate', stem: 'Defenda uma posição com evidências.' });
  assert.match(xml, /question type="essay"/);
  assert.match(xml, /<responseformat>editor<\/responseformat>/);
});

test('preserva tipos verdadeiro-falso, resposta curta e associação no Moodle XML', () => {
  const trueFalse = buildMoodleXml({ selectedFormat: 'true-false', stem: 'Examine.', formatDetails: { 'true-false': { expectedJudgment: 'Falso', trueFeedback: 'Reveja a condição.', falseFeedback: 'Você identificou a exceção.' } } });
  const short = buildMoodleXml({ selectedFormat: 'short-answer', stem: 'Nomeie.', formatDetails: { 'short-answer': { acceptedAnswers: 'fotossíntese; fotossintese' } } });
  const matching = buildMoodleXml({ selectedFormat: 'matching', stem: 'Associe.', formatDetails: { matching: { matchingPairs: 'Conceito A -> Definição A\nConceito B -> Definição B' } } });
  assert.match(trueFalse, /question type="truefalse"/);
  assert.match(trueFalse, /answer fraction="100"[^>]*><text>false/);
  assert.match(trueFalse, /Reveja a condição/);
  assert.match(trueFalse, /Você identificou a exceção/);
  assert.match(short, /question type="shortanswer"/);
  assert.match(short, /fotossíntese/);
  assert.match(matching, /question type="matching"/);
  assert.match(matching, /<subquestion/);
});

test('gera plano formativo com evidência, ação e retomada', () => {
  const plan = buildUsePlan({ purpose: 'Formativa', bloom: 'Avaliar', misconceptions: 'Confunde opinião com evidência.' });
  assert.match(plan.evidence, /posição com critérios e evidências/);
  assert.match(plan.action, /nova tentativa/);
  assert.match(plan.returnMoment, /dias depois/);
});

test('distingue o uso diagnóstico do uso somativo', () => {
  assert.match(buildUsePlan({ purpose: 'Diagnóstica' }).decision, /Não transforme o diagnóstico em nota/);
  assert.match(buildUsePlan({ purpose: 'Somativa' }).decision, /certificação/);
});

test('inclui todos os formatos da matriz principal do artigo', () => {
  const ids = rankFormats({ bloom: 'Entender' }).map((format) => format.id);
  assert.ok(['true-false', 'fill-blanks', 'matching', 'crossword'].every((id) => ids.includes(id)));
});

test('inclui os formatos participativos e metacognitivos do artigo', () => {
  const ids = rankFormats({ bloom: 'Analisar', purpose: 'Formativa' }).map((format) => format.id);
  assert.ok(['peer-instruction', 'student-questions', 'confidence'].every((id) => ids.includes(id)));
  assert.ok(getFormatEditorModel('peer-instruction').fields.some((field) => field.name === 'peerSecondVote'));
  assert.ok(getFormatEditorModel('student-questions').fields.some((field) => field.name === 'studentQuestionReview'));
  assert.ok(getFormatEditorModel('confidence').fields.some((field) => field.name === 'confidenceFeedback'));
});

test('calcula tempo dos formatos participativos', () => {
  assert.equal(estimateActivityTime('peer-instruction', { rounds: 3, minutesPerRound: 8 }).total, .8);
  assert.equal(estimateActivityTime('student-questions', { questions: 2, minutesPerQuestion: 20 }).total, 4 / 3);
  assert.equal(estimateActivityTime('confidence', { items: 8, minutesPerItem: 3 }).total, .8);
});

test('oferece editores específicos para os novos formatos', () => {
  assert.deepEqual(getFormatEditorModel('true-false').fields.map((field) => field.name), ['statement', 'expectedJudgment', 'requiredJustification', 'trueFeedback', 'falseFeedback']);
  assert.ok(getFormatEditorModel('fill-blanks').fields.some((field) => field.name === 'acceptedAnswers'));
  assert.ok(getFormatEditorModel('matching').fields.some((field) => field.name === 'matchingPairs'));
  assert.ok(getFormatEditorModel('crossword').fields.some((field) => field.name === 'crosswordClues'));
});

test('inclui feedback por justificativa e por critério', () => {
  assert.ok(getFormatEditorModel('two-tier').fields.some((field) => field.name === 'levelTwoFeedbackMisconception'));
  assert.ok(getFormatEditorModel('discursive').fields.some((field) => field.name === 'rubricImprovement'));
  assert.ok(getFormatEditorModel('peer').fields.some((field) => field.name === 'peerCriterionFeedback'));
});

test('estima o tempo dos novos formatos sem usar códigos técnicos', () => {
  assert.equal(estimateActivityTime('true-false', { items: 4, minutesPerItem: 3 }).total, .4);
  assert.equal(estimateActivityTime('crossword', { items: 10, minutesPerItem: 1 }).total, 20 / 60);
});

test('desaconselha palavras cruzadas para certificação', () => {
  const crossword = rankFormats({ bloom: 'Lembrar', purpose: 'Somativa' }).find((format) => format.id === 'crossword');
  assert.match(crossword.warning, /Não use este formato para certificar/);
});

test('distingue os requisitos dos modos aprender e certificar', () => {
  const learning = assessUseMode({ mode: 'Aprender', graded: false, attempts: 'Repetível', spacingPlan: 'Em 1 semana' });
  const certification = assessUseMode({ mode: 'Certificar', graded: true, attempts: '1 tentativa', bankSize: 20, randomize: true });
  assert.ok(learning.checks.every((check) => check.ok));
  assert.ok(certification.checks.every((check) => check.ok));
});

test('explica antecipadamente o que a múltipla escolha pode revelar', () => {
  const guide = buildInterpretationGuide({ selectedFormat: 'multiple-choice', objective: 'analisar evidências', alternatives: [{ correct: true }, { correct: false, misconception: 'Confunde correlação com causalidade' }] });
  assert.match(guide.reveals, /raciocínio/);
  assert.ok(guide.analysis.some((item) => /frequência/.test(item)));
  assert.match(guide.misconceptions.join(' '), /correlação com causalidade/);
  assert.match(guide.limit, /não comprova aprendizagem/);
});

test('orienta leitura diferente para confiança, discursiva e instrução por pares', () => {
  assert.match(buildInterpretationGuide({ selectedFormat: 'confidence' }).analysis.join(' '), /alta confiança/);
  assert.match(buildInterpretationGuide({ selectedFormat: 'discursive' }).evidence, /rubrica/);
  assert.match(buildInterpretationGuide({ selectedFormat: 'peer-instruction' }).evidence, /duas respostas/);
});


function pickTime(value) {
  return { eia: value.eia, ela: value.ela, total: value.total };
}

function expectTime(eia, ela, total) {
  return { ...estimateActivityTime('forum'), eia, ela, total, values: { discussions: 1, repliesRequired: eia === 1 ? 1 : 0 } };
}
