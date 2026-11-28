# painel-faz-herdr

Painel **Faz** para o herdr-app, o app desktop do [Herdr](https://herdr.dev): o painel da leva do
[macrex-skills](https://github.com/macrex/skills) (o `/painel-macrex` do Claude Code) na coluna da
direita, junto de Files e Changes, com as abas e as ações do pane do terminal e desenho de aplicativo.

- Segue o terminal focado que tem uma sessão do Claude Code com o plugin macrex-skills.
- O `/painel-macrex` digitado numa sessão do herdr-app abre este painel no lugar do pane, e fecha
  quando ele já mostra a sessão.
- Sem sessão, mostra o repouso do pane: "T U D O   Q U I E T O   P O R   A Q U I", o Claude
  dormindo e os z do ronco.

## O que o painel mostra

Com o plugin macrex-skills a partir da versão 1.23.0, o painel tem desenho próprio: a fonte de
interface do app (a mono fica em código, números e tempos), pílulas de estado, barras de progresso e
blocos, e cabe em 280 px, a largura mínima da coluna. O cabeçalho e a barra de abas ficam parados no
topo, só o conteúdo da aba rola, e a barra de ação fica parada no rodapé.

- **Cabeçalho**: o documento da leva (ou o pedido do grill), o modo e o branch, o tempo total e a
  fase em curso.
- **Resumo**: o trilho das sete fases com a previsão da leva e quatro blocos, que levam cada um à
  aba dele (grill, execução, código e uso); fechada a leva, o histórico das últimas levas.
- **Grill**: o pedido, o estado, cada pergunta com o tema e a resposta, e o entendimento.
- **Execução**: os tickets por onda, com o portão, o agente, o tempo contra o previsto, o custo e,
  no clique, as notas; a conciliação de cada onda; os agentes fora dos tickets; e os passos da
  revisão, das correções e da qualidade.
- **Código**: a árvore do projeto com o que a sessão criou (`N`) e alterou (`M`), o filtro, o Só
  alterados e o diff do arquivo aberto, embaixo dele.
- **Uso**: os tokens e o custo, a janela de 5 horas e o contexto, por modelo e por agente.
- **Barra de ação**: o prompt da leva com o Clear e o Executar, o arquivo aberto com o Copiar diff e
  o Descartar, o grill que aguarda resposta, o alerta da vez com o Parar, ou o lembrete do `/cpv`;
  some quando não há nada a pedir.

Com um plugin anterior à 1.23.0, a sessão não manda os dados desse desenho, e o painel aparece como
antes: igual ao pane do terminal, em células de fonte mono, com as abas e os botões dele.

## Instalar

Requisitos: Node.js, o herdr-app aberto pelo menos uma vez (ele cria `~/.config/herdr-app`) e o
plugin macrex-skills no Claude Code, a partir da versão 1.22.29 (o desenho de aplicativo, a partir da
1.23.0).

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

A sessão do Claude Code num terminal do app grava dois arquivos em
`<appHome>/painel-macrex/<terminal>/`: o `dados.json`, com a visão pronta do painel (o cabeçalho, as
abas com os selos, a barra de ação e o corpo da aba aberta, com os textos já formatados, na versão
`v: 1` do contrato), e o `arvore.json`, com a árvore do pane (Box, Text, Button, Code e Input do Ink,
em JSON). O `sessao.json` ao lado é a marca que o mod procura para seguir o terminal focado.

Com o `dados.json` numa versão que conhece, o mod desenha a visão. Sem o arquivo (a sessão de um
plugin anterior à 1.23.0) ou com uma versão que não conhece, ele desenha a árvore em células de
JetBrains Mono 12.5px, de 7.5px por 17px (`line_height("17px")`, já que um número puro é
multiplicador), com min-width 0 em cada Box e Text, como o Yoga faz.

O mod grava a `vista.json` (`{em, colunas, linhas}`) a cada segundo em que aparece, e a sessão só
desenha enquanto a vista é recente. Cliques e digitação vão como `{id, key, tipo, texto}` na
`pedidos.json`: cada ação da visão traz a key do botão ou do campo que o pane desenha para o mesmo
estado, e o plugin roda o `onPress`/`onInput` dele, como no próprio pane.

O plugin reconhece o herdr-app pela variável `HC_TERMINAL_ID` e abre o painel com
`layout.select {stack: "panel-body", child: "painel-macrex"}` e `layout.show {id: "panel"}`. Um
layout sem o bloco recusa o select, e o plugin abre o pane de sempre.

## Verificar

```sh
node verificar.mjs
```

O `verificar.mjs` roda o `herdr-app check mods/painel-macrex`, que carrega o mod sem janela. Em
verificação, o mod desenha cada visão de `mods/painel-macrex/exemplos` (cada aba, cada tipo de barra de
ação, o repouso, o grill sem leva e a leva fechada), e o script confere que todas foram desenhadas. Ele
sai com 0 e a contagem (`14/14 exemplos`), ou com 1 e a saída do check quando o desenho quebra ou
algum exemplo fica sem desenho. Os exemplos saem da própria visão, pelo `scripts/exemplos-da-visao.ts`
do macrex-skills, que os regrava quando o contrato muda: não os edite à mão.

Para conferir a cópia instalada: `herdr-app check ~/.config/herdr-app/mods/painel-macrex`.

O `instalar.mjs` confere a si mesmo com `assert` a cada execução antes de mexer em qualquer arquivo.
