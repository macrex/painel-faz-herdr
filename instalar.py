#!/usr/bin/env python3
"""Instala o painel Faz no herdr-app.

- Copia mods/painel-macrex para a pasta do app (~/.config/herdr-app, ou
  $HERDR_APP_HOME).
- Põe o bloco painel-macrex na pilha panel-body de cada layout seu (os do
  Herdr são só leitura) que ainda não o tem. O bloco leva o rótulo e o ícone
  do botão Faz, para a barra de abas que desenha um botão por bloco da pilha.

Rode de novo depois de cada git pull, e depois de reinstalar um layout que
sobrescreva o seu (o instalar.py do herdr-mods, por exemplo).
"""
import json
import os
import shutil
import sys

RAIZ = os.path.dirname(os.path.abspath(__file__))
APP = os.environ.get("HERDR_APP_HOME") or os.path.join(os.path.expanduser("~"), ".config", "herdr-app")
MOD = "painel-macrex"
BLOCO = {
    "id": MOD,
    "type": "block",
    "content": {"mod": MOD, "props": {"botao": "Faz", "icone": f"mods/{MOD}/leva.svg"}},
}


def achar(no, id_):
    if isinstance(no, dict):
        if no.get("id") == id_:
            return no
        for filho in no.get("children", []):
            achado = achar(filho, id_)
            if achado:
                return achado
    return None


def por_bloco(layout: dict) -> bool:
    """Põe o BLOCO no fim da panel-body; False se não há pilha ou ela já o tem."""
    pilha = achar(layout, "panel-body")
    if not pilha or any(f.get("id") == MOD for f in pilha.get("children", [])):
        return False
    pilha.setdefault("children", []).append(json.loads(json.dumps(BLOCO)))
    return True


def main() -> int:
    if not os.path.isdir(APP):
        print(f"{APP} não existe: abra o herdr-app uma vez antes de instalar.")
        return 1
    shutil.copytree(os.path.join(RAIZ, "mods", MOD), os.path.join(APP, "mods", MOD), dirs_exist_ok=True)
    print(f"mod {MOD} copiado para {APP}")

    try:
        with open(os.path.join(APP, "installed.json"), encoding="utf-8") as f:
            do_herdr = {k.split(":", 1)[1] for k in json.load(f) if k.startswith("layout:")}
    except (OSError, ValueError):
        do_herdr = {"main", "terminals", "win98"}
    pasta = os.path.join(APP, "layouts")
    mudados = []
    for nome in sorted(os.listdir(pasta)):
        if not nome.endswith(".json") or nome[:-5] in do_herdr:
            continue
        caminho = os.path.join(pasta, nome)
        try:
            with open(caminho, encoding="utf-8") as f:
                layout = json.load(f)
        except (OSError, ValueError) as e:
            print(f"{nome} ignorado: {e}")
            continue
        if por_bloco(layout):
            # grava num temporário e troca, para o app nunca ler o layout pela metade
            with open(caminho + ".tmp", "w", encoding="utf-8") as f:
                json.dump(layout, f, ensure_ascii=False, indent=2)
                f.write("\n")
            os.replace(caminho + ".tmp", caminho)
            mudados.append(nome[:-5])
    print(f"bloco Faz posto em: {', '.join(mudados)}" if mudados else "nenhum layout novo para o bloco Faz")
    return 0


if __name__ == "__main__":
    assert por_bloco({"id": "r", "children": [{"id": "panel-body", "type": "stack", "children": []}]})
    assert not por_bloco({"id": "panel-body", "children": [{"id": MOD}]})
    assert not por_bloco({"id": "r", "children": []})
    sys.exit(main())
