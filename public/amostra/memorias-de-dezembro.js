/* =====================================================================
   DEMONSTRAÇÃO PÚBLICA: Memórias de dezembro
   Só o que aparece para quem ainda não comprou: 3 exemplos, as telas de amostra e TRECHOS
   reais do kit (o começo de um roteiro, uma tela de Stories e os 3 primeiros dias do calendário).
   O conteúdo completo fica em private/campanhas/memorias-de-dezembro.js e só sai pela área da cliente.
   Os trechos são cópias exatas do kit (tests/logic.test.mjs confere). Fotos: public/assets/exemplo/.
   ===================================================================== */
export default {
    "marca": "Ana Luz Fotografia",
    "faixa": "as memórias",
    "capaFoto": "assets/exemplo/23-polaroides.jpg",
    "capa": {
      "texto": "Memórias de",
      "preco": "dezembro",
      "apoio": "Para guardar →"
    },
    "abertura": {
      "carrossel": "nasce-ensaio",
      "capas": [
        "nasce-ensaio",
        "mini-ensaio",
        "feita-a-mao"
      ],
      "convite": "Quer ver com o nome da sua marca?",
      "marcaVazia": "Nome da sua marca",
      "publico": "Para fotógrafas, videomakers, artesãs e quem faz lembranças personalizadas",
      "primeiroDia": {
        "carrossel": "nasce-ensaio",
        "instrucao": "Escolha um ensaio de Natal (com autorização), separe a ideia, a composição e a foto final, e troque no carrossel."
      }
    },
    "produtos": [
      {
        "id": "mini",
        "nome": "Mini ensaio de Natal",
        "preco": "R$ 290",
        "paraQuem": "Para a família toda",
        "estilo": "Ensaio:",
        "detalhe": "No estúdio, com cenário montado.",
        "foto": "assets/exemplo/23-polaroides.jpg"
      },
      {
        "id": "enfeite",
        "nome": "Enfeite bordado",
        "preco": "R$ 45",
        "paraQuem": "Para a árvore da família",
        "estilo": "Feito à mão:",
        "detalhe": "Com os nomes que você escolher.",
        "foto": "assets/exemplo/25-flores.jpg"
      },
      {
        "id": "impressao",
        "nome": "10 fotos impressas",
        "preco": "R$ 60",
        "paraQuem": "Para tirar as fotos do celular",
        "estilo": "Para guardar:",
        "detalhe": "Papel fotográfico, tamanho 15 × 21.",
        "foto": "assets/exemplo/22-camera.jpg"
      }
    ],
    "extras": [
      "Vale a pena imprimir?",
      "Como escolho cada detalhe",
      "Um Natal em 60 segundos"
    ],
    "reveillon": [
      "Memórias do ano",
      "A primeira foto do ano",
      "Memórias que merecem moldura"
    ],
    "reel": [
      {
        "foto": "capa",
        "texto": "Uma memória de Natal para guardar",
        "gravar": "Abertura: o seu espaço de trabalho, câmera parada."
      },
      {
        "foto": "produto",
        "texto": "{estilo} {produto}",
        "gravar": "O trabalho pronto, de perto, com luz de janela."
      },
      {
        "foto": "produto",
        "texto": "{produto} · {preco}",
        "gravar": "Um detalhe do processo. Sem aparecer? Só as mãos e o resultado."
      },
      {
        "foto": "capa",
        "texto": "Quer guardar a sua? 👇",
        "gravar": "Final: o resultado inteiro, com calma."
      }
    ],
    "stories": {
      "pergunta": "O que você quer guardar deste Natal?",
      "detalhe": "{produto} sai por {preco}.",
      "final": "Reservo o seu?",
      "link": "Falar no WhatsApp"
    },
    "trechos": {
      "legenda": "Em vez de posar na frente da árvore, montar a árvore juntos 🎄\n\nEnquadrei pelas luzinhas, desfocadas na frente, como quem espia a cena. Uma foto que parece memória, não ensaio.…",
      "reel": {
        "id": "r-nasce-ensaio",
        "nome": "A foto que parece memória",
        "duracao": "20 segundos",
        "abertura": {
          "filmar": "As luzinhas desfocadas na frente da câmera.",
          "fala": "Em vez de posar na frente da árvore…"
        },
        "cena": {
          "filmar": "A família pendurando enfeites.",
          "texto": "…montar a árvore juntos"
        },
        "resto": "+ 2 cenas, o final, a legenda e a versão para quem não quer aparecer"
      },
      "story": {
        "id": "s-nasce-ensaio",
        "nome": "Posar ou viver o momento?",
        "tela": 1,
        "adesivo": "Enquete: “Na foto de Natal você prefere…” · Posar / Viver o momento",
        "l": "st-enquete",
        "c": {
          "pergunta": "Na foto de Natal você prefere…",
          "op1": "Posar",
          "op2": "Viver o momento",
          "dica": "Vota ↓"
        },
        "f": [
          "assets/exemplo/22-camera.jpg",
          "assets/exemplo/28-luzes.jpg"
        ]
      },
      "calendario": [
        {
          "dia": 1,
          "pecas": [
            "Carrossel · Como nasce um ensaio de Natal",
            "Stories · Posar ou viver o momento?"
          ]
        },
        {
          "dia": 2,
          "pecas": [
            "Reel · A foto que parece memória"
          ]
        },
        {
          "dia": 3,
          "pecas": [
            "Carrossel · Mini ensaio de Natal",
            "Stories · Qual mini ensaio?"
          ]
        }
      ],
      "calendarioResto": "+ 7 dias com o que preparar para cada peça, e a versão expressa de 3 dias"
    }
  };
