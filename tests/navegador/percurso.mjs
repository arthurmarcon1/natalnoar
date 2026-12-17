// Percurso de compra no celular (390 × 844), para lojista e prestadora de serviços:
//   galeria → folheador → Testar com minha foto → 1º produto/serviço com "Escolher minha foto" → foto →
//   enquadramento com o resultado na arte → "Ver planos desta campanha" junto da prévia → planos da coleção
//   (3 preços, entregas, Natal + Virada com 2 capas) → "Voltar ao meu teste" com a foto preservada.
// Depois confere, em todas as composições com 2 ou mais fotos, que cada botão troca a foto correspondente.
//   ACESSO_SECRET=<32+> ADMIN_TOKEN=b node tests/servidor.mjs 8767
//   URL=http://localhost:8767/ node percurso.mjs <saida>
import { chromium } from "playwright";
import { fileURLToPath } from "node:url";
const URL = process.env.URL, out = process.argv[2] || ".";
const FOTO = fileURLToPath(new globalThis.URL("../../public/assets/exemplo/12-colar.jpg", import.meta.url));
let fails = 0; const ok = (c, m) => { if (!c) fails++; console.log(`${c ? "OK  " : "FAIL"} ${m}`); };
const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
const p = await ctx.newPage(); const erros = []; p.on("pageerror", e => erros.push(e.message));
const w = ms => p.waitForTimeout(ms);
const naTela = sel => p.locator(sel).first().evaluate(el => { const r = el.getBoundingClientRect(); return r.height > 0 && r.top >= 0 && r.bottom <= innerHeight; });
const estado = () => p.evaluate(() => document.querySelector("#estudio").__estudio.estado());
/* o convite de compra do teste grátis (sobe ao sair do enquadramento): "Continuar editando" */
const fecharConvite = async () => { if (await p.locator(".cv-folha[open]").count()) { await p.getByRole("button", { name: "Continuar editando" }).click(); await w(300); } };

for (const [seg, camp, oque] of [["loja", "presentes-por-orcamento", "produto"], ["servico", "seu-toque-nas-festas", "serviço"]]) {
  console.log(`\n— ${seg === "loja" ? "Lojista" : "Prestadora de serviços"} —`);
  await p.goto("about:blank"); await p.goto(URL + "#negocio"); await w(1500);
  await p.locator(`#negocio [data-seg="${seg}"]`).click(); await w(900);
  await p.locator(`[data-gl-inicio] [data-folhear^="${camp}:"]`).click(); await w(1400);
  ok(await p.locator(".fl[open] .car-item canvas").count() === 4, "a capa abre o carrossel para folhear");
  await p.locator(".fl [data-fl-testar]").click(); await w(2600);
  ok((await p.evaluate(() => location.hash)).startsWith(`#testar/${camp}/`) || (await p.evaluate(() => location.hash)).startsWith(`#editar/${camp}/`), "Testar com minha foto abre o modelo escolhido no editor");
  const lay = await p.locator(".es-lay").innerText();
  ok(await naTela('[data-es-tx-foto="0"]') && /Escolher minha foto/.test(await p.locator('[data-es-tx-foto="0"] label.arquivo').innerText()) && await p.locator('[data-es-mini-foto="0"]').isVisible(), `abre no 1º ${oque} com a miniatura e “Escolher minha foto” (${lay})`);
  ok(new RegExp(`Foto do ${oque}`).test(await p.locator('[data-es-tx-foto="0"]').innerText()), `a foto é chamada de “Foto do ${oque}”`);
  ok(await p.locator("[data-es-planos]").isHidden(), "antes da foto: sem o atalho para os planos");
  await p.setInputFiles('[data-es-tx-foto="0"] input[type=file]', FOTO); await w(1300);
  ok((await p.locator('[data-es-aba][aria-selected="true"]').getAttribute("data-es-aba")) === "fotos" && await p.locator('[data-es-slot="0"] [data-es-aj="zoom"]').isVisible(), "escolhida a foto: vai direto ao enquadramento");
  ok(await p.locator(".es-previa").evaluate(el => { const r = el.getBoundingClientRect(); return r.top >= 0 && r.top < 80; }) && await naTela(".es-tela.on canvas"), "o resultado aparece na arte, presa no topo");
  ok((await estado()).telas.some(t => t.p.includes(1)), "a foto entrou na tela");
  ok(await naTela("[data-es-planos]") && (await p.locator("[data-es-planos]").innerText()).trim() === "Ver planos desta campanha", "“Ver planos desta campanha” à vista, junto da prévia");
  ok(await p.locator("[data-es-amostra]").isVisible() && /Amostra/.test(await p.locator("[data-es-amostra]").innerText()), "a marca “Amostra” explicada junto do download");
  await p.screenshot({ path: `${out}/${seg}-1-foto-na-arte.png` });
  await fecharConvite();
  await p.locator('[data-es-aba="textos"]').click(); await w(200);
  await w(1600); await fecharConvite();
  await p.locator("[data-es-campo]").first().fill("Texto editado no teste"); await p.locator("[data-es-campo]").first().blur(); await w(500);
  await p.evaluate(() => scrollTo(0, 0)); await w(300);
  ok(await naTela("[data-es-planos]"), "depois de editar o texto, o atalho continua junto da prévia");
  await p.locator("[data-es-planos]").click(); await w(1800);
  ok(await p.evaluate(() => location.hash) === `#campanha/${camp}` && await p.locator("#planos").evaluate(el => { const r = el.getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; }), "leva à comparação dos planos da coleção certa");
  const cmp = await p.locator("#planos [data-cmp]").innerText();
  ok(["R$ 89,90", "R$ 139,90", "R$ 189,90"].every(v => cmp.includes(v)) && (await p.locator("#planos [data-cmp]").getAttribute("data-cmp")) === camp, "os três preços do kit desta coleção");
  const q = await p.locator("#planos [data-col]").evaluateAll(xs => xs.slice(0, 9).map(x => x.textContent.trim()).join());
  ok(q === "5,8,11,5,8,11,5,5,8", "as entregas de cada kit (carrosséis, roteiros, Stories)");
  ok(await p.locator("#planos .cmp-virada img").evaluateAll(is => is.length === 2 && is.every(i => i.naturalWidth > 0)) && /R\$ 189,90/.test(await p.locator("#planos .cmp-virada").innerText()) && /versão expressa \+ 5 dias de Ano-Novo|5 dias de Ano-Novo prontos/.test(await p.locator("#planos .cmp-virada").innerText()), "Natal + Virada (R$ 189,90): duas capas reais e a chamada da fase com 5 dias de Ano-Novo");
  await p.screenshot({ path: `${out}/${seg}-2-planos.png` });
  ok(await p.locator("#planos .pl-teste").isVisible(), "nos planos: “Voltar ao meu teste”");
  await p.locator("#planos .pl-teste").click(); await w(2400);
  const st1 = await estado();
  ok(st1.telas.some(t => t.p.includes(1)) && Object.values(st1.proj.carr).some(c => (c.telas || []).some(t => t && t.c && Object.values(t.c).includes("Texto editado no teste"))), "de volta ao teste: a foto e o texto continuam");
  ok(await p.locator("[data-es-planos]").isVisible(), "de volta ao teste: o atalho para os planos continua junto da prévia");
}

/* slides com 2 ou mais fotos: cada botão troca a foto correspondente */
console.log("\n— Composições com várias fotos —");
await p.goto("about:blank"); await p.goto(URL); await w(800);
const lista = await p.evaluate(async () => {
  const { CATALOGO } = await import("./catalogo/index.js"); const { LAYOUTS } = await import("./js/estudio.js");
  const r = [], vistos = new Set();
  for (const [c, cat] of Object.entries(CATALOGO)) for (const x of cat.carrosseis) x.telas.forEach((t, i) => { const n = (LAYOUTS[t.l] || {}).fotos; if (n > 1 && !vistos.has(t.l)) { vistos.add(t.l); r.push([c, x.id, i, t.l, n]); } });
  return r; });
for (const [c, x, i, l, n] of lista) {
  await p.goto("about:blank"); await p.goto(URL + `#editar/${c}/${x}`); await w(1400);
  await p.click(`[data-es-ir="${i}"]`);
  let certo = true;
  for (let k = 0; k < n; k++) {
    await fecharConvite(); await p.click('[data-es-aba="textos"]'); await w(150);
    const antes = (await estado()).telas[i].p;
    await p.setInputFiles(`[data-es-tx-foto="${k}"] input[type=file]`, FOTO); await w(600);
    const depois = (await estado()).telas[i].p, slot = await p.evaluate(() => document.querySelector("[data-es-slot].foco")?.dataset.esSlot);
    certo = certo && depois[k] === 1 && depois.every((v, j) => j === k || v === antes[j]) && slot === String(k);
  }
  ok(certo, `${l} (${c} / ${x}, tela ${i + 1}): os ${n} botões trocam cada um a sua foto e abrem o enquadramento dela`);
}

ok(!erros.length, `sem erros de JavaScript${erros.length ? ": " + erros.join(" | ") : ""}`);
await b.close();
console.log(fails ? `\n${fails} FALHA(S)` : "\nTUDO OK");
process.exit(fails ? 1 : 0);
