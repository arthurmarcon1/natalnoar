import { SITE } from "../config.js";
import { DEMOS } from "../amostra/index.js";
import {
  fmtBRL, temasDoPublico, publicoPorId, temaPorId, estadoCompra, linkContato,
  planoPorId, planoPadrao, pecasDoPlano, entregasDoPlano, calendariosDoConteudo,
  cnpjValido, cnpjFormatado, prazoAcesso, faseDaOferta, calendarioDoPlano,
  cupomAtivo, cupomValido, centavosComCupom, normalizarCupom, whatsappValido
} from "./logic.js";
import { montarEstudio } from "./estudio-editor.js";
import { montarCarrossel, montarFormatos } from "./demo.js";
import { CATALOGO, GRUPOS, COLECOES, carrosseisDoNivel, estiloOriginal, marcaExemplo, legendaPreenchida } from "../catalogo/index.js";
import { miniatura, desenharExemplo, fotoDeArquivo, carregarFontes } from "./render.js";
import { desenharEstudio, carregarPar } from "./estudio.js";
import { iniciarPixel, px } from "./pixel.js";

const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const marc = s => esc(s).replace(/\[([^\]]+)\]/g, "<mark>[$1]</mark>");
const multi = s => marc(s).replace(/\n/g, "<br>");
/* preço nunca quebra no meio ("R$" de um lado, número do outro) */
const semQuebra = h => h.replace(/R\$ [\d.]+,\d{2}/g, m => `<span class="nw">${m}</span>`);
const menorPreco = fmtBRL(Math.min(...SITE.planos.map(p => p.preco)));
const aPartir = `A partir de ${menorPreco}`, aPartirMin = `a partir de ${menorPreco}`;
const guardado = {
  get(k, f, area = localStorage) { try { return area.getItem(k) ?? f; } catch { return f; } },
  set(k, v, area = localStorage) { try { v == null ? area.removeItem(k) : area.setItem(k, v); } catch {} }
};
const ses = (() => { try { return sessionStorage; } catch { return null; } })();
/* números do site (api/evento.js): cada momento conta uma vez por visita, sem nada pessoal.
   O aparelho que abriu /numeros.html (o do Arthur) não conta. */
function contar(e) {
  if (!ses || guardado.get("nna-nao-contar", "") || guardado.get("nna-ev:" + e, "", ses)) return;
  guardado.set("nna-ev:" + e, "1", ses);
  const corpo = JSON.stringify({ e });
  try { if (!(navigator.sendBeacon && navigator.sendBeacon("/api/evento", corpo))) fetch("/api/evento", { method: "POST", body: corpo, keepalive: true }).catch(() => {}); } catch {}
}
/* origem da visita (utm do anúncio): guardada na aba durante a visita e gravada junto do pedido */
const UTM = ["utm_source", "utm_campaign", "utm_content"];
(() => { try { const q = new URLSearchParams(location.search), o = {};
  UTM.forEach(k => { const v = (q.get(k) || "").trim().slice(0, 100); if (v) o[k] = v; });
  if (Object.keys(o).length) guardado.set("nna-origem", JSON.stringify(o), ses); } catch {} })();
/* cupom guardado no aparelho (pedido pelo teste grátis); só vale enquanto SITE.cupom valer */
const CUPOM_K = "nna-cupom";
const meuCupom = () => { const k = normalizarCupom(guardado.get(CUPOM_K, "")); return cupomValido(SITE, k) ? k : ""; };
const ateTexto = c => c && c.ate ? ` até ${c.ate.slice(8)}/${c.ate.slice(5, 7)}` : "";
const origemDaVisita = () => { try { return JSON.parse(guardado.get("nna-origem", "{}", ses) || "{}"); } catch { return {}; } };
const estado = {
  publico: publicoPorId(SITE, guardado.get("nna-publico", "loja")) ? guardado.get("nna-publico", "loja") : "loja",
  plano: planoPorId(SITE, ses && guardado.get("nna-plano", "", ses)) ? guardado.get("nna-plano", "", ses) : [...SITE.planos].sort((a, b) => b.nivel - a.nivel)[0].id,
  carrArea: null, cal: null, area: null, rolarPlanos: false
};
const DEMO_HERO = DEMOS["presentes-por-orcamento"];
let montados = [];

function toast(msg) { const t = $("#toast"); t.textContent = msg; t.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => t.hidden = true, 2600); }
const planoAtual = () => planoPorId(SITE, estado.plano) || planoPadrao(SITE);
/* a campanha que representa o público na página inicial: o "destaque" da configuração (ou a 1ª à venda) */
const campanhaDoPublico = id => { const ts = temasDoPublico(SITE, id), d = (SITE.publicos.find(p => p.id === id) || {}).destaque;
  return ts.find(t => t.id === d && t.status === "disponivel") || ts.find(t => t.status === "disponivel") || null; };

/* ---------- compra ---------- */
function botaoComprar(tema, plano, extra = "") {
  const c = estadoCompra(tema, plano, SITE);
  if (c.tipo === "em-preparacao") return "";
  const fora = c.tipo === "checkout" ? ` target="_blank" rel="noopener"` : "";
  return `<a class="btn grande ${extra}" href="${esc(c.href)}"${fora} data-compra="${c.tipo}" data-plano-compra="${plano.id}"><span>${semQuebra(esc(c.rotulo))}</span></a>`;
}

/* ---------- planos: comparação em 3 colunas (página inicial, campanha e convite do teste grátis) ----------
   No celular cada linha tem o rótulo por cima e os 3 valores lado a lado: as colunas ficam largas o
   bastante para ler sem diminuir a letra. O Natal + Virada (nível mais alto) leva o destaque. */
const telaCat = (campId, x, i = 0) => ({ ...x.telas[i], estilo: estiloOriginal(campId, x) });
function capaCat(campId, carrId, largura) {
  const c = CATALOGO[campId], x = c && (c.carrosseis.find(y => y.id === carrId) || c.carrosseis[0]);
  return x ? miniatura(telaCat(campId, x), { marca: marcaExemplo(campId, x) }, largura).catch(() => "") : Promise.resolve("");
}
const topoNivel = Math.max(...SITE.planos.map(p => p.nivel));
/* o que fica em destaque nesta data (SITE.oferta): a versão expressa do calendário vem primeiro */
const fase = () => faseDaOferta(SITE);
const calPlano = p => calendarioDoPlano(p, fase());
const LINHAS_PLANO = [
  ["Carrosséis editáveis", p => String(p.carrosseis)],
  ["Roteiros de Reels", p => String(p.roteiros)],
  ["Sequências de Stories", p => String(p.stories)],
  ["Calendário", p => ({ v: "Expressa de 3 dias", sub: `+ ${p.nivel >= topoNivel ? "15 dias de Natal + 5 de Ano-Novo" : `completo de ${p.calendario}`}` })],
  ["Campanha de Réveillon", p => p.nivel >= topoNivel ? "Incluída" : "—"]
];
/* como o acesso chega, conforme o pagamento configurado (SITE.pagamento) */
function comoRecebe() {
  if (SITE.pagamento === "infinitepay") return {
    curto: "Pix ou cartão. O acesso chega no seu e-mail assim que o pagamento é confirmado.",
    longo: "Você paga com Pix ou cartão na página segura da InfinitePay. Assim que o pagamento é confirmado, o botão Abrir minha campanha aparece na tela e o link de acesso chega no e-mail que você informar." };
  return {
    curto: "O link de acesso é enviado depois da confirmação do pagamento.",
    longo: "A equipe POSTAGI confirma o pagamento e envia o seu link de acesso." };
}
const vazio = v => v === "—";
function tabelaPlanos(tema, { home = false } = {}) {
  const sel = planoAtual(), c = CATALOGO[tema.id], demo = DEMOS[tema.id];
  const natal = (demo && demo.abertura && demo.abertura.carrossel) || c.carrosseis[0].id, rev = (c.carrosseis.find(x => x.nivel === 3) || {}).id;
  const virada = SITE.planos.find(p => p.nivel === topoNivel);
  const cls = (p, base) => `${base} k${SITE.planos.indexOf(p) + 1}${p.nivel === topoNivel ? " v" : ""}${p.id === sel.id ? " on" : ""}`;
  return `<div class="cmp" data-cmp="${tema.id}" ${home ? "data-cmp-home" : ""}>
    <p class="cmp-kit">Preços do kit <b>${esc(tema.nome)}</b>. Pagamento único, sem mensalidade.</p>
    <div class="cmp-grade" role="radiogroup" aria-label="Planos do kit ${esc(tema.nome)}" style="--linhas:${LINHAS_PLANO.length}">
      <span class="cmp-faixa" aria-hidden="true" style="--c:${SITE.planos.indexOf(sel) + 1}"></span>
      ${SITE.planos.map(p => `<button type="button" class="${cls(p, "cmp-cab")}" role="radio" aria-checked="${p.id === sel.id}" tabindex="${p.id === sel.id ? 0 : -1}" data-plano="${p.id}">
        ${p.nivel === topoNivel ? `<span class="cmp-tag">Com Ano-Novo</span>` : ""}<b class="cmp-nome"><span>${esc(p.nome)}</span></b><span class="cmp-preco num">${fmtBRL(p.preco)}</span><span class="cmp-radio" aria-hidden="true"></span></button>`).join("")}
      ${LINHAS_PLANO.map(([rot, f]) => `<p class="cmp-rot">${rot}</p>${SITE.planos.map(p => { const x = f(p), v = typeof x === "object" ? x.v : x;
        return `<p class="${cls(p, "cmp-v")}${vazio(v) ? " nao" : v.length > 6 ? " longo" : ""}" data-col="${p.id}">${vazio(v) ? `<span aria-hidden="true">—</span><span class="sr">${esc(p.nome)}: não inclui</span>` : esc(v)}${typeof x === "object" && x.sub ? `<small class="cmp-sub">${esc(x.sub)}</small>` : ""}</p>`; }).join("")}`).join("")}
    </div>
    <p class="cmp-todos">${esc(SITE.incluemTodos)}</p>
    <article class="cmp-virada">
      <div class="plh-capas"><figure><img data-capa-carr="${tema.id}:${natal}" alt="Capa de Natal do kit: ${esc((c.carrosseis.find(x => x.id === natal) || {}).nome)}"><figcaption>Natal</figcaption></figure>${rev ? `<figure><img data-capa-carr="${tema.id}:${rev}" alt="Capa de Réveillon do kit: ${esc(c.carrosseis.find(x => x.id === rev).nome)}"><figcaption>Réveillon</figcaption></figure>` : ""}</div>
      <div class="cmp-virada-txt"><p class="cmp-tag">${esc(virada.nome)} · <span class="num">${fmtBRL(virada.preco)}</span></p>
        <p class="cmp-frase">${esc(fase().viradaChamada || virada.calendarioTexto)}</p>
        <p class="hint">${fase().viradaApoio ? `${esc(fase().viradaApoio)} ` : ""}No total: ${virada.carrosseis} carrosséis, ${virada.roteiros} roteiros de Reels e ${virada.stories} sequências de Stories.</p>
        <button type="button" class="link" data-escolher-plano="${virada.id}" ${sel.id === virada.id ? "hidden" : ""}>Escolher o ${esc(virada.nome)}</button></div>
    </article>
    <div class="cmp-acao">${resumoPlano(tema, sel)}<div id="pl-botao">${botaoPlano(tema, sel, home)}</div><p class="cmp-acesso" data-como-recebe>${esc(comoRecebe().curto)}</p>${meuCupom() ? `<p class="cmp-cupom" data-cupom-aviso>Seu cupom <b>${esc(meuCupom())}</b> (${cupomAtivo(SITE).desconto}% de desconto) entra sozinho no pedido.</p>` : ""}</div>
  </div>`;
}
function botaoPlano(tema, p, home) {
  return home ? `<a class="btn grande block" href="#campanha/${tema.id}" data-voltar-planos data-plano-ir="${p.id}"><span>Quero o ${esc(p.nome)}</span></a>` : botaoComprar(tema, p, "block");
}
function resumoPlano(tema, p) {
  const cal = calPlano(p);
  return `<p class="pl-escolhido" id="pl-escolhido" aria-live="polite"><span>Kit ${esc(tema.nome)} ·</span> <b>${esc(p.nome)}</b> <span class="num">${fmtBRL(p.preco)}</span><span class="pl-cal"><b>${esc(cal.expressa)}</b> para começar já. ${esc(cal.completo)}.</span></p>`;
}
/* ---------- Quem já usou (SITE.depoimentos; vazio = a seção não aparece) ---------- */
function depoimentosHTML() {
  const ds = (SITE.depoimentos || []).filter(d => d && d.loja && d.frase);
  if (!ds.length) return "";
  return `<section class="wrap bloco dep-sec" aria-labelledby="dep-t">
    <h2 id="dep-t" class="h2-sec">Quem já usou</h2>
    <div class="dep-lista">${ds.map(d => `<figure class="dep">${d.imagem ? `<img src="${esc(d.imagem)}" alt="Post publicado por ${esc(d.loja)}" loading="lazy" width="1080" height="1350">` : ""}
      <blockquote>“${esc(d.frase)}”</blockquote><figcaption><b>${esc(d.loja)}</b>${d.cidade ? ` · ${esc(d.cidade)}` : ""}</figcaption></figure>`).join("")}</div>
  </section>`;
}
const TESTE_K = "nna-teste:";
function secaoPlanos(tema) {
  const teste = guardado.get(TESTE_K + tema.id, "", ses), x = teste && carrDoCat(tema.id, teste);
  return `${depoimentosHTML()}<section class="wrap bloco planos-sec" id="planos" aria-labelledby="planos-t">
    <h2 id="planos-t" class="h2-sec">Escolha seu plano</h2>
    ${x ? `<a class="link voltar pl-teste" href="#editar/${tema.id}/${x.id}">← Voltar ao meu teste: ${esc(x.nome)}</a>` : ""}
    ${tabelaPlanos(tema)}
  </section>`;
}

/* ---------- "Ver o que vem no kit" (acompanha o plano) ---------- */
function verTudo(demo, plano, { tema = null } = {}) {
  const [p1, p2, p3] = demo.produtos, f = [demo.capaFoto, p1.foto, p2.foto, p3.foto].map(esc);
  const item = (num, titulo, sub, desc, visual, cls = "") => `<li class="kit-item ${cls}"><div class="kv" aria-hidden="true">${visual}</div>
    <div class="kt"><span class="kn">${num}</span><b>${titulo}</b><span class="ks">${sub}</span><p>${desc}</p></div></li>`;
  const v = {
    carrossel: `<div class="v-car"><img src="${f[1]}" alt=""><img src="${f[0]}" alt=""><img src="${f[3]}" alt=""></div>`,
    reel: `<div class="v-tel"><img src="${f[2]}" alt=""><span class="v-play">▶</span><span class="v-cap">Cena 1 · abertura</span></div>`,
    stories: `<div class="v-tel v-st"><img src="${f[0]}" alt=""><span class="v-barras"><i></i><i></i><i></i></span><span class="v-poll"><i style="--p:56%">${esc(p1.nome)}</i><i style="--p:26%">${esc(p3.nome)}</i></span></div>`,
    whatsapp: `<div class="v-wa"><span class="b in">Quanto custa? 😍</span><span class="b out">${esc(p1.nome)} sai por ${esc(p1.preco)} 🎁</span><span class="b in">Quero!</span></div>`,
    calendario: n => `<div class="v-cal">${Array.from({ length: 10 }, (_, i) => `<span class="${i < 3 ? "x" : ""}">${i + 1}</span>`).join("")}${n > 10 ? `<span class="mais">+${n - 10}</span>` : ""}</div>`,
    tutorial: `<div class="v-tut"><span>✓ Fotografe com luz de janela</span><span>✓ Troque os [marcadores]</span><span>✓ Baixe e publique</span></div>`,
    lista: (nomes, cor) => `<div class="v-lista ${cor}">${nomes.map(n => `<span>${esc(n)}</span>`).join("")}</div>`
  };
  const diasNatal = plano.nivel >= 2 ? 15 : 10;
  const itens = [
    item(plano.carrosseis, "Carrosséis editáveis", `${plano.carrosseis * 4} telas · com legenda`, "Você troca foto, preço e marca no celular e baixa os PNGs prontos, sem marca-d'água.", v.carrossel, "largo"),
    item(plano.roteiros, "Roteiros de Reels", "cena por cena", "Abertura, texto na tela, legenda e chamada final. Com versão para quem não quer aparecer.", v.reel),
    item(plano.stories, "Sequências de Stories", `${plano.stories * 3} telas · com enquetes`, "Perguntas, enquetes e chamadas que fazem a cliente responder.", v.stories),
    item(plano.mensagens, "Mensagens de WhatsApp", "é só copiar", "Para responder preço, sugerir presentes e avisar prazos.", v.whatsapp),
    item(diasNatal, "Dias de calendário", plano.nivel >= 3 ? "+ 5 dias de Réveillon" : "+ versão expressa de 3 dias", "O que postar em cada dia, peça por peça. Sem pensar no que publicar.", v.calendario(diasNatal)),
    item(1, "Tutorial rápido", "do celular ao post", "Como fotografar, editar, baixar e publicar em poucos minutos.", v.tutorial),
    plano.nivel >= 2 ? item(3, "Temas extras", "carrossel + roteiro em cada", "Três ideias novas para variar o feed.", v.lista(demo.extras, "extra")) : "",
    plano.nivel >= 3 ? item(1, "Minicampanha de Réveillon", "3 carrosséis · 3 Reels · 3 Stories", "Conteúdo próprio para fechar o ano e começar o próximo vendendo.", v.lista(demo.reveillon, "virada")) : ""
  ].join("");
  return `<details class="kit" id="kit">
    <summary>
      <span class="kit-fotos" aria-hidden="true"><img src="${f[1]}" alt=""><img src="${f[2]}" alt=""><img src="${f[3]}" alt=""></span>
      <span class="kit-chamada"><b>Ver o que vem no kit</b><span>Carrosséis, Reels, Stories e calendário</span></span>
      <span class="kit-seta" aria-hidden="true">↓</span>
    </summary>
    <div class="kit-corpo">
      <p class="kit-intro">${tema ? `${esc(plano.nome)}: tudo pensado para o seu Natal, ` : "Tudo pensado para o seu Natal, "}<em>pronto para usar.</em></p>
      <ul class="kit-grade">${itens}</ul>
      <div class="kit-total">
        <div><span class="kt-num">${plano.carrosseis}</span><span>carrosséis + ${plano.roteiros} roteiros de Reels no ${esc(plano.nome)}</span></div>
        <b>${tema ? `por ${fmtBRL(plano.preco)}` : aPartirMin}</b>
      </div>
      <ol class="passos"><li><b>Escolha o plano</b><span>Compra única, ${aPartirMin}.</span></li><li><b>Receba o acesso</b><span>${esc(comoRecebe().curto)}</span></li><li><b>Troque fotos, preços e a marca</b><span>No celular, direto no site.</span></li><li><b>Baixe e publique</b><span>Seguindo o calendário.</span></li></ol>
      ${tema ? botaoComprar(tema, plano, "block kit-comprar") : `<a class="btn grande block kit-comprar" href="#campanhas">Escolher minha campanha</a>`}
    </div></details>`;
}
const conviteGestao = () => `<p class="conv-gestao">Quer alguém cuidando do seu Instagram o ano todo? <a href="#gestao">Gestão mensal</a></p>`;

/* ---------- início ---------- */
/* estrela desenhada (gira ao toque) e traço de fita entre seções */
const estrela = (cls = "", estilo = "") => `<svg class="estrela-d ${cls}" style="${estilo}" viewBox="0 0 40 40" aria-hidden="true" data-estrela><path d="M20.4 2.6c.9 9.6 3.2 14.1 16.8 17.1-13.1 2.4-15.4 6.6-16.6 17.7-1.3-11-4.1-15.4-17.4-17.6 12.9-2.6 16-7.7 17.2-17.2z"/></svg>`;
const fita = (cls = "") => `<svg class="fita-d desenha ${cls}" viewBox="0 0 400 38" preserveAspectRatio="none" aria-hidden="true"><path class="f2" d="M-5 24 C 40 8, 80 34, 130 20 S 220 4, 270 18 S 360 34, 405 14"/><path class="f1" d="M-5 18 C 50 4, 95 30, 150 16 S 245 2, 300 16 S 370 30, 405 10"/></svg>`;

const calmo = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
/* fitas se desenham quando entram na tela */
function vidaNosDetalhes() {
  const fitas = document.querySelectorAll(".fita-d.desenha:not(.viva)");
  if (calmo() || !("IntersectionObserver" in window)) { fitas.forEach(f => f.classList.add("viva")); return; }
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("viva"); io.unobserve(e.target); } }), { threshold: 0.4 });
  fitas.forEach(f => io.observe(f));
}

/* ---------- página inicial ----------
   Quem chega pelo link do WhatsApp vê: a chamada, uma frase sobre o que recebe, a escolha do público
   e a galeria dos kits desse público. Tocar numa capa abre o folheador com as 4 telas do carrossel.
   A mesma galeria (galeriaHTML + folheador) é usada no catálogo (#galeria). */
const NOME_K = "nna-nome-teste", COL_K = "nna-colecao";
const segCampanha = seg => campanhaDoPublico(seg) || campanhaDoPublico("loja");
const carrDoCat = (campId, id) => CATALOGO[campId].carrosseis.find(x => x.id === id);
const nomeDigitado = () => (guardado.get(NOME_K, "", ses || undefined) || "").trim();
const rotPublico = id => id === "loja" ? "Tenho uma loja" : "Presto serviços";
/* frase do preço: vale para o kit inteiro, não para um carrossel */
const ofertaKit = () => `Kits a partir de ${menorPreco} · pagamento único`;
/* peças do catálogo (carrossel, estilo, fotos e fontes) prontas para o motor desenhar */
async function pecasCat(campId, carrId) {
  const x = carrDoCat(campId, carrId), estilo = estiloOriginal(campId, x);
  const [imgs] = await Promise.all([Promise.all(x.telas.map(tl => Promise.all((tl.f || []).map(fotoDeArquivo)))), carregarPar(estilo.par)]);
  return { x, estilo, imgs };
}
const desenharPeca = (ctx, p, i, marca, caixas) => desenharEstudio(ctx, p.x.telas[i], p.estilo, { marca, imgs: p.imgs[i], ajustes: p.x.telas[i].aj || [], caixas });
/* a capa de cada coleção na galeria: o modelo da abertura da demonstração, senão o 1º carrossel */
const capaDaColecao = id => (DEMOS[id] && DEMOS[id].abertura && DEMOS[id].abertura.carrossel) || CATALOGO[id].carrosseis[0].id;
const aVenda = id => { const t = temaPorId(SITE, id); return !!t && t.status === "disponivel" && !!DEMOS[id]; };
/* coleções de um público com modelos no catálogo; a do destaque primeiro */
const colecoesDoPublico = seg => { const d = segCampanha(seg); return temasDoPublico(SITE, seg).filter(t => CATALOGO[t.id]).sort((a, b) => (b.id === d.id) - (a.id === d.id)); };

/* uma capa da galeria: tocar folheia o carrossel */
function capaGaleria(campId, carrId, { nome, sub } = {}) {
  const x = carrDoCat(campId, carrId);
  return `<button type="button" class="gl-capa" data-folhear="${campId}:${carrId}" aria-label="Ver os posts por dentro: ${esc(nome || x.nome)}">
    <span class="gl-img"><img data-capa-carr="${campId}:${carrId}" data-largura="600" alt="" width="270" height="338"></span>
    <span class="gl-nome">${esc(nome || x.nome)}</span>${sub ? `<span class="gl-sub">${sub}</span>` : ""}</button>`;
}
function galeriaInicio(seg) {
  const ts = colecoesDoPublico(seg), nCarr = Object.values(CATALOGO).reduce((n, c) => n + c.carrosseis.length, 0);
  return `<div class="gl-faixa" data-gl-faixa role="list" aria-label="Kits para quem ${seg === "loja" ? "tem uma loja" : "presta serviços"}">
    ${ts.map(t => `<div role="listitem">${capaGaleria(t.id, capaDaColecao(t.id), { nome: t.nome, sub: aVenda(t.id) ? "" : "Em preparação" })}</div>`).join("")}
    <div role="listitem"><a class="gl-todos" href="#galeria"><b>Ver os ${nCarr} modelos</b><span>de todas as coleções →</span></a></div>
  </div>`;
}
/* a coleção que a página inicial usa nos planos e na demonstração: a última aberta no folheador
   (se for do público escolhido e estiver à venda), senão o destaque do público */
function colecaoDoInicio(seg) {
  const id = guardado.get(COL_K, "", ses), t = id && temaPorId(SITE, id);
  return t && t.publico === seg && aVenda(id) ? t : segCampanha(seg);
}
/* abertura: as capas aprovadas de Presentes por orçamento em leque, "É a cara dela." à frente */
const LEQUE = { camp: "presentes-por-orcamento", capas: ["ate-100", "cara-dela", "ainda-da-tempo", "duplas", "escolha"], frente: 1 };
function lequeHTML() {
  const c = CATALOGO[LEQUE.camp];
  return `<div class="lq" data-leque data-frente="${LEQUE.frente}" role="group" aria-roledescription="capas em leque" aria-label="Capas de carrossel do kit Presentes por orçamento">
    ${LEQUE.capas.map((id, i) => { const x = carrDoCat(LEQUE.camp, id) || c.carrosseis[0];
      return `<button type="button" class="lq-capa" data-lq="${i}" aria-label="${esc(x.nome)}"><img data-capa-carr="${LEQUE.camp}:${x.id}" data-largura="720" alt="" width="360" height="450"></button>`; }).join("")}
  </div>
  <p class="lq-dica" aria-hidden="true">Deslize para ver outras capas · toque para folhear</p>`;
}
function demoConviteHTML(t) {
  const v = videoDemo() || {};
  return `<section class="wrap dc-sec" id="demonstracao-convite" aria-labelledby="dc-t">
    <div class="dc">
      ${v.poster ? `<a class="dc-img" href="#demonstracao/${t.id}" data-demo-link tabindex="-1" aria-hidden="true"><img src="${esc(v.poster)}" alt="" width="270" height="480" loading="lazy"><span class="dc-play"></span></a>` : ""}
      <div class="dc-txt">
        <h2 id="dc-t" class="dc-t">Como fica com <em>a sua foto?</em></h2>
        <p>Veja o editor funcionando e teste um modelo com uma foto do seu celular.</p>
        <a class="btn" href="#demonstracao/${t.id}" data-demo-link><span>Ver demonstração</span></a>
      </div>
    </div>
  </section>`;
}
function viewInicio() {
  const seg = estado.publico, t = colecaoDoInicio(seg);
  const l = linkContato(SITE.contatoGestao, SITE.mensagemGestao), q = SITE.quemSomos || {};
  return `
  <div class="natal">
  <section class="ab ab3" id="inicio-ab">
    <div class="wrap ab-in">
      <div class="ab-cab">
        <h1 class="ab-h1"><span class="ab-pre">Fim de ano corrido?</span><span class="ab-big">Seu conteúdo <span class="ab-vp"><em>vem pronto.</em><svg class="ab-volta" aria-hidden="true"><path class="ab-traco"/><circle class="ab-ponto" r="6"/></svg></span></span></h1>
      </div>
      <div class="ab-leque">${lequeHTML()}</div>
      <div class="ab-acao">
        <p class="ab-sub">Campanhas de Natal para as suas redes sociais, prontas para receber suas fotos e sua marca.</p>
        <a class="btn grande" href="#negocio"><span>Ver campanhas para meu negócio</span><span class="seta-baixo" aria-hidden="true">↓</span></a>
        <p class="ab-oferta">${esc(ofertaKit())}</p>
      </div>
    </div>
  </section>

  <section class="wrap neg-sec" id="negocio" aria-labelledby="neg-t" data-seg="${seg}">
    <h2 id="neg-t" class="neg-t">Escolha pelo <em>seu negócio.</em></h2>
    <div class="seg seg-abas" role="radiogroup" aria-labelledby="neg-t">
      ${SITE.publicos.map(p => `<button type="button" role="radio" data-seg="${p.id}" aria-checked="${p.id === seg}">${rotPublico(p.id)}</button>`).join("")}
    </div>
    <div class="gl-cab">
      <p class="gl-dica"><span class="gl-dica-toque">Deslize para ver mais campanhas. Toque em uma capa para abrir.</span><span class="gl-dica-clique">Clique em uma campanha para ver os posts por dentro.</span></p>
      <div class="gl-setas" data-gl-setas hidden><button type="button" class="gl-seta" data-gl-seta="-1" aria-label="Campanha anterior"><span aria-hidden="true">←</span></button><button type="button" class="gl-seta" data-gl-seta="1" aria-label="Próxima campanha"><span aria-hidden="true">→</span></button></div>
    </div>
    <div data-gl-inicio>${galeriaInicio(seg)}</div>
  </section>

  ${demoConviteHTML(t)}

  ${quemSomosHTML(q)}

  ${depoimentosHTML()}<section class="wrap kits-sec" id="kits" aria-labelledby="kits-t">
    <div class="kits-cab">
      <h2 id="kits-t" class="h2-sec">Escolha seu kit de Natal</h2>
      <div class="seg seg-kits" role="radiogroup" aria-label="Seu negócio">${SITE.publicos.map(p => `<button type="button" role="radio" data-seg-kits="${p.id}" aria-checked="${p.id === seg}">${rotPublico(p.id)}</button>`).join("")}</div>
    </div>
    <div data-planos-home>${tabelaPlanos(t, { home: true })}</div>
  </section>
  </div>

  <section class="wrap pg-colecoes" id="colecoes" aria-labelledby="col-t">
    <h2 id="col-t" class="pg-eyebrow">Coleções POSTAGI</h2>
    <div class="col-faixa">
      ${(SITE.colecoes || []).map(c => c.status === "atual"
        ? `<a class="col-item atual" href="${esc(c.link)}"><span class="col-n">${esc(c.numero)}</span><span class="col-nome">${c.id === "natal-no-ar" ? `<span aria-hidden="true">✦</span> ` : ""}${esc(c.nome)}</span><span class="col-info">Disponível agora · ${Object.keys(CATALOGO).length} campanhas</span></a>`
        : `<div class="col-item"><span class="col-n">${esc(c.numero)}</span><span class="col-nome">${esc(c.nome)}</span><span class="col-info">${esc(c.resumo || "Em preparação")}</span></div>`).join("")}
      ${(SITE.colecoes || []).some(c => c.status !== "atual") ? "" : `<div class="col-item proxima"><span class="col-n">${String((SITE.colecoes || []).length + 1).padStart(2, "0")}</span><span class="col-nome">Próxima temporada</span><span class="col-info">Novas campanhas a caminho</span></div>`}
    </div>
  </section>

  ${gestaoHTML(l)}`;
}
function gestaoHTML(l) {
  return `<section class="wrap gestao-sec" id="gestao" aria-labelledby="gestao-t">
    <h2 id="gestao-t" class="gs-t">Gestão mensal de conteúdo</h2>
    <p>Se você quer acompanhamento ao longo do ano, conte um pouco sobre o seu negócio. A equipe POSTAGI conversa com você para preparar uma proposta.</p>
    ${l ? `<a class="gs-link" href="${esc(l)}" target="_blank" rel="noopener" id="btn-gestao">Conversar sobre gestão mensal <span aria-hidden="true">↗</span></a>` : ""}
  </section>`;
}
/* "Quem está por trás da POSTAGI": chamada curta ("Conheça a Eduarda") que abre a apresentação completa.
   Só tipografia enquanto não houver retrato (q.foto); com retrato, ele entra ao lado do texto. */
function quemSomosHTML(q) {
  if (!q || !q.texto) return "";
  const pars = [].concat(q.texto).filter(Boolean);
  return `<section class="wrap quem-sec${q.foto ? " com-foto" : ""}" id="quem-somos" aria-labelledby="quem-t">
    <p class="quem-eyebrow">POSTAGI</p>
    <h2 id="quem-t" class="quem-t">${esc(q.titulo || "Quem está por trás da POSTAGI")}</h2>
    <details class="quem-d" data-quem>
      <summary><span class="quem-chamada">${esc(q.chamada || "")}</span><span class="quem-abrir">${esc(q.botao || "Conheça a Eduarda")}<span aria-hidden="true"> +</span></span><span class="quem-fechar">Recolher <span aria-hidden="true">−</span></span></summary>
      <div class="quem-corpo">
        ${q.foto ? `<img class="quem-foto" src="${esc(q.foto)}" alt="${esc(q.nome || "")}" width="320" height="400" loading="lazy">` : ""}
        <div class="quem-texto">${pars.map(p => `<p>${esc(p)}</p>`).join("")}
          ${q.despedida ? `<p class="quem-desp">${esc(q.despedida)}</p>` : ""}<p class="quem-ass"><span>${esc(q.nome || "")}</span>${esc(q.cargo || "")}</p></div>
      </div>
    </details>
  </section>`;
}
/* vídeo (config videoTutorial ou quemSomos.videoVertical): capa parada; o botão toca do início, com os controles do aparelho */
function videoHTML(v = SITE.videoTutorial || {}) {
  if (!v || !v.src) return "";
  const convite = `${v.convite || "Ver como trocar minha foto"}${v.duracao ? ` · ${v.duracao} s` : ""}`;
  return `<div class="dm-tela${v.horizontal ? " dm-horizontal" : ""}" data-video-box>
    <video data-video ${v.poster ? `poster="${esc(v.poster)}"` : ""} preload="none" playsinline disablepictureinpicture controlslist="nodownload noplaybackrate" aria-label="${esc(v.descricao || `Vídeo: ${v.convite || "como trocar a foto no editor"}`)}"><source src="${esc(v.src)}" type="video/mp4">${v.webm ? `<source src="${esc(v.webm)}" type="video/webm">` : ""}${v.legendas ? `<track kind="subtitles" src="${esc(v.legendas)}" srclang="pt-BR" label="Português" default>` : ""}</video>
    <button type="button" class="dm-play" data-play><span class="dm-play-ic" aria-hidden="true"></span><span>${esc(convite)}</span></button>
  </div>`;
}
/* exemplos reais do kit (página da campanha): Stories, abertura e cena 1 do Reel, Dia 1 do calendário */
function amostrasHTML(campId) {
  const d = DEMOS[campId], tr = d.trechos, dia = tr.calendario[0], x1 = carrDoCat(campId, d.abertura.primeiroDia.carrossel);
  return `<article class="ak ak-story"><p class="ak-rot">Stories · tela ${tr.story.tela} de 3</p>
      <canvas width="1080" height="1920" data-ak-story role="img" aria-label="Tela de Stories: ${esc(tr.story.nome)}"></canvas>
      <p class="ak-nota">${esc(tr.story.adesivo)}. Você coloca o adesivo no Instagram.</p></article>
    <article class="ak ak-reel"><p class="ak-rot">Roteiro de Reel · ${esc(tr.reel.duracao)}</p><h3>${marc(tr.reel.nome)}</h3>
      <p><b>Abertura.</b> Grave: ${marc(tr.reel.abertura.filmar)}</p><p class="ak-fala">Fale: “${marc(tr.reel.abertura.fala)}”</p>
      <p><b>Cena 1.</b> Grave: ${marc(tr.reel.cena.filmar)}</p><p class="ak-nota">Texto na tela: “${marc(tr.reel.cena.texto)}”</p>
      <p class="ak-nota">Roteiro para você gravar no celular, com versão para quem prefere não aparecer.</p></article>
    <article class="ak ak-dia"><p class="ak-rot">Calendário · Dias 1 a ${tr.calendario.length}</p>
      <div class="ak-dia-in"><canvas width="1080" height="1350" data-ak-dia role="img" aria-label="Capa do carrossel ${esc(x1.nome)}"></canvas>
      <ul>${dia.pecas.map(pc => `<li>${marc(pc)}</li>`).join("")}</ul></div>
      <p><b>Preparar.</b> ${esc(d.abertura.primeiroDia.instrucao)}</p>
      <ul class="ak-dias">${tr.calendario.slice(1).map(x => `<li><b>Dia ${x.dia}</b> ${x.pecas.map(marc).join(" · ")}</li>`).join("")}</ul></article>`;
}
async function desenharAmostras(campId) {
  const d = DEMOS[campId]; if (!d) return;
  const cs = document.querySelector("[data-ak-story]"); if (cs) desenharExemplo(cs, { ...d.trechos.story, estilo: estiloOriginal(campId, { nivel: 1 }) }, { marca: marcaExemplo(campId, null) });
  const cd = document.querySelector("[data-ak-dia]"); if (!cd) return;
  const [p] = await Promise.all([pecasCat(campId, d.abertura.primeiroDia.carrossel), carregarFontes()]);
  if (cd.isConnected) desenharPeca(cd.getContext("2d"), p, 0, marcaExemplo(campId, p.x));
}
function montarCapasCampanhas(dentro = document) {
  dentro.querySelectorAll("img[data-capa-carr]:not([src])").forEach(img => { const [c, x] = img.dataset.capaCarr.split(":"); capaCat(c, x, +img.dataset.largura || 420).then(u => { if (u) img.src = u; }); });
}

/* ---------- folheador: as 4 telas de um carrossel, em tamanho de leitura ----------
   Abre por cima da página (galeria do início e catálogo). Mostra que o carrossel é 1 dos N do kit
   e que o preço é do kit inteiro; leva ao teste com a própria foto ou aos planos do kit. */
/* os 3 planos do kit em poucas linhas: preço e o que cada um entrega (folheador) */
function planosCurtos(tema) {
  const pl = [...SITE.planos].sort((a, b) => a.nivel - b.nivel);
  return `<div class="fl-planos"><p class="fl-planos-t">O preço é do kit inteiro</p>
    <ul>${pl.map(p => `<li class="${p.nivel === topoNivel ? "v" : ""}"><p class="fl-pl-cab"><b>${esc(p.nome)}</b><span class="num">${fmtBRL(p.preco)}</span></p>
      <p class="fl-pl-itens">${p.carrosseis} carrosséis · ${p.roteiros} roteiros de Reels · ${p.stories} sequências de Stories · ${esc(calPlano(p).expressa.toLowerCase())} (e o completo de ${esc(p.nivel === topoNivel ? "15 + 5 dias" : p.calendario)})</p></li>`).join("")}</ul></div>`;
}
function abrirFolheador(campId, carrId) {
  const c = CATALOGO[campId]; if (!c) return;
  const tema = temaPorId(SITE, campId), venda = aVenda(campId);
  guardado.set(COL_K, campId, ses);
  // na página inicial, quem sai do folheador para a campanha volta (botão voltar) para a galeria do seu negócio
  if (rota().tela === "inicio" && location.hash !== "#negocio") history.replaceState(null, "", "#negocio");
  document.querySelector(".fl")?.remove();
  document.body.insertAdjacentHTML("beforeend", `<dialog class="fl" aria-labelledby="fl-t">
    <div class="fl-cab"><div><p class="eyebrow">${esc(tema ? tema.nome : COLECOES[campId].nome)}</p><h2 id="fl-t" class="fl-t" data-fl-nome></h2></div>
      <button type="button" class="cv-x" data-fl-fechar aria-label="Fechar">×</button></div>
    <div class="fl-car" data-fl-car></div>
    <p class="fl-kit" data-fl-kit></p>
    <div class="fl-acoes">
      <a class="btn grande block" data-fl-testar href="#"><span>Testar com minha foto</span></a>
      ${venda ? `<a class="btn ghost block" href="#campanha/${campId}" data-fl-kit-link data-voltar-planos><span>Ver os ${SITE.planos.length} planos desta campanha</span></a>` : `<p class="hint">O kit desta coleção está em preparação. Os carrosséis já dá para testar grátis.</p>`}
    </div>
    ${venda ? planosCurtos(tema) : ""}
    <details class="fl-marca"><summary>Ver com o nome da minha marca</summary>
      <label class="campo"><span>O nome da sua marca</span><input data-fl-nome-marca maxlength="40" autocomplete="organization" enterkeyhint="done" placeholder="${esc(c.marca)}" value="${esc(nomeDigitado())}"></label></details>
    <div class="fl-outros"><p class="hint">Outros carrosséis deste kit</p><div class="fl-minis" data-fl-minis>${c.carrosseis.map(x => `<button type="button" class="fl-mini" data-fl-ir="${x.id}" aria-label="${esc(x.nome)}"><img data-capa-carr="${campId}:${x.id}" alt=""></button>`).join("")}</div></div>
  </dialog>`);
  const d = document.querySelector(".fl"), box = d.querySelector("[data-fl-car]"), inp = d.querySelector("[data-fl-nome-marca]");
  let car = null, atual = carrId, espera = 0;
  const mostrar = id => {
    const x = carrDoCat(campId, id) || c.carrosseis[0]; atual = x.id; car && car.destruir();
    const nivel = x.nivel, n = c.carrosseis.length, pos = c.carrosseis.indexOf(x) + 1;
    d.querySelector("[data-fl-nome]").textContent = x.nome;
    d.querySelector("[data-fl-kit]").innerHTML = venda
      ? `Carrossel ${pos} de ${n} do kit${nivel > 1 ? `, no ${esc(GRUPOS.find(g => g[0] === nivel)[2])}` : ""}.`
      : `Carrossel ${pos} de ${n} desta coleção.`;
    d.querySelector("[data-fl-testar]").href = `#testar/${campId}/${x.id}`;
    d.querySelectorAll("[data-fl-ir]").forEach(b => b.setAttribute("aria-current", String(b.dataset.flIr === x.id)));
    d.dataset.carrossel = x.id;
    car = montarCarrossel(box, null, { telas: x.telas.map((_, i) => telaCat(campId, x, i)), marca: (inp.value || "").trim() || marcaExemplo(campId, x) });
  };
  inp.addEventListener("input", () => { if (ses) guardado.set(NOME_K, inp.value, ses); clearTimeout(espera); espera = setTimeout(() => mostrar(atual), 500); });
  d.addEventListener("click", e => {
    if (e.target === d || e.target.closest("[data-fl-fechar]")) { d.close(); return; }
    const b = e.target.closest("[data-fl-ir]"); if (b) { mostrar(b.dataset.flIr); d.querySelector(".fl-car").scrollIntoView({ block: "nearest" }); return; }
    if (e.target.closest("a[href]")) d.close();
  });
  d.addEventListener("close", () => { car && car.destruir(); d.remove(); });
  mostrar(carrId); montarCapasCampanhas(d);
  d.showModal(); d.querySelector(".fl-car .carrossel")?.focus({ preventScroll: true });
}

/* ---------- montagem da página inicial ---------- */
const FAIXA_K = "nna-faixa";
function montarInicio() {
  const raiz = $(".ab3"), neg = $("#negocio"); if (!raiz || !neg) return null;
  const ac = new AbortController();
  // ao voltar: a faixa da galeria volta para onde estava (ou para a coleção aberta por último)
  const rolarAColecao = () => { const f = neg.querySelector("[data-gl-faixa]"); if (!f) return;
    const pos = JSON.parse(guardado.get(FAIXA_K, "null", ses) || "null");
    if (pos && pos.seg === estado.publico) { f.scrollLeft = pos.x; return; }
    const id = guardado.get(COL_K, "", ses), b = id && f.querySelector(`[data-folhear^="${id}:"]`);
    if (b) f.scrollLeft = b.parentElement.offsetLeft - f.offsetLeft - 16; };
  const guardarFaixa = () => { const f = neg.querySelector("[data-gl-faixa]"); if (f) guardado.set(FAIXA_K, JSON.stringify({ seg: estado.publico, x: Math.round(f.scrollLeft) }), ses); };
  function trocar(novo) {
    if (!publicoPorId(SITE, novo)) return;
    const mudou = novo !== estado.publico;
    estado.publico = novo; guardado.set("nna-publico", novo);
    document.querySelectorAll("[data-seg]").forEach(b => b.setAttribute("aria-checked", String(b.dataset.seg === novo)));
    document.querySelectorAll("[data-seg-kits]").forEach(b => b.setAttribute("aria-checked", String(b.dataset.segKits === novo)));
    if (!mudou) return;
    const t = colecaoDoInicio(novo); neg.dataset.seg = novo;
    const g = neg.querySelector("[data-gl-inicio]"); g.innerHTML = galeriaInicio(novo); montarCapasCampanhas(g); guardarFaixa();
    document.querySelectorAll("[data-demo-link]").forEach(a => a.setAttribute("href", `#demonstracao/${t.id}`));
    const ph = $("[data-planos-home]"); if (ph) { ph.innerHTML = tabelaPlanos(t, { home: true }); montarCapasCampanhas(ph); }
    // a nova seleção começa na primeira capa
    const f = neg.querySelector("[data-gl-faixa]"); if (f) f.scrollLeft = 0; guardarFaixa(); setas();
  }
  /* setas do computador (← →): só quando há mais capas do que cabem; uma campanha por clique */
  const faixa = () => neg.querySelector("[data-gl-faixa]"), fino = matchMedia("(hover:hover) and (pointer:fine)");
  function setas() {
    const f = faixa(), s = neg.querySelector("[data-gl-setas]"); if (!f || !s) return;
    const max = f.scrollWidth - f.clientWidth; s.hidden = !(fino.matches && max > 2);
    s.querySelector('[data-gl-seta="-1"]').disabled = f.scrollLeft <= 2;
    s.querySelector('[data-gl-seta="1"]').disabled = f.scrollLeft >= max - 2;
  }
  neg.addEventListener("click", e => { const b = e.target.closest("[data-gl-seta]"); if (!b) return; const f = faixa(), it = f && f.firstElementChild; if (!it) return;
    const passo = it.getBoundingClientRect().width + parseFloat(getComputedStyle(f).columnGap || 0);
    f.scrollBy({ left: +b.dataset.glSeta * passo, behavior: calmo() ? "auto" : "smooth" }); }, { signal: ac.signal });
  addEventListener("resize", setas, { signal: ac.signal });
  /* deslizar a galeria não abre uma campanha por engano: um toque que andou (ou que para a faixa ainda em movimento) não conta */
  let p0 = null, andou = false, rolouEm = 0;
  neg.addEventListener("pointerdown", e => { if (!e.target.closest("[data-gl-faixa]")) return; p0 = [e.clientX, e.clientY]; andou = Date.now() - rolouEm < 120; }, { capture: true, signal: ac.signal });
  neg.addEventListener("pointermove", e => { if (p0 && Math.hypot(e.clientX - p0[0], e.clientY - p0[1]) > 10) andou = true; }, { capture: true, signal: ac.signal });
  neg.addEventListener("click", e => { if (!e.target.closest("[data-gl-faixa] [data-folhear]")) return; if (andou) { e.preventDefault(); e.stopPropagation(); } p0 = null; andou = false; }, { capture: true, signal: ac.signal });
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-seg], [data-seg-kits]"); if (b) { trocar(b.dataset.seg || b.dataset.segKits); return; }
  }, { signal: ac.signal });
  neg.addEventListener("keydown", e => { const b = e.target.closest(".seg [data-seg]"); if (!b || !/Arrow(Left|Right|Up|Down)/.test(e.key)) return; e.preventDefault();
    const ids = SITE.publicos.map(p => p.id), nx = ids[(ids.indexOf(estado.publico) + 1) % ids.length]; trocar(nx); neg.querySelector(`.seg [data-seg="${nx}"]`).focus(); }, { signal: ac.signal });
  neg.addEventListener("scroll", e => { if (e.target.matches && e.target.matches("[data-gl-faixa]")) { rolouEm = Date.now(); setas(); clearTimeout(guardarFaixa.t); guardarFaixa.t = setTimeout(guardarFaixa, 150); } }, { capture: true, signal: ac.signal });
  // "Conheça a Eduarda" pelo rodapé ou pelo menu: a apresentação já abre
  if (rota().ancora === "quem-somos") { const d = $("[data-quem]"); if (d) d.open = true; }
  const volta = montarVolta(raiz.querySelector(".ab-vp"), ac.signal);
  const leque = montarLeque(raiz.querySelector("[data-leque]"), ac.signal);
  requestAnimationFrame(() => { rolarAColecao(); setas(); });
  return { destruir: () => { ac.abort(); volta.parar(); leque && leque.parar(); } };
}
/* leque da abertura: 3 capas à vista (a da frente maior); deslizar ou tocar numa capa de lado traz ela para a frente;
   tocar na da frente folheia o carrossel. Entrada breve: as capas saem juntas e abrem em leque. */
function montarLeque(lq, sinal) {
  if (!lq) return null;
  const capas = [...lq.querySelectorAll("[data-lq]")], n = capas.length;
  let frente = +lq.dataset.frente || 0, x0 = null, y0 = 0, arrastou = false, t = 0;
  const pos = i => { let d = i - frente; if (d > n / 2) d -= n; if (d < -n / 2) d += n; return d; };
  function arrumar() {
    capas.forEach((b, i) => { const d = pos(i); b.style.setProperty("--d", d); b.dataset.pos = Math.abs(d) > 1 ? "fora" : d === 0 ? "frente" : "lado";
      b.tabIndex = Math.abs(d) > 1 ? -1 : 0; b.setAttribute("aria-hidden", String(Math.abs(d) > 1));
      b.setAttribute("aria-label", `${d === 0 ? "Folhear" : "Trazer para a frente"}: ${b.dataset.nome || b.getAttribute("aria-label").replace(/^(Folhear|Trazer para a frente): /, "")}`); });
    lq.dataset.frente = frente;
  }
  capas.forEach(b => { b.dataset.nome = b.getAttribute("aria-label"); });
  const ir = d => { frente = (frente + d + n) % n; arrumar(); };
  arrumar();
  if (!calmo()) { lq.classList.add("junto"); t = setTimeout(() => requestAnimationFrame(() => lq.classList.remove("junto")), 120); }
  lq.addEventListener("pointerdown", e => { x0 = e.clientX; y0 = e.clientY; arrastou = false; }, { signal: sinal });
  lq.addEventListener("pointerup", e => { if (x0 == null) return; const dx = e.clientX - x0, dy = e.clientY - y0; x0 = null;
    if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy)) { arrastou = true; ir(dx < 0 ? 1 : -1); } }, { signal: sinal });
  lq.addEventListener("pointercancel", () => { x0 = null; }, { signal: sinal });
  lq.addEventListener("click", e => {
    const b = e.target.closest("[data-lq]"); if (!b) return;
    if (arrastou) { arrastou = false; return; }
    const d = pos(+b.dataset.lq);
    if (d === 0) { const [c, x] = b.querySelector("img").dataset.capaCarr.split(":"); abrirFolheador(c, x); }
    else ir(d);
  }, { signal: sinal });
  lq.addEventListener("keydown", e => { if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); ir(e.key === "ArrowRight" ? 1 : -1); capas[frente].focus(); } }, { signal: sinal });
  return { parar: () => clearTimeout(t) };
}
/* vídeo: parado na capa; o botão toca do início, com som e os controles do aparelho (pausa, avanço, volume) */
function montarVideo(sinal) {
  const box = $("[data-video-box]"), vd = box && box.querySelector("video"), bt = box && box.querySelector("[data-play]"); if (!vd || !bt) return null;
  vd.addEventListener("click", () => { if (!vd.controls) bt.click(); }, { signal: sinal });
  bt.addEventListener("click", () => {
    vd.controls = true; vd.muted = false; bt.hidden = true; box.classList.add("tocando");
    try { vd.currentTime = 0; } catch {}
    Promise.resolve(vd.play()).catch(() => { bt.hidden = false; toast("Não foi possível tocar o vídeo neste navegador."); });
  }, { signal: sinal });
  vd.addEventListener("ended", () => { bt.hidden = false; vd.controls = false; box.classList.remove("tocando"); vd.load(); }, { signal: sinal });
  return vd;
}
/* desenha um laço à mão por fora da palavra, com um ponto cereja na ponta do traço */
function montarVolta(caixa, sinal) {
  const svg = caixa.querySelector("svg"), traco = svg.querySelector(".ab-traco"), ponto = svg.querySelector(".ab-ponto"), em = caixa.querySelector("em");
  let raf = 0, feito = false;
  function caminho() {
    // laço mais largo que alto: passa por fora do "v", do "p" e do "t", e cruza só os cantos vazios
    const r = em.getBoundingClientRect(), c = caixa.getBoundingClientRect(), vw = document.documentElement.clientWidth;
    const folga = Math.max(4, Math.min(r.height * .5, r.left - 3, vw - r.right - 3));
    const rx = r.width / 2 + folga, ry = r.height * .8, m = 12;
    svg.setAttribute("width", 2 * rx + 2 * m); svg.setAttribute("height", 2 * ry + 2 * m);
    svg.style.left = `${r.left - c.left + r.width / 2 - rx - m}px`; svg.style.top = `${r.top - c.top + r.height / 2 - ry - m}px`;
    const cx = rx + m, cy = ry + m, a0 = Math.PI * 1.1, volta = Math.PI * 2 * 1.06, pts = [];
    for (let k = 0; k <= 96; k++) { const f = k / 96, a = a0 + volta * f, w = 1 + .02 * Math.sin(3 * a + .6), sobe = 1 + .05 * f;
      pts.push([cx + rx * w * Math.cos(a) * (1 + .015 * f), cy + ry * w * sobe * Math.sin(a) - 3 * f]); }
    traco.setAttribute("d", "M" + pts.map(p => p.map(v => v.toFixed(1)).join(" ")).join(" L"));
    return traco.getTotalLength();
  }
  function desenhar(anim) {
    cancelAnimationFrame(raf);
    const L = caminho(); traco.style.strokeDasharray = `${L}`;
    const pos = k => { const q = traco.getPointAtLength(L * k); ponto.setAttribute("cx", q.x); ponto.setAttribute("cy", q.y); traco.style.strokeDashoffset = `${L * (1 - k)}`; };
    if (!anim) { pos(1); return; }
    const t0 = performance.now(), dur = 1000, io = x => x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
    const passo = agora => { const k = Math.min(1, (agora - t0) / dur); pos(io(k)); if (k < 1) raf = requestAnimationFrame(passo); else { feito = true; caixa.dataset.volta = "1"; } };
    raf = requestAnimationFrame(passo);
  }
  const iniciar = () => { if (calmo()) { desenhar(false); feito = true; caixa.dataset.volta = "1"; } else desenhar(true); };
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => setTimeout(iniciar, 250));
  addEventListener("resize", () => { if (feito || calmo()) desenhar(false); }, { signal: sinal });
  return { parar: () => cancelAnimationFrame(raf) };
}

/* ---------- campanha ---------- */
/* de que época a página fala: o kit da virada é de Ano-Novo; depois de 24/12 os outros viram "fim de ano" */
const epocaDosPosts = tema => tema.id === "looks-para-a-virada" ? "Ano-Novo" : fase().id === "natal" ? "Natal" : "fim de ano";
function viewCampanha(id) {
  const tema = temaPorId(SITE, id), demo = DEMOS[id];
  if (!tema || tema.status !== "disponivel" || !demo) return `<section class="wrap topo-pag"><h1>Em preparação</h1><p class="lede">Este tema ainda não está pronto.</p><a class="btn" href="#campanhas">Ver campanhas</a></section>`;
  return `
  <section class="wrap camp-top">
    <p class="eyebrow">Kit de ${epocaDosPosts(tema)} · ${tema.publico === "loja" ? "para lojistas" : "para prestadoras de serviço"}</p>
    <h1>${esc(tema.nome)}</h1>
    <p class="camp-linha">Posts de ${epocaDosPosts(tema)} prontos para ${tema.publico === "loja" ? "a sua loja" : "o seu serviço"}: você troca a foto, o nome e o preço pelo celular.</p>
    <div class="acoes camp-acoes"><a class="btn grande" href="#testar/${tema.id}"><span>Testar grátis com minha foto</span></a><button type="button" class="btn grande ghost" data-ir-planos><span>Ver planos</span></button></div>
    <p class="camp-oferta"><b>${esc(ofertaKit())}</b> <span>O preço é do kit inteiro: carrosséis, roteiros de Reels, Stories e calendário.</span></p>
    <div class="previa" id="previa">
      <div class="prev-abas" role="tablist" aria-label="Formato">${[["carrossel", "Carrossel"], ["stories", "Stories"], ["reel", "Reel"]].map(([k, n], i) => `<button type="button" role="tab" data-aba-prev="${k}" aria-selected="${i === 0}">${n}</button>`).join("")}</div>
      <div id="carrossel" data-painel-prev="carrossel"></div>
      <div id="formatos" class="demo" data-painel-prev="formatos" hidden></div>
      <p class="prod-rot" id="prod-rot">${tema.publico === "loja" ? "Produtos de exemplo" : "Serviços de exemplo"} <span>· toque para ver no post</span></p>
      <div class="prod-mini" role="radiogroup" aria-labelledby="prod-rot">${demo.produtos.map((p, i) => `<button type="button" role="radio" class="pm" data-pm="${i}" aria-checked="${i === 0}"><img src="${esc(p.foto)}" alt=""><span><b>${esc(p.nome)}</b><small>${esc(p.preco)}</small></span></button>`).join("")}</div>
    </div>
    ${CATALOGO[tema.id] ? `<p class="ver-galeria"><a href="#galeria/${tema.id}">Folhear os ${CATALOGO[tema.id].carrosseis.length} carrosséis deste kit →</a></p>` : ""}
  </section>
  <section class="wrap amostras-sec" id="exemplos" aria-labelledby="ex-t">
    <h2 id="ex-t" class="h2-sec">Tirado do kit</h2>
    <p class="hint">Exemplos reais do que vem junto com os carrosséis: Stories, roteiros de Reels e calendário.</p>
    <div class="ab-amostras">${amostrasHTML(tema.id)}</div>
  </section>
  ${secaoPlanos(tema)}
  <section class="wrap bloco" id="kit-sec">${verTudo(demo, planoAtual(), { tema })}${conviteGestao()}</section>
  <div class="barra-planos fora" data-barra-planos><p><b>Kits a partir de ${menorPreco}</b><span>pagamento único</span></p><button type="button" class="btn sm" data-ir-planos>Ver planos</button></div>`;
}
/* barra fixa do celular na página da campanha: o preço do kit e "Ver planos"; some quando a tabela dos planos está à vista */
function montarBarraPlanos() {
  const barra = $("[data-barra-planos]"), alvo = $("#planos"); if (!barra || !alvo || !("IntersectionObserver" in window)) return null;
  // aparece enquanto a pessoa olha os exemplos do kit (entre o topo e os planos); some nos planos e no resto
  const ex = $("#exemplos"), vistos = new Set();
  const io = new IntersectionObserver(es => { es.forEach(e => e.isIntersecting ? vistos.add(e.target) : vistos.delete(e.target)); barra.classList.toggle("fora", !(vistos.has(ex) && !vistos.has(alvo))); }, { threshold: 0, rootMargin: "0px 0px -90px 0px" });
  [alvo, ex].filter(Boolean).forEach(el => io.observe(el));
  return { destruir: () => io.disconnect() };
}
/* troca de plano sem redesenhar a página (mantém carrossel, Reel e Stories onde estão) */
function aplicarPlano(id, foco) {
  const p = planoPorId(SITE, id), cmp = document.querySelector(".cv-folha[open] [data-cmp]") || $("[data-cmp]");
  if (!p || !cmp) return;
  const tema = temaPorId(SITE, cmp.dataset.cmp), demo = DEMOS[tema.id], home = cmp.hasAttribute("data-cmp-home");
  estado.plano = p.id; if (ses) guardado.set("nna-plano", p.id, ses);
  cmp.querySelectorAll("[data-plano]").forEach(el => { const on = el.dataset.plano === p.id; el.classList.toggle("on", on); el.setAttribute("aria-checked", String(on)); el.tabIndex = on ? 0 : -1; if (on && foco) el.focus(); });
  cmp.querySelectorAll("[data-col]").forEach(el => el.classList.toggle("on", el.dataset.col === p.id));
  cmp.querySelector(".cmp-faixa")?.style.setProperty("--c", SITE.planos.indexOf(p) + 1);
  cmp.querySelectorAll("[data-escolher-plano]").forEach(b => { b.hidden = b.dataset.escolherPlano === p.id; });
  cmp.querySelector("#pl-escolhido").outerHTML = resumoPlano(tema, p);
  cmp.querySelector("#pl-botao").innerHTML = botaoPlano(tema, p, home);
  const kit = $("#kit"), aberto = kit && kit.open;
  if (kit && !home) { kit.outerHTML = verTudo(demo, p, { tema }); if (aberto) $("#kit").open = true; }
}

/* ---------- convite para comprar, no teste grátis ----------
   Aparece uma vez por sessão em cada momento: logo depois da 1ª foto própria e depois de baixar as telas.
   Os três planos, com o Natal Completo (o degrau de R$ 50) recomendado e marcado, se nenhum plano foi escolhido antes. */
function abrirConvite(tema, tipo) {
  if (!tema || tema.status !== "disponivel" || !CATALOGO[tema.id]) return;
  const k = `nna-convite-${tipo}:${tema.id}`;
  if (guardado.get(k, "", ses) || document.querySelector(".cv-folha[open]")) return;
  guardado.set(k, "1", ses);
  const p = planoAtual(), titulo = tipo === "baixar" ? "Suas telas de teste saíram com a marca AMOSTRA" : "Ficou bom com a sua foto?";
  document.querySelector(".cv-folha")?.remove();
  document.body.insertAdjacentHTML("beforeend", `<dialog class="cv-folha" aria-labelledby="cv-t">
    <div class="cv-cab"><div><p class="eyebrow">${esc(tema.nome)}</p><h2 id="cv-t" class="sub-t">${esc(titulo)}</h2></div>
      <button type="button" class="cv-x" data-cv-fechar aria-label="Fechar">×</button></div>
    <p class="cv-txt">No kit, todas as telas saem <b>sem marca-d'água</b>, e você recebe também os roteiros de Reels, os Stories, as mensagens e o calendário.</p>
    ${blocoCupom(tema)}
    ${tabelaPlanos(tema)}
    <button type="button" class="btn ghost block" data-cv-fechar>Continuar editando</button>
  </dialog>`);
  const d = document.querySelector(".cv-folha");
  d.addEventListener("click", e => { if (e.target === d || e.target.closest("[data-cv-fechar]")) d.close(); });
  d.addEventListener("close", () => d.remove());
  montarCapasCampanhas(d);
  d.showModal(); d.querySelector(".cv-x").focus();
}

/* ---------- cupom em troca do WhatsApp (convite do teste grátis) ---------- */
function cupomOk(c, k) {
  return `<p class="cv-cupom-ok" role="status">Seu cupom: <b>${esc(k)}</b> · ${c.desconto}% de desconto${ateTexto(c)}. Ele já entra sozinho no pedido.</p>`;
}
function blocoCupom(tema) {
  const c = cupomAtivo(SITE); if (!c) return "";
  if (meuCupom()) return cupomOk(c, meuCupom());
  return `<form class="cv-cupom" data-lead data-camp="${tema.id}" novalidate>
    <p class="cv-cupom-t"><b>Ganhe ${c.desconto}% de desconto</b> no kit. Deixe seu WhatsApp e o cupom aparece na hora.</p>
    <label class="campo"><span>Nome da sua loja ou do seu trabalho</span><input name="loja" autocomplete="organization" maxlength="60" required></label>
    <label class="campo"><span>WhatsApp com DDD</span><input name="whatsapp" type="tel" inputmode="tel" autocomplete="tel" maxlength="20" placeholder="(55) 99999-9999" required></label>
    <label class="cv-aceite"><input type="checkbox" name="aceite"> <span>Aceito receber mensagens da POSTAGI no WhatsApp.</span></label>
    <p class="pg-erro" role="alert" hidden></p>
    <button class="btn block" type="submit"><span>Quero meu cupom de ${c.desconto}%</span></button>
  </form>`;
}
async function enviarLead(form) {
  const erro = form.querySelector(".pg-erro"), btn = form.querySelector("button[type=submit]"), f = new FormData(form);
  const falha = m => { erro.textContent = m; erro.hidden = false; btn.disabled = false; btn.classList.remove("carregando"); };
  const loja = String(f.get("loja") || "").trim(), whatsapp = String(f.get("whatsapp") || "").trim();
  if (loja.length < 2) return falha("Escreva o nome da sua loja ou do seu trabalho.");
  if (!whatsappValido(whatsapp)) return falha("Confira o WhatsApp, com DDD.");
  if (!f.get("aceite")) return falha("Marque que aceita receber mensagens da POSTAGI para receber o cupom.");
  erro.hidden = true; btn.disabled = true; btn.classList.add("carregando");
  try {
    const r = await fetch("/api/lead", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ loja, whatsapp, campanha: form.dataset.camp, aceite: true, origem: origemDaVisita() }) });
    const d = await r.json().catch(() => ({}));
    if (!r.ok || !d.cupom) return falha(d.erro || "Não deu certo agora. Tente de novo em instantes.");
    guardado.set(CUPOM_K, d.cupom.codigo);
    form.outerHTML = cupomOk(cupomAtivo(SITE) || d.cupom, d.cupom.codigo);
  } catch { falha("Sem conexão. Tente de novo em instantes."); }
}

/* ---------- revisão do pedido (modo de testes) ---------- */
function viewPedido(id, planoId) {
  const tema = temaPorId(SITE, id), plano = planoPorId(SITE, planoId), demo = DEMOS[id];
  if (!tema || !plano || !demo || tema.status !== "disponivel") return `<section class="wrap topo-pag"><h1>Pedido indisponível</h1><a class="btn" href="#campanhas">Ver campanhas</a></section>`;
  const c = estadoCompra(tema, plano, SITE), checkout = c.checkout || c.href;
  const extras = plano.nivel >= 2 ? [`Temas extras: ${demo.extras.join(", ")}`] : [];
  const virada = plano.nivel >= 3 ? [`Réveillon: ${demo.reveillon.join(", ")}`] : [];
  return `
  <section class="wrap topo-pag pedido">
    <a class="link voltar" href="#campanha/${tema.id}" data-voltar-planos>← Trocar de plano</a>
    <p class="eyebrow">Revisão do pedido</p>
    <h1>Confira antes de pagar</h1>
    <div class="recibo" data-pedido="${tema.id}/${plano.id}">
      <div class="rc-linha"><span><small>Kit da coleção</small><b>${esc(tema.nome)}</b><small>${tema.publico === "loja" ? "Para lojistas" : "Para prestadoras de serviço"}</small></span></div>
      <div class="rc-linha rc-plano"><span><small>Plano</small><b>${esc(plano.nome)}</b></span><b class="num">${fmtBRL(plano.preco)}</b></div>
      <ul class="rc-itens">${[...entregasDoPlano(plano, fase()), ...extras, ...virada].map(a => `<li>${esc(a)}</li>`).join("")}</ul>
      ${totaisPedido(plano, meuCupom())}
    </div>
    ${SITE.pagamento === "infinitepay" ? formPagamento(tema, plano) : `
    <p class="aviso-pedido" role="note"><b>Nenhum pagamento foi feito.</b> Esta tela só mostra o pedido. O pagamento acontece no próximo passo e o acesso é liberado depois da confirmação.</p>
    ${checkout ? `<a class="btn grande block" href="${esc(checkout)}" target="_blank" rel="noopener" data-checkout><span>Continuar para o pagamento · <span class="nw">${fmtBRL(plano.preco)}</span></span></a>` : `<p class="aviso">O checkout ainda não foi configurado.</p>`}`}
  </section>`;
}

/* linhas de desconto e total do recibo (o servidor recalcula o valor cobrado com as mesmas regras) */
function totaisPedido(plano, codigo) {
  const c = cupomValido(SITE, codigo), total = centavosComCupom(plano, SITE, codigo) / 100;
  return `<div data-totais-pedido>${c ? `<div class="rc-desc"><span>Cupom ${esc(normalizarCupom(codigo))} · ${c.desconto}%</span><b class="num">− ${fmtBRL(plano.preco - total)}</b></div>` : ""}
      <div class="rc-total"><span>Total</span><b class="num">${fmtBRL(total)}</b></div></div>`;
}
function atualizarCupomPedido(form) {
  const plano = planoPorId(SITE, form.dataset.planoPedido), campo = form.querySelector("[name=cupom]"), k = normalizarCupom(campo.value);
  const ok = !k || cupomValido(SITE, k), dica = form.querySelector("[data-cupom-dica]");
  dica.textContent = !k ? "" : ok ? `${cupomValido(SITE, k).desconto}% de desconto aplicado.` : "Este cupom não vale. Confira as letras ou deixe o campo vazio.";
  dica.classList.toggle("erro", !ok);
  const tot = $("[data-totais-pedido]"); if (tot) tot.outerHTML = totaisPedido(plano, ok ? k : "");
  const nw = form.querySelector("button[type=submit] .nw"); if (nw && !form.querySelector("[data-pg-teste]")) nw.textContent = fmtBRL(centavosComCupom(plano, SITE, ok ? k : "") / 100);
}

/* ---------- pagamento (InfinitePay): e-mail do acesso → link de pagamento gerado no servidor ---------- */
const ajudaWhatsApp = msg => linkContato(SITE.whatsappVendas, msg) || "";
const acessoTexto = () => prazoAcesso(SITE.acessoDias || 365);
/* o que a pessoa precisa saber antes de pagar, logo acima do botão */
const garantiasHTML = () => `<ul class="pd-garantias">
    <li>Acesso por ${acessoTexto()}, a contar da compra</li>
    <li>Pagamento na página segura da InfinitePay</li></ul>`;
function formPagamento(tema, plano) {
  const ajuda = ajudaWhatsApp(`Olá! Tenho uma dúvida sobre a compra de ${tema.nome} (${plano.nome}).`);
  return `<form class="pg-form" hidden data-pagar data-camp="${tema.id}" data-plano-pedido="${plano.id}" novalidate>
    <div class="pd-acesso"><h2 class="pd-acesso-t">Como você recebe o acesso</h2>
      <ol class="pd-passos"><li>Informe o e-mail que vai receber o acesso.</li><li>Pague com <b>Pix</b> ou cartão na página segura da InfinitePay.</li><li>Assim que o pagamento é confirmado, o botão <b>Abrir minha campanha</b> aparece na tela e o link de acesso chega no seu e-mail.</li></ol></div>
    <label class="campo"><span>E-mail que vai receber o acesso</span><input type="email" name="email" autocomplete="email" inputmode="email" required maxlength="120" placeholder="voce@email.com"></label>
    <label class="campo"><span>Confirme o e-mail</span><input type="email" name="confirmacao" autocomplete="off" inputmode="email" required maxlength="120" placeholder="digite de novo"></label>
    <label class="campo campo-cnpj"><span>CNPJ para a nota fiscal <small>(opcional)</small></span><input type="text" name="cnpj" inputmode="numeric" autocomplete="off" maxlength="18" placeholder="Só se você compra como empresa"></label>
    ${cupomAtivo(SITE) ? `<label class="campo campo-cupom"><span>Cupom de desconto <small>(opcional)</small></span><input type="text" name="cupom" autocomplete="off" autocapitalize="characters" maxlength="30" value="${esc(meuCupom())}" data-cupom-campo><small class="cupom-dica" data-cupom-dica aria-live="polite">${meuCupom() ? `${cupomAtivo(SITE).desconto}% de desconto aplicado.` : ""}</small></label>` : ""}
    <p class="pg-erro" role="alert" hidden></p>
    ${garantiasHTML()}
    <button class="btn grande block" type="submit"><span>Continuar para o pagamento · <span class="nw">${fmtBRL(centavosComCupom(plano, SITE, meuCupom()) / 100)}</span></span></button>
    <p class="pg-termos">Ao continuar, você concorda com os <a href="#termos">Termos, trocas e privacidade</a>.</p>
    <p class="pg-metodos" data-pg-metodos>Você paga na página segura do provedor de pagamento e volta para cá.</p>
    <p class="aviso-pedido" role="note">Compra única, sem mensalidade. O e-mail chega mesmo se você fechar esta página depois de pagar.</p>
    ${ajuda ? `<p class="hint">Dúvidas? <a href="${esc(ajuda)}" target="_blank" rel="noopener">Fale com a gente no WhatsApp</a>.</p>` : ""}
  </form>`;
}
/* o pagamento online só aparece se o servidor estiver configurado; senão, a compra segue pelo WhatsApp */
async function prepararPagamento() {
  const f = $(".pg-form"); if (!f) return;
  let ativo = false;
  let provedor = null;
  let teste = 0;
  try { const r = await fetch("/api/pedido", { cache: "no-store" }); const d = r.ok ? await r.json() : {}; ativo = d.ativo === true; provedor = d.provedor; teste = +d.testeCentavos || 0; } catch {}
  if (ativo) {
    if (teste) { // prévia: compra real de teste com valor baixo
      f.insertAdjacentHTML("afterbegin", `<p class="aviso" data-pg-teste><b>Prévia de teste:</b> este pedido cobra <b>${fmtBRL(teste / 100)}</b> de verdade, no lugar do preço do plano. Depois, estorne pelo app da InfinitePay.</p>`);
      f.querySelector("button[type=submit] .nw").textContent = fmtBRL(teste / 100);
    }
    const m = f.querySelector("[data-pg-metodos]");
    if (m) m.innerHTML = provedor === "ipg" ? "Você paga na <b>página segura do Sicredi</b> e volta para cá. Os dados do cartão não passam pelo nosso site." : "<b>Pix</b> na hora, ou cartão de crédito. Você paga na página segura da InfinitePay e volta para cá.";
    if (provedor === "ipg") { const pa = f.querySelector(".pd-passos li:nth-child(2)"); if (pa) pa.innerHTML = "Pague com cartão na página segura do Sicredi."; }
    f.hidden = false; return;
  }
  const tema = temaPorId(SITE, f.dataset.camp), plano = planoPorId(SITE, f.dataset.planoPedido);
  const w = ajudaWhatsApp(String(SITE.mensagemCompra || "").replaceAll("{campanha}", tema.nome).replaceAll("{plano}", plano.nome).replaceAll("{preco}", fmtBRL(plano.preco)));
  // sem pagamento online no servidor: segue pelo WhatsApp, se o número estiver confirmado; senão, diz o que fazer
  f.outerHTML = w ? `<p class="aviso-pedido" role="note"><b>Nenhum pagamento foi feito.</b> O pedido é finalizado pelo WhatsApp: a equipe POSTAGI confirma o pagamento e envia o seu link de acesso.</p>
    <a class="btn grande block" href="${esc(w)}" target="_blank" rel="noopener" data-checkout><span>Continuar pelo WhatsApp · <span class="nw">${fmtBRL(plano.preco)}</span></span></a>`
    : `<p class="aviso" role="note" data-sem-pagamento><b>O pagamento online não está disponível agora.</b> Nada foi cobrado. Tente de novo em alguns minutos.</p>`;
}
async function enviarPedido(form) {
  const erro = form.querySelector(".pg-erro"), btn = form.querySelector("button[type=submit]"), f = new FormData(form);
  const email = String(f.get("email") || "").trim(), confirmacao = String(f.get("confirmacao") || "").trim();
  const falha = m => { erro.innerHTML = m; erro.hidden = false; btn.disabled = false; btn.classList.remove("carregando"); };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return falha("Confira o e-mail: é por ele que o acesso chega.");
  if (email.toLowerCase() !== confirmacao.toLowerCase()) return falha("Os dois e-mails não são iguais.");
  const cnpj = String(f.get("cnpj") || "").trim();
  if (cnpj && !cnpjValido(cnpj)) return falha("Confira o CNPJ: os números não conferem. Se não precisa de nota como empresa, deixe o campo vazio.");
  const cupom = normalizarCupom(f.get("cupom"));
  if (cupom && !cupomValido(SITE, cupom)) return falha("Este cupom não vale. Confira as letras ou deixe o campo vazio.");
  erro.hidden = true; btn.disabled = true; btn.classList.add("carregando");
  try {
    const r = await fetch("/api/pedido", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ campanha: form.dataset.camp, plano: form.dataset.planoPedido, email, confirmacao, cnpj: cnpj ? cnpjFormatado(cnpj) : "", cupom, origem: origemDaVisita() }) });
    const d = await r.json().catch(() => ({}));
    if (!r.ok || (!d.url && !d.formulario)) {
      const tema = temaPorId(SITE, form.dataset.camp), plano = planoPorId(SITE, form.dataset.planoPedido), w = ajudaWhatsApp(`Olá! Quero comprar ${tema.nome} no plano ${plano.nome}, por ${fmtBRL(plano.preco)}.`);
      return falha(`${esc(d.erro || "Não foi possível iniciar o pagamento.")}${r.status >= 500 && w ? ` <a href="${esc(w)}" target="_blank" rel="noopener">Fale com a gente no WhatsApp</a> para comprar agora.` : ""}`);
    }
    guardado.set("nna-pedido", JSON.stringify({ pedido: d.pedido, campanha: form.dataset.camp, plano: form.dataset.planoPedido }));
    { const t = temaPorId(SITE, form.dataset.camp), pl = planoPorId(SITE, form.dataset.planoPedido);
      // Pixel: foi para o pagamento (antes de sair do site; um instante para o envio sair)
      if (px("InitiateCheckout", { value: (d.resumo && d.resumo.valor ? d.resumo.valor / 100 : pl.preco), currency: "BRL", content_ids: [t.id], content_name: `${t.nome} · ${pl.nome}`, content_type: "product", num_items: 1 })) await new Promise(ok => setTimeout(ok, 350)); }
    if (d.formulario) { // IPG do Sicredi: envia o formulário assinado pelo servidor para a página segura de pagamento
      const ipg = document.createElement("form"); ipg.method = "post"; ipg.action = d.formulario.acao; ipg.hidden = true;
      for (const [k, v] of Object.entries(d.formulario.campos)) { const i = document.createElement("input"); i.type = "hidden"; i.name = k; i.value = v; ipg.appendChild(i); }
      document.body.appendChild(ipg); ipg.submit(); return;
    }
    location.href = d.url;
  } catch { falha("Sem conexão. Tente de novo em instantes."); }
}

/* ---------- volta da InfinitePay: confere no servidor e libera ---------- */
function viewRetorno() {
  return `<section class="wrap topo-pag retorno" id="retorno" aria-live="polite">
    <p class="eyebrow">Pagamento</p><h1 data-rt-titulo>Confirmando seu pagamento…</h1>
    <div data-rt-corpo><p class="lede">Isso leva só alguns segundos.</p></div></section>`;
}
function montarRetorno() {
  const q = new URLSearchParams((location.hash.split("?")[1]) || ""), guardadoP = (() => { try { return JSON.parse(guardado.get("nna-pedido", "null")); } catch { return null; } })();
  let dados = { pedido: q.get("pedido") || (/\./.test(q.get("order_nsu") || "") ? q.get("order_nsu") : "") || (guardadoP && guardadoP.pedido) || "", transacao: q.get("transaction_nsu") || "", slug: q.get("slug") || "", comprovante: q.get("comprovante") || "" };
  // o endereço de volta leva o pedido (com o e-mail codificado): sai da barra antes do Pixel; os dados ficam na aba para recarregar
  if (q.toString()) { guardado.set("nna-retorno", JSON.stringify({ ...dados, ipg: q.get("recusado") ? "recusado" : q.get("espera") ? "espera" : q.get("erro") ? "erro" : "" }), ses); history.replaceState(null, "", location.pathname + location.search + "#retorno"); }
  else { try { const g = JSON.parse(guardado.get("nna-retorno", "null", ses)); if (g && g.pedido) { dados = { ...dados, ...g }; q.set(g.ipg || "x", g.ipg ? "1" : ""); } } catch {} }
  const ipgEstado = q.get("recusado") ? "recusado" : q.get("espera") ? "espera" : q.get("erro") ? "erro" : "";
  const titulo = $("[data-rt-titulo]"), corpo = $("[data-rt-corpo]"); let tentativas = 0, timer = 0, vivo = true;
  const ajuda = ajudaWhatsApp("Olá! Paguei o Natal no Ar e preciso de ajuda com o acesso.");
  const ajudaHTML = ajuda ? `<p class="hint">Precisa de ajuda? <a href="${esc(ajuda)}" target="_blank" rel="noopener">Fale com a gente no WhatsApp</a>.</p>` : "";
  const resumoHTML = r => r ? `<div class="recibo"><div class="rc-linha"><span><small>Coleção</small><b>${esc(r.campanha)}</b></span></div><div class="rc-linha rc-plano"><span><small>Plano</small><b>${esc(r.plano)}</b></span><b class="num">${esc(r.valorTexto)}</b></div></div>` : "";
  async function verificar(reenviar = false) {
    const voltarPedido = guardadoP ? `#pedido/${guardadoP.campanha}/${guardadoP.plano}` : "#campanhas";
    if (ipgEstado === "recusado" && !reenviar) { document.body.dataset.retorno = "recusado"; titulo.textContent = "Pagamento não aprovado";
      corpo.innerHTML = `<p class="lede">O pagamento foi recusado e nada foi cobrado. Confira os dados do cartão ou tente outro cartão.</p><a class="btn grande" href="${voltarPedido}">Tentar de novo</a>${ajudaHTML}`; return; }
    if (ipgEstado === "espera" && !reenviar) { document.body.dataset.retorno = "pendente"; titulo.textContent = "Aguardando a confirmação do pagamento";
      corpo.innerHTML = `<p class="lede">Assim que o banco confirmar, o link de acesso chega no seu e-mail. Pode fechar esta página.</p><div class="pg-dica"><b>O pagamento expirou ou não foi concluído?</b> Nada foi cobrado. <a href="${voltarPedido}">Gere um novo pagamento</a>.</div>${ajudaHTML}`; return; }
    if (ipgEstado === "erro" && !reenviar) { document.body.dataset.retorno = "erro"; titulo.textContent = "Não conseguimos confirmar o pagamento";
      corpo.innerHTML = `<p class="lede">Se o pagamento foi aprovado, o link de acesso chega no seu e-mail. Se não chegar em alguns minutos, fale com a gente.</p>${ajudaHTML}`; return; }
    if (!dados.pedido) { titulo.textContent = "Não encontramos o pedido"; corpo.innerHTML = `<p class="lede">Abra o link do e-mail de acesso ou faça o pedido de novo.</p><a class="btn" href="#campanhas">Ver campanhas</a>${ajudaHTML}`; return; }
    let d = {};
    try { const r = await fetch("/api/retorno", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ ...dados, reenviar }) }); d = await r.json().catch(() => ({})); if (!r.ok) throw new Error(d.erro || ""); }
    catch (e) { if (!vivo) return; titulo.textContent = "Não foi possível confirmar agora"; corpo.innerHTML = `<p class="lede">${esc(e.message || "Sem conexão.")} Se o pagamento foi feito, o acesso chega no seu e-mail.</p><button type="button" class="btn" data-rt-verificar>Verificar de novo</button>${ajudaHTML}`; return; }
    if (!vivo) return;
    document.body.dataset.retorno = d.status;
    if (d.status === "pago") {
      guardado.set("nna-pedido", null);
      // Pixel: uma compra por pedido (eventID = número do pedido), mesmo recarregando a página
      const r = d.resumo || {}, kc = "nna-px-compra:" + r.ordem;
      if (r.ordem && !guardado.get(kc, "") && px("Purchase", { value: r.valor / 100, currency: "BRL", content_ids: [r.campanhaId], content_name: `${r.campanha} · ${r.plano}`, content_type: "product", num_items: 1 }, { eventID: r.ordem })) guardado.set(kc, "1");
      titulo.textContent = "Pagamento confirmado!";
      corpo.innerHTML = `${resumoHTML(d.resumo)}
        <a class="btn grande block" href="#acesso=${esc(d.token)}" data-abrir-campanha>Abrir minha campanha</a>
        <p class="pg-email">O link de acesso também vai para <b>${esc(d.resumo.email)}</b>. Guarde o e-mail: ele é o seu acesso.</p>
        ${d.email ? `<p class="${d.email === "enviado" ? "pg-ok" : "pg-erro"}" role="status">${d.email === "enviado" ? "E-mail reenviado." : esc(d.email)}</p>` : ""}
        <p>Não chegou em alguns minutos? Olhe a caixa de spam ou <button type="button" class="link" data-rt-reenviar>reenvie o e-mail</button>. Não há nova cobrança.</p>${ajudaHTML}`;
      return;
    }
    tentativas++;
    titulo.textContent = "Aguardando a confirmação do pagamento";
    const esgotou = tentativas >= 36, voltar = d.resumo ? `#pedido/${d.resumo.campanhaId}/${d.resumo.planoId}` : "#campanhas";
    corpo.innerHTML = `${resumoHTML(d.resumo)}
      <p class="lede">${esgotou ? "Ainda não recebemos a confirmação." : "Assim que a InfinitePay confirmar, o botão para abrir a sua campanha aparece aqui. Pode deixar esta página aberta."}</p>
      ${esgotou ? "" : `<p class="pg-espera"><span class="pg-ponto"></span> Verificando…</p>`}
      <button type="button" class="btn ${esgotou ? "" : "ghost"}" data-rt-verificar>Já paguei, verificar agora</button>
      <div class="pg-dica"><b>O Pix expirou ou o cartão foi recusado?</b> Nada foi cobrado. <a href="${voltar}">Gere um novo pagamento</a>. Se o Pix foi pago, a confirmação chega por e-mail mesmo que você feche esta página.</div>${ajudaHTML}`;
    if (!esgotou) timer = setTimeout(() => verificar(), 5000);
  }
  const clique = e => { if (e.target.closest("[data-rt-verificar]")) { clearTimeout(timer); tentativas = 0; verificar(); } if (e.target.closest("[data-rt-reenviar]")) { clearTimeout(timer); verificar(true); } };
  corpo.addEventListener("click", clique);
  verificar();
  return { destruir: () => { vivo = false; clearTimeout(timer); } };
}

/* ---------- editor (teste grátis): abre exatamente a composição escolhida ---------- */
function viewEditar(campId, carrId) {
  const c = CATALOGO[campId], tema = temaPorId(SITE, campId);
  if (!c) return `<section class="wrap topo-pag"><h1>Modelo não encontrado</h1><a class="btn" href="#galeria">Ver a galeria</a></section>`;
  const x = c.carrosseis.find(y => y.id === carrId) || c.carrosseis[0], pronta = tema && tema.status === "disponivel";
  return `
  <section class="wrap topo-pag ed-topo">
    <a class="link voltar" href="${pronta ? `#campanha/${c.id}` : `#galeria/${c.id}`}">← ${esc(tema ? tema.nome : COLECOES[c.id].nome)}</a>
    <h1>Teste com a sua foto</h1>
    <p class="hint">Escolha uma foto do seu celular, troque o nome e o preço e veja na arte. Fica salvo neste aparelho.</p>
  </section>
  <section class="wrap" id="estudio" data-camp="${c.id}" data-carr="${x.id}"></section>
  <section class="wrap bloco ed-depois">
    <p class="hint">No teste grátis, as telas com a sua foto saem com a marca AMOSTRA. No kit comprado, tudo sai sem marca-d'água.</p>
    <div class="acoes">${pronta ? `<a class="btn grande" href="#campanha/${c.id}" data-voltar-planos><span>Ver os planos do kit · ${semQuebra(aPartirMin)}</span></a>` : `<p class="aviso">Esta campanha está em preparação: dá para testar os carrosséis, mas a compra abre quando o kit completo (Reels, Stories e calendário) estiver pronto.</p>`}</div>
  </section>`;
}

/* ---------- demonstração "Como fica com a sua foto?" (#demonstracao/<coleção>[/<carrossel>]) ----------
   Página própria, com endereço para compartilhar: experimentar (o botão já na abertura), assistir ao vídeo
   e consultar o passo a passo com capturas reais do editor. Volta sempre para a campanha da coleção. */
const PASSOS_DEMO = [
  { t: "Escolha a foto", img: "assets/demo/passo-1-escolher.jpg", h: 555, txt: "O modelo abre no primeiro produto. Toque em Escolher minha foto. A foto fica só no seu celular." },
  { t: "Personalize a arte", img: "assets/demo/passo-2-ajustar.jpg", h: 655, txt: "Ajuste o zoom e a posição da foto. Troque o nome, o preço e a sua marca." },
  { t: "Baixe", img: "assets/demo/passo-3-baixar.jpg", h: 576, txt: "Toque em Baixar: as telas saem em ordem, no tamanho do Instagram. No teste grátis, as telas com a sua foto levam a marca “Amostra”; no kit comprado, saem sem marca." }
];
/* o vídeo da demonstração: SITE.demonstracao.video (ex.: o da Chili) quando existir, senão o videoTutorial */
const videoDemo = () => { const v = (SITE.demonstracao || {}).video; return v && v.src ? v : SITE.videoTutorial; };
function viewDemonstracao(campId, carrId) {
  const tema = temaPorId(SITE, campId), c = CATALOGO[campId], venda = aVenda(campId);
  const x = (carrId && c.carrosseis.find(y => y.id === carrId)) || null;
  const volta = venda ? `#campanha/${campId}` : `#galeria/${campId}`, dm = SITE.demonstracao || {}, v = videoDemo() || {};
  const testar = `#testar/${campId}${x ? `/${x.id}` : ""}`, oque = tema && tema.publico === "servico" ? "serviço" : "produto";
  return `
  <section class="wrap topo-pag dm-pag" id="demonstracao">
    <a class="link voltar" href="${volta}">← ${esc(tema ? tema.nome : COLECOES[campId].nome)}</a>
    <h1 class="dm-h1">Como fica com <em>a sua foto?</em></h1>
    <div class="dm-video" id="dm-assistir">${videoHTML(v)}</div>
    <div class="dm-exp">
      <a class="btn grande" href="${testar}" data-dm-testar><span>Testar grátis com minha foto</span></a>
      <p class="hint">Abre ${x ? `o modelo <b>${esc(x.nome)}</b>` : "o modelo"} no primeiro ${oque}. Sem cadastro.</p>
    </div>
    ${dm.chiliOriginal && dm.chiliPost ? `<div class="dm-chili"><figure><img src="${esc(dm.chiliOriginal)}" alt="Foto original da Chili" loading="lazy"><figcaption>A foto original</figcaption></figure><figure><img src="${esc(dm.chiliPost)}" alt="O post pronto, feito com a mesma foto" loading="lazy"><figcaption>O post pronto</figcaption></figure></div>` : ""}
    <details class="dm-manual" id="dm-manual" data-dm-manual>
      <summary><span>Ver o passo a passo</span><span class="dm-manual-sub">Escolha a foto → personalize a arte → baixe</span></summary>
      <ol class="dm-passos3">${PASSOS_DEMO.map((p, i) => `<li><figure><img src="${p.img}" alt="Captura do editor: ${esc(p.t.toLowerCase())}" width="390" height="${p.h}" loading="lazy"></figure>
        <div><span class="pg-n">0${i + 1}</span><h3>${esc(p.t)}</h3><p>${esc(p.txt)}</p></div></li>`).join("")}</ol>
      <a class="btn grande dm-manual-bt" href="${testar}"><span>Testar grátis com minha foto</span></a>
    </details>
    ${venda ? `<p class="dm-fim"><a class="link" href="${volta}" data-voltar-planos>Voltar à campanha e ver os planos →</a></p>` : ""}
  </section>`;
}

/* ---------- galeria: as capas reais dos 110 carrosséis ---------- */
function viewGaleria(id) {
  // o público escolhido na página inicial vem primeiro
  const pubs = [...SITE.publicos].sort((a, b) => (b.id === estado.publico) - (a.id === estado.publico)).map(p => ({ p, camps: p.temas.map(t => ({ t, c: CATALOGO[t.id] })).filter(x => x.c) }));
  const total = Object.values(CATALOGO).reduce((s, c) => s + c.carrosseis.length, 0);
  return `
  <section class="wrap topo-pag galeria-top">
    <p class="eyebrow">Galeria de modelos</p>
    <h1>${total} carrosséis, <em>${Object.keys(CATALOGO).length} campanhas</em></h1>
    <p class="lede">Toque numa capa para folhear as 4 telas e testar com a sua foto. Cada coleção é um kit: <b>${esc(ofertaKit())}</b>.</p>
    <nav class="gal-nav" aria-label="Campanhas">${pubs.map(({ p, camps }) => `<p class="grupo-t">${p.id === "loja" ? "Lojistas" : "Prestadoras de serviço"}</p><div class="chips">${camps.map(({ t }) => `<a class="chip ${t.id === id ? "on" : ""}" href="#galeria/${t.id}">${esc(t.nome)}</a>`).join("")}</div>`).join("")}</nav>
  </section>
  ${pubs.map(({ camps }) => camps.map(({ t, c }) => {
    const col = COLECOES[c.id], cores = [col.base.fundo, col.base.texto, col.base.destaque, col.base.papel];
    return `<section class="wrap bloco gal-camp" id="gal-${c.id}" aria-labelledby="gt-${c.id}">
      <div class="gal-cab"><div><h2 id="gt-${c.id}" class="sub-t">${esc(t.nome)}</h2>
        <p class="hint">${t.publico === "loja" ? "Para lojistas" : `Para: ${esc(t.paraQuem || "prestadoras de serviço")}`} · ${t.status === "disponivel" ? `<span class="selo ok">À venda</span>` : `<span class="selo prep">Em preparação</span>`}</p></div>
        <span class="ident-cores" aria-hidden="true">${cores.map(h => `<span style="background:${h}"></span>`).join("")}</span></div>
      <p class="gal-ident">${esc(col.identidade)}</p>
      <div class="gal-acoes">${t.status === "disponivel"
        ? `<a class="btn" href="#campanha/${c.id}"><span>Ver o kit e os planos</span></a>`
        : `<p class="hint">Ainda não está à venda: o kit completo (Reels, Stories e calendário) está em preparação. Os carrosséis já dá para editar grátis.</p>`}</div>
      ${GRUPOS.map(([n, g, plano]) => `<p class="grupo-t">${esc(g)} <span class="hint">· ${n === 1 ? plano : `entra no ${plano}`}</span></p>
        <div class="gl-faixa gal-faixa2">${c.carrosseis.filter(x => x.nivel === n).map(x => `<div>${capaGaleria(c.id, x.id)}</div>`).join("")}</div>`).join("")}
    </section>`;
  }).join("")).join("")}`;
}
function montarGaleria(id) {
  const imgs = [...document.querySelectorAll("img[data-capa-carr]")];
  const carregar = img => { const [c, x] = img.dataset.capaCarr.split(":"); capaCat(c, x, 420).then(u => { if (u) img.src = u; }); };
  if (!("IntersectionObserver" in window)) { imgs.forEach(carregar); return; }
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); carregar(e.target); } }), { rootMargin: "400px 0px" });
  imgs.forEach(i => io.observe(i));
  montados.push({ destruir: () => io.disconnect() });
}

/* ---------- área da cliente ----------
   Rotas: #area (calendário), #area/carrosseis[/<id>], #area/reels[/<id>], #area/stories[/<id>],
          #area/calendario, #area/mensagens[/<id>]. O calendário abre cada material pelo atalho. */
const TOKEN_K = "nna-acesso";
const ABAS_AREA = [["calendario", "Calendário"], ["carrosseis", "Carrosséis"], ["reels", "Reels"], ["stories", "Stories"], ["mensagens", "Mensagens"]];
const FMT = { carrossel: ["Carrossel", "carrosseis"], reel: ["Reel", "reels"], stories: ["Stories", "stories"], whatsapp: ["WhatsApp", "mensagens"] };
const grupoDoNivel = n => (GRUPOS.find(([k]) => k === n) || [, ""])[1];
/* nome exato de uma peça do kit (o calendário nunca guarda o nome, só a referência) */
function pecaDoKit(c, f, ref) {
  if (f === "carrossel") { const x = CATALOGO[c.id] && CATALOGO[c.id].carrosseis.find(y => y.id === ref); return x && { nome: x.nome, nivel: x.nivel }; }
  const lista = f === "reel" ? c.reels : f === "stories" ? c.stories : c.whatsapp;
  const x = lista.find(y => y.id === ref); return x && { nome: x.nome || x.titulo, nivel: x.nivel || 1 };
}
const atalho = (f, ref) => `#area/${FMT[f][1]}/${ref}`;
/* o Reel e os Stories que acompanham um carrossel */
function pecasDoTema(c, carrId) {
  const r = c.reels.find(x => x.carrossel === carrId), st = c.stories.find(x => x.carrossel === carrId);
  return [r && `<a class="chip" href="${atalho("reel", r.id)}">Reel · ${esc(r.nome)}</a>`, st && `<a class="chip" href="${atalho("stories", st.id)}">Stories · ${esc(st.nome)}</a>`].filter(Boolean).join("");
}
const copiar = (id, txt, rot = "Copiar", ok = "Texto copiado.") => `<div class="copiavel ${String(txt).length > 90 ? "longo" : ""}"><p id="${id}">${marc(txt).replace(/\n/g, "<br>")}</p><button type="button" class="btn ghost sm" data-copiar="${id}" data-ok="${esc(ok)}">${esc(rot)}</button></div>`;

function viewReel(c, r) {
  const carr = CATALOGO[c.id].carrosseis.find(x => x.id === r.carrossel);
  return `<article class="reel" data-reel="${r.id}">
    <header class="reel-cab"><p class="eyebrow">${esc(grupoDoNivel(r.nivel))} · ${esc(r.duracao)}</p><h2>${marc(r.nome)}</h2><p class="lede">${marc(r.ideia)}</p>
      <p class="aviso-reel">Roteiro para você gravar no celular. Não é um vídeo pronto.</p></header>
    <div class="reel-grade">
      <section class="reel-sec gravar" aria-label="Para gravar"><h3>Para gravar</h3>
        <p class="prep"><b>Separe antes:</b> ${marc(r.preparar)}</p>
        <ol class="cenas">
          <li><span class="n">Abertura</span>${marc(r.abertura.filmar)}</li>
          ${r.cenas.map((x, i) => `<li><span class="n">Cena ${i + 1}</span>${marc(x.filmar)}</li>`).join("")}
          <li><span class="n">Final</span>${marc(r.final.filmar)}</li>
        </ol>
        <div class="sem-aparecer"><b>Sem aparecer</b><p>${marc(r.semAparecer)}</p></div>
      </section>
      <section class="reel-sec copiar" aria-label="Para copiar"><h3>Para copiar</h3>
        <p class="hint">Frase de abertura (fale ou escreva na tela):</p>${copiar(`${r.id}-ab`, r.abertura.fala)}
        <p class="hint">Texto na tela, cena por cena:</p>
        <ol class="textos">${r.cenas.map((x, i) => `<li>${copiar(`${r.id}-t${i}`, x.texto)}</li>`).join("")}</ol>
        <p class="hint">Chamada final:</p>${copiar(`${r.id}-fim`, r.final.texto)}
        <p class="hint">Legenda:</p>${copiar(`${r.id}-leg`, r.legenda, "Copiar legenda", "Legenda copiada.")}
      </section>
    </div>
    ${carr ? `<p class="hint">Use as mesmas fotos e produtos do carrossel <a href="${atalho("carrossel", carr.id)}">${esc(carr.nome)}</a>.</p>` : ""}
  </article>`;
}
function listaSelect(rot, attr, itens, atual) {
  const grupos = [...new Set(itens.map(x => x.nivel))];
  return `<label class="campo es-sel"><span>${esc(rot)}</span><select ${attr}>${grupos.map(n => `<optgroup label="${esc(grupoDoNivel(n))}">${itens.filter(x => x.nivel === n).map(x => `<option value="${x.id}" ${x.id === atual ? "selected" : ""}>${esc(x.nome)}</option>`).join("")}</optgroup>`).join("")}</select></label>`;
}
/* coluna ao lado das telas de Stories: onde entra a foto e o adesivo de cada tela */
function notasStories(seq) {
  return `<h3>Como publicar</h3><ol class="st-notas">${seq.telas.map((t, i) => {
    const a = t.nota && t.nota.adesivo, id = `${seq.id}-n${i}`;
    return `<li><span class="n">Tela ${i + 1}</span><p><b>Foto:</b> ${marc(t.nota ? t.nota.foto : "")}</p>${a ? `<div class="adesivo"><b>Adesivo: ${esc(a.tipo)}</b> <span class="hint">coloque no Instagram, no espaço com a seta</span>
      ${a.pergunta ? copiar(`${id}-p`, a.pergunta, "Copiar pergunta") : ""}${a.respostas ? `<div class="resp">${a.respostas.map((x, k) => copiar(`${id}-r${k}`, x, `Copiar resposta ${k + 1}`)).join("")}</div>` : ""}${a.texto ? `<p class="hint">${marc(a.texto)}</p>` : ""}</div>` : ""}</li>`; }).join("")}</ol>
    <p class="hint">Baixe as 3 telas, publique na ordem e acrescente os adesivos no próprio Instagram.</p>`;
}
/* calendário: o ponto de partida da área. Cada dia abre e mostra as peças com a ação de cada uma
   (editar e baixar, ver o roteiro, copiar a mensagem). O próximo dia ainda não feito vem aberto. */
const feitosK = (c, k) => `nna-feitos:${c.id}:${k}`;
const feitos = (c, k) => { try { return new Set(JSON.parse(guardado.get(feitosK(c, k), "[]"))); } catch { return new Set(); } };
const ACAO = { carrossel: "Editar e baixar", stories: "Editar e baixar", reel: "Ver o roteiro", whatsapp: "Ver a mensagem" };
function itemDoDia(c, it, d, n) {
  const p = pecaDoKit(c, it.f, it.ref) || { nome: it.ref }, msg = it.f === "whatsapp" && c.whatsapp.find(m => m.id === it.ref);
  return `<li class="cal-item"><span class="tipo t-${it.f}">${FMT[it.f][0]}</span><b class="cal-nome">${marc(p.nome)}</b><span class="prep"><b>Preparar:</b> ${marc(it.preparar)}</span>
    ${msg ? copiar(`cal-${d.dia}-${n}`, msg.texto, "Copiar mensagem", "Mensagem copiada.") : `<a class="btn sm cal-abrir" href="${atalho(it.f, it.ref)}" data-atalho="${it.f}:${it.ref}">${ACAO[it.f]}</a>`}</li>`;
}
function viewCalendario(c) {
  const cals = calendariosDoConteudo(c);
  if (!cals.some(([k]) => k === estado.cal)) estado.cal = cals[0][0];
  return `<div class="chips cal-chips" role="tablist" aria-label="Calendário">${cals.map(([k, nn]) => `<button type="button" role="tab" class="chip ${k === estado.cal ? "on" : ""}" data-cal="${k}" aria-selected="${k === estado.cal}">${nn}</button>`).join("")}</div>
    ${cals.map(([k, , dias]) => { const fe = feitos(c, k), prox = (dias.find(d => !fe.has(d.dia)) || {}).dia;
      return `<div class="cal-lista" data-calv="${k}" ${k === estado.cal ? "" : "hidden"}>
      <p class="cal-prox">${prox ? `Próximo: <b>Dia ${prox}</b> · ${fe.size} de ${dias.length} dias feitos` : `Todos os ${dias.length} dias feitos. Parabéns!`}</p>
      ${dias.map(d => { const feito = fe.has(d.dia), primeira = pecaDoKit(c, d.itens[0].f, d.itens[0].ref);
        return `<details class="cal-dia${feito ? " feito" : ""}${d.dia === prox ? " prox" : ""}" data-dia="${d.dia}" ${d.dia === prox ? "open" : ""}>
        <summary><span class="dia">Dia ${d.dia}</span><span class="cal-resumo">${d.itens.map(it => FMT[it.f][0]).join(" + ")}${primeira ? ` · ${marc(primeira.nome)}` : ""}</span>${feito ? `<span class="cal-ok" aria-label="feito">✓</span>` : d.dia === prox ? `<span class="cal-tag">Próximo</span>` : ""}</summary>
        <ul>${d.itens.map((it, n) => itemDoDia(c, it, d, n)).join("")}</ul>
        <label class="cal-feito"><input type="checkbox" data-feito="${k}:${d.dia}" ${feito ? "checked" : ""}> Postei o Dia ${d.dia}</label>
      </details>`; }).join("")}</div>`; }).join("")}
    <p class="hint">${esc(c.calendario.dica)}</p>`;
}
function viewMensagens(c, alvo) {
  return `<h2 class="sec-t">Mensagens de WhatsApp</h2><p class="hint">Copie e cole na conversa com a cliente. Troque o que estiver entre [colchetes].</p><div class="msgs">${c.whatsapp.map(m => `<article class="msg ${m.id === alvo ? "alvo" : ""}" id="msg-${m.id}"><b>${esc(m.titulo)}</b><span class="hint">${esc(m.quando)}</span>${copiar(`wa-${m.id}`, m.texto, "Copiar mensagem", "Mensagem copiada.")}</article>`).join("")}</div>
    <h2 class="sec-t">Tutorial</h2><ol class="passos">${c.tutorial.map(p => `<li><b>${esc(p.titulo)}</b><span>${marc(p.texto)}</span></li>`).join("")}</ol>`;
}
function viewArea(aba, item) {
  const a = estado.area;
  if (!guardado.get(TOKEN_K, "")) return `
    <section class="wrap topo-pag"><p class="eyebrow">Área da cliente</p><h1>Sua campanha fica aqui</h1>
      <p class="lede">Depois da confirmação do pagamento, você recebe um link de acesso. Abra o link neste aparelho.</p>
      <div class="acoes"><a class="btn grande ghost" href="#campanhas">Ver as campanhas</a></div></section>`;
  if (!a || a.carregando) return `<section class="wrap topo-pag"><p class="eyebrow">Área da cliente</p><h1>Abrindo sua campanha…</h1></section>`;
  if (a.erro) return `<section class="wrap topo-pag"><p class="eyebrow">Área da cliente</p><h1>Não foi possível abrir</h1><p class="lede">${esc(a.erro)}</p>
      <button type="button" class="btn ghost" data-sair>Remover acesso deste aparelho</button></section>`;
  const c = a.campanha, plano = a.plano, carrs = carrosseisDoNivel(c.id, plano.nivel);
  const k = ABAS_AREA.some(([x]) => x === aba) ? aba : "calendario";
  let corpo = "";
  if (k === "calendario") corpo = viewCalendario(c);
  else if (k === "carrosseis") corpo = `<div id="estudio-kit"></div><div class="do-tema" id="do-tema"></div>`;
  else if (k === "reels") { const r = c.reels.find(x => x.id === item) || c.reels[0]; corpo = `${listaSelect("Roteiro de Reel", "data-ir-reel", c.reels, r.id)}${viewReel(c, r)}`; }
  else if (k === "stories") corpo = `<div id="estudio-stories"></div><div class="do-tema" id="do-tema"></div>`;
  else corpo = viewMensagens(c, item);
  const cals = calendariosDoConteudo(c).filter(([x]) => x !== "expressa").map(([, , d]) => d.length);
  return `
  <section class="wrap topo-pag area-topo">
    <p class="eyebrow">Sua área · ${esc(plano.nome)} · acesso até ${new Date(a.acesso.expira).toLocaleDateString("pt-BR")}</p>
    <h1>${esc(c.nome)}</h1>
    <p class="hint" data-totais>${carrs.length} carrosséis · ${c.reels.length} roteiros de Reels · ${c.stories.length} sequências de Stories · calendário de ${cals.join(" + ")} dias (e a versão expressa de 3). Tudo sai sem marca-d'água.</p>
    <nav class="area-abas" aria-label="Materiais do kit">${ABAS_AREA.map(([x, n]) => `<a href="#area/${x}" class="${x === k ? "on" : ""}" ${x === k ? 'aria-current="page"' : ""}>${n}</a>`).join("")}</nav>
  </section>
  <section class="wrap bloco area-corpo" data-aba="${k}">${k === "calendario" ? `<p class="area-guia">Comece pelo calendário: abra o dia, prepare o que ele pede e use a peça.</p>` : `<a class="link voltar area-volta" href="#area/calendario">← Voltar ao calendário</a>`}${corpo}</section>
  <section class="wrap bloco area-pe"><p class="hint">Quer ajuda com o conteúdo do ano todo? <a href="#gestao">Gestão mensal</a></p><p><button type="button" class="link" data-sair>Remover acesso deste aparelho</button></p></section>`;
}
async function carregarArea() {
  const token = guardado.get(TOKEN_K, "");
  if (!token) return;
  estado.area = { carregando: true };
  try {
    const r = await fetch("/api/campanha", { headers: { Authorization: `Bearer ${token}` }, cache: "no-store" });
    const d = await r.json().catch(() => ({}));
    estado.area = r.ok ? { acesso: d.acesso, plano: d.plano, campanha: d.campanha } : { erro: d.erro || "Acesso inválido ou expirado." };
  } catch { estado.area = { erro: "Sem conexão. Tente de novo em instantes." }; }
  if (rota().tela === "area") render(false);
}
/* troca o item na URL sem remontar a tela (o editor já trocou sozinho) */
function marcarItemArea(aba, id) { const h = `#area/${aba}/${id}`; if (location.hash !== h) { history.replaceState(null, "", h); telaAtual = "area" + aba + id; } }
function montarArea(aba, item) {
  const c = estado.area.campanha, plano = estado.area.plano;
  if (!CATALOGO[c.id]) return;
  const tema = $("#do-tema");
  if (aba === "carrosseis") {
    const ini = carrosseisDoNivel(c.id, plano.nivel).some(x => x.id === item) ? item : estado.carrArea;
    montados.push(montarEstudio($("#estudio-kit"), { campanha: c.id, carrossel: ini, modo: "kit", nivel: plano.nivel, toast,
      aoTrocar: id => { estado.carrArea = id; marcarItemArea("carrosseis", id); const h = pecasDoTema(c, id); tema.innerHTML = h ? `<p class="hint">Do mesmo tema:</p><div class="chips">${h}</div>` : ""; } }));
  }
  if (aba === "stories") {
    montados.push(montarEstudio($("#estudio-stories"), { campanha: c.id, carrossel: item, modo: "kit", nivel: plano.nivel, toast, tipo: "stories", pecas: c.stories, lateral: notasStories,
      aoTrocar: id => { marcarItemArea("stories", id); const st = c.stories.find(x => x.id === id), carr = st && CATALOGO[c.id].carrosseis.find(x => x.id === st.carrossel), r = st && c.reels.find(x => x.carrossel === st.carrossel);
        tema.innerHTML = `<p class="hint">Do mesmo tema:</p><div class="chips">${carr ? `<a class="chip" href="${atalho("carrossel", carr.id)}">Carrossel · ${esc(carr.nome)}</a>` : ""}${r ? `<a class="chip" href="${atalho("reel", r.id)}">Reel · ${esc(r.nome)}</a>` : ""}</div>`; } }));
  }
  if (aba === "mensagens" && item) requestAnimationFrame(() => document.getElementById(`msg-${item}`)?.scrollIntoView({ block: "center" }));
}

/* ---------- "Tirar dúvida" (WhatsApp) na campanha, no teste e no pedido ----------
   Fica no canto, acima das barras fixas do celular ("Ver planos" e "Baixar as 4 imagens"), nunca por cima delas.
   Some com o teclado aberto (editor digitando) e com o convite de compra aberto. A mensagem cita o kit da tela. */
const foneBR = n => { const d = String(n || "").replace(/\D/g, "").replace(/^55/, ""); return d.length >= 10 ? `(${d.slice(0, 2)}) ${d.slice(2, -4)}-${d.slice(-4)}` : String(n || ""); };
let duvidaTimer = 0;
function atualizarDuvida(r) {
  const a = $("[data-duvida]"); if (!a) return;
  const tema = temaPorId(SITE, r.id), plano = r.tela === "pedido" && planoPorId(SITE, r.plano);
  const nome = tema ? tema.nome : r.tela === "editar" && COLECOES[r.id] ? COLECOES[r.id].nome : "";
  const msg = r.tela === "pedido" && tema && plano ? `${SITE.saudacao} Estou no pedido do kit ${tema.nome} (${plano.nome}, ${fmtBRL(plano.preco)}) e tenho uma dúvida.`
    : r.tela === "editar" && nome ? `${SITE.saudacao} Estou testando o kit ${nome} e tenho uma dúvida.`
    : r.tela === "campanha" && tema ? `${SITE.saudacao} Estou vendo o kit ${tema.nome} e tenho uma dúvida.` : "";
  const link = msg && ajudaWhatsApp(msg);
  clearInterval(duvidaTimer);
  if (!link) { a.hidden = true; return; }
  a.href = link; a.hidden = false; posicionarDuvida(); duvidaTimer = setInterval(posicionarDuvida, 250);
}
function posicionarDuvida() {
  const a = $("[data-duvida]"); if (!a || a.hidden) return;
  const esconder = !!document.querySelector(".es.digitando, .cv-folha[open], dialog.fl[open]") || document.body.classList.contains("menu-aberto");
  a.classList.toggle("fora", esconder);
  // a barra fixa mais alta que está à vista no pé da tela ("Ver planos", "Baixar as 4 imagens")
  let base = 0;
  document.querySelectorAll("[data-barra-planos]:not(.fora), .ed-baixar").forEach(b => {
    if (getComputedStyle(b).position !== "fixed" || !b.getClientRects().length) return;
    const rt = b.getBoundingClientRect(); if (rt.height && rt.top < innerHeight) base = Math.max(base, innerHeight - rt.top);
  });
  a.style.setProperty("--acima", `${Math.round(base)}px`);
}

/* ---------- Termos, trocas e privacidade (#termos) ---------- */
function viewTermos() {
  const e = SITE.empresa || {}, w = linkContato(SITE.whatsappVendas, `${SITE.saudacao} Tenho uma dúvida sobre os termos.`);
  const contato = [w && `WhatsApp <a href="${esc(w)}" target="_blank" rel="noopener">${esc(foneBR(SITE.whatsappVendas))}</a>`, e.email && `e-mail <a href="mailto:${esc(e.email)}">${esc(e.email)}</a>`].filter(Boolean).join(" ou ") || "o WhatsApp informado no rodapé";
  const quem = [e.razaoSocial, e.cnpj && `CNPJ ${e.cnpj}`, e.endereco].filter(Boolean).map(esc).join(" · ");
  const pixel = !!SITE.metaPixel;
  return `<section class="wrap topo-pag termos" id="termos">
    <p class="eyebrow">POSTAGI</p>
    <h1>Termos, trocas e privacidade</h1>
    <p class="lede">O essencial, em poucas linhas. ${quem ? `Quem vende: ${quem}.` : ""}</p>
    <h2>O que você recebe</h2>
    <p>Um kit digital de conteúdo para redes sociais, da coleção que você escolher, no plano escolhido: carrosséis editáveis no próprio site (você troca fotos, textos, preços e a marca e baixa as imagens), roteiros de Reels para gravar (não são vídeos prontos), sequências de Stories, mensagens de WhatsApp, calendário e tutorial. O que cada plano inclui aparece na tabela de planos e na revisão do pedido.</p>
    <h2>Como o acesso chega e quanto tempo dura</h2>
    <p>Depois que o pagamento é confirmado, o link de acesso aparece na tela e é enviado ao e-mail informado no pedido. O acesso vale por <b>${acessoTexto()} a contar da compra</b>. As imagens que você baixar continuam suas depois desse prazo.</p>
    <h2>Dúvidas, acesso e cancelamento</h2>
    <p>Problemas com o acesso, dúvidas sobre o kit ou pedido de cancelamento: fale com a gente pelo ${contato}, informando o e-mail usado na compra. Se o cancelamento for feito, a devolução sai pelo mesmo meio de pagamento e o acesso ao kit é encerrado.</p>
    <h2>Pagamento</h2>
    <p>O pagamento é feito na página segura da InfinitePay, com Pix ou cartão. Os dados do cartão não passam pelo nosso site.</p>
    <h2>Contato</h2>
    <p>${contato.charAt(0).toUpperCase() + contato.slice(1)}.</p>
    <h2>Dados que coletamos</h2>
    <ul>
      <li><b>E-mail</b> informado no pedido: usado só para enviar o acesso e falar sobre a sua compra.</li>
      <li><b>CNPJ</b>, se você informar: usado só para emitir a nota fiscal.</li>
      <li><b>Nome da loja e WhatsApp</b>, se você pedir o cupom no teste grátis: usados só para enviar o cupom e para a equipe POSTAGI falar com você pelo WhatsApp, com o seu aceite. Para não receber mais mensagens, é só pedir na conversa.</li>
      <li><b>Origem da visita</b> (o anúncio ou link que trouxe você, pelos parâmetros utm do endereço), gravada junto do pedido para sabermos quais anúncios funcionam.</li>
      <li><b>Contagem anônima</b> de visitas e etapas do site (sem nome, e-mail ou endereço IP).</li>
      <li><b>Suas fotos</b> não saem do seu celular: a edição acontece no próprio navegador e nada é enviado para o nosso servidor.</li>
    </ul>
    <h2>Pixel da Meta</h2>
    <p>${pixel ? "Este site usa o Pixel da Meta (Facebook e Instagram) para medir os resultados dos nossos anúncios: ele registra quando alguém abre o site, vê uma campanha, testa com a própria foto, vai para o pagamento e conclui a compra. Não enviamos à Meta o seu e-mail, o seu nome nem o link de acesso. A Meta pode usar cookies do seu navegador; você pode limitar isso nas configurações de anúncios da sua conta da Meta e do navegador."
      : "O site pode usar o Pixel da Meta (Facebook e Instagram) para medir os resultados dos anúncios. Quando estiver ativo, ele registra visitas, campanhas vistas, testes com foto, ida ao pagamento e compras, sem receber o seu e-mail, o seu nome ou o link de acesso."}</p>
    <p class="hint">Atualizado em ${new Date(2026, 11, 17).toLocaleDateString("pt-BR")}.</p>
  </section>`;
}

/* ---------- rotas ---------- */
function rota() {
  const h = decodeURIComponent((location.hash || "#inicio").slice(1));
  if (h.startsWith("acesso=")) return { tela: "acesso", token: h.slice(7) };
  if (h.startsWith("campanha/")) return { tela: "campanha", id: h.slice(9) };
  if (h === "termos") return { tela: "termos" };
  if (h === "retorno" || h.startsWith("retorno?")) return { tela: "retorno" };
  if (h.startsWith("pedido/")) { const [id, plano] = h.slice(7).split("/"); return { tela: "pedido", id, plano: plano || planoPadrao(SITE).id }; }
  if (h.startsWith("editar/")) { const [, id, carr] = h.split("/"); return { tela: "editar", id, carr: carr || "" }; }
  // "Testar com minha foto": abre o editor no 1º produto do carrossel, com a foto e "Escolher minha foto" à vista
  if (h.startsWith("testar") || h === "experimentar") { const [, i1, i2] = h.split("/"), id = i1 || (campanhaDoPublico(estado.publico) || {}).id || "presentes-por-orcamento"; const c = CATALOGO[id];
    return { tela: "editar", id: c ? id : "presentes-por-orcamento", carr: c ? (c.carrosseis.some(x => x.id === i2) ? i2 : c.previa) : "", produto: true }; }
  if (h === "area" || h.startsWith("area/")) { const [, aba = "", item = ""] = h.split("/"); return { tela: "area", id: aba, carr: item }; }
  if (h === "galeria" || h.startsWith("galeria/")) return { tela: "galeria", id: h.split("/")[1] || "" };
  if (h === "demo") return { tela: "campanha", id: "presentes-por-orcamento" };
  // demonstração: página própria; sem coleção, a do público escolhido
  if (h === "demonstracao" || h.startsWith("demonstracao/")) { const [, i1, i2] = h.split("/"), id = CATALOGO[i1] ? i1 : colecaoDoInicio(estado.publico).id;
    return { tela: "demonstracao", id, carr: i1 === id && CATALOGO[id].carrosseis.some(x => x.id === i2) ? i2 : "" }; }
  if (["campanhas", "colecoes", "como-funciona"].includes(h)) return { tela: "inicio", ancora: "negocio" };
  if (["negocio", "gestao", "dentro", "kits", "quem-somos"].includes(h)) return { tela: "inicio", ancora: h };
  return { tela: "inicio" };
}
let telaAtual = null;
function render(rolar = true) {
  const r = rota(), app = $("#app");
  if (r.tela === "acesso") { guardado.set(TOKEN_K, r.token); estado.area = null; estado.carrArea = null; history.replaceState(null, "", "#area"); return render(); }
  if (r.tela === "area" && !estado.area && guardado.get(TOKEN_K, "")) carregarArea();
  if (r.tela === "pedido" && planoPorId(SITE, r.plano)) { estado.plano = r.plano; if (ses) guardado.set("nna-plano", r.plano, ses); }
  const chave = r.tela + (r.id || "") + (r.plano || "") + (r.carr || ""), mesma = telaAtual === chave;
  if (!mesma || !rolar) {
    document.querySelector("dialog.fl")?.close();
    montados.forEach(m => m && m.destruir && m.destruir()); montados = [];
    app.innerHTML = r.tela === "campanha" ? viewCampanha(r.id) : r.tela === "pedido" ? viewPedido(r.id, r.plano) : r.tela === "editar" ? viewEditar(r.id, r.carr) : r.tela === "area" ? viewArea(r.id, r.carr) : r.tela === "galeria" ? viewGaleria(r.id) : r.tela === "retorno" ? viewRetorno() : r.tela === "demonstracao" ? viewDemonstracao(r.id, r.carr) : r.tela === "termos" ? viewTermos() : viewInicio();
    if (r.tela === "galeria") montarGaleria(r.id);
    if (r.tela === "inicio") { montados.push(montarInicio()); montarCapasCampanhas(); }
    if (r.tela === "retorno") montados.push(montarRetorno());
    if (r.tela === "demonstracao") { const ac = new AbortController(), v = montarVideo(ac.signal); montados.push({ destruir: () => { ac.abort(); v && v.pause(); } }); }
    if (r.tela === "pedido") { prepararPagamento(); contar("pedido"); }
    document.body.dataset.tela = r.tela;
    /* páginas da coleção Natal no Ar mantêm a identidade natalina; o resto segue a POSTAGI */
    if (["campanha", "galeria", "editar", "demonstracao"].includes(r.tela)) { document.body.dataset.colecao = "natal"; app.insertAdjacentHTML("afterbegin", `<p class="trilha"><span>POSTAGI</span><span aria-hidden="true">/</span><span class="natal-nome"><span aria-hidden="true">✦</span> Natal no Ar</span></p>`); }
    else delete document.body.dataset.colecao;
    const av = fase() && fase().aviso;
    if (av && r.tela !== "area") app.insertAdjacentHTML("afterbegin", `<p class="aviso-colecao" role="note">${esc(av)}</p>`);
    vidaNosDetalhes();
    if (r.tela === "campanha" && $("#carrossel")) {
      const demo = DEMOS[r.id], cat = CATALOGO[r.id], pv = cat && (cat.carrosseis.find(x => x.id === cat.previa) || cat.carrosseis[0]); let fmts = null;
      const marcarPm = i => document.querySelectorAll("[data-pm]").forEach(b => { const on = +b.dataset.pm === i; b.setAttribute("aria-checked", String(on)); b.classList.toggle("on", on); });
      const car = montarCarrossel($("#carrossel"), demo, { aoMudar: i => { marcarPm(i); fmts && fmts.escolher(i); }, telas: pv ? pv.telas.map((t, i) => telaCat(r.id, pv, i)) : undefined, marca: pv ? marcaExemplo(r.id, pv) : undefined });
      fmts = montarFormatos($("#formatos"), demo, { semControles: true, aoMudar: i => { marcarPm(i); car.irParaProduto(i); } });
      estado.previa = { car, fmts, marcarPm };
      montados.push(car, fmts);
      montarCapasCampanhas();
      desenharAmostras(r.id);
      montados.push(montarBarraPlanos());
      const tv = temaPorId(SITE, r.id); if (tv) px("ViewContent", { content_ids: [tv.id], content_name: tv.nome, content_type: "product", value: Math.min(...SITE.planos.map(p => p.preco)), currency: "BRL" });
    }
    if (r.tela === "editar" && $("#estudio")) {
      const box = $("#estudio");
      montados.push({ destruir: () => document.querySelector(".cv-folha")?.remove() });
      const tEd = temaPorId(SITE, box.dataset.camp);
      contar("teste");
      guardado.set(TESTE_K + box.dataset.camp, box.dataset.carr, ses);
      montados.push(montarEstudio(box, { campanha: box.dataset.camp, carrossel: box.dataset.carr, modo: "teste", nivel: 3, toast, inicio: r.produto ? "produto" : "",
        item: tEd && tEd.publico === "servico" ? "serviço" : "produto", planos: aVenda(box.dataset.camp) ? `#campanha/${box.dataset.camp}` : "",
        aoFoto: () => { contar("foto"); if (!guardado.get("nna-px-lead:" + box.dataset.camp, "", ses) && px("Lead", { content_ids: [box.dataset.camp], content_name: (tEd || COLECOES[box.dataset.camp] || {}).nome || box.dataset.camp, content_category: "teste-gratis" })) guardado.set("nna-px-lead:" + box.dataset.camp, "1", ses); },
        aoMarco: tipo => (tipo === "baixar" && contar("baixou")) || setTimeout(() => { if (rota().tela === "editar") abrirConvite(temaPorId(SITE, box.dataset.camp), tipo); }, tipo === "foto" ? 1400 : 900),
        aoTrocar: id => { guardado.set(TESTE_K + box.dataset.camp, id, ses); const h = `#editar/${box.dataset.camp}/${id}`; if (location.hash !== h) { history.replaceState(null, "", h); telaAtual = "editar" + box.dataset.camp + id; } } }));
    }
    if (r.tela === "area" && estado.area && estado.area.campanha) montarArea(r.id || "calendario", r.carr);
  }
  telaAtual = chave;
  atualizarDuvida(r);
  const ativo = { "#negocio": r.ancora === "negocio" || r.tela === "campanha", "#galeria": r.tela === "galeria" || r.tela === "editar", "#demonstracao": r.tela === "demonstracao", "#quem-somos": r.ancora === "quem-somos", "#gestao": r.ancora === "gestao", "#area": r.tela === "area" };
  document.querySelectorAll(".menu a").forEach(a => a.classList.toggle("on", !!ativo[a.getAttribute("href")]));
  fecharMenu();
  if (r.ancora === "quem-somos") { const d = $("[data-quem]"); if (d) d.open = true; }
  if (!rolar) return;
  const suave = mesma && !matchMedia("(prefers-reduced-motion: reduce)").matches ? "smooth" : "auto";
  if (r.tela === "galeria" && r.id && document.getElementById(`gal-${r.id}`)) { requestAnimationFrame(() => document.getElementById(`gal-${r.id}`).scrollIntoView({ behavior: "auto" })); return; }
  if (r.tela === "campanha" && estado.rolarPlanos) { estado.rolarPlanos = false; requestAnimationFrame(() => $("#planos")?.scrollIntoView({ behavior: "auto" })); }
  else if (r.ancora) requestAnimationFrame(() => document.getElementById(r.ancora)?.scrollIntoView({ behavior: suave }));
  else scrollTo(0, 0);
}

document.addEventListener("click", e => {
  const manter = fn => { const y = scrollY; fn(); render(false); scrollTo(0, y); };
  const est = e.target.closest("[data-estrela]");
  if (est) { est.classList.remove("gira"); void est.getBoundingClientRect(); est.classList.add("gira"); setTimeout(() => est.classList.remove("gira"), 600); return; }
  const pm = e.target.closest("[data-pm]");
  if (pm && estado.previa) {
    const i = +pm.dataset.pm, pv = estado.previa;
    pv.marcarPm(i); pv.fmts.escolher(i); pv.car.irParaProduto(i);
    const tela = document.querySelectorAll("#carrossel .car-item")[i + 1]; if (tela && !calmo()) { tela.classList.remove("pulso"); void tela.offsetWidth; tela.classList.add("pulso"); }
    return;
  }
  const ab = e.target.closest("[data-aba-prev]");
  if (ab && estado.previa) {
    const f = ab.dataset.abaPrev;
    document.querySelectorAll("[data-aba-prev]").forEach(b => b.setAttribute("aria-selected", String(b === ab)));
    $("#carrossel").hidden = f !== "carrossel"; $("#formatos").hidden = f === "carrossel";
    if (f === "carrossel") estado.previa.fmts.destruir(); else estado.previa.fmts.mostrar(f);
    return;
  }
  const fo = e.target.closest("[data-folhear]");
  if (fo) { const [c, x] = fo.dataset.folhear.split(":"); abrirFolheador(c, x); return; }
  const ep = e.target.closest("[data-escolher-plano]");
  if (ep) { aplicarPlano(ep.dataset.escolherPlano); return; }
  const pl = e.target.closest("[data-plano]");
  if (pl) { aplicarPlano(pl.dataset.plano); return; }
  if (e.target.closest("[data-ir-planos]")) { $("#planos")?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); return; }
  const pir = e.target.closest("[data-plano-ir]"); // botão de um plano: a campanha abre com ele escolhido
  if (pir && planoPorId(SITE, pir.dataset.planoIr)) { estado.plano = pir.dataset.planoIr; if (ses) guardado.set("nna-plano", estado.plano, ses); }
  if (e.target.closest("[data-voltar-planos]")) estado.rolarPlanos = true;
  const pb = e.target.closest("[data-publico]");
  if (pb) { manter(() => { estado.publico = pb.dataset.publico; guardado.set("nna-publico", estado.publico); }); return; }
  const cl = e.target.closest("[data-cal]");
  if (cl) {
    estado.cal = cl.dataset.cal;
    document.querySelectorAll("[data-cal]").forEach(b => { const on = b.dataset.cal === estado.cal; b.classList.toggle("on", on); b.setAttribute("aria-selected", String(on)); });
    document.querySelectorAll("[data-calv]").forEach(l => l.hidden = l.dataset.calv !== estado.cal);
    return;
  }
  const cp = e.target.closest("[data-copiar]");
  if (cp) { navigator.clipboard.writeText(document.getElementById(cp.dataset.copiar).innerText).then(() => toast(cp.dataset.ok || "Texto copiado."), () => toast("Selecione o texto e copie.")); return; }
  if (e.target.closest("[data-sair]")) { guardado.set(TOKEN_K, null); estado.area = null; render(false); toast("Acesso removido deste aparelho."); return; }
  const a = e.target.closest('a[href^="#"]');
  if (a && a.getAttribute("href") === location.hash) { e.preventDefault(); render(); }
});
/* planos: teclado (setas e espaço/enter), como um grupo de opções */
document.addEventListener("keydown", e => {
  const pl = e.target.closest && e.target.closest("[data-plano]");
  if (!pl) return;
  const ids = SITE.planos.map(p => p.id), i = ids.indexOf(pl.dataset.plano);
  if (e.key === " " || e.key === "Enter") { e.preventDefault(); aplicarPlano(pl.dataset.plano, true); }
  if (["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp"].includes(e.key)) { e.preventDefault(); const d = /Right|Down/.test(e.key) ? 1 : -1; aplicarPlano(ids[(i + d + ids.length) % ids.length], true); }
});
addEventListener("hashchange", () => render());
/* menu do cabeçalho (celular): abre e fecha pelo botão; fecha ao escolher, ao tocar fora e com Esc */
function fecharMenu() { const b = $("[data-menu-bt]"); if (b && b.getAttribute("aria-expanded") === "true") { b.setAttribute("aria-expanded", "false"); document.body.classList.remove("menu-aberto"); } }
document.addEventListener("click", e => {
  const b = e.target.closest("[data-menu-bt]");
  if (b) { const abrir = b.getAttribute("aria-expanded") !== "true"; b.setAttribute("aria-expanded", String(abrir)); document.body.classList.toggle("menu-aberto", abrir); if (abrir) $("#menu a")?.focus(); return; }
  if (!e.target.closest("#menu")) fecharMenu(); else if (e.target.closest("a")) setTimeout(fecharMenu, 0);
}, true);
document.addEventListener("keydown", e => { if (e.key === "Escape" && document.body.classList.contains("menu-aberto")) { fecharMenu(); $("[data-menu-bt]")?.focus(); } });
/* rodapé: só os dados comerciais confirmados (SITE.empresa); nada aparece enquanto estiverem vazios */
(() => { const e = SITE.empresa || {}, el = $("[data-empresa]"); if (!el) return;
  const w = linkContato(e.whatsapp, SITE.saudacao || "");
  const itens = [e.razaoSocial && esc(e.razaoSocial), e.cnpj && `CNPJ ${esc(e.cnpj)}`, e.endereco && esc(e.endereco), e.email && `<a href="mailto:${esc(e.email)}">${esc(e.email)}</a>`, w && `<a href="${esc(w)}" target="_blank" rel="noopener">WhatsApp ${esc(foneBR(e.whatsapp))}</a>`].filter(Boolean);
  if (itens.length) { el.innerHTML = itens.map(i => `<span>${i}</span>`).join(""); el.hidden = false; } })();
if (document.fonts) document.fonts.ready.then(() => document.documentElement.classList.add("fontes-ok"));
contar("visita");
render();
/* Pixel da Meta: depois do 1º desenho (o endereço já está limpo: sem #acesso= nem o pedido da volta do pagamento) */
if ((SITE.metaPixelSites || []).includes(location.hostname)) iniciarPixel(SITE.metaPixel);
{ const r0 = rota(); if (r0.tela === "campanha") { const tv = temaPorId(SITE, r0.id); if (tv) px("ViewContent", { content_ids: [tv.id], content_name: tv.nome, content_type: "product", value: Math.min(...SITE.planos.map(p => p.preco)), currency: "BRL" }); } }
/* revisão do pedido: continuar para o pagamento */
document.addEventListener("submit", e => { const f = e.target.closest("[data-pagar]"); if (!f) return; e.preventDefault(); enviarPedido(f); });
document.addEventListener("submit", e => { const f = e.target.closest("[data-lead]"); if (!f) return; e.preventDefault(); enviarLead(f); });
document.addEventListener("input", e => { if (e.target.matches("[data-cupom-campo]")) atualizarCupomPedido(e.target.closest("form")); });
/* área: escolher outro roteiro de Reel; marcar um dia do calendário como feito */
document.addEventListener("change", e => {
  const fd = e.target.closest && e.target.closest("[data-feito]");
  if (fd && estado.area && estado.area.campanha) { const [k, dia] = fd.dataset.feito.split(":"), c = estado.area.campanha, fe = feitos(c, k);
    fd.checked ? fe.add(+dia) : fe.delete(+dia); guardado.set(feitosK(c, k), JSON.stringify([...fe])); render(false); return; }
  const s = e.target.closest && e.target.closest("[data-ir-reel]");
  if (s) location.hash = `#area/reels/${s.value}`;
});
