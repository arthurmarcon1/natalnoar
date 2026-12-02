/* KIT PAGO: Looks para celebrar (lojas de moda). Exemplo: Lis Moda.
   Cada peça se liga a um carrossel de public/catalogo/looks-para-celebrar.js. */
import { T, FOTOS as P, close } from "../../public/catalogo/_base.js";
import { enquete, caixinha, N, LINK_WA, montarCalendario, TUTORIAL_LOJA } from "./_comum.js";
import { rl, sq } from "./_formato.js";

const reels = [
  rl("look-ceia", 1, "O look da ceia em 15 segundos", "15 segundos", "A peça entra no cabide e sai vestida. Quem assiste vê o caimento de verdade.",
    "O vestido no cabide, a sandália e os brincos. Uma pessoa para vestir (ou um manequim) e luz de janela.",
    ["O vestido no cabide, parado, contra uma parede clara.", "Esse é o look da ceia deste ano."],
    [["Close no tecido, com a mão passando devagar.", "Crepe que não amassa"], ["A sandália e os brincos entrando no quadro, um de cada vez.", "Para completar"], ["Corte para o look vestido, de corpo inteiro, girando.", "Vestido Noite · R$ 229"]],
    ["A pessoa sai andando, de costas.", "Reserve o seu pelo WhatsApp"],
    "Grave só o cabide, o tecido e os acessórios. No lugar da pessoa vestindo, use o manequim ou a peça dobrada na cama com os acessórios em volta.",
    "Esse é o look da ceia deste ano 🍷\n\nVestido Noite em crepe que não amassa no caminho, com sandália dourada e brincos para completar.\n\nR$ 229 ou 4x. Me chama no WhatsApp que eu separo o seu tamanho.\n\n#lookdeceia #modafeminina"),
  rl("agenda-festas", 1, "Dezembro tem uma festa por semana", "20 segundos", "Três festas, três looks, cortes rápidos. Quem assiste se reconhece na agenda.",
    "Três looks montados (confra, amigo secreto e ceia) em cabides ou vestidos, e um calendário de papel ou do celular.",
    ["Um calendário com três datas circuladas.", "Dezembro: três festas e nenhum look?"],
    [["Look 1 no cabide ou vestido, girando.", "Confra: camisa de cetim"], ["Look 2, com a clutch em destaque.", "Amigo secreto: jeans + clutch"], ["Look 3, de corpo inteiro.", "Ceia: Vestido Noite"]],
    ["Os três looks lado a lado na arara.", "Qual é a sua próxima festa? Comenta 👇"],
    "Mostre só a arara com os cabides e o calendário. Os textos na tela contam a história.",
    "Dezembro tem festa toda semana. E o look? 👗\n\nConfra: camisa de cetim. Amigo secreto: jeans com clutch. Ceia: Vestido Noite.\n\nComenta qual é a sua próxima festa ou me chama no direct que a gente monta o look com você.\n\n#lookdefesta #dezembro"),
  rl("brilho", 1, "Um ponto de brilho só", "15 segundos", "Mostra o erro comum (brilho demais) e a correção em segundos.",
    "Um look neutro, um brinco que brilha, uma bolsa com metal dourado e a sandália dourada.",
    ["Você (ou a mão) segurando três peças brilhantes juntas.", "Brilho no fim de ano, sim. Tudo junto, não."],
    [["Tira duas peças e deixa só o brinco.", "Escolha um ponto só"], ["Close no fecho dourado da bolsa ao lado do brinco.", "Metal combinando"], ["O pé com a sandália dourada, dando um passo.", "Ou o brilho no pé"]],
    ["O look completo no espelho.", "Salva para a próxima festa"],
    "Grave só as mãos escolhendo as peças sobre uma superfície clara. O look final pode ser no manequim.",
    "Brilho no fim de ano é tradição. O segredo é a medida ✨\n\nUm ponto só, metal combinando ou o brilho no pé.\n\nSalva este vídeo e me chama no direct para escolher o seu ponto de luz.\n\n#brilho #lookdefesta"),
  rl("achado", 1, "O achado que dá para dançar", "15 segundos", "Prova o conforto da sandália com movimento, não com palavra.",
    "A sandália dourada, uma etiqueta de preço e alguém para calçar (ou só os pés).",
    ["A sandália na caixa, com a etiqueta de preço à vista.", "Achado da semana: R$ 159."],
    [["Close no salto bloco e na palmilha.", "Salto bloco de 7 cm"], ["Os pés calçando e dando dois passos de dança.", "Dá para dançar a noite toda"], ["A sandália com um vestido longo e depois com jeans.", "Do vestido ao jeans"]],
    ["A sandália de volta na caixa, a mão fechando a tampa.", "Peça o seu número no direct"],
    "Este roteiro já mostra só a sandália e os pés.",
    "Achado da semana: a Sandália Dourada 👡\n\nSalto bloco de 7 cm e palmilha macia: dá para dançar a noite toda. Vai do vestido da ceia ao jeans do dia 26.\n\nR$ 159 ou 3x. Me chama no direct com o seu número.\n\n#achadodasemana #sandalia"),
  rl("combinacao", 1, "Duas peças, um look pronto", "15 segundos", "A dupla aparece separada e se junta num corte. Simples e satisfatório.",
    "As peças das três combinações (vestido e sandália, camisa e brincos, clutch e colar).",
    ["A mão segurando o vestido de um lado e a sandália do outro.", "Sem tempo de pensar no look?"],
    [["As duas peças se juntam no cabide num corte.", "Vestido + sandália: R$ 388"], ["A camisa fechada com o brinco grande ao lado.", "Camisa + brincos: R$ 218"], ["A clutch com o colar dentro, abrindo.", "Clutch + colar: R$ 188"]],
    ["As três duplas lado a lado.", "Escolhe a sua no WhatsApp"],
    "Grave só as mãos e as peças sobre a cama ou o balcão. Não precisa de ninguém vestindo.",
    "Sem tempo de pensar no look? A gente já combinou para você 💫\n\nVestido + sandália, camisa + brincos ou clutch + colar.\n\nEscolhe a sua combinação e me chama no WhatsApp para separar o tamanho.\n\n#combinacao #lookpronto"),
  rl("mais-pedido", 2, "Por que ele é o mais pedido", "15 segundos", "A peça mais vendida com a prova social: mensagens de clientes.",
    "O vestido mais vendido, prints de mensagens de clientes (com autorização) e um tênis.",
    ["O vestido com um selo de papel “mais vendido” preso no cabide.", "Ele é o mais pedido de dezembro."],
    [["Print de uma cliente elogiando, aparecendo na tela.", "“Elogio a noite inteira”"], ["O vestido com sandália, depois com tênis.", "Do jantar ao almoço do dia 25"], ["As últimas peças na arara, contadas com a mão.", "Últimas peças: P, M e G"]],
    ["A mão tirando o vestido da arara.", "Garanta o seu no WhatsApp"],
    "Use só o vestido no cabide, os prints e os sapatos trocando no chão.",
    "Ele é o mais pedido de dezembro 🏆\n\nO Vestido Noite vai do jantar com sandália ao almoço do dia 25 com tênis. As clientes contam: elogio a noite inteira.\n\nÚltimas peças em P, M e G. Garanta o seu no WhatsApp.\n\n#maisvendido #vestido"),
  rl("dia-noite", 2, "Do expediente à confra em 5 minutos", "20 segundos", "Transformação rápida com três trocas. Muito salvo por quem trabalha fora.",
    "Um look de trabalho (camisa e tênis), sandália dourada, brinco grande e clutch.",
    ["Um relógio ou o celular marcando 18h.", "Confra depois do expediente?"],
    [["Troca do tênis pela sandália, de perto.", "1 · troque o sapato"], ["O brinco grande entrando.", "2 · acenda o rosto"], ["A bolsa grande sai, a clutch entra.", "3 · bolsa de festa"]],
    ["O look pronto, saindo pela porta.", "Monto o seu kit no direct"],
    "Faça tudo com as peças sobre a mesa: cada troca é uma peça saindo e outra entrando.",
    "Confra depois do expediente? Dá para sair do trabalho direto para a festa 🕔\n\nTroque o sapato, acenda o rosto com um brinco e leve a clutch.\n\nMe chama no direct que eu monto o seu kit dia e noite.\n\n#confra #lookdetrabalho"),
  rl("monte-look", 2, "Me conta a festa que eu monto o look", "20 segundos", "Mostra a consultoria pelo WhatsApp funcionando, do pedido ao look pronto.",
    "Um print de conversa (com autorização) pedindo ajuda e as 3 combinações que você sugeriu.",
    ["A tela do celular com a mensagem chegando: “Tenho um casamento no sábado”.", "Ela me mandou isso ontem."],
    [["Você separando três opções na arara.", "Separei 3 combinações"], ["Fotos das três opções passando rápido.", "Com foto e preço"], ["A peça escolhida embalada.", "Ela escolheu a 2"]],
    ["A sacola saindo da loja.", "Me conta a sua festa no WhatsApp"],
    "Use só a tela do celular, a arara e a sacola. Ninguém precisa aparecer.",
    "Não sabe o que usar? Deixa com a gente 💬\n\nVocê conta a festa e o seu estilo, a gente sugere três combinações com foto e você prova na loja ou recebe em casa.\n\nManda no WhatsApp: data, lugar e o que você gosta de usar.\n\n#consultoria #lookdefesta"),
  rl("branco-brilha", 3, "Branco na virada, com brilho", "15 segundos", "O branco ganha brilho com acessórios dourados, um de cada vez.",
    "O vestido branco, o colar e a sandália dourados e algo que brilhe para a abertura (estrelinha ou glitter).",
    ["Uma estrelinha acesa na frente da câmera.", "Branco na virada? Sim. Mas com brilho."],
    [["O vestido branco no cabide, girando.", "Vestido Brisa · R$ 189"], ["O colar dourado sendo colocado sobre o vestido.", "+ colar dourado"], ["A sandália dourada no chão, ao lado.", "+ sandália dourada"]],
    ["O look completo, com a estrelinha no fim.", "Separa o seu no WhatsApp"],
    "Este roteiro funciona só com a peça no cabide e os acessórios entrando um por um.",
    "Branco na virada, sim. Mas com brilho ✨\n\nVestido Brisa com colar e sandália dourados: leve para a praia e bonito para a foto da meia-noite.\n\nSepara o seu look pelo WhatsApp.\n\n#reveillon #lookbranco"),
  rl("contagem", 3, "Quantos dias para a virada?", "15 segundos", "A contagem com prazos reais cria urgência sem pressão.",
    "Um calendário (de papel ou na tela), as peças prontas para levar e os seus prazos de ajuste e retirada.",
    ["O dedo riscando dias num calendário até o 31.", "Faltam [dias] dias para a virada."],
    [["Close na data de ajuste no calendário.", "Ajustes até 27/12"], ["A sacola sendo fechada no balcão.", "Retirada até 30/12"], ["As três peças prontas para levar, lado a lado.", "Prontos para levar"]],
    ["O 31 circulado no calendário.", "Manda o tamanho no WhatsApp"],
    "Só o calendário, o balcão e as peças. Os prazos ficam no texto da tela.",
    "A contagem para a virada começou 🎆\n\nAjustes de barra até 27/12 e retirada na loja até 30/12. Os looks prontos para levar estão separados.\n\nManda o tamanho no WhatsApp que a gente reserva por 24 horas.\n\n#reveillon #contagemregressiva"),
  rl("ate-300", 3, "Look da virada completo até R$ 300", "15 segundos", "Dois looks somando o preço na tela. Quem tem orçamento curto se decide.",
    "Os dois looks completos e a clutch que combina com os dois. Taças para o final.",
    ["Duas taças brindando.", "Look da virada completo até R$ 300."],
    [["Look 1 montado na cama, peça por peça.", "Vestido Brisa + brincos"], ["Look 2 montado ao lado.", "Camisa de linho + sandália"], ["A clutch passando de um look para o outro.", "A clutch vai com os dois"]],
    ["Os dois looks lado a lado, vistos de cima.", "Qual é o seu? Comenta 👇"],
    "Monte os looks sobre a cama ou o balcão, filmados de cima. Ninguém precisa vestir.",
    "Look da virada completo até R$ 300 🥂\n\nLook 1: Vestido Brisa + brincos. Look 2: camisa de linho + sandália. E a clutch vai com os dois.\n\nQual é o seu? Comenta ou me chama no WhatsApp.\n\n#reveillon #lookdavirada")
];

const stories = [
  sq("look-ceia", 1, "Já tem o look da ceia?", "Pergunta, a peça da temporada e a reserva.", "O vestido da ceia no cabide e de perto.", [
    { ...T("st-abre", { titulo: "Já tem o look da *ceia*?", apoio: "Chegou a peça da temporada." }, [P.vestido]), nota: N("O vestido inteiro, no cabide ou vestido.") },
    { ...T("st-foto", { titulo: "Vestido *Noite*", texto: "Crepe com caimento fluido, do P ao GG.", preco: "R$ 229" }, [P.vestido], { aj: [close(1.6, 0.5, 0.55)] }), nota: N("O tecido de perto.") },
    { ...T("st-acao", { titulo: "Separo o *seu*?", texto: "Me manda o tamanho e eu reservo por 24 horas.", botao: "Reservar meu tamanho", dica: "Toque no link ↓" }, [P.salto]), nota: N("A sandália ou outro acessório que completa o look.", LINK_WA) }
  ]),
  sq("agenda-festas", 1, "Qual é a próxima festa?", "Enquete de festa, o look indicado e a caixinha.", "Dois looks diferentes e um terceiro para a caixinha.", [
    { ...T("st-enquete", { pergunta: "Qual é a sua *próxima festa*?", op1: "Confra", op2: "Ceia", dica: "Vota na enquete ↓" }, [P.camisa, P.vestido]), nota: N("Esquerda: um look de confra. Direita: um look de ceia.", enquete("Qual é a sua próxima festa?", "Confra", "Ceia")) },
    { ...T("st-foto", { titulo: "Confra pede *cetim*", texto: "Camisa de cetim com calça reta: elegante sem esforço.", preco: "R$ 139" }, [P.camisa]), nota: N("A camisa de cetim, de perto.") },
    { ...T("st-caixa", { titulo: "Me conta a sua *festa*", apoio: "Eu indico o look e o preço.", dica: "Escreve aqui ↓" }, [P.clutch]), nota: N("Um acessório de festa.", caixinha("Qual festa você tem em dezembro?")) }
  ]),
  sq("brilho", 1, "Você é de brilho?", "Enquete, a regra do ponto de luz e a chamada.", "Um brinco que brilha e uma peça neutra.", [
    { ...T("st-enquete", { pergunta: "No fim de ano, você é…", op1: "Muito brilho", op2: "Um ponto só", dica: "Vota na enquete ↓" }, [P.brincos, P.clutch]), nota: N("Esquerda: um brinco que brilha. Direita: uma bolsa com detalhe dourado.", enquete("No fim de ano, você é…", "Muito brilho", "Um ponto só")) },
    { ...T("st-lista", { titulo: "A regra do *brilho*", item1: "Um ponto de luz por look", item2: "Metais da mesma cor", item3: "Não quer no rosto? Vai no pé", apoio: "Salva para a próxima festa." }), nota: N("Esta tela não usa foto.") },
    { ...T("st-acao", { titulo: "Escolha o *seu ponto de luz*", texto: "Brincos, clutch ou sandália dourada.", botao: "Ver as peças", dica: "Toque no link ↓" }, [P.salto]), nota: N("A sandália dourada.", LINK_WA) }
  ]),
  sq("achado", 1, "Achado da semana", "O preço em destaque, o conforto e o número.", "A sandália na caixa e calçada.", [
    { ...T("st-foto", { titulo: "Achado da *semana*", texto: "Sandália Dourada, salto bloco de 7 cm.", preco: "R$ 159" }, [P.salto]), nota: N("A sandália inteira, com luz de janela.") },
    { ...T("st-texto", { titulo: "Dá para *dançar* a noite toda.", apoio: "Palmilha macia e salto bloco →" }), nota: N("Esta tela não usa foto.") },
    { ...T("st-caixa", { titulo: "Qual é o seu *número*?", apoio: "Do 34 ao 40. Eu separo para você.", dica: "Responde aqui ↓" }, [P.salto], { aj: [close(1.8, 0.55, 0.55)] }), nota: N("O salto de perto.", caixinha("Qual é o seu número?")) }
  ]),
  sq("combinacao", 1, "Qual combinação é a sua?", "Enquete com duas duplas, o preço do look e a reserva.", "Duas combinações de peças fotografadas juntas.", [
    { ...T("st-enquete", { pergunta: "Qual *combinação* é a sua?", op1: "Vestido + sandália", op2: "Camisa + brincos", dica: "Vota na enquete ↓" }, [P.vestido, P.camisa]), nota: N("Duas combinações prontas.", enquete("Qual combinação é a sua?", "Vestido + sandália", "Camisa + brincos")) },
    { ...T("st-foto", { titulo: "Look *pronto*", texto: "Vestido Noite + Sandália Dourada.", preco: "R$ 388" }, [P.vestido]), nota: N("A combinação mais votada.") },
    { ...T("st-acao", { titulo: "Separo o *seu look*?", texto: "Me manda a combinação e o tamanho.", botao: "Quero o meu", dica: "Toque no link ↓" }, [P.clutch]), nota: N("Um acessório da combinação.", LINK_WA) }
  ]),
  sq("branco-brilha", 3, "Vai de branco na virada?", "Enquete, o look claro com brilho e a reserva.", "O vestido branco e um acessório dourado.", [
    { ...T("st-enquete", { pergunta: "Na virada você vai de…", op1: "Branco", op2: "Cor", dica: "Vota na enquete ↓" }, [P.vestidoBranco, P.lenco]), nota: N("Esquerda: uma peça branca. Direita: uma peça colorida.", enquete("Na virada você vai de…", "Branco", "Cor")) },
    { ...T("st-foto", { titulo: "Branco que *brilha*", texto: "Vestido Brisa com acessórios dourados.", preco: "R$ 189" }, [P.vestidoBranco]), nota: N("O vestido branco inteiro.") },
    { ...T("st-acao", { titulo: "Garanta o seu *look da virada*", texto: "Ajustes até 27/12.", botao: "Separar o meu", dica: "Toque no link ↓" }, [P.colar]), nota: N("O colar ou a sandália dourada.", LINK_WA) }
  ]),
  sq("contagem", 3, "Faltam poucos dias", "A contagem, os prazos e a reserva.", "As peças prontas para levar.", [
    { ...T("st-texto", { titulo: "Faltam *poucos dias* para a virada.", apoio: "E o seu look? →" }), nota: N("Esta tela não usa foto.") },
    { ...T("st-lista", { titulo: "*Prazos*", item1: "Ajustes de barra: até 27/12", item2: "Entrega em casa: pedidos até 29/12", item3: "Retirada na loja: até 30/12", apoio: "Ajuste as datas da sua loja." }), nota: N("Esta tela não usa foto. Confira as datas.") },
    { ...T("st-acao", { titulo: "Reserva por *24 horas*", texto: "Manda a peça e o tamanho.", botao: "Reservar", dica: "Toque no link ↓" }, [P.vestidoBranco]), nota: N("Uma peça pronta para levar.", LINK_WA) }
  ]),
  sq("ate-300", 3, "Qual look da virada?", "Enquete com dois looks até R$ 300 e a chamada.", "Os dois looks montados.", [
    { ...T("st-enquete", { pergunta: "Look da virada *até R$ 300*", op1: "Look 1", op2: "Look 2", dica: "Vota no seu ↓" }, [P.vestidoBranco, P.camisa]), nota: N("Esquerda: o look 1. Direita: o look 2.", enquete("Qual é o seu look da virada?", "Look 1", "Look 2")) },
    { ...T("st-foto", { titulo: "A clutch vai com *os dois*", texto: "Clutch Noite para completar.", preco: "R$ 89" }, [P.clutch]), nota: N("A clutch de perto.") },
    { ...T("st-caixa", { titulo: "Qual é o *seu tamanho*?", apoio: "Eu separo o look inteiro.", dica: "Responde aqui ↓" }, [P.tacas]), nota: N("As taças ou um detalhe de festa.", caixinha("Qual look e qual tamanho?")) }
  ])
];

export default {
  id: "looks-para-celebrar",
  nome: "Looks para celebrar",
  resumo: "Looks de festa para cada data de dezembro, com a peça em destaque, o que completa e a reserva pelo WhatsApp.",
  reels, stories,
  calendario: montarCalendario({
    natal: ["look-ceia", "agenda-festas", "brilho", "achado", "combinacao"], extras: ["mais-pedido", "dia-noite", "monte-look"], virada: ["branco-brilha", "contagem", "ate-300"],
    reels, stories, wa: ["w-look", "w-ultimos"],
    prep: {
      "look-ceia": "Separe a peça mais bonita de festa, fotografe inteira e o tecido de perto, e troque as fotos no carrossel.",
      "agenda-festas": "Monte três looks (confra, amigo secreto e ceia) e fotografe cada um.",
      "brilho": "Fotografe um brinco, uma bolsa e uma sandália com brilho, cada um sozinho.",
      "achado": "A peça com melhor preço da semana, inteira e de perto.",
      "combinacao": "Três duplas de peças que vendem juntas, fotografadas lado a lado.",
      "mais-pedido": "A peça mais vendida e um elogio de cliente (com autorização).",
      "dia-noite": "Um look de trabalho e as três peças que viram o look de festa.",
      "monte-look": "Três combinações prontas com preço, para mostrar como funciona a consultoria.",
      "branco-brilha": "Uma peça branca e dois acessórios dourados.",
      "contagem": "Os seus prazos de ajuste, entrega e retirada, e três peças prontas.",
      "ate-300": "Dois looks completos que somem até R$ 300 e um acessório que vá com os dois."
    },
    dica: "Publique o feed entre 11h e 13h ou entre 18h e 20h. Stories podem sair ao longo do dia. A mensagem “Resposta a quem pergunta o preço” serve para qualquer dia."
  }),
  whatsapp: [
    { id: "w-preco", titulo: "Resposta a quem pergunta o preço", quando: "Quando alguém pergunta “quanto custa?”.",
      texto: "Oi, [nome]! Tudo bem? 😊 O [peça] sai por R$ [preço] e temos do [tamanho] ao [tamanho]. Quer que eu separe o seu para provar ou envie a foto vestido?" },
    { id: "w-look", titulo: "Sugestão de look para a festa", quando: "Para clientes que já compraram com você. Envie uma por uma.",
      texto: "Oi, [nome]! Aqui é da [nome da loja] 🎄 Chegaram peças novas de festa e lembrei de você. Me conta qual festa você tem em dezembro que eu te mando 3 sugestões com foto?" },
    { id: "w-ultimos", titulo: "Aviso de prazo de ajuste e retirada", quando: "Nos últimos dias antes do Natal e da virada.",
      texto: "Oi, [nome]! Passando para avisar: ajustes até [data] e retirada na loja até [data] 🎁 Se você quer o look pronto para a festa, me chama que eu separo hoje." }
  ],
  tutorial: TUTORIAL_LOJA
};
