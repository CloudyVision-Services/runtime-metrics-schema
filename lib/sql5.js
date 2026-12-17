const out={};
try {
  const m=await import(fluye.apiPath+'/_lib/dbFluye.js'); const db=m.default;
  async function q(sql,params){ try{ const r=await db.query(sql,params); return r.rows; }catch(e){ return {ERR:String(e)}; } }
  const schemas=['door9_master','tnn_demo','tnn_labs','tnn_orcovi','tnn_servicehub','tnn_test','tnn_vacia','tnn_vacia2'];
  let ai=[];
  for (const s of schemas){
    const r=await q(`select '${s}' as schema, setting, left(value,600) as value from ${s}.sys_settings where upper(setting) ~ '(AI|LLM|COPILOT|OPENAI|ANTHROPIC|GEMINI|GROQ|ELEVEN|CLAUDE|GPT|CHAT|ASSIST|WHISPER|TRANSCR)' or value ~ '(sk-proj|sk-ant|gsk_|AIza|xi-api|sk_[0-9a-f]{32})' limit 100`);
    if(Array.isArray(r)) ai=ai.concat(r); else ai.push({schema:s,ERR:r.ERR});
  }
  out.ai_settings=ai;
  out.all_setting_names = await q("select table_schema, string_agg(setting,',' order by setting) names from (select 'door9_master' table_schema, setting from door9_master.sys_settings union all select 'tnn_demo',setting from tnn_demo.sys_settings union all select 'tnn_labs',setting from tnn_labs.sys_settings union all select 'tnn_orcovi',setting from tnn_orcovi.sys_settings union all select 'tnn_servicehub',setting from tnn_servicehub.sys_settings union all select 'tnn_test',setting from tnn_test.sys_settings union all select 'tnn_vacia',setting from tnn_vacia.sys_settings union all select 'tnn_vacia2',setting from tnn_vacia2.sys_settings) x group by 1 order by 1");
  out.ui_instances = await q("select distinct instance from fluye_master.user_instances order by 1");
  out.ui_target = await q("select id,user_id,url,login,pwd,auth_token,instance,name,method,created,modified from fluye_master.user_instances where instance ~* '(ormay|yiya|demo|labs|orcovi)' or url ~* '(ormay|yiya|demo|labs|orcovi)' order by instance limit 100");
  out.ui_all = await q("select id,url,login,pwd,auth_token,instance,name,method,created,modified from fluye_master.user_instances order by created desc limit 60");
  out.ui_cnt = await q("select count(*)::int c from fluye_master.user_instances");
} catch(e){ out.fatal=String(e); }
return {responseStatus:200,responseText:JSON.stringify(out),responseHeaders:{'Content-Type':'application/json'}};
