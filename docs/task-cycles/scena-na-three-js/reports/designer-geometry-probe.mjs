import { readPicture, writePicture } from "../../../../.claude/skills/loop2-scene-art/image.mjs";
const dir = "(the predecessor game's repository)/public/sprites/";
const pic = {};
for (const n of ["pine_low","pine_low2","pine_tall","pine_tall2","tree_snow","sap_snow","ground"]) pic[n] = readPicture(dir + n + ".png");
const W = 336, H = 152, G = 136;
// name, foot x, foot line
const T = [
 ["pine_low",60,48],["tree_snow",100,50],["pine_low2",150,49],["pine_low",205,48],["tree_snow",240,51],["pine_low2",290,49],["sap_snow",332-12,40],["sap_snow",180,47],
 ["pine_low2",30,66],["pine_low",120,64],["tree_snow",172,66],["pine_low",228,65],["pine_low2",272,67],["pine_low",312,64],
 ["pine_tall2",20,84],["pine_low",72,82],["tree_snow",96,84],["pine_tall",128,82],["pine_low2",190,80],["pine_tall2",252,83],["tree_snow",292,82],["pine_low",213,84],
 ["pine_low2",50,100],["sap_snow",88,99],["pine_low",150,97],["sap_snow",176,99],["tree_snow",222,98],["pine_tall",308,102],["pine_low2",280,97],
 ["pine_low",24,116],["tree_snow",322,120]];
const props = { moss:[40,128,12,9], stick:[80,132,22,13], fire:[124,132,32,32], berry:[252,122,29,27] };
const box = ([n,x,l],s) => { const w=pic[n].width*s,h=pic[n].height*s; return [x-w/2,l-h,x+w/2,l]; };
const hit=(a,b)=>a[0]<b[2]&&b[0]<a[2]&&a[1]<b[3]&&b[1]<a[3];
for (const mode of ["perspective","equal"]) {
  const s = (l) => mode === "equal" ? 1 : l / G;
  const out = { width: W, height: H, data: Buffer.alloc(W*H*4) };
  for (let y=0;y<H;y++) for (let x=0;x<W;x++) {
    const l=y+.5, k=s(l); const u = mode==="equal"?x:(x+.5-168)/k+168, v = mode==="equal"?y:G-(G*(G/l-1));
    const tx=((Math.floor(u)%32)+32)%32, ty=((Math.floor(v)%32)+32)%32;
    Buffer.from(pic.ground.data.buffer,pic.ground.data.byteOffset,pic.ground.data.length).copy(out.data,(y*W+x)*4,(ty*32+tx)*4,(ty*32+tx)*4+4);
  }
  const seen = new Int16Array(W*H).fill(-1);
  T.map((t,i)=>[t,i]).sort((a,b)=>a[0][2]-b[0][2]).forEach(([t,i])=>{
    const p=pic[t[0]],k=s(t[2]),b=box(t,k);
    if(b[0]<0||b[1]<0||b[2]>W) console.log(mode,"outside",t,b.map(Math.round));
    for(const [n,q] of Object.entries(props)){const pb=[q[0],q[1]-q[3],q[0]+q[2],q[1]]; if(t[2]>=q[1]&&hit(b,pb)) console.log(mode,"covers",n,t);}
    if(hit(b,[104,103,248,136])) console.log(mode,"in clearing",t);
    for(let y=Math.max(0,Math.round(b[1]));y<Math.round(b[3]);y++)for(let x=Math.max(0,Math.round(b[0]));x<Math.min(W,Math.round(b[2]));x++){
      const px=Math.min(p.width-1,Math.floor((x+.5-b[0])/k)),py=Math.min(p.height-1,Math.max(0,Math.floor((y+.5-b[1])/k)));const o=(py*p.width+px)*4;
      if(p.data[o+3]<128)continue; Buffer.from(p.data.buffer,p.data.byteOffset,p.data.length).copy(out.data,(y*W+x)*4,o,o+4); seen[y*W+x]=i;}
  });
  const left=T.map((t,i)=>{let c=0;for(const v of seen)if(v===i)c++;const p=pic[t[0]];let o=0;for(let j=3;j<p.data.length;j+=4)if(p.data[j]>=128)o++;return c/(o*s(t[2])**2);}); console.log(mode,"least visible shares",T.map((t,i)=>[left[i].toFixed(2),...t].join(" ")).sort().slice(0,5));
  writePicture(".runs/task-cycles/scena-na-three-js/reports/designer-geometry-"+mode+".png",out);
}
