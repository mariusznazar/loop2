// contact sheet of the trial composed by the game's figureLayers: a row of images facing right, one facing left
import { readPicture, writePicture } from "../../.claude/skills/loop2-scene-art/image.mjs";
import { figureLayers } from "./m/view/scene-figure.js";
import { ARCHETYPE_FIGURES } from "./m/sim/data/figures.js";
import { TRIAL } from "./m/drawings/trial-movement.js";
const [,,who,out,S_='4']=process.argv,S=+S_;const files={};
const pic=f=>files[f]??=readPicture(f.startsWith('pictures/')?f.replace('pictures/','src/browser/drawings/'):'assets/sprites/'+f);
const cols=7,W=64,H=56,list=['right','left'].flatMap(f=>TRIAL.movement.images.map(i=>[f,i]).concat([ [f, null] ]));
const rows=Math.ceil(list.length/cols),w=cols*W*S,h=rows*H*S,data=new Uint8Array(w*h*4);
for(let i=0;i<w*h;i++)data.set([176,190,205,255],i*4);
list.forEach(([faces,im],n)=>{const dot=(x,y,c)=>{y-=12;if(x<0||y<0||x>=W||y>=H)return;const X=(n%cols*W+x)*S,Y=((n/cols|0)*H+y)*S;for(let a=0;a<S;a++)for(let b=0;b<S;b++)data.set(c,((Y+a)*w+X+b)*4)};
 for(let x=0;x<W;x++)dot(x,64,[120,130,150,255]);
 if(!im)return;
 const ls=figureLayers(ARCHETYPE_FIGURES[who],im,TRIAL.play.things,TRIAL.things,faces);
 for(const l of ls){const p=pic(l.picture.file),q=l.picture.width;for(let y=0;y<q;y++)for(let x=0;x<q;x++){const i=(y*p.width+l.cell*q+x)*4;if(!p.data[i+3])continue;let[a,b]=[l.mirrored?q-1-x:x,y];for(let t=0;t<l.turns;t++)[a,b]=[b,q-1-a];dot(l.x+a,l.y+b,p.data.slice(i,i+4))}}
});
writePicture(out,{width:w,height:h,data});
