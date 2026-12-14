# Roteiro de continuidade do ClassElenchos

Este documento registra as decisões de escopo tomadas em 14 de dezembro de 2026. Ele distingue o que pertence ao ClassElenchos, o que será responsabilidade do ClassSaga e o que deve permanecer adiado.

## Próxima implementação no ClassElenchos — biblioteca central

A próxima frente de desenvolvimento será uma biblioteca de itens mantida no próprio ClassElenchos, com:

- histórico de versões de cada item;
- duplicação e reutilização;
- agrupamento por disciplina, objetivo de aprendizagem e nível da Taxonomia de Bloom;
- comparação entre aplicações do mesmo item;
- identificação dos itens que já foram pilotados;
- situação editorial explícita: `rascunho`, `revisado`, `pilotado` ou `validado`.

### Limite pedagógico

A comparação entre aplicações, dentro do ClassElenchos, servirá para examinar e aperfeiçoar um item. Ela não deverá se transformar em acompanhamento longitudinal de turmas ou estudantes.

## Responsabilidade do ClassSaga — relatórios longitudinais

Não implementar no ClassElenchos. O ClassSaga deverá concentrar:

- comparação entre turmas;
- evolução após retomadas;
- mapa de objetivos com maior dificuldade;
- histórico longitudinal do funcionamento dos distratores;
- comparação entre primeira tentativa e nova tentativa;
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

