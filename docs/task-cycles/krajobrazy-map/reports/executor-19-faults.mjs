// The faults of the two kinds, and points of plaques that lie in one element at both far scales.
import { landscapeFaults } from "../../tests/view/layout-rules.mjs";
import { decodePng } from "../../tests/view/png-pixels.mjs";
import { SCENE_KINDS, SCENE_LAYOUTS } from "../../dist/browser/sim/data/scene-landscape.js";
import { thingBox } from "../../dist/browser/view/scene-depth.js";
const of=/^(den|wasteland)/;
for(const f of landscapeFaults(SCENE_KINDS,SCENE_LAYOUTS)) if(of.test(f.of)) console.log(JSON.stringify(f));
for(const [k,l] of Object.entries(SCENE_LAYOUTS)) if(of.test(k)) for(const t of l.things){
  const px=decodePng(t.picture.file).pixels, a=thingBox(t,"perspective"), b=thingBox(t,"equal"), hit=[];
  const on=(q,x,y)=>{const c=Math.floor((x-q.left)/q.width*t.picture.width),r=Math.floor((y-q.top)/q.height*t.picture.height);return r<t.picture.height/2-1&&px[r]?.[c]?.[3]>=128;};
  for(let y=0;y<121;y+=2)for(let x=0;x<336;x+=2){let n=0;for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++)n+=on(a,x+i,y+j)&&on(b,x+i,y+j);if(on(a,x,y)&&on(b,x,y))hit.push([n,x,y]);}
  hit.sort((p,q)=>q[0]-p[0]);console.log(k,t.picture.file,hit.slice(0,4).map(h=>h.slice(1).join()).join(" "));}
