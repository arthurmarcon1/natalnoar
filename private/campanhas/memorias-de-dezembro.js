/* KIT PAGO: Memórias de dezembro (fotógrafas, videomakers, artesãs e lembranças personalizadas).
   Exemplo: Ana Luz Fotografia, com uma variação para artesã.
   Cada peça se liga a um carrossel de public/catalogo/memorias-de-dezembro.js. */
import { T, FOTOS as P, close } from "../../public/catalogo/_base.js";
import { enquete, caixinha, N, LINK_WA, montarCalendario, TUTORIAL_SERVICO } from "./_comum.js";
import { rl, sq } from "./_formato.js";

const reels = [
  rl("nasce-ensaio", 1, "A foto que parece memória", "20 segundos", "Mostra a ideia: fotografar a família fazendo, não posando.",
    "Imagens de um ensaio (com autorização): a família montando a árvore, as luzinhas e a foto final.",
    ["As luzinhas desfocadas na frente da câmera.", "Em vez de posar na frente da árvore…"],
    [["A família pendurando enfeites.", "…montar a árvore juntos"], ["A câmera espiando pelas luzinhas.", "Enquadrei pelas luzinhas"], ["A foto final aparecendo.", "Parece memória"]],
    ["A foto impressa na mão.", "Mini ensaios até o dia 20 · WhatsApp"],
    "Use só as luzinhas, as mãos pendurando enfeites e a foto final.",
    "Em vez de posar na frente da árvore, montar a árvore juntos 🎄\n\nEnquadrei pelas luzinhas, desfocadas na frente, como quem espia a cena. Uma foto que parece memória, não ensaio.\n\nMini ensaios de Natal até o dia 20. Me chama no WhatsApp.\n\n#ensaiodenatal #fotografia"),
  rl("mini-ensaio", 1, "20 minutos, 15 fotos", "15 segundos", "O mini ensaio em ritmo rápido, com o que inclui e os formatos.",
    "O cenário de Natal montado no estúdio e fotos de mini ensaios (com autorização).",
    ["Um cronômetro marcando 20 minutos.", "Mini ensaio de Natal: 20 minutos."],
    [["O cenário montado.", "Cenário pronto"], ["Fotos passando rápido.", "15 fotos editadas"], ["A galeria online no celular.", "Galeria em 7 dias"]],
    ["As opções na tela: família, casal, pet.", "Escolha o seu no WhatsApp"],
    "Use só o cenário, as fotos e a tela da galeria.",
    "Mini ensaio de Natal: 20 minutos, 15 fotos, uma lembrança 📸\n\nCenário montado no estúdio e galeria online em 7 dias. Família R$ 290, casal R$ 250, pet com tutor R$ 220.\n\nEscolha o seu e me chama no WhatsApp.\n\n#miniensaio #natal"),
  rl("edicao", 1, "Original ou editada?", "15 segundos", "O antes e depois da edição, deslizando na tela.",
    "Uma foto original e a mesma editada, e a tela do programa de edição.",
    ["A foto original na tela.", "O que a edição faz por uma foto?"],
    [["A luz das velas esquentando.", "Esquento a luz das velas"], ["Uma distração sumindo do fundo.", "Tiro o que distrai"], ["A foto editada inteira.", "O olhar no que importa"]],
    ["As duas lado a lado.", "Qual você prefere? Comenta 👇"],
    "Grave só a tela do computador ou do celular.",
    "O que a edição faz por uma foto? ✨\n\nEsquento a luz das velas, mantenho a pele natural e tiro o que distrai do fundo: o olhar vai para o que importa.\n\nQual você prefere? Comenta ou me chama no WhatsApp.\n\n#edicao #fotografia"),
  rl("feita-a-mao", 1, "Duas horas num enfeite", "20 segundos", "O bordado ao vivo, ponto a ponto, até o nome da família aparecer.",
    "Um enfeite sendo bordado, linhas nas cores do pedido e um enfeite pronto.",
    ["As linhas coloridas sobre a mesa.", "Duas horas num enfeite só."],
    [["A agulha entrando no tecido, de perto.", "Bordado à mão"], ["O nome aparecendo, em timelapse.", "O nome da família"], ["O enfeite pendurado na árvore.", "Para todo Natal"]],
    ["Quatro enfeites lado a lado.", "Pedidos até 15/12 · WhatsApp"],
    "Este roteiro já é feito só com as mãos e o bordado.",
    "Duas horas num enfeite só 🧵\n\nVocê manda os nomes da família e as cores da sua árvore, e cada enfeite é bordado à mão.\n\nR$ 45 cada ou R$ 160 o kit com 4. Pedidos até 15/12 no WhatsApp.\n\n#bordado #feitoamao"),
  rl("guardar", 1, "O que guardar de dezembro", "15 segundos", "Ideias simples para não perder as memórias do mês.",
    "Fotos impressas, um bilhete, uma receita escrita à mão e o celular gravando a mesa.",
    ["Uma caixa vazia sobre a mesa.", "O que você vai guardar deste dezembro?"],
    [["Fotos impressas entrando na caixa.", "10 fotos impressas"], ["Um bilhete escrito à mão.", "Um bilhete de cada um"], ["A receita da ceia na letra da avó.", "A receita da avó"]],
    ["A caixa fechando com um laço.", "Salva e comenta o que você guarda 👇"],
    "Só a caixa e as mãos.",
    "O que você vai guardar deste dezembro? 📦\n\nImprima 10 fotos do ano, peça um bilhete para cada um e anote a receita da ceia com a letra da avó.\n\nSalva para o dia 25 e comenta o que você guarda.\n\n#memorias #natal"),
  rl("imprimir", 2, "Foto no celular se perde", "15 segundos", "Responde à dúvida de imprimir com o contraste celular × parede.",
    "Uma foto no celular e a mesma impressa, um álbum e um porta-retrato.",
    ["O dedo rolando a galeria do celular sem parar.", "Foto no celular se perde."],
    [["A mesma foto impressa, nas mãos.", "Foto impressa se mostra"], ["O álbum abrindo.", "Álbum de 20 páginas"], ["O porta-retrato na estante.", "Conversa na sala"]],
    ["A família olhando o álbum (ou só as mãos).", "Formatos no WhatsApp"],
    "Use só o celular, as fotos impressas e o álbum.",
    "Foto no celular se perde. Foto impressa se mostra 🖼️\n\nUma vira arquivo; a outra vira conversa na sala. Tenho impressão de 10 fotos e álbuns de 20 páginas.\n\nMe chama no WhatsApp que eu mando os formatos.\n\n#impressao #album"),
  rl("percebeu", 2, "Fotografo os intervalos", "15 segundos", "Mostra o olhar da profissional: os momentos entre as poses.",
    "Fotos espontâneas de um ensaio (com autorização) e um depoimento.",
    ["A família posando, rígida.", "Eu não fotografo isso…"],
    [["Alguém rindo de lado.", "…eu fotografo isso"], ["Os objetos da casa.", "Os objetos contam a história"], ["O depoimento na tela.", "“Percebeu o que nem eu tinha percebido”"]],
    ["A foto favorita.", "Me conta a sua ideia no WhatsApp"],
    "Use só as fotos e o texto na tela.",
    "Eu fotografo os intervalos, quando ninguém está posando 📷\n\nPrefiro a casa da família, porque os objetos contam a história. E a cliente disse: “ela percebeu o que nem eu tinha percebido”.\n\nMe conta a sua ideia no WhatsApp.\n\n#fotografia #familia"),
  rl("um-minuto", 2, "Um Natal em 60 segundos", "15 segundos", "Mostra o filme curto de família: roteiro, captação e o resultado.",
    "Trechos de um vídeo de família (com autorização) e a sua câmera.",
    ["Um cronômetro em 60 segundos.", "Um Natal inteiro em um minuto."],
    [["A chegada da família.", "A chegada"], ["A mesa posta.", "A mesa"], ["O abraço da meia-noite.", "O abraço"]],
    ["A família assistindo o filme.", "Agenda de Natal no WhatsApp"],
    "Use só os trechos do filme e a câmera.",
    "Um Natal inteiro em um minuto 🎬\n\nCombinamos as cenas (a chegada, a mesa e o abraço da meia-noite) e eu filmo duas horas sem interromper a festa.\n\nUm minuto que a família assiste todo ano. Me chama no WhatsApp.\n\n#filmedefamilia #natal"),
  rl("memorias-ano", 3, "Os ensaios que mais me marcaram", "15 a 20 segundos", "Retrospectiva de ensaios do ano, com um pedido de noivado no meio.",
    "8 a 12 fotos de ensaios do ano (com autorização).",
    ["Um cartão escrito “2026”.", "Memórias de 2026."],
    [["Fotos de Natal passando.", "Natal"], ["Fotos de aniversários.", "Aniversários"], ["O pedido de noivado.", "Um sim surpresa"]],
    ["O cartão virando para “2027”.", "Agenda de verão no WhatsApp"],
    "Abra com o cartão e siga só com as fotos.",
    "Memórias de 2026 🤍\n\nNatal, aniversários, casamentos e um pedido de noivado surpresa. Obrigada por me deixar guardar as suas histórias.\n\nEnsaios de verão a partir de janeiro. Me chama no WhatsApp.\n\n#retrospectiva #fotografia"),
  rl("primeira-foto", 3, "A primeira foto do ano", "15 segundos", "Ideias de ensaio para o dia 1º de janeiro.",
    "Fotos que lembrem as ideias (café da manhã, praia, lista de desejos, pet).",
    ["O sol nascendo.", "Qual vai ser a primeira foto do seu ano?"],
    [["Uma mesa de café com roupas brancas.", "Família no café da manhã"], ["A praia ao nascer do sol.", "Casal na praia"], ["Uma lista de desejos escrita à mão.", "A lista das crianças"]],
    ["Um pet de laço.", "Reservas até 28/12 · WhatsApp"],
    "Use só os cenários e os objetos.",
    "Qual vai ser a primeira foto do seu ano? ☀️\n\nFamília de branco no café da manhã, casal na praia ao nascer do sol, crianças com a lista de desejos ou o pet no primeiro passeio.\n\nReservas até 28/12 pelo WhatsApp.\n\n#anonovo #ensaio"),
  rl("moldura", 3, "A chuva parou por cinco minutos", "15 segundos", "A história da foto favorita do ano, com moldura no fim.",
    "A foto favorita do ano (com autorização) e uma moldura.",
    ["O céu nublado.", "Essa foto quase não aconteceu."],
    [["A chuva na janela.", "Choveu a tarde toda"], ["O sol aparecendo.", "Parou por cinco minutos"], ["A foto na moldura.", "A favorita do ano"]],
    ["A moldura na parede.", "Até 2027 · me chama no WhatsApp"],
    "Use só a janela, o céu e a foto emoldurada.",
    "Essa foto quase não aconteceu 🌧️\n\nChoveu a tarde toda e o céu abriu por cinco minutos. Virou a minha favorita do ano.\n\nAlgumas memórias merecem moldura. Me chama no WhatsApp para a sua de 2027.\n\n#fotografia #obrigada")
];

const stories = [
  sq("nasce-ensaio", 1, "Posar ou viver o momento?", "Enquete, a ideia e a agenda.", "Uma foto de ensaio e as luzinhas.", [
    { ...T("st-enquete", { pergunta: "Na foto de Natal você prefere…", op1: "Posar", op2: "Viver o momento", dica: "Vota ↓" }, [P.camera, P.luzes]), nota: N("Uma foto posada e uma espontânea.", enquete("Na foto de Natal você prefere…", "Posar", "Viver o momento")) },
    { ...T("st-foto", { titulo: "Foto que parece *memória*", texto: "A família montando a árvore, não posando." }, [P.polaroides]), nota: N("Uma foto espontânea.") },
    { ...T("st-acao", { titulo: "Mini ensaios até o *dia 20*", texto: "Poucas datas em dezembro.", botao: "Quero o meu", dica: "Toque no link ↓" }, [P.luzes]), nota: N("As luzinhas.", LINK_WA) }
  ]),
  sq("mini-ensaio", 1, "Qual mini ensaio?", "Enquete de formato, o que inclui e a reserva.", "O cenário de Natal.", [
    { ...T("st-enquete", { pergunta: "Seu mini ensaio seria…", op1: "Família", op2: "Pet", dica: "Vota ↓" }, [P.polaroides, P.camera]), nota: N("Duas fotos de mini ensaio.", enquete("Seu mini ensaio seria…", "Família", "Pet")) },
    { ...T("st-lista", { titulo: "O que *inclui*", item1: "20 minutos no estúdio", item2: "Cenário de Natal", item3: "15 fotos editadas", apoio: "Galeria online em 7 dias." }), nota: N("Esta tela não usa foto.") },
    { ...T("st-acao", { titulo: "Reserve o *seu horário*", texto: "A partir de R$ 220.", botao: "Reservar", dica: "Toque no link ↓" }, [P.luzes]), nota: N("O cenário montado.", LINK_WA) }
  ]),
  sq("edicao", 1, "Original ou editada?", "Antes e depois, o que muda e a caixinha.", "A mesma foto original e editada.", [
    { ...T("st-antes", { titulo: "O que a *edição* faz", rot1: "Original", rot2: "Editada" }, [P.polaroides, P.polaroides]), nota: N("Em cima: a foto original. Embaixo: a mesma foto editada.") },
    { ...T("st-lista", { titulo: "O que *muda*", item1: "A luz das velas, mais quente", item2: "A pele, natural", item3: "O fundo, sem distrações", apoio: "O olhar vai para o que importa." }), nota: N("Esta tela não usa foto.") },
    { ...T("st-caixa", { titulo: "Quer ver a *sua foto* editada?", apoio: "Pergunta aqui.", dica: "Escreve ↓" }, [P.camera]), nota: N("A câmera ou o computador.", caixinha("Quer ver a sua foto editada?")) }
  ]),
  sq("feita-a-mao", 1, "Quais cores na sua árvore?", "Enquete de cor, o bordado e a encomenda.", "Os enfeites bordados.", [
    { ...T("st-enquete", { pergunta: "Sua árvore é…", op1: "Vermelha", op2: "Dourada", dica: "Vota ↓" }, [P.flores, P.luzes]), nota: N("Enfeites em duas cores.", enquete("Sua árvore é…", "Vermelha", "Dourada")) },
    { ...T("st-foto", { titulo: "Bordado *à mão*", texto: "Com o nome da família.", preco: "R$ 45" }, [P.caderno]), nota: N("Um enfeite bordado de perto.") },
    { ...T("st-acao", { titulo: "Pedidos até *15/12*", texto: "Kit com 4 por R$ 160.", botao: "Encomendar", dica: "Toque no link ↓" }, [P.flores]), nota: N("Os enfeites prontos.", LINK_WA) }
  ]),
  sq("guardar", 1, "O que você guarda?", "Enquete, as ideias e a caixinha.", "Uma caixa de memórias.", [
    { ...T("st-enquete", { pergunta: "Você guarda mais…", op1: "Fotos", op2: "Cartas", dica: "Vota ↓" }, [P.polaroides, P.caderno]), nota: N("Fotos e um caderno ou cartas.", enquete("Você guarda mais…", "Fotos", "Cartas")) },
    { ...T("st-lista", { titulo: "Ideias *simples*", item1: "Imprima 10 fotos", item2: "Um bilhete de cada um", item3: "A receita da avó", apoio: "Tudo numa caixa." }), nota: N("Esta tela não usa foto.") },
    { ...T("st-caixa", { titulo: "Qual é a sua *memória* de Natal?", apoio: "Divide comigo.", dica: "Conta aqui ↓" }, [P.presentes]), nota: N("A caixa fechada com laço.", caixinha("Qual é a sua memória de Natal?")) }
  ]),
  sq("memorias-ano", 3, "Memórias de 2026", "Enquete, o agradecimento e a agenda.", "Fotos de ensaios do ano.", [
    { ...T("st-enquete", { pergunta: "Qual ensaio você quer em *2027*?", op1: "Família", op2: "Casal", dica: "Vota ↓" }, [P.polaroides, P.luzes]), nota: N("Dois ensaios do ano.", enquete("Qual ensaio você quer em 2027?", "Família", "Casal")) },
    { ...T("st-texto", { titulo: "Obrigada por me deixar *guardar* as suas histórias.", apoio: "2026 →" }), nota: N("Esta tela não usa foto.") },
    { ...T("st-acao", { titulo: "Agenda de *verão*", texto: "Ensaios a partir de janeiro.", botao: "Reservar", dica: "Toque no link ↓" }, [P.camera]), nota: N("A câmera.", LINK_WA) }
  ]),
  sq("primeira-foto", 3, "A primeira foto do ano", "Enquete de ideia, as datas e a reserva.", "Cenários de Ano-Novo.", [
    { ...T("st-enquete", { pergunta: "Sua primeira foto de *2027*", op1: "Na praia", op2: "Em casa", dica: "Vota ↓" }, [P.estrelinha, P.polaroides]), nota: N("Uma foto de praia e uma em casa.", enquete("Sua primeira foto de 2027", "Na praia", "Em casa")) },
    { ...T("st-lista", { titulo: "*Datas*", item1: "Reservas até 28/12", item2: "Ensaios em 1º e 2 de janeiro", item3: "Nascer do sol ou café da manhã", apoio: "Ajuste as suas datas." }), nota: N("Esta tela não usa foto. Confira as datas.") },
    { ...T("st-acao", { titulo: "Reserve a *primeira foto*", texto: "Poucos horários.", botao: "Reservar", dica: "Toque no link ↓" }, [P.camera]), nota: N("A câmera.", LINK_WA) }
  ]),
  sq("moldura", 3, "A favorita do ano", "A foto, a história e a caixinha.", "A foto favorita do ano.", [
    { ...T("st-abre", { titulo: "A *favorita* do ano", apoio: "Quase não aconteceu." }, [P.polaroides]), nota: N("A sua foto favorita do ano (com autorização).") },
    { ...T("st-texto", { titulo: "A chuva parou por *cinco minutos*.", apoio: "E deu tempo →" }), nota: N("Esta tela não usa foto.") },
    { ...T("st-caixa", { titulo: "Qual memória merece *moldura*?", apoio: "Me conta a sua.", dica: "Responde aqui ↓" }, [P.camera]), nota: N("Uma moldura ou a câmera.", caixinha("Qual memória merece moldura?")) }
  ])
];

export default {
  id: "memorias-de-dezembro",
  nome: "Memórias de dezembro",
  resumo: "Registros e lembranças da época: ensaios, edição, impressão, enfeites feitos à mão e a primeira foto do ano.",
  reels, stories,
  calendario: montarCalendario({
    natal: ["nasce-ensaio", "mini-ensaio", "edicao", "feita-a-mao", "guardar"], extras: ["imprimir", "percebeu", "um-minuto"], virada: ["memorias-ano", "primeira-foto", "moldura"],
    reels, stories, wa: ["w-lembranca", "w-datas"],
    prep: {
      "nasce-ensaio": "Escolha um ensaio de Natal (com autorização), separe a ideia, a composição e a foto final, e troque no carrossel.",
      "mini-ensaio": "O cenário de Natal e os formatos e preços do mini ensaio.",
      "edicao": "Uma foto original e a mesma editada.",
      "feita-a-mao": "O seu trabalho feito à mão: o processo e a peça pronta, com o preço.",
      "guardar": "Fotos impressas, um bilhete e uma receita para as fotos.",
      "imprimir": "Fotos impressas, um álbum e os formatos com preço.",
      "percebeu": "Um depoimento de cliente e fotos espontâneas (com autorização).",
      "um-minuto": "Trechos de um vídeo de família (com autorização).",
      "memorias-ano": "Os ensaios que mais marcaram o seu ano (com autorização).",
      "primeira-foto": "Ideias de ensaio de Ano-Novo e as datas de reserva.",
      "moldura": "A sua foto favorita do ano e a história dela."
    },
    dica: "Publique o feed entre 11h e 13h ou entre 18h e 20h. Antes e depois rende mais à noite. A mensagem “Resposta a quem pergunta o preço” serve para qualquer dia."
  }),
  whatsapp: [
    { id: "w-preco", titulo: "Resposta a quem pergunta o preço", quando: "Quando alguém pergunta “quanto custa?”.",
      texto: "Oi, [nome]! Tudo bem? 😊 O [serviço] sai por R$ [preço] e inclui [o que inclui]. Para dezembro, tenho [datas disponíveis]. Quer que eu reserve uma pra você?" },
    { id: "w-lembranca", titulo: "Convite para guardar o Natal", quando: "Para clientes que já atendeu. Envie uma por uma.",
      texto: "Oi, [nome]! Aqui é a [seu nome] 🎄 Este ano estou com [serviço] de Natal para guardar esse momento da família. Lembrei de você! Quer que eu te mande as datas e os valores?" },
    { id: "w-datas", titulo: "Aviso de últimas datas", quando: "Nos últimos dias antes do Natal.",
      texto: "Oi, [nome]! Passando para avisar: restam poucas datas antes do Natal ([datas]) ✨ Se você quer o seu [serviço], me chama que eu reservo." }
  ],
  tutorial: TUTORIAL_SERVICO
};
