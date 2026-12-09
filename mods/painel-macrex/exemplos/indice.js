// gerado por scripts/exemplos-da-visao.ts do skills-publico; nao edite
export default {
  "resumo": {
    "v": 1,
    "aba": "resumo",
    "cabecalho": {
      "sobre": "Leva · sub-agents · leva/painel-herdr-app",
      "titulo": "2026-11-26 Painel da leva no herdr-app - entendimento do grill",
      "tempo": "14m00s",
      "fase": {
        "texto": "implement · em curso",
        "estado": "em-curso"
      }
    },
    "abas": [
      {
        "id": "resumo",
        "nome": "Resumo",
        "key": "aba:resumo"
      },
      {
        "id": "grill",
        "nome": "Grill",
        "key": "aba:grill"
      },
      {
        "id": "execucao",
        "nome": "Execução",
        "key": "aba:execucao",
        "selo": "3/5"
      },
      {
        "id": "codigo",
        "nome": "Git",
        "key": "aba:codigo",
        "selo": "6"
      },
      {
        "id": "uso",
        "nome": "Uso",
        "key": "aba:uso"
      }
    ],
    "barra": {
      "tipo": "alerta",
      "texto": "Explore · API do herdr-app sem saída há 11 min",
      "vermelho": false,
      "mais": 0,
      "parar": {
        "key": "agente:parar:a5",
        "rotulo": "Parar"
      }
    },
    "repouso": false,
    "corpo": {
      "tipo": "resumo",
      "fases": {
        "trilho": [
          {
            "id": "grill",
            "nome": "grill",
            "estado": "cumprida",
            "tempo": "3m00s"
          },
          {
            "id": "spec",
            "nome": "spec",
            "estado": "cumprida",
            "tempo": "2m00s"
          },
          {
            "id": "tickets",
            "nome": "tickets",
            "estado": "cumprida",
            "tempo": "2m00s"
          },
          {
            "id": "implement",
            "nome": "implement",
            "estado": "em-curso",
            "tempo": "10m00s",
            "semSkill": "implement-spec"
          },
          {
            "id": "revisao",
            "nome": "revisão",
            "estado": "falta"
          },
          {
            "id": "correcoes",
            "nome": "correções",
            "estado": "falta"
          },
          {
            "id": "qualidade",
            "nome": "qualidade",
            "estado": "falta"
          }
        ],
        "texto": "fase 4 de 7 · implement há 10m00s",
        "previsao": {
          "destaque": "56% do previsto",
          "texto": "14m00s de ≈25m",
          "fracao": 0.56,
          "acima": false
        }
      },
      "grill": {
        "key": "resumo:grill",
        "vazio": false,
        "numero": "5/5",
        "rotulo": "respondidas",
        "estado": "concluido",
        "texto": "concluído em 3m00s"
      },
      "execucao": {
        "key": "resumo:execucao",
        "vazio": false,
        "numero": "3/5",
        "rotulo": "tickets verdes",
        "segmentos": [
          "verde",
          "verde",
          "verde",
          "em-curso",
          "pendente"
        ],
        "texto": "T4 em curso · 2 agentes vivos"
      },
      "codigo": {
        "key": "resumo:codigo",
        "vazio": false,
        "numero": "6",
        "rotulo": "arquivos alterados",
        "mais": 184,
        "menos": 34,
        "texto": "de 214 no projeto"
      },
      "uso": {
        "key": "resumo:uso",
        "vazio": false,
        "numero": "US$ 4,12",
        "tokens": {
          "total": "1,9M",
          "cache": "1,8M",
          "parteCache": "94%"
        },
        "janela": {
          "nome": "5 h",
          "texto": "62%",
          "fracao": 0.62
        },
        "contexto": {
          "nome": "contexto",
          "texto": "41%",
          "fracao": 0.41
        }
      },
      "limpar": {
        "key": "painel:limpar",
        "rotulo": "Limpar painel"
      }
    }
  },
  "grill": {
    "v": 1,
    "aba": "grill",
    "cabecalho": {
      "sobre": "Leva · sub-agents · leva/painel-herdr-app",
      "titulo": "2026-11-26 Painel da leva no herdr-app - entendimento do grill",
      "tempo": "14m00s",
      "fase": {
        "texto": "implement · em curso",
        "estado": "em-curso"
      }
    },
    "abas": [
      {
        "id": "resumo",
        "nome": "Resumo",
        "key": "aba:resumo"
      },
      {
        "id": "grill",
        "nome": "Grill",
        "key": "aba:grill"
      },
      {
        "id": "execucao",
        "nome": "Execução",
        "key": "aba:execucao",
        "selo": "3/5"
      },
      {
        "id": "codigo",
        "nome": "Git",
        "key": "aba:codigo",
        "selo": "6"
      },
      {
        "id": "uso",
        "nome": "Uso",
        "key": "aba:uso"
      }
    ],
    "barra": {
      "tipo": "alerta",
      "texto": "Explore · API do herdr-app sem saída há 11 min",
      "vermelho": false,
      "mais": 0,
      "parar": {
        "key": "agente:parar:a5",
        "rotulo": "Parar"
      }
    },
    "repouso": false,
    "corpo": {
      "tipo": "grill",
      "historico": {
        "key": "grill:historico",
        "rotulo": "Histórico"
      },
      "grill": {
        "pedido": "Levar o painel da leva ao herdr-app",
        "estado": "concluido",
        "estadoTexto": "concluído",
        "tempo": "3m00s",
        "respondidasTexto": "5 de 5 respondidas",
        "perguntas": [
          {
            "tema": "Canal",
            "pergunta": "O painel aparece no lugar do pane ou ao lado dele?",
            "estado": "respondida",
            "estadoTexto": "respondida",
            "resposta": "No lugar do pane, na coluna da direita"
          },
          {
            "tema": "Sem o bloco",
            "pergunta": "E quando o layout do herdr-app não tem o bloco Faz?",
            "estado": "respondida",
            "estadoTexto": "respondida",
            "resposta": "Cai no pane de sempre"
          },
          {
            "tema": "Cliques",
            "pergunta": "Como os cliques do painel voltam para a sessão?",
            "estado": "respondida",
            "estadoTexto": "respondida",
            "resposta": "Pela mesma tabela de elementos, com o efeito de cada botão guardado pela key"
          },
          {
            "tema": "Máquina remota",
            "pergunta": "Terminais de uma máquina remota entram nesta leva?",
            "estado": "sem-resposta",
            "estadoTexto": "sem resposta",
            "resposta": "sem resposta"
          },
          {
            "tema": "Modo",
            "pergunta": "Inline, sub-agents ou workflow?",
            "estado": "respondida",
            "estadoTexto": "respondida",
            "resposta": "Sub-agents, uma onda por dependência"
          }
        ],
        "entendimento": "2026-11-26 Painel da leva no herdr-app - entendimento do grill",
        "resumo": {
          "daLeva": false,
          "texto": "O painel da leva vai para a coluna da direita do herdr-app, no lugar do pane, e cai no pane quando o layout não tem o bloco Faz. Os cliques voltam pela key de cada botão. Roda em sub-agents, uma onda por dependência.",
          "expandido": false,
          "alternar": {
            "key": "grill:resumo",
            "rotulo": "Expandir"
          }
        },
        "prompt": {
          "texto": "/macrex-skills:faz 2026-11-26 Painel da leva no herdr-app - entendimento do grill",
          "estadoTexto": "executado · leva em curso",
          "aberto": false,
          "alternar": {
            "key": "grill:prompt",
            "rotulo": "Ver"
          },
          "copiar": {
            "key": "grill:copiar-prompt",
            "rotulo": "Copiar"
          },
          "executar": {
            "key": "grill:colar",
            "rotulo": "Executar de novo"
          }
        }
      }
    }
  },
  "grill-expandido": {
    "v": 1,
    "aba": "grill",
    "cabecalho": {
      "sobre": "Leva · sub-agents · leva/painel-herdr-app",
      "titulo": "2026-11-26 Painel da leva no herdr-app - entendimento do grill",
      "tempo": "14m00s",
      "fase": {
        "texto": "implement · em curso",
        "estado": "em-curso"
      }
    },
    "abas": [
      {
        "id": "resumo",
        "nome": "Resumo",
        "key": "aba:resumo"
      },
      {
        "id": "grill",
        "nome": "Grill",
        "key": "aba:grill"
      },
      {
        "id": "execucao",
        "nome": "Execução",
        "key": "aba:execucao",
        "selo": "3/5"
      },
      {
        "id": "codigo",
        "nome": "Git",
        "key": "aba:codigo",
        "selo": "6"
      },
      {
        "id": "uso",
        "nome": "Uso",
        "key": "aba:uso"
      }
    ],
    "barra": {
      "tipo": "alerta",
      "texto": "Explore · API do herdr-app sem saída há 11 min",
      "vermelho": false,
      "mais": 0,
      "parar": {
        "key": "agente:parar:a5",
        "rotulo": "Parar"
      }
    },
    "repouso": false,
    "corpo": {
      "tipo": "grill",
      "historico": {
        "key": "grill:historico",
        "rotulo": "Histórico"
      },
      "grill": {
        "pedido": "Levar o painel da leva ao herdr-app",
        "estado": "concluido",
        "estadoTexto": "concluído",
        "tempo": "3m00s",
        "respondidasTexto": "5 de 5 respondidas",
        "perguntas": [
          {
            "tema": "Canal",
            "pergunta": "O painel aparece no lugar do pane ou ao lado dele?",
            "estado": "respondida",
            "estadoTexto": "respondida",
            "resposta": "No lugar do pane, na coluna da direita"
          },
          {
            "tema": "Sem o bloco",
            "pergunta": "E quando o layout do herdr-app não tem o bloco Faz?",
            "estado": "respondida",
            "estadoTexto": "respondida",
            "resposta": "Cai no pane de sempre"
          },
          {
            "tema": "Cliques",
            "pergunta": "Como os cliques do painel voltam para a sessão?",
            "estado": "respondida",
            "estadoTexto": "respondida",
            "resposta": "Pela mesma tabela de elementos, com o efeito de cada botão guardado pela key"
          },
          {
            "tema": "Máquina remota",
            "pergunta": "Terminais de uma máquina remota entram nesta leva?",
            "estado": "sem-resposta",
            "estadoTexto": "sem resposta",
            "resposta": "sem resposta"
          },
          {
            "tema": "Modo",
            "pergunta": "Inline, sub-agents ou workflow?",
            "estado": "respondida",
            "estadoTexto": "respondida",
            "resposta": "Sub-agents, uma onda por dependência"
          }
        ],
        "entendimento": "2026-11-26 Painel da leva no herdr-app - entendimento do grill",
        "resumo": {
          "daLeva": false,
          "texto": "O painel da leva vai para a coluna da direita do herdr-app, no lugar do pane do Claude Code, como o mod painel-macrex do painel-faz-herdr.\n\nDecisões: o layout sem o bloco Faz cai no pane de sempre; os cliques do painel voltam para a sessão pela mesma tabela de elementos, com o efeito de cada botão guardado pela key; a sessão e o mod conversam por arquivos na pasta do terminal.\n\nFora desta leva: os terminais de uma máquina remota, que ficaram sem resposta.\n\nExecução: sub-agents, uma onda por dependência.",
          "expandido": true,
          "alternar": {
            "key": "grill:resumo",
            "rotulo": "Recolher"
          }
        },
        "prompt": {
          "texto": "/macrex-skills:faz 2026-11-26 Painel da leva no herdr-app - entendimento do grill",
          "estadoTexto": "executado · leva em curso",
          "aberto": true,
          "alternar": {
            "key": "grill:prompt",
            "rotulo": "Recolher"
          },
          "copiar": {
            "key": "grill:copiar-prompt",
            "rotulo": "Copiar"
          },
          "executar": {
            "key": "grill:colar",
            "rotulo": "Executar de novo"
          }
        }
      }
    }
  },
  "grill-tela": {
    "v": 1,
    "aba": "grill",
    "cabecalho": {
      "sobre": "Grill",
      "titulo": "Levar o painel da leva ao herdr-app",
      "tempo": "17m00s",
      "fase": {
        "texto": "grill · em curso",
        "estado": "em-curso"
      }
    },
    "abas": [
      {
        "id": "resumo",
        "nome": "Resumo",
        "key": "aba:resumo"
      },
      {
        "id": "grill",
        "nome": "Grill",
        "key": "aba:grill"
      },
      {
        "id": "execucao",
        "nome": "Execução",
        "key": "aba:execucao"
      },
      {
        "id": "codigo",
        "nome": "Git",
        "key": "aba:codigo"
      },
      {
        "id": "uso",
        "nome": "Uso",
        "key": "aba:uso"
      }
    ],
    "barra": null,
    "repouso": false,
    "corpo": {
      "tipo": "grill",
      "historico": {
        "key": "grill:historico",
        "rotulo": "Histórico"
      },
      "grill": {
        "pedido": "Levar o painel da leva ao herdr-app",
        "estado": "em-curso",
        "estadoTexto": "em curso",
        "tempo": "17m00s",
        "respondidasTexto": "2 de 3 respondidas",
        "perguntas": [
          {
            "tema": "Canal",
            "pergunta": "O painel aparece no lugar do pane ou ao lado dele?",
            "estado": "respondida",
            "estadoTexto": "respondida",
            "resposta": "No lugar do pane, na coluna da direita"
          },
          {
            "tema": "Sem o bloco",
            "pergunta": "E quando o layout do herdr-app não tem o bloco Faz?",
            "estado": "respondida",
            "estadoTexto": "respondida",
            "resposta": "Cai no pane de sempre"
          },
          {
            "tema": "Cliques",
            "pergunta": "Como os cliques do painel voltam para a sessão?",
            "estado": "aguardando",
            "estadoTexto": "aguardando"
          }
        ],
        "tela": {
          "key": "tela:abrir",
          "rotulo": "Grill na tela"
        }
      }
    }
  },
  "grill-rodada": {
    "v": 1,
    "aba": "grill",
    "cabecalho": {
      "sobre": "Grill",
      "titulo": "Levar o painel da leva ao herdr-app",
      "tempo": "17m00s",
      "fase": {
        "texto": "grill · em curso",
        "estado": "em-curso"
      }
    },
    "abas": [
      {
        "id": "resumo",
        "nome": "Resumo",
        "key": "aba:resumo"
      },
      {
        "id": "grill",
        "nome": "Grill",
        "key": "aba:grill"
      },
      {
        "id": "execucao",
        "nome": "Execução",
        "key": "aba:execucao"
      },
      {
        "id": "codigo",
        "nome": "Git",
        "key": "aba:codigo"
      },
      {
        "id": "uso",
        "nome": "Uso",
        "key": "aba:uso"
      }
    ],
    "barra": {
      "tipo": "rodada",
      "texto": "rodada 2 · questão 1 de 3",
      "terminal": {
        "key": "rodada:terminal",
        "rotulo": "Seguir no terminal"
      },
      "proxima": {
        "key": "rodada:proxima",
        "rotulo": "Próxima"
      }
    },
    "repouso": false,
    "corpo": {
      "tipo": "grill",
      "historico": {
        "key": "grill:historico",
        "rotulo": "Histórico"
      },
      "grill": {
        "pedido": "Levar o painel da leva ao herdr-app",
        "estado": "em-curso",
        "estadoTexto": "em curso",
        "tempo": "17m00s",
        "respondidasTexto": "2 de 5 respondidas",
        "perguntas": [
          {
            "tema": "Canal",
            "pergunta": "O painel aparece no lugar do pane ou ao lado dele?",
            "estado": "respondida",
            "estadoTexto": "respondida",
            "resposta": "No lugar do pane, na coluna da direita"
          },
          {
            "tema": "Sem o bloco",
            "pergunta": "E quando o layout do herdr-app não tem o bloco Faz?",
            "estado": "respondida",
            "estadoTexto": "respondida",
            "resposta": "Cai no pane de sempre"
          },
          {
            "tema": "Cliques",
            "pergunta": "Como os cliques do painel voltam para a sessão?",
            "estado": "aguardando",
            "estadoTexto": "aguardando"
          },
          {
            "tema": "Máquina remota",
            "pergunta": "Terminais de uma máquina remota entram nesta leva?",
            "estado": "aguardando",
            "estadoTexto": "aguardando"
          },
          {
            "tema": "Modo",
            "pergunta": "Inline, sub-agents ou workflow?",
            "estado": "aguardando",
            "estadoTexto": "aguardando"
          }
        ],
        "rodada": {
          "n": 2,
          "questoes": [
            {
              "key": "rodada:ir:0",
              "rotulo": "Cliques",
              "n": 1,
              "atual": true,
              "estado": "alterada",
              "estadoTexto": "✎ alterada"
            },
            {
              "key": "rodada:ir:1",
              "rotulo": "Máquina remota",
              "n": 2,
              "atual": false,
              "estado": "a-ver",
              "estadoTexto": "★ a ver"
            },
            {
              "key": "rodada:ir:2",
              "rotulo": "Modo",
              "n": 3,
              "atual": false,
              "estado": "nao",
              "estadoTexto": "· Decida você"
            }
          ],
          "abrir": [
            {
              "key": "rodada:abrir:propria",
              "rotulo": "Outra resposta",
              "ligado": false
            },
            {
              "key": "rodada:abrir:nota",
              "rotulo": "Nota para o agente",
              "ligado": true
            },
            {
              "key": "rodada:abrir:texto",
              "rotulo": "Mensagem à parte",
              "ligado": false
            }
          ],
          "progresso": "questão 1 de 3",
          "tema": "Cliques",
          "pergunta": "Como os cliques do painel voltam para a sessão?",
          "contexto": "O mod do herdr-app não fala com a sessão: os dois dividem uma pasta por terminal.",
          "opcoes": [
            {
              "key": "rodada:opcao:0",
              "rotulo": "Pela key de cada botão",
              "descricao": "O mod grava a key na pedidos.json, e a sessão acha o efeito na árvore do pane.",
              "recomendada": true,
              "marcada": false
            },
            {
              "key": "rodada:opcao:1",
              "rotulo": "Por um servidor local",
              "descricao": "A sessão sobe uma porta e o mod chama por HTTP.",
              "recomendada": false,
              "marcada": true
            },
            {
              "key": "rodada:opcao:2",
              "rotulo": "Pelo terminal",
              "descricao": "O mod digita um comando no terminal da sessão.",
              "recomendada": false,
              "marcada": false
            }
          ],
          "propria": {
            "key": "rodada:propria",
            "valor": "",
            "placeholder": "ou escreva a sua resposta",
            "dono": "2:Q1:0",
            "aberto": false
          },
          "nota": {
            "key": "rodada:nota",
            "valor": "a porta já existe, a da grill-tela",
            "placeholder": "o porquê, uma ressalva, um detalhe",
            "dono": "2:Q1",
            "aberto": true
          },
          "nao": [
            {
              "key": "rodada:nao:delegado",
              "rotulo": "Decida você",
              "ligada": false
            },
            {
              "key": "rodada:nao:esclarecer",
              "rotulo": "Não entendi",
              "ligada": false
            },
            {
              "key": "rodada:nao:adiado",
              "rotulo": "Adiar",
              "ligada": false
            }
          ],
          "aParte": {
            "aberto": false,
            "campo": {
              "key": "rodada:texto",
              "valor": "",
              "placeholder": "uma dúvida ou um recado ao agente",
              "dono": "0"
            }
          }
        },
        "tela": {
          "key": "tela:abrir",
          "rotulo": "Grill na tela"
        }
      }
    }
  },
  "grill-rodada-ultima": {
    "v": 1,
    "aba": "grill",
    "cabecalho": {
      "sobre": "Grill",
      "titulo": "Levar o painel da leva ao herdr-app",
      "tempo": "17m00s",
      "fase": {
        "texto": "grill · em curso",
        "estado": "em-curso"
      }
    },
    "abas": [
      {
        "id": "resumo",
        "nome": "Resumo",
        "key": "aba:resumo"
      },
      {
        "id": "grill",
        "nome": "Grill",
        "key": "aba:grill"
      },
      {
        "id": "execucao",
        "nome": "Execução",
        "key": "aba:execucao"
      },
      {
        "id": "codigo",
        "nome": "Git",
        "key": "aba:codigo"
      },
      {
        "id": "uso",
        "nome": "Uso",
        "key": "aba:uso"
      }
    ],
    "barra": {
      "tipo": "rodada",
      "texto": "rodada 2 · questão 3 de 3",
      "terminal": {
        "key": "rodada:terminal",
        "rotulo": "Seguir no terminal"
      },
      "anterior": {
        "key": "rodada:anterior",
        "rotulo": "Anterior"
      },
      "revisar": {
        "key": "rodada:revisar",
        "rotulo": "Revisar antes de enviar"
      }
    },
    "repouso": false,
    "corpo": {
      "tipo": "grill",
      "historico": {
        "key": "grill:historico",
        "rotulo": "Histórico"
      },
      "grill": {
        "pedido": "Levar o painel da leva ao herdr-app",
        "estado": "em-curso",
        "estadoTexto": "em curso",
        "tempo": "17m00s",
        "respondidasTexto": "2 de 5 respondidas",
        "perguntas": [
          {
            "tema": "Canal",
            "pergunta": "O painel aparece no lugar do pane ou ao lado dele?",
            "estado": "respondida",
            "estadoTexto": "respondida",
            "resposta": "No lugar do pane, na coluna da direita"
          },
          {
            "tema": "Sem o bloco",
            "pergunta": "E quando o layout do herdr-app não tem o bloco Faz?",
            "estado": "respondida",
            "estadoTexto": "respondida",
            "resposta": "Cai no pane de sempre"
          },
          {
            "tema": "Cliques",
            "pergunta": "Como os cliques do painel voltam para a sessão?",
            "estado": "aguardando",
            "estadoTexto": "aguardando"
          },
          {
            "tema": "Máquina remota",
            "pergunta": "Terminais de uma máquina remota entram nesta leva?",
            "estado": "aguardando",
            "estadoTexto": "aguardando"
          },
          {
            "tema": "Modo",
            "pergunta": "Inline, sub-agents ou workflow?",
            "estado": "aguardando",
            "estadoTexto": "aguardando"
          }
        ],
        "rodada": {
          "n": 2,
          "questoes": [
            {
              "key": "rodada:ir:0",
              "rotulo": "Cliques",
              "n": 1,
              "atual": false,
              "estado": "alterada",
              "estadoTexto": "✎ alterada"
            },
            {
              "key": "rodada:ir:1",
              "rotulo": "Máquina remota",
              "n": 2,
              "atual": false,
              "estado": "mantida",
              "estadoTexto": "★ mantida"
            },
            {
              "key": "rodada:ir:2",
              "rotulo": "Modo",
              "n": 3,
              "atual": true,
              "estado": "nao",
              "estadoTexto": "· Decida você"
            }
          ],
          "abrir": [
            {
              "key": "rodada:abrir:propria",
              "rotulo": "Outra resposta",
              "ligado": false
            },
            {
              "key": "rodada:abrir:nota",
              "rotulo": "Nota para o agente",
              "ligado": false
            },
            {
              "key": "rodada:abrir:texto",
              "rotulo": "Mensagem à parte",
              "ligado": true
            }
          ],
          "progresso": "questão 3 de 3",
          "tema": "Modo",
          "pergunta": "Inline, sub-agents ou workflow?",
          "opcoes": [
            {
              "key": "rodada:opcao:0",
              "rotulo": "Sub-agents",
              "descricao": "Uma onda por dependência.",
              "recomendada": true,
              "marcada": false
            },
            {
              "key": "rodada:opcao:1",
              "rotulo": "Inline",
              "descricao": "Um ticket por vez, na sessão.",
              "recomendada": false,
              "marcada": false
            }
          ],
          "propria": {
            "key": "rodada:propria",
            "valor": "",
            "placeholder": "ou escreva a sua resposta",
            "dono": "2:Q3:0",
            "aberto": false
          },
          "nota": {
            "key": "rodada:nota",
            "valor": "",
            "placeholder": "o porquê, uma ressalva, um detalhe",
            "dono": "2:Q3",
            "aberto": false
          },
          "nao": [
            {
              "key": "rodada:nao:delegado",
              "rotulo": "Decida você",
              "ligada": true
            },
            {
              "key": "rodada:nao:esclarecer",
              "rotulo": "Não entendi",
              "ligada": false
            },
            {
              "key": "rodada:nao:adiado",
              "rotulo": "Adiar",
              "ligada": false
            }
          ],
          "aParte": {
            "aberto": true,
            "campo": {
              "key": "rodada:texto",
              "valor": "e os terminais remotos?",
              "placeholder": "uma dúvida ou um recado ao agente",
              "dono": "1"
            },
            "enviar": {
              "key": "rodada:enviar-texto",
              "rotulo": "Enviar mensagem"
            },
            "enviada": "mensagem guardada: vai ao agente com as respostas desta rodada"
          },
          "erro": "a grill-tela não respondeu"
        },
        "tela": {
          "key": "tela:abrir",
          "rotulo": "Grill na tela"
        }
      }
    }
  },
  "grill-rodada-revisao": {
    "v": 1,
    "aba": "grill",
    "cabecalho": {
      "sobre": "Grill",
      "titulo": "Levar o painel da leva ao herdr-app",
      "tempo": "17m00s",
      "fase": {
        "texto": "grill · em curso",
        "estado": "em-curso"
      }
    },
    "abas": [
      {
        "id": "resumo",
        "nome": "Resumo",
        "key": "aba:resumo"
      },
      {
        "id": "grill",
        "nome": "Grill",
        "key": "aba:grill"
      },
      {
        "id": "execucao",
        "nome": "Execução",
        "key": "aba:execucao"
      },
      {
        "id": "codigo",
        "nome": "Git",
        "key": "aba:codigo"
      },
      {
        "id": "uso",
        "nome": "Uso",
        "key": "aba:uso"
      }
    ],
    "barra": {
      "tipo": "rodada",
      "texto": "rodada 2 · revisão · 1 alterada por você",
      "terminal": {
        "key": "rodada:terminal",
        "rotulo": "Seguir no terminal"
      },
      "voltar": {
        "key": "rodada:voltar",
        "rotulo": "Voltar às perguntas"
      },
      "enviar": {
        "key": "rodada:enviar",
        "rotulo": "Enviar tudo ao agente"
      }
    },
    "repouso": false,
    "corpo": {
      "tipo": "grill",
      "historico": {
        "key": "grill:historico",
        "rotulo": "Histórico"
      },
      "grill": {
        "pedido": "Levar o painel da leva ao herdr-app",
        "estado": "em-curso",
        "estadoTexto": "em curso",
        "tempo": "17m00s",
        "respondidasTexto": "2 de 5 respondidas",
        "perguntas": [
          {
            "tema": "Canal",
            "pergunta": "O painel aparece no lugar do pane ou ao lado dele?",
            "estado": "respondida",
            "estadoTexto": "respondida",
            "resposta": "No lugar do pane, na coluna da direita"
          },
          {
            "tema": "Sem o bloco",
            "pergunta": "E quando o layout do herdr-app não tem o bloco Faz?",
            "estado": "respondida",
            "estadoTexto": "respondida",
            "resposta": "Cai no pane de sempre"
          },
          {
            "tema": "Cliques",
            "pergunta": "Como os cliques do painel voltam para a sessão?",
            "estado": "aguardando",
            "estadoTexto": "aguardando"
          },
          {
            "tema": "Máquina remota",
            "pergunta": "Terminais de uma máquina remota entram nesta leva?",
            "estado": "aguardando",
            "estadoTexto": "aguardando"
          },
          {
            "tema": "Modo",
            "pergunta": "Inline, sub-agents ou workflow?",
            "estado": "aguardando",
            "estadoTexto": "aguardando"
          }
        ],
        "rodada": {
          "n": 2,
          "questoes": [
            {
              "key": "rodada:ir:0",
              "rotulo": "Cliques",
              "n": 1,
              "atual": false,
              "estado": "alterada",
              "estadoTexto": "✎ alterada"
            },
            {
              "key": "rodada:ir:1",
              "rotulo": "Máquina remota",
              "n": 2,
              "atual": false,
              "estado": "mantida",
              "estadoTexto": "★ mantida"
            },
            {
              "key": "rodada:ir:2",
              "rotulo": "Modo",
              "n": 3,
              "atual": false,
              "estado": "nao",
              "estadoTexto": "· Decida você"
            }
          ],
          "revisao": {
            "texto": "3 respostas, 1 alterada por você. Clique numa para mudar: nada vai ao agente antes do Enviar.",
            "linhas": [
              {
                "key": "rodada:editar:0",
                "rotulo": "Cliques",
                "n": 1,
                "pergunta": "Como os cliques do painel voltam para a sessão?",
                "resposta": "Por um servidor local",
                "estado": "alterada",
                "estadoTexto": "✎ alterada"
              },
              {
                "key": "rodada:editar:1",
                "rotulo": "Máquina remota",
                "n": 2,
                "pergunta": "Terminais de uma máquina remota entram nesta leva?",
                "resposta": "Não",
                "estado": "mantida",
                "estadoTexto": "★ mantida"
              },
              {
                "key": "rodada:editar:2",
                "rotulo": "Modo",
                "n": 3,
                "pergunta": "Inline, sub-agents ou workflow?",
                "resposta": "Decida você",
                "estado": "nao",
                "estadoTexto": "· Decida você"
              }
            ]
          },
          "abrir": [
            {
              "key": "rodada:abrir:propria",
              "rotulo": "Outra resposta",
              "ligado": false
            },
            {
              "key": "rodada:abrir:nota",
              "rotulo": "Nota para o agente",
              "ligado": false
            },
            {
              "key": "rodada:abrir:texto",
              "rotulo": "Mensagem à parte",
              "ligado": false
            }
          ],
          "progresso": "questão 3 de 3",
          "tema": "Modo",
          "pergunta": "Inline, sub-agents ou workflow?",
          "opcoes": [
            {
              "key": "rodada:opcao:0",
              "rotulo": "Sub-agents",
              "descricao": "Uma onda por dependência.",
              "recomendada": true,
              "marcada": false
            },
            {
              "key": "rodada:opcao:1",
              "rotulo": "Inline",
              "descricao": "Um ticket por vez, na sessão.",
              "recomendada": false,
              "marcada": false
            }
          ],
          "propria": {
            "key": "rodada:propria",
            "valor": "",
            "placeholder": "ou escreva a sua resposta",
            "dono": "2:Q3:0",
            "aberto": false
          },
          "nota": {
            "key": "rodada:nota",
            "valor": "",
            "placeholder": "o porquê, uma ressalva, um detalhe",
            "dono": "2:Q3",
            "aberto": false
          },
          "nao": [
            {
              "key": "rodada:nao:delegado",
              "rotulo": "Decida você",
              "ligada": true
            },
            {
              "key": "rodada:nao:esclarecer",
              "rotulo": "Não entendi",
              "ligada": false
            },
            {
              "key": "rodada:nao:adiado",
              "rotulo": "Adiar",
              "ligada": false
            }
          ],
          "aParte": {
            "aberto": false,
            "campo": {
              "key": "rodada:texto",
              "valor": "",
              "placeholder": "uma dúvida ou um recado ao agente",
              "dono": "0"
            }
          }
        },
        "tela": {
          "key": "tela:abrir",
          "rotulo": "Grill na tela"
        }
      }
    }
  },
  "grill-final": {
    "v": 1,
    "aba": "grill",
    "cabecalho": {
      "sobre": "Grill",
      "titulo": "Levar o painel da leva ao herdr-app",
      "tempo": "17m00s",
      "fase": {
        "texto": "grill · em curso",
        "estado": "em-curso"
      }
    },
    "abas": [
      {
        "id": "resumo",
        "nome": "Resumo",
        "key": "aba:resumo"
      },
      {
        "id": "grill",
        "nome": "Grill",
        "key": "aba:grill"
      },
      {
        "id": "execucao",
        "nome": "Execução",
        "key": "aba:execucao"
      },
      {
        "id": "codigo",
        "nome": "Git",
        "key": "aba:codigo"
      },
      {
        "id": "uso",
        "nome": "Uso",
        "key": "aba:uso"
      }
    ],
    "barra": {
      "tipo": "final",
      "texto": "tela final · 5 decisões · 3 como ADR",
      "confirmar": {
        "key": "final:confirmar",
        "rotulo": "Confirmo o entendimento"
      },
      "ajustar": {
        "key": "final:ajustar",
        "rotulo": "Ajustar"
      }
    },
    "repouso": false,
    "corpo": {
      "tipo": "grill",
      "historico": {
        "key": "grill:historico",
        "rotulo": "Histórico"
      },
      "grill": {
        "pedido": "Levar o painel da leva ao herdr-app",
        "estado": "em-curso",
        "estadoTexto": "em curso",
        "tempo": "17m00s",
        "respondidasTexto": "5 de 5 respondidas",
        "perguntas": [
          {
            "tema": "Canal",
            "pergunta": "O painel aparece no lugar do pane ou ao lado dele?",
            "estado": "respondida",
            "estadoTexto": "respondida",
            "resposta": "No lugar do pane, na coluna da direita"
          },
          {
            "tema": "Sem o bloco",
            "pergunta": "E quando o layout do herdr-app não tem o bloco Faz?",
            "estado": "respondida",
            "estadoTexto": "respondida",
            "resposta": "Cai no pane de sempre"
          },
          {
            "tema": "Cliques",
            "pergunta": "Como os cliques do painel voltam para a sessão?",
            "estado": "respondida",
            "estadoTexto": "respondida",
            "resposta": "Pela mesma tabela de elementos, com o efeito de cada botão guardado pela key"
          },
          {
            "tema": "Máquina remota",
            "pergunta": "Terminais de uma máquina remota entram nesta leva?",
            "estado": "sem-resposta",
            "estadoTexto": "sem resposta",
            "resposta": "sem resposta"
          },
          {
            "tema": "Modo",
            "pergunta": "Inline, sub-agents ou workflow?",
            "estado": "respondida",
            "estadoTexto": "respondida",
            "resposta": "Sub-agents, uma onda por dependência"
          }
        ],
        "final": {
          "texto": "5 decisões. Confirme o entendimento, ou diga o que mudar: o agente reabre uma rodada só com isso.",
          "linhas": [
            {
              "n": 1,
              "decisao": "Canal",
              "escolha": "No lugar do pane, na coluna da direita",
              "origem": "recomendada aceita",
              "motivo": "O herdr-app já tem a coluna, com Files e Changes.",
              "alternativas": [
                "Ao lado do pane"
              ],
              "adr": {
                "key": "final:adr:0",
                "rotulo": "Registrar como ADR",
                "ligado": true
              }
            },
            {
              "n": 2,
              "decisao": "Sem o bloco",
              "escolha": "Cai no pane de sempre",
              "origem": "recomendada aceita",
              "motivo": "O layout é do usuário, e outro instalador pode tirar o bloco.",
              "alternativas": [
                "Recusar o comando",
                "Instalar o bloco sozinho"
              ],
              "adr": {
                "key": "final:adr:1",
                "rotulo": "Registrar como ADR",
                "ligado": false
              }
            },
            {
              "n": 3,
              "decisao": "Cliques",
              "escolha": "Pela key de cada botão, na pedidos.json",
              "origem": "ditada por você",
              "motivo": "A sessão acha o efeito na árvore do pane.",
              "alternativas": [
                "Por um servidor local"
              ],
              "adr": {
                "key": "final:adr:2",
                "rotulo": "Registrar como ADR",
                "ligado": true
              }
            },
            {
              "n": 4,
              "decisao": "Máquina remota",
              "escolha": "Fica fora desta leva",
              "origem": "delegada ao agente",
              "adr": {
                "key": "final:adr:3",
                "rotulo": "Registrar como ADR",
                "ligado": true
              }
            },
            {
              "n": 5,
              "decisao": "Modo",
              "escolha": "Sub-agents, uma onda por dependência",
              "origem": "recomendada aceita",
              "adr": {
                "key": "final:adr:4",
                "rotulo": "Registrar como ADR",
                "ligado": false
              }
            }
          ]
        },
        "tela": {
          "key": "tela:abrir",
          "rotulo": "Grill na tela"
        }
      }
    }
  },
  "grill-final-ajuste": {
    "v": 1,
    "aba": "grill",
    "cabecalho": {
      "sobre": "Grill",
      "titulo": "Levar o painel da leva ao herdr-app",
      "tempo": "17m00s",
      "fase": {
        "texto": "grill · em curso",
        "estado": "em-curso"
      }
    },
    "abas": [
      {
        "id": "resumo",
        "nome": "Resumo",
        "key": "aba:resumo"
      },
      {
        "id": "grill",
        "nome": "Grill",
        "key": "aba:grill"
      },
      {
        "id": "execucao",
        "nome": "Execução",
        "key": "aba:execucao"
      },
      {
        "id": "codigo",
        "nome": "Git",
        "key": "aba:codigo"
      },
      {
        "id": "uso",
        "nome": "Uso",
        "key": "aba:uso"
      }
    ],
    "barra": {
      "tipo": "final",
      "texto": "tela final · 5 decisões · 3 como ADR",
      "ajuste": {
        "key": "final:ajuste",
        "valor": "A máquina remota entra, sim: é o meu caso de todo dia.",
        "placeholder": "o que precisa mudar?",
        "dono": "9:0"
      },
      "enviar": {
        "key": "final:enviar-ajuste",
        "rotulo": "Enviar ajuste"
      },
      "cancelar": {
        "key": "final:cancelar",
        "rotulo": "Cancelar"
      },
      "erro": "a grill-tela não respondeu"
    },
    "repouso": false,
    "corpo": {
      "tipo": "grill",
      "historico": {
        "key": "grill:historico",
        "rotulo": "Histórico"
      },
      "grill": {
        "pedido": "Levar o painel da leva ao herdr-app",
        "estado": "em-curso",
        "estadoTexto": "em curso",
        "tempo": "17m00s",
        "respondidasTexto": "5 de 5 respondidas",
        "perguntas": [
          {
            "tema": "Canal",
            "pergunta": "O painel aparece no lugar do pane ou ao lado dele?",
            "estado": "respondida",
            "estadoTexto": "respondida",
            "resposta": "No lugar do pane, na coluna da direita"
          },
          {
            "tema": "Sem o bloco",
            "pergunta": "E quando o layout do herdr-app não tem o bloco Faz?",
            "estado": "respondida",
            "estadoTexto": "respondida",
            "resposta": "Cai no pane de sempre"
          },
          {
            "tema": "Cliques",
            "pergunta": "Como os cliques do painel voltam para a sessão?",
            "estado": "respondida",
            "estadoTexto": "respondida",
            "resposta": "Pela mesma tabela de elementos, com o efeito de cada botão guardado pela key"
          },
          {
            "tema": "Máquina remota",
            "pergunta": "Terminais de uma máquina remota entram nesta leva?",
            "estado": "sem-resposta",
            "estadoTexto": "sem resposta",
            "resposta": "sem resposta"
          },
          {
            "tema": "Modo",
            "pergunta": "Inline, sub-agents ou workflow?",
            "estado": "respondida",
            "estadoTexto": "respondida",
            "resposta": "Sub-agents, uma onda por dependência"
          }
        ],
        "final": {
          "texto": "5 decisões. Confirme o entendimento, ou diga o que mudar: o agente reabre uma rodada só com isso.",
          "linhas": [
            {
              "n": 1,
              "decisao": "Canal",
              "escolha": "No lugar do pane, na coluna da direita",
              "origem": "recomendada aceita",
              "motivo": "O herdr-app já tem a coluna, com Files e Changes.",
              "alternativas": [
                "Ao lado do pane"
              ],
              "adr": {
                "key": "final:adr:0",
                "rotulo": "Registrar como ADR",
                "ligado": true
              }
            },
            {
              "n": 2,
              "decisao": "Sem o bloco",
              "escolha": "Cai no pane de sempre",
              "origem": "recomendada aceita",
              "motivo": "O layout é do usuário, e outro instalador pode tirar o bloco.",
              "alternativas": [
                "Recusar o comando",
                "Instalar o bloco sozinho"
              ],
              "adr": {
                "key": "final:adr:1",
                "rotulo": "Registrar como ADR",
                "ligado": false
              }
            },
            {
              "n": 3,
              "decisao": "Cliques",
              "escolha": "Pela key de cada botão, na pedidos.json",
              "origem": "ditada por você",
              "motivo": "A sessão acha o efeito na árvore do pane.",
              "alternativas": [
                "Por um servidor local"
              ],
              "adr": {
                "key": "final:adr:2",
                "rotulo": "Registrar como ADR",
                "ligado": true
              }
            },
            {
              "n": 4,
              "decisao": "Máquina remota",
              "escolha": "Fica fora desta leva",
              "origem": "delegada ao agente",
              "adr": {
                "key": "final:adr:3",
                "rotulo": "Registrar como ADR",
                "ligado": true
              }
            },
            {
              "n": 5,
              "decisao": "Modo",
              "escolha": "Sub-agents, uma onda por dependência",
              "origem": "recomendada aceita",
              "adr": {
                "key": "final:adr:4",
                "rotulo": "Registrar como ADR",
                "ligado": false
              }
            }
          ]
        },
        "tela": {
          "key": "tela:abrir",
          "rotulo": "Grill na tela"
        }
      }
    }
  },
  "execucao": {
    "v": 1,
    "aba": "execucao",
    "cabecalho": {
      "sobre": "Leva · sub-agents · leva/painel-herdr-app",
      "titulo": "2026-11-26 Painel da leva no herdr-app - entendimento do grill",
      "tempo": "14m00s",
      "fase": {
        "texto": "implement · em curso",
        "estado": "em-curso"
      }
    },
    "abas": [
      {
        "id": "resumo",
        "nome": "Resumo",
        "key": "aba:resumo"
      },
      {
        "id": "grill",
        "nome": "Grill",
        "key": "aba:grill"
      },
      {
        "id": "execucao",
        "nome": "Execução",
        "key": "aba:execucao",
        "selo": "3/5"
      },
      {
        "id": "codigo",
        "nome": "Git",
        "key": "aba:codigo",
        "selo": "6"
      },
      {
        "id": "uso",
        "nome": "Uso",
        "key": "aba:uso"
      }
    ],
    "barra": {
      "tipo": "alerta",
      "texto": "Explore · API do herdr-app sem saída há 11 min",
      "vermelho": false,
      "mais": 0,
      "parar": {
        "key": "agente:parar:a5",
        "rotulo": "Parar"
      }
    },
    "repouso": false,
    "corpo": {
      "tipo": "execucao",
      "verdes": "3 de 5 tickets verdes",
      "previsao": {
        "texto": "56% do previsto · 14m00s de ≈25m",
        "fracao": 0.56,
        "acima": false
      },
      "ondas": [
        {
          "nome": "Onda 1",
          "tickets": [
            {
              "id": "T1",
              "titulo": "Espelho da árvore em JSON",
              "key": "ticket:T1",
              "aberto": false,
              "estado": "verde",
              "estadoTexto": "verde",
              "testes": "14/14 testes",
              "tempo": "3m12s",
              "previsto": "≈4m",
              "contra": {
                "texto": "3m12s de ≈4m · 80%",
                "fracao": 0.8,
                "acima": false
              },
              "custo": "US$ 0,38",
              "tokens": "412,0k tokens",
              "agente": {
                "nome": "T1 · espelho da árvore",
                "modelo": "sonnet-5-5",
                "estado": "concluido",
                "estadoTexto": "concluído",
                "tempo": "3m12s"
              }
            },
            {
              "id": "T2",
              "titulo": "Cliques devolvidos pela key",
              "key": "ticket:T2",
              "aberto": true,
              "estado": "verde",
              "estadoTexto": "verde",
              "testes": "9/9 testes",
              "reparos": "1 reparo",
              "tempo": "6m06s",
              "previsto": "≈5m",
              "contra": {
                "texto": "6m06s de ≈5m · 122%",
                "fracao": 1,
                "acima": true
              },
              "custo": "US$ 0,71",
              "tokens": "1,3M tokens",
              "agente": {
                "nome": "T2 · cliques pela key",
                "modelo": "sonnet-5-5",
                "estado": "concluido",
                "estadoTexto": "concluído",
                "tempo": "6m05s"
              },
              "notas": "Os cliques voltam pela key de cada Button e Input. O reparo: a key do campo do filtro não entrava na tabela."
            },
            {
              "id": "T3",
              "titulo": "layout.select e layout.show",
              "key": "ticket:T3",
              "aberto": false,
              "estado": "verde",
              "estadoTexto": "verde",
              "testes": "6/6 testes",
              "tempo": "2m30s",
              "previsto": "≈3m",
              "contra": {
                "texto": "2m30s de ≈3m · 83%",
                "fracao": 0.8333333333333334,
                "acima": false
              },
              "custo": "US$ 0,29",
              "tokens": "298,6k tokens",
              "agente": {
                "nome": "T3 · layout.select",
                "modelo": "sonnet-5-5",
                "estado": "concluido",
                "estadoTexto": "concluído",
                "tempo": "2m31s"
              }
            }
          ],
          "conciliacao": {
            "titulo": "Conciliação 1",
            "estado": "verde",
            "estadoTexto": "verde",
            "detalhe": "3/3",
            "tempo": "48s",
            "tokens": "84,3k tokens"
          }
        },
        {
          "nome": "Onda 2",
          "tickets": [
            {
              "id": "T4",
              "titulo": "Queda para o pane sem o bloco",
              "key": "ticket:T4",
              "aberto": false,
              "estado": "em-curso",
              "estadoTexto": "em curso",
              "tempo": "2m48s",
              "previsto": "≈4m",
              "contra": {
                "texto": "2m48s de ≈4m · 70%",
                "fracao": 0.7,
                "acima": false
              },
              "agente": {
                "nome": "T4 · queda para o pane",
                "modelo": "sonnet-5-5",
                "estado": "rodando",
                "estadoTexto": "rodando",
                "tempo": "2m48s",
                "parar": {
                  "key": "agente:parar:a4",
                  "rotulo": "Parar"
                }
              }
            }
          ]
        },
        {
          "nome": "Onda 3",
          "tickets": [
            {
              "id": "T5",
              "titulo": "Teste e2e contra o golden",
              "key": "ticket:T5",
              "aberto": false,
              "estado": "pendente",
              "estadoTexto": "pendente",
              "previsto": "≈6m"
            }
          ]
        }
      ],
      "fora": [
        {
          "nome": "Explore · API do herdr-app",
          "modelo": "haiku-5-5",
          "estado": "rodando",
          "estadoTexto": "rodando",
          "tempo": "12m00s",
          "semSaida": "sem saída há 11 min"
        }
      ],
      "fases": []
    }
  },
  "execucao-fases": {
    "v": 1,
    "aba": "execucao",
    "cabecalho": {
      "sobre": "Leva · sub-agents · leva/painel-herdr-app",
      "titulo": "2026-11-26 Painel da leva no herdr-app - entendimento do grill",
      "tempo": "14m00s",
      "fase": {
        "texto": "qualidade · em curso",
        "estado": "em-curso"
      }
    },
    "abas": [
      {
        "id": "resumo",
        "nome": "Resumo",
        "key": "aba:resumo"
      },
      {
        "id": "grill",
        "nome": "Grill",
        "key": "aba:grill"
      },
      {
        "id": "execucao",
        "nome": "Execução",
        "key": "aba:execucao",
        "selo": "5/5"
      },
      {
        "id": "codigo",
        "nome": "Git",
        "key": "aba:codigo",
        "selo": "6"
      },
      {
        "id": "uso",
        "nome": "Uso",
        "key": "aba:uso"
      }
    ],
    "barra": null,
    "repouso": false,
    "corpo": {
      "tipo": "execucao",
      "verdes": "5 de 5 tickets verdes",
      "previsao": {
        "texto": "56% do previsto · 14m00s de ≈25m",
        "fracao": 0.56,
        "acima": false
      },
      "ondas": [
        {
          "nome": "Onda 1",
          "tickets": [
            {
              "id": "T1",
              "titulo": "Espelho da árvore em JSON",
              "key": "ticket:T1",
              "aberto": false,
              "estado": "verde",
              "estadoTexto": "verde",
              "testes": "14/14 testes",
              "tempo": "3m12s",
              "previsto": "≈4m",
              "contra": {
                "texto": "3m12s de ≈4m · 80%",
                "fracao": 0.8,
                "acima": false
              },
              "custo": "US$ 0,38",
              "tokens": "412,0k tokens",
              "agente": {
                "nome": "T1 · espelho da árvore",
                "modelo": "sonnet-5-5",
                "estado": "concluido",
                "estadoTexto": "concluído",
                "tempo": "3m12s"
              }
            },
            {
              "id": "T2",
              "titulo": "Cliques devolvidos pela key",
              "key": "ticket:T2",
              "aberto": false,
              "estado": "verde",
              "estadoTexto": "verde",
              "testes": "9/9 testes",
              "reparos": "1 reparo",
              "tempo": "6m06s",
              "previsto": "≈5m",
              "contra": {
                "texto": "6m06s de ≈5m · 122%",
                "fracao": 1,
                "acima": true
              },
              "custo": "US$ 0,71",
              "tokens": "1,3M tokens",
              "agente": {
                "nome": "T2 · cliques pela key",
                "modelo": "sonnet-5-5",
                "estado": "concluido",
                "estadoTexto": "concluído",
                "tempo": "6m05s"
              }
            },
            {
              "id": "T3",
              "titulo": "layout.select e layout.show",
              "key": "ticket:T3",
              "aberto": false,
              "estado": "verde",
              "estadoTexto": "verde",
              "testes": "6/6 testes",
              "tempo": "2m30s",
              "previsto": "≈3m",
              "contra": {
                "texto": "2m30s de ≈3m · 83%",
                "fracao": 0.8333333333333334,
                "acima": false
              },
              "custo": "US$ 0,29",
              "tokens": "298,6k tokens",
              "agente": {
                "nome": "T3 · layout.select",
                "modelo": "sonnet-5-5",
                "estado": "concluido",
                "estadoTexto": "concluído",
                "tempo": "2m31s"
              }
            }
          ],
          "conciliacao": {
            "titulo": "Conciliação 1",
            "estado": "verde",
            "estadoTexto": "verde",
            "detalhe": "3/3",
            "tempo": "48s",
            "tokens": "84,3k tokens"
          }
        },
        {
          "nome": "Onda 2",
          "tickets": [
            {
              "id": "T4",
              "titulo": "Queda para o pane sem o bloco",
              "key": "ticket:T4",
              "aberto": false,
              "estado": "verde",
              "estadoTexto": "verde",
              "tempo": "2m18s",
              "previsto": "≈4m",
              "contra": {
                "texto": "2m18s de ≈4m · 57%",
                "fracao": 0.575,
                "acima": false
              },
              "agente": {
                "nome": "T4 · queda para o pane",
                "modelo": "sonnet-5-5",
                "estado": "concluido",
                "estadoTexto": "concluído",
                "tempo": "2m00s"
              }
            }
          ]
        },
        {
          "nome": "Onda 3",
          "tickets": [
            {
              "id": "T5",
              "titulo": "Teste e2e contra o golden",
              "key": "ticket:T5",
              "aberto": false,
              "estado": "verde",
              "estadoTexto": "verde",
              "tempo": "1m30s",
              "previsto": "≈6m",
              "contra": {
                "texto": "1m30s de ≈6m · 25%",
                "fracao": 0.25,
                "acima": false
              }
            }
          ]
        }
      ],
      "fora": [
        {
          "nome": "Explore · API do herdr-app",
          "modelo": "haiku-5-5",
          "estado": "concluido",
          "estadoTexto": "concluído",
          "tempo": "2m00s"
        }
      ],
      "fases": [
        {
          "fase": "revisao",
          "nome": "Revisão",
          "custo": "US$ 0,35",
          "tokens": "460,5k tokens",
          "itens": [
            {
              "titulo": "Standards",
              "estado": "verde",
              "estadoTexto": "verde",
              "detalhe": "2 achados",
              "tempo": "1m00s"
            },
            {
              "titulo": "Spec",
              "estado": "verde",
              "estadoTexto": "verde",
              "detalhe": "sem achados",
              "tempo": "1m30s"
            }
          ]
        },
        {
          "fase": "correcoes",
          "nome": "Correções",
          "tokens": "96,0k tokens",
          "itens": [
            {
              "titulo": "Ajustes",
              "estado": "vermelho",
              "estadoTexto": "vermelho",
              "detalhe": "1 de 2",
              "tempo": "1m00s",
              "tokens": "96,0k tokens"
            }
          ]
        },
        {
          "fase": "qualidade",
          "nome": "Qualidade",
          "tokens": "940 tokens",
          "itens": [
            {
              "titulo": "Testes",
              "estado": "verde",
              "estadoTexto": "verde",
              "detalhe": "135/135",
              "tempo": "1m00s",
              "tokens": "940 tokens"
            },
            {
              "titulo": "Build",
              "estado": "em-curso",
              "estadoTexto": "em curso",
              "tempo": "1m00s"
            },
            {
              "titulo": "Validação do repositório",
              "estado": "aguardando",
              "estadoTexto": "aguardando",
              "tempo": "30s"
            }
          ]
        }
      ]
    }
  },
  "codigo": {
    "v": 1,
    "aba": "codigo",
    "cabecalho": {
      "sobre": "Leva · sub-agents · leva/painel-herdr-app",
      "titulo": "2026-11-26 Painel da leva no herdr-app - entendimento do grill",
      "tempo": "14m00s",
      "fase": {
        "texto": "implement · em curso",
        "estado": "em-curso"
      }
    },
    "abas": [
      {
        "id": "resumo",
        "nome": "Resumo",
        "key": "aba:resumo"
      },
      {
        "id": "grill",
        "nome": "Grill",
        "key": "aba:grill"
      },
      {
        "id": "execucao",
        "nome": "Execução",
        "key": "aba:execucao",
        "selo": "3/5"
      },
      {
        "id": "codigo",
        "nome": "Git",
        "key": "aba:codigo",
        "selo": "6"
      },
      {
        "id": "uso",
        "nome": "Uso",
        "key": "aba:uso"
      }
    ],
    "barra": {
      "tipo": "diff",
      "caminho": "hooks/painel/features/nucleo.ts",
      "nome": "nucleo.ts",
      "mais": 3,
      "menos": 1,
      "copiar": {
        "key": "diff:copiar:hooks/painel/features/nucleo.ts",
        "rotulo": "Copiar diff"
      },
      "descartar": {
        "key": "diff:descartar:hooks/painel/features/nucleo.ts",
        "rotulo": "Descartar"
      }
    },
    "repouso": false,
    "corpo": {
      "tipo": "codigo",
      "repositorio": "skills-publico",
      "semGit": false,
      "alteradosTexto": "6 alterados de 214 arquivos",
      "mais": 184,
      "menos": 34,
      "filtro": {
        "key": "arvore:filtro",
        "valor": "",
        "placeholder": "filtrar pelo caminho"
      },
      "soAlterados": {
        "key": "arvore:alterados",
        "rotulo": "Só alterados",
        "ligado": true
      },
      "linhas": [
        {
          "caminho": ".claude-plugin/",
          "nome": ".claude-plugin/",
          "nivel": 0,
          "pasta": true,
          "key": "no:.claude-plugin/",
          "aberta": true
        },
        {
          "caminho": ".claude-plugin/plugin.json",
          "nome": "plugin.json",
          "nivel": 1,
          "pasta": false,
          "key": "no:.claude-plugin/plugin.json",
          "marca": "M",
          "mais": 1,
          "menos": 1,
          "aberto": false
        },
        {
          "caminho": "hooks/",
          "nome": "hooks/",
          "nivel": 0,
          "pasta": true,
          "key": "no:hooks/",
          "aberta": true
        },
        {
          "caminho": "hooks/painel/",
          "nome": "painel/",
          "nivel": 1,
          "pasta": true,
          "key": "no:hooks/painel/",
          "aberta": true
        },
        {
          "caminho": "hooks/painel/desenho/",
          "nome": "desenho/",
          "nivel": 2,
          "pasta": true,
          "key": "no:hooks/painel/desenho/",
          "aberta": true
        },
        {
          "caminho": "hooks/painel/desenho/espelho.ts",
          "nome": "espelho.ts",
          "nivel": 3,
          "pasta": false,
          "key": "no:hooks/painel/desenho/espelho.ts",
          "marca": "N",
          "mais": 86,
          "menos": 0,
          "aberto": false
        },
        {
          "caminho": "hooks/painel/features/",
          "nome": "features/",
          "nivel": 2,
          "pasta": true,
          "key": "no:hooks/painel/features/",
          "aberta": true
        },
        {
          "caminho": "hooks/painel/features/fora-do-pane.ts",
          "nome": "fora-do-pane.ts",
          "nivel": 3,
          "pasta": false,
          "key": "no:hooks/painel/features/fora-do-pane.ts",
          "marca": "M",
          "mais": 41,
          "menos": 12,
          "aberto": false
        },
        {
          "caminho": "hooks/painel/features/nucleo.ts",
          "nome": "nucleo.ts",
          "nivel": 3,
          "pasta": false,
          "key": "no:hooks/painel/features/nucleo.ts",
          "marca": "M",
          "mais": 3,
          "menos": 1,
          "aberto": true,
          "diff": [
            "@@ -112,5 +112,7 @@ registrarNucleo(on, ctx)\n   const desenhar = () => {\n-    $.ui.render(pane, desenharPane(estado))\n+    const arvore = desenharPane(estado)\n+    $.ui.render(pane, arvore)\n+    if (noHerdr) espelhar(arvore)\n   }"
          ]
        },
        {
          "caminho": "hooks/painel/estado.ts",
          "nome": "estado.ts",
          "nivel": 2,
          "pasta": false,
          "key": "no:hooks/painel/estado.ts",
          "marca": "M",
          "mais": 9,
          "menos": 2,
          "aberto": false
        },
        {
          "caminho": "hooks/painel.test.ts",
          "nome": "painel.test.ts",
          "nivel": 1,
          "pasta": false,
          "key": "no:hooks/painel.test.ts",
          "marca": "M",
          "mais": 44,
          "menos": 18,
          "aberto": false
        }
      ],
      "travada": "a leva em curso comita sozinha no fechamento: escolher, commitar e trocar de branch voltam quando ela fechar"
    }
  },
  "codigo-diff-cortado": {
    "v": 1,
    "aba": "codigo",
    "cabecalho": {
      "sobre": "Leva · sub-agents · leva/painel-herdr-app",
      "titulo": "2026-11-26 Painel da leva no herdr-app - entendimento do grill",
      "tempo": "14m00s",
      "fase": {
        "texto": "implement · em curso",
        "estado": "em-curso"
      }
    },
    "abas": [
      {
        "id": "resumo",
        "nome": "Resumo",
        "key": "aba:resumo"
      },
      {
        "id": "grill",
        "nome": "Grill",
        "key": "aba:grill"
      },
      {
        "id": "execucao",
        "nome": "Execução",
        "key": "aba:execucao",
        "selo": "3/5"
      },
      {
        "id": "codigo",
        "nome": "Git",
        "key": "aba:codigo",
        "selo": "6"
      },
      {
        "id": "uso",
        "nome": "Uso",
        "key": "aba:uso"
      }
    ],
    "barra": {
      "tipo": "diff",
      "caminho": "hooks/painel.test.ts",
      "nome": "painel.test.ts",
      "mais": 1240,
      "menos": 0,
      "copiar": {
        "key": "diff:copiar:hooks/painel.test.ts",
        "rotulo": "Copiar diff"
      },
      "descartar": {
        "key": "diff:descartar:hooks/painel.test.ts",
        "rotulo": "Descartar"
      }
    },
    "repouso": false,
    "corpo": {
      "tipo": "codigo",
      "repositorio": "skills-publico",
      "semGit": false,
      "alteradosTexto": "6 alterados de 214 arquivos",
      "mais": 1380,
      "menos": 16,
      "filtro": {
        "key": "arvore:filtro",
        "valor": "",
        "placeholder": "filtrar pelo caminho"
      },
      "soAlterados": {
        "key": "arvore:alterados",
        "rotulo": "Só alterados",
        "ligado": true
      },
      "linhas": [
        {
          "caminho": ".claude-plugin/",
          "nome": ".claude-plugin/",
          "nivel": 0,
          "pasta": true,
          "key": "no:.claude-plugin/",
          "aberta": true
        },
        {
          "caminho": ".claude-plugin/plugin.json",
          "nome": "plugin.json",
          "nivel": 1,
          "pasta": false,
          "key": "no:.claude-plugin/plugin.json",
          "marca": "M",
          "mais": 1,
          "menos": 1,
          "aberto": false
        },
        {
          "caminho": "hooks/",
          "nome": "hooks/",
          "nivel": 0,
          "pasta": true,
          "key": "no:hooks/",
          "aberta": true
        },
        {
          "caminho": "hooks/painel/",
          "nome": "painel/",
          "nivel": 1,
          "pasta": true,
          "key": "no:hooks/painel/",
          "aberta": true
        },
        {
          "caminho": "hooks/painel/desenho/",
          "nome": "desenho/",
          "nivel": 2,
          "pasta": true,
          "key": "no:hooks/painel/desenho/",
          "aberta": true
        },
        {
          "caminho": "hooks/painel/desenho/espelho.ts",
          "nome": "espelho.ts",
          "nivel": 3,
          "pasta": false,
          "key": "no:hooks/painel/desenho/espelho.ts",
          "marca": "N",
          "mais": 86,
          "menos": 0,
          "aberto": false
        },
        {
          "caminho": "hooks/painel/features/",
          "nome": "features/",
          "nivel": 2,
          "pasta": true,
          "key": "no:hooks/painel/features/",
          "aberta": true
        },
        {
          "caminho": "hooks/painel/features/fora-do-pane.ts",
          "nome": "fora-do-pane.ts",
          "nivel": 3,
          "pasta": false,
          "key": "no:hooks/painel/features/fora-do-pane.ts",
          "marca": "M",
          "mais": 41,
          "menos": 12,
          "aberto": false
        },
        {
          "caminho": "hooks/painel/features/nucleo.ts",
          "nome": "nucleo.ts",
          "nivel": 3,
          "pasta": false,
          "key": "no:hooks/painel/features/nucleo.ts",
          "marca": "M",
          "mais": 3,
          "menos": 1,
          "aberto": false
        },
        {
          "caminho": "hooks/painel/estado.ts",
          "nome": "estado.ts",
          "nivel": 2,
          "pasta": false,
          "key": "no:hooks/painel/estado.ts",
          "marca": "M",
          "mais": 9,
          "menos": 2,
          "aberto": false
        },
        {
          "caminho": "hooks/painel.test.ts",
          "nome": "painel.test.ts",
          "nivel": 1,
          "pasta": false,
          "key": "no:hooks/painel.test.ts",
          "marca": "M",
          "mais": 1240,
          "menos": 0,
          "aberto": true,
          "diff": [
            "@@ -40,0 +41,229 @@\n+    expect(quadros[0]).toBe(golden[0])\n+    expect(quadros[1]).toBe(golden[1])\n+    expect(quadros[2]).toBe(golden[2])\n+    expect(quadros[3]).toBe(golden[3])\n+    expect(quadros[4]).toBe(golden[4])\n+    expect(quadros[5]).toBe(golden[5])\n+    expect(quadros[6]).toBe(golden[6])\n+    expect(quadros[7]).toBe(golden[7])\n+    expect(quadros[8]).toBe(golden[8])\n+    expect(quadros[9]).toBe(golden[9])\n+    expect(quadros[10]).toBe(golden[10])\n+    expect(quadros[11]).toBe(golden[11])\n+    expect(quadros[12]).toBe(golden[12])\n+    expect(quadros[13]).toBe(golden[13])\n+    expect(quadros[14]).toBe(golden[14])\n+    expect(quadros[15]).toBe(golden[15])\n+    expect(quadros[16]).toBe(golden[16])\n+    expect(quadros[17]).toBe(golden[17])\n+    expect(quadros[18]).toBe(golden[18])\n+    expect(quadros[19]).toBe(golden[19])\n+    expect(quadros[20]).toBe(golden[20])\n+    expect(quadros[21]).toBe(golden[21])\n+    expect(quadros[22]).toBe(golden[22])\n+    expect(quadros[23]).toBe(golden[23])\n+    expect(quadros[24]).toBe(golden[24])\n+    expect(quadros[25]).toBe(golden[25])\n+    expect(quadros[26]).toBe(golden[26])\n+    expect(quadros[27]).toBe(golden[27])\n+    expect(quadros[28]).toBe(golden[28])\n+    expect(quadros[29]).toBe(golden[29])\n+    expect(quadros[30]).toBe(golden[30])\n+    expect(quadros[31]).toBe(golden[31])\n+    expect(quadros[32]).toBe(golden[32])\n+    expect(quadros[33]).toBe(golden[33])\n+    expect(quadros[34]).toBe(golden[34])\n+    expect(quadros[35]).toBe(golden[35])\n+    expect(quadros[36]).toBe(golden[36])\n+    expect(quadros[37]).toBe(golden[37])\n+    expect(quadros[38]).toBe(golden[38])\n+    expect(quadros[39]).toBe(golden[39])\n+    expect(quadros[40]).toBe(golden[40])\n+    expect(quadros[41]).toBe(golden[41])\n+    expect(quadros[42]).toBe(golden[42])\n+    expect(quadros[43]).toBe(golden[43])\n+    expect(quadros[44]).toBe(golden[44])\n+    expect(quadros[45]).toBe(golden[45])\n+    expect(quadros[46]).toBe(golden[46])\n+    expect(quadros[47]).toBe(golden[47])\n+    expect(quadros[48]).toBe(golden[48])\n+    expect(quadros[49]).toBe(golden[49])\n+    expect(quadros[50]).toBe(golden[50])\n+    expect(quadros[51]).toBe(golden[51])\n+    expect(quadros[52]).toBe(golden[52])\n+    expect(quadros[53]).toBe(golden[53])\n+    expect(quadros[54]).toBe(golden[54])\n+    expect(quadros[55]).toBe(golden[55])\n+    expect(quadros[56]).toBe(golden[56])\n+    expect(quadros[57]).toBe(golden[57])\n+    expect(quadros[58]).toBe(golden[58])\n+    expect(quadros[59]).toBe(golden[59])\n+    expect(quadros[60]).toBe(golden[60])\n+    expect(quadros[61]).toBe(golden[61])\n+    expect(quadros[62]).toBe(golden[62])\n+    expect(quadros[63]).toBe(golden[63])\n+    expect(quadros[64]).toBe(golden[64])\n+    expect(quadros[65]).toBe(golden[65])\n+    expect(quadros[66]).toBe(golden[66])\n+    expect(quadros[67]).toBe(golden[67])\n+    expect(quadros[68]).toBe(golden[68])\n+    expect(quadros[69]).toBe(golden[69])\n+    expect(quadros[70]).toBe(golden[70])\n+    expect(quadros[71]).toBe(golden[71])\n+    expect(quadros[72]).toBe(golden[72])\n+    expect(quadros[73]).toBe(golden[73])\n+    expect(quadros[74]).toBe(golden[74])\n+    expect(quadros[75]).toBe(golden[75])\n+    expect(quadros[76]).toBe(golden[76])\n+    expect(quadros[77]).toBe(golden[77])\n+    expect(quadros[78]).toBe(golden[78])\n+    expect(quadros[79]).toBe(golden[79])\n+    expect(quadros[80]).toBe(golden[80])\n+    expect(quadros[81]).toBe(golden[81])\n+    expect(quadros[82]).toBe(golden[82])\n+    expect(quadros[83]).toBe(golden[83])\n+    expect(quadros[84]).toBe(golden[84])\n+    expect(quadros[85]).toBe(golden[85])\n+    expect(quadros[86]).toBe(golden[86])\n+    expect(quadros[87]).toBe(golden[87])\n+    expect(quadros[88]).toBe(golden[88])\n+    expect(quadros[89]).toBe(golden[89])\n+    expect(quadros[90]).toBe(golden[90])\n+    expect(quadros[91]).toBe(golden[91])\n+    expect(quadros[92]).toBe(golden[92])\n+    expect(quadros[93]).toBe(golden[93])\n+    expect(quadros[94]).toBe(golden[94])\n+    expect(quadros[95]).toBe(golden[95])\n+    expect(quadros[96]).toBe(golden[96])\n+    expect(quadros[97]).toBe(golden[97])\n+    expect(quadros[98]).toBe(golden[98])\n+    expect(quadros[99]).toBe(golden[99])\n+    expect(quadros[100]).toBe(golden[100])\n+    expect(quadros[101]).toBe(golden[101])\n+    expect(quadros[102]).toBe(golden[102])\n+    expect(quadros[103]).toBe(golden[103])\n+    expect(quadros[104]).toBe(golden[104])\n+    expect(quadros[105]).toBe(golden[105])\n+    expect(quadros[106]).toBe(golden[106])\n+    expect(quadros[107]).toBe(golden[107])\n+    expect(quadros[108]).toBe(golden[108])\n+    expect(quadros[109]).toBe(golden[109])\n+    expect(quadros[110]).toBe(golden[110])\n+    expect(quadros[111]).toBe(golden[111])\n+    expect(quadros[112]).toBe(golden[112])\n+    expect(quadros[113]).toBe(golden[113])\n+    expect(quadros[114]).toBe(golden[114])\n+    expect(quadros[115]).toBe(golden[115])\n+    expect(quadros[116]).toBe(golden[116])\n+    expect(quadros[117]).toBe(golden[117])\n+    expect(quadros[118]).toBe(golden[118])\n+    expect(quadros[119]).toBe(golden[119])\n+    expect(quadros[120]).toBe(golden[120])\n+    expect(quadros[121]).toBe(golden[121])\n+    expect(quadros[122]).toBe(golden[122])\n+    expect(quadros[123]).toBe(golden[123])\n+    expect(quadros[124]).toBe(golden[124])\n+    expect(quadros[125]).toBe(golden[125])\n+    expect(quadros[126]).toBe(golden[126])\n+    expect(quadros[127]).toBe(golden[127])\n+    expect(quadros[128]).toBe(golden[128])\n+    expect(quadros[129]).toBe(golden[129])\n+    expect(quadros[130]).toBe(golden[130])\n+    expect(quadros[131]).toBe(golden[131])\n+    expect(quadros[132]).toBe(golden[132])\n+    expect(quadros[133]).toBe(golden[133])\n+    expect(quadros[134]).toBe(golden[134])\n+    expect(quadros[135]).toBe(golden[135])\n+    expect(quadros[136]).toBe(golden[136])\n+    expect(quadros[137]).toBe(golden[137])\n+    expect(quadros[138]).toBe(golden[138])\n+    expect(quadros[139]).toBe(golden[139])\n+    expect(quadros[140]).toBe(golden[140])\n+    expect(quadros[141]).toBe(golden[141])\n+    expect(quadros[142]).toBe(golden[142])\n+    expect(quadros[143]).toBe(golden[143])\n+    expect(quadros[144]).toBe(golden[144])\n+    expect(quadros[145]).toBe(golden[145])\n+    expect(quadros[146]).toBe(golden[146])\n+    expect(quadros[147]).toBe(golden[147])\n+    expect(quadros[148]).toBe(golden[148])\n+    expect(quadros[149]).toBe(golden[149])\n+    expect(quadros[150]).toBe(golden[150])\n+    expect(quadros[151]).toBe(golden[151])\n+    expect(quadros[152]).toBe(golden[152])\n+    expect(quadros[153]).toBe(golden[153])\n+    expect(quadros[154]).toBe(golden[154])\n+    expect(quadros[155]).toBe(golden[155])\n+    expect(quadros[156]).toBe(golden[156])\n+    expect(quadros[157]).toBe(golden[157])\n+    expect(quadros[158]).toBe(golden[158])\n+    expect(quadros[159]).toBe(golden[159])\n+    expect(quadros[160]).toBe(golden[160])\n+    expect(quadros[161]).toBe(golden[161])\n+    expect(quadros[162]).toBe(golden[162])\n+    expect(quadros[163]).toBe(golden[163])\n+    expect(quadros[164]).toBe(golden[164])\n+    expect(quadros[165]).toBe(golden[165])\n+    expect(quadros[166]).toBe(golden[166])\n+    expect(quadros[167]).toBe(golden[167])\n+    expect(quadros[168]).toBe(golden[168])\n+    expect(quadros[169]).toBe(golden[169])\n+    expect(quadros[170]).toBe(golden[170])\n+    expect(quadros[171]).toBe(golden[171])\n+    expect(quadros[172]).toBe(golden[172])\n+    expect(quadros[173]).toBe(golden[173])\n+    expect(quadros[174]).toBe(golden[174])\n+    expect(quadros[175]).toBe(golden[175])\n+    expect(quadros[176]).toBe(golden[176])\n+    expect(quadros[177]).toBe(golden[177])\n+    expect(quadros[178]).toBe(golden[178])\n+    expect(quadros[179]).toBe(golden[179])\n+    expect(quadros[180]).toBe(golden[180])\n+    expect(quadros[181]).toBe(golden[181])\n+    expect(quadros[182]).toBe(golden[182])\n+    expect(quadros[183]).toBe(golden[183])\n+    expect(quadros[184]).toBe(golden[184])\n+    expect(quadros[185]).toBe(golden[185])\n+    expect(quadros[186]).toBe(golden[186])\n+    expect(quadros[187]).toBe(golden[187])\n+    expect(quadros[188]).toBe(golden[188])\n+    expect(quadros[189]).toBe(golden[189])\n+    expect(quadros[190]).toBe(golden[190])\n+    expect(quadros[191]).toBe(golden[191])\n+    expect(quadros[192]).toBe(golden[192])\n+    expect(quadros[193]).toBe(golden[193])\n+    expect(quadros[194]).toBe(golden[194])\n+    expect(quadros[195]).toBe(golden[195])\n+    expect(quadros[196]).toBe(golden[196])\n+    expect(quadros[197]).toBe(golden[197])\n+    expect(quadros[198]).toBe(golden[198])\n+    expect(quadros[199]).toBe(golden[199])\n+    expect(quadros[200]).toBe(golden[200])\n+    expect(quadros[201]).toBe(golden[201])\n+    expect(quadros[202]).toBe(golden[202])\n+    expect(quadros[203]).toBe(golden[203])\n+    expect(quadros[204]).toBe(golden[204])\n+    expect(quadros[205]).toBe(golden[205])\n+    expect(quadros[206]).toBe(golden[206])\n+    expect(quadros[207]).toBe(golden[207])\n+    expect(quadros[208]).toBe(golden[208])\n+    expect(quadros[209]).toBe(golden[209])\n+    expect(quadros[210]).toBe(golden[210])\n+    expect(quadros[211]).toBe(golden[211])\n+    expect(quadros[212]).toBe(golden[212])\n+    expect(quadros[213]).toBe(golden[213])\n+    expect(quadros[214]).toBe(golden[214])\n+    expect(quadros[215]).toBe(golden[215])\n+    expect(quadros[216]).toBe(golden[216])\n+    expect(quadros[217]).toBe(golden[217])\n+    expect(quadros[218]).toBe(golden[218])\n+    expect(quadros[219]).toBe(golden[219])\n+    expect(quadros[220]).toBe(golden[220])\n+    expect(quadros[221]).toBe(golden[221])\n+    expect(quadros[222]).toBe(golden[222])\n+    expect(quadros[223]).toBe(golden[223])\n+    expect(quadros[224]).toBe(golden[224])\n+    expect(quadros[225]).toBe(golden[225])\n+    expect(quadros[226]).toBe(golden[226])\n+    expect(quadros[227]).toBe(golden[227])\n+    expect(quadros[228]).toBe(golden[228])",
            "@@ -40,0 +270,224 @@\n+    expect(quadros[229]).toBe(golden[229])\n+    expect(quadros[230]).toBe(golden[230])\n+    expect(quadros[231]).toBe(golden[231])\n+    expect(quadros[232]).toBe(golden[232])\n+    expect(quadros[233]).toBe(golden[233])\n+    expect(quadros[234]).toBe(golden[234])\n+    expect(quadros[235]).toBe(golden[235])\n+    expect(quadros[236]).toBe(golden[236])\n+    expect(quadros[237]).toBe(golden[237])\n+    expect(quadros[238]).toBe(golden[238])\n+    expect(quadros[239]).toBe(golden[239])\n+    expect(quadros[240]).toBe(golden[240])\n+    expect(quadros[241]).toBe(golden[241])\n+    expect(quadros[242]).toBe(golden[242])\n+    expect(quadros[243]).toBe(golden[243])\n+    expect(quadros[244]).toBe(golden[244])\n+    expect(quadros[245]).toBe(golden[245])\n+    expect(quadros[246]).toBe(golden[246])\n+    expect(quadros[247]).toBe(golden[247])\n+    expect(quadros[248]).toBe(golden[248])\n+    expect(quadros[249]).toBe(golden[249])\n+    expect(quadros[250]).toBe(golden[250])\n+    expect(quadros[251]).toBe(golden[251])\n+    expect(quadros[252]).toBe(golden[252])\n+    expect(quadros[253]).toBe(golden[253])\n+    expect(quadros[254]).toBe(golden[254])\n+    expect(quadros[255]).toBe(golden[255])\n+    expect(quadros[256]).toBe(golden[256])\n+    expect(quadros[257]).toBe(golden[257])\n+    expect(quadros[258]).toBe(golden[258])\n+    expect(quadros[259]).toBe(golden[259])\n+    expect(quadros[260]).toBe(golden[260])\n+    expect(quadros[261]).toBe(golden[261])\n+    expect(quadros[262]).toBe(golden[262])\n+    expect(quadros[263]).toBe(golden[263])\n+    expect(quadros[264]).toBe(golden[264])\n+    expect(quadros[265]).toBe(golden[265])\n+    expect(quadros[266]).toBe(golden[266])\n+    expect(quadros[267]).toBe(golden[267])\n+    expect(quadros[268]).toBe(golden[268])\n+    expect(quadros[269]).toBe(golden[269])\n+    expect(quadros[270]).toBe(golden[270])\n+    expect(quadros[271]).toBe(golden[271])\n+    expect(quadros[272]).toBe(golden[272])\n+    expect(quadros[273]).toBe(golden[273])\n+    expect(quadros[274]).toBe(golden[274])\n+    expect(quadros[275]).toBe(golden[275])\n+    expect(quadros[276]).toBe(golden[276])\n+    expect(quadros[277]).toBe(golden[277])\n+    expect(quadros[278]).toBe(golden[278])\n+    expect(quadros[279]).toBe(golden[279])\n+    expect(quadros[280]).toBe(golden[280])\n+    expect(quadros[281]).toBe(golden[281])\n+    expect(quadros[282]).toBe(golden[282])\n+    expect(quadros[283]).toBe(golden[283])\n+    expect(quadros[284]).toBe(golden[284])\n+    expect(quadros[285]).toBe(golden[285])\n+    expect(quadros[286]).toBe(golden[286])\n+    expect(quadros[287]).toBe(golden[287])\n+    expect(quadros[288]).toBe(golden[288])\n+    expect(quadros[289]).toBe(golden[289])\n+    expect(quadros[290]).toBe(golden[290])\n+    expect(quadros[291]).toBe(golden[291])\n+    expect(quadros[292]).toBe(golden[292])\n+    expect(quadros[293]).toBe(golden[293])\n+    expect(quadros[294]).toBe(golden[294])\n+    expect(quadros[295]).toBe(golden[295])\n+    expect(quadros[296]).toBe(golden[296])\n+    expect(quadros[297]).toBe(golden[297])\n+    expect(quadros[298]).toBe(golden[298])\n+    expect(quadros[299]).toBe(golden[299])\n+    expect(quadros[300]).toBe(golden[300])\n+    expect(quadros[301]).toBe(golden[301])\n+    expect(quadros[302]).toBe(golden[302])\n+    expect(quadros[303]).toBe(golden[303])\n+    expect(quadros[304]).toBe(golden[304])\n+    expect(quadros[305]).toBe(golden[305])\n+    expect(quadros[306]).toBe(golden[306])\n+    expect(quadros[307]).toBe(golden[307])\n+    expect(quadros[308]).toBe(golden[308])\n+    expect(quadros[309]).toBe(golden[309])\n+    expect(quadros[310]).toBe(golden[310])\n+    expect(quadros[311]).toBe(golden[311])\n+    expect(quadros[312]).toBe(golden[312])\n+    expect(quadros[313]).toBe(golden[313])\n+    expect(quadros[314]).toBe(golden[314])\n+    expect(quadros[315]).toBe(golden[315])\n+    expect(quadros[316]).toBe(golden[316])\n+    expect(quadros[317]).toBe(golden[317])\n+    expect(quadros[318]).toBe(golden[318])\n+    expect(quadros[319]).toBe(golden[319])\n+    expect(quadros[320]).toBe(golden[320])\n+    expect(quadros[321]).toBe(golden[321])\n+    expect(quadros[322]).toBe(golden[322])\n+    expect(quadros[323]).toBe(golden[323])\n+    expect(quadros[324]).toBe(golden[324])\n+    expect(quadros[325]).toBe(golden[325])\n+    expect(quadros[326]).toBe(golden[326])\n+    expect(quadros[327]).toBe(golden[327])\n+    expect(quadros[328]).toBe(golden[328])\n+    expect(quadros[329]).toBe(golden[329])\n+    expect(quadros[330]).toBe(golden[330])\n+    expect(quadros[331]).toBe(golden[331])\n+    expect(quadros[332]).toBe(golden[332])\n+    expect(quadros[333]).toBe(golden[333])\n+    expect(quadros[334]).toBe(golden[334])\n+    expect(quadros[335]).toBe(golden[335])\n+    expect(quadros[336]).toBe(golden[336])\n+    expect(quadros[337]).toBe(golden[337])\n+    expect(quadros[338]).toBe(golden[338])\n+    expect(quadros[339]).toBe(golden[339])\n+    expect(quadros[340]).toBe(golden[340])\n+    expect(quadros[341]).toBe(golden[341])\n+    expect(quadros[342]).toBe(golden[342])\n+    expect(quadros[343]).toBe(golden[343])\n+    expect(quadros[344]).toBe(golden[344])\n+    expect(quadros[345]).toBe(golden[345])\n+    expect(quadros[346]).toBe(golden[346])\n+    expect(quadros[347]).toBe(golden[347])\n+    expect(quadros[348]).toBe(golden[348])\n+    expect(quadros[349]).toBe(golden[349])\n+    expect(quadros[350]).toBe(golden[350])\n+    expect(quadros[351]).toBe(golden[351])\n+    expect(quadros[352]).toBe(golden[352])\n+    expect(quadros[353]).toBe(golden[353])\n+    expect(quadros[354]).toBe(golden[354])\n+    expect(quadros[355]).toBe(golden[355])\n+    expect(quadros[356]).toBe(golden[356])\n+    expect(quadros[357]).toBe(golden[357])\n+    expect(quadros[358]).toBe(golden[358])\n+    expect(quadros[359]).toBe(golden[359])\n+    expect(quadros[360]).toBe(golden[360])\n+    expect(quadros[361]).toBe(golden[361])\n+    expect(quadros[362]).toBe(golden[362])\n+    expect(quadros[363]).toBe(golden[363])\n+    expect(quadros[364]).toBe(golden[364])\n+    expect(quadros[365]).toBe(golden[365])\n+    expect(quadros[366]).toBe(golden[366])\n+    expect(quadros[367]).toBe(golden[367])\n+    expect(quadros[368]).toBe(golden[368])\n+    expect(quadros[369]).toBe(golden[369])\n+    expect(quadros[370]).toBe(golden[370])\n+    expect(quadros[371]).toBe(golden[371])\n+    expect(quadros[372]).toBe(golden[372])\n+    expect(quadros[373]).toBe(golden[373])\n+    expect(quadros[374]).toBe(golden[374])\n+    expect(quadros[375]).toBe(golden[375])\n+    expect(quadros[376]).toBe(golden[376])\n+    expect(quadros[377]).toBe(golden[377])\n+    expect(quadros[378]).toBe(golden[378])\n+    expect(quadros[379]).toBe(golden[379])\n+    expect(quadros[380]).toBe(golden[380])\n+    expect(quadros[381]).toBe(golden[381])\n+    expect(quadros[382]).toBe(golden[382])\n+    expect(quadros[383]).toBe(golden[383])\n+    expect(quadros[384]).toBe(golden[384])\n+    expect(quadros[385]).toBe(golden[385])\n+    expect(quadros[386]).toBe(golden[386])\n+    expect(quadros[387]).toBe(golden[387])\n+    expect(quadros[388]).toBe(golden[388])\n+    expect(quadros[389]).toBe(golden[389])\n+    expect(quadros[390]).toBe(golden[390])\n+    expect(quadros[391]).toBe(golden[391])\n+    expect(quadros[392]).toBe(golden[392])\n+    expect(quadros[393]).toBe(golden[393])\n+    expect(quadros[394]).toBe(golden[394])\n+    expect(quadros[395]).toBe(golden[395])\n+    expect(quadros[396]).toBe(golden[396])\n+    expect(quadros[397]).toBe(golden[397])\n+    expect(quadros[398]).toBe(golden[398])\n+    expect(quadros[399]).toBe(golden[399])\n+    expect(quadros[400]).toBe(golden[400])\n+    expect(quadros[401]).toBe(golden[401])\n+    expect(quadros[402]).toBe(golden[402])\n+    expect(quadros[403]).toBe(golden[403])\n+    expect(quadros[404]).toBe(golden[404])\n+    expect(quadros[405]).toBe(golden[405])\n+    expect(quadros[406]).toBe(golden[406])\n+    expect(quadros[407]).toBe(golden[407])\n+    expect(quadros[408]).toBe(golden[408])\n+    expect(quadros[409]).toBe(golden[409])\n+    expect(quadros[410]).toBe(golden[410])\n+    expect(quadros[411]).toBe(golden[411])\n+    expect(quadros[412]).toBe(golden[412])\n+    expect(quadros[413]).toBe(golden[413])\n+    expect(quadros[414]).toBe(golden[414])\n+    expect(quadros[415]).toBe(golden[415])\n+    expect(quadros[416]).toBe(golden[416])\n+    expect(quadros[417]).toBe(golden[417])\n+    expect(quadros[418]).toBe(golden[418])\n+    expect(quadros[419]).toBe(golden[419])\n+    expect(quadros[420]).toBe(golden[420])\n+    expect(quadros[421]).toBe(golden[421])\n+    expect(quadros[422]).toBe(golden[422])\n+    expect(quadros[423]).toBe(golden[423])\n+    expect(quadros[424]).toBe(golden[424])\n+    expect(quadros[425]).toBe(golden[425])\n+    expect(quadros[426]).toBe(golden[426])\n+    expect(quadros[427]).toBe(golden[427])\n+    expect(quadros[428]).toBe(golden[428])\n+    expect(quadros[429]).toBe(golden[429])\n+    expect(quadros[430]).toBe(golden[430])\n+    expect(quadros[431]).toBe(golden[431])\n+    expect(quadros[432]).toBe(golden[432])\n+    expect(quadros[433]).toBe(golden[433])\n+    expect(quadros[434]).toBe(golden[434])\n+    expect(quadros[435]).toBe(golden[435])\n+    expect(quadros[436]).toBe(golden[436])\n+    expect(quadros[437]).toBe(golden[437])\n+    expect(quadros[438]).toBe(golden[438])\n+    expect(quadros[439]).toBe(golden[439])\n+    expect(quadros[440]).toBe(golden[440])\n+    expect(quadros[441]).toBe(golden[441])\n+    expect(quadros[442]).toBe(golden[442])\n+    expect(quadros[443]).toBe(golden[443])\n+    expect(quadros[444]).toBe(golden[444])\n+    expect(quadros[445]).toBe(golden[445])\n+    expect(quadros[446]).toBe(golden[446])\n+    expect(quadros[447]).toBe(golden[447])\n+    expect(quadros[448]).toBe(golden[448])\n+    expect(quadros[449]).toBe(golden[449])\n+    expect(quadros[450]).toBe(golden[450])\n+    expect(quadros[451]).toBe(golden[451])\n+    expect(quadros[452]).toBe(golden[452])",
            "@@ -40,0 +494,224 @@\n+    expect(quadros[453]).toBe(golden[453])\n+    expect(quadros[454]).toBe(golden[454])\n+    expect(quadros[455]).toBe(golden[455])\n+    expect(quadros[456]).toBe(golden[456])\n+    expect(quadros[457]).toBe(golden[457])\n+    expect(quadros[458]).toBe(golden[458])\n+    expect(quadros[459]).toBe(golden[459])\n+    expect(quadros[460]).toBe(golden[460])\n+    expect(quadros[461]).toBe(golden[461])\n+    expect(quadros[462]).toBe(golden[462])\n+    expect(quadros[463]).toBe(golden[463])\n+    expect(quadros[464]).toBe(golden[464])\n+    expect(quadros[465]).toBe(golden[465])\n+    expect(quadros[466]).toBe(golden[466])\n+    expect(quadros[467]).toBe(golden[467])\n+    expect(quadros[468]).toBe(golden[468])\n+    expect(quadros[469]).toBe(golden[469])\n+    expect(quadros[470]).toBe(golden[470])\n+    expect(quadros[471]).toBe(golden[471])\n+    expect(quadros[472]).toBe(golden[472])\n+    expect(quadros[473]).toBe(golden[473])\n+    expect(quadros[474]).toBe(golden[474])\n+    expect(quadros[475]).toBe(golden[475])\n+    expect(quadros[476]).toBe(golden[476])\n+    expect(quadros[477]).toBe(golden[477])\n+    expect(quadros[478]).toBe(golden[478])\n+    expect(quadros[479]).toBe(golden[479])\n+    expect(quadros[480]).toBe(golden[480])\n+    expect(quadros[481]).toBe(golden[481])\n+    expect(quadros[482]).toBe(golden[482])\n+    expect(quadros[483]).toBe(golden[483])\n+    expect(quadros[484]).toBe(golden[484])\n+    expect(quadros[485]).toBe(golden[485])\n+    expect(quadros[486]).toBe(golden[486])\n+    expect(quadros[487]).toBe(golden[487])\n+    expect(quadros[488]).toBe(golden[488])\n+    expect(quadros[489]).toBe(golden[489])\n+    expect(quadros[490]).toBe(golden[490])\n+    expect(quadros[491]).toBe(golden[491])\n+    expect(quadros[492]).toBe(golden[492])\n+    expect(quadros[493]).toBe(golden[493])\n+    expect(quadros[494]).toBe(golden[494])\n+    expect(quadros[495]).toBe(golden[495])\n+    expect(quadros[496]).toBe(golden[496])\n+    expect(quadros[497]).toBe(golden[497])\n+    expect(quadros[498]).toBe(golden[498])\n+    expect(quadros[499]).toBe(golden[499])\n+    expect(quadros[500]).toBe(golden[500])\n+    expect(quadros[501]).toBe(golden[501])\n+    expect(quadros[502]).toBe(golden[502])\n+    expect(quadros[503]).toBe(golden[503])\n+    expect(quadros[504]).toBe(golden[504])\n+    expect(quadros[505]).toBe(golden[505])\n+    expect(quadros[506]).toBe(golden[506])\n+    expect(quadros[507]).toBe(golden[507])\n+    expect(quadros[508]).toBe(golden[508])\n+    expect(quadros[509]).toBe(golden[509])\n+    expect(quadros[510]).toBe(golden[510])\n+    expect(quadros[511]).toBe(golden[511])\n+    expect(quadros[512]).toBe(golden[512])\n+    expect(quadros[513]).toBe(golden[513])\n+    expect(quadros[514]).toBe(golden[514])\n+    expect(quadros[515]).toBe(golden[515])\n+    expect(quadros[516]).toBe(golden[516])\n+    expect(quadros[517]).toBe(golden[517])\n+    expect(quadros[518]).toBe(golden[518])\n+    expect(quadros[519]).toBe(golden[519])\n+    expect(quadros[520]).toBe(golden[520])\n+    expect(quadros[521]).toBe(golden[521])\n+    expect(quadros[522]).toBe(golden[522])\n+    expect(quadros[523]).toBe(golden[523])\n+    expect(quadros[524]).toBe(golden[524])\n+    expect(quadros[525]).toBe(golden[525])\n+    expect(quadros[526]).toBe(golden[526])\n+    expect(quadros[527]).toBe(golden[527])\n+    expect(quadros[528]).toBe(golden[528])\n+    expect(quadros[529]).toBe(golden[529])\n+    expect(quadros[530]).toBe(golden[530])\n+    expect(quadros[531]).toBe(golden[531])\n+    expect(quadros[532]).toBe(golden[532])\n+    expect(quadros[533]).toBe(golden[533])\n+    expect(quadros[534]).toBe(golden[534])\n+    expect(quadros[535]).toBe(golden[535])\n+    expect(quadros[536]).toBe(golden[536])\n+    expect(quadros[537]).toBe(golden[537])\n+    expect(quadros[538]).toBe(golden[538])\n+    expect(quadros[539]).toBe(golden[539])\n+    expect(quadros[540]).toBe(golden[540])\n+    expect(quadros[541]).toBe(golden[541])\n+    expect(quadros[542]).toBe(golden[542])\n+    expect(quadros[543]).toBe(golden[543])\n+    expect(quadros[544]).toBe(golden[544])\n+    expect(quadros[545]).toBe(golden[545])\n+    expect(quadros[546]).toBe(golden[546])\n+    expect(quadros[547]).toBe(golden[547])\n+    expect(quadros[548]).toBe(golden[548])\n+    expect(quadros[549]).toBe(golden[549])\n+    expect(quadros[550]).toBe(golden[550])\n+    expect(quadros[551]).toBe(golden[551])\n+    expect(quadros[552]).toBe(golden[552])\n+    expect(quadros[553]).toBe(golden[553])\n+    expect(quadros[554]).toBe(golden[554])\n+    expect(quadros[555]).toBe(golden[555])\n+    expect(quadros[556]).toBe(golden[556])\n+    expect(quadros[557]).toBe(golden[557])\n+    expect(quadros[558]).toBe(golden[558])\n+    expect(quadros[559]).toBe(golden[559])\n+    expect(quadros[560]).toBe(golden[560])\n+    expect(quadros[561]).toBe(golden[561])\n+    expect(quadros[562]).toBe(golden[562])\n+    expect(quadros[563]).toBe(golden[563])\n+    expect(quadros[564]).toBe(golden[564])\n+    expect(quadros[565]).toBe(golden[565])\n+    expect(quadros[566]).toBe(golden[566])\n+    expect(quadros[567]).toBe(golden[567])\n+    expect(quadros[568]).toBe(golden[568])\n+    expect(quadros[569]).toBe(golden[569])\n+    expect(quadros[570]).toBe(golden[570])\n+    expect(quadros[571]).toBe(golden[571])\n+    expect(quadros[572]).toBe(golden[572])\n+    expect(quadros[573]).toBe(golden[573])\n+    expect(quadros[574]).toBe(golden[574])\n+    expect(quadros[575]).toBe(golden[575])\n+    expect(quadros[576]).toBe(golden[576])\n+    expect(quadros[577]).toBe(golden[577])\n+    expect(quadros[578]).toBe(golden[578])\n+    expect(quadros[579]).toBe(golden[579])\n+    expect(quadros[580]).toBe(golden[580])\n+    expect(quadros[581]).toBe(golden[581])\n+    expect(quadros[582]).toBe(golden[582])\n+    expect(quadros[583]).toBe(golden[583])\n+    expect(quadros[584]).toBe(golden[584])\n+    expect(quadros[585]).toBe(golden[585])\n+    expect(quadros[586]).toBe(golden[586])\n+    expect(quadros[587]).toBe(golden[587])\n+    expect(quadros[588]).toBe(golden[588])\n+    expect(quadros[589]).toBe(golden[589])\n+    expect(quadros[590]).toBe(golden[590])\n+    expect(quadros[591]).toBe(golden[591])\n+    expect(quadros[592]).toBe(golden[592])\n+    expect(quadros[593]).toBe(golden[593])\n+    expect(quadros[594]).toBe(golden[594])\n+    expect(quadros[595]).toBe(golden[595])\n+    expect(quadros[596]).toBe(golden[596])\n+    expect(quadros[597]).toBe(golden[597])\n+    expect(quadros[598]).toBe(golden[598])\n+    expect(quadros[599]).toBe(golden[599])\n+    expect(quadros[600]).toBe(golden[600])\n+    expect(quadros[601]).toBe(golden[601])\n+    expect(quadros[602]).toBe(golden[602])\n+    expect(quadros[603]).toBe(golden[603])\n+    expect(quadros[604]).toBe(golden[604])\n+    expect(quadros[605]).toBe(golden[605])\n+    expect(quadros[606]).toBe(golden[606])\n+    expect(quadros[607]).toBe(golden[607])\n+    expect(quadros[608]).toBe(golden[608])\n+    expect(quadros[609]).toBe(golden[609])\n+    expect(quadros[610]).toBe(golden[610])\n+    expect(quadros[611]).toBe(golden[611])\n+    expect(quadros[612]).toBe(golden[612])\n+    expect(quadros[613]).toBe(golden[613])\n+    expect(quadros[614]).toBe(golden[614])\n+    expect(quadros[615]).toBe(golden[615])\n+    expect(quadros[616]).toBe(golden[616])\n+    expect(quadros[617]).toBe(golden[617])\n+    expect(quadros[618]).toBe(golden[618])\n+    expect(quadros[619]).toBe(golden[619])\n+    expect(quadros[620]).toBe(golden[620])\n+    expect(quadros[621]).toBe(golden[621])\n+    expect(quadros[622]).toBe(golden[622])\n+    expect(quadros[623]).toBe(golden[623])\n+    expect(quadros[624]).toBe(golden[624])\n+    expect(quadros[625]).toBe(golden[625])\n+    expect(quadros[626]).toBe(golden[626])\n+    expect(quadros[627]).toBe(golden[627])\n+    expect(quadros[628]).toBe(golden[628])\n+    expect(quadros[629]).toBe(golden[629])\n+    expect(quadros[630]).toBe(golden[630])\n+    expect(quadros[631]).toBe(golden[631])\n+    expect(quadros[632]).toBe(golden[632])\n+    expect(quadros[633]).toBe(golden[633])\n+    expect(quadros[634]).toBe(golden[634])\n+    expect(quadros[635]).toBe(golden[635])\n+    expect(quadros[636]).toBe(golden[636])\n+    expect(quadros[637]).toBe(golden[637])\n+    expect(quadros[638]).toBe(golden[638])\n+    expect(quadros[639]).toBe(golden[639])\n+    expect(quadros[640]).toBe(golden[640])\n+    expect(quadros[641]).toBe(golden[641])\n+    expect(quadros[642]).toBe(golden[642])\n+    expect(quadros[643]).toBe(golden[643])\n+    expect(quadros[644]).toBe(golden[644])\n+    expect(quadros[645]).toBe(golden[645])\n+    expect(quadros[646]).toBe(golden[646])\n+    expect(quadros[647]).toBe(golden[647])\n+    expect(quadros[648]).toBe(golden[648])\n+    expect(quadros[649]).toBe(golden[649])\n+    expect(quadros[650]).toBe(golden[650])\n+    expect(quadros[651]).toBe(golden[651])\n+    expect(quadros[652]).toBe(golden[652])\n+    expect(quadros[653]).toBe(golden[653])\n+    expect(quadros[654]).toBe(golden[654])\n+    expect(quadros[655]).toBe(golden[655])\n+    expect(quadros[656]).toBe(golden[656])\n+    expect(quadros[657]).toBe(golden[657])\n+    expect(quadros[658]).toBe(golden[658])\n+    expect(quadros[659]).toBe(golden[659])\n+    expect(quadros[660]).toBe(golden[660])\n+    expect(quadros[661]).toBe(golden[661])\n+    expect(quadros[662]).toBe(golden[662])\n+    expect(quadros[663]).toBe(golden[663])\n+    expect(quadros[664]).toBe(golden[664])\n+    expect(quadros[665]).toBe(golden[665])\n+    expect(quadros[666]).toBe(golden[666])\n+    expect(quadros[667]).toBe(golden[667])\n+    expect(quadros[668]).toBe(golden[668])\n+    expect(quadros[669]).toBe(golden[669])\n+    expect(quadros[670]).toBe(golden[670])\n+    expect(quadros[671]).toBe(golden[671])\n+    expect(quadros[672]).toBe(golden[672])\n+    expect(quadros[673]).toBe(golden[673])\n+    expect(quadros[674]).toBe(golden[674])\n+    expect(quadros[675]).toBe(golden[675])\n+    expect(quadros[676]).toBe(golden[676])",
            "@@ -40,0 +718,224 @@\n+    expect(quadros[677]).toBe(golden[677])\n+    expect(quadros[678]).toBe(golden[678])\n+    expect(quadros[679]).toBe(golden[679])\n+    expect(quadros[680]).toBe(golden[680])\n+    expect(quadros[681]).toBe(golden[681])\n+    expect(quadros[682]).toBe(golden[682])\n+    expect(quadros[683]).toBe(golden[683])\n+    expect(quadros[684]).toBe(golden[684])\n+    expect(quadros[685]).toBe(golden[685])\n+    expect(quadros[686]).toBe(golden[686])\n+    expect(quadros[687]).toBe(golden[687])\n+    expect(quadros[688]).toBe(golden[688])\n+    expect(quadros[689]).toBe(golden[689])\n+    expect(quadros[690]).toBe(golden[690])\n+    expect(quadros[691]).toBe(golden[691])\n+    expect(quadros[692]).toBe(golden[692])\n+    expect(quadros[693]).toBe(golden[693])\n+    expect(quadros[694]).toBe(golden[694])\n+    expect(quadros[695]).toBe(golden[695])\n+    expect(quadros[696]).toBe(golden[696])\n+    expect(quadros[697]).toBe(golden[697])\n+    expect(quadros[698]).toBe(golden[698])\n+    expect(quadros[699]).toBe(golden[699])\n+    expect(quadros[700]).toBe(golden[700])\n+    expect(quadros[701]).toBe(golden[701])\n+    expect(quadros[702]).toBe(golden[702])\n+    expect(quadros[703]).toBe(golden[703])\n+    expect(quadros[704]).toBe(golden[704])\n+    expect(quadros[705]).toBe(golden[705])\n+    expect(quadros[706]).toBe(golden[706])\n+    expect(quadros[707]).toBe(golden[707])\n+    expect(quadros[708]).toBe(golden[708])\n+    expect(quadros[709]).toBe(golden[709])\n+    expect(quadros[710]).toBe(golden[710])\n+    expect(quadros[711]).toBe(golden[711])\n+    expect(quadros[712]).toBe(golden[712])\n+    expect(quadros[713]).toBe(golden[713])\n+    expect(quadros[714]).toBe(golden[714])\n+    expect(quadros[715]).toBe(golden[715])\n+    expect(quadros[716]).toBe(golden[716])\n+    expect(quadros[717]).toBe(golden[717])\n+    expect(quadros[718]).toBe(golden[718])\n+    expect(quadros[719]).toBe(golden[719])\n+    expect(quadros[720]).toBe(golden[720])\n+    expect(quadros[721]).toBe(golden[721])\n+    expect(quadros[722]).toBe(golden[722])\n+    expect(quadros[723]).toBe(golden[723])\n+    expect(quadros[724]).toBe(golden[724])\n+    expect(quadros[725]).toBe(golden[725])\n+    expect(quadros[726]).toBe(golden[726])\n+    expect(quadros[727]).toBe(golden[727])\n+    expect(quadros[728]).toBe(golden[728])\n+    expect(quadros[729]).toBe(golden[729])\n+    expect(quadros[730]).toBe(golden[730])\n+    expect(quadros[731]).toBe(golden[731])\n+    expect(quadros[732]).toBe(golden[732])\n+    expect(quadros[733]).toBe(golden[733])\n+    expect(quadros[734]).toBe(golden[734])\n+    expect(quadros[735]).toBe(golden[735])\n+    expect(quadros[736]).toBe(golden[736])\n+    expect(quadros[737]).toBe(golden[737])\n+    expect(quadros[738]).toBe(golden[738])\n+    expect(quadros[739]).toBe(golden[739])\n+    expect(quadros[740]).toBe(golden[740])\n+    expect(quadros[741]).toBe(golden[741])\n+    expect(quadros[742]).toBe(golden[742])\n+    expect(quadros[743]).toBe(golden[743])\n+    expect(quadros[744]).toBe(golden[744])\n+    expect(quadros[745]).toBe(golden[745])\n+    expect(quadros[746]).toBe(golden[746])\n+    expect(quadros[747]).toBe(golden[747])\n+    expect(quadros[748]).toBe(golden[748])\n+    expect(quadros[749]).toBe(golden[749])\n+    expect(quadros[750]).toBe(golden[750])\n+    expect(quadros[751]).toBe(golden[751])\n+    expect(quadros[752]).toBe(golden[752])\n+    expect(quadros[753]).toBe(golden[753])\n+    expect(quadros[754]).toBe(golden[754])\n+    expect(quadros[755]).toBe(golden[755])\n+    expect(quadros[756]).toBe(golden[756])\n+    expect(quadros[757]).toBe(golden[757])\n+    expect(quadros[758]).toBe(golden[758])\n+    expect(quadros[759]).toBe(golden[759])\n+    expect(quadros[760]).toBe(golden[760])\n+    expect(quadros[761]).toBe(golden[761])\n+    expect(quadros[762]).toBe(golden[762])\n+    expect(quadros[763]).toBe(golden[763])\n+    expect(quadros[764]).toBe(golden[764])\n+    expect(quadros[765]).toBe(golden[765])\n+    expect(quadros[766]).toBe(golden[766])\n+    expect(quadros[767]).toBe(golden[767])\n+    expect(quadros[768]).toBe(golden[768])\n+    expect(quadros[769]).toBe(golden[769])\n+    expect(quadros[770]).toBe(golden[770])\n+    expect(quadros[771]).toBe(golden[771])\n+    expect(quadros[772]).toBe(golden[772])\n+    expect(quadros[773]).toBe(golden[773])\n+    expect(quadros[774]).toBe(golden[774])\n+    expect(quadros[775]).toBe(golden[775])\n+    expect(quadros[776]).toBe(golden[776])\n+    expect(quadros[777]).toBe(golden[777])\n+    expect(quadros[778]).toBe(golden[778])\n+    expect(quadros[779]).toBe(golden[779])\n+    expect(quadros[780]).toBe(golden[780])\n+    expect(quadros[781]).toBe(golden[781])\n+    expect(quadros[782]).toBe(golden[782])\n+    expect(quadros[783]).toBe(golden[783])\n+    expect(quadros[784]).toBe(golden[784])\n+    expect(quadros[785]).toBe(golden[785])\n+    expect(quadros[786]).toBe(golden[786])\n+    expect(quadros[787]).toBe(golden[787])\n+    expect(quadros[788]).toBe(golden[788])\n+    expect(quadros[789]).toBe(golden[789])\n+    expect(quadros[790]).toBe(golden[790])\n+    expect(quadros[791]).toBe(golden[791])\n+    expect(quadros[792]).toBe(golden[792])\n+    expect(quadros[793]).toBe(golden[793])\n+    expect(quadros[794]).toBe(golden[794])\n+    expect(quadros[795]).toBe(golden[795])\n+    expect(quadros[796]).toBe(golden[796])\n+    expect(quadros[797]).toBe(golden[797])\n+    expect(quadros[798]).toBe(golden[798])\n+    expect(quadros[799]).toBe(golden[799])\n+    expect(quadros[800]).toBe(golden[800])\n+    expect(quadros[801]).toBe(golden[801])\n+    expect(quadros[802]).toBe(golden[802])\n+    expect(quadros[803]).toBe(golden[803])\n+    expect(quadros[804]).toBe(golden[804])\n+    expect(quadros[805]).toBe(golden[805])\n+    expect(quadros[806]).toBe(golden[806])\n+    expect(quadros[807]).toBe(golden[807])\n+    expect(quadros[808]).toBe(golden[808])\n+    expect(quadros[809]).toBe(golden[809])\n+    expect(quadros[810]).toBe(golden[810])\n+    expect(quadros[811]).toBe(golden[811])\n+    expect(quadros[812]).toBe(golden[812])\n+    expect(quadros[813]).toBe(golden[813])\n+    expect(quadros[814]).toBe(golden[814])\n+    expect(quadros[815]).toBe(golden[815])\n+    expect(quadros[816]).toBe(golden[816])\n+    expect(quadros[817]).toBe(golden[817])\n+    expect(quadros[818]).toBe(golden[818])\n+    expect(quadros[819]).toBe(golden[819])\n+    expect(quadros[820]).toBe(golden[820])\n+    expect(quadros[821]).toBe(golden[821])\n+    expect(quadros[822]).toBe(golden[822])\n+    expect(quadros[823]).toBe(golden[823])\n+    expect(quadros[824]).toBe(golden[824])\n+    expect(quadros[825]).toBe(golden[825])\n+    expect(quadros[826]).toBe(golden[826])\n+    expect(quadros[827]).toBe(golden[827])\n+    expect(quadros[828]).toBe(golden[828])\n+    expect(quadros[829]).toBe(golden[829])\n+    expect(quadros[830]).toBe(golden[830])\n+    expect(quadros[831]).toBe(golden[831])\n+    expect(quadros[832]).toBe(golden[832])\n+    expect(quadros[833]).toBe(golden[833])\n+    expect(quadros[834]).toBe(golden[834])\n+    expect(quadros[835]).toBe(golden[835])\n+    expect(quadros[836]).toBe(golden[836])\n+    expect(quadros[837]).toBe(golden[837])\n+    expect(quadros[838]).toBe(golden[838])\n+    expect(quadros[839]).toBe(golden[839])\n+    expect(quadros[840]).toBe(golden[840])\n+    expect(quadros[841]).toBe(golden[841])\n+    expect(quadros[842]).toBe(golden[842])\n+    expect(quadros[843]).toBe(golden[843])\n+    expect(quadros[844]).toBe(golden[844])\n+    expect(quadros[845]).toBe(golden[845])\n+    expect(quadros[846]).toBe(golden[846])\n+    expect(quadros[847]).toBe(golden[847])\n+    expect(quadros[848]).toBe(golden[848])\n+    expect(quadros[849]).toBe(golden[849])\n+    expect(quadros[850]).toBe(golden[850])\n+    expect(quadros[851]).toBe(golden[851])\n+    expect(quadros[852]).toBe(golden[852])\n+    expect(quadros[853]).toBe(golden[853])\n+    expect(quadros[854]).toBe(golden[854])\n+    expect(quadros[855]).toBe(golden[855])\n+    expect(quadros[856]).toBe(golden[856])\n+    expect(quadros[857]).toBe(golden[857])\n+    expect(quadros[858]).toBe(golden[858])\n+    expect(quadros[859]).toBe(golden[859])\n+    expect(quadros[860]).toBe(golden[860])\n+    expect(quadros[861]).toBe(golden[861])\n+    expect(quadros[862]).toBe(golden[862])\n+    expect(quadros[863]).toBe(golden[863])\n+    expect(quadros[864]).toBe(golden[864])\n+    expect(quadros[865]).toBe(golden[865])\n+    expect(quadros[866]).toBe(golden[866])\n+    expect(quadros[867]).toBe(golden[867])\n+    expect(quadros[868]).toBe(golden[868])\n+    expect(quadros[869]).toBe(golden[869])\n+    expect(quadros[870]).toBe(golden[870])\n+    expect(quadros[871]).toBe(golden[871])\n+    expect(quadros[872]).toBe(golden[872])\n+    expect(quadros[873]).toBe(golden[873])\n+    expect(quadros[874]).toBe(golden[874])\n+    expect(quadros[875]).toBe(golden[875])\n+    expect(quadros[876]).toBe(golden[876])\n+    expect(quadros[877]).toBe(golden[877])\n+    expect(quadros[878]).toBe(golden[878])\n+    expect(quadros[879]).toBe(golden[879])\n+    expect(quadros[880]).toBe(golden[880])\n+    expect(quadros[881]).toBe(golden[881])\n+    expect(quadros[882]).toBe(golden[882])\n+    expect(quadros[883]).toBe(golden[883])\n+    expect(quadros[884]).toBe(golden[884])\n+    expect(quadros[885]).toBe(golden[885])\n+    expect(quadros[886]).toBe(golden[886])\n+    expect(quadros[887]).toBe(golden[887])\n+    expect(quadros[888]).toBe(golden[888])\n+    expect(quadros[889]).toBe(golden[889])\n+    expect(quadros[890]).toBe(golden[890])\n+    expect(quadros[891]).toBe(golden[891])\n+    expect(quadros[892]).toBe(golden[892])\n+    expect(quadros[893]).toBe(golden[893])\n+    expect(quadros[894]).toBe(golden[894])\n+    expect(quadros[895]).toBe(golden[895])\n+    expect(quadros[896]).toBe(golden[896])\n+    expect(quadros[897]).toBe(golden[897])\n+    expect(quadros[898]).toBe(golden[898])\n+    expect(quadros[899]).toBe(golden[899])\n+    expect(quadros[900]).toBe(golden[900])",
            "@@ -40,0 +942,94 @@\n+    expect(quadros[901]).toBe(golden[901])\n+    expect(quadros[902]).toBe(golden[902])\n+    expect(quadros[903]).toBe(golden[903])\n+    expect(quadros[904]).toBe(golden[904])\n+    expect(quadros[905]).toBe(golden[905])\n+    expect(quadros[906]).toBe(golden[906])\n+    expect(quadros[907]).toBe(golden[907])\n+    expect(quadros[908]).toBe(golden[908])\n+    expect(quadros[909]).toBe(golden[909])\n+    expect(quadros[910]).toBe(golden[910])\n+    expect(quadros[911]).toBe(golden[911])\n+    expect(quadros[912]).toBe(golden[912])\n+    expect(quadros[913]).toBe(golden[913])\n+    expect(quadros[914]).toBe(golden[914])\n+    expect(quadros[915]).toBe(golden[915])\n+    expect(quadros[916]).toBe(golden[916])\n+    expect(quadros[917]).toBe(golden[917])\n+    expect(quadros[918]).toBe(golden[918])\n+    expect(quadros[919]).toBe(golden[919])\n+    expect(quadros[920]).toBe(golden[920])\n+    expect(quadros[921]).toBe(golden[921])\n+    expect(quadros[922]).toBe(golden[922])\n+    expect(quadros[923]).toBe(golden[923])\n+    expect(quadros[924]).toBe(golden[924])\n+    expect(quadros[925]).toBe(golden[925])\n+    expect(quadros[926]).toBe(golden[926])\n+    expect(quadros[927]).toBe(golden[927])\n+    expect(quadros[928]).toBe(golden[928])\n+    expect(quadros[929]).toBe(golden[929])\n+    expect(quadros[930]).toBe(golden[930])\n+    expect(quadros[931]).toBe(golden[931])\n+    expect(quadros[932]).toBe(golden[932])\n+    expect(quadros[933]).toBe(golden[933])\n+    expect(quadros[934]).toBe(golden[934])\n+    expect(quadros[935]).toBe(golden[935])\n+    expect(quadros[936]).toBe(golden[936])\n+    expect(quadros[937]).toBe(golden[937])\n+    expect(quadros[938]).toBe(golden[938])\n+    expect(quadros[939]).toBe(golden[939])\n+    expect(quadros[940]).toBe(golden[940])\n+    expect(quadros[941]).toBe(golden[941])\n+    expect(quadros[942]).toBe(golden[942])\n+    expect(quadros[943]).toBe(golden[943])\n+    expect(quadros[944]).toBe(golden[944])\n+    expect(quadros[945]).toBe(golden[945])\n+    expect(quadros[946]).toBe(golden[946])\n+    expect(quadros[947]).toBe(golden[947])\n+    expect(quadros[948]).toBe(golden[948])\n+    expect(quadros[949]).toBe(golden[949])\n+    expect(quadros[950]).toBe(golden[950])\n+    expect(quadros[951]).toBe(golden[951])\n+    expect(quadros[952]).toBe(golden[952])\n+    expect(quadros[953]).toBe(golden[953])\n+    expect(quadros[954]).toBe(golden[954])\n+    expect(quadros[955]).toBe(golden[955])\n+    expect(quadros[956]).toBe(golden[956])\n+    expect(quadros[957]).toBe(golden[957])\n+    expect(quadros[958]).toBe(golden[958])\n+    expect(quadros[959]).toBe(golden[959])\n+    expect(quadros[960]).toBe(golden[960])\n+    expect(quadros[961]).toBe(golden[961])\n+    expect(quadros[962]).toBe(golden[962])\n+    expect(quadros[963]).toBe(golden[963])\n+    expect(quadros[964]).toBe(golden[964])\n+    expect(quadros[965]).toBe(golden[965])\n+    expect(quadros[966]).toBe(golden[966])\n+    expect(quadros[967]).toBe(golden[967])\n+    expect(quadros[968]).toBe(golden[968])\n+    expect(quadros[969]).toBe(golden[969])\n+    expect(quadros[970]).toBe(golden[970])\n+    expect(quadros[971]).toBe(golden[971])\n+    expect(quadros[972]).toBe(golden[972])\n+    expect(quadros[973]).toBe(golden[973])\n+    expect(quadros[974]).toBe(golden[974])\n+    expect(quadros[975]).toBe(golden[975])\n+    expect(quadros[976]).toBe(golden[976])\n+    expect(quadros[977]).toBe(golden[977])\n+    expect(quadros[978]).toBe(golden[978])\n+    expect(quadros[979]).toBe(golden[979])\n+    expect(quadros[980]).toBe(golden[980])\n+    expect(quadros[981]).toBe(golden[981])\n+    expect(quadros[982]).toBe(golden[982])\n+    expect(quadros[983]).toBe(golden[983])\n+    expect(quadros[984]).toBe(golden[984])\n+    expect(quadros[985]).toBe(golden[985])\n+    expect(quadros[986]).toBe(golden[986])\n+    expect(quadros[987]).toBe(golden[987])\n+    expect(quadros[988]).toBe(golden[988])\n+    expect(quadros[989]).toBe(golden[989])\n+    expect(quadros[990]).toBe(golden[990])\n+    expect(quadros[991]).toBe(golden[991])\n+    expect(quadros[992]).toBe(golden[992])\n+    expect(quadros[993]).toBe(golden[993])\n+    expect(quadros[994]).toBe(golden[994])"
          ],
          "diffCortado": "diff cortado em 1000 linhas, 246 linhas ficaram de fora: o Copiar diff leva o patch inteiro"
        }
      ],
      "travada": "a leva em curso comita sozinha no fechamento: escolher, commitar e trocar de branch voltam quando ela fechar"
    }
  },
  "codigo-sem-git": {
    "v": 1,
    "aba": "codigo",
    "cabecalho": {
      "sobre": "Leva · sub-agents · leva/painel-herdr-app",
      "titulo": "2026-11-26 Painel da leva no herdr-app - entendimento do grill",
      "tempo": "14m00s",
      "fase": {
        "texto": "implement · em curso",
        "estado": "em-curso"
      }
    },
    "abas": [
      {
        "id": "resumo",
        "nome": "Resumo",
        "key": "aba:resumo"
      },
      {
        "id": "grill",
        "nome": "Grill",
        "key": "aba:grill"
      },
      {
        "id": "execucao",
        "nome": "Execução",
        "key": "aba:execucao",
        "selo": "3/5"
      },
      {
        "id": "codigo",
        "nome": "Git",
        "key": "aba:codigo"
      },
      {
        "id": "uso",
        "nome": "Uso",
        "key": "aba:uso"
      }
    ],
    "barra": null,
    "repouso": false,
    "corpo": {
      "tipo": "codigo",
      "repositorio": "skills-publico",
      "semGit": true,
      "alteradosTexto": "0 alterados de 0 arquivos",
      "mais": 0,
      "menos": 0,
      "filtro": {
        "key": "arvore:filtro",
        "valor": "",
        "placeholder": "filtrar pelo caminho"
      },
      "soAlterados": {
        "key": "arvore:alterados",
        "rotulo": "Só alterados",
        "ligado": false
      },
      "linhas": [],
      "vazio": "a sessão não está num repositório git, ou o git não rodou: não há com o que comparar",
      "travada": "a leva em curso comita sozinha no fechamento: escolher, commitar e trocar de branch voltam quando ela fechar"
    }
  },
  "changes": {
    "v": 1,
    "aba": "codigo",
    "cabecalho": {
      "sobre": "Grill",
      "titulo": "Levar o painel da leva ao herdr-app",
      "tempo": "3m00s",
      "fase": {
        "texto": "grill · concluído",
        "estado": "fechada"
      }
    },
    "abas": [
      {
        "id": "resumo",
        "nome": "Resumo",
        "key": "aba:resumo"
      },
      {
        "id": "grill",
        "nome": "Grill",
        "key": "aba:grill"
      },
      {
        "id": "execucao",
        "nome": "Execução",
        "key": "aba:execucao"
      },
      {
        "id": "codigo",
        "nome": "Git",
        "key": "aba:codigo",
        "selo": "6"
      },
      {
        "id": "uso",
        "nome": "Uso",
        "key": "aba:uso"
      }
    ],
    "barra": {
      "tipo": "commit",
      "mensagem": {
        "key": "changes:mensagem",
        "valor": "Calcula a visão da aba Changes num lugar só, com o que vai no commit separado do que fica de fora",
        "placeholder": "mensagem do commit: o que muda e por quê"
      },
      "ia": {
        "key": "changes:ia",
        "rotulo": "Refazer"
      },
      "curta": {
        "key": "changes:ia:curta",
        "rotulo": "Mais curta"
      },
      "iaTexto": "escrita pela IA a partir do diff do que vai no commit, no padrão dos últimos commits",
      "emendar": {
        "key": "changes:emendar",
        "rotulo": "(squash) Emendar o último commit",
        "ligado": false
      },
      "pushDepois": {
        "key": "changes:push-depois",
        "rotulo": "Push logo em seguida para origin/main",
        "ligado": true
      },
      "commit": {
        "key": "changes:commit",
        "rotulo": "Commit de 2 arquivos em main"
      }
    },
    "repouso": false,
    "corpo": {
      "tipo": "changes",
      "vista": "arquivos",
      "vistas": [
        {
          "key": "changes:vista:historico",
          "rotulo": "Histórico",
          "ligada": false,
          "selo": "↑2"
        },
        {
          "key": "changes:vista:arquivos",
          "rotulo": "Arquivos",
          "ligada": true,
          "selo": "6"
        },
        {
          "key": "changes:vista:arvore",
          "rotulo": "Files",
          "ligada": false
        },
        {
          "key": "changes:vista:worktrees",
          "rotulo": "Worktrees",
          "ligada": false,
          "selo": "0"
        }
      ],
      "secoes": [
        {
          "titulo": "No commit",
          "lado": "dentro",
          "n": 2,
          "mais": 85,
          "menos": 30,
          "todos": {
            "key": "changes:tirar-todos",
            "rotulo": "Tirar todos"
          },
          "arquivos": [
            {
              "caminho": "hooks/painel/dominio/visao.ts",
              "lado": "dentro",
              "dir": "hooks/painel/dominio/",
              "nome": "visao.ts",
              "marca": "M",
              "mais": 41,
              "menos": 12,
              "caixa": {
                "key": "changes:tirar:hooks/painel/dominio/visao.ts",
                "rotulo": "Tirar"
              },
              "key": "changes:abrir:dentro:hooks/painel/dominio/visao.ts",
              "descartar": {
                "key": "changes:descartar:dentro:hooks/painel/dominio/visao.ts",
                "rotulo": "Descartar"
              },
              "aberto": false
            },
            {
              "caminho": "hooks/visao.test.ts",
              "lado": "dentro",
              "dir": "hooks/",
              "nome": "visao.test.ts",
              "marca": "M",
              "mais": 44,
              "menos": 18,
              "caixa": {
                "key": "changes:tirar:hooks/visao.test.ts",
                "rotulo": "Tirar"
              },
              "key": "changes:abrir:dentro:hooks/visao.test.ts",
              "descartar": {
                "key": "changes:descartar:dentro:hooks/visao.test.ts",
                "rotulo": "Descartar"
              },
              "aberto": false
            }
          ]
        },
        {
          "titulo": "Fora do commit",
          "lado": "fora",
          "n": 4,
          "mais": 93,
          "menos": 3,
          "todos": {
            "key": "changes:por-todos",
            "rotulo": "Pôr todos"
          },
          "arquivos": [
            {
              "caminho": "hooks/painel/desenho/aba-changes.ts",
              "lado": "fora",
              "dir": "hooks/painel/desenho/",
              "nome": "aba-changes.ts",
              "marca": "N",
              "mais": 86,
              "menos": 0,
              "caixa": {
                "key": "changes:por:hooks/painel/desenho/aba-changes.ts",
                "rotulo": "Pôr"
              },
              "key": "changes:abrir:fora:hooks/painel/desenho/aba-changes.ts",
              "descartar": {
                "key": "changes:descartar:fora:hooks/painel/desenho/aba-changes.ts",
                "rotulo": "Descartar"
              },
              "aberto": false
            },
            {
              "caminho": "hooks/painel/features/nucleo.ts",
              "lado": "fora",
              "dir": "hooks/painel/features/",
              "nome": "nucleo.ts",
              "marca": "M",
              "mais": 3,
              "menos": 1,
              "caixa": {
                "key": "changes:por:hooks/painel/features/nucleo.ts",
                "rotulo": "Pôr"
              },
              "key": "changes:abrir:fora:hooks/painel/features/nucleo.ts",
              "descartar": {
                "key": "changes:descartar:fora:hooks/painel/features/nucleo.ts",
                "rotulo": "Descartar"
              },
              "aberto": true,
              "diff": [
                "@@ -112,5 +112,7 @@ registrarNucleo(on, ctx)\n   const desenhar = () => {\n-    $.ui.render(pane, desenharPane(estado))\n+    const arvore = desenharPane(estado)\n+    $.ui.render(pane, arvore)\n+    if (noHerdr) espelhar(arvore)\n   }"
              ],
              "copiar": {
                "key": "changes:copiar:fora:hooks/painel/features/nucleo.ts",
                "rotulo": "Copiar diff"
              }
            },
            {
              "caminho": ".claude-plugin/plugin.json",
              "lado": "fora",
              "dir": ".claude-plugin/",
              "nome": "plugin.json",
              "marca": "M",
              "mais": 1,
              "menos": 1,
              "caixa": {
                "key": "changes:por:.claude-plugin/plugin.json",
                "rotulo": "Pôr"
              },
              "key": "changes:abrir:fora:.claude-plugin/plugin.json",
              "descartar": {
                "key": "changes:descartar:fora:.claude-plugin/plugin.json",
                "rotulo": "Descartar"
              },
              "aberto": false
            },
            {
              "caminho": "GLOSSARY.md",
              "lado": "fora",
              "dir": "",
              "nome": "GLOSSARY.md",
              "marca": "M",
              "mais": 3,
              "menos": 1,
              "caixa": {
                "key": "changes:por:GLOSSARY.md",
                "rotulo": "Pôr"
              },
              "key": "changes:abrir:fora:GLOSSARY.md",
              "descartar": {
                "key": "changes:descartar:fora:GLOSSARY.md",
                "rotulo": "Descartar"
              },
              "antes": true,
              "aberto": false
            }
          ]
        }
      ],
      "commits": [],
      "worktrees": [],
      "repositorio": "skills-publico",
      "branch": {
        "nome": "main",
        "upstream": "origin/main",
        "frenteAtras": "↑2 ↓3",
        "ferramentas": [
          {
            "key": "changes:ir-commit",
            "rotulo": "Commit",
            "rodando": false,
            "selo": "6"
          },
          {
            "key": "changes:pull",
            "rotulo": "Pull",
            "rodando": false,
            "selo": "3"
          },
          {
            "key": "changes:push",
            "rotulo": "Push",
            "rodando": false,
            "selo": "2"
          },
          {
            "key": "changes:fetch",
            "rotulo": "Fetch",
            "rodando": false
          },
          {
            "key": "changes:nova",
            "rotulo": "Branch",
            "rodando": false
          },
          {
            "key": "changes:merge",
            "rotulo": "Merge",
            "rodando": false
          }
        ],
        "grupos": [
          {
            "key": "changes:grupo:branches",
            "rotulo": "⎇ Branches",
            "n": 3,
            "aberto": false
          },
          {
            "key": "changes:grupo:tags",
            "rotulo": "◆ Tags",
            "n": 2,
            "aberto": false
          },
          {
            "key": "changes:grupo:remotos",
            "rotulo": "☁ Remotos",
            "n": 3,
            "aberto": false
          }
        ],
        "refs": []
      }
    }
  },
  "changes-branches": {
    "v": 1,
    "aba": "codigo",
    "cabecalho": {
      "sobre": "Grill",
      "titulo": "Levar o painel da leva ao herdr-app",
      "tempo": "3m00s",
      "fase": {
        "texto": "grill · concluído",
        "estado": "fechada"
      }
    },
    "abas": [
      {
        "id": "resumo",
        "nome": "Resumo",
        "key": "aba:resumo"
      },
      {
        "id": "grill",
        "nome": "Grill",
        "key": "aba:grill"
      },
      {
        "id": "execucao",
        "nome": "Execução",
        "key": "aba:execucao"
      },
      {
        "id": "codigo",
        "nome": "Git",
        "key": "aba:codigo",
        "selo": "6"
      },
      {
        "id": "uso",
        "nome": "Uso",
        "key": "aba:uso"
      }
    ],
    "barra": null,
    "repouso": false,
    "corpo": {
      "tipo": "changes",
      "vista": "historico",
      "vistas": [
        {
          "key": "changes:vista:historico",
          "rotulo": "Histórico",
          "ligada": true,
          "selo": "↑2"
        },
        {
          "key": "changes:vista:arquivos",
          "rotulo": "Arquivos",
          "ligada": false,
          "selo": "6"
        },
        {
          "key": "changes:vista:arvore",
          "rotulo": "Files",
          "ligada": false
        },
        {
          "key": "changes:vista:worktrees",
          "rotulo": "Worktrees",
          "ligada": false,
          "selo": "0"
        }
      ],
      "secoes": [],
      "commits": [
        {
          "key": "changes:ver:7c1e9d4",
          "hash": "7c1e9d4",
          "grafo": "*",
          "antes": [],
          "assunto": "Calcula a visão da aba Changes num lugar só",
          "refs": [
            {
              "nome": "main",
              "tipo": "atual"
            }
          ],
          "autor": "Guilherme Gabriel",
          "quando": "há 4 min",
          "head": true,
          "porEnviar": true,
          "aberto": false
        },
        {
          "key": "changes:ver:2b80f6a",
          "hash": "2b80f6a",
          "grafo": "*",
          "antes": [],
          "assunto": "Troca a aba Código pela Changes no painel da leva",
          "refs": [],
          "autor": "Guilherme Gabriel",
          "quando": "há 30 min",
          "head": false,
          "porEnviar": true,
          "aberto": false
        },
        {
          "key": "changes:ver:a913c0e",
          "hash": "a913c0e",
          "grafo": "| *",
          "antes": [],
          "assunto": "Testa a grill-tela com o histórico de grills",
          "refs": [
            {
              "nome": "origin/grill-tela-historico",
              "tipo": "remoto"
            },
            {
              "nome": "grill-tela-historico",
              "tipo": "local"
            }
          ],
          "autor": "Guilherme Gabriel",
          "quando": "há 3 h",
          "head": false,
          "porEnviar": false,
          "aberto": false
        },
        {
          "key": "changes:ver:f21f43e",
          "hash": "f21f43e",
          "grafo": "*",
          "antes": [
            "|/"
          ],
          "assunto": "Leva ao glossário a barra de ação e as cinco abas do painel da leva",
          "refs": [
            {
              "nome": "origin/main",
              "tipo": "remoto"
            },
            {
              "nome": "1.25.0",
              "tipo": "tag"
            }
          ],
          "autor": "Guilherme Gabriel",
          "quando": "há 20 h",
          "head": false,
          "porEnviar": false,
          "aberto": false
        },
        {
          "key": "changes:ver:d5b3517",
          "hash": "d5b3517",
          "grafo": "*",
          "antes": [],
          "assunto": "Reorganiza o painel da leva em cinco abas, com o Resumo numa tela e a barra de ação",
          "refs": [],
          "autor": "Guilherme Gabriel",
          "quando": "há 22 h",
          "head": false,
          "porEnviar": false,
          "aberto": false
        }
      ],
      "worktrees": [],
      "repositorio": "skills-publico",
      "branch": {
        "nome": "main",
        "upstream": "origin/main",
        "frenteAtras": "↑2 ↓3",
        "ferramentas": [
          {
            "key": "changes:ir-commit",
            "rotulo": "Commit",
            "rodando": false,
            "selo": "6"
          },
          {
            "key": "changes:pull",
            "rotulo": "Pull",
            "rodando": false,
            "selo": "3"
          },
          {
            "key": "changes:push",
            "rotulo": "Push",
            "rodando": false,
            "selo": "2"
          },
          {
            "key": "changes:fetch",
            "rotulo": "Fetch",
            "rodando": false
          },
          {
            "key": "changes:nova",
            "rotulo": "Branch",
            "rodando": false
          },
          {
            "key": "changes:merge",
            "rotulo": "Merge",
            "rodando": false
          }
        ],
        "aviso": {
          "tipo": "ok",
          "titulo": "Fetch feito",
          "texto": "From github.com:macrex/skills-publico\n   d5b3517..9a0b1c2  main -> origin/main",
          "fechar": {
            "key": "changes:aviso",
            "rotulo": "Fechar"
          }
        },
        "nova": {
          "campo": {
            "key": "changes:nova:nome",
            "valor": "changes-completo",
            "placeholder": "nome da branch nova"
          },
          "de": "grill-tela-historico",
          "criar": {
            "key": "changes:criar",
            "rotulo": "Criar branch"
          },
          "cancelar": {
            "key": "changes:nova",
            "rotulo": "Cancelar"
          }
        },
        "grupos": [
          {
            "key": "changes:grupo:branches",
            "rotulo": "⎇ Branches",
            "n": 3,
            "aberto": true
          },
          {
            "key": "changes:grupo:tags",
            "rotulo": "◆ Tags",
            "n": 2,
            "aberto": false
          },
          {
            "key": "changes:grupo:remotos",
            "rotulo": "☁ Remotos",
            "n": 3,
            "aberto": false
          }
        ],
        "refs": [
          {
            "key": "changes:ref:branch:main",
            "nome": "main",
            "atual": true,
            "texto": "3↓ 2↑"
          },
          {
            "key": "changes:ref:branch:grill-tela-historico",
            "nome": "grill-tela-historico",
            "atual": false,
            "texto": "4↓ 1↑",
            "menu": [
              {
                "key": "changes:checkout:branch:grill-tela-historico",
                "rotulo": "Checkout de grill-tela-historico"
              },
              {
                "key": "changes:merge-de:grill-tela-historico",
                "rotulo": "Merge de grill-tela-historico em main"
              },
              {
                "key": "changes:nova-de:grill-tela-historico",
                "rotulo": "Nova branch a partir de grill-tela-historico"
              }
            ]
          },
          {
            "key": "changes:ref:branch:image-preview-linux",
            "nome": "image-preview-linux",
            "atual": false,
            "texto": "12↓"
          }
        ]
      },
      "filtros": {
        "todas": {
          "key": "changes:todas",
          "rotulo": "Todas as branches",
          "ligado": false
        },
        "busca": {
          "key": "changes:busca",
          "valor": "",
          "placeholder": "buscar na mensagem, no autor ou no hash",
          "dono": ""
        }
      },
      "grafo": {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"34\" height=\"140\" viewBox=\"0 0 34 140\"><path d=\"M10 14V42\" stroke=\"#7aa2f7\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M10 42V70\" stroke=\"#7aa2f7\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M10 70V98\" stroke=\"#7aa2f7\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M24 70C24 84 10 84 10 98\" stroke=\"#9ece6a\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M10 98V126\" stroke=\"#7aa2f7\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M10 126V140\" stroke=\"#7aa2f7\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/><circle cx=\"10\" cy=\"14\" r=\"5\" fill=\"#1f2335\" stroke=\"#c0caf5\" stroke-width=\"2\"/><circle cx=\"10\" cy=\"42\" r=\"4.5\" fill=\"#7aa2f7\"/><circle cx=\"24\" cy=\"70\" r=\"4.5\" fill=\"#9ece6a\"/><circle cx=\"10\" cy=\"98\" r=\"4.5\" fill=\"#7aa2f7\"/><circle cx=\"10\" cy=\"126\" r=\"4.5\" fill=\"#7aa2f7\"/></svg>",
        "arquivo": "grafo-43516ba3.svg",
        "largura": 34,
        "linha": 28
      }
    }
  },
  "changes-conflito": {
    "v": 1,
    "aba": "codigo",
    "cabecalho": {
      "sobre": "Grill",
      "titulo": "Levar o painel da leva ao herdr-app",
      "tempo": "3m00s",
      "fase": {
        "texto": "grill · concluído",
        "estado": "fechada"
      }
    },
    "abas": [
      {
        "id": "resumo",
        "nome": "Resumo",
        "key": "aba:resumo"
      },
      {
        "id": "grill",
        "nome": "Grill",
        "key": "aba:grill"
      },
      {
        "id": "execucao",
        "nome": "Execução",
        "key": "aba:execucao"
      },
      {
        "id": "codigo",
        "nome": "Git",
        "key": "aba:codigo",
        "selo": "6"
      },
      {
        "id": "uso",
        "nome": "Uso",
        "key": "aba:uso"
      }
    ],
    "barra": {
      "tipo": "commit",
      "mensagem": {
        "key": "changes:mensagem",
        "valor": "",
        "placeholder": "mensagem do commit: o que muda e por quê"
      },
      "ia": {
        "key": "changes:ia",
        "rotulo": "Escrever com IA"
      },
      "emendar": {
        "key": "changes:emendar",
        "rotulo": "(squash) Emendar o último commit",
        "ligado": false
      },
      "pushDepois": {
        "key": "changes:push-depois",
        "rotulo": "Push logo em seguida para origin/main",
        "ligado": false
      },
      "falta": "escreva a mensagem do commit"
    },
    "repouso": false,
    "corpo": {
      "tipo": "changes",
      "vista": "arquivos",
      "vistas": [
        {
          "key": "changes:vista:historico",
          "rotulo": "Histórico",
          "ligada": false,
          "selo": "↑2"
        },
        {
          "key": "changes:vista:arquivos",
          "rotulo": "Arquivos",
          "ligada": true,
          "selo": "7"
        },
        {
          "key": "changes:vista:arvore",
          "rotulo": "Files",
          "ligada": false
        },
        {
          "key": "changes:vista:worktrees",
          "rotulo": "Worktrees",
          "ligada": false,
          "selo": "0"
        }
      ],
      "secoes": [
        {
          "titulo": "No commit",
          "lado": "dentro",
          "n": 2,
          "mais": 85,
          "menos": 30,
          "todos": {
            "key": "changes:tirar-todos",
            "rotulo": "Tirar todos"
          },
          "arquivos": [
            {
              "caminho": "hooks/painel/dominio/visao.ts",
              "lado": "dentro",
              "dir": "hooks/painel/dominio/",
              "nome": "visao.ts",
              "marca": "M",
              "mais": 41,
              "menos": 12,
              "caixa": {
                "key": "changes:tirar:hooks/painel/dominio/visao.ts",
                "rotulo": "Tirar"
              },
              "key": "changes:abrir:dentro:hooks/painel/dominio/visao.ts",
              "descartar": {
                "key": "changes:descartar:dentro:hooks/painel/dominio/visao.ts",
                "rotulo": "Descartar"
              },
              "aberto": false
            },
            {
              "caminho": "hooks/visao.test.ts",
              "lado": "dentro",
              "dir": "hooks/",
              "nome": "visao.test.ts",
              "marca": "M",
              "mais": 44,
              "menos": 18,
              "caixa": {
                "key": "changes:tirar:hooks/visao.test.ts",
                "rotulo": "Tirar"
              },
              "key": "changes:abrir:dentro:hooks/visao.test.ts",
              "descartar": {
                "key": "changes:descartar:dentro:hooks/visao.test.ts",
                "rotulo": "Descartar"
              },
              "aberto": false
            }
          ]
        },
        {
          "titulo": "Fora do commit",
          "lado": "fora",
          "n": 5,
          "mais": 105,
          "menos": 6,
          "todos": {
            "key": "changes:por-todos",
            "rotulo": "Pôr todos"
          },
          "arquivos": [
            {
              "caminho": "hooks/painel/desenho/aba-changes.ts",
              "lado": "fora",
              "dir": "hooks/painel/desenho/",
              "nome": "aba-changes.ts",
              "marca": "N",
              "mais": 86,
              "menos": 0,
              "caixa": {
                "key": "changes:por:hooks/painel/desenho/aba-changes.ts",
                "rotulo": "Pôr"
              },
              "key": "changes:abrir:fora:hooks/painel/desenho/aba-changes.ts",
              "descartar": {
                "key": "changes:descartar:fora:hooks/painel/desenho/aba-changes.ts",
                "rotulo": "Descartar"
              },
              "aberto": false
            },
            {
              "caminho": "hooks/painel/features/nucleo.ts",
              "lado": "fora",
              "dir": "hooks/painel/features/",
              "nome": "nucleo.ts",
              "marca": "M",
              "mais": 3,
              "menos": 1,
              "caixa": {
                "key": "changes:por:hooks/painel/features/nucleo.ts",
                "rotulo": "Pôr"
              },
              "key": "changes:abrir:fora:hooks/painel/features/nucleo.ts",
              "descartar": {
                "key": "changes:descartar:fora:hooks/painel/features/nucleo.ts",
                "rotulo": "Descartar"
              },
              "aberto": false
            },
            {
              "caminho": ".claude-plugin/plugin.json",
              "lado": "fora",
              "dir": ".claude-plugin/",
              "nome": "plugin.json",
              "marca": "M",
              "mais": 1,
              "menos": 1,
              "caixa": {
                "key": "changes:por:.claude-plugin/plugin.json",
                "rotulo": "Pôr"
              },
              "key": "changes:abrir:fora:.claude-plugin/plugin.json",
              "descartar": {
                "key": "changes:descartar:fora:.claude-plugin/plugin.json",
                "rotulo": "Descartar"
              },
              "aberto": false
            },
            {
              "caminho": "GLOSSARY.md",
              "lado": "fora",
              "dir": "",
              "nome": "GLOSSARY.md",
              "marca": "M",
              "mais": 3,
              "menos": 1,
              "caixa": {
                "key": "changes:por:GLOSSARY.md",
                "rotulo": "Pôr"
              },
              "key": "changes:abrir:fora:GLOSSARY.md",
              "descartar": {
                "key": "changes:descartar:fora:GLOSSARY.md",
                "rotulo": "Descartar"
              },
              "antes": true,
              "aberto": false
            },
            {
              "caminho": "plugins/image-preview/hooks/image-preview.ts",
              "lado": "fora",
              "dir": "plugins/image-preview/hooks/",
              "nome": "image-preview.ts",
              "marca": "U",
              "mais": 12,
              "menos": 3,
              "caixa": {
                "key": "changes:por:plugins/image-preview/hooks/image-preview.ts",
                "rotulo": "Pôr"
              },
              "key": "changes:abrir:fora:plugins/image-preview/hooks/image-preview.ts",
              "descartar": {
                "key": "changes:descartar:fora:plugins/image-preview/hooks/image-preview.ts",
                "rotulo": "Descartar"
              },
              "aberto": false
            }
          ]
        }
      ],
      "commits": [],
      "worktrees": [],
      "repositorio": "skills-publico",
      "branch": {
        "nome": "main",
        "upstream": "origin/main",
        "frenteAtras": "↑2 ↓3",
        "ferramentas": [
          {
            "key": "changes:ir-commit",
            "rotulo": "Commit",
            "rodando": false,
            "selo": "7"
          },
          {
            "key": "changes:pull",
            "rotulo": "Pull",
            "rodando": false,
            "selo": "3"
          },
          {
            "key": "changes:push",
            "rotulo": "Push",
            "rodando": false,
            "selo": "2"
          },
          {
            "key": "changes:fetch",
            "rotulo": "Fetch",
            "rodando": false
          },
          {
            "key": "changes:nova",
            "rotulo": "Branch",
            "rodando": false
          },
          {
            "key": "changes:merge",
            "rotulo": "Merge",
            "rodando": false
          }
        ],
        "aviso": {
          "tipo": "erro",
          "titulo": "Merge com conflito",
          "texto": "CONFLITO em plugins/image-preview/hooks/image-preview.ts\nResolva o conflito no arquivo e faça o commit, ou desfaça com git merge --abort.",
          "fechar": {
            "key": "changes:aviso",
            "rotulo": "Fechar"
          },
          "ia": {
            "key": "changes:ia-conflito",
            "rotulo": "✦ Resolver com IA"
          }
        },
        "grupos": [
          {
            "key": "changes:grupo:branches",
            "rotulo": "⎇ Branches",
            "n": 3,
            "aberto": false
          },
          {
            "key": "changes:grupo:tags",
            "rotulo": "◆ Tags",
            "n": 2,
            "aberto": false
          },
          {
            "key": "changes:grupo:remotos",
            "rotulo": "☁ Remotos",
            "n": 3,
            "aberto": true
          }
        ],
        "refs": [
          {
            "key": "changes:ref:remoto:origin/grill-tela-historico",
            "nome": "origin/grill-tela-historico",
            "atual": false
          },
          {
            "key": "changes:ref:remoto:origin/image-preview-linux",
            "nome": "origin/image-preview-linux",
            "atual": false
          },
          {
            "key": "changes:ref:remoto:origin/main",
            "nome": "origin/main",
            "atual": false
          }
        ]
      }
    }
  },
  "changes-ia": {
    "v": 1,
    "aba": "codigo",
    "cabecalho": {
      "sobre": "Grill",
      "titulo": "Levar o painel da leva ao herdr-app",
      "tempo": "3m00s",
      "fase": {
        "texto": "grill · concluído",
        "estado": "fechada"
      }
    },
    "abas": [
      {
        "id": "resumo",
        "nome": "Resumo",
        "key": "aba:resumo"
      },
      {
        "id": "grill",
        "nome": "Grill",
        "key": "aba:grill"
      },
      {
        "id": "execucao",
        "nome": "Execução",
        "key": "aba:execucao"
      },
      {
        "id": "codigo",
        "nome": "Git",
        "key": "aba:codigo",
        "selo": "6"
      },
      {
        "id": "uso",
        "nome": "Uso",
        "key": "aba:uso"
      }
    ],
    "barra": null,
    "repouso": false,
    "corpo": {
      "tipo": "changes",
      "vista": "historico",
      "vistas": [
        {
          "key": "changes:vista:historico",
          "rotulo": "Histórico",
          "ligada": true,
          "selo": "↑2"
        },
        {
          "key": "changes:vista:arquivos",
          "rotulo": "Arquivos",
          "ligada": false,
          "selo": "6"
        },
        {
          "key": "changes:vista:arvore",
          "rotulo": "Files",
          "ligada": false
        },
        {
          "key": "changes:vista:worktrees",
          "rotulo": "Worktrees",
          "ligada": false,
          "selo": "0"
        }
      ],
      "secoes": [],
      "commits": [
        {
          "key": "changes:ver:7c1e9d4",
          "hash": "7c1e9d4",
          "grafo": "*",
          "antes": [],
          "assunto": "Calcula a visão da aba Changes num lugar só",
          "refs": [
            {
              "nome": "main",
              "tipo": "atual"
            }
          ],
          "autor": "Guilherme Gabriel",
          "quando": "há 4 min",
          "head": true,
          "porEnviar": true,
          "aberto": false
        },
        {
          "key": "changes:ver:2b80f6a",
          "hash": "2b80f6a",
          "grafo": "*",
          "antes": [],
          "assunto": "Troca a aba Código pela Changes no painel da leva",
          "refs": [],
          "autor": "Guilherme Gabriel",
          "quando": "há 30 min",
          "head": false,
          "porEnviar": true,
          "aberto": false
        },
        {
          "key": "changes:ver:a913c0e",
          "hash": "a913c0e",
          "grafo": "| *",
          "antes": [],
          "assunto": "Testa a grill-tela com o histórico de grills",
          "refs": [
            {
              "nome": "origin/grill-tela-historico",
              "tipo": "remoto"
            },
            {
              "nome": "grill-tela-historico",
              "tipo": "local"
            }
          ],
          "autor": "Guilherme Gabriel",
          "quando": "há 3 h",
          "head": false,
          "porEnviar": false,
          "aberto": false
        },
        {
          "key": "changes:ver:f21f43e",
          "hash": "f21f43e",
          "grafo": "*",
          "antes": [
            "|/"
          ],
          "assunto": "Leva ao glossário a barra de ação e as cinco abas do painel da leva",
          "refs": [
            {
              "nome": "origin/main",
              "tipo": "remoto"
            },
            {
              "nome": "1.25.0",
              "tipo": "tag"
            }
          ],
          "autor": "Guilherme Gabriel",
          "quando": "há 20 h",
          "head": false,
          "porEnviar": false,
          "aberto": false
        },
        {
          "key": "changes:ver:d5b3517",
          "hash": "d5b3517",
          "grafo": "*",
          "antes": [],
          "assunto": "Reorganiza o painel da leva em cinco abas, com o Resumo numa tela e a barra de ação",
          "refs": [],
          "autor": "Guilherme Gabriel",
          "quando": "há 22 h",
          "head": false,
          "porEnviar": false,
          "aberto": false
        }
      ],
      "worktrees": [],
      "repositorio": "skills-publico",
      "branch": {
        "nome": "main",
        "upstream": "origin/main",
        "frenteAtras": "↑2 ↓3",
        "ferramentas": [
          {
            "key": "changes:ir-commit",
            "rotulo": "Commit",
            "rodando": false,
            "selo": "6"
          },
          {
            "key": "changes:pull",
            "rotulo": "Pull",
            "rodando": false,
            "selo": "3"
          },
          {
            "key": "changes:push",
            "rotulo": "Push",
            "rodando": false,
            "selo": "2"
          },
          {
            "key": "changes:fetch",
            "rotulo": "Fetch",
            "rodando": false
          },
          {
            "key": "changes:nova",
            "rotulo": "Branch",
            "rodando": false
          },
          {
            "key": "changes:merge",
            "rotulo": "Merge",
            "rodando": false
          }
        ],
        "aviso": {
          "tipo": "erro",
          "titulo": "Merge com conflito",
          "texto": "CONFLITO em plugins/image-preview/hooks/image-preview.ts",
          "fechar": {
            "key": "changes:aviso",
            "rotulo": "Fechar"
          },
          "enviado": {
            "titulo": "✦ Enviado ao terminal",
            "texto": "o agente já está resolvendo o conflito; ele mostra os arquivos resolvidos antes do commit do merge",
            "pedido": "Resolva o conflito do merge de origin/image-preview-linux em main no repositório skills-publico.\nO git parou com conflito em: plugins/image-preview/hooks/image-preview.ts.\nLeia os marcadores <<<<<<< ======= >>>>>>> de cada arquivo e veja o que cada lado mudou (git log --merge -p -- <arquivo>); junte as duas intenções, sem perder nenhuma, rode os testes que cobrem esses arquivos e faça o git add de cada arquivo resolvido.\nNão faça o commit do merge: me mostre os arquivos resolvidos e o porquê de cada escolha antes."
          }
        },
        "merge": {
          "texto": "Merge em main de",
          "opcoes": [
            {
              "key": "changes:merge-de:grill-tela-historico",
              "rotulo": "grill-tela-historico"
            },
            {
              "key": "changes:merge-de:image-preview-linux",
              "rotulo": "image-preview-linux"
            },
            {
              "key": "changes:merge-de:origin/grill-tela-historico",
              "rotulo": "origin/grill-tela-historico"
            },
            {
              "key": "changes:merge-de:origin/image-preview-linux",
              "rotulo": "origin/image-preview-linux"
            },
            {
              "key": "changes:merge-de:origin/main",
              "rotulo": "origin/main"
            }
          ],
          "cancelar": {
            "key": "changes:merge",
            "rotulo": "Cancelar"
          }
        },
        "grupos": [
          {
            "key": "changes:grupo:branches",
            "rotulo": "⎇ Branches",
            "n": 3,
            "aberto": false
          },
          {
            "key": "changes:grupo:tags",
            "rotulo": "◆ Tags",
            "n": 2,
            "aberto": false
          },
          {
            "key": "changes:grupo:remotos",
            "rotulo": "☁ Remotos",
            "n": 3,
            "aberto": false
          }
        ],
        "refs": []
      },
      "filtros": {
        "todas": {
          "key": "changes:todas",
          "rotulo": "Todas as branches",
          "ligado": false
        },
        "busca": {
          "key": "changes:busca",
          "valor": "",
          "placeholder": "buscar na mensagem, no autor ou no hash",
          "dono": ""
        }
      },
      "grafo": {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"34\" height=\"140\" viewBox=\"0 0 34 140\"><path d=\"M10 14V42\" stroke=\"#7aa2f7\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M10 42V70\" stroke=\"#7aa2f7\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M10 70V98\" stroke=\"#7aa2f7\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M24 70C24 84 10 84 10 98\" stroke=\"#9ece6a\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M10 98V126\" stroke=\"#7aa2f7\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M10 126V140\" stroke=\"#7aa2f7\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/><circle cx=\"10\" cy=\"14\" r=\"5\" fill=\"#1f2335\" stroke=\"#c0caf5\" stroke-width=\"2\"/><circle cx=\"10\" cy=\"42\" r=\"4.5\" fill=\"#7aa2f7\"/><circle cx=\"24\" cy=\"70\" r=\"4.5\" fill=\"#9ece6a\"/><circle cx=\"10\" cy=\"98\" r=\"4.5\" fill=\"#7aa2f7\"/><circle cx=\"10\" cy=\"126\" r=\"4.5\" fill=\"#7aa2f7\"/></svg>",
        "arquivo": "grafo-43516ba3.svg",
        "largura": 34,
        "linha": 28
      }
    }
  },
  "changes-files": {
    "v": 1,
    "aba": "codigo",
    "cabecalho": {
      "sobre": "Grill",
      "titulo": "Levar o painel da leva ao herdr-app",
      "tempo": "3m00s",
      "fase": {
        "texto": "grill · concluído",
        "estado": "fechada"
      }
    },
    "abas": [
      {
        "id": "resumo",
        "nome": "Resumo",
        "key": "aba:resumo"
      },
      {
        "id": "grill",
        "nome": "Grill",
        "key": "aba:grill"
      },
      {
        "id": "execucao",
        "nome": "Execução",
        "key": "aba:execucao"
      },
      {
        "id": "codigo",
        "nome": "Git",
        "key": "aba:codigo",
        "selo": "6"
      },
      {
        "id": "uso",
        "nome": "Uso",
        "key": "aba:uso"
      }
    ],
    "barra": null,
    "repouso": false,
    "corpo": {
      "tipo": "codigo",
      "repositorio": "skills-publico",
      "semGit": false,
      "alteradosTexto": "6 alterados de 214 arquivos",
      "mais": 184,
      "menos": 34,
      "filtro": {
        "key": "arvore:filtro",
        "valor": "",
        "placeholder": "filtrar pelo caminho"
      },
      "soAlterados": {
        "key": "arvore:alterados",
        "rotulo": "Só alterados",
        "ligado": true
      },
      "linhas": [
        {
          "caminho": ".claude-plugin/",
          "nome": ".claude-plugin/",
          "nivel": 0,
          "pasta": true,
          "key": "no:.claude-plugin/",
          "aberta": true
        },
        {
          "caminho": ".claude-plugin/plugin.json",
          "nome": "plugin.json",
          "nivel": 1,
          "pasta": false,
          "key": "no:.claude-plugin/plugin.json",
          "marca": "M",
          "mais": 1,
          "menos": 1,
          "aberto": false
        },
        {
          "caminho": "hooks/",
          "nome": "hooks/",
          "nivel": 0,
          "pasta": true,
          "key": "no:hooks/",
          "aberta": true
        },
        {
          "caminho": "hooks/painel/",
          "nome": "painel/",
          "nivel": 1,
          "pasta": true,
          "key": "no:hooks/painel/",
          "aberta": true
        },
        {
          "caminho": "hooks/painel/desenho/",
          "nome": "desenho/",
          "nivel": 2,
          "pasta": true,
          "key": "no:hooks/painel/desenho/",
          "aberta": true
        },
        {
          "caminho": "hooks/painel/desenho/espelho.ts",
          "nome": "espelho.ts",
          "nivel": 3,
          "pasta": false,
          "key": "no:hooks/painel/desenho/espelho.ts",
          "marca": "N",
          "mais": 86,
          "menos": 0,
          "aberto": false
        },
        {
          "caminho": "hooks/painel/features/",
          "nome": "features/",
          "nivel": 2,
          "pasta": true,
          "key": "no:hooks/painel/features/",
          "aberta": true
        },
        {
          "caminho": "hooks/painel/features/fora-do-pane.ts",
          "nome": "fora-do-pane.ts",
          "nivel": 3,
          "pasta": false,
          "key": "no:hooks/painel/features/fora-do-pane.ts",
          "marca": "M",
          "mais": 41,
          "menos": 12,
          "aberto": false
        },
        {
          "caminho": "hooks/painel/features/nucleo.ts",
          "nome": "nucleo.ts",
          "nivel": 3,
          "pasta": false,
          "key": "no:hooks/painel/features/nucleo.ts",
          "marca": "M",
          "mais": 3,
          "menos": 1,
          "aberto": false
        },
        {
          "caminho": "hooks/painel/estado.ts",
          "nome": "estado.ts",
          "nivel": 2,
          "pasta": false,
          "key": "no:hooks/painel/estado.ts",
          "marca": "M",
          "mais": 9,
          "menos": 2,
          "aberto": false
        },
        {
          "caminho": "hooks/painel.test.ts",
          "nome": "painel.test.ts",
          "nivel": 1,
          "pasta": false,
          "key": "no:hooks/painel.test.ts",
          "marca": "M",
          "mais": 44,
          "menos": 18,
          "aberto": false
        }
      ],
      "vistas": [
        {
          "key": "changes:vista:historico",
          "rotulo": "Histórico",
          "ligada": false,
          "selo": "↑2"
        },
        {
          "key": "changes:vista:arquivos",
          "rotulo": "Arquivos",
          "ligada": false,
          "selo": "6"
        },
        {
          "key": "changes:vista:arvore",
          "rotulo": "Files",
          "ligada": true
        },
        {
          "key": "changes:vista:worktrees",
          "rotulo": "Worktrees",
          "ligada": false,
          "selo": "0"
        }
      ],
      "branch": {
        "nome": "main",
        "upstream": "origin/main",
        "frenteAtras": "↑2 ↓3",
        "ferramentas": [
          {
            "key": "changes:ir-commit",
            "rotulo": "Commit",
            "rodando": false,
            "selo": "6"
          },
          {
            "key": "changes:pull",
            "rotulo": "Pull",
            "rodando": false,
            "selo": "3"
          },
          {
            "key": "changes:push",
            "rotulo": "Push",
            "rodando": false,
            "selo": "2"
          },
          {
            "key": "changes:fetch",
            "rotulo": "Fetch",
            "rodando": false
          },
          {
            "key": "changes:nova",
            "rotulo": "Branch",
            "rodando": false
          },
          {
            "key": "changes:merge",
            "rotulo": "Merge",
            "rodando": false
          }
        ],
        "grupos": [
          {
            "key": "changes:grupo:branches",
            "rotulo": "⎇ Branches",
            "n": 3,
            "aberto": false
          },
          {
            "key": "changes:grupo:tags",
            "rotulo": "◆ Tags",
            "n": 2,
            "aberto": false
          },
          {
            "key": "changes:grupo:remotos",
            "rotulo": "☁ Remotos",
            "n": 3,
            "aberto": false
          }
        ],
        "refs": []
      }
    }
  },
  "changes-commit": {
    "v": 1,
    "aba": "codigo",
    "cabecalho": {
      "sobre": "Grill",
      "titulo": "Levar o painel da leva ao herdr-app",
      "tempo": "3m00s",
      "fase": {
        "texto": "grill · concluído",
        "estado": "fechada"
      }
    },
    "abas": [
      {
        "id": "resumo",
        "nome": "Resumo",
        "key": "aba:resumo"
      },
      {
        "id": "grill",
        "nome": "Grill",
        "key": "aba:grill"
      },
      {
        "id": "execucao",
        "nome": "Execução",
        "key": "aba:execucao"
      },
      {
        "id": "codigo",
        "nome": "Git",
        "key": "aba:codigo",
        "selo": "6"
      },
      {
        "id": "uso",
        "nome": "Uso",
        "key": "aba:uso"
      }
    ],
    "barra": null,
    "repouso": false,
    "corpo": {
      "tipo": "changes",
      "vista": "historico",
      "vistas": [
        {
          "key": "changes:vista:historico",
          "rotulo": "Histórico",
          "ligada": true,
          "selo": "↑2"
        },
        {
          "key": "changes:vista:arquivos",
          "rotulo": "Arquivos",
          "ligada": false,
          "selo": "6"
        },
        {
          "key": "changes:vista:arvore",
          "rotulo": "Files",
          "ligada": false
        },
        {
          "key": "changes:vista:worktrees",
          "rotulo": "Worktrees",
          "ligada": false,
          "selo": "0"
        }
      ],
      "secoes": [],
      "commits": [
        {
          "key": "changes:ver:7c1e9d4",
          "hash": "7c1e9d4",
          "grafo": "*",
          "antes": [],
          "assunto": "Calcula a visão da aba Changes num lugar só",
          "refs": [
            {
              "nome": "main",
              "tipo": "atual"
            }
          ],
          "autor": "Guilherme Gabriel",
          "quando": "há 4 min",
          "head": true,
          "porEnviar": true,
          "aberto": true
        },
        {
          "key": "changes:ver:2b80f6a",
          "hash": "2b80f6a",
          "grafo": "*",
          "antes": [],
          "assunto": "Troca a aba Código pela Changes no painel da leva",
          "refs": [],
          "autor": "Guilherme Gabriel",
          "quando": "há 30 min",
          "head": false,
          "porEnviar": true,
          "aberto": false
        },
        {
          "key": "changes:ver:a913c0e",
          "hash": "a913c0e",
          "grafo": "| *",
          "antes": [],
          "assunto": "Testa a grill-tela com o histórico de grills",
          "refs": [
            {
              "nome": "origin/grill-tela-historico",
              "tipo": "remoto"
            },
            {
              "nome": "grill-tela-historico",
              "tipo": "local"
            }
          ],
          "autor": "Guilherme Gabriel",
          "quando": "há 3 h",
          "head": false,
          "porEnviar": false,
          "aberto": false
        },
        {
          "key": "changes:ver:f21f43e",
          "hash": "f21f43e",
          "grafo": "*",
          "antes": [
            "|/"
          ],
          "assunto": "Leva ao glossário a barra de ação e as cinco abas do painel da leva",
          "refs": [
            {
              "nome": "origin/main",
              "tipo": "remoto"
            },
            {
              "nome": "1.25.0",
              "tipo": "tag"
            }
          ],
          "autor": "Guilherme Gabriel",
          "quando": "há 20 h",
          "head": false,
          "porEnviar": false,
          "aberto": false
        },
        {
          "key": "changes:ver:d5b3517",
          "hash": "d5b3517",
          "grafo": "*",
          "antes": [],
          "assunto": "Reorganiza o painel da leva em cinco abas, com o Resumo numa tela e a barra de ação",
          "refs": [],
          "autor": "Guilherme Gabriel",
          "quando": "há 22 h",
          "head": false,
          "porEnviar": false,
          "aberto": false
        }
      ],
      "worktrees": [],
      "repositorio": "skills-publico",
      "branch": {
        "nome": "main",
        "upstream": "origin/main",
        "frenteAtras": "↑2 ↓3",
        "ferramentas": [
          {
            "key": "changes:ir-commit",
            "rotulo": "Commit",
            "rodando": false,
            "selo": "6"
          },
          {
            "key": "changes:pull",
            "rotulo": "Pull…",
            "rodando": true
          },
          {
            "key": "changes:push",
            "rotulo": "Push",
            "rodando": false,
            "selo": "2"
          },
          {
            "key": "changes:fetch",
            "rotulo": "Fetch",
            "rodando": false
          },
          {
            "key": "changes:nova",
            "rotulo": "Branch",
            "rodando": false
          },
          {
            "key": "changes:merge",
            "rotulo": "Merge",
            "rodando": false
          }
        ],
        "grupos": [
          {
            "key": "changes:grupo:branches",
            "rotulo": "⎇ Branches",
            "n": 3,
            "aberto": false
          },
          {
            "key": "changes:grupo:tags",
            "rotulo": "◆ Tags",
            "n": 2,
            "aberto": true
          },
          {
            "key": "changes:grupo:remotos",
            "rotulo": "☁ Remotos",
            "n": 3,
            "aberto": false
          }
        ],
        "refs": [
          {
            "key": "changes:ref:tag:1.24.0",
            "nome": "1.24.0",
            "atual": false
          },
          {
            "key": "changes:ref:tag:1.25.0",
            "nome": "1.25.0",
            "atual": false
          }
        ]
      },
      "filtros": {
        "todas": {
          "key": "changes:todas",
          "rotulo": "Todas as branches",
          "ligado": false
        },
        "busca": {
          "key": "changes:busca",
          "valor": "",
          "placeholder": "buscar na mensagem, no autor ou no hash",
          "dono": ""
        }
      },
      "grafo": {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"34\" height=\"140\" viewBox=\"0 0 34 140\"><path d=\"M10 14V42\" stroke=\"#7aa2f7\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M10 42V70\" stroke=\"#7aa2f7\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M10 70V98\" stroke=\"#7aa2f7\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M24 70C24 84 10 84 10 98\" stroke=\"#9ece6a\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M10 98V126\" stroke=\"#7aa2f7\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M10 126V140\" stroke=\"#7aa2f7\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/><circle cx=\"10\" cy=\"14\" r=\"5\" fill=\"#1f2335\" stroke=\"#c0caf5\" stroke-width=\"2\"/><circle cx=\"10\" cy=\"42\" r=\"4.5\" fill=\"#7aa2f7\"/><circle cx=\"24\" cy=\"70\" r=\"4.5\" fill=\"#9ece6a\"/><circle cx=\"10\" cy=\"98\" r=\"4.5\" fill=\"#7aa2f7\"/><circle cx=\"10\" cy=\"126\" r=\"4.5\" fill=\"#7aa2f7\"/></svg>",
        "arquivo": "grafo-43516ba3.svg",
        "largura": 34,
        "linha": 28
      },
      "commit": {
        "hash": "7c1e9d4a0b2c3d4e5f60718293a4b5c6d7e8f901",
        "pais": "2b80f6a",
        "autor": "Guilherme Gabriel <guilherme@example.com>",
        "quando": "há 4 min",
        "refs": "main",
        "assunto": "Calcula a visão da aba Changes num lugar só",
        "corpo": "O desenho do pane e o do herdr-app liam o git cada um do seu jeito; agora os dois leem a mesma visão.",
        "arquivos": [
          {
            "key": "changes:ver-arquivo:hooks/painel/dominio/visao.ts",
            "caminho": "hooks/painel/dominio/visao.ts",
            "dir": "hooks/painel/dominio/",
            "nome": "visao.ts",
            "marca": "M",
            "mais": 41,
            "menos": 12,
            "aberto": true,
            "diff": [
              "diff --git a/hooks/painel/dominio/visao.ts b/hooks/painel/dominio/visao.ts\n--- a/hooks/painel/dominio/visao.ts\n+++ b/hooks/painel/dominio/visao.ts",
              "@@ -10,2 +10,3 @@\n export type Changes = {\n-  tipo: string\n+  tipo: 'changes'\n+  vista: 'commits' | 'worktrees'\n"
            ]
          },
          {
            "key": "changes:ver-arquivo:hooks/painel/desenho/aba-changes.ts",
            "caminho": "hooks/painel/desenho/aba-changes.ts",
            "dir": "hooks/painel/desenho/",
            "nome": "aba-changes.ts",
            "marca": "N",
            "mais": 86,
            "menos": 0,
            "aberto": false
          }
        ],
        "copiar": {
          "key": "changes:copiar-hash",
          "rotulo": "Copiar hash"
        },
        "desfazer": {
          "key": "changes:desfazer",
          "rotulo": "Desfazer o commit"
        }
      }
    }
  },
  "changes-worktrees": {
    "v": 1,
    "aba": "codigo",
    "cabecalho": {
      "sobre": "Grill",
      "titulo": "Levar o painel da leva ao herdr-app",
      "tempo": "3m00s",
      "fase": {
        "texto": "grill · concluído",
        "estado": "fechada"
      }
    },
    "abas": [
      {
        "id": "resumo",
        "nome": "Resumo",
        "key": "aba:resumo"
      },
      {
        "id": "grill",
        "nome": "Grill",
        "key": "aba:grill"
      },
      {
        "id": "execucao",
        "nome": "Execução",
        "key": "aba:execucao"
      },
      {
        "id": "codigo",
        "nome": "Git",
        "key": "aba:codigo",
        "selo": "6"
      },
      {
        "id": "uso",
        "nome": "Uso",
        "key": "aba:uso"
      }
    ],
    "barra": null,
    "repouso": false,
    "corpo": {
      "tipo": "changes",
      "vista": "worktrees",
      "vistas": [
        {
          "key": "changes:vista:historico",
          "rotulo": "Histórico",
          "ligada": false,
          "selo": "↑2"
        },
        {
          "key": "changes:vista:arquivos",
          "rotulo": "Arquivos",
          "ligada": false,
          "selo": "6"
        },
        {
          "key": "changes:vista:arvore",
          "rotulo": "Files",
          "ligada": false
        },
        {
          "key": "changes:vista:worktrees",
          "rotulo": "Worktrees",
          "ligada": true,
          "selo": "3"
        }
      ],
      "secoes": [],
      "commits": [],
      "worktrees": [
        {
          "nome": "principal",
          "caminho": "D:/ws/skills-publico",
          "branch": "main",
          "estado": "limpa",
          "atual": false,
          "sumida": false,
          "copiar": {
            "key": "changes:wt-copiar:D:/ws/skills-publico",
            "rotulo": "Copiar caminho"
          }
        },
        {
          "nome": "leva-t1",
          "caminho": "D:/ws/skills-publico/.claude/worktrees/leva-t1",
          "branch": "leva/t1-grill",
          "estado": "2 alterados",
          "atual": true,
          "sumida": false,
          "copiar": {
            "key": "changes:wt-copiar:D:/ws/skills-publico/.claude/worktrees/leva-t1",
            "rotulo": "Copiar caminho"
          }
        },
        {
          "nome": "leva-t2",
          "caminho": "D:/ws/skills-publico/.claude/worktrees/leva-t2",
          "branch": "leva/t2-changes",
          "estado": "limpa",
          "atual": false,
          "sumida": false,
          "copiar": {
            "key": "changes:wt-copiar:D:/ws/skills-publico/.claude/worktrees/leva-t2",
            "rotulo": "Copiar caminho"
          },
          "remover": {
            "key": "changes:wt-remover:D:/ws/skills-publico/.claude/worktrees/leva-t2",
            "rotulo": "Remover"
          }
        },
        {
          "nome": "leva-t0",
          "caminho": "D:/ws/skills-publico/.claude/worktrees/leva-t0",
          "branch": "leva/t0-antiga",
          "estado": "a pasta saiu do disco",
          "atual": false,
          "sumida": true,
          "copiar": {
            "key": "changes:wt-copiar:D:/ws/skills-publico/.claude/worktrees/leva-t0",
            "rotulo": "Copiar caminho"
          },
          "limpar": {
            "key": "changes:wt-prune",
            "rotulo": "Limpar registro"
          }
        }
      ],
      "repositorio": "skills-publico",
      "branch": {
        "nome": "main",
        "upstream": "origin/main",
        "frenteAtras": "↑2 ↓3",
        "ferramentas": [
          {
            "key": "changes:ir-commit",
            "rotulo": "Commit",
            "rodando": false,
            "selo": "6"
          },
          {
            "key": "changes:pull",
            "rotulo": "Pull",
            "rodando": false,
            "selo": "3"
          },
          {
            "key": "changes:push",
            "rotulo": "Push",
            "rodando": false,
            "selo": "2"
          },
          {
            "key": "changes:fetch",
            "rotulo": "Fetch",
            "rodando": false
          },
          {
            "key": "changes:nova",
            "rotulo": "Branch",
            "rodando": false
          },
          {
            "key": "changes:merge",
            "rotulo": "Merge",
            "rodando": false
          }
        ],
        "grupos": [
          {
            "key": "changes:grupo:branches",
            "rotulo": "⎇ Branches",
            "n": 3,
            "aberto": false
          },
          {
            "key": "changes:grupo:tags",
            "rotulo": "◆ Tags",
            "n": 2,
            "aberto": false
          },
          {
            "key": "changes:grupo:remotos",
            "rotulo": "☁ Remotos",
            "n": 3,
            "aberto": false
          }
        ],
        "refs": []
      }
    }
  },
  "uso": {
    "v": 1,
    "aba": "uso",
    "cabecalho": {
      "sobre": "Leva · sub-agents · leva/painel-herdr-app",
      "titulo": "2026-11-26 Painel da leva no herdr-app - entendimento do grill",
      "tempo": "14m00s",
      "fase": {
        "texto": "implement · em curso",
        "estado": "em-curso"
      }
    },
    "abas": [
      {
        "id": "resumo",
        "nome": "Resumo",
        "key": "aba:resumo"
      },
      {
        "id": "grill",
        "nome": "Grill",
        "key": "aba:grill"
      },
      {
        "id": "execucao",
        "nome": "Execução",
        "key": "aba:execucao",
        "selo": "3/5"
      },
      {
        "id": "codigo",
        "nome": "Git",
        "key": "aba:codigo",
        "selo": "6"
      },
      {
        "id": "uso",
        "nome": "Uso",
        "key": "aba:uso"
      }
    ],
    "barra": {
      "tipo": "alerta",
      "texto": "Explore · API do herdr-app sem saída há 11 min",
      "vermelho": false,
      "mais": 0,
      "parar": {
        "key": "agente:parar:a5",
        "rotulo": "Parar"
      }
    },
    "repouso": false,
    "corpo": {
      "tipo": "uso",
      "tokens": "1,9M",
      "tokensDesde": "desde o início da leva",
      "custo": {
        "titulo": "Custo da leva",
        "valor": "US$ 4,12",
        "texto": "3 modelos · 6 agentes"
      },
      "cache": "1,8M em cache · 94%",
      "janela": {
        "nome": "Janela de 5 h",
        "texto": "62%",
        "fracao": 0.62,
        "reinicio": "reseta em 2h14"
      },
      "contexto": {
        "nome": "Contexto",
        "texto": "41%",
        "fracao": 0.41
      },
      "modelos": [
        {
          "modelo": "fable-5-2",
          "parte": {
            "texto": "58%",
            "fracao": 0.5814726347491952
          },
          "entrada": "38,2k",
          "saida": "21,6k",
          "cache": "1,1M"
        },
        {
          "modelo": "sonnet-5-5",
          "parte": {
            "texto": "37%",
            "fracao": 0.36867795201993975
          },
          "entrada": "24,5k",
          "saida": "18,3k",
          "cache": "667,2k"
        },
        {
          "modelo": "haiku-5-5",
          "parte": {
            "texto": "5%",
            "fracao": 0.04984941323086509
          },
          "entrada": "6,1k",
          "saida": "3,4k",
          "cache": "86,5k"
        }
      ],
      "agentes": [
        {
          "nome": "sessão principal",
          "modelo": "fable-5-2",
          "tokens": "1,1M"
        },
        {
          "nome": "T1 · espelho da árvore",
          "modelo": "sonnet-5-5",
          "tokens": "204,0k"
        },
        {
          "nome": "T2 · cliques pela key",
          "modelo": "sonnet-5-5",
          "tokens": "268,0k"
        },
        {
          "nome": "T3 · layout.select",
          "modelo": "sonnet-5-5",
          "tokens": "142,0k"
        },
        {
          "nome": "T4 · queda para o pane",
          "modelo": "sonnet-5-5",
          "tokens": "96,0k"
        },
        {
          "nome": "Explore · API do herdr-app",
          "modelo": "haiku-5-5",
          "tokens": "96,0k"
        }
      ]
    }
  },
  "barra-prompt": {
    "v": 1,
    "aba": "resumo",
    "cabecalho": {
      "sobre": "Grill",
      "titulo": "Levar o painel da leva ao herdr-app",
      "tempo": "3m00s",
      "fase": {
        "texto": "grill · concluído",
        "estado": "fechada"
      }
    },
    "abas": [
      {
        "id": "resumo",
        "nome": "Resumo",
        "key": "aba:resumo"
      },
      {
        "id": "grill",
        "nome": "Grill",
        "key": "aba:grill"
      },
      {
        "id": "execucao",
        "nome": "Execução",
        "key": "aba:execucao"
      },
      {
        "id": "codigo",
        "nome": "Git",
        "key": "aba:codigo"
      },
      {
        "id": "uso",
        "nome": "Uso",
        "key": "aba:uso"
      }
    ],
    "barra": {
      "tipo": "prompt",
      "texto": "/macrex-skills:faz 2026-11-26 Painel da leva no herdr-app - entendimento do grill",
      "clear": {
        "key": "grill:clear",
        "rotulo": "Clear"
      },
      "executar": {
        "key": "grill:colar",
        "rotulo": "Executar"
      },
      "tela": {
        "key": "tela:abrir",
        "rotulo": "Grill na tela"
      }
    },
    "repouso": false,
    "corpo": {
      "tipo": "resumo",
      "fases": {
        "trilho": [
          {
            "id": "grill",
            "nome": "grill",
            "estado": "cumprida",
            "tempo": "3m00s"
          },
          {
            "id": "spec",
            "nome": "spec",
            "estado": "falta"
          },
          {
            "id": "tickets",
            "nome": "tickets",
            "estado": "falta"
          },
          {
            "id": "implement",
            "nome": "implement",
            "estado": "falta"
          },
          {
            "id": "revisao",
            "nome": "revisão",
            "estado": "falta"
          },
          {
            "id": "correcoes",
            "nome": "correções",
            "estado": "falta"
          },
          {
            "id": "qualidade",
            "nome": "qualidade",
            "estado": "falta"
          }
        ],
        "texto": "nenhuma fase em curso"
      },
      "grill": {
        "key": "resumo:grill",
        "vazio": false,
        "numero": "5/5",
        "rotulo": "respondidas",
        "estado": "concluido",
        "texto": "concluído em 3m00s"
      },
      "execucao": {
        "key": "resumo:execucao",
        "vazio": true,
        "rotulo": "sem leva",
        "segmentos": []
      },
      "codigo": {
        "key": "resumo:codigo",
        "vazio": true,
        "rotulo": "sem leva",
        "mais": 0,
        "menos": 0
      },
      "uso": {
        "key": "resumo:uso",
        "vazio": true,
        "rotulo": "sem leva"
      },
      "limpar": {
        "key": "painel:limpar",
        "rotulo": "Limpar painel"
      }
    }
  },
  "barra-alerta": {
    "v": 1,
    "aba": "resumo",
    "cabecalho": {
      "sobre": "Leva · sub-agents · leva/painel-herdr-app",
      "titulo": "2026-11-26 Painel da leva no herdr-app - entendimento do grill",
      "tempo": "14m00s",
      "fase": {
        "texto": "implement · em curso",
        "estado": "em-curso"
      }
    },
    "abas": [
      {
        "id": "resumo",
        "nome": "Resumo",
        "key": "aba:resumo"
      },
      {
        "id": "grill",
        "nome": "Grill",
        "key": "aba:grill"
      },
      {
        "id": "execucao",
        "nome": "Execução",
        "key": "aba:execucao",
        "selo": "2/5"
      },
      {
        "id": "codigo",
        "nome": "Git",
        "key": "aba:codigo",
        "selo": "6"
      },
      {
        "id": "uso",
        "nome": "Uso",
        "key": "aba:uso"
      }
    ],
    "barra": {
      "tipo": "alerta",
      "texto": "ticket T3 com portão vermelho",
      "vermelho": true,
      "mais": 1
    },
    "repouso": false,
    "corpo": {
      "tipo": "resumo",
      "fases": {
        "trilho": [
          {
            "id": "grill",
            "nome": "grill",
            "estado": "cumprida",
            "tempo": "3m00s"
          },
          {
            "id": "spec",
            "nome": "spec",
            "estado": "cumprida",
            "tempo": "2m00s"
          },
          {
            "id": "tickets",
            "nome": "tickets",
            "estado": "cumprida",
            "tempo": "2m00s"
          },
          {
            "id": "implement",
            "nome": "implement",
            "estado": "em-curso",
            "tempo": "10m00s",
            "semSkill": "implement-spec"
          },
          {
            "id": "revisao",
            "nome": "revisão",
            "estado": "falta"
          },
          {
            "id": "correcoes",
            "nome": "correções",
            "estado": "falta"
          },
          {
            "id": "qualidade",
            "nome": "qualidade",
            "estado": "falta"
          }
        ],
        "texto": "fase 4 de 7 · implement há 10m00s",
        "previsao": {
          "destaque": "56% do previsto",
          "texto": "14m00s de ≈25m",
          "fracao": 0.56,
          "acima": false
        }
      },
      "grill": {
        "key": "resumo:grill",
        "vazio": false,
        "numero": "5/5",
        "rotulo": "respondidas",
        "estado": "concluido",
        "texto": "concluído em 3m00s"
      },
      "execucao": {
        "key": "resumo:execucao",
        "vazio": false,
        "numero": "2/5",
        "rotulo": "tickets verdes",
        "segmentos": [
          "verde",
          "verde",
          "vermelho",
          "em-curso",
          "pendente"
        ],
        "texto": "T4 em curso · 1 agente vivo"
      },
      "codigo": {
        "key": "resumo:codigo",
        "vazio": false,
        "numero": "6",
        "rotulo": "arquivos alterados",
        "mais": 184,
        "menos": 34,
        "texto": "de 214 no projeto"
      },
      "uso": {
        "key": "resumo:uso",
        "vazio": false,
        "numero": "US$ 4,12",
        "tokens": {
          "total": "1,9M",
          "cache": "1,8M",
          "parteCache": "94%"
        },
        "janela": {
          "nome": "5 h",
          "texto": "62%",
          "fracao": 0.62
        },
        "contexto": {
          "nome": "contexto",
          "texto": "41%",
          "fracao": 0.41
        }
      },
      "limpar": {
        "key": "painel:limpar",
        "rotulo": "Limpar painel"
      }
    }
  },
  "barra-nenhuma": {
    "v": 1,
    "aba": "resumo",
    "cabecalho": {
      "sobre": "Leva · sub-agents · leva/painel-herdr-app",
      "titulo": "2026-11-26 Painel da leva no herdr-app - entendimento do grill",
      "tempo": "14m00s",
      "fase": {
        "texto": "implement · em curso",
        "estado": "em-curso"
      }
    },
    "abas": [
      {
        "id": "resumo",
        "nome": "Resumo",
        "key": "aba:resumo"
      },
      {
        "id": "grill",
        "nome": "Grill",
        "key": "aba:grill"
      },
      {
        "id": "execucao",
        "nome": "Execução",
        "key": "aba:execucao",
        "selo": "3/5"
      },
      {
        "id": "codigo",
        "nome": "Git",
        "key": "aba:codigo",
        "selo": "6"
      },
      {
        "id": "uso",
        "nome": "Uso",
        "key": "aba:uso"
      }
    ],
    "barra": null,
    "repouso": false,
    "corpo": {
      "tipo": "resumo",
      "fases": {
        "trilho": [
          {
            "id": "grill",
            "nome": "grill",
            "estado": "cumprida",
            "tempo": "3m00s"
          },
          {
            "id": "spec",
            "nome": "spec",
            "estado": "cumprida",
            "tempo": "2m00s"
          },
          {
            "id": "tickets",
            "nome": "tickets",
            "estado": "cumprida",
            "tempo": "2m00s"
          },
          {
            "id": "implement",
            "nome": "implement",
            "estado": "em-curso",
            "tempo": "10m00s",
            "semSkill": "implement-spec"
          },
          {
            "id": "revisao",
            "nome": "revisão",
            "estado": "falta"
          },
          {
            "id": "correcoes",
            "nome": "correções",
            "estado": "falta"
          },
          {
            "id": "qualidade",
            "nome": "qualidade",
            "estado": "falta"
          }
        ],
        "texto": "fase 4 de 7 · implement há 10m00s",
        "previsao": {
          "destaque": "56% do previsto",
          "texto": "14m00s de ≈25m",
          "fracao": 0.56,
          "acima": false
        }
      },
      "grill": {
        "key": "resumo:grill",
        "vazio": false,
        "numero": "5/5",
        "rotulo": "respondidas",
        "estado": "concluido",
        "texto": "concluído em 3m00s"
      },
      "execucao": {
        "key": "resumo:execucao",
        "vazio": false,
        "numero": "3/5",
        "rotulo": "tickets verdes",
        "segmentos": [
          "verde",
          "verde",
          "verde",
          "em-curso",
          "pendente"
        ],
        "texto": "T4 em curso · 1 agente vivo"
      },
      "codigo": {
        "key": "resumo:codigo",
        "vazio": false,
        "numero": "6",
        "rotulo": "arquivos alterados",
        "mais": 184,
        "menos": 34,
        "texto": "de 214 no projeto"
      },
      "uso": {
        "key": "resumo:uso",
        "vazio": false,
        "numero": "US$ 4,12",
        "tokens": {
          "total": "1,9M",
          "cache": "1,8M",
          "parteCache": "94%"
        },
        "janela": {
          "nome": "5 h",
          "texto": "62%",
          "fracao": 0.62
        },
        "contexto": {
          "nome": "contexto",
          "texto": "41%",
          "fracao": 0.41
        }
      },
      "limpar": {
        "key": "painel:limpar",
        "rotulo": "Limpar painel"
      }
    }
  },
  "grill-sem-leva": {
    "v": 1,
    "aba": "resumo",
    "cabecalho": {
      "sobre": "Grill",
      "titulo": "Levar o painel da leva ao herdr-app",
      "tempo": "17m00s",
      "fase": {
        "texto": "grill · em curso",
        "estado": "em-curso"
      }
    },
    "abas": [
      {
        "id": "resumo",
        "nome": "Resumo",
        "key": "aba:resumo"
      },
      {
        "id": "grill",
        "nome": "Grill",
        "key": "aba:grill"
      },
      {
        "id": "execucao",
        "nome": "Execução",
        "key": "aba:execucao"
      },
      {
        "id": "codigo",
        "nome": "Git",
        "key": "aba:codigo"
      },
      {
        "id": "uso",
        "nome": "Uso",
        "key": "aba:uso"
      }
    ],
    "barra": {
      "tipo": "grill",
      "texto": "o grill aguarda a sua resposta · Cliques",
      "abrir": {
        "key": "barra:grill",
        "rotulo": "Abrir Grill"
      }
    },
    "repouso": false,
    "corpo": {
      "tipo": "resumo",
      "fases": {
        "trilho": [
          {
            "id": "grill",
            "nome": "grill",
            "estado": "em-curso",
            "tempo": "17m00s"
          },
          {
            "id": "spec",
            "nome": "spec",
            "estado": "falta"
          },
          {
            "id": "tickets",
            "nome": "tickets",
            "estado": "falta"
          },
          {
            "id": "implement",
            "nome": "implement",
            "estado": "falta"
          },
          {
            "id": "revisao",
            "nome": "revisão",
            "estado": "falta"
          },
          {
            "id": "correcoes",
            "nome": "correções",
            "estado": "falta"
          },
          {
            "id": "qualidade",
            "nome": "qualidade",
            "estado": "falta"
          }
        ],
        "texto": "fase 1 de 7 · grill há 17m00s"
      },
      "grill": {
        "key": "resumo:grill",
        "vazio": false,
        "numero": "2/3",
        "rotulo": "respondidas",
        "estado": "em-curso",
        "texto": "em curso há 17m00s"
      },
      "execucao": {
        "key": "resumo:execucao",
        "vazio": true,
        "rotulo": "sem leva",
        "segmentos": []
      },
      "codigo": {
        "key": "resumo:codigo",
        "vazio": true,
        "rotulo": "sem leva",
        "mais": 0,
        "menos": 0
      },
      "uso": {
        "key": "resumo:uso",
        "vazio": true,
        "rotulo": "sem leva"
      },
      "limpar": {
        "key": "painel:limpar",
        "rotulo": "Limpar painel"
      }
    }
  },
  "leva-fechada": {
    "v": 1,
    "aba": "resumo",
    "cabecalho": {
      "sobre": "Leva · sub-agents · leva/painel-herdr-app",
      "titulo": "2026-11-26 Painel da leva no herdr-app - entendimento do grill",
      "tempo": "14m00s",
      "fase": {
        "texto": "leva fechada",
        "estado": "fechada"
      }
    },
    "abas": [
      {
        "id": "resumo",
        "nome": "Resumo",
        "key": "aba:resumo"
      },
      {
        "id": "grill",
        "nome": "Grill",
        "key": "aba:grill"
      },
      {
        "id": "execucao",
        "nome": "Execução",
        "key": "aba:execucao",
        "selo": "5/5"
      },
      {
        "id": "codigo",
        "nome": "Git",
        "key": "aba:codigo",
        "selo": "6"
      },
      {
        "id": "uso",
        "nome": "Uso",
        "key": "aba:uso"
      }
    ],
    "barra": {
      "tipo": "cpv",
      "texto": "leva fechada, falta o /cpv"
    },
    "repouso": false,
    "corpo": {
      "tipo": "resumo",
      "fases": {
        "trilho": [
          {
            "id": "grill",
            "nome": "grill",
            "estado": "cumprida",
            "tempo": "3m00s"
          },
          {
            "id": "spec",
            "nome": "spec",
            "estado": "cumprida",
            "tempo": "2m00s"
          },
          {
            "id": "tickets",
            "nome": "tickets",
            "estado": "cumprida",
            "tempo": "2m00s"
          },
          {
            "id": "implement",
            "nome": "implement",
            "estado": "cumprida",
            "tempo": "5m00s",
            "semSkill": "implement-spec"
          },
          {
            "id": "revisao",
            "nome": "revisão",
            "estado": "cumprida",
            "tempo": "2m00s",
            "semSkill": "code-review"
          },
          {
            "id": "correcoes",
            "nome": "correções",
            "estado": "cumprida",
            "tempo": "1m00s"
          },
          {
            "id": "qualidade",
            "nome": "qualidade",
            "estado": "cumprida",
            "tempo": "2m00s"
          }
        ],
        "texto": "leva fechada",
        "previsao": {
          "destaque": "56% do previsto",
          "texto": "14m00s de ≈25m",
          "fracao": 0.56,
          "acima": false
        }
      },
      "grill": {
        "key": "resumo:grill",
        "vazio": false,
        "numero": "5/5",
        "rotulo": "respondidas",
        "estado": "concluido",
        "texto": "concluído em 3m00s"
      },
      "execucao": {
        "key": "resumo:execucao",
        "vazio": false,
        "numero": "5/5",
        "rotulo": "tickets verdes",
        "segmentos": [
          "verde",
          "verde",
          "verde",
          "verde",
          "verde"
        ]
      },
      "codigo": {
        "key": "resumo:codigo",
        "vazio": false,
        "numero": "6",
        "rotulo": "arquivos alterados",
        "mais": 184,
        "menos": 34,
        "texto": "de 214 no projeto"
      },
      "uso": {
        "key": "resumo:uso",
        "vazio": false,
        "numero": "US$ 4,12",
        "tokens": {
          "total": "1,9M",
          "cache": "1,8M",
          "parteCache": "94%"
        },
        "janela": {
          "nome": "5 h",
          "texto": "62%",
          "fracao": 0.62
        },
        "contexto": {
          "nome": "contexto",
          "texto": "41%",
          "fracao": 0.41
        }
      },
      "limpar": {
        "key": "painel:limpar",
        "rotulo": "Limpar painel"
      },
      "historico": [
        "2026-11-20 Leva anterior · total 40m00s · US$ 4,12 · sub-agents · 3/5 verdes · reparos 1 · claude-sonnet-5-5"
      ]
    }
  },
  "repouso": {
    "v": 1,
    "aba": "resumo",
    "cabecalho": {
      "sobre": "Sessão",
      "titulo": "skills-publico"
    },
    "abas": [
      {
        "id": "resumo",
        "nome": "Resumo",
        "key": "aba:resumo"
      },
      {
        "id": "grill",
        "nome": "Grill",
        "key": "aba:grill"
      },
      {
        "id": "execucao",
        "nome": "Execução",
        "key": "aba:execucao"
      },
      {
        "id": "codigo",
        "nome": "Git",
        "key": "aba:codigo"
      },
      {
        "id": "uso",
        "nome": "Uso",
        "key": "aba:uso"
      }
    ],
    "barra": null,
    "repouso": true,
    "corpo": null
  }
}
