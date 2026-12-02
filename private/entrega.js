/* Entrega do acesso por e-mail (usada pelo webhook e pelo "Reenviar" da página de retorno).
   Avisos repetidos do mesmo pagamento usam a mesma chave de envio: o e-mail sai uma vez só.
   "Reenviar o e-mail" (pedido da própria cliente) usa outra chave, uma por minuto. */
import { createHash } from "node:crypto";
import { montarEmail, enviarEmail } from "./email.js";
import { SITE } from "../public/config.js";
import { linkContato } from "../public/js/logic.js";

export const chaveDeEnvio = (pedido, reenvio = false, agora = Date.now()) =>
  `acesso-${createHash("sha256").update(pedido.nsu).digest("hex").slice(0, 40)}${reenvio ? `-reenvio-${Math.floor(agora / 60000)}` : ""}`;

export async function entregar(pedido, acesso, { reenvio = false } = {}) {
  const ajuda = SITE.whatsappVendas ? linkContato(SITE.whatsappVendas, `Olá, equipe POSTAGI! Comprei ${pedido.tema.nome} (${pedido.plano.nome}) e preciso de ajuda com o acesso.`) : "";
  return enviarEmail(montarEmail({ para: pedido.email, link: acesso.link, campanha: pedido.tema.nome, plano: pedido.plano.nome, ajuda }), { chave: chaveDeEnvio(pedido, reenvio) });
}
