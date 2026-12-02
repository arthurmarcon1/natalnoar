/* E-mail com o link de acesso, depois do pagamento confirmado.
   - RESEND_API_KEY + EMAIL_REMETENTE ("POSTAGI <acesso@postagi.com.br>"): envia pelo Resend (API HTTP).
     O Resend só entrega para qualquer destinatário com um domínio próprio verificado na conta.
   - EMAIL_SAIDA_DIR (só testes locais em Node): grava o e-mail como .json nessa pasta, sem enviar.
   - RESEND_API_BASE (só testes): troca o endereço da API do Resend por um simulador
     (tests/infinitepay-falso.mjs), usado no teste com o simulador da Cloudflare.
   - FOTO DO REMETENTE (a bolinha ao lado do nome na caixa de entrada): não vem do e-mail. No Gmail, aparece a foto
     da Conta Google de acesso@postagi.com.br; no Apple Mail e em outros, a do BIMI (pago no Gmail: certificado VMC).
   - Sem nada configurado: não envia e avisa ({ enviado: false }); a página de retorno oferece "Reenviar".
   ENVIO ÚNICO: com uma `chave`, o mesmo e-mail não sai duas vezes. No Resend, a chave vai no cabeçalho
   Idempotency-Key (vale 24 horas: o Resend devolve a mesma resposta sem enviar de novo). Na pasta local,
   a chave vira o nome do arquivo. */
import { mkdir, writeFile, readdir } from "node:fs/promises";
import { join } from "node:path";

const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

export function montarEmail({ para, link, campanha, plano, ajuda }) {
  const assunto = `Seu kit ${campanha} está liberado`;
  const texto = `Oi! O pagamento foi confirmado e o seu kit já está liberado.

Coleção: ${campanha}
Plano: ${plano}

Abra a sua campanha neste link (guarde este e-mail, ele é o seu acesso):
${link}

Dica: abra no celular que você vai usar para postar. As suas edições ficam salvas nesse aparelho.
${ajuda ? `\nPrecisa de ajuda? Fale com a gente no WhatsApp: ${ajuda}\n` : ""}
POSTAGI · Natal no Ar`;
  // identidade POSTAGI: creme, ameixa, coral; o "A" com a seta no topo (imagem do próprio site, endereço absoluto)
  let base = ""; try { base = new URL(link).origin; } catch {}
  const logo = base ? `<img src="${esc(base)}/assets/marca/icone-192.png" width="56" height="56" alt="POSTAGI" style="display:block;border:0;border-radius:14px">` : "";
  const html = `<div style="background:#FBF7EC;padding:28px 16px">
<div style="font-family:Jost,Arial,sans-serif;max-width:520px;margin:auto;color:#32142F;line-height:1.5;background:#FFFFFF;border-radius:22px;padding:28px 24px">
  <table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 20px"><tr>
    <td style="padding-right:12px">${logo}</td>
    <td style="vertical-align:middle;color:#32142F"><div style="font-size:20px;color:#32142F;font-weight:bold;letter-spacing:.08em">POSTAGI</div><div style="font-family:Georgia,serif;font-style:italic;font-weight:bold;font-size:14px;color:#8C1D2F"><span style="color:#2E5E4E">✦</span> Natal no Ar</div></td>
  </tr></table>
  <h1 style="font-size:24px;margin:0 0 8px">Seu kit está liberado</h1>
  <p style="margin:0 0 4px">O pagamento foi confirmado. Coleção <b>${esc(campanha)}</b>, plano <b>${esc(plano)}</b>.</p>
  <p style="margin:24px 0"><a href="${esc(link)}" style="background:#FF593F;color:#32142F;text-decoration:none;font-weight:bold;padding:14px 24px;border-radius:999px;display:inline-block">Abrir minha campanha ↗</a></p>
  <p style="font-size:14px;color:#5A4458">Guarde este e-mail: ele é o seu acesso. Abra no celular que você vai usar para postar.</p>
  <p style="font-size:12px;color:#5A4458;word-break:break-all">Se o botão não abrir, copie este link: ${esc(link)}</p>
  ${ajuda ? `<p style="font-size:14px">Precisa de ajuda? <a href="${esc(ajuda)}" style="color:#CC3B22">Fale com a gente no WhatsApp</a>.</p>` : ""}
</div>
<p style="font-family:Arial,sans-serif;font-size:12px;color:#5A4458;text-align:center;margin:16px 0 0">POSTAGI · ${base ? esc(base.replace(/^https?:\/\//, "")) : "postagi.com.br"}</p>
</div>`;
  return { para, assunto, texto, html };
}

export async function enviarEmail(msg, { chave = "" } = {}) {
  const { RESEND_API_KEY, EMAIL_REMETENTE, EMAIL_SAIDA_DIR } = process.env;
  if (EMAIL_SAIDA_DIR) {
    await mkdir(EMAIL_SAIDA_DIR, { recursive: true });
    const nome = chave ? `chave-${chave.replace(/[^a-z0-9-]/gi, "_")}` : `${Date.now()}-${msg.para.replace(/[^a-z0-9]/gi, "_")}`;
    const arq = join(EMAIL_SAIDA_DIR, `${Date.now()}-${nome}.json`);
    if (chave) { if ((await readdir(EMAIL_SAIDA_DIR)).some(f => f.endsWith(`-${nome}.json`))) return { enviado: true, via: "pasta-local", repetido: true }; }
    await writeFile(arq, JSON.stringify(msg, null, 2));
    return { enviado: true, via: "pasta-local", arquivo: arq };
  }
  if (!RESEND_API_KEY || !EMAIL_REMETENTE) return { enviado: false, motivo: "E-mail ainda não configurado (RESEND_API_KEY e EMAIL_REMETENTE)." };
  try {
    const r = await fetch(`${(process.env.RESEND_API_BASE || "https://api.resend.com").replace(/\/$/, "")}/emails`, { method: "POST", headers: { authorization: `Bearer ${RESEND_API_KEY}`, "content-type": "application/json", ...(chave ? { "idempotency-key": chave } : {}) },
      body: JSON.stringify({ from: EMAIL_REMETENTE, to: [msg.para], subject: msg.assunto, text: msg.texto, html: msg.html }) });
    // 409 com a mesma chave: outro aviso do mesmo pagamento está enviando este e-mail agora. Não envia de novo.
    if (r.status === 409) { const d = await r.json().catch(() => ({})); if (/concurrent/.test(JSON.stringify(d))) return { enviado: true, via: "resend", repetido: true }; }
    if (!r.ok) return { enviado: false, motivo: `O serviço de e-mail recusou o envio (HTTP ${r.status}).` };
    return { enviado: true, via: "resend" };
  } catch { return { enviado: false, motivo: "Falha de conexão com o serviço de e-mail." }; }
}
