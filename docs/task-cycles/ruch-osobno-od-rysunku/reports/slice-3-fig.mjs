import { readPicture } from "../../.claude/skills/loop2-scene-art/image.mjs";
const B={file:"mage-bodies.png",width:64,height:64,frames:7},R={file:"mage-arms.png",width:64,height:64,frames:8};
const p=(x,y)=>({x,y});
const png=readPicture('assets/sprites/mage-bodies.png');
const box=c=>{let b={left:99,top:99,right:-1,bottom:-1};for(let y=0;y<64;y++)for(let x=0;x<64;x++)if(png.data[(y*png.width+c*64+x)*4+3]){b.left=Math.min(b.left,x);b.right=Math.max(b.right,x);b.top=Math.min(b.top,y);b.bottom=Math.max(b.bottom,y)}return b};
const t=(cell,b,n,ns,fs,nh,fh,legs)=>({picture:B,cell,points:{base:p(...b),neck:p(...n),nearShoulder:p(...ns),farShoulder:p(...fs),nearHip:p(...nh),farHip:p(...fh)},box:box(cell),...(legs?{legs:{near:{drawing:legs[0]},far:{drawing:legs[1]}}}:{})});
const w=(c,o,l)=>t(c,[32,56+o],[35,47+o],[32,49+o],[41,49+o],[30,56+o],[34,56+o],l);
const arm=c=>Object.fromEntries([['straight',0,9],['slanted',7,7],['bent',7,5],['folded',6,1]].map(([n,x,y],i)=>[n,{picture:R,cell:c+i,points:{pivot:p(30,28),hand:p(30+x,28+y)}}]));
export const FIG={drawnFacing:"right",frame:{width:64,height:64},baseColumn:33,sink:0,
 torso:{upright:[t(0,[33,56],[33,47],[30,49],[39,49],[31,56],[35,56])],
 leaning:[t(1,[33,56],[36,47],[33,49],[42,49],[31,56],[35,56]),w(3,-2,['ahead','behind']),w(4,-3,['straight','bent']),w(5,-2,['behind','ahead']),w(6,-3,['bent','straight'])],
 stooped:[t(2,[33,57],[43,49],[39,52],[46,52],[31,57],[35,57])]},
 parts:{farArm:arm(4),farLeg:null,nearLeg:null,head:null,nearArm:arm(0)}};
if(process.argv[1].endsWith('fig.mjs')) console.log(JSON.stringify(FIG,null,1));
