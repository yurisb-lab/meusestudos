# Progresso

Passo atual: **2 (Fase 2)**, programada e testada no computador. Falta o merge e o uso no celular. Depois, passo 3. Os passos estão em `ROTEIRO.md`.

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
  - [ ] Publicado (merge do PR da Fase 2)
  - [ ] "Pronto quando": conferido pelo Yuri no celular
- [ ] Passo 3: lei seca e conteúdo
- [ ] Passo 4: provas e simulados
- [ ] Passo 5: ajustes
- [ ] Passo 6: reta final
- [ ] Passo 7: depois da prova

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

## UFC (nível médio)
- O Yuri quer também o concurso técnico-administrativo da UFC, cargos de nível médio. Em 25/12/2026 não achei edital novo; notícias falam em dezembro de 2026 ou janeiro de 2027, com 132 vagas. Conferir de novo em progep.ufc.br. Quando sair, entra por "+ Adicionar", "Edital".

## Observações
- `edital.json` é uma lista com um item por concurso, cada um no formato da seção 3.1. O importador deve aceitar um item só ou uma lista.
- No `edital.json`, `minimo` é a porcentagem mínima de pontos na disciplina.
- Provas, das 8h às 12h (horário de Brasília): Agente de Trânsito em 20/03/2027 (sábado) e Técnico Administrativo em 21/03/2027 (domingo).
- O repositório se chama `meusestudos`, não `estudos` como está no guia. O endereço do app será `https://yurisb-lab.github.io/meusestudos/`.
