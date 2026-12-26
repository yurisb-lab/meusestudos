# Progresso

Passo atual: **atualização grande de 26/12/2026**, 40 blocos e a primeira leva dos próximos passos (41 a 48), programados e testados no computador. Faltam o merge e o uso no celular. Depois, passo 5 (ajustes), que depende do que o Yuri achar do uso. Os passos estão em `ROTEIRO.md`.

## Passo 0: preparação
- [x] Cargos escolhidos (provas em dias diferentes, item 3.5.3 dos editais):
  - Técnico Administrativo (edital 01/2026, código 01202)
  - Agente Municipal de Trânsito (edital 03/2026, código 03301)
- [x] Editais oficiais encontrados e lidos no site do IDIB (25/12/2026)
- [x] Editais no repositório: `edital.pdf` (01/2026) e `edital-03.pdf` (03/2026), baixados do site do IDIB
- [x] GitHub Pages ativado e publicado (25/12/2026)

## Próximos passos
- [ ] Passo 1: Fase 1 (base)
  - [x] `edital.json` montado com os dois cargos e comparado com o texto dos PDFs
  - [x] Plano aprovado pelo Yuri (25/12/2026)
  - [x] App programado e testado no computador, em 320, 380, 768 e 1440 px
  - [x] Publicado (PR, merge e GitHub Pages)
  - [ ] "Pronto quando": uma semana de estudo registrada no celular
- [ ] Passo 2: Fase 2 (memória)
  - [x] Plano aprovado pelo Yuri (25/12/2026)
  - [x] App programado e testado no computador, em 320, 380 e 1440 px
  - [x] Publicado (merge do PR da Fase 2)
  - [ ] "Pronto quando": conferido pelo Yuri no celular
- [ ] Passo 3: lei seca e conteúdo
  - [x] 25 normas em `leis/`, cada uma com link oficial e data de conferência
  - [x] Grifar, esconder, ouvir, anotar, criar cartão; ética lado a lado; busca; biblioteca; português
  - [x] Gramática completa (28 capítulos) e texto oficial do Acordo Ortográfico, pedido do Yuri
  - [ ] Publicado e conferido pelo Yuri no celular
- [ ] Passo 4: provas e simulados
  - [x] Importar prova e gabarito em PDF, resolver, simulado com cronômetro, raio-X
  - [x] "Pronto quando": prova do IDIB importada e resolvida (feito no computador)
  - [ ] Publicado e conferido pelo Yuri no celular
- [ ] Passo 5: ajustes
- [ ] Passo 6: reta final
- [ ] Passo 7: depois da prova

## Atualização grande (pedida em 26/12/2026)
Combinado com o Yuri: fazer os blocos em ordem, salvar cada um nesta branch e abrir **um PR só** no fim. Uma tarefa agendada retoma o trabalho de hora em hora. O app precisa servir para **qualquer concurso**, não só Itaitinga.

Como guardar o conteúdo:
- Aulas, questões inéditas, cartões e tabelas ficam em `leis/materia-*.json`, por matéria (lista em `leis/conteudo.json`), e se ligam aos tópicos de qualquer edital pelos `temas`.
- Questão inédita: `inedita: true`, selo "não é de prova", artigo e trecho literal da lei, conferido por programa.
- Prova oficial só entra no repositório se o caderno autorizar. O Cebraspe autoriza: "É permitida a reprodução deste material apenas para fins didáticos, desde que citada a fonte". Guardar concurso, cargo, ano e link.
- Provas das outras bancas: baixar do site oficial e entregar ao Yuri em um arquivo particular, que ele importa no app. Nunca no repositório.

Blocos:
- [x] 1. Banco de questões de prova, várias bancas (prioridade 1): filtros por banca, matéria, assunto, cargo, ano e origem; importar arquivo de questões; coletar provas oficiais
- [x] 2. Aulas, leis e questões ligadas a qualquer edital; tela "o que o app cobre deste concurso"
- [x] 3. Direito Administrativo
- [x] 4. Direito Constitucional, com as emendas de 2025 e 2026
- [x] 5. Ética e atendimento ao público
- [x] 6. Arquivologia e protocolo
- [x] 7. Redação oficial
- [x] 8. Rotinas, materiais e compras
- [x] 9. CTB
- [x] 10. Resoluções do Contran
- [x] 11. Direito Penal
- [x] 12. Processo Penal
- [x] 13. Raciocínio Lógico
- [x] 14. Informática
- [x] 15. Português: questões dos 28 capítulos
- [x] 16. Interpretação de texto, com textos próprios
- [x] 17. Itaitinga: Estatuto, Lei Orgânica e dados de fonte oficial
- [x] 18. Certo ou errado de 5 minutos
- [x] 19. Treino por artigo
- [x] 20. Complete a lei
- [x] 21. Simulado completo com inéditas marcadas
- [x] 22. Treino dos pontos fracos
- [x] 23. Placar do corte
- [x] 24. Plano semana a semana
- [x] 25. Modo reta final
- [x] 26. Prazos do edital, com arquivo de agenda
- [x] 27. Lista do dia da prova
- [x] 28. Teste físico do Trânsito
- [x] 29. Comparar editais
- [x] 30. Tabelas de prazos e números
- [x] 31. Resumo de uma página por matéria
- [x] 32. Mapas mentais
- [x] 33. Ouvir as aulas
- [x] 34. Administração Geral e Pública
- [x] 35. Orçamento público e responsabilidade fiscal
- [x] 36. Direitos humanos e estatutos
- [x] 37. SUS e LDB
- [x] 38. Redação: temas e grade de correção
- [x] 39. Cartões de revisão prontos por matéria
- [x] 40. Fechamento: testes, revisão das questões e PR

Como ficou:
- 29 matérias, 251 aulas, 863 questões inéditas, 568 cartões e 51 tabelas (já com os blocos 41 a 48). Todo trecho de lei citado foi achado, por programa, dentro do artigo indicado.
- 269 questões oficiais do Cebraspe no app, só de provas cuja capa autoriza a reprodução. As outras (15.296, de 9 bancas) estão no arquivo particular entregue ao Yuri, que nunca entra no repositório.
- 50 normas em `leis/`. Entraram nos 40 blocos: ECA, Pessoa Idosa, Inclusão, Maria da Penha, Igualdade Racial, 8.080, 8.142, LDB, LRF e 4.320, comparadas parágrafo por parágrafo com o arquivo da Câmara. Sem texto no arquivo oficial: Lei 8.080, arts. 19-X a 19-Z, e ECA, art. 10-A. O artigo manda abrir o link.
- Conteúdo de um lugar só (Itaitinga) tem o campo `lugar` e aparece apenas para concurso daquele lugar.
- Redação: `leis/redacao.json` tem os temas. Os textos ficam na coleção `redacoes`. O banco passou para a versão 4; dados e backups das fases 1, 2 e 3 continuam valendo (testado).

Próximos passos, primeira leva (feita na mesma branch):
- [x] 41. Legislação penal especial: abuso de autoridade, tortura, hediondos, drogas, desarmamento e Juizados
- [x] 42. Segurança pública: Guardas Municipais e Susp
- [x] 43. Gestão de pessoas
- [x] 44. Primeiros socorros, com a parte de trânsito
- [x] 45. Código Penal e Código de Processo Penal completos, comparados parágrafo por parágrafo com o arquivo da Câmara
- [x] 46. Direito Penal: pessoa, honra, patrimônio e fé pública. Processo Penal: prisões e fiança
- [x] 47. Racismo (Lei 7.716) e organização criminosa (Lei 12.850)
- [x] 48. Aviso "a regra mudou" ao responder questão de prova antiga. A lista de mudanças fica em `leis/conteudo.json`, campo `mudancas`: data, palavras que identificam o assunto, texto e artigo. Lei que mudar daqui para a frente entra ali

Atenção ao estudar: em 2026 mudaram as penas de furto, roubo e receptação, a audiência de custódia e o art. 144 da Constituição. Gabarito de prova antiga pode estar vencido.

- [x] 49. Banco de questões triplicado: de cerca de 4,8 mil para 15,5 mil, com provas oficiais do Cebraspe de 2021 a 2026. Cada texto, comando e gabarito foi relido no PDF oficial por um segundo programa; o que divergiu ficou de fora. Também foram corrigidos expoentes ("cm²") e comandos trocados em questões do pacote anterior

IDIB: o site antigo (`concursando.idib.org.br`) responde "Cliente não encontrado". O novo tem 143 concursos, mas quase todos só com gabarito, sem o caderno. Para ter mais questões dela, o Yuri precisa importar o caderno em PDF que receber na prova.

O PR #4 (blocos 1 a 49) foi juntado em 26/12/2026.

## Segunda atualização (pedida em 26/12/2026: "Faça até o 80, após terminar as questões")
**Adiada em 26/12/2026 a pedido do Yuri** ("vamos deixar pra outro dia"). Só as questões (55A, 59 e 66) ficaram prontas; no app, nada dos blocos 56 a 80 começou. A tarefa agendada de hora em hora foi desligada.

Como retomar, quando ele pedir: um PR só para `main` no fim, sem merge. Fazer primeiro a ligação da questão com a aula ou o artigo (60), porque 56, 58 e as matérias novas usam isso; depois 56 e 58; depois o resto na ordem. No 58, agrupar a tela Provas por banca: com mais de mil provas ela leva cerca de 2,5 s para abrir (medido com o processador 4 vezes mais lento).

- [x] 55A. Mais questões de prova de outras bancas: de 15.296 para 24.533, de 1.011 provas. Entraram FGV (8.390 no total), Comperve/UFRN (619), CEV/UECE (539), COSEAC/UFF (96) e COPEVE/UFAL (48), todas baixadas da página oficial da banca, com o gabarito definitivo. Cada questão foi lida por dois programas diferentes e saiu quando o texto não bateu; também saíram anuladas, com figura e com resposta divergente entre cadernos. Vão no arquivo particular, nunca no repositório
  - Correção: o primeiro arquivo enviado (24.584 questões) tinha 13 provas com o gabarito de outro turno, cargo ou prova reaplicada (11 da FGV e 2 da UECE). A causa foi haver, no mesmo concurso, dois gabaritos definitivos com o mesmo título. No arquivo novo, 12 provas receberam o gabarito certo e um código novo (final `-b`), e a de Auditor do Estado da CAGE/RS (manhã) saiu porque só achamos o gabarito da tarde. Quem importou o primeiro arquivo precisa apagar essas 13 provas à mão, porque o app não troca prova que já está no aparelho
- [ ] 56. Simulados prontos no formato da banca, para Técnico Administrativo e Agente de Trânsito e para qualquer edital com número de questões
- [ ] 57. Mais inéditas de múltipla escolha nas matérias com poucas
- [ ] 58. Nível da questão (médio ou superior), com filtro
- [x] 59. Mais provas de múltipla escolha: passaram de 4,2 mil para 13,5 mil (junto com o 55A). O IBFC recente pede login e ficou de fora
- [ ] 60. Explicação nas questões de prova: artigo da lei ou aula do assunto
- [ ] 61. Casos práticos de trânsito: infração, gravidade, multa e pontos
- [ ] 62. Placas de trânsito com desenho e treino
- [ ] 63. Pegadinhas por matéria
- [ ] 64. Lei 8.112 completa e aulas de servidor federal
- [ ] 65. Processo administrativo federal (Lei 9.784) e plano de carreira dos técnicos (Lei 11.091)
- [x] 66. Provas antigas da UFC: não foi possível. O site da CCV/UFC não publica mais as provas antigas. No lugar entraram as provas de Assistente em Administração da UFRN (2021, 2023 e 2025), da UFERSA (2024) e da UFF (2023 e 2025), que cobram o mesmo programa
- [ ] 67. Questão do dia e sequência de dias estudados
- [ ] 68. Lembrete de estudo pela agenda do celular
- [ ] 69. Ouvir questões e cartões
- [ ] 70. Relatório da semana
- [ ] 71. Previsão da nota
- [ ] 72. Marcar questão favorita ou com erro
- [ ] 73. Imprimir simulado e folha de respostas
- [ ] 74. Modo escuro: revisar
- [ ] 75. Direito Previdenciário (INSS)
- [ ] 76. Direito do Trabalho
- [ ] 77. Direito Eleitoral
- [ ] 78. Direito Civil e Processo Civil
- [ ] 79. Guarda Municipal, Agente de Saúde e Agente de Endemias
- [ ] 80. Conhecimentos bancários

Dependem do Yuri e não entram agora: 81, correção da redação por IA (chave paga); 82, dados em dois aparelhos (login e servidor).

## Editais de Itaitinga/CE (IDIB, 24/12/2026)
| Edital | Cargos | Prova | Página oficial |
| --- | --- | --- | --- |
| 01/2026 | 47 cargos: médio, técnico, superior e professores | 21/03/2027 | https://concurso.idib.org.br/editais/385 |
| 02/2026 | Agente Comunitário de Saúde e Agente de Endemias | 20/03/2027 | https://concurso.idib.org.br/editais/387 |
| 03/2026 | Defesa Civil, Trânsito e Guarda Municipal | 20/03/2027 | https://concurso.idib.org.br/editais/386 |

- Inscrições: 24/12/2026 a 25/01/2027 (último dia para pagar). Pedido de isenção (CadÚnico): 28 e 29/12/2026.
- Edital 01/2026, item 11.6: é preciso 50% dos pontos em **cada disciplina** e 50% do total.
- Edital 01/2026, nível médio/técnico: Português 15 questões, Conhecimentos Gerais do Município 5, Raciocínio Lógico 5 (peso 1) e Específicos 25 (peso 2).
- Edital 01/2026, nível superior: Português 20, Município 5, Raciocínio Lógico 5 (peso 1) e Específicos 30 (peso 2).

- Edital 03/2026: Português 15, Município 5, Raciocínio Lógico 5, Informática 5 (peso 1) e Específicos 20 (peso 2), com o mesmo corte de 50%.
- Português, Município e Raciocínio Lógico têm conteúdo idêntico nos dois editais: estudar uma vez vale para os dois.
- Agente de Trânsito tem outras fases eliminatórias depois da prova: teste físico (15 e 16/05/2027), psicológica, saúde com toxicológico, investigação social e curso de formação.

## Fase 1: como ficou
- `index.html` tem tudo. Só o objeto `Dados` conhece o banco `estudos` no `IndexedDB`; a demonstração usa `estudos-demo`.
- Disciplina e tópico têm um campo `grupo`. Itens iguais de concursos diferentes dividem o mesmo grupo: status e histórico valem para todos. `sessoes.topicoId` e `materiais.topicoIds` guardam o grupo.
- As disciplinas ficam dentro de cada item de `concursos`; os tópicos apontam para elas por `disciplinaId`.
- Todos os concursos marcados "no ciclo" entram na fila, não só o principal.
- Divisão da semana: raiz quadrada de (questões × peso) × dificuldade, com pelo menos 1 bloco por disciplina. Decisão aprovada: a proporção pura deixaria as disciplinas pequenas, que também eliminam, quase sem tempo. Dá para mudar em Ajustes.
- Importar de novo o mesmo concurso atualiza: mantém status e arquiva o que saiu do edital.
- `sw.js` busca a versão nova a cada abertura com internet; não é preciso mudar número de versão. Os caches começam com `estudos-` e só eles são apagados.

### Não testado em celular de verdade
- Instalar na tela inicial, enviar o backup para o Drive, som e vibração na troca de etapa.

### Limites conhecidos
- Com a tela apagada ou o app fechado, o cronômetro continua contando, mas não apita.

## Fase 2: como ficou
- Banco na versão 2: entraram `questoes`, `tentativas` e `cartoes`. Os dados e os backups da Fase 1 continuam valendo (testado com a versão antiga do app).
- Revisão com `ts-fsrs` 6.0.1 pelo jsDelivr, com `integrity` conferido. O `sw.js` guarda uma cópia para uso sem internet. Sem passos de minutos: tudo conta em dias, e o que foi errado volta no dia seguinte.
- Anotar um erro já conta como a primeira resposta "errei". Sem a biblioteca, o cartão é marcado para o dia seguinte.
- Alerta: menos de 10 questões em 14 dias ou acerto abaixo do mínimo do edital (sem mínimo, vale o de Ajustes). O de poucas questões só vale 14 dias depois do primeiro estudo ou da entrada do concurso. O de acerto espera ter 10 questões no período.
- Cada disciplina em alerta ganha um bloco extra por rodada (`extra: true` na fila). O extra sai se o alerta acabar.
- A aba Questões é o caderno de erros. Importar provas e resolver no app fica para a Fase 3.

## Fase 3: como ficou
- Banco na versão 3: entraram `provas`, `simulados`, `leis`, `notasLei` e `arquivos`. Os PDFs ficam em `arquivos`, só no aparelho, e **não vão no backup**. Dados e backups das fases 1 e 2 continuam valendo (testado).
- Leitor de PDF: `pdfjs-dist` 6.5.438 pelo jsDelivr, com cópia guardada para uso sem internet.
- Leitura de provas do IDIB conferida em três concursos (CHS PM-ES 2022, 2023 e 2026): 100 de 100 questões, com 5 alternativas cada e gabarito ligado. Anuladas: 14, 0 e 3.
- Edital em PDF: o leitor para no ANEXO III, onde começam os formulários.
- Simulado usa os pesos e os cortes do edital e avisa quando falta questão de uma disciplina.

### Leis em `leis/`
- `indice.json` lista as normas, com `temas` (trechos dos títulos do edital que ligam a lei ao tópico), `grupo` e `versao` (muda quando o texto muda). `quadro.json` é a comparação de ética.
- Artigo: `numero`, `texto` (um parágrafo por linha) e, se houver, `titulo`, `secao` e `nota`. Nota que começa com REVOGADO marca o artigo na lista.
- Conferência em 26/12/2026: numeração sem falhas e cada parágrafo comparado, por outro caminho, com o arquivo oficial.

| Norma | Fonte | Observação |
| --- | --- | --- |
| Estatuto dos Servidores e Lei Orgânica | Prefeitura de Itaitinga | O Estatuto veio de PDF escaneado, conferido à mão |
| CTB, LGPD e Lei 14.133 | Câmara dos Deputados | Completas. O Anexo II do CTB é só imagem e não entrou |
| Constituição | Câmara | Arts. 1º a 250, com as emendas até 2026 |
| Código Penal | Câmara | Completo. No art. 197, o arquivo traz "l97" com a letra L; corrigido para 197 |
| Código de Processo Penal | Câmara | Completo |
| Lei 8.112 | Câmara | Arts. 1º a 182, como apoio |
| Leis 13.869, 9.455, 8.072, 11.343, 10.826, 9.099, 13.022, 13.675, 7.716 e 12.850 | Câmara | Completas |
| Acordo Ortográfico (Decreto 6.583) | Câmara | As 21 bases |
| Contran 985, 798, 1.031, 911, 968, 969, 916, 993, 960, 940, 819, 955, 965, 996 e 1.020 | gov.br | Da 985, a parte geral do MBFT |

- Alterações já aplicadas, com aviso no artigo: 804/2020 na 798, 989/2022 na 960 e 1.012/2024 na 965.
- O site do Planalto recusa conexão a partir do ambiente do Claude. Por isso a fonte das leis federais é a Câmara.
- **Atenção no Estatuto**: a Emenda 001/2020 à Lei Orgânica revogou os arts. 121 a 125 dela e mudou a previdência. Os arts. 229 a 269 do Estatuto podem estar superados.
- Antes da prova, conferir de novo se alguma norma mudou (passo 6).

### Português
- Resumos e gramática foram escritos com IA e avisam isso na tela. Texto próprio, sem cópia de livro. Dúvida de escrita: VOLP.

### Não testado em celular de verdade
- Voz de leitura das leis (depende das vozes do aparelho), escolha de PDF pelo celular e PDF escaneado muito grande.

### Limites conhecidos
- Prova em PDF escaneado (só imagem) não é lida: dá para guardar o PDF e colar as questões.
- Figuras, tabelas e modelos dos anexos do Contran ficam só no link oficial.

### Fica para depois
- Provas do IDIB não vão para o repositório: o Yuri baixa do site oficial e adiciona pelo app.
- IA dentro do app e radar de concursos: passo 7, depois da prova.

## UFC (nível médio)
- O Yuri quer também o concurso técnico-administrativo da UFC, cargos de nível médio. Em 25/12/2026 não achei edital novo; notícias falam em dezembro de 2026 ou janeiro de 2027, com 132 vagas. Conferir de novo em progep.ufc.br. Quando sair, entra por "+ Adicionar", "Edital".

## Observações
- `edital.json` é uma lista com um item por concurso, cada um no formato da seção 3.1. O importador deve aceitar um item só ou uma lista.
- No `edital.json`, `minimo` é a porcentagem mínima de pontos na disciplina.
- Provas, das 8h às 12h (horário de Brasília): Agente de Trânsito em 20/03/2027 (sábado) e Técnico Administrativo em 21/03/2027 (domingo).
- O repositório se chama `meusestudos`, não `estudos` como está no guia. O endereço do app será `https://yurisb-lab.github.io/meusestudos/`.
