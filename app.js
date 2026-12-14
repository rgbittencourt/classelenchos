import { analyzeObjective, inferObjective, rankFormats, validateItem, buildStudentInstructions, buildItemDraft, reviewHumanization, getFormatEditorModel, getDestinationGuidance } from './src/core.js';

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
