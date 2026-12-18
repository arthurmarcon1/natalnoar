/* GET /api/numeros?dias=30  (cabeçalho x-admin-token: <ADMIN_TOKEN>)
   Números do site no período: totais de cada momento do percurso e uma linha por dia.
   POST { zerar: true } (mesma senha): recomeça a contagem; a antiga fica arquivada, pedidos e contatos continuam.
   dias = 1 (hoje), 7, 30... ou 0 para desde o começo. Página para ler: /numeros.html. */
import { json, lerCorpo } from "./_http.js";
import { segredoConfere } from "../private/acesso.js";
import { SITE } from "../public/config.js";
import { cupomAtivo, temaPorId } from "../public/js/logic.js";
import { EVENTOS, NOMES, desdeDias, diaBR, lerContagem, lerLeads, lerPedidos, resumir, zerarContagem, zeradoEm } from "./_contador.js";

export default async function handler(req, res) {
  if (!["GET", "POST"].includes(req.method)) return json(res, 405, { erro: "Método não permitido." }, { Allow: "GET, POST" });
  const { ADMIN_TOKEN } = process.env;
  if (!ADMIN_TOKEN) return json(res, 503, { erro: "Servidor sem ADMIN_TOKEN." });
  if (!segredoConfere(req.headers["x-admin-token"], ADMIN_TOKEN)) return json(res, 401, { erro: "Senha errada." });
  if (req.method === "POST") {
    let c; try { c = JSON.parse((await lerCorpo(req, 256)) || "{}"); } catch { c = {}; }
    if (!c || c.zerar !== true) return json(res, 400, { erro: "Pedido inválido." });
    await zerarContagem();
    return json(res, 200, { ok: true });
  }
  const q = new URL(req.url, "http://x").searchParams;
  const dias = Math.min(Math.max(0, Math.floor(Number(q.get("dias") ?? 30)) || 0), 3650);
  const desde = desdeDias(dias);
  const { totais, dias: porDia } = resumir(await lerContagem(desde));
  const pedidos = await lerPedidos(desde).catch(() => []);
  const leads = (await lerLeads(desde).catch(() => [])).map(l => ({ ...l, kit: (temaPorId(SITE, l.campanha) || {}).nome || "" }));
  const zerado = await zeradoEm().catch(() => "");
  return json(res, 200, { zerado, desde: desde || null, ate: diaBR(), eventos: EVENTOS.map(id => ({ id, nome: NOMES[id] })), totais, porDia, pedidos, leads, cupom: (cupomAtivo(SITE) || {}).codigo || "" });
}
