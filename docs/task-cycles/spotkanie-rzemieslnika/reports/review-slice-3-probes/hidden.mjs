import {readPicture} from "../../.claude/skills/loop2-scene-art/image.mjs";
for(const f of ["idle","run","bend","death"].flatMap(k=>[`assets/sprite-sources/craftsman/outfit-${k}.png`,`assets/sprites/craftsman-${k}.png`])){const p=readPicture(f);let h=0;for(let i=0;i<p.data.length;i+=4)if(!p.data[i+3]&&(p.data[i]|p.data[i+1]|p.data[i+2]))h++;console.log(f,"hidden colour under transparent:",h)}
