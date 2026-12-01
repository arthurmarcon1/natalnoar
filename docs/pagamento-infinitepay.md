# Pagamento com InfinitePay e liberação automática

> **01/12/2026: o site foi para a Cloudflare.** Onde este guia fala em variáveis da Vercel, Preview e Protection Bypass, siga `docs/cloudflare.md` (segredos no painel da Cloudflare; prévia de teste no Worker `postagi-previa`, sem login, sem bypass). O percurso da cliente e as garantias abaixo continuam iguais.

Como funciona, o que configurar em privado e como fazer a primeira compra real de teste.

## O percurso da cliente
1. Escolhe a coleção e o plano → **Revisão do pedido** (`#pedido/<coleção>/<plano>`): coleção, plano, total, e-mail e confirmação do e-mail.
2. **Continuar para o pagamento** → o servidor (`/api/pedido`) monta o pedido com o preço dele (R$ 89,90, R$ 139,90 ou R$ 189,90) e pede o link à InfinitePay.
3. Paga na página da InfinitePay (Pix ou cartão; a InfinitePay não permite desligar o cartão).
4. A InfinitePay avisa o servidor (`/api/infinitepay`, webhook). O servidor **confere na InfinitePay** (`payment_check`) se está pago, se é o mesmo pedido e se o valor bate, e envia o e-mail com o link de acesso. Funciona mesmo se a cliente fechar a aba.
5. Se a cliente volta ao site (`/retorno.html` → `#retorno`), o servidor confere de novo e mostra **Abrir minha campanha**. Voltar sem pagar não libera nada.
6. Aviso repetido = o mesmo link de acesso (nunca um segundo). E-mail não chegou: **reenvie o e-mail** na página de retorno (sem nova cobrança), ou o Arthur gera o link em `/api/liberar`.

## Configuração (em privado), um passo de cada vez
Tudo vai em **Variáveis de ambiente da Vercel**: vercel.com → projeto **natal-no-ar** → **Settings** → **Environment Variables** → **Add New**. Marque **Sensitive** nas chaves e senhas. Nunca no código, no chat nem por mensagem.

Na fase de testes, as variáveis da InfinitePay ficam **só no ambiente Preview** (desmarque Production e Development). Assim a prévia vende e o site público continua com a compra pelo WhatsApp.

| # | Variável | Ambiente | O que é / onde pegar |
|---|---|---|---|
| 1 | `INFINITEPAY_HANDLE` | Preview | Sua InfiniteTag, sem o `$` (App ou Conta Web da InfinitePay). |
| 1 | `INFINITEPAY_API_KEY` | Preview | Começa com `inchk_`. InfinitePay (App ou Conta Web) → **Configurações do Checkout** → ative **Habilitar checkout integrado** → **Criar API Key** (aparece uma vez só). Com ela, cada link aceita **um pagamento só** e expira em 2 dias. |
| 2 | `ACESSO_SECRET` | Preview e Production | Assina pedidos e links de acesso. Sem ele, a área da cliente não abre. No terminal do seu computador: `openssl rand -hex 32 \| vercel env add ACESSO_SECRET preview` (o valor não aparece na tela). |
| 2 | `ADMIN_TOKEN` | Preview e Production | Senha do Arthur para `/api/liberar`. `openssl rand -hex 24 > .env.admin.local` e cadastre o conteúdo do arquivo. |
| 3 | `PRECO_TESTE_CENTAVOS` | **só Preview** | `100`: na prévia, todo pedido cobra R$ 1,00 de verdade (a revisão do pedido avisa). |
| 4 | (Protection Bypass) | — | A prévia pede login na Vercel, e o aviso da InfinitePay não tem login. Em **Settings → Deployment Protection → Protection Bypass for Automation**, crie o segredo. A Vercel o entrega às funções (`VERCEL_AUTOMATION_BYPASS_SECRET`) e o site o coloca no endereço do aviso, só na prévia. |
| 5 | `RESEND_API_KEY` | Preview (depois Production) | resend.com → criar conta (plano gratuito: 100 e-mails/dia, 3.000/mês) → **API Keys** → Create. |
| 5 | `EMAIL_REMETENTE` | Preview (depois Production) | Para o teste: `Natal no Ar <onboarding@resend.dev>`. Sem domínio próprio verificado, o Resend só entrega no e-mail da sua conta Resend; use esse e-mail na compra de teste. Para clientes: domínio próprio verificado (custo anual, pedir aprovação). |
| — | `SITE_URL` | **só Production** | Não cadastre no Preview: na prévia, os links usam o endereço da própria prévia. |

Depois de cadastrar, a prévia precisa ser publicada de novo (Deployments → ⋯ → **Redeploy**, ou um novo push na branch).

**Prévia fixa:** https://natal-no-ar-git-pagamento-infinitepay-arthur-marcon-s-projects.vercel.app (pede login na Vercel; entre com a sua conta no celular).

## Compra real de teste (a InfinitePay não tem ambiente de testes)
1. No celular, abra a prévia → escolha **Presentes por orçamento** → plano **Natal Pronto** → a revisão avisa "Prévia de teste: R$ 1,00".
2. Use o e-mail da sua conta Resend. Pague com **Pix** e **feche a aba** logo depois de pagar.
3. Confira: o e-mail chega uma vez; o link abre **Presentes por orçamento**, plano Natal Pronto, com os 5 carrosséis.
4. Outro pedido de R$ 1,00 com **cartão**, desta vez voltando ao site: **Pagamento confirmado!** → **Abrir minha campanha**.
5. Estorne os dois no App ou na Conta Web da InfinitePay (não há estorno pela API).

## Abrir as vendas (depois do teste)
Cadastrar `INFINITEPAY_HANDLE`, `INFINITEPAY_API_KEY`, `RESEND_API_KEY`, `EMAIL_REMETENTE` (com domínio próprio) e `SITE_URL` em **Production**, **sem** `PRECO_TESTE_CENTAVOS`, juntar a branch na `main` e publicar. Antes disso, decidir: domínio próprio (pago, anual) e plano da hospedagem (os termos da Vercel limitam o plano Hobby a uso pessoal ou não comercial).

## Garantias do código
- **E-mail uma vez só:** a InfinitePay repete o aviso quando não recebe 200. Cada pedido tem uma chave de envio fixa (cabeçalho `Idempotency-Key` do Resend, válido por 24 horas): avisos repetidos não mandam outro e-mail. "Reenvie o e-mail" na página de retorno usa outra chave (um envio por minuto).
- **Aba fechada:** o aviso da InfinitePay chega ao servidor, que confere em `payment_check` e envia o e-mail, sem depender da volta da cliente.
- **Sem banco de dados:** o pedido vai assinado no `order_nsu`; o mesmo pedido gera sempre o mesmo link de acesso.

## Testes locais (sem dinheiro)
- `npm test`: inclui `tests/pagamento.test.mjs` (pedido, preço, adulteração, pendente, aprovado, repetido, valor menor, falha temporária, e-mail não configurado, reenvio).
- Simulador da InfinitePay: `tests/infinitepay-falso.mjs` + `tests/navegador/compra.mjs` (percurso completo no celular, Pix, cartão aprovado e recusado, aba fechada, link do e-mail abrindo o kit).
