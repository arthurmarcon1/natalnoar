/* =====================================================================
   DEMONSTRAÇÃO PÚBLICA: Favoritos da loja
   Só o que aparece para quem ainda não comprou: 3 exemplos, as telas de amostra e TRECHOS
   reais do kit (o começo de um roteiro, uma tela de Stories e os 3 primeiros dias do calendário).
   O conteúdo completo fica em private/campanhas/favoritos-da-loja.js e só sai pela área da cliente.
   Os trechos são cópias exatas do kit (tests/logic.test.mjs confere). Fotos: public/assets/exemplo/.
   ===================================================================== */
export default {
    "marca": "Empório Alecrim",
    "faixa": "os favoritos",
    "capaFoto": "assets/exemplo/19-vela.jpg",
    "capa": {
      "texto": "Os favoritos",
      "preco": "da loja",
      "apoio": "Escolhidos pelas clientes →"
    },
    "abertura": {
      "carrossel": "favorito-casa",
      "capas": [
        "favorito-casa",
        "mais-vendidos",
        "mimos-80"
      ],
      "convite": "Quer ver com o nome da sua loja?",
      "marcaVazia": "Nome da loja aqui",
      "publico": "Para lojas de casa, decoração, papelaria e presentes",
      "primeiroDia": {
        "carrossel": "favorito-casa",
        "instrucao": "Escolha o produto que as clientes mais elogiam, fotografe inteiro e de perto, e troque as fotos no carrossel."
      }
    },
    "produtos": [
      {
        "id": "vela",
        "nome": "Vela Alecrim",
        "preco": "R$ 69",
        "paraQuem": "Para quem precisa de pausa",
        "estilo": "A mais vendida:",
        "detalhe": "Esgotou duas vezes este mês.",
        "foto": "assets/exemplo/19-vela.jpg"
      },
      {
        "id": "tacas",
        "nome": "Par de taças",
        "preco": "R$ 119",
        "paraQuem": "Para quem adora receber",
        "estilo": "Para brindar:",
        "detalhe": "Cristal em caixa de presente.",
        "foto": "assets/exemplo/16-tacas.jpg"
      },
      {
        "id": "caderno",
        "nome": "Caderno Planejar",
        "preco": "R$ 54",
        "paraQuem": "Para quem vive de listas",
        "estilo": "Para 2027:",
        "detalhe": "Capa dura e folhas pontilhadas.",
        "foto": "assets/exemplo/27-caderno.jpg"
      }
    ],
    "extras": [
      "O que as clientes dizem",
      "Para quem já tem tudo",
      "Favoritos que combinam"
    ],
    "reveillon": [
      "A mesa da virada",
      "Os favoritos do ano",
      "Último dia de favoritos"
    ],
    "reel": [
      {
        "foto": "capa",
        "texto": "Os favoritos das nossas clientes",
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
        "texto": "Qual vai para a sua casa? 👇",
        "gravar": "Final: a peça embalada ou na sacola."
      }
    ],
    "stories": {
      "pergunta": "Qual é o seu favorito?",
      "detalhe": "{produto} sai por {preco}.",
      "final": "Separo o seu?",
      "link": "Falar no WhatsApp"
    },
    "trechos": {
      "legenda": "O pódio de dezembro chegou 🏆\n\n3º Caderno Planejar, 2º par de taças e, em 1º, a Vela Alecrim, que esgotou duas vezes.…",
      "reel": {
        "id": "r-mais-vendidos",
        "nome": "O pódio de dezembro",
        "duracao": "15 segundos",
        "abertura": {
          "filmar": "O balcão vazio.",
          "fala": "Os 3 mais vendidos de dezembro."
        },
        "cena": {
          "filmar": "O 3º entra no quadro.",
          "texto": "3º · Caderno Planejar"
        },
        "resto": "+ 2 cenas, o final, a legenda e a versão para quem não quer aparecer"
      },
      "story": {
        "id": "s-mais-vendidos",
        "nome": "Adivinha o mais vendido",
        "tela": 1,
        "adesivo": "Enquete: “Qual é o mais vendido?” · Vela / Taças",
        "l": "st-enquete",
        "c": {
          "pergunta": "Qual é o *mais vendido*?",
          "op1": "Vela",
          "op2": "Taças",
          "dica": "Arrisca aqui ↓"
        },
        "f": [
          "assets/exemplo/19-vela.jpg",
          "assets/exemplo/16-tacas.jpg"
        ]
      },
      "calendario": [
        {
          "dia": 1,
          "pecas": [
            "Carrossel · O favorito da casa",
            "Stories · Já sentiu esse cheiro?"
          ]
        },
        {
          "dia": 2,
          "pecas": [
            "Reel · Acende comigo a favorita da casa"
          ]
        },
        {
          "dia": 3,
          "pecas": [
            "Carrossel · Os 3 mais vendidos",
            "Stories · Adivinha o mais vendido"
          ]
        }
      ],
      "calendarioResto": "+ 7 dias com o que preparar para cada peça, e a versão expressa de 3 dias"
    }
  };
