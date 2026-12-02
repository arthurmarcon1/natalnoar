/* =====================================================================
   DEMONSTRAÇÃO PÚBLICA: Um tempo para cuidar
   Só o que aparece para quem ainda não comprou: 3 exemplos, as telas de amostra e TRECHOS
   reais do kit (o começo de um roteiro, uma tela de Stories e os 3 primeiros dias do calendário).
   O conteúdo completo fica em private/campanhas/um-tempo-para-cuidar.js e só sai pela área da cliente.
   Os trechos são cópias exatas do kit (tests/logic.test.mjs confere). Fotos: public/assets/exemplo/.
   ===================================================================== */
export default {
    "marca": "Espaço Lume",
    "faixa": "uma pausa",
    "capaFoto": "assets/exemplo/20-spa.jpg",
    "capa": {
      "texto": "Uma pausa",
      "preco": "para você",
      "apoio": "No meio de dezembro →"
    },
    "abertura": {
      "carrossel": "pausa",
      "capas": [
        "pausa",
        "pele-fotos",
        "ritual"
      ],
      "convite": "Quer ver com o nome da sua marca?",
      "marcaVazia": "Nome da sua marca",
      "publico": "Para esteticistas, massoterapeutas, manicures e terapeutas",
      "primeiroDia": {
        "carrossel": "pausa",
        "instrucao": "Fotografe a sua sala de atendimento com luz suave e um detalhe do serviço, e troque as fotos no carrossel."
      }
    },
    "produtos": [
      {
        "id": "massagem",
        "nome": "Massagem relaxante",
        "preco": "R$ 150",
        "paraQuem": "Para quem trabalhou o ano todo",
        "estilo": "Pausa:",
        "detalhe": "Uma hora, sala aquecida.",
        "foto": "assets/exemplo/20-spa.jpg"
      },
      {
        "id": "pes",
        "nome": "Spa dos pés",
        "preco": "R$ 90",
        "paraQuem": "Para estrear a sandália",
        "estilo": "Cuidado:",
        "detalhe": "Esfoliação e hidratação.",
        "foto": "assets/exemplo/21-esmaltes.jpg"
      },
      {
        "id": "pele",
        "nome": "Limpeza de pele",
        "preco": "R$ 180",
        "paraQuem": "Para as fotos da ceia",
        "estilo": "Pele:",
        "detalhe": "Faça uma semana antes da festa.",
        "foto": "assets/exemplo/19-vela.jpg"
      }
    ],
    "extras": [
      "Dê de presente um tempo",
      "Cuidado em dobro",
      "Por que eu uso lavanda"
    ],
    "reveillon": [
      "Comece o ano descansada",
      "Ritual de fim de ano",
      "Um ano de cuidado"
    ],
    "reel": [
      {
        "foto": "capa",
        "texto": "Uma pausa no meio de dezembro",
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
        "texto": "Agende pelo WhatsApp 👇",
        "gravar": "Final: o resultado inteiro, com calma."
      }
    ],
    "stories": {
      "pergunta": "Você está precisando de uma pausa?",
      "detalhe": "{produto} sai por {preco}.",
      "final": "Reservo o seu horário?",
      "link": "Falar no WhatsApp"
    },
    "trechos": {
      "legenda": "Uma pausa no meio de dezembro 🕯️\n\nMassagem relaxante de 60 minutos com pedras quentes e óleo de lavanda: o corpo desacelera.…",
      "reel": {
        "id": "r-pausa",
        "nome": "60 minutos em 15 segundos",
        "duracao": "15 segundos",
        "abertura": {
          "filmar": "A porta da sala se abrindo devagar.",
          "fala": "Uma pausa no meio de dezembro."
        },
        "cena": {
          "filmar": "As pedras quentes na mesa, com vapor.",
          "texto": "Pedras quentes"
        },
        "resto": "+ 2 cenas, o final, a legenda e a versão para quem não quer aparecer"
      },
      "story": {
        "id": "s-pausa",
        "nome": "Você precisa de uma pausa?",
        "tela": 1,
        "adesivo": "Enquete: “Como estão os seus ombros?” · Leves / Na orelha",
        "l": "st-enquete",
        "c": {
          "pergunta": "Como estão os seus *ombros*?",
          "op1": "Leves",
          "op2": "Na orelha",
          "dica": "Vota ↓"
        },
        "f": [
          "assets/exemplo/20-spa.jpg",
          "assets/exemplo/19-vela.jpg"
        ]
      },
      "calendario": [
        {
          "dia": 1,
          "pecas": [
            "Carrossel · Uma pausa no meio de dezembro",
            "Stories · Você precisa de uma pausa?"
          ]
        },
        {
          "dia": 2,
          "pecas": [
            "Reel · 60 minutos em 15 segundos"
          ]
        },
        {
          "dia": 3,
          "pecas": [
            "Carrossel · Dezembro também é para você",
            "Stories · E a sua pausa?"
          ]
        }
      ],
      "calendarioResto": "+ 7 dias com o que preparar para cada peça, e a versão expressa de 3 dias"
    }
  };
