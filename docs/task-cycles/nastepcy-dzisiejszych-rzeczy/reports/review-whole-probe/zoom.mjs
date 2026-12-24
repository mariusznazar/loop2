import {readPicture,writePicture} from "../../.claude/skills/loop2-scene-art/image.mjs";
// every campfire's first full frame as the extinguished one: grayscale(1) brightness(.55), x8
const ps=["assets/sprites/fire.png",...[1,2,3].map(l=>`assets/sprite-variants/things/campfire/${l}/full.png`)].map(readPicture);
const z=9,W=4*34*z,H=34*z,d=Buffer.alloc(W*H*4);for(let i=0;i<W*H;i++)d.set([188,202,229,255],i*4);
ps.forEach((p,n)=>{for(let y=0;y<32;y++)for(let x=0;x<32;x++){const i=4*(y*p.width+x);if(!p.data[i+3])continue;const g=Math.round(.55*(.2126*p.data[i]+.7152*p.data[i+1]+.0722*p.data[i+2]));for(let a=0;a<z;a++)for(let b=0;b<z;b++)d.set([g,g,g,255],(((y+1)*z+a)*W+(n*34+x+1)*z+b)*4)}});
writePicture(".runs/review-whole/out.png",{width:W,height:H,data:d});
