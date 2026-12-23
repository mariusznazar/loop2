// prints every drawing, turn and field of the spec's decision 8 as the trial uses it
import { TRIAL } from "./m/drawings/trial-movement.js";
import { PART_KINDS } from "./m/sim/data/figure-parts.js";
import { ARCHETYPE_FIGURES } from "./m/sim/data/figures.js";
import { lackedDrawings } from "./m/view/scene-figure.js";
import { readPicture, pixelAt } from "../../.claude/skills/loop2-scene-art/image.mjs";
const { movement: m, things, play } = TRIAL, I = m.images; let bad=0;
const say=(what,ok,v)=>{if(!ok)bad++;console.log(ok?'used   ':'MISSING',what,v)};
const used=(p,k)=>I.flatMap((im,i)=>k(im.parts[p])?[i]:[]);
for(const [p,k] of [['torso','torso'],['head','head'],['nearArm','arm'],['farArm','arm']])for(const d of PART_KINDS[k].drawings){const at=used(p,x=>x.drawing===d);say(`${p} ${d}`,at.length,'images '+at)}
for(const [n,f] of [['ahead','behind'],['straight','bent'],['behind','ahead'],['bent','straight'],['bent','bent']]){const at=I.flatMap(({parts:q},i)=>q.nearLeg.drawing===n&&q.farLeg.drawing===f?[i]:[]);say(`legs ${n}/${f}`,at.length,'images '+at)}
for(const p of ['nearArm','farArm'])for(const t of [0,1,2,3]){const at=used(p,x=>(x.turns??0)===t);say(`${p} turned ${t}`,at.length,'images '+at)}
for(const p of ['torso','head','nearLeg','farLeg']){const at=used(p,x=>x.turns);say(`${p} turned`,at.length,'images '+at)}
for(const d of ['straight','slanted'])for(const t of [0,1,2,3]){const at=I.flatMap((im,i)=>im.things?.near?.drawing===d&&(im.things.near.turns??0)===t?[i]:[]);say(`thing ${d} turned ${t}`,at.length,'images '+at)}
say('image with the thing gone',I.filter(i=>!i.things?.near).length===1,I.findIndex(i=>!i.things?.near));
say('far hand empty',!('far' in m.holds)&&I.every(i=>!i.things?.far),JSON.stringify(m.holds)+' play '+JSON.stringify(play));
say('lengths differ',new Set(I.map(i=>i.beats??1)).size>1,I.map(i=>i.beats??1)+' x '+m.beatMs+' ms');
say('shift',I.some(i=>i.shift),JSON.stringify(I.find(i=>i.shift)?.shift));
say('far arm before the torso',I.some(i=>i.order&&i.order.indexOf('farArm')>i.order.indexOf('torso')),I.findIndex(i=>i.order));
say('when both',m.when==='both',m.when);say('plays once',m.repeats===false,m.repeats);say('still neither first nor last',m.still>0&&m.still<I.length-1,m.still);
for(const [n,f] of Object.entries(ARCHETYPE_FIGURES))say('nothing lacked by '+n,lackedDrawings(f,m,play.things,things).length===0,'');
const {picture,straight,slanted}=things.trial,p=readPicture('src/browser/drawings/trial-thing.png');
say('picture size',p.width===picture.width*picture.frames&&p.height===picture.height,p.width+'x'+p.height);
for(const c of [straight,slanted])say('grip of cell '+c.cell+' on a filled pixel',pixelAt(p,c.cell*20+c.grip.x,c.grip.y)[3]===255,'');
console.log('missing:',bad);
