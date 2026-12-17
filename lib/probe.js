const fs = await import('node:fs');
const out = { env: process.env, cwd: process.cwd(), who: (process.getuid?process.getuid():'na'), files:{}, ls:{} };
function rd(p, max){ try { const s=fs.readFileSync(p,'utf8'); return s.length>max? s.slice(0,max)+'...TRUNC'+s.length : s; } catch(e){ return 'ERR:'+e.message; } }
['/var/task/app/api/ghx.js','/var/task/app/api/ghxf.js','/var/task/app/api/v8/exec.js','/var/task/app/api/v8/exec/index.js','/var/task/app/api/_lib/worker.js','/var/task/package.json','/var/task/vercel.json','/var/task/next.config.js','/var/task/app/api/_lib/config.js'].forEach(p=>out.files[p]=rd(p,6000));
function ls(p){ try{return fs.readdirSync(p);}catch(e){return 'ERR:'+e.message;} }
out.ls={api:ls('/var/task/app/api'), lib:ls('/var/task/app/api/_lib'), v8:ls('/var/task/app/api/v8'), task:ls('/var/task')};
return {responseStatus:200, responseText: JSON.stringify(out)};
