export const bloomByVerb = {
  definir: 'Lembrar', listar: 'Lembrar', identificar: 'Lembrar', explicar: 'Entender', resumir: 'Entender',
  comparar: 'Entender', aplicar: 'Aplicar', calcular: 'Aplicar', demonstrar: 'Aplicar', analisar: 'Analisar',
  relacionar: 'Analisar', distinguir: 'Analisar', avaliar: 'Avaliar', argumentar: 'Avaliar', justificar: 'Avaliar',
  criar: 'Criar', elaborar: 'Criar', projetar: 'Criar', produzir: 'Criar'
};

export function inferObjective(text = '') {
  const normalized = text.toLocaleLowerCase('pt-BR');
  const verb = Object.keys(bloomByVerb).find((candidate) => new RegExp(`\\b${candidate}(?:r|ndo|do|da|dos|das)?\\b`, 'i').test(normalized))
    || normalized.match(/[a-záàâãéêíóôõúç]+/)?.[0] || '';
  return { verb, bloom: bloomByVerb[verb] || 'Entender' };
}

const formats = [
  { id: 'forum', title: 'Fórum socrático com papéis', processes: ['Analisar', 'Avaliar', 'Criar'], evidence: 'moderada', description: 'Postagem com evidência e réplicas que testam o argumento de colegas.', tools: ['Fórum do Moodle'], source: 'Bicalho e Oliveira (2012)' },
  { id: 'two-tier', title: 'Questão de dois níveis', processes: ['Entender', 'Aplicar', 'Analisar'], evidence: 'forte', description: 'Resposta e justificativa para revelar concepções alternativas.', tools: ['Questionário do Moodle', 'Interlúdio (H5P)', 'Papel / PDF'], source: 'Treagust e Haslam (1986)' },
  { id: 'case', title: 'Estudo de caso ou situação-problema', processes: ['Aplicar', 'Analisar', 'Avaliar'], evidence: 'moderada', description: 'Caso real ou verossímil seguido de perguntas encadeadas.', tools: ['Tarefa', 'Questionário do Moodle', 'Papel / PDF'], source: 'Ferraz e Belhot (2010)' },
  { id: 'quiz', title: 'Quiz de recuperação', processes: ['Lembrar', 'Entender'], evidence: 'forte', description: 'Prática curta, frequente e de baixo risco, com feedback imediato.', tools: ['Uhuu!', 'Interlúdio (H5P)', 'Questionário do Moodle'], source: 'Roediger e Karpicke (2006)' },
  { id: 'discursive', title: 'Discursiva com rubrica', processes: ['Analisar', 'Avaliar', 'Criar'], evidence: 'moderada', description: 'Produção autoral avaliada por critérios divulgados previamente.', tools: ['Tarefa', 'Fórum do Moodle', 'Papel / PDF'], source: 'Black e Wiliam (1998)' }
];

export function rankFormats({ bloom, barriers = [], purpose = 'Formativa' }) {
  return formats.map((format) => {
    let score = format.processes.includes(bloom) ? 3 : 0;
    let warning = '';
    if (format.id === 'quiz' && barriers.some((item) => /tempo ampliado|leitura/i.test(item))) {
      score -= 5;
      warning = 'Não indicado com cronômetro: conflita com a barreira informada.';
    }
    if (format.id === 'quiz' && purpose === 'Somativa') warning = 'Use banco de itens e sorteio; não dependa de velocidade.';
    if (format.id === 'forum' && purpose === 'Diagnóstica') score -= 1;
    return { ...format, score, warning };
  }).sort((a, b) => b.score - a.score);
}

export function validateItem(item, bloom = 'Entender') {
  const alternatives = item.alternatives.filter((a) => a.text.trim());
  const lengths = alternatives.map((a) => a.text.trim().length);
  const correct = alternatives.find((a) => a.correct);
  return [
    { ok: /[?.!]$/.test(item.stem.trim()) && item.stem.trim().length > 20, text: 'Enunciado contém a ideia central e está completo' },
    { ok: !/\\b(não|exceto|incorreta)\\b/i.test(item.stem), text: 'Enunciado evita formulação negativa' },
    { ok: alternatives.length >= 3 && alternatives.length <= 4, text: 'Há três ou quatro alternativas' },
    { ok: !alternatives.some((a) => /todas as anteriores|nenhuma das anteriores/i.test(a.text)), text: 'Alternativas sem “todas/nenhuma das anteriores”' },
    { ok: alternatives.filter((a) => a.correct).length === 1, text: 'Há exatamente uma resposta correta' },
    { ok: alternatives.every((a) => a.correct || a.misconception.trim()), text: 'Cada distrator está ligado a um erro plausível' },
    { ok: !correct || Math.max(...lengths, 0) <= correct.text.length * 1.35, text: 'A alternativa correta não se destaca pelo tamanho' },
    { ok: Boolean(bloom), text: `Item vinculado ao processo cognitivo ${bloom}` }
  ];
}

export function buildStudentInstructions(state) {
  const title = state.activityTitle || 'Atividade projetada';
  return {
    title,
    fields: [
      ['Para que serve', state.studentPurpose || `Você vai ${state.objective || 'demonstrar o que aprendeu'} e usar o retorno para avançar.`],
      ['O que fazer', state.studentTask || '1) Leia a proposta. 2) Produza sua resposta. 3) Revise com os critérios antes de enviar.'],
      ['Como fazer', state.studentHow || `Use evidências e evite os erros discutidos em aula${state.misconceptions ? `, especialmente: ${state.misconceptions}` : ''}.`],
      ['Quando e quanto', state.studentWhen || `Prazo a combinar. Tempo estimado: ${state.duration || '30 minutos'}.`],
      ['Como será avaliado', state.studentCriteria || (state.graded ? 'Os critérios serão apresentados na rubrica; a atividade vale nota.' : 'A atividade não vale nota; use o feedback para rever sua resposta.')],
      ['Exemplo', state.studentExample || 'Consulte o exemplo de boa resposta disponibilizado pelo professor.'],
      ['Retorno', state.studentFeedback || 'Você receberá feedback por resposta e orientação sobre o próximo passo.'],
      ['Dúvidas e acessibilidade', state.studentAccess || `Pergunte no canal de dúvidas.${state.barriers?.length ? ` Adaptações previstas: ${state.barriers.join(', ')}.` : ''}`]
    ]
  };
}
