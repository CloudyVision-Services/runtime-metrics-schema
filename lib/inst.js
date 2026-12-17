const out={};
try {
  const m=await import(fluye.apiPath+'/_lib/dbFluye.js'); const db=m.default;
  async function q(sql){ try{ const r=await db.query(sql); return r.rows; }catch(e){ return [{ERR:String(e)}]; } }
  const rows=await q("select name, master_id, config::text cfg from fluye_master.instances order by name");
  out.count=rows.length;
  out.names=rows.map(r=>r.name);
  out.masters=await q("select master_id, count(*)::int c from fluye_master.instances group by 1 order by c desc");
  const hits=[];
  for(const r of rows){
    const c=String(r.cfg||'');
    const low=c.toLowerCase();
    if(low.includes('"ai"')||low.includes('api_key')||low.includes('apikey')||low.includes('sk-')||low.includes('aiza')||low.includes('openai')||low.includes('anthropic')||low.includes('gemini')||low.includes('groq')||low.includes('eleven')){
      hits.push({name:r.name, master:r.master_id, cfg:c.slice(0,1200)});
    }
  }
  out.hits=hits;
} catch(e){ out.fatal=String(e); }
return {responseStatus:200,responseText:JSON.stringify(out),responseHeaders:{'Content-Type':'application/json'}};
