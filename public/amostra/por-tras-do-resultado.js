/* =====================================================================
   DEMONSTRAÇÃO PÚBLICA: Por trás do resultado
   Só o que aparece para quem ainda não comprou: 3 exemplos, as telas de amostra e TRECHOS
   reais do kit (o começo de um roteiro, uma tela de Stories e os 3 primeiros dias do calendário).
   O conteúdo completo fica em private/campanhas/por-tras-do-resultado.js e só sai pela área da cliente.
   Os trechos são cópias exatas do kit (tests/logic.test.mjs confere). Fotos: public/assets/exemplo/.
   ===================================================================== */
export default {
    "marca": "Ana Luz Fotografia",
    "faixa": "os bastidores",
    "capaFoto": "assets/exemplo/22-camera.jpg",
    "capa": {
      "texto": "Por trás do",
      "preco": "resultado",
      "apoio": "Os bastidores →"
    },
    "abertura": {
      "carrossel": "historia-ensaio",
      "capas": [
        "historia-ensaio",
        "tons-make",
        "decisao"
      ],
      "convite": "Quer ver com o nome da sua marca?",
      "marcaVazia": "Nome da sua marca",
      "publico": "Para fotógrafas, maquiadoras, cabeleireiras e quem mostra o processo do trabalho",
      "primeiroDia": {
        "carrossel": "historia-ensaio",
        "instrucao": "Escolha um trabalho com história (com autorização), separe o lugar, um bastidor e o resultado, e troque as fotos no carrossel."
      }
    },
    "produtos": [
      {
        "id": "ensaio",
        "nome": "Ensaio de Natal",
        "preco": "R$ 450",
        "paraQuem": "Para a família toda",
        "estilo": "Bastidor:",
        "detalhe": "Em casa, com a árvore montada.",
        "foto": "assets/exemplo/23-polaroides.jpg"
      },
      {
        "id": "make",
        "nome": "Make de festa",
        "preco": "R$ 160",
        "paraQuem": "Para a ceia",
        "estilo": "Escolha:",
        "detalhe": "Tons pensados para o seu look.",
        "foto": "assets/exemplo/07-glow.jpg"
      },
      {
        "id": "penteado",
        "nome": "Penteado de festa",
        "preco": "R$ 140",
        "paraQuem": "Para a confra",
        "estilo": "Segredo:",
        "detalhe": "Firme do começo ao fim da festa.",
        "foto": "assets/exemplo/08-penteado.jpg"
      }
    ],
    "extras": [
      "A dúvida que todo mundo faz",
      "Como escolho cada detalhe",
      "A história por trás desta foto"
    ],
    "reveillon": [
      "Meu ano em bastidores",
      "Agenda de 2027 aberta",
      "Obrigada por confiar"
    ],
    "reel": [
      {
        "foto": "capa",
        "texto": "O que acontece antes do resultado",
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
        "texto": "Quer ver mais bastidores? Comenta 👇",
        "gravar": "Final: o resultado inteiro, com calma."
      }
    ],
    "stories": {
      "pergunta": "Você gosta de ver bastidores?",
      "detalhe": "{produto} sai por {preco}.",
      "final": "Quer o seu?",
      "link": "Falar no WhatsApp"
    },
    "trechos": {
      "legenda": "Desliguei o flash e esperei o sol baixar ☀️\n\nA luz lateral desenha o rosto e não apaga as luzinhas da árvore. Foto com clima de Natal, sem parecer estúdio.…",
      "reel": {
        "id": "r-decisao",
        "nome": "Desliguei o flash",
        "duracao": "15 segundos",
        "abertura": {
          "filmar": "A câmera com o flash ligado.",
          "fala": "Com flash ficou assim…"
        },
        "cena": {
          "filmar": "A foto com flash, plana.",
          "texto": "Com flash"
        },
        "resto": "+ 2 cenas, o final, a legenda e a versão para quem não quer aparecer"
      },
      "story": {
        "id": "s-decisao",
        "nome": "Flash ou luz natural?",
        "tela": 1,
        "adesivo": "Enquete: “Qual você prefere?” · Com flash / Luz natural",
        "l": "st-enquete",
        "c": {
          "pergunta": "Qual você *prefere*?",
          "op1": "Com flash",
          "op2": "Luz natural",
          "dica": "Vota ↓"
        },
        "f": [
          "assets/exemplo/22-camera.jpg",
          "assets/exemplo/23-polaroides.jpg"
        ]
      },
      "calendario": [
        {
          "dia": 1,
          "pecas": [
            "Carrossel · A história de um ensaio",
            "Stories · Quer saber como foi?"
          ]
        },
        {
          "dia": 2,
          "pecas": [
            "Reel · A história de um ensaio em 20 segundos"
          ]
        },
        {
          "dia": 3,
          "pecas": [
            "Carrossel · Como escolhi os tons",
            "Stories · Nude ou vinho?"
          ]
        }
      ],
      "calendarioResto": "+ 7 dias com o que preparar para cada peça, e a versão expressa de 3 dias"
    }
  };
