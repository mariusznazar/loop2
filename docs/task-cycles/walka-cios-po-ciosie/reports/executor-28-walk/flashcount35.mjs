// Bursts of brightening in the scene: pixels whose relative luminance stands 0.10 or more over the median of the frames round them.
import { readFileSync } from "node:fs"; import { crop, readPicture } from "../../.claude/skills/loop2-scene-art/image.mjs";
const lin=Float64Array.from({length:256},(_,v)=>{const u=v/255;return u<=.04045?u/12.92:((u+.055)/1.055)**2.4;});
for (const a of process.argv.slice(2)) { const [n,from]=a.split(":");
 const F=readFileSync(`.runs/executor-28/fr-${n}.log`,"utf8").trim().split(/\r?\n/).map(l=>/^(.+) \+(-?\d+) ms$/.exec(l)).map(m=>({p:m[1],t:+m[2]})).filter(f=>f.t>=+(from??0));
 const Y=F.map(f=>{const im=crop(readPicture(f.p),21,86,420,190,f.p); const o=new Float32Array(420*190); for(let i=0;i<o.length;i++)o[i]=.2126*lin[im.data[i*4] ]+.7152*lin[im.data[i*4+1] ]+.0722*lin[im.data[i*4+2] ]; return o;});
 const c=F.map((f,i)=>{const w=[];for(let j=0;j<F.length;j+=6)if(Math.abs(F[j].t-f.t)<=600)w.push(Y[j]);let k=0;const v=new Float32Array(w.length);for(let q=0;q<Y[i].length;q++){for(let s=0;s<w.length;s++)v[s]=w[s][q];v.sort();if(Y[i][q]-v[w.length>>1]>=.35)k++;}return k;});
 console.log(n,"frames",F.length,"most brighter px",Math.max(...c),"threshold 8525");
 for(const th of [150,400,1000]){const g=[];c.forEach((x,i)=>{if(x>=th&&(i===0||c[i-1]<th)&&(!g.length||F[i].t-g.at(-1)>120))g.push(F[i].t)});console.log("  over",th,"px starts",g.join(),"most in 1 s",Math.max(0,...g.map(s=>g.filter(b=>b>=s&&b<=s+1000).length)));}
}
