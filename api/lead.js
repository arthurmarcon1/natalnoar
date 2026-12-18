/* POST /api/lead  { loja, whatsapp, campanha, aceite: true, origem? }
   Quem testou grátis deixa o WhatsApp e recebe o cupom (SITE.cupom). O contato fica na lista do /numeros
   para a equipe chamar. Sem aceite, nada é gravado. Resposta: { cupom: { codigo, desconto, ate } }. */
import { json, lerCorpo } from "./_http.js";
import { SITE } from "../public/config.js";
import { cupomAtivo, whatsappValido, temaPorId } from "../public/js/logic.js";
import { registrarLead } from "./_contador.js";

export default async function handler(req, res) {
  if (req.method !== "POST") return json(res, 405, { erro: "Método não permitido." }, { Allow: "POST" });
  const c = cupomAtivo(SITE);
  if (!c) return json(res, 410, { erro: "O cupom não está disponível agora." });
  let d; try { d = JSON.parse((await lerCorpo(req, 2048)) || "{}"); } catch { return json(res, 400, { erro: "Pedido inválido." }); }
  if (d.aceite !== true) return json(res, 400, { erro: "Marque que aceita receber mensagens da POSTAGI." });
  const whatsapp = whatsappValido(d.whatsapp);
  if (!whatsapp) return json(res, 400, { erro: "Confira o WhatsApp, com DDD." });
  const loja = String(d.loja || "").trim();
  if (loja.length < 2) return json(res, 400, { erro: "Escreva o nome da sua loja ou do seu trabalho." });
  const campanha = temaPorId(SITE, String(d.campanha || "")) ? String(d.campanha) : "";
  await registrarLead({ loja, whatsapp, campanha, origem: d.origem && typeof d.origem === "object" ? d.origem : {} });
  return json(res, 200, { cupom: { codigo: c.codigo, desconto: c.desconto, ate: c.ate || "" } });
}
