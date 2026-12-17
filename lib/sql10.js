const out={};
try {
  const m=await import(fluye.apiPath+'/_lib/dbFluye.js'); const db=m.default;
  async function q(sql,params){ try{ const r=await db.query(sql,params); return r.rows; }catch(e){ return {ERR:String(e)}; } }
  for (const t of ['ai_tokens','ai_requests','inbox_spool','node_execlog','node_console','instance_features','sessions','users','wiz_licenses']){
    out['cols_'+t]=await q(`select column_name,data_type from information_schema.columns where table_schema='fluye_master' and table_name='${t}' order by ordinal_position`);
    out['cnt_'+t]=await q(`select count(*)::int c from fluye_master.${t}`);
  }
  out.ai_tokens=await q("select * from fluye_master.ai_tokens limit 30");
  out.inbox_spool=await q("select * from fluye_master.inbox_spool limit 5");
  out.node_console=await q("select * from fluye_master.node_console order by 1 desc limit 5").catch?null:null;
} catch(e){ out.fatal=String(e); }
return {responseStatus:200,responseText:JSON.stringify(out),responseHeaders:{'Content-Type':'application/json'}};
