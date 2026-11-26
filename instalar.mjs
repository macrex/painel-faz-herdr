#!/usr/bin/env node
// Instala o painel Faz no herdr-app e o mantém de pé.
//
// Rodado do repositório (node instalar.mjs): copia mods/painel-macrex para a pasta do app
// (~/.config/herdr-app, ou $HERDR_APP_HOME) e deixa uma cópia de si em
// <app>/painel-macrex/reparar.mjs. Depois, e sempre que essa cópia roda, repara:
// - o bloco painel-macrex no fim da pilha panel-body de cada layout seu (os do Herdr são só leitura);
// - o botão Faz depois do botão Conversas na barra de abas desses layouts (a cópia instalada no app).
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
// a linha do botão Conversas na barra de abas e a lista dos painéis que ela lembra por espaço
const CONVERSAS = /^([ \t]*)\.child\(panelButton\("conversas",.*\)\)[ \t]*(\r?)$/gm;
const LEMBRADOS = '"conversas"];';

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

// o código da barra com o botão Faz depois do Conversas; o mesmo se já o tem; null se não reconhece a barra
function porBotao(codigo) {
  if (codigo.includes(`panelButton("${MOD}"`)) return codigo;
  if ((codigo.match(CONVERSAS) ?? []).length !== 1 || codigo.split(LEMBRADOS).length !== 2) return null;
  return codigo
    .replace(CONVERSAS, (linha, recuo, cr) => `${linha}\n${recuo}.child(panelButton("${MOD}", "Faz", "mods/${MOD}/leva.svg"))${cr}`)
    .replace(LEMBRADOS, `"conversas", "${MOD}"];`);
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

function reparar() {
  let mudou = false;
  const doHerdr = new Set(Object.keys(lerJson(path.join(APP, "installed.json")) ?? { "layout:main": 1, "layout:terminals": 1, "layout:win98": 1, tabs: 1 }));
  const pasta = path.join(APP, "layouts");
  const barras = new Set();
  for (const nome of fs.readdirSync(pasta).sort()) {
    if (!nome.endsWith(".json") || doHerdr.has(`layout:${nome.slice(0, -5)}`)) continue;
    const caminho = path.join(pasta, nome);
    const layout = lerJson(caminho);
    if (!layout || !achar(layout, "panel-body")) continue;
    const barra = achar(layout, "tabs")?.content?.mod;
    if (barra) barras.add(barra);
    if (porBloco(layout)) {
      gravar(caminho, `${JSON.stringify(layout, null, 2)}\n`);
      console.log(`bloco Faz posto em ${nome.slice(0, -5)}`);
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

const barra = 'const e = [...x, "conversas"];\n  el\n    .child(panelButton("conversas", "Conversas", "c.svg"))\n    .when(w)';
const comFaz = porBotao(barra);
assert(comFaz.includes(`"conversas", "${MOD}"];`));
assert(comFaz.includes(`"c.svg"))\n    .child(panelButton("${MOD}", "Faz",`));
assert.equal(porBotao(comFaz), comFaz);
assert.equal(porBotao("sem barra"), null);
assert(porBotao(barra.replaceAll("\n", "\r\n")).includes(`"c.svg"))\r\n    .child(panelButton("${MOD}", "Faz", "mods/${MOD}/leva.svg"))\r\n`));
assert(porBloco({ id: "r", children: [{ id: "panel-body", type: "stack", children: [] }] }));
assert(!porBloco({ id: "panel-body", children: [{ id: MOD }] }));
assert(!porBloco({ id: "r", children: [] }));

if (!fs.existsSync(APP)) {
  console.log(`${APP} não existe: abra o herdr-app uma vez antes de instalar.`);
  process.exit(1);
}
instalar();
process.exit(reparar() ? 3 : 0);
