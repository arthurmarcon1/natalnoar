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
const pixel = (p, i) => p.evaluate(i => { const c = document.querySelectorAll(".ab-capa canvas")[i]; const d = c.getContext("2d").getImageData(0, 0, 1080, 1350).data; let h = 0; for (let k = 0; k < d.length; k += 97) h = (h * 31 + d[k]) >>> 0; return h; }, i);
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
    acao: getComputedStyle(document.querySelector("[data-comparar]")).backgroundColor, rodape: !!document.querySelector(".rodape img[alt=POSTAGI]") && /Natal no Ar/.test(document.querySelector(".rodape").innerText) }));
  ok(marca.logo === "POSTAGI" && marca.h >= 16 && marca.rodape, `${nome}: logo POSTAGI no cabeçalho e no rodapé, com Natal no Ar como coleção atual`);
  ok(/Coleção 01/i.test(marca.col) && /Natal no Ar/i.test(marca.col) && marca.menu === "#colecoes #galeria #gestao", `${nome}: abertura marcada como "Coleção 01 · Natal no Ar"; menu Coleções, Modelos, Gestão`);
  ok(marca.acao === "rgb(255, 89, 63)", `${nome}: botão principal coral da POSTAGI`);
  const segs = await page.locator(".seg [data-seg]").allInnerTexts();
  ok(segs.join("|") === "Tenho uma loja|Presto serviços" && await page.locator(".ab-deck").count() === 0 && await page.locator(".ab-palco").evaluate(e => getComputedStyle(e).backgroundColor) === "rgba(0, 0, 0, 0)", `${nome}: sem o painel bege; "Tenho uma loja" e "Presto serviços" abaixo da chamada`);
  const compra = await page.evaluate(() => ({ t: document.querySelector("[data-kit-titulo]").textContent.replace(/\s+/g, " ").trim(), sub: document.querySelector(".ab-sub").innerText.trim(), cmp: [document.querySelector("[data-comparar]").innerText.trim(), document.querySelector("[data-comparar]").getAttribute("href")], esp: document.querySelector("[data-abrir-kit]").innerText.trim() }));
  ok(compra.sub === "Escolha um kit de Natal ou Natal + Ano-Novo para suas redes sociais. Coloque suas fotos e sua marca nas artes, baixe e publique.", `${nome}: subtítulo explica o kit, as fotos, a marca e a publicação`);
  { const pt = await page.evaluate(() => { const r = s => document.querySelector(s).getBoundingClientRect(), seg = r(".ab .seg"), palco = r(".ab-palco"), nomeB = document.querySelector("[data-ver-nome]"), cmp = r("[data-comparar]"), preco = r("[data-kit-titulo]");
      return { rot: document.getElementById("seg-rot").innerText.trim(), primeiro: document.querySelector(".ab button, .ab a, .ab input") === document.querySelector('.ab .seg [data-seg]'),
        nome: !nomeB.hidden && nomeB.getBoundingClientRect().top >= palco.top, ordem: innerWidth >= 900 ? palco.left >= seg.right - 1 : seg.bottom <= palco.top + 1, perto: cmp.top - preco.bottom < 40, dobra: cmp.bottom <= innerHeight,
        dif: document.querySelector(".plh-virada .plh-dif").innerText.replace(/\s+/g, " ").trim() }; });
    ok(pt.rot === "Toque para ver a prévia do seu kit" && pt.primeiro && pt.ordem, `${nome}: "Tenho uma loja / Presto serviços" é a primeira escolha, com a prévia logo depois`);
    ok(pt.nome, `${nome}: "Ver com o nome da minha marca" junto da prévia`);
    ok(pt.perto && pt.dobra, `${nome}: "3 planos, a partir de R$ 89,90 · pagamento único" junto de "Comparar os 3 planos", sem rolar`);
    ok(/15 dias de Natal \+ 5 dias de Ano-Novo/.test(pt.dif), `${nome}: Natal + Virada destaca 15 dias de Natal + 5 dias de Ano-Novo (${pt.dif})`); }
  ok(compra.t === "3 planos, a partir de R$ 89,90 · pagamento único" && compra.cmp[0] === "Comparar os 3 planos" && compra.cmp[1] === "#kits" && compra.esp === "Espiar o kit", `${nome}: "3 planos, a partir de R$ 89,90 · pagamento único", "Comparar os 3 planos" e "Espiar o kit"`);
  const dobra = await page.evaluate(() => document.querySelector("[data-comparar]").getBoundingClientRect().bottom);
  ok(dobra <= opts.viewport.height, `${nome}: preço e "Comparar os 3 planos" na primeira tela, sem rolar`);
  await w(page, 1400);
  ok(await page.locator(".ab-capa canvas").count() === 5 && await frente(page) === "ate-100", `${nome}: as 5 capas do kit, com "5 presentes até R$ 100" na frente`);
  const faixa = await page.evaluate(() => [...document.querySelectorAll(".ab-capa")].map(c => { const r = c.getBoundingClientRect(); return { x: r.left, r: r.right, y: r.top, b: r.bottom, w: r.width, op: +getComputedStyle(c).opacity, t: c.style.transform }; }));
  const vw = opts.viewport.width, f0 = faixa[0], vis = faixa.filter(c => c.op > .5 && c.x < vw);
  ok(f0.x >= 0 && f0.r <= vw && f0.w >= (nome === "celular" ? 190 : 230) && vis.length >= 2 && faixa[1].x < vw && new Set(faixa.map(c => c.t.match(/rotate\(([^)]+)\)/)[1])).size >= 4, `${nome}: uma capa inteira (${Math.round(f0.w)} px) e as próximas à vista, com inclinações diferentes`);
  if (nome === "computador") ok(faixa[1].y < f0.y && faixa[2].y < faixa[1].y + 30, "computador: as capas sobem em diagonal");
  if (nome === "celular") await page.screenshot({ path: `${out}/home-celular-loja.png` });
  // folhear e tocar numa capa de trás
  if (nome === "celular") await arrastar(ctx, page, "#ab-trilho", 300, 80); else await page.locator('[data-ab-ir="1"]').click();
  await w(page, 700);
  const f2 = await frente(page);
  ok(f2 === "cara-dela" && /2 \/ 5/.test(await page.locator("[data-ab-cont]").innerText()), `${nome}: ${nome === "celular" ? "deslizar o dedo" : "a seta"} folheia para a próxima capa (${f2})`);
  if (nome === "celular") await arrastar(ctx, page, "#ab-trilho", 80, 300); else await page.locator('[data-ab-ir="-1"]').click();
  await w(page, 700);
  ok(await frente(page) === "ate-100", `${nome}: ${nome === "celular" ? "deslizar de volta" : "a seta"} volta para a primeira capa`);
  if (nome === "computador") { const c2 = await page.locator('.ab-capa[data-i="1"]').boundingBox(); await page.mouse.click(c2.x + c2.width - 30, c2.y + 40); await w(page, 700);
    ok(await frente(page) === "cara-dela", "computador: clicar numa capa de trás traz ela para a frente"); await page.locator('[data-ab-ir="-1"]').click(); await w(page, 700); }
  // abrir o kit: as capas se afastam e aparecem 3 amostras reais
  await page.locator("[data-abrir-kit]").click(); await w(page, 1100);
  const kit = await page.evaluate(() => ({ aberto: document.querySelector(".ab").dataset.kit, vis: !document.getElementById("ab-kit").hidden, rot: [...document.querySelectorAll(".ak-rot")].map(r => r.innerText.trim()), reel: document.querySelector(".ak-reel h3").innerText, dia: document.querySelector(".ak-dia").innerText,
    story: (() => { const c = document.querySelector("[data-ak-story]"), d = c.getContext("2d").getImageData(0, 0, c.width, c.height).data; let n = 0; for (let k = 3; k < d.length; k += 4000) n += d[k] > 0; return n > 100; })(),
    nomeBtn: !document.querySelector("[data-ver-nome]").hidden, abrir: !document.querySelector("[data-abrir-kit]").hidden,
    capas: Math.max(...[...document.querySelectorAll(".ab-capa")].map(c => +getComputedStyle(c).opacity)) }));
  ok(kit.aberto === "aberto" && kit.vis && /^STORIES|^Stories/i.test(kit.rot[0]) && /Roteiro de Reel/i.test(kit.rot[1]) && /Calendário · Dia 1/i.test(kit.rot[2]) && kit.reel === "Me diz como ela é" && /5 presentes até R\$ 100/.test(kit.dia) && /Separe cinco produtos/.test(kit.dia) && kit.story, `${nome}: "Abrir meu kit" revela Stories, a abertura do Reel e o Dia 1 do calendário`);
  ok(kit.nomeBtn && !kit.abrir && kit.capas < .3 && await page.locator("[data-comparar]").isVisible(), `${nome}: as capas se afastam; "Comparar os 3 planos" continua e aparece "Ver com o nome da minha marca"`);
  const inicio = await page.evaluate(() => document.getElementById("ab-kit").getBoundingClientRect().top);
  ok(inicio >= 60 && inicio < opts.viewport.height * .5, `${nome}: o começo da amostra fica à vista depois do clique (${Math.round(inicio)} px)`);
  const leg = await page.evaluate(() => [...document.querySelectorAll(".ak")].map(a => { const r = a.getBoundingClientRect(); return { w: r.width, fs: parseFloat(getComputedStyle(a).fontSize) }; }));
  ok(leg.every(a => a.w >= 220 && a.fs >= 14), `${nome}: cada amostra com espaço para ler (${leg.map(a => Math.round(a.w)).join(", ")} px)`);
  if (nome === "celular") await page.screenshot({ path: `${out}/home-celular-kit.png` }); else await page.screenshot({ path: `${out}/home-computador-kit.png` });
  // serviços com o kit aberto
  await page.locator('.seg [data-seg="servico"]').click(); await w(page, 1400);
  ok(await frente(page) === "tres-estilos" && await page.locator(".ak-reel h3").innerText() === "Qual combina com a sua festa?" && await page.locator("[data-kits-nome]").innerText() === "Seu toque nas festas" && /Produção para a virada/.test(await page.locator(".plh-virada").innerHTML()), `${nome}: "Presto serviços" troca as capas (3 estilos para as festas), as amostras e os planos`);
  // ver com o nome: o campo aparece, as capas voltam e a assinatura muda
  await page.locator("[data-ver-nome]").click(); await w(page, 900);
  ok(await page.locator("[data-nome-marca]").isVisible() && await page.evaluate(() => document.querySelector(".ab").dataset.kit) === "fechado" && await frente(page) === "tres-estilos", `${nome}: "Ver com o nome da minha marca" mostra o campo e traz as capas de volta`);
  const antes = await pixel(page, 0), circ0 = await page.evaluate(() => +document.querySelector(".ab").dataset.circulo || 0);
  await page.locator("[data-nome-marca]").pressSequentially("Ateliê da Bia", { delay: 40 }); await w(page, 150);
  ok(await page.evaluate(() => document.querySelector(".ab").dataset.marca) !== "Ateliê da Bia", `${nome}: enquanto digita, a arte espera`);
  await w(page, 900);
  const circ = await page.evaluate(() => { const sv = document.querySelector('.ab-capa[data-pos="0"] .ab-circ'), r = sv.querySelector("path").getBBox(); return { n: +document.querySelector(".ab").dataset.circulo || 0, on: sv.classList.contains("on"), cor: getComputedStyle(sv.querySelector("path")).stroke, w: r.width }; });
  ok(await page.evaluate(() => document.querySelector(".ab").dataset.marca) === "Ateliê da Bia" && await pixel(page, 0) !== antes, `${nome}: ao terminar de digitar, o nome aparece na assinatura da capa`);
  ok(circ.n === circ0 + 1 && circ.on && circ.cor === "rgb(255, 89, 63)" && circ.w > 100, `${nome}: um traço coral circula o nome uma vez`);
  if (nome === "celular") await page.locator(".ab-palco").screenshot({ path: `${out}/home-celular-nome.png` });
  await page.waitForFunction(() => !document.querySelector('.ab-capa[data-pos="0"] .ab-circ').classList.contains("on"), null, { timeout: 5000 }).catch(() => {});
  ok(!(await page.locator('.ab-capa[data-pos="0"] .ab-circ').evaluate(e => e.classList.contains("on"))), `${nome}: o traço some depois`);
  await page.locator("[data-nome-marca]").fill("Studio Mariana Albuquerque Beauty & Co"); await page.locator("[data-nome-marca]").press("Enter"); await w(page, 300);
  ok(await semRolagem(page) && (await page.evaluate(() => document.querySelector(".ab").dataset.marca)).startsWith("Studio Mariana"), `${nome}: Enter confirma na hora; nome comprido não quebra a página`);
  // vídeo: parado na capa, o botão toca do início com controles
  const vid = await page.evaluate(() => { const v = document.querySelector("#como-editar video"); return { auto: v.autoplay || v.loop, poster: v.getAttribute("poster"), btn: document.querySelector("#como-editar [data-play]").innerText.trim(), mp4: !!v.querySelector("source[src$='como-editar-postagi.mp4']"), webm: !!v.querySelector("source[src$='como-editar-postagi.webm']") }; });
  ok(!vid.auto && /como-editar-postagi\.jpg$/.test(vid.poster) && vid.btn === "Ver como trocar minha foto · 42 s" && vid.mp4 && vid.webm, `${nome}: vídeo parado na capa do editor, com "Ver como trocar minha foto · 42 s"`);
  ok(await page.locator("[data-testar]").getAttribute("href") === "#editar/seu-toque-nas-festas/tres-estilos" && (await page.locator("[data-testar]").innerText()).trim() === "Testar com minha foto", `${nome}: "Testar com minha foto" ao lado, para a campanha escolhida`);
  ok(await page.locator(".dm-passos li").count() === 3 && await page.locator(".pg-como, #dia1").count() === 0, `${nome}: os 3 passos estão junto do vídeo; o primeiro dia saiu da página inicial`);
  await page.locator("#como-editar [data-play]").scrollIntoViewIfNeeded(); await w(page, 300);
  await page.locator("#como-editar [data-play]").click(); await w(page, 1800);
  const tocando = await page.locator("#como-editar video").evaluate(v => ({ ok: !v.paused && v.currentTime > 0 && v.currentTime < 4, c: v.controls, m: v.muted, d: Math.round(v.duration), w: v.videoWidth }));
  ok(tocando.ok && tocando.c && !tocando.m && tocando.d === 42 && tocando.w === 1080 && !(await page.locator("[data-play]").isVisible()), `${nome}: o botão toca do início, com som e os controles (pausa, avanço e volume)`);
  if (nome === "celular") await page.locator("#como-editar").screenshot({ path: `${out}/home-celular-video.png` });
  await page.locator("#como-editar video").evaluate(v => v.pause());
  await page.evaluate(() => scrollTo(0, 0)); await page.screenshot({ path: `${out}/home-${nome}-servico.png` });
  // comparar os 3 planos → comparação da coleção escolhida; cada botão leva ao plano certo
  await page.evaluate(() => scrollTo(0, 0)); await page.locator("[data-comparar]").click(); await w(page, 1400);
  ok(await page.evaluate(() => { const r = document.getElementById("kits").getBoundingClientRect(); return r.top < innerHeight * .5 && r.bottom > 0; }) && await page.locator(".plh").count() === 3, `${nome}: "Comparar os 3 planos" leva à comparação`);
  const plh = await page.evaluate(() => [...document.querySelectorAll(".plh")].map(c => ({ id: c.dataset.plh, t: c.innerText.replace(/\s+/g, " "), capas: c.querySelectorAll(".plh-capas img").length, btn: c.querySelector(".plh-btn").innerText.trim(), href: c.querySelector(".plh-btn").getAttribute("href"), y: c.getBoundingClientRect().top })));
  const [pp, pc, pv] = ["natal-pronto", "natal-completo", "natal-virada"].map(id => plh.find(c => c.id === id));
  ok(/Natal Pronto · R\$ 89,90/.test(pp.t) && /Calendário de 10 dias/.test(pp.t) && /5 carrosséis/.test(pp.t) && /5 roteiros de Reels/.test(pp.t) && /5 sequências de Stories/.test(pp.t), `${nome}: Natal Pronto · R$ 89,90 com 10 dias, 5, 5 e 5`);
  ok(/Natal Completo · R\$ 139,90/.test(pc.t) && /Calendário de 15 dias/.test(pc.t) && /8 carrosséis/.test(pc.t) && /8 roteiros de Reels/.test(pc.t) && /5 sequências de Stories/.test(pc.t), `${nome}: Natal Completo · R$ 139,90 com 15 dias, 8, 8 e 5`);
  ok(/Natal \+ Virada · R\$ 189,90/.test(pv.t) && /15 dias de Natal \+ 5 dias de Ano-Novo/.test(pv.t) && /11 carrosséis/.test(pv.t) && /11 roteiros de Reels/.test(pv.t) && /8 sequências de Stories/.test(pv.t) && /Seu conteúdo já está pronto até a virada\./.test(pv.t) && pv.capas === 2 && pv.btn === "Quero Natal + Virada", `${nome}: Natal + Virada · R$ 189,90 em destaque, com uma capa de Natal e uma de Réveillon`);
  ok(plh.every(c => c.href === "#campanha/seu-toque-nas-festas") && /Pagamento único/i.test(pp.t), `${nome}: os botões dos planos levam à coleção escolhida (serviços)`);
  if (nome === "celular") ok(pv.y < pp.y && pv.y < pc.y, "celular: o Natal + Virada aparece primeiro");
  if (nome === "celular") await page.locator("#kits").screenshot({ path: `${out}/home-celular-planos.png` }); else await page.locator("#kits").screenshot({ path: `${out}/home-computador-planos.png` });
  await page.locator('.plh[data-plh="natal-virada"] .plh-btn').click(); await w(page, 1600);
  ok(page.url().endsWith("#campanha/seu-toque-nas-festas") && await page.evaluate(() => document.querySelector('.plano.on')?.dataset.plano) === "natal-virada" && await page.evaluate(() => { const r = document.getElementById("planos").getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; }), `${nome}: "Quero Natal + Virada" abre os planos da coleção com o Natal + Virada escolhido`);
  await page.goto(URL + "#inicio"); await prontoHome(page); await w(page, 1200);
  await page.locator('[data-seg-kits="loja"]').click(); await w(page, 1200);
  ok(await frente(page) === "ate-100" && await page.locator('.ab .seg [data-seg="loja"]').getAttribute("aria-checked") === "true" && await page.locator("[data-kits-nome]").innerText() === "Presentes por orçamento", `${nome}: trocar o público na comparação troca também as capas da abertura`);
  await page.locator('.plh[data-plh="natal-pronto"] .plh-btn').click(); await w(page, 1600);
  ok(page.url().endsWith("#campanha/presentes-por-orcamento") && await page.evaluate(() => document.querySelector('.plano.on')?.dataset.plano) === "natal-pronto", `${nome}: "Quero o Natal Pronto" abre Presentes por orçamento com o Natal Pronto escolhido`);
  await page.goto(URL + "#inicio"); await prontoHome(page); await w(page, 1200);
  await page.locator('.seg [data-seg="servico"]').first().click(); await w(page, 1200);
  // testar com minha foto
  await page.locator("[data-testar]").click();
  await page.waitForFunction(() => document.querySelector("#estudio")?.dataset.pronto === "1", null, { timeout: 15000 });
  ok(/#editar\/seu-toque-nas-festas\/tres-estilos$/.test(page.url()), `${nome}: "Testar com minha foto" abre o editor da campanha selecionada`);
  await page.goto(URL + "#inicio"); await prontoHome(page); await w(page, 1500);
  const gal = await page.evaluate(() => { const cs = [...document.querySelectorAll(".gh-capa")], f = document.querySelector(".gal-faixa"), r1 = cs[1].getBoundingClientRect();
    return { n: cs.length, venda: cs.filter(c => c.classList.contains("venda")).length === 10, w: cs[0].getBoundingClientRect().width, parcial: r1.left < innerWidth && r1.right > innerWidth, fundo: getComputedStyle(document.querySelector(".galeria-home")).backgroundColor }; });
  ok(gal.n === 10 && gal.venda && gal.fundo === "rgb(244, 237, 224)", `${nome}: galeria com as 10 campanhas, todas à venda`);
  if (nome === "celular") ok(gal.w >= 260 && gal.parcial, `${nome}: capas grandes (${Math.round(gal.w)} px) e a próxima aparece pela metade`);
  ok(await page.locator("#kits-t").innerText() === "Escolha seu kit de Natal", `${nome}: a comparação fica em "Escolha seu kit de Natal"`);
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
await page.locator('.seg [data-seg="servico"]').click();
await page.waitForFunction(() => document.querySelector(".ab").dataset.carrossel === "tres-estilos", null, { timeout: 10000 }).catch(() => {});
ok(await page.evaluate(() => document.getAnimations().filter(a => a.playState === "running").length) === 0 && await frente(page) === "tres-estilos", "movimento reduzido: troca de segmento sem animação");
await page.locator("[data-abrir-kit]").click(); await w(page, 150);
ok(await page.evaluate(() => document.querySelector(".ab").dataset.kit === "aberto" && document.querySelectorAll(".ak").length === 3 && document.getAnimations().filter(a => a.playState === "running").length === 0), "movimento reduzido: o kit abre inteiro, sem animação");
await page.locator("[data-ver-nome]").click(); await page.locator("[data-nome-marca]").fill("Bia Make"); await page.locator("[data-nome-marca]").press("Enter"); await w(page, 100);
ok(await page.evaluate(() => document.querySelector('.ab-capa[data-pos="0"] .ab-circ').classList.contains("on") && document.getAnimations().filter(a => a.playState === "running").length === 0), "movimento reduzido: o traço do nome aparece pronto, sem animação");
await arrastar(ctx, page, "#ab-trilho", 300, 80); await w(page, 200);
ok(await frente(page) === "pronta-ceia", "movimento reduzido: dá para folhear todas as capas");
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
