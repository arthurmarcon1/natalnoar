/* =====================================================================
   DEMONSTRAÇÃO PÚBLICA: Natal de última hora
   Só o que aparece para quem ainda não comprou: 3 exemplos, as telas de amostra e TRECHOS
   reais do kit (o começo de um roteiro, uma tela de Stories e os 3 primeiros dias do calendário).
   O conteúdo completo fica em private/campanhas/natal-de-ultima-hora.js e só sai pela área da cliente.
   Os trechos são cópias exatas do kit (tests/logic.test.mjs confere). Fotos: public/assets/exemplo/.
   ===================================================================== */
export default {
    "marca": "Boutique Cora",
    "faixa": "ainda dá tempo",
    "capaFoto": "assets/exemplo/15-sacola.jpg",
    "capa": {
      "texto": "Faltam",
      "preco": "3 dias",
      "apoio": "Ainda dá tempo →"
    },
    "abertura": {
      "carrossel": "faltam-3",
      "capas": [
        "faltam-3",
        "10-minutos",
        "ate-150"
      ],
      "convite": "Quer ver com o nome da sua loja?",
      "marcaVazia": "Nome da loja aqui",
      "publico": "Para lojas com pronta entrega: moda, acessórios, perfumaria e presentes",
      "primeiroDia": {
        "carrossel": "faltam-3",
        "instrucao": "Confirme os seus prazos de entrega e retirada, fotografe três presentes em estoque e troque no carrossel."
      }
    },
    "produtos": [
      {
        "id": "perfume",
        "nome": "Perfume Flor de Laranjeira",
        "preco": "R$ 95",
        "paraQuem": "Para a mãe",
        "estilo": "Pronta entrega:",
        "detalhe": "Frasco de 50 ml, já na caixa.",
        "foto": "assets/exemplo/13-perfume.jpg"
      },
      {
        "id": "oculos",
        "nome": "Óculos Riviera",
        "preco": "R$ 149",
        "paraQuem": "Para quem vai viajar",
        "estilo": "Em estoque:",
        "detalhe": "Armação tartaruga com estojo.",
        "foto": "assets/exemplo/14-oculos.jpg"
      },
      {
        "id": "relogio",
        "nome": "Relógio Clássico",
        "preco": "R$ 189",
        "paraQuem": "Para dividir entre irmãos",
        "estilo": "Para hoje:",
        "detalhe": "Pulseira de couro, garantia de 1 ano.",
        "foto": "assets/exemplo/18-relogio.jpg"
      }
    ],
    "extras": [
      "O presente que nunca erra",
      "Embrulho grátis",
      "Combos de última hora"
    ],
    "reveillon": [
      "Virada às pressas",
      "Contagem regressiva",
      "Presente para quem recebe"
    ],
    "reel": [
      {
        "foto": "capa",
        "texto": "Faltam 3 dias para o Natal",
        "gravar": "Abertura: a vitrine ou a arara, câmera parada."
      },
      {
        "foto": "produto",
        "texto": "{estilo} {produto}",
        "gravar": "A peça de perto, girando devagar na luz da janela."
      },
      {
        "foto": "produto",
        "texto": "{produto} · {preco}",
        "gravar": "Um detalhe da peça (tecido, fecho ou acabamento). Sem aparecer? Só as mãos."
      },
      {
        "foto": "capa",
        "texto": "Ainda dá tempo · chama 👇",
        "gravar": "Final: a peça embalada ou na sacola."
      }
    ],
    "stories": {
      "pergunta": "Ainda falta presente?",
      "detalhe": "{produto} sai por {preco}, em estoque.",
      "final": "Separo agora?",
      "link": "Falar no WhatsApp"
    },
    "trechos": {
      "legenda": "Faltam 3 dias para o Natal e ainda dá tempo 🎄\n\nPerfume, óculos e relógio em pronta entrega. Entrega no mesmo dia para pedidos até 12h do dia 23, e retirada até o dia 24.…",
      "reel": {
        "id": "r-faltam-3",
        "nome": "Faltam 3 dias e ainda dá tempo",
        "duracao": "15 segundos",
        "abertura": {
          "filmar": "O dedo riscando o calendário até o dia 22.",
          "fala": "Faltam 3 dias para o Natal."
        },
        "cena": {
          "filmar": "A prateleira com os presentes em estoque.",
          "texto": "Pronta entrega"
        },
        "resto": "+ 2 cenas, o final, a legenda e a versão para quem não quer aparecer"
      },
      "story": {
        "id": "s-ate-150",
        "nome": "Até quanto você quer gastar?",
        "tela": 1,
        "adesivo": "Enquete: “Até quanto você quer gastar?” · R$ 80 / R$ 150",
        "l": "st-enquete",
        "c": {
          "pergunta": "Até quanto você quer *gastar*?",
          "op1": "R$ 80",
          "op2": "R$ 150",
          "dica": "Vota ↓"
        },
        "f": [
          "assets/exemplo/04-brincos.jpg",
          "assets/exemplo/14-oculos.jpg"
        ]
      },
      "calendario": [
        {
          "dia": 1,
          "pecas": [
            "Carrossel · Faltam 3 dias",
            "Stories · Ainda dá tempo?"
          ]
        },
        {
          "dia": 2,
          "pecas": [
            "Reel · Faltam 3 dias e ainda dá tempo"
          ]
        },
        {
          "dia": 3,
          "pecas": [
            "Carrossel · Presente pronto em 10 minutos",
            "Stories · 10 minutos, valendo"
          ]
        }
      ],
      "calendarioResto": "+ 7 dias com o que preparar para cada peça, e a versão expressa de 3 dias"
    }
  };
