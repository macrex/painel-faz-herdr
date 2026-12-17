// Painel da leva do macrex-skills (o /painel-macrex do Claude Code) na coluna da direita, junto
// de Files, Changes e Conversas. A sessão do Claude Code num terminal do app grava em
// <appHome>/painel-macrex/<terminal>/, na máquina do terminal, a visão pronta do painel (dados.json) e a árvore do pane dela
// (arvore.json). Este mod desenha a visão como aplicativo: o cabeçalho e a barra de abas parados, o
// corpo da aba rolando e a barra de ação parada no rodapé, na fonte de interface do app. Sem a visão
// (a sessão de um plugin antigo) ou com uma versão dela que não conhece, desenha a árvore igual ao
// pane, em células de uma fonte mono. Grava ali a vista.json (o tamanho, a cada segundo em que
// aparece) e manda cliques e digitação pela pedidos.json, que a sessão lê e roda como no pane.

import { View, div, image, svg } from "gpui-kit";
import { v_flex, h_flex, InputState, Input, Scrollbar, Progress, ProgressTrack, ProgressIndicator } from "gpui-base";
import { readTextFile, writeTextFile, watchFolder, exec, appHome, focused, panes, layout, window, theme, checking } from "herdr";
// as visões de exemplo, uma por aba e por tipo de barra: o desenho de todas roda em verificação
import EXEMPLOS from "./exemplos/indice.js";
// a árvore do pane de exemplo, com um nó de cada tipo: em verificação, passa pelo desenho em células
import ARVORE from "./arvore-de-exemplo.js";

const ESTE = "painel-macrex";
const BASE = () => `${appHome()}/painel-macrex`;
// o terminal de outra máquina vem como <máquina>/<id>, como no hc ls
const remoto = (terminal) => Boolean(terminal?.includes("/"));
// a célula do terminal: a JetBrains Mono avança 0,6 em
const FONTE = "JetBrains Mono";
const TAM = 12.5;
const CW = TAM * 0.6;
const LH = 17;
const LER_MS = 400;
// depois de um clique, a leitura sem vigia (o terminal de outra máquina) olha a cada RAPIDO_MS por RAPIDO_POR
const RAPIDO_MS = 100;
const RAPIDO_POR = 3000;
// a aba clicada aparece aberta já no clique, até a sessão mandá-la ou por ABA_MS
const ABA_MS = 5000;
const VISTA_MS = 1000;
// a marca da sessão (sessao.json), que o plugin 1.23.1 em diante renova a cada 10 s, vale por 45 s
const SESSAO_MS = 45000;
// a digitação no campo do filtro vale por 2 s contra o valor que a sessão manda
const DIGITANDO_MS = 2000;
// as cores do pane (hooks/painel/dominio/vocabulario.ts do macrex-skills)
const FUNDO = "#24283b", TEXTO = "#c0caf5", APAGADO = "#8b93b8", VERDE = "#9ece6a", VERMELHO = "#f7768e", AZUL = "#7aa2f7";
const NOMES = { gray: "#808080", grey: "#808080", green: VERDE, red: VERMELHO, blue: AZUL, yellow: "#e0af68", white: "#ffffff", black: "#000000", cyan: "#7dcfff", magenta: "#bb9af7" };
// o repouso do pane (hooks/painel/dominio/vocabulario.ts): os z e a frase; o Claude é o clawd-dormindo.svg
const RONCO = 700;
const ZS = [
  ["          Z", "", ""],
  ["", "", "        z"],
  ["", "         z", "        z"],
  ["          Z", "         z", ""],
];
const QUIETO = [..."TUDO QUIETO POR AQUI"].join(" ");
const LARANJA = "#d77757";
const cor = (c) => (typeof c === "string" ? NOMES[c] ?? c : undefined);
// o dimColor do Ink: a cor a 60%
const apagar = (c) => (/^#[0-9a-f]{6}$/i.test(c) ? `${c}99` : c);

// ---- o desenho da visão (dados.json): mais duas cores do pane, as que faltavam a ele e os ajudantes ----
const CARTAO = "#1f2335", CHIP = "#292e42";
// o valor em dólar e o quantitativo de tokens, cada um com a sua cor (vocabulario.ts do macrex-skills)
const COR_DOLAR = "#73daca", COR_TOKENS = "#bb9af7";
const POCO = "#1a1d2c", BORDA = "#343a55", FIO = "#2b3047", TRILHO = "#3b4261", CONTORNO = "#4a5175", AMARELO = NOMES.yellow;
const DO_TICKET = { verde: VERDE, vermelho: VERMELHO, "em-curso": LARANJA, aguardando: AMARELO, pendente: TRILHO };
// a cor do estado de um ticket, de um item ou de um segmento: o estado que este desenho não conhece
// vai como o pendente, em vez de derrubar o painel inteiro
const doEstado = (estado) => DO_TICKET[estado] ?? DO_TICKET.pendente;
// os ícones são máscaras tingidas pela cor: os do app (workspace-chrome) e os quatro que ele não tem
const ICONES = { check: "workspace-chrome/check", seta: "workspace-chrome/chevron-right", baixo: "workspace-chrome/chevron-down", relogio: "workspace-chrome/clock",
  documento: "workspace-chrome/file-text", pasta: "workspace-chrome/folder", lupa: "workspace-chrome/search", traco: "workspace-chrome/minus",
  branch: "workspace-chrome/git-branch", mais: "workspace-chrome/plus",
  alerta: `${ESTE}/alerta`, fora: `${ESTE}/fora`, copiar: `${ESTE}/copiar`, desfazer: `${ESTE}/desfazer`,
  "git-commit": `${ESTE}/git-commit`, "git-pull": `${ESTE}/git-pull`, "git-push": `${ESTE}/git-push`, "git-fetch": `${ESTE}/git-fetch`, "git-branch": `${ESTE}/git-branch`, "git-merge": `${ESTE}/git-merge` };
const icone = (nome, tam, c) => svg(`mods/${ICONES[nome]}.svg`).size(tam).flex_none().text_color(c);
// o ícone de cada ação da barra do Git, e a cor do Resolver com IA
const ICONE_DO_GIT = { "changes:ir-commit": "git-commit", "changes:pull": "git-pull", "changes:push": "git-push", "changes:fetch": "git-fetch", "changes:nova": "git-branch", "changes:merge": "git-merge" };
const ROXO = "#bb9af7";
// as raias do grafo do Histórico, uma cor por coluna como no git log --graph --color, e o selo de cada tipo de ref
const CORES_DAS_RAIAS = [AZUL, VERDE, LARANJA, ROXO, AMARELO, "#7dcfff", VERMELHO];
const COR_DO_REF = { atual: VERDE, local: AZUL, remoto: ROXO, tag: AMARELO };
// a marca redonda do que está em curso
const ponto = (c, tam = 8) => div().size(tam).flex_none().rounded_full().bg(c);
// uma pílula de estado: o texto na cor sobre a mesma cor a 18%, com um ícone na frente se vier
const pilula = (texto, c, ic) => h_flex().flex_none().gap(5).px(8).py(2).rounded_full().bg(`${c}2e`).text_color(c).text_size(12).font_medium().whitespace_nowrap()
  .when(Boolean(ic), (el) => el.child(icone(ic, 12, c))).child(texto);
// uma barra de progresso: o trilho e, na cor, a fração de 0 a 1; quem chama dá a largura
const medidor = (id, fracao, c) => {
  const pct = Math.round(Math.min(1, Math.max(0, fracao)) * 100);
  return Progress.new(id).value(pct).child(ProgressTrack.new().w_full().h(4).rounded(2).bg(CHIP).child(ProgressIndicator.new().h_full().w(`${pct}%`).rounded(2).bg(c)));
};
// um bloco do corpo: a caixa mais escura de cantos arredondados, em coluna
const bloco = (id) => v_flex().id(id).p(12).rounded(10).bg(CARTAO);
// o título apagado de um bloco, de uma seção ou de um campo
const rotulo = (texto) => div().text_size(12).font_semibold().text_color(APAGADO).child(texto);
// as linhas somadas e tiradas, em mono
const maisMenos = (mais, menos) => h_flex().flex_none().gap(6).font_family(FONTE).text_size(12)
  .child(div().text_color(VERDE).child(`+${mais}`)).child(div().text_color(VERMELHO).child(`−${menos}`));
// a proporção das linhas somadas (verde) e tiradas (vermelho); quem chama dá a largura e a altura
const proporcao = (mais, menos) => h_flex().gap(2)
  .child(div().h_full().w(`${Math.round((mais / (mais + menos)) * 100)}%`).rounded(3).bg(VERDE))
  .child(div().h_full().flex_1().rounded(3).bg(VERMELHO));
// o modelo de um agente, que a visão manda curto, numa etiqueta em mono
const chipDoModelo = (m) => div().flex_none().px(6).py(1).rounded(4).bg(CHIP).font_family(FONTE).text_size(11).text_color(APAGADO).child(m);
// um tempo, um custo ou uma contagem, em mono
const mono = (texto) => div().flex_none().font_family(FONTE).text_size(12).child(texto);
// a cor e o fundo de uma linha de diff: somada, tirada, cabeçalho do hunk ou contexto
const doDiff = (l) => (l.startsWith("+") && !l.startsWith("+++") ? [VERDE, "#9ece6a1f"]
  : l.startsWith("-") && !l.startsWith("---") ? [VERMELHO, "#f7768e1f"]
  : l.startsWith("@@") ? [AZUL, null] : [APAGADO, null]);

function achar(no, id) {
  if (no?.id === id) return no;
  for (const filho of no?.children ?? []) {
    const achado = achar(filho, id);
    if (achado) return achado;
  }
  return null;
}
// a vista só bate com o painel aberto nesta aba da pilha e a janela à mostra
function aVista() {
  const raiz = layout(), painel = achar(raiz, "panel"), pilha = achar(raiz, "panel-body");
  return Boolean(painel && !painel.hidden && pilha?.active === ESTE && window()?.visible !== false);
}

export default class PainelMacrex extends View {
  init(_props, cx) {
    // undefined até a primeira leitura: o painel fica em branco, sem o repouso piscar antes da visão
    this.terminal = undefined;
    this.visto = false;
    this.vigia = null;
    // a pasta do app de cada outra máquina, que o exec pergunta uma vez
    this.casas = new Map();
    this.texto = null;
    this.arvore = null;
    // a visão pronta do painel (o dados.json na versão 1 do contrato) e o texto de onde ela saiu
    this.dados = null;
    this.visao = null;
    this.largura = 368;
    this.altura = 600;
    this.fila = Promise.resolve();
    this.ultimoId = 0;
    this.rapidoAte = 0;
    this.abaPedida = null;
    // o único Input do pane é o filtro da aba Arquivos, e o da visão, o da aba Código
    this.campo = InputState.new({ placeholder: "" });
    this.campoKey = null;
    // o último texto do campo que a sessão conhece (o que ela mandou ou o que o campo já pediu) e a
    // hora da última digitação
    this.avisado = "";
    this.digitouEm = 0;
    // o redesenho a cada tecla tira a dica do campo vazio, que a aba Código desenha por baixo dele
    this.campo.on("change", (_e, cx) => {
      const texto = this.campo.value();
      // o set_value do campoCom() não é digitação: nada a pedir à sessão, nem a redesenhar
      if (texto === this.avisado) return;
      this.avisado = texto;
      this.digitouEm = Date.now();
      if (this.campoKey) this.pedir({ key: this.campoKey, tipo: "input", texto });
      cx.notify();
    });
    this.campo.on("submit", () => this.campoKey && this.pedir({ key: this.campoKey, tipo: "submit", texto: this.campo.value() }));
    // os campos da aba Changes, um por key (a mensagem do commit e o nome da branch nova): os dois
    // podem estar na tela juntos, e o InputState so nasce no init. Os do grill no painel (a resposta
    // própria, a nota e a mensagem à parte da rodada, e o ajuste da tela final) são fixos: a questão é
    // uma por vez, e o valor deles troca com o dono que a visão manda
    this.campos = new Map(["changes:mensagem", "changes:nova:nome", "changes:busca", "rodada:propria", "rodada:nota", "rodada:texto", "final:ajuste"].map((key) => {
      const estado = InputState.new({ placeholder: "" });
      const c = { estado, avisado: null, dono: undefined, digitouEm: 0 };
      estado.on("change", (_e, cx) => {
        const texto = estado.value();
        if (texto === c.avisado) return;
        c.avisado = texto;
        c.digitouEm = Date.now();
        this.pedir({ key, tipo: "input", texto });
        cx.notify();
      });
      estado.on("submit", () => this.pedir({ key, tipo: "submit", texto: estado.value() }));
      return [key, c];
    }));
    if (checking()) return;
    cx.timer.every(LER_MS, (cx) => cx.spawn(async (cx) => { if (await this.ler()) cx.notify(); }));
    // a pasta do terminal seguido acorda a leitura assim que a sessão grava; o tique de LER_MS fica
    // para a troca de terminal e de foco, no lugar da vigia que o app recusar e no terminal de outra
    // máquina, que o watchFolder não alcança
    cx.spawn(async (cx) => {
      for (;;) {
        this.vigia = this.terminal && !remoto(this.terminal) ? watchFolder(this.dir()) : null;
        const acordou = this.vigia ? await this.vigia.catch(() => null) : null;
        // a vigia cancelada (o terminal mudou) ou recolhida pelo app volta vazia: espera um tique antes da próxima
        if (!acordou?.length) await cx.sleep(Date.now() < this.rapidoAte ? RAPIDO_MS : LER_MS);
        if (await this.ler()) cx.notify();
      }
    });
    cx.timer.every(VISTA_MS, (cx) => cx.spawn(async () => this.marcarVista()));
    // no repouso, o ronco: só os z mudam
    cx.timer.every(RONCO, (cx) => { if ((this.visao ? this.visao.repouso : !this.arvore) && aVista()) cx.notify(); });
  }

  dir(terminal = this.terminal) {
    return `${BASE()}/${terminal}`;
  }

  // a pasta do terminal na máquina dele: a sessão de outra máquina grava na pasta do app de lá
  async onde(terminal = this.terminal) {
    if (!remoto(terminal)) return { dir: this.dir(terminal), on: null };
    const [on, id] = terminal.split("/");
    let casa = this.casas.get(on);
    if (!casa) {
      casa = exec("sh", ["-c", 'printf %s "${HERDR_APP_HOME:-$HOME/.config/herdr-app}"'], { on })
        .then((r) => (r.code === 0 && r.stdout ? r.stdout : Promise.reject(new Error(r.stderr))));
      // a máquina fora do ar pergunta de novo no próximo tique
      casa.catch(() => this.casas.get(on) === casa && this.casas.delete(on));
      this.casas.set(on, casa);
    }
    return { dir: `${await casa}/painel-macrex/${id}`, on };
  }

  async lerArquivo(terminal, nome) {
    const { dir, on } = await this.onde(terminal);
    return readTextFile(`${dir}/${nome}`, { on });
  }

  // shortcut: o writeTextFile não grava em outra máquina, e lá o exec grava sem conferir o arquivo
  // lido; vale enquanto só um painel grava a vista e os pedidos daquele terminal
  async gravarArquivo(terminal, nome, texto, antes) {
    const { dir, on } = await this.onde(terminal);
    if (!on) return writeTextFile(`${dir}/${nome}`, texto, antes);
    const r = await exec("sh", ["-c", 'printf %s "$2" > "$1.tmp" && mv "$1.tmp" "$1"', "sh", `${dir}/${nome}`, texto], { on });
    if (r.code !== 0) throw new Error(r.stderr);
  }

  // o terminal seguido: o focado, quando tem a sessão do painel; senão o de antes, enquanto vive e
  // a tem; senão o primeiro da aba à mostra que a tem
  async escolher() {
    const vivos = panes().filter((p) => p.terminal);
    // a sessão que renova a marca ({ em, renova: true }) e parou de renovar já saiu; a marca sem o
    // renova (um plugin anterior à 1.23.1) ou que não fecha (a meio da gravação) vale por existir
    const tem = async (t) => {
      const marca = t ? await this.lerArquivo(t, "sessao.json").catch(() => null) : null;
      if (marca == null) return false;
      try {
        const { em, renova } = JSON.parse(marca);
        return renova !== true || Date.now() - em < SESSAO_MS;
      } catch {
        return true;
      }
    };
    const foco = focused()?.terminal;
    if (foco && foco !== this.terminal && (await tem(foco))) return foco;
    if (this.terminal && vivos.some((p) => p.terminal === this.terminal) && (await tem(this.terminal))) return this.terminal;
    const aba = focused()?.tab;
    for (const p of vivos.filter((p) => p.tab === aba)) if (await tem(p.terminal)) return p.terminal;
    return null;
  }

  async ler() {
    const abriu = aVista() && !this.visto;
    this.visto = aVista();
    if (!this.visto) return false;
    const terminal = await this.escolher();
    const mudou = terminal !== this.terminal;
    this.terminal = terminal;
    // a sessão do terminal novo, ou do painel que passa a aparecer, sabe da vista já, sem esperar o tique de VISTA_MS
    if (abriu || mudou) {
      if (mudou) this.vigia?.cancel();
      this.marcarVista();
    }
    // a aba clicada deixa de valer quando a sessão a manda, na troca de terminal e depois de ABA_MS
    if (this.abaPedida && (mudou || this.visao?.aba === this.abaPedida.id || Date.now() - this.abaPedida.em > ABA_MS)) this.abaPedida = null;
    // a visão é do terminal seguido: outro terminal começa sem ela, e o campo recebe o valor dele
    if (mudou) {
      this.dados = this.visao = this.campoKey = null;
      for (const c of this.campos.values()) c.avisado = null;
    }
    if (!terminal) {
      this.texto = this.arvore = null;
      return mudou;
    }
    // a leitura que falha (o dados.json acima do limite de leitura do app) vale como a de antes: a
    // visão que estava na tela fica, como no JSON que não fecha, em vez de o painel cair no repouso
    const dados = (await this.lerArquivo(terminal, "dados.json").catch(() => null)) ?? this.dados;
    let novo = mudou;
    // a sessão grava por cima: a meio da gravação o JSON não fecha, e fica o de antes
    if (dados !== this.dados) {
      try {
        // com uma versão do contrato que este desenho não conhece, como sem o arquivo, fica a árvore
        const v = JSON.parse(dados);
        this.visao = v?.v === 1 ? v : null;
        this.dados = dados;
        novo = true;
      } catch {}
    }
    // com a visão em uso a árvore não é desenhada: só a queda para as células a lê e interpreta
    const texto = this.visao ? null : await this.lerArquivo(terminal, "arvore.json").catch(() => null);
    if (texto !== this.texto || mudou) {
      try {
        this.arvore = texto ? JSON.parse(texto).arvore : null;
        this.texto = texto;
        novo = true;
      } catch {}
    }
    return novo;
  }

  async marcarVista() {
    const terminal = this.terminal;
    if (!aVista() || !terminal) return;
    const colunas = Math.max(20, Math.floor((this.largura - 2) / CW));
    const linhas = Math.max(10, Math.floor(this.altura / LH));
    const antes = await this.lerArquivo(terminal, "vista.json").catch(() => null);
    // grill: este mod desenha a rodada e a tela final do grill no painel; sem o anúncio, a sessão as leva à página
    await this.gravarArquivo(terminal, "vista.json", JSON.stringify({ em: Date.now(), colunas, linhas, grill: 1 }), antes).catch(() => null);
  }

  // os pedidos em fila, um de cada vez: cada gravação confere o arquivo que leu
  pedir(pedido) {
    const terminal = this.terminal;
    if (!terminal) return;
    this.ultimoId = Math.max(Date.now(), this.ultimoId + 1);
    this.rapidoAte = Date.now() + RAPIDO_POR;
    const id = this.ultimoId;
    this.fila = this.fila.then(async () => {
      const antes = await this.lerArquivo(terminal, "pedidos.json").catch(() => null);
      let fila = [];
      try { fila = JSON.parse(antes ?? "{}").fila ?? []; } catch { fila = []; }
      await this.gravarArquivo(terminal, "pedidos.json", JSON.stringify({ fila: [...fila, { id, ...pedido }].slice(-30) }), antes);
    }).catch(() => null);
  }

  // quebra: a linha longa desce para a de baixo em vez de vazar da caixa (a saída do git no aviso)
  texto_(t, i, quebra = false) {
    return String(t).split("\n").map((linha, j) => div().id(`l-${i}-${j}`).when(!quebra, (e) => e.whitespace_nowrap()).child(linha === "" ? " " : linha));
  }

  // o campo do filtro é um só nos dois desenhos, e a key dele é constante: ele recebe o valor da
  // sessão quando o terminal seguido muda (o ler() zera a campoKey) e quando o valor difere do campo
  // sem digitação recente, para a leitura de 400 ms não desfazer o que acabou de ser digitado
  // shortcut: os 2 s cobrem o eco da sessão (400 a 800 ms) e, com a sessão mais lenta que isso, o
  // campo volta ao valor de antes até o eco chegar; trocar quando a visão disser qual pedido já aplicou
  campoCom(key, valor) {
    if (this.campoKey !== key || (valor !== this.campo.value() && Date.now() - this.digitouEm > DIGITANDO_MS)) {
      this.avisado = valor;
      this.campo.set_value(valor);
    }
    this.campoKey = key;
  }

  // um campo da aba Changes pela key, com a regra do campoCom: o valor da sessão entra na primeira vez
  // e quando difere do campo sem digitação recente (a IA que escreveu a mensagem, o commit que a limpou).
  // O dono é o do campo do grill no painel: quando muda (outra questão, depois de um envio, ou a regra
  // da sessão que trocou o texto sem digitação), o valor entra na hora, mesmo com digitação recente
  campoDe(key, valor, dono) {
    const c = this.campos.get(key);
    if (c.avisado === null || c.dono !== dono || (valor !== c.estado.value() && Date.now() - c.digitouEm > DIGITANDO_MS)) {
      c.avisado = valor;
      c.dono = dono;
      c.estado.set_value(valor);
    }
    return c.estado;
  }

  // a caixa de um campo da visão ({ key, valor, placeholder }), com a dica desenhada por baixo dele
  // enquanto vazio, como a do filtro; mono, o texto em mono
  caixa(campo, { mono = false, borda = TRILHO } = {}) {
    const estado = this.campoDe(campo.key, campo.valor, campo.dono);
    return h_flex().id(`pm-campo-${campo.key}`).flex_1().min_w(150).h(32).px(10).rounded(8).bg(POCO).border_1().border_color(borda)
      .child(div().relative().flex_1().min_w(0).h_full()
        .when(estado.value() === "", (el) => el.child(h_flex().absolute().inset_0().overflow_hidden().whitespace_nowrap().text_color(APAGADO).text_size(12).child(campo.placeholder)))
        .child(Input.new(estado).size_full().text_size(12).text_color(TEXTO).when(mono, (el) => el.font_family(FONTE))));
  }

  // a troca de vista da aba Changes: um controle segmentado, a ligada mais clara, com o selo ao lado;
  // embaixo, enquanto a sessão recarrega o git (a cada abertura e troca de vista), o atualizando
  vistas(vs, atualizando) {
    const segmentos = h_flex().id("pm-vistas").gap(2).p(2).rounded(8).bg(CARTAO)
      .children(vs.map((v) => h_flex().id(v.key).flex_1().h(28).gap(6).justify_center().rounded(6).cursor_pointer()
        .when(v.ligada, (el) => el.bg(CHIP).font_semibold())
        .when(!v.ligada, (el) => el.text_color(APAGADO).font_medium().hover((s) => s.text_color(TEXTO)))
        .on_click(this.clique(v.key))
        .child(v.rotulo)
        .when(Boolean(v.selo), (el) => el.child(div().font_family(FONTE).text_size(11).child(v.selo)))));
    if (!atualizando) return segmentos;
    return v_flex().gap(6).child(segmentos)
      .child(h_flex().id("pm-atualizando").gap(6).items_center().text_size(12).text_color(AMARELO).child(ponto(AMARELO, 6)).child(atualizando));
  }

  // um nó da árvore do pane: Box, Text, Button, Code ou Input, com as props do Ink em células
  // na coluna, como no terminal, nada encolhe na altura: a rolagem é do corpo
  // o pedaço de uma linha larga (o Text de vários pedaços) nunca quebra: as colunas já foram contadas
  no(n, i, coluna = true, pedaco = false) {
    if (n == null || n === false) return null;
    if (typeof n === "string" || typeof n === "number") return h_flex().children(this.texto_(n, i));
    const p = n.props ?? {};
    const emColuna = n.type === "Box" && p.flexDirection === "column";
    const sozinho = n.type === "Text" && (n.children ?? []).length === 1 && typeof n.children[0] === "string";
    const filhos = (n.children ?? []).map((f, j) => this.no(f, `${i}.${j}`, emColuna, pedaco || (n.type === "Text" && !sozinho))).filter(Boolean);
    if (n.type === "Box") {
      // o Yoga do Ink tem min-width 0: o Box encolhe na linha e o texto dele quebra
      let el = div().id(`b-${i}`).flex().min_w(0);
      if (coluna && p.flexShrink == null) el = el.flex_shrink_0();
      el = p.flexDirection === "column" ? el.flex_col() : el.flex_row();
      if (p.gap) el = el.gap_x(p.gap * CW).gap_y(p.gap * LH);
      if (p.columnGap) el = el.gap_x(p.columnGap * CW);
      if (p.rowGap) el = el.gap_y(p.rowGap * LH);
      const x = (v) => v * CW, y = (v) => v * LH;
      const lados = [["padding", "p", null], ["paddingX", "px", x], ["paddingY", "py", y], ["paddingLeft", "pl", x], ["paddingRight", "pr", x], ["paddingTop", "pt", y], ["paddingBottom", "pb", y],
        ["marginX", "mx", x], ["marginY", "my", y], ["marginLeft", "ml", x], ["marginRight", "mr", x], ["marginTop", "mt", y], ["marginBottom", "mb", y]];
      for (const [prop, metodo, conta] of lados) if (p[prop]) el = conta ? el[metodo](conta(p[prop])) : el.px(x(p[prop])).py(y(p[prop]));
      if (p.flexWrap === "wrap") el = el.flex_wrap().content_start();
      if (p.flexGrow) el = el.flex_grow(p.flexGrow);
      if (p.flexShrink === 0) el = el.flex_shrink_0();
      if (typeof p.width === "number") el = el.w(p.width * CW);
      else if (p.width === "100%") el = el.w_full();
      el = { "flex-start": (e) => e.items_start(), center: (e) => e.items_center(), "flex-end": (e) => e.items_end() }[p.alignItems]?.(el) ?? el;
      el = { "space-between": (e) => e.justify_between(), center: (e) => e.justify_center(), "flex-end": (e) => e.justify_end(), "space-around": (e) => e.justify_around() }[p.justifyContent]?.(el) ?? el;
      if (p.backgroundColor) el = el.bg(cor(p.backgroundColor));
      return el.children(filhos);
    }
    if (n.type === "Text") {
      // um texto só quebra como no Ink; vários pedaços (a linha larga) ficam numa linha
      let el = sozinho ? div().id(`t-${i}`) : h_flex().id(`t-${i}`).items_start();
      el = pedaco ? el.whitespace_nowrap().flex_shrink_0() : (sozinho ? el.whitespace_normal() : el).min_w(0);
      if (coluna) el = el.flex_shrink_0();
      const c = cor(p.color);
      if (c || p.dimColor) el = el.text_color(p.dimColor ? apagar(c ?? TEXTO) : c);
      if (p.bold) el = el.font_bold();
      if (p.backgroundColor) el = el.bg(cor(p.backgroundColor));
      if (p.underline) el = el.underline();
      if (p.wrap?.startsWith?.("truncate")) el = el.truncate().min_w(0);
      return sozinho ? el.child(n.children[0]) : el.children(filhos);
    }
    if (n.type === "Button") {
      const rotulo = p.plain ? p.label : `[ ${p.label} ]`;
      return div().id(`btn-${p.key}`).flex_none().whitespace_nowrap().cursor_pointer()
        .when(Boolean(p.dimColor), (el) => el.text_color(APAGADO))
        .hover((s) => s.text_color(TEXTO).underline())
        .on_click((_e, cx) => { this.pedir({ key: p.key, tipo: "press" }); cx.notify(); })
        .child(rotulo);
    }
    if (n.type === "Code") {
      const linhas = String(p.source ?? "").replace(/\n$/, "").split("\n");
      const daLinha = (l) => (p.format !== "diff" ? [TEXTO, null] : doDiff(l));
      return v_flex().id(`c-${i}`).overflow_hidden().children(linhas.map((l, j) => {
        const [fg, bg] = daLinha(l);
        return div().id(`c-${i}-${j}`).whitespace_nowrap().overflow_hidden().text_color(fg).when(Boolean(bg), (el) => el.bg(bg)).child(l === "" ? " " : l);
      }));
    }
    if (n.type === "Input") {
      this.campoCom(p.key, p.value ?? "");
      return div().id(`in-${p.key}`).flex_1().min_w(0)
        .child(Input.new(this.campo).h(LH + 6).px(CW).bg("#292e42").text_color(TEXTO).text_size(TAM).font_family(FONTE));
    }
    return null;
  }

  // sem a árvore de uma sessão, o repouso do pane (aba-repouso.ts do macrex-skills) sem a barra de
  // abas: a frase, se cabe, e o Claude dormindo em vetor (os blocos da fonte deixam frestas), com
  // os z do ronco subindo em diagonal, do menor ao maior
  repouso() {
    const zs = ZS[Math.floor(Date.now() / RONCO) % ZS.length];
    const comFrase = Math.floor((this.largura - 2) / CW) >= QUIETO.length + 2;
    // a linha de cima do quadro é o Z grande, a de baixo o z pequeno, perto da cabeça
    const z = (r) => div().id(`z-${r}`).h(22).flex().items_end().font_bold().text_color(`${LARANJA}99`)
      .text_size([24, 18, 13][r]).mr([0, 16, 30][r]).child(zs[r].trim() || " ");
    return v_flex().items_center()
      .when(comFrase, (el) => el.child(div().mb(2 * LH).font_family(FONTE).text_size(TAM).font_bold().text_color(NOMES.gray).whitespace_nowrap().child(QUIETO)))
      .child(v_flex().w(162).items_end().pr(6).children([0, 1, 2].map(z)))
      .child(image("mods/painel-macrex/clawd-dormindo.svg").w(162).h(76));
  }

  // o repouso no meio do espaço que sobra: o painel inteiro sem sessão, ou sob a barra de abas
  quieto() {
    return v_flex().id("pm-repouso").flex_1().min_h(0).justify_center().items_center()
      .font_family(FONTE).text_size(TAM).line_height(`${LH}px`).text_color(TEXTO)
      .child(this.repouso());
  }

  // ---- o desenho da visão: os textos e as frações vêm prontos da sessão (dados.json) ----

  // o clique numa ação da visão devolve a key dela; a sessão acha o efeito na árvore do pane
  clique(key) {
    return (_e, cx) => { this.pedir({ key, tipo: "press" }); cx.notify(); };
  }

  // um botão de uma ação ({ key, rotulo }): de contorno na cor c, ou cheio (o passo que se espera);
  // h é a altura, passo o número do passo na frente, marca um elemento na frente do rótulo
  botao(acao, { c = TEXTO, borda = TRILHO, cheio = false, h = 28, passo = null, marca = null } = {}) {
    return h_flex().id(`btn-${acao.key}`).flex_none().h(h).px(h > 30 ? 12 : 10).gap(6).justify_center().rounded(8).cursor_pointer()
      .text_size(h > 30 ? 13 : 12).font_medium().whitespace_nowrap()
      .when(cheio, (el) => el.bg(LARANJA).text_color(CARTAO).font_semibold().hover((s) => s.opacity(0.9)))
      .when(!cheio, (el) => el.border_1().border_color(borda).text_color(c).hover((s) => s.bg(CHIP)))
      .on_click(this.clique(acao.key))
      .when(passo != null, (el) => el.child(div().size(18).flex().flex_none().items_center().justify_center().rounded_full()
        .bg(cheio ? `${CARTAO}38` : CHIP).text_color(cheio ? CARTAO : APAGADO).font_family(FONTE).text_size(11).child(String(passo))))
      .when(Boolean(marca), (el) => el.child(marca))
      .child(acao.rotulo);
  }

  // a casca: o cabeçalho e a barra de abas parados, o corpo da aba rolando e a barra de ação parada no
  // rodapé, irmã da área que rola (o layout do mod changes do app); em repouso, o Claude dormindo no corpo
  casca(v) {
    const desenho = { resumo: this.abaResumo, grill: this.abaGrill, execucao: this.abaExecucao, codigo: this.abaCodigo, changes: this.abaChanges, uso: this.abaUso }[v.corpo?.tipo];
    const rola = `pm-rola-${v.aba}`;
    return v_flex().size_full().min_h(0).text_size(13).line_height(1.45).text_color(TEXTO)
      .child(this.cabecalho(v.cabecalho))
      .child(this.abas(v))
      .when(v.repouso || !desenho, (el) => el.child(this.quieto()))
      .when(!v.repouso && Boolean(desenho), (el) => el.child(div().flex_1().min_h(0).relative()
        .child(v_flex().id(rola).absolute().inset_0().overflow_y_scroll().child(div().flex_none().p(14).child(desenho.call(this, v.corpo))))
        .child(Scrollbar.vertical(rola).absolute().inset_0())))
      .when(Boolean(v.barra), (el) => el.child(this.barra(v.barra)));
  }

  // o documento da leva (ou o pedido do grill), o modo e o branch, o tempo total e a fase em curso;
  // estreito, o tempo e a fase descem para a linha de baixo
  cabecalho(c) {
    return h_flex().flex_none().flex_wrap().items_start().gap_x(12).gap_y(6).px(14).pt(12).pb(8)
      .child(v_flex().flex_1().min_w(190).gap(2)
        .child(div().text_size(12).text_color(APAGADO).child(c.sobre))
        .child(div().text_size(16).font_semibold().line_height(1.3).child(c.titulo)))
      .when(Boolean(c.tempo || c.fase), (el) => el.child(v_flex().flex_none().ml("auto").items_end().gap(4)
        .when(Boolean(c.tempo), (e) => e.child(div().font_family(FONTE).text_size(18).font_medium().line_height(1.2).child(c.tempo)))
        .when(Boolean(c.fase), (e) => e.child(pilula(c.fase.texto, c.fase.estado === "em-curso" ? LARANJA : VERDE)))));
  }

  // a barra de abas, com o selo da Execução e o da Código; estreita, quebra em duas linhas
  abas(v) {
    return h_flex().id("pm-abas").flex_none().flex_wrap().px(7).border_b(1).border_color(BORDA)
      .children(v.abas.map((a) => {
        const aberta = a.id === (this.abaPedida?.id ?? v.aba);
        return h_flex().id(a.key).flex_none().h(36).px(7).gap(5).border_b(2).border_color(aberta ? LARANJA : "#00000000").cursor_pointer()
          .text_color(aberta ? TEXTO : APAGADO)
          .when(aberta, (el) => el.font_semibold())
          .when(!aberta, (el) => el.font_medium().hover((s) => s.text_color(TEXTO)))
          .on_click((e, cx) => { this.abaPedida = { id: a.id, em: Date.now() }; this.clique(a.key)(e, cx); })
          .child(a.nome)
          .when(Boolean(a.selo), (el) => el.child(div().px(6).py(1).rounded_full().bg(CHIP).text_color(TEXTO).font_family(FONTE).text_size(11).font_medium().child(a.selo)));
      }));
  }

  // a barra de ação, nos tipos da visão: o Prompt com o Clear (passo 1), o Executar (passo 2) e
  // o Grill na tela; o diff aberto; o grill aguardando; a rodada e a tela final do grill no painel; o
  // alerta; o aviso do /cpv; o commit e o push
  barra(b) {
    const c = b.tipo === "alerta" ? (b.vermelho ? VERMELHO : AMARELO) : LARANJA;
    // a marca e o texto, que quebra de linha; os botões descem para a linha de baixo quando não cabem
    const comMarca = (marca, ...botoes) => [h_flex().flex_wrap().justify_end().gap(8)
      .child(h_flex().flex_1().min_w(150).gap(8).items_start().child(marca).child(div().flex_1().min_w(0).child(b.texto)))
      .children(botoes.filter(Boolean))];
    const linhas = {
      prompt: () => [
        h_flex().flex_wrap().gap(8)
          .child(rotulo("Prompt da leva").flex_none())
          .child(div().id("pm-prompt").flex_1().min_w(170).px(10).py(4).rounded(6).bg(POCO).font_family(FONTE).text_size(12).truncate().tooltip(b.texto).child(b.texto)),
        h_flex().flex_wrap().gap(8)
          .child(this.botao(b.clear, { h: 36, borda: CONTORNO, passo: 1 }))
          .child(this.botao(b.executar, { h: 36, cheio: true, passo: 2 }).flex_1())
          .when(Boolean(b.tela), (el) => el.child(this.botao(b.tela, { h: 36, marca: icone("fora", 12, TEXTO) }))),
      ],
      diff: () => [h_flex().flex_wrap().justify_end().gap(8)
        .child(h_flex().id("pm-aberto").flex_1().min_w(150).gap(6).tooltip(b.caminho)
          .child(div().flex_none().text_color(APAGADO).child("Aberto ·"))
          .child(div().min_w(0).truncate().font_semibold().child(b.nome))
          .child(maisMenos(b.mais, b.menos)))
        .child(this.botao(b.copiar, { h: 30, borda: CONTORNO, marca: icone("copiar", 12, TEXTO) }))
        .child(this.botao(b.descartar, { h: 30, c: VERMELHO, borda: `${VERMELHO}73`, marca: icone("desfazer", 12, VERMELHO) }))],
      grill: () => comMarca(ponto(c).mt(5), this.botao(b.abrir, { h: 30, c, borda: c })),
      // a rodada do grill no painel: o progresso e o Seguir no terminal; embaixo, o Anterior e, cheio, o
      // Próxima ou, na última questão, o Revisar antes de enviar; na revisão, o Voltar às perguntas e,
      // cheio, o Enviar tudo ao agente (o plugin anterior manda o Enviar na última questão)
      rodada: () => [
        h_flex().flex_wrap().items_center().justify_end().gap(8)
          .child(h_flex().flex_1().min_w(120).gap(8).child(ponto(LARANJA)).child(div().flex_1().min_w(0).text_size(12).text_color(APAGADO).child(b.texto)))
          .child(this.botao(b.terminal, { c: APAGADO })),
        h_flex().flex_wrap().gap(8)
          .when(Boolean(b.anterior), (el) => el.child(this.botao(b.anterior, { h: 36, borda: CONTORNO })))
          .when(Boolean(b.voltar), (el) => el.child(this.botao(b.voltar, { h: 36, borda: CONTORNO })))
          .when(Boolean(b.proxima), (el) => el.child(this.botao(b.proxima, { h: 36, cheio: true }).flex_1()))
          .when(Boolean(b.revisar), (el) => el.child(this.botao(b.revisar, { h: 36, cheio: true }).flex_1()))
          .when(Boolean(b.enviar), (el) => el.child(this.botao(b.enviar, { h: 40, cheio: true }).flex_1())),
      ],
      // a tela final do grill no painel: o Ajustar e, cheio, o Confirmo o entendimento; com o ajuste
      // aberto, o campo dele, o Cancelar e, cheio, o Enviar ajuste; a recusa do envio fica aqui no
      // rodapé, à vista, e não no corpo que rola
      final: () => [
        h_flex().gap(8).items_start().child(icone("documento", 14, LARANJA).mt(2)).child(div().flex_1().min_w(0).text_size(12).text_color(APAGADO).child(b.texto)),
        ...(b.ajuste ? [rotulo("O que precisa mudar?"), h_flex().child(this.caixa(b.ajuste, { borda: LARANJA }))] : []),
        ...(b.erro ? [div().text_size(12).text_color(VERMELHO).child(b.erro)] : []),
        h_flex().flex_wrap().gap(8)
          .when(Boolean(b.cancelar), (el) => el.child(this.botao(b.cancelar, { h: 36, borda: CONTORNO })))
          .when(Boolean(b.ajustar), (el) => el.child(this.botao(b.ajustar, { h: 36, borda: CONTORNO })))
          .when(Boolean(b.enviar), (el) => el.child(this.botao(b.enviar, { h: 36, cheio: true }).flex_1()))
          .when(Boolean(b.confirmar), (el) => el.child(this.botao(b.confirmar, { h: 36, cheio: true }).flex_1())),
      ],
      alerta: () => comMarca(icone("alerta", 16, c).mt(1),
        b.mais > 0 && pilula(`+${b.mais}`, APAGADO),
        b.parar && this.botao(b.parar, { h: 30, c, borda: c, marca: div().size(8).flex_none().rounded(2).bg(c) })),
      cpv: () => comMarca(icone("alerta", 16, AMARELO).mt(1)),
      // a mensagem do commit: o campo, a IA (Refazer e Mais curta depois dela), o Emendar, o Push logo
      // em seguida e o Commit cheio
      commit: () => [
        h_flex().flex_wrap().items_center().gap(8)
          .child(rotulo("Mensagem do commit").flex_1())
          .when(Boolean(b.ia), (el) => el.child(this.botao(b.ia, { c: LARANJA, borda: LARANJA })))
          .when(Boolean(b.curta), (el) => el.child(this.botao(b.curta, { borda: CONTORNO }))),
        this.caixa(b.mensagem, { mono: true, borda: b.iaTexto ? LARANJA : TRILHO }),
        ...(b.iaTexto ? [div().text_size(12).text_color(APAGADO).child(b.iaTexto)] : []),
        h_flex().flex_wrap().items_center().gap(8)
          .children([b.emendar, b.pushDepois].filter(Boolean).map((a) => this.botao(a, { c: a.ligado ? TEXTO : APAGADO, borda: a.ligado ? AZUL : TRILHO, marca: a.ligado && icone("check", 12, AZUL) })
            .when(a.ligado, (e) => e.bg(`${AZUL}24`).font_semibold())))
          .when(Boolean(b.commit), (el) => el.child(this.botao(b.commit, { h: 36, cheio: true }).flex_1()))
          .when(Boolean(b.falta), (el) => el.child(div().flex_1().h(36).flex().items_center().justify_center().rounded(8).border_1().border_color(TRILHO).text_color(APAGADO).text_size(12).child(b.falta))),
      ],
      // o Historico com o que enviar: o texto e o Push cheio
      push: () => comMarca(icone("seta", 14, LARANJA).mt(2), this.botao(b.push, { h: 32, cheio: true })),
    }[b.tipo];
    return v_flex().id("pm-barra").flex_none().gap(8).px(14).py(10).border_t(1).border_color(b.tipo === "prompt" ? `${LARANJA}8c` : BORDA).bg(CARTAO)
      .children(linhas ? linhas() : [div().child(b.texto ?? "")]);
  }

  // ---- o corpo de cada aba: recebe o corpo da visão (v.corpo) e devolve um elemento ----

  // o Resumo: o bloco Fases, os quatro blocos que levam à aba de cada um, o Limpar painel e, com a
  // leva fechada, o Histórico
  abaResumo(c) {
    const f = c.fases, p = f.previsao;
    const semSkill = f.trilho.filter((fase) => fase.semSkill);
    const naCor = p?.acima ? AMARELO : VERDE;
    // a barra da janela de 5 horas e a do contexto: o nome e a porcentagem em cima, a barra embaixo
    const limite = (id, m) => v_flex().gap(3).text_size(12)
      .child(h_flex().justify_between().gap(6).child(div().text_color(APAGADO).child(m.nome)).child(div().font_family(FONTE).child(m.texto)))
      .child(medidor(id, m.fracao, AZUL));
    const linha = (texto) => div().text_size(12).text_color(APAGADO).child(texto);
    return v_flex().gap(10)
      .child(bloco("pm-fases").gap(10)
        .child(h_flex().flex_wrap().justify_between().gap_x(10).child(rotulo("Fases")).child(linha(f.texto)))
        .child(this.trilho(f.trilho))
        .when(semSkill.length > 0, (el) => el.child(div().text_size(11).text_color(AMARELO)
          .child(`! sem a skill: ${semSkill.map((fase) => `${fase.nome} (${fase.semSkill})`).join(", ")}`)))
        .when(Boolean(p), (el) => el.child(h_flex().flex_wrap().gap_x(10).gap_y(4).text_size(12).text_color(APAGADO)
          .child(medidor("pm-previsao", p.fracao, naCor).flex_1().min_w(70))
          // a porcentagem do previsto em destaque, na cor; o tempo da máquina contra o previsto, apagado
          .child(h_flex().flex_wrap().gap_x(4).child(div().font_semibold().text_color(naCor).child(p.destaque)).child(div().child(`· ${p.texto}`))))))
      .child(div().flex().flex_row().flex_wrap().gap(10)
        .child(this.cartao(c.grill, "Grill", [
          c.grill.texto && h_flex().gap(6).items_start().text_size(12)
            .child(c.grill.estado === "concluido" ? icone("check", 12, VERDE).mt(3) : ponto(LARANJA).mt(5))
            .child(div().flex_1().min_w(0).child(c.grill.texto)),
        ]))
        .child(this.cartao(c.execucao, "Execução", [
          c.execucao.segmentos.length > 0 && h_flex().gap(3).my(3).children(c.execucao.segmentos.map((s) => div().flex_1().h(5).rounded(3).bg(doEstado(s)))),
          c.execucao.texto && linha(c.execucao.texto),
        ]))
        .child(this.cartao(c.codigo, "Código", [
          c.codigo.mais + c.codigo.menos > 0 && h_flex().flex_wrap().gap_x(8).gap_y(4)
            .child(proporcao(c.codigo.mais, c.codigo.menos).flex_1().min_w(40).h(5))
            .child(maisMenos(c.codigo.mais, c.codigo.menos)),
          c.codigo.texto && linha(c.codigo.texto),
        ]))
        // depois do custo, o total de tokens e os em cache; a sessão do plugin 1.25.1 manda só o texto de saída e cache
        .child(this.cartao(c.uso, "Uso", [c.uso.tokens ? this.tokensDoUso(c.uso.tokens) : c.uso.saidaECache && linha(c.uso.saidaECache), c.uso.janela && limite("pm-janela", c.uso.janela), c.uso.contexto && limite("pm-contexto", c.uso.contexto)], COR_DOLAR)))
      .child(h_flex().justify_end().child(this.botao(c.limpar, { c: APAGADO })))
      .when(Boolean(c.historico), (el) => el.child(bloco("pm-historico").gap(6).child(rotulo("Histórico"))
        .children(c.historico.map((l, i) => div().id(`pm-passada-${i}`).text_size(12).child(l)))));
  }

  // os tokens do bloco Uso do Resumo: o total e os em cache, cada um com o rótulo pequeno em cima, e
  // a parte do cache numa barra fina embaixo dos dois
  tokensDoUso(t) {
    const par = (nome, valor) => v_flex().gap(1).min_w(0)
      .child(div().text_size(11).text_color(APAGADO).child(nome))
      .child(div().font_family(FONTE).text_size(14).font_medium().text_color(COR_TOKENS).child(valor));
    return v_flex().id("pm-uso-tokens").gap(5).pt(2).pb(4)
      .child(h_flex().gap(18).items_end()
        .child(par("tokens", t.total))
        .child(par("em cache", t.cache))
        .child(div().ml("auto").font_family(FONTE).text_size(12).text_color(APAGADO).child(t.parteCache)))
      .child(medidor("pm-uso-cache", (parseInt(t.parteCache, 10) || 0) / 100, `${COR_TOKENS}80`));
  }

  // o trilho das fases: a marca de cada uma sobre a linha, verde até a fase em curso, e o nome
  // embaixo, com o ! da fase cumprida sem a skill dela; estreito, quebra em duas linhas
  trilho(fases) {
    const meia = (lado, fase) => div().absolute().top(9)[lado](0).w("50%").h(2).bg(fase.estado === "falta" ? TRILHO : VERDE);
    const marca = {
      cumprida: () => div().size(16).flex().items_center().justify_center().rounded_full().bg(VERDE).child(icone("check", 10, CARTAO)),
      "em-curso": () => div().size(18).flex().items_center().justify_center().rounded_full().border_2().border_color(LARANJA).child(ponto(LARANJA)),
      falta: () => div().size(10).rounded_full().border_2().border_color(CONTORNO),
    };
    return div().flex().flex_row().flex_wrap().gap_y(8).children(fases.map((f, i) =>
      v_flex().id(`pm-fase-${f.id}`).flex_grow(1).items_center().gap(4)
        .tooltip([f.nome, f.tempo, f.semSkill && `sem a skill ${f.semSkill}`].filter(Boolean).join(" · "))
        .child(div().relative().w_full().h(20).flex().items_center().justify_center()
          .when(i > 0, (el) => el.child(meia("left", f)))
          .when(i < fases.length - 1, (el) => el.child(meia("right", fases[i + 1])))
          // a caixa na cor do bloco abre um respiro na linha em volta da marca
          .child(div().relative().size(20).flex().items_center().justify_center().bg(CARTAO).child((marca[f.estado] ?? marca.falta)())))
        .child(h_flex().px(1).gap(2).text_size(11).whitespace_nowrap().text_color(f.estado === "falta" ? APAGADO : TEXTO)
          .when(f.estado === "em-curso", (el) => el.font_semibold())
          .child(f.nome)
          .when(Boolean(f.semSkill), (el) => el.child(div().font_bold().text_color(AMARELO).child("!"))))));
  }

  // um dos quatro blocos do Resumo, que leva à aba dele: o número grande (b.numero) e o que ele conta
  // (b.rotulo), que a visão traz em campos separados
  cartao(b, nome, filhos, cor = TEXTO) {
    return bloco(b.key).flex_1().flex_basis("40%").min_w(0).gap(6).cursor_pointer().hover((s) => s.bg(CHIP)).on_click(this.clique(b.key))
      .child(h_flex().justify_between().child(rotulo(nome)).child(icone("seta", 12, APAGADO)))
      // sem número (sem leva, sem grill, sem custo medido), o rótulo vai apagado
      .when(!b.numero, (el) => el.child(div().text_size(12).text_color(APAGADO).child(b.rotulo ?? "")))
      .when(Boolean(b.numero), (el) => el.child(h_flex().flex_wrap().items_baseline().gap_x(6)
        .child(div().text_size(22).font_semibold().line_height(1.2).whitespace_nowrap().text_color(cor).child(b.numero))
        .when(Boolean(b.rotulo), (e) => e.child(div().text_size(12).text_color(APAGADO).child(b.rotulo)))))
      .children(filhos.filter(Boolean));
  }

  // a faixa da rodada: cada questão com o número, o tema e o estado da resposta (a recomendada mantida,
  // alterada, ainda não aberta, ou a não-resposta); a da vez com a borda laranja; o clique leva a ela
  faixa(r) {
    const naCor = { mantida: VERDE, alterada: AMARELO, "a-ver": APAGADO, nao: APAGADO };
    return div().id("pm-faixa").flex().flex_row().flex_wrap().gap(6).mb(8)
      .children(r.questoes.map((q) => h_flex().id(q.key).flex_1().min_w(96).gap(7).px(8).py(5).rounded(7).border_1().cursor_pointer()
        .border_color(q.atual ? LARANJA : TRILHO)
        .when(q.atual, (el) => el.bg(CHIP))
        .when(!q.atual, (el) => el.hover((s) => s.bg(CHIP)))
        .on_click(this.clique(q.key))
        .child(div().size(20).flex().flex_none().items_center().justify_center().rounded_full().font_family(FONTE).text_size(11).font_bold()
          .bg(q.atual ? LARANJA : POCO).text_color(q.atual ? CARTAO : naCor[q.estado] ?? APAGADO).child(String(q.n)))
        .child(v_flex().min_w(0)
          .child(div().truncate().text_size(12).font_semibold().child(q.rotulo))
          .child(div().truncate().text_size(11).text_color(naCor[q.estado] ?? APAGADO).child(q.estadoTexto)))));
  }

  // a revisão antes do envio: uma linha por questão, com o tema, a pergunta, a resposta e o estado; o
  // clique volta à questão; o Voltar e o Enviar tudo ao agente ficam na barra de ação, à vista
  revisao(r) {
    const naCor = { mantida: VERDE, alterada: AMARELO, "a-ver": APAGADO, nao: APAGADO };
    return bloco("pm-revisao").gap(8).mb(6)
      .child(div().text_size(14).font_semibold().child("Revise antes de enviar"))
      .child(div().text_size(12).text_color(APAGADO).child(r.revisao.texto))
      .when(Boolean(r.erro), (el) => el.child(div().text_size(12).text_color(VERMELHO).child(r.erro)))
      .children(r.revisao.linhas.map((l) => h_flex().id(l.key).gap(10).items_center().px(10).py(7).rounded(8).border_1().border_color(TRILHO).cursor_pointer()
        .hover((s) => s.bg(CHIP)).on_click(this.clique(l.key))
        .child(div().size(20).flex().flex_none().items_center().justify_center().rounded_full().bg(POCO).font_family(FONTE).text_size(11).font_bold().text_color(naCor[l.estado] ?? APAGADO).child(String(l.n)))
        .child(v_flex().flex_1().min_w(0).gap(1)
          .child(div().truncate().text_size(11).text_color(APAGADO).child(`${l.rotulo} · ${l.pergunta}`))
          .child(div().font_medium().child(l.resposta)))
        .child(div().flex_none().text_size(11).text_color(naCor[l.estado] ?? APAGADO).child(l.estadoTexto))));
  }

  // a rodada aberta do grill no painel: a faixa das questões e, embaixo, uma por vez (o tema e o
  // progresso, a pergunta, as opções, em que o clique só marca e quem avança é o Próxima da barra de
  // ação) ou a revisão. A resposta própria, a nota e a mensagem à parte, que vai ao agente sem fechar a
  // rodada, ficam recolhidas atrás dos botões que as abrem (a com texto fica aberta); a visão do plugin
  // anterior, sem a faixa, traz os três sempre abertos
  rodada(r) {
    if (r.revisao) return v_flex().child(this.faixa(r)).child(this.revisao(r));
    const opcao = (o) => v_flex().id(o.key).gap(4).px(10).py(8).rounded(8).border_1().cursor_pointer()
      .border_color(o.marcada ? LARANJA : TRILHO)
      .when(o.marcada, (el) => el.bg(`${LARANJA}1f`))
      .when(!o.marcada, (el) => el.hover((s) => s.bg(CHIP)))
      .on_click(this.clique(o.key))
      .child(h_flex().gap(8).items_start()
        .child(div().size(14).mt(3).flex().flex_none().items_center().justify_center().rounded_full().border_2().border_color(o.marcada ? LARANJA : CONTORNO)
          .when(o.marcada, (el) => el.child(ponto(LARANJA, 6))))
        .child(div().flex_1().min_w(0).font_medium().child(o.rotulo))
        .when(o.recomendada, (el) => el.child(div().id(`${o.key}-rec`).flex_none().text_color(AMARELO).tooltip("recomendada").child("★"))))
      .when(Boolean(o.descricao), (el) => el.child(div().text_size(12).text_color(APAGADO).child(o.descricao)))
      // a prévia como veio, em mono; a linha larga rola de lado em vez de quebrar o desenho
      .when(Boolean(o.previa), (el) => el.child(v_flex().id(`${o.key}-previa`).p(8).rounded(6).bg(POCO).overflow_x_scroll().font_family(FONTE).text_size(11)
        .children(String(o.previa).split("\n").map((l) => div().whitespace_nowrap().child(l === "" ? " " : l)))));
    const campo = (nome, c) => v_flex().gap(4).child(rotulo(nome)).child(h_flex().child(this.caixa(c)));
    const nao = (n) => this.botao(n, { c: n.ligada ? TEXTO : APAGADO, borda: n.ligada ? LARANJA : TRILHO, marca: n.ligada && icone("check", 12, LARANJA) })
      .when(n.ligada, (el) => el.bg(`${LARANJA}1f`).font_semibold());
    const recolhe = Boolean(r.abrir);
    const abrir = (a) => this.botao(a, { h: 26, c: a.ligado ? TEXTO : APAGADO, borda: a.ligado ? LARANJA : TRILHO, marca: icone(a.ligado ? "baixo" : "mais", 11, a.ligado ? LARANJA : APAGADO) });
    const questao = bloco("pm-rodada").gap(8).mb(6)
      .child(h_flex().justify_between().gap(8)
        .child(div().text_size(11).font_semibold().text_color(APAGADO).child(r.tema.toUpperCase()))
        .child(div().flex_none().font_family(FONTE).text_size(11).text_color(APAGADO).child(r.progresso)))
      .child(div().text_size(14).font_semibold().child(r.pergunta))
      .when(Boolean(r.contexto), (el) => el.child(div().text_size(12).text_color(APAGADO).child(r.contexto)))
      .child(v_flex().gap(6).children(r.opcoes.map(opcao)))
      .when(recolhe, (el) => el.child(h_flex().flex_wrap().gap(6).children([...r.abrir.map(abrir), ...r.nao.map(nao)])))
      .when(!recolhe || r.propria.aberto, (el) => el.child(campo("Sua resposta", r.propria)))
      .when(!recolhe || r.nota.aberto, (el) => el.child(campo("Nota para o agente", r.nota)))
      .when(!recolhe, (el) => el.child(h_flex().flex_wrap().gap(6).children(r.nao.map(nao))))
      .when(Boolean(r.erro), (el) => el.child(div().text_size(12).text_color(VERMELHO).child(r.erro)))
      .when(!recolhe || r.aParte.aberto, (el) => el.child(v_flex().gap(4).pt(8).border_t(1).border_color(FIO)
        .child(rotulo("Mensagem à parte, sem fechar a rodada"))
        .child(h_flex().flex_wrap().gap(8).child(this.caixa(r.aParte.campo))
          .when(Boolean(r.aParte.enviar), (e) => e.child(this.botao(r.aParte.enviar, { h: 32, borda: CONTORNO }))))
        .when(Boolean(r.aParte.enviada), (e) => e.child(div().text_size(12).text_color(APAGADO).child(r.aParte.enviada)))));
    return r.questoes ? v_flex().child(this.faixa(r)).child(questao) : questao;
  }

  // a tela final do grill no painel: uma decisão por bloco, sem tabela, que não cabe na coluna (a
  // escolha, de onde ela veio, o motivo, as alternativas e a caixa Registrar como ADR), a decisão em
  // destaque e a escolha em peso normal; o campo do ajuste e a recusa do envio ficam na barra de ação
  final(f) {
    const caixaDeAdr = (a) => h_flex().id(a.key).flex_none().gap(6).items_center().cursor_pointer().text_size(12)
      .text_color(a.ligado ? TEXTO : APAGADO).hover((s) => s.text_color(TEXTO)).on_click(this.clique(a.key))
      .child(div().size(14).flex().flex_none().items_center().justify_center().rounded(3).border_1().border_color(a.ligado ? AZUL : CONTORNO)
        .when(a.ligado, (el) => el.bg(`${AZUL}38`).child(icone("check", 10, AZUL))))
      .child(a.rotulo);
    const linha = (l) => v_flex().id(`pm-decisao-${l.n}`).gap(3).py(10).border_b(1).border_color(BORDA)
      .child(h_flex().gap(8).items_start()
        .child(div().flex_none().mt(2).font_family(FONTE).text_size(11).text_color(APAGADO).child(String(l.n)))
        .child(div().flex_1().min_w(0).font_semibold().child(l.decisao)))
      .child(div().child(l.escolha))
      .when(Boolean(l.origem), (el) => el.child(h_flex().child(pilula(l.origem, APAGADO))))
      .when(Boolean(l.motivo), (el) => el.child(div().text_size(12).text_color(APAGADO).child(l.motivo)))
      .when(Boolean(l.alternativas), (el) => el.child(div().text_size(12).text_color(APAGADO).child(`Alternativas: ${(l.alternativas ?? []).join(" · ")}`)))
      .child(h_flex().pt(2).child(caixaDeAdr(l.adr)));
    return v_flex().mb(6)
      .child(bloco("pm-final").gap(4)
        .child(rotulo("Tela final"))
        .child(div().text_size(14).font_semibold().child("O entendimento, fechado"))
        .child(div().text_size(12).text_color(APAGADO).child(f.texto)))
      .children(f.linhas.map(linha));
  }

  // a Grill: o pedido, a pílula do estado, o tempo e as respondidas, o Grill na tela e o Histórico,
  // o resumo do agente com o Expandir, a rodada aberta do grill no painel ou a tela final dele, cada
  // pergunta com o tema e a resposta, e o entendimento
  abaGrill(c) {
    const g = c.grill;
    // o Histórico e, antes dele, o Grill na tela, que só vem com a página aberta e sem o Prompt ainda
    // (com o Prompt, o mesmo botão vem na barra de ação)
    const botoes = h_flex().flex_none().gap(8).children([[g?.tela, "fora"], [c.historico, "relogio"]]
      .filter(([acao]) => acao).map(([acao, ic]) => this.botao(acao, { marca: icone(ic, 12, TEXTO) })));
    // sem grill, ou com o grill ainda sem pergunta, o texto do vazio vem da visão
    const vazio = c.vazio && div().text_size(12).text_color(APAGADO).child(c.vazio);
    if (!g) return h_flex().flex_wrap().justify_between().gap(8).child(vazio || div()).child(botoes);
    const tema = (texto) => div().text_size(11).font_semibold().text_color(APAGADO).child(texto.toUpperCase());
    // a marca e a cor da resposta; sem resposta ainda, o texto do estado
    const resposta = {
      respondida: () => [icone("check", 14, VERDE), TEXTO],
      "sem-resposta": () => [icone("traco", 14, APAGADO), APAGADO],
      aguardando: () => [ponto(LARANJA).mx(3).mt(3), LARANJA],
    };
    return v_flex()
      .child(h_flex().flex_wrap().items_start().justify_end().gap_x(12).gap_y(8).pb(6)
        .child(v_flex().flex_1().min_w(170).gap(4)
          .child(div().text_size(14).font_semibold().child(g.pedido))
          .child(h_flex().flex_wrap().gap_x(8).gap_y(4).text_size(12).text_color(APAGADO)
            .child(pilula(g.estadoTexto, g.estado === "concluido" ? VERDE : LARANJA, g.estado === "concluido" && "check"))
            .child(div().font_family(FONTE).child(g.tempo))
            .child(div().child(`· ${g.respondidasTexto}`))))
        .child(botoes))
      // o resumo do agente: o curto ou, expandido, o completo, com o Expandir só quando há o completo;
      // a linha em branco do texto vira o respiro entre os parágrafos
      // a rodada e a final logo embaixo do pedido: as opções à vista sem rolar
      .when(Boolean(g.rodada), (el) => el.child(this.rodada(g.rodada)))
      .when(Boolean(g.final), (el) => el.child(this.final(g.final)))
      .when(Boolean(g.resumo), (el) => el.child(bloco("pm-resumo").gap(4).mb(6)
        .child(h_flex().justify_between().items_center().gap(8)
          .child(rotulo(g.resumo.daLeva ? "Resumo do grill e da leva" : "Resumo do grill"))
          .when(Boolean(g.resumo.alternar), (cab) => cab.child(this.botao(g.resumo.alternar, { marca: icone(g.resumo.expandido ? "baixo" : "seta", 12, TEXTO) }))))
        .children(g.resumo.texto.split("\n").map((l, i) => (l.trim() === "" ? div().id(`pm-resumo-${i}`).h(6) : div().id(`pm-resumo-${i}`).child(l))))))
      // o Prompt da leva já executada sai da barra de ação para este cartão: o Ver o abre, o Copiar o
      // copia e o Executar de novo o cola na caixa, como o Executar da barra
      .when(Boolean(g.prompt), (el) => el.child(bloco("pm-prompt-executado").gap(8).mb(6)
        .child(h_flex().flex_wrap().items_center().gap(8)
          .child(rotulo("Prompt da leva"))
          .child(pilula(g.prompt.estadoTexto, VERDE, "check"))
          .child(div().flex_1())
          .child(this.botao(g.prompt.alternar, { marca: icone(g.prompt.aberto ? "baixo" : "seta", 12, TEXTO) }))
          .child(this.botao(g.prompt.copiar, { borda: CONTORNO, marca: icone("copiar", 12, TEXTO) }))
          .child(this.botao(g.prompt.executar, { c: LARANJA, borda: LARANJA })))
        .when(!g.prompt.aberto, (e) => e.child(div().px(10).py(4).rounded(6).bg(POCO).font_family(FONTE).text_size(12).text_color(APAGADO).truncate().child(g.prompt.texto.split("\n")[0])))
        .when(g.prompt.aberto, (e) => e.child(v_flex().id("pm-prompt-texto").p(10).rounded(6).bg(POCO).overflow_x_scroll().font_family(FONTE).text_size(12)
          .children(g.prompt.texto.split("\n").map((l, i) => div().id(`pm-prompt-${i}`).whitespace_nowrap().child(l === "" ? " " : l)))))))
      .children(g.perguntas.map((p, i) => {
        const [marca, naCor] = (resposta[p.estado] ?? resposta.respondida)();
        return v_flex().id(`pm-pergunta-${i}`).gap(3).py(10).border_b(1).border_color(BORDA)
          .child(tema(p.tema))
          .child(div().font_semibold().child(p.pergunta))
          .child(h_flex().gap(8).items_start().text_color(naCor).child(marca.mt(2)).child(div().flex_1().min_w(0).child(p.resposta ?? p.estadoTexto)));
      }))
      .when(Boolean(vazio), (el) => el.child(vazio.py(10)))
      .when(Boolean(g.entendimento), (el) => el.child(v_flex().gap(3).py(10)
        .child(tema("Entendimento"))
        .child(h_flex().gap(8).items_start().child(icone("documento", 14, VERDE).mt(2)).child(div().flex_1().min_w(0).font_medium().child(g.entendimento)))));
  }

  // a Execução: os verdes com um segmento por ticket e a previsão; por onda, um bloco por ticket (o
  // portão em pílula, o agente, o tempo contra o previsto, o custo, os tokens e, aberto, as notas) e a
  // conciliação; os agentes fora dos tickets; os itens de Revisão, Correções e Qualidade
  abaExecucao(c) {
    if (c.vazio) return div().text_color(APAGADO).child(c.vazio);
    // na pílula e na borda, o pendente vai apagado: a cor do trilho some sobre o fundo
    const naCor = (estado) => (doEstado(estado) === DO_TICKET.pendente ? APAGADO : doEstado(estado));
    const portao = (texto, estado) => pilula(texto, naCor(estado), estado === "verde" && "check");
    const semSaida = (a) => h_flex().flex_none().gap(5).text_size(12).font_medium().text_color(AMARELO).child(icone("alerta", 13, AMARELO)).child(a.semSaida);
    const parar = (a) => this.botao(a.parar, { borda: CONTORNO, marca: div().size(8).flex_none().rounded(2).bg(TEXTO) });
    // a linha que quebra: o que vem primeiro ocupa o que sobra e o resto desce, à direita, quando não cabe
    const linha = () => h_flex().flex_wrap().justify_end().gap_x(8).gap_y(4);
    // o ticket abre e fecha as notas pelo clique na linha do título; o em curso, e o que aguarda, tem
    // a borda na cor do portão
    const ticket = (t) => {
      const a = t.agente, pendente = t.estado === "pendente";
      // o agente que não concluiu (rodando, aguardando, falhou, parado) vai na frente do tempo
      const andamento = [a && a.estado !== "concluido" && a.estadoTexto, t.contra?.texto ?? t.tempo].filter(Boolean).join(" · ");
      return bloco(`pm-${t.key}`).px(14).py(10).gap(4)
        .when(t.estado === "em-curso" || t.estado === "aguardando", (el) => el.border_1().border_color(`${naCor(t.estado)}80`))
        .child(linha().id(t.key).cursor_pointer().on_click(this.clique(t.key))
          .child(h_flex().flex_1().min_w(150).gap(8).items_start()
            .child(icone(t.aberto ? "baixo" : "seta", 12, t.aberto ? TEXTO : APAGADO).mt(3))
            .child(div().flex_none().font_family(FONTE).font_medium().text_color(APAGADO).child(t.id))
            .child(div().flex_1().min_w(0).when(pendente, (el) => el.font_medium().text_color(APAGADO)).when(!pendente, (el) => el.font_semibold()).child(t.titulo)))
          .child(h_flex().flex_none().gap(8)
            .when(Boolean(t.previsto && !t.contra), (el) => el.child(div().text_size(12).text_color(APAGADO).child(t.previsto)))
            .when(Boolean(t.reparos), (el) => el.child(pilula(t.reparos, AMARELO)))
            .child(portao(t.testes ?? t.estadoTexto, t.estado))))
        .when(Boolean(a?.modelo || andamento || t.custo || t.tokens || a?.semSaida || a?.parar), (el) => el.child(linha().justify_start().pl(20).text_size(12).text_color(APAGADO)
          .when(Boolean(a?.modelo), (e) => e.child(chipDoModelo(a.modelo)))
          .when(Boolean(andamento), (e) => e.child(div().when(Boolean(t.contra?.acima), (d) => d.text_color(AMARELO)).child(andamento)))
          .when(Boolean(a?.semSaida), (e) => e.child(semSaida(a)))
          .when(Boolean(t.custo || t.tokens || a?.parar), (e) => e.child(h_flex().flex_none().ml("auto").gap(8)
            .when(Boolean(t.custo), (d) => d.child(mono(t.custo).text_color(COR_DOLAR)))
            .when(Boolean(t.tokens), (d) => d.child(mono(t.tokens).text_color(COR_TOKENS)))
            .when(Boolean(a?.parar), (d) => d.child(parar(a)))))))
        .when(t.aberto, (el) => el.child(div().ml(20).mt(4).pt(8).border_t(1).border_color(FIO).when(!t.notas, (d) => d.text_color(APAGADO)).child(t.notas ?? t.semNotas ?? "")));
    };
    // a conciliação da onda e os passos de Revisão, Correções e Qualidade: o título, o portão em
    // pílula (o detalhe ou, sem ele, o texto do estado), o tempo, o custo e os tokens
    const item = (i) => [
      div().flex_1().min_w(120).child(i.titulo),
      h_flex().flex_none().gap(10).child(portao(i.detalhe ?? i.estadoTexto, i.estado))
        .when(Boolean(i.tempo), (el) => el.child(mono(i.tempo).text_color(APAGADO)))
        .when(Boolean(i.custo), (el) => el.child(mono(i.custo).text_color(COR_DOLAR)))
        .when(Boolean(i.tokens), (el) => el.child(mono(i.tokens).text_color(COR_TOKENS))),
    ];
    const fora = (a, i) => linha().id(`pm-fora-${i}`).px(14).py(10).rounded(10).bg(CARTAO)
      .child(h_flex().flex_1().min_w(150).flex_wrap().gap_x(8).gap_y(2).child(div().font_semibold().child(a.nome)).when(Boolean(a.modelo), (el) => el.child(chipDoModelo(a.modelo))))
      .child(linha().min_w(0).gap_x(10)
        .child(a.semSaida ? semSaida(a) : div().text_size(12).text_color(APAGADO).child(a.estadoTexto))
        .child(mono(a.tempo))
        .when(Boolean(a.parar), (el) => el.child(parar(a))));
    return v_flex().gap(8)
      .child(h_flex().flex_wrap().items_baseline().justify_between().gap_x(12)
        .child(div().text_size(14).font_semibold().child(c.verdes))
        .when(Boolean(c.previsao), (el) => el.child(div().text_size(12).text_color(c.previsao.acima ? AMARELO : APAGADO).child(c.previsao.texto))))
      .when(Boolean(c.semTickets), (el) => el.child(div().text_size(12).text_color(APAGADO).child(c.semTickets)))
      .child(h_flex().gap(4).children(c.ondas.flatMap((o) => o.tickets).map((t) => div().flex_1().h(6).rounded(3).bg(doEstado(t.estado)))))
      .children(c.ondas.flatMap((o) => [
        rotulo(o.nome).mt(4),
        ...o.tickets.map(ticket),
        o.conciliacao && linha().min_h(32).px(14).py(5).rounded(10).border_1().border_dashed().border_color(TRILHO).text_color(APAGADO).children(item(o.conciliacao)),
      ]).filter(Boolean))
      .when(c.fora.length > 0, (el) => el.child(rotulo("Fora dos tickets").mt(4)).children(c.fora.map(fora)))
      .children(c.fases.flatMap((f) => [
        // o custo e o total de tokens da fase, juntos à direita do nome
        h_flex().justify_between().gap(8).mt(4).child(rotulo(f.nome)).when(Boolean(f.custo || f.tokens), (el) => el.child(h_flex().flex_none().gap(10).text_color(APAGADO)
          .when(Boolean(f.custo), (d) => d.child(mono(f.custo).text_color(COR_DOLAR)))
          .when(Boolean(f.tokens), (d) => d.child(mono(f.tokens).text_color(COR_TOKENS))))),
        bloco(`pm-itens-${f.fase}`).px(14).py(6).children(f.itens.map((i, j) => linha().id(`pm-item-${f.fase}-${j}`).min_h(30).py(4).children(item(i)))),
      ]));
  }

  // a Código: o repositório, alterados de total e as linhas somadas e tiradas; o campo do filtro e o
  // Só alterados; a árvore, com N e M e as linhas de cada arquivo, e o diff do arquivo aberto
  // embaixo dele, em mono
  abaCodigo(c) {
    // a Árvore da aba Changes, com a troca de vista em cima; na leva em curso, o porquê do Changes travado
    const topo = c.vistas ? this.comTopo(c.branch, this.vistas(c.vistas, c.atualizando))
      : c.travada ? h_flex().id("pm-travada").gap(8).items_start().p(10).rounded(8).border_1().border_color(`${AMARELO}73`).bg(`${AMARELO}14`)
        .child(icone("alerta", 14, AMARELO).mt(2)).child(div().flex_1().min_w(0).text_size(12).child(c.travada))
      : null;
    const corpo = this.arvoreDoCodigo(c);
    return topo ? v_flex().gap(10).child(topo).child(corpo) : corpo;
  }

  arvoreDoCodigo(c) {
    // fora de um repositório git, só o texto que o diz: o pane também não desenha o filtro nem o Só alterados
    if (c.semGit) return div().text_color(APAGADO).child(c.vazio);
    const f = c.filtro, ligado = c.soAlterados.ligado;
    this.campoCom(f.key, f.valor);
    const linha = (l) => {
      // ✓: a sessão mudou e já commitou
      const marca = { N: VERDE, M: AMARELO, "✓": VERDE }[l.marca];
      // estreito, as linhas somadas e a marca descem para baixo do nome, que quebra quando é longo
      const el = h_flex().id(`pm-no-${l.caminho}`).flex_wrap().justify_end().min_h(28).py(3).pl(8 + l.nivel * 16).pr(8).gap_x(6).rounded(6)
        .when(Boolean(l.key), (e) => e.cursor_pointer().hover((s) => s.bg(CHIP)).on_click(this.clique(l.key)))
        // o arquivo fica alinhado com o ícone da pasta irmã: o lugar da seta fica vazio
        .child(l.pasta ? icone(l.aberta ? "baixo" : "seta", 12, APAGADO) : div().w(12).flex_none())
        .child(icone(l.pasta ? "pasta" : "documento", 14, l.pasta ? AZUL : l.aberto ? TEXTO : APAGADO))
        .child(div().flex_1().min_w(70).when(Boolean(l.aberto), (e) => e.font_semibold()).child(l.nome))
        .when(l.mais != null || Boolean(l.marca || l.mexida), (e) => e.child(h_flex().flex_none().gap(6)
          .when(l.mais != null, (d) => d.child(maisMenos(l.mais, l.menos)))
          // a pasta fechada com arquivo alterado dentro
          .when(Boolean(l.mexida), (d) => d.child(ponto(AMARELO, 6)))
          .when(Boolean(marca), (d) => d.child(div().size(16).flex().flex_none().items_center().justify_center().rounded(4).bg(`${marca}29`).text_color(marca)
            .font_family(FONTE).text_size(11).font_semibold().child(l.marca)))));
      if (!l.aberto) return el;
      // o diff vem em pedaços de texto; sem nenhum (o binário), a visão diz o porquê; a linha longa quebra
      const diff = (l.diff ?? []).flatMap((p) => p.replace(/\n$/, "").split("\n"));
      return v_flex().id(`pm-aberto-${l.caminho}`).rounded(8).bg(CHIP).child(el)
        .child(v_flex().mx(6).mt(2).mb(6).py(6).rounded(6).bg(POCO).font_family(FONTE).text_size(12).line_height("20px")
          .when(Boolean(l.semDiff), (e) => e.child(div().px(10).text_color(APAGADO).child(l.semDiff)))
          .children(diff.map((d, j) => {
            const [fg, bg] = doDiff(d);
            return div().id(`pm-diff-${j}`).px(10).text_color(fg).when(Boolean(bg), (e) => e.bg(bg)).child(d === "" ? " " : d);
          }))
          // o diff acima do teto da visão vem cortado, e ela diz quanto ficou de fora
          .when(Boolean(l.diffCortado), (e) => e.child(div().px(10).text_color(APAGADO).child(l.diffCortado))));
    };
    return v_flex().gap(10)
      .child(h_flex().flex_wrap().justify_between().gap_x(12).gap_y(4)
        .child(h_flex().flex_wrap().items_baseline().gap_x(8)
          .child(div().text_size(14).font_semibold().child(c.repositorio))
          .child(div().text_size(12).text_color(APAGADO).child(c.alteradosTexto)))
        .when(c.mais + c.menos > 0, (el) => el.child(h_flex().flex_none().gap(8)
          .child(maisMenos(c.mais, c.menos))
          .child(proporcao(c.mais, c.menos).w(64).h(6)))))
      .child(h_flex().flex_wrap().gap(8)
        .child(h_flex().id("pm-filtro").flex_1().min_w(150).h(30).px(10).gap(8).rounded(8).bg(CARTAO).border_1().border_color(TRILHO)
          .child(icone("lupa", 14, APAGADO))
          // a dica do campo vazio vem da visão e a do InputState é fixa: ela é desenhada por baixo dele
          .child(div().relative().flex_1().min_w(0).h_full()
            .when(this.campo.value() === "", (el) => el.child(h_flex().absolute().inset_0().overflow_hidden().whitespace_nowrap().text_color(APAGADO).child(f.placeholder)))
            .child(Input.new(this.campo).size_full().text_size(13).text_color(TEXTO))))
        .child(this.botao(c.soAlterados, { h: 30, c: ligado ? TEXTO : APAGADO, borda: ligado ? AZUL : TRILHO, marca: ligado && icone("check", 12, AZUL) })
          .when(ligado, (el) => el.bg(`${AZUL}24`).font_semibold())))
      .when(Boolean(c.vazio), (el) => el.child(div().text_size(12).text_color(APAGADO).child(c.vazio)))
      .when(c.linhas.length > 0, (el) => el.child(bloco("pm-arvore").p(6).children(c.linhas.map(linha))));
  }

  // as abas da aba Git, com o topo do Git em cima e os grupos de refs embaixo
  comTopo(b, vistas) {
    if (!b) return vistas;
    // o plugin anterior à barra de ações manda o branch com as ações soltas
    if (!b.ferramentas) return v_flex().gap(10).child(vistas).child(h_flex().flex_wrap().gap(6).children((b.acoes ?? []).map((a) => this.botao(a, { h: 30 }))));
    return v_flex().gap(10).child(this.topoDoGit(b)).child(vistas).child(this.refsDoGit(b));
  }

  // o topo da aba Git, em todas as abas dela: a barra de ações, cada uma com o ícone, o rótulo e o selo
  // do que há por commitar, baixar e enviar (a que roda leva o ponto azul), e o branch com o upstream à
  // direita; o aviso da última ação, verde ou vermelho com a mensagem do git (o conflito do merge traz o
  // Resolver com IA, e o pedido enviado fica embaixo, recolhido atrás do Ver o que foi enviado); a
  // branch nova, com a origem; e a escolha do merge
  topoDoGit(b) {
    const ferramenta = (f) => v_flex().id(f.key).relative().w(62).h(52).gap(3).items_center().justify_center().rounded(8).cursor_pointer()
      .text_size(11.5).text_color(f.rodando ? AZUL : TEXTO).hover((s) => s.bg(CHIP)).on_click(this.clique(f.key))
      .child(f.rodando ? ponto(AZUL, 10) : icone(ICONE_DO_GIT[f.key], 24, TEXTO))
      .child(div().child(f.rotulo))
      .when(Boolean(f.selo), (el) => el.child(div().absolute().top(3).right(8).min_w(16).h(16).px(4).rounded(8).bg(f.key === "changes:push" ? LARANJA : AZUL)
        .text_color(CARTAO).font_family(FONTE).text_size(10).font_bold().flex().items_center().justify_center().child(f.selo)));
    const av = b.aviso, cor = av?.tipo === "erro" ? VERMELHO : VERDE;
    return bloco("pm-git").p(6).gap(6)
      .child(h_flex().flex_wrap().items_center().gap(2).children(b.ferramentas.map(ferramenta))
        .child(v_flex().ml("auto").pr(8).items_end().gap(2)
          .child(div().font_family(FONTE).font_semibold().child(`⎇ ${b.nome}`))
          .when(Boolean(b.upstream), (el) => el.child(div().font_family(FONTE).text_size(11).text_color(APAGADO).child(`${b.upstream}  ${b.frenteAtras}`)))))
      .when(Boolean(av), (el) => el.child(h_flex().id("pm-git-aviso").flex_wrap().items_start().gap(8).px(10).py(8).rounded(7).border_1().border_color(`${cor}73`).bg(`${cor}14`).text_size(12)
        .child(div().flex_none().font_semibold().text_color(cor).child(av.titulo))
        .child(v_flex().flex_1().min_w(160).font_family(FONTE).text_size(11.5).children(this.texto_(av.texto, "aviso", true)))
        .when(Boolean(av.ia), (e) => e.child(this.botao(av.ia, { h: 24, c: ROXO, borda: ROXO })))
        .child(this.botao(av.fechar, { h: 24, borda: CONTORNO }))))
      .when(Boolean(av?.enviado), (el) => el.child(v_flex().id("pm-git-enviado").gap(6).px(10).py(8).rounded(7).border_1().border_color(`${ROXO}66`).bg(`${ROXO}14`).text_size(12)
        .child(h_flex().flex_wrap().items_center().gap_x(8).gap_y(2).child(ponto(ROXO, 8)).child(div().font_semibold().text_color(ROXO).child(av.enviado.titulo)).child(div().text_color(APAGADO).child(av.enviado.texto)))
        .child(div().id("pm-git-ver-pedido").cursor_pointer().text_size(11.5).text_color(APAGADO).hover((s) => s.text_color(TEXTO))
          .on_click((_e, cx) => { this.verPedido = !this.verPedido; cx.notify(); })
          .child(`${this.verPedido ? "▾" : "▸"} Ver o que foi enviado`))
        .when(Boolean(this.verPedido), (e) => e.child(v_flex().font_family(FONTE).text_size(11.5).children(this.texto_(av.enviado.pedido, "pedido"))))))
      .when(Boolean(b.nova), (el) => el.child(v_flex().gap(8).p(10).rounded(8).bg(POCO)
        .child(h_flex().flex_wrap().items_baseline().gap(8).child(rotulo("Nova branch")).child(div().text_size(12).text_color(APAGADO).child(`a partir de ${b.nova.de}`)))
        .child(this.caixa(b.nova.campo, { mono: true, borda: LARANJA }))
        .child(h_flex().gap(8).child(this.botao(b.nova.cancelar, { h: 32, borda: CONTORNO })).child(this.botao(b.nova.criar, { h: 32, cheio: true }).flex_1()))))
      .when(Boolean(b.merge), (el) => el.child(v_flex().gap(8).p(10).rounded(8).bg(POCO)
        .child(rotulo(b.merge.texto))
        .child(h_flex().flex_wrap().gap(6).children(b.merge.opcoes.map((o) => this.botao(o, { h: 28, borda: CONTORNO }))).child(this.botao(b.merge.cancelar, { h: 28, borda: CONTORNO })))));
  }

  // os grupos Branches, Tags e Remotos: o aberto lista os refs, o branch com o que tem por baixar e
  // enviar do último Fetch; o clique ou o botão direito abre o menu do ref, com o Checkout, o Merge na
  // atual e o Nova branch a partir dele
  refsDoGit(b) {
    const grupo = (g) => this.botao({ key: g.key, rotulo: `${g.rotulo} ${g.n}` }, { h: 28, c: g.aberto ? TEXTO : APAGADO, borda: g.aberto ? AZUL : TRILHO, marca: icone(g.aberto ? "baixo" : "seta", 12, APAGADO) })
      .when(g.aberto, (e) => e.bg(`${AZUL}14`));
    const menu = (r) => { this.pedir({ key: r.key, tipo: "press" }); };
    const ref = (r) => v_flex().id(`pm-ref-${r.key}`).flex_none()
      .child(h_flex().id(r.key).min_h(28).px(10).gap(8).items_center().rounded(6).cursor_pointer()
        .when(Boolean(r.menu), (e) => e.bg(CHIP)).when(!r.menu, (e) => e.hover((s) => s.bg(CHIP)))
        .on_click(this.clique(r.key))
        .on_mouse_down("right", (_e, cx) => { menu(r); cx.notify(); })
        .child(div().w(12).flex_none().text_color(VERDE).child(r.atual ? "●" : ""))
        .child(div().flex_1().min_w(0).truncate().font_family(FONTE).text_size(12).when(r.atual, (e) => e.font_semibold()).child(r.nome))
        .when(Boolean(r.texto), (e) => e.child(div().flex_none().px(6).rounded(8).bg(POCO).border_1().border_color(TRILHO).font_family(FONTE).text_size(11).font_semibold().child(r.texto))))
      .when(Boolean(r.menu), (e) => e.child(v_flex().ml(22).mt(2).mb(4).p(4).rounded(8).border_1().border_color(TRILHO).bg(POCO)
        .children(r.menu.map((a) => h_flex().id(a.key).h(28).px(10).items_center().rounded(6).cursor_pointer().text_size(12).hover((s) => s.bg(CHIP)).on_click(this.clique(a.key)).child(a.rotulo)))));
    return v_flex().gap(6)
      .child(h_flex().flex_wrap().items_center().gap(6).children(b.grupos.map(grupo))
        .child(div().ml("auto").text_size(11).text_color(APAGADO).child("clique ou botão direito: checkout e merge")))
      // até 10 refs à vista; o resto rola dentro do bloco, com a barra de rolagem, e não a aba inteira (há
      // repositório com centenas de remotos). O max_h dentro da aba que já rola não prende a altura: a
      // caixa tem altura fixa e rola por dentro, como o corpo do painel
      .when(b.refs.length > 0, (el) => el.child(div().id("pm-refs").relative().h(Math.min(b.refs.length, 10) * 29 + 12 + (b.refs.some((r) => r.menu) ? 120 : 0)).rounded(10).bg(CARTAO)
        .child(v_flex().id("pm-refs-rola").absolute().inset_0().p(6).gap(1).overflow_y_scroll().children(b.refs.map(ref)))
        .child(Scrollbar.vertical("pm-refs-rola").absolute().inset_0())));
  }

  // a aba Git no Histórico, nos Arquivos e nas Worktrees: o topo do Git e as abas; um bloco por lado do
  // commit, cada arquivo com a caixa, o nome que abre o diff embaixo dele, as linhas e a marca; no
  // Histórico, a lista com o grafo e o commit aberto
  abaChanges(c) {
    const b = c.branch;
    const marcaDe = { N: VERDE, M: AMARELO, D: VERMELHO, U: VERMELHO };
    const marca = (m) => div().size(16).flex().flex_none().items_center().justify_center().rounded(4).bg(`${marcaDe[m]}29`).text_color(marcaDe[m]).font_family(FONTE).text_size(11).font_semibold().child(m);
    const vazio = (t) => div().text_size(12).text_color(APAGADO).child(t);
    const raiz = v_flex().gap(10).child(this.comTopo(b, this.vistas(c.vistas, c.atualizando)));
    if (!b) return raiz.child(vazio(c.vazio ?? ""));
    // o botão direito no arquivo abre o menu dele, com o Descartar; o clique fora ou numa opção o fecha
    const fecharMenu = (_e, cx) => { if (this.menuArquivo) { this.menuArquivo = null; cx.notify(); } };
    const menuDoArquivo = (a) => v_flex().id(`pm-menu-${a.lado}-${a.caminho}`).ml(36).mt(2).mb(4).p(4).w(220).rounded(8).border_1().border_color(TRILHO).bg(POCO)
      .on_mouse_down_out(fecharMenu)
      .child(h_flex().id(`menu-${a.descartar.key}`).h(28).px(10).gap(8).items_center().rounded(6).cursor_pointer().text_size(12).text_color(VERMELHO).hover((s) => s.bg(`${VERMELHO}24`))
        .on_click((_e, cx) => { this.menuArquivo = null; this.pedir({ key: a.descartar.key, tipo: "press" }); cx.notify(); })
        .child(icone("desfazer", 13, VERMELHO)).child(a.descartar.rotulo));
    const arquivo = (a) => {
      const dentro = a.lado === "dentro";
      const comMenu = (el) => (a.descartar && this.menuArquivo === a.descartar.key ? v_flex().child(el).child(menuDoArquivo(a)) : el);
      const el = h_flex().id(`pm-mudanca-${a.lado}-${a.caminho}`).flex_wrap().items_center().min_h(30).pr(8).gap_x(8)
        .when(Boolean(a.descartar), (e) => e.on_mouse_down("right", (_e, cx) => { this.menuArquivo = this.menuArquivo === a.descartar.key ? null : a.descartar.key; cx.notify(); }))
        // a caixa: cheia no de dentro, vazia no de fora; o clique põe ou tira do commit
        .child(h_flex().id(a.caixa.key).w(28).h(30).flex_none().items_center().justify_center().cursor_pointer().tooltip(a.caixa.rotulo).on_click(this.clique(a.caixa.key))
          .child(div().size(16).flex().items_center().justify_center().rounded(4).border_1().border_color(dentro ? LARANJA : APAGADO).when(dentro, (e) => e.bg(LARANJA).child(icone("check", 11, CARTAO)))))
        .child(h_flex().id(a.key).flex_1().min_w(120).h(30).items_center().cursor_pointer().on_click(this.clique(a.key)).tooltip(a.caminho)
          .child(div().min_w(0).truncate().text_color(APAGADO).child(a.dir))
          .child(div().flex_none().when(a.aberto, (e) => e.font_semibold()).child(a.nome)))
        .when(Boolean(a.antes), (e) => e.child(div().flex_none().px(6).rounded_full().border_1().border_color(CONTORNO).text_size(11).text_color(APAGADO).child("antes da sessão")))
        .child(maisMenos(a.mais, a.menos))
        .child(marca(a.marca))
        // o Descartar de cada arquivo, sem abrir o diff; a sessão confirma antes. O plugin anterior só o
        // manda no de fora aberto, que o desenha embaixo
        .when(Boolean(a.descartar) && !a.aberto, (e) => e.child(h_flex().id(a.descartar.key).size(26).flex_none().items_center().justify_center().rounded(6).cursor_pointer()
          .tooltip(a.descartar.rotulo).hover((s) => s.bg(`${VERMELHO}24`)).on_click(this.clique(a.descartar.key)).child(icone("desfazer", 13, VERMELHO))));
      if (!a.aberto) return comMenu(el);
      const diff = (a.diff ?? []).flatMap((p) => p.replace(/\n$/, "").split("\n"));
      return v_flex().id(`pm-aberta-${a.lado}-${a.caminho}`).rounded(8).bg(CHIP).child(comMenu(el))
        .child(h_flex().flex_wrap().gap(6).pl(36).pr(8).pb(6)
          .when(Boolean(a.copiar), (e) => e.child(this.botao(a.copiar, { h: 26, borda: CONTORNO, marca: icone("copiar", 12, TEXTO) })))
          .when(Boolean(a.descartar), (e) => e.child(this.botao(a.descartar, { h: 26, c: VERMELHO, borda: `${VERMELHO}73`, marca: icone("desfazer", 12, VERMELHO) }))))
        .child(v_flex().mx(6).mb(6).py(6).rounded(6).bg(POCO).font_family(FONTE).text_size(12).line_height("20px")
          .when(Boolean(a.semDiff), (e) => e.child(div().px(10).text_color(APAGADO).child(a.semDiff)))
          .children(diff.map((d, j) => {
            const [fg, bg] = doDiff(d);
            return div().id(`pm-diff-${j}`).px(10).text_color(fg).when(Boolean(bg), (e) => e.bg(bg)).child(d === "" ? " " : d);
          }))
          .when(Boolean(a.diffCortado), (e) => e.child(div().px(10).text_color(APAGADO).child(a.diffCortado))));
    };
    const secao = (s) => bloco(`pm-lado-${s.lado}`).p(6).gap(2)
      .child(h_flex().items_center().gap(8).min_h(30).px(8)
        .child(rotulo(s.titulo))
        .child(div().px(6).py(1).rounded_full().bg(CHIP).font_family(FONTE).text_size(11).font_medium().child(String(s.n)))
        .child(div().flex_1())
        .when(s.n > 0, (el) => el.child(maisMenos(s.mais, s.menos)))
        .when(Boolean(s.todos), (el) => el.child(this.botao(s.todos, { h: 24 }))))
      .when(Boolean(s.vazio), (el) => el.child(div().px(8).pb(6).text_size(12).text_color(APAGADO).child(s.vazio)))
      .children(s.arquivos.map(arquivo));
    const commit = (k, enviado) => h_flex().id(`pm-commit-${k.hash}`).gap(10).px(8).py(6).rounded(8)
      .child(div().size(10).mt(5).flex_none().rounded_full().when(enviado, (e) => e.border_2().border_color(APAGADO)).when(!enviado, (e) => e.bg(LARANJA)))
      .child(v_flex().flex_1().min_w(0).gap(4)
        .child(div().font_medium().child(k.assunto))
        .child(h_flex().gap(8).font_family(FONTE).text_size(11).text_color(APAGADO).child(div().text_color(TEXTO).child(k.hash)).child(div().child(k.quando)))
        .when(Boolean(k.desfazer), (e) => e.child(h_flex().child(this.botao(k.desfazer, { h: 26, c: VERMELHO, borda: `${VERMELHO}73`, marca: icone("desfazer", 12, VERMELHO) })))));
    // a worktree: o nome (a da sessão com o check), o branch e o estado, o caminho, e o Copiar caminho,
    // o Remover da limpa e o Limpar registro da que saiu do disco
    const worktree = (w) => v_flex().id(`pm-worktree-${w.caminho}`).gap(4).px(10).py(8).rounded(8).border_1().border_color(w.atual ? LARANJA : TRILHO)
      .child(h_flex().flex_wrap().items_center().gap_x(8).gap_y(2)
        .when(w.atual, (e) => e.child(icone("check", 12, VERDE)))
        .child(div().font_semibold().child(w.nome))
        .child(h_flex().gap(4).items_center().text_color(APAGADO).text_size(12).child(icone("branch", 12, APAGADO)).child(div().font_family(FONTE).child(w.branch)))
        .when(Boolean(w.estado), (e) => e.child(div().ml("auto").text_size(12).text_color(w.sumida ? VERMELHO : w.estado === "limpa" ? APAGADO : AMARELO).child(w.estado))))
      .child(div().truncate().font_family(FONTE).text_size(11).text_color(APAGADO).tooltip(w.caminho).child(w.caminho))
      .child(h_flex().flex_wrap().gap(6)
        .child(this.botao(w.copiar, { h: 26, borda: CONTORNO, marca: icone("copiar", 12, TEXTO) }))
        .when(Boolean(w.checkout), (e) => e.child(this.botao(w.checkout, { h: 26, c: AZUL, borda: `${AZUL}73`, marca: icone("branch", 12, AZUL) })))
        .when(Boolean(w.remover), (e) => e.child(this.botao(w.remover, { h: 26, c: VERMELHO, borda: `${VERMELHO}73` })))
        .when(Boolean(w.limpar), (e) => e.child(this.botao(w.limpar, { h: 26, borda: CONTORNO }))));
    const worktrees = c.worktrees ?? [];
    // o Histórico: o Todas as branches e a busca; a lista com, por commit, o desenho do grafo (o * vira o ponto, o do HEAD vazado), os refs, o assunto, o autor,
    // há quanto e o hash, laranja no por enviar; o clique abre o commit
    // a coluna par e a raia; a impar (a / e a \) leva a cor da raia a direita
    const grafo = (g, k) => h_flex().flex_none().font_family(FONTE).text_size(12).whitespace_nowrap()
      .children([...g.replace(/\*/g, k?.head ? "○" : "●")].map((ch, i) => div().text_color(CORES_DAS_RAIAS[Math.ceil(i / 2) % CORES_DAS_RAIAS.length]).child(ch === " " ? " " : ch)));
    // o selo do ref na cor do tipo: o branch com o ícone, o remoto com a nuvem e a tag com o losango; o
    // plugin anterior manda só o nome, e o tipo sai dele
    const ref = (r) => {
      const { nome, tipo } = typeof r === "string" ? (r.startsWith("tag: ") ? { nome: r.slice(5), tipo: "tag" } : { nome: r, tipo: r.includes("/") ? "remoto" : "local" }) : r;
      const cor = COR_DO_REF[tipo] ?? AZUL;
      return h_flex().flex_none().gap(4).items_center().px(6).rounded(4).font_family(FONTE).text_size(10.5).font_semibold()
        .text_color(cor).bg(`${cor}1f`).border_1().border_color(`${cor}66`)
        .when(tipo === "atual" || tipo === "local", (e) => e.child(icone("branch", 11, cor)))
        .child(tipo === "tag" ? `◆ ${nome}` : tipo === "remoto" ? `☁ ${nome}` : nome);
    };
    // a linha de um commit: o clique o abre; depois do desenho do grafo, os refs, o assunto, há quanto, o autor e o hash
    // a linha do HEAD, onde o repositório está, leva o fundo verde do branch atual na largura toda
    const doCommit = (el, k) => el.id(k.key).gap(8).items_center().rounded(6).cursor_pointer()
      .when(k.aberto, (e) => e.bg(`${AZUL}2e`))
      .when(k.head && !k.aberto, (e) => e.bg(`${VERDE}24`))
      .when(!k.aberto, (e) => e.hover((s) => s.bg(CHIP)))
      .on_click(this.clique(k.key))
      .children(k.refs.map(ref))
      .child(div().flex_1().min_w(0).truncate().text_size(12).when(k.head, (e) => e.font_semibold()).child(k.assunto))
      .child(div().flex_none().text_size(11).text_color(APAGADO).child(k.quando))
      .child(div().flex_none().w(96).truncate().text_size(11).text_color(APAGADO).child(k.autor))
      .child(div().flex_none().font_family(FONTE).text_size(11).text_color(k.porEnviar ? LARANJA : APAGADO).child(k.hash));
    // sem o grafo em SVG (a busca, ou o plugin anterior): o desenho em texto, com as linhas só de ligação
    const linhaDoCommit = (k) => v_flex()
      .children(k.antes.map((g, i) => h_flex().id(`pm-grafo-${k.hash}-${i}`).px(8).h(14).child(grafo(g))))
      .child(doCommit(h_flex().min_h(26).px(8).child(grafo(k.grafo, k)), k));
    // o grafo em SVG, que a sessão grava ao lado do dados.json: as linhas com a altura de uma linha do
    // desenho e, por cima delas, à esquerda, a imagem; na verificação, sem sessão, o leva.svg no lugar.
    // shortcut: o image() só lê desta máquina, e o terminal de outra fica com o grafo em texto; copiar o svg da visão para cá se fizer falta
    const g = remoto(this.terminal) ? null : c.grafo;
    const comGrafo = () => v_flex().id("pm-grafo").relative()
      .children(c.commits.map((k) => doCommit(h_flex().h(g.linha).pl(g.largura).pr(8), k)))
      .child(image(checking() || !this.terminal ? "mods/painel-macrex/leva.svg" : `painel-macrex/${this.terminal}/${g.arquivo}`)
        .absolute().top(0).left(0).w(g.largura).h(g.linha * c.commits.length));
    // a lista dos commits com até 15 à vista: o resto rola dentro dela, com a barra de rolagem, e o commit
    // aberto fica logo embaixo. A altura é a do conteúdo até o teto: no grafo em SVG, 15 linhas do
    // desenho; no texto, cada commit (26 px) e cada linha só de ligação (14 px) dos 15 primeiros
    const rolando = () => {
      const quinze = c.commits.slice(0, 15);
      const altura = g ? quinze.length * g.linha : quinze.reduce((n, k) => n + 26 + k.antes.length * 14, 0);
      return div().id("pm-commits-caixa").relative().h(altura)
        .child(v_flex().id("pm-commits-rola").absolute().inset_0().overflow_y_scroll()
          .when(Boolean(g), (el) => el.child(comGrafo()))
          .when(!g, (el) => el.children(c.commits.map(linhaDoCommit))))
        .child(Scrollbar.vertical("pm-commits-rola").absolute().inset_0());
    };
    const f = c.filtros;
    const lista = f && bloco("pm-commits").p(6).gap(2)
      .when(Boolean(f), (el) => el.child(h_flex().flex_wrap().gap(8).px(4).pb(4)
        .child(this.botao(f.todas, { h: 28, c: f.todas.ligado ? TEXTO : APAGADO, borda: f.todas.ligado ? AZUL : TRILHO, marca: f.todas.ligado && icone("check", 12, AZUL) }))
        .child(this.caixa(f.busca))))
      .when(c.commits.length > 0, (el) => el.child(rolando()));
    // o commit aberto: o hash inteiro, o pai, o autor, quando e os refs; a mensagem; o Copiar hash e o
    // Desfazer do HEAD por enviar; e os arquivos, cada um abrindo o diff embaixo dele
    const d = c.commit;
    const campoDoCommit = (nome, valor, cor = TEXTO, mono = false) => h_flex().gap(8).text_size(12)
      .child(div().w(56).flex_none().text_color(APAGADO).child(nome)).child(div().min_w(0).truncate().text_color(cor).when(mono, (e) => e.font_family(FONTE)).child(valor));
    const arquivoDoCommit = (a) => {
      const marcaDoArquivo = marca(a.marca);
      const el = h_flex().id(a.key).gap(8).items_center().min_h(28).px(8).rounded(6).cursor_pointer()
        .when(a.aberto, (e) => e.bg(CHIP)).when(!a.aberto, (e) => e.hover((s) => s.bg(CHIP))).on_click(this.clique(a.key))
        .child(marcaDoArquivo)
        .child(h_flex().flex_1().min_w(0).child(div().min_w(0).truncate().text_color(APAGADO).child(a.dir)).child(div().flex_none().child(a.nome)))
        .child(maisMenos(a.mais, a.menos));
      if (!a.aberto) return el;
      const linhasDoDiff = (a.diff ?? []).flatMap((p) => p.replace(/\n$/, "").split("\n"));
      return v_flex().child(el).child(v_flex().mx(6).mb(6).py(6).rounded(6).bg(POCO).font_family(FONTE).text_size(12).line_height("20px")
        .when(Boolean(a.semDiff), (e) => e.child(div().px(10).text_color(APAGADO).child(a.semDiff)))
        .children(linhasDoDiff.map((l, j) => {
          const [fg, bg] = doDiff(l);
          return div().id(`pm-diff-commit-${j}`).px(10).text_color(fg).when(Boolean(bg), (e) => e.bg(bg)).child(l === "" ? " " : l);
        })));
    };
    const detalhe = d && bloco("pm-commit").gap(8)
      .child(h_flex().gap(8).items_start()
        .child(v_flex().flex_1().min_w(0).gap(3)
          .child(campoDoCommit("Commit", d.hash, TEXTO, true))
          .child(campoDoCommit("Pai", d.pais, AZUL, true))
          .child(campoDoCommit("Autor", d.autor))
          .child(campoDoCommit("Quando", d.quando))
          .child(campoDoCommit("Refs", d.refs, AMARELO, true)))
        .child(v_flex().flex_none().gap(6)
          .child(this.botao(d.copiar, { h: 28, borda: CONTORNO, marca: icone("copiar", 12, TEXTO) }))
          .when(Boolean(d.desfazer), (e) => e.child(this.botao(d.desfazer, { h: 28, c: VERMELHO, borda: `${VERMELHO}73`, marca: icone("desfazer", 12, VERMELHO) })))))
      .child(v_flex().gap(4).pt(8).border_t(1).border_color(FIO)
        .child(div().font_semibold().child(d.assunto))
        .when(Boolean(d.corpo), (e) => e.child(div().text_size(12).text_color(APAGADO).child(d.corpo))))
      .child(v_flex().gap(2).pt(8).border_t(1).border_color(FIO).children(d.arquivos.map(arquivoDoCommit)));
    // o plugin anterior à vista Commits ainda manda o Histórico: os por enviar e os já na origem
    const porEnviar = c.porEnviar ?? [], enviados = c.enviados ?? [];
    return raiz
      .when(worktrees.length > 0, (el) => el.child(bloco("pm-worktrees").p(8).gap(6)
        .child(rotulo(`${worktrees.length} ${worktrees.length === 1 ? "worktree" : "worktrees"} deste repositório`).px(4))
        .children(worktrees.map(worktree))))
      .when(Boolean(lista), (el) => el.child(lista))
      .children(c.secoes.map(secao))
      .when(Boolean(detalhe), (el) => el.child(detalhe))
      .when(porEnviar.length > 0, (el) => el.child(bloco("pm-por-enviar").p(6).gap(2).child(rotulo(c.semUpstream ?? "Por enviar").px(8).py(4)).children(porEnviar.map((k) => commit(k, false)))))
      .when(enviados.length > 0, (el) => el.child(bloco("pm-enviados").p(6).gap(2).child(rotulo("Já na origem").px(8).py(4)).children(enviados.map((k) => commit(k, true)))))
      .when(Boolean(c.vazio), (el) => el.child(vazio(c.vazio)));
  }

  // a Uso: os tokens e o custo; os limites, com a barra da janela de 5 horas, o reinício e o
  // contexto; a tabela por modelo (parte dos tokens, entrada, saída, cache); a lista por agente
  abaUso(c) {
    // discreto: os tokens de saída e os em cache, logo depois do custo ou, sem custo medido, do total
    // de tokens; a visão do plugin anterior não os traz
    const numero = (id, nome, valor, texto, discreto, cor = TEXTO) => bloco(id).flex_1().flex_basis("40%").min_w(0).gap(2)
      .child(rotulo(nome)).child(div().text_size(22).font_semibold().line_height(1.25).text_color(cor).child(valor))
      .when(Boolean(discreto), (el) => el.child(div().text_size(12).text_color(APAGADO).child(discreto)))
      .child(div().text_size(12).text_color(APAGADO).child(texto));
    const limite = (id, m) => v_flex().gap(6)
      .child(h_flex().flex_wrap().items_baseline().justify_between().gap_x(8)
        .child(div().child(m.nome))
        .child(h_flex().items_baseline().gap(4)
          .when(Boolean(m.reinicio), (el) => el.child(div().text_size(12).text_color(APAGADO).child(`${m.reinicio} ·`)))
          .child(div().font_family(FONTE).font_medium().child(m.texto))))
      .child(medidor(id, m.fracao, AZUL));
    // uma linha da tabela por modelo: o nome, a parte dos tokens e, juntas, a entrada, a saída e o
    // cache, que descem para a linha de baixo quando não cabem; o título tem as mesmas larguras
    const coluna = (texto, w) => div().w(w).flex_none().text_right().child(texto);
    const doModelo = (nome, parte, entrada, saida, cache) => h_flex().flex_wrap().justify_end().gap_x(8).gap_y(2).text_size(12)
      .child(nome.flex_1().min_w(110)).child(parte.w(92).flex_none())
      .child(h_flex().flex_none().gap(8).child(coluna(entrada, 48)).child(coluna(saida, 48)).child(coluna(cache, 56)));
    return v_flex().gap(10)
      .child(div().flex().flex_row().flex_wrap().gap(10)
        .child(numero("pm-tokens", "Tokens", c.tokens, c.tokensDesde, c.cache ?? c.saidaECache, COR_TOKENS))
        .when(Boolean(c.custo), (el) => el.child(numero("pm-custo", c.custo.titulo, c.custo.valor, c.custo.texto, undefined, COR_DOLAR))))
      .when(Boolean(c.janela || c.contexto), (el) => el.child(bloco("pm-limites").px(14).gap(12).child(rotulo("Limites"))
        .when(Boolean(c.janela), (e) => e.child(limite("pm-janela", c.janela)))
        .when(Boolean(c.contexto), (e) => e.child(limite("pm-contexto", c.contexto)))))
      .when(Boolean(c.vazio), (el) => el.child(div().text_size(12).text_color(APAGADO).child(c.vazio)))
      .when(c.modelos.length > 0, (el) => el.child(bloco("pm-por-modelo").px(14).pb(6)
        .child(doModelo(rotulo("Por modelo"), div().child("dos tokens"), "entrada", "saída", "cache").pb(6).text_color(APAGADO))
        .children(c.modelos.map((m, i) => doModelo(div().child(m.modelo),
          h_flex().gap(6).child(medidor(`pm-parte-${i}`, m.parte.fracao, AZUL).flex_1()).child(div().w(30).flex_none().text_right().child(m.parte.texto)),
          m.entrada, m.saida, m.cache).id(`pm-modelo-${i}`).min_h(34).py(6).border_t(1).border_color(FIO).font_family(FONTE)))))
      .when(c.agentes.length > 0, (el) => el.child(bloco("pm-por-agente").px(14).pb(6).gap(2)
        .child(h_flex().justify_between().pb(2).child(rotulo("Por agente")).child(div().text_size(12).text_color(APAGADO).child("tokens")))
        .children(c.agentes.map((a, i) => h_flex().id(`pm-agente-${i}`).min_h(30).py(3).gap(12)
          .child(h_flex().flex_1().min_w(0).flex_wrap().gap_x(8).gap_y(2).child(div().min_w(0).child(a.nome)).when(Boolean(a.modelo), (el) => el.child(chipDoModelo(a.modelo))))
          .child(mono(a.tokens))))));
  }

  // em verificação (herdr-app check) não há sessão: o desenho passa por todas as visões de exemplo e,
  // em células, pela árvore de exemplo; o verificar.mjs confere os dois avisos
  exemplos() {
    const nomes = Object.keys(EXEMPLOS);
    const el = v_flex().children(nomes.map((nome) => v_flex().id(`pm-exemplo-${nome}`).child(this.casca(EXEMPLOS[nome]))));
    console.warn(`exemplos desenhados: ${nomes.join(" ")}`);
    const arvore = this.no(ARVORE, "r");
    console.warn("árvore de exemplo desenhada");
    return el.child(arvore).child(this.quieto());
  }

  render() {
    const t = theme();
    const miolo = checking() ? this.exemplos()
      : this.visao ? this.casca(this.visao)
      : this.arvore ? v_flex().id("pm-corpo").flex_1().min_h(0).overflow_y_scrollbar()
          .font_family(FONTE).text_size(TAM).line_height(`${LH}px`).text_color(TEXTO)
          .child(div().flex_none().child(this.no(this.arvore, "r")))
      : this.terminal === null ? this.quieto()
      : div().flex_1();
    return v_flex()
      .id("painel-macrex")
      .size_full()
      .min_h(0)
      .rounded(10)
      .overflow_hidden()
      .bg(FUNDO)
      .border_1()
      .border_color(t.border)
      .on_size_change((tam, cx) => {
        // o tamanho chega em px; a próxima vista leva as colunas e linhas novas
        if (tam?.width && (Math.abs(tam.width - this.largura) > 1 || Math.abs(tam.height - this.altura) > 1)) {
          this.largura = tam.width;
          this.altura = tam.height;
          cx.spawn(async () => this.marcarVista());
        }
      })
      .child(miolo);
  }
}
