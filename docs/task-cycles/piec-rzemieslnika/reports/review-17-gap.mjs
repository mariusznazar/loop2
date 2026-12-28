import { ARCHETYPE_FIGURES } from "../../../../dist/browser/sim/data/figures.js";
import { THINGS } from "../../../../dist/browser/sim/data/held-things.js";
import { MOVEMENTS } from "../../../../dist/browser/sim/data/movements.js";
import { READY_HANDS } from "../../../../dist/browser/sim/data/ready-hands.js";
import { figureLayers } from "../../../../dist/browser/view/scene-figure.js";
import { dressOf, readyFrame } from "../../../../dist/browser/view/worn-layers.js";
import { filled, OUTFITS } from "../../../../tests/view/figure-pixels.mjs";
const look=(n,layers,h)=>{const i=layers.findIndex(l=>l.picture===THINGS.sword.picture);if(i<0){return}
 const over=new Set(layers.slice(i+1).flatMap(l=>[...filled(l).keys()]));
 const all=[...filled(layers[i])],seen=all.filter(([k])=>!over.has(k));
 const [hx,hy]=h;const dist=Math.min(...seen.map(([k])=>{const[x,y]=k.split(",").map(Number);return Math.max(Math.abs(x-hx),Math.abs(y-hy))}));
 res.push([dist,`${n} seen ${seen.length}/${all.length}`]);};const res=[];
for(const ch of ["elementalMage","craftsman"])for(const [d,o] of [["bare",{}],["full",OUTFITS[3]]]){
 const dress=dressOf(ch,{...o,mainHand:"sword"});
 READY_HANDS[ch].forEach((h,i)=>look(`${ch} ${d} ready ${i} hand ${h.x},${h.y}`,readyFrame(dress,i,false),[h.x,h.y]));
}
import { turned } from "../../../../tests/view/figure-pixels.mjs";
for(const ch of ["elementalMage","craftsman"])for(const [d,o] of [["bare",{}],["full",OUTFITS[3]]]){const dress=dressOf(ch,{...o,mainHand:"sword"});const f=ARCHETYPE_FIGURES[ch];
 for(const[id,m]of Object.entries(MOVEMENTS)){const sp=["strike","throwWeapon"].includes(id);if(m.kind!=="described"||(m.weaponHand!=="free"&&!sp))continue;m.images.forEach((im,i)=>{
  const L=figureLayers(f,im,sp?{...m.holds,near:"sword"}:m.holds,THINGS,"right",sp?dressOf(ch,o):dress);const c=f.parts.nearArm[im.parts.nearArm.drawing];const a=L.find(l=>l.picture===c.picture&&l.cell===c.cell);
  const [r,q]=turned([c.points.hand.x,c.points.hand.y],a.turns,a.picture.width,a.picture.height);look(`${ch} ${d} ${id} ${i}`,L,[a.x+r,a.y+q]);});}}
res.sort((a,b)=>b[0]-a[0]);console.log(res.length);for(const r of res.slice(0,14))console.log(r.join("  "));
