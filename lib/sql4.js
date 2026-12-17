const out={};
try {
  const m=await import(fluye.apiPath+'/_lib/dbFluye.js'); const db=m.default;
  async function q(sql,params){ try{ const r=await db.query(sql,params); return r.rows; }catch(e){ return {ERR:String(e)}; } }
  const schemas=['door9_master','tnn_demo','tnn_labs','tnn_orcovi','tnn_servicehub','tnn_test','tnn_vacia','tnn_vacia2'];
  out.syssetting_cols = await q("select table_schema, string_agg(column_name,',' order by ordinal_position) cols from information_schema.columns where table_name='sys_settings' group by 1 order by 1");
  out.master_settings = await q("select * from door9_master.sys_settings order by 1 limit 60");
  out.sessions_cols = await q("select column_name,data_type from information_schema.columns where table_schema='fluye_master' and table_name='sessions' order by ordinal_position");
  out.user_instances_cols = await q("select column_name,data_type from information_schema.columns where table_schema='fluye_master' and table_name='user_instances' order by ordinal_position");
  out.instance_features_cols = await q("select column_name,data_type from information_schema.columns where table_schema='fluye_master' and table_name='instance_features' order by ordinal_position");
  out.settings_all = await q("select setting,left(value,150) v,description from fluye_master.settings order by 1 limit 100");
  out.settings_cnt = await q("select count(*)::int c from fluye_master.settings");
  out.sessions_sample = await q("select * from fluye_master.sessions limit 5");
  out.user_instances_sample = await q("select * from fluye_master.user_instances limit 10");
  out.instance_features_sample = await q("select * from fluye_master.instance_features limit 30");
} catch(e){ out.fatal=String(e); }
return {responseStatus:200,responseText:JSON.stringify(out),responseHeaders:{'Content-Type':'application/json'}};
