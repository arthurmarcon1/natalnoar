/* =====================================================================
   DEMONSTRAÇÃO PÚBLICA: Looks para celebrar
   Só o que aparece para quem ainda não comprou: 3 exemplos, as telas de amostra e TRECHOS
   reais do kit (o começo de um roteiro, uma tela de Stories e os 3 primeiros dias do calendário).
   O conteúdo completo fica em private/campanhas/looks-para-celebrar.js e só sai pela área da cliente.
   Os trechos são cópias exatas do kit (tests/logic.test.mjs confere). Fotos: public/assets/exemplo/.
   ===================================================================== */
export default {
    "marca": "Lis Moda",
    "faixa": "cada festa",
    "capaFoto": "assets/exemplo/09-vestido.jpg",
    "capa": {
      "texto": "Um look para",
      "preco": "cada festa",
      "apoio": "Dezembro resolvido →"
    },
    "abertura": {
      "carrossel": "look-ceia",
      "capas": [
        "look-ceia",
        "agenda-festas",
        "achado"
      ],
      "convite": "Quer ver com o nome da sua loja?",
      "marcaVazia": "Nome da loja aqui",
      "publico": "Para lojas de moda feminina, masculina e acessórios",
      "primeiroDia": {
        "carrossel": "look-ceia",
        "instrucao": "Separe a peça mais bonita de festa, fotografe inteira e o tecido de perto, e troque as fotos no carrossel."
      }
    },
    "produtos": [
      {
        "id": "camisa",
        "nome": "Camisa de cetim",
        "preco": "R$ 139",
        "paraQuem": "Para a confra do trabalho",
        "estilo": "Na confra:",
        "detalhe": "Cetim que cai bem com calça reta ou saia.",
        "foto": "assets/exemplo/10-camisa.jpg"
      },
      {
        "id": "clutch",
        "nome": "Clutch Noite",
        "preco": "R$ 89",
        "paraQuem": "Para o amigo secreto",
        "estilo": "No amigo secreto:",
        "detalhe": "Levanta o jeans e cabe o essencial.",
        "foto": "assets/exemplo/02-clutch.jpg"
      },
      {
        "id": "vestido",
        "nome": "Vestido Noite",
        "preco": "R$ 229",
        "paraQuem": "Para a ceia em família",
        "estilo": "Na ceia:",
        "detalhe": "O vinho que fica bonito na foto da ceia.",
        "foto": "assets/exemplo/09-vestido.jpg"
      }
    ],
    "extras": [
      "O mais pedido de dezembro",
      "Do trabalho para a festa",
      "Monte seu look com a gente"
    ],
    "reveillon": [
      "Branco que brilha",
      "Contagem para a virada",
      "Look da virada até R$ 300"
    ],
    "reel": [
      {
        "foto": "capa",
        "texto": "Dezembro tem uma festa por semana",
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
        "texto": "Qual é a sua próxima festa? 👇",
        "gravar": "Final: a peça embalada ou na sacola."
      }
    ],
    "stories": {
      "pergunta": "Qual é a sua próxima festa?",
      "detalhe": "{produto} sai por {preco}.",
      "final": "Separo o seu tamanho?",
      "link": "Falar no WhatsApp"
    },
    "trechos": {
      "legenda": "Dezembro tem festa toda semana. E o look? 👗\n\nConfra: camisa de cetim. Amigo secreto: jeans com clutch. Ceia: Vestido Noite.…",
      "reel": {
        "id": "r-agenda-festas",
        "nome": "Dezembro tem uma festa por semana",
        "duracao": "20 segundos",
        "abertura": {
          "filmar": "Um calendário com três datas circuladas.",
          "fala": "Dezembro: três festas e nenhum look?"
        },
        "cena": {
          "filmar": "Look 1 no cabide ou vestido, girando.",
          "texto": "Confra: camisa de cetim"
        },
        "resto": "+ 2 cenas, o final, a legenda e a versão para quem não quer aparecer"
      },
      "story": {
        "id": "s-agenda-festas",
        "nome": "Qual é a próxima festa?",
        "tela": 1,
        "adesivo": "Enquete: “Qual é a sua próxima festa?” · Confra / Ceia",
        "l": "st-enquete",
        "c": {
          "pergunta": "Qual é a sua *próxima festa*?",
          "op1": "Confra",
          "op2": "Ceia",
          "dica": "Vota na enquete ↓"
        },
        "f": [
          "assets/exemplo/10-camisa.jpg",
          "assets/exemplo/09-vestido.jpg"
        ]
      },
      "calendario": [
        {
          "dia": 1,
          "pecas": [
            "Carrossel · O look da ceia",
            "Stories · Já tem o look da ceia?"
          ]
        },
        {
          "dia": 2,
          "pecas": [
            "Reel · O look da ceia em 15 segundos"
          ]
        },
        {
          "dia": 3,
          "pecas": [
            "Carrossel · Um look para cada festa",
            "Stories · Qual é a próxima festa?"
          ]
        }
      ],
      "calendarioResto": "+ 7 dias com o que preparar para cada peça, e a versão expressa de 3 dias"
    }
  };
