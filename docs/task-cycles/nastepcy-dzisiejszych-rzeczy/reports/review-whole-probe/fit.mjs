// centre kept, does each prop touch its neighbour; boxes in scene px. places from scene.ts
import {readPicture} from "../../.claude/skills/loop2-scene-art/image.mjs";
const P={fiber:[17,18],moss:[40,12],stick:[80,22],stone:[104,17],fire:[124,32],herb:[192,16],mushroom:[233,16],berry:[252,29]};
for(const l of [1,2,3]){const q={...P};for(const k of["moss","stick","berry"]){const w=readPicture(`assets/sprite-variants/things/${k}/${l}/picture.png`).width;q[k]=[P[k][0]-(w-P[k][1])/2,w]}
const s=Object.entries(q).sort((a,b)=>a[1][0]-b[1][0]);console.log(l,s.map(([k,[x,w]])=>`${k} ${x}-${x+w}`).join("  "));
for(let i=1;i<s.length;i++)if(s[i-1][1][0]+s[i-1][1][1]>s[i][1][0])console.log("  overlap",s[i-1][0],s[i][0]);}
// share of non-flame colours in first full frame, and grey levels of flame vs stone
const lum=(r,g,b)=>.2126*r+.7152*g+.0722*b;
for(const l of[1,2,3]){const p=readPicture(`assets/sprite-variants/things/campfire/${l}/full.png`),c={};for(let y=0;y<32;y++)for(let x=0;x<32;x++){const i=4*(y*p.width+x);if(p.data[i+3]){const k=[...p.data.subarray(i,i+3)].join();c[k]=(c[k]||0)+1}}console.log("fire",l,Object.entries(c).map(([k,n])=>k+" n"+n+" grey"+Math.round(.55*lum(...k.split(",")))).join(" | "))}
