/* POST /api/evento  { "e": "visita" | "teste" | "foto" | "baixou" | "pedido" }
   Um momento do percurso, mandado pelo navegador (navigator.sendBeacon), no máximo uma vez por visita.
   Sem dados pessoais. Contagem em api/_contador.js; leitura em /numeros.html. */
import { json, lerCorpo } from "./_http.js";
import { DO_NAVEGADOR, registrar } from "./_contador.js";

export default async function handler(req, res) {
  if (req.method !== "POST") return json(res, 405, { erro: "Método não permitido." }, { Allow: "POST" });
  let d; try { d = JSON.parse((await lerCorpo(req, 1024)) || "{}"); } catch { return json(res, 400, { erro: "Inválido." }); }
  const e = String(d && d.e || "");
  if (!DO_NAVEGADOR.includes(e)) return json(res, 400, { erro: "Evento desconhecido." });
  await registrar(e);
  return json(res, 200, { ok: true });
}
