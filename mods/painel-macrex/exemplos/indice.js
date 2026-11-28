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
        "nome": "Código",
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
        "nome": "Código",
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
      "tipo": "prompt",
      "texto": "/macrex-skills:faz 2026-11-26 Painel da leva no herdr-app - entendimento do grill",
      "clear": {
        "key": "grill:clear",
        "rotulo": "Clear"
      },
      "executar": {
        "key": "grill:colar",
        "rotulo": "Executar"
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
        "entendimento": "2026-11-26 Painel da leva no herdr-app - entendimento do grill"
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
        "nome": "Código",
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
        "nome": "Código",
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
            "tempo": "48s"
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
        "nome": "Código",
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
            "tempo": "48s"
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
          "itens": [
            {
              "titulo": "Ajustes",
              "estado": "vermelho",
              "estadoTexto": "vermelho",
              "detalhe": "1 de 2",
              "tempo": "1m00s"
            }
          ]
        },
        {
          "fase": "qualidade",
          "nome": "Qualidade",
          "itens": [
            {
              "titulo": "Testes",
              "estado": "verde",
              "estadoTexto": "verde",
              "detalhe": "135/135",
              "tempo": "1m00s"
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
        "nome": "Código",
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
          "aberta": true
        },
        {
          "caminho": "hooks/painel/",
          "nome": "painel/",
          "nivel": 1,
          "pasta": true,
          "aberta": true
        },
        {
          "caminho": "hooks/painel/desenho/",
          "nome": "desenho/",
          "nivel": 2,
          "pasta": true,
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
      ]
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
        "nome": "Código",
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
      "vazio": "a sessão não está num repositório git, ou o git não rodou: não há com o que comparar"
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
        "nome": "Código",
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
        "nome": "Código",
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
        "nome": "Código",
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
        "nome": "Código",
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
        "nome": "Código",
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
        "nome": "Código",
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
        "nome": "Código",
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
