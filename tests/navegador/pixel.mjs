// Pixel da Meta no celular, com a InfinitePay SIMULADA e um fbevents.js FALSO (nada sai para a Meta):
//   PageView, ViewContent, Lead, InitiateCheckout e Purchase (uma vez por pedido, mesmo recarregando);
//   nenhum evento leva e-mail, token de acesso ou o pedido da volta; origem (utm) e CNPJ gravados com o pedido;
//   com o script da Meta bloqueado, a compra segue igual.
//   INFINITEPAY_HANDLE=natalnoar-teste node tests/infinitepay-falso.mjs 8790
//   ACESSO_SECRET=<32+> ADMIN_TOKEN=b INFINITEPAY_HANDLE=natalnoar-teste INFINITEPAY_API_BASE=http://localhost:8790 \
//     SITE_URL=http://localhost:8767 EMAIL_SAIDA_DIR=<pasta> node tests/servidor.mjs 8767
//   URL=http://localhost:8767/ node tests/navegador/pixel.mjs
import { chromium } from "playwright";
const URL = process.env.URL || "http://localhost:8767/", ID = "1234567890123456";
let fails = 0; const ok = (c, m) => { if (!c) fails++; console.log(`${c ? "OK  " : "FAIL"} ${m}`); };
const b = await chromium.launch();
const eventos = [];
const FALSO = `(() => { const f = window.fbq; const q = f.queue.splice(0);
  f.callMethod = function () { const a = [...arguments]; navigator.sendBeacon("https://px.teste/log", JSON.stringify({ a, href: location.href, ref: document.referrer })); };
  q.forEach(a => f.callMethod(...a)); })();`;
async function celular({ bloquear = false } = {}) {
  const ctx = await b.newContext({ viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
  await ctx.route("**/config.js", async r => { const res = await r.fetch(); r.fulfill({ response: res, body: (await res.text()).replace(/metaPixel: "\d*",/, `metaPixel: "${ID}",`).replace('metaPixelSites: [', 'metaPixelSites: ["localhost", ') }); });
  await ctx.route("https://connect.facebook.net/**", r => bloquear ? r.abort() : r.fulfill({ contentType: "application/javascript", body: FALSO }));
  await ctx.route("https://px.teste/**", r => { try { eventos.push(JSON.parse(r.request().postData())); } catch {} r.fulfill({ status: 204 }); });
  const p = await ctx.newPage(); const erros = []; p.on("pageerror", e => erros.push(e.message));
  return { ctx, p, erros };
}
const tr = nome => eventos.filter(e => e.a[0] === "track" && e.a[1] === nome);
const w = (p, ms) => p.waitForTimeout(ms);

/* 1. link de acesso: o token nunca chega ao pixel */
const lib = await fetch(URL + "api/liberar", { method: "POST", headers: { "x-admin-token": "b", "content-type": "application/json" }, body: JSON.stringify({ campanha: "presentes-por-orcamento", plano: "natal-pronto", dias: 1, referencia: "teste-pixel" }) }).then(r => r.json());
const token = lib.link.split("#acesso=")[1];
let { ctx, p, erros } = await celular();
await p.goto(URL + "#acesso=" + token); await w(p, 2500);
ok(tr("PageView").length === 1, "PageView ao carregar o site");
ok(!JSON.stringify(eventos).includes(token.slice(0, 20)) && !JSON.stringify(eventos).includes("acesso="), "o token de acesso (#acesso=...) não chega ao pixel");
ok(eventos.some(e => e.a[0] === "init" && e.a[1] === ID) && eventos.some(e => e.a[0] === "set" && e.a[1] === "autoConfig" && e.a[2] === false), "pixel iniciado com o ID e sem eventos automáticos");
await ctx.close();

/* 2. anúncio → campanha → teste com foto → pedido → pagamento → volta */
eventos.length = 0;
({ ctx, p, erros } = await celular());
await p.goto(URL + "?utm_source=instagram&utm_campaign=natal-anuncio&utm_content=reel-bolsa#campanha/presentes-por-orcamento"); await w(p, 2500);
const vc = tr("ViewContent");
ok(vc.length === 1 && vc[0].a[2].content_name === "Presentes por orçamento" && vc[0].a[2].content_ids[0] === "presentes-por-orcamento", "ViewContent ao abrir #campanha/<id>, com content_name e content_ids");
await p.goto(URL + "#testar/presentes-por-orcamento"); await w(p, 2500);
await p.setInputFiles('[data-es-tx-foto="0"] input[type=file]', new globalThis.URL("../../public/assets/exemplo/12-colar.jpg", import.meta.url).pathname); await w(p, 1500);
ok(tr("Lead").length === 1, "Lead quando a pessoa coloca a própria foto");
await p.goto(URL + "#pedido/presentes-por-orcamento/natal-completo"); await w(p, 1500);
await p.fill("[name=email]", "pixel.cliente@teste.com"); await p.fill("[name=confirmacao]", "pixel.cliente@teste.com"); await p.fill("[name=cnpj]", "65805395000145");
await Promise.all([p.waitForURL(/localhost:8790\/pagar\//), p.locator(".pg-form button[type=submit]").click()]);
const ic = tr("InitiateCheckout");
ok(ic.length === 1 && ic[0].a[2].value === 139.9 && ic[0].a[2].currency === "BRL", `InitiateCheckout antes de ir ao pagamento, com value e BRL (${JSON.stringify(ic[0] && ic[0].a[2])})`);
await Promise.all([p.waitForURL(/#retorno/), p.locator("#pix").click()]);
await p.waitForFunction(() => document.body.dataset.retorno === "pago", null, { timeout: 15000 }); await w(p, 800);
ok(p.url().endsWith("#retorno"), "a volta do pagamento limpa o endereço (o pedido leva o e-mail codificado)");
let pc = tr("Purchase");
ok(pc.length === 1 && pc[0].a[2].value === 139.9 && pc[0].a[2].currency === "BRL" && /^PG-/.test(pc[0].a[3] && pc[0].a[3].eventID), `Purchase com value, BRL e eventID = número do pedido (${JSON.stringify(pc[0] && pc[0].a.slice(2))})`);
await p.reload(); await p.waitForFunction(() => document.body.dataset.retorno === "pago", null, { timeout: 15000 }); await w(p, 800);
ok(tr("Purchase").length === 1, "recarregar a página de volta não dispara outra compra");
ok(/Pagamento confirmado/.test(await p.locator("h1").innerText()), "recarregada, a página continua mostrando o pagamento confirmado");
const tudo = JSON.stringify(eventos);
ok(!/pixel\.cliente|@teste|pedido=|order_nsu|transaction_nsu/.test(tudo), "nenhum evento leva e-mail, pedido ou dados da transação (nem no endereço nem no referrer)");
ok(!erros.length, `sem erros de JavaScript${erros.length ? ": " + erros.join(" | ") : ""}`);
const ordem = pc[0].a[3].eventID;
const num = await fetch(URL + "api/numeros?dias=1", { headers: { "x-admin-token": "b" } }).then(r => r.json());
const ped = num.pedidos.find(x => x.ordem === ordem);
ok(ped && ped.utm_source === "instagram" && ped.utm_campaign === "natal-anuncio" && ped.utm_content === "reel-bolsa" && ped.cnpj === "65.805.395/0001-45" && ped.pago, `o pedido guarda utm e CNPJ e fica marcado como pago (${JSON.stringify(ped)})`);
await ctx.close();

/* 3. script da Meta bloqueado: o site e a compra seguem iguais */
eventos.length = 0;
({ ctx, p, erros } = await celular({ bloquear: true }));
await p.goto(URL + "#pedido/presentes-por-orcamento/natal-pronto"); await w(p, 1500);
await p.fill("[name=email]", "bloqueio@teste.com"); await p.fill("[name=confirmacao]", "bloqueio@teste.com");
await Promise.all([p.waitForURL(/localhost:8790\/pagar\//, { timeout: 8000 }), p.locator(".pg-form button[type=submit]").click()]).then(() => ok(true, "pixel bloqueado: a compra segue para o pagamento"), () => ok(false, "pixel bloqueado: a compra segue para o pagamento"));
ok(!erros.length, `pixel bloqueado: sem erros de JavaScript${erros.length ? ": " + erros.join(" | ") : ""}`);
await ctx.close();

await b.close();
console.log(fails ? `\n${fails} FALHA(S)` : "\nTUDO OK");
process.exit(fails ? 1 : 0);
