/* Números do site: contagem anônima do percurso, por dia (horário de Brasília).
   Nada pessoal é guardado: nem e-mail, nem endereço IP, nem foto; só "quantas vezes cada momento aconteceu".
   O navegador manda cada momento no máximo uma vez por visita (aba aberta), então os números contam visitas.
   Onde fica: na Cloudflare, num Durable Object (cloudflare/contador.js), ligado a cada pedido pelo Worker
   (usarContador). No servidor de teste e no npm test, na memória. Leitura: /numeros.html (api/numeros.js). */
export const EVENTOS = ["visita", "teste", "foto", "baixou", "pedido", "pagamento", "pago"];
/* o que o navegador pode mandar; "pagamento" e "pago" só o servidor registra */
export const DO_NAVEGADOR = ["visita", "teste", "foto", "baixou", "pedido"];
export const NOMES = {
  visita: "Visitaram o site",
  teste: "Abriram o teste grátis",
  foto: "Colocaram a própria foto",
  baixou: "Baixaram ou compartilharam as telas",
  pedido: "Abriram a revisão do pedido",
  pagamento: "Foram para o pagamento",
  pago: "Pagaram",
};

const FUSO = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Sao_Paulo", year: "numeric", month: "2-digit", day: "2-digit" });
export const diaBR = (data = new Date()) => FUSO.format(data);
/* primeiro dia de um período de N dias terminando hoje (0 = desde o começo) */
export const desdeDias = (dias, agora = new Date()) => dias > 0 ? diaBR(new Date(agora.getTime() - (dias - 1) * 864e5)) : "";

function contadorNaMemoria() {
  const linhas = new Map(), unicos = new Set(), pedidos = new Map(), leads = new Map();
  let zeradoEm = "";
  return {
    async zerar(quando) { linhas.clear(); zeradoEm = quando; },
    async zerado() { return zeradoEm; },
    async lead(l) { leads.set(l.whatsapp, { ...(leads.get(l.whatsapp) || {}), ...l }); },
    async leads(desde) { return [...leads.values()].filter(l => l.criado >= desde).sort((a, b) => b.criado.localeCompare(a.criado)); },
    async pedido(p) { if (!pedidos.has(p.ordem)) pedidos.set(p.ordem, { ...p, pago: null }); },
    async pago(ordem, quando) { const p = pedidos.get(ordem); if (p && !p.pago) p.pago = quando; },
    async pedidos(desde) { return [...pedidos.values()].filter(p => p.criado >= desde).sort((a, b) => b.criado.localeCompare(a.criado)); },
    async somar(evento, dia, unico) {
      if (unico) { if (unicos.has(unico)) return false; unicos.add(unico); }
      const k = `${dia}|${evento}`;
      linhas.set(k, (linhas.get(k) || 0) + 1);
      return true;
    },
    async ler(desde) {
      return [...linhas].map(([k, n]) => { const [dia, evento] = k.split("|"); return { dia, evento, n }; })
        .filter(l => l.dia >= desde).sort((a, b) => a.dia.localeCompare(b.dia) || a.evento.localeCompare(b.evento));
    },
  };
}
const naMemoria = contadorNaMemoria();
let atual = naMemoria;
export function usarContador(c) { atual = c || naMemoria; }

/* unico: chave que só pode contar uma vez (ex.: o número do pedido pago, para avisos repetidos não somarem de novo) */
export async function registrar(evento, { unico = "", data } = {}) {
  if (!EVENTOS.includes(evento)) return false;
  try { return await atual.somar(evento, diaBR(data), String(unico).slice(0, 100)); }
  catch (e) { console.error("contador:", e && e.message || e); return false; } // a contagem nunca atrapalha a venda
}
/* recomeça a contagem (a antiga fica arquivada no Durable Object); pedidos e contatos não mudam */
export const zerarContagem = (quando = new Date()) => atual.zerar(quando.toISOString());
export const zeradoEm = () => atual.zerado();
export const lerContagem = (desde = "") => atual.ler(desde);

/* Pedidos (para a nota fiscal e para saber de qual anúncio veio cada venda): número curto do pedido (o mesmo da
   InfinitePay), coleção, plano, valor, CNPJ se informado e utm_source/campaign/content. Sem e-mail nem nome.
   Nunca atrapalha a venda: se falhar, só fica sem a linha. */
const limpar = v => String(v || "").replace(/[\u0000-\u001f]/g, "").trim().slice(0, 100);
export async function registrarPedido(pedido, { cnpj = "", origem = {} } = {}) {
  try {
    await atual.pedido({ ordem: pedido.ordem, criado: new Date(pedido.criado).toISOString(), campanha: pedido.campanha, plano: pedido.plano.id, valor: pedido.valor,
      cnpj: limpar(cnpj), utm_source: limpar(origem.utm_source), utm_campaign: limpar(origem.utm_campaign), utm_content: limpar(origem.utm_content) });
    return true;
  } catch (e) { console.error("pedidos:", e && e.message || e); return false; }
}
export async function marcarPago(pedido, quando = new Date()) {
  try { await atual.pago(pedido.ordem, quando.toISOString()); return true; } catch (e) { console.error("pedidos:", e && e.message || e); return false; }
}
export const lerPedidos = (desde = "") => atual.pedidos(desde ? `${desde}T00:00` : "");

/* linhas {dia, evento, n} → totais do período e uma linha por dia (mais recente primeiro) */
export function resumir(linhas) {
  const zero = () => Object.fromEntries(EVENTOS.map(e => [e, 0]));
  const totais = zero(), porDia = new Map();
  for (const { dia, evento, n } of linhas) {
    if (!EVENTOS.includes(evento)) continue;
    totais[evento] += n;
    if (!porDia.has(dia)) porDia.set(dia, { dia, ...zero() });
    porDia.get(dia)[evento] += n;
  }
  return { totais, dias: [...porDia.values()].sort((a, b) => b.dia.localeCompare(a.dia)) };
}

/* Contatos de quem pediu o cupom no teste grátis (api/lead.js): nome da loja, WhatsApp, coleção testada, origem (utm)
   e o aceite de receber mensagens. Para a Duda chamar pelo /numeros. O mesmo WhatsApp de novo só atualiza a linha. */
export async function registrarLead({ loja, whatsapp, campanha, origem = {} }, quando = new Date()) {
  try {
    await atual.lead({ whatsapp, criado: quando.toISOString(), loja: limpar(loja).slice(0, 60), campanha: limpar(campanha).slice(0, 60),
      utm_source: limpar(origem.utm_source), utm_campaign: limpar(origem.utm_campaign), utm_content: limpar(origem.utm_content) });
    return true;
  } catch (e) { console.error("leads:", e && e.message || e); return false; }
}
export const lerLeads = (desde = "") => atual.leads ? atual.leads(desde ? `${desde}T00:00` : "") : Promise.resolve([]);
