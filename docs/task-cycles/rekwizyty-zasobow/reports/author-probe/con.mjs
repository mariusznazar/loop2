import {contrast,} from "../../.claude/skills/loop2-scene-art/colour.mjs";
import {readPicture,coloursOf,parseHex} from "../../.claude/skills/loop2-scene-art/image.mjs";
const dust=["#352b28","#5a3d23","#614941","#7b5536","#88673f"];
for(const f of ["dry-grass","stones","mushrooms","herb"]){
 const p=readPicture(`assets/sprites/${f}.png`);const cs=[...coloursOf(p)].map(([c,n])=>[c,n??0]);const tot=cs.reduce((a,c)=>a+c[1],0);
 console.log(f,p.width+"x"+p.height,cs.length+" colours");
 for(const d of dust){const r=cs.map(([c,n])=>[contrast(parseHex(d,"d"),parseHex(c,"c")),n]);const w=[...r].sort((a,b)=>a[0]-b[0]);let s=0,med;for(const x of w){s+=x[1];if(s>=tot/2){med=x[0];break}}
  console.log("  ",d,"min",w[0][0].toFixed(2),"median px",med.toFixed(2),"max",w.at(-1)[0].toFixed(2),"px>=1.5:",Math.round(100*r.filter(x=>x[0]>=1.5).reduce((a,x)=>a+x[1],0)/tot)+"%");}
 console.log("   colours",cs.map(c=>c.join("*")).join(" "));
}
