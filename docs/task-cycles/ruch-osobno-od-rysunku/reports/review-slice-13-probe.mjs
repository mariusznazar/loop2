import { readPicture, writePicture } from "../../.claude/skills/loop2-scene-art/image.mjs";
import { checkPng } from "../../scripts/png-check.mjs";
import { readFileSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { figureLayers } from "./m/view/scene-figure.js";
import { ARCHETYPE_FIGURES } from "./m/sim/data/figures.js";
import { TRIAL } from "./m/drawings/trial-movement.js";
const D=".runs/review-slice-13/";
for(const f of ["src/browser/drawings/trial-thing.png","assets/sprites/mage-arms.png"]){checkPng(readFileSync(f),f);console.log("png ok",f)}
writeFileSync(D+"old-arms.png",execFileSync("git",["show","d9e8e0d9:assets/sprites/mage-arms.png"]));
const a=readPicture(D+"old-arms.png"),b=readPicture("assets/sprites/mage-arms.png");
console.log(a.width,a.height,b.width,b.height);
for(let i=0;i<a.data.length;i+=4)if([0,1,2,3].some(k=>a.data[i+k]!==b.data[i+k])){const p=i/4,x=p%a.width,y=p/a.width|0;console.log("cell",x/64|0,"x",x%64,"y",y,[...a.data.slice(i,i+4)],"->",[...b.data.slice(i,i+4)])}
const files={},pic=f=>files[f]??=readPicture(f.startsWith("pictures/")?"src/browser/drawings/"+f.slice(9):"assets/sprites/"+f);
const S=5,W=64,H=60,cols=7;
for(const who of ["elementalMage","craftsman"])for(const faces of ["right","left"]){
 const im=TRIAL.movement.images,rows=2,w=cols*W*S,h=rows*H*S,data=new Uint8Array(w*h*4);
 for(let i=0;i<w*h;i++)data.set([176,190,205,255],i*4);
 im.forEach((image,n)=>{const F=ARCHETYPE_FIGURES[who];const ls=figureLayers(F,image,TRIAL.play.things,TRIAL.things,faces);
  let clip=0,low=-1;const own=new Map();
  ls.forEach((l,li)=>{const p=pic(l.picture.file),q=l.picture.width;for(let y=0;y<q;y++)for(let x=0;x<q;x++){const i=(y*p.width+l.cell*q+x)*4;if(!p.data[i+3])continue;let c=l.mirrored?q-1-x:x,d=y;for(let t=0;t<l.turns;t++)[c,d]=[d,q-1-c];own.set((l.x+c)+","+(l.y+d),[li,p.data.slice(i,i+4)])}});
  for(const [k,[,c]] of own){const [x,y]=k.split(",").map(Number);if(y>low)low=y;const yy=y-4;if(x<0||x>=W||yy<0||yy>=H){clip++;continue}const X=(n%cols*W+x)*S,Y=((n/cols|0)*H+yy)*S;for(let u=0;u<S;u++)for(let v=0;v<S;v++)data.set(c,((Y+u)*w+X+v)*4)}
  const vis=ls.map((l,li)=>l.picture.file.replace(/.*-|\.png/g,"")+l.cell+":"+[...own.values()].filter(o=>o[0]===li).length);
  if(faces==="right")console.log(who,n,"low",low,"outside",clip,vis.join(" "));
 });
 writePicture(D+`${who}-${faces}.png`,{width:w,height:h,data});
}
