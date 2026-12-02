/* =====================================================================
   DEMONSTRAÇÃO PÚBLICA: Um ano de boas histórias
   Só o que aparece para quem ainda não comprou: 3 exemplos, as telas de amostra e TRECHOS
   reais do kit (o começo de um roteiro, uma tela de Stories e os 3 primeiros dias do calendário).
   O conteúdo completo fica em private/campanhas/um-ano-de-boas-historias.js e só sai pela área da cliente.
   Os trechos são cópias exatas do kit (tests/logic.test.mjs confere). Fotos: public/assets/exemplo/.
   ===================================================================== */
export default {
    "marca": "Studio Clara",
    "faixa": "o seu ano",
    "capaFoto": "assets/exemplo/27-caderno.jpg",
    "capa": {
      "texto": "Um ano de",
      "preco": "boas histórias",
      "apoio": "A sua retrospectiva →"
    },
    "abertura": {
      "carrossel": "em-numeros",
      "capas": [
        "em-numeros",
        "depoimentos",
        "retrospectiva"
      ],
      "convite": "Quer ver com o nome da sua marca?",
      "marcaVazia": "Nome da sua marca",
      "publico": "Para qualquer prestador de serviço com portfólio",
      "primeiroDia": {
        "carrossel": "em-numeros",
        "instrucao": "Levante os seus números do ano (clientes, trabalhos, cursos), separe imagens do seu trabalho e troque no carrossel."
      }
    },
    "produtos": [
      {
        "id": "projeto",
        "nome": "Projeto completo",
        "preco": "R$ 1.200",
        "paraQuem": "Para quem quer começar o ano do zero",
        "estilo": "Janeiro:",
        "detalhe": "Da conversa à entrega final.",
        "foto": "assets/exemplo/27-caderno.jpg"
      },
      {
        "id": "sessao",
        "nome": "Sessão de fotos de produto",
        "preco": "R$ 450",
        "paraQuem": "Para lojas e ateliês",
        "estilo": "Junho:",
        "detalhe": "Na luz da manhã, no seu espaço.",
        "foto": "assets/exemplo/25-flores.jpg"
      },
      {
        "id": "consultoria",
        "nome": "Consultoria de 1 hora",
        "preco": "R$ 180",
        "paraQuem": "Para tirar dúvidas antes de começar",
        "estilo": "Dezembro:",
        "detalhe": "Online ou no estúdio.",
        "foto": "assets/exemplo/22-camera.jpg"
      }
    ],
    "extras": [
      "Quanto tempo leva um projeto?",
      "O projeto favorito do ano",
      "A história por trás deste trabalho"
    ],
    "reveillon": [
      "Metas para 2027",
      "O álbum do ano",
      "Obrigada por este ano"
    ],
    "reel": [
      {
        "foto": "capa",
        "texto": "O meu ano em boas histórias",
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
        "texto": "Fez parte do meu ano? Comenta 👇",
        "gravar": "Final: o resultado inteiro, com calma."
      }
    ],
    "stories": {
      "pergunta": "Você fez parte do meu 2026?",
      "detalhe": "{produto} sai por {preco}.",
      "final": "Quer começar 2027 comigo?",
      "link": "Falar no WhatsApp"
    },
    "trechos": {
      "legenda": "Comecei 2026 com a agenda vazia e uma meta escrita no caderno 📓\n\nEm junho veio o primeiro trabalho grande, por indicação. Fecho o ano com a agenda de janeiro quase cheia.…",
      "reel": {
        "id": "r-retrospectiva",
        "nome": "De janeiro a dezembro",
        "duracao": "20 segundos",
        "abertura": {
          "filmar": "O caderno aberto na meta de janeiro.",
          "fala": "Janeiro: agenda vazia e uma meta no caderno."
        },
        "cena": {
          "filmar": "O primeiro trabalho grande.",
          "texto": "Junho: o primeiro projeto grande"
        },
        "resto": "+ 2 cenas, o final, a legenda e a versão para quem não quer aparecer"
      },
      "story": {
        "id": "s-retrospectiva",
        "nome": "Seu ano foi…",
        "tela": 1,
        "adesivo": "Enquete: “Seu 2026 foi…” · Corrido / Tranquilo",
        "l": "st-enquete",
        "c": {
          "pergunta": "Seu 2026 foi…",
          "op1": "Corrido",
          "op2": "Tranquilo",
          "dica": "Vota ↓"
        },
        "f": [
          "assets/exemplo/27-caderno.jpg",
          "assets/exemplo/25-flores.jpg"
        ]
      },
      "calendario": [
        {
          "dia": 1,
          "pecas": [
            "Carrossel · Meu ano em números",
            "Stories · Adivinha quantas clientes"
          ]
        },
        {
          "dia": 2,
          "pecas": [
            "Reel · Meu 2026 em números"
          ]
        },
        {
          "dia": 3,
          "pecas": [
            "Carrossel · Depoimentos do ano",
            "Stories · O que dizem"
          ]
        }
      ],
      "calendarioResto": "+ 7 dias com o que preparar para cada peça, e a versão expressa de 3 dias"
    }
  };
