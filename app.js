import { analyzeObjective, inferObjective, rankFormats, validateItem, buildStudentInstructions, buildItemDraft, buildQuestionSet, reviewHumanization, getFormatEditorModel, getDestinationGuidance, estimateActivityTime, timeComponentCatalog, estimateTimeComponent, assessTimeFit, normalizeProjectSnapshot, buildMoodleXml, buildUsePlan, assessUseMode, buildMoodleGift, buildH5pPackage, buildScormPackage, buildSpacingSchedule, buildClassPuenteManifest, buildInterpretationGuide } from './src/core.js';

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
