// Vitrine no celular (390 × 844) e no computador: quem chega pelo link do WhatsApp. Uso:
//   ACESSO_SECRET=<32+> ADMIN_TOKEN=b node tests/servidor.mjs 8767
//   URL=http://localhost:8767/ node vitrine.mjs <pasta-de-saída>
// Percurso: chamada e capas em leque → “Ver campanhas para meu negócio” → público → galeria (folhear, o que vem
// no kit, preço do kit inteiro) → trocar o público → coleção → voltar (público, coleção e posição preservados) →
// convite e página da demonstração (vídeo, manual, Testar com minha foto) → Quem está por trás → planos em 3
// colunas → Natal + Virada → página da campanha (exemplos reais, barra de planos) → revisão do pedido.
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
await page.goto(URL); await w(page, 2400);
// primeira tela: chamada, capas em leque e uma ação
ok(await page.locator(".ab-h1").innerText().then(t => t.replace(/\s+/g, " ") === "Fim de ano corrido? Seu conteúdo vem pronto.") && await page.locator(".ab-h1 em").innerText() === "vem pronto.", "chamada exata, só “vem pronto.” em itálico");
const lq = await page.locator("[data-lq]").evaluateAll(bs => bs.map(b => { const r = b.getBoundingClientRect(), i = b.querySelector("img"); return { id: i.dataset.capaCarr.split(":")[1], pos: b.dataset.pos, l: r.left, r: r.right, t: r.top, b: r.bottom, w: r.width, ok: i.naturalWidth > 0 }; }));
const vis = lq.filter(c => c.pos !== "fora");
ok(vis.length === 3 && lq.find(c => c.pos === "frente").id === "cara-dela", "três capas em leque, “É a cara dela.” à frente");
ok(vis.every(c => c.ok && c.t >= 0 && c.b <= 844), "as capas reais aparecem já na primeira tela");
ok(Math.max(...vis.map(c => c.r)) - Math.min(...vis.map(c => c.l)) >= 340 && lq.find(c => c.pos === "frente").w >= 200, `o leque ocupa a largura do celular (capa da frente com ${Math.round(lq.find(c => c.pos === "frente").w)} px)`);
ok(await page.locator(".ab3 .btn").count() === 1 && /Ver campanhas para meu negócio/.test(await page.locator(".ab3 .btn").innerText()) && await naPrimeiraTela(page, ".ab3 .btn"), "uma ação principal: “Ver campanhas para meu negócio”, sem rolar");
ok((await page.locator(".ab-oferta").innerText()) === "Kits a partir de R$ 89,90 · pagamento único" && await naPrimeiraTela(page, ".ab-oferta"), "perto dela: “Kits a partir de R$ 89,90 · pagamento único”");
ok(await page.locator(".topo [data-menu-bt]").isVisible() && await page.locator(".topo .menu").isHidden(), "cabeçalho simples: marca e Menu");
ok(await semRolagem(page), "início sem rolagem lateral");
await page.screenshot({ path: `${out}/01-inicio.png` });
// deslizar traz outra capa à frente; tocar numa capa de lado também; tocar na da frente folheia
await arrastar(ctx, page, "[data-leque]", 300, 80); await w(page, 800);
const frente2 = await page.locator('[data-lq][data-pos="frente"] img').getAttribute("data-capa-carr");
ok(frente2.endsWith(":ainda-da-tempo"), `deslizar o leque traz a próxima capa à frente (${frente2})`);
await page.locator('[data-lq][data-pos="lado"]').first().click({ position: { x: 30, y: 60 } }); await w(page, 800);
ok((await page.locator('[data-lq][data-pos="frente"] img').getAttribute("data-capa-carr")) !== frente2, "tocar numa capa de lado traz ela para a frente");
await page.locator('[data-lq][data-pos="frente"]').click(); await w(page, 1400);
ok(await page.locator(".fl[open] .car-item canvas").count() === 4, "tocar na capa da frente folheia o carrossel");
await page.locator(".fl [data-fl-fechar]").click(); await w(page, 300);
await page.screenshot({ path: `${out}/01b-leque.png` });
// menu
await page.locator("[data-menu-bt]").click(); await w(page, 200);
ok(await page.locator('.topo .menu a[href="#gestao"]').isVisible() && await page.locator('.topo .menu a[href="#demonstracao"]').isVisible(), "Menu: campanhas, demonstração, Quem está por trás, gestão mensal e área");
await page.screenshot({ path: `${out}/01c-menu.png` });
await page.keyboard.press("Escape"); await w(page, 200);

// a ação leva a “Escolha pelo seu negócio”
await page.locator(".ab3 .btn").click(); await w(page, 1200);
ok(await page.evaluate(() => location.hash) === "#negocio" && await page.locator("#negocio .neg-t").evaluate(el => { const r = el.getBoundingClientRect(); return r.top >= 0 && r.top < 200; }), "o botão leva à seção “Escolha pelo seu negócio”");
ok((await page.locator("#negocio .neg-t").innerText()).replace(/\s+/g, " ") === "Escolha pelo seu negócio." && await page.locator("#negocio [data-seg]").allInnerTexts().then(t => t.join("|") === "Tenho uma loja|Presto serviços"), "título e opções “Tenho uma loja” e “Presto serviços”");
const faixa = await page.locator("[data-gl-inicio] [data-folhear]").evaluateAll(bs => bs.map(b => { const r = b.getBoundingClientRect(); return { id: b.dataset.folhear.split(":")[0], l: r.left, w: r.width }; }));
const lojas = SITE.publicos.find(p => p.id === "loja").temas.map(t => t.id);
ok(faixa.length === 5 && faixa.every(f => lojas.includes(f.id)) && faixa[0].id === "presentes-por-orcamento", `galeria do lojista: as 5 coleções de loja, a do destaque primeiro (${faixa.map(f => f.id).join(", ")})`);
ok(faixa[0].w >= 230 && faixa[1].l < 390 && faixa[1].l + 40 < 390, `uma capa legível (${Math.round(faixa[0].w)} px) e parte da próxima à vista`);
await w(page, 600);
ok(await page.locator("[data-gl-inicio] img").first().evaluate(i => i.naturalWidth > 0), "capas reais desenhadas pelo motor do editor");
ok((await page.locator("#negocio .gl-dica").innerText()).trim() === "Deslize para ver mais campanhas. Toque em uma capa para abrir." && await page.locator("#negocio .gl-dica").evaluate((d, f) => d.getBoundingClientRect().top < document.querySelector("[data-gl-inicio]").getBoundingClientRect().top), "uma orientação só, acima das capas");
ok(!/Folhear 4 telas|Kit com/.test(await page.locator("#negocio").innerText()) && (await page.locator("[data-gl-inicio] .gl-nome").first().innerText()) === "Presentes por orçamento", "cada card: a arte e o nome da campanha, sem textos repetidos");
ok(await page.locator("[data-gl-setas]").isHidden(), "celular: sem setas (a próxima capa aparece pela borda)");
{ const f0 = await page.locator("[data-gl-faixa]").evaluate(f => f.scrollLeft);
  await arrastar(ctx, page, "[data-gl-inicio] [data-folhear]", 330, 60); await w(page, 900);
  const f1 = await page.locator("[data-gl-faixa]").evaluate(f => f.scrollLeft);
  ok(f1 > f0 + 100 && await page.locator(".fl").count() === 0, `deslizar move a galeria (${Math.round(f0)} → ${Math.round(f1)}) sem abrir a campanha`);
  await page.locator("[data-gl-faixa]").evaluate(f => f.scrollTo({ left: 0 })); await w(page, 400); }
await page.screenshot({ path: `${out}/02-negocio.png` });

// folhear um carrossel: ver o que vem no kit e comparar os planos
await page.locator("[data-gl-inicio] [data-folhear]").first().click(); await w(page, 1500);
ok(await page.locator(".fl[open] .car-item canvas").count() === 4, "tocar na capa abre o folheador com as 4 telas");
ok(/Carrossel \d+ de 11 do kit/.test(await page.locator("[data-fl-kit]").innerText()), "folheador: 1 dos 11 carrosséis do kit");
ok((await page.locator(".fl .fl-acoes .btn").allInnerTexts()).map(t => t.trim()).join("|") === "Testar com minha foto|Ver os 3 planos desta campanha", "folheador: duas ações claras, Testar com minha foto e Ver os 3 planos desta campanha");
const pls = await page.locator(".fl .fl-planos li").allInnerTexts();
ok(/O preço é do kit inteiro/.test(await page.locator(".fl .fl-planos").innerText()) && pls.length === 3 && /Natal Pronto[\s\S]*R\$ 89,90[\s\S]*5 carrosséis · 5 roteiros/.test(pls[0]) && /R\$ 139,90[\s\S]*8 carrosséis/.test(pls[1]) && /R\$ 189,90[\s\S]*11 carrosséis[\s\S]*versão expressa de 3 dias[\s\S]*15 \+ 5 dias/.test(pls[2]), "folheador: as quantidades junto de cada plano");
await arrastar(ctx, page, ".fl .carrossel", 330, 60); await w(page, 900);
ok(/^2 \/ 4$/.test(await page.locator(".fl .car-cont").innerText()), "deslizar o dedo folheia para a tela 2");
await page.screenshot({ path: `${out}/03-folheador.png` });
await page.locator(".fl [data-fl-ir]").nth(5).click(); await w(page, 900);
ok((await page.locator(".fl").getAttribute("data-carrossel")) !== "ate-100" && /^1 \/ 4$/.test(await page.locator(".fl .car-cont").innerText()), "outros carrosséis do kit abrem no mesmo folheador");
await page.locator(".fl [data-fl-fechar]").click(); await w(page, 300);
ok(await page.locator(".fl").count() === 0, "fechar o folheador volta à galeria");

// trocar o público: a nova seleção começa na primeira capa
await page.locator("[data-gl-faixa]").evaluate(f => f.scrollTo({ left: f.scrollWidth })); await w(page, 600);
await page.locator('#negocio [data-seg="servico"]').click(); await w(page, 1200);
ok(await page.locator("[data-gl-faixa]").evaluate(f => f.scrollLeft) === 0, "ao trocar de público, a galeria volta à primeira capa");
const serv = await page.locator("[data-gl-inicio] [data-folhear]").evaluateAll(bs => bs.map(b => b.dataset.folhear.split(":")[0]));
ok(serv[0] === "seu-toque-nas-festas" && serv.length === 5 && serv.every(id => SITE.publicos.find(p => p.id === "servico").temas.some(t => t.id === id)), `“Presto serviços” mostra as coleções de serviço (${serv.join(", ")})`);
ok((await page.locator("[data-cmp]").getAttribute("data-cmp")) === "seu-toque-nas-festas", "a comparação de planos acompanha o público");
// abrir uma coleção do meio da faixa e voltar: público, coleção e posição da galeria preservados
await page.locator("[data-gl-faixa]").evaluate(f => f.scrollTo({ left: f.scrollWidth })); await w(page, 600);
await page.locator('[data-gl-inicio] [data-folhear^="um-tempo-para-cuidar:"]').click(); await w(page, 1200);
const xAntes = await page.locator("[data-gl-faixa]").evaluate(f => f.scrollLeft);
await page.locator(".fl [data-fl-kit-link]").click(); await w(page, 1800);
ok(await page.evaluate(() => location.hash) === "#campanha/um-tempo-para-cuidar" && await page.locator("#planos").evaluate(el => { const r = el.getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; }), "folheador → “Ver os 3 planos desta campanha” abre os planos da coleção");
await page.goBack(); await w(page, 1600);
ok(await page.evaluate(() => location.hash) === "#negocio" && await page.locator("#negocio .seg").evaluate(el => { const r = el.getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight; }), "ao voltar: de novo em “Escolha pelo seu negócio”");
ok((await page.locator('#negocio [data-seg="servico"]').getAttribute("aria-checked")) === "true", "ao voltar: o público continua “Presto serviços”");
const xDepois = await page.locator("[data-gl-faixa]").evaluate(f => f.scrollLeft);
ok(Math.abs(xDepois - xAntes) < 4 && await page.locator('[data-gl-inicio] [data-folhear^="um-tempo-para-cuidar:"]').evaluate(b => { const r = b.getBoundingClientRect(); return r.right > 0 && r.left < innerWidth; }), `ao voltar: a galeria na mesma posição, com a coleção aberta à vista (${Math.round(xAntes)} → ${Math.round(xDepois)})`);
ok((await page.locator("[data-cmp]").getAttribute("data-cmp")) === "um-tempo-para-cuidar", "os planos da página inicial são da coleção aberta por último");
await page.reload(); await w(page, 1500);
ok((await page.locator('#negocio [data-seg="servico"]').getAttribute("aria-checked")) === "true", "recarregando: o público fica guardado");

// ordem: galeria → convite da demonstração → Quem está por trás → planos
const ordem = await page.evaluate(() => ["negocio", "demonstracao-convite", "quem-somos", "kits"].map(id => document.getElementById(id)?.getBoundingClientRect().top + scrollY));
ok(ordem.every(Number.isFinite) && ordem[0] < ordem[1] && ordem[1] < ordem[2] && ordem[2] < ordem[3], "ordem: galeria → “Como fica com a sua foto?” → Quem está por trás → planos");
ok(await page.locator("#demonstracao-convite video").count() === 0 && /Ver demonstração/.test(await page.locator("#demonstracao-convite .btn").innerText()), "na página inicial, só o convite compacto (o vídeo fica na demonstração)");

// Quem está por trás da POSTAGI
ok((await page.locator("#quem-t").innerText()) === "Quem está por trás da POSTAGI?" && /Conheça a gente/.test(await page.locator("#quem-somos summary").innerText()) && !(await page.locator("[data-quem]").evaluate(d => d.open)), "Quem está por trás: título exato e chamada “Conheça a gente”");
await page.locator("#quem-somos summary").click(); await w(page, 400);
const qt = await page.locator("#quem-somos .quem-texto").innerText();
ok(SITE.quemSomos.texto.every(p => qt.includes(p)) && /Com carinho,\s*Eduarda e Arthur/.test(qt), "ao tocar: a apresentação completa");
ok(await page.locator("#quem-somos img").count() === (SITE.quemSomos.foto ? 1 : 0) && await page.locator("#quem-somos video").count() === 0, "só tipografia enquanto não houver retrato (sem foto de banco nem espaço vazio)");
await page.locator("#quem-somos").screenshot({ path: `${out}/04-quem-somos.png` });
await page.locator("#quem-somos summary").click(); await w(page, 200);
await page.locator('.rodape a[href="#quem-somos"]').click(); await w(page, 900);
ok(await page.locator("[data-quem]").evaluate(d => d.open) && await page.locator("#quem-t").evaluate(el => { const r = el.getBoundingClientRect(); return r.top >= 0 && r.top < innerHeight; }), "rodapé: “Quem está por trás da POSTAGI” abre a apresentação");
ok(await page.locator("[data-empresa]").isHidden() === !Object.values(SITE.empresa).some(Boolean), "rodapé: dados comerciais só quando confirmados");
ok(!/wa\.me/.test(await page.content()) || !!SITE.whatsappVendas, "sem link de WhatsApp enquanto o número não for confirmado");

// demonstração: página própria
await page.locator("#demonstracao-convite .btn").click(); await w(page, 1500);
ok(await page.evaluate(() => location.hash) === "#demonstracao/um-tempo-para-cuidar", "“Ver demonstração” abre a página própria da demonstração, da coleção escolhida");
ok(await naPrimeiraTela(page, "[data-dm-testar]") && (await page.locator("[data-dm-testar]").innerText()).trim() === "Testar grátis com minha foto", "“Testar grátis com minha foto” na primeira tela da demonstração");
const pos = await page.evaluate(() => ["#demonstracao .dm-h1", "#dm-assistir video", "[data-dm-testar]", "[data-dm-manual]"].map(s => document.querySelector(s).getBoundingClientRect()));
ok(pos[0].bottom <= pos[1].top && pos[1].bottom <= pos[2].top && pos[2].bottom <= pos[3].top && pos[2].top - pos[1].bottom < 40, `ordem: título → vídeo → Testar grátis (a ${Math.round(pos[2].top - pos[1].bottom)} px do vídeo) → passo a passo`);
ok(await page.locator("[data-dm-manual]").evaluate(d => !d.open) && await page.locator(".dm-ir, #demonstracao .eyebrow, #demonstracao .lede").count() === 0, "passo a passo recolhido; sem atalhos e explicações repetidos antes do vídeo");
ok(await page.locator(".dm-pag .voltar").getAttribute("href") === "#campanha/um-tempo-para-cuidar", "retorno claro para a campanha");
ok(await page.locator("#dm-assistir video").evaluate(v => !!v.poster && v.preload === "none") && await page.locator("#dm-assistir [data-play]").isVisible(), "assistir: vídeo atual com a capa da gravação, toca ao toque");
await page.screenshot({ path: `${out}/05-demonstracao.png` });
await page.locator("#dm-assistir [data-play]").click(); await w(page, 600);
ok(await page.locator("#dm-assistir video").evaluate(v => v.controls), "o vídeo toca com os controles do aparelho");
await page.locator("#dm-assistir video").evaluate(v => v.pause());
await page.locator("[data-dm-manual] summary").click(); await w(page, 900);
ok(await page.locator("[data-dm-manual]").evaluate(d => d.open) && await page.evaluate(() => location.hash) === "#demonstracao/um-tempo-para-cuidar", "“Ver o passo a passo” abre o manual (sem sair da página)");
const passos = await page.locator(".dm-passos3 li").evaluateAll(ls => ls.map(l => ({ t: l.querySelector("h3").textContent, ok: l.querySelector("img").naturalWidth > 0, txt: l.textContent })));
ok(passos.map(p => p.t).join(" → ") === "Escolha a foto → Personalize a arte → Baixe" && passos.every(p => p.ok), "manual: 3 passos com capturas reais do editor");
ok(/Amostra/.test(passos[2].txt), "manual: o teste com foto própria leva a marca “Amostra”");
ok(await page.locator(".dm-fim [data-voltar-planos]").getAttribute("href") === "#campanha/um-tempo-para-cuidar", "manual: atalho para voltar à campanha e ver os planos");
ok(await semRolagem(page), "demonstração sem rolagem lateral");
await page.screenshot({ path: `${out}/06-demonstracao-manual.png`, fullPage: true });
await page.evaluate(() => scrollTo(0, 0)); await page.locator("[data-dm-testar]").click(); await w(page, 2800);
ok(await page.evaluate(() => location.hash).then(h => h.startsWith("#editar/um-tempo-para-cuidar/")) && await page.locator('[data-es-tx-foto="0"]').isVisible() && /Escolher minha foto|Trocar foto/.test(await page.locator('[data-es-tx-foto="0"] label.arquivo').innerText()), "Testar: o modelo abre no primeiro serviço com foto, com “Escolher minha foto” à vista");
await page.screenshot({ path: `${out}/07-testar.png` });
ok(await page.locator(".ed-topo .voltar").getAttribute("href") === "#campanha/um-tempo-para-cuidar", "depois de testar, o retorno leva à campanha certa");
await page.goto(URL + "#kits"); await w(page, 1500);

// planos em 3 colunas
await page.locator('[data-seg-kits="loja"]').click(); await w(page, 800);
await page.evaluate(() => sessionStorage.removeItem("nna-colecao")); await page.locator('[data-seg-kits="servico"]').click(); await w(page, 300); await page.locator('[data-seg-kits="loja"]').click(); await w(page, 800);
await page.locator("#kits").scrollIntoViewIfNeeded(); await w(page, 1500);
const v = await page.locator("#kits [data-col]").evaluateAll(xs => xs.map(x => ({ t: x.textContent.trim(), fs: parseFloat(getComputedStyle(x).fontSize), r: x.getBoundingClientRect() })));
ok(v.slice(0, 9).map(x => x.t).join() === "5,8,11,5,8,11,5,5,8", "planos: quantidades reais lado a lado (carrosséis, Reels, Stories)");
ok(v.every(x => x.fs >= 15) && v.every(x => x.r.right <= 390 && x.r.left >= 0), `planos: 3 colunas legíveis no celular, sem letra pequena (menor ${Math.min(...v.map(x => x.fs))} px)`);
ok(/versão expressa \+ 5 dias de Ano-Novo|5 dias de Ano-Novo prontos/.test(await page.locator("#kits .cmp-virada").innerText()) && /R\$ 189,90/.test(await page.locator("#kits .cmp-virada").innerText()), "Natal + Virada em destaque: R$ 189,90 e a chamada da fase (Natal em versão expressa + 5 dias de Ano-Novo)");
ok(await page.locator("#kits .cmp-virada img").evaluateAll(is => is.length === 2 && is.every(i => i.naturalWidth > 0)), "Natal + Virada: uma capa de Natal e uma de Réveillon");
ok(/kit Presentes por orçamento/.test(await page.locator("#kits .cmp-kit").innerText()), "cada preço diz que é do kit da coleção escolhida");
await page.locator('#kits [data-plano="natal-completo"]').click(); await w(page, 300);
{ const g = await page.locator("#kits .cmp-grade").evaluate(gr => {
    const R = el => el.getBoundingClientRect(), q = s => [...gr.querySelectorAll(s)];
    const cabs = q(".cmp-cab"), precos = q(".cmp-preco").map(R), radios = q(".cmp-radio").map(R), faixa = R(gr.querySelector(".cmp-faixa"));
    const col2 = [cabs[1], ...q(".cmp-v.k2")], rots = q(".cmp-rot"), vals = q(".cmp-v.k1");
    return {
      precos: Math.max(...precos.map(r => r.top)) - Math.min(...precos.map(r => r.top)), radios: Math.max(...radios.map(r => r.top)) - Math.min(...radios.map(r => r.top)),
      faixa: Math.abs(faixa.left - R(cabs[1]).left) < 2 && Math.abs(faixa.right - R(cabs[1]).right) < 2 && faixa.top <= R(cabs[1]).top + 1 && faixa.bottom >= R(col2.at(-1)).bottom - 1,
      fundo: getComputedStyle(gr.querySelector(".cmp-faixa")).backgroundColor, on: col2.slice(1).every(c => c.classList.contains("on")) && !q(".cmp-v.k1, .cmp-v.k3").some(c => c.classList.contains("on")),
      divisorias: [...q(".cmp-v.k2"), ...q(".cmp-v.k3")].every(c => getComputedStyle(c).borderLeftWidth === "1px") && q(".cmp-v.k1").every(c => getComputedStyle(c).borderLeftWidth === "0px"),
      rotLargura: rots.every(r => R(r).width > R(gr).width - 30), linhas: rots.every(r => getComputedStyle(r).borderTopWidth === "1px"),
      perto: rots.every((r, i) => R(vals[i]).top - R(r).bottom < 8) && rots.slice(1).every((r, i) => R(r).top - R(vals[i]).bottom > -1),
      calendario: col2.map(c => c.textContent.trim()).join("|"), tag: q(".cmp-tag").length === 1 && !!gr.querySelector(".cmp-cab.v .cmp-tag") };
  });
  ok(g.precos < 1 && g.radios < 1, "planos: os três preços e as seleções na mesma altura (nomes em 1 ou 2 linhas)");
  ok(g.divisorias, "planos: duas divisórias verticais finas entre as três colunas");
  ok(g.rotLargura && g.linhas && g.perto, "planos: títulos de categoria na largura da tabela, linha suave entre categorias, cada título junto das suas quantidades");
  ok(g.faixa && g.fundo !== "rgba(0, 0, 0, 0)" && g.on, "planos: fundo suave na coluna escolhida, do preço até o fim da tabela");
  ok(/^Natal\s*Completo\s*R\$ 139,90\|8\|8\|5\|Expressa de 3 dias\s*\+ completo de 15 dias/.test(g.calendario), `planos: a coluna de R$ 139,90 segue até 8 carrosséis, 8 roteiros, 5 Stories e a expressa + 15 dias (${g.calendario})`);
  ok(g.tag, "planos: o selo “Com Ano-Novo” só no Natal + Virada");
  await page.locator('#kits [data-plano="natal-virada"]').click(); await w(page, 200);
  ok(await page.locator("#kits .cmp-grade").evaluate(gr => { const f = gr.querySelector(".cmp-faixa").getBoundingClientRect(), c = gr.querySelector(".cmp-cab.k3").getBoundingClientRect(); return Math.abs(f.left - c.left) < 2; }), "planos: o destaque acompanha a escolha da cliente");
  await page.locator('#kits [data-plano="natal-completo"]').click(); await w(page, 200); }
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
ok(await naPrimeiraTela(page, ".ab-h1") && await naPrimeiraTela(page, '[data-lq][data-pos="frente"]') && await naPrimeiraTela(page, ".ab3 .btn"), "computador: chamada, capas em leque e botão na primeira tela");
ok(await semRolagem(page), "computador: sem rolagem lateral");
await page.screenshot({ path: `${out}/10-computador-inicio.png` });
await page.locator("#kits").scrollIntoViewIfNeeded(); await w(page, 1200);
await page.goto(URL + "#negocio"); await w(page, 1800);
{ const est = () => page.evaluate(() => { const f = document.querySelector("[data-gl-faixa]"); return { x: Math.round(f.scrollLeft), max: f.scrollWidth - f.clientWidth, ant: document.querySelector('[data-gl-seta="-1"]').disabled, prox: document.querySelector('[data-gl-seta="1"]').disabled, vis: !document.querySelector("[data-gl-setas]").hidden }; });
  const e0 = await est(), cab = await page.locator(".gl-cab").evaluate(c => { const s = c.querySelector("[data-gl-setas]").getBoundingClientRect(), g = document.querySelector("[data-gl-inicio]").getBoundingClientRect(); return s.right >= g.right - 2 && s.bottom <= g.top; });
  ok(e0.vis && e0.max > 0 && e0.ant && !e0.prox && cab, "computador: setas ← → no canto direito, acima das capas; ← desativada no começo");
  ok((await page.locator("#negocio .gl-dica").innerText()).trim() === "Clique em uma campanha para ver os posts por dentro.", "computador: orientação para clicar");
  const passo = await page.locator("[data-gl-faixa] > *").first().evaluate(el => el.getBoundingClientRect().width);
  await page.locator('[data-gl-seta="1"]').click(); await w(page, 900); const e1 = await est();
  ok(Math.abs(e1.x - Math.min(e0.max, passo + 12)) < 4 && !e1.ant, `computador: → avança uma campanha (${e1.x} px)`);
  for (let i = 0; i < 6 && !(await est()).prox; i++) { await page.locator('[data-gl-seta="1"]').click(); await w(page, 800); }
  const e2 = await est(); ok(e2.prox && e2.x >= e2.max - 2, "computador: → desativada ao chegar ao fim");
  await page.locator('[data-gl-seta="-1"]').click(); await w(page, 900); ok((await est()).x < e2.x, "computador: ← volta uma campanha");
  await page.locator('#negocio [data-seg="servico"]').click(); await w(page, 900); const e3 = await est();
  ok(e3.x === 0 && e3.ant && !e3.prox, "computador: ao trocar de público, volta à primeira capa");
  await page.locator('#negocio [data-seg="loja"]').click(); await w(page, 600);
  ok(await semRolagem(page), "computador: galeria sem rolagem lateral da página"); }
await page.goto(URL + "#kits"); await w(page, 1500);
ok(await page.locator("#kits .cmp-rot").first().evaluate(el => getComputedStyle(el).gridColumnStart === "1" && el.getBoundingClientRect().width < 400), "computador: tabela com os rótulos na 1ª coluna");
await page.screenshot({ path: `${out}/11-computador-planos.png` });
await page.goto(URL + "#campanha/seu-toque-nas-festas"); await w(page, 2000);
ok(await semRolagem(page) && await page.locator("[data-barra-planos]").evaluate(b => getComputedStyle(b).display === "none"), "computador: campanha sem rolagem lateral e sem a barra do celular");
await page.screenshot({ path: `${out}/12-computador-campanha.png` });
ok(!page.errs.length, "computador: sem erros de JS " + page.errs.join(" | "));
await browser.close();
console.log(fails ? `${fails} FALHA(S)` : "TUDO OK");
process.exit(fails ? 1 : 0);
