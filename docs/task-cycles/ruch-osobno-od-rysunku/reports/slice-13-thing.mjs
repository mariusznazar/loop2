// draws the trial's thing: two cells of 20 x 20, hanging straight down and half way between down and forward
import { writePicture } from "../../.claude/skills/loop2-scene-art/image.mjs";
const W=20,C={R:[214,58,58,255],W:[236,226,196,255],B:[52,128,226,255],O:[24,22,30,255]};
const cells=[new Map(),new Map()];const put=(n,x,y,c)=>cells[n].set(`${x},${y}`,c);
// straight: grip 9,5
for(let y=4;y<=11;y++)put(0,9,y,'W');
for(let y=1;y<=2;y++)for(let x=8;x<=10;x++)put(0,x,y,'R'); put(0,9,3,'R');
for(let y=12;y<=16;y++)for(let x=9;x<=9+16-y;x++)put(0,x,y,'B');
// slanted: grip 6,6
for(let i=4;i<=11;i++){put(1,i,i,'W');if(i<11)put(1,i+1,i,'W');}
for(const [x,y] of [[2,1],[1,2],[2,2],[3,2],[2,3],[3,3],[4,3],[3,1]])put(1,x,y,'R');
for(let x=11;x<=14;x++)for(let y=22-x;y<=x;y++)put(1,x,y,'B');
const data=new Uint8Array(2*W*W*4);
cells.forEach((m,n)=>{for(const k of [...m.keys()]){const[x,y]=k.split(',').map(Number);for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const q=`${x+a},${y+b}`;if(!m.has(q))m.set(q,'O');}}
 for(const[k,c]of m){const[x,y]=k.split(',').map(Number);if(x<0||y<0||x>=W||y>=W)throw Error(k);data.set(C[c],(y*2*W+n*W+x)*4)}
 console.log(Array.from({length:W},(_,y)=>Array.from({length:W},(_,x)=>m.get(`${x},${y}`)??'.').join('')).join('\n')+'\n')});
writePicture(process.argv[2],{width:2*W,height:W,data,pixels:data});
