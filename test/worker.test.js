import test from 'node:test';
import assert from 'node:assert/strict';
import { buildPrompt, validateRequest } from '../worker/index.js';

const valid = { count: 5, sourceMaterial: 'Um conteúdo-base suficientemente extenso, com conceitos, relações, evidências e exemplos para sustentar questões sem invenção externa.', objective: 'analisar evidências', bloom: 'Analisar', selectedFormat: 'multiple-choice', purpose: 'Formativa', optionCount: 5 };

test('serviço exige conteúdo-base substancial', () => assert.match(validateRequest({ ...valid, sourceMaterial: 'curto' }), /80 caracteres/));
test('serviço aceita tema e tópicos sem alegar alinhamento ao material', () => {
  const titleOnly = { ...valid, sourceMode: 'titles', topic: 'Fotossíntese', topics: 'Clorofila', sourceMaterial: 'Fotossíntese\nClorofila' };
  assert.equal(validateRequest(titleOnly), '');
  assert.match(buildPrompt(titleOnly), /somente títulos e tópicos/);
  assert.match(buildPrompt(titleOnly), /profundidade, vocabulário e gabarito precisam ser conferidos/);
});
test('serviço limita o conjunto a vinte questões', () => assert.match(validateRequest({ ...valid, count: 21 }), /1 e 20/));
test('prompt identifica conteúdo vindo do ClassAcervo', () => assert.match(buildPrompt({ ...valid, sourceMode: 'acervo' }), /selecionado no ClassAcervo/));
test('prompt exige até cinco alternativas e feedback por distrator', () => {
  const prompt = buildPrompt(valid);
  assert.match(prompt, /entre 2 e 5 alternativas/);
  assert.match(prompt, /cada distrator.*feedback próprio/);
  assert.match(prompt, /verdadeiro\/falso/);
});
