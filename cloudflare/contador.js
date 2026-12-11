/* Durable Object "Contador": guarda os números do site (api/_contador.js) numa tabela SQLite.
   Um objeto só para o site inteiro (idFromName("postagi")): as somas nunca se perdem entre pedidos simultâneos.
   Plano gratuito da Cloudflare: Durable Objects com SQLite (migração new_sqlite_classes no wrangler.jsonc). */
export class Contador {
  constructor(state) {
    this.sql = state.storage.sql;
    this.sql.exec("CREATE TABLE IF NOT EXISTS contagem (dia TEXT NOT NULL, evento TEXT NOT NULL, n INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (dia, evento))");
    this.sql.exec("CREATE TABLE IF NOT EXISTS unicos (chave TEXT PRIMARY KEY)");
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
  };
}
