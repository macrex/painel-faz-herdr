// Painel da leva do macrex-skills (o /painel-macrex do Claude Code) na coluna da direita, junto
// de Files, Changes e Conversas. A sessão do Claude Code num terminal do app grava a árvore do
// pane dela em <appHome>/painel-macrex/<terminal>/arvore.json; este mod a desenha igual ao pane
// (células de uma fonte mono), grava ali a vista.json (o tamanho, a cada segundo em que aparece)
// e manda cliques e digitação pela pedidos.json, que a sessão lê e roda como no pane.

import { View, div, image } from "gpui-kit";
import { v_flex, h_flex, InputState, Input } from "gpui-base";
import { readTextFile, writeTextFile, appHome, focused, panes, layout, window, theme, checking } from "herdr";

const ESTE = "painel-macrex";
const BASE = () => `${appHome()}/painel-macrex`;
// a célula do terminal: a JetBrains Mono avança 0,6 em
const FONTE = "JetBrains Mono";
const TAM = 12.5;
const CW = TAM * 0.6;
const LH = 17;
const LER_MS = 400;
const VISTA_MS = 1000;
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
    this.terminal = null;
    this.texto = null;
    this.arvore = null;
    this.largura = 368;
    this.altura = 600;
    this.fila = Promise.resolve();
    this.ultimoId = 0;
    // o único Input do pane é o filtro da aba Arquivos
    this.campo = InputState.new({ placeholder: "" });
    this.campoKey = null;
    this.campo.on("change", () => this.campoKey && this.pedir({ key: this.campoKey, tipo: "input", texto: this.campo.value() }));
    this.campo.on("submit", () => this.campoKey && this.pedir({ key: this.campoKey, tipo: "submit", texto: this.campo.value() }));
    if (checking()) return;
    cx.timer.every(LER_MS, (cx) => cx.spawn(async (cx) => { if (await this.ler()) cx.notify(); }));
    cx.timer.every(VISTA_MS, (cx) => cx.spawn(async () => this.marcarVista()));
    // no repouso, o ronco: só os z mudam
    cx.timer.every(RONCO, (cx) => { if (!this.arvore && aVista()) cx.notify(); });
  }

  dir(terminal = this.terminal) {
    return `${BASE()}/${terminal}`;
  }

  // o terminal seguido: o focado, quando tem a sessão do painel; senão o de antes, enquanto vive;
  // senão o primeiro da aba à mostra que a tem
  async escolher() {
    const vivos = panes().filter((p) => p.terminal);
    const tem = async (t) => Boolean(t) && (await readTextFile(`${this.dir(t)}/sessao.json`).catch(() => null)) != null;
    const foco = focused()?.terminal;
    if (foco && foco !== this.terminal && (await tem(foco))) return foco;
    if (this.terminal && vivos.some((p) => p.terminal === this.terminal)) return this.terminal;
    const aba = focused()?.tab;
    for (const p of vivos.filter((p) => p.tab === aba)) if (await tem(p.terminal)) return p.terminal;
    return null;
  }

  async ler() {
    if (!aVista()) return false;
    const terminal = await this.escolher();
    const mudou = terminal !== this.terminal;
    this.terminal = terminal;
    if (!terminal) {
      this.texto = this.arvore = null;
      return mudou;
    }
    const texto = await readTextFile(`${this.dir()}/arvore.json`).catch(() => null);
    if (texto === this.texto && !mudou) return false;
    // a sessão grava por cima: a meio da gravação o JSON não fecha, e fica o de antes
    try {
      this.arvore = texto ? JSON.parse(texto).arvore : null;
      this.texto = texto;
    } catch {
      return mudou;
    }
    return true;
  }

  async marcarVista() {
    if (!aVista() || !this.terminal) return;
    const caminho = `${this.dir()}/vista.json`;
    const colunas = Math.max(20, Math.floor((this.largura - 2) / CW));
    const linhas = Math.max(10, Math.floor(this.altura / LH));
    const antes = await readTextFile(caminho).catch(() => null);
    await writeTextFile(caminho, JSON.stringify({ em: Date.now(), colunas, linhas }), antes).catch(() => null);
  }

  // os pedidos em fila, um de cada vez: cada gravação confere o arquivo que leu
  pedir(pedido) {
    const terminal = this.terminal;
    if (!terminal) return;
    this.ultimoId = Math.max(Date.now(), this.ultimoId + 1);
    const id = this.ultimoId;
    this.fila = this.fila.then(async () => {
      const caminho = `${this.dir(terminal)}/pedidos.json`;
      const antes = await readTextFile(caminho).catch(() => null);
      let fila = [];
      try { fila = JSON.parse(antes ?? "{}").fila ?? []; } catch { fila = []; }
      await writeTextFile(caminho, JSON.stringify({ fila: [...fila, { id, ...pedido }].slice(-30) }), antes);
    }).catch(() => null);
  }

  texto_(t, i) {
    return String(t).split("\n").map((linha, j) => div().id(`l-${i}-${j}`).whitespace_nowrap().child(linha === "" ? " " : linha));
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
      const daLinha = (l) => (p.format !== "diff" ? [TEXTO, null]
        : l.startsWith("+") && !l.startsWith("+++") ? [VERDE, "#9ece6a1f"]
        : l.startsWith("-") && !l.startsWith("---") ? [VERMELHO, "#f7768e1f"]
        : l.startsWith("@@") ? [AZUL, null] : [APAGADO, null]);
      return v_flex().id(`c-${i}`).overflow_hidden().children(linhas.map((l, j) => {
        const [fg, bg] = daLinha(l);
        return div().id(`c-${i}-${j}`).whitespace_nowrap().overflow_hidden().text_color(fg).when(Boolean(bg), (el) => el.bg(bg)).child(l === "" ? " " : l);
      }));
    }
    if (n.type === "Input") {
      if (this.campoKey !== p.key) {
        this.campoKey = p.key;
        this.campo.set_value(p.value ?? "");
      }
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

  render() {
    const t = theme();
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
      .when(!this.arvore, (el) => el.child(
        v_flex().id("pm-repouso").flex_1().min_h(0).justify_center().items_center()
          .font_family(FONTE).text_size(TAM).line_height(`${LH}px`).text_color(TEXTO)
          .child(this.repouso()),
      ))
      .when(Boolean(this.arvore), (el) => el.child(
        v_flex().id("pm-corpo").flex_1().min_h(0).overflow_y_scrollbar()
          .font_family(FONTE).text_size(TAM).line_height(`${LH}px`).text_color(TEXTO)
          .child(div().flex_none().child(this.no(this.arvore, "r"))),
      ));
  }
}
