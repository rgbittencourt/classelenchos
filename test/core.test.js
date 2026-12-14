import test from 'node:test';
import assert from 'node:assert/strict';
import { inferObjective, rankFormats, validateItem, buildStudentInstructions } from '../src/core.js';

test('infere o nível de Bloom a partir do verbo do objetivo', () => {
  assert.deepEqual(inferObjective('Argumentar com base em evidências'), { verb: 'argumentar', bloom: 'Avaliar' });
});

test('não recomenda quiz cronometrado quando há tempo ampliado', () => {
  const quiz = rankFormats({ bloom: 'Entender', barriers: ['Tempo ampliado'], purpose: 'Formativa' }).find((f) => f.id === 'quiz');
  assert.match(quiz.warning, /Não indicado/);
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
