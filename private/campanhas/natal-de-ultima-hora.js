/* KIT PAGO: Natal de última hora (lojas com pronta entrega). Exemplo: Boutique Cora.
   Cada peça se liga a um carrossel de public/catalogo/natal-de-ultima-hora.js. */
import { T, FOTOS as P, close } from "../../public/catalogo/_base.js";
import { enquete, caixinha, N, LINK_WA, montarCalendario, TUTORIAL_LOJA } from "./_comum.js";
import { rl, sq } from "./_formato.js";

const reels = [
  rl("faltam-3", 1, "Faltam 3 dias e ainda dá tempo", "15 segundos", "O calendário corre e a prateleira mostra o que está pronto para levar.",
    "Um calendário de papel ou do celular, três presentes em estoque e o seu prazo de entrega.",
    ["O dedo riscando o calendário até o dia 22.", "Faltam 3 dias para o Natal."],
    [["A prateleira com os presentes em estoque.", "Pronta entrega"], ["Um pacote saindo pela porta.", "Entrega no mesmo dia até 23/12"], ["A sacola no balcão com o laço.", "Retirada até 24/12"]],
    ["O 24 circulado no calendário.", "Ainda dá tempo · chama no WhatsApp"],
    "Grave só o calendário, a prateleira e o balcão.",
    "Faltam 3 dias para o Natal e ainda dá tempo 🎄\n\nPerfume, óculos e relógio em pronta entrega. Entrega no mesmo dia para pedidos até 12h do dia 23, e retirada até o dia 24.\n\nMe chama no WhatsApp que eu separo agora.\n\n#natal #prontaentrega"),
  rl("10-minutos", 1, "Presente pronto em 10 minutos", "20 segundos", "Um cronômetro na tela enquanto o presente é escolhido, pago e embrulhado.",
    "Um cronômetro (o do celular serve), um presente, papel, fita e um cartão.",
    ["O cronômetro do celular começando do zero.", "Presente pronto em 10 minutos. Valendo."],
    [["A tela do direct com 3 opções enviadas.", "1 · escolha pelo direct"], ["O link de pagamento na tela.", "2 · pague na hora"], ["As mãos embrulhando, acelerado.", "3 · retire embrulhado"]],
    ["O cronômetro parando antes dos 10 minutos.", "Me chama no direct"],
    "Use só o cronômetro, as telas do celular e as mãos embrulhando.",
    "Presente pronto em 10 minutos ⏱️\n\nVocê diz para quem é e quanto quer gastar, a gente manda 3 opções, você paga pelo link e retira embrulhado com cartão.\n\nMe chama no direct que eu começo agora.\n\n#presentedenatal #ultimahora"),
  rl("ate-150", 1, "4 presentes até R$ 150 em estoque", "15 segundos", "Quatro produtos, quatro preços, cortes rápidos. Resolve a dúvida do orçamento.",
    "Os quatro presentes até R$ 150 e etiquetas de preço à vista.",
    ["Uma nota de 100 e uma de 50 sobre o balcão.", "Tenho R$ 150. O que eu levo?"],
    [["O perfume e os brincos lado a lado.", "Para ela: perfume ou brincos"], ["Os óculos e o lenço.", "Para todo mundo: óculos ou lenço"], ["Os quatro embrulhados.", "Todos em estoque"]],
    ["A sacola saindo da loja.", "Passa hoje ou chama no WhatsApp"],
    "Grave só os presentes e as mãos sobre o balcão.",
    "Tenho R$ 150. O que eu levo? 🎁\n\nPerfume (R$ 95) ou brincos (R$ 79) para ela; óculos (R$ 149) ou lenço (R$ 59) para todo mundo. Todos em estoque e embrulhados na hora.\n\nPassa hoje ou me chama no WhatsApp.\n\n#presentes #natal"),
  rl("checklist", 1, "Riscando a lista de presentes", "15 segundos", "Uma lista de papel sendo riscada, um nome por vez, com o presente certo.",
    "Uma lista escrita à mão (mãe, sogra, amigo secreto, chefe) e os quatro presentes.",
    ["A lista de papel na mesa, com os nomes.", "Ainda falta metade da lista?"],
    [["A caneta riscando “mãe” e o perfume aparecendo.", "Mãe: perfume"], ["Riscando “sogra” e o lenço aparecendo.", "Sogra: lenço de seda"], ["Riscando “chefe” e os óculos aparecendo.", "Chefe: óculos"]],
    ["A lista toda riscada.", "Me manda a sua lista no WhatsApp"],
    "Este roteiro mostra só a lista, a caneta e os presentes.",
    "Ainda falta metade da lista? 📝\n\nMãe: perfume. Sogra: lenço de seda. Amigo secreto: brincos. Chefe: óculos.\n\nMe manda a sua lista no WhatsApp que eu indico um presente para cada nome.\n\n#listadepresentes #natal"),
  rl("deixou-depois", 1, "Deixou para depois? A gente resolve", "15 segundos", "Humor leve e solução rápida: o vale-presente chega pelo WhatsApp.",
    "Um celular, o vale-presente na tela e um envelope (se você tiver o impresso).",
    ["O relógio marcando 23h do dia 23.", "Lembrou agora do presente?"],
    [["A tela com a mensagem “me ajuda!” chegando.", "Calma"], ["O vale-presente aparecendo na tela.", "Vale-presente a partir de R$ 50"], ["O vale chegando no WhatsApp de quem vai ganhar.", "Chega em 5 minutos"]],
    ["O celular na mão, com um laço por cima.", "Chama no WhatsApp"],
    "Só a tela do celular, o envelope e as mãos.",
    "Lembrou agora do presente? Sem julgamento: muita gente também deixou 😅\n\nO vale-presente da loja sai a partir de R$ 50 e chega por WhatsApp em 5 minutos.\n\nMe chama no WhatsApp que a gente resolve hoje.\n\n#valepresente #ultimahora"),
  rl("vale", 2, "O presente que nunca erra", "15 segundos", "Mostra o vale impresso e no celular, e quem ganha escolhendo depois.",
    "O vale-presente impresso num envelope e a versão no celular.",
    ["O envelope fechado sobre a mesa.", "Não sabe o tamanho? Nem o gosto?"],
    [["O envelope abrindo e mostrando o vale.", "Vale-presente impresso"], ["A mesma coisa no celular.", "Ou direto no WhatsApp"], ["Uma arara de roupas.", "Ela escolhe até março"]],
    ["O envelope com laço.", "Manda o valor no WhatsApp"],
    "Só o envelope, o celular e a arara.",
    "O presente que nunca erra 💌\n\nVale-presente a partir de R$ 50, impresso ou direto no WhatsApp. Quem ganha escolhe qualquer peça na loja até março.\n\nManda o valor no WhatsApp que eu preparo o seu.\n\n#valepresente #natal"),
  rl("embrulho", 2, "Embrulho grátis, do balcão para a árvore", "15 segundos", "O embrulho feito ao vivo é hipnotizante e mostra cuidado.",
    "Papel kraft, fita vermelha, tesoura, um cartão e um presente.",
    ["O papel kraft se abrindo no balcão.", "Embrulho grátis até o dia 24."],
    [["As mãos dobrando o papel em volta do presente.", "Papel kraft"], ["A fita vermelha dando o laço.", "Fita vermelha"], ["O cartão sendo escrito à mão.", "Cartão escrito à mão"]],
    ["O presente embrulhado embaixo de uma árvore.", "Escolha o seu presente no WhatsApp"],
    "Este roteiro já é feito só com as mãos.",
    "Embrulho grátis até o dia 24 🎁\n\nPapel kraft, fita vermelha e cartão escrito à mão com a sua mensagem. Do balcão para a árvore, sem você embrulhar nada.\n\nEscolha o seu presente e me chama no WhatsApp.\n\n#embrulho #presentedenatal"),
  rl("combos", 2, "Combos que resolvem em um minuto", "15 segundos", "Duas peças viram um presente completo. Preço do combo na tela.",
    "As três duplas (perfume e lenço, óculos e brincos, relógio e clutch).",
    ["Duas mãos trazendo duas peças.", "Combos de última hora."],
    [["Perfume e lenço juntos.", "Para a mãe · R$ 139"], ["Óculos e brincos juntos.", "Para a amiga · R$ 209"], ["Relógio e clutch juntos.", "Para dividir · R$ 259"]],
    ["Os três combos embrulhados.", "Qual combo? Comenta 👇"],
    "Grave só as mãos e as peças sobre o balcão.",
    "Combos de última hora, prontos para levar 💫\n\nPerfume + lenço para a mãe, óculos + brincos para a amiga, relógio + clutch para dividir entre irmãos.\n\nQual combo é o seu? Comenta ou me chama no WhatsApp.\n\n#combos #presentes"),
  rl("virada-pressas", 3, "Virada às pressas, look pronto", "15 segundos", "Look branco sem ajuste, pronto para levar hoje.",
    "O vestido branco, a sandália e os brincos dourados, e os prazos da virada.",
    ["O vestido branco no cabide, girando.", "Virada às pressas?"],
    [["A etiqueta “sem ajuste” de perto.", "Pronto para usar"], ["A sandália e os brincos entrando.", "Para completar"], ["A sacola fechando no balcão.", "Retirada até 13h do dia 31"]],
    ["A porta da loja.", "Separa o seu no WhatsApp"],
    "Só o cabide, os acessórios e a sacola.",
    "Virada às pressas? O look está pronto ✨\n\nVestido Brisa sem ajuste, com sandália e brincos dourados. Entrega na cidade até 30/12 e retirada até 13h do dia 31.\n\nSepara o seu no WhatsApp.\n\n#reveillon #lookbranco"),
  rl("regressiva", 3, "O que não pode faltar na virada", "15 segundos", "Uma checklist rápida com os itens em estoque.",
    "A roupa branca, as taças, um presente para quem recebe e a sandália.",
    ["Uma lista de papel escrita “virada”.", "Contagem regressiva: não esquece."],
    [["A roupa branca.", "Roupa branca"], ["As taças.", "Taças para o brinde"], ["Um presente embrulhado.", "Presente para quem recebe"]],
    ["Tudo junto na sacola.", "Tudo em estoque · chama no WhatsApp"],
    "Só a lista e os produtos entrando no quadro.",
    "Contagem regressiva para 2027 🎆\n\nRoupa branca, taças para o brinde, presente para quem vai receber você e sandália que aguenta a festa. Tudo em estoque.\n\nMe chama no WhatsApp que eu separo.\n\n#reveillon #checklist"),
  rl("anfitriao", 3, "Não chegue de mãos vazias", "15 segundos", "Presente para quem recebe a virada: três opções por perfil.",
    "As taças, o perfume de ambiente e o fio de luzinhas.",
    ["Uma porta com a campainha tocando.", "Vai passar a virada na casa de alguém?"],
    [["As taças entrando no quadro.", "Recebe bem? Taças"], ["O perfume de ambiente.", "Ama cheiro de casa? Perfume"], ["As luzinhas acesas.", "Decora tudo? Luzinhas"]],
    ["Uma mão entregando o presente na porta.", "Me chama no direct"],
    "Use só a porta, as mãos e os presentes.",
    "Vai passar a virada na casa de alguém? Não chegue de mãos vazias 🥂\n\nTaças para quem recebe bem, perfume de ambiente para quem ama cheiro de casa e luzinhas para quem decora tudo.\n\nMe chama no direct que eu embrulho.\n\n#reveillon #presente")
];

const stories = [
  sq("faltam-3", 1, "Ainda dá tempo?", "Contagem, prazos e a reserva.", "Os presentes em estoque.", [
    { ...T("st-texto", { titulo: "Faltam *3 dias*.", apoio: "E ainda dá tempo →" }), nota: N("Esta tela não usa foto.") },
    { ...T("st-lista", { titulo: "*Prazos*", item1: "Entrega no mesmo dia: até 12h de 23/12", item2: "Retirada na loja: até 24/12", item3: "Dia 24: loja até as 14h", apoio: "Ajuste os prazos da sua loja." }), nota: N("Esta tela não usa foto. Confira as datas.") },
    { ...T("st-acao", { titulo: "Separo *agora*?", texto: "Me diz para quem é e quanto quer gastar.", botao: "Resolver hoje", dica: "Toque no link ↓" }, [P.perfume]), nota: N("Um presente em estoque.", LINK_WA) }
  ]),
  sq("10-minutos", 1, "10 minutos, valendo", "Como funciona, o presente e a chamada.", "Um presente embrulhado.", [
    { ...T("st-abre", { titulo: "Presente pronto em *10 minutos*", apoio: "Você escolhe, a gente embrulha." }, [P.presentes]), nota: N("Um presente embrulhado.") },
    { ...T("st-lista", { titulo: "Como *funciona*", item1: "1. Me diz para quem é", item2: "2. Paga pelo link", item3: "3. Retira embrulhado", apoio: "Sem fila no caixa." }), nota: N("Esta tela não usa foto.") },
    { ...T("st-caixa", { titulo: "Para quem é o *presente*?", apoio: "E quanto você quer gastar?", dica: "Responde aqui ↓" }, [P.sacola]), nota: N("A sacola da loja.", caixinha("Para quem é e quanto quer gastar?")) }
  ]),
  sq("ate-150", 1, "Até quanto você quer gastar?", "Enquete de valor, o presente e a reserva.", "Dois presentes de valores diferentes.", [
    { ...T("st-enquete", { pergunta: "Até quanto você quer *gastar*?", op1: "R$ 80", op2: "R$ 150", dica: "Vota ↓" }, [P.brincos, P.oculos]), nota: N("Um presente de cada faixa.", enquete("Até quanto você quer gastar?", "R$ 80", "R$ 150")) },
    { ...T("st-foto", { titulo: "Para *ela*", texto: "Perfume Flor de Laranjeira, em estoque.", preco: "R$ 95" }, [P.perfume]), nota: N("O perfume de perto.") },
    { ...T("st-acao", { titulo: "Todos *em estoque*", texto: "Saem embrulhados na hora.", botao: "Separar o meu", dica: "Toque no link ↓" }, [P.sacola]), nota: N("A sacola ou o balcão.", LINK_WA) }
  ]),
  sq("checklist", 1, "Quem falta na lista?", "Enquete, ideias rápidas e a caixinha.", "Uma lista de papel e um presente.", [
    { ...T("st-enquete", { pergunta: "Quem ainda falta na *lista*?", op1: "Sogra", op2: "Chefe", dica: "Vota ↓" }, [P.lenco, P.oculos]), nota: N("Um presente para cada um.", enquete("Quem ainda falta na lista?", "Sogra", "Chefe")) },
    { ...T("st-lista", { titulo: "Ideias *rápidas*", item1: "Sogra: lenço de seda", item2: "Chefe: óculos de sol", item3: "Amigo secreto: brincos", apoio: "Todos em estoque." }), nota: N("Esta tela não usa foto.") },
    { ...T("st-caixa", { titulo: "Me manda a *sua lista*", apoio: "Eu indico um presente por nome.", dica: "Escreve aqui ↓" }, [P.presentes]), nota: N("Presentes embrulhados.", caixinha("Quem ainda falta na sua lista?")) }
  ]),
  sq("deixou-depois", 1, "Deixou para depois?", "Humor, o vale-presente e a chamada.", "O vale-presente no celular.", [
    { ...T("st-texto", { titulo: "Deixou para *depois*?", apoio: "Calma, a gente resolve →" }), nota: N("Esta tela não usa foto.") },
    { ...T("st-foto", { titulo: "Vale-*presente*", texto: "Chega por WhatsApp em 5 minutos.", preco: "R$ 50" }, [P.presentes]), nota: N("Um envelope ou o vale na tela.") },
    { ...T("st-acao", { titulo: "Resolve *hoje*", texto: "Me diz o valor e para quem é.", botao: "Quero um vale", dica: "Toque no link ↓" }, [P.sacola]), nota: N("A sacola da loja.", LINK_WA) }
  ]),
  sq("virada-pressas", 3, "Look da virada para hoje", "Enquete, o look pronto e a reserva.", "O look branco e um acessório dourado.", [
    { ...T("st-enquete", { pergunta: "Já tem o look da *virada*?", op1: "Já tenho", op2: "Socorro", dica: "Vota ↓" }, [P.vestidoBranco, P.salto]), nota: N("O vestido branco e a sandália.", enquete("Já tem o look da virada?", "Já tenho", "Socorro")) },
    { ...T("st-foto", { titulo: "Pronto para *usar*", texto: "Vestido Brisa, sem ajuste.", preco: "R$ 189" }, [P.vestidoBranco]), nota: N("O vestido inteiro.") },
    { ...T("st-acao", { titulo: "Retirada até *13h do dia 31*", texto: "Entrega na cidade até 30/12.", botao: "Separar o meu", dica: "Toque no link ↓" }, [P.brincos]), nota: N("Os brincos ou a sandália.", LINK_WA) }
  ]),
  sq("regressiva", 3, "Não esquece!", "A checklist da virada, o que tem e a reserva.", "As taças e a roupa branca.", [
    { ...T("st-texto", { titulo: "Contagem *regressiva*.", apoio: "O que não pode faltar →" }), nota: N("Esta tela não usa foto.") },
    { ...T("st-lista", { titulo: "Não *esquece*", item1: "Roupa branca", item2: "Taças para o brinde", item3: "Presente para quem recebe", apoio: "Tudo em estoque." }), nota: N("Esta tela não usa foto.") },
    { ...T("st-acao", { titulo: "Separo *tudo*?", texto: "Me manda o que falta.", botao: "Separar", dica: "Toque no link ↓" }, [P.tacas]), nota: N("As taças.", LINK_WA) }
  ]),
  sq("anfitriao", 3, "Vai para a casa de alguém?", "Enquete, o presente para quem recebe e a caixinha.", "Os presentes para anfitrião.", [
    { ...T("st-enquete", { pergunta: "A virada vai ser na casa de…", op1: "Família", op2: "Amigos", dica: "Vota ↓" }, [P.tacas, P.luzes]), nota: N("Dois presentes para quem recebe.", enquete("A virada vai ser na casa de…", "Família", "Amigos")) },
    { ...T("st-foto", { titulo: "Para quem *recebe bem*", texto: "Par de taças em caixa de presente.", preco: "R$ 119" }, [P.tacas]), nota: N("As taças de perto.") },
    { ...T("st-caixa", { titulo: "Como é quem vai *receber você*?", apoio: "Eu indico o presente.", dica: "Conta aqui ↓" }, [P.luzes]), nota: N("As luzinhas ou outro presente.", caixinha("Como é quem vai receber você?")) }
  ])
];

export default {
  id: "natal-de-ultima-hora",
  nome: "Natal de última hora",
  resumo: "Para os últimos dias antes do Natal e da virada: pronta entrega, prazos reais, vale-presente e embrulho.",
  reels, stories,
  calendario: montarCalendario({
    natal: ["faltam-3", "10-minutos", "ate-150", "checklist", "deixou-depois"], extras: ["vale", "embrulho", "combos"], virada: ["virada-pressas", "regressiva", "anfitriao"],
    reels, stories, wa: ["w-ainda-da", "w-hoje"],
    prep: {
      "faltam-3": "Confirme os seus prazos de entrega e retirada, fotografe três presentes em estoque e troque no carrossel.",
      "10-minutos": "Um presente embrulhado e o passo a passo de como você atende pelo direct.",
      "ate-150": "Quatro presentes até R$ 150, com os preços conferidos.",
      "checklist": "Um presente para cada nome da lista (mãe, sogra, amigo secreto e chefe).",
      "deixou-depois": "O valor mínimo do vale-presente e uma foto de presente embrulhado.",
      "vale": "O vale-presente impresso e no celular, e as regras de uso.",
      "embrulho": "Fotos do embrulho da loja: papel, fita e cartão.",
      "combos": "Três combos de duas peças com o preço de cada um.",
      "virada-pressas": "Um look de virada sem ajuste e os prazos de entrega e retirada.",
      "regressiva": "A checklist da virada e três produtos em estoque.",
      "anfitriao": "Três presentes para quem vai receber a virada."
    },
    dica: "Nos últimos dias, publique cedo (até 11h) para dar tempo de a cliente comprar no mesmo dia. Stories podem sair ao longo do dia. A mensagem “Resposta a quem pergunta o preço” serve para qualquer dia."
  }),
  whatsapp: [
    { id: "w-preco", titulo: "Resposta a quem pergunta o preço", quando: "Quando alguém pergunta “quanto custa?”.",
      texto: "Oi, [nome]! Tudo bem? 😊 O [produto] sai por R$ [preço] e está em estoque. Sai embrulhado na hora. Quer retirar hoje ou prefere entrega?" },
    { id: "w-ainda-da", titulo: "Aviso de que ainda dá tempo", quando: "Para clientes que já compraram com você. Envie uma por uma.",
      texto: "Oi, [nome]! Aqui é da [nome da loja] 🎄 Ainda dá tempo: temos presentes em pronta entrega e embrulho grátis até o dia 24. Me diz para quem é que eu te mando 3 opções." },
    { id: "w-hoje", titulo: "Último dia de entrega", quando: "No último dia de entrega antes do Natal ou da virada.",
      texto: "Oi, [nome]! Hoje é o último dia de entrega antes do [Natal/Ano-Novo] 🎁 Pedidos até [hora]. Se ainda falta algum presente, me chama agora que eu resolvo." }
  ],
  tutorial: TUTORIAL_LOJA
};
