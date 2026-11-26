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

Requisitos: Python 3, o herdr-app aberto pelo menos uma vez (ele cria `~/.config/herdr-app`) e o
plugin macrex-skills no Claude Code.

```sh
git clone https://github.com/macrex/painel-faz-herdr.git
cd painel-faz-herdr
python3 instalar.py
```

O `instalar.py` copia `mods/painel-macrex` para `~/.config/herdr-app/mods` (ou
`$HERDR_APP_HOME/mods`) e põe o bloco `painel-macrex` na pilha `panel-body` de cada layout seu que
tem essa pilha, como o `main-conversas` do [herdr-mods](https://github.com/n1mb3/herdr-mods). Os
layouts do Herdr (`main`, `terminals`, `win98`) são só leitura: clone o `main`
(`herdr-app do layout.clone '{"name":"main","as":"meu-main"}'`) e rode o instalador de novo.

Rode de novo depois de um `git pull`, e depois de qualquer instalador que sobrescreva o seu layout
(o `instalar.py` do herdr-mods, por exemplo).

### O botão Faz

O bloco leva o botão nas props: `{"botao": "Faz", "icone": "mods/painel-macrex/leva.svg"}`. A barra
de abas `tabs-conversas` do herdr-mods desenha um botão para cada bloco da `panel-body` com essas
duas props. Com outra barra de abas, abra o painel pelo `/painel-macrex` ou por
`herdr-app do layout.select '{"stack":"panel-body","child":"painel-macrex"}'` seguido de
`herdr-app do layout.show '{"id":"panel"}'`.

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
