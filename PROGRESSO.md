# Progresso

Passo atual: **1 (Fase 1)**, esperando o Yuri conferir o `edital.json` e aprovar o plano. Os passos estão em `ROTEIRO.md`.

## Passo 0: preparação
- [x] Cargos escolhidos (provas em dias diferentes, item 3.5.3 dos editais):
  - Técnico Administrativo (edital 01/2026, código 01202)
  - Agente Municipal de Trânsito (edital 03/2026, código 03301)
- [x] Editais oficiais encontrados e lidos no site do IDIB (25/12/2026)
- [x] Editais no repositório: `edital.pdf` (01/2026) e `edital-03.pdf` (03/2026), baixados do site do IDIB
- [ ] GitHub Pages ativado (só depois do primeiro merge)

## Próximos passos
- [ ] Passo 1: Fase 1 (base)
  - [x] `edital.json` montado com os dois cargos e comparado com o texto dos PDFs
  - [ ] `edital.json` conferido pelo Yuri
  - [ ] Plano aprovado
  - [ ] App programado e testado
- [ ] Passo 2: Fase 2 (memória)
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

## Observações
- `edital.json` é uma lista com um item por concurso, cada um no formato da seção 3.1. O importador deve aceitar um item só ou uma lista.
- No `edital.json`, `minimo` é a porcentagem mínima de pontos na disciplina.
- Provas, das 8h às 12h (horário de Brasília): Agente de Trânsito em 20/03/2027 (sábado) e Técnico Administrativo em 21/03/2027 (domingo).
- O repositório se chama `meusestudos`, não `estudos` como está no guia. O endereço do app será `https://yurisb-lab.github.io/meusestudos/`.
