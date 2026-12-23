# painel-faz-herdr

Painel **Faz** para o herdr-app, o app desktop do [Herdr](https://herdr.dev): o painel da leva do
[macrex-skills](https://github.com/macrex/skills) (o `/painel-macrex` do Claude Code) na coluna da
direita, junto de Files e Changes, com as abas e as ações do pane do terminal e desenho de aplicativo.

- Segue o terminal focado que tem uma sessão do Claude Code com o plugin macrex-skills. O terminal
  tem sessão enquanto a marca dela (o `sessao.json`, em [Como funciona](#como-funciona)) é recente;
  com um plugin anterior à 1.23.1, que não renova a marca, ele segue valendo depois que a sessão sai.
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
- **Grill**: o pedido, o estado, cada pergunta com o tema e a resposta, e o entendimento. Com o
  plugin a partir da 1.25.0 e a opção Canal do grill dele em `painel`, o grill da `/faz` é respondido
  aqui (o grill no painel): a rodada aberta, uma questão por vez, com as opções, a resposta própria,
  a nota, o Decida você, o Não entendi, o Adiar e a mensagem à parte; e a tela final, uma decisão por
  bloco, com a caixa Registrar como ADR.
- **Execução**: os tickets por onda, com o portão, o agente, o tempo contra o previsto, o custo e,
  no clique, as notas; a conciliação de cada onda; os agentes fora dos tickets; e os passos da
  revisão, das correções e da qualidade.
- **Código**: a árvore do projeto com o que a sessão criou (`N`) e alterou (`M`), o filtro, o Só
  alterados e o diff do arquivo aberto, embaixo dele.
- **Uso**: os tokens, com os em cache e a parte deles embaixo do total, e o custo; a janela de 5
  horas e o contexto, por modelo e por agente. No Resumo, o bloco Uso mostra o total de tokens e os
  em cache lado a lado, com a parte do cache numa barra.
- **Barra de ação**: o prompt da leva com o Clear e o Executar, o arquivo aberto com o Copiar diff e
  o Descartar, o grill que aguarda resposta, o alerta da vez com o Parar, ou o lembrete do `/cpv`;
  no grill no painel, o Seguir no terminal, o Anterior e o Próxima (na última questão, o Enviar
  rodada) e, na tela final, o Confirmo o entendimento e o Ajustar, com o campo do ajuste e a recusa
  do envio;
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
  `tabs-conversas`), e o `painel-macrex` na lista de painéis que a barra lembra por espaço;
- põe a opção **Faz** em Settings > Look, que esconde o botão quando desligada.

Os layouts e mods do Herdr são só leitura: o app os regrava a cada início e recusa mudar a estrutura
deles, e a barra do `main` (a `sheet-tabs`) desenha só Files e Changes, fixos no código. Por isso,
para cada layout do Herdr com a pilha `panel-body` (hoje o `main`), o reparo gera um derivado
pessoal, `<layout>-faz` (o `main-faz`, "Herdr + Faz" em Settings > Look), com o bloco
`conversas` e `painel-macrex` na pilha, a barra `<barra>-faz`, a do Herdr com os botões **Conversas**
e **Faz** depois do Changes, e a lateral `<lateral>-faz`, a do Herdr com o **+** de Spaces abrindo o
diálogo Novo space do mod `conversas` (do herdr-mods) e o **+** de cada máquina abrindo o mesmo
diálogo já nessa máquina. Com o herdr-mods instalado, a aba Files usa o `files-rapido` dele no lugar
do Files do Herdr: ele mostra texto no painel e abre o resto na caixa Abrir com do sistema. Cada
botão do topo (Files, Changes, Conversas, Faz) ganha uma opção em Settings > Look que o esconde
quando desligada.
O derivado sai do original atual e é refeito sempre que o Herdr o atualiza, no próximo reparo; o
reparo nunca troca o seu layout: escolha o derivado uma vez em Settings > Look. As opções do layout
(Pane gaps e as outras) começam no padrão no derivado. No `main` do Herdr, o painel abre pelo
`/painel-macrex`. Uma barra sem o botão Conversas (num layout seu) ou sem o Changes (num do Herdr)
reconhecível fica de fora, com aviso.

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
em JSON).

O `sessao.json` ao lado é a marca de que o terminal tem uma sessão. A partir do plugin 1.23.1, a
sessão grava nele `{em, renova: true}` e o regrava a cada 10 segundos enquanto vive, e o mod só conta
o terminal enquanto o `em` tem menos de 45 segundos: depois que a sessão sai, o painel deixa o
terminal e passa a outro da aba que tenha sessão, ou ao repouso. A marca de um plugin anterior
(`{em}`, gravada uma vez) não diz se a sessão ainda vive: vale por existir, e o painel segue
mostrando o último estado dela.

Com o `dados.json` numa versão que conhece, o mod desenha a visão. Sem o arquivo (a sessão de um
plugin anterior à 1.23.0) ou com uma versão que não conhece, ele desenha a árvore em células de
JetBrains Mono 12.5px, de 7.5px por 17px (`line_height("17px")`, já que um número puro é
multiplicador), com min-width 0 em cada Box e Text, como o Yoga faz.

O mod grava a `vista.json` (`{em, colunas, linhas, grill: 1}`) assim que aparece e a cada segundo depois. O
`grill: 1` anuncia que este mod desenha a rodada e a tela final do grill no painel: sem ele (um mod
anterior), o plugin leva a rodada à página da grill-tela. Com a
vista recente, a sessão desenha a árvore e roda os cliques; sem ela, grava só o `dados.json`, sem rodar o
git, para o painel abrir já com a visão. O mod lê a pasta do terminal quando ela muda (`watchFolder`),
e fica em branco até a primeira leitura, em vez de mostrar o repouso. Cliques e digitação vão como `{id, key, tipo, texto}` na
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
ação, o repouso, o grill sem leva e a leva fechada) e, em células, a árvore de
`mods/painel-macrex/arvore-de-exemplo.js`, que tem um nó de cada tipo do pane (a queda de quem roda um
plugin anterior à 1.23.0). O script confere que a pasta `exemplos` e o `indice.js` dela, que é o que o
mod desenha, trazem os mesmos exemplos, e que todos eles e a árvore foram desenhados. Ele sai com 0 e
a contagem (`N/N exemplos e a árvore de exemplo`), ou com 1 e a saída do check quando o desenho
quebra, quando a pasta e o `indice.js` não batem ou quando algo fica sem desenho. A leitura dos
arquivos da sessão, a escolha do terminal, a fila de pedidos e a gravação da vista (o `ler()`, o
`escolher()`, o `pedir()` e o `marcarVista()` do `main.js`) não rodam em verificação: o check não
cobre nenhum dos quatro.

Os exemplos saem da própria visão, pelo `scripts/exemplos-da-visao.ts` do macrex-skills, que os
regrava quando o contrato muda: não os edite à mão. A árvore de exemplo é escrita à mão, e ganha um
nó quando o desenho em células passa a tratar um tipo ou uma prop nova.

Para conferir a cópia instalada: `herdr-app check ~/.config/herdr-app/mods/painel-macrex`.

O `instalar.mjs` confere a si mesmo com `assert` a cada execução antes de mexer em qualquer arquivo.
