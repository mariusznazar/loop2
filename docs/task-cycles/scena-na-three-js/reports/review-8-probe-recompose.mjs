import {readPicture,coloursOf} from "../../../../.claude/skills/loop2-scene-art/image.mjs";
import {readFileSync} from "node:fs";
import {SCENE} from "../../../../dist/browser/sim/data/scene.js";
import {SCENE_FOREST} from "../../../../dist/browser/sim/data/scene-landscape.js";
import {treeSize,snowPoint} from "../../../../dist/browser/view/scene-depth.js";
for(const eq of ["equal","perspective"]){let bad=0,ties=0;
for(const t of SCENE_FOREST){const z=treeSize(t.picture,t.y,eq),p=t.picture;
 for(const [n,start,size,src] of [[336,t.x-z.width/2,z.width,p.width],[152,t.y-z.height,z.height,p.height]])
 for(let x=0;x<n;x++){const a=(x+.5-start)/size;if(a<0||a>=1)continue;const e=a*src,r=Math.round(e);if(Math.abs(e-r)<1e-9){ties++;if(Math.floor(e)<r)bad++;}}
 }console.log(eq,{ties,bad});}
const b=readFileSync("assets/sprites/forest-scene.png");let o=8,ch=[];while(o<b.length){const n=b.readUInt32BE(o);ch.push(b.toString("latin1",o+4,o+8)+n);o+=12+n}console.log(ch.join(" "),b.length,o);
const f=readPicture("assets/sprites/forest-scene.png"),pics={};let diff=0,sky=0;
const G=SCENE.groundLine;
const order=SCENE_FOREST.map((t,i)=>[t,i]).sort((a,b)=>b[0].y-a[0].y||b[1]-a[1]).map(x=>x[0]);
const g=readPicture("assets/sprites/forest-ground.png");
for(const n of new Set(SCENE_FOREST.map(t=>t.picture.file))){const p=pics[n]=readPicture("assets/sprites/"+n);const al=new Set();for(let i=3;i<p.data.length;i+=4)al.add(p.data[i]);const q=SCENE_FOREST.find(t=>t.picture.file===n).picture;console.log(n,p.width===q.width&&p.height===q.height,[...al].join())}
for(let y=0;y<152;y++)for(let x=0;x<336;x++){let c;for(const t of order){const k=2*(t.y-80)/(G-80);const p=pics[t.picture.file];let u=Math.floor((x+.5-t.x)/k+p.width/2),v=Math.floor((y+.5-t.y)/k+p.height);if(u<0||v<0||u>=p.width||v>=p.height)continue;if(t.mirrored)u=p.width-1-u;const i=(v*p.width+u)*4;if(p.data[i+3]){c=p.data.subarray(i,i+3);break}}
 if(!c){if(y+.5<80){c=[189,172,194];sky++}else{const q=snowPoint(x+.5,y+.5);const i=((((Math.floor(q.y)%32)+32)%32)*32+((Math.floor(q.x)%32)+32)%32)*4;c=g.data.subarray(i,i+3)}}
 const i=(y*336+x)*4;if(f.data[i]!==c[0]||f.data[i+1]!==c[1]||f.data[i+2]!==c[2])diff++}
console.log({diff,sky,G,colours:coloursOf(f).size});
