/* Pixel da Meta (SITE.metaPixel). Vazio = nada é carregado.
   - O script entra de forma assíncrona; se for bloqueado (bloqueador de anúncios, rede), o site e a compra seguem iguais.
   - Nada pessoal vai para a Meta: nem e-mail, nem nome, nem o link de acesso. Os eventos só levam coleção, plano e valor.
   - Endereços com dados sensíveis (#acesso=<token>, #retorno?pedido=..., que leva o e-mail codificado) nunca chegam
     ao pixel: o site limpa o endereço antes de iniciar, e px() não dispara enquanto algum desses aparecer.
   - Sem eventos automáticos (autoConfig) e sem PageView a cada troca de endereço (disablePushState): o site manda
     só os eventos combinados (PageView, ViewContent, Lead, InitiateCheckout, Purchase). */
const SENSIVEL = /acesso=|pedido=|token|transaction_nsu|order_nsu|@/i;
export const urlSegura = (href = location.href, ref = document.referrer) => !SENSIVEL.test(decodeURIComponent(href)) && !SENSIVEL.test(decodeURIComponent(ref || ""));
let ativo = false;

export function iniciarPixel(id) {
  id = String(id || "").trim();
  if (!/^\d{10,20}$/.test(id) || window.fbq) return false;
  if (!urlSegura()) return false;
  // código base da Meta (fbq com fila), sem o <script> síncrono
  const f = window.fbq = function () { f.callMethod ? f.callMethod.apply(f, arguments) : f.queue.push(arguments); };
  if (!window._fbq) window._fbq = f;
  f.push = f; f.loaded = true; f.version = "2.0"; f.queue = []; f.disablePushState = true;
  const s = document.createElement("script"); s.async = true; s.src = "https://connect.facebook.net/en_US/fbevents.js";
  s.onerror = () => { ativo = false; };   // bloqueado: os eventos ficam na fila e nada mais acontece
  document.head.appendChild(s);
  f("set", "autoConfig", false, id);
  f("init", id);
  ativo = true;
  f("track", "PageView");
  return true;
}
/* dispara um evento padrão; opcoes.eventID evita contar duas vezes a mesma compra */
export function px(evento, dados = {}, opcoes) {
  if (!ativo || !window.fbq || !urlSegura()) return false;
  try { opcoes ? window.fbq("track", evento, dados, opcoes) : window.fbq("track", evento, dados); return true; } catch { return false; }
}
export const pixelAtivo = () => ativo;
