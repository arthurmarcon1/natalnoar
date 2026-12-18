/* Durable Object "Contador": guarda os números do site (api/_contador.js) numa tabela SQLite.
   Um objeto só para o site inteiro (idFromName("postagi")): as somas nunca se perdem entre pedidos simultâneos.
   Plano gratuito da Cloudflare: Durable Objects com SQLite (migração new_sqlite_classes no wrangler.jsonc). */
export class Contador {
  constructor(state) {
    this.sql = state.storage.sql;
    this.sql.exec("CREATE TABLE IF NOT EXISTS contagem (dia TEXT NOT NULL, evento TEXT NOT NULL, n INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (dia, evento))");
    this.sql.exec("CREATE TABLE IF NOT EXISTS unicos (chave TEXT PRIMARY KEY)");
    // contagem antiga, guardada quando alguém zera os números no /numeros (nada é apagado)
    this.sql.exec("CREATE TABLE IF NOT EXISTS contagem_antes (quando TEXT NOT NULL, dia TEXT NOT NULL, evento TEXT NOT NULL, n INTEGER NOT NULL)");
    // pedidos: sem e-mail nem nome; só o que serve para a nota fiscal (CNPJ, se informado) e para saber de qual anúncio veio a venda
    // contatos de quem pediu o cupom no teste grátis (aceitaram receber mensagens da POSTAGI)
    this.sql.exec("CREATE TABLE IF NOT EXISTS leads (whatsapp TEXT PRIMARY KEY, criado TEXT NOT NULL, loja TEXT, campanha TEXT, utm_source TEXT, utm_campaign TEXT, utm_content TEXT)");
    this.sql.exec("CREATE TABLE IF NOT EXISTS pedidos (ordem TEXT PRIMARY KEY, criado TEXT NOT NULL, campanha TEXT, plano TEXT, valor INTEGER, cnpj TEXT, utm_source TEXT, utm_campaign TEXT, utm_content TEXT, pago TEXT)");
  }
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === "/somar" && request.method === "POST") {
      const { evento, dia, unico } = await request.json();
      if (unico) {
        if (this.sql.exec("SELECT 1 FROM unicos WHERE chave = ?", unico).toArray().length) return Response.json({ ok: false });
        this.sql.exec("INSERT INTO unicos (chave) VALUES (?)", unico);
      }
      this.sql.exec("INSERT INTO contagem (dia, evento, n) VALUES (?, ?, 1) ON CONFLICT (dia, evento) DO UPDATE SET n = n + 1", dia, evento);
      return Response.json({ ok: true });
    }
    // zerar: arquiva e recomeça do zero. "unicos" fica: um aviso repetido de uma venda antiga não conta de novo
    if (url.pathname === "/zerar" && request.method === "POST") {
      const { quando } = await request.json();
      this.sql.exec("INSERT INTO contagem_antes (quando, dia, evento, n) SELECT ?, dia, evento, n FROM contagem", quando);
      this.sql.exec("DELETE FROM contagem");
      return Response.json({ ok: true });
    }
    if (url.pathname === "/zerado") return Response.json(this.sql.exec("SELECT MAX(quando) AS quando FROM contagem_antes").toArray()[0] || {});
    if (url.pathname === "/pedido" && request.method === "POST") {
      const p = await request.json();
      this.sql.exec("INSERT INTO pedidos (ordem, criado, campanha, plano, valor, cnpj, utm_source, utm_campaign, utm_content) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?) ON CONFLICT (ordem) DO NOTHING",
        p.ordem, p.criado, p.campanha, p.plano, p.valor, p.cnpj || "", p.utm_source || "", p.utm_campaign || "", p.utm_content || "");
      return Response.json({ ok: true });
    }
    if (url.pathname === "/pago" && request.method === "POST") {
      const { ordem, quando } = await request.json();
      this.sql.exec("UPDATE pedidos SET pago = ? WHERE ordem = ? AND pago IS NULL", quando, ordem);
      return Response.json({ ok: true });
    }
    if (url.pathname === "/lead" && request.method === "POST") {
      const l = await request.json();
      this.sql.exec("INSERT INTO leads (whatsapp, criado, loja, campanha, utm_source, utm_campaign, utm_content) VALUES (?, ?, ?, ?, ?, ?, ?) ON CONFLICT (whatsapp) DO UPDATE SET criado = excluded.criado, loja = excluded.loja, campanha = excluded.campanha",
        l.whatsapp, l.criado, l.loja || "", l.campanha || "", l.utm_source || "", l.utm_campaign || "", l.utm_content || "");
      return Response.json({ ok: true });
    }
    if (url.pathname === "/leads") return Response.json(this.sql.exec("SELECT * FROM leads WHERE criado >= ? ORDER BY criado DESC LIMIT 500", url.searchParams.get("desde") || "").toArray());
    if (url.pathname === "/pedidos") return Response.json(this.sql.exec("SELECT * FROM pedidos WHERE criado >= ? ORDER BY criado DESC LIMIT 500", url.searchParams.get("desde") || "").toArray());
    if (url.pathname === "/ler") return Response.json(this.sql.exec("SELECT dia, evento, n FROM contagem WHERE dia >= ? ORDER BY dia, evento", url.searchParams.get("desde") || "").toArray());
    return new Response("não encontrado", { status: 404 });
  }
}

/* o Durable Object visto como o contador de api/_contador.js */
export function contadorDO(ns) {
  const obj = () => ns.get(ns.idFromName("postagi"));
  return {
    async somar(evento, dia, unico) {
      const r = await obj().fetch("https://contador/somar", { method: "POST", body: JSON.stringify({ evento, dia, unico }) });
      return (await r.json()).ok === true;
    },
    async ler(desde) { return (await obj().fetch(`https://contador/ler?desde=${encodeURIComponent(desde)}`)).json(); },
    async zerar(quando) { if (!(await obj().fetch("https://contador/zerar", { method: "POST", body: JSON.stringify({ quando }) })).ok) throw new Error("não zerou"); },
    async zerado() { return (await (await obj().fetch("https://contador/zerado")).json()).quando || ""; },
    async pedido(p) { await obj().fetch("https://contador/pedido", { method: "POST", body: JSON.stringify(p) }); },
    async pago(ordem, quando) { await obj().fetch("https://contador/pago", { method: "POST", body: JSON.stringify({ ordem, quando }) }); },
    async pedidos(desde) { return (await obj().fetch(`https://contador/pedidos?desde=${encodeURIComponent(desde)}`)).json(); },
    async lead(l) { await obj().fetch("https://contador/lead", { method: "POST", body: JSON.stringify(l) }); },
    async leads(desde) { return (await obj().fetch(`https://contador/leads?desde=${encodeURIComponent(desde)}`)).json(); },
  };
}
