# ClassElenchos

O **ClassElenchos**, do grego *élenchos* (ἔλεγχος), é o assistente de projeto de atividades avaliativas e não avaliativas do Ecossistema Digital de Aprendizagem Class.

Na criação, o professor informa o tema e os tópicos e decide se deseja trabalhar somente com esses títulos, com o conteúdo efetivamente ministrado ou com material obtido do Moodle. O aplicativo monta um conjunto para revisão individual; questões objetivas aceitam de duas a cinco alternativas, com gabarito, concepção associada e feedback por escolha.

Uma mesma avaliação pode reunir vários arquivos TXT, Markdown, HTML ou JSON. O professor pode selecioná-los juntos ou acrescentá-los em etapas; o ClassElenchos preserva o nome de cada fonte no recorte reunido. Projetos JSON selecionados no ClassAcervo também podem ser enviados diretamente ao planejador.

## Acesso público

**https://rgbittencourt.github.io/classelenchos/**

O site é publicado automaticamente pelo GitHub Pages a cada atualização da branch `main`. Não depende de instalação nem de servidor local.

Na filosofia, *élenchos* é o método socrático de examinar o que alguém pensa por meio de perguntas, até testar se a ideia se sustenta. A ferramenta traduz esse princípio em um fluxo que conduz o professor do objetivo de aprendizagem à atividade, da atividade à evidência e da evidência à próxima decisão de ensino.

## O que está implementado

- contexto da turma, propósito e objetivo de aprendizagem;
- sugestão inicial do processo cognitivo da Taxonomia de Bloom revisada;
- recomendação justificada de formatos e ambientes de aplicação;
- consideração de barreiras informadas pelo ClassTilpass;
- editor de item com gabarito, distratores e concepções associadas;
- verificação técnica inspirada em Haladyna, Downing e Rodriguez e no Inep;
- feedback específico por alternativa, justificativa ou critério;
- geração dos oito campos de instruções ao estudante;
- modos Aprender e Certificar com verificações próprias;
- planejamento do uso dos resultados e da retomada espaçada;
- prévia, Moodle XML/GIFT, H5P, SCORM, cópia e impressão em PDF;
- rascunho no navegador e projeto JSON portátil entre dispositivos.

## Motor pedagógico v0.2.0

- analisa processo cognitivo, tipo de conhecimento e evidência esperada;
- aponta objetivos vagos ou pouco observáveis;
- ordena dezessete formatos do artigo e explica cada recomendação;
- registra a base científica e o nível de evidência de cada regra;
- gera propostas diferentes para fórum, estudo de caso, discursiva, reflexão e questões objetivas;
- produz feedback com meta, interpretação do raciocínio e próximo passo;
- revisa linguagem burocrática, elogios genéricos e rótulos sobre a pessoa;
- gera instruções TILT humanizadas, diretas e sensíveis às condições de acessibilidade.

## Editores por formato

- apresenta campos próprios para todos os formatos, em vez de reutilizar um editor genérico;
- estrutura papéis e réplicas no fórum socrático, razões na questão de dois níveis, critérios em rubricas e decisões em estudos de caso;
- orienta quando Interlúdio ou Uhuu! é coerente com o momento e o tipo de atividade;
- encaminha atividades discursivas e avaliação por pares ao aplicativo Rubricas INOVALAB, sem duplicar seu editor;
- abre apenas a página oficial de cada projeto: nenhum conteúdo da atividade é transmitido automaticamente.

## Executar localmente

Requer Node.js 20 ou superior.

```bash
npm start
```

Acesse `http://127.0.0.1:4176`.

O arquivo `index.html` também pode ser aberto diretamente no navegador. O bundle clássico é gerado com:

```bash
npm run build
```

## Testes

```bash
npm test
```

## Situação das integrações

O ClassElenchos funciona sem servidor próprio e sem ação do administrador do Moodle. A integração ocorre de três maneiras:

- exportação direta em Moodle XML, Moodle GIFT, H5P e SCORM;
- manifesto JSON de atividade e retomadas para o ClassPuente;
- encaminhamento contextual para ClassAuthor, ClassTilpass, Interlúdio, Uhuu! e Rubricas INOVALAB, sem transmitir dados automaticamente.

ClassAuthor, ClassTilpass, Uhuu! e Rubricas ainda não importam automaticamente um projeto do ClassElenchos. Os vínculos deixam explícito o próximo passo e preservam a autonomia de cada aplicativo; uma futura importação direta dependerá de contrato aceito também nesses repositórios.

## Qualidade e validação

- testes automatizados cobrem motor pedagógico, tempos, formatos, diagnóstico, portabilidade e exportações;
- o protocolo de revisão humana exige conferência de alinhamento, conteúdo, linguagem e acessibilidade;
- o registro de piloto guarda contexto, hipótese, critério de decisão e mudança realizada, sem dados pessoais;
- os indicadores ajudam a revisar o item, mas não substituem análise docente nem constituem, por si sós, validação científica do produto.

O ClassElenchos não recebe resultados, respostas nem notas. A aplicação e a correção acontecem no Moodle, no SIGAA ou pela ação docente. O ClassGradus trabalha somente com notas; o ClassSaga produz análises e relatórios a partir das fontes oficiais.

## Continuidade

As próximas implementações e os limites de responsabilidade entre ClassElenchos e ClassSaga estão registrados em [ROADMAP.md](ROADMAP.md).

## Autoria

Desenvolvido pelo Prof. Rogério Bittencourt, INOVALAB — Instituto Federal de Santa Catarina, Câmpus Florianópolis-Continente.
