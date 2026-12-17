let env = {};
try { const p = await import('node:process'); env = ((p && (p.default || p)).env) || {}; } catch (e) { env._e = String(e); }
let out = {};
try {
  let pgm = await import('pg'); let pg = pgm.default || pgm;
  async function probe(name, url) {
    if (!url) return { name, error: 'no url' };
    let c = new pg.Client({ connectionString: url, ssl: { rejectUnauthorized: false }, connectionTimeoutMillis: 15000 });
    try {
      await c.connect();
      let m = await c.query("select current_database() as db, current_user as usr, version() as v");
      let t = await c.query("select table_schema, table_name from information_schema.tables where table_schema not in ('pg_catalog','information_schema') order by 1,2 limit 120");
      return { name, meta: m.rows, table_count: t.rows.length, tables: t.rows };
    } catch (e) { return { name, error: String(e) }; } finally { try { await c.end(); } catch {} }
  }
  out.main = await probe('DATABASE_URL', env.DATABASE_URL);
  out.billing = await probe('BILLING_DATABASE_URL', env.BILLING_DATABASE_URL);
} catch (e) { out.top = String(e); }
return { responseStatus: 200, responseText: JSON.stringify(out), responseHeaders: { 'Content-Type': 'application/json' } };
