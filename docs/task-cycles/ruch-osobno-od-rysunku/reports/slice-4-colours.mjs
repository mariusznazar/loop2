import { readPicture, coloursOf } from "../../.claude/skills/loop2-scene-art/image.mjs";
const k=f=>{const p=readPicture('assets/sprites/'+f),s=new Set();for(let i=0;i<p.data.length;i+=4){const a=p.data[i+3];if(a===0)continue;if(a!==255)throw Error('alpha '+f);s.add([...p.data.slice(i,i+3)].join())}return s};
const own=new Set(['idle','run','bend','death'].flatMap(n=>[...k(`craftsman-${n}.png`)]));
for(const f of ['craftsman-bodies.png','craftsman-arms.png']){const c=k(f);console.log(f,'colours',c.size,'outside',[...c].filter(x=>!own.has(x)).length)}
