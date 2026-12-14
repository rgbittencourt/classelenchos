# ClassElenchos

O **ClassElenchos**, do grego *élenchos* (ἔλεγχος), é o assistente de projeto de atividades avaliativas e não avaliativas do Ecossistema Digital de Aprendizagem Class.

## Acesso público

**https://rgbittencourt.github.io/classelenchos/**

O site é publicado automaticamente pelo GitHub Pages a cada atualização da branch `main`. Não depende de instalação nem de servidor local.

Na filosofia, *élenchos* é o método socrático de examinar o que alguém pensa por meio de perguntas, até testar se a ideia se sustenta. A ferramenta traduz esse princípio em um fluxo que conduz o professor do objetivo de aprendizagem à atividade, da atividade à evidência e da evidência à próxima decisão de ensino.

## Primeira versão funcional

- contexto da turma, propósito e objetivo de aprendizagem;
- sugestão inicial do processo cognitivo da Taxonomia de Bloom revisada;
- recomendação justificada de formatos e ambientes de aplicação;
- consideração de barreiras informadas pelo ClassTilpass;
- editor de item com gabarito, distratores e concepções associadas;
- verificação técnica inspirada em Haladyna, Downing e Rodriguez e no Inep;
- feedback por resposta;
- geração dos oito campos de instruções ao estudante;
- prévia, cópia para o Moodle e impressão em PDF;
- rascunho persistido localmente no navegador.

## Motor pedagógico v0.2.0

- analisa processo cognitivo, tipo de conhecimento e evidência esperada;
- aponta objetivos vagos ou pouco observáveis;
- ordena catorze formatos do artigo e explica cada recomendação;
- registra a base científica e o nível de evidência de cada regra;
- gera propostas diferentes para fórum, estudo de caso, discursiva, reflexão e questões objetivas;
- produz feedback com meta, interpretação do raciocínio e próximo passo;
- revisa linguagem burocrática, elogios genéricos e rótulos sobre a pessoa;
- gera instruções TILT humanizadas, diretas e sensíveis às condições de acessibilidade.

## Editores por formato v0.3.0

- apresenta campos próprios para cada um dos dez formatos, em vez de reutilizar um editor genérico;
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

Esta versão estabelece o núcleo pedagógico e funcional, já exporta Moodle XML e encaminha critérios ao Rubricas INOVALAB. Ainda serão implementadas as integrações reais com ClassAuthor, ClassTilpass, ClassPuente, Interlúdio e Uhuu!, assim como GIFT, H5P e SCORM.

## Autoria

Desenvolvido pelo Prof. Rogério Bittencourt, INOVALAB — Instituto Federal de Santa Catarina, Câmpus Florianópolis-Continente.
