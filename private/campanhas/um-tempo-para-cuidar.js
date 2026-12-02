/* KIT PAGO: Um tempo para cuidar (esteticistas, massoterapeutas, manicures e terapeutas). Exemplo: Espaço Lume.
   Cada peça se liga a um carrossel de public/catalogo/um-tempo-para-cuidar.js. */
import { T, FOTOS as P, close } from "../../public/catalogo/_base.js";
import { enquete, caixinha, N, LINK_WA, montarCalendario, TUTORIAL_SERVICO } from "./_comum.js";
import { rl, sq } from "./_formato.js";

const reels = [
  rl("pausa", 1, "60 minutos em 15 segundos", "15 segundos", "O ritmo desacelera na tela: o vídeo é a própria pausa.",
    "A sala de atendimento arrumada, as pedras, o óleo e luz baixa. Celular no tripé.",
    ["A porta da sala se abrindo devagar.", "Uma pausa no meio de dezembro."],
    [["As pedras quentes na mesa, com vapor.", "Pedras quentes"], ["O óleo de lavanda sendo aquecido nas mãos.", "Óleo de lavanda"], ["A maca pronta, com a toalha dobrada.", "60 minutos só seus"]],
    ["A luz baixando.", "Agende pelo WhatsApp"],
    "Grave só a sala, as mãos e os materiais. Nada de cliente.",
    "Uma pausa no meio de dezembro 🕯️\n\nMassagem relaxante de 60 minutos com pedras quentes e óleo de lavanda: o corpo desacelera.\n\nR$ 150. Agende o seu horário pelo WhatsApp.\n\n#massagem #autocuidado"),
  rl("para-voce", 1, "E a sua pausa?", "15 segundos", "Fala com quem cuida de todo mundo e esquece de si. Termina com um exercício de 3 minutos.",
    "Uma lista de tarefas de dezembro (de papel), um copo de água e você ou só as mãos.",
    ["A lista cheia de tarefas na mesa.", "Você organizou a ceia, os presentes e a agenda de todo mundo."],
    [["A caneta parando no meio da lista.", "E a sua?"], ["Um copo de água sendo servido.", "Beba água antes do café"], ["Os ombros soltando (ou só as mãos no colo).", "Respire fundo três vezes"]],
    ["A sala de atendimento vazia, com luz suave.", "Quer uma pausa de verdade? Chama no WhatsApp"],
    "Use só a lista, o copo e as mãos.",
    "Você organizou a ceia, os presentes e a agenda de todo mundo. E a sua? 🤍\n\nTrês minutos agora: solte os ombros, beba água e alongue o pescoço.\n\nQuer uma pausa de verdade? Me chama no WhatsApp que eu reservo um horário.\n\n#autocuidado #dezembro"),
  rl("pele-fotos", 1, "Pele pronta para as fotos da ceia", "15 segundos", "Os três passos da limpeza, com o resultado no final.",
    "Os produtos da limpeza de pele, a maca e o resultado de uma cliente (com autorização).",
    ["Os produtos alinhados na bancada.", "As fotos da ceia começam na pele."],
    [["As mãos avaliando a pele, de perto.", "1 · avaliação"], ["A esfoliação, de perto.", "2 · limpeza"], ["A máscara calmante sendo aplicada.", "3 · máscara"]],
    ["A pele uniforme, de perto.", "Agenda de dezembro no WhatsApp"],
    "Mostre só as mãos e os produtos. O resultado pode ser só um trecho do rosto.",
    "As fotos da ceia começam na pele ✨\n\nAvaliação, limpeza profunda e máscara calmante, sem vermelhidão no dia seguinte. A maquiagem assenta melhor.\n\nAgenda de dezembro aberta: me chama no WhatsApp.\n\n#limpezadepele #estetica"),
  rl("ritual", 1, "Escolha o seu ritual", "15 segundos", "Três serviços, três preços, cortes calmos.",
    "Imagens curtas da massagem, do spa dos pés e da limpeza de pele (sem rosto).",
    ["Três toalhas dobradas em cima da maca.", "Por onde você quer começar?"],
    [["A massagem, só as mãos.", "Massagem · R$ 150"], ["O spa dos pés, de perto.", "Spa dos pés · R$ 90"], ["A limpeza de pele, os produtos.", "Limpeza de pele · R$ 180"]],
    ["Duas xícaras de chá lado a lado.", "Sozinha ou em dupla? Comenta 👇"],
    "Este roteiro já mostra só mãos, pés e produtos.",
    "Seu ritual de autocuidado, do seu jeito 🌿\n\nMassagem relaxante (R$ 150), spa dos pés (R$ 90) ou limpeza de pele (R$ 180). Venha sozinha ou traga alguém: tem sessão em dupla.\n\nComenta por onde você começa ou me chama no WhatsApp.\n\n#autocuidado #spa"),
  rl("dizem", 1, "“Saí de lá leve”", "15 segundos", "O depoimento da cliente sobre imagens calmas do espaço.",
    "Um depoimento de cliente (com autorização) e imagens do espaço: sala, chá, produtos.",
    ["A xícara de chá fumegando.", "“Saí de lá leve como não me sentia desde janeiro.”"],
    [["A sala aquecida e silenciosa.", "Sala aquecida"], ["Os produtos naturais na prateleira.", "Produtos naturais"], ["O relógio com 15 minutos entre clientes.", "Sem pressa"]],
    ["A porta se fechando devagar.", "Venha conhecer · WhatsApp"],
    "Só o espaço e o chá. O depoimento vai no texto da tela.",
    "“Saí de lá leve como não me sentia desde janeiro.” Renata, cliente 🤍\n\nSala aquecida, chá depois da sessão, produtos naturais e 15 minutos entre clientes: sem pressa.\n\nVenha conhecer. Me chama no WhatsApp.\n\n#depoimento #bemestar"),
  rl("vale", 2, "Dê de presente um tempo", "15 segundos", "O vale-presente em envelope de linho, pronto para entregar na ceia.",
    "O vale impresso, o envelope de linho e um laço.",
    ["O envelope de linho sobre a mesa.", "Presente para quem já tem tudo?"],
    [["O vale saindo do envelope.", "Vale-massagem de 60 minutos"], ["O laço sendo amarrado.", "Envelope de linho"], ["O vale embaixo da árvore.", "Validade de 6 meses"]],
    ["O vale na mão de alguém.", "Peça o seu pelo WhatsApp"],
    "Este roteiro já é feito só com as mãos e o vale.",
    "Presente para quem já tem tudo: um tempo 🎁\n\nVale-massagem de 60 minutos em envelope de linho, para entregar na ceia. Quem ganha agenda quando quiser, em até 6 meses.\n\nPeça o seu pelo WhatsApp.\n\n#valepresente #massagem"),
  rl("em-dobro", 2, "Uma tarde só sua", "15 segundos", "Dois serviços combinados, com o preço da dupla.",
    "Imagens dos serviços combinados (massagem e pés, limpeza e máscara).",
    ["Um relógio marcando 14h.", "Uma tarde só sua."],
    [["Massagem e depois os pés.", "Massagem + pés · R$ 220"], ["Limpeza e máscara.", "Pele + máscara · R$ 210"], ["Duas macas lado a lado.", "Massagem a dois"]],
    ["O relógio marcando 17h e o chá servido.", "Escolha a sua dupla no WhatsApp"],
    "Só os materiais, as mãos e as macas.",
    "Cuidado em dobro: uma tarde só sua ✨\n\nMassagem + spa dos pés (R$ 220), limpeza de pele + máscara (R$ 210) ou massagem a dois para dar de presente.\n\nEscolha a sua dupla e me chama no WhatsApp.\n\n#spa #autocuidado"),
  rl("lavanda", 2, "Por que eu uso lavanda", "15 segundos", "Explica uma escolha profissional com cheiro e calor.",
    "O óleo de lavanda, um ramo de lavanda (ou flores secas) e o aquecedor de óleo.",
    ["O frasco de óleo na luz da janela.", "Por que eu uso lavanda?"],
    [["Um ramo de lavanda perto do frasco.", "Ajuda a desacelerar"], ["O óleo sendo aquecido.", "Óleo aquecido"], ["As mãos espalhando o óleo.", "O corpo relaxa mais rápido"]],
    ["A maca pronta com luz baixa.", "Agende pelo WhatsApp"],
    "Só o frasco, as flores e as mãos.",
    "Por que eu uso óleo de lavanda? 💜\n\nO aroma ajuda a desacelerar e a dormir melhor depois da sessão. E eu aqueço o óleo antes: o corpo relaxa mais rápido.\n\nAgende o seu horário pelo WhatsApp.\n\n#lavanda #massagem"),
  rl("comece-descansada", 3, "Comece 2027 descansada", "15 segundos", "Avisa o recesso e abre a agenda de janeiro.",
    "A agenda aberta em janeiro e o espaço arrumado.",
    ["O calendário no dia 23/12.", "Último atendimento do ano: 23/12."],
    [["O calendário passando para 02/01.", "Voltamos dia 2"], ["A agenda de janeiro com espaços livres.", "Agenda aberta"], ["A maca pronta.", "Massagem, drenagem ou pele"]],
    ["A janela com luz da manhã.", "Reserve janeiro no WhatsApp"],
    "Só o calendário, a agenda e o espaço.",
    "Comece 2027 descansada 🌿\n\nÚltimo atendimento do ano em 23/12 e voltamos dia 2. As reservas para janeiro já estão abertas.\n\nMassagem, drenagem ou limpeza de pele: reserve pelo WhatsApp.\n\n#agenda2027 #bemestar"),
  rl("ritual-fim", 3, "Um ritual para fechar o ano", "15 segundos", "Três gestos simples que qualquer pessoa faz em casa.",
    "Um caderno, uma vela e o celular.",
    ["O caderno aberto e uma caneta.", "Um ritual para fechar 2026 com calma."],
    [["A mão escrevendo três linhas.", "Escreva 3 coisas boas"], ["A vela acendendo, celular longe.", "Acenda e fique em silêncio"], ["Uma mensagem sendo enviada.", "Agradeça a alguém"]],
    ["A vela acesa.", "Salva e comenta como foi 👇"],
    "Este roteiro já é feito só com o caderno, a vela e as mãos.",
    "Um ritual para fechar 2026 com calma 🕯️\n\nEscreva três coisas boas do ano, acenda uma vela por cinco minutos de silêncio e mande mensagem para alguém que cuidou de você.\n\nSalva e depois comenta como foi.\n\n#ritual #anonovo"),
  rl("ano-cuidado", 3, "Obrigada por confiar o seu tempo", "15 segundos", "Agradecimento com imagens do espaço ao longo do ano.",
    "Imagens do espaço em vários momentos do ano.",
    ["A sala vazia, com a luz entrando.", "Foi uma alegria cuidar de você."],
    [["Imagens do espaço ao longo do ano.", "2026"], ["O chá servido.", "Cada pausa"], ["A porta fechando.", "Até janeiro"]],
    ["A agenda aberta.", "Agenda aberta · WhatsApp"],
    "Só o espaço e os detalhes.",
    "Foi uma alegria cuidar de você em 2026 🤍\n\nObrigada por confiar o seu tempo. O nosso espaço fica aqui, esperando você.\n\nVoltamos dia 2 com a agenda aberta. Me chama no WhatsApp.\n\n#obrigada #bemestar")
];

const stories = [
  sq("pausa", 1, "Você precisa de uma pausa?", "Enquete, o serviço e a reserva.", "A sala de atendimento e as pedras.", [
    { ...T("st-enquete", { pergunta: "Como estão os seus *ombros*?", op1: "Leves", op2: "Na orelha", dica: "Vota ↓" }, [P.spa, P.vela]), nota: N("A sala e um detalhe calmo.", enquete("Como estão os seus ombros?", "Leves", "Na orelha")) },
    { ...T("st-foto", { titulo: "Massagem *relaxante*", texto: "60 minutos com pedras quentes.", preco: "R$ 150" }, [P.spa]), nota: N("A sala ou as pedras.") },
    { ...T("st-acao", { titulo: "Reserve a *sua pausa*", texto: "Horários de segunda a sábado.", botao: "Agendar", dica: "Toque no link ↓" }, [P.vela]), nota: N("Uma vela ou a sala com luz baixa.", LINK_WA) }
  ]),
  sq("para-voce", 1, "E a sua pausa?", "Lembrete, o exercício e a caixinha.", "Um detalhe calmo do espaço.", [
    { ...T("st-texto", { titulo: "Dezembro também é *para você*.", apoio: "Um lembrete →" }), nota: N("Esta tela não usa foto.") },
    { ...T("st-lista", { titulo: "Três minutos *agora*", item1: "Solte os ombros", item2: "Beba um copo de água", item3: "Alongue o pescoço", apoio: "Pronto. Como se sente?" }), nota: N("Esta tela não usa foto.") },
    { ...T("st-caixa", { titulo: "O que você faria com *uma hora* só sua?", apoio: "Me conta.", dica: "Responde aqui ↓" }, [P.vela]), nota: N("Uma vela ou flores.", caixinha("O que você faria com uma hora só sua?")) }
  ]),
  sq("pele-fotos", 1, "Sua pele está pronta?", "Enquete, os passos e a agenda.", "Os produtos e o resultado.", [
    { ...T("st-enquete", { pergunta: "Sua pele está pronta para *as fotos*?", op1: "Está", op2: "Precisa de ajuda", dica: "Vota ↓" }, [P.spa, P.flores]), nota: N("Os produtos e um detalhe do espaço.", enquete("Sua pele está pronta para as fotos?", "Está", "Precisa de ajuda")) },
    { ...T("st-lista", { titulo: "Limpeza *profunda*", item1: "Avaliação da pele", item2: "Esfoliação e extração", item3: "Máscara calmante", apoio: "Sem vermelhidão no dia seguinte." }), nota: N("Esta tela não usa foto.") },
    { ...T("st-acao", { titulo: "Agenda de *dezembro*", texto: "Faça até uma semana antes da festa.", botao: "Agendar", dica: "Toque no link ↓" }, [P.spa]), nota: N("A maca ou os produtos.", LINK_WA) }
  ]),
  sq("ritual", 1, "Por onde começar?", "Enquete de serviço, os preços e a caixinha.", "Dois serviços diferentes.", [
    { ...T("st-enquete", { pergunta: "Seu ritual começa por…", op1: "Massagem", op2: "Pés", dica: "Vota ↓" }, [P.spa, P.esmaltes]), nota: N("Esquerda: a massagem. Direita: o spa dos pés.", enquete("Seu ritual começa por…", "Massagem", "Pés")) },
    { ...T("st-lista", { titulo: "*Escolha* o seu", item1: "Massagem 60 min · R$ 150", item2: "Spa dos pés · R$ 90", item3: "Limpeza de pele · R$ 180", apoio: "Sessão em dupla disponível." }), nota: N("Esta tela não usa foto. Confira os preços.") },
    { ...T("st-caixa", { titulo: "Vem *sozinha* ou em dupla?", apoio: "Eu organizo o horário.", dica: "Conta aqui ↓" }, [P.vela]), nota: N("Duas xícaras ou a sala.", caixinha("Vem sozinha ou em dupla?")) }
  ]),
  sq("dizem", 1, "O que dizem", "O depoimento, o espaço e o convite.", "O espaço e o chá.", [
    { ...T("st-abre", { titulo: "“Saí *leve*”", apoio: "Renata, cliente." }, [P.spa]), nota: N("O espaço, com luz suave.") },
    { ...T("st-foto", { titulo: "Sem *pressa*", texto: "15 minutos entre clientes e chá depois." }, [P.vela]), nota: N("O chá ou uma vela.") },
    { ...T("st-acao", { titulo: "Venha *conhecer*", texto: "Agenda aberta em dezembro.", botao: "Agendar", dica: "Toque no link ↓" }, [P.flores]), nota: N("Flores ou um detalhe do espaço.", LINK_WA) }
  ]),
  sq("comece-descansada", 3, "Recesso e agenda de janeiro", "As datas, os serviços e a reserva.", "O espaço arrumado.", [
    { ...T("st-texto", { titulo: "Comece o ano *descansada*.", apoio: "As datas →" }), nota: N("Esta tela não usa foto.") },
    { ...T("st-lista", { titulo: "*Recesso*", item1: "Último atendimento: 23/12", item2: "Voltamos: 02/01", item3: "Janeiro já está aberto", apoio: "Ajuste as suas datas." }), nota: N("Esta tela não usa foto. Confira as datas.") },
    { ...T("st-acao", { titulo: "Reserve *janeiro*", texto: "Massagem, drenagem ou pele.", botao: "Reservar", dica: "Toque no link ↓" }, [P.spa]), nota: N("A sala.", LINK_WA) }
  ]),
  sq("ritual-fim", 3, "Seu ritual de fim de ano", "Enquete, os três gestos e a caixinha.", "O caderno e uma vela.", [
    { ...T("st-enquete", { pergunta: "Você fecha o ano…", op1: "Com calma", op2: "Na correria", dica: "Vota ↓" }, [P.caderno, P.vela]), nota: N("O caderno e uma vela.", enquete("Você fecha o ano…", "Com calma", "Na correria")) },
    { ...T("st-lista", { titulo: "Três *gestos*", item1: "Escreva 3 coisas boas", item2: "5 minutos de silêncio", item3: "Agradeça a alguém", apoio: "Salva para o dia 31." }), nota: N("Esta tela não usa foto.") },
    { ...T("st-caixa", { titulo: "Uma coisa boa do *seu ano*", apoio: "Divide comigo.", dica: "Escreve aqui ↓" }, [P.flores]), nota: N("Flores ou a vela acesa.", caixinha("Uma coisa boa do seu ano")) }
  ]),
  sq("ano-cuidado", 3, "Um ano de cuidado", "Agradecimento, o espaço e a agenda.", "O espaço com luz bonita.", [
    { ...T("st-abre", { titulo: "Um ano de *cuidado*", apoio: "Obrigada por confiar o seu tempo." }, [P.spa]), nota: N("O espaço com luz bonita.") },
    { ...T("st-texto", { titulo: "Foi uma alegria *cuidar de você*.", apoio: "Até janeiro →" }), nota: N("Esta tela não usa foto.") },
    { ...T("st-acao", { titulo: "Agenda de *janeiro*", texto: "Os primeiros horários do ano já estão abertos.", botao: "Reservar", dica: "Toque no link ↓" }, [P.vela]), nota: N("Uma vela ou a sala.", LINK_WA) }
  ])
];

export default {
  id: "um-tempo-para-cuidar",
  nome: "Um tempo para cuidar",
  resumo: "O seu serviço como pausa no fim de ano corrido: rituais, vale-presente, depoimentos e a agenda de janeiro.",
  reels, stories,
  calendario: montarCalendario({
    natal: ["pausa", "para-voce", "pele-fotos", "ritual", "dizem"], extras: ["vale", "em-dobro", "lavanda"], virada: ["comece-descansada", "ritual-fim", "ano-cuidado"],
    reels, stories, wa: ["w-pausa", "w-agenda"],
    prep: {
      "pausa": "Fotografe a sua sala de atendimento com luz suave e um detalhe do serviço, e troque as fotos no carrossel.",
      "para-voce": "Uma foto calma do seu espaço para a última tela.",
      "pele-fotos": "Os produtos do serviço e um resultado (com autorização).",
      "ritual": "Fotos de três serviços e os preços de cada um.",
      "dizem": "Um depoimento de cliente (com autorização) e fotos do espaço.",
      "vale": "O vale-presente impresso ou na tela e as regras de uso.",
      "em-dobro": "Três combinações de serviços com o preço de cada uma.",
      "lavanda": "O produto que você escolhe para o seu trabalho e o motivo.",
      "comece-descansada": "As datas do recesso e os serviços de janeiro.",
      "ritual-fim": "Um caderno, uma vela e flores para as fotos.",
      "ano-cuidado": "Fotos do seu espaço ao longo do ano."
    },
    dica: "Publique o feed entre 11h e 13h ou entre 19h e 21h, quando a cliente está descansando. A mensagem “Resposta a quem pergunta o preço” serve para qualquer dia."
  }),
  whatsapp: [
    { id: "w-preco", titulo: "Resposta a quem pergunta o preço", quando: "Quando alguém pergunta “quanto custa?”.",
      texto: "Oi, [nome]! Tudo bem? 😊 A [serviço] sai por R$ [preço] e dura [duração]. Em dezembro tenho horários em [dias disponíveis]. Quer que eu reserve um pra você?" },
    { id: "w-pausa", titulo: "Convite para uma pausa (ou vale-presente)", quando: "Para clientes que já atendeu. Envie uma por uma.",
      texto: "Oi, [nome]! Aqui é a [seu nome] 🤍 Dezembro corre, né? Separei alguns horários para quem precisa de uma pausa antes das festas. E tenho vale-presente para dar a alguém. Quer que eu te mande os horários?" },
    { id: "w-agenda", titulo: "Aviso de recesso e agenda de janeiro", quando: "Na última semana antes do recesso.",
      texto: "Oi, [nome]! Passando para avisar: meu último atendimento do ano é em [data] e volto em [data] 🌿 Quer garantir seu horário antes do recesso ou já reservar janeiro?" }
  ],
  tutorial: TUTORIAL_SERVICO
};
