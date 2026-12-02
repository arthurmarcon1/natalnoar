import { SITE } from "../config.js";
import { DEMOS } from "../amostra/index.js";
import {
  fmtBRL, temasDoPublico, publicoPorId, temaPorId, estadoCompra, linkContato,
  planoPorId, planoPadrao, pecasDoPlano, entregasDoPlano, calendariosDoConteudo
} from "./logic.js";
import { montarEstudio } from "./estudio-editor.js";
import { montarCarrossel, montarFormatos } from "./demo.js";
import { CATALOGO, GRUPOS, COLECOES, carrosseisDoNivel, estiloOriginal, marcaExemplo, legendaPreenchida } from "../catalogo/index.js";
import { miniatura, desenharExemplo, fotoDeArquivo, carregarFontes } from "./render.js";
import { desenharEstudio, carregarPar } from "./estudio.js";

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
const estado = {
  publico: publicoPorId(SITE, guardado.get("nna-publico", "loja")) ? guardado.get("nna-publico", "loja") : "loja",
  plano: planoPorId(SITE, ses && guardado.get("nna-plano", "", ses)) ? guardado.get("nna-plano", "", ses) : planoPadrao(SITE).id,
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

/* ---------- planos ---------- */
/* capas reais do catálogo (desenhadas pelo próprio motor do editor) */
const telaCat = (campId, x, i = 0) => ({ ...x.telas[i], estilo: estiloOriginal(campId, x) });
function capaCat(campId, carrId, largura) {
  const c = CATALOGO[campId], x = c && (c.carrosseis.find(y => y.id === carrId) || c.carrosseis[0]);
  return x ? miniatura(telaCat(campId, x), { marca: marcaExemplo(campId, x) }, largura).catch(() => "") : Promise.resolve("");
}
function planoCard(p, { recomendado = "" } = {}) {
  const on = p.id === estado.plano;
  return `<div class="plano ${on ? "on" : ""} ${p.id === recomendado ? "recomendado" : ""}" role="radio" tabindex="${on ? 0 : -1}" aria-checked="${on}" data-plano="${p.id}">
    ${p.id === recomendado ? `<span class="pl-tag">Recomendado</span>` : ""}
    <div class="pl-topo"><b class="pl-nome">${esc(p.nome)}</b><span class="pl-preco num">${fmtBRL(p.preco)}</span><span class="pl-check" aria-hidden="true"></span></div>
    <div class="pl-capas" data-capas="${p.nivel}" aria-hidden="true"></div>
    <p class="pl-qtd">${esc(p.qtd)}</p>
    <ul class="pl-itens">${p.itens.map(m => `<li>${esc(m)}</li>`).join("")}</ul>
    ${p.destaque ? `<p class="pl-destaque">${esc(p.destaque)}</p>` : ""}
  </div>`;
}
async function preencherCapas(tema) {
  const c = tema && CATALOGO[tema.id]; if (!c) return;
  const [base, extras, virada] = await Promise.all([1, 2, 3].map(n => Promise.all(c.carrosseis.filter(x => x.nivel === n).map(async x => ({ x, u: await capaCat(c.id, x.id, 220) })))));
  const imgs = (lista, cls = "") => lista.filter(v => v.u).map(({ x, u }) => `<a href="#editar/${c.id}/${x.id}" data-capa-link title="Abrir no editor: ${esc(x.nome)}"><img class="${cls}" src="${u}" alt="${esc(x.nome)}"></a>`).join("");
  document.querySelectorAll("[data-capas]").forEach(box => {
    const n = +box.dataset.capas;
    box.innerHTML = n === 1 ? imgs(base)
      : n === 2 ? `<span class="pl-rot">Tudo do Pronto +</span>${imgs(extras, "nova")}`
      : `<span class="pl-rot">Tudo do Completo +</span>${imgs(virada, "nova virada")}`;
  });
}
function resumoPlano(tema, p) {
  return `<p class="pl-escolhido" id="pl-escolhido" aria-live="polite"><span>${esc(tema.nome)} ·</span> <b>${esc(p.nome)}</b> <span class="num">${fmtBRL(p.preco)}</span></p>`;
}
function secaoPlanos(tema) {
  const p = planoAtual();
  return `<section class="wrap bloco planos-sec" id="planos" aria-labelledby="planos-t">
    <h2 id="planos-t" class="sub-t">Escolha seu plano</h2>
    <p class="hint">Compra única. O preço é o valor total do plano.</p>
    <div class="planos" role="radiogroup" aria-label="Planos">${SITE.planos.map(planoCard).join("")}</div>
    <p class="pl-todos">${esc(SITE.incluemTodos)}</p>
    <div class="pl-acao">${resumoPlano(tema, p)}<div id="pl-botao">${botaoComprar(tema, p, "block")}</div></div>
  </section>`;
}

/* ---------- "Ver o que vem no kit" (acompanha o plano) ---------- */
function verTudo(demo, plano, { trechos = false, tema = null } = {}) {
  const t = demo.trechos, [p1, p2, p3] = demo.produtos, f = [demo.capaFoto, p1.foto, p2.foto, p3.foto].map(esc);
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
      ${trechos ? `<h3 class="trechos-t">Tirado do kit</h3><div class="trechos">
        <article class="trecho"><span class="eyebrow">Roteiro de Reel · ${esc(t.reel.duracao)}</span><b class="tr-nome">${marc(t.reel.nome)}</b>
          <p><b>Abertura.</b> Grave: ${marc(t.reel.abertura.filmar)}<br><span class="tr-fala">Fale: “${marc(t.reel.abertura.fala)}”</span></p>
          <p><b>Cena 1.</b> Grave: ${marc(t.reel.cena.filmar)}<br><span class="tr-fala">Texto na tela: “${marc(t.reel.cena.texto)}”</span></p><p class="hint">${esc(t.reel.resto)}</p></article>
        <article class="trecho tr-story"><span class="eyebrow">Stories · tela ${t.story.tela} de 3</span><b class="tr-nome">${marc(t.story.nome)}</b>
          <canvas data-trecho-story width="1080" height="1920" role="img" aria-label="Tela de Stories do kit: ${esc(t.story.c.pergunta.replace(/\*/g, ""))}"></canvas><p class="hint">${esc(t.story.adesivo)}. Você coloca o adesivo no Instagram.</p></article>
        <article class="trecho"><span class="eyebrow">Calendário · primeiros dias</span><ul>${t.calendario.map(d => `<li><b>Dia ${d.dia}</b> ${d.pecas.map(marc).join("<br>")}</li>`).join("")}</ul><p class="hint">${esc(t.calendarioResto)}</p>
          <span class="eyebrow">Legenda</span><p>${multi(t.legenda)}</p></article>
      </div>` : ""}
      <ol class="passos"><li><b>Escolha o plano</b><span>Compra única, ${aPartirMin}.</span></li><li><b>Receba o link de acesso</b><span>A campanha fica na sua área.</span></li><li><b>Troque fotos, preços e a marca</b><span>No celular, direto no site.</span></li><li><b>Baixe e publique</b><span>Seguindo o calendário.</span></li></ol>
      ${tema ? botaoComprar(tema, plano, "block kit-comprar") : `<a class="btn grande block kit-comprar" href="#campanhas">Escolher minha campanha</a>`}
    </div></details>`;
}
/* desenha a tela de Stories tirada do kit (vitrine da campanha) */
function desenharTrechoStory(campId) {
  const cv = document.querySelector("[data-trecho-story]"), demo = DEMOS[campId]; if (!cv || !demo) return;
  const st = demo.trechos.story;
  desenharExemplo(cv, { ...st, estilo: estiloOriginal(campId, { nivel: 1 }) }, { marca: marcaExemplo(campId, null) });
}
const conviteGestao = () => `<p class="cv-folha">Quer alguém cuidando do seu Instagram o ano todo? <a href="#gestao">Gestão mensal</a></p>`;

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
   A visitante escolhe o segmento, vê o carrossel do dia 1 da coleção num celular (desenhado pelo
   mesmo motor do editor), folheia com o dedo e digita o nome da marca, que entra na arte na hora.
   Nada é enviado: o nome fica só nesta aba (sessionStorage). */
const NOME_K = "nna-nome-teste";
const segCampanha = seg => campanhaDoPublico(seg) || campanhaDoPublico("loja");
const ab = seg => DEMOS[segCampanha(seg).id].abertura;
const carrDoCat = (campId, id) => CATALOGO[campId].carrosseis.find(x => x.id === id);
/* peças do catálogo (carrossel, estilo, fotos e fontes) prontas para o motor desenhar */
async function pecasCat(campId, carrId) {
  const x = carrDoCat(campId, carrId), estilo = estiloOriginal(campId, x);
  const [imgs] = await Promise.all([Promise.all(x.telas.map(tl => Promise.all((tl.f || []).map(fotoDeArquivo)))), carregarPar(estilo.par)]);
  return { x, estilo, imgs };
}
const desenharPeca = (ctx, p, i, marca, caixas) => desenharEstudio(ctx, p.x.telas[i], p.estilo, { marca, imgs: p.imgs[i], ajustes: p.x.telas[i].aj || [], caixas });
const nomeDigitado = () => (guardado.get(NOME_K, "", ses || undefined) || "").trim();
const vendasHome = () => SITE.publicos.map(p => campanhaDoPublico(p.id)).filter(Boolean);
/* o kit de entrada (Natal Pronto): o que os R$ 89,90 compram, sempre lido da configuração */
const kitBase = () => SITE.planos.find(p => p.nivel === 1) || planoPadrao(SITE);
const ofertaPlanos = () => `${SITE.planos.length} planos, a partir de ${fmtBRL(Math.min(...SITE.planos.map(p => p.preco)))} · pagamento único`;
const ofertaPlanosHTML = () => { const [a, b] = ofertaPlanos().split(" · "); return `<span>${esc(a)}</span> <span class="ab-preco-b"><span class="ab-preco-sep">· </span>${esc(b)}</span>`; };
/* comparação dos 3 planos da coleção do público escolhido; o Natal + Virada (último nível) em destaque,
   com uma capa de Natal e uma de Réveillon da própria coleção */
function planosHomeHTML(seg) {
  const t = segCampanha(seg), topo = Math.max(...SITE.planos.map(p => p.nivel));
  const natal = DEMOS[t.id].abertura.carrossel, rev = (CATALOGO[t.id].carrosseis.find(x => x.nivel === 3) || {}).id;
  return SITE.planos.map(p => { const v = p.nivel === topo;
    return `<article class="plh${v ? " plh-virada" : ""}" data-plh="${p.id}">
      ${v ? `<p class="plh-tag">Natal + Ano-Novo</p>
      <div class="plh-capas"><figure><img data-capa-carr="${t.id}:${natal}" alt="Capa de Natal incluída: ${esc(carrDoCat(t.id, natal).nome)}"><figcaption>Natal</figcaption></figure>${rev ? `<figure><img data-capa-carr="${t.id}:${rev}" alt="Capa de Réveillon incluída: ${esc(carrDoCat(t.id, rev).nome)}"><figcaption>Réveillon</figcaption></figure>` : ""}</div>
      <p class="plh-frase">Seu conteúdo já está pronto até a virada.</p>` : ""}
      <h3 class="plh-nome">${esc(p.nome)} <span>· ${fmtBRL(p.preco)}</span></h3>
      <p class="plh-unico">Pagamento único</p>
      ${v ? `<p class="plh-dif"><span>Calendário</span><b>${esc(p.calendarioTexto || `Calendário de ${p.calendario}`)}</b></p>` : ""}
      <ul class="plh-lista">${v ? "" : `<li>${esc(p.calendarioTexto || `Calendário de ${p.calendario}`)}</li>`}<li>${p.carrosseis} carrosséis</li><li>${p.roteiros} roteiros de Reels</li><li>${p.stories} sequências de Stories</li></ul>
      <a class="btn ${v ? "grande" : "ghost"} plh-btn" href="#campanha/${t.id}" data-voltar-planos data-plano-ir="${p.id}"><span>${v ? "Quero Natal + Virada" : `Quero o ${esc(p.nome)}`}</span></a>
    </article>`; }).join("");
}
/* as 5 capas da abertura: as 3 da amostra primeiro, depois os outros carrosséis do kit */
const capasDaFaixa = seg => { const t = segCampanha(seg), a = ab(seg), n1 = CATALOGO[t.id].carrosseis.filter(x => x.nivel === 1).map(x => x.id);
  return [...a.capas, ...n1.filter(id => !a.capas.includes(id))]; };
/* as 3 amostras reais que o "Abrir meu kit" revela: Stories, abertura do Reel e Dia 1 */
function amostrasHTML(seg) {
  const t = segCampanha(seg), d = DEMOS[t.id], tr = d.trechos, dia = tr.calendario[0], x1 = carrDoCat(t.id, d.abertura.primeiroDia.carrossel);
  return `<article class="ak ak-story"><p class="ak-rot">Stories · tela ${tr.story.tela} de 3</p>
      <canvas width="1080" height="1920" data-ak-story role="img" aria-label="Tela de Stories: ${esc(tr.story.nome)}"></canvas>
      <p class="ak-nota">${esc(tr.story.adesivo)}</p></article>
    <article class="ak ak-reel"><p class="ak-rot">Roteiro de Reel · ${esc(tr.reel.duracao)}</p><h3>${marc(tr.reel.nome)}</h3>
      <p><b>Abertura.</b> Grave: ${marc(tr.reel.abertura.filmar)}</p><p class="ak-fala">Fale: “${marc(tr.reel.abertura.fala)}”</p>
      <p><b>Cena 1.</b> Grave: ${marc(tr.reel.cena.filmar)}</p><p class="ak-nota">Texto na tela: “${marc(tr.reel.cena.texto)}”</p></article>
    <article class="ak ak-dia"><p class="ak-rot">Calendário · Dia ${dia.dia}</p>
      <div class="ak-dia-in"><canvas width="1080" height="1350" data-ak-dia role="img" aria-label="Capa do carrossel ${esc(x1.nome)}"></canvas>
      <ul>${dia.pecas.map(pc => `<li>${marc(pc)}</li>`).join("")}</ul></div>
      <p><b>Preparar.</b> ${esc(d.abertura.primeiroDia.instrucao)}</p></article>`;
}
function viewInicio() {
  const seg = estado.publico, a = ab(seg), t = segCampanha(seg), nome = guardado.get(NOME_K, "", ses || undefined), kb = kitBase();
  const vendas = vendasHome(), ids = [...vendas.map(v => v.id), ...Object.keys(CATALOGO).filter(id => !vendas.some(v => v.id === id))];
  const nCarr = Object.values(CATALOGO).reduce((n, c) => n + c.carrosseis.length, 0), nCamp = Object.keys(CATALOGO).length;
  const l = linkContato(SITE.contatoGestao, SITE.mensagemGestao);
  return `
  <div class="natal">
  <section class="ab" id="campanhas" data-seg="${seg}" data-kit="fechado">
    <div class="wrap ab-in">
      <div class="ab-cab">
        <p class="ab-colecao"><span class="ab-col-n">Coleção 01</span><span class="ab-col-nome"><span aria-hidden="true">✦</span> Natal no Ar</span></p>
        <h1 class="ab-h1"><span class="ab-pre">Fim de ano corrido?</span><span class="ab-big">Seu conteúdo <span class="ab-vp"><em>vem pronto.</em><svg class="ab-volta" aria-hidden="true"><path class="ab-traco"/><circle class="ab-ponto" r="6"/></svg></span></span></h1>
        <p class="ab-sub">Escolha um kit de Natal ou Natal + Ano-Novo para suas redes sociais. Coloque suas fotos e sua marca nas artes, baixe e publique.</p>
      </div>
      <div class="ab-seg">
        <p class="seg-rot" id="seg-rot">Toque para ver a prévia do seu kit</p>
        <div class="seg" role="radiogroup" aria-labelledby="seg-rot">
          ${SITE.publicos.map(p => `<button type="button" role="radio" data-seg="${p.id}" aria-checked="${p.id === seg}">${p.id === "loja" ? "Tenho uma loja" : "Presto serviços"}</button>`).join("")}
        </div>
      </div>
      <div class="ab-palco">
        <div class="ab-trilho" id="ab-trilho" tabindex="0" role="region" aria-roledescription="carrossel" aria-label="Os ${kb.carrosseis} carrosséis do kit. Deslize para folhear.">
          ${capasDaFaixa(seg).map((id, i) => `<figure class="ab-capa" data-i="${i}"><canvas width="1080" height="1350" role="img"></canvas><svg class="ab-circ" viewBox="0 0 1080 1350" preserveAspectRatio="none" aria-hidden="true"><path/></svg></figure>`).join("")}
        </div>
        <div class="ab-nav"><button type="button" class="ab-seta" data-ab-ir="-1" aria-label="Capa anterior">‹</button><span class="ab-cont" data-ab-cont aria-live="polite">1 / ${kb.carrosseis}</span><button type="button" class="ab-seta" data-ab-ir="1" aria-label="Próxima capa">›</button><button type="button" class="ab-link ab-nome-link" data-ver-nome ${nome.trim() ? "hidden" : ""}>Ver com o nome da minha marca</button></div>
        <div class="ab-kit" id="ab-kit" role="region" aria-label="Amostras do kit" hidden>
          <button type="button" class="ab-voltar" data-fechar-kit>‹ Voltar às capas</button>
          <div class="ab-amostras" data-amostras>${amostrasHTML(seg)}</div>
        </div>
      </div>
      <div class="ab-compra">
        <div class="ab-marca">
          <div class="ab-nome" data-ab-nome ${nome.trim() ? "" : "hidden"}>
            <label for="nome-marca">O nome da sua marca</label>
            <input id="nome-marca" data-nome-marca maxlength="40" autocomplete="organization" enterkeyhint="done" placeholder="${esc(a.marcaVazia)}" value="${esc(nome)}">
          </div>
        </div>
        <p class="ab-preco" data-kit-titulo>${ofertaPlanosHTML()}</p>
        <div class="ab-acoes">
          <a class="btn grande ab-comparar" href="#kits" data-comparar><span>Comparar os ${SITE.planos.length} planos</span></a>
          <button type="button" class="ab-link" data-abrir-kit aria-expanded="false" aria-controls="ab-kit">Espiar o kit</button>
        </div>
      </div>
    </div>
  </section>

  <section class="wrap demo-sec" id="como-editar" aria-labelledby="video-t">
    <div class="dm-cab">
      <p class="pg-eyebrow">Como funciona</p>
      <h2 id="video-t" class="pg-h">Troque a foto, o nome e o preço. <span>Publique.</span></h2>
    </div>
    ${videoHTML()}
    <div class="dm-corpo">
      <ol class="dm-passos">
        <li><span class="pg-n">01</span><span><b>Escolha a campanha</b> da sua loja ou do seu serviço.</span></li>
        <li><span class="pg-n">02</span><span><b>Coloque suas fotos</b>, os preços e a sua marca, direto no celular.</span></li>
        <li><span class="pg-n">03</span><span><b>Baixe e publique</b> com a legenda, o roteiro e o calendário do dia.</span></li>
      </ol>
      <a class="btn grande" href="#editar/${t.id}/${a.carrossel}" data-testar><span>Testar com minha foto</span></a>
    </div>
  </section>

  <section class="wrap kits-sec" id="kits" aria-labelledby="kits-t">
    <div class="kits-cab">
      <h2 id="kits-t" class="h2-sec">Escolha seu kit de Natal</h2>
      <p class="kits-sub">${SITE.planos.length} planos de pagamento único para <b data-kits-nome>${esc(t.nome)}</b>.</p>
      <div class="seg seg-kits" role="radiogroup" aria-label="Seu negócio">${SITE.publicos.map(p => `<button type="button" role="radio" data-seg-kits="${p.id}" aria-checked="${p.id === seg}">${p.id === "loja" ? "Tenho uma loja" : "Presto serviços"}</button>`).join("")}</div>
    </div>
    <div class="planos-home" data-planos-home>${planosHomeHTML(seg)}</div>
  </section>

  <section class="bloco galeria-home" aria-labelledby="gal-t">
    <div class="wrap"><h2 id="gal-t" class="h2-sec">Todas as campanhas</h2><p class="hint">${nCarr} carrosséis em ${nCamp} campanhas de Natal. Deslize e toque para abrir.</p></div>
    <div class="gal-faixa">${ids.map(id => { const tm = temaPorId(SITE, id), venda = !!tm && tm.status === "disponivel" && !!DEMOS[id], nm = tm ? tm.nome : COLECOES[id].nome;
      return `<a href="${venda ? `#campanha/${id}` : `#galeria/${id}`}" class="gh-capa${venda ? " venda" : ""}"><span class="gh-img"><img data-capa-camp="${id}" alt="Capa: ${esc(nm)}" loading="lazy"></span><span class="gh-nome">${esc(nm)}</span><span class="gh-ir">${venda ? `<span class="gh-selo">À venda</span> ${semQuebra(aPartirMin)} →` : `Ver ${CATALOGO[id].carrosseis.length} modelos →`}</span></a>`; }).join("")}</div>
    <div class="wrap"><a class="btn ghost" href="#galeria">Explorar a galeria</a></div>
  </section>
  </div>

  <section class="wrap pg-colecoes" id="colecoes" aria-labelledby="col-t">
    <h2 id="col-t" class="pg-eyebrow">Coleções POSTAGI</h2>
    <div class="col-faixa">
      ${(SITE.colecoes || []).map(c => c.status === "atual"
        ? `<a class="col-item atual" href="${esc(c.link)}"><span class="col-n">${esc(c.numero)}</span><span class="col-nome">${c.id === "natal-no-ar" ? `<span aria-hidden="true">✦</span> ` : ""}${esc(c.nome)}</span><span class="col-info">Disponível agora · ${nCamp} campanhas</span></a>`
        : `<div class="col-item"><span class="col-n">${esc(c.numero)}</span><span class="col-nome">${esc(c.nome)}</span><span class="col-info">${esc(c.resumo || "Em preparação")}</span></div>`).join("")}
      ${(SITE.colecoes || []).some(c => c.status !== "atual") ? "" : `<div class="col-item proxima"><span class="col-n">${String((SITE.colecoes || []).length + 1).padStart(2, "0")}</span><span class="col-nome">Próxima temporada</span><span class="col-info">Novas campanhas a caminho</span></div>`}
    </div>
  </section>

  <section class="wrap gestao-sec" id="gestao" aria-labelledby="gestao-t">
    <h2 id="gestao-t" class="gs-t">Gestão mensal de conteúdo</h2>
    <p>Quer alguém cuidando do seu Instagram o ano todo? Me conte sobre o seu negócio e eu preparo uma proposta.</p>
    ${l ? `<a class="gs-link" href="${esc(l)}" target="_blank" rel="noopener" id="btn-gestao">Conversar sobre gestão mensal <span aria-hidden="true">↗</span></a>`
        : `<p class="aviso" id="btn-gestao">O contato para a gestão mensal ainda não foi configurado.</p>`}
  </section>`;
}
/* vídeo do editor (config videoTutorial): capa parada; o botão toca do início, com os controles do aparelho */
function videoHTML() {
  const v = SITE.videoTutorial || {}; if (!v.src) return "";
  const convite = `${v.convite || "Ver como trocar minha foto"}${v.duracao ? ` · ${v.duracao} s` : ""}`;
  return `<div class="dm-tela${v.horizontal ? " dm-horizontal" : ""}">
    <video data-video ${v.poster ? `poster="${esc(v.poster)}"` : ""} preload="none" playsinline disablepictureinpicture controlslist="nodownload noplaybackrate" aria-label="${esc(v.descricao || `Vídeo: ${v.convite || "como trocar a foto no editor"}`)}"><source src="${esc(v.src)}" type="video/mp4">${v.webm ? `<source src="${esc(v.webm)}" type="video/webm">` : ""}${v.legendas ? `<track kind="subtitles" src="${esc(v.legendas)}" srclang="pt-BR" label="Português" default>` : ""}</video>
    <button type="button" class="dm-play" data-play><span class="dm-play-ic" aria-hidden="true"></span><span>${esc(convite)}</span></button>
  </div>`;
}
/* "Seu primeiro dia de campanha" (página da campanha) */
function dia1HTML(campId) {
  const d = DEMOS[campId].abertura.primeiroDia, x = carrDoCat(campId, d.carrossel);
  return `<div class="dia1-card">
    <canvas class="dia1-arte" width="1080" height="1350" data-dia1-arte role="img" aria-label="Capa do carrossel ${esc(x.nome)}"></canvas>
    <div class="dia1-txt">
      <p class="eyebrow" id="dia1-t">Seu primeiro dia de campanha</p>
      <p class="dia1-dia"><span>Dia 1</span> Carrossel</p>
      <h3>${esc(x.nome)}</h3>
      <p>${esc(d.instrucao)}</p>
    </div>
    <div class="dia1-acao"><button type="button" class="btn grande" data-ir-planos><span>Quero essa campanha · ${semQuebra(aPartirMin)}</span></button></div></div>`;
}
async function desenharDia1(campId) {
  const cv = document.querySelector("[data-dia1-arte]"), d = DEMOS[campId] && DEMOS[campId].abertura.primeiroDia; if (!cv || !d) return;
  const [p] = await Promise.all([pecasCat(campId, d.carrossel), carregarFontes()]);
  if (cv.isConnected) desenharPeca(cv.getContext("2d"), p, 0, nomeDigitado() || marcaExemplo(campId, p.x));
}
function montarCapasCampanhas(dentro = document) {
  dentro.querySelectorAll("[data-capa-camp]").forEach(img => capaCat(img.dataset.capaCamp, null, 540).then(u => { img.src = u; }));
  dentro.querySelectorAll("[data-capa-carr]").forEach(img => { const [c, x] = img.dataset.capaCarr.split(":"); capaCat(c, x, 420).then(u => { img.src = u; }); });
}
/* abertura: as capas do kit numa faixa diagonal (no celular, uma faixa que se folheia), o gesto de
   "Abrir meu kit" (as capas se afastam e aparecem 3 amostras reais) e o nome da marca nas capas.
   A posição da faixa é um número (pos = capa da frente); cada capa se coloca pela distância até ela. */
const JEITO = [[0, 0], [2.2, 14], [-1.6, -10], [2.8, 8], [-2, -6]]; // inclinação (graus) e altura (px) de cada capa
function montarAbertura() {
  const raiz = $(".ab"); if (!raiz) return null;
  const trilho = $("#ab-trilho"), cartoes = [...trilho.querySelectorAll(".ab-capa")], input = $("[data-nome-marca]"), kit = $("#ab-kit");
  let seg = estado.publico, dados = null, versao = 0, vivo = true, espera = 0, ultimo = input.value.trim(), pos = 0, raf = 0, aberto = false, fade = 1;
  const ac = new AbortController(), n = cartoes.length;
  const marcaAgora = () => (input.value || "").trim() || ab(seg).marcaVazia;
  const celular = () => !matchMedia("(min-width:900px)").matches;
  async function carregar(s) {
    const t = segCampanha(s);
    const [capas] = await Promise.all([Promise.all(capasDaFaixa(s).map(id => pecasCat(t.id, id))), carregarFontes()]);
    return { t, capas, primeiro: await pecasCat(t.id, DEMOS[t.id].abertura.primeiroDia.carrossel) };
  }
  function pintar() {
    if (!dados || !vivo) return;
    const marca = marcaAgora();
    cartoes.forEach((c, i) => { const cx = []; desenharPeca(c.querySelector("canvas").getContext("2d"), dados.capas[i], 0, marca, cx);
      c.caixaMarca = cx.find(b => b.campo === "marca") || null; c.querySelector("canvas").setAttribute("aria-label", `Capa: ${dados.capas[i].x.nome}`); });
    pintarAmostras();
    raiz.dataset.marca = marca; raiz.dataset.carrossel = dados.capas[frente()].x.id; raiz.dataset.pronto = "1";
  }
  function pintarAmostras() {
    if (!dados) return; const marca = marcaAgora(), t = dados.t, st = DEMOS[t.id].trechos.story;
    const cs = kit.querySelector("[data-ak-story]"); if (cs) desenharExemplo(cs, { ...st, estilo: estiloOriginal(t.id, { nivel: 1 }) }, { marca });
    const cd = kit.querySelector("[data-ak-dia]"); if (cd) desenharPeca(cd.getContext("2d"), dados.primeiro, 0, marca);
  }
  const frente = () => Math.max(0, Math.min(n - 1, Math.round(pos)));
  /* cada capa se coloca pela distância d até a da frente: diagonal no computador, faixa no celular */
  function dispor() {
    raf = 0; const cel = celular(), cw = cartoes[0].offsetWidth || 280;
    const passoX = cw * (cel ? .8 : .62), passoY = cel ? -cw * .03 : -cw * .16, giro = cel ? .5 : 1;
    cartoes.forEach((c, i) => {
      const d = i - pos, ad = Math.abs(d), [r, h] = JEITO[i % JEITO.length];
      let x = d * passoX, y = d * passoY + h * giro * Math.min(ad, 1), rot = (cel ? -1 : -4) + r * giro * Math.min(ad, 1), sc = 1 - Math.min(ad, 3) * (cel ? .03 : .05);
      let op = d < 0 ? Math.max(0, 1 + d * 1.4) : ad > 3.4 ? Math.max(0, 4.4 - ad) : 1;
      if (aberto) { x = x * 1.6 + (d >= 0 ? cw * .9 : -cw * .4); y += cel ? 0 : -cw * .1; sc *= .86; op *= cel ? 0 : .22; }
      c.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) rotate(${rot.toFixed(2)}deg) scale(${sc.toFixed(3)})`;
      c.style.opacity = (op * fade).toFixed(3); c.style.zIndex = String(50 - Math.round(ad * 10));
      c.dataset.pos = String(Math.round(d)); c.setAttribute("aria-hidden", String(Math.round(d) !== 0));
    });
    const f = frente(); raiz.querySelector("[data-ab-cont]").textContent = `${f + 1} / ${n}`;
    raiz.querySelectorAll("[data-ab-ir]").forEach(b => { b.disabled = (+b.dataset.abIr < 0 && f === 0) || (+b.dataset.abIr > 0 && f === n - 1); });
    if (dados) raiz.dataset.carrossel = dados.capas[f].x.id;
  }
  const agendar = () => { if (!raf) raf = requestAnimationFrame(dispor); };
  let tween = 0;
  function irPara(alvo, dur = 420) {
    alvo = Math.max(0, Math.min(n - 1, alvo)); cancelAnimationFrame(tween); limparCirculo();
    if (calmo() || dur === 0) { pos = alvo; dispor(); return Promise.resolve(); }
    const de = pos, t0 = performance.now();
    return new Promise(ok => { const passo = agora => { const k = Math.min(1, (agora - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      pos = de + (alvo - de) * e; dispor(); if (k < 1) tween = requestAnimationFrame(passo); else ok(); }; tween = requestAnimationFrame(passo); });
  }
  /* o traço coral circula a assinatura da capa da frente, uma vez */
  const limparCirculo = () => cartoes.forEach(c => { const sv = c.querySelector(".ab-circ"); sv.getAnimations({ subtree: true }).forEach(an => an.cancel()); sv.classList.remove("on"); });
  function circular() {
    limparCirculo();
    const c = cartoes[frente()], b = c.caixaMarca; if (!b) return;
    const sv = c.querySelector(".ab-circ"), path = sv.querySelector("path");
    const esq = b.alinhar === "center" ? b.x + (b.maxW - b.w) / 2 : b.alinhar === "right" ? b.x + b.maxW - b.w : b.x, cx = esq + b.w / 2, cy = b.y + b.h / 2, rx = b.w / 2 + 46, ry = b.h / 2 + 30, a0 = Math.PI * 1.08, volta = Math.PI * 2 * 1.08, pts = [];
    for (let k = 0; k <= 72; k++) { const f = k / 72, an = a0 + volta * f, w = 1 + .025 * Math.sin(3 * an + .5);
      pts.push([cx + rx * w * Math.cos(an) * (1 + .03 * f), cy + ry * w * Math.sin(an) - 10 * f]); }
    path.setAttribute("d", "M" + pts.map(q => q.map(v => v.toFixed(1)).join(" ")).join(" L"));
    const L = path.getTotalLength(); path.style.strokeDasharray = `${L}`;
    sv.classList.add("on"); raiz.dataset.circulo = (+raiz.dataset.circulo || 0) + 1;
    if (calmo()) { path.style.strokeDashoffset = "0"; setTimeout(() => sv.classList.remove("on"), 2200); return; }
    path.animate([{ strokeDashoffset: L }, { strokeDashoffset: 0 }], { duration: 750, easing: "cubic-bezier(.5,0,.25,1)", fill: "both" });
    sv.animate([{ opacity: 1 }, { opacity: 1, offset: .8 }, { opacity: 0 }], { duration: 2800, fill: "forwards" }).finished.then(() => sv.classList.remove("on")).catch(() => {});
  }
  function confirmarNome() {
    clearTimeout(espera); const v = input.value.trim(); if (v === ultimo) return; ultimo = v;
    pintar(); if (v) circular(); else limparCirculo();
  }
  /* abrir o kit: as capas se afastam e aparecem as 3 amostras; "Ver os 3 planos" e "Ver com o nome" */
  function abrirKit(abrir) {
    if (abrir === aberto) return; aberto = abrir; limparCirculo();
    raiz.dataset.kit = abrir ? "aberto" : "fechado";
    $("[data-abrir-kit]").setAttribute("aria-expanded", String(abrir)); $("[data-abrir-kit]").hidden = abrir;
    $("[data-ver-nome]").hidden = !$("[data-ab-nome]").hidden;
    // com o kit aberto, some a navegação das capas, mas "Ver com o nome da minha marca" continua
    kit.hidden = !abrir; raiz.querySelectorAll(".ab-nav > :not([data-ver-nome])").forEach(x => { x.hidden = abrir; });
    if (abrir) { pintarAmostras(); kit.querySelector(".ab-amostras").scrollLeft = 0; }
    if (!calmo()) { cartoes.forEach(c => c.classList.add("solta")); setTimeout(() => cartoes.forEach(c => c.classList.remove("solta")), 700);
      if (abrir) kit.animate([{ opacity: 0, transform: "translateY(14px)" }, { opacity: 1, transform: "none" }], { duration: 480, delay: 160, easing: "cubic-bezier(.2,.8,.25,1)", fill: "backwards" }); }
    dispor();
    // o começo da amostra fica à vista logo depois do clique
    if (abrir) requestAnimationFrame(() => { const r = kit.getBoundingClientRect(); if (r.top < 70 || r.top > innerHeight * .45) kit.scrollIntoView({ block: "start", behavior: calmo() ? "auto" : "smooth" }); });
  }
  // folhear com o dedo ou o mouse: a faixa acompanha; tocar numa capa de trás traz ela para a frente
  let x0 = null, p0 = 0, dx = 0, alvo = null, mexeu = false;
  // distância do dedo para trocar uma capa: no celular, ao menos meia tela (uma passada = uma capa)
  const arrasto = () => { const cw = cartoes[0].offsetWidth; return celular() ? Math.max(cw * .8, innerWidth * .55) : cw * .62; };
  trilho.addEventListener("pointerdown", e => { if (aberto) return; alvo = e.target.closest(".ab-capa"); x0 = e.clientX; p0 = pos; dx = 0; mexeu = false; cancelAnimationFrame(tween); trilho.setPointerCapture(e.pointerId); });
  trilho.addEventListener("pointermove", e => { if (x0 == null) return; dx = e.clientX - x0; if (Math.abs(dx) > 6) mexeu = true; if (!mexeu) return;
    const passo = arrasto(); pos = Math.max(-.35, Math.min(n - .65, p0 - dx / passo)); limparCirculo(); agendar(); });
  const soltar = () => { if (x0 == null) return; x0 = null;
    if (mexeu) irPara(Math.round(pos + (dx < 0 ? .25 : -.25) * (Math.abs(dx) > 30)), 320);
    else if (alvo) irPara(+alvo.dataset.i); };
  trilho.addEventListener("pointerup", soltar); trilho.addEventListener("pointercancel", soltar);
  trilho.addEventListener("wheel", e => { if (aberto || Math.abs(e.deltaX) < Math.abs(e.deltaY) || Math.abs(e.deltaX) < 8) return; e.preventDefault(); const ag = performance.now(); if (ag - (trilho.roda || 0) < 380) return; trilho.roda = ag; irPara(frente() + Math.sign(e.deltaX), 380); }, { passive: false, signal: ac.signal });
  trilho.addEventListener("keydown", e => { if (e.key === "ArrowRight") { e.preventDefault(); irPara(frente() + 1); } if (e.key === "ArrowLeft") { e.preventDefault(); irPara(frente() - 1); } });
  raiz.addEventListener("click", e => {
    const b = e.target.closest("[data-ab-ir]"); if (b) { irPara(frente() + +b.dataset.abIr); return; }
    if (e.target.closest("[data-abrir-kit]")) { abrirKit(true); return; }
    if (e.target.closest("[data-fechar-kit]")) { abrirKit(false); return; }
    if (e.target.closest("[data-ver-nome]")) { $("[data-ab-nome]").hidden = false; $("[data-ver-nome]").hidden = true; abrirKit(false); irPara(0); input.focus({ preventScroll: true });
      if (celular()) trilho.scrollIntoView({ block: "start", behavior: calmo() ? "auto" : "smooth" }); return; }
  }, { signal: ac.signal });
  input.addEventListener("input", () => { if (ses) guardado.set(NOME_K, input.value, ses); clearTimeout(espera); espera = setTimeout(confirmarNome, 700); });
  input.addEventListener("change", confirmarNome);
  input.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); confirmarNome(); input.blur(); } });
  addEventListener("resize", agendar, { signal: ac.signal });
  // troca de segmento: a faixa sai pelo lado, as capas da outra campanha chegam e repousam
  async function trocar(novo) {
    if (novo === seg) return;
    const lado = SITE.publicos.findIndex(p => p.id === novo) > SITE.publicos.findIndex(p => p.id === seg) ? 1 : -1;
    seg = novo; estado.publico = novo; guardado.set("nna-publico", novo); limparCirculo();
    raiz.dataset.seg = novo; raiz.querySelectorAll(".seg [data-seg]").forEach(b => b.setAttribute("aria-checked", String(b.dataset.seg === novo)));
    const t = segCampanha(novo), a = ab(novo);
    input.placeholder = a.marcaVazia;
    const ph = $("[data-planos-home]"); if (ph) { ph.innerHTML = planosHomeHTML(novo); $("[data-kits-nome]").textContent = t.nome; montarCapasCampanhas(ph); }
    document.querySelectorAll("[data-seg-kits]").forEach(b => b.setAttribute("aria-checked", String(b.dataset.segKits === novo)));
    const ts = $("[data-testar]"); if (ts) ts.setAttribute("href", `#editar/${t.id}/${a.carrossel}`);
    const v = ++versao, prox = carregar(novo);
    if (!calmo()) { const de = pos, t0 = performance.now();
      await new Promise(ok => { const passo = agora => { const k = Math.min(1, (agora - t0) / 260); pos = de + lado * 1.6 * k * k; fade = 1 - k; dispor(); if (k < 1) requestAnimationFrame(passo); else ok(); }; requestAnimationFrame(passo); }); }
    const d = await prox; if (v !== versao) return;
    dados = d; kit.querySelector("[data-amostras]").innerHTML = amostrasHTML(novo); pintar();
    fade = 1; pos = calmo() ? 0 : -lado * 1.4; dispor(); await irPara(0, 640);
  }
  raiz.addEventListener("click", e => { const b = e.target.closest(".seg [data-seg]"); if (!b) return; trocar(b.dataset.seg);
    // a prévia do público escolhido fica à vista (no celular, logo abaixo dos botões)
    if (celular()) { const pr = raiz.querySelector(".ab-marca").getBoundingClientRect(); if (pr.bottom > innerHeight) raiz.querySelector(".ab-marca").scrollIntoView({ block: "end", behavior: calmo() ? "auto" : "smooth" }); } }, { signal: ac.signal });
  document.addEventListener("click", e => { const b = e.target.closest("[data-seg-kits]"); if (b) trocar(b.dataset.segKits); }, { signal: ac.signal });
  raiz.addEventListener("keydown", e => { const b = e.target.closest(".seg [data-seg]"); if (!b || !/Arrow(Left|Right|Up|Down)/.test(e.key)) return; e.preventDefault();
    const ids = SITE.publicos.map(p => p.id), nx = ids[(ids.indexOf(seg) + 1) % ids.length]; trocar(nx); raiz.querySelector(`.seg [data-seg="${nx}"]`).focus(); }, { signal: ac.signal });
  const volta = montarVolta(raiz.querySelector(".ab-vp"), ac.signal);
  // entrada: a faixa desliza brevemente e repousa na primeira capa
  pos = calmo() ? 0 : 2.4; fade = calmo() ? 1 : 0; dispor();
  (async () => { const v = ++versao; const d = await carregar(seg); if (v !== versao) return; dados = d; pintar(); fade = 1; await irPara(0, 1100); })();
  const video = montarVideo(ac.signal);
  return { destruir: () => { vivo = false; clearTimeout(espera); cancelAnimationFrame(tween); ac.abort(); volta.parar(); video && video.pause(); } };
}
/* vídeo: parado na capa; o botão toca do início, com som e os controles do aparelho (pausa, avanço, volume) */
function montarVideo(sinal) {
  const vd = $("#como-editar video"), bt = $("#como-editar [data-play]"); if (!vd || !bt) return null;
  // tocar no próprio vídeo parado também abre
  vd.addEventListener("click", () => { if (!vd.controls) bt.click(); }, { signal: sinal });
  bt.addEventListener("click", () => {
    vd.controls = true; vd.muted = false; bt.hidden = true; vd.closest(".dm-tela").classList.add("tocando");
    try { vd.currentTime = 0; } catch {}
    Promise.resolve(vd.play()).catch(() => { bt.hidden = false; toast("Não foi possível tocar o vídeo neste navegador."); });
  }, { signal: sinal });
  vd.addEventListener("ended", () => { bt.hidden = false; vd.controls = false; vd.closest(".dm-tela").classList.remove("tocando"); vd.load(); }, { signal: sinal });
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
function viewCampanha(id) {
  const tema = temaPorId(SITE, id), demo = DEMOS[id];
  if (!tema || tema.status !== "disponivel" || !demo) return `<section class="wrap topo-pag"><h1>Em preparação</h1><p class="lede">Este tema ainda não está pronto.</p><a class="btn" href="#campanhas">Ver campanhas</a></section>`;
  return `
  <section class="wrap camp-top">
    <p class="eyebrow">${tema.publico === "loja" ? "Para lojistas" : "Para prestadoras de serviço"} · ${aPartir}</p>
    <h1>${esc(tema.nome)}</h1>
    <div class="previa" id="previa">
      <div class="prod-mini" role="radiogroup" aria-label="Escolha um produto">${demo.produtos.map((p, i) => `<button type="button" role="radio" class="pm" data-pm="${i}" aria-checked="${i === 0}"><img src="${esc(p.foto)}" alt=""><span><b>${esc(p.nome)}</b><small>${esc(p.preco)}</small></span></button>`).join("")}</div>
      <div class="prev-abas" role="tablist" aria-label="Formato">${[["carrossel", "Carrossel"], ["stories", "Stories"], ["reel", "Reel"]].map(([k, n], i) => `<button type="button" role="tab" data-aba-prev="${k}" aria-selected="${i === 0}">${n}</button>`).join("")}</div>
      <div id="carrossel" data-painel-prev="carrossel"></div>
      <div id="formatos" class="demo" data-painel-prev="formatos" hidden></div>
    </div>
    ${CATALOGO[tema.id] ? `<p class="ver-galeria"><a href="#galeria/${tema.id}">Ver os ${CATALOGO[tema.id].carrosseis.length} carrosséis desta campanha →</a></p>` : ""}
    <div class="acoes"><button type="button" class="btn grande" data-ir-planos><span>Ver planos · ${semQuebra(aPartirMin)}</span></button><a class="btn grande ghost" href="#editar/${tema.id}/${CATALOGO[tema.id] ? CATALOGO[tema.id].previa : ""}">Testar com a minha foto</a></div>
  </section>
  ${demo.abertura && demo.abertura.primeiroDia ? `<section class="wrap dia1" id="dia1" aria-labelledby="dia1-t">${dia1HTML(tema.id)}</section>` : ""}
  ${fita()}
  ${secaoPlanos(tema)}
  <section class="wrap bloco" id="kit-sec">${verTudo(demo, planoAtual(), { trechos: true, tema })}${conviteGestao()}</section>`;
}
/* troca de plano sem redesenhar a página (mantém carrossel, Reel e Stories onde estão) */
function aplicarPlano(id, foco) {
  const tema = temaPorId(SITE, rota().id), demo = DEMOS[tema.id], p = planoPorId(SITE, id);
  if (!p) return;
  estado.plano = p.id; if (ses) guardado.set("nna-plano", p.id, ses);
  document.querySelectorAll("[data-plano]").forEach(el => { const on = el.dataset.plano === p.id; el.classList.toggle("on", on); el.setAttribute("aria-checked", String(on)); el.tabIndex = on ? 0 : -1; if (on && foco) el.focus(); });
  $("#pl-escolhido").outerHTML = resumoPlano(tema, p);
  $("#pl-botao").innerHTML = botaoComprar(tema, p, "block");
  const kit = $("#kit"), aberto = kit && kit.open;
  if (kit) { kit.outerHTML = verTudo(demo, p, { trechos: true, tema }); if (aberto) $("#kit").open = true; }
  desenharTrechoStory(tema && tema.id);
}

/* ---------- convite para comprar, no teste grátis ----------
   Aparece uma vez por sessão em cada momento: logo depois da 1ª foto própria e depois de baixar as telas.
   Os três planos, com o Natal Completo (o degrau de R$ 50) recomendado e marcado, se nenhum plano foi escolhido antes. */
const PLANO_RECOMENDADO = "natal-completo";
function abrirConvite(tema, tipo) {
  if (!tema || tema.status !== "disponivel" || !CATALOGO[tema.id]) return;
  const k = `nna-convite-${tipo}:${tema.id}`;
  if (guardado.get(k, "", ses) || document.querySelector(".cv-folha[open]")) return;
  guardado.set(k, "1", ses);
  if (!guardado.get("nna-plano", "", ses)) estado.plano = PLANO_RECOMENDADO;
  const p = planoAtual(), titulo = tipo === "baixar" ? "Suas telas de teste saíram com a marca AMOSTRA" : "Ficou bom com a sua foto?";
  document.querySelector(".cv-folha")?.remove();
  document.body.insertAdjacentHTML("beforeend", `<dialog class="cv-folha" aria-labelledby="cv-t">
    <div class="cv-cab"><div><p class="eyebrow">${esc(tema.nome)}</p><h2 id="cv-t" class="sub-t">${esc(titulo)}</h2></div>
      <button type="button" class="cv-x" data-cv-fechar aria-label="Fechar">×</button></div>
    <p class="cv-txt">No kit, todas as telas saem <b>sem marca-d'água</b>, e você recebe também os roteiros de Reels, os Stories, as mensagens e o calendário.</p>
    <div class="planos" role="radiogroup" aria-label="Planos">${SITE.planos.map(x => planoCard(x, { recomendado: PLANO_RECOMENDADO })).join("")}</div>
    <p class="pl-todos">${esc(SITE.incluemTodos)}</p>
    <div class="pl-acao">${resumoPlano(tema, p)}<div id="pl-botao">${botaoComprar(tema, p, "block")}</div>
      <button type="button" class="btn ghost block" data-cv-fechar>Continuar editando</button></div>
  </dialog>`);
  const d = document.querySelector(".cv-folha");
  d.addEventListener("click", e => { if (e.target === d || e.target.closest("[data-cv-fechar]")) d.close(); });
  d.addEventListener("close", () => d.remove());
  preencherCapas(tema);
  d.showModal(); d.querySelector(".cv-x").focus();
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
      <div class="rc-linha"><span><small>Campanha</small><b>${esc(tema.nome)}</b><small>${tema.publico === "loja" ? "Para lojistas" : "Para prestadoras de serviço"}</small></span></div>
      <div class="rc-linha rc-plano"><span><small>Plano</small><b>${esc(plano.nome)}</b></span><b class="num">${fmtBRL(plano.preco)}</b></div>
      <ul class="rc-itens">${[...entregasDoPlano(plano), ...extras, ...virada].map(a => `<li>${esc(a)}</li>`).join("")}</ul>
      <div class="rc-total"><span>Total</span><b class="num">${fmtBRL(plano.preco)}</b></div>
    </div>
    ${SITE.pagamento === "infinitepay" ? formPagamento(tema, plano) : `
    <p class="aviso-pedido" role="note"><b>Nenhum pagamento foi feito.</b> Esta tela só mostra o pedido. O pagamento acontece no próximo passo e o acesso é liberado depois da confirmação.</p>
    ${checkout ? `<a class="btn grande block" href="${esc(checkout)}" target="_blank" rel="noopener" data-checkout><span>Continuar para o pagamento · <span class="nw">${fmtBRL(plano.preco)}</span></span></a>` : `<p class="aviso">O checkout ainda não foi configurado.</p>`}`}
  </section>`;
}

/* ---------- pagamento (InfinitePay): e-mail do acesso → link de pagamento gerado no servidor ---------- */
const ajudaWhatsApp = msg => linkContato(SITE.whatsappVendas, msg) || "";
function formPagamento(tema, plano) {
  const ajuda = ajudaWhatsApp(`Olá! Tenho uma dúvida sobre a compra de ${tema.nome} (${plano.nome}).`);
  return `<form class="pg-form" hidden data-pagar data-camp="${tema.id}" data-plano-pedido="${plano.id}" novalidate>
    <label class="campo"><span>E-mail que vai receber o acesso</span><input type="email" name="email" autocomplete="email" inputmode="email" required maxlength="120" placeholder="voce@email.com"></label>
    <label class="campo"><span>Confirme o e-mail</span><input type="email" name="confirmacao" autocomplete="off" inputmode="email" required maxlength="120" placeholder="digite de novo"></label>
    <p class="pg-erro" role="alert" hidden></p>
    <button class="btn grande block" type="submit"><span>Continuar para o pagamento · <span class="nw">${fmtBRL(plano.preco)}</span></span></button>
    <p class="pg-metodos" data-pg-metodos>Você paga na página segura do provedor de pagamento e volta para cá.</p>
    <p class="aviso-pedido" role="note">Compra única, sem mensalidade. Assim que o pagamento for confirmado, o botão <b>Abrir minha campanha</b> aparece na tela e o link de acesso chega no seu e-mail, mesmo se você fechar esta página.</p>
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
    f.hidden = false; return;
  }
  const tema = temaPorId(SITE, f.dataset.camp), plano = planoPorId(SITE, f.dataset.planoPedido);
  const w = ajudaWhatsApp(String(SITE.mensagemCompra || "").replaceAll("{campanha}", tema.nome).replaceAll("{plano}", plano.nome).replaceAll("{preco}", fmtBRL(plano.preco)));
  f.outerHTML = `<p class="aviso-pedido" role="note"><b>Nenhum pagamento foi feito.</b> O pedido é finalizado pelo WhatsApp: a gente confirma o pagamento e envia o seu link de acesso.</p>
    ${w ? `<a class="btn grande block" href="${esc(w)}" target="_blank" rel="noopener" data-checkout><span>Continuar pelo WhatsApp · <span class="nw">${fmtBRL(plano.preco)}</span></span></a>` : `<p class="aviso">O checkout ainda não foi configurado.</p>`}`;
}
async function enviarPedido(form) {
  const erro = form.querySelector(".pg-erro"), btn = form.querySelector("button[type=submit]"), f = new FormData(form);
  const email = String(f.get("email") || "").trim(), confirmacao = String(f.get("confirmacao") || "").trim();
  const falha = m => { erro.innerHTML = m; erro.hidden = false; btn.disabled = false; btn.classList.remove("carregando"); };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return falha("Confira o e-mail: é por ele que o acesso chega.");
  if (email.toLowerCase() !== confirmacao.toLowerCase()) return falha("Os dois e-mails não são iguais.");
  erro.hidden = true; btn.disabled = true; btn.classList.add("carregando");
  try {
    const r = await fetch("/api/pedido", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ campanha: form.dataset.camp, plano: form.dataset.planoPedido, email, confirmacao }) });
    const d = await r.json().catch(() => ({}));
    if (!r.ok || (!d.url && !d.formulario)) {
      const tema = temaPorId(SITE, form.dataset.camp), plano = planoPorId(SITE, form.dataset.planoPedido), w = ajudaWhatsApp(`Olá! Quero comprar ${tema.nome} no plano ${plano.nome}, por ${fmtBRL(plano.preco)}.`);
      return falha(`${esc(d.erro || "Não foi possível iniciar o pagamento.")}${r.status >= 500 && w ? ` <a href="${esc(w)}" target="_blank" rel="noopener">Fale com a gente no WhatsApp</a> para comprar agora.` : ""}`);
    }
    guardado.set("nna-pedido", JSON.stringify({ pedido: d.pedido, campanha: form.dataset.camp, plano: form.dataset.planoPedido }));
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
  const dados = { pedido: q.get("pedido") || (/\./.test(q.get("order_nsu") || "") ? q.get("order_nsu") : "") || (guardadoP && guardadoP.pedido) || "", transacao: q.get("transaction_nsu") || "", slug: q.get("slug") || "", comprovante: q.get("comprovante") || "" };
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
  <section class="wrap topo-pag">
    <a class="link voltar" href="#galeria/${c.id}">← ${esc(COLECOES[c.id].nome)}: todos os carrosséis</a>
    <h1>Teste com a sua foto</h1>
    <p class="lede">Troque fotos, marca ou logo, textos, preços, cores e fontes. Tudo fica salvo neste aparelho.</p>
  </section>
  <section class="wrap" id="estudio" data-camp="${c.id}" data-carr="${x.id}"></section>
  <section class="wrap bloco">
    <div class="acoes">${pronta ? `<a class="btn grande" href="#campanha/${c.id}" data-voltar-planos><span>Ver planos · ${semQuebra(aPartirMin)}</span></a>` : `<p class="aviso">Esta campanha está em preparação: dá para testar os carrosséis, mas a compra abre quando o kit completo (Reels, Stories e calendário) estiver pronto.</p>`}</div>
    <p class="hint">Com fotos de exemplo, as telas saem limpas. Com a sua foto, o teste grátis leva a marca AMOSTRA. No plano comprado, tudo sai sem marca-d'água.</p>
  </section>`;
}

/* ---------- galeria: as capas reais dos 110 carrosséis ---------- */
function viewGaleria(id) {
  const pubs = SITE.publicos.map(p => ({ p, camps: p.temas.map(t => ({ t, c: CATALOGO[t.id] })).filter(x => x.c) }));
  const total = Object.values(CATALOGO).reduce((s, c) => s + c.carrosseis.length, 0);
  return `
  <section class="wrap topo-pag galeria-top">
    <p class="eyebrow">Galeria de modelos</p>
    <h1>${total} carrosséis, <em>${Object.keys(CATALOGO).length} campanhas</em></h1>
    <p class="lede">Cada carrossel tem 4 telas editáveis e legenda própria. Toque em <b>Editar grátis</b> para testar com a sua foto, e em <b>Comprar</b> para levar a campanha.</p>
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
        ? `<a class="btn" href="#campanha/${c.id}" data-voltar-planos><span>Comprar · ${semQuebra(aPartirMin)}</span></a><a class="btn ghost" href="#campanha/${c.id}">Ver a campanha</a>`
        : `<p class="hint">Ainda não está à venda: o kit completo (Reels, Stories e calendário) está em preparação. Os carrosséis já dá para editar grátis.</p>`}</div>
      ${GRUPOS.map(([n, g, plano]) => `<p class="grupo-t">${esc(g)} <span class="hint">· ${n === 1 ? plano : `entra no ${plano}`}</span></p>
        <div class="gal-capas">${c.carrosseis.filter(x => x.nivel === n).map(x => `<a class="gal-capa" href="#editar/${c.id}/${x.id}" title="${esc(x.ideia)}"><span class="gal-img"><img data-gal="${c.id}/${x.id}" alt="Capa: ${esc(x.nome)}" width="270" height="338"></span><span class="gal-nome">${esc(x.nome)}</span><span class="gal-btn">Editar grátis</span></a>`).join("")}</div>`).join("")}
    </section>`;
  }).join("")).join("")}`;
}
function montarGaleria(id) {
  const imgs = [...document.querySelectorAll("[data-gal]")];
  const carregar = img => { const [c, x] = img.dataset.gal.split("/"); capaCat(c, x, 360).then(u => { img.src = u; }); };
  if (!("IntersectionObserver" in window)) { imgs.forEach(carregar); return; }
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); carregar(e.target); } }), { rootMargin: "400px 0px" });
  imgs.forEach(i => io.observe(i));
  montados.push({ destruir: () => io.disconnect() });
}

/* ---------- área da cliente ----------
   Rotas: #area (calendário), #area/carrosseis[/<id>], #area/reels[/<id>], #area/stories[/<id>],
          #area/calendario, #area/mensagens[/<id>]. O calendário abre cada material pelo atalho. */
const TOKEN_K = "nna-acesso";
const ABAS_AREA = [["calendario", "Calendário"], ["carrosseis", "Carrosséis"], ["reels", "Reels"], ["stories", "Stories"]];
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
function viewCalendario(c) {
  const cals = calendariosDoConteudo(c);
  if (!cals.some(([k]) => k === estado.cal)) estado.cal = cals[0][0];
  return `<div class="chips" role="tablist" aria-label="Calendário">${cals.map(([k, nn]) => `<button type="button" role="tab" class="chip ${k === estado.cal ? "on" : ""}" data-cal="${k}" aria-selected="${k === estado.cal}">${nn}</button>`).join("")}</div>
    ${cals.map(([k, , dias]) => `<ol class="cal" data-calv="${k}" ${k === estado.cal ? "" : "hidden"}>${dias.map(d => `<li><span class="dia">Dia ${d.dia}</span><ul>${d.itens.map(it => {
      const p = pecaDoKit(c, it.f, it.ref) || { nome: it.ref };
      return `<li class="cal-item"><span class="tipo t-${it.f}">${FMT[it.f][0]}</span><b class="cal-nome">${marc(p.nome)}</b><span class="prep">Preparar: ${marc(it.preparar)}</span><a class="btn sm ghost cal-abrir" href="${atalho(it.f, it.ref)}" data-atalho="${it.f}:${it.ref}">Abrir</a></li>`; }).join("")}</ul></li>`).join("")}</ol>`).join("")}
    <p class="hint">${esc(c.calendario.dica)}</p>`;
}
function viewMensagens(c, alvo) {
  return `<h2 class="sec-t">Mensagens de WhatsApp</h2><div class="msgs">${c.whatsapp.map(m => `<article class="msg ${m.id === alvo ? "alvo" : ""}" id="msg-${m.id}"><b>${esc(m.titulo)}</b><span class="hint">${esc(m.quando)}</span>${copiar(`wa-${m.id}`, m.texto, "Copiar mensagem", "Mensagem copiada.")}</article>`).join("")}</div>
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
  const k = ABAS_AREA.some(([x]) => x === aba) || aba === "mensagens" ? aba : "calendario";
  let corpo = "";
  if (k === "calendario") corpo = viewCalendario(c);
  else if (k === "carrosseis") corpo = `<div id="estudio-kit"></div><div class="do-tema" id="do-tema"></div>`;
  else if (k === "reels") { const r = c.reels.find(x => x.id === item) || c.reels[0]; corpo = `${listaSelect("Roteiro de Reel", "data-ir-reel", c.reels, r.id)}${viewReel(c, r)}`; }
  else if (k === "stories") corpo = `<div id="estudio-stories"></div><div class="do-tema" id="do-tema"></div>`;
  else corpo = viewMensagens(c, item);
  const cals = calendariosDoConteudo(c).filter(([x]) => x !== "expressa").map(([, , d]) => d.length);
  return `
  <section class="wrap topo-pag area-topo">
    <p class="eyebrow">Área da cliente · ${esc(plano.nome)} · acesso até ${new Date(a.acesso.expira).toLocaleDateString("pt-BR")}</p>
    <h1>${esc(c.nome)}</h1>
    <p class="hint" data-totais>${carrs.length} carrosséis · ${c.reels.length} roteiros de Reels · ${c.stories.length} sequências de Stories · calendário de ${cals.join(" + ")} dias (e a versão expressa de 3). Tudo sai sem marca-d'água.</p>
    <nav class="area-abas" aria-label="Materiais do kit">${ABAS_AREA.map(([x, n]) => `<a href="#area/${x}" class="${x === k ? "on" : ""}" ${x === k ? 'aria-current="page"' : ""}>${n}</a>`).join("")}<a href="#area/mensagens" class="mais ${k === "mensagens" ? "on" : ""}">Mensagens e tutorial</a></nav>
  </section>
  <section class="wrap bloco area-corpo" data-aba="${k}">${corpo}</section>
  <section class="wrap bloco"><p><button type="button" class="link" data-sair>Remover acesso deste aparelho</button></p></section>`;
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

/* ---------- rotas ---------- */
function rota() {
  const h = decodeURIComponent((location.hash || "#inicio").slice(1));
  if (h.startsWith("acesso=")) return { tela: "acesso", token: h.slice(7) };
  if (h.startsWith("campanha/")) return { tela: "campanha", id: h.slice(9) };
  if (h === "retorno" || h.startsWith("retorno?")) return { tela: "retorno" };
  if (h.startsWith("pedido/")) { const [id, plano] = h.slice(7).split("/"); return { tela: "pedido", id, plano: plano || planoPadrao(SITE).id }; }
  if (h.startsWith("editar/")) { const [, id, carr] = h.split("/"); return { tela: "editar", id, carr: carr || "" }; }
  if (h.startsWith("testar") || h === "experimentar") { const id = h.split("/")[1] || (campanhaDoPublico(estado.publico) || {}).id || "presentes-por-orcamento"; const c = CATALOGO[id]; return { tela: "editar", id: c ? id : "presentes-por-orcamento", carr: c ? c.previa : "" }; }
  if (h === "area" || h.startsWith("area/")) { const [, aba = "", item = ""] = h.split("/"); return { tela: "area", id: aba, carr: item }; }
  if (h === "galeria" || h.startsWith("galeria/")) return { tela: "galeria", id: h.split("/")[1] || "" };
  if (h === "demo") return { tela: "campanha", id: "presentes-por-orcamento" };
  if (["campanhas", "gestao", "dentro", "colecoes", "kits"].includes(h)) return { tela: "inicio", ancora: h };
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
    montados.forEach(m => m && m.destruir && m.destruir()); montados = [];
    app.innerHTML = r.tela === "campanha" ? viewCampanha(r.id) : r.tela === "pedido" ? viewPedido(r.id, r.plano) : r.tela === "editar" ? viewEditar(r.id, r.carr) : r.tela === "area" ? viewArea(r.id, r.carr) : r.tela === "galeria" ? viewGaleria(r.id) : r.tela === "retorno" ? viewRetorno() : viewInicio();
    if (r.tela === "galeria") montarGaleria(r.id);
    if (r.tela === "inicio") { montados.push(montarAbertura()); montarCapasCampanhas(); }
    if (r.tela === "retorno") montados.push(montarRetorno());
    if (r.tela === "pedido") prepararPagamento();
    document.body.dataset.tela = r.tela;
    /* páginas da coleção Natal no Ar mantêm a identidade natalina; o resto segue a POSTAGI */
    if (["campanha", "galeria", "editar"].includes(r.tela)) { document.body.dataset.colecao = "natal"; app.insertAdjacentHTML("afterbegin", `<p class="trilha"><span>POSTAGI</span><span aria-hidden="true">/</span><span class="natal-nome"><span aria-hidden="true">✦</span> Natal no Ar</span></p>`); }
    else delete document.body.dataset.colecao;
    vidaNosDetalhes();
    if (r.tela === "campanha" && $("#carrossel")) {
      const demo = DEMOS[r.id], cat = CATALOGO[r.id], pv = cat && (cat.carrosseis.find(x => x.id === cat.previa) || cat.carrosseis[0]); let fmts = null;
      const marcarPm = i => document.querySelectorAll("[data-pm]").forEach(b => { const on = +b.dataset.pm === i; b.setAttribute("aria-checked", String(on)); b.classList.toggle("on", on); });
      const car = montarCarrossel($("#carrossel"), demo, { aoMudar: i => { marcarPm(i); fmts && fmts.escolher(i); }, telas: pv ? pv.telas.map((t, i) => telaCat(r.id, pv, i)) : undefined, marca: pv ? marcaExemplo(r.id, pv) : undefined });
      fmts = montarFormatos($("#formatos"), demo, { semControles: true, aoMudar: i => { marcarPm(i); car.irParaProduto(i); } });
      estado.previa = { car, fmts, marcarPm };
      montados.push(car, fmts);
      preencherCapas(temaPorId(SITE, r.id));
      desenharTrechoStory(r.id);
      desenharDia1(r.id);
    }
    if (r.tela === "editar" && $("#estudio")) {
      const box = $("#estudio");
      montados.push({ destruir: () => document.querySelector(".cv-folha")?.remove() });
      montados.push(montarEstudio(box, { campanha: box.dataset.camp, carrossel: box.dataset.carr, modo: "teste", nivel: 3, toast,
        aoMarco: tipo => setTimeout(() => { if (rota().tela === "editar") abrirConvite(temaPorId(SITE, box.dataset.camp), tipo); }, tipo === "foto" ? 1400 : 900),
        aoTrocar: id => { const h = `#editar/${box.dataset.camp}/${id}`; if (location.hash !== h) { history.replaceState(null, "", h); telaAtual = "editar" + box.dataset.camp + id; } } }));
    }
    if (r.tela === "area" && estado.area && estado.area.campanha) montarArea(r.id || "calendario", r.carr);
  }
  telaAtual = chave;
  document.querySelectorAll(".menu a").forEach(a => a.classList.toggle("on", (a.getAttribute("href") === "#colecoes" && (r.ancora === "colecoes" || r.ancora === "campanhas" || r.tela === "campanha")) || (a.getAttribute("href") === "#gestao" && r.ancora === "gestao") || (a.getAttribute("href") === "#galeria" && (r.tela === "galeria" || r.tela === "editar"))));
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
  if (e.target.closest("[data-capa-link]")) return; // capa do plano abre a composição no editor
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
if (document.fonts) document.fonts.ready.then(() => document.documentElement.classList.add("fontes-ok"));
render();
/* revisão do pedido: continuar para o pagamento */
document.addEventListener("submit", e => { const f = e.target.closest("[data-pagar]"); if (!f) return; e.preventDefault(); enviarPedido(f); });
/* área: escolher outro roteiro de Reel */
document.addEventListener("change", e => {
  const s = e.target.closest && e.target.closest("[data-ir-reel]");
  if (s) location.hash = `#area/reels/${s.value}`;
});
