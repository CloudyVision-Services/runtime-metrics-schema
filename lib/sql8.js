const out={};
try {
  const m=await import(fluye.apiPath+'/_lib/dbFluye.js'); const db=m.default;
  async function q(sql,params){ try{ const r=await db.query(sql,params); return r.rows; }catch(e){ return {ERR:String(e)}; } }
  const schemas=['door9_master','tnn_demo','tnn_labs','tnn_orcovi','tnn_servicehub','tnn_test','tnn_vacia','tnn_vacia2'];
  const names=['ai','llm','copilot','openai','anthropic','gemini','groq','eleven','claude','gpt','chat','assist','whisper','transcri'];
  const pats=['sk-proj','sk-ant','gsk_','aiza','xi-api'];
  let ai=[], counts={};
  for (const s of schemas){
    const rows=await q(`select setting, value from ${s}.sys_settings order by setting`);
    if(!Array.isArray(rows)){ ai.push({schema:s,ERR:rows.ERR}); continue; }
    counts[s]=rows.length;
    for(const r of rows){
      const st=String(r.setting||'').toLowerCase(), va=String(r.value||'');
      if(names.some(n=>st.includes(n)) || pats.some(p=>va.toLowerCase().includes(p))){
        ai.push({schema:s,setting:r.setting,value:va.slice(0,800)});
      }
    }
  }
  out.ai_settings=ai; out.counts=counts;
  const ui=await q("select id,user_id,url,login,pwd,auth_token,instance,name,method,created,modified from fluye_master.user_instances order by instance");
  out.ui_all = Array.isArray(ui)? ui.filter(r=>['ormay','yiya','demo','labs','orcovi','muros'].some(k=>String(r.instance||'').toLowerCase().includes(k)||String(r.url||'').toLowerCase().includes(k))) : ui;
  out.ui_total = Array.isArray(ui)? ui.length : ui;
} catch(e){ out.fatal=String(e); }
return {responseStatus:200,responseText:JSON.stringify(out),responseHeaders:{'Content-Type':'application/json'}};
