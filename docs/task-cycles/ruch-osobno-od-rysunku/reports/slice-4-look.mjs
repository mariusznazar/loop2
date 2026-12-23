// composes figures of the figure data given below, enlarged, on the colour of snow, beside the idle frame
import { readPicture, writePicture } from "../../.claude/skills/loop2-scene-art/image.mjs";
import { FIG } from "./fig.mjs";
import { figureLayers } from "../../dist/browser/view/scene-figure.js";
const S=+(process.argv[3]??6), out=process.argv[2], set=process.argv[4]??'all';
const files={}; const pic=f=>files[f]??=readPicture(f.includes('/')?f:'assets/sprites/'+f);
const px=(p,x,y)=>{const i=(y*p.width+x)*4;return p.data?p.data.slice(i,i+4):p.pixels.slice(i,i+4)};
const A=(d,t=0)=>({drawing:d,turns:t});
const im=(torso,near,far,nl=A('straight'),fl=A('straight'))=>({parts:{torso:A(torso),nearArm:near,farArm:far,nearLeg:nl,farLeg:fl,head:A('level')}});
const sets={
 arms:[null,im('upright',A('straight'),A('straight')),im('upright',A('slanted'),A('slanted')),im('upright',A('bent'),A('bent')),im('upright',A('folded'),A('folded')),im('leaning',A('straight',1),A('bent')),im('leaning',A('slanted',1),A('slanted')),im('leaning',A('bent',1),A('straight',1)),im('stooped',A('straight'),A('slanted')),im('stooped',A('slanted'),A('straight'))],
 bodies:['upright','leaning','stooped'].map(t=>({parts:{torso:A(t),nearLeg:A('straight'),farLeg:A('straight'),head:A('level')},bare:1})).concat([['ahead','behind'],['straight','bent'],['behind','ahead'],['bent','straight']].map(([n,f])=>({parts:{torso:A('leaning'),nearLeg:A(n),farLeg:A(f),head:A('level')},bare:1}))),
 walk:[null,...[['ahead','behind',3],['straight','bent',0],['behind','ahead',0],['bent','straight',0]].map(([n,f,t])=>im('leaning',A('slanted',t),A(t?'slanted':'bent'),A(n),A(f)))],
};
const list=sets[set]; const cols=Math.min(5,list.length), W=50,H=46, rows=Math.ceil(list.length/cols);
const w=cols*W*S,h=rows*H*S, data=new Uint8Array(w*h*4);
for(let i=0;i<w*h;i++) data.set([176,190,205,255],i*4);
const dot=(n,x,y,c)=>{x-=8;y-=20;if(x<0||y<0||x>=W||y>=H)return;const X=(n%cols*W+x)*S,Y=((n/cols|0)*H+y)*S;for(let a=0;a<S;a++)for(let b=0;b<S;b++)data.set(c,((Y+a)*w+X+b)*4)};
list.forEach((m,n)=>{
  const layers=m===null?[{picture:{file:'craftsman-idle.png',width:64,height:64},cell:0,x:0,y:0,turns:0,mirrored:false}]:figureLayers(m.bare?{...FIG,parts:{...FIG.parts,nearArm:null,farArm:null}}:FIG,m,{}, {},'right');
  if(!layers) throw Error('lacks '+n);
  for(const l of layers){const p=pic(l.picture.file),q=l.picture.width;for(let y=0;y<q;y++)for(let x=0;x<q;x++){const c=px(p,l.cell*q+x,y);if(!c[3])continue;let[a,b]=[x,y];for(let t=0;t<l.turns;t++)[a,b]=[b,q-1-a];dot(n,l.x+a,l.y+b,c)}}
});
writePicture(out,{width:w,height:h,data,pixels:data});
