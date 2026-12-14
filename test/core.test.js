import test from 'node:test';
import assert from 'node:assert/strict';
import { analyzeObjective, inferObjective, rankFormats, validateItem, buildStudentInstructions, buildFeedback, buildItemDraft, humanizeText, reviewHumanization, getFormatEditorModel, getDestinationGuidance } from '../src/core.js';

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
