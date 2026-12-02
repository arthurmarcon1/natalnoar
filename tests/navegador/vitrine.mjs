// Página inicial (celular e computador) e página da campanha. Uso:
//   URL=http://localhost:8767/ node vitrine.mjs <pasta-de-saída>
import { chromium } from "playwright";
const URL = process.env.URL, out = process.argv[2] || ".";
let fails = 0;
const ok = (c, m) => { if (!c) fails++; console.log(`${c ? "OK  " : "FAIL"} ${m}`); };
const browser = await chromium.launch();
const novo = async (opts = {}) => {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 664 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2, ...opts });
  const page = await ctx.newPage(); page.errs = [];
  page.on("pageerror", e => page.errs.push(e.message));
  page.on("console", m => m.type() === "error" && !/401|503|Failed to load resource/.test(m.text()) && page.errs.push(m.text()));
  return { ctx, page };
};
const w = (p, ms) => p.waitForTimeout(ms);
const semRolagem = p => p.evaluate(() => document.documentElement.scrollWidth <= innerWidth);
const arrastar = async (ctx, page, sel, de, ate) => {
  const b = await page.locator(sel).boundingBox(), y = Math.round(b.y + b.height / 2), cdp = await ctx.newCDPSession(page);
  await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: de, y }] });
  for (let x = de; de > ate ? x >= ate : x <= ate; x += de > ate ? -20 : 20) { await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x, y }] }); await w(page, 16); }
  await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
};

/* ===== página inicial: chamada com a volta à mão, leque de capas, nome na capa, vídeo, galeria ===== */
let ctx, page;
const prontoHome = p => p.waitForFunction(() => document.querySelector(".ab")?.dataset.pronto === "1", null, { timeout: 15000 });
const pixel = (p, i) => p.evaluate(i => { const c = document.querySelectorAll(".ab-capa canvas")[i]; const d = c.getContext("2d").getImageData(0, 0, 1080, 400).data; let h = 0; for (let k = 0; k < d.length; k += 97) h = (h * 31 + d[k]) >>> 0; return h; }, i);
const frente = p => p.evaluate(() => document.querySelector(".ab").dataset.carrossel);
for (const [nome, opts] of [["celular", { viewport: { width: 390, height: 844 } }], ["computador", { viewport: { width: 1366, height: 820 }, isMobile: false, hasTouch: false, deviceScaleFactor: 1 }]]) {
  ({ ctx, page } = await novo(opts));
  await page.goto(URL, { waitUntil: "domcontentloaded" });
  // os botões funcionam enquanto a volta ainda está sendo desenhada
  await page.waitForSelector('.seg [data-seg="servico"]');
  await prontoHome(page);
  const durante = await page.evaluate(() => document.querySelector(".ab-vp").dataset.volta !== "1");
  await page.locator('.seg [data-seg="servico"]').click(); await page.locator('.seg [data-seg="loja"]').click();
  ok(durante && await page.locator('.seg [data-seg="loja"]').getAttribute("aria-checked") === "true", `${nome}: os botões respondem durante a animação da volta`);
  await page.waitForFunction(() => document.querySelector(".ab-vp").dataset.volta === "1", null, { timeout: 5000 }); await w(page, 600);
  const h1 = await page.evaluate(() => ({ txt: document.querySelector("h1").innerText.replace(/\s+/g, " ").trim(), pre: parseFloat(getComputedStyle(document.querySelector(".ab-pre")).fontSize), big: parseFloat(getComputedStyle(document.querySelector(".ab-big")).fontSize), fam: getComputedStyle(document.querySelector(".ab-h1")).fontFamily, btn: getComputedStyle(document.querySelector(".seg button")).fontFamily, vp: document.querySelector(".ab-vp em").getClientRects().length }));
  ok(h1.txt === "Fim de ano corrido? Seu conteúdo vem pronto." && h1.big > h1.pre * 1.8 && h1.vp === 1, `${nome}: "Fim de ano corrido?" menor e "Seu conteúdo vem pronto." grande, com "vem pronto." numa linha só`);
  ok(/Jost/.test(h1.fam) && /Jost/.test(h1.btn), `${nome}: chamada e botões na fonte da POSTAGI (Jost)`);
  await page.waitForFunction(() => document.querySelector(".ab-vp")?.dataset.volta === "1", null, { timeout: 6000 }).catch(() => {}); await w(page, 900);
  const barra = await page.evaluate(() => { const vp = document.querySelector(".ab-vp"), em = vp.querySelector("em"), b = getComputedStyle(vp, "::after"), r = em.getBoundingClientRect();
    return { cor: b.backgroundColor, t: b.transform, emCor: getComputedStyle(em).color, it: getComputedStyle(em).fontStyle, dentro: r.left >= 0 && r.right <= document.documentElement.clientWidth }; });
  ok(barra.cor === "rgb(255, 89, 63)" && (barra.t === "none" || barra.t === "matrix(1, 0, 0, 1, 0, 0)") && barra.it === "italic" && barra.emCor === "rgb(240, 74, 47)" && barra.dentro, `${nome}: "vem pronto." em itálico coral, com a barra coral do logo desenhada embaixo, dentro da tela`);
  const fundo = await page.evaluate(() => [getComputedStyle(document.body).backgroundColor, getComputedStyle(document.querySelector(".ab")).backgroundImage]);
  ok(fundo[0] === "rgb(251, 247, 236)" && fundo[1] === "none", `${nome}: fundo creme da POSTAGI, sem blocos escuros`);
  const marca = await page.evaluate(() => ({ logo: document.querySelector(".topo .marca img")?.getAttribute("alt"), h: document.querySelector(".topo .marca img")?.getBoundingClientRect().height,
    col: document.querySelector(".ab-colecao")?.innerText.replace(/\s+/g, " ").trim(), menu: [...document.querySelectorAll(".menu a")].map(a => a.getAttribute("href")).join(" "),
    acao: getComputedStyle(document.querySelector(".ab-ver")).backgroundColor, rodape: !!document.querySelector(".rodape img[alt=POSTAGI]") && /Natal no Ar/.test(document.querySelector(".rodape").innerText) }));
  ok(marca.logo === "POSTAGI" && marca.h >= 16 && marca.rodape, `${nome}: logo POSTAGI no cabeçalho e no rodapé, com Natal no Ar como coleção atual`);
  ok(/Coleção 01/i.test(marca.col) && /Natal no Ar/i.test(marca.col) && marca.menu === "#colecoes #galeria #gestao", `${nome}: abertura marcada como "Coleção 01 · Natal no Ar"; menu Coleções, Modelos, Gestão`);
  ok(marca.acao === "rgb(255, 89, 63)", `${nome}: botão principal coral da POSTAGI`);
  const segs = await page.locator(".seg [data-seg]").allInnerTexts();
  ok(segs.join("|") === "Tenho uma loja|Presto serviços" && await page.locator(".ab-deck .seg").count() === 1, `${nome}: "Tenho uma loja" e "Presto serviços" junto da prévia`);
  const oferta = await page.locator("[data-oferta]").innerText();
  ok(/Presentes por orçamento/.test(oferta) && /a partir de R\$ 89,90/.test(oferta) && /Ver campanha/.test(oferta), `${nome}: nome da campanha, preço inicial e "Ver campanha" junto da prévia`);
  ok(await page.locator(".ab-capa canvas").count() === 3 && await frente(page) === "ate-100", `${nome}: loja abre com 3 capas reais e "5 presentes até R$ 100" na frente`);
  await page.waitForFunction(() => [...document.querySelectorAll(".ab-capa")].every(c => !c.getAnimations().some(a => a.playState === "running")), null, { timeout: 5000 }); await w(page, 500);
  const capa = await page.locator('.ab-capa[data-pos="0"]').boundingBox();
  ok(capa.width >= 250 && capa.x >= 0 && capa.x + capa.width <= opts.viewport.width && capa.y + capa.height <= opts.viewport.height + (nome === "celular" ? 160 : 0), `${nome}: a primeira capa inteira e legível (${Math.round(capa.width)} px de largura)`);
  if (nome === "celular") await page.screenshot({ path: `${out}/home-celular-loja.png` });
  // folhear
  if (nome === "celular") await arrastar(ctx, page, "#ab-pilha", 300, 80); else await page.locator('[data-ab-ir="1"]').click();
  await w(page, 600);
  const f2 = await frente(page);
  ok(f2 === "cara-dela", `${nome}: ${nome === "celular" ? "deslizar o dedo" : "a seta"} folheia para a próxima capa (${f2})`);
  if (nome === "celular") await arrastar(ctx, page, "#ab-pilha", 80, 300); else await page.locator('[data-ab-ir="-1"]').click();
  await w(page, 600);
  ok(await frente(page) === "ate-100", `${nome}: ${nome === "celular" ? "deslizar de volta" : "a seta"} volta para a primeira capa`);
  // nome na assinatura: entra quando a pessoa para de digitar, e o traço coral circula uma vez
  const antes = await pixel(page, 0), circ0 = await page.evaluate(() => +document.querySelector(".ab").dataset.circulo || 0);
  await page.locator("[data-nome-marca]").pressSequentially("Ateliê da Bia", { delay: 40 }); await w(page, 150);
  ok(await page.evaluate(() => document.querySelector(".ab").dataset.marca) !== "Ateliê da Bia", `${nome}: enquanto digita, a arte espera`);
  await w(page, 900);
  const circ = await page.evaluate(() => { const sv = document.querySelector('.ab-capa[data-pos="0"] .ab-circ'), r = sv.querySelector("path").getBBox(); return { n: +document.querySelector(".ab").dataset.circulo || 0, on: sv.classList.contains("on"), cor: getComputedStyle(sv.querySelector("path")).stroke, w: r.width }; });
  ok(await page.evaluate(() => document.querySelector(".ab").dataset.marca) === "Ateliê da Bia" && await pixel(page, 0) !== antes, `${nome}: ao terminar de digitar, o nome aparece na assinatura da capa`);
  ok(circ.n === circ0 + 1 && circ.on && circ.cor === "rgb(255, 89, 63)" && circ.w > 100, `${nome}: um traço coral circula o nome uma vez`);
  if (nome === "celular") await page.locator(".ab-deck").screenshot({ path: `${out}/home-celular-nome.png` });
  await w(page, 2600);
  ok(!(await page.locator('.ab-capa[data-pos="0"] .ab-circ').evaluate(e => e.classList.contains("on"))), `${nome}: o traço some depois`);
  await page.locator("[data-nome-marca]").fill("Studio Mariana Albuquerque Beauty & Co"); await page.locator("[data-nome-marca]").press("Enter"); await w(page, 300);
  ok(await semRolagem(page) && (await page.evaluate(() => document.querySelector(".ab").dataset.marca)).startsWith("Studio Mariana"), `${nome}: Enter confirma na hora; nome comprido não quebra a página`);
  // serviços
  await page.locator('.seg [data-seg="servico"]').click(); await w(page, 1200);
  ok(await frente(page) === "tres-estilos" && await page.evaluate(() => document.querySelector(".ab").dataset.marca).then(m => m.startsWith("Studio Mariana")), `${nome}: "Presto serviços" troca para "3 estilos para as festas", mantendo o nome`);
  ok(await page.locator("[data-escolher]").getAttribute("href") === "#campanha/seu-toque-nas-festas" && /Seu toque nas festas/.test(await page.locator("[data-oferta]").innerText()), `${nome}: "Ver campanha" leva a Seu toque nas festas`);
  // vídeo: parado na capa, o botão toca do início com controles
  const vid = await page.evaluate(() => { const v = document.querySelector("#como-editar video"); return { auto: v.autoplay || v.loop, poster: v.getAttribute("poster"), btn: document.querySelector("#como-editar [data-play]").innerText.trim(), mp4: !!v.querySelector("source[src$='como-editar.mp4']"), webm: !!v.querySelector("source[src$='como-editar.webm']") }; });
  ok(!vid.auto && /como-editar-troca\.jpg$/.test(vid.poster) && vid.btn === "Ver como trocar minha foto · 42 s" && vid.mp4 && vid.webm, `${nome}: vídeo parado na capa do editor, com "Ver como trocar minha foto · 42 s"`);
  ok(await page.locator("[data-testar]").getAttribute("href") === "#editar/seu-toque-nas-festas/tres-estilos" && (await page.locator("[data-testar]").innerText()).trim() === "Testar com minha foto", `${nome}: "Testar com minha foto" ao lado, para a campanha escolhida`);
  ok(await page.locator(".dm-passos li").count() === 3 && await page.locator(".pg-como, #dia1").count() === 0, `${nome}: os 3 passos estão junto do vídeo; o primeiro dia saiu da página inicial`);
  await page.locator("#como-editar [data-play]").scrollIntoViewIfNeeded(); await w(page, 300);
  await page.locator("#como-editar [data-play]").click(); await w(page, 1800);
  const tocando = await page.locator("#como-editar video").evaluate(v => ({ ok: !v.paused && v.currentTime > 0 && v.currentTime < 4, c: v.controls, m: v.muted, d: Math.round(v.duration), w: v.videoWidth }));
  ok(tocando.ok && tocando.c && !tocando.m && tocando.d === 42 && tocando.w === 1080 && !(await page.locator("[data-play]").isVisible()), `${nome}: o botão toca do início, com som e os controles (pausa, avanço e volume)`);
  if (nome === "celular") await page.locator("#como-editar").screenshot({ path: `${out}/home-celular-video.png` });
  await page.locator("#como-editar video").evaluate(v => v.pause());
  await page.evaluate(() => scrollTo(0, 0)); await page.screenshot({ path: `${out}/home-${nome}-servico.png` });
  // ver campanha (campo vazio)
  await page.locator("[data-nome-marca]").fill(""); await page.locator("[data-nome-marca]").press("Enter"); await w(page, 200);
  await page.locator("[data-escolher]").click(); await w(page, 900);
  ok(page.url().endsWith("#campanha/seu-toque-nas-festas"), `${nome}: com o campo vazio, "Ver campanha" abre a campanha de serviços`);
  await page.goto(URL + "#inicio"); await prontoHome(page); await w(page, 1200);
  // testar com minha foto
  await page.locator("[data-testar]").click();
  await page.waitForFunction(() => document.querySelector("#estudio")?.dataset.pronto === "1", null, { timeout: 15000 });
  ok(/#editar\/seu-toque-nas-festas\/tres-estilos$/.test(page.url()), `${nome}: "Testar com minha foto" abre o editor da campanha selecionada`);
  await page.goto(URL + "#inicio"); await prontoHome(page); await w(page, 1500);
  const gal = await page.evaluate(() => { const cs = [...document.querySelectorAll(".gh-capa")], f = document.querySelector(".gal-faixa"), r1 = cs[1].getBoundingClientRect();
    return { n: cs.length, venda: cs.slice(0, 2).every(c => c.classList.contains("venda")) && cs.filter(c => c.classList.contains("venda")).length === 2, w: cs[0].getBoundingClientRect().width, parcial: r1.left < innerWidth && r1.right > innerWidth, fundo: getComputedStyle(document.querySelector(".galeria-home")).backgroundColor }; });
  ok(gal.n === 10 && gal.venda && gal.fundo === "rgb(244, 237, 224)", `${nome}: galeria com as 10 campanhas, as 2 à venda primeiro`);
  if (nome === "celular") ok(gal.w >= 260 && gal.parcial, `${nome}: capas grandes (${Math.round(gal.w)} px) e a próxima aparece pela metade`);
  const cols = await page.evaluate(() => ({ itens: document.querySelectorAll("#colecoes .col-item").length, atual: document.querySelector("#colecoes .col-item.atual")?.getAttribute("href"), gestao: getComputedStyle(document.querySelector("#gestao")).backgroundColor, link: !!document.querySelector("#gestao a#btn-gestao"), ordem: [...document.querySelectorAll("main > section, main > .natal > section")].map(s => s.id || s.className.split(" ")[0]) }));
  ok(cols.itens === 2 && cols.atual === "#campanhas", `${nome}: "Coleções POSTAGI" compacta, com Natal no Ar e a próxima temporada`);
  ok(cols.gestao === "rgba(0, 0, 0, 0)" && cols.link && cols.ordem[cols.ordem.length - 1] === "gestao", `${nome}: fecha com um convite discreto para a gestão mensal (${cols.ordem.join(" → ")})`);
  await page.goto(URL + "#colecoes"); await w(page, 1200);
  ok(await page.evaluate(() => { const r = document.getElementById("colecoes").getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; }), `${nome}: menu "Coleções" leva à seção de coleções`);
  await page.goto(URL + "#inicio"); await prontoHome(page); await w(page, 800);
  ok(await semRolagem(page), `${nome}: página inicial sem rolagem lateral`);
  ok(page.errs.length === 0, `${nome}: sem erros de JS ${page.errs.join(" | ")}`);
  await page.evaluate(() => { try { sessionStorage.clear(); localStorage.removeItem("nna-publico"); } catch {} });
  await ctx.close();
}
/* movimento reduzido: a volta já aparece pronta e as capas trocam sem animação */
({ ctx, page } = await novo({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" }));
await page.goto(URL); await prontoHome(page);
await page.waitForFunction(() => document.querySelector(".ab-vp").dataset.volta === "1", null, { timeout: 3000 }).catch(() => {});
ok(await page.evaluate(() => document.querySelector(".ab-vp").dataset.volta === "1" && parseFloat(getComputedStyle(document.querySelector(".ab-traco")).strokeDashoffset) < 1), "movimento reduzido: a volta aparece pronta");
await page.locator('.seg [data-seg="servico"]').click(); await w(page, 150);
ok(await page.evaluate(() => document.getAnimations().filter(a => a.playState === "running").length) === 0, "movimento reduzido: troca de segmento sem animação");
await page.locator("[data-nome-marca]").fill("Bia Make"); await page.locator("[data-nome-marca]").press("Enter"); await w(page, 100);
ok(await page.evaluate(() => document.querySelector('.ab-capa[data-pos="0"] .ab-circ').classList.contains("on") && document.getAnimations().filter(a => a.playState === "running").length === 0), "movimento reduzido: o traço do nome aparece pronto, sem animação");
await ctx.close();

/* ===== campanha: miniaturas, carrossel e Stories ===== */
({ ctx, page } = await novo({ viewport: { width: 390, height: 844 } }));
await page.goto(URL + "#campanha/presentes-por-orcamento", { waitUntil: "networkidle" }); await w(page, 1800);
const d1 = await page.evaluate(() => { const c = document.querySelector("#dia1 [data-dia1-arte]"); if (!c) return null; const d = c.getContext("2d").getImageData(0, 0, 1080, 1350).data; let n = 0; for (let k = 3; k < d.length; k += 4000) n += d[k] > 0; return { txt: document.getElementById("dia1").innerText, pintado: n > 100 }; });
ok(d1 && /Seu primeiro dia de campanha/i.test(d1.txt) && /5 presentes até R\$ 100/.test(d1.txt) && /Separe cinco produtos/.test(d1.txt) && d1.pintado, "a página da campanha mostra o primeiro dia (capa desenhada e instrução do calendário)");
const cont = () => page.locator(".car-cont").innerText();
await page.locator('[data-pm="2"]').click(); await w(page, 900);
ok(await cont() === "4 / 4" && await page.locator('[data-pm="2"]').getAttribute("aria-checked") === "true", "tocar em Brincos leva a prévia à tela dos brincos (imagem, nome e preço juntos)");
await page.locator('[data-pm="0"]').click(); await w(page, 900);
ok(await cont() === "2 / 4", "tocar em Clutch volta para a tela da clutch");
await arrastar(ctx, page, ".carrossel", 320, 60); await w(page, 900);
ok(await cont() === "3 / 4" && await page.locator('[data-pm="1"]').getAttribute("aria-checked") === "true", "deslizar o carrossel com o dedo acompanha e sincroniza a miniatura");
await page.locator('[data-aba-prev="stories"]').click(); await w(page, 400);
const st = await page.evaluate(() => ({ car: document.getElementById("carrossel").hidden, foto: document.querySelector('.st-f[data-f="1"] img').getAttribute("src"), enq: document.querySelectorAll(".opc").length }));
ok(st.car && /03-lenco/.test(st.foto) && st.enq === 3, "Stories mostra a mesma foto (lenço) e uma enquete");
await page.locator('.opc[data-voto="1"]').click(); await w(page, 1600);
ok((await page.locator(".st-nome").innerText()).startsWith("Lenço de seda"), "a visitante responde a enquete e vê o produto escolhido");
await page.locator('[data-aba-prev="reel"]').click(); await w(page, 400);
ok(await page.locator('.fmt[data-painel="reel"]').isVisible(), "aba Reel mostra as cenas");
await page.locator('[data-aba-prev="carrossel"]').click(); await w(page, 300);
ok(await page.locator("#carrossel").isVisible(), "volta ao carrossel");
// planos: capas extras de cada nível
await page.locator("#planos").scrollIntoViewIfNeeded(); await w(page, 2500);
const niveis = await page.locator(".plano").evaluateAll(cs => cs.map(c => ({ n: c.querySelectorAll(".pl-capas img").length, novas: c.querySelectorAll(".pl-capas img.nova").length, rot: (c.querySelector(".pl-rot") || {}).textContent || "" })));
ok(niveis[0].n === 5 && niveis[1].novas === 3 && /Pronto/.test(niveis[1].rot) && niveis[2].novas === 3 && /Completo/.test(niveis[2].rot), `planos mostram as capas que entram em cada nível (${niveis.map(x => x.n).join("/")})`);
await page.locator('[data-plano="natal-virada"]').click(); await w(page, 300);
ok((await page.locator("#pl-botao a").innerText()).trim() === "Comprar Natal + Virada · R$ 189,90", "botão de compra com o plano escolhido");
ok(await semRolagem(page), "campanha sem rolagem lateral");
await page.locator("#planos").screenshot({ path: `${out}/vit-planos.png` });
ok(page.errs.length === 0, `sem erros de JS ${page.errs.join(" | ")}`);
await ctx.close();
console.log(fails ? `${fails} FALHA(S)` : "TUDO OK");
await browser.close(); process.exit(fails ? 1 : 0);
