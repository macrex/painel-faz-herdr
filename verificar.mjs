#!/usr/bin/env node
// Verifica o mod sem janela (node verificar.mjs): roda o herdr-app check, que carrega o mod e, em
// verificação, desenha cada visão de mods/painel-macrex/exemplos (cada aba e cada tipo de barra de
// ação) e, em células, a árvore de mods/painel-macrex/arvore-de-exemplo.js. Sai com 1, e com a saída
// do check, quando o check quebra, quando a pasta exemplos e o indice.js dela não trazem os mesmos
// exemplos, ou quando algum exemplo ou a árvore ficou sem desenho; com 0 e a contagem quando tudo
// foi desenhado.
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const mod = path.join(path.dirname(fileURLToPath(import.meta.url)), "mods", "painel-macrex");
const exemplos = fs.readdirSync(path.join(mod, "exemplos")).filter((f) => f.endsWith(".json")).map((f) => f.slice(0, -5)).sort();
// o mod desenha o que o indice.js exporta, e não os .json da pasta: os dois trazem os mesmos exemplos
// (o indice.js entra como data URL, que o Node lê como módulo sem um package.json que o diga)
const indice = Object.keys((await import(`data:text/javascript,${encodeURIComponent(fs.readFileSync(path.join(mod, "exemplos", "indice.js"), "utf8"))}`)).default);
const soNaPasta = exemplos.filter((e) => !indice.includes(e));
const soNoIndice = indice.filter((e) => !exemplos.includes(e));
const check = spawnSync("herdr-app", ["check", mod], { encoding: "utf8" });
const saida = `${check.stdout ?? ""}${check.stderr ?? ""}`;
// o mod avisa os exemplos que desenhou pelo console.warn, o nível que o check mostra
const desenhados = /exemplos desenhados: (.*)/.exec(saida)?.[1].trim().split(" ") ?? [];
const faltam = exemplos.filter((e) => !desenhados.includes(e));
// e avisa quando a árvore de exemplo passou pelo desenho em células
const arvore = saida.includes("árvore de exemplo desenhada");
const ok = check.status === 0 && exemplos.length > 0 && soNaPasta.length + soNoIndice.length + faltam.length === 0 && arvore;
if (!ok) console.log(saida.trim() || String(check.error ?? "o herdr-app check não devolveu saída"));
if (soNaPasta.length) console.log(`só na pasta exemplos, fora do indice.js: ${soNaPasta.join(", ")}`);
if (soNoIndice.length) console.log(`só no indice.js, sem o .json na pasta: ${soNoIndice.join(", ")}`);
if (faltam.length) console.log(`sem desenho: ${faltam.join(", ")}`);
if (!arvore) console.log("sem desenho: a árvore de exemplo (arvore-de-exemplo.js)");
console.log(`${exemplos.length - faltam.length}/${exemplos.length} exemplos${arvore ? " e a árvore de exemplo" : ""}`);
process.exit(ok ? 0 : 1);
