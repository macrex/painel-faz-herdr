// A árvore do pane de exemplo, escrita à mão na forma do arvore.json: um nó de cada tipo que o
// desenho em células (o no() do main.js) trata, com as props que ele lê. Em verificação
// (node verificar.mjs) o mod a desenha, para a queda de quem roda um plugin anterior à 1.23.0 não
// quebrar calada. Um tipo ou uma prop nova no no() ganha um nó aqui.
const caixa = (props, ...children) => ({ type: "Box", props, children });
const texto = (props, ...children) => ({ type: "Text", props, children });
const botao = (props) => ({ type: "Button", props });

export default caixa({ flexDirection: "column", backgroundColor: "#24283b", paddingX: 2, paddingY: 1 },
  // a barra de abas: o botão sem moldura, o apagado e o com moldura
  caixa({ gap: 2, marginBottom: 1, flexWrap: "wrap" },
    caixa({ flexDirection: "column" }, botao({ key: "aba:resumo", label: "Resumo", plain: true }), texto({ color: "#d77757" }, "━━━━━━")),
    caixa({ flexDirection: "column" }, botao({ key: "aba:codigo", label: "Código", plain: true, dimColor: true })),
    botao({ key: "painel:limpar", label: "Limpar painel" })),
  // o Text de um pedaço, com cada prop dele, e o de vários pedaços, que fica numa linha
  texto({ color: "gray", dimColor: true }, "apagado"),
  texto({ dimColor: true }, "apagado sem cor"),
  texto({ bold: true, underline: true, backgroundColor: "blue" }, "em destaque"),
  texto({ wrap: "truncate-end" }, "um texto longo, que corta no fim da linha em vez de quebrar"),
  texto({}, "duas\nlinhas"),
  texto({}, texto({ color: "green" }, "+12"), " ", texto({ color: "red" }, "−3"), "  ", texto({ color: "yellow", bold: true }, "M"), 7, null, false),
  // o Box: os espaços, as margens, a largura e os alinhamentos, com texto e número soltos dentro
  caixa({ justifyContent: "space-between", alignItems: "center", columnGap: 2, rowGap: 1, width: "100%", marginX: 1, marginY: 1 },
    caixa({ flexGrow: 1, padding: 1 }, texto({}, "cresce")),
    caixa({ flexShrink: 0, width: 12, justifyContent: "flex-end", alignItems: "flex-end" }, texto({}, "fixo"))),
  caixa({ justifyContent: "center", alignItems: "flex-start", paddingLeft: 1, paddingRight: 1, paddingTop: 1, paddingBottom: 1 }, "no meio"),
  caixa({ justifyContent: "space-around", marginLeft: 1, marginRight: 1, marginTop: 1, marginBottom: 1 }, "solto", 3),
  // o campo do filtro, já com um valor, e o Code com e sem o formato de diff
  caixa({ flexGrow: 1 }, { type: "Input", props: { key: "arvore:filtro", placeholder: "filtrar pelo caminho", value: "painel" } }),
  { type: "Code", props: { format: "diff", source: "--- a/main.js\n+++ b/main.js\n@@ -1,3 +1,3 @@\n-antes\n+depois\n contexto\n\n fim\n" } },
  { type: "Code", props: { source: "texto puro\n" } },
);
