/* POSTAGI na Cloudflare (Workers + arquivos estáticos).
   - public/ é servido como arquivo pela própria Cloudflare (wrangler.jsonc → assets).
   - /api/* chega aqui e roda as MESMAS funções de api/ (escritas para a Vercel e para o
     servidor de teste), por meio de um adaptador req/res mínimo. Nada da lógica muda.
   - private/ entra no código do Worker (importado pelas funções) e nunca é servido como arquivo.
   Variáveis e segredos: painel da Cloudflare → Workers → postagi → Settings → Variables and Secrets.
   Com nodejs_compat, eles aparecem em process.env, como na Vercel. */
import campanha from "../api/campanha.js";
import evento from "../api/evento.js";
import infinitepay from "../api/infinitepay.js";
import lead from "../api/lead.js";
import ipg from "../api/ipg.js";
import ipgRetorno from "../api/ipg-retorno.js";
import liberar from "../api/liberar.js";
import numeros from "../api/numeros.js";
import pagamento from "../api/pagamento.js";
import pedido from "../api/pedido.js";
import retorno from "../api/retorno.js";
import { usarContador } from "../api/_contador.js";
import { contadorDO } from "./contador.js";

/* Durable Object dos números do site (wrangler.jsonc → CONTADOR) */
export { Contador } from "./contador.js";

export const ROTAS = { campanha, evento, infinitepay, lead, ipg, "ipg-retorno": ipgRetorno, liberar, numeros, pagamento, pedido, retorno };
const LIMITE = 64 * 1024;

/* Request (Fetch) → objeto parecido com o IncomingMessage do Node; o corpo já lido vai em req.body. */
async function paraNode(request) {
  const url = new URL(request.url), headers = {};
  request.headers.forEach((v, k) => { headers[k.toLowerCase()] = v; });
  headers.host = headers.host || url.host;
  let body;
  if (request.method !== "GET" && request.method !== "HEAD") {
    body = await request.text();
    if (body.length > LIMITE) throw Object.assign(new Error("corpo grande demais"), { status: 413 });
  }
  return { method: request.method, url: url.pathname + url.search, headers, body, on() {}, destroy() {} };
}

/* ServerResponse mínimo (statusCode, setHeader, getHeader, end) → Response. */
function respostaNode() {
  let fim;
  const pronto = new Promise(ok => { fim = ok; });
  const cab = new Headers();
  const res = {
    statusCode: 200,
    setHeader(k, v) { cab.set(k, Array.isArray(v) ? v.join(", ") : String(v)); return res; },
    getHeader(k) { return cab.get(k); },
    end(corpo = null) { fim(new Response(res.statusCode === 204 || res.statusCode === 304 ? null : corpo, { status: res.statusCode, headers: cab })); },
  };
  return { res, pronto };
}

export async function rodarFuncao(nome, request) {
  const fn = ROTAS[nome];
  if (!fn) return new Response("não encontrado", { status: 404 });
  let req;
  try { req = await paraNode(request); }
  catch (e) { return new Response(JSON.stringify({ erro: "Pedido grande demais." }), { status: e.status || 400, headers: { "content-type": "application/json; charset=utf-8" } }); }
  const { res, pronto } = respostaNode();
  try { await fn(req, res); }
  catch (e) {
    console.error(`api/${nome}:`, e && e.stack || e);
    res.statusCode = 500; res.setHeader("content-type", "application/json; charset=utf-8"); res.end(JSON.stringify({ erro: "Erro interno." }));
  }
  return pronto;
}

export default {
  async fetch(request, env) {
    // Só /api/* passa por aqui (run_worker_first); páginas e imagens saem direto, sem gastar a cota.
    // www → domínio principal: regra de redirecionamento no painel (Rules → Redirect Rules).
    const url = new URL(request.url);
    // números do site: sem o Durable Object (testes), a contagem fica na memória
    usarContador(env && env.CONTADOR ? contadorDO(env.CONTADOR) : null);
    if (url.pathname.startsWith("/api/")) return rodarFuncao(url.pathname.slice(5).replace(/\/$/, ""), request);
    return env.ASSETS.fetch(request);
  },
};
