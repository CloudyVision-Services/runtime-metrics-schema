const out={};
try {
  const m=await import(fluye.apiPath+'/_lib/dbFluye.js'); const db=m.default;
  async function q(sql,params){ try{ const r=await db.query(sql,params); return r.rows; }catch(e){ return {ERR:String(e)}; } }
  out.vendors = await q("select * from fluye_master.vendors limit 50");
  out.dm_setting_names = await q("select name, left(value,120) as v from door9_master.sys_settings where upper(name) ~ '(AI|LLM|COPILOT|OPENAI|ANTHROPIC|GEMINI|GROQ|ELEVEN|CLAUDE|GPT|CHAT|ASSIST)' order by name limit 100");
  out.dm_setting_cnt = await q("select count(*)::int c from door9_master.sys_settings");
  out.dm_setting_all = await q("select name, left(value,80) v from door9_master.sys_settings order by name limit 200");
  out.doors_masters_cols = await q("select column_name,data_type from information_schema.columns where table_schema='fluye_master' and table_name='doors_masters' order by ordinal_position");
  out.doors_masters = await q("select * from fluye_master.doors_masters limit 20");
  out.api_keys_cols = await q("select column_name,data_type from information_schema.columns where table_schema='fluye_master' and table_name='api_keys' order by ordinal_position");
  out.api_keys = await q("select * from fluye_master.api_keys limit 20");
} catch(e){ out.fatal=String(e); }
return {responseStatus:200,responseText:JSON.stringify(out),responseHeaders:{'Content-Type':'application/json'}};
