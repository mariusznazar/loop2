import { makeVariants } from "./copy/scripts/mage-sprites.mjs";
import { readPicture, writePicture } from "./copy/.claude/skills/loop2-scene-art/image.mjs";
import { readFileSync } from "node:fs";
const strips=[];
for (const v of makeVariants("copy/")) for (const [n,s] of Object.entries(v.sheets)) { const f="copy/"+v.directory+"/"+n+".png",p=readPicture(f);
 let d=0;for(let i=0;i<s.data.length;i++)d+=s.data[i]!==p.data[i];
 const b=readFileSync(f),c=[];let o=8;while(o<b.length){c.push(b.toString("latin1",o+4,o+8));o+=12+b.readUInt32BE(o)}
 const at=(fr,x,y)=>s.data.subarray((y*s.width+fr*64+x)*4,(y*s.width+fr*64+x)*4+4);
 let out="";if(n==="idle"){strips.push(s);for(let fr=0;fr<4;fr++){let edge=0,bad=0,hole=0,ch=0,skin=0;for(let y=1;y<64;y++)for(let x=1;x<63;x++){const a=at(fr,x,y);if(Buffer.compare(a,at(0,x,y)))ch++;if(a[3]&&["201,138,94","239,185,136"].includes(a.slice(0,3).join()))skin++;const nb=[ [1,0],[-1,0],[0,-1],...(y<63?[ [0,1]]:[])];if(a[3]&&nb.some(([i,j])=>!at(fr,x+i,y+j)[3])){edge++;if(a[0]!==21)bad++}if(!a[3]&&nb.every(([i,j])=>at(fr,x+i,y+j)[3]))hole++}out+=` | f${fr+1} changed ${ch} edge ${edge} not-outline ${bad} holes ${hole} skin ${skin}`}}
 console.log(v.directory.split("/").pop(),n,"diff",d,c.join(),out)}
const z=5,h=34,m={width:256*z,height:h*z*2,data:new Uint8Array(256*z*h*z*2*4)};
for(let y=0;y<m.height;y++)for(let x=0;x<m.width;x++){const s=strips[y<h*z?0:1],i=((30+Math.floor((y%(h*z))/z))*256+Math.floor(x/z))*4;m.data.set(s.data[i+3]?s.data.subarray(i,i+4):[220,228,232,255],(y*m.width+x)*4)}writePicture("idle.png",m);
