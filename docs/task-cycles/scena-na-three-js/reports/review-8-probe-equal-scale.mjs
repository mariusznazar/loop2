import {readPicture,coloursOf} from "../../../../.claude/skills/loop2-scene-art/image.mjs";
import {SCENE_FOREST} from "../../../../dist/browser/sim/data/scene-landscape.js";
import {treeSize} from "../../../../dist/browser/view/scene-depth.js";
// equal scale: which column of the source each frame column takes, for each tree
for(const t of SCENE_FOREST){const w=t.picture.width,z=treeSize(t.picture,t.y,"equal"),l=t.x-z.width/2,c=[];
for(let x=0;x<336;x++){const a=(x+.5-l)/z.width;if(a<0||a>=1)continue;c.push(Math.floor(a*w));}
const dup=c.filter((v,i)=>c.indexOf(v)!==i),miss=[...Array(w).keys()].filter(v=>!c.includes(v));
if(dup.length||miss.length)console.log(t.picture.file,t.x,t.y,"duplicated",dup.join(),"missing",miss.join());}
const s=readPicture(".runs/task-cycles/scena-na-three-js/reports/(a screenshot, designer-forest-wall-still-336x152, not kept in the record)");
console.log(s.width,s.height,[...s.data.subarray(0,4)]);
const f=readPicture("assets/sprites/forest-scene.png");let d=0;for(let i=0;i<f.data.length;i+=4)if(f.data[i]!==s.data[i]||f.data[i+1]!==s.data[i+1]||f.data[i+2]!==s.data[i+2])d++;console.log("pixels unlike designer still",d);
