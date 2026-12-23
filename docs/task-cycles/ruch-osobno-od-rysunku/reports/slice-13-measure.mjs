// reads the page's own canvases: the pixels of each figure against the drawings that the image asks for
import { readFileSync, writeFileSync } from "node:fs";
import { readPicture, writePicture } from "../../.claude/skills/loop2-scene-art/image.mjs";
import { figureLayers } from "./m/view/scene-figure.js";
import { ARCHETYPE_FIGURES } from "./m/sim/data/figures.js";
import { TRIAL } from "./m/drawings/trial-movement.js";
const D='.runs/executor-13/',w=JSON.parse(readFileSync(D+'walk.json','utf8'));
console.log('console',w.console,'bad',w.bad,'renderer',w.renderer,'rows',w.count,'still',w.stillSame0,w.stillSame1);
for(const s of w.sections.slice(0,3))console.log(s.name,JSON.stringify(s.rows,null,1));
const files={},pic=f=>files[f]??=readPicture(f.startsWith('pictures/')?'src/browser/drawings/'+f.slice(9):'assets/sprites/'+f);
const png=u=>{writeFileSync(D+'tmp.png',Buffer.from(u.split(',')[1],'base64'));return readPicture(D+'tmp.png')};
const crop={x:96,y:48}; // 160 x 104 about column 176, down to the frame's lower edge
const strips={};
for(const [key,cv] of Object.entries(w.shots)){const [n,i]=key.split('-');const who=['elementalMage','craftsman'][n];
 const im=TRIAL.movement.images[i==='still'?TRIAL.movement.still:Math.min(+i,12)];
 const [one,two]=cv.map(c=>png(c.url));(strips[n]??=[]).push([one,two]);
 // expected colour of each scene pixel
 const want=new Map();for(const [faces,x0] of [['right',112],['left',176]])for(const l of figureLayers(ARCHETYPE_FIGURES[who],im,TRIAL.play.things,TRIAL.things,faces)){const p=pic(l.picture.file),q=l.picture.width;
  for(let y=0;y<q;y++)for(let x=0;x<q;x++){const k=(y*p.width+l.cell*q+x)*4;if(!p.data[k+3])continue;let[a,b]=[l.mirrored?q-1-x:x,y];for(let t=0;t<l.turns;t++)[a,b]=[b,q-1-a];want.set((x0+l.x+a-crop.x)+','+(136-64+l.y+b-crop.y),[...p.data.slice(k,k+3),l.picture.file.startsWith('pict')])}}
 let block=0,uneven=0,thing=0,thingBad=0,lum=0,lumBad=0,diff12=0;const at=(p,x,y)=>[...p.data.slice((y*p.width+x)*4,(y*p.width+x)*4+3)];
 const L=c=>.3*c[0]+.59*c[1]+.11*c[2];
 for(const [k,c] of want){const [x,y]=k.split(',').map(Number);if(x<0||y<0||x>=160||y>=104){console.log('outside',key,k);continue}
  const q=[[0,0],[1,0],[0,1],[1,1]].map(([a,b])=>at(two,2*x+a,2*y+b));const d=Math.max(...[0,1,2].map(m=>Math.max(...q.map(v=>v[m]))-Math.min(...q.map(v=>v[m]))));block=Math.max(block,d);if(d>12)uneven++;
  const s=at(one,x,y);diff12=Math.max(diff12,...[0,1,2].map(m=>Math.abs(s[m]-q[0][m])));
  if(L(c)>30){lum++;if(L(s)<L(c)*.35)lumBad++}else{lum++;if(L(s)>110)lumBad++}
  if(c[3]&&(c[2]===226||c[0]===214)){thing++;if(!(c[2]===226?s[2]>s[0]+40:s[0]>s[2]+40))thingBad++}}
 console.log(who,i,'pixels',want.size,'most spread in a 2x2 block',block,'blocks>12:',uneven,'1x/2x diff',diff12,'thing pixels',thing,'wrong',thingBad,'colour misplaced',lumBad+'/'+lum);
}
for(const n in strips){for(const s of [0,1]){const z=s?1:2;const W=160*2,H=104*2,cols=5,rows=Math.ceil(strips[n].length/cols);const data=new Uint8Array(W*cols*H*rows*4);strips[n].forEach((p,i)=>{const q=p[s];for(let y=0;y<H;y++)for(let x=0;x<W;x++){const k=((y/z|0)*q.width+(x/z|0))*4;data.set(q.data.slice(k,k+4),(((i/cols|0)*H+y)*W*cols+(i%cols)*W+x)*4)}});writePicture(D+`strip-${n}-${s+1}.png`,{width:W*cols,height:H*rows,data})}}
