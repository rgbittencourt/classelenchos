# Roteiro de continuidade do ClassElenchos

Este documento registra as decisões de escopo tomadas em 14 de dezembro de 2026. Ele distingue o que pertence ao ClassElenchos, o que será responsabilidade do ClassSaga e o que deve permanecer adiado.

## Próxima implementação no ClassElenchos — biblioteca central

A próxima frente de desenvolvimento será uma biblioteca de itens mantida no próprio ClassElenchos, com:

- histórico de versões de cada item;
- duplicação e reutilização;
- agrupamento por disciplina, objetivo de aprendizagem e nível da Taxonomia de Bloom;
- identificação dos itens que já foram pilotados;
- situação editorial explícita: `rascunho`, `revisado`, `pilotado` ou `validado`.

### Limite de responsabilidade

O ClassElenchos guarda o projeto e o histórico editorial do item, mas não recebe respostas, resultados ou notas. A atividade é aplicada e corrigida no Moodle, no SIGAA ou pelo professor. O ClassGradus trabalha somente com notas; o ClassSaga produz comparações e relatórios a partir das fontes oficiais.

## Responsabilidade do ClassSaga — relatórios longitudinais

Não implementar no ClassElenchos. O ClassSaga deverá concentrar:

- comparação entre turmas;
- evolução após retomadas;
- mapa de objetivos com maior dificuldade;
- histórico longitudinal do funcionamento dos distratores;
- comparação entre primeira tentativa e nova tentativa;
- comparação entre aplicações e versões do mesmo item;
- relatório pedagógico exportável.

## Adiado — versão futura com servidor

Somente retomar quando houver decisão explícita de criar contas, sincronização ou armazenamento institucional:

- autenticação pelo ClassClavis;
- perfis e permissões;
- retenção e exclusão de dados;
- requisitos de LGPD;
- armazenamento institucional;
- separação entre resultados diagnósticos e identificação dos estudantes.

Até essa decisão, o ClassElenchos deve continuar funcionando prioritariamente no navegador, sem exigir dados pessoais dos estudantes.

