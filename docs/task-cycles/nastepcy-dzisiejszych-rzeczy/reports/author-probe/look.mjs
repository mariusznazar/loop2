// Lays the variants beside the present pictures, on given grounds, enlarged.
import {readPicture,writePicture} from "../../.claude/skills/loop2-scene-art/image.mjs";
const V="assets/sprite-variants/things/",S="assets/sprites/";
const sets={stick:[S+"sticks.png",...[1,2,3].map(n=>V+`stick/${n}/picture.png`)],berry:[S+"berry-bush.png",...[1,2,3].map(n=>V+`berry/${n}/picture.png`)],moss:[S+"moss.png",...[1,2,3].map(n=>V+`moss/${n}/picture.png`)]};
export function sheet(out,items,w,h,k,bg){const o={width:w*k,height:h*k,data:new Uint8Array(w*k*h*k*4)};
  const px=Array.from({length:h},(_,y)=>Array.from({length:w},(_,x)=>bg(x,y)));
  for(const {file,x,y,f=0,n=1,grey} of items){const p=readPicture(file),fw=p.width/n;for(let b=0;b<p.height;b++)for(let a=0;a<fw;a++){const i=(b*p.width+a+f*fw)*4;if(p.data[i+3]&&px[y+b]&&x+a<w){let c=[...p.data.subarray(i,i+3)];if(grey){const g=.55*(.2126*c[0]+.7152*c[1]+.0722*c[2]);c=[g,g,g];}px[y+b][x+a]=c;}}}
  for(let y=0;y<h*k;y++)for(let x=0;x<w*k;x++){o.data.set([...px[y/k|0][x/k|0],255],(y*w*k+x)*4);}writePicture(out,o);}
const grounds=[[188,202,230],[170,140,84],[156,108,90],[134,128,122]];
const bg=(cw)=>(x)=>grounds[Math.min(3,x/cw|0)];
const it=[];
grounds.forEach((_,gi)=>{let y=2;for(const [k,l] of Object.entries(sets)){l.forEach((file,i)=>it.push({file,x:gi*66+2+(i%2)*32,y:y+(i/2|0)*(k==="berry"?29:16)}));y+=k==="berry"?58:32;}});
sheet(".runs/author/props.png",it,264,124,5,bg(66));
const fr=[];const fs=[[S+"fire.png",S+"fire-small.png"],...[1,2,3].map(n=>[V+`campfire/${n}/full.png`,V+`campfire/${n}/low.png`])];
fs.forEach(([a,b],r)=>{for(let f=0;f<4;f++){fr.push({file:a,x:f*33+1,y:r*33+1,f,n:4},{file:b,x:134+f*33,y:r*33+1,f,n:4});}fr.push({file:a,x:267,y:r*33+1,f:0,n:4,grey:true});});
sheet(".runs/author/fires.png",fr,300,134,5,()=>grounds[0]);
const du=[];[[S+"dust.png",8],[V+"dust/1/picture.png",8],[V+"dust/2/picture.png",6],[V+"dust/3/picture.png",7]].forEach(([file,n],r)=>{for(let f=0;f<n;f++)du.push({file,x:f*18+1,y:r*17+1,f,n},{file,x:146+f*18,y:r*17+1,f,n});});
sheet(".runs/author/dusts.png",du,290,70,5,(x)=>grounds[x<145?0:2]);
