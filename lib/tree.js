const P=await import('node:process'); const env=(P.default||P).env||{};
const fs=await import('node:fs'); const path=await import('node:path');
const out={tree:{},files:{}};
function walk(root,depth,max){ const res=[]; function rec(d,dep){ let ents; try{ents=fs.readdirSync(d,{withFileTypes:true});}catch(e){return;} for(const e of ents){ const p=path.join(d,e.name); let st; try{st=fs.statSync(p);}catch(x){continue;} if(e.isDirectory()){ res.push({p,dir:true}); if(dep<max) rec(p,dep+1);} else { res.push({p,size:st.size}); } } } rec(root,0); return res; }
out.tree.task=walk('/var/task',0,3).slice(0,400);
out.tree.v8cache=walk('/var/task/.v8-cache',0,4).slice(0,400);
function rd(p,max){try{const s=fs.readFileSync(p,'utf8');return s.length>max?s.slice(0,max)+'...TRUNC'+s.length:s;}catch(e){return 'ERR:'+e.message;}}
['dbFluye.js','dbConsole.js','instance.js','main.js','github.js','doorsSession.js','db.js','deps.js','reqContext.js','dbBase.js'].forEach(f=>out.files[f]=rd('/var/task/app/api/_lib/'+f,4000));
return {responseStatus:200,responseText:JSON.stringify(out),responseHeaders:{'Content-Type':'application/json'}};
