# Histórico de versões

## 0.21.1 — 14 de dezembro de 2026

- correção de cache e visibilidade do atalho para o ClassAcervo;
- teste automatizado da extração segura de conteúdo pedagógico de JSON.

## 0.21.0 — 14 de dezembro de 2026

- nova fonte “Conteúdo do ClassAcervo”;
- importação de um ou vários arquivos JSON, além de TXT, Markdown e HTML;
- extração de texto pedagógico de projetos JSON, ignorando credenciais, imagens e metadados técnicos;
- recebimento direto do projeto escolhido no ClassAcervo por comunicação segura entre abas.

## 0.20.2 — 14 de dezembro de 2026

- removido o endereço do curso, pois a versão atual não consulta o Moodle;
- texto corrigido para distinguir importação local de uma futura conexão automática.

## 0.20.1 — 14 de dezembro de 2026

- seleção simultânea de vários materiais para uma mesma avaliação;
- novos arquivos podem ser acrescentados em etapas sem apagar os anteriores;
- conteúdo separado por fonte e lista visível dos arquivos reunidos;
- limites por arquivo, por seleção e por recorte total para manter a geração focada.

## 0.20.0 — 14 de dezembro de 2026

- campo próprio para tema, tópicos e subtópicos da atividade;
- escolha explícita entre somente títulos, conteúdo ministrado e material obtido do Moodle;
- importação local de TXT, Markdown e HTML, sem senha, token ou ação do administrador Moodle;
- indicação visível do grau de alinhamento possível com o ensino realizado;
- geração por títulos permitida com alerta pedagógico e revisão docente reforçada.

## 0.19.0 — 14 de dezembro de 2026

- geração de conjuntos humanizados pela OpenAI, usando exclusivamente o conteúdo-base do professor;
- saída estruturada com gabarito, até cinco alternativas, concepções e feedback por escolha;
- feedback específico para Verdadeiro e Falso;
- serviço intermediário Cloudflare Worker para manter a chave fora do navegador;
- modo sem IA preservado como alternativa;
- toda geração de IA nasce como rascunho sujeito à revisão docente.

## 0.18.0 — 14 de dezembro de 2026

- geração de conjuntos de 1 a 20 questões, com navegação e revisão individual;
- conteúdo-base obrigatório para evitar propostas desconectadas ou inventadas;
- variedade cognitiva entre compreensão, aplicação, concepções, comparação e transferência;
- duas a cinco alternativas nas questões objetivas, com concepção e feedback por escolha;
- feedback específico para as escolhas Verdadeiro e Falso;
- exportação do conjunto completo em Moodle XML e Moodle GIFT.

## 0.17.0 — 14 de dezembro de 2026

- escopo corrigido: ClassElenchos planeja e exporta, sem receber resultados ou notas;
- painel de resultados pós-aplicação removido do planejador;
- revisão posterior passa a ser planejada como decisão docente, não executada no aplicativo;
- guia antecipado explica o que cada formato pode revelar, como a evidência aparece, como analisar e quais conclusões evitar;
- Moodle e SIGAA definidos como ambientes de aplicação e fontes dos resultados;
- ClassGradus explicitamente restrito a notas e ClassSaga responsável pela análise concretizada e pelos relatórios.

## 0.16.1 — 14 de dezembro de 2026

- documentação reconciliada com os 17 formatos e as exportações já disponíveis;
- distinção honesta entre integração por arquivo, manifesto e simples encaminhamento contextual;
- escopo da validação empírica e da revisão humana explicitado no repositório;
- XML do Moodle preserva múltipla escolha, verdadeiro/falso, resposta curta, associação e resposta aberta;
- H5P escolhe atividade objetiva ou produção aberta conforme o formato.

## 0.16.0 — 14 de dezembro de 2026

- exportações Moodle XML e GIFT, H5P e SCORM geradas inteiramente no navegador;
- plano de retomada espaçada em três momentos, com atividade equivalente e transferência;
- manifesto portátil para o ClassPuente com objetivo, carga, tentativas e agenda;
- vínculos contextuais com ClassAuthor, ClassTilpass, ClassPuente e Rubricas INOVALAB;
- protocolo obrigatório de revisão humana e registro mínimo para validação empírica.

## 0.15.0 — 14 de dezembro de 2026

- instrução por pares em duas respostas, com diálogo centrado em evidências;
- criação de questões pelos estudantes com gabarito, erro plausível e revisão;
- resposta com grau de confiança para distinguir acerto seguro, acerto frágil e erro convicto;
- editores pedagógicos, propostas humanizadas e cálculos de tempo próprios para os três formatos.

## 0.14.0 — 14 de dezembro de 2026

- painel de diagnóstico posterior à aplicação, sem dados pessoais de estudantes;
- cálculo de dificuldade e discriminação do item com interpretação em linguagem docente;
- frequência de escolha de cada distrator e identificação de erros conceituais recorrentes;
- recomendações humanizadas de revisão do item, retomada e nova aplicação;
- dados diagnósticos preservados no arquivo portátil do projeto.

## 0.13.0 — 14 de dezembro de 2026

- modos pedagógicos explícitos “Aprender” e “Certificar”;
- modo Aprender orienta baixo risco, novas tentativas e retomada espaçada;
- modo Certificar verifica nota, tentativa única, banco e sorteio;
- mudança de modo ajusta automaticamente nota e tentativas, preservando a decisão docente;
- checklist contextual torna inconsistências visíveis antes da construção da atividade.

## 0.12.0 — 14 de dezembro de 2026

- feedback humanizado específico para cada alternativa;
- preservação dos feedbacks no projeto portátil e no Moodle XML;
- feedback próprio para combinações de resposta e justificativa em questões de dois níveis;
- orientação de melhoria vinculada a critérios de rubricas discursivas e avaliação por pares;
- compatibilidade automática com projetos antigos que ainda não possuíam feedback por alternativa.

## 0.11.0 — 14 de dezembro de 2026

- conclusão da matriz principal de formatos descrita no artigo;
- verdadeiro ou falso passa a exigir justificativa para reduzir o acerto ao acaso;
- lacunas registram sinônimos e variantes aceitas;
- associação e ordenação usam relações homogêneas e opções adicionais plausíveis;
- palavras cruzadas são apresentadas como revisão de vocabulário, não como certificação;
- editores e cálculos de tempo próprios para os quatro novos formatos.
- integração contextual com o aplicativo Rubricas INOVALAB para discursivas e avaliação por pares.

## 0.10.0 — 14 de dezembro de 2026

- implementação do sétimo passo do ciclo descrito no artigo: uso do resultado;
- plano docente com evidência esperada, regra de interpretação, ação e retomada;
- recomendações diferentes para finalidades diagnóstica, formativa e somativa;
- distinção explícita entre o plano interno do professor e as instruções destinadas ao estudante;
- persistência e portabilidade do plano junto com o restante do projeto.

## 0.9.0 — 14 de dezembro de 2026

- exportação direta para Moodle XML, sem plugin e sem ação do administrador;
- questões objetivas preservam alternativas, gabarito e feedback por resposta;
- atividades abertas são exportadas como questões dissertativas;
- categoria própria ClassElenchos criada no Banco de questões;
- instrução de importação apresentada junto às opções de saída.

## 0.8.0 — 14 de dezembro de 2026

- exportação do projeto completo em arquivo JSON portátil;
- reabertura do projeto em outro navegador ou dispositivo;
- preservação de formato, cálculo de tempo, textos, alternativas e instruções editadas;
- validação de arquivos antes da importação e migração de projetos antigos;
- distinção explícita entre o rascunho salvo no navegador e o projeto baixado;
- acesso ao comando “Abrir projeto” preservado também em telas estreitas.

## 0.7.2 — 14 de dezembro de 2026

- guarda o formato selecionado como estado explícito do projeto, além dos dados do formulário;
- torna a restauração resiliente a rascunhos criados por versões anteriores.

## 0.7.1 — 14 de dezembro de 2026

- preserva o formato pedagógico escolhido ao reabrir diretamente qualquer etapa;
- impede que recarregar a etapa final altere silenciosamente o tempo e as instruções.

## 0.7.0 — 14 de dezembro de 2026

- substitui códigos 0/1 por escolhas claras de Sim ou Não;
- substitui portes numéricos por Pequeno, Médio e Grande;
- explica EIA e ELA em linguagem docente diretamente no calculador;
- corrige referências antigas a AIE/AAE nos textos de ajuda.

## 0.6.0 — 14 de dezembro de 2026

- compara a carga calculada com o tempo disponível informado pelo professor;
- apresenta aviso humanizado quando a atividade ultrapassa o tempo disponível;
- leva automaticamente o tempo total calculado para as instruções destinadas ao estudante.

## 0.5.0 — 14 de dezembro de 2026

- Adota como referência principal os coeficientes brasileiros da planilha de Rogério Bittencourt.
- Permite somar ao formato avaliativo leituras, exercícios, projetos, práticas, comunicação e avaliações.
- Exibe separadamente EIA, ELA e o tempo total estimado, com arredondamento em minutos compatível com a planilha.
- Mantém o HIA Estimator da Penn State identificado como fundamento metodológico.

## 0.4.0 — 14 de dezembro de 2026

- calculadora contextual de tempo do estudante para os dez formatos;
- separação entre EIA, ELA e tempo total estimado;
- fórmulas baseadas na Penn State e nas adaptações documentadas no artigo do ClassAuthor;
- parâmetros específicos para questões, fórum, caso, produção discursiva, pares, reflexão e portfólio;
- indicação explícita de que os coeficientes ainda não foram calibrados localmente;
- ampliação da suíte para quatorze testes.

## 0.3.1 — 14 de dezembro de 2026

- aplicação passa a funcionar também quando `index.html` é aberto diretamente pelo navegador;
- bundle clássico elimina o bloqueio de módulos JavaScript no protocolo `file://`;
- fluxo de quatro etapas preservado tanto no acesso local quanto por servidor web.
- publicação contínua configurada no GitHub Pages para acesso público.

## 0.3.0 — 14 de dezembro de 2026

- editores pedagógicos específicos para os dez formatos de atividade;
- campos próprios para fórum socrático, questão de dois níveis, rubrica, estudo de caso, avaliação por pares, reflexão e portfólio;
- orientação contextual para Interlúdio e Uhuu!, de acordo com ferramenta e momento da atividade;
- persistência local dos detalhes de cada formato;
- ampliação da suíte para doze testes.

## 0.2.2 — 14 de dezembro de 2026

- correção da navegação quando existe rascunho antigo ou inválido no navegador;
- migração do identificador antigo do quiz para o novo catálogo pedagógico;
- botões das etapas definidos explicitamente como ações de navegação;
- rascunhos incompatíveis deixam de interromper o carregamento da aplicação.

## 0.2.1 — 14 de dezembro de 2026

- abertura vinculada explicitamente ao élenchos socrático;
- título alterado para “Avaliar é dialogar com o pensamento”;
- linha de apoio passa a destacar razões, dúvidas e caminhos de aprendizagem por trás de cada resposta.

## 0.2.0 — 14 de dezembro de 2026

- motor pedagógico baseado em processo cognitivo, conhecimento e evidência;
- dez formatos de atividade derivados do artigo de concepção;
- análise da qualidade do objetivo de aprendizagem;
- geração humanizada de propostas, instruções e feedback;
- revisão de linguagem respeitosa e centrada no processo;
- base científica versionada com fontes e princípios;
- ampliação da suíte para dez testes.

## 0.1.0 — 14 de dezembro de 2026

- fluxo funcional em quatro etapas;
- primeira matriz de formatos e verificador de itens;
- instruções ao estudante e persistência local;
- identidade visual e barra inferior do Ecossistema Class.
