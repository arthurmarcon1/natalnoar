/* KIT PAGO: Por trás do resultado (prestadores de serviço: bastidores e escolhas do profissional).
   Exemplo: Ana Luz Fotografia, com variações para maquiadora e cabeleireira.
   Cada peça se liga a um carrossel de public/catalogo/por-tras-do-resultado.js. */
import { T, FOTOS as P, close } from "../../public/catalogo/_base.js";
import { enquete, caixinha, N, LINK_WA, montarCalendario, TUTORIAL_SERVICO } from "./_comum.js";
import { rl, sq } from "./_formato.js";

const reels = [
  rl("historia-ensaio", 1, "A história de um ensaio em 20 segundos", "20 segundos", "Conta o ensaio em três atos: o pedido, a escolha e a foto final.",
    "Fotos ou vídeos curtos de um ensaio (com autorização): o lugar antes, você trabalhando e as fotos prontas.",
    ["A sala vazia, com a árvore montada.", "Eles queriam fotos em casa, com o cachorro junto."],
    [["A luz da janela entrando de lado.", "Esperei a luz das 17h"], ["A câmera clicando, de perto.", "Nada de flash"], ["As fotos prontas passando.", "Fotos que parecem lembrança"]],
    ["A foto favorita parada por 2 segundos.", "Agenda de Natal no WhatsApp"],
    "Mostre só o lugar, a câmera e as fotos prontas. Você não precisa aparecer.",
    "Eles queriam fotos em casa, com a árvore montada e o cachorro junto 🎄\n\nFotografei às 17h, com a luz da janela entrando de lado. Nada de flash. O resultado: fotos que parecem lembrança, não pose.\n\nQuer contar a história da sua família? Me chama no WhatsApp.\n\n#ensaiodenatal #bastidores"),
  rl("tons-make", 1, "Por que eu escolhi o batom vinho", "15 segundos", "Mostra a decisão profissional: dois batons, um vestido, uma escolha.",
    "Uma cliente pronta (com autorização), os dois batons testados e a foto do vestido.",
    ["Dois batons na mão, um nude e um vinho.", "Nude ou vinho? Eu escolhi pelo vestido."],
    [["A foto do vestido branco.", "O vestido era branco"], ["O batom vinho sendo aplicado, de perto.", "Contraste na medida"], ["O dourado no centro da pálpebra.", "Dourado só no centro"]],
    ["A cliente pronta, de perfil.", "Me conte a sua festa no WhatsApp"],
    "Grave só as mãos, os batons e o resultado nos olhos e na boca.",
    "Nude ou vinho? Eu escolhi pelo vestido 💄\n\nO vestido era branco, então o vinho trouxe contraste na medida. E o dourado só no centro da pálpebra acende o olhar nas fotos.\n\nQuer uma make pensada para o seu look? Me chama no WhatsApp.\n\n#maquiagem #bastidores"),
  rl("ninguem-ve", 1, "O que segura um penteado por 6 horas", "15 segundos", "Revela os grampos escondidos. Bastidor técnico que impressiona.",
    "Uma cliente com penteado (com autorização), grampos, pente e um relógio.",
    ["O coque pronto, de costas.", "Seis horas de festa. O segredo?"],
    [["O lavatório com o produto de fixação.", "Começa no lavatório"], ["As mãos colocando grampos em cruz.", "Grampos em cruz, escondidos"], ["O relógio marcando 6 horas depois.", "Continuou no lugar"]],
    ["O penteado de perto, girando.", "Agenda de festas no WhatsApp"],
    "Este roteiro já mostra só o cabelo e as mãos.",
    "Seis horas de festa e o penteado continuou no lugar 💇‍♀️\n\nO segredo começa no lavatório, com fixação leve, e está nos grampos escondidos em cruz.\n\nTem festa chegando? Me chama no WhatsApp.\n\n#penteado #bastidores"),
  rl("depoimento", 1, "Antes do clique vem a conversa", "15 segundos", "Mostra a preparação: a conversa, a visita e a lista de fotos.",
    "O seu caderno ou celular com a lista de fotos e um print de depoimento (com autorização).",
    ["O caderno aberto com anotações.", "Meu trabalho começa antes do clique."],
    [["A tela de uma conversa com a cliente.", "Entendo a família"], ["O lugar do ensaio, vazio.", "Vejo a luz antes"], ["A lista de fotos riscada.", "Nada fica de fora"]],
    ["O depoimento da cliente na tela.", "“A minha mãe rindo, coisa rara”"],
    "Use só o caderno, as telas e o lugar.",
    "Meu trabalho começa antes do clique: na conversa 📷\n\nEntendo a família, visito o lugar para ver a luz e faço a lista das fotos que não podem faltar.\n\nQuer um ensaio assim? Me chama no WhatsApp.\n\n#fotografia #bastidores"),
  rl("decisao", 1, "Desliguei o flash", "15 segundos", "Antes e depois da mesma cena: com flash e com luz natural.",
    "Duas fotos da mesma cena, uma com flash e outra com luz natural.",
    ["A câmera com o flash ligado.", "Com flash ficou assim…"],
    [["A foto com flash, plana.", "Com flash"], ["O dedo desligando o flash.", "Esperei o sol baixar"], ["A foto com luz natural.", "Luz natural"]],
    ["As duas lado a lado.", "Qual você prefere? Comenta 👇"],
    "Só a câmera e as duas fotos na tela.",
    "Desliguei o flash e esperei o sol baixar ☀️\n\nA luz lateral desenha o rosto e não apaga as luzinhas da árvore. Foto com clima de Natal, sem parecer estúdio.\n\nQual você prefere? Comenta ou me chama no WhatsApp.\n\n#fotografia #luznatural"),
  rl("duvida", 2, "Preciso saber posar?", "15 segundos", "Responde à dúvida mais comum com bastidor de direção.",
    "Um vídeo seu dirigindo uma cliente (ou só a sua voz) e fotos espontâneas do resultado.",
    ["Você olhando para a câmera.", "“Preciso saber posar?”"],
    [["Bastidor: você mostrando um movimento.", "Eu guio cada movimento"], ["A cliente rindo, espontânea.", "Você só fica à vontade"], ["A foto final.", "O resultado"]],
    ["Você de novo, sorrindo.", "Manda sua dúvida no direct"],
    "Troque a abertura por uma tela de texto e mostre só as fotos espontâneas.",
    "“Preciso saber posar?” Essa é a pergunta que eu mais ouço 💬\n\nNão precisa. Eu guio cada movimento: você só precisa estar à vontade com quem ama.\n\nFicou com outra dúvida? Manda no direct que eu respondo.\n\n#ensaio #duvidas"),
  rl("cada-detalhe", 2, "Luz, roupa, lugar e horário", "20 segundos", "Quatro escolhas, quatro cortes. Mostra que nada é por acaso.",
    "Imagens de um ensaio: a luz, as roupas separadas, o lugar e o relógio.",
    ["Quatro cartões escritos: luz, roupa, lugar, horário.", "Nada num ensaio é por acaso."],
    [["As roupas da família em tons parecidos.", "Roupa: tons próximos"], ["O lugar com a luz entrando.", "Lugar: onde a luz entra"], ["O relógio no fim da tarde.", "Horário: luz dourada"]],
    ["Uma foto final.", "Peça o checklist no WhatsApp"],
    "Só os cartões, as roupas e o lugar.",
    "Nada num ensaio é por acaso ✨\n\nRoupas em tons próximos, lugar onde a luz entra e horário de fim de tarde, quando a luz fica dourada.\n\nPeça o checklist da cliente no WhatsApp.\n\n#ensaio #fotografia"),
  rl("por-tras-foto", 2, "23 pessoas numa sala pequena", "20 segundos", "A história de uma foto difícil, com o desafio e a solução.",
    "A foto final (com autorização) e uma imagem do lugar ou da escada que você usou.",
    ["A foto final na parede de uma sala.", "Essa foto tem uma história."],
    [["A sala pequena, vazia.", "23 pessoas aqui"], ["A escada aberta.", "Subi e fotografei de cima"], ["A avó no centro da foto.", "90 anos da avó"]],
    ["A foto na parede de novo.", "Me conta a sua história no WhatsApp"],
    "Use só o lugar, a escada e a foto final.",
    "Essa foto tem uma história 🤍\n\nA avó completava 90 anos no Natal e a família queria todos juntos: 23 pessoas numa sala pequena. Subi na escada e fotografei de cima.\n\nHoje ela está na parede da sala. Me conta a sua história no WhatsApp.\n\n#fotografia #familia"),
  rl("ano-bastidores", 3, "Meu ano em bastidores", "15 a 20 segundos", "Bastidores do ano em cortes rápidos, com café no meio.",
    "8 a 12 vídeos curtos de bastidores do ano.",
    ["A câmera sobre a mesa, ao lado de um café.", "O que você não viu em 2026."],
    [["Bastidores de ensaios.", "Ensaios"], ["Bastidores de casamentos.", "Casamentos"], ["Mais cafés.", "Muito café"]],
    ["A agenda aberta.", "Agenda de 2027 no WhatsApp"],
    "Use só os bastidores, sem rostos de clientes.",
    "O que você não viu em 2026 ☕\n\nEnsaios, casamentos, aniversários e muito café. Cada foto teve uma conversa antes.\n\nA agenda de 2027 está aberta. Garanta a sua data no WhatsApp.\n\n#bastidores #retrospectiva"),
  rl("agenda-2027", 3, "Reserve em dezembro, pague o valor deste ano", "15 segundos", "Agenda nova com vantagem clara para quem reserva agora.",
    "A agenda (de papel ou na tela) e as datas de janeiro.",
    ["A agenda fechada.", "A agenda de 2027 abriu."],
    [["A agenda abrindo em janeiro.", "Ensaios a partir de 05/01"], ["O dedo apontando o dia 20/12.", "Reserva com sinal até 20/12"], ["Um cifrão riscado.", "Valor deste ano"]],
    ["A agenda com um nome escrito.", "Reserve no WhatsApp"],
    "Só a agenda e as mãos.",
    "A agenda de 2027 abriu 📅\n\nEnsaios externos a partir de 05/01. Quem reserva com sinal até 20/12 garante o valor deste ano.\n\nReserve a sua data no WhatsApp.\n\n#agenda2027 #ensaio"),
  rl("obrigada", 3, "Obrigada por confiar em mim", "15 a 20 segundos", "Retrospectiva de trabalhos do ano com agradecimento.",
    "8 a 12 fotos de trabalhos do ano (com autorização).",
    ["Um cartão escrito “2026” na mão.", "Obrigada por confiar em mim."],
    [["Fotos do ano passando rápido.", "Muitas histórias"], ["Mais fotos.", "Contadas em foto"], ["Mais fotos.", "Cada uma com um bastidor"]],
    ["O cartão virando para “2027”.", "Até 2027 · me chama no WhatsApp"],
    "Abra com o cartão na mão e siga só com os trabalhos.",
    "Obrigada por confiar em mim em 2026 🤍\n\nForam muitas histórias contadas em foto, cada uma com um bastidor que só a gente sabe.\n\nVolto das férias no dia 5 com agenda aberta. Me chama no WhatsApp.\n\n#obrigada #retrospectiva")
];

const stories = [
  sq("historia-ensaio", 1, "Quer saber como foi?", "Abertura do ensaio, a escolha e a agenda.", "Uma foto do ensaio e um bastidor.", [
    { ...T("st-abre", { titulo: "A história de *um ensaio*", apoio: "Bastidores de Natal." }, [P.polaroides]), nota: N("A foto favorita do ensaio.") },
    { ...T("st-foto", { titulo: "Luz das *17h*", texto: "Janela de lado, nada de flash." }, [P.luzes]), nota: N("A luz ou o lugar do ensaio.") },
    { ...T("st-acao", { titulo: "Agenda de *Natal*", texto: "Ainda tenho datas em dezembro.", botao: "Quero o meu ensaio", dica: "Toque no link ↓" }, [P.camera]), nota: N("A câmera ou o seu material.", LINK_WA) }
  ]),
  sq("tons-make", 1, "Nude ou vinho?", "Enquete de batom, a escolha e a caixinha.", "Os dois batons e o resultado.", [
    { ...T("st-enquete", { pergunta: "Com vestido branco, você iria de…", op1: "Nude", op2: "Vinho", dica: "Vota ↓" }, [P.makeLeve, P.glow]), nota: N("Uma make com nude e outra com vinho.", enquete("Com vestido branco, você iria de…", "Nude", "Vinho")) },
    { ...T("st-foto", { titulo: "Eu escolhi o *vinho*", texto: "O vestido era branco: contraste na medida." }, [P.glow]), nota: N("A make final, de perto.") },
    { ...T("st-caixa", { titulo: "Qual é o seu *look*?", apoio: "Eu penso a make junto.", dica: "Me conta aqui ↓" }, [P.makeLeve]), nota: N("Outro trabalho seu.", caixinha("Qual é o seu look de festa?")) }
  ]),
  sq("ninguem-ve", 1, "Adivinha quantos grampos", "Enquete divertida, o segredo e a agenda.", "O penteado pronto e os grampos.", [
    { ...T("st-enquete", { pergunta: "Quantos grampos tem *este coque*?", op1: "Uns 10", op2: "Mais de 30", dica: "Arrisca ↓" }, [P.penteado, P.pente]), nota: N("O penteado e os grampos.", enquete("Quantos grampos tem este coque?", "Uns 10", "Mais de 30")) },
    { ...T("st-foto", { titulo: "Mais de *30*, em cruz", texto: "Escondidos para segurar a noite toda." }, [P.penteado], { aj: [close(1.6, 0.5, 0.45)] }), nota: N("O coque de perto.") },
    { ...T("st-acao", { titulo: "Tem *festa* chegando?", texto: "Horários de dezembro abertos.", botao: "Reservar", dica: "Toque no link ↓" }, [P.pente]), nota: N("Seus pentes ou o seu espaço.", LINK_WA) }
  ]),
  sq("depoimento", 1, "Como eu preparo um ensaio", "O depoimento, os passos e a caixinha.", "O seu caderno e uma foto de cliente.", [
    { ...T("st-abre", { titulo: "Começa *antes do clique*", apoio: "Na conversa." }, [P.polaroides]), nota: N("Uma foto de ensaio.") },
    { ...T("st-lista", { titulo: "Como eu *preparo*", item1: "Conversa com a família", item2: "Visita para ver a luz", item3: "Lista de fotos", apoio: "E entrega em galeria online." }), nota: N("Esta tela não usa foto. Ajuste ao seu processo.") },
    { ...T("st-caixa", { titulo: "O que não pode *faltar* no seu ensaio?", apoio: "Eu coloco na lista.", dica: "Conta aqui ↓" }, [P.camera]), nota: N("A câmera.", caixinha("O que não pode faltar no seu ensaio?")) }
  ]),
  sq("decisao", 1, "Flash ou luz natural?", "Enquete de antes e depois, o porquê e a agenda.", "As duas fotos da mesma cena.", [
    { ...T("st-enquete", { pergunta: "Qual você *prefere*?", op1: "Com flash", op2: "Luz natural", dica: "Vota ↓" }, [P.camera, P.polaroides]), nota: N("A mesma cena com flash e com luz natural.", enquete("Qual você prefere?", "Com flash", "Luz natural")) },
    { ...T("st-foto", { titulo: "Luz que *desenha*", texto: "E não apaga as luzinhas da árvore." }, [P.luzes]), nota: N("As luzinhas ou a luz lateral.") },
    { ...T("st-acao", { titulo: "Ensaio com *clima de Natal*", texto: "Datas em dezembro.", botao: "Ver datas", dica: "Toque no link ↓" }, [P.polaroides]), nota: N("Uma foto final.", LINK_WA) }
  ]),
  sq("ano-bastidores", 3, "Bastidores de 2026", "Enquete, o ano e a agenda nova.", "Bastidores do ano.", [
    { ...T("st-enquete", { pergunta: "O que você quer ver *mais*?", op1: "Bastidores", op2: "Resultados", dica: "Vota ↓" }, [P.camera, P.polaroides]), nota: N("Um bastidor e um resultado.", enquete("O que você quer ver mais?", "Bastidores", "Resultados")) },
    { ...T("st-texto", { titulo: "Cada foto teve uma *conversa* antes.", apoio: "Obrigada, 2026 →" }), nota: N("Esta tela não usa foto.") },
    { ...T("st-acao", { titulo: "Agenda de *2027*", texto: "Primeiro semestre aberto.", botao: "Garantir minha data", dica: "Toque no link ↓" }, [P.camera]), nota: N("A câmera ou a agenda.", LINK_WA) }
  ]),
  sq("agenda-2027", 3, "Agenda de 2027 aberta", "As datas, a vantagem e a reserva.", "A agenda aberta.", [
    { ...T("st-texto", { titulo: "Agenda de *2027* aberta.", apoio: "Primeiras datas →" }), nota: N("Esta tela não usa foto.") },
    { ...T("st-lista", { titulo: "*Janeiro*", item1: "Ensaios a partir de 05/01", item2: "Reserva com sinal até 20/12", item3: "Valor deste ano garantido", apoio: "Ajuste as suas datas." }), nota: N("Esta tela não usa foto. Confira as datas.") },
    { ...T("st-acao", { titulo: "Reserve a *sua data*", texto: "Escolha o tipo de ensaio.", botao: "Reservar", dica: "Toque no link ↓" }, [P.polaroides]), nota: N("Uma foto de ensaio.", LINK_WA) }
  ]),
  sq("obrigada", 3, "Obrigada por confiar", "Agradecimento, o trabalho e a caixinha.", "Seu trabalho favorito do ano.", [
    { ...T("st-abre", { titulo: "Obrigada por *confiar*", apoio: "Um ano de histórias." }, [P.polaroides]), nota: N("Seu trabalho favorito do ano.") },
    { ...T("st-foto", { titulo: "*2026* em fotos", texto: "Cada uma com um bastidor que só a gente sabe." }, [P.luzes]), nota: N("Outro trabalho marcante.") },
    { ...T("st-caixa", { titulo: "Qual foi a *sua foto*?", apoio: "Me conta, eu adoro saber.", dica: "Responde aqui ↓" }, [P.camera]), nota: N("A câmera.", caixinha("Qual foi a sua foto favorita?")) }
  ])
];

export default {
  id: "por-tras-do-resultado",
  nome: "Por trás do resultado",
  resumo: "Bastidores, escolhas profissionais e trabalhos reais: a cliente entende o valor do seu serviço antes de contratar.",
  reels, stories,
  calendario: montarCalendario({
    natal: ["historia-ensaio", "tons-make", "ninguem-ve", "depoimento", "decisao"], extras: ["duvida", "cada-detalhe", "por-tras-foto"], virada: ["ano-bastidores", "agenda-2027", "obrigada"],
    reels, stories, wa: ["w-bastidor", "w-datas"],
    prep: {
      "historia-ensaio": "Escolha um trabalho com história (com autorização), separe o lugar, um bastidor e o resultado, e troque as fotos no carrossel.",
      "tons-make": "Uma make de festa: a pele pronta, os olhos e a boca de perto.",
      "ninguem-ve": "Um penteado de festa: a preparação, os grampos e o resultado.",
      "depoimento": "Um elogio de cliente (com autorização) e o seu processo de preparação.",
      "decisao": "Duas fotos da mesma cena para mostrar a escolha que você fez.",
      "duvida": "A dúvida que as clientes mais fazem e a sua resposta.",
      "cada-detalhe": "Fotos que mostrem a luz, a roupa, o lugar e o horário de um trabalho.",
      "por-tras-foto": "Uma foto com história (com autorização) e o desafio por trás dela.",
      "ano-bastidores": "Bastidores do seu ano: trabalhos, equipamento e o dia a dia.",
      "agenda-2027": "As suas datas de janeiro e a condição para quem reserva em dezembro.",
      "obrigada": "Os trabalhos mais marcantes do ano (com autorização)."
    },
    dica: "Publique o feed entre 11h e 13h ou entre 18h e 20h. Bastidor rende mais à noite. A mensagem “Resposta a quem pergunta o preço” serve para qualquer dia."
  }),
  whatsapp: [
    { id: "w-preco", titulo: "Resposta a quem pergunta o preço", quando: "Quando alguém pergunta “quanto custa?”.",
      texto: "Oi, [nome]! Tudo bem? 😊 O [serviço] sai por R$ [preço] e inclui [o que inclui]. Para dezembro, tenho [datas disponíveis]. Quer que eu reserve uma pra você?" },
    { id: "w-bastidor", titulo: "Convite para ver um bastidor", quando: "Para clientes que já atendeu. Envie uma por uma.",
      texto: "Oi, [nome]! Aqui é a [seu nome] 🎄 Postei hoje os bastidores de um trabalho de Natal e lembrei de você. Este ano tenho datas para [serviço] até [data]. Quer que eu te mande os valores?" },
    { id: "w-datas", titulo: "Aviso de últimas datas", quando: "Nos últimos dias antes do Natal.",
      texto: "Oi, [nome]! Passando para avisar: restam poucas datas antes do Natal ([datas]) ✨ Se você quer o seu [serviço], me chama que eu vejo o melhor horário." }
  ],
  tutorial: TUTORIAL_SERVICO
};
