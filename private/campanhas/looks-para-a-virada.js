/* KIT PAGO: Looks para a virada (lojas de moda, foco no Réveillon). Exemplo: Atelier Brisa.
   Cada peça se liga a um carrossel de public/catalogo/looks-para-a-virada.js. */
import { T, FOTOS as P, close } from "../../public/catalogo/_base.js";
import { enquete, caixinha, N, LINK_WA, montarCalendario, TUTORIAL_LOJA } from "./_comum.js";
import { rl, sq } from "./_formato.js";

const reels = [
  rl("tres-jeitos", 1, "Um branco, três viradas", "20 segundos", "A mesma base branca vira três looks: praia, casa e festa.",
    "O vestido branco, a camisa de linho, rasteira, óculos, colar e sandália dourados.",
    ["Três cabides vazios na arara.", "Branco de três jeitos."],
    [["Look praia: vestido, rasteira e óculos grandes.", "Na praia"], ["Look casa: camisa de linho e colar dourado.", "Em casa"], ["Look festa: branco com sandália dourada e clutch.", "Na festa"]],
    ["Os três looks lado a lado.", "Qual é a sua virada? Comenta 👇"],
    "Monte os três looks sobre a cama, filmados de cima.",
    "Branco de três jeitos para a virada 🤍\n\nNa praia com rasteira e óculos, em casa com camisa de linho e colar, na festa com sandália dourada e clutch.\n\nQual é a sua? Comenta ou me chama no WhatsApp.\n\n#reveillon #lookbranco"),
  rl("cor-2027", 1, "Qual a cor do seu 2027?", "15 segundos", "A tradição das cores da virada, com uma peça para cada energia.",
    "Uma peça branca, uma dourada e uma rosa.",
    ["As três peças escondidas sob um tecido.", "Qual a cor do seu 2027?"],
    [["O tecido sai e aparece o branco.", "Branco: paz"], ["Aparece o dourado.", "Dourado: prosperidade"], ["Aparece o rosa.", "Rosa: amor"]],
    ["As três juntas.", "Comenta a sua cor 👇"],
    "Só as peças e as mãos. Funciona muito bem filmado de cima.",
    "Qual a cor do seu 2027? 🎨\n\nBranco para paz e recomeço, dourado para prosperidade, rosa para o amor.\n\nComenta a sua cor ou me chama no WhatsApp que eu separo a peça.\n\n#reveillon #cores"),
  rl("leve", 1, "O tecido certo para a noite de verão", "15 segundos", "Mostra o linho respirando no vento. Convence pela textura.",
    "Uma peça de linho e uma de viscose, um ventilador ou uma janela aberta.",
    ["O linho balançando com o vento.", "Calor na virada?"],
    [["Close na trama do linho.", "Linho respira"], ["A viscose caindo da mão.", "Viscose cai bem"], ["As duas brancas no cabide.", "As duas em branco"]],
    ["A peça dobrada na sacola.", "Me chama no WhatsApp"],
    "Só o tecido e as mãos.",
    "Calor na virada? O tecido faz a diferença 🌬️\n\nLinho para a praia, porque respira e amassa do jeito certo. Viscose para a festa, porque cai bem. As duas em branco.\n\nMe chama no WhatsApp que eu te ajudo a escolher.\n\n#linho #reveillon"),
  rl("par-perfeito", 1, "O par perfeito da virada", "15 segundos", "Duplas que se juntam num corte, com o preço do look.",
    "As três duplas (vestido e sandália, camisa e colar, óculos e lenço).",
    ["Duas mãos trazendo duas peças.", "O par perfeito da virada."],
    [["Vestido e sandália juntos.", "Branco + dourado · R$ 348"], ["Camisa e colar juntos.", "Linho + colar · R$ 238"], ["Óculos e lenço juntos.", "Para o dia 1º"]],
    ["As três duplas lado a lado.", "Qual é o seu par? Comenta 👇"],
    "Só as mãos e as peças.",
    "O par perfeito da virada 💫\n\nVestido Brisa + Sandália Dourada, camisa de linho + colar, ou óculos + lenço para o primeiro dia do ano.\n\nQual é o seu par? Comenta ou me chama no WhatsApp.\n\n#reveillon #lookpronto"),
  rl("duas-viradas", 1, "Mesmo vestido, duas viradas", "15 segundos", "A troca de acessórios muda o clima do mesmo vestido.",
    "O vestido branco, rasteira e chapéu, sandália dourada, brinco grande e clutch.",
    ["O vestido branco no cabide.", "Um vestido só, duas viradas."],
    [["Rasteira e chapéu entrando.", "Praia"], ["Troca rápida para sandália dourada.", "Festa"], ["O brinco grande e a clutch.", "Outro clima"]],
    ["O vestido com os dois kits lado a lado.", "Separa o seu no WhatsApp"],
    "Só o cabide e os acessórios trocando.",
    "Um vestido só, duas viradas ✨\n\nCom rasteira, chapéu e óculos, vai para a praia. Com sandália dourada, brinco grande e clutch, vai para a festa.\n\nSepara o seu Vestido Brisa no WhatsApp.\n\n#reveillon #vestidobranco"),
  rl("mala", 2, "Faz a mala comigo", "20 segundos", "A mala da virada montada peça por peça. Muito salvo por quem vai viajar.",
    "Uma mala aberta, o look branco, sandália, óculos e uma bolsa pequena.",
    ["A mala vazia, vista de cima.", "Faz a mala da virada comigo?"],
    [["O look branco dobrado entrando.", "Look para a meia-noite"], ["A sandália e os óculos.", "Areia e sol"], ["A bolsa pequena por cima.", "Bolsa de festa"]],
    ["A mala fechando.", "Me chama no WhatsApp"],
    "Só a mala e as mãos.",
    "Faz a mala da virada comigo? 🧳\n\nUm look branco para a meia-noite, sandália confortável para a areia, óculos para o dia 1º e uma bolsa pequena para a festa.\n\nMe chama no WhatsApp que eu monto a sua.\n\n#reveillon #mala"),
  rl("peca-temporada", 2, "O detalhe que ninguém vê", "15 segundos", "Revela o bolso escondido do vestido. Detalhe vende.",
    "O vestido da temporada e um celular para mostrar no bolso.",
    ["O vestido girando no cabide.", "A peça da temporada tem um segredo."],
    [["A mão abrindo o bolso escondido.", "Bolso escondido"], ["O celular entrando no bolso.", "Cabe o celular"], ["As alças sendo ajustadas.", "Alças reguláveis"]],
    ["O vestido inteiro.", "Do PP ao GG · chama no WhatsApp"],
    "Só o vestido e as mãos.",
    "A peça da temporada tem um segredo 🤫\n\nO Vestido Brisa tem bolso escondido na lateral (cabe o celular) e alças reguláveis.\n\nR$ 189 ou 3x, do PP ao GG. Me chama no WhatsApp.\n\n#vestido #reveillon"),
  rl("primeiro-dia", 2, "O look do almoço de 1º de janeiro", "15 segundos", "Depois da festa, o look confortável do primeiro dia.",
    "A camisa de linho, os óculos e o lenço.",
    ["Uma mesa de almoço posta.", "E o look do dia 1º?"],
    [["A camisa de linho no cabide.", "Camisa de linho"], ["Os óculos entrando.", "Óculos para o sol"], ["O lenço no cabelo ou na bolsa.", "Lenço de seda"]],
    ["O look completo sobre a cama.", "Comece 2027 confortável · direct"],
    "Monte o look sobre a cama, filmado de cima.",
    "E o look do primeiro dia do ano? ☀️\n\nCamisa de linho fresca para o almoço de família, óculos para o sol e lenço de seda.\n\nComece 2027 confortável. Me chama no direct.\n\n#anonovo #lookdodia"),
  rl("brinde", 3, "Dois looks para o brinde", "15 segundos", "Dois looks até R$ 350 e a clutch que vai com os dois.",
    "Os dois looks completos, a clutch e taças.",
    ["Duas taças brindando.", "Looks para o brinde até R$ 350."],
    [["Look 1 sobre a cama.", "Vestido + brincos"], ["Look 2 ao lado.", "Camisa + sandália"], ["A clutch passando de um para o outro.", "A clutch vai com os dois"]],
    ["Os dois looks vistos de cima.", "Qual é o seu? Comenta 👇"],
    "Monte os looks sobre a cama, filmados de cima.",
    "Looks para o brinde até R$ 350 🥂\n\nLook 1: Vestido Brisa + brincos. Look 2: camisa de linho + sandália. A Clutch Noite vai com os dois.\n\nQual é o seu? Comenta ou me chama no WhatsApp.\n\n#reveillon #lookdavirada"),
  rl("chega-a-tempo", 3, "Seu look chega a tempo", "15 segundos", "Prazos de entrega com o calendário, sem pressão.",
    "Um calendário, as peças de pronta entrega e os seus prazos.",
    ["O dedo no dia 30 do calendário.", "Seu look chega a tempo?"],
    [["Close no 28.", "Ajustes até 28/12"], ["Close no 30.", "Entregas até 30/12"], ["As peças prontas no balcão.", "Pronta entrega"]],
    ["O 31 circulado.", "Garanta o seu no WhatsApp"],
    "Só o calendário e as peças.",
    "Seu look chega a tempo 📅\n\nAjustes de barra até 28/12, entregas na cidade até 30/12 e retirada na loja até 12h do dia 31.\n\nGaranta o seu no WhatsApp.\n\n#reveillon #prontaentrega"),
  rl("obrigada", 3, "Obrigada por vestir o nosso ano", "15 a 20 segundos", "Fotos de clientes do ano e um agradecimento.",
    "8 a 12 fotos de clientes com as peças da loja (com autorização).",
    ["A arara vazia, luz da tarde.", "Obrigada por vestir o nosso ano."],
    [["Fotos de clientes passando rápido.", "Viradas"], ["Mais fotos.", "Casamentos"], ["Mais fotos.", "Dias comuns"]],
    ["A porta da loja fechando com uma placa “até 2027”.", "Até 2027 ✨"],
    "Use só as fotos das clientes e a loja.",
    "Obrigada por vestir o nosso ano 🤍\n\nViradas, casamentos, festas e dias comuns: cada foto de vocês é um presente para a gente.\n\nMande a sua foto no direct que ela aparece aqui. Voltamos no dia 2 com novidades.\n\n#obrigada #retrospectiva")
];

const stories = [
  sq("tres-jeitos", 1, "Onde vai ser a sua virada?", "Enquete de lugar, o look e a reserva.", "Duas versões do look branco.", [
    { ...T("st-enquete", { pergunta: "Sua virada vai ser…", op1: "Na praia", op2: "Na festa", dica: "Vota ↓" }, [P.vestidoBranco, P.salto]), nota: N("Um look de praia e um de festa.", enquete("Sua virada vai ser…", "Na praia", "Na festa")) },
    { ...T("st-foto", { titulo: "Branco de *três jeitos*", texto: "Mesma base, três viradas.", preco: "R$ 189" }, [P.vestidoBranco]), nota: N("A peça branca inteira.") },
    { ...T("st-acao", { titulo: "Monto o *seu*?", texto: "Me diz onde vai ser a sua virada.", botao: "Montar o meu", dica: "Toque no link ↓" }, [P.camisa]), nota: N("Outra peça branca.", LINK_WA) }
  ]),
  sq("cor-2027", 1, "A cor do seu ano", "Enquete de cor, o significado e a caixinha.", "Peças em branco e dourado.", [
    { ...T("st-enquete", { pergunta: "A cor do seu *2027*", op1: "Branco", op2: "Dourado", dica: "Vota ↓" }, [P.vestidoBranco, P.colar]), nota: N("Uma peça branca e uma dourada.", enquete("A cor do seu 2027", "Branco", "Dourado")) },
    { ...T("st-lista", { titulo: "O que cada *cor* pede", item1: "Branco: paz", item2: "Dourado: prosperidade", item3: "Rosa: amor", apoio: "Qual é a sua?" }), nota: N("Esta tela não usa foto.") },
    { ...T("st-caixa", { titulo: "O que você quer para *2027*?", apoio: "Eu indico a peça na sua cor.", dica: "Conta aqui ↓" }, [P.lenco]), nota: N("Uma peça rosa ou colorida.", caixinha("O que você quer para 2027?")) }
  ]),
  sq("leve", 1, "Linho ou viscose?", "Enquete de tecido, o cuidado e a chamada.", "As duas peças brancas.", [
    { ...T("st-enquete", { pergunta: "Na virada você prefere…", op1: "Linho", op2: "Viscose", dica: "Vota ↓" }, [P.camisa, P.vestidoBranco]), nota: N("Uma peça de linho e uma de viscose.", enquete("Na virada você prefere…", "Linho", "Viscose")) },
    { ...T("st-foto", { titulo: "Linho *respira*", texto: "E amassa do jeito certo: charme de praia." }, [P.camisa], { aj: [close(1.8, 0.5, 0.5)] }), nota: N("A trama do linho de perto.") },
    { ...T("st-acao", { titulo: "Escolha o *seu tecido*", texto: "Eu mando fotos das peças.", botao: "Ver as peças", dica: "Toque no link ↓" }, [P.vestidoBranco]), nota: N("A peça de viscose.", LINK_WA) }
  ]),
  sq("par-perfeito", 1, "Qual é o seu par?", "Enquete de dupla, o look e a reserva.", "Duas duplas de peças.", [
    { ...T("st-enquete", { pergunta: "Qual é o seu *par*?", op1: "Vestido + sandália", op2: "Camisa + colar", dica: "Vota ↓" }, [P.vestidoBranco, P.camisa]), nota: N("Duas combinações prontas.", enquete("Qual é o seu par?", "Vestido + sandália", "Camisa + colar")) },
    { ...T("st-foto", { titulo: "Branco + *dourado*", texto: "A combinação mais pedida da virada.", preco: "R$ 348" }, [P.salto]), nota: N("A sandália dourada.") },
    { ...T("st-acao", { titulo: "Separo o *seu par*?", texto: "Me manda o tamanho.", botao: "Separar", dica: "Toque no link ↓" }, [P.colar]), nota: N("O colar dourado.", LINK_WA) }
  ]),
  sq("duas-viradas", 1, "Praia ou festa?", "Enquete, a troca de acessórios e a caixinha.", "O vestido branco.", [
    { ...T("st-antes", { titulo: "Mesmo vestido, *duas viradas*", rot1: "Praia", rot2: "Festa" }, [P.vestidoBranco, P.vestidoBranco]), nota: N("Em cima: o vestido com rasteira. Embaixo: com sandália dourada.") },
    { ...T("st-lista", { titulo: "A *troca*", item1: "Rasteira → sandália dourada", item2: "Chapéu → brinco grande", item3: "Bolsa de praia → clutch", apoio: "Mesmo vestido, outro clima." }), nota: N("Esta tela não usa foto.") },
    { ...T("st-caixa", { titulo: "Onde vai ser a *sua*?", apoio: "Eu monto os acessórios.", dica: "Conta aqui ↓" }, [P.oculos]), nota: N("Os óculos ou um acessório de praia.", caixinha("Onde vai ser a sua virada?")) }
  ]),
  sq("brinde", 3, "Look 1 ou look 2?", "Enquete com os dois looks, a clutch e a reserva.", "Os dois looks.", [
    { ...T("st-enquete", { pergunta: "Look do *brinde*", op1: "Look 1", op2: "Look 2", dica: "Vota ↓" }, [P.vestidoBranco, P.camisa]), nota: N("Os dois looks.", enquete("Qual é o seu look do brinde?", "Look 1", "Look 2")) },
    { ...T("st-foto", { titulo: "Vai com *os dois*", texto: "Clutch Noite para completar.", preco: "R$ 89" }, [P.clutch]), nota: N("A clutch de perto.") },
    { ...T("st-acao", { titulo: "Separo o *seu*?", texto: "Até R$ 350 o look completo.", botao: "Quero o meu", dica: "Toque no link ↓" }, [P.tacas]), nota: N("As taças.", LINK_WA) }
  ]),
  sq("chega-a-tempo", 3, "Chega a tempo?", "Prazos, a pronta entrega e a reserva.", "As peças de pronta entrega.", [
    { ...T("st-texto", { titulo: "Seu look *chega a tempo*.", apoio: "Os prazos →" }), nota: N("Esta tela não usa foto.") },
    { ...T("st-lista", { titulo: "*Prazos*", item1: "Ajustes: até 28/12", item2: "Entregas: até 30/12", item3: "Retirada: até 12h do dia 31", apoio: "Ajuste as datas da sua loja." }), nota: N("Esta tela não usa foto. Confira as datas.") },
    { ...T("st-acao", { titulo: "Pronta *entrega*", texto: "Vestido, camisa e sandália.", botao: "Separar o meu", dica: "Toque no link ↓" }, [P.vestidoBranco]), nota: N("Uma peça de pronta entrega.", LINK_WA) }
  ]),
  sq("obrigada", 3, "Obrigada por este ano", "Agradecimento, a foto das clientes e a caixinha.", "Fotos de clientes do ano.", [
    { ...T("st-abre", { titulo: "Obrigada por *vestir* o nosso ano", apoio: "Cada foto de vocês é um presente." }, [P.vestidoBranco]), nota: N("Uma foto de cliente com a peça da loja (com autorização).") },
    { ...T("st-texto", { titulo: "Voltamos no dia *2*.", apoio: "Com novidades de verão →" }), nota: N("Esta tela não usa foto.") },
    { ...T("st-caixa", { titulo: "Mostra a sua *virada*", apoio: "Manda a foto que ela aparece aqui.", dica: "Responde aqui ↓" }, [P.luzes]), nota: N("Uma foto de festa ou de luzes.", caixinha("Como foi a sua virada?")) }
  ])
];

export default {
  id: "looks-para-a-virada",
  nome: "Looks para a virada",
  resumo: "Looks de Réveillon desde o começo de dezembro: branco de vários jeitos, cores do ano, tecidos leves e prazos de entrega.",
  reels, stories,
  calendario: montarCalendario({
    natal: ["tres-jeitos", "cor-2027", "leve", "par-perfeito", "duas-viradas"], extras: ["mala", "peca-temporada", "primeiro-dia"], virada: ["brinde", "chega-a-tempo", "obrigada"],
    reels, stories, wa: ["w-virada", "w-prazo"],
    prep: {
      "tres-jeitos": "Monte três looks brancos (praia, casa e festa), fotografe cada um e troque as fotos no carrossel.",
      "cor-2027": "Uma peça branca, uma dourada e uma rosa.",
      "leve": "Uma peça de linho e uma de viscose, e os cuidados de lavagem.",
      "par-perfeito": "Três duplas de peças da virada com o preço do look.",
      "duas-viradas": "Um vestido e dois kits de acessórios (praia e festa).",
      "mala": "As peças que você colocaria na mala da virada.",
      "peca-temporada": "A peça da temporada inteira e um detalhe de perto.",
      "primeiro-dia": "Um look confortável para o almoço de 1º de janeiro.",
      "brinde": "Dois looks completos até R$ 350 e um acessório que vá com os dois.",
      "chega-a-tempo": "Os seus prazos de ajuste, entrega e retirada, e três peças de pronta entrega.",
      "obrigada": "Um depoimento de cliente e fotos de clientes com as peças (com autorização)."
    },
    dica: "Esta coleção é de Réveillon do começo ao fim: comece a publicar no início de dezembro. Feed entre 11h e 13h ou 18h e 20h; Stories ao longo do dia."
  }),
  whatsapp: [
    { id: "w-preco", titulo: "Resposta a quem pergunta o preço", quando: "Quando alguém pergunta “quanto custa?”.",
      texto: "Oi, [nome]! Tudo bem? 😊 O [peça] sai por R$ [preço] e temos do [tamanho] ao [tamanho]. Quer que eu separe para provar ou te mando a foto vestida?" },
    { id: "w-virada", titulo: "Sugestão de look para a virada", quando: "Para clientes que já compraram com você. Envie uma por uma.",
      texto: "Oi, [nome]! Aqui é do [nome da loja] ✨ Chegaram os looks da virada e lembrei de você. Me conta onde vai ser a sua que eu mando 3 sugestões com foto?" },
    { id: "w-prazo", titulo: "Aviso de prazo de ajuste e entrega", quando: "Na última semana do ano.",
      texto: "Oi, [nome]! Passando para avisar: ajustes até [data] e entregas até [data] 🥂 Se quer o look pronto para a virada, me chama hoje que eu separo." }
  ],
  tutorial: TUTORIAL_LOJA
};
