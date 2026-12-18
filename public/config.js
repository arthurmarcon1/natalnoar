/* =====================================================================
   CONFIGURAÇÃO DO SITE: tudo o que muda sem mexer na interface.

   planos          Três planos de compra única. "preco" é o valor FINAL do plano
                   (o Completo custa 139,90, não 89,90 + extras). "nivel" diz o que
                   o plano libera na área da cliente: 1 = Natal (5 temas),
                   2 = + 3 temas extras e calendário de 15 dias, 3 = + Réveillon.
   precoCampanha   Menor preço (usado em "A partir de").
   modoCompra      "revisao"  (testes): "Comprar campanha" abre a revisão do pedido
                              no próprio site. Nada é cobrado nem aprovado ali; de lá a
                              pessoa pode seguir para o checkout.
                   "checkout" (lançamento): "Comprar campanha" leva direto ao checkout.
                   Checkout = linksPagamento[plano] do tema; se vazio, o WhatsApp de vendas
                   com a mensagem pronta.
   whatsappVendas  Número (com DDI e DDD) que recebe os pedidos de compra.
   mensagemCompra  Texto que já vem escrito; {campanha}, {plano} e {preco} são trocados.
   contatoGestao   Destino do botão "Conversar sobre gestão mensal".
                   Aceita um link (https://...) ou só o número com DDI e DDD
                   (vira https://wa.me/<número>). Vazio = aviso no lugar do botão.
   publicos        "Tenho uma loja" e "Presto um serviço", cada um com seus temas.
   Tema            id, nome, publico, descricao, paraQuem (prestadores),
                   status ("disponivel" | "em-preparacao"),
                   linksPagamento: { "<id do plano>": "https://..." } (vazio = WhatsApp),
                   conteudo (arquivo em content/ quando a campanha está pronta).
   ===================================================================== */
export const SITE = {
  nome: "Natal no Ar",
  /* POSTAGI é a marca da plataforma; cada coleção é uma temporada de campanhas.
     Para lançar uma nova coleção, acrescente um item em "colecoes" (status "atual" ou
     "em-breve"). A página inicial monta os cartões a partir daqui. */
  marca: "POSTAGI",
  colecoes: [
    { id: "natal-no-ar", numero: "01", nome: "Natal no Ar", temporada: "Natal e Réveillon", status: "atual", link: "#campanhas",
      resumo: "Carrosséis, roteiros de Reels, Stories e calendário para vender no fim de ano." },
  ],
  precoCampanha: 89.90,
  /* Cartões dos planos: "qtd" vai em destaque; "itens" logo abaixo; "destaque" é a frase de venda.
     "incluemTodos" aparece uma vez, abaixo dos cartões. */
  incluemTodos: "Todos os planos incluem legendas, 3 mensagens de WhatsApp, calendário e tutorial.",
  planos: [
    { id: "natal-pronto", nome: "Natal Pronto", preco: 89.90, nivel: 1,
      carrosseis: 5, roteiros: 5, stories: 5, mensagens: 3, calendario: "10 dias", calendarioTexto: "Calendário de 10 dias",
      qtd: "5 carrosséis editáveis + 5 roteiros de Reels",
      itens: ["5 sequências de Stories (15 telas)", "Calendário de 10 dias"],
      destaque: "",
      resumo: "A campanha de Natal completa para você postar.",
      acrescenta: ["5 carrosséis editáveis com legendas", "5 roteiros de Reels", "5 sequências de Stories", "3 mensagens de WhatsApp", "Calendário de 10 dias", "Tutorial"] },
    { id: "natal-completo", nome: "Natal Completo", preco: 139.90, nivel: 2,
      carrosseis: 8, roteiros: 8, stories: 5, mensagens: 3, calendario: "15 dias", calendarioTexto: "Calendário de 15 dias",
      qtd: "8 carrosséis + 8 roteiros de Reels",
      itens: ["5 sequências de Stories (15 telas)", "Calendário de 15 dias"],
      destaque: "Por R$ 50 a mais, leve 3 novos temas, cada um com carrossel e roteiro de Reel.",
      resumo: "Tudo do Natal Pronto, com mais três temas.",
      acrescenta: ["+ 3 carrosséis sobre temas novos", "+ 3 roteiros de Reels", "Calendário ampliado para 15 dias"] },
    { id: "natal-virada", nome: "Natal + Virada", preco: 189.90, nivel: 3,
      carrosseis: 11, roteiros: 11, stories: 8, mensagens: 3, calendario: "15 dias + 5 de Réveillon", calendarioTexto: "15 dias de Natal + 5 dias de Ano-Novo",
      qtd: "11 carrosséis + 11 roteiros de Reels",
      itens: ["8 sequências de Stories (24 telas)", "Calendário de 15 dias de Natal + 5 de Réveillon"],
      destaque: "Por mais R$ 50 em relação ao Completo, seu conteúdo de Réveillon também vem pronto.",
      resumo: "Tudo do Natal Completo, mais uma minicampanha de Réveillon.",
      acrescenta: ["+ Minicampanha de Réveillon", "+ 3 carrosséis e 3 roteiros de Reels", "+ 3 sequências de Stories", "Calendário próprio de 5 dias"] }
  ],

  // Pagamento no site: "infinitepay" (Checkout Integrado, liberação automática; credenciais em variáveis de ambiente,
  // ver private/pagamento.js) ou "whatsapp" (pedido pela conversa e link de acesso gerado à mão).
  pagamento: "infinitepay",
  modoCompra: "revisao",
  /* WhatsApp da Duda (confirmado em 17/12/2026): DDI + DDD + número, 12 dígitos, e está certo assim.
     O site aceita 12 ou 13 dígitos (linkContato em js/logic.js) e nunca acrescenta dígito.
     Vazio = os links de WhatsApp somem do site e do e-mail. */
  whatsappVendas: "555599408766",
  mensagemCompra: "Olá, equipe POSTAGI! Quero comprar a campanha {campanha} no plano {plano}, por {preco}. Como faço o pagamento?",
  contatoGestao: "555599408766",
  // Vídeo "Veja como editar sua campanha" na página inicial (gravação do editor com narração).
  // Vazio = mostra uma prévia do editor e o botão "Testar o editor". Preenchido = aparece o play.
  // src: arquivo .mp4 em public/ ou link https direto; webm: versão .webm (opcional, para navegadores sem H.264); poster: capa (opcional).
  /* Vídeo da página inicial (vertical, 9:16). Para trocar: ponha os arquivos em public/assets/video/ com um NOME NOVO
     (os celulares guardam o antigo) e mude aqui. legendas = arquivo .vtt (opcional); duracao em segundos (opcional).
     Novo vídeo: convite "Veja como eu preparo um post com uma foto da loja". */
  videoTutorial: { src: "assets/video/como-editar-postagi.mp4", webm: "assets/video/como-editar-postagi.webm", poster: "assets/video/como-editar-postagi.jpg", duracao: 42,
    convite: "Ver como trocar minha foto", legendas: "", descricao: "Vídeo de 42 segundos: como trocar a foto no editor" },
  mensagemGestao: "Olá, equipe POSTAGI! Vi o Natal no Ar e quero conversar sobre gestão mensal de conteúdo.",
  saudacao: "Olá, equipe POSTAGI!",

  /* "Quem está por trás da POSTAGI" (página inicial, depois do convite à demonstração; link no rodapé e no menu).
     chamada + botao: o que aparece antes de abrir; texto: os parágrafos da apresentação completa.
     foto: retrato real (ex.: "assets/equipe/eduarda.jpg"); vazio = a seção fica só com tipografia. */
  quemSomos: {
    titulo: "Quem está por trás da POSTAGI?",
    chamada: "Somos Eduarda e Arthur, e a POSTAGI é um projeto nosso.",
    botao: "Conheça a gente",
    texto: [
      "Somos Eduarda e Arthur, e a POSTAGI é um projeto nosso. A Eduarda é graduanda em Marketing pela PUCRS e cria campanhas para diferentes marcas. O Arthur é formado em Sistemas de Informação pela UFSM e cuida do desenvolvimento da plataforma.",
      "O Natal no Ar começou com uma pergunta que a gente se fez: e se, quando chegasse a correria de dezembro, a campanha de Natal da loja já estivesse pronta?",
      "Foi com essa ideia que criamos os kits. Tu escolhe o que mais combina com a tua loja e, mesmo num dia cheio, pode abrir o calendário e saber o que postar. As ideias já estão ali. O teu toque vem nas fotos que tu escolhe e no jeito que só tu tem de conversar com os teus clientes."
    ],
    // despedida: linha antes da assinatura; nome: assinatura em destaque; cargo: linha menor (opcional)
    despedida: "Com carinho,",
    nome: "Eduarda e Arthur",
    cargo: "",
    foto: ""
  },
  /* Página "Como fica com a sua foto?" (#demonstracao).
     video: o vídeo da Chili quando ficar pronto, no mesmo formato do videoTutorial, ex.:
       { src: "assets/video/chili.mp4", poster: "assets/video/chili.jpg", legendas: "assets/video/chili.vtt",
         duracao: 30, convite: "Ver como fica", descricao: "Vídeo de 30 segundos: ..." }
       (poster = um quadro da própria gravação). Vazio = usa o videoTutorial.
     chiliOriginal / chiliPost: a foto original da Chili e o post pronto feito com ela (aparecem lado a lado,
     logo abaixo do botão de teste, só quando os dois estiverem preenchidos, ex.: "assets/demo/chili-original.jpg"). */
  demonstracao: { video: null, chiliOriginal: "", chiliPost: "" },
  /* Dados comerciais (rodapé e página de Termos): só aparecem os campos preenchidos e confirmados.
     PENDENTE: razaoSocial (como está no certificado do MEI), endereco e email de atendimento. */
  empresa: { razaoSocial: "", cnpj: "65.805.395/0001-45", endereco: "", email: "", whatsapp: "555599408766" },
  /* Quanto tempo o acesso ao kit dura depois da compra. É o prazo que o servidor grava no link de acesso
     (acesso.expira, private/pagamento.js) e o que aparece no pedido e nos Termos. */
  acessoDias: 365,
  /* Oferta conforme a data (fuso America/Sao_Paulo; "ate" vale o dia inteiro). Sem contador nem escassez inventada:
     só muda o que fica em destaque. Preços e o que cada plano entrega não mudam.
     expressa:      o calendário em destaque em todos os planos (todos já incluem a versão expressa de 3 dias).
     completo:      o calendário completo, que continua incluído; {dias} = "10 dias", "15 dias"... do plano.
     viradaChamada / viradaApoio: a chamada e o texto do cartão do Natal + Virada.
     aviso:         faixa no topo das páginas da coleção (vazio = sem faixa). */
  oferta: [
    { id: "natal", ate: "2026-12-24",
      expressa: "Versão expressa de 3 dias", completo: "Calendário completo de {dias} incluído",
      viradaChamada: "Natal em versão expressa + 5 dias de Ano-Novo",
      viradaApoio: "Dá para começar hoje: o Natal em 3 dias de posts, e o Réveillon já fica pronto para a virada.",
      aviso: "" },
    { id: "reveillon", de: "2026-12-25", ate: "2026-12-31",
      expressa: "Versão expressa de 3 dias", completo: "Calendário completo de {dias} incluído",
      viradaChamada: "5 dias de Ano-Novo prontos para a virada",
      viradaApoio: "Dá para começar hoje: carrosséis, roteiros de Reels e Stories de Réveillon, com um calendário de 5 dias até 31/12.",
      aviso: "" },
    { id: "encerrada", de: "2027-01-01",
      expressa: "Versão expressa de 3 dias", completo: "Calendário completo de {dias} incluído",
      viradaChamada: "Natal em versão expressa + 5 dias de Ano-Novo", viradaApoio: "",
      aviso: "A coleção Natal no Ar 2026 está encerrada. Quem comprou continua com acesso pela área da cliente." }
  ],
  /* Pixel da Meta: o ID do Gerenciador de Eventos (só números). Vazio = nenhum pixel é carregado.
     Conjunto de dados "POSTAGI site" (18/12/2026). Eventos e regras: js/pixel.js. */
  metaPixel: "1178685941237260",
  /* Só nestes endereços o pixel liga: a prévia e o computador de teste não entram na conta do anúncio. */
  metaPixelSites: ["postagi.com.br", "www.postagi.com.br"],
  /* Cupom para quem testou grátis e deixou o WhatsApp (também vale digitado no pedido).
     desconto em %, sobre o preço do plano; ate = último dia (horário de Brasília). Sem codigo = sem cupom.
     O servidor recalcula o valor com estas mesmas regras: o navegador só mostra. */
  cupom: { codigo: "NATAL10", desconto: 10, ate: "2026-12-31" },
  /* Depoimentos reais (seção "Quem já usou", antes dos planos). Vazio = a seção não aparece.
     Só com autorização da cliente. { loja, cidade, frase, imagem: "assets/depoimentos/<arquivo>.jpg" (o post publicado, opcional) } */
  depoimentos: [],

  publicos: [
    {
      id: "loja",
      nome: "Tenho uma loja",
      destaque: "presentes-por-orcamento", // a campanha que abre a página inicial para este público
      chamada: "Para lojas de roupas, calçados, acessórios, presentes, decoração e muito mais.",
      temas: [
        { id: "presentes-por-orcamento", nome: "Presentes por orçamento", publico: "loja",
          descricao: "Presentes organizados por preço, estilo e prazo, para a cliente decidir rápido e chamar a loja.",
          status: "disponivel", linksPagamento: {}, conteudo: "presentes-por-orcamento",
          extras: ["Achados para o amigo secreto", "Uma peça, três jeitos de usar", "Escolhas da equipe"],
          reveillon: ["Cores da virada", "Looks para a virada", "Últimos dias do ano"] },
        { id: "looks-para-celebrar", nome: "Looks para celebrar", publico: "loja",
          descricao: "Looks para confraternização, ceia e encontros de fim de ano, montados com as peças da loja.",
          status: "disponivel", linksPagamento: {} },
        { id: "favoritos-da-loja", nome: "Favoritos da loja", publico: "loja",
          descricao: "As peças que mais saem e as que a equipe indica, com detalhes e histórias de cada uma.",
          status: "disponivel", linksPagamento: {} },
        { id: "natal-de-ultima-hora", nome: "Natal de última hora", publico: "loja",
          descricao: "Prazos reais, presentes prontos para levar e retirada na loja para quem deixou para depois.",
          status: "disponivel", linksPagamento: {} },
        { id: "looks-para-a-virada", nome: "Looks para a virada", publico: "loja",
          descricao: "Cores, brilhos e combinações completas para o Réveillon.",
          status: "disponivel", linksPagamento: {} }
      ]
    },
    {
      id: "servico",
      nome: "Presto um serviço",
      destaque: "seu-toque-nas-festas",
      chamada: "Para quem vive do próprio trabalho: beleza, fotografia, bem-estar, festas, feitos à mão e muito mais.",
      temas: [
        { id: "por-tras-do-resultado", nome: "Por trás do resultado", publico: "servico",
          descricao: "Bastidores, escolhas do profissional e trabalhos reais, para mostrar o valor do que você faz.",
          paraQuem: "A fotógrafa conta a história de um ensaio; a maquiadora mostra como escolheu os tons; a cabeleireira mostra o antes e depois de um penteado de festa.",
          status: "disponivel", linksPagamento: {} },
        { id: "seu-toque-nas-festas", nome: "Seu toque nas festas", publico: "servico",
          descricao: "Como o seu serviço entra nas comemorações de fim de ano: estilos, vale-presente, antes e depois e bastidores.",
          paraQuem: "Maquiadoras, cabeleireiras, designers de sobrancelha, manicures, confeiteiras e decoradoras.",
          status: "disponivel", linksPagamento: {}, conteudo: "seu-toque-nas-festas",
          extras: ["Uma dúvida que sempre me fazem", "Como escolho cada detalhe", "A história por trás de um trabalho"],
          reveillon: ["Produção para a virada", "Ritual de fim de ano", "Obrigada por este ano"] },
        { id: "um-tempo-para-cuidar", nome: "Um tempo para cuidar", publico: "servico",
          descricao: "O serviço como pausa e autocuidado no meio do fim de ano corrido.",
          paraQuem: "Esteticistas, massoterapeutas, manicures e terapeutas.",
          status: "disponivel", linksPagamento: {} },
        { id: "memorias-de-dezembro", nome: "Memórias de dezembro", publico: "servico",
          descricao: "Registros e lembranças da época, do ensaio ao presente feito à mão.",
          paraQuem: "Fotógrafas, videomakers, artesãs e quem faz lembranças personalizadas.",
          status: "disponivel", linksPagamento: {} },
        { id: "um-ano-de-boas-historias", nome: "Um ano de boas histórias", publico: "servico",
          descricao: "Retrospectiva com clientes, trabalhos e aprendizados do ano.",
          paraQuem: "Qualquer prestador de serviço com portfólio.",
          status: "disponivel", linksPagamento: {} }
      ]
    }
  ]
};
