// contact.mjs out layout view maps sets crop(x,y,w,h) scale
import {readPicture,writePicture} from "../../.claude/skills/loop2-scene-art/image.mjs";
const [out,layout,view,maps,sets,crop,scale="1"]=process.argv.slice(2);const [cx,cy,w,h]=crop.split(",").map(Number),k=+scale;
const M=maps.split(","),S=sets.split(",");const cols=+(process.env.COLS??1);const n=M.length*S.length,R=Math.ceil(n/cols);
const o={width:cols*w*k,height:R*(h*k+2),data:new Uint8Array(cols*w*k*R*(h*k+2)*4).fill(255)};
let i=0;for(const m of M)for(const s of S){const p=readPicture(`.runs/author/shots/${s}/${m}-${layout}-${view}.png`);const ox=(i%cols)*w*k,oy=Math.floor(i/cols)*(h*k+2);i++;
for(let y=0;y<h*k;y++)for(let x=0;x<w*k;x++){const a=((cy+(y/k|0))*p.width+cx+(x/k|0))*4;o.data.set(p.data.subarray(a,a+4),((oy+y)*o.width+ox+x)*4);}}
writePicture(out,o);
