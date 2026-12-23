import {readPicture,writePicture,hex} from "../../../../.claude/skills/loop2-scene-art/image.mjs";
const A="assets/",B=".runs/executor-5/wt/assets/sprite-variants/creatures/bear/",O=".runs/reviewer-5/";
const fr=(path,f)=>{const p=readPicture(path);return Array.from({length:4096},(_,i)=>{const x=i%64,y=(i>>6)-(64-p.height);if(y<0)return"";const q=(y*p.width+f*64+x)*4;return p.data[q+3]?hex(p.data.slice(q,q+3)):""})};
const ground=a=>{let l=0;a.forEach((c,i)=>{if(c)l=Math.max(l,i>>6)});const u=59-l;return a.map((_,i)=>{const y=(i>>6)-u;return y<0||y>63?"":a[y*64+i%64]})};
const n=x=>parseInt(x,16),rgb=c=>[n(c.slice(1,3)),n(c.slice(3,5)),n(c.slice(5,7))];
function sheet(out,rows,s,bg){const w=Math.max(...rows.map(r=>r.length))*66,h=rows.length*66,d=new Uint8Array(w*h*s*s*4);
 for(let y=0;y<h*s;y++)for(let x=0;x<w*s;x++)d.set([...rgb(bg),255],(y*w*s+x)*4);
 rows.forEach((r,j)=>r.forEach((a,k)=>a.forEach((c,i)=>{if(!c)return;for(let v=0;v<s;v++)for(let u=0;u<s;u++)d.set([...rgb(c),255],(((j*66+1+(i>>6))*s+v)*w*s+(k*66+1+i%64)*s+u)*4)})));
 writePicture(O+out,{width:w*s,height:h*s,data:d})}
const M=[["idle",1],["run",5],["bite",3],["death",4]];
const seq=m=>M.flatMap(([q,k])=>Array.from({length:k},(_,f)=>fr(`${B}${m}/${q}.png`,f)));
const today=M.flatMap(([q,k])=>Array.from({length:k},(_,f)=>ground(fr(`${A}sprites/bear-${q}.png`,f))));
const S={};for(const m of["1","2","3"])S[m]=seq(m);
const V=A+"sprite-variants/creatures/";
const others={wolf3:ground(fr(V+"wolf/3/idle.png",0)),wolf1:ground(fr(V+"wolf/1/idle.png",0)),fox1:ground(fr(V+"fox/1/idle.png",0)),fox2:ground(fr(V+"fox/2/idle.png",0)),fox3:ground(fr(V+"fox/3/idle.png",0)),foxT:ground(fr(A+"sprites/fox-idle.png",0))};
const sil=a=>a.map(c=>c?"#202020":"");
const st={b1:S[1][0],b2:S[2][0],b3:S[3][0],today:today[0],...others};
const L=Object.values(st);
sheet("stand-snow.png",[L.slice(0,5),L.slice(0,5).map(sil),L.slice(5),L.slice(5).map(sil)],4,"#c8d4e0");
sheet("stand-dark.png",[L.slice(0,4)],5,"#1e2436");
sheet("one-x2.png",[L.slice(0,5)],2,"#c8d4e0");
for(const m of["1","2","3"]){const a=S[m];sheet(`m${m}.png`,[a.slice(0,1).concat(a.slice(6,9)),a.slice(1,6),a.slice(9)],5,"#c8d4e0")}
sheet("mtoday.png",[today.slice(0,1).concat(today.slice(6,9)),today.slice(1,6),today.slice(9)],4,"#c8d4e0");
const over=(a,b)=>a.map((c,i)=>c&&b[i]?"#707070":c?"#d02020":b[i]?"#2040d0":"");
sheet("over.png",[[over(st.b1,today[0]),over(st.b2,today[0]),over(st.b3,today[0])],[over(st.b1,st.b2),over(st.b1,st.b3),over(st.b2,st.b3)]],5,"#ffffff");
const diff=(a,b)=>{let best=[9];for(let dx=-6;dx<=6;dx++)for(let dy=-6;dy<=6;dy++)for(const f of[0,1]){let u=0,x=0,s=0;for(let i=0;i<4096;i++){const X=i%64-dx,Y=(i>>6)-dy,Z=f?63-X:X;const q=X<0||X>63||Y<0||Y>63?"":b[Y*64+Z];if(a[i]||q)u++;if(!!a[i]!==!!q)x++;if(a[i]&&a[i]===q)s++}if(x/u<best[0])best=[x/u,dx,dy,f,s]}return best};
for(const a of["b1","b2","b3"])for(const b of Object.keys(st))if(a<b)console.log(a,b,"best-aligned diff,dx,dy,mirror,same",diff(st[a],st[b]).map(v=>+v.toFixed(2)).join(" "));
for(const m of["1","2","3"])console.log(m,"vs today frames:",S[m].map((a,i)=>{const r=today.map((t,j)=>[diff(a,t),j]).sort((p,q)=>p[0][0]-q[0][0])[0];return`${i}:${r[0][0].toFixed(2)}@${r[1]} same ${r[0][4]}`}).join(" | "));
const tc=new Set(today.flat().filter(Boolean));for(const m of["1","2","3"]){const c=new Set(S[m].flat().filter(Boolean));console.log(m,"colours shared with today's bear",[...c].filter(x=>tc.has(x)).join(" ")||"none")}
for(const m of["1","2","3"]){const E={};S[m].forEach(a=>a.forEach((c,i)=>{if(!c)return;const x=i%64,y=i>>6;if([[1,0],[-1,0],[0,1],[0,-1]].some(([d,e])=>!a[(y+e)*64+x+d]))E[c]=(E[c]??0)+1}));console.log(m,"edge colours",JSON.stringify(E))}
