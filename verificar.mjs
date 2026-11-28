#!/usr/bin/env node
// Verifica o mod sem janela (node verificar.mjs): roda o herdr-app check, que carrega o mod e, em
// verificação, desenha cada visão de mods/painel-macrex/exemplos (cada aba e cada tipo de barra de
// ação). Sai com 1, e com a saída do check, quando o check quebra ou quando algum exemplo da pasta
// ficou sem desenho; com 0 e a contagem quando todos foram desenhados.
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const mod = path.join(path.dirname(fileURLToPath(import.meta.url)), "mods", "painel-macrex");
const exemplos = fs.readdirSync(path.join(mod, "exemplos")).filter((f) => f.endsWith(".json")).map((f) => f.slice(0, -5)).sort();
const check = spawnSync("herdr-app", ["check", mod], { encoding: "utf8" });
const saida = `${check.stdout ?? ""}${check.stderr ?? ""}`;
// o mod avisa os exemplos que desenhou pelo console.warn, o nível que o check mostra
const desenhados = /exemplos desenhados: (.*)/.exec(saida)?.[1].trim().split(" ") ?? [];
const faltam = exemplos.filter((e) => !desenhados.includes(e));
const ok = check.status === 0 && exemplos.length > 0 && faltam.length === 0;
if (!ok) console.log(saida.trim() || String(check.error ?? "o herdr-app check não devolveu saída"));
if (faltam.length) console.log(`sem desenho: ${faltam.join(", ")}`);
console.log(`${exemplos.length - faltam.length}/${exemplos.length} exemplos`);
process.exit(ok ? 0 : 1);
