import { readPicture } from "../../.claude/skills/loop2-scene-art/image.mjs";
const B={file:"craftsman-bodies.png",width:64,height:64,frames:7},R={file:"craftsman-arms.png",width:64,height:64,frames:8};
const p=(x,y)=>({x,y});
const png=readPicture('assets/sprites/craftsman-bodies.png');
const box=c=>{let b={left:99,top:99,right:-1,bottom:-1};for(let y=0;y<64;y++)for(let x=0;x<64;x++)if(png.data[(y*png.width+c*64+x)*4+3]){b.left=Math.min(b.left,x);b.right=Math.max(b.right,x);b.top=Math.min(b.top,y);b.bottom=Math.max(b.bottom,y)}return b};
const t=(cell,b,n,ns,fs,nh,fh,legs)=>({picture:B,cell,points:{base:p(...b),neck:p(...n),nearShoulder:p(...ns),farShoulder:p(...fs),nearHip:p(...nh),farHip:p(...fh)},box:box(cell),...(legs?{legs:{near:{drawing:legs[0]},far:{drawing:legs[1]}}}:{})});
const w=(c,l)=>t(c,[32,56],[35,47],[32,49],[39,49],[30,56],[34,56],l);
const arm=c=>Object.fromEntries([['straight',0,7],['slanted',5,5],['bent',6,4],['folded',5,0]].map(([n,x,y],i)=>[n,{picture:R,cell:c+i,points:{pivot:p(30,28),hand:p(30+x,28+y)}}]));
export const FIG={drawnFacing:"right",frame:{width:64,height:64},baseColumn:32,sink:0,
 torso:{upright:[t(0,[32,56],[32,47],[29,49],[37,49],[30,56],[34,56])],
 leaning:[w(1),w(3,['ahead','behind']),w(4,['straight','bent']),w(5,['behind','ahead']),w(6,['bent','straight'])],
 stooped:[t(2,[32,57],[42,55],[36,54],[39,54],[30,57],[34,57])]},
 parts:{farArm:arm(4),farLeg:null,nearLeg:null,head:null,nearArm:arm(0)}};
if(process.argv[1].endsWith('fig.mjs')) console.log(JSON.stringify(FIG,null,1));
