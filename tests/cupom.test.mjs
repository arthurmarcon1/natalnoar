// Cupom do teste grátis: regras (public/js/logic.js), /api/lead e a lista no /api/numeros (Durable Object de verdade sobre SQLite).
import { test } from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";

process.env.ACESSO_SECRET = "0123456789abcdef0123456789abcdef-cup";
process.env.ADMIN_TOKEN = "admin-cup";
const { SITE } = await import("../public/config.js");
const L = await import("../public/js/logic.js");
const worker = (await import("../cloudflare/worker.js")).default;
const { Contador } = await import("../cloudflare/worker.js");
SITE.cupom = { codigo: "NATAL10", desconto: 10, ate: "2099-12-31" };

function namespaceFalso() {
  const db = new DatabaseSync(":memory:");
  const sql = { exec(q, ...p) { const st = db.prepare(q); const linhas = /^\s*SELECT/i.test(q) ? st.all(...p).map(l => ({ ...l })) : (st.run(...p), []); return { toArray: () => linhas }; } };
  const obj = new Contador({ storage: { sql } });
  return { idFromName: n => n, get: () => ({ fetch: (u, init) => obj.fetch(new Request(u, init)) }) };
}
const env = { ASSETS: { fetch: () => new Response("arquivo") }, CONTADOR: namespaceFalso() };
const pedir = (caminho, init) => worker.fetch(new Request("https://postagi.com.br" + caminho, init), env);
const lead = corpo => pedir("/api/lead", { method: "POST", body: JSON.stringify(corpo) });

test("regras do cupom: código sem espaço nem caixa, validade pelo dia de Brasília, desconto em centavos", () => {
  const pl = SITE.planos.find(p => p.id === "natal-virada");
  assert.equal(L.normalizarCupom(" natal-10 "), "NATAL10");
  assert.ok(L.cupomValido(SITE, "natal10"));
  assert.equal(L.cupomValido(SITE, "OUTRO"), null);
  assert.equal(L.cupomValido(SITE, ""), null);
  assert.equal(L.centavosComCupom(pl, SITE, "NATAL10"), 17091);
  assert.equal(L.centavosComCupom(pl, SITE, "OUTRO"), 18990);
  const s = { ...SITE, cupom: { codigo: "NATAL10", desconto: 10, ate: "2026-12-31" } };
  assert.ok(L.cupomValido(s, "NATAL10", new Date("2027-01-01T02:59:00Z")), "31/12 às 23h59 em Brasília ainda vale");
  assert.equal(L.cupomValido(s, "NATAL10", new Date("2027-01-01T03:00:00Z")), null);
  assert.equal(L.cupomAtivo({ ...SITE, cupom: { codigo: "", desconto: 10 } }), null);
  assert.equal(L.cupomAtivo({ ...SITE, cupom: { codigo: "X", desconto: 100 } }), null);
});

test("WhatsApp do cupom: com DDD, com ou sem 55, celular ou fixo", () => {
  assert.equal(L.whatsappValido("(55) 99940-8766"), "5555999408766");
  assert.equal(L.whatsappValido("+55 55 9940-8766"), "555599408766");
  assert.equal(L.whatsappValido("99940-8766"), "");
  assert.equal(L.whatsappValido("abc"), "");
});

test("/api/lead: exige aceite, WhatsApp e nome; devolve o cupom e grava o contato para o /numeros", async () => {
  assert.equal((await lead({ loja: "Boutique Cora", whatsapp: "55999408766", campanha: "natal-de-ultima-hora" })).status, 400, "sem aceite");
  assert.equal((await lead({ loja: "Boutique Cora", whatsapp: "123", aceite: true })).status, 400);
  assert.equal((await lead({ loja: "", whatsapp: "55999408766", aceite: true })).status, 400);
  assert.equal((await pedir("/api/lead")).status, 405);
  const r = await lead({ loja: "Boutique Cora", whatsapp: "(55) 99940-8766", campanha: "natal-de-ultima-hora", aceite: true, origem: { utm_source: "meta", utm_campaign: "natal-fds" } });
  assert.equal(r.status, 200);
  assert.deepEqual((await r.json()).cupom, { codigo: "NATAL10", desconto: 10, ate: "2099-12-31" });
  await lead({ loja: "Boutique Cora Moda", whatsapp: "5555999408766", campanha: "looks-para-a-virada", aceite: true });   // mesmo número: atualiza
  const n = await (await pedir("/api/numeros?dias=1", { headers: { "x-admin-token": "admin-cup" } })).json();
  assert.equal(n.leads.length, 1);
  assert.equal(n.leads[0].whatsapp, "5555999408766");
  assert.equal(n.leads[0].loja, "Boutique Cora Moda");
  assert.equal(n.leads[0].utm_source, "meta");
  assert.equal(n.leads[0].kit, "Looks para a virada", "nome do kit com acento, para a mensagem pronta");
  assert.equal(n.cupom, "NATAL10");
});

test("sem cupom configurado, /api/lead responde que não está disponível", async () => {
  const antes = SITE.cupom; SITE.cupom = null;
  try { assert.equal((await lead({ loja: "X loja", whatsapp: "55999408766", aceite: true })).status, 410); } finally { SITE.cupom = antes; }
});
