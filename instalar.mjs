#!/usr/bin/env node
// Instala o painel Faz no herdr-app e o mantém de pé.
//
// Rodado do repositório (node instalar.mjs): copia mods/painel-macrex para a pasta do app
// (~/.config/herdr-app, ou $HERDR_APP_HOME) e deixa uma cópia de si em
// <app>/painel-macrex/reparar.mjs. Depois, e sempre que essa cópia roda, repara:
// - o bloco painel-macrex no fim da pilha panel-body de cada layout seu (os do Herdr são só leitura);
// - o botão Faz depois do botão Conversas na barra de abas desses layouts (a cópia instalada no app);
// - o derivado <layout>-faz de cada layout do Herdr com a pilha panel-body, com o bloco e o botão Faz,
//   e na barra dele o colar do Ctrl+V.
// O plugin macrex-skills roda o reparar.mjs no início de cada sessão do Claude Code no herdr-app e no
// /painel-macrex: outro instalador que sobrescreva o layout ou a barra (o do herdr-mods) não tira o Faz.
// Sai com 3 quando mudou algo (o app aplica em até um segundo), 0 quando já estava tudo no lugar.
import assert from "node:assert";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const MOD = "painel-macrex";
const APP = process.env.HERDR_APP_HOME || path.join(os.homedir(), ".config", "herdr-app");
const BLOCO = { id: MOD, type: "block", content: { mod: MOD } };
// a linha do botão Conversas na barra de abas (sempre, ou só com ele na lista) e a lista dos painéis que ela lembra por espaço
const CONVERSAS = /^([ \t]*)\.(?:child\(panelButton\("conversas",.*\)\)|when\(enabled\.includes\("conversas"\), el => el\.child\(panelButton\("conversas",.*\)\)\))[ \t]*(\r?)$/gm;
const LEMBRADOS = /(const enabled = \[[^\r\n]*"conversas")/g;
const BOTAO_FAZ = `.when(enabled.includes("${MOD}"), el => el.child(panelButton("${MOD}", "Faz", "mods/${MOD}/leva.svg")))`;
const SUFIXO = "-faz";
// Settings > Look: um switch por botão da barra (chave = id do painel com _ no lugar de -); a barra esconde o desligado
const OPCAO = (rotulo) => ({ kind: "switch", label: rotulo, description: `Mostra o botão ${rotulo} na barra de cima.`, default: true });
const OPCAO_FAZ = { painel_macrex: OPCAO("Faz") };
const OPCOES_DERIVADO = { files: OPCAO("Files"), changes: OPCAO("Changes"), conversas: OPCAO("Conversas"), ...OPCAO_FAZ };
const BLOCO_CONVERSAS = { id: "conversas", type: "block", content: { mod: "conversas" } };
// o clone do Files no herdr-mods, que manda ao "Abrir com" do sistema o que não é texto
const FILES = "files-rapido";
// o + dos Spaces da barra lateral do Herdr abre as pastas (diálogo do mod conversas, do herdr-mods)
const NOVO_SPACE = ['() => run("space.new"))', '() => openOverlay({ mod: "conversas", kind: "dialog", width: 720, height: 620, props: { novo: true } }))'];
// o + de cada máquina (cabeçalho e linha vazia, no spaces.js) abre o mesmo diálogo já nessa máquina ("" é este computador)
const NOVO_NA_MAQUINA = ['run("space.new", { machine: m ?? "" })', 'openOverlay({ mod: "conversas", kind: "dialog", width: 720, height: 620, props: { novo: true, maquina: m ?? "" } })'];
// o spaces.js com os dois + trocados, ou null se não tem exatamente os dois ou não importa o openOverlay
const espacosComDialogo = (texto) => texto.split(NOVO_NA_MAQUINA[0]).length === 3 && /^import \{[^}\r\n]*\bopenOverlay\b[^}\r\n]*\} from "herdr";/m.test(texto)
  ? texto.replaceAll(NOVO_NA_MAQUINA[0], NOVO_NA_MAQUINA[1]) : null;

function achar(no, id) {
  if (no?.id === id) return no;
  for (const filho of no?.children ?? []) {
    const achado = achar(filho, id);
    if (achado) return achado;
  }
  return null;
}

// põe o BLOCO no fim da panel-body; false se não há pilha ou ela já o tem
function porBloco(layout) {
  const pilha = achar(layout, "panel-body");
  if (!pilha || (pilha.children ?? []).some(f => f.id === MOD)) return false;
  (pilha.children ??= []).push(structuredClone(BLOCO));
  return true;
}

// as opções que faltam no layout, depois das que ele já tem; false se já tinha todas
function porOpcoes(layout, opcoes) {
  const faltam = Object.keys(opcoes).filter(k => !(k in (layout.options ?? {})));
  for (const k of faltam) (layout.options ??= {})[k] = structuredClone(opcoes[k]);
  return faltam.length > 0;
}

// o código da barra com o botão Faz depois do Conversas; o mesmo se já o tem; null se não reconhece a barra
function porBotao(codigo) {
  if (codigo.includes(`panelButton("${MOD}"`)) return codigo;
  if ((codigo.match(CONVERSAS) ?? []).length !== 1 || (codigo.match(LEMBRADOS) ?? []).length !== 1) return null;
  return codigo
    .replace(CONVERSAS, (linha, recuo, cr) => `${linha}\n${recuo}${BOTAO_FAZ}${cr}`)
    .replace(LEMBRADOS, `$1, "${MOD}"`);
}

// cada troca casa uma vez só, ou a barra não é reconhecida
const TROCAS_DA_BARRA = [
  // as opções do layout (Settings > Look) entram no import do herdr, com outro nome para não colidir
  [/^(import \{[^}\r\n]*)( \} from "herdr";)/gm, "$1, layoutOptions as fazOpcoes$2"],
  // os botões Conversas e Faz depois do Changes
  [/^([ \t]*)(\.when\(panelIcons && enabled\.includes\("changes"\)[^\r\n]*)(\r?)$/gm,
    (_linha, recuo, resto, cr) => `${recuo}${resto}${cr}\n`
      + `${recuo}.when(panelIcons && enabled.includes("conversas"), el => el.child(panelButton("conversas", "Conversas", "mods/conversas/conversas.svg")))${cr}\n`
      + `${recuo}.when(panelIcons && enabled.includes("${MOD}"), el => el.child(panelButton("${MOD}", "Faz", "mods/${MOD}/leva.svg")))${cr}`],
  // a barra lembra Conversas e Faz por espaço como lembra os painéis disponíveis; o botão desligado nas opções sai
  [/(const enabled = )(shared\("workspace\.panels"\)[^;\r\n]*);/g,
    (_l, ini, valor) => `${ini}[...(${valor}), "conversas", "${MOD}"].filter(p => fazOpcoes()[p.replace(/-/g, "_")] !== false);`],
  // a largura dos botões, com rótulo e só com ícone, sai do espaço das abas
  [/const panelWidths = /g, `const panelWidths = (enabled.includes("conversas") ? 104 : 0) + (enabled.includes("${MOD}") ? 56 : 0) + `],
  [/(const iconWidths = [^;\r\n]*\.length \* 32);/g, `$1 + enabled.filter(p => p === "conversas" || p === "${MOD}").length * 32;`],
];

// o código da barra do Herdr com o botão Faz; null se alguma troca não casa uma vez só
function barraComFaz(codigo) {
  for (const [re, por] of TROCAS_DA_BARRA) {
    if ((codigo.match(re) ?? []).length !== 1) return null;
    codigo = codigo.replace(re, por);
  }
  return codigo;
}

// Ctrl+V do terminal no layout derivado (keys.json: "layout:<layout>-faz" > "ctrl-v": "<barra>-faz.colar").
// Um <mod>.<comando> só chega a mods na tela, e a barra derivada é o único código pessoal sempre na tela
// desse layout; como o reparo a refaz da do Herdr, o colar entra aqui, nunca à mão no main.js dela.
// Com texto no clipboard, ou num terminal de outra máquina, faz o mesmo que o terminal.paste_image; num
// terminal local com só uma imagem, o do Windows não faz nada: manda Alt+V, com que o Claude Code lê a imagem.
const COLAR = [
  'import { checking as colarChecking, focused as colarFocused, hc as colarHc, nextCommand as colarNextCommand, run as colarRun } from "herdr";',
  "async function colar(cx) {",
  "  const t = colarFocused()?.terminal;",
  '  if (!t || t.includes("/") || cx.read_from_clipboard() !== undefined) return colarRun("terminal.paste_image");',
  '  await colarHc(["keys", t, "alt+v"]);',
  "}",
];
const ESCUTA = 'if (!colarChecking()) cx.spawn(async (cx) => { for (;;) { if ((await colarNextCommand()) === "colar") await colar(cx); } });';
const IMPORT_HERDR = /^import \{[^}\r\n]*\} from "herdr";(\r?)$/gm;
const INIT = /^([ \t]*)init\(\) \{(\r?)$/gm;

// o código da barra com o colar depois do import do herdr e a escuta no init; null se não reconhece os dois
function barraComColar(codigo) {
  if ((codigo.match(IMPORT_HERDR) ?? []).length !== 1 || (codigo.match(INIT) ?? []).length !== 1) return null;
  return codigo
    .replace(IMPORT_HERDR, (linha, cr) => `${linha}\n${COLAR.join(`${cr}\n`)}${cr}`)
    .replace(INIT, (_linha, recuo, cr) => `${recuo}init(_props, cx) {${cr}\n${recuo}  ${ESCUTA}${cr}`);
}

// grava num temporário e troca, para o app nunca ler o arquivo pela metade
function gravar(caminho, texto) {
  fs.writeFileSync(`${caminho}.tmp`, texto);
  fs.renameSync(`${caminho}.tmp`, caminho);
}

function lerJson(caminho) {
  try {
    return JSON.parse(fs.readFileSync(caminho, "utf8"));
  } catch {
    return null;
  }
}

function lerBytes(caminho) {
  try {
    return fs.readFileSync(caminho);
  } catch {
    return null;
  }
}

// arquivos que o app escreve na pasta do mod ficam de fora da cópia e da comparação
const copiavel = nome => !nome.endsWith(".d.ts") && nome !== "jsconfig.json";

// <mod>-faz: cópia do mod do Herdr com os arquivos de codigos ({ "main.js": texto }) trocados; true se precisou (re)gerar
function copiarDerivado(mod, codigos) {
  const origem = path.join(APP, "mods", mod);
  const destino = path.join(APP, "mods", `${mod}${SUFIXO}`);
  const desejado = nomeArq => (nomeArq in codigos ? Buffer.from(codigos[nomeArq]) : fs.readFileSync(path.join(origem, nomeArq)));
  // shortcut: compara só a raiz da pasta do mod (os do Herdr não têm subpastas); uma subpasta o recopia sempre
  if (fs.readdirSync(origem).filter(copiavel).every(a => lerBytes(path.join(destino, a))?.equals(desejado(a)))) return false;
  fs.cpSync(origem, destino, { recursive: true, filter: f => f === origem || (copiavel(path.basename(f)) && !(path.basename(f) in codigos)) });
  for (const [arquivo, codigo] of Object.entries(codigos)) gravar(path.join(destino, arquivo), codigo);
  console.log(`mod ${mod}${SUFIXO} gerado do ${mod}`);
  return true;
}

// cada bloco do layout com conteúdo de um mod
function blocos(no, lista = []) {
  if (no?.content?.mod) lista.push(no);
  for (const filho of no?.children ?? []) blocos(filho, lista);
  return lista;
}

// O Herdr regrava os layouts e mods dele a cada início e recusa mudar a estrutura deles: cada layout
// do Herdr com a pilha panel-body ganha um derivado pessoal <nome>-faz, com os blocos Conversas e Faz,
// a barra <barra>-faz (a dele com esses botões e as opções que os escondem) e a lateral <lateral>-faz
// (a dele com o + dos Spaces abrindo as pastas), refeito do original sempre que o Herdr o atualiza.
function derivar(doHerdr) {
  let mudou = false;
  for (const chave of doHerdr) {
    if (!chave.startsWith("layout:")) continue;
    const nome = chave.slice("layout:".length);
    const layout = lerJson(path.join(APP, "layouts", `${nome}.json`));
    const barra = achar(layout, "tabs")?.content?.mod;
    if (!layout || !achar(layout, "panel-body") || !barra) continue;
    const comFaz = barraComFaz(lerBytes(path.join(APP, "mods", barra, "main.js"))?.toString("utf8") ?? "");
    if (comFaz == null) {
      console.log(`barra ${barra} do layout ${nome} sem o botão Changes reconhecível: ${nome}${SUFIXO} não gerado`);
      continue;
    }
    const codigo = barraComColar(comFaz) ?? comFaz;
    if (codigo === comFaz) console.log(`barra ${barra} sem o init() ou o import do herdr reconhecível: o Ctrl+V do ${nome}${SUFIXO} fica sem o colar`);
    if (copiarDerivado(barra, { "main.js": codigo })) mudou = true;
    const derivado = structuredClone(layout);
    achar(derivado, "tabs").content.mod = `${barra}${SUFIXO}`;
    // a lateral com o + dos Spaces trocado; a que não tem o trecho uma vez só fica a do Herdr
    const outros = new Set(blocos(derivado).map(b => b.content.mod).filter(m => m !== `${barra}${SUFIXO}`));
    for (const lateral of outros) {
      const original = lerBytes(path.join(APP, "mods", lateral, "main.js"))?.toString("utf8") ?? "";
      if (original.split(NOVO_SPACE[0]).length !== 2 || !/^import \{[^}\r\n]*\bopenOverlay\b[^}\r\n]*\} from "herdr";/m.test(original)) continue;
      const codigos = { "main.js": original.replace(NOVO_SPACE[0], NOVO_SPACE[1]) };
      const espacos = espacosComDialogo(lerBytes(path.join(APP, "mods", lateral, "spaces.js"))?.toString("utf8") ?? "");
      if (espacos != null) codigos["spaces.js"] = espacos;
      else console.log(`lateral ${lateral} sem o + de cada máquina reconhecível: ele segue criando o space direto`);
      if (copiarDerivado(lateral, codigos)) mudou = true;
      for (const b of blocos(derivado)) if (b.content.mod === lateral) b.content.mod = `${lateral}${SUFIXO}`;
    }
    // sem o clone instalado, a aba Files segue com o mod do Herdr
    if (fs.existsSync(path.join(APP, "mods", FILES, "main.js"))) for (const b of blocos(derivado)) if (b.content.mod === "files") b.content.mod = FILES;
    const pilha = achar(derivado, "panel-body");
    if (!(pilha.children ?? []).some(f => f.id === BLOCO_CONVERSAS.id)) (pilha.children ??= []).push(structuredClone(BLOCO_CONVERSAS));
    porBloco(derivado);
    porOpcoes(derivado, OPCOES_DERIVADO);
    derivado.title = `${layout.title ?? (nome === "main" ? "Herdr" : nome)} + Faz`;
    const texto = `${JSON.stringify(derivado, null, 2)}\n`;
    const caminho = path.join(APP, "layouts", `${nome}${SUFIXO}.json`);
    if (lerBytes(caminho)?.toString("utf8") !== texto) {
      gravar(caminho, texto);
      console.log(`layout ${nome}${SUFIXO} ("${derivado.title}") gerado do ${nome}: escolha-o em Settings > Look`);
      mudou = true;
    }
  }
  return mudou;
}

function reparar() {
  const doHerdr = new Set(Object.keys(lerJson(path.join(APP, "installed.json")) ?? { "layout:main": 1, "layout:terminals": 1, "layout:win98": 1, tabs: 1 }));
  let mudou = derivar(doHerdr);
  const pasta = path.join(APP, "layouts");
  const barras = new Set();
  for (const nome of fs.readdirSync(pasta).sort()) {
    if (!nome.endsWith(".json") || doHerdr.has(`layout:${nome.slice(0, -5)}`)) continue;
    const caminho = path.join(pasta, nome);
    const layout = lerJson(caminho);
    if (!layout || !achar(layout, "panel-body")) continue;
    const barra = achar(layout, "tabs")?.content?.mod;
    if (barra) barras.add(barra);
    if (porBloco(layout) | porOpcoes(layout, OPCAO_FAZ)) {
      gravar(caminho, `${JSON.stringify(layout, null, 2)}\n`);
      console.log(`bloco e opção do Faz postos em ${nome.slice(0, -5)}`);
      mudou = true;
    }
  }
  for (const barra of barras) {
    const caminho = path.join(APP, "mods", barra, "main.js");
    if (doHerdr.has(barra) || !fs.existsSync(caminho)) {
      console.log(`barra ${barra} é do Herdr ou não existe: abra o Faz pelo /painel-macrex`);
      continue;
    }
    const antes = fs.readFileSync(caminho, "utf8");
    const depois = porBotao(antes);
    if (depois == null) console.log(`barra ${barra} sem o botão Conversas reconhecível: botão Faz não posto`);
    else if (depois !== antes) {
      gravar(caminho, depois);
      console.log(`botão Faz posto na barra ${barra}`);
      mudou = true;
    }
  }
  return mudou;
}

function instalar() {
  const aqui = path.dirname(fileURLToPath(import.meta.url));
  const origem = path.join(aqui, "mods", MOD);
  // a cópia em <app>/painel-macrex não tem o mod ao lado: só repara
  if (!fs.existsSync(origem)) return;
  fs.cpSync(origem, path.join(APP, "mods", MOD), { recursive: true });
  fs.mkdirSync(path.join(APP, MOD), { recursive: true });
  fs.copyFileSync(fileURLToPath(import.meta.url), path.join(APP, MOD, "reparar.mjs"));
  console.log(`mod ${MOD} e reparar.mjs copiados para ${APP}`);
}

const barra = 'const enabled = [...x, "conversas", "conexao"].filter(f);\n  el\n    .when(enabled.includes("conversas"), el => el.child(panelButton("conversas", "Conversas", "c.svg")))\n    .when(w)';
const comFaz = porBotao(barra);
assert(comFaz.includes(`"conversas", "${MOD}", "conexao"].filter(f);`));
assert(comFaz.includes(`"c.svg")))\n    ${BOTAO_FAZ}\n    .when(w)`));
assert.equal(porBotao(comFaz), comFaz);
assert.equal(porBotao("sem barra"), null);
// a barra antiga, com o Conversas sempre
const antiga = 'const enabled = [...x, "conversas"];\r\n    .child(panelButton("conversas", "Conversas", "c.svg"))\r\n';
assert(porBotao(antiga).includes(`"conversas", "${MOD}"];`) && porBotao(antiga).includes(`"c.svg"))\r\n    ${BOTAO_FAZ}\r\n`));
const doHerdrBarra = [
  'import { run, shared } from "herdr";',
  'const enabled = shared("workspace.panels") ?? ["files", "changes"];',
  'const panelWidths = (enabled.includes("files") ? 64 : 0);',
  'const iconWidths = enabled.filter(p => p === "files").length * 32;',
  '      .when(panelIcons && enabled.includes("changes"), el => el.child(panelButton("changes", "Changes", "c.svg")))',
  '      .when(w?.buttons, el => el)',
].join("\r\n");
const barraFaz = barraComFaz(doHerdrBarra);
assert(barraFaz.startsWith('import { run, shared, layoutOptions as fazOpcoes } from "herdr";'));
assert(barraFaz.includes(`const enabled = [...(shared("workspace.panels") ?? ["files", "changes"]), "conversas", "${MOD}"].filter(p => fazOpcoes()[p.replace(/-/g, "_")] !== false);`));
assert(barraFaz.includes(`const panelWidths = (enabled.includes("conversas") ? 104 : 0) + (enabled.includes("${MOD}") ? 56 : 0) + (`));
assert(barraFaz.includes(`.length * 32 + enabled.filter(p => p === "conversas" || p === "${MOD}").length * 32;`));
assert(barraFaz.includes(`"c.svg")))\r\n      .when(panelIcons && enabled.includes("conversas"), el => el.child(panelButton("conversas", "Conversas", "mods/conversas/conversas.svg")))\r\n      .when(panelIcons && enabled.includes("${MOD}"), el => el.child(panelButton("${MOD}", "Faz", "mods/${MOD}/leva.svg")))\r\n      .when(w?.buttons`));
assert.equal(porBotao(barraFaz), barraFaz);
assert.equal(barraComFaz(doHerdrBarra.replace('"changes", "Changes"', '"x", "X"').replace("includes(\"changes\")", "includes(\"x\")")), null);
// o colar ainda acha um import só do herdr depois do layoutOptions
assert.notEqual(barraComColar(`${barraFaz}\r\n  init() {\r\n`), null);
const comOpcoes = { options: { a: { kind: "switch" } } };
assert(porOpcoes(comOpcoes, OPCOES_DERIVADO) && Object.keys(comOpcoes.options).join() === "a,files,changes,conversas,painel_macrex");
assert(!porOpcoes(comOpcoes, OPCAO_FAZ));
const barraColar = barraComColar('import { run } from "herdr";\r\nclass B {\r\n  init() {\r\n    this.x = 1;\r\n');
assert(barraColar.includes(`from "herdr";\r\n${COLAR[0]}\r\n`) && barraColar.includes(`  init(_props, cx) {\r\n    ${ESCUTA}\r\n    this.x = 1;`));
assert.equal(barraComColar('import { run } from "herdr";\n  init(props, cx) {\n'), null);
assert(porBloco({ id: "r", children: [{ id: "panel-body", type: "stack", children: [] }] }));
assert(!porBloco({ id: "panel-body", children: [{ id: MOD }] }));
assert(!porBloco({ id: "r", children: [] }));
const espacosHerdr = `import { run, openOverlay } from "herdr";\n.on_click(() => { ${NOVO_NA_MAQUINA[0]}; })\n.on_click(() => ${NOVO_NA_MAQUINA[0]})`;
assert.equal(espacosComDialogo(espacosHerdr), `import { run, openOverlay } from "herdr";\n.on_click(() => { ${NOVO_NA_MAQUINA[1]}; })\n.on_click(() => ${NOVO_NA_MAQUINA[1]})`);
assert.equal(espacosComDialogo(espacosHerdr.replace("openOverlay", "x")), null);
assert.equal(espacosComDialogo(`import { openOverlay } from "herdr";\n${NOVO_NA_MAQUINA[0]}`), null);

if (!fs.existsSync(APP)) {
  console.log(`${APP} não existe: abra o herdr-app uma vez antes de instalar.`);
  process.exit(1);
}
instalar();
process.exit(reparar() ? 3 : 0);
