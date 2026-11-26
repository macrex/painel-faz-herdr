# painel-faz-herdr

Painel **Faz** para o herdr-app, o app desktop do [Herdr](https://herdr.dev): o painel da leva do
[macrex-skills](https://github.com/macrex/skills) (o `/painel-macrex` do Claude Code) na coluna da
direita, junto de Files e Changes, igual ao pane do terminal, com as abas e os botões dele.

- Segue o terminal focado que tem uma sessão do Claude Code com o plugin macrex-skills.
- O `/painel-macrex` digitado numa sessão do herdr-app abre este painel no lugar do pane, e fecha
  quando ele já mostra a sessão.
- Sem sessão, mostra o repouso do pane: "T U D O   Q U I E T O   P O R   A Q U I", o Claude
  dormindo e os z do ronco.

## Instalar

Requisitos: Node.js, o herdr-app aberto pelo menos uma vez (ele cria `~/.config/herdr-app`) e o
plugin macrex-skills no Claude Code, a partir da versão 1.22.29.

```sh
git clone https://github.com/macrex/painel-faz-herdr.git
cd painel-faz-herdr
node instalar.mjs
```

O `instalar.mjs` copia `mods/painel-macrex` para `~/.config/herdr-app/mods` (ou
`$HERDR_APP_HOME/mods`) e deixa uma cópia de si em `~/.config/herdr-app/painel-macrex/reparar.mjs`.
Em seguida repara, só nas cópias instaladas no app, cada layout seu que tem a pilha `panel-body`
(como o `main-conversas` do [herdr-mods](https://github.com/n1mb3/herdr-mods)):

- põe o bloco `painel-macrex` no fim da pilha `panel-body`;
- põe o botão **Faz** logo depois do botão Conversas na barra de abas desse layout (a
  `tabs-conversas`), e o `painel-macrex` na lista de painéis que a barra lembra por espaço.

Os layouts e mods do Herdr (`main`, `tabs`) são só leitura e ficam de fora: neles o painel abre
pelo `/painel-macrex`. Uma barra sem o botão Conversas reconhecível também fica de fora, com aviso.

### Outros instaladores por cima

A ordem de instalação não importa. Outro instalador pode sobrescrever o layout ou a barra de abas
(o do herdr-mods faz isso) e tirar o bloco e o botão. O plugin macrex-skills roda o `reparar.mjs`
no início de cada sessão do Claude Code num terminal do herdr-app, no `/painel-macrex` e no botão
Abrir painel da faixa, e o reparo repõe o que faltar. Ele sai com 3 quando mudou algo (o app aplica
em até um segundo, e o plugin espera antes de abrir o painel) e com 0 quando já estava tudo no
lugar. Para reparar na hora, sem esperar uma sessão: `node ~/.config/herdr-app/painel-macrex/reparar.mjs`.

Rode o `instalar.mjs` de novo depois de um `git pull`.

## Como funciona

O nome `painel-macrex` (do mod, do bloco e da pasta de troca) é o que o plugin macrex-skills
procura, e não muda.

A sessão do Claude Code num terminal do app grava a árvore do pane em
`<appHome>/painel-macrex/<terminal>/arvore.json` (Box, Text, Button, Code e Input do Ink, em JSON),
e o `sessao.json` ao lado é a marca que o mod procura para seguir o terminal focado. O mod desenha
a árvore em células de JetBrains Mono 12.5px, de 7.5px por 17px (`line_height("17px")`, já que um
número puro é multiplicador), com min-width 0 em cada Box e Text, como o Yoga faz. Ele grava a
`vista.json` (`{em, colunas, linhas}`) a cada segundo em que aparece, e a sessão só desenha
enquanto a vista é recente. Cliques e digitação vão como `{id, key, tipo, texto}` na
`pedidos.json`, que o plugin roda como o `onPress`/`onInput` do próprio pane.

O plugin reconhece o herdr-app pela variável `HC_TERMINAL_ID` e abre o painel com
`layout.select {stack: "panel-body", child: "painel-macrex"}` e `layout.show {id: "panel"}`. Um
layout sem o bloco recusa o select, e o plugin abre o pane de sempre.

## Verificar

```sh
herdr-app check ~/.config/herdr-app/mods/painel-macrex
```

O `instalar.mjs` confere a si mesmo com `assert` a cada execução antes de mexer em qualquer arquivo.
