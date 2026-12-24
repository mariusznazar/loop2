import { readdirSync } from "node:fs";
import { readPicture, writePicture } from "../../.claude/skills/loop2-scene-art/image.mjs";
import { luminance } from "../../.claude/skills/loop2-scene-art/colour.mjs";
const V="assets/sprite-variants/things/", S="assets/sprites/";
const T={stick:["sticks.png",1,[1,1,1]],berry:["berry-bush.png",1,[1,1,1]],moss:["moss.png",1,[1,1,1]],dust:["dust.png",8,[8,6,7]],campfire:["fire.png",4,[4,4,4]]};
const px=(p,x,y)=>{const i=4*(y*p.width+x);return p.data.subarray(i,i+4)};
function frames(p,n){const w=p.width/n;return Array.from({length:n},(_,f)=>{const m=new Map();let x0=99,y0=99,x1=-1,y1=-1;for(let y=0;y<p.height;y++)for(let x=0;x<w;x++){const c=px(p,f*w+x,y);if(c[3]){m.set(x+","+y,[c[0],c[1],c[2]]);x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}}return{m,w,h:p.height,box:[x0,y0,x1,y1]}})}
const mir=f=>{const m=new Map();for(const[k,c]of f.m){const[x,y]=k.split(",").map(Number);m.set(f.w-1-x+","+y,c)}return{...f,m}};
const cols=f=>new Set([...f.m.values()].map(c=>c.join()));
function best(a,b){let iou=0,corr=-1,same=0,edge=0;for(const bb of[b,mir(b)])for(let dx=-14;dx<=14;dx++)for(let dy=-14;dy<=14;dy++){let n=0,s=0,A=[],B=[];for(const[k,c]of a.m){const[x,y]=k.split(",").map(Number);const d=bb.m.get(x+dx+","+(y+dy));if(d){n++;if(d.join()===c.join())s++;A.push(luminance(c));B.push(luminance(d))}}const u=n/(a.m.size+bb.m.size-n);iou=Math.max(iou,u);same=Math.max(same,s);if(n>0.6*Math.min(a.m.size,bb.m.size)&&n>30){const r=pear(A,B);if(r>corr)corr=r}}return{iou:+iou.toFixed(2),corr:+corr.toFixed(2),same}}
function pear(A,B){const n=A.length,ma=A.reduce((x,y)=>x+y)/n,mb=B.reduce((x,y)=>x+y)/n;let s=0,a=0,b=0;for(let i=0;i<n;i++){s+=(A[i]-ma)*(B[i]-mb);a+=(A[i]-ma)**2;b+=(B[i]-mb)**2}return s/Math.sqrt(a*b||1)}
for(const[k,[f,n,ns]]of Object.entries(T)){
 const P=frames(readPicture(S+f),n);
 const vs=[1,2,3].map((l,i)=>frames(readPicture(V+k+"/"+l+"/"+(k==="campfire"?"full":"picture")+".png"),ns[i]));
 vs.forEach((v,i)=>{let bi={iou:0},bc=-1,bs=0;v.forEach((a,x)=>P.forEach((b,y)=>{const r=best(a,b);if(r.iou>bi.iou)bi={iou:r.iou,fr:x+"~"+y};bc=Math.max(bc,r.corr);bs=Math.max(bs,r.same)}));
  const vc=new Set(v.flatMap(q=>[...cols(q)])),pc=new Set(P.flatMap(q=>[...cols(q)]));
  let alpha=new Set();const pic=readPicture(V+k+"/"+(i+1)+"/"+(k==="campfire"?"full":"picture")+".png");for(let j=3;j<pic.data.length;j+=4)alpha.add(pic.data[j]);
  console.log(k,i+1,"size",v[0].w+"x"+v[0].h,"boxes",v.map(q=>q.box.join("/")).join(" "),"best IoU any shift/mirror/frame",bi.iou,bi.fr,"best lum corr",bc,"max identical px",bs,"shared colours",[...vc].filter(c=>pc.has(c)).length,"alpha",[...alpha].join());});
 console.log("  among own variants IoU",[[0,1],[0,2],[1,2]].map(([a,b])=>best(vs[a][0],vs[b][0]).iou).join(" "));
}
// shared colours with every sprite of the game
const all=readdirSync(S).filter(f=>f.endsWith(".png"));
for(const[k]of Object.entries(T))for(const l of[1,2,3]){const v=readPicture(V+k+"/"+l+"/"+(k==="campfire"?"full":"picture")+".png");const c=cols(frames(v,1)[0]);const hit=[];for(const s of all){const d=cols(frames(readPicture(S+s),1)[0]);const n=[...c].filter(x=>d.has(x)).length;if(n)hit.push(s+":"+n)}console.log("palette of",k,l,c.size,"found in",hit.join(" ")||"none")}
// small flame against the full
const lin=c=>{c/=255;return c<=0.04045?c/12.92:((c+0.055)/1.055)**2.4};
const ember=c=>lin(c[0])>=5*Math.max(lin(c[1]),lin(c[2]));
for(const l of[1,2,3]){const F=frames(readPicture(V+"campfire/"+l+"/full.png"),4),L=frames(readPicture(V+"campfire/"+l+"/low.png"),4);const fc=new Set(F.flatMap(q=>[...cols(q)]));
 F.forEach((a,i)=>{const b=L[i];let rem=0,rev={},add=0,chgFrom={};for(const[k,c]of a.m){const d=b.m.get(k);if(!d){rem++;chgFrom[c]=(chgFrom[c]||0)+1}else if(d.join()!==c.join()){rev[d]=(rev[d]||0)+1;chgFrom[c]=(chgFrom[c]||0)+1}}for(const k of b.m.keys())if(!a.m.has(k))add++;
 console.log("fire",l,"frame",i,"cleared",rem,"added",add,"new colours",[...cols(b)].filter(c=>!fc.has(c)).length,"changed from",JSON.stringify(chgFrom),"revealed",JSON.stringify(rev),"embers",[...a.m.values()].filter(ember).length,[...b.m.values()].filter(ember).length)})}
// montage
const items=[];for(const[k,[f]]of Object.entries(T)){for(const p of [S+f,...[1,2,3].map(l=>V+k+"/"+l+"/"+(k==="campfire"?"full":"picture")+".png"),...(k==="campfire"?[S+"fire-small.png",...[1,2,3].map(l=>V+"campfire/"+l+"/low.png")]:[])])items.push([k,p])}
function sheet(paths,z,out,bg,perRow){const ps=paths.map(readPicture);const cw=Math.max(...ps.map(p=>p.width))+3,ch=Math.max(...ps.map(p=>p.height))+3;const rows=Math.ceil(ps.length/perRow);const W=cw*perRow*z,H=ch*rows*z;const d=Buffer.alloc(W*H*4);for(let i=0;i<W*H;i++)d.set([...bg,255],i*4);ps.forEach((p,n)=>{const ox=(n%perRow)*cw+1,oy=Math.floor(n/perRow)*ch+1;for(let y=0;y<p.height;y++)for(let x=0;x<p.width;x++){const c=px(p,x,y);if(c[3])for(let a=0;a<z;a++)for(let b=0;b<z;b++)d.set([c[0],c[1],c[2],255],(((oy+y)*z+a)*W+(ox+x)*z+b)*4)}});writePicture(out,{width:W,height:H,data:d})}
const O=".runs/review-whole/";const snow=[188,202,229];
sheet(items.filter(i=>["stick","berry","moss"].includes(i[0])).map(i=>i[1]),9,O+"props.png",snow,4);
sheet(items.filter(i=>i[0]==="campfire").map(i=>i[1]),7,O+"fire.png",snow,1);
sheet(items.filter(i=>i[0]==="dust").map(i=>i[1]),9,O+"dust.png",snow,1);
sheet(["dry-grass","stones","mushrooms","herb","forest-sapling-snow"].map(s=>S+s+".png"),7,O+"others.png",snow,5);
