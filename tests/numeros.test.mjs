// Números do site: /api/evento (navegador), /api/numeros (leitura com ADMIN_TOKEN) e o Durable Object Contador.
import { test } from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";

process.env.ACESSO_SECRET = "0123456789abcdef0123456789abcdef-num";
process.env.ADMIN_TOKEN = "admin-num";
const worker = (await import("../cloudflare/worker.js")).default;
const { Contador } = await import("../cloudflare/worker.js");
const { registrar, resumir, desdeDias, diaBR, usarContador } = await import("../api/_contador.js");

/* Durable Object de verdade (cloudflare/contador.js) sobre SQLite do Node, no lugar do da Cloudflare */
function namespaceFalso() {
  const db = new DatabaseSync(":memory:");
  const sql = { exec(q, ...p) { const st = db.prepare(q); const linhas = /^\s*SELECT/i.test(q) ? st.all(...p).map(l => ({ ...l })) : (st.run(...p), []); return { toArray: () => linhas }; } };
  const obj = new Contador({ storage: { sql } });
  return { idFromName: n => n, get: () => ({ fetch: (u, init) => obj.fetch(new Request(u, init)) }) };
}
const env = { ASSETS: { fetch: () => new Response("arquivo") }, CONTADOR: namespaceFalso() };
const pedir = (caminho, init) => worker.fetch(new Request("https://postagi.com.br" + caminho, init), env);
const evento = e => pedir("/api/evento", { method: "POST", body: JSON.stringify({ e }) });
const numeros = (q = "", token = "admin-num") => pedir(`/api/numeros${q}`, { headers: token ? { "x-admin-token": token } : {} });

test("/api/evento aceita os momentos do navegador e recusa o resto", async () => {
  for (const e of ["visita", "visita", "teste", "foto", "baixou", "pedido"]) assert.equal((await evento(e)).status, 200);
  assert.equal((await evento("pago")).status, 400, "pagou só o servidor registra");
  assert.equal((await evento("pagamento")).status, 400);
  assert.equal((await evento("<script>")).status, 400);
  assert.equal((await pedir("/api/evento", { method: "POST", body: "{" })).status, 400);
  assert.equal((await pedir("/api/evento")).status, 405);
});

test("/api/numeros pede o ADMIN_TOKEN e soma o que foi registrado hoje", async () => {
  assert.equal((await numeros("", "")).status, 401);
  assert.equal((await numeros("", "errado")).status, 401);
  const r = await numeros("?dias=1");
  assert.equal(r.status, 200);
  assert.equal(r.headers.get("cache-control"), "no-store");
  const d = await r.json();
  assert.deepEqual(d.totais, { visita: 2, teste: 1, foto: 1, baixou: 1, pedido: 1, pagamento: 0, pago: 0 });
  assert.equal(d.porDia.length, 1);
  assert.equal(d.porDia[0].dia, diaBR());
  assert.equal(d.eventos[0].nome, "Visitaram o site");
});

test("pagou conta uma vez por pedido, mesmo com avisos repetidos; dias antigos ficam fora do período", async () => {
  usarContador((await import("../cloudflare/contador.js")).contadorDO(env.CONTADOR));
  assert.equal(await registrar("pago", { unico: "PG-1" }), true);
  assert.equal(await registrar("pago", { unico: "PG-1" }), false);
  assert.equal(await registrar("pago", { unico: "PG-2" }), true);
  assert.equal(await registrar("visita", { data: new Date(Date.now() - 40 * 864e5) }), true);
  assert.equal(await registrar("inventado"), false);
  const d30 = await (await numeros("?dias=30")).json(), tudo = await (await numeros("?dias=0")).json();
  assert.equal(d30.totais.pago, 2);
  assert.equal(d30.totais.visita, 2);
  assert.equal(tudo.totais.visita, 3);
  assert.equal(tudo.desde, null);
});

test("resumo e período em horário de Brasília", () => {
  assert.equal(diaBR(new Date("2026-12-11T02:00:00Z")), "2026-12-10"); // 23h em Brasília
  assert.equal(desdeDias(1, new Date("2026-12-11T15:00:00Z")), "2026-12-11");
  assert.equal(desdeDias(7, new Date("2026-12-11T15:00:00Z")), "2026-12-05");
  assert.equal(desdeDias(0), "");
  const r = resumir([{ dia: "2026-12-10", evento: "visita", n: 3 }, { dia: "2026-12-11", evento: "visita", n: 2 }, { dia: "2026-12-11", evento: "teste", n: 1 }]);
  assert.equal(r.totais.visita, 5);
  assert.deepEqual(r.dias.map(l => l.dia), ["2026-12-11", "2026-12-10"]);
});

test("pedidos: CNPJ da nota e origem (utm) gravados com o número do pedido, sem e-mail; pago marcado uma vez", async () => {
  usarContador((await import("../cloudflare/contador.js")).contadorDO(env.CONTADOR));
  const { registrarPedido, marcarPago } = await import("../api/_contador.js");
  const { criarPedido } = await import("../private/pagamento.js");
  const ped = criarPedido({ campanha: "presentes-por-orcamento", plano: "natal-virada", email: "cliente@exemplo.com" }, process.env.ACESSO_SECRET);
  assert.equal(await registrarPedido(ped, { cnpj: "65.805.395/0001-45", origem: { utm_source: "instagram", utm_campaign: "natal", utm_content: "reel-1", email: "x@y.z" } }), true);
  await registrarPedido(ped, { cnpj: "outro" });   // repetido: não sobrescreve
  await marcarPago(ped, new Date("2026-12-18T12:00:00Z")); await marcarPago(ped, new Date("2026-12-19T12:00:00Z"));
  const d = await (await numeros("?dias=1")).json(), p = d.pedidos.find(x => x.ordem === ped.ordem);
  assert.ok(p, "o pedido aparece em /api/numeros");
  assert.deepEqual([p.campanha, p.plano, p.valor, p.cnpj, p.utm_source, p.utm_campaign, p.utm_content, p.pago], ["presentes-por-orcamento", "natal-virada", 18990, "65.805.395/0001-45", "instagram", "natal", "reel-1", "2026-12-18T12:00:00.000Z"]);
  assert.ok(!JSON.stringify(d.pedidos).includes("@"), "nenhum e-mail guardado");
});

test("zerar a contagem: pede a senha, arquiva a antiga, mantém pedidos e não conta de novo uma venda antiga", async () => {
  const env2 = { ...env, CONTADOR: namespaceFalso() };
  const p2 = (c, init) => worker.fetch(new Request("https://postagi.com.br" + c, init), env2);
  const ler = async () => (await p2("/api/numeros?dias=0", { headers: { "x-admin-token": "admin-num" } })).json();
  const zerar = (t, corpo = { zerar: true }) => p2("/api/numeros", { method: "POST", headers: t ? { "x-admin-token": t } : {}, body: JSON.stringify(corpo) });
  const c = (await import("../cloudflare/contador.js")).contadorDO(env2.CONTADOR);
  await p2("/api/evento", { method: "POST", body: JSON.stringify({ e: "visita" }) });
  await c.somar("pago", diaBR(), "PG-velho");
  await c.pedido({ ordem: "PG-velho", criado: new Date().toISOString(), campanha: "x", plano: "y", valor: 1 });
  assert.equal((await zerar("")).status, 401);
  assert.equal((await zerar("admin-num", {})).status, 400);
  assert.equal((await ler()).totais.visita, 1, "sem pedido válido nada muda");
  assert.equal((await zerar("admin-num")).status, 200);
  const d = await ler();
  assert.ok(Object.values(d.totais).every(n => n === 0)); assert.equal(d.porDia.length, 0);
  assert.equal(d.pedidos.length, 1); assert.ok(d.zerado);
  assert.equal(await c.somar("pago", diaBR(), "PG-velho"), false);
  await p2("/api/evento", { method: "POST", body: JSON.stringify({ e: "visita" }) });
  assert.equal((await ler()).totais.visita, 1);
});
