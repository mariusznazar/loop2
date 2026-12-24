import { readPicture } from "../../.claude/skills/loop2-scene-art/image.mjs";
const a=readPicture("assets/sprites/berry-bush.png");
for(const l of [1,2,3]){const b=readPicture("assets/sprite-variants/things/berry/"+l+"/picture.png");const L=(p,x,y)=>{if(x>=p.width||y>=p.height)return " ";const i=4*(y*p.width+x);if(!p.data[i+3])return " ";const v=0.2*p.data[i]+0.7*p.data[i+1]+0.1*p.data[i+2];return "#x+:."[Math.min(4,Math.floor(v/40))]};
console.log("today | variant",l);for(let y=0;y<27;y++){let s="";for(let x=0;x<31;x++)s+=L(a,x,y);s+=" | ";for(let x=0;x<31;x++)s+=L(b,x,y);console.log(s)}}
