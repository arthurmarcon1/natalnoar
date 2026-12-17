// Gera public/assets/og/postagi-natal-no-ar.jpg (1200x630): servidor local na 8767, depois
// OUT=<pasta> node tests/og/gerar.mjs e ffmpeg -i <pasta>/og.png -q:v 3 public/assets/og/postagi-natal-no-ar.jpg
import { chromium } from "playwright";
const b = await chromium.launch(); const p = await b.newPage({ viewport:{width:1200,height:630}, deviceScaleFactor:1 });
await p.goto("http://localhost:8767/#inicio"); await p.waitForTimeout(500);
// as 3 capas, desenhadas pelo motor do site
const capas = await p.evaluate(async () => {
  const ids = ["ate-100","cara-dela","ainda-da-tempo"], out = [];
  for (const id of ids) {
    const img = document.querySelector(`[data-capa-carr="presentes-por-orcamento:${id}"]`);
    for (let i = 0; i < 100 && !(img.complete && img.naturalWidth && img.src); i++) await new Promise(r => setTimeout(r, 100));
    const c = document.createElement("canvas"); c.width = img.naturalWidth; c.height = img.naturalHeight; c.getContext("2d").drawImage(img, 0, 0); out.push(c.toDataURL("image/png"));
  }
  return out;
});
await p.evaluate(capas => {
  document.head.insertAdjacentHTML("beforeend", `<style>
  body>*:not(#og){display:none!important} html,body{margin:0;background:#FBF7EC;overflow:hidden}
  #og{position:fixed;inset:0;width:1200px;height:630px;background:#FBF7EC;font-family:Jost,sans-serif;color:#32142F;overflow:hidden}
  #og .txt{position:absolute;left:72px;top:64px;width:560px}
  #og .logo{height:46px;display:block}
  #og .col{margin:26px 0 0;font:italic 700 34px/1 Fraunces,serif;color:#8C1D2F}#og .col i{font-style:normal;color:#2E5E4E;margin-right:8px}
  #og h1{margin:34px 0 0;font-weight:500;font-size:58px;line-height:1.08;letter-spacing:-.01em}
  #og h1 em{font-style:italic;position:relative;display:inline-block}
  #og h1 em::after{content:"";position:absolute;left:0;right:6px;bottom:-4px;height:6px;border-radius:6px;background:#FF593F}
  #og .of{margin:36px 0 0;font-size:27px;font-weight:500}#og .of b{font-weight:600}
  #og .url{margin:10px 0 0;font-size:24px;color:#CC3B22;font-weight:500}
  #og .painel{position:absolute;right:-40px;top:40px;width:560px;height:620px;border-radius:40px;background:#F4EDE0}
  #og img.c{position:absolute;width:300px;height:375px;border-radius:14px;box-shadow:0 18px 40px rgba(50,20,47,.22)}
  </style>`);
  document.body.insertAdjacentHTML("beforeend", `<div id="og"><div class="painel"></div>
    <img class="c" src="${capas[0]}" style="left:640px;top:150px;transform:rotate(-8deg)">
    <img class="c" src="${capas[2]}" style="left:890px;top:150px;transform:rotate(8deg)">
    <img class="c" src="${capas[1]}" style="left:762px;top:118px;transform:rotate(0)">
    <div class="txt"><img class="logo" src="assets/marca/postagi.png" alt="">
      <p class="col"><i>✦</i>Natal no Ar</p>
      <h1>Fim de ano corrido?<br>Seu conteúdo <em>vem pronto.</em></h1>
      <p class="of">Posts de Natal que você edita no celular.<br><b>Kits a partir de R$ 89,90</b></p>
      <p class="url">postagi.com.br</p></div></div>`);
}, capas);
await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(800);
await p.screenshot({ path: process.env.OUT + "/og.png" });
await b.close();
