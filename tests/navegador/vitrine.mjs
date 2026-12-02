// Vitrine no celular (390 × 844) e no computador: quem chega pelo link do WhatsApp. Uso:
//   ACESSO_SECRET=<32+> ADMIN_TOKEN=b node tests/servidor.mjs 8767
//   URL=http://localhost:8767/ node vitrine.mjs <pasta-de-saída>
// Percurso: chamada → público → galeria (folhear um carrossel, preço do kit inteiro) → trocar o público →
// coleção → voltar (público e coleção preservados) → Quem está por trás → planos em 3 colunas → Natal + Virada →
// página da campanha (exemplos reais, barra de planos) → revisão do pedido.
import { chromium } from "playwright";
const URL = process.env.URL, out = process.argv[2] || ".";
let fails = 0;
const ok = (c, m) => { if (!c) fails++; console.log(`${c ? "OK  " : "FAIL"} ${m}`); };
const browser = await chromium.launch();
const novo = async (opts = {}) => {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2, ...opts });
  const page = await ctx.newPage(); page.errs = [];
  page.on("pageerror", e => page.errs.push(e.message));
  page.on("console", m => m.type() === "error" && !/401|503|Failed to load resource/.test(m.text()) && page.errs.push(m.text()));
  return { ctx, page };
};
const w = (p, ms) => p.waitForTimeout(ms);
const semRolagem = p => p.evaluate(() => document.documentElement.scrollWidth <= innerWidth);
const naPrimeiraTela = (p, sel) => p.locator(sel).first().evaluate(el => { const r = el.getBoundingClientRect(); return r.height > 0 && r.top >= 0 && r.bottom <= innerHeight; });
const arrastar = async (ctx, page, sel, de, ate) => {
  const b = await page.locator(sel).first().boundingBox(), y = Math.round(b.y + b.height / 2), cdp = await ctx.newCDPSession(page);
  await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: de, y }] });
  for (let x = de; de > ate ? x >= ate : x <= ate; x += de > ate ? -20 : 20) { await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x, y }] }); await w(page, 16); }
  await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
};
const { SITE } = await import("../../public/config.js");

/* ===== celular ===== */
let { ctx, page } = await novo();
await page.goto(URL); await w(page, 2200);
ok(await page.locator(".ab-h1").innerText().then(t => t.replace(/\s+/g, " ") === "Fim de ano corrido? Seu conteúdo vem pronto.") && await page.locator(".ab-h1 em").innerText() === "vem pronto.", "chamada exata, só “vem pronto.” em itálico");
ok(/personaliza com suas fotos e sua marca/.test(await page.locator(".ab-sub").innerText()), "uma frase diz o que é: campanhas para redes sociais personalizadas com fotos e marca");
ok(await page.locator(".ab [data-seg]").allInnerTexts().then(t => t.join("|") === "Tenho uma loja|Presto serviços"), "público: “Tenho uma loja” e “Presto serviços”");
ok(await naPrimeiraTela(page, ".ab .seg") && await naPrimeiraTela(page, ".gl-oferta b"), "primeira tela: público e “Kits a partir de R$ 89,90 · pagamento único”");
ok((await page.locator(".gl-oferta b").innerText()) === "Kits a partir de R$ 89,90 · pagamento único", "preço do kit, não de um carrossel");
const faixa = await page.locator("[data-gl-inicio] [data-folhear]").evaluateAll(bs => bs.map(b => { const r = b.getBoundingClientRect(); return { id: b.dataset.folhear.split(":")[0], l: r.left, w: r.width }; }));
const lojas = SITE.publicos.find(p => p.id === "loja").temas.map(t => t.id);
ok(faixa.length === 5 && faixa.every(f => lojas.includes(f.id)) && faixa[0].id === "presentes-por-orcamento", `galeria do lojista: as 5 coleções de loja, a do destaque primeiro (${faixa.map(f => f.id).join(", ")})`);
ok(faixa[0].w >= 230 && faixa[1].l < 390 && faixa[1].l + 40 < 390, `uma capa legível (${Math.round(faixa[0].w)} px) e parte da próxima à vista`);
await w(page, 800);
ok(await page.locator("[data-gl-inicio] img").first().evaluate(i => i.naturalWidth > 0), "capas reais desenhadas pelo motor do editor");
ok(await semRolagem(page), "início sem rolagem lateral");
await page.screenshot({ path: `${out}/01-inicio.png` });

// folhear um carrossel
await page.locator("[data-gl-inicio] [data-folhear]").first().click(); await w(page, 1500);
ok(await page.locator(".fl[open] .car-item canvas").count() === 4, "tocar na capa abre o folheador com as 4 telas");
ok(/Carrossel \d+ de 11 do kit/.test(await page.locator("[data-fl-kit]").innerText()) && /o preço é do kit inteiro/.test(await page.locator("[data-fl-kit]").innerText()), "folheador: 1 dos 11 carrosséis do kit, e o preço é do kit inteiro");
await arrastar(ctx, page, ".fl .carrossel", 330, 60); await w(page, 900);
ok(/^2 \/ 4$/.test(await page.locator(".fl .car-cont").innerText()), "deslizar o dedo folheia para a tela 2");
await page.screenshot({ path: `${out}/02-folheador.png` });
await page.locator(".fl [data-fl-ir]").nth(5).click(); await w(page, 900);
ok((await page.locator(".fl").getAttribute("data-carrossel")) !== "ate-100" && /^1 \/ 4$/.test(await page.locator(".fl .car-cont").innerText()), "outros carrosséis do kit abrem no mesmo folheador");
await page.locator(".fl [data-fl-fechar]").click(); await w(page, 300);
ok(await page.locator(".fl").count() === 0, "fechar o folheador volta à galeria");

// trocar o público
await page.locator('.ab [data-seg="servico"]').click(); await w(page, 1200);
const serv = await page.locator("[data-gl-inicio] [data-folhear]").evaluateAll(bs => bs.map(b => b.dataset.folhear.split(":")[0]));
ok(serv[0] === "seu-toque-nas-festas" && serv.length === 5 && serv.every(id => SITE.publicos.find(p => p.id === "servico").temas.some(t => t.id === id)), `“Presto serviços” mostra as coleções de serviço (${serv.join(", ")})`);
ok((await page.locator("[data-cmp]").getAttribute("data-cmp")) === "seu-toque-nas-festas", "a comparação de planos acompanha o público");
await page.screenshot({ path: `${out}/03-inicio-servicos.png` });
// abrir uma coleção e voltar: público e coleção preservados
await page.locator('[data-gl-inicio] [data-folhear^="um-tempo-para-cuidar:"]').click(); await w(page, 1200);
await page.locator(".fl [data-fl-kit-link]").click(); await w(page, 1500);
ok(await page.evaluate(() => location.hash) === "#campanha/um-tempo-para-cuidar", "folheador → “Ver o kit e os planos” abre a coleção");
await page.goBack(); await w(page, 1500);
ok((await page.locator('.ab [data-seg="servico"]').getAttribute("aria-checked")) === "true", "ao voltar: o público continua “Presto serviços”");
ok(await page.locator('[data-gl-inicio] [data-folhear^="um-tempo-para-cuidar:"]').evaluate(b => { const r = b.getBoundingClientRect(); return r.left >= -2 && r.right <= innerWidth + 2; }), "ao voltar: a galeria mostra a coleção que estava aberta");
await page.reload(); await w(page, 1500);
ok((await page.locator('.ab [data-seg="servico"]').getAttribute("aria-checked")) === "true", "recarregando: o público fica guardado");

// Quem está por trás da POSTAGI
const ordem = await page.evaluate(() => ["campanhas", "quem-somos", "kits"].map(id => document.getElementById(id)?.getBoundingClientRect().top + scrollY));
ok(ordem.every(Number.isFinite) && ordem[0] < ordem[1] && ordem[1] < ordem[2], "Quem está por trás: entre a galeria e os planos");
ok((await page.locator("#quem-somos .quem-p").innerText()) === SITE.quemSomos.texto && SITE.quemSomos.texto.startsWith("Sou a Eduarda, criadora da POSTAGI."), "Quem está por trás: o texto aprovado");
ok(await page.locator("#quem-somos video").count() === 1 && await page.locator("#quem-somos .quem-foto").count() === (SITE.quemSomos.foto ? 1 : 0), "Quem está por trás: vídeo atual; foto só quando houver uma real");
ok(await page.locator('.rodape a[href="#quem-somos"]').count() === 1, "rodapé: link para Quem está por trás");
ok(await page.locator("[data-empresa]").isHidden() === !Object.values(SITE.empresa).some(Boolean), "rodapé: dados comerciais só quando confirmados");
ok(!/wa\.me/.test(await page.content()) || !!SITE.whatsappVendas, "sem link de WhatsApp enquanto o número não for confirmado");
await page.locator("#quem-somos").scrollIntoViewIfNeeded(); await page.screenshot({ path: `${out}/04-quem-somos.png` });

// planos em 3 colunas
await page.locator('[data-seg-kits="loja"]').click(); await w(page, 800);
await page.locator("#kits").scrollIntoViewIfNeeded(); await w(page, 1500);
const v = await page.locator("#kits [data-col]").evaluateAll(xs => xs.map(x => ({ t: x.textContent.trim(), fs: parseFloat(getComputedStyle(x).fontSize), r: x.getBoundingClientRect() })));
ok(v.slice(0, 9).map(x => x.t).join() === "5,8,11,5,8,11,5,5,8", "planos: quantidades reais lado a lado (carrosséis, Reels, Stories)");
ok(v.every(x => x.fs >= 15) && v.every(x => x.r.right <= 390 && x.r.left >= 0), `planos: 3 colunas legíveis no celular, sem letra pequena (menor ${Math.min(...v.map(x => x.fs))} px)`);
ok(/15 dias de Natal \+ 5 dias de Ano-Novo/.test(await page.locator("#kits .cmp-virada").innerText()) && /R\$ 189,90/.test(await page.locator("#kits .cmp-virada").innerText()), "Natal + Virada em destaque: R$ 189,90 e “15 dias de Natal + 5 dias de Ano-Novo”");
ok(await page.locator("#kits .cmp-virada img").evaluateAll(is => is.length === 2 && is.every(i => i.naturalWidth > 0)), "Natal + Virada: uma capa de Natal e uma de Réveillon");
ok(/kit Presentes por orçamento/.test(await page.locator("#kits .cmp-kit").innerText()), "cada preço diz que é do kit da coleção escolhida");
await page.locator("#kits .cmp-grade").screenshot({ path: `${out}/05-planos.png` });
await page.locator('#kits [data-plano="natal-pronto"]').click(); await w(page, 200);
ok(/Natal Pronto/.test(await page.locator("#kits #pl-botao").innerText()) && await page.locator("#kits [data-escolher-plano]").isVisible(), "escolher outra coluna muda o botão e oferece o Natal + Virada");
await page.locator("#kits [data-escolher-plano]").click(); await w(page, 200);
await page.locator("#kits #pl-botao a").click(); await w(page, 2000);
ok(await page.evaluate(() => location.hash) === "#campanha/presentes-por-orcamento", "“Quero o Natal + Virada” abre a campanha");
ok(await page.locator('#planos .cmp-cab.on[data-plano="natal-virada"]').count() === 1 && /Comprar Natal \+ Virada · R\$ 189,90/.test(await page.locator("#planos #pl-botao").innerText()), "na campanha, o Natal + Virada já vem escolhido e o botão traz nome e preço");
ok(await page.locator("#planos").evaluate(el => { const r = el.getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; }), "a página abre nos planos");

// página da campanha
await page.evaluate(() => scrollTo(0, 0)); await w(page, 500);
ok(/Kits a partir de R\$ 89,90 · pagamento único/.test(await page.locator(".camp-oferta").innerText()) && /preço é do kit inteiro/.test(await page.locator(".camp-oferta").innerText()), "campanha: preço do kit inteiro no topo");
await page.screenshot({ path: `${out}/06-campanha.png` });
await page.locator("#exemplos").scrollIntoViewIfNeeded(); await w(page, 1500);
ok(await page.locator("#exemplos [data-ak-story]").evaluate(c => { const d = c.getContext("2d").getImageData(0, 0, 1080, 1920).data; let n = 0; for (let k = 3; k < d.length; k += 4000) if (d[k] > 0) n++; return n > 100; }) && await page.locator("#exemplos .ak-reel").count() === 1 && /dias 1 a 3/i.test(await page.locator("#exemplos .ak-dia").innerText()), "campanha: exemplos reais de Stories, roteiro de Reel e calendário");
ok(await page.locator("[data-barra-planos]").evaluate(b => !b.classList.contains("fora") && getComputedStyle(b).position === "fixed"), "barra fixa com o preço do kit e “Ver planos” depois do topo");
await page.screenshot({ path: `${out}/07-exemplos.png` });
await page.locator("[data-barra-planos] [data-ir-planos]").click(); await w(page, 1200);
ok(await page.locator("[data-barra-planos]").evaluate(b => b.classList.contains("fora")), "a barra some quando os planos estão à vista (não cobre os cartões)");
ok(await semRolagem(page), "campanha sem rolagem lateral");
await page.locator("#planos #pl-botao a").click(); await w(page, 1500);
ok(await page.evaluate(() => location.hash) === "#pedido/presentes-por-orcamento/natal-virada", "comprar leva à revisão do pedido");
const rec = await page.locator(".recibo").innerText();
ok(/Kit da coleção/.test(rec) && /Presentes por orçamento/.test(rec) && /Natal \+ Virada/.test(rec) && /R\$ 189,90/.test(rec), "pedido: coleção, plano e valor");
ok(await page.locator(".pd-acesso, [data-sem-pagamento], [data-checkout]").count() >= 1, "pedido: diz como o acesso chega (ou que o pagamento online não está disponível)");
await page.screenshot({ path: `${out}/08-pedido.png`, fullPage: true });
ok(!page.errs.length, "celular: sem erros de JS " + page.errs.join(" | "));
await ctx.close();

/* ===== computador ===== */
({ ctx, page } = await novo({ viewport: { width: 1366, height: 820 }, isMobile: false, hasTouch: false, deviceScaleFactor: 1 }));
await page.goto(URL); await w(page, 2200);
ok(await naPrimeiraTela(page, ".ab-h1") && await naPrimeiraTela(page, "[data-gl-inicio] [data-folhear]") && await naPrimeiraTela(page, ".ab-acoes .btn"), "computador: chamada, galeria e botão na primeira tela");
ok(await semRolagem(page), "computador: sem rolagem lateral");
await page.screenshot({ path: `${out}/10-computador-inicio.png` });
await page.locator("#kits").scrollIntoViewIfNeeded(); await w(page, 1200);
ok(await page.locator("#kits .cmp-rot").first().evaluate(el => getComputedStyle(el).gridColumnStart === "1" && el.getBoundingClientRect().width < 400), "computador: tabela com os rótulos na 1ª coluna");
await page.screenshot({ path: `${out}/11-computador-planos.png` });
await page.goto(URL + "#campanha/seu-toque-nas-festas"); await w(page, 2000);
ok(await semRolagem(page) && await page.locator("[data-barra-planos]").evaluate(b => getComputedStyle(b).display === "none"), "computador: campanha sem rolagem lateral e sem a barra do celular");
await page.screenshot({ path: `${out}/12-computador-campanha.png` });
ok(!page.errs.length, "computador: sem erros de JS " + page.errs.join(" | "));
await browser.close();
console.log(fails ? `${fails} FALHA(S)` : "TUDO OK");
process.exit(fails ? 1 : 0);
