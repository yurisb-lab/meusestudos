# App de estudos para concursos

App pessoal do Yuri para organizar o estudo para concursos, com cerca de 13 horas por semana.
A pergunta que ele responde todo dia: **o que estudo agora?**

Leia `ESPECIFICACAO.md` antes de escrever qualquer código. Leia `PROGRESSO.md`, se existir, para saber onde paramos.

## Comando "continuar"
Quando o Yuri escrever `continuar` (ou "próxima fase"), siga `ROTEIRO.md`.

## Quem usa
- O Yuri usa o celular e **não usa terminal**. Ele publica pelo GitHub (GitHub Pages).
- Fale com ele em português simples. Se ele precisar clicar em algo, diga onde clicar, passo a passo.

## Regras de código
- Um `index.html` com HTML, CSS e JavaScript puro. Sem framework e sem etapa de build.
- Arquivos extras permitidos: `manifest.json`, `sw.js`, ícones, `edital.json`, `leis/*.json`.
- Sem Firebase, login ou servidor, até o Yuri pedir. Dados no `IndexedDB` do aparelho, com backup em arquivo.
- Bibliotecas só por CDN, com versão fixada. Confira a versão atual na documentação oficial.
- Mobile primeiro (largura de 380 px). Botões com pelo menos 44 px. Interface em pt-BR.
- Datas no fuso `America/Fortaleza`.
- Modo demonstração em `?demo=1`: dados de exemplo em um banco separado, sem tocar nos dados reais. Use para testar.

## Regras de conteúdo
- **Nunca invente** texto de lei, item de edital, questão de prova ou gabarito. Tudo vem de arquivo no repositório ou do que o Yuri adicionou no app. Se faltar, peça.
- Concursos, editais e materiais são dados do usuário, adicionados pelo app. Nada de concurso fixo no código.
- Nunca coloque apostila no repositório: ele é público e o material costuma ter direitos autorais.
- Toda lei guarda o link oficial e a data de conferência.
- Questão criada por IA leva o selo "não é de prova" e cita o artigo.
- Não copie banco de questões de outros sites (sem raspagem).

## Segurança
- Nenhuma chave de IA ou senha no repositório.
- Os dados do usuário nunca saem do aparelho sem ele pedir (backup).
- O repositório é público: nada de dado pessoal nele.

## Forma de trabalhar
- Uma fase por vez. Não adiante funções de fases futuras.
- Antes de encerrar: teste no modo demonstração em 380 px e confira os critérios "pronto quando".
- Não apague dados do usuário ao mudar o formato; escreva a conversão.
- Atualize `PROGRESSO.md` com o que foi feito, o que falta e problemas conhecidos.
- Termine dizendo o que mudou, como publicar (criar o PR e fazer o merge) e o que testar no celular.
