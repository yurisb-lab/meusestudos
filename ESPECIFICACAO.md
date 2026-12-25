# Especificação do app de estudos

## 1. Contexto
- Primeiro alvo: concurso de Itaitinga/CE, banca IDIB, prova objetiva prevista para **21/03/2027**. O cargo ainda vai ser escolhido.
- Depois: UFC (técnico-administrativo), quando o edital sair.
- Rotina: cerca de 13 horas por semana, sem dias fixos (o trabalho com fotografia muda a agenda).

## 2. Princípios
1. O app não compete em volume de questões. Ele organiza o estudo e guarda os erros.
2. Fonte oficial primeiro.
3. Trava anti-zero: nenhuma disciplina fica para trás sem aviso.
4. Ciclo, não calendário: bloco não feito continua na fila, sem "atraso".

## 3. Telas
Navegação inferior: **Hoje · Edital · Questões · Revisão · Mais**. Busca no topo (fase 3).

| Tela | O que faz | Fase |
| --- | --- | --- |
| Hoje | Próximo bloco, revisões vencidas, meta e progresso da semana, cronômetro | 1 |
| Edital verticalizado | Disciplinas e tópicos com peso, nº de questões, regra de eliminação e status (não vi, estudando, dominado) | 1 |
| Ciclo | Fila de blocos; reordenar, pular, refazer | 1 |
| Registro de sessão | Tópico, minutos, questões feitas, acertos | 1 |
| Ajustes | Horas semanais, duração do bloco, limites, data da prova, exportar e importar backup (JSON) | 1 |
| Caderno de erros | Questão colada, banca, ano, tópico, motivo do erro, comentário | 2 |
| Revisão | Cartões e erros vencidos, com FSRS | 2 |
| Desempenho | Acerto e horas por disciplina, tópico e banca; sequência de dias | 2 |
| Lei seca | Leitura por artigo, grifos, anotações, ocultar palavras, áudio, criar cartão | 3 |
| Questões | Importar prova em PDF, conferir, resolver | 3 |
| Simulados | Formato do edital, cronometrado, com risco de zerar | 3 |
| Raio-X | Tópicos que mais caem nas provas importadas | 3 |
| Português | Teoria curta por assunto, exemplos, link do VOLP, erros recorrentes | 3 |
| Ética e legislação | Quadro comparativo de deveres, proibições e sanções | 3 |
| Biblioteca | Resumos, mapas e links (vídeos, PDFs no Drive) presos a um tópico | 3 |
| Discursiva | Tema, cronômetro, contagem de linhas, lista de correção | 5 (3, se o edital cobrar) |
| Radar | Concursos acompanhados, datas e links oficiais | 5 |

## 3.1 Adicionar (botão "+")
O Yuri adiciona tudo pelo app, sem mexer no código. Os itens ficam na conta dele. Todos podem ser editados, arquivados e apagados (apagar pede confirmação).

| Item | Entrada | Resultado | Fase |
| --- | --- | --- | --- |
| Concurso | Nome, banca, cargo, data, link, regras de corte | Vários concursos; um é o principal e comanda o ciclo | 1 |
| Edital | Colar o JSON abaixo, ou montar disciplinas e tópicos à mão | Tela de conferência antes de salvar | 1 |
| Apostila, vídeo, link | Título, endereço, tópicos | Aparece dentro do tópico; guarda a página onde parou | 1 |
| Lei | Texto colado e link oficial | Separada em artigos, com conferência | 3 |
| Prova e gabarito | PDF | Questões separadas, com conferência | 3 |
| Apostila em arquivo | PDF salvo no `IndexedDB` deste aparelho | Leitura sem internet, com aviso de que não sincroniza | 3 |
| Edital em PDF | Leitura no app | Sugestão de disciplinas e tópicos para conferir | 3 |

**Edital por JSON.** Um botão "Copiar pedido para o Claude" copia um texto que pede a leitura do edital (anexado pelo Yuri na conversa), sem inventar nada, e a resposta neste formato:

```json
{"concurso":{"nome":"","banca":"","cargo":"","dataProva":"AAAA-MM-DD","link":"","regrasCorte":""},
 "disciplinas":[{"nome":"","nQuestoes":0,"peso":1,"minimo":null,"topicos":[""]}]}
```

O app valida o JSON e explica o erro em português. Campo desconhecido fica vazio.

**Aproveitar estudo.** Ao adicionar um concurso, tópicos com o mesmo nome (sem acentos e maiúsculas) de outro concurso são sugeridos para herdar status e histórico. O Yuri confirma.

## 4. Regras
**Ciclo.** Blocos de 50 minutos: 10 de revisão vencida, 20 de teoria ou lei, 20 de questões. Antes da fase 2, a parte de revisão vira releitura dos erros.

Divisão inicial da semana, provisória até ler o edital (depois, proporcional a peso × dificuldade):

| Bloco | Minutos por semana |
| --- | --- |
| Conhecimentos específicos | 210 |
| Português | 180 |
| Legislação e ética | 180 |
| Simulado | 120 |
| Raciocínio lógico | 90 |

Arredonde para blocos inteiros e alterne as disciplinas na fila. Disciplina que não está no edital sai, e o tempo é redistribuído.

**Anti-zero.** Disciplina com menos de 10 questões nos últimos 14 dias, ou acerto abaixo de 50%, fica vermelha e ganha um bloco extra. Limites ajustáveis. Se o edital exigir nota mínima, usar a do edital.

**Revisão (fase 2).** Biblioteca `ts-fsrs`, com as respostas errei, difícil, bom e fácil. Cada questão errada gera um cartão.

**Perguntar ao Claude (fase 2).** Botão que copia a questão ou o artigo com o pedido pronto. Não usa API.

## 5. Dados (no aparelho, `IndexedDB`, banco `estudos`)
| Coleção | Campos |
| --- | --- |
| `concursos` | nome, banca, cargo, dataProva, regrasCorte, link |
| `topicos` | concursoId, disciplina, titulo, peso, nQuestoes, status |
| `sessoes` | data, disciplina, topicoId, minutos, feitas, acertos |
| `questoes` | topicoId, banca, ano, enunciado, alternativas, gabarito, origem, comentario |
| `tentativas` | questaoId, resposta, acertou, motivo, data |
| `cartoes` | frente, verso, topicoId, artigo, estadoFsrs, proximaRevisao |
| `notasLei` | norma, artigo, grifos, anotacao |
| `materiais` | tipo, titulo, url, topicoIds, paginaAtual, soNesteAparelho, arquivado |
| `config` | concursoPrincipal, minutosSemana, duracaoBloco, limiteAcerto, minimoQuestoes, fila |

Motivos do erro: não sabia, confundi, li errado, chutei.

**Backup.** Um botão gera um arquivo JSON com todos os dados e abre o compartilhamento do celular (para salvar no Drive) ou baixa o arquivo. Restaurar mostra o que será substituído e pede confirmação. A tela Hoje lembra quando o último backup tem mais de 7 dias. PDFs salvos no aparelho não entram no backup, e a tela avisa.

## 6. Técnica
- Sem login e sem servidor: `IndexedDB`, com versão do formato e pedido de `navigator.storage.persist()`.
- O nome do banco é próprio deste app, porque outros apps em `yurisb-lab.github.io` dividem o mesmo armazenamento.
- Acesso aos dados isolado em um só módulo, para permitir nuvem (Firebase) depois sem reescrever as telas.
- Instalável na tela inicial (manifest e service worker). Ao publicar versão nova, o app precisa atualizar sozinho.
- Leis: um JSON por norma em `leis/`: `{nome, fonte, conferidoEm, artigos:[{numero, texto}]}`.
- Edital: importado pelo app no formato da seção 3.1. O primeiro pode vir de `edital.json`, gerado pelo Claude Code a partir de `edital.pdf`.
- Áudio: `speechSynthesis` do próprio navegador.
- PDF: `pdf.js` no navegador, sempre com tela de conferência antes de salvar.
- IA (só na fase 5): função na Vercel que guarda a chave.

## 7. Fases
| Fase | Prazo | Entrega | Pronto quando |
| --- | --- | --- | --- |
| 1 Base | 10/01 | Hoje, adicionar concurso, edital e materiais por link, ciclo, cronômetro, registro, ajustes, backup, demo | Uma semana de estudo registrada no celular |
| 2 Memória | 31/01 | Caderno de erros, cartões FSRS, anti-zero, desempenho, sequência | Um erro registrado volta na revisão na data certa |
| 3 Conteúdo | 21/02 | Lei seca, áudio, importador, Raio-X, simulados, português, ética, biblioteca, busca | Uma prova do IDIB importada e resolvida |
| 4 Reta final | 22/02 a 21/03 | Só correções | Nenhuma falha que atrapalhe o estudo |
| 5 IA e extras | Depois da prova | Explicações, questões inéditas, discursiva, mapas mentais, aviso de mudança na lei, radar | Definido na hora |
