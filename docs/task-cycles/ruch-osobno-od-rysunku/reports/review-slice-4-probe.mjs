import { readFileSync } from "node:fs"; import { inflateSync, crc32 } from "node:zlib";
import { decodePng } from "../../tests/view/png-pixels.mjs";
import { ARCHETYPE_FIGURES } from "../../dist/browser/sim/data/figures.js";
import { figureLayers } from "../../dist/browser/view/scene-figure.js";
import { writePicture } from "../../.claude/skills/loop2-scene-art/image.mjs";
const hex=p=>'#'+p.slice(0,3).map(v=>v.toString(16).padStart(2,'0')).join('');
const own={};
for(const s of ['idle','run','bend','death'])for(const r of decodePng(`craftsman-${s}.png`).pixels)for(const p of r)if(p[3])(own[hex(p)]??=new Set).add(s);
for(const f of ['craftsman-bodies.png','craftsman-arms.png']){
  const b=readFileSync('assets/sprites/'+f);let at=8,out=[],idat=[];
  while(at<b.length){const n=b.readUInt32BE(at),t=b.toString('latin1',at+4,at+8);out.push(t+':'+n+':'+(crc32(b.subarray(at+4,at+8+n))===b.readUInt32BE(at+8+n)?'crc ok':'CRC BAD'));if(t==='IDAT')idat.push(b.subarray(at+8,at+8+n));at+=12+n}
  const raw=inflateSync(Buffer.concat(idat));const g=decodePng(f);
  console.log(f,b.length,out.join(' '),'end',at===b.length,'raw',raw.length,'expected',(g.width*4+1)*g.height,g.width,g.height);
  let hidden=0,part=0;for(const r of g.pixels)for(const p of r){if(p[3]===0&&(p[0]||p[1]||p[2]))hidden++;if(p[3]&&p[3]<255)part++}
  console.log(' rgb under transparent',hidden,'partial',part);
  for(let c=0;c<g.width/64;c++){const m={},pts=new Set;for(let y=0;y<64;y++)for(let x=0;x<64;x++){const p=g.pixels[y][c*64+x];if(p[3]){m[hex(p)]=(m[hex(p)]??0)+1;pts.add(y*64+x)}}
   let comps=0;const seen=new Set;for(const s of pts){if(seen.has(s))continue;comps++;const q=[s];seen.add(s);while(q.length){const k=q.pop();for(const d of[-65,-64,-63,-1,1,63,64,65])if(pts.has(k+d)&&!seen.has(k+d)){seen.add(k+d);q.push(k+d)}}}
   console.log(' cell',c,'pieces',comps,JSON.stringify(m),'foreign',Object.keys(m).filter(k=>!own[k]))}
}
const A=decodePng('craftsman-arms.png');const key={};let ch='a'.charCodeAt(0);
for(let c=0;c<8;c++){console.log('arm',c);const F=ARCHETYPE_FIGURES.craftsman.parts[c<4?'nearArm':'farArm'];const pt=Object.values(F)[c%4].points;
 for(let y=22;y<43;y++){let s='';for(let x=22;x<46;x++){const p=A.pixels[y][c*64+x];const h=hex(p);let l=p[3]?(key[h]??=String.fromCharCode(ch++)):'.';if(x===pt.hand.x&&y===pt.hand.y)l='X';if(x===pt.pivot.x&&y===pt.pivot.y)l='O';s+=l}if(/[^.]/.test(s))console.log(s)}}
console.log(key);
const F=ARCHETYPE_FIGURES.craftsman,D=(d,t=0)=>({drawing:d,turns:t});
const im=(t,tt,n,f,nl=D('straight'),fl=D('straight'))=>({parts:{torso:D(t,tt),head:D('level'),nearArm:n,farArm:f,nearLeg:nl,farLeg:fl}});
const st=['straight','slanted','bent','folded'];
const L=[...st.map(s=>[im('upright',0,D(s),D(s,1))]),...st.map(s=>[im('leaning',0,D(s),D(s))]),...st.map(s=>[im('stooped',0,D(s),D(s,1))]),
 [im('upright',0,D('straight',2),D('straight',3))],[im('upright',0,D('slanted',1),D('slanted',3)),'left'],[im('upright',1,D('straight',1),D('straight',1),D('straight',1),D('straight',1))],[im('leaning',0,D('slanted',3),D('slanted'),D('ahead'),D('behind')),'left']];
const W=70,H=70,S=5,C=4,R=4,w=W*C*S,h=H*R*S,data=new Uint8Array(w*h*4);for(let i=0;i<w*h;i++)data.set([176,190,205,255],i*4);
L.forEach(([m,face='right'],n)=>{for(const l of figureLayers(F,m,{},{},face)){const g=decodePng(l.picture.file);for(let y=0;y<64;y++)for(let x=0;x<64;x++){const p=g.pixels[y][l.cell*64+x];if(!p[3])continue;let a=l.mirrored?63-x:x,b=y;for(let t=0;t<l.turns;t++)[a,b]=[b,63-a];const X=a+l.x+3,Y=b+l.y+3;if(X<0||Y<0||X>=W||Y>=H)continue;for(let i=0;i<S;i++)for(let j=0;j<S;j++)data.set(p,((((n/C|0)*H+Y)*S+j)*w+((n%C)*W+X)*S+i)*4)}}});
writePicture('.runs/review-slice-4/look.png',{width:w,height:h,data});
