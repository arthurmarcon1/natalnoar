/* =====================================================================
   Peças comuns dos kits pagos (private/, nunca servido como arquivo).
   - Adesivos de Stories (enquete, link, caixinha) e a nota de cada tela.
   - montarCalendario: monta os 4 calendários (10 dias, 15 dias, 5 de Réveillon e a
     versão expressa de 3 dias) no mesmo desenho dos kits de Presentes por orçamento
     e Seu toque nas festas, a partir da ordem dos carrosséis do catálogo.
   - tutorial: os 6 passos de uso (lojas e serviços).
   ===================================================================== */
export const enquete = (pergunta, a, b) => ({ tipo: "Enquete", pergunta, respostas: [a, b] });
export const link = texto => ({ tipo: "Link", texto });
export const caixinha = pergunta => ({ tipo: "Caixa de perguntas", pergunta });
export const N = (foto, adesivo) => ({ foto, ...(adesivo ? { adesivo } : {}) });
export const LINK_WA = link("Adesivo Link com o seu WhatsApp (wa.me/55…).");

const C = (ref, preparar) => ({ f: "carrossel", ref, preparar });
const R = (ref, preparar) => ({ f: "reel", ref, preparar });
const S = (ref, preparar) => ({ f: "stories", ref, preparar });
const W = (ref, preparar) => ({ f: "whatsapp", ref, preparar });
const d = (dia, ...itens) => ({ dia, itens });

/* natal: os 5 carrosséis de nível 1; extras: os 3 de nível 2; virada: os 3 de nível 3 (ids do catálogo).
   prep: o que separar para cada carrossel. Reels usam o "preparar" do roteiro; Stories, o "prep" da sequência.
   wa: [ids das mensagens 2 e 3] (a 1ª, resposta de preço, serve para qualquer dia). */
export function montarCalendario({ natal, extras, virada, prep, reels, stories, wa, dica }) {
  const r = id => R(`r-${id}`, reels.find(x => x.carrossel === id).preparar);
  const s = id => S(`s-${id}`, stories.find(x => x.carrossel === id).prep);
  const c = id => C(id, prep[id]);
  const [c1, c2, c3, c4, c5] = natal, [e1, e2, e3] = extras, [v1, v2, v3] = virada, [w2, w3] = wa;
  const w = (id, txt) => W(id, txt);
  return {
    dica,
    dez: [
      d(1, c(c1), s(c1)), d(2, r(c1)), d(3, c(c2), s(c2)), d(4, r(c2), w(w2, "Envie para 10 clientes, uma por uma.")),
      d(5, c(c3)), d(6, r(c3), s(c3)), d(7, c(c4), s(c4)), d(8, r(c4)),
      d(9, c(c5), s(c5), w(w3, "Envie para quem perguntou e ainda não fechou.")), d(10, r(c5))
    ],
    expressa: [
      d(1, c(c1), s(c1)), d(2, r(c1), w(w2, "Envie para clientes que já compraram com você.")),
      d(3, c(c2), s(c2), w(w3, "Envie para quem perguntou e ainda não fechou."))
    ],
    quinze: [
      d(1, c(c1), s(c1)), d(2, r(c1)), d(3, c(c2), s(c2)), d(4, r(c2), w(w2, "Envie para 10 clientes, uma por uma.")),
      d(5, c(e1)), d(6, r(e1)), d(7, c(c3), s(c3)), d(8, r(c3)), d(9, c(e2)), d(10, r(e2)),
      d(11, c(c4), s(c4)), d(12, r(c4)), d(13, c(e3), R(`r-${e3}`, "As mesmas imagens do carrossel. Publique à noite.")),
      d(14, c(c5), s(c5), w(w3, "Envie para quem perguntou e ainda não fechou.")), d(15, r(c5))
    ],
    reveillon: [
      d(1, c(v1), s(v1)), d(2, r(v1)), d(3, c(v2), s(v2), R(`r-${v2}`, "As imagens do carrossel. Publique à noite.")),
      d(4, c(v3), s(v3)), d(5, r(v3))
    ]
  };
}

const passos = (onde, foto) => [
  { titulo: "Siga o calendário", texto: "Abra o Calendário, veja o dia e toque em “Abrir”: o material certo abre na hora. Em “Preparar” está o que você precisa ter em mãos antes de começar." },
  { titulo: "Fotografe com luz de janela", texto: `${foto} Celular na vertical, fundo limpo e luz de janela, sem flash.` },
  { titulo: "Troque foto, texto e preço", texto: `No editor, toque na tela, troque a foto pela sua e ajuste o zoom e a posição. Na aba Textos, mude nomes, preços e datas. Na aba Marca, coloque o nome ${onde} ou o logo: vale para tudo.` },
  { titulo: "Baixe e publique", texto: "Carrosséis saem em 4 imagens de 1080 × 1350 e Stories em 3 imagens de 1080 × 1920, já numeradas. No iPhone, use “Compartilhar imagens” e “Salvar imagens”. No carrossel, cole a legenda com “Copiar legenda”." },
  { titulo: "Stories com adesivo", texto: "Quando a tela pede enquete, link ou caixinha, a pergunta e as respostas estão ao lado, prontas para copiar. Coloque o adesivo no Instagram, no espaço livre com a seta." },
  { titulo: "Grave o Reel pelo roteiro", texto: "“Para gravar” diz o que filmar em cada cena. “Para copiar” traz os textos da tela e a legenda. Não quer aparecer? Siga “Sem aparecer”: só mãos, produto, ambiente ou texto na tela." }
];
export const TUTORIAL_LOJA = passos("da sua loja", "A peça no centro, inteira, sem cortar a etiqueta ou o fecho.");
export const TUTORIAL_SERVICO = passos("da sua marca", "O trabalho no centro e o detalhe de perto. Peça autorização antes de mostrar o rosto de uma cliente.");
