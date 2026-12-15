// Grava, de verdade, o uso da área da cliente no celular (390 × 844, 2×) para o vídeo tutorial da área.
// Usa o screencast do Chrome: cada quadro sai com a hora em que apareceu na tela; cada toque fica registrado.
//   node tests/video/area-gravar.mjs <pasta-de-saida> <link-de-acesso> <foto-do-produto>
// Saída: <pasta>/tela/*.jpg, <pasta>/gravacao.json ({ quadros:[{ms, arq}], eventos:[{ms, tipo, ...}] }).
// O vídeo final é montado por tests/video/area-montar.mjs.
import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const [saida, link, foto] = process.argv.slice(2);
if (!saida || !link || !foto) { console.error("uso: node area-gravar.mjs <saida> <link> <foto>"); process.exit(1); }
mkdirSync(join(saida, "tela"), { recursive: true });

const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2, acceptDownloads: true, locale: "pt-BR" });
await ctx.grantPermissions(["clipboard-read", "clipboard-write"], { origin: new URL(link).origin });
const p = await ctx.newPage();
const erros = []; p.on("pageerror", e => erros.push(e.message));
const w = ms => p.waitForTimeout(ms);

/* abre a área antes de gravar (a primeira carga não entra no vídeo) */
await p.goto(link); await p.waitForSelector("text=Editar e baixar"); await p.evaluate(() => document.fonts.ready); await w(1200);

const quadros = [], eventos = [];
const ev = (tipo, dados = {}) => eventos.push({ ms: Date.now(), tipo, ...dados });
const cdp = await ctx.newCDPSession(p);
let n = 0;
cdp.on("Page.screencastFrame", async f => {
  const arq = `${String(n++).padStart(5, "0")}.jpg`;
  writeFileSync(join(saida, "tela", arq), Buffer.from(f.data, "base64"));
  quadros.push({ ms: f.metadata.timestamp * 1000, arq });
  await cdp.send("Page.screencastFrameAck", { sessionId: f.sessionId }).catch(() => {});
});
await cdp.send("Page.startScreencast", { format: "jpeg", quality: 92, maxWidth: 780, maxHeight: 1688, everyNthFrame: 1 });
await w(300);

const rolar = async (sel, bloco = "start", margem = 0, espera = 1100) => {
  await p.locator(sel).first().evaluate((el, [bloco, margem]) => {
    const r = el.getBoundingClientRect();
    const alvo = bloco === "center" ? r.top + scrollY - (innerHeight - r.height) / 2 : r.top + scrollY - margem;
    scrollTo({ top: Math.max(0, alvo), behavior: "smooth" });
  }, [bloco, margem]);
  await w(espera);
};
const rolarAte = async (y, espera = 1100) => { await p.evaluate(y => scrollTo({ top: y, behavior: "smooth" }), y); await w(espera); };
/* toque: registra o ponto (para o círculo do vídeo), espera o círculo aparecer e toca de verdade */
const tocar = async (loc, { antes = 420, depois = 900 } = {}) => {
  loc = loc.first();
  const r = await loc.boundingBox();
  ev("toque", { x: r.x + r.width / 2, y: r.y + r.height / 2 });
  await w(antes); await loc.tap(); await w(depois);
};
/* foco: onde a câmera do vídeo aproxima (a arte depois de cada mudança) */
const foco = async (sel = ".es-tela.on canvas") => { const r = await p.locator(sel).first().boundingBox(); if (r) ev("foco", { x: r.x, y: r.y, w: r.width, h: r.height }); };
const digitar = async (loc, texto) => {
  loc = loc.first();
  await tocar(loc, { depois: 350 });
  await p.keyboard.press("Control+A"); await w(120);
  await loc.pressSequentially(texto, { delay: 85 }); await w(500);
};

ev("inicio");
/* 1. a área abre no calendário */
ev("cena", { id: "area" }); await w(2600);

/* 2. o dia 1 do calendário */
ev("cena", { id: "dia1" });
await rolar("details[open]", "start", 70, 1300); await w(1500);
await tocar(p.getByText("Editar e baixar"), { depois: 2200 });

/* 3. o editor: tela 2, foto, nome e preço */
ev("cena", { id: "editor" });
await rolar(".es", "start", 60, 1200); await w(900);
await tocar(p.locator('[data-es-ir="1"]'), { depois: 1100 });
ev("cena", { id: "foto" });
const lbl = p.locator('[data-es-tx-foto="0"] label.arquivo, label:has([data-es-arquivo="0"])').first();
await lbl.evaluate(el => scrollTo({ top: el.getBoundingClientRect().top + scrollY - innerHeight * .62, behavior: "smooth" })); await w(1100);
const r = await lbl.boundingBox(); ev("toque", { x: r.x + r.width / 2, y: r.y + r.height / 2 }); await w(420);
const [escolha] = await Promise.all([p.waitForEvent("filechooser"), lbl.tap()]);
ev("galeria"); await w(1400);
await escolha.setFiles(foto); ev("fotoEntrou"); await w(700); await foco(); await w(2600);
ev("cena", { id: "textos" });
await tocar(p.locator('[data-es-aba="textos"]'), { depois: 900 });
await digitar(p.locator('[data-es-campo="nome1"]'), "Bolsa Caramelo");
await digitar(p.locator('[data-es-campo="preco1"]'), "R$ 79,90");
await p.locator('[data-es-campo="preco1"]').first().blur(); await w(500); await rolar(".es", "start", 60, 900); await foco(); await w(2200);

/* 4. o nome da loja entra em todas as telas */
ev("cena", { id: "marca" });
await rolar(".es", "start", 60, 900);
await tocar(p.locator('[data-es-aba="marca"]'), { depois: 800 });
await digitar(p.locator("[data-es-marca]"), "Loja Aurora");
await p.locator("[data-es-marca]").first().blur(); await w(900);
await rolar(".es", "start", 60, 900);
await tocar(p.locator('[data-es-tela="0"]'), { depois: 500 }); await foco(); await w(1800);
await tocar(p.locator('[data-es-tela="1"]'), { depois: 1600 });

/* 5. baixar as 4 imagens */
ev("cena", { id: "baixar" });
let baixados = 0; p.on("download", () => { baixados++; });
await tocar(p.locator("[data-es-png]"), { depois: 3200 });
ev("baixou", { n: baixados });

/* 6. de volta ao calendário: Postei o Dia 1 */
ev("cena", { id: "postei" });
await rolarAte(0, 900);
await tocar(p.getByRole("link", { name: "Calendário", exact: true }), { depois: 1600 });
await rolar("details[open]", "start", 70, 1100);
await rolar('details[open] label.cal-feito', "center", 0, 1200);
await tocar(p.locator('details[open] label.cal-feito'), { depois: 1400 });
await rolar(".cal-lista:not([hidden]) .cal-prox", "start", 200, 1100); await foco(".cal-lista:not([hidden]) .cal-prox"); await w(2900);

/* 7. roteiro de Reel */
ev("cena", { id: "reels" });
await rolarAte(0, 900);
await tocar(p.getByRole("link", { name: "Reels", exact: true }), { depois: 1500 });
await rolar("text=Roteiro para você gravar", "start", 210, 1500); await w(1200);
await p.evaluate(() => scrollBy({ top: 420, behavior: "smooth" })); await w(2200);

/* 8. mensagem de WhatsApp */
ev("cena", { id: "mensagens" });
await rolarAte(0, 900);
await tocar(p.getByRole("link", { name: "Mensagens", exact: true }), { depois: 1300 });
await rolar("text=Resposta a quem pergunta o preço", "start", 140, 1300);
await tocar(p.getByRole("button", { name: "Copiar mensagem" }), { depois: 300 });
await foco("article.msg"); await w(3000);
ev("fim");

await cdp.send("Page.stopScreencast"); await w(300);
await b.close();
writeFileSync(join(saida, "gravacao.json"), JSON.stringify({ largura: 390, altura: 844, escala: 2, quadros, eventos, baixados, erros }, null, 1));
console.log(`quadros: ${quadros.length}, eventos: ${eventos.length}, baixados: ${baixados}, duração: ${((eventos.at(-1).ms - eventos[0].ms) / 1000).toFixed(1)} s${erros.length ? ", ERROS: " + erros.join(" | ") : ""}`);
