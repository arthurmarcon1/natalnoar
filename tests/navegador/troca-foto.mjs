// Troca de foto pela aba Textos, no celular (390 × 844), numa tela com dois produtos (int-dois).
//   ACESSO_SECRET=<32+> ADMIN_TOKEN=b node tests/servidor.mjs 8767
//   URL=http://localhost:8767/ node troca-foto.mjs <saida>
// Percurso: muda o preço do 2º produto → "Trocar foto" no 2º → vai à aba Fotos já na foto dele, com a prévia e
// os controles à vista → ajusta o enquadramento → volta a Textos. Confere a miniatura, o preço e o 1º produto.
import { chromium } from "playwright";
const URL = process.env.URL, out = process.argv[2] || ".";
let fails = 0; const ok = (c, m) => { if (!c) fails++; console.log(`${c ? "OK  " : "FAIL"} ${m}`); };
const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
const p = await ctx.newPage(); const erros = []; p.on("pageerror", e => erros.push(e.message));
const w = ms => p.waitForTimeout(ms);
const naTela = async sel => p.locator(sel).first().evaluate(el => { const r = el.getBoundingClientRect(); return r.height > 0 && r.top >= 0 && r.bottom <= innerHeight; });
const mini = k => p.locator(`[data-es-mini-foto="${k}"]`).evaluate(c => c.toDataURL());
const estado = () => p.evaluate(() => document.querySelector(".es").parentElement.__estudio.estado());
const abaAtual = () => p.locator('[data-es-aba][aria-selected="true"]').getAttribute("data-es-aba");

/* 0. "Testar com minha foto": abre no 1º produto, com a miniatura e "Escolher minha foto" à vista, abaixo da arte */
for (const camp of ["presentes-por-orcamento", "seu-toque-nas-festas"]) {
  await p.goto(URL + "#testar/" + camp);
  await p.waitForFunction(() => document.querySelector(".es")?.parentElement.dataset.pronto === "1"); await w(900);
  const tela = await p.evaluate(() => { const e = document.querySelector(".es").parentElement.__estudio.estado(), i = [...document.querySelectorAll("[data-es-tela]")].findIndex(b => b.classList.contains("on")); return { i, campos: Object.keys(e.telas[i].c) }; });
  ok(tela.i > 0 && tela.campos.some(k => /^(nome|preco)1?$/.test(k)), `${camp}: abre na tela ${tela.i + 1}, a do 1º produto`);
  ok(await naTela('[data-es-tx-foto="0"] canvas') && (await p.locator('[data-es-tx-foto="0"] label.arquivo').innerText()) === "Escolher minha foto" && await naTela('[data-es-tx-foto="0"] label.arquivo'), `${camp}: miniatura e "Escolher minha foto" à vista sem rolar`);
  ok(await naTela(".es-tela.on canvas") && await p.evaluate(() => document.querySelector(".es-previa").getBoundingClientRect().bottom <= document.querySelector('[data-es-tx-foto="0"]').getBoundingClientRect().top + 1), `${camp}: a arte fica acima da foto, sem cobrir`);
  await p.screenshot({ path: `${out}/foto-0-testar-${camp}.png` });
}
await p.evaluate(() => { sessionStorage.clear(); });

await p.goto(URL + "#editar/presentes-por-orcamento/ate-100");
await p.waitForSelector('.es[data-modo="teste"]'); await p.waitForFunction(() => document.querySelector(".es").parentElement.dataset.pronto === "1"); await w(500);
await p.locator('[data-es-ir="1"]').click(); await w(300);   // tela 2: "Presentes 1 e 2", dois produtos

/* a aba Textos mostra a foto de cada produto logo depois do nome e do preço dele */
const ordem = await p.locator('[data-es-painel="textos"]').evaluate(el => [...el.querySelectorAll("[data-es-campo], [data-es-tx-foto]")].map(x => x.dataset.esCampo || `foto${+x.dataset.esTxFoto + 1}`));
ok(JSON.stringify(ordem) === JSON.stringify(["titulo", "nome1", "preco1", "foto1", "nome2", "preco2", "foto2"]), `foto de cada produto depois do nome e do preço (${ordem.join(", ")})`);
ok(await p.locator('[data-es-tx-foto="1"] label.arquivo').innerText() === "Escolher minha foto" && await p.locator('[data-es-enquadrar="1"]').count() === 1, '"Escolher minha foto" e "Ajustar enquadramento" em cada produto');
const nome1 = await p.locator('[data-es-campo="nome1"]').inputValue(), preco1 = await p.locator('[data-es-campo="preco1"]').inputValue();
const mini1Antes = await mini(0), mini2Antes = await mini(1);

/* 1. muda o preço do 2º produto */
await p.locator('[data-es-campo="preco2"]').fill("R$ 64"); await w(300);
await p.screenshot({ path: `${out}/foto-1-textos.png` });

/* 2. cancelar o seletor: continua em Textos, com o preço */
const [ch] = await Promise.all([p.waitForEvent("filechooser"), p.locator('[data-es-tx-foto="1"] label.arquivo').click()]);
ok(!ch.isMultiple() && (await ch.element().getAttribute("accept")) === "image/*" && !(await ch.element().getAttribute("capture")), "abre o seletor do aparelho (galeria ou arquivos, sem forçar a câmera)");
await w(300);
ok(await abaAtual() === "textos" && await p.locator('[data-es-campo="preco2"]').inputValue() === "R$ 64", "cancelou: continua em Textos com o preço novo");

/* 3. escolhe uma foto deitada (horizontal) para o 2º produto */
const deitada = await p.evaluate(() => { const c = document.createElement("canvas"); c.width = 1600; c.height = 900; const x = c.getContext("2d");
  const g = x.createLinearGradient(0, 0, 1600, 0); g.addColorStop(0, "#1d3557"); g.addColorStop(1, "#e63946"); x.fillStyle = g; x.fillRect(0, 0, 1600, 900);
  x.fillStyle = "#fff"; x.beginPath(); x.arc(800, 450, 260, 0, 7); x.fill(); return c.toDataURL("image/jpeg", .9).split(",")[1]; });
await p.locator('[data-es-tx-foto="1"] input[type=file]').setInputFiles({ name: "produto-deitado.jpg", mimeType: "image/jpeg", buffer: Buffer.from(deitada, "base64") });
await w(1400);
ok(await abaAtual() === "fotos", "depois de escolher: vai direto à aba Fotos");
ok(await p.locator('[data-es-slot="1"]').count() === 1 && await naTela('[data-es-slot="1"] [data-es-aj="zoom"]') && await naTela('[data-es-slot="1"] [data-es-aj="fy"]'), "já na foto do 2º produto, com zoom e posição à vista");
// no celular a arte fica presa no topo (a prévia pequena some): a tela em edição e o zoom à vista juntos, sem a arte cobrir o controle
ok(await naTela(".es-tela.on canvas") && await p.evaluate(() => { const a = document.querySelector(".es-previa").getBoundingClientRect(), z = document.querySelector('[data-es-slot="1"] [data-es-aj="zoom"]').getBoundingClientRect(); return z.top >= a.bottom - 1; }), "a arte da tela aparece junto dos controles, sem cobrir o zoom");
ok(await p.locator(".cv-folha[open]").count() === 0, "o convite de compra não cobre o enquadramento");
let st = await estado();
ok(st.telas[1].p[1] === 1 && st.telas[1].p[0] === 0, "a foto nova entrou só no 2º produto");
await p.screenshot({ path: `${out}/foto-2-enquadrar.png` });

/* 4. ajusta o enquadramento */
const previaAntes = await p.locator(".es-tela.on canvas").evaluate(c => c.toDataURL());
for (const [aj, v] of [["zoom", "1.6"], ["fx", "0.25"]]) await p.locator(`[data-es-slot="1"] [data-es-aj="${aj}"]`).evaluate((el, v) => { el.value = v; el.dispatchEvent(new Event("input", { bubbles: true })); }, v);
await w(400);
ok(await p.locator(".es-tela.on canvas").evaluate(c => c.toDataURL()) !== previaAntes, "a arte acompanha o zoom e a posição");
st = await estado();
ok(st.telas[1].aj[1].zoom === 1.6 && st.telas[1].aj[1].fx === 0.25, "zoom e posição guardados");

/* 5. volta para Textos */
await p.locator('[data-es-aba="textos"]').click(); await w(1900);
const convite = await p.locator(".cv-folha[open]").count();
if (convite) { await p.getByRole("button", { name: "Continuar editando" }).click(); await w(300); }
ok(convite === 1, "o convite do teste grátis aparece só ao sair do enquadramento");
ok(await p.locator('[data-es-campo="preco2"]').inputValue() === "R$ 64", "o preço do 2º produto foi preservado");
ok(await p.locator('[data-es-campo="nome1"]').inputValue() === nome1 && await p.locator('[data-es-campo="preco1"]').inputValue() === preco1, "o 1º produto continua igual");
ok(await mini(1) !== mini2Antes, "a miniatura do 2º produto mostra a foto nova");
ok(await mini(0) === mini1Antes, "a miniatura do 1º produto não mudou");
ok((await p.locator('[data-es-tx-foto="1"] .hint').innerText()) === "sua foto", 'o 2º produto aparece como "sua foto"');
await p.locator('[data-es-tx-foto="1"]').scrollIntoViewIfNeeded();
await p.screenshot({ path: `${out}/foto-3-volta.png` });

/* 5b. teclado aberto (390 × 460, como num celular com o teclado na tela): o preço do 2º produto à vista,
   a arte encolhe e continua visível, a barra de download some e os controles do produto podem ser tocados */
const livre = sel => p.evaluate(sel => { const el = document.querySelector(sel), r = el.getBoundingClientRect(); if (r.top < 0 || r.bottom > innerHeight) return false;
  const x = r.left + Math.min(r.width / 2, 40), y = r.top + r.height / 2, hit = document.elementFromPoint(x, y); return !!hit && (hit === el || el.contains(hit) || hit.contains(el)); }, sel);
await p.locator('[data-es-campo="preco2"]').focus(); await p.setViewportSize({ width: 390, height: 460 }); await w(700);
const arteAntes = await p.locator(".es-tela.on canvas").evaluate(c => c.toDataURL());
await p.keyboard.press("End"); await p.keyboard.type("0"); await w(500);
ok(await p.locator('[data-es-campo="preco2"]').inputValue() === "R$ 640", "digitando o preço com o teclado aberto");
ok(await livre('[data-es-campo="preco2"]'), "teclado aberto: o campo do preço fica visível e livre (nem a arte nem a barra cobrem)");
ok(await p.evaluate(() => { const a = document.querySelector(".es-tela.on canvas").getBoundingClientRect(); return a.height >= 80 && a.top >= 0 && a.bottom <= innerHeight; }), "teclado aberto: a arte encolhe mas continua à vista");
ok(await p.locator(".es-tela.on canvas").evaluate(c => c.toDataURL()) !== arteAntes, "teclado aberto: a arte mostra o preço novo");
ok(await p.locator(".ed-baixar").evaluate(el => getComputedStyle(el).display === "none"), "teclado aberto: a barra de download sai do caminho");
await p.screenshot({ path: `${out}/foto-teclado.png` });
await p.locator('[data-es-campo="nome2"]').focus(); await w(500);
ok(await livre('[data-es-campo="nome2"]'), "teclado aberto: o campo seguinte também fica visível ao tocar nele");
await p.locator('[data-es-tx-foto="1"]').evaluate(el => el.scrollIntoView({ block: "end" })); await w(200);
ok(await livre('[data-es-tx-foto="1"] label.arquivo') && await livre('[data-es-enquadrar="1"]'), "teclado aberto: dá para tocar em Trocar foto e Ajustar enquadramento do 2º produto");
await p.setViewportSize({ width: 390, height: 844 }); await p.locator("h1").click(); await w(500);
ok(await p.locator(".ed-baixar").evaluate(el => getComputedStyle(el).display !== "none") && await naTela(".ed-baixar [data-es-png], .ed-baixar [data-es-share]"), "teclado fechado: a barra de download volta");
await p.locator('[data-es-campo="preco2"]').fill("R$ 64"); await w(300);

/* 6. "Ajustar enquadramento" do 1º produto: mesma aba, sem pedir arquivo */
let pediu = false; p.once("filechooser", () => { pediu = true; });
await p.locator('[data-es-enquadrar="0"]').click(); await w(700);
ok(await abaAtual() === "fotos" && !pediu && await naTela('[data-es-slot="0"] [data-es-aj="zoom"]'), '"Ajustar enquadramento": aba Fotos na foto atual, sem pedir outro arquivo');

/* 7. reabrir: tudo salvo no aparelho */
await p.reload(); await p.waitForFunction(() => document.querySelector(".es")?.parentElement.dataset.pronto === "1"); await w(600);
await p.locator('[data-es-ir="1"]').click(); await w(300);
st = await estado();
ok(await p.locator('[data-es-campo="preco2"]').inputValue() === "R$ 64" && st.telas[1].p[1] === 1 && st.telas[1].aj[1].zoom === 1.6, "reabrindo: preço, foto e enquadramento salvos");
ok(await p.evaluate(() => document.documentElement.scrollWidth) <= 390, "sem rolagem lateral em 390 px");
ok(!erros.length, `sem erros de JS ${erros.join(" | ")}`);
await b.close();
console.log(fails ? `${fails} FALHA(S)` : "TUDO OK"); process.exit(fails ? 1 : 0);
