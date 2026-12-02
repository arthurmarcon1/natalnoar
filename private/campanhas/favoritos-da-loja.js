/* KIT PAGO: Favoritos da loja (lojas de casa, decoração e presentes). Exemplo: Empório Alecrim.
   Cada peça se liga a um carrossel de public/catalogo/favoritos-da-loja.js. */
import { T, FOTOS as P, close } from "../../public/catalogo/_base.js";
import { enquete, caixinha, N, LINK_WA, montarCalendario, TUTORIAL_LOJA } from "./_comum.js";
import { rl, sq } from "./_formato.js";

const reels = [
  rl("favorito-casa", 1, "Acende comigo a favorita da casa", "15 segundos", "O fósforo, a chama e o pote: um vídeo calmo que dá vontade de sentir o cheiro.",
    "A vela favorita, fósforos, um canto bonito da loja ou da casa e luz baixa.",
    ["Close no fósforo riscando.", "Essa é a favorita da casa."],
    [["A chama acendendo o pavio, bem de perto.", "Alecrim e laranja"], ["A vela na mesa posta, com a luz baixa.", "Cheiro de casa arrumada"], ["A mão colocando o cartão de presente ao lado.", "Já vem com cartão"]],
    ["A vela acesa, câmera parada por 2 segundos.", "Vela Alecrim · R$ 69"],
    "Este roteiro já mostra só a vela e as mãos. Grave com o celular apoiado.",
    "Essa é a favorita da casa 🕯️\n\nAlecrim, casca de laranja e um fundo de baunilha. 40 horas de queima e já vem com cartão para presente.\n\nR$ 69. Me chama no WhatsApp que a gente separa a sua.\n\n#vela #presentedenatal"),
  rl("mais-vendidos", 1, "O pódio de dezembro", "15 segundos", "Contagem do 3º ao 1º. Quem assiste fica até o fim para ver o campeão.",
    "Os 3 mais vendidos do mês e uma superfície limpa (balcão ou mesa).",
    ["O balcão vazio.", "Os 3 mais vendidos de dezembro."],
    [["O 3º entra no quadro.", "3º · Caderno Planejar"], ["O 2º entra ao lado.", "2º · Par de taças"], ["O 1º entra no meio, com um toque de luz.", "1º · Vela Alecrim"]],
    ["Os três juntos, vistos de cima.", "Qual vai para a sua casa? Comenta 👇"],
    "Grave só os produtos entrando no quadro, um de cada vez.",
    "O pódio de dezembro chegou 🏆\n\n3º Caderno Planejar, 2º par de taças e, em 1º, a Vela Alecrim, que esgotou duas vezes.\n\nQual vai para a sua casa? Comenta ou me chama no WhatsApp.\n\n#maisvendidos #presentes"),
  rl("mimos-80", 1, "Mimos até R$ 80, prontos para entregar", "15 segundos", "Mostra que dá para presentear bem com pouco, e já embrulhado.",
    "Quatro mimos até R$ 80, papel de embrulho, fita e cartões.",
    ["Uma nota de 50 e uma de 20 e de 10 sobre o balcão.", "Tenho R$ 80. O que eu dou?"],
    [["A vela e o buquê seco lado a lado.", "Para a casa"], ["O caderno entrando na sacola de algodão.", "Para quem organiza tudo"], ["As mãos embrulhando, rápido.", "Embrulho + cartão: R$ 12"]],
    ["Os mimos embrulhados em fila.", "Monte o seu no WhatsApp"],
    "Grave só as mãos e os produtos sobre o balcão.",
    "Tenho R$ 80. O que eu dou? 🎁\n\nVela ou buquê seco para a casa, caderno e sacola para quem organiza tudo. E por R$ 12 sai embrulhado com cartão.\n\nMonta o seu mimo e me chama no WhatsApp.\n\n#mimos #presentesbaratos"),
  rl("preco-amigo", 1, "O som do tim-tim", "15 segundos", "O som das taças brindando prende quem assiste. Ligue o áudio.",
    "O par de taças, uma bebida clara e um fundo com luzinhas.",
    ["As duas taças vazias, paradas.", "Escuta isso."],
    [["As taças brindando, bem de perto, com o som.", "Tim-tim de verdade"], ["A bebida sendo servida.", "Na ceia…"], ["As taças com luzinhas atrás.", "…e na virada"]],
    ["As taças voltando para a caixa de presente.", "Par de taças · R$ 119"],
    "Só as taças e as mãos. O som faz o vídeo.",
    "Favorito com preço de amigo 🥂\n\nPar de taças de cristal, borda fina e som de tim-tim de verdade. Vai à lava-louças e chega em caixa de presente.\n\nR$ 119 ou 2x. Reserve pelo direct.\n\n#tacas #presentedenatal"),
  rl("por-que-amamos", 1, "Como nasce um buquê seco", "20 segundos", "O buquê sendo montado do zero. Bastidor de loja vende confiança.",
    "As flores secas soltas, fita, tesoura e um cartão escrito à mão.",
    ["As flores secas espalhadas na mesa, vistas de cima.", "Por que a gente ama este buquê?"],
    [["As mãos separando as flores por cor.", "Flores secas: duram meses"], ["A fita sendo amarrada.", "Montado aqui na loja"], ["O cartão escrito à mão entrando.", "Com cartão escrito à mão"]],
    ["O buquê pronto sobre a estante.", "Encomende o seu pelo WhatsApp"],
    "Este roteiro já é feito só com as mãos e as flores.",
    "Por que a gente ama este buquê? 💐\n\nFlores secas que duram meses, montado aqui na loja com fita e cartão escrito à mão. Decora sem precisar de vaso.\n\nEncomende o seu pelo WhatsApp.\n\n#buqueseco #decoracao"),
  rl("dizem", 2, "Ela voltou para levar uma para ela", "15 segundos", "Uma frase de cliente lida na tela, com o produto que ela comprou.",
    "Um elogio de cliente (com autorização) e o produto do elogio.",
    ["A tela do celular com a mensagem da cliente.", "Recebi essa mensagem ontem."],
    [["Close na frase em destaque.", "“Voltei para levar uma para mim”"], ["O produto na prateleira.", "A favorita das clientes"], ["Uma cliente (ou mão) levando a sacola.", "Presente que vira hábito"]],
    ["A loja vista da porta.", "Passa para sentir o cheiro ou chama no WhatsApp"],
    "Use só o print, o produto e a sacola.",
    "Ela comprou a vela para dar de presente e voltou para levar uma para ela 🤍\n\nPresente bom é o que vira hábito.\n\nPassa na loja para sentir o cheiro ou me chama no WhatsApp.\n\n#clientesatisfeita #vela"),
  rl("ja-tem-tudo", 2, "Para quem já tem tudo", "15 segundos", "Três perfis difíceis de presentear, três respostas rápidas.",
    "O par de taças, o caderno e a vela, cada um num canto da mesa.",
    ["Você (ou a mão) com a cara de dúvida segurando um papel escrito “ela tem tudo”.", "Ela já tem tudo. E agora?"],
    [["As taças entrando no quadro.", "Adora receber? Taças"], ["O caderno abrindo.", "Vive de listas? Caderno"], ["A vela acendendo.", "Precisa de pausa? Vela"]],
    ["Os três embrulhados.", "Me conta como ela é no direct"],
    "Troque a abertura por uma tela de texto e siga só com os produtos.",
    "Ela já tem tudo. E agora? 🤔\n\nA que adora receber ganha taças. A que vive de listas ganha caderno. A que precisa de pausa ganha vela.\n\nMe conta como ela é no direct que eu indico o presente.\n\n#presentes #amigosecreto"),
  rl("combinam", 2, "Duplas que a equipe montou", "15 segundos", "Duas peças se juntam num corte. Mostra o preço da dupla.",
    "As três duplas (vela e buquê, caderno e sacola, taças e luzinhas).",
    ["Duas mãos trazendo duas peças ao mesmo tempo.", "Favoritos que combinam."],
    [["Vela e buquê se juntando.", "Vela + buquê · R$ 139"], ["O caderno entrando na sacola.", "Caderno + sacola · R$ 89"], ["As taças com as luzinhas acesas.", "Taças + luzinhas · R$ 168"]],
    ["As três duplas embrulhadas.", "Qual dupla é a sua? Comenta 👇"],
    "Grave só as mãos e as peças sobre o balcão.",
    "Favoritos que combinam, montados pela equipe 💫\n\nVela + buquê seco, caderno + sacola ou taças + luzinhas.\n\nQual dupla é a sua? Comenta ou me chama no WhatsApp que a gente embrulha.\n\n#presentes #duplas"),
  rl("mesa-virada", 3, "Monta comigo a mesa da virada", "20 segundos", "A mesa vazia ganha luz em três passos, em timelapse.",
    "Uma mesa, um vidro com luzinhas, velas baixas e as taças.",
    ["A mesa vazia, câmera do alto.", "Monta comigo a mesa da virada?"],
    [["As luzinhas entrando no vidro, no centro.", "1 · luz no centro"], ["As velas baixas em volta.", "2 · velas baixas"], ["As taças servidas.", "3 · taças antes da meia-noite"]],
    ["A mesa pronta, com as luzinhas acesas.", "Manda a foto da sua mesa no WhatsApp"],
    "O timelapse mostra só a mesa e as mãos.",
    "Monta comigo a mesa da virada? ✨\n\nLuzinhas no centro, velas baixas para não atrapalhar a conversa e taças servidas antes da meia-noite.\n\nManda a foto da sua mesa no WhatsApp que a gente sugere o que combina.\n\n#mesaposta #reveillon"),
  rl("favoritos-ano", 3, "Os campeões de 2026", "15 segundos", "Retrospectiva rápida dos produtos que mais saíram no ano.",
    "Os 4 produtos mais vendidos do ano e um cartão com “2026”.",
    ["Um cartão escrito “2026” na mão.", "Os favoritos do ano foram…"],
    [["A vela, rápido.", "Vela Alecrim"], ["As taças, rápido.", "Par de taças"], ["O buquê e o caderno juntos.", "Buquê seco e caderno"]],
    ["Os quatro juntos na prateleira.", "Qual foi o seu? Conta nos comentários"],
    "Só os produtos e o cartão na mão.",
    "Os favoritos de 2026 🏆\n\nVela Alecrim, par de taças, buquê seco e caderno Planejar. Cada um tem uma cliente por trás.\n\nQual foi o seu? Conta nos comentários ou me chama no WhatsApp.\n\n#retrospectiva #favoritos"),
  rl("ultimo-dia", 3, "Último dia na loja antes da virada", "15 segundos", "Horários e o que ainda tem, com urgência gentil.",
    "A porta da loja, o cartaz de horário e os produtos que ainda têm.",
    ["A porta da loja abrindo.", "Último dia de favoritos antes da virada."],
    [["O cartaz de horário de perto.", "Aberto até as 18h"], ["A prateleira com o que ainda tem.", "Ainda temos"], ["A mão pegando a última vela.", "Retirada até 12h do dia 31"]],
    ["As luzes da loja apagando.", "Até 2027 ✨"],
    "Grave a loja, o cartaz e a prateleira. Ninguém precisa aparecer.",
    "Último dia de favoritos antes da virada ✨\n\nLoja aberta até as 18h no dia 30 e meio período no dia 31, com retirada de encomendas até 12h.\n\nAinda temos vela, taças e luzinhas. Me chama no WhatsApp para separar.\n\n#ultimosdias #reveillon")
];

const stories = [
  sq("favorito-casa", 1, "Já sentiu esse cheiro?", "A vela favorita, o cheiro e a reserva.", "A vela acesa e de perto.", [
    { ...T("st-abre", { titulo: "A favorita da *casa*", apoio: "Alecrim, laranja e baunilha." }, [P.vela]), nota: N("A vela acesa, com luz baixa.") },
    { ...T("st-foto", { titulo: "40 horas de *queima*", texto: "Pote de vidro reaproveitável e cartão para presente.", preco: "R$ 69" }, [P.vela], { aj: [close(1.6, 0.5, 0.5)] }), nota: N("A vela de perto.") },
    { ...T("st-acao", { titulo: "Separo a *sua*?", texto: "Retirada na loja ou entrega na cidade.", botao: "Quero a minha", dica: "Toque no link ↓" }, [P.vela]), nota: N("A vela embalada.", LINK_WA) }
  ]),
  sq("mais-vendidos", 1, "Adivinha o mais vendido", "Enquete com dois favoritos, o campeão e a caixinha.", "Dois produtos lado a lado e o campeão.", [
    { ...T("st-enquete", { pergunta: "Qual é o *mais vendido*?", op1: "Vela", op2: "Taças", dica: "Arrisca aqui ↓" }, [P.vela, P.tacas]), nota: N("Esquerda: a vela. Direita: as taças.", enquete("Qual é o mais vendido?", "Vela", "Taças")) },
    { ...T("st-foto", { titulo: "Deu *vela*!", texto: "A Vela Alecrim esgotou duas vezes em dezembro.", preco: "R$ 69" }, [P.vela]), nota: N("O mais vendido de verdade.") },
    { ...T("st-caixa", { titulo: "Para quem é o *presente*?", apoio: "Eu indico o favorito certo.", dica: "Me conta aqui ↓" }, [P.caderno]), nota: N("Outro favorito da loja.", caixinha("Para quem é o presente?")) }
  ]),
  sq("mimos-80", 1, "Quanto você quer gastar?", "Enquete de valor, a lista de mimos e a encomenda.", "Os mimos embrulhados.", [
    { ...T("st-enquete", { pergunta: "Quanto você quer *gastar*?", op1: "Até R$ 50", op2: "Até R$ 80", dica: "Vota ↓" }, [P.caderno, P.vela]), nota: N("Dois mimos de valores diferentes.", enquete("Quanto você quer gastar?", "Até R$ 50", "Até R$ 80")) },
    { ...T("st-lista", { titulo: "Mimos *até R$ 80*", item1: "Sacola de algodão · R$ 39", item2: "Caderno Planejar · R$ 54", item3: "Vela Alecrim · R$ 69", apoio: "Embrulho + cartão por R$ 12." }), nota: N("Esta tela não usa foto. Confira nomes e preços.") },
    { ...T("st-acao", { titulo: "Monte o *seu mimo*", texto: "Escolhe que a gente embrulha.", botao: "Montar o meu", dica: "Toque no link ↓" }, [P.presentes]), nota: N("Os mimos embrulhados.", LINK_WA) }
  ]),
  sq("preco-amigo", 1, "Ceia ou virada?", "Enquete de uso, as taças e a reserva.", "As taças brindando.", [
    { ...T("st-enquete", { pergunta: "As taças vão para a…", op1: "Ceia", op2: "Virada", dica: "Vota ↓" }, [P.tacas, P.luzes]), nota: N("As taças e um fundo de festa.", enquete("As taças vão para a…", "Ceia", "Virada")) },
    { ...T("st-foto", { titulo: "Par de *taças*", texto: "Cristal de borda fina, em caixa de presente.", preco: "R$ 119" }, [P.tacas]), nota: N("As taças de perto.") },
    { ...T("st-acao", { titulo: "Reserve o *seu par*", texto: "Entrega cuidadosa na cidade.", botao: "Reservar", dica: "Toque no link ↓" }, [P.tacas], { aj: [close(1.6, 0.5, 0.5)] }), nota: N("As taças na caixa.", LINK_WA) }
  ]),
  sq("por-que-amamos", 1, "Flores que não murcham", "Abertura com o buquê, os motivos e a encomenda.", "O buquê seco inteiro.", [
    { ...T("st-abre", { titulo: "Flores que *não murcham*", apoio: "Duram até depois do Ano-Novo." }, [P.flores]), nota: N("O buquê seco inteiro.") },
    { ...T("st-lista", { titulo: "Por que a gente *ama*", item1: "Dura meses", item2: "Montado aqui na loja", item3: "Decora sem vaso", apoio: "Cartão escrito à mão." }), nota: N("Esta tela não usa foto.") },
    { ...T("st-acao", { titulo: "Encomende o *seu*", texto: "Escolha as cores que a gente monta.", botao: "Encomendar", dica: "Toque no link ↓" }, [P.flores], { aj: [close(1.6, 0.5, 0.5)] }), nota: N("O buquê de perto.", LINK_WA) }
  ]),
  sq("mesa-virada", 3, "Sua mesa da virada", "Enquete de mesa, a dica e a caixinha.", "A mesa com luzinhas e as taças.", [
    { ...T("st-enquete", { pergunta: "Sua virada vai ser…", op1: "Em casa", op2: "Na praia", dica: "Vota ↓" }, [P.luzes, P.tacas]), nota: N("Uma mesa em casa e um brinde.", enquete("Sua virada vai ser…", "Em casa", "Na praia")) },
    { ...T("st-foto", { titulo: "Luz no *centro*", texto: "Luzinhas dentro de um vidro e velas baixas.", preco: "R$ 49" }, [P.luzes]), nota: N("As luzinhas acesas.") },
    { ...T("st-caixa", { titulo: "Manda a foto da *sua mesa*", apoio: "A gente sugere o que combina.", dica: "Escreve aqui ↓" }, [P.tacas]), nota: N("As taças servidas.", caixinha("Como é a sua mesa?")) }
  ]),
  sq("favoritos-ano", 3, "Qual foi o seu favorito?", "Enquete do ano, os campeões e o agradecimento.", "Os campeões do ano juntos.", [
    { ...T("st-enquete", { pergunta: "Seu favorito de *2026*", op1: "Vela", op2: "Buquê", dica: "Vota ↓" }, [P.vela, P.flores]), nota: N("Dois favoritos do ano.", enquete("Seu favorito de 2026", "Vela", "Buquê")) },
    { ...T("st-texto", { titulo: "Cada favorito tem uma *cliente* por trás.", apoio: "Obrigada por este ano →" }), nota: N("Esta tela não usa foto.") },
    { ...T("st-caixa", { titulo: "O que você quer ver em *2027*?", apoio: "A gente lê tudo.", dica: "Conta aqui ↓" }, [P.luzes]), nota: N("A loja ou uma prateleira.", caixinha("O que você quer ver em 2027?")) }
  ]),
  sq("ultimo-dia", 3, "Último dia antes da virada", "Horários, o que ainda tem e a reserva.", "A porta da loja e a prateleira.", [
    { ...T("st-texto", { titulo: "Último dia de *favoritos*.", apoio: "Horários da virada →" }), nota: N("Esta tela não usa foto.") },
    { ...T("st-lista", { titulo: "*Horários*", item1: "30/12: até as 18h", item2: "31/12: meio período", item3: "Encomendas até 12h do dia 31", apoio: "Ajuste os horários da sua loja." }), nota: N("Esta tela não usa foto. Confira os horários.") },
    { ...T("st-acao", { titulo: "Ainda *temos*", texto: "Vela, taças e luzinhas.", botao: "Separar o meu", dica: "Toque no link ↓" }, [P.vela]), nota: N("Uma prateleira com o que ainda tem.", LINK_WA) }
  ])
];

export default {
  id: "favoritos-da-loja",
  nome: "Favoritos da loja",
  resumo: "Os produtos que as clientes mais amam, com prova social, combinações e mimos prontos para presentear.",
  reels, stories,
  calendario: montarCalendario({
    natal: ["favorito-casa", "mais-vendidos", "mimos-80", "preco-amigo", "por-que-amamos"], extras: ["dizem", "ja-tem-tudo", "combinam"], virada: ["mesa-virada", "favoritos-ano", "ultimo-dia"],
    reels, stories, wa: ["w-favorito", "w-prazo"],
    prep: {
      "favorito-casa": "Escolha o produto que as clientes mais elogiam, fotografe inteiro e de perto, e troque as fotos no carrossel.",
      "mais-vendidos": "Os 3 produtos que mais venderam no mês, um em cada foto.",
      "mimos-80": "Quatro produtos até R$ 80 e o preço do embrulho.",
      "preco-amigo": "O produto com melhor preço e um detalhe dele de perto.",
      "por-que-amamos": "Um produto feito ou montado na loja, inteiro e em detalhes.",
      "dizem": "Um elogio de cliente (com autorização) e o produto do elogio.",
      "ja-tem-tudo": "Três produtos para três perfis de cliente.",
      "combinam": "Três duplas de produtos que vendem juntas.",
      "mesa-virada": "Os produtos que vão na mesa da virada e uma foto da mesa pronta.",
      "favoritos-ano": "Os 4 produtos mais vendidos do ano.",
      "ultimo-dia": "Os horários da virada e três produtos que ainda tem."
    },
    dica: "Publique o feed entre 11h e 13h ou entre 18h e 20h. Stories podem sair ao longo do dia. A mensagem “Resposta a quem pergunta o preço” serve para qualquer dia."
  }),
  whatsapp: [
    { id: "w-preco", titulo: "Resposta a quem pergunta o preço", quando: "Quando alguém pergunta “quanto custa?”.",
      texto: "Oi, [nome]! Tudo bem? 😊 O [produto] sai por R$ [preço] e sai embrulhado com cartão por mais R$ 12. Quer que eu separe para retirar ou envie para a sua casa?" },
    { id: "w-favorito", titulo: "Sugestão de favorito para presentear", quando: "Para clientes que já compraram com você. Envie uma por uma.",
      texto: "Oi, [nome]! Aqui é da [nome da loja] 🎄 O [produto] que você levou é o favorito das clientes este mês. Quer presentear alguém com ele? Eu deixo embrulhado." },
    { id: "w-prazo", titulo: "Aviso de prazo de entrega e retirada", quando: "Nos últimos dias antes do Natal e da virada.",
      texto: "Oi, [nome]! Passando para avisar: entregas até [data] e retirada na loja até [data] 🎁 Se ainda falta algum presente, me chama que eu separo hoje." }
  ],
  tutorial: TUTORIAL_LOJA
};
