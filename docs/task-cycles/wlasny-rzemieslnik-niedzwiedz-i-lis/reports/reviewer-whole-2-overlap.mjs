// Usage: node overlap.mjs <worktree>; how much of each prop a creature drawn over it hides, per map and place.
import {pathToFileURL} from "node:url"; import {join} from "node:path";
const root=process.argv[2]; const u=p=>pathToFileURL(join(root,p)).href;
const {MAPS}=await import(u("dist/browser/sim/data/maps.js"));
const S=await import(u("dist/browser/sim/data/scene.js"));
const {creaturePlace}=await import(u("dist/browser/view/scene-fight.js"));
const {readPicture}=await import(u(".claude/skills/loop2-scene-art/image.mjs"));
const pic=f=>readPicture(join(root,"assets/sprites",f));
const mask=(sheet,frame,x,y,mir)=>{const p=pic(sheet.file),s=new Set();for(let r=0;r<sheet.height;r++)for(let c=0;c<sheet.width;c++){const at=(r*p.width+frame*sheet.width+c)*4;if(p.data[at+3])s.add(`${x+(mir?sheet.width-1-c:c)},${y-sheet.height+r}`);}return s;};
for(const [m,map] of Object.entries(MAPS))for(const a of map.attackers??[]){
 const sh=S.SCENE_CREATURES[a.id];
 const spots={clearing:S.SCENE.clearingX,edge:S.SCENE.rightEdgeX,fire:S.SCENE_FIRE.mageAt};
 for(const {id} of map.resources)spots["at "+id]=S.SCENE_PROPS[id].mageAt;
 for(const [spot,mx] of Object.entries(spots)){
  const pl=creaturePlace(mx,64,64,336);
  for(const {id} of map.resources){const P=S.SCENE_PROPS[id];const pm=mask(P.picture,0,P.place.x,P.place.y,false);
   const out=[];for(const k of ["idle","bite"])for(let f=0;f<sh[k].frames;f++){const cm=mask(sh[k],f,pl.x,136+S.SCENE_FIGHT.sink[a.id],pl.side==="left");let n=0;for(const q of pm)if(cm.has(q))n++;out.push(Math.round(100*n/pm.size));}
   if(out.some(v=>v))console.log(`${m} | ${a.id} | mage ${spot} ${mx} | creature x ${pl.x} ${pl.side} | ${id} hidden %: idle ${out[0]}; bite ${out.slice(1)}`);
 }}}
