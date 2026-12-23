// node <this file> DIR : checks the bear's sheets under DIR (…/creatures/bear) without the drawing
// code's own report. The materials are read from the palettes C of the kept drawing code, given as
// the second argument (default .runs/drawing-code/bear): shade 0 of a material is its darkest.
// Run from the task worktree's root, whose skill's image.mjs it reads pictures with.
import {readFileSync} from "node:fs";import {pathToFileURL} from "node:url";import {resolve} from "node:path";
const root=process.cwd(),{readPicture,hex}=await import(pathToFileURL(resolve(root,".claude/skills/loop2-scene-art/image.mjs")));
const dir=process.argv[2],code=process.argv[3]??".runs/drawing-code/bear";let bad=0;const say=(...a)=>{bad++;console.log("WRONG",...a)};
const lum=c=>[1,3,5].reduce((s,i,k)=>s+parseInt(c.slice(i,i+2),16)*[.299,.587,.114][k],0);
for(const n of["1","2","3"]){
  const src=readFileSync(`${code}/bear${n}.mjs`,"utf8"),C=eval("("+src.match(/const C=(\{[\s\S]*?\});/)[1]+")");
  for(const[m,s]of Object.entries(C))if(s.some(c=>lum(c)<lum(s[0])))say(n,m,"shade 0 is not the darkest");
  const dark=new Set(Object.values(C).map(s=>s[0]));
  const frames=(m)=>{const p=readPicture(`${dir}/${n}/${m}.png`),k=p.width/64;return Array.from({length:k},(_,f)=>Array.from({length:4096},(_,i)=>{const q=((i>>6)*p.width+f*64+i%64)*4,a=p.data[q+3];if(a!==0&&a!==255)say(n,m,f,"half-clear pixel");return a?hex(p.data.slice(q,q+3)):""}))};
  const all={};let edges=0;const colours=new Set();
  for(const[m,k]of[["idle",1],["run",5],["bite",3],["death",4]]){const fs=all[m]=frames(m);if(fs.length!==k)say(n,m,"frames",fs.length);
    fs.forEach((a,f)=>{let x0=64,x1=-1,y0=64,y1=-1,count=0;a.forEach((c,i)=>{if(!c)return;count++;colours.add(c);const x=i%64,y=i>>6;x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);
      if([[1,0],[-1,0],[0,1],[0,-1]].some(([d,e])=>x+d<0||x+d>63||y+e<0||y+e>63||!a[(y+e)*64+x+d])){edges++;if(!dark.has(c))say(n,m,f,`edge pixel ${x},${y} is ${c}`)}});
      const seen=new Set();let parts=0;a.forEach((c,i)=>{if(!c||seen.has(i))return;parts++;const q=[i];seen.add(i);for(const j of q)for(const d of[1,-1,64,-64]){const t=j+d;if(t<0||t>4095||Math.abs(d)===1&&t>>6!==j>>6||!a[t]||seen.has(t))continue;seen.add(t);q.push(t)}});
      console.log(`${n} ${m} ${f}: columns ${x0}-${x1} (${x1-x0+1} wide), lines ${y0}-${y1} (${y1-y0+1} high), ${count} pixels, ${parts} piece(s)`);
      if(x0<1||x1>62)say(n,m,f,"touches column 0 or 63");if(y1!==59)say(n,m,f,"lowest pixel on",y1);if(y0<1)say(n,m,f,"touches the top");if(parts>1)say(n,m,f,"loose pixels");
      if(m==="idle"&&(y1-y0+1<47||y1-y0+1>54||x1-x0+1<55||x1-x0+1>61||x0<1||x0>3))say(n,"standing size")})}
  const inside=new Set();for(const fs of Object.values(all))for(const a of fs)a.forEach((c,i)=>{if(c&&dark.has(c)&&[1,-1,64,-64].every(d=>a[i+d]))inside.add(c)});if(inside.size)say(n,'an edge colour stands inside the figure:',[...inside].join(' '));
  if(all.idle[0].join()!==all.bite[0].join())say(n,"bite 0 is not idle");
  const v=readFileSync(`${dir}/${n}/variant.json`,"utf8");if(JSON.parse(v).sink!==4)say(n,"sink");
  console.log(`${n}: ${edges} edge pixels, ${colours.size} colours`)}
console.log(bad?`${bad} wrong`:"nothing wrong");process.exitCode=bad?1:0;
