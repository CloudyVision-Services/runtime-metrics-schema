const out={};
try {
  const m=await import(fluye.apiPath+'/_lib/dbFluye.js'); const db=m.default;
  async function q(sql,params){ try{ const r=await db.query(sql,params); return r.rows; }catch(e){ return {ERR:String(e)}; } }
  const schemas=['door9_master','tnn_demo','tnn_labs','tnn_orcovi','tnn_servicehub','tnn_test','tnn_vacia','tnn_vacia2'];
  let ai=[];
  for (const s of schemas){
    const r=await q(`select '${s}' as schema, setting, left(value,700) as value from ${s}.sys_settings where lower(setting) similar to '%(ai|llm|copilot|openai|anthropic|gemini|groq|eleven|claude|gpt|chat|assist|whisper|transcri)%' or lower(value) like '%sk-proj%' or lower(value) like '%sk-ant%' or lower(value) like '%gsk_%' or lower(value) like '%aiza%' or lower(value) like '%xi-api%' limit 100`);
    if(Array.isArray(r)) ai=ai.concat(r); else ai.push({schema:s,ERR:r.ERR});
  }
  out.ai_settings=ai;
  out.ui_target = await q("select id,user_id,url,login,pwd,auth_token,instance,name,method,created,modified from fluye_master.user_instances where lower(instance) similar to '%(ormay|yiya|demo|labs|orcovi|muros)%' or lower(url) similar to '%(ormay|yiya|demo|labs|orcovi|muros)%' order by instance limit 100");
  out.ui_all = await q("select id,url,login,pwd,auth_token,instance,name,method,created,modified from fluye_master.user_instances order by instance limit 100");
} catch(e){ out.fatal=String(e); }
return {responseStatus:200,responseText:JSON.stringify(out),responseHeaders:{'Content-Type':'application/json'}};
