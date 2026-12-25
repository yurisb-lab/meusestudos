# Guia e prompts para o Claude Code

## Parte 1: preparar (uma vez só)

### A. Repositório
1. No GitHub, crie um repositório **público** chamado `estudos`, marcando "Add a README".
2. Envie para a raiz dele: `CLAUDE.md`, `ESPECIFICACAO.md` e `GUIA-E-PROMPTS.md`.
3. Baixe o edital do seu cargo no site do IDIB e envie como `edital.pdf`.

### B. Firebase
1. Em console.firebase.google.com, crie um projeto.
2. Em Authentication, ative o login com **Google**.
3. Em Authentication, nas configurações, adicione `yurisb-lab.github.io` aos domínios autorizados.
4. Em Firestore Database, crie o banco em modo de produção.
5. Nas configurações do projeto, crie um app **Web** e copie o trecho `firebaseConfig`.

### C. Claude Code
1. Abra a aba **Code** no app do Claude (ou claude.ai/code).
2. Conecte o GitHub e escolha o repositório `estudos`.
3. Comece cada fase em uma **sessão nova**, no modo **Plan**: ele mostra o plano e espera sua aprovação.

### D. Publicar (depois de cada fase)
1. No Claude Code, toque em **Create PR**.
2. No GitHub, abra o PR e toque em **Merge**.
3. Só na primeira vez: Settings, Pages, "Deploy from a branch", branch `main`, pasta `/ (root)`.
4. Abra `https://yurisb-lab.github.io/estudos/`.

## Parte 2: prompts

### Fase 1
```
Leia CLAUDE.md, ESPECIFICACAO.md e edital.pdf.
Meu cargo é: [ESCREVA O CARGO].

Primeiro, monte o edital.json com disciplinas, tópicos, nº de questões, pesos e
regras de eliminação, e me mostre um resumo para eu conferir. Se algo do edital
estiver ilegível ou ambíguo, pergunte.

Depois implemente SOMENTE a Fase 1, incluindo o botão "+ Adicionar" da seção 3.1.
O edital.json deve entrar pelo mesmo importador que vou usar nos próximos editais.

Meu firebaseConfig:
[COLE AQUI]

Gere o firestore.rules e me diga onde colar no console do Firebase.
```

### Fase 2
```
Leia CLAUDE.md, ESPECIFICACAO.md e PROGRESSO.md.
Implemente SOMENTE a Fase 2, sem perder os dados que já registrei.
Antes de começar, me pergunte o que me incomodou usando a Fase 1.
```

### Fase 3, parte 1: lei seca e conteúdo
Antes, envie as leis do edital para o repositório, um arquivo por lei: no GitHub, "Add file", "Create new file", nome `leis-fontes/nome-da-lei.txt`, e cole o texto do site oficial, com o link na primeira linha. O Claude Code pode não conseguir baixar direto do site.
```
Leia CLAUDE.md, ESPECIFICACAO.md e PROGRESSO.md.
Converta os arquivos de leis-fontes/ em leis/*.json sem alterar o texto.
Confira a contagem de artigos de cada lei e me avise de qualquer falha.
Depois implemente lei seca (grifos, anotações, ocultar palavras, áudio, cartão),
português, ética, biblioteca e busca geral.
```

### Fase 3, parte 2: provas e simulados
Antes, envie provas e gabaritos definitivos do IDIB para uma pasta `provas/`.
```
Leia CLAUDE.md, ESPECIFICACAO.md e PROGRESSO.md.
Implemente o importador de provas em PDF com tela de conferência, o Raio-X e os
simulados cronometrados. Teste com os arquivos de provas/ e me mostre quantas
questões foram lidas corretamente.
```

### Fase 4: reta final
```
Não crie função nova. Revise o app inteiro em 380 px, teste o modo offline,
o login, o backup e as datas. Liste as falhas por gravidade e corrija.
```

### Fase 5: depois da prova
```
Leia CLAUDE.md, ESPECIFICACAO.md e PROGRESSO.md.
Antes de programar a Fase 5, me explique quanto custa cada função com IA e como
a chave fica protegida. Espere eu escolher.
```

## Parte 3: prompts de apoio

### Algo quebrou
```
Na tela [NOME], quando eu toco em [BOTÃO], acontece [O QUE ACONTECE].
Eu esperava [O QUE DEVERIA ACONTECER]. Descubra a causa antes de corrigir.
```

### Conferir a fase
```
Confira a fase atual contra os critérios "pronto quando" e as regras do
CLAUDE.md. Diga o que passou, o que falhou e o que você não conseguiu testar.
```

### Edital novo ou apostila nova
Não precisa do Claude Code: use o botão **+ Adicionar** no app. Para edital, toque em "Copiar pedido para o Claude", cole numa conversa com o PDF anexado e traga a resposta de volta ao app.
