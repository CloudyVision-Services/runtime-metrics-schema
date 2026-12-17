const out={};
try {
  const m=await import(fluye.apiPath+'/_lib/dbFluye.js');
  const db=m.default;
  async function q(sql,params){ try{ const r=await db.query(sql,params); return r.rows; }catch(e){ return {ERR:String(e)}; } }
  out.schemas = await q("select table_schema, count(*)::int as tabs from information_schema.tables where table_schema not in ('pg_catalog','information_schema') group by 1 order by 1");
  out.settings_tables = await q("select table_schema, table_name from information_schema.tables where table_name ilike '%setting%' order by 1,2");
  out.instances_cols = await q("select column_name,data_type from information_schema.columns where table_name='instances' order by ordinal_position");
  out.instances = await q("select instance_guid,name,master_id,ins_id,jsonb_pretty(to_jsonb(instances)-'config') as meta from fluye_master.instances order by name limit 80");
  out.master_cfg_sample = await q("select instance_guid,name,left(config::text,1500) as config from fluye_master.instances order by name limit 5");
} catch(e){ out.fatal=String(e); }
return {responseStatus:200,responseText:JSON.stringify(out),responseHeaders:{'Content-Type':'application/json'}};
