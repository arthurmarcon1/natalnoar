/* KIT PAGO: Um ano de boas histórias (qualquer prestador de serviço com portfólio). Exemplo: Studio Clara.
   Cada peça se liga a um carrossel de public/catalogo/um-ano-de-boas-historias.js. */
import { T, FOTOS as P } from "../../public/catalogo/_base.js";
import { enquete, caixinha, N, LINK_WA, montarCalendario, TUTORIAL_SERVICO } from "./_comum.js";
import { rl, sq } from "./_formato.js";

const reels = [
  rl("em-numeros", 1, "Meu 2026 em números", "15 segundos", "Números grandes na tela, um por vez. Simples e muito compartilhado.",
    "Os seus números do ano (clientes, trabalhos, cursos) e imagens do seu dia a dia.",
    ["A agenda de janeiro, vazia.", "Meu 2026 em números."],
    [["O número de clientes na tela, sobre imagens de trabalho.", "120 clientes"], ["Trabalhos novos passando.", "38 trabalhos novos"], ["Cafés na mesa de trabalho.", "Muitos cafés"]],
    ["A agenda de 2027 abrindo.", "Agenda aberta · WhatsApp"],
    "Use só a agenda, os trabalhos e o seu material.",
    "Meu 2026 em números 📊\n\n120 clientes, 38 trabalhos novos no portfólio, 5 cursos e muitos cafés com cliente. Cada número tem um nome por trás.\n\nA agenda de 2027 está aberta. Me chama no WhatsApp.\n\n#retrospectiva #empreender"),
  rl("depoimentos", 1, "O que as clientes disseram", "15 segundos", "Depoimentos aparecem um por vez sobre imagens dos trabalhos.",
    "Dois ou três depoimentos (com autorização) e imagens dos trabalhos dessas clientes.",
    ["A tela do celular com mensagens chegando.", "O que as clientes disseram em 2026."],
    [["O primeiro depoimento na tela.", "“O melhor investimento do ano”"], ["O segundo depoimento.", "“Atenção em cada detalhe”"], ["O trabalho de uma delas.", "Identidade nova, clientes novas"]],
    ["Você (ou suas mãos) segurando um café.", "Quer ser a próxima? WhatsApp"],
    "Use só as mensagens na tela e os trabalhos.",
    "O que as clientes disseram em 2026 💬\n\n“Foi o melhor investimento que fiz no meu negócio.” “Atenção em cada detalhe, do começo ao fim.”\n\nQuer ser a próxima história? A agenda de 2027 está aberta no WhatsApp.\n\n#depoimentos #clientes"),
  rl("retrospectiva", 1, "De janeiro a dezembro", "20 segundos", "O ano em três meses marcantes, como uma linha do tempo.",
    "Uma foto ou vídeo do começo do ano, um do meio e um de agora.",
    ["O caderno aberto na meta de janeiro.", "Janeiro: agenda vazia e uma meta no caderno."],
    [["O primeiro trabalho grande.", "Junho: o primeiro projeto grande"], ["A cliente que indicou.", "Veio por indicação"], ["A agenda de janeiro quase cheia.", "Dezembro: janeiro quase cheio"]],
    ["O caderno fechando.", "Obrigada a cada cliente · comenta 👇"],
    "Este roteiro funciona só com o caderno, a agenda e os trabalhos.",
    "Comecei 2026 com a agenda vazia e uma meta escrita no caderno 📓\n\nEm junho veio o primeiro trabalho grande, por indicação. Fecho o ano com a agenda de janeiro quase cheia.\n\nObrigada a cada cliente. Comenta se você fez parte dessa história.\n\n#retrospectiva #gratidao"),
  rl("aprendi", 1, "Três coisas que 2026 me ensinou", "15 segundos", "Três frases, três cortes. Gera identificação com outras profissionais e confiança nas clientes.",
    "Imagens do seu dia a dia de trabalho e o seu caderno.",
    ["Você (ou suas mãos) escrevendo no caderno.", "O que 2026 me ensinou:"],
    [["Uma agenda com um “não” escrito.", "Dizer não também é cuidar"], ["Um relógio.", "Prazo é promessa"], ["Uma mensagem de indicação.", "Indicação vale mais que anúncio"]],
    ["O caderno fechando.", "Qual foi o seu aprendizado? Comenta 👇"],
    "Só o caderno, a agenda e as telas.",
    "Três coisas que 2026 me ensinou ✍️\n\nDizer não também é cuidar do cliente. Prazo combinado é promessa. Quem indica vale mais que qualquer anúncio.\n\nQual foi o seu aprendizado do ano? Comenta aqui.\n\n#aprendizados #empreender"),
  rl("voltaram", 1, "Ela voltou com duas amigas", "15 segundos", "A história de uma cliente que voltou e indicou. Prova social em forma de história.",
    "O primeiro trabalho de uma cliente e o trabalho de quando ela voltou (com autorização).",
    ["O calendário em março.", "Em março, a Ana chegou para um projeto pequeno."],
    [["O primeiro trabalho.", "Um projeto pequeno"], ["O calendário em outubro.", "Em outubro, ela voltou"], ["Três xícaras na mesa.", "Com duas amigas"]],
    ["Uma mensagem de indicação.", "Indicações de 2027 ganham mimo · WhatsApp"],
    "Use só o calendário, os trabalhos e as xícaras.",
    "Em março, a Ana chegou para um projeto pequeno. Em outubro, voltou com duas amigas indicadas 🤍\n\nCliente que volta é o melhor elogio do ano.\n\nIndicações de 2027 ganham um mimo. Me chama no WhatsApp.\n\n#indicacao #clientes"),
  rl("prazo", 2, "Quanto tempo leva um projeto?", "15 segundos", "Responde à dúvida com as etapas, num calendário que avança.",
    "Um calendário e imagens de cada etapa de um projeto.",
    ["Você olhando para a câmera.", "“Quanto tempo leva?”"],
    [["O calendário na semana 1.", "Conversa: 1 semana"], ["A semana 3.", "Proposta: 2 semanas"], ["A entrega.", "Ajustes e entrega"]],
    ["O projeto entregue.", "Me conta o seu projeto no direct"],
    "Troque a abertura por uma tela de texto e mostre só o calendário e as etapas.",
    "“Quanto tempo leva um projeto?” 📅\n\nConversa e briefing em 1 semana, primeira proposta em 2, até 2 rodadas de ajuste e entrega final em 1 semana.\n\nPrazo bom é o que cabe na sua vida. Me conta o seu projeto no direct.\n\n#processo #prazo"),
  rl("favorito", 2, "O projeto favorito do ano", "15 segundos", "O detalhe que tornou o projeto especial, com o antes e depois.",
    "O antes e depois de um projeto (com autorização) e o detalhe que o tornou especial.",
    ["Um selo de papel escrito “favorito”.", "O meu projeto favorito do ano."],
    [["O antes.", "Antes: improviso"], ["O detalhe especial, de perto.", "A letra da avó"], ["O depois.", "Uma identidade com história"]],
    ["O projeto aplicado.", "3 vagas para fevereiro · WhatsApp"],
    "Use só o antes, o detalhe e o depois.",
    "O meu projeto favorito de 2026 ⭐\n\nA cliente trouxe a letra da avó e ela virou a assinatura da marca. Do improviso a uma identidade com história.\n\nEstou abrindo três vagas para fevereiro. Me chama no WhatsApp.\n\n#portfolio #favorito"),
  rl("por-tras", 2, "A história por trás deste trabalho", "20 segundos", "O pedido, a virada e o resultado de um cliente.",
    "Imagens do trabalho para um cliente (com autorização): o começo, o processo e o resultado.",
    ["A fachada ou o espaço do cliente.", "Uma floricultura de bairro queria parecer especial."],
    [["As flores na luz da manhã.", "Fotos na luz da manhã"], ["O processo, de perto.", "Dentro da própria loja"], ["O resultado no perfil do cliente.", "Fila de encomendas"]],
    ["As flores embaladas.", "Me conta o seu projeto no WhatsApp"],
    "Use só o espaço do cliente, o processo e o resultado.",
    "Uma floricultura de bairro queria parecer tão especial quanto as flores 💐\n\nFotografamos as flores na luz da manhã, dentro da própria loja. Hoje ela tem fila de encomendas em datas especiais.\n\nMe conta o seu projeto no WhatsApp.\n\n#portfolio #bastidores"),
  rl("metas", 3, "Minhas metas para 2027", "15 segundos", "Metas escritas à mão, com a agenda do recesso no final.",
    "O caderno, uma caneta e a sua agenda.",
    ["Uma página em branco escrita “2027”.", "Metas para 2027:"],
    [["A primeira meta sendo escrita.", "Agenda mais organizada"], ["A segunda.", "Serviço novo em março"], ["A terceira.", "Férias de verdade em julho"]],
    ["A agenda com o recesso marcado.", "Volto dia 6 · WhatsApp"],
    "Este roteiro já é feito só com o caderno e as mãos.",
    "Minhas metas para 2027 ✍️\n\nAtender com agenda mais organizada, lançar um serviço novo em março, contar mais bastidores aqui e tirar férias de verdade em julho.\n\nRecesso a partir de 24/12 e volta em 06/01. Me chama no WhatsApp.\n\n#metas #2027"),
  rl("album", 3, "O álbum do ano", "15 a 20 segundos", "Os trabalhos favoritos do ano em cortes rápidos.",
    "8 a 12 imagens dos trabalhos favoritos do ano.",
    ["Um álbum fechado.", "O álbum de 2026."],
    [["Trabalhos passando rápido.", "Projetos"], ["Mais trabalhos.", "Clientes"], ["O preferido parado na tela.", "O preferido"]],
    ["O álbum fechando.", "Que venham mais histórias · comenta 👇"],
    "Abra com o álbum e siga só com os trabalhos.",
    "O álbum de 2026 📒\n\nProjetos, clientes e muitos bastidores. E um preferido que me lembrou por que escolhi este trabalho.\n\nQue venham mais histórias em 2027. Comenta qual foi o seu preferido.\n\n#retrospectiva #portfolio"),
  rl("obrigada", 3, "Obrigada por este ano", "15 segundos", "Um recado curto para quem fez parte, com a agenda de 2027.",
    "Imagens do seu espaço, do seu material e de alguns trabalhos.",
    ["Você (ou suas mãos) escrevendo “obrigada” num cartão.", "Um recado para quem fez parte de 2026."],
    [["Mensagens de clientes passando.", "Cada mensagem"], ["Indicações na tela.", "Cada indicação"], ["Xícaras de café.", "Cada café"]],
    ["O cartão pronto.", "Agenda abre dia 6 · WhatsApp"],
    "Use só o cartão, as telas e o seu material.",
    "Obrigada por este ano 🤍\n\nCada cliente deixou um pouco de si no meu trabalho. Obrigada por cada mensagem, indicação e café.\n\nFeliz 2027! A agenda abre dia 6 de janeiro. Me chama no WhatsApp.\n\n#obrigada #feliz2027")
];

const stories = [
  sq("em-numeros", 1, "Adivinha quantas clientes", "Enquete, os números e a caixinha.", "Imagens do seu trabalho.", [
    { ...T("st-enquete", { pergunta: "Quantas clientes atendi em *2026*?", op1: "Umas 50", op2: "Mais de 100", dica: "Arrisca ↓" }, [P.caderno, P.flores]), nota: N("Duas imagens do seu trabalho.", enquete("Quantas clientes atendi em 2026?", "Umas 50", "Mais de 100")) },
    { ...T("st-lista", { titulo: "Em *números*", item1: "120 clientes", item2: "38 trabalhos novos", item3: "5 cursos", apoio: "Troque pelos seus números." }), nota: N("Esta tela não usa foto. Use os seus números.") },
    { ...T("st-caixa", { titulo: "Você fez parte de *2026*?", apoio: "Me conta.", dica: "Responde aqui ↓" }, [P.camera]), nota: N("O seu material de trabalho.", caixinha("Você fez parte de 2026?")) }
  ]),
  sq("depoimentos", 1, "O que dizem", "O depoimento, o trabalho e a agenda.", "Um trabalho de cliente.", [
    { ...T("st-abre", { titulo: "O que as *clientes* disseram", apoio: "Em 2026." }, [P.flores]), nota: N("Um trabalho de cliente (com autorização).") },
    { ...T("st-texto", { titulo: "“O melhor *investimento* do ano.”", apoio: "Juliana, cliente →" }), nota: N("Esta tela não usa foto. Use um depoimento real.") },
    { ...T("st-acao", { titulo: "Quer ser a *próxima história*?", texto: "Agenda de 2027 aberta.", botao: "Quero conversar", dica: "Toque no link ↓" }, [P.caderno]), nota: N("O seu caderno ou material.", LINK_WA) }
  ]),
  sq("retrospectiva", 1, "Seu ano foi…", "Enquete, a linha do tempo e a caixinha.", "Imagens do começo e do fim do ano.", [
    { ...T("st-enquete", { pergunta: "Seu 2026 foi…", op1: "Corrido", op2: "Tranquilo", dica: "Vota ↓" }, [P.caderno, P.flores]), nota: N("Duas imagens do seu ano.", enquete("Seu 2026 foi…", "Corrido", "Tranquilo")) },
    { ...T("st-lista", { titulo: "Meu *ano*", item1: "Janeiro: agenda vazia", item2: "Junho: o primeiro projeto grande", item3: "Dezembro: janeiro quase cheio", apoio: "Obrigada a cada cliente." }), nota: N("Esta tela não usa foto. Use a sua história.") },
    { ...T("st-caixa", { titulo: "Qual foi o *melhor momento* do seu ano?", apoio: "Divide comigo.", dica: "Conta aqui ↓" }, [P.camera]), nota: N("Uma imagem do seu trabalho.", caixinha("Qual foi o melhor momento do seu ano?")) }
  ]),
  sq("aprendi", 1, "O que o ano te ensinou?", "Enquete, os aprendizados e a caixinha.", "O seu caderno.", [
    { ...T("st-enquete", { pergunta: "Difícil para você é…", op1: "Dizer não", op2: "Cumprir prazo", dica: "Vota ↓" }, [P.caderno, P.flores]), nota: N("O caderno e um detalhe do seu espaço.", enquete("Difícil para você é…", "Dizer não", "Cumprir prazo")) },
    { ...T("st-lista", { titulo: "O que *aprendi*", item1: "Dizer não também é cuidar", item2: "Prazo é promessa", item3: "Indicação vale mais que anúncio", apoio: "Troque pelos seus." }), nota: N("Esta tela não usa foto.") },
    { ...T("st-caixa", { titulo: "E *você*, aprendeu o quê?", apoio: "Eu leio todas.", dica: "Escreve aqui ↓" }, [P.caderno]), nota: N("O caderno aberto.", caixinha("O que 2026 te ensinou?")) }
  ]),
  sq("voltaram", 1, "Cliente que volta", "A história, o mimo e a indicação.", "Os trabalhos da cliente que voltou.", [
    { ...T("st-abre", { titulo: "Ela *voltou*", apoio: "E trouxe duas amigas." }, [P.flores]), nota: N("Um trabalho da cliente (com autorização).") },
    { ...T("st-texto", { titulo: "Cliente que volta é o melhor *elogio*.", apoio: "Obrigada →" }), nota: N("Esta tela não usa foto.") },
    { ...T("st-acao", { titulo: "Indique e ganhe *um mimo*", texto: "Indicações de 2027.", botao: "Indicar alguém", dica: "Toque no link ↓" }, [P.presentes]), nota: N("Um mimo ou presente.", LINK_WA) }
  ]),
  sq("metas", 3, "Metas para 2027", "Enquete, as metas e a caixinha.", "O caderno com as metas.", [
    { ...T("st-enquete", { pergunta: "Você escreve *metas*?", op1: "Sempre", op2: "Nunca", dica: "Vota ↓" }, [P.caderno, P.flores]), nota: N("O caderno e um detalhe.", enquete("Você escreve metas?", "Sempre", "Nunca")) },
    { ...T("st-lista", { titulo: "Em *2027*", item1: "Agenda mais organizada", item2: "Serviço novo em março", item3: "Férias de verdade", apoio: "Troque pelas suas." }), nota: N("Esta tela não usa foto.") },
    { ...T("st-caixa", { titulo: "Qual é a *sua meta*?", apoio: "Eu torço por você.", dica: "Escreve aqui ↓" }, [P.caderno]), nota: N("O caderno aberto.", caixinha("Qual é a sua meta para 2027?")) }
  ]),
  sq("album", 3, "O álbum do ano", "Enquete, o preferido e o agradecimento.", "Os trabalhos favoritos do ano.", [
    { ...T("st-enquete", { pergunta: "Qual foi o *melhor*?", op1: "O primeiro", op2: "O segundo", dica: "Vota ↓" }, [P.flores, P.camera]), nota: N("Dois trabalhos favoritos do ano.", enquete("Qual foi o melhor trabalho?", "O primeiro", "O segundo")) },
    { ...T("st-foto", { titulo: "O *preferido*", texto: "Me lembrou por que escolhi este trabalho." }, [P.flores]), nota: N("O seu trabalho preferido do ano.") },
    { ...T("st-acao", { titulo: "Agenda de *2027*", texto: "Abre dia 6 de janeiro.", botao: "Reservar", dica: "Toque no link ↓" }, [P.caderno]), nota: N("O caderno ou a agenda.", LINK_WA) }
  ]),
  sq("obrigada", 3, "Obrigada", "O recado, o agradecimento e a agenda.", "O seu espaço de trabalho.", [
    { ...T("st-abre", { titulo: "*Obrigada* por este ano", apoio: "Um recado para quem fez parte." }, [P.flores]), nota: N("O seu espaço ou o seu material.") },
    { ...T("st-texto", { titulo: "Cada mensagem, indicação e *café*.", apoio: "Valeu muito →" }), nota: N("Esta tela não usa foto.") },
    { ...T("st-acao", { titulo: "Feliz *2027*", texto: "A agenda abre dia 6.", botao: "Quero um horário", dica: "Toque no link ↓" }, [P.luzes]), nota: N("Luzes ou um detalhe de festa.", LINK_WA) }
  ])
];

export default {
  id: "um-ano-de-boas-historias",
  nome: "Um ano de boas histórias",
  resumo: "A retrospectiva do seu ano: números, depoimentos, aprendizados, clientes que voltaram e a agenda de 2027.",
  reels, stories,
  calendario: montarCalendario({
    natal: ["em-numeros", "depoimentos", "retrospectiva", "aprendi", "voltaram"], extras: ["prazo", "favorito", "por-tras"], virada: ["metas", "album", "obrigada"],
    reels, stories, wa: ["w-obrigada", "w-agenda"],
    prep: {
      "em-numeros": "Levante os seus números do ano (clientes, trabalhos, cursos), separe imagens do seu trabalho e troque no carrossel.",
      "depoimentos": "Dois depoimentos de clientes (com autorização) e o trabalho de uma delas.",
      "retrospectiva": "Uma imagem do começo do ano, uma do meio e uma de agora.",
      "aprendi": "Três aprendizados do seu ano, escritos do seu jeito.",
      "voltaram": "A história de uma cliente que voltou ou indicou (com autorização).",
      "prazo": "As etapas e os prazos do seu serviço.",
      "favorito": "O antes e depois do seu trabalho favorito do ano (com autorização).",
      "por-tras": "Um trabalho com começo, processo e resultado (com autorização).",
      "metas": "As suas metas para o ano novo e as datas do recesso.",
      "album": "Os trabalhos que você mais amou fazer no ano.",
      "obrigada": "Imagens do seu espaço e um recado para as clientes."
    },
    dica: "Esta coleção funciona melhor a partir da metade de dezembro, quando todo mundo faz retrospectiva. Feed entre 11h e 13h ou 18h e 20h."
  }),
  whatsapp: [
    { id: "w-preco", titulo: "Resposta a quem pergunta o preço", quando: "Quando alguém pergunta “quanto custa?”.",
      texto: "Oi, [nome]! Tudo bem? 😊 O [serviço] sai por R$ [preço] e leva cerca de [prazo]. Para janeiro, tenho [datas disponíveis]. Quer que eu reserve uma pra você?" },
    { id: "w-obrigada", titulo: "Agradecimento de fim de ano", quando: "Para clientes que atendeu no ano. Envie uma por uma.",
      texto: "Oi, [nome]! Aqui é a [seu nome] 🤍 Passando para agradecer por ter feito parte do meu 2026. Foi um prazer trabalhar com você! Se quiser algo para o começo do ano, a agenda abre dia [data]." },
    { id: "w-agenda", titulo: "Aviso de recesso e agenda nova", quando: "Na última semana antes do recesso.",
      texto: "Oi, [nome]! Passando para avisar: meu recesso começa em [data] e volto em [data] ✨ Quer garantir um horário antes ou já reservar o começo do ano?" }
  ],
  tutorial: TUTORIAL_SERVICO
};
