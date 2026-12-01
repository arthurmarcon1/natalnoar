// Adaptador da Cloudflare (cloudflare/worker.js): as funções de api/ rodando com Request/Response.
import { test } from "node:test";
import assert from "node:assert/strict";

process.env.ACESSO_SECRET = "0123456789abcdef0123456789abcdef-cf";
process.env.ADMIN_TOKEN = "admin-cf";
delete process.env.INFINITEPAY_HANDLE; delete process.env.PAGAMENTO_PROVEDOR; delete process.env.VERCEL_ENV; delete process.env.AMBIENTE;
const worker = (await import("../cloudflare/worker.js")).default;
const { ROTAS } = await import("../cloudflare/worker.js");
const arquivos = [];
const env = { ASSETS: { fetch: req => { arquivos.push(new URL(req.url).pathname); return new Response("arquivo"); } } };
const pedir = (caminho, init) => worker.fetch(new Request("https://postagi.com.br" + caminho, init), env);

test("todas as funções de api/ têm rota no Worker", async () => {
  const { readdirSync } = await import("node:fs");
  const nomes = readdirSync(new URL("../api/", import.meta.url)).filter(f => f.endsWith(".js") && !f.startsWith("_")).map(f => f.slice(0, -3)).sort();
  assert.deepEqual(Object.keys(ROTAS).sort(), nomes);
});

test("páginas vão para os arquivos estáticos; /api/_http e rotas desconhecidas dão 404", async () => {
  assert.equal(await (await pedir("/")).text(), "arquivo");
  assert.deepEqual(arquivos, ["/"]);
  assert.equal((await pedir("/api/_http")).status, 404);
  assert.equal((await pedir("/api/nada")).status, 404);
});

test("GET /api/pedido: JSON, sem cache, compra automática desligada sem a chave da InfinitePay", async () => {
  const r = await pedir("/api/pedido");
  assert.equal(r.status, 200);
  assert.match(r.headers.get("content-type"), /application\/json/);
  assert.equal(r.headers.get("cache-control"), "no-store");
  assert.deepEqual(await r.json(), { ativo: false, provedor: null });
});

test("POST com corpo: /api/liberar gera o link de acesso com o host do pedido", async () => {
  const r = await pedir("/api/liberar", { method: "POST", headers: { "x-admin-token": "admin-cf", "content-type": "application/json" }, body: JSON.stringify({ campanha: "presentes-por-orcamento", plano: "natal-completo", dias: 30, referencia: "teste-cf" }) });
  assert.equal(r.status, 200);
  const d = await r.json();
  assert.match(d.link, /^https:\/\/postagi\.com\.br\/#acesso=/);
  const sem = await pedir("/api/liberar", { method: "POST", headers: { "x-admin-token": "errado" }, body: "{}" });
  assert.equal(sem.status, 401);
});

test("área da cliente: o link gerado abre o conteúdo do plano em /api/campanha", async () => {
  const l = await (await pedir("/api/liberar", { method: "POST", headers: { "x-admin-token": "admin-cf" }, body: JSON.stringify({ campanha: "presentes-por-orcamento", plano: "natal-pronto", dias: 30 }) })).json();
  const token = l.link.split("#acesso=")[1];
  const r = await pedir("/api/campanha", { headers: { authorization: `Bearer ${token}` } });
  assert.equal(r.status, 200);
  assert.equal((await r.json()).campanha.id, "presentes-por-orcamento");
  assert.equal((await pedir("/api/campanha")).status, 401);
});

test("corpo grande demais é recusado antes da função (413)", async () => {
  const r = await pedir("/api/pedido", { method: "POST", body: "x".repeat(70 * 1024) });
  assert.equal(r.status, 413);
});

test("prévia da Cloudflare: AMBIENTE=previa liga o preço de teste; sem ela, nunca", async () => {
  const { precoTestePrevia } = await import("../private/pagamento.js");
  process.env.PRECO_TESTE_CENTAVOS = "100";
  assert.equal(precoTestePrevia(), 0);
  process.env.AMBIENTE = "previa";
  assert.equal(precoTestePrevia(), 100);
  delete process.env.AMBIENTE; delete process.env.PRECO_TESTE_CENTAVOS;
});
