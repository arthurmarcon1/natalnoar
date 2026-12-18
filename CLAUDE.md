# Natal no Ar

Projeto do Arthur. Protótipo publicado em https://natal-no-ar.vercel.app/ (Vercel, deploy pela branch `main`).

Este arquivo substitui a especificação anterior. O modelo antigo (pacotes de R$ 390 a R$ 890, pedido fechado pelo WhatsApp, temas Presente Certo/Última Chamada/Virada de Look, preço de R$ 690) **não vale mais**. Aproveite o código que funciona, mas adapte tudo à oferta abaixo.

---

## 1. A oferta

O site tem **duas seções principais**:

1. **Campanhas prontas** (destaque da página inicial): kits digitais de Natal por **R$ 89,90**. Cada compra dá acesso a **uma campanha à escolha**. A própria cliente adapta o material: coloca as fotos dela, ajusta os textos e publica.
2. **Gestão mensal**: acompanhamento ao longo do ano, com proposta individual. Tem apresentação própria e leva a uma conversa com o Arthur.

Dentro de Campanhas prontas, a pessoa escolhe entre dois públicos: **Tenho uma loja** e **Presto um serviço**.

A vitrine precisa responder rápido a três perguntas:
- **Serve para o meu negócio?**
- **O que vem dentro?**
- **Eu consigo usar?**

---

## 2. Primeira tela (texto exato)

Chamada, com esta quebra de linha e **apenas "vem pronto." em itálico**:

```
Fim de ano corrido?
Seu conteúdo *vem pronto.*
```

Texto de apoio:

> Escolha sua campanha de Natal por R$ 89,90. Os carrosséis, os roteiros de Reels e o calendário já vêm preparados. Você coloca suas fotos, adapta os textos e publica.

- Botão principal: **Escolher minha campanha**
- Link secundário: **Conhecer a gestão mensal** (leva à seção Gestão mensal)
- No celular, priorize a leitura da chamada e o acesso ao botão, que deve aparecer sem rolar.
- Logo depois da chamada, mostre uma **amostra real do que a pessoa pode editar**, de preferência a mesma peça **antes e depois** da edição.

---

## 3. Campanhas prontas (R$ 89,90 cada)

### O que vem em cada campanha
- **5 carrosséis editáveis** de 4 telas cada, com legendas
- **5 roteiros de Reels**, cada um com abertura, cenas, texto na tela, legenda e chamada final, para a cliente gravar. Cada roteiro tem uma **alternativa para quem prefere não aparecer** (só mãos, produto, ambiente ou tela com texto).
- **5 sequências de Stories** de 3 telas
- **3 mensagens de WhatsApp** prontas
- **Calendário de 10 dias**, com uma **versão expressa de 3 dias**
- **Tutorial curto de edição**

Na apresentação, deixe claro que os Reels são roteiros para gravar, não vídeos prontos.

### Caminho "Tenho uma loja"
Temas:
1. **Presentes por orçamento** (campanha completa, ver seção 4)
2. **Looks para celebrar**
3. **Favoritos da loja**
4. **Natal de última hora**
5. **Looks para a virada**

### Caminho "Presto um serviço"
Temas. Em cada um, o site precisa dizer **para qual profissional ele faz sentido**. As sugestões abaixo são ponto de partida e podem ser ajustadas:

1. **Por trás do resultado**: bastidores, escolhas do profissional e trabalhos reais. Exemplos: a fotógrafa mostra a história de um ensaio; a maquiadora mostra como escolheu os tons de uma produção; a cabeleireira mostra o antes e depois de um penteado de festa.
2. **Seu toque nas festas**: como o serviço entra nas comemorações de fim de ano. Para maquiadoras, cabeleireiras, designers de sobrancelha, manicures, confeiteiras e decoradoras.
3. **Um tempo para cuidar**: o serviço como pausa e autocuidado no fim de ano corrido. Para esteticistas, massoterapeutas, manicures e terapeutas.
4. **Memórias de dezembro**: registros e lembranças da época. Para fotógrafas, videomakers, artesãs e quem faz lembranças personalizadas.
5. **Um ano de boas histórias**: retrospectiva com clientes, trabalhos e aprendizados do ano. Serve para qualquer prestador com portfólio.

**Não use "como agendar um serviço" como tema.**

### Status dos temas
Só **Presentes por orçamento** está completa. Os outros **9 temas** aparecem com o selo **Em preparação** até o material deles ficar pronto. O status de cada tema é configurável (seção 8).

---

## 4. Campanha completa: Presentes por orçamento

Implementar **por inteiro**. O conteúdo se organiza em **5 temas**. Em cada tema, um **carrossel**, um **roteiro de Reel** e uma **sequência de Stories** se conectam, para a lojista usar as mesmas fotos e produtos nas três peças.

Os 5 temas:
1. **Presentes por faixa de preço**
2. **Um presente para cada estilo**
3. **O favorito da loja**
4. **Duplas que combinam**
5. **Últimas compras**

### Nível de detalhe esperado (exemplo do tema 1)
- **Carrossel:** a tela 1 abre com "3 presentes até R$ [valor]". As telas 2 a 4 mostram cada produto com preço e para quem combina ("para a mãe que ama sair", "para a amiga do amigo secreto").
- **Reel:** o roteiro orienta a filmar um detalhe de cada item (textura, fecho, caimento), com abertura, cenas, texto na tela, legenda e chamada final. Inclui a alternativa sem aparecer.
- **Stories:** a lojista mostra duas opções e pergunta "Qual você daria de presente?" (enquete). A última tela convida a consultar a disponibilidade.
- **Legenda:** pronta para copiar, com chamada para o WhatsApp ou para o direct.

Escreva os textos dos **5 temas** nesse mesmo nível de detalhe: telas do carrossel, legenda, roteiro do Reel com alternativa, 3 telas de Stories. Além disso:
- **3 mensagens de WhatsApp** (ex.: resposta a quem pergunta preço, sugestão de presente, aviso de prazo).
- **Calendário de 10 dias** que indica cada peça **pelo nome** (ex.: "Dia 1: carrossel *3 presentes até R$ 100*"). Inclui a **versão expressa de 3 dias**.
- **Tutorial curto** de edição.

Use `[valor]`, `[nome da loja]`, `[produto]` etc. como marcadores que a cliente troca.

---

## 5. Demonstração: "Experimentar uma publicação"

A demonstração começa com o botão **Experimentar uma publicação**. Ela abre um carrossel de Presentes por orçamento num editor que funciona no celular.

A visitante precisa conseguir:
- **Trocar a foto** de cada tela por uma imagem do próprio celular (input de arquivo; a câmera é opcional).
- **Alterar a marca** (nome da loja), **o texto** e **o preço**.
- **Conferir as 4 telas** em tamanho legível no celular.
- **Baixar os PNGs em ordem** (`01-...png` a `04-...png`), em formato do Instagram, 1080 × 1350 (4:5).
- Se for viável, **baixar as 4 telas juntas** (zip). No iPhone, onde downloads múltiplos falham, ofereça compartilhar as imagens pelo menu do sistema (Web Share com arquivos), se disponível.
- Ver a **legenda ao lado** da prévia, com botão **Copiar legenda**.

Requisitos técnicos:
- As fotos são processadas **só no navegador**. Nada é enviado a servidor.
- Respeite a orientação da foto do celular (EXIF) e enquadre em modo "cover". Permitir ajustar posição ou zoom é um bônus.
- A exportação precisa sair igual à prévia: fontes carregadas antes de desenhar, sem cortes. Prefira desenhar em `<canvas>` a capturar HTML.
- Funciona com **fotos comuns de celular**: claras ou escuras, verticais ou horizontais. Garanta contraste do texto sobre qualquer foto (faixa, degradê ou área sólida).

Depois da demonstração do kit, inclua um **convite discreto** para conhecer a Gestão mensal. A cliente que escolheu o kit precisa conseguir seguir direto para a campanha dela, sem desvio.

---

## 6. Gestão mensal

- Acessível pelo **menu** e pelo link **Conhecer a gestão mensal** da primeira tela.
- Título: **Gestão mensal de conteúdo**
- Texto:
  > Se você quer acompanhamento ao longo do ano, me conte um pouco sobre seu negócio. Vamos conversar sobre o que você precisa para eu preparar uma proposta.
- Botão: **Conversar sobre gestão mensal**. O destino é o contato comercial do Arthur, configurável (seção 8).
- Não mostre preço nem lista fechada de entregas. Tudo isso é definido na proposta individual.

---

## 7. Compra, entrega e revisão

Fluxo final desejado: **escolher uma campanha → pagar R$ 89,90 → receber acesso automático ao kit escolhido**.

Enquanto a plataforma de pagamento e entrega não estiver definida:
- A demonstração continua acessível.
- Os botões de compra mostram que **as compras abrem em breve** (sem link quebrado).
- Cada campanha tem um campo de **link de pagamento**. Quando preenchido, o botão passa a levar ao checkout.
- Reaproveite o carrinho antigo só se ele facilitar esse percurso. Como cada compra é uma campanha, um botão direto por campanha provavelmente é mais simples.
- **Remova o antigo preço de R$ 690** e qualquer resto do modelo de pacotes.

---

## 8. Configuração (tudo num lugar só)

Crie um arquivo único de configuração (ex.: `src/config/site.ts` ou `config.js`, conforme a stack) com:

- `precoCampanha`: `89.90`
- `comprasAbertas`: `false` (enquanto não houver pagamento)
- `contatoGestao`: link ou número do contato comercial (WhatsApp `https://wa.me/55...` ou outro), vazio por padrão
- `publicos`: lojas e prestadores, com nome, chamada e lista de temas
- Para cada tema: `id`, `nome`, `publico`, `descricao`, `paraQuem` (prestadores), `status` (`"disponivel"` | `"em-preparacao"`), `linkPagamento` (vazio por padrão)

O conteúdo das campanhas (textos dos carrosséis, roteiros, Stories, mensagens, calendário, tutorial) fica em arquivos de conteúdo separados por campanha (ex.: `content/presentes-por-orcamento.ts`), fáceis de editar sem mexer em componentes.

---

## 9. Direção visual

- Site com personalidade, que funcione bem com **fotos comuns de celular**.
- A identidade anterior (rosa, cereja, ameixa, Bodoni, celulares ilustrados com SVG) ficou com **cara de imagem gerada por IA**. Pode mudar.
- Prefira **boa tipografia**, **composição editorial**, **espaço para as fotos** e **um detalhe natalino discreto**.
- Dê destaque visual ao **"vem pronto."**.
- O foco é o **material digital**: a melhor imagem de venda é o próprio produto. Mostre a **mesma peça antes e depois da edição** (foto genérica + texto marcador → foto, preço e marca da cliente).
- No celular, as telas do carrossel precisam estar grandes o bastante para ler.
- Mobile first: tudo precisa funcionar bem em ~390 px de largura, sem rolagem lateral.
- Textos curtos, em português do Brasil, falando com a cliente.

---

## 10. Roteiro de anúncio

Prepare `docs/roteiro-anuncio.md`, um roteiro curto (30–45 s) para o Arthur gravar a tela do celular:
1. Abrir o calendário no celular.
2. Escolher a publicação do dia.
3. Trocar a foto e o preço.
4. Mostrar o resultado.
5. Apresentar a campanha por R$ 89,90.

Inclua o texto falado, o texto na tela e a legenda do anúncio.

---

## 11. Como saber que ficou pronto

Antes de encerrar qualquer etapa grande, teste:
- Os **dois caminhos da página inicial**: "Escolher minha campanha" e "Conhecer a gestão mensal".
- A **troca de público** (loja ↔ serviço) mostra os temas certos, com o selo Em preparação onde cabe.
- A **edição com foto**: trocar foto, marca, texto e preço reflete nas 4 telas.
- A **cópia da legenda**.
- A **exportação das 4 telas**: PNGs em ordem, 1080 × 1350, iguais à prévia; e o zip, se existir.
- Botões de compra mostram "em breve" com `comprasAbertas: false` e levam ao link de pagamento quando configurado.
- O layout em ~390 px no celular.
- Não sobrou R$ 690 nem texto do modelo antigo (procure no código).

Ao final, entregue:
- o **link da prévia** (deploy de prévia da Vercel)
- o **caminho para testar a campanha completa** (passo a passo de cliques)
- uma **lista curta do que ainda depende do Arthur** para abrir as vendas

---

## 12. Regras de trabalho

- Antes de mudanças grandes, mostre o plano e espere aprovação.
- Trabalhe em uma branch (ex.: `campanhas-prontas`), com commits pequenos e mensagens claras.
- Não publique em produção (`main` / `vercel --prod`) sem o Arthur pedir. Use deploy de prévia.
- Não invente links, números ou plataformas de pagamento. Deixe os campos vazios e sinalize.
- Ao terminar cada etapa, atualize a seção "Andamento" abaixo.

## Andamento
- [x] Etapa 1: diagnóstico e plano (stack estática mantida: HTML + módulos JS, sem build; editor em canvas, zip próprio sem dependências)
- [x] Etapa 2: estrutura, configuração e página inicial (`config.js`, nova direção visual, menu, chamada exata, amostra antes/depois)
- [x] Etapa 3: Campanhas prontas (dois públicos, 10 temas, 9 com selo Em preparação, "Faz sentido para" nos de serviço)
- [x] Etapa 4: conteúdo completo de Presentes por orçamento (`content/presentes-por-orcamento.js`, página `#campanha/presentes-por-orcamento`)
- [x] Etapa 5: editor "Experimentar uma publicação" e exportação (`#experimentar`: fotos do aparelho com EXIF, zoom/posição, PNG 1080 × 1350, zip, compartilhar no iPhone)
- [x] Etapa 6: Gestão mensal, compra "em breve" e roteiro de anúncio (`docs/roteiro-anuncio.md`)
- [x] Etapa 7: testes (12 de lógica + verificação no navegador da seção 11), deploy de prévia da branch `campanhas-prontas`
- [x] Publicado em produção (Arthur pediu em 20/11/2026): https://natal-no-ar.vercel.app

- [x] Redesenho aprovado e publicado (menos texto, animação da capa, carrossel em destaque, vitrine do kit) (21/11/2026)
- [x] Catálogo completo: 110 carrosséis editáveis em 10 coleções, editor em camadas com estilo em lote e edições salvas (24/11/2026)
- [x] Demonstração interativa (3 produtos × Carrossel/Reel/Stories), "Testar com a minha foto" com marca-d'água AMOSTRA, trechos públicos e área da cliente protegida (20/11/2026)
- [x] Kit completo das duas coleções à venda: 22 roteiros de Reels, 16 sequências de Stories editáveis (1080 × 1920), calendários por plano com atalhos; área da cliente em Calendário / Carrosséis / Reels / Stories (24/11/2026)

- [x] Identidade POSTAGI publicada (01/12/2026)
- [x] Site preparado para a Cloudflare (Worker `natalnoar` + `postagi-previa`, `docs/cloudflare.md`) (01/12/2026)
- [x] Nova página inicial publicada em postagi.com.br: capas em diagonal, "3 planos, a partir de R$ 89,90", comparação com Natal + Virada em destaque, vídeo na identidade POSTAGI (02/12/2026)
- [x] As 10 coleções à venda, com kit completo (02/12/2026)
- [x] Compra de teste no postagi.com.br aprovada (Pix, e-mail de acesso automático); `AMBIENTE` e `PRECO_TESTE_CENTAVOS` apagados, preços normais conferidos (02/12/2026). **Vendas abertas.**

- [x] Repaginação para quem chega pelo WhatsApp no celular (branch `repaginacao`, prévia na Cloudflare; aguardando revisão antes do domínio oficial) (03/12/2026)
- [x] Direção "papel + leque": capas em leque na abertura, "Escolha pelo seu negócio", demonstração em página própria, Quem está por trás com "Conheça a Eduarda" (branch `repaginacao`, aguardando revisão) (03/12/2026)
- [x] Refinamento final do percurso escolher → experimentar → planos: galeria só com arte e nome, folheador com 2 ações e os planos com quantidades, demonstração título → vídeo → Testar grátis, "Ver planos desta campanha" junto da prévia (branch `repaginacao`, aguardando revisão) (03/12/2026)
- [x] Repaginação, leque, refinamento, setas da galeria e tabela de planos publicados em postagi.com.br (merge da `repaginacao` na `main`, Arthur pediu em 06/12/2026)
- [x] "Quem está por trás da POSTAGI?" reescrito por Eduarda e Arthur: botão "Conheça a gente", despedida "Com carinho," (`quemSomos.despedida`) e assinatura "Eduarda e Arthur" (06/12/2026)
- [x] Números do site: visitas → teste grátis → foto → baixou → pedido → pagamento → pagou, por dia, em `/numeros` (senha = `ADMIN_TOKEN`), Durable Object `Contador` grátis publicado em postagi.com.br/numeros (Arthur pediu em 11/12/2026; ver "Números do site" em `docs/cloudflare.md`)

- [x] Vendas (branch `vendas`, a partir da `anuncio`; aguardando aprovação) (17/12/2026):
  - **Sem destaque de reembolso:** saiu a linha "dias para pedir o dinheiro de volta" do pedido e `diasReembolso`; nos Termos, a seção virou "Dúvidas, acesso e cancelamento" (texto neutro, pelo WhatsApp).
  - **Cupom do teste grátis (`SITE.cupom` = NATAL10, 10%, até 31/12):** o convite do teste (depois da 1ª foto e de baixar) pede nome da loja, WhatsApp e aceite → `POST /api/lead` → cupom na hora, guardado no aparelho (`nna-cupom`) e aplicado sozinho no pedido (campo "Cupom de desconto", também digitável). O servidor recalcula o valor (`centavosComCupom` em `logic.js`, usado por `criarPedido`); o código vai no pedido assinado (7º campo) e na descrição da InfinitePay. Pedido com cupom não é pedido de teste.
  - **Contatos no /numeros:** tabela `leads` no Durable Object (um por WhatsApp), lista "Pediram o cupom" com botão que abre o WhatsApp com mensagem pronta da Duda.
  - **Quem já usou (`SITE.depoimentos`):** antes dos planos (início e campanha); vazio = não aparece. Só depoimentos reais, com autorização.
  - Testes: `tests/cupom.test.mjs` e o caso de cupom em `tests/pagamento.test.mjs`.
- [x] Plano para 10 vendas (branch `vendas`, só local, aguardando aprovação do Arthur para a `main`) (18/12/2026): página da campanha fala da época certa (`epocaDosPosts`: Ano-Novo em Looks para a virada; "fim de ano" nos outros kits depois de 24/12), `/numeros` manda o nome do kit com acento na mensagem da Duda, vídeos e guia em `docs/anuncio/` (fora do repositório, que é público). Botão "Zerar a contagem" no `/numeros` (`POST /api/numeros {zerar:true}`): arquiva a contagem em `contagem_antes`, sem mexer em pedidos e contatos. Pixel 1178685941237260 ligado só em postagi.com.br (`metaPixelSites`). Pendente: e-mail de atendimento (`SITE.empresa.email`); razão social fica de fora por decisão do Arthur. Não voltar a destacar "7 dias" no site (Arthur, 18/12/2026).
- [x] Preparação do anúncio (branch `anuncio`, prévia na Cloudflare, aguardando aprovação) (17/12/2026):
  - **Confiança e contato:** WhatsApp `555599408766` (vendas, gestão, `SITE.empresa.whatsapp`), CNPJ no rodapé, botão flutuante "Tirar dúvida" (campanha, teste e pedido; sobe acima das barras fixas e some com o teclado), página `#termos` (Termos, trocas e privacidade), garantias no pedido (`SITE.diasReembolso`, `SITE.acessoDias`), CNPJ opcional para a nota (validado e gravado com o pedido). Razão social, endereço e e-mail: campos vazios até o Arthur enviar.
  - **Oferta conforme a data (`SITE.oferta`, horário de Brasília):** até 24/12 a versão expressa de 3 dias vem primeiro e o Natal + Virada chama "Natal em versão expressa + 5 dias de Ano-Novo"; de 25 a 31/12 o Réveillon é o destaque; a partir de 01/01/2027, aviso de coleção encerrada. Preços iguais, sem contagem regressiva.
  - **Pixel da Meta (`public/js/pixel.js`, `SITE.metaPixel` vazio = desligado):** PageView, ViewContent (`#campanha`), Lead (1ª foto própria), InitiateCheckout (value + BRL), Purchase (eventID = número do pedido, uma vez). Nada de e-mail, token ou `#acesso=`. UTMs da visita vão com o pedido; tabela "Pedidos" em `/numeros` (Durable Object guarda pedido, plano, valor, CNPJ, UTM e pago; nunca o e-mail). Teste: `tests/navegador/pixel.mjs`.
  - **Primeira tela da campanha:** frase "Posts de Natal prontos…", **Testar grátis com minha foto** e **Ver planos** sem rolar (375×812 e 360×640); cartões "Produtos de exemplo" depois da prévia.
  - **Prévia do link:** tags og/twitter e `assets/og/postagi-natal-no-ar.jpg` (1200×630; refazer com `tests/og/gerar.mjs`).

### Pendências do Arthur para abrir as vendas
- **Pagamento: InfinitePay (decidido em 30/11/2026, conta criada).** Teste na prévia da branch `pagamento-infinitepay` (variáveis só no ambiente Preview, R$ 1,00 por pedido com `PRECO_TESTE_CENTAVOS`); passo a passo em `docs/pagamento-infinitepay.md`. Nenhuma variável estava cadastrada na Vercel em 30/11/2026 (nem `ACESSO_SECRET`: a área da cliente não abre sem ele). O IPG do Sicredi continua no código como alternativa (inativo).
- Antes de abrir as vendas: domínio próprio para o e-mail (pago) e plano da hospedagem (Hobby é só para uso não comercial). Pedir aprovação.
- Trocar as fotos provisórias de `public/assets/exemplo/` (ilustrações) por fotos reais de produto, mantendo os nomes.
- Confirmar o número do WhatsApp (vendas e gestão mensal): hoje vazio e oculto no site. Enviar razão social, CNPJ e e-mail para o rodapé (`SITE.empresa`), a foto da Eduarda (`quemSomos.foto`) e o vídeo vertical com a foto da Chili (`quemSomos.videoVertical`).
- Revisar os textos dos 10 kits em `private/campanhas/<id>.js` (Reels, Stories, mensagens e calendários). Os 8 novos (02/12/2026) usam lojas e profissionais de exemplo e preços fictícios nas telas de Stories (o editor deixa a cliente trocar).
- Trocar as fotos provisórias de `public/assets/exemplo/` também vale para as demonstrações das 8 coleções novas (`public/amostra/<id>.js`).

## Pagamento com o IPG do Sicredi (26/11/2026)
- **Provedor ativo:** `PAGAMENTO_PROVEDOR=ipg` + `IPG_STORENAME` + `IPG_SHARED_SECRET` (sem eles, compra pelo WhatsApp). Código em `private/ipg.js`; rotas `api/pedido.js` (devolve o formulário assinado), `api/ipg.js` (aviso servidor a servidor) e `api/ipg-retorno.js` (volta da cliente, redireciona para `#retorno`).
- **Fiserv Connect (página hospedada):** `hashExtended` = HMAC-SHA256 (shared secret) dos valores não vazios em ordem do nome, separados por "|", Base64 (teste confere com o exemplo oficial). Volta: `response_hash` = HMAC(approval_code|chargetotal|currency|txndatetime|storename). Aviso: `notification_hash` = HMAC(chargetotal|currency|txndatetime|storename|approval_code).
- **Sem banco de dados:** o pedido assinado vai nos endereços de volta e de aviso (`?p=`), que entram no `hashExtended`; `txndatetime` e `oid` são derivados do pedido. Aprovado na volta: o servidor dá um comprovante (HMAC) que a página de retorno usa para mostrar "Abrir minha campanha".
- **Testes:** `tests/ipg.test.mjs` e `tests/navegador/compra-ipg.mjs` com o simulador `tests/ipg-falso.mjs`.

## Pagamento com InfinitePay (25/11/2026; prévia e e-mail único em 30/11/2026)
- **E-mail uma vez só:** `chaveDeEnvio` (`private/entrega.js`) = chave fixa por pedido no `Idempotency-Key` do Resend (24 h); reenvio pela cliente usa outra chave. Local: `EMAIL_SAIDA_DIR` grava um arquivo por chave.
- **Prévia:** `VERCEL_ENV=preview` + `PRECO_TESTE_CENTAVOS` = todos os pedidos com esse valor (a revisão mostra "Prévia de teste"); o aviso leva `x-vercel-protection-bypass` (`VERCEL_AUTOMATION_BYPASS_SECRET`) para passar pelo login da prévia. Em produção, nada disso vale.
- **Percurso:** revisão do pedido (`#pedido/<coleção>/<plano>`, com e-mail e confirmação) → `POST /api/pedido` (preço do servidor, link da InfinitePay) → paga na InfinitePay → aviso `POST /api/infinitepay?k=<token>` → conferência `payment_check` → e-mail com o acesso. Volta da cliente: `/retorno.html` → `#retorno` → `POST /api/retorno` (confere de novo; "Abrir minha campanha"; "reenvie o e-mail").
- **Sem banco de dados:** o pedido viaja assinado com o `ACESSO_SECRET` (coleção, plano, valor, e-mail, data) no `webhook_url` (`&p=`) e no `redirect_url` (`?pedido=`). O `order_nsu` é um número curto derivado dele (`ordemCurta`, `PG-<data>-<12 hex>`): **o checkout da InfinitePay dá "Algo deu errado" depois do código de verificação se um campo passa de 128 caracteres** (suporte, 02/12/2026; o pedido completo passava disso com e-mails maiores). A descrição do item também é cortada em 120. O acesso é determinístico (mesmo pedido = mesmo link), então avisos repetidos não criam outro acesso. Código em `private/pagamento.js`, `private/email.js`, `private/entrega.js`.
- **Regras da InfinitePay (documentação oficial):** não há ambiente de testes; o cartão não pode ser desligado (Pix fica em destaque na nossa tela); o webhook não tem assinatura (por isso a conferência e o token `k` na URL); mínimo R$ 1,00.
- **Configuração:** `SITE.pagamento` em `public/config.js` (`"infinitepay"` ou `"whatsapp"`). Variáveis de ambiente e primeira compra real: `docs/pagamento-infinitepay.md`.
- **Testes:** `tests/pagamento.test.mjs` (no `npm test`) e `tests/navegador/compra.mjs` com o simulador `tests/infinitepay-falso.mjs`.

## Deploy
- **Hospedagem nova (01/12/2026): Cloudflare Workers, plano gratuito** (o Vercel Pro foi descartado pelo custo; o Hobby não permite uso comercial). Passo a passo completo: `docs/cloudflare.md`.
  - Worker `natalnoar` → https://postagi.com.br (natalnoar.apmarcon.workers.dev) (domínio com DNS na Cloudflare). Worker `postagi-previa` (`--env previa`, `AMBIENTE=previa`) → compra de teste de R$ 1,00.
  - `cloudflare/worker.js` roda as funções de `api/` sem mudanças (adaptador req/res); `wrangler.jsonc` serve `public/` e só manda `/api/*` ao Worker (`run_worker_first`). `private/` entra no pacote e nunca é servido.
  - Publicação: a Cloudflare puxa a `main` do GitHub e roda `npx wrangler deploy --env=""`. Segredos no painel (Settings → Variables and Secrets).
  - Testes: `tests/cloudflare.test.mjs` (no `npm test`); `npx wrangler dev` + `tests/navegador/*.mjs` (compra com `RESEND_API_BASE` no Resend falso de `tests/infinitepay-falso.mjs`).
- **Vercel (desligada em 02/12/2026):** https://natal-no-ar.vercel.app só redireciona para https://postagi.com.br (`vercel.json`, redirecionamento permanente; links antigos com `#acesso=` continuam abrindo). O projeto ainda recebe a `main`; pode ser apagado no painel da Vercel.
- **E-mail de acesso:** identidade POSTAGI com o "A" e a seta no topo (`assets/marca/icone-192.png`, carregado do próprio site). A foto do remetente na caixa de entrada não vem do e-mail: ver a explicação em `private/email.js`.
- **Repositório:** https://github.com/arthurmarcon1/natalnoar (público).
- **Vercel:** projeto `natal-no-ar` (time `arthur-marcon-s-projects`), preset "Other", site estático sem build, repositório conectado.
  - Push em `main` → produção. Push em outra branch → deploy de prévia (as URLs de prévia pedem login na Vercel).
  - `vercel` → prévia a partir da pasta local; `vercel --prod` → produção.
- **Testes:** `npm test` (não publique com teste falhando).
- **Fora do site:** só `public/` é servido como arquivo; `private/` só é lido pelas funções. `.vercelignore` impede que `tests/`, `docs/`, `CLAUDE.md` e `.env*` sejam enviados.

## Mapa do código (site estático em `public/` + funções em `api/`, sem build)
- `public/`: **tudo o que é servido como arquivo** (a Vercel publica só esta pasta).
  - `index.html`: casca da página e todo o CSS.
  - `config.js`: **configuração única** (seção 8): preço, compras abertas, contato da gestão, públicos e temas (status e link de pagamento).
  - `amostra/presentes-por-orcamento.js`: demonstração pública: 3 produtos de exemplo, cenas do Reel, enquete e **só trechos** de legenda, roteiro e calendário.
  - `assets/exemplo/`: fotos provisórias (trocar pelas reais mantendo os nomes, ou mudar o campo `foto` na amostra).
  - `js/logic.js`: regras puras (compra, contato, enquadramento, zip). `js/render.js`: fotos (EXIF), cache e miniaturas. `js/estudio.js` + `js/estudio-editor.js`: motor de camadas e editor (ver "Catálogo"). `js/demo.js`: demonstração Carrossel/Reel/Stories. `js/app.js`: rotas.
  - `catalogo/`: as 10 coleções e os 110 carrosséis.
- `private/`: **conteúdo pago**, nunca servido como arquivo.
  - `campanhas/presentes-por-orcamento.js` e `campanhas/seu-toque-nas-festas.js`: o kit (ver "Kit pago"). `campanhas/index.js`: lista de campanhas.
  - `acesso.js`: link de acesso assinado (HMAC-SHA256, com validade).
- `api/`: funções da Vercel.
  - `campanha.js`: `GET` com `Authorization: Bearer <token>` → conteúdo pago da campanha do token (401 sem acesso válido).
  - `liberar.js`: `POST` com `x-admin-token` → gera link de acesso (revisão, cortesia ou venda manual).
  - `pagamento.js`: webhook da plataforma de pagamento. **Ainda não ligado** (responde 503); ver comentário no arquivo.
- Rotas: `#inicio` (âncoras `#campanhas`, `#gestao`), `#campanha/<id>` (carrossel em destaque, Reel e Stories), `#galeria[/<campanha>]`, `#editar/<campanha>/<carrossel>` (teste grátis; `#testar/<campanha>` abre a prévia), `#pedido/<tema>/<plano>` (revisão do pedido), `#area` (área da cliente). Um link `/#acesso=<token>` salva o acesso no aparelho e abre `#area`.

## Repaginação (03/12/2026, branch `repaginacao`): vale por cima das seções antigas de página inicial e editor
- **Início:** chamada → uma frase ("Campanhas de Natal para as suas redes sociais, que você personaliza com suas fotos e sua marca…") → **Tenho uma loja / Presto serviços** → "Kits a partir de R$ 89,90 · pagamento único" → **galeria** das coleções do público (`galeriaInicio`, capa legível + parte da próxima) → Comparar os 3 planos / Testar com minha foto → Como funciona (3 passos) → **Quem está por trás da POSTAGI** (`#quem-somos`, `SITE.quemSomos`) → **Escolha seu kit** (`tabelaPlanos`) → Coleções → Gestão. Saiu: faixa diagonal, "Espiar o kit", "Todas as campanhas".
- **Folheador** (`abrirFolheador`): tocar numa capa (início e `#galeria`, mesmo componente `capaGaleria`) abre as 4 telas, "Carrossel N de 11 do kit… o preço é do kit inteiro", Testar com minha foto (`#testar/<coleção>/<carrossel>`), Ver o kit e os planos, nome da marca sob demanda, outros carrosséis do kit. A coleção aberta fica em `nna-colecao` (sessão): ao voltar, a galeria mostra ela; o público fica em `nna-publico`.
- **Planos** (`tabelaPlanos`, início, campanha e convite do teste grátis): 3 colunas; no celular o rótulo vai por cima dos 3 valores (letra ≥ 15 px). Natal + Virada marcado por padrão e em destaque (capa de Natal + de Réveillon + `calendarioTexto`). `comoRecebe()` explica o acesso conforme `SITE.pagamento`.
- **Campanha:** preço do kit no topo, "Tirado do kit" (`amostrasHTML`: Stories, Reel, calendário), barra fixa do celular (`montarBarraPlanos`) só na parte dos exemplos.
- **Editor:** `#testar/...` abre no 1º produto (`op.inicio = "produto"`) com "Escolher minha foto"; modelo sob demanda (`.es-topo`); no celular a arte fica presa no topo, o download vira barra fixa com "Mais opções" (zip, legenda à parte). Com um campo em foco (`.es.digitando`) a arte encolhe, a barra some e `rolarPara` põe o campo abaixo da arte na parte livre da tela (`visualViewport`; `interactive-widget=resizes-content` no viewport).
- **Pedido:** "Kit da coleção", plano, valor e "Como você recebe o acesso". Sem pagamento no servidor e sem WhatsApp: aviso "O pagamento online não está disponível agora".
- **Área:** abas Calendário · Carrosséis · Reels · Stories · Mensagens (quebram linha, nada cortado). Calendário: cada dia é um `<details>`, o próximo não postado vem aberto; peça com "Editar e baixar", "Ver o roteiro" ou "Copiar mensagem"; "Postei o Dia N" (`nna-feitos:<coleção>:<calendário>`). Outras abas têm "← Voltar ao calendário".
- **Contato pendente:** `whatsappVendas` e `contatoGestao` vazios até o número ser confirmado (o antigo `555599408766` tinha 8 dígitos depois do DDD). Mensagens começam com "Olá, equipe POSTAGI!". Rodapé mostra `SITE.empresa` só com campos preenchidos.
- **Testes de navegador:** `vitrine.mjs` (reescrito), `troca-foto.mjs` (inclui o teclado aberto: 390 × 460), `estudio.mjs`, `kit.mjs`, `compra.mjs`, `compra-ipg.mjs`. Playwright fora do projeto (link `node_modules` local, não versionado).

## Direção "papel + leque" (03/12/2026, branch `repaginacao`): vale por cima das seções de página inicial acima
- **Cabeçalho:** marca, "✦ Natal no Ar" e **Menu** (no celular abre uma lista: Campanhas, Todos os modelos, Demonstração, Quem está por trás, Gestão mensal, Área da cliente; no computador os links ficam à vista). `fecharMenu` em `render`.
- **Abertura (`.ab3`):** chamada exata → **leque** (`LEQUE` em `app.js`: 5 capas aprovadas de Presentes por orçamento, "É a cara dela." à frente; 3 à vista) → uma frase → **Ver campanhas para meu negócio ↓** (`#negocio`) → "Kits a partir de R$ 89,90 · pagamento único". `montarLeque`: entrada breve (as capas saem juntas e abrem), deslizar ou tocar numa capa de lado traz ela à frente, tocar na da frente abre o folheador. Movimento reduzido: sem entrada.
- **Escolha pelo seu negócio (`#negocio`, também `#campanhas`/`#colecoes`):** abas Tenho uma loja / Presto serviços e a galeria do público (`galeriaInicio`). Ao abrir o folheador na página inicial o endereço vira `#negocio` (o botão voltar retorna à galeria); a posição da faixa fica em `nna-faixa` (sessão), a coleção em `nna-colecao`, o público em `nna-publico`. Os planos da página inicial e o convite usam a última coleção aberta do público (`colecaoDoInicio`).
- **Folheador:** "O que vem no kit <coleção>" com as quantidades reais (5 a 11 carrosséis…), **Testar com minha foto**, **Comparar os 3 planos** (abre a campanha nos planos), "Ver o kit por dentro" e "Ver demonstração".
- **Convite "Como fica com a sua foto?"** (`#demonstracao-convite`): capa do vídeo + **Ver demonstração** → `#demonstracao/<coleção>[/<carrossel>]`.
- **Página da demonstração (`viewDemonstracao`):** volta para a campanha; **Testar com minha foto** já na abertura (abre no 1º produto/serviço); "Assistir" (vídeo `SITE.videoTutorial`, capa da gravação, toca ao toque, legendas pelo campo `legendas`); `SITE.demonstracao.chiliOriginal`/`chiliPost` mostram a foto da Chili ao lado do post (só com os dois preenchidos); "Ver o passo a passo" abre 3 passos com capturas reais do editor (`public/assets/demo/passo-*.jpg`, `PASSOS_DEMO`; para refazer: `#testar/presentes-por-orcamento`, foto `12-colar.jpg`, 390 px, 2×); atalho "Voltar à campanha e ver os planos".
- **Quem está por trás da POSTAGI (`#quem-somos`):** título exato, chamada + **Conheça a Eduarda** (abre o texto completo de `SITE.quemSomos.texto`, assinatura "Eduarda · Criadora da POSTAGI"). Só tipografia; `quemSomos.foto` põe o retrato ao lado. Rodapé e menu abrem a apresentação já aberta.
- **Ordem da página inicial:** abertura → Escolha pelo seu negócio → Como fica com a sua foto? → Quem está por trás → Escolha seu kit (planos) → Coleções → Gestão mensal.
- **Testes:** `tests/navegador/vitrine.mjs` (reescrito para este percurso). Capturas e gravação de 30 s: `docs/capturas/leque/`.

## Refinamento final (03/12/2026, branch `repaginacao`): vale por cima das seções acima
- **Galeria (`#negocio`):** uma orientação só, acima das capas: "Toque em uma campanha para ver os posts por dentro." Cada card = arte original (`data-largura="600"`) + nome. Saíram "Folhear 4 telas" e "Kit com 5 a 11 carrosséis" (o selo "Em preparação" só aparece se a coleção não estiver à venda).
- **Folheador:** "Carrossel N de 11 do kit" → **Testar com minha foto** e **Ver os 3 planos desta campanha** → "O preço é do kit inteiro" com os 3 planos e as quantidades de cada um (`planosCurtos`). Saíram "Ver o kit por dentro", "Ver demonstração" e a lista "5 a 11". Mudar de tela fecha o folheador aberto.
- **Demonstração (`viewDemonstracao`):** voltar → título → vídeo (play visível) → **Testar grátis com minha foto** (a menos de 40 px do vídeo) → fotos da Chili (se houver) → "Ver o passo a passo" recolhido (Escolha a foto → Personalize a arte → Baixe; Amostra no passo do download) → "Voltar à campanha e ver os planos". Saíram eyebrow, texto de apoio e atalhos antes do vídeo. **Vídeo da Chili:** `SITE.demonstracao.video` (`{src, poster, legendas, duracao, convite, descricao}`) substitui o `videoTutorial` na demonstração e no convite da página inicial (`videoDemo()`).
- **Editor (teste grátis):** com uma foto própria na arte, aparece **Ver planos desta campanha** ao lado de "Edições salvas" (preso no topo com a arte; some com o teclado aberto) e, junto do botão de download, o aviso da marca "Amostra". `op.planos` (só coleções à venda) e `op.item` ("produto"/"serviço": "Foto do serviço" nas coleções de serviço).
- **Planos da campanha:** "← Voltar ao meu teste: <carrossel>" quando a cliente testou aquela coleção na sessão (`nna-teste:<coleção>`); as edições ficam salvas no aparelho.
- **Galeria continua para o lado:** no celular, "Deslize para ver mais campanhas. Toque em uma capa para abrir." e uma faixa da próxima capa; um toque que arrastou (ou que para a faixa em movimento) não abre a campanha. No computador (`(hover:hover) and (pointer:fine)`), "Clique em uma campanha…" e setas ← → à direita, acima das capas (`[data-gl-setas]`), só quando há mais capas do que cabem; uma campanha por clique; ← desativada no começo, → no fim. Trocar de público volta à primeira capa.
- **Tabela dos planos (`tabelaPlanos`):** colunas `k1..k3`, duas divisórias verticais finas, títulos de categoria na largura da tabela com linha suave em cima e junto das suas quantidades (`gap:0`), nome do plano com altura de 2 linhas (preços e seleções alinhados), fundo suave da coluna escolhida (`.cmp-faixa`, absoluta na coluna `--c`, acompanha `aplicarPlano`). "Com Ano-Novo" só no Natal + Virada.
- **Testes:** `tests/navegador/percurso.mjs` (lojista e prestadora: galeria → folheador → foto → enquadramento → Ver planos → planos certos → voltar ao teste; e as 10 composições com 2+ fotos: cada botão troca a sua foto). Capturas: `docs/capturas/refino/` (a gravação `postagi-foto-e-planos.mp4` usa uma foto real de produto e não é versionada).

## Página inicial (03/12/2026): 3 planos desde a primeira tela, Natal + Virada em destaque
Ordem: abertura → "Como funciona" (vídeo + 3 passos) → **Escolha seu kit de Natal** (comparação dos 3 planos) → "Todas as campanhas" (galeria) → Coleções POSTAGI → gestão mensal.
- **Abertura (`#campanhas`), sem painel:** chamada; subtítulo "Escolha sua campanha para as redes sociais: só Natal ou Natal + Ano-Novo…"; **Tenho uma loja / Presto serviços**; **"3 planos, a partir de R$ 89,90 · pagamento único"** (`ofertaPlanos`, lido de `SITE.planos`); **Comparar os 3 planos ↗** (vai a `#kits`) e **Espiar o kit** (secundário). No celular, preço e botões vêm logo abaixo do público e as capas depois (tudo na primeira tela). À direita (no celular, abaixo), as 5 capas originais do kit numa faixa diagonal (`capasDaFaixa`, `JEITO`); a entrada desliza e repousa; folheia com dedo, mouse, roda, setas e teclado; tocar numa capa de trás traz ela para a frente.
- **Espiar o kit:** as capas se afastam e aparecem 3 amostras reais (`amostrasHTML`, de `public/amostra/<id>.js` → `trechos`): Stories, abertura e cena 1 do Reel, Dia 1 do calendário. A página rola até o começo da amostra. Aparece **Ver com o nome da minha marca** (o nome entra na capa e um traço coral circula a assinatura). "‹ Voltar às capas" fecha. `.ab{isolation:isolate}` mantém capas e amostra abaixo do cabeçalho.
- **Escolha seu kit de Natal (`#kits`):** os 3 planos da coleção do público escolhido (`planosHomeHTML`; tem o próprio seletor de público, que troca também a abertura). Cada cartão: nome · preço, "Pagamento único", `calendarioTexto` (novo campo em `SITE.planos`), carrosséis, roteiros e Stories. O plano de nível mais alto (Natal + Virada) fica em destaque, com uma capa de Natal (`abertura.carrossel`) e uma de Réveillon (1º carrossel de nível 3) da coleção, a frase "Seu conteúdo já está pronto até a virada." e **Quero Natal + Virada ↗**; no celular ele vem primeiro. Os botões (`data-plano-ir`) abrem `#campanha/<id>` nos planos com aquele plano já escolhido.
- **"Natal no Ar" sempre na mesma letra:** Fraunces itálico 700, vinho, ✦ verde (classe `.natal-nome`; também `.ab-col-nome`, `.rodape-natal`, o cartão de Coleções). A trilha "POSTAGI / ✦ Natal no Ar" das páginas da coleção agora é um elemento (`.trilha`, inserido em `render`).
- **Palavras proibidas pelo teste do modelo antigo** (`tests/logic.test.mjs`): "em breve", "pacote(s)" etc. valem até em nomes de classes CSS.
- **Como funciona (`#como-editar`):** o vídeo de 42 s (`assets/video/como-editar-postagi.mp4`/`.webm`, identidade POSTAGI, termina em **postagi.com.br**) fica parado na capa `como-editar-postagi.jpg` (quadro dos 15,5 s, troca de foto no editor). O botão "Ver como trocar minha foto · 42 s" toca do início, com som e controles. Fonte do vídeo: `public/video/tutorial3.html` + `tutorial3.js` (artes reais do motor); gravar com `PAGINA=video/tutorial3.html node tests/video/gravar.mjs <saída.mp4>`. Ao trocar o vídeo, mude o nome do arquivo (cache dos celulares).
- **Seu primeiro dia de campanha:** agora na página da campanha (`#dia1`, depois da prévia; `dia1HTML(campId)`, `desenharDia1`), com o botão que rola até os planos.
- **Galeria:** as 10 campanhas, as 2 à venda primeiro (selo "À venda · a partir de R$ 89,90" na legenda, vão para `#campanha/<id>`), capas originais (`capaCat`) a 70vw no celular, com a próxima aparecendo.
- **Movimento:** só na troca de capas e no traço do nome. Com movimento reduzido, nada anima (o traço aparece pronto).
- Código: `viewInicio`, `ofertaPlanos`, `planosHomeHTML`, `amostrasHTML`, `capasDaFaixa`, `montarAbertura`, `montarVideo`, `pecasCat`/`desenharPeca` em `public/js/app.js`; CSS nos blocos "abertura (03/12/2026)" e seguintes no fim de `public/index.html`. Teste: `tests/navegador/vitrine.mjs`.
- **Convite para comprar (teste grátis, `abrirConvite`):** sobe de baixo, uma vez por sessão em cada momento: depois da 1ª foto própria e depois de baixar/compartilhar as telas. Mostra os 3 planos com o **Natal Completo** como "Recomendado" (`PLANO_RECOMENDADO`), o botão de compra e "Continuar editando". O editor avisa pelo `aoMarco("foto"|"baixar")` de `montarEstudio`.
- **Galeria completa (`#galeria`):** cada capa tem "Editar grátis"; cada coleção à venda tem "Comprar · a partir de R$ 89,90" e "Ver a campanha".

## Primeira tela e troca de foto (02/12/2026, branch `primeira-tela-e-foto`)
- **Abertura:** subtítulo "Escolha um kit de Natal ou Natal + Ano-Novo para suas redes sociais. Coloque suas fotos e sua marca nas artes, baixe e publique." O público ("Toque para ver a prévia do seu kit" + **Tenho uma loja / Presto serviços**) é a primeira escolha; no celular, a prévia (capas, uma por vez, a próxima aparecendo) vem logo abaixo, com **Ver com o nome da minha marca** na linha do contador (`.ab-nome-link`, continua com o kit aberto). Depois, a oferta e **Comparar os 3 planos** (ainda na primeira tela em 390 × 844). Uma passada de dedo = uma capa (`arrasto`, meia tela no mínimo).
- **Natal + Virada:** o calendário "15 dias de Natal + 5 dias de Ano-Novo" em destaque (`.plh-dif`), fora da lista.
- **Vídeo (`SITE.videoTutorial`):** `convite`, `legendas` (.vtt, faixa pt-BR), `descricao`, `horizontal` (padrão vertical 9:16). Tocar no vídeo parado também abre. Novo vídeo: arquivos com nome novo em `public/assets/video/` e convite "Veja como eu preparo um post com uma foto da loja".
- **Editor, aba Textos:** cada foto aparece logo depois do nome e do preço do produto dela (`ondeFotos`: `nome1/preco1` → foto 1), com miniatura, **Trocar foto** (ou **Adicionar foto**) e **Ajustar enquadramento**. Escolher a foto aplica e leva à aba Fotos já naquela foto (`irParaFoto`), com uma prévia pequena da tela ao lado do zoom e da posição (`es-foto-previa`). Cancelar o seletor não muda nada. O convite do teste grátis espera ela sair da aba Fotos (`conviteFoto`). Teste: `tests/navegador/troca-foto.mjs`.

## Identidade POSTAGI (versão "creme + toque natalino", 01/12/2026)
- **Decisão do Arthur:** a versão com blocos ameixa, coral e estrelas douradas ficou com "pegada de Halloween" e foi descartada. Seguir a proporção do logo: **creme domina**, ameixa só em texto e linhas finas, coral em pouca área. Manter a fonte do logo (Jost) e o traço coral + seta ↗. Não usar blocos escuros, estrelas douradas, cantos retos nem botões ameixa.
- **Marca:** POSTAGI é a plataforma; Natal no Ar é a Coleção 01. Arquivos em `public/assets/marca/` (logo `postagi.png`, símbolo `postagi-a.png`, favicons), gerados dos originais IMG_6168/6169/6170.
- **Paleta:** creme `#FBF7EC` (`--fundo`), areia `#F4EDE0` (`--fundo-2`), ameixa `#32142F` (`--tinta`), coral `#FF593F` (`--coral`; texto grande `--coral-forte`, texto pequeno `--coral-texto` #CC3B22, que também é o `--cereja`). Natal: vinho `#8C1D2F` (`--natal`) e verde-pinheiro `#2E5E4E` (`--pinheiro`), só em detalhes.
- **Tipo e forma:** Jost em tudo; Fraunces só no nome "Natal no Ar" (`--natal-serif`). Cantos arredondados do site (botões em pílula, cartões 22px). Traço coral antes dos títulos (`.h2-sec`) e embaixo de "vem pronto." (se desenha no lugar do antigo laço; o SVG `.ab-volta` segue invisível e marca `data-volta`).
- **Botões:** coral com texto ameixa e seta ↗ nos grandes; hover ameixa. Seletor de público: realce coral claro. Abas, plano e produto escolhidos: ameixa.
- **Toque natalino:** raminho de pinheiro em traço verde com frutinhas vinho (`--ramo`, SVG no CSS) no painel areia das capas da abertura e no cartão da coleção; "✦ Natal no Ar" em vinho; selo "Dia 1" verde.
- **Página inicial:** abertura (texto + painel areia com as capas) → "Conteúdo pronto para postar" com 3 passos → divisor "✦ Natal no Ar · Coleção 01" → vídeo, dia 1, campanhas, galeria (fundo areia) → "Coleções POSTAGI" (`SITE.colecoes` em `config.js`; sem coleção "em-breve", aparece "Próxima temporada") → gestão mensal em cartão claro → rodapé creme.
- **Páginas da coleção** (`body[data-colecao="natal"]`): trilha "POSTAGI / ✦ Natal no Ar".
- CSS no bloco "POSTAGI: identidade da plataforma" no fim de `public/index.html`. Capturas: `docs/capturas/postagi-*.png`.

## Identidade "vitrine pop" (23/11/2026)
- **Paleta:** cereja `--cereja` (ação), rosa-claro `--fundo-2`/`--rosa`, branco e texto escuro `--tinta`. Gestão mensal em cereja escuro.
- **Tipografia:** Fraunces variável (eixos SOFT e WONK) em peso 800 nos títulos; "vem pronto." em itálico expressivo (SOFT 100, WONK 1), 1,42× maior, com traço de fita rosa embaixo. Plus Jakarta Sans no texto.
- **Abertura:** substituída pela página inicial de 24/11/2026 (ver acima).
- **Assinatura:** etiqueta cereja com recorte ondulado "pronto pra postar" (`.selo-pronto`). Estrelas desenhadas (giram ao toque) e traços de fita entre seções (se desenham ao entrar na tela).
- **Vitrine de campanhas:** capa real de cada campanha: o 1º carrossel do catálogo, desenhado pelo motor do editor.
- **Campanha:** 3 miniaturas de produto comandam a prévia (abas Carrossel / Stories / Reel). Tocar troca a tela do carrossel (imagem, nome e preço juntos); deslizar acompanha o dedo; Stories usam a mesma foto na enquete.
- **Planos:** cada nível mostra as capas reais do catálogo que acrescenta (tocar abre no editor): Pronto = 5 capas; Completo = "Tudo do Pronto +" 3 temas novos; Virada = "Tudo do Completo +" 3 de Réveillon.
- **Movimento reduzido:** nada anima; o leque já aparece pronto.
- Verificação no navegador: `tests/navegador/vitrine.mjs`. Capturas: `docs/capturas/`.

## Catálogo de carrosséis editáveis (24/11/2026)
- **Galeria:** https://natal-no-ar.vercel.app/#galeria (uma campanha: `#galeria/<campanha>`). Tocar numa capa abre aquela composição no editor: `#editar/<campanha>/<carrossel>` (teste grátis).
- **Quantidades:** 10 campanhas × 11 carrosséis = 110 carrosséis, 440 telas, 110 legendas. Por campanha: nível 1 = 5 (Natal Pronto), nível 2 = +3 (Natal Completo), nível 3 = +3 de Réveillon (Natal + Virada).
- **Código:**
  - `public/js/estudio.js`: motor de camadas (fundo e textura → fotos e elementos → ícones → textos → marca/logo → AMOSTRA). 30 composições (`LAYOUTS`: 14 capas `capa-*`, 16 telas internas `int-*`), cada uma declara seus campos e quantas fotos usa. 6 pares de fontes testados (`PARES`), 9 ícones natalinos + "sem ícone" (`ICONES`). Texto diminui para caber e, em último caso, termina em "…". Contraste automático (texto sobre fundo, papel e destaque). Logo em fundo escuro ganha plaquinha clara.
  - `public/catalogo/colecoes.js`: identidade de cada coleção (fundo, texto, destaque, papel, par de fontes, ícone, moldura da foto, textura, variação de Réveillon, cores sugeridas).
  - `public/catalogo/<campanha>.js`: os 11 carrosséis (telas, fotos de exemplo, legenda). Legendas usam `{marca}` e `{2.preco1}` (campo da tela 2), que seguem a edição da cliente. `public/catalogo/index.js`: `CATALOGO`, `carrosseisDoNivel`, `legendaPreenchida`.
  - `public/js/estudio-editor.js`: editor (abas Textos, Fotos, Estilo, Marca). Estilo: "Aplicar a este carrossel", "Aplicar à coleção inteira" (muda só cores, fontes e ícone; mantém fotos, textos, preços e composições; Réveillon mantém o próprio fundo se o fundo não foi trocado), "Desfazer", "Restaurar estilo original". Salva no aparelho: textos e estilo no `localStorage` (`nna-estudio:<modo>:<campanha>`), fotos e logo no IndexedDB (`nna-estudio`). Modo `teste` (AMOSTRA só na tela com foto própria) e `kit` (área paga, limpo). PNGs `01-<carrossel>-capa.png` a `04-…`, zip e compartilhar.
  - Elementos fotográficos separados: `public/assets/elementos/` (ex.: `caixa-presente.jpg`, recortada da referência, sem texto). Fotos de exemplo: `public/assets/exemplo/01` a `29` (ilustrações provisórias).
- **Presentes por orçamento** (marca de exemplo "Nome da loja aqui"; capas revistas em 24/11/2026): 1 "5 presentes até R$ 100" (`capa-embrulho`: foto da embalagem ocupando a capa inteira, `assets/elementos/embrulho-capa.jpg`, título e valor na área clara, "Seleção de Natal" sem sublinhado); 2 "É a cara dela." (aprovada, não mexer); 3 "A escolha da loja" (`capa-assinatura`: "Se eu fosse presentear…" assinado pela loja; telas internas seguem com o relógio); 4 "Duplas que funcionam" (`capa-par`: duas fotos lado a lado, cada uma trocada e enquadrada sozinha, "+" no meio); 5 "Ainda dá tempo?" (aprovada, não mexer); 6 "Achados para o amigo secreto" (`capa-bilhete`: bilhete marfim inclinado sobre o vinho, "Tirei teu nome. E agora?", "Amigo secreto" pequeno no topo).
- **Texto sobre foto inteira:** `veu()` mede a foto em células 6 × 4 na faixa do texto; se alguma célula não dá contraste 4,5 com o texto, põe um véu forte na cor do fundo (foto escura ou produto subindo até o título). O degradê dos elementos (`fade`) é elíptico e chega a zero nas bordas (sem aresta de retângulo).
- **Prévia da página da campanha:** carrossel `previa` do catálogo (telas 2 a 4 = os 3 produtos da demonstração em `public/amostra/`).
- **Área da cliente:** o editor mostra os carrosséis do nível do plano; ao lado, o Reel e os Stories do tema na mesma posição em `private/campanhas/<id>.js` (temas → nível 1, extras → nível 2, reveillon → nível 3).
- **À venda (02/12/2026): as 10 coleções**, cada uma com 11 carrosséis, 11 roteiros, 8 sequências de Stories, 3 mensagens, calendários e tutorial. A página inicial abre com o `destaque` de cada público em `config.js` (Presentes por orçamento e Seu toque nas festas); a galeria marca todas como "À venda".
- **Testes no navegador:** `tests/navegador/estudio.mjs` (cliente: R$ 100 → R$ 150, logo, JPEG com fundo, título longo, cor na coleção inteira, desfazer/restaurar, reabrir, zip igual à prévia, área paga) e `tests/navegador/vitrine.mjs`. Precisam de Playwright fora do projeto e do servidor local com `ACESSO_SECRET` de 32+ caracteres.

## Kit pago: Reels, Stories e calendários (24/11/2026)
- **Os 8 kits novos (02/12/2026)** usam peças comuns: `private/campanhas/_comum.js` (adesivos `enquete`/`link`/`caixinha`, `N`, `LINK_WA`, `montarCalendario` que monta 10, 15, 5 e 3 dias a partir da ordem dos carrosséis, e `TUTORIAL_LOJA`/`TUTORIAL_SERVICO`) e `_formato.js` (`rl` para roteiros, `sq` para sequências de Stories, com `prep` = o que separar). Os 2 primeiros continuam escritos à mão.
- **Demonstração pública de cada coleção:** `public/amostra/<id>.js`. Os `trechos` são cópias exatas do kit (o teste confere); a instrução do "Primeiro dia" é o `preparar` do dia 1. Os testes (`tests/logic.test.mjs` e `tests/navegador/kit.mjs`) percorrem todas as coleções de `private/campanhas/index.js`.
- **Coleção nova à venda:** kit em `private/campanhas/<id>.js` + registro em `private/campanhas/index.js`, demonstração em `public/amostra/<id>.js` + `public/amostra/index.js`, e `status: "disponivel"` no tema. O servidor só vende o que está nas duas pontas.
- **Onde está:** `private/campanhas/<id>.js`, um arquivo por coleção à venda. Cada peça aponta para o carrossel do catálogo pelo campo `carrossel` e tem `nivel` (1 = Natal Pronto, 2 = entra no Completo, 3 = Réveillon).
  - `reels` (11): `abertura {filmar, fala}`, `cenas [{filmar, texto}]`, `final {filmar, texto}`, `semAparecer`, `preparar` (o que GRAVAR) e `legenda` (o que COPIAR). Poucos marcadores entre colchetes.
  - `stories` (8 = 5 de Natal + 3 de Réveillon): 3 telas editáveis com composições `st-*` do motor (1080 × 1920). Cada tela tem `nota.foto` (onde entra a foto) e, se houver, `nota.adesivo` (Enquete com pergunta e 2 respostas, Link ou Caixa de perguntas). O adesivo é colocado no Instagram, no espaço livre com a seta.
  - `calendario`: `dez` (10 dias, Natal Pronto), `quinze` (15 dias, Completo e Virada), `reveillon` (5 dias, Virada), `expressa` (3 dias, todos). Cada item é `{ f: carrossel|reel|stories|whatsapp, ref, preparar }`; o título vem da própria peça, então nunca diverge.
  - `whatsapp` (3, com `id`) e `tutorial`.
- **Por plano:** `conteudoDoPlano` (`public/js/logic.js`) filtra por nível: 5/8/11 Reels, 5/5/8 Stories, calendários acima. `conferirCalendario` garante que cada calendário só cita material do plano (teste).
- **Área da cliente:** abas `#area/calendario` (padrão), `#area/carrosseis/<id>`, `#area/reels/<id>`, `#area/stories/<id>` e `#area/mensagens/<id>` (mensagens e tutorial). Cada item do calendário tem "Abrir" com o atalho. O editor de Stories é o mesmo do carrossel (`montarEstudio` com `tipo: "stories"`, `pecas`, `lateral`): mesma marca, logo e estilo da coleção; exporta 3 PNGs `01-<id>-story-1.png`…
- **Vitrine:** "Tirado do kit" em "Ver o que vem no kit" mostra o começo de um roteiro, uma tela de Stories desenhada pelo motor e os 3 primeiros dias do calendário. Os trechos ficam em `public/amostra/<id>.js` (`trechos`) e um teste confere que são iguais ao kit.
- **Testes no navegador:** `tests/navegador/kit.mjs` (as duas coleções nos três planos: quantidades, todos os atalhos do calendário, Reel gravar × copiar, Stories 1080 × 1920 iguais à prévia, cópia de textos, 390 px).

## Planos de compra única (22/11/2026)
A cliente escolhe o perfil (**Sou lojista** / **Sou prestadora de serviço**), vê a campanha do perfil e compara três planos. Os preços são FINAIS por plano (definidos em `public/config.js`, `SITE.planos`):

| Plano | Preço | Carrosséis | Roteiros | Stories | Calendário | |
|---|---:|---:|---:|---:|---|---:|
| Natal Pronto | R$ 89,90 | 5 | 5 | 5 (15 telas) | 10 dias (+ expressa de 3) | — |
| Natal Completo | R$ 139,90 | 8 | 8 | 5 (15 telas) | 15 dias | — |
| Natal + Virada | R$ 189,90 | 11 | 11 | 8 (24 telas) | 15 dias + 5 de Réveillon | — |

Os cartões mostram capas reais dos templates, as quantidades em destaque (`qtd`), os itens e a frase de venda (`destaque`, "Por R$ 50 a mais…"); "Todos os planos incluem legendas, 3 mensagens de WhatsApp, calendário e tutorial." aparece uma vez abaixo (`incluemTodos`). Não usar contagens como "45 peças prontas".

- Campanha de cada perfil: lojistas → **Presentes por orçamento**; prestadoras → **Seu toque nas festas** (exemplo de maquiadora). Conteúdo pago em `private/campanhas/<id>.js`; cada um tem `temas` (5), `extras` (3, Natal Completo) e `reveillon` (3 temas + calendário de 5 dias, Natal + Virada).
- Temas extras: lojistas = Achados para o amigo secreto, Uma peça três jeitos de usar, Escolhas da equipe. Prestadoras = Uma dúvida que sempre me fazem, Como escolho cada detalhe, A história por trás de um trabalho. Réveillon: lojistas = Cores da virada, Looks para a virada, Últimos dias do ano; prestadoras = Produção para a virada, Ritual de fim de ano, Obrigada por este ano.
- Vitrine: "A partir de R$ 89,90". Na página da campanha, os 3 cartões mostram preço, totais e o que cada plano acrescenta; o botão e a revisão do pedido trazem o nome e o preço exatos ("Comprar Natal Completo · R$ 139,90"). A mensagem do WhatsApp leva campanha, plano e preço.
- Área da cliente: o link de acesso guarda o plano; `api/campanha` entrega só o que o plano libera (`conteudoDoPlano` em `public/js/logic.js`). Para liberar: `"plano": "natal-pronto" | "natal-completo" | "natal-virada"` no `curl` de `/api/liberar` (obrigatório).
- Checkout por plano: `linksPagamento: { "natal-completo": "https://..." }` no tema; vazio = WhatsApp.
- Demonstrações públicas por campanha em `public/amostra/` (fotos 01–04 lojistas, 05–08 prestadoras em `public/assets/exemplo/`).

## Regras do redesenho (21/11/2026)
- Página inicial: chamada em duas linhas ("Fim de ano corrido?" / "Seu conteúdo *vem pronto.*", só "vem pronto." em itálico), fundo claro, texto preto, botões principais em vermelho-cereja (`--cereja`). Ao lado (no celular, abaixo) da chamada, uma animação que acontece uma vez: a foto entra na capa do post, o preço aparece e três cartões abrem em leque. "Escolher minha campanha" funciona desde o início. Fotos e preços da animação vêm de `public/amostra/presentes-por-orcamento.js`.
- Página da campanha: o carrossel preenchido ocupa a maior parte da primeira tela, desliza com o dedo e mostra parte do próximo cartão. Ação principal: **Comprar campanha · R$ 89,90** (botão cheio). Secundária: **Testar com a minha foto**.
- Compra (`modoCompra` em `config.js`): `"revisao"` nos testes (abre a revisão do pedido, sem cobrar nem simular aprovação; de lá segue para o checkout) e `"checkout"` no lançamento (vai direto ao checkout: `linkPagamento` do tema ou WhatsApp de vendas). Não existe mais "Compras abrem em breve".
- Marca-d'água: demonstrações com fotos de exemplo são **limpas**. "AMOSTRA" só aparece quando a visitante usa uma foto própria no teste grátis (prévia e PNG); voltar à foto de exemplo tira a marca. No kit comprado tudo sai limpo.
- Textos longos ficam em "Ver o que vem no kit": botão de destaque (borda cereja, miniaturas das fotos, "45 peças prontas") que abre uma vitrine com um cartão ilustrado por material (5 carrosséis, 5 Reels, 5 Stories, 3 mensagens, calendário de 10 dias, tutorial), o total "45 peças por R$ 89,90" e o botão de compra. A conta: 20 telas de carrossel + 5 roteiros + 15 telas de Stories + 3 mensagens + calendário + tutorial = 45. Transições curtas; com movimento reduzido, nada anima.
- Testes: `npm test` (lógica, conteúdo, token, API e vazamento de conteúdo pago). Servidor local que imita a Vercel: `ACESSO_SECRET=... ADMIN_TOKEN=... node tests/servidor.mjs`.

## Área da cliente: configurar e liberar acesso
1. Criar os segredos na Vercel (uma vez, para produção e prévia):
   ```bash
   openssl rand -hex 32 | vercel env add ACESSO_SECRET production
   openssl rand -hex 32 | vercel env add ACESSO_SECRET preview
   openssl rand -hex 24 > .env.admin.local   # guarde: é o seu ADMIN_TOKEN (arquivo ignorado pelo git)
   vercel env add ADMIN_TOKEN production < .env.admin.local
   vercel env add ADMIN_TOKEN preview < .env.admin.local
   ```
   Depois, publique de novo (push na `main`) para as funções lerem os segredos.
2. Gerar um link de acesso (ex.: para revisar a área ou para uma venda manual):
   ```bash
   curl -s -X POST https://natal-no-ar.vercel.app/api/liberar \
     -H "x-admin-token: $(cat .env.admin.local)" -H "content-type: application/json" \
     -d '{"campanha":"presentes-por-orcamento","plano":"natal-completo","dias":365,"referencia":"pedido-001"}'
   ```
   A resposta traz `link`: envie para a cliente. Trocar o `ACESSO_SECRET` invalida todos os links já enviados.
3. **Venda pelo WhatsApp (fluxo atual, decidido em 20/11/2026):** o botão "Comprar por R$ 89,90 no WhatsApp" abre o `whatsappVendas` de `config.js` com a mensagem pronta (`mensagemCompra`). O Arthur combina e confirma o pagamento na conversa, gera o link com o comando do passo 2 (use o número do pedido ou o nome da cliente em `referencia`) e envia o link pelo WhatsApp. `api/pagamento.js` (webhook automático) não é usado.

---

# Prompts para usar no Claude Code

Cole um de cada vez, na ordem, e só passe para o próximo depois de revisar o resultado.

### Prompt 1: diagnóstico e plano
```
Leia o CLAUDE.md inteiro e o código atual do repositório. Não altere nada ainda.
Me diga: qual é a stack atual, o que dá para aproveitar e o que precisa sair (modelo antigo de pacotes, R$ 690, pedido pelo WhatsApp).
Depois proponha: estrutura de pastas e rotas, onde fica o arquivo de configuração, onde fica o conteúdo das campanhas, como vai funcionar a exportação dos PNGs e do zip, e as bibliotecas que pretende usar.
Se o projeto ainda for um index.html estático, recomende se vale migrar para Next.js + TypeScript para o editor.
Termine com o plano dividido nas etapas da seção "Andamento" e espere minha aprovação.
```

### Prompt 2: estrutura, configuração e página inicial
```
Plano aprovado. Crie a branch campanhas-prontas.
Faça a Etapa 2 do CLAUDE.md: arquivo de configuração (seção 8), nova direção visual (seção 9), menu com Campanhas prontas e Gestão mensal, e a primeira tela com o texto exato da seção 2 (só "vem pronto." em itálico, com a quebra de linha).
Logo abaixo da chamada, deixe o espaço da amostra antes e depois (pode usar conteúdo provisório por enquanto).
Remova o modelo antigo. Confira em 390 px de largura e me mostre o resultado.
```

### Prompt 3: Campanhas prontas
```
Faça a Etapa 3: seção Campanhas prontas com o preço de R$ 89,90, o que vem em cada campanha (seção 3, deixando claro como são os roteiros de Reels e a alternativa para quem não quer aparecer) e a escolha entre "Tenho uma loja" e "Presto um serviço".
Mostre os temas de cada público. Nos de serviço, diga para qual profissional cada tema faz sentido.
Presentes por orçamento como disponível; os outros 9 com o selo Em preparação, vindos da configuração.
A vitrine precisa responder rápido: serve para o meu negócio, o que vem dentro, eu consigo usar.
```

### Prompt 4: conteúdo de Presentes por orçamento
```
Faça a Etapa 4: escreva o conteúdo completo de Presentes por orçamento no arquivo de conteúdo da campanha, seguindo a seção 4.
Para os 5 temas: 4 telas de carrossel + legenda, roteiro de Reel (abertura, cenas, texto na tela, legenda, chamada final e alternativa sem aparecer) e 3 telas de Stories, todos usando os mesmos produtos.
Inclua as 3 mensagens de WhatsApp, o calendário de 10 dias citando cada peça pelo nome, a versão expressa de 3 dias e o tutorial curto.
Crie uma página da campanha onde dá para navegar por tudo isso. Me mostre os textos para eu revisar antes de seguir.
```

### Prompt 5: editor e exportação
```
Faça a Etapa 5: o editor "Experimentar uma publicação" da seção 5.
Precisa funcionar no celular: trocar a foto de cada tela por uma do aparelho, editar marca, texto e preço, ver as 4 telas grandes, legenda ao lado com Copiar legenda, baixar os 4 PNGs em ordem (1080x1350) e, se viável, as 4 juntas em zip. No iPhone, ofereça compartilhar as imagens pelo menu do sistema.
Fotos só no navegador. Respeite a orientação da foto e garanta contraste do texto sobre qualquer foto.
Use esse editor também para a amostra antes e depois da primeira tela.
Teste com uma foto vertical e uma horizontal e me diga o que testou.
```

### Prompt 6: Gestão mensal, compra e anúncio
```
Faça a Etapa 6:
- Seção Gestão mensal de conteúdo (seção 6), com o botão apontando para contatoGestao da configuração. Se estiver vazio, mostre um aviso claro em vez de link quebrado.
- Convite discreto para a gestão mensal depois da demonstração, sem atrapalhar quem quer seguir para a campanha.
- Botões de compra por campanha seguindo a seção 7: "compras abrem em breve" quando comprasAbertas for false e checkout pelo linkPagamento quando configurado.
- O roteiro de anúncio em docs/roteiro-anuncio.md (seção 10).
```

### Prompt 7: testes, prévia e entrega
```
Faça a Etapa 7: rode todos os testes da seção 11 e corrija o que falhar. Procure no código por "690" e restos do modelo antigo.
Faça commit, envie a branch e publique um deploy de prévia na Vercel (não em produção).
Atualize a seção Andamento do CLAUDE.md.
Me entregue: o link da prévia, o passo a passo para testar a campanha completa e a lista curta do que ainda depende de mim para abrir as vendas.
```

### Prompt 8: publicar em produção (só quando aprovar a prévia)
```
Aprovei a prévia. Faça o merge da branch campanhas-prontas na main e publique em produção na Vercel. Confira se https://natal-no-ar.vercel.app/ abriu a versão nova e me confirme.
```
