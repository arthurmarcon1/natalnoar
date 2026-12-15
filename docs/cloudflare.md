# POSTAGI na Cloudflare: passo a passo

O site (páginas, imagens, vídeo) e as funções do servidor (pedido, aviso da InfinitePay, e-mail de acesso, área da cliente) rodam num **Worker** da Cloudflare, no plano gratuito. A Cloudflare publica sozinha a cada envio para a branch `main` do GitHub.

- **natalnoar** → https://postagi.com.br (as vendas de verdade)
- **postagi-previa** → `https://postagi-previa.<sua-conta>.workers.dev` (só para a compra de teste de R$ 1,00)

Chaves e senhas ficam **só no painel da Cloudflare**, em cada Worker: **Settings → Variables and Secrets → Add**, com o tipo **Secret**. Nunca no código, no chat ou por mensagem.

---

## Parte A: conta e domínio
1. Crie a conta gratuita em **dash.cloudflare.com**.
2. **Add a domain** (ou "Onboard a domain") → `postagi.com.br` → plano **Free** → continue até a tela dos **nameservers**.
3. A Cloudflare mostra dois endereços, algo como `ana.ns.cloudflare.com` e `bob.ns.cloudflare.com`.
4. No **Registro.br**: entre → clique em `postagi.com.br` → **DNS** → **Alterar servidores DNS** → apague os atuais e coloque os dois da Cloudflare → **Salvar**.
   (Se o domínio foi comprado em outra empresa, a opção se chama "Servidores DNS", "Nameservers" ou "DNS personalizado".)
5. Volte à Cloudflare e clique em **Check nameservers**. Pode levar de minutos a algumas horas. Quando ficar **Active**, o domínio está pronto.

## Parte B: publicar o site
1. No painel: **Compute (Workers)** → **Workers & Pages** → **Create** → **Import a repository** → conecte o GitHub e escolha **arthurmarcon1/natalnoar**.
2. Configuração:
   - **Project name:** `natalnoar` (igual ao `name` do `wrangler.jsonc`)
   - **Production branch:** `main`
   - **Build command:** deixe vazio
   - **Deploy command:** `npx wrangler deploy --env=""`
   - **Non-production branch deploy command:** deixe o padrão (`npx wrangler versions upload`)
3. **Deploy**. Em um ou dois minutos o site abre em `https://natalnoar.<sua-conta>.workers.dev`.
4. Domínio: Worker **natalnoar** → **Settings** → **Domains & Routes** → **Add** → **Custom domain** → `postagi.com.br` → **Add**. Repita com `www.postagi.com.br`. O cadeado (HTTPS) sai sozinho.

## Parte C: e-mail de acesso (Resend)
1. Crie a conta gratuita em **resend.com** → **Domains** → **Add Domain** → `postagi.com.br`.
2. O Resend oferece configurar os registros direto na Cloudflare (**Auto configure / Sign in to Cloudflare**). Se não oferecer, copie cada registro (TXT e MX) para Cloudflare → `postagi.com.br` → **DNS** → **Records** → **Add record**, deixando o **Proxy desligado (nuvem cinza)**.
3. Clique em **Verify** até ficar **Verified**.
4. **API Keys** → **Create API Key** (permissão de envio). Ela aparece uma vez só: vai direto para o painel da Cloudflare na parte D.

## Parte D: segredos do site de vendas (Worker natalnoar)
Worker **natalnoar** → **Settings** → **Variables and Secrets** → **Add**:

| Nome | Tipo | Valor |
|---|---|---|
| `ACESSO_SECRET` | Secret | No terminal: `openssl rand -hex 32` (copie o resultado). Assina os pedidos e os links de acesso. |
| `ADMIN_TOKEN` | Secret | `openssl rand -hex 24`. Guarde: é a sua senha para liberar acessos manualmente. |
| `INFINITEPAY_API_KEY` | Secret | A chave da InfinitePay (começa com `inchk_`). |
| `INFINITEPAY_HANDLE` | Secret | A InfiniteTag, **sem o `$`**. |
| `RESEND_API_KEY` | Secret | A chave do Resend. |
| `EMAIL_REMETENTE` | Text | `POSTAGI <acesso@postagi.com.br>` |
| `SITE_URL` | Text | `https://postagi.com.br` |

Cada **Save** publica uma versão nova na hora. Com `INFINITEPAY_HANDLE` e `ACESSO_SECRET` cadastrados, as vendas automáticas ficam **abertas**: o botão de compra leva à InfinitePay. Sem eles, a compra continua pelo WhatsApp.

## Parte E: prévia de teste (R$ 1,00)
A InfinitePay não tem ambiente de testes. A prévia cobra R$ 1,00 de verdade em qualquer plano.
1. **Workers & Pages** → **Create** → **Import a repository** → o mesmo repositório:
   - **Project name:** `postagi-previa`
   - **Deploy command:** `npx wrangler deploy --env previa`
2. Worker **postagi-previa** → **Variables and Secrets**: `ACESSO_SECRET` (gere **outro**), `INFINITEPAY_API_KEY`, `INFINITEPAY_HANDLE`, `RESEND_API_KEY`, `EMAIL_REMETENTE` e `PRECO_TESTE_CENTAVOS` = `100` (Text). **Não** cadastre `SITE_URL` aqui.
   (`AMBIENTE=previa` já vem do `wrangler.jsonc`; é ele que libera o preço de teste. No Worker `natalnoar`, o preço de teste nunca vale.)
3. No celular, abra `https://postagi-previa.<sua-conta>.workers.dev`:
   - **Presentes por orçamento** → plano **Natal Pronto** → a revisão avisa "Prévia de teste: R$ 1,00".
   - Use o seu e-mail. Pague com **Pix** e **feche a aba**. Confira: o e-mail chega **uma vez**; o link abre a coleção com os 5 carrosséis.
   - Outro pedido com **cartão**, voltando ao site: **Pagamento confirmado!** → **Abrir minha campanha**.
4. Estorne os dois no app da InfinitePay.

## Se algo der errado
- **Logs:** Worker → **Observability** (ou **Logs**) mostra cada chamada de `/api/...` e os erros.
- **Voltar uma versão:** Worker → **Deployments** → escolha a versão anterior → **Rollback**.
- **E-mail não chegou:** na página de retorno, "reenvie o e-mail"; ou gere o link à mão:
  ```bash
  curl -s -X POST https://postagi.com.br/api/liberar \
    -H "x-admin-token: SEU_ADMIN_TOKEN" -H "content-type: application/json" \
    -d '{"campanha":"presentes-por-orcamento","plano":"natal-pronto","dias":365,"referencia":"pedido-001"}'
  ```

## Limites do plano gratuito
100 mil chamadas por dia às funções (`/api/...`); páginas, imagens e vídeo não contam. 10 ms de processamento por chamada (a espera pela InfinitePay e pelo Resend não conta). Se um limite estourar, a chamada falha até a meia-noite UTC; não há cobrança automática.

## Como o código foi adaptado
- `cloudflare/worker.js`: recebe `/api/*` e roda as mesmas funções de `api/` com um adaptador req/res. O resto é servido de `public/`.
- `wrangler.jsonc`: nome, `public/` como arquivos, `nodejs_compat` (para `process.env` e `node:crypto`), ambiente `previa`.
- `private/` entra no pacote do Worker e nunca é servido como arquivo.
- Teste local no motor da Cloudflare: `npx wrangler dev --var ACESSO_SECRET:...` (veja `tests/cloudflare.test.mjs` e `tests/navegador/compra.mjs` com `RESEND_API_BASE` apontando para `tests/infinitepay-falso.mjs`).

## Números do site (visitas, teste grátis, pagamento)

- **Onde ver:** https://postagi.com.br/numeros. A senha é o `ADMIN_TOKEN` (o mesmo do `/api/liberar`). O celular onde a página foi aberta deixa de contar como visita.
- **O que conta**, uma vez por visita e sem dado pessoal: visitou o site → abriu o teste grátis → colocou a própria foto → baixou ou compartilhou as telas → abriu a revisão do pedido → foi para o pagamento (link da InfinitePay criado) → pagou (aviso conferido; avisos repetidos do mesmo pedido não somam). Pedidos com preço de teste não contam.
- **Como ler:** ninguém abriu o teste = a página não convence ou o caminho é difícil no celular. Testaram e não foram pagar = preço ou oferta. Foram pagar e não pagaram = checkout.
- **Onde fica:** Durable Object `Contador` com SQLite (plano gratuito), declarado no `wrangler.jsonc` (`CONTADOR` + migração `v1-contador`). Código: `api/_contador.js`, `api/evento.js`, `api/numeros.js`, `cloudflare/contador.js`, `public/numeros.html`. Teste: `tests/numeros.test.mjs`.
- **Primeira publicação:** a migração cria o Durable Object sozinha no `wrangler deploy`. Se o painel pedir, confirme. A contagem começa nesse momento; o que veio antes não existe.
- **Visitas totais sem JavaScript (robôs inclusive):** `postagi.com.br` → **Analytics & Logs → Web Analytics** (grátis). Ele não separa o teste grátis, que é parte da mesma página (`#testar`).

## E-mail de acesso: DNS do postagi.com.br (15/12/2026)

- Resend: `resend._domainkey` (TXT, DKIM), `send` e `rsend` (CNAME). Não mexer.
- DMARC: `_dmarc` TXT `v=DMARC1; p=none;` (adicionado em 15/12/2026). Motivo: um comprador com e-mail do iCloud não viu o acesso. O Resend marcou "Delivered", mas o e-mail não apareceu na entrada (Lixo/filtro). `p=none` não bloqueia nada.
- Cliente que não recebeu: veja o endereço em Resend → Emails. Se estiver "Delivered", peça para olhar a pasta **Lixo** (iCloud) ou Spam. Para mandar o acesso pelo WhatsApp, gere o link com `/api/liberar` (campanha + plano comprado).
