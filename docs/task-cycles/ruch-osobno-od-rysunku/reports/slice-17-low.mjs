import { readPicture } from "../../.claude/skills/loop2-scene-art/image.mjs";
import { figureLayers } from "./m/view/scene-figure.js";
import { ARCHETYPE_FIGURES } from "./m/sim/data/figures.js";
import { TRIAL } from "./m/drawings/trial-movement.js";
for (const who of ["elementalMage","craftsman"]) console.log(who, TRIAL.movement.images.map((im)=>{let low=0;
 for(const l of figureLayers(ARCHETYPE_FIGURES[who],im,TRIAL.play.things,TRIAL.things,"right")){ if(l.picture.file.startsWith("pict"))continue; const p=readPicture("assets/sprites/"+l.picture.file),q=l.picture.width;
 for(let y=0;y<q;y++)for(let x=0;x<q;x++){if(!p.data[(y*p.width+l.cell*q+x)*4+3])continue;let[a,b]=[x,y];for(let t=0;t<l.turns;t++)[a,b]=[b,q-1-a];low=Math.max(low,l.y+b)}} return low}).join(" "));
