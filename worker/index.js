const allowedOrigins = new Set([
  'https://rgbittencourt.github.io',
  'http://127.0.0.1:4176',
  'http://localhost:4176'
]);

const headersFor = (origin = '') => ({
  'content-type': 'application/json; charset=utf-8',
  'access-control-allow-origin': allowedOrigins.has(origin) ? origin : 'https://rgbittencourt.github.io',
  'access-control-allow-methods': 'POST, OPTIONS',
  'access-control-allow-headers': 'content-type',
  'vary': 'Origin'
});

const schema = {
  type: 'object', additionalProperties: false, required: ['questions'],
  properties: {
    questions: { type: 'array', minItems: 1, maxItems: 20, items: {
      type: 'object', additionalProperties: false,
      required: ['title', 'stem', 'evidence', 'bloom', 'alternatives', 'correctFeedback', 'wrongFeedback', 'teacherNote', 'trueFeedback', 'falseFeedback'],
      properties: {
        title: { type: 'string' }, stem: { type: 'string' }, evidence: { type: 'string' },
        bloom: { type: 'string', enum: ['Lembrar', 'Entender', 'Aplicar', 'Analisar', 'Avaliar', 'Criar'] },
        alternatives: { type: 'array', maxItems: 5, items: { type: 'object', additionalProperties: false, required: ['text', 'correct', 'misconception', 'feedback'], properties: { text: { type: 'string' }, correct: { type: 'boolean' }, misconception: { type: 'string' }, feedback: { type: 'string' } } } },
        correctFeedback: { type: 'string' }, wrongFeedback: { type: 'string' }, teacherNote: { type: 'string' },
        trueFeedback: { type: 'string' }, falseFeedback: { type: 'string' }
      }
    } }
  }
};

export function validateRequest(body = {}) {
  const count = Number(body.count);
  if (!Number.isInteger(count) || count < 1 || count > 20) return 'Escolha entre 1 e 20 questões.';
  const titleOnly = body.sourceMode === 'titles';
  const minimum = titleOnly ? 12 : 80;
  if (String(body.sourceMaterial || '').trim().length < minimum) return titleOnly ? 'Informe o tema e ao menos um tópico.' : 'Forneça um conteúdo-base com pelo menos 80 caracteres.';
  if (String(body.sourceMaterial).length > 30000) return 'O conteúdo-base excede 30 mil caracteres.';
  if (!String(body.objective || '').trim()) return 'Informe o objetivo de aprendizagem.';
  return '';
}

export function buildPrompt(body) {
  const titleOnly = body.sourceMode === 'titles';
  const scopeRule = titleOnly
    ? 'Foram fornecidos somente títulos. Crie questões gerais e conceitualmente seguras, sem alegar que um detalhe foi ensinado, sem citar materiais inexistentes e sem inventar dados, exemplos locais ou posições do professor. A nota ao professor deve declarar que profundidade, vocabulário e gabarito precisam ser conferidos contra o ensino realizado.'
    : 'Use exclusivamente a base fornecida. Não acrescente fatos, definições, dados ou exemplos externos, mesmo que pareçam corretos.';
  const sourceLabel = titleOnly ? 'somente títulos e tópicos' : body.sourceMode === 'moodle' ? 'material obtido do Moodle pelo professor' : body.sourceMode === 'acervo' ? 'conteúdo pedagógico selecionado no ClassAcervo' : 'conteúdo ministrado informado pelo professor';
  return `Crie ${body.count} questões em português brasileiro.\n\nCURSO OU UNIDADE: ${body.course || 'não informado'}\nTEMA: ${body.topic || 'não informado'}\nTÓPICOS: ${body.topics || 'não informados'}\nOBJETIVO: ${body.objective}\nBLOOM: ${body.bloom}\nFORMATO: ${body.selectedFormat}\nFINALIDADE: ${body.purpose}\nTIPO DE BASE: ${sourceLabel}\nCONCEPÇÕES JÁ OBSERVADAS: ${body.misconceptions || 'não informadas'}\n\nBASE DISPONÍVEL:\n${body.sourceMaterial}\n\nRegra de alinhamento: ${scopeRule}\n\nRegras: linguagem humana, respeitosa e direta; diversidade cognitiva entre as questões; sem pegadinhas; uma única resposta defensável nas objetivas; entre 2 e ${Math.min(5, Math.max(2, Number(body.optionCount) || 4))} alternativas quando o formato for objetivo; cada distrator deve representar um erro plausível e receber feedback próprio; o feedback comenta o raciocínio e oferece próximo passo; em verdadeiro/falso, produza feedback específico para as duas escolhas; não elogie genericamente; não atribua intenção, inteligência ou esforço ao estudante.`;
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('origin') || '';
    const headers = headersFor(origin);
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers });
    if (request.method !== 'POST' || new URL(request.url).pathname !== '/api/questions') return Response.json({ error: 'Rota não encontrada.' }, { status: 404, headers });
    if (!allowedOrigins.has(origin)) return Response.json({ error: 'Origem não autorizada.' }, { status: 403, headers });
    let body;
    try { body = await request.json(); } catch { return Response.json({ error: 'Pedido inválido.' }, { status: 400, headers }); }
    const problem = validateRequest(body);
    if (problem) return Response.json({ error: problem }, { status: 400, headers });
    if (!env.OPENAI_API_KEY) return Response.json({ error: 'Serviço de IA ainda não configurado.' }, { status: 503, headers });
    const response = await fetch('https://api.openai.com/v1/responses', { method: 'POST', headers: { authorization: `Bearer ${env.OPENAI_API_KEY}`, 'content-type': 'application/json' }, body: JSON.stringify({ model: env.OPENAI_MODEL || 'gpt-6.2-sol', input: [{ role: 'system', content: 'Você é um especialista em avaliação educacional. Gere apenas conteúdo sustentado pela fonte fornecida e siga rigorosamente o esquema.' }, { role: 'user', content: buildPrompt(body) }], text: { format: { type: 'json_schema', name: 'classelenchos_question_set', strict: true, schema } } }) });
    const result = await response.json();
    if (!response.ok) return Response.json({ error: 'A geração não pôde ser concluída agora.' }, { status: 502, headers });
    const text = result.output?.flatMap((item) => item.content || []).find((item) => item.type === 'output_text')?.text;
    if (!text) return Response.json({ error: 'A IA não devolveu um conjunto utilizável.' }, { status: 502, headers });
    try { return Response.json(JSON.parse(text), { headers }); } catch { return Response.json({ error: 'A resposta da IA veio incompleta.' }, { status: 502, headers }); }
  }
};
