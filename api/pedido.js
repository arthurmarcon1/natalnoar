/* GET /api/pedido → { ativo, provedor }: o pagamento online está configurado?
   POST /api/pedido  { campanha, plano, email, confirmacao, cnpj?, origem?, cupom? }
   cupom: código de SITE.cupom; o valor com desconto é calculado no servidor (private/pagamento.js).
   cnpj: opcional, para a nota fiscal (dígitos conferidos). origem: { utm_source, utm_campaign, utm_content } da visita.
   Os dois ficam gravados com o número do pedido (api/_contador.js → /numeros), nunca com o e-mail.
   Registra o pedido (assinado, com o preço do servidor) e prepara o pagamento no provedor ativo:
   - IPG do Sicredi:  { formulario: { acao, campos } } (o navegador envia o formulário para a página segura do IPG)
   - InfinitePay:     { url } (o navegador abre o link de pagamento)
   Teste com valor baixo: cabeçalho x-admin-token + { teste: true } usa PRECO_TESTE_CENTAVOS. */
import { json, lerCorpo } from "./_http.js";
import { segredoConfere } from "../private/acesso.js";
import { criarPedido, criarLink, resumoPedido, baseDoSite, tokenWebhook, precoTestePrevia } from "../private/pagamento.js";
import { provedorAtivo, formularioIPG } from "../private/ipg.js";
import { registrar, registrarPedido } from "./_contador.js";
import { cnpjValido, cnpjFormatado } from "../public/js/logic.js";

export default async function handler(req, res) {
  const segredoOk = !!(process.env.ACESSO_SECRET && process.env.ACESSO_SECRET.length >= 32);
  // GET: a revisão do pedido mostra o WhatsApp enquanto o pagamento online não estiver configurado
  if (req.method === "GET") { const p = segredoOk ? provedorAtivo() : null, t = p ? precoTestePrevia() : 0; return json(res, 200, { ativo: !!p, provedor: p, ...(t ? { testeCentavos: t } : {}) }); }
  if (req.method !== "POST") return json(res, 405, { erro: "Método não permitido." }, { Allow: "GET, POST" });
  let corpo; try { corpo = JSON.parse((await lerCorpo(req)) || "{}"); } catch { return json(res, 400, { erro: "Pedido inválido." }); }
  const email = String(corpo.email || "").trim().toLowerCase();
  if (email !== String(corpo.confirmacao || "").trim().toLowerCase()) return json(res, 400, { erro: "Os dois e-mails não são iguais." });
  const cnpj = String(corpo.cnpj || "").trim();
  if (cnpj && !cnpjValido(cnpj)) return json(res, 400, { erro: "Confira o CNPJ: os números não conferem." });
  const origem = corpo.origem && typeof corpo.origem === "object" ? corpo.origem : {};
  const teste = corpo.teste === true && segredoConfere(req.headers["x-admin-token"], process.env.ADMIN_TOKEN);
  try {
    const segredo = process.env.ACESSO_SECRET, pedido = criarPedido({ campanha: corpo.campanha, plano: corpo.plano, email, teste, cupom: corpo.cupom }, segredo), base = baseDoSite(req);
    const provedor = provedorAtivo();
    // números do site: foi para o pagamento (pedidos com preço de teste não contam)
    const contar = async () => { await registrarPedido(pedido, { cnpj: cnpj ? cnpjFormatado(cnpj) : "", origem }); if (!pedido.teste) await registrar("pagamento"); };
    if (provedor === "ipg") { const formulario = formularioIPG(pedido, { base, segredo, tokenAviso: tokenWebhook(segredo) }); await contar(); return json(res, 200, { formulario, pedido: pedido.nsu, resumo: resumoPedido(pedido) }); }
    const url = await criarLink(pedido, { base, segredo });
    await contar();
    return json(res, 200, { url, pedido: pedido.nsu, resumo: resumoPedido(pedido) });
  } catch (e) { return json(res, e.status || 500, { erro: e.status ? e.message : "Não foi possível iniciar o pagamento." }); }
}
