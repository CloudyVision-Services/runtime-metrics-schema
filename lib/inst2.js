const out={};
try {
  const m=await import(fluye.apiPath+'/_lib/dbFluye.js'); const db=m.default;
  async function q(sql){ try{ const r=await db.query(sql); return r.rows; }catch(e){ return [{ERR:String(e)}]; } }
  out.masters = await q("select name, master_id, config::text cfg from fluye_master.instances where name in ('MASTER','DEMO','SERVICEHUB','LABS','ORCOVI','MUROS','TEST','VACIA','VACIA_PG','VACIA2') order by name");
  out.allcfg = await q("select name, master_id, left(config::text,400) cfg from fluye_master.instances where config is not null order by name");
} catch(e){ out.fatal=String(e); }
return {responseStatus:200,responseText:JSON.stringify(out),responseHeaders:{'Content-Type':'application/json'}};
