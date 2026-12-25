# Roteiro automático

Quando o Yuri escrever **continuar**, siga este roteiro.

## Como executar
1. Leia `PROGRESSO.md`. Se não existir, crie e comece no passo 0.
2. Faça só o próximo passo não concluído.
3. Antes de programar, mostre o plano em poucas linhas e espere ele responder "pode".
4. Se faltar algo dele, peça **uma coisa por vez**, dizendo onde clicar. Não peça o que já está no repositório.
5. Ao terminar, confira os critérios "pronto quando", diga o que não conseguiu testar, atualize `PROGRESSO.md` e explique como publicar.
6. Confira a data de hoje. De 22/02/2027 a 21/03/2027, não crie função nova: faça o passo 6 e avise que os outros ficam para depois.

## Passo 0: preparação
- Perguntar o cargo escolhido.
- Conseguir o `edital.pdf`: tente o site do IDIB; se a rede bloquear, peça para ele enviar.
- Guiar a ativação do GitHub Pages: Settings, Pages, "Deploy from a branch", `main`, `/ (root)`. Só é possível depois do primeiro merge.

## Passo 1: Fase 1
- Montar `edital.json` a partir do edital e mostrar o resumo para ele conferir. Perguntar o que estiver ambíguo.
- Implementar a Fase 1, incluindo o botão "+ Adicionar" (seção 3.1). O `edital.json` entra pelo mesmo importador dos próximos editais.

## Passo 2: Fase 2
- Perguntar o que incomodou no uso da Fase 1.
- Implementar a Fase 2 sem perder os dados já registrados.

## Passo 3: lei seca e conteúdo
- Buscar o texto oficial das leis do edital. Se a rede bloquear, pedir o texto de uma lei por vez.
- Gerar `leis/*.json` sem alterar o texto e conferir a contagem de artigos.
- Implementar lei seca, português, ética, biblioteca, apostila salva no celular e busca.

## Passo 4: provas e simulados
- Buscar provas e gabaritos definitivos do IDIB, ou pedir os arquivos.
- Implementar importador com conferência, Raio-X e simulados. Informar quantas questões foram lidas corretamente.

## Passo 5: ajustes
- Perguntar o que atrapalha o estudo e corrigir.

## Passo 6: reta final
- Sem função nova. Revisar em 380 px, modo offline, login, backup e datas. Corrigir por gravidade.

## Passo 7: depois da prova
- Explicar o custo de cada função com IA e como a chave fica protegida. Esperar ele escolher.

## Só se ele pedir: nuvem
Guiar o Firebase um clique por mensagem (login Google, domínio `yurisb-lab.github.io`, Firestore em modo de produção, regras que liberam cada usuário só para os próprios dados). Fazer backup antes e migrar tudo sem perder o histórico.

## Quando ele relatar um problema
Descubra a causa antes de corrigir. Se precisar, pergunte em que tela estava, o que tocou e o que esperava.
