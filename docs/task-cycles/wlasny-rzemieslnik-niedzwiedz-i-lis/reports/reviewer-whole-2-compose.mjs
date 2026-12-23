// Usage: node compose.mjs <worktree> <out.png> <creature> <mageX> <props,comma> ; flat ground, timeline order: props, creature, craftsman. Rows: idle+bite frames.
import {pathToFileURL} from "node:url"; import {join} from "node:path";
const [root,out,cr,mx,props,shift="0"]=process.argv.slice(2); const u=p=>pathToFileURL(join(root,p)).href;
const S=await import(u("dist/browser/sim/data/scene.js"));
const {creaturePlace}=await import(u("dist/browser/view/scene-fight.js"));
const {readPicture,writePicture}=await import(u(".claude/skills/loop2-scene-art/image.mjs"));
const K=4,X0=Math.max(0,+mx-70),W=Math.min(336-X0,210),Y0=70,H=74; const sh=S.SCENE_CREATURES[cr];
const frames=[["idle",0],...Array.from({length:sh.bite.frames},(_,i)=>["bite",i])];
const cols=2,rows=Math.ceil(frames.length/cols); const PW=cols*W*K,PH=rows*H*K; const D=new Uint8Array(PW*PH*4).fill(255);
frames.forEach(([k,f],i)=>{const g=new Uint8Array(W*H*4);for(let p=0;p<W*H;p++)g.set([196,208,206,255],p*4);
 const draw=(sheet,frame,x,y,mir)=>{const p=readPicture(join(root,"assets/sprites",sheet.file));for(let r=0;r<sheet.height;r++)for(let c=0;c<sheet.width;c++){const at=(r*p.width+frame*sheet.width+c)*4;if(!p.data[at+3])continue;const gx=x+(mir?sheet.width-1-c:c)-X0,gy=y-sheet.height+r-Y0;if(gx<0||gy<0||gx>=W||gy>=H)continue;g.set(p.data.subarray(at,at+4),(gy*W+gx)*4);}};
 for(const id of props.split(",")){const P=S.SCENE_PROPS[id];draw(P.picture,0,P.place.x+(id==="mushroom"?+shift:0),P.place.y,false);}
 const pl=creaturePlace(+mx,64,64,336);draw(sh[k],f,pl.x,136+S.SCENE_FIGHT.sink[cr],pl.side==="left");draw(S.SCENE_MAGES.craftsman.idle,0,+mx,136,pl.side==="left");
 const ox=(i%cols)*W*K,oy=Math.floor(i/cols)*H*K;for(let y=0;y<H*K-2;y++)for(let x=0;x<W*K-2;x++){const at=(Math.floor(y/K)*W+Math.floor(x/K))*4;D.set(g.subarray(at,at+4),((oy+y)*PW+ox+x)*4);}});
writePicture(out,{width:PW,height:PH,data:D});
