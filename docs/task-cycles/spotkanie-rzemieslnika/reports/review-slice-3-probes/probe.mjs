import {readPicture,opaqueBox,crop,coloursOf} from "../../.claude/skills/loop2-scene-art/image.mjs";
import {readFileSync,readdirSync} from "node:fs";
const P="the other repository loop, outside this one: assets/pixel-crawler/Entities/Characters/Body_A/Animations/";
const S={idle:["Idle_Base/Idle_Side-Sheet.png",4],run:["Run_Base/Run_Side-Sheet.png",6],bend:["Collect_Base/Collect_Side-Sheet.png",6],death:["Death_Base/Death_Side-Sheet.png",8]};
const eq=(a,b)=>Buffer.compare(Buffer.from(a.data),Buffer.from(b.data))===0;
for(const k of Object.keys(S)){
 const sheet=readPicture(P+S[k][0]),n=S[k][1],b=readPicture(`.runs/craftsman-body/body-${k}.png`),o=readPicture(`assets/sprite-sources/craftsman/outfit-${k}.png`),f=readPicture(`assets/sprites/craftsman-${k}.png`);
 console.log(k,"sheet",sheet.width,sheet.height,"strip==sheet",eq(crop(sheet,0,0,n*64,64),b),"finished size",f.width,f.height);
 let alpha=0,off=0,same=0;for(let i=0;i<b.data.length;i+=4){if(![0,255].includes(f.data[i+3]))alpha++;if(o.data[i+3]){if(!b.data[i+3])off++;if([0,1,2].every(q=>o.data[i+q]===b.data[i+q]))same++;}}
 console.log(" partial alpha",alpha,"outfit off body",off,"outfit==body",same,"colours",[...coloursOf(o)].join(" "));
 for(const [who,p] of [ ["craft",f],["body",b],["mage",readPicture(`assets/sprites/mage-${k}.png`)]])
  console.log(" ",who,Array.from({length:p.width/64},(_,i)=>{const x=opaqueBox(crop(p,i*64,0,64,64));return `${x.left}-${x.right-1},${x.top}-${x.bottom-1}`}).join(" | "));
}
const chunks=f=>{const c=[];let i=8;while(i<f.length){const l=f.readUInt32BE(i);c.push(f.toString("latin1",i+4,i+8));i+=12+l}return c.join()+" end="+(i===f.length)};
for(const d of ["assets/sprites/","assets/sprite-sources/craftsman/"])for(const n of readdirSync(d))if(/craftsman|outfit/.test(n))console.log(n,chunks(readFileSync(d+n)));
