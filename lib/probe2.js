const P = await import('node:process');
const env = (P.default||P).env || {};
let out = { env: env, files:{}, ls:{} };
try {
  const fs = await import('node:fs');
  const rd=(p,max)=>{try{const s=fs.readFileSync(p,'utf8');return s.length>max?s.slice(0,max)+'...TRUNC'+s.length:s;}catch(e){return 'ERR:'+e.message;}};
  const ls=(p)=>{try{return fs.readdirSync(p);}catch(e){return 'ERR:'+e.message;}};
  ['/var/task/app/api/ghx.js','/var/task/app/api/ghxf.js','/var/task/app/api/v8/exec.js','/var/task/app/api/v8/exec/index.js','/var/task/app/api/_lib/worker.js','/var/task/package.json','/var/task/vercel.json','/var/task/next.config.js'].forEach(p=>out.files[p]=rd(p,5000));
  out.ls={api:ls('/var/task/app/api'), lib:ls('/var/task/app/api/_lib'), v8:ls('/var/task/app/api/v8'), task:ls('/var/task')};
} catch(e) { out.ferr=String(e); }
return { responseStatus: 200, responseText: JSON.stringify(out), responseHeaders: { 'Content-Type': 'application/json' } };
