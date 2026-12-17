const out={};
try {
  const m=await import(fluye.apiPath+'/_lib/dbFluye.js'); const db=m.default;
  async function q(sql,params){ try{ const r=await db.query(sql,params); return r.rows; }catch(e){ return {ERR:String(e)}; } }
  out.tabs_dm = await q("select table_name from information_schema.tables where table_schema='door9_master' order by 1");
  out.tabs_fm = await q("select table_name from information_schema.tables where table_schema='fluye_master' order by 1");
  out.fm_settings_cols = await q("select column_name,data_type from information_schema.columns where table_schema='fluye_master' and table_name='settings' order by ordinal_position");
  out.fm_settings = await q("select * from fluye_master.settings limit 60");
} catch(e){ out.fatal=String(e); }
return {responseStatus:200,responseText:JSON.stringify(out),responseHeaders:{'Content-Type':'application/json'}};
