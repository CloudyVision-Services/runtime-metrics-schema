const out={};
try {
  const m=await import(fluye.apiPath+'/_lib/dbFluye.js'); const db=m.default;
  async function q(sql,params){ try{ const r=await db.query(sql,params); return r.rows; }catch(e){ return {ERR:String(e)}; } }
  const schemas=['door9_master','tnn_demo','tnn_labs','tnn_orcovi','tnn_servicehub','tnn_test','tnn_vacia','tnn_vacia2'];
  const names=['ai','llm','copilot','openai','anthropic','gemini','groq','eleven','claude','gpt','chat','assist','whisper','transcri'];
  const sc = names.map(n=>`setting ILIKE '%${n}%'`).join(' OR ');
  const vc = ['sk-proj','sk-ant','gsk_','aiza','xi-api'].map(n=>`value ILIKE '%${n}%'`).join(' OR ');
  let ai=[];
  for (const s of schemas){
    const r=await q(`select '${s}' as schema, setting, left(value,800) as value from ${s}.sys_settings where ${sc} OR ${vc} limit 100`);
    if(Array.isArray(r)) ai=ai.concat(r); else ai.push({schema:s,ERR:r.ERR});
  }
  out.ai_settings=ai;
  out.ui_target = await q("select id,user_id,url,login,pwd,auth_token,instance,name,method,created,modified from fluye_master.user_instances where instance ILIKE '%ormay%' OR instance ILIKE '%yiya%' OR instance ILIKE '%demo%' OR instance ILIKE '%labs%' OR instance ILIKE '%orcovi%' OR instance ILIKE '%muros%' OR url ILIKE '%ormay%' OR url ILIKE '%yiya%' OR url ILIKE '%demo%' OR url ILIKE '%labs%' OR url ILIKE '%orcovi%' OR url ILIKE '%muros%' order by instance limit 100");
} catch(e){ out.fatal=String(e); }
return {responseStatus:200,responseText:JSON.stringify(out),responseHeaders:{'Content-Type':'application/json'}};
