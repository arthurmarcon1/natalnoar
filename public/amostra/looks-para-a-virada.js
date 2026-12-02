/* =====================================================================
   DEMONSTRAÇÃO PÚBLICA: Looks para a virada
   Só o que aparece para quem ainda não comprou: 3 exemplos, as telas de amostra e TRECHOS
   reais do kit (o começo de um roteiro, uma tela de Stories e os 3 primeiros dias do calendário).
   O conteúdo completo fica em private/campanhas/looks-para-a-virada.js e só sai pela área da cliente.
   Os trechos são cópias exatas do kit (tests/logic.test.mjs confere). Fotos: public/assets/exemplo/.
   ===================================================================== */
export default {
    "marca": "Atelier Brisa",
    "faixa": "a virada",
    "capaFoto": "assets/exemplo/17-vestido-branco.jpg",
    "capa": {
      "texto": "Branco de",
      "preco": "três jeitos",
      "apoio": "Qual é a sua virada? →"
    },
    "abertura": {
      "carrossel": "tres-jeitos",
      "capas": [
        "tres-jeitos",
        "cor-2027",
        "par-perfeito"
      ],
      "convite": "Quer ver com o nome da sua loja?",
      "marcaVazia": "Nome da loja aqui",
      "publico": "Para lojas de moda que vendem o look do Réveillon",
      "primeiroDia": {
        "carrossel": "tres-jeitos",
        "instrucao": "Monte três looks brancos (praia, casa e festa), fotografe cada um e troque as fotos no carrossel."
      }
    },
    "produtos": [
      {
        "id": "vestido",
        "nome": "Vestido Brisa",
        "preco": "R$ 189",
        "paraQuem": "Para a virada na praia",
        "estilo": "Branco:",
        "detalhe": "Linho leve, do PP ao GG.",
        "foto": "assets/exemplo/17-vestido-branco.jpg"
      },
      {
        "id": "colar",
        "nome": "Colar Lua",
        "preco": "R$ 99",
        "paraQuem": "Para quem quer prosperidade",
        "estilo": "Dourado:",
        "detalhe": "Banhado a ouro, corrente fina.",
        "foto": "assets/exemplo/12-colar.jpg"
      },
      {
        "id": "lenco",
        "nome": "Lenço de seda rosé",
        "preco": "R$ 59",
        "paraQuem": "Para um ano de amor",
        "estilo": "Rosa:",
        "detalhe": "No cabelo, no pescoço ou na bolsa.",
        "foto": "assets/exemplo/03-lenco.jpg"
      }
    ],
    "extras": [
      "A mala da virada",
      "A peça da temporada",
      "O look do primeiro dia"
    ],
    "reveillon": [
      "Looks para o brinde",
      "Seu look chega a tempo",
      "Obrigada por vestir o nosso ano"
    ],
    "reel": [
      {
        "foto": "capa",
        "texto": "Qual a cor do seu 2027?",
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
        "texto": "Comenta a sua cor 👇",
        "gravar": "Final: a peça embalada ou na sacola."
      }
    ],
    "stories": {
      "pergunta": "Qual a cor do seu 2027?",
      "detalhe": "{produto} sai por {preco}.",
      "final": "Separo a sua?",
      "link": "Falar no WhatsApp"
    },
    "trechos": {
      "legenda": "Qual a cor do seu 2027? 🎨\n\nBranco para paz e recomeço, dourado para prosperidade, rosa para o amor.…",
      "reel": {
        "id": "r-cor-2027",
        "nome": "Qual a cor do seu 2027?",
        "duracao": "15 segundos",
        "abertura": {
          "filmar": "As três peças escondidas sob um tecido.",
          "fala": "Qual a cor do seu 2027?"
        },
        "cena": {
          "filmar": "O tecido sai e aparece o branco.",
          "texto": "Branco: paz"
        },
        "resto": "+ 2 cenas, o final, a legenda e a versão para quem não quer aparecer"
      },
      "story": {
        "id": "s-cor-2027",
        "nome": "A cor do seu ano",
        "tela": 1,
        "adesivo": "Enquete: “A cor do seu 2027” · Branco / Dourado",
        "l": "st-enquete",
        "c": {
          "pergunta": "A cor do seu *2027*",
          "op1": "Branco",
          "op2": "Dourado",
          "dica": "Vota ↓"
        },
        "f": [
          "assets/exemplo/17-vestido-branco.jpg",
          "assets/exemplo/12-colar.jpg"
        ]
      },
      "calendario": [
        {
          "dia": 1,
          "pecas": [
            "Carrossel · Branco de três jeitos",
            "Stories · Onde vai ser a sua virada?"
          ]
        },
        {
          "dia": 2,
          "pecas": [
            "Reel · Um branco, três viradas"
          ]
        },
        {
          "dia": 3,
          "pecas": [
            "Carrossel · A cor do seu 2027",
            "Stories · A cor do seu ano"
          ]
        }
      ],
      "calendarioResto": "+ 7 dias com o que preparar para cada peça, e a versão expressa de 3 dias"
    }
  };
