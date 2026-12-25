// pixels of each item seen in the standing and running frames, beside every other layer of a full outfit
import { readFigure } from "../../../../scripts/mage-materials.mjs";
import { joinFigure } from "../../../../scripts/mage-sprites.mjs";
const eq=(a,b,i)=>a[i]===b[i]&&a[i+1]===b[i+1]&&a[i+2]===b[i+2]&&a[i+3]===b[i+3];
for (const c of ["mage","craftsman"]) for (const t of ["start-torso","fiber-tunic","leather-tunic","fur-tunic"]) for (const it of ["hide-shield","hide-carrier"]) {
 const fig=readFigure(`assets/sprite-sources/${c}`); const base=["body","start-legs",t,"start-head"];
 const w=joinFigure(fig,it==="hide-shield"?[it,...base]:[...base,it]).sheets, n=joinFigure(fig,base).sheets;
 const out={}; for(const s of ["idle","run","death"]){out[s]=[];for(let f=0;f<w[s].width/64;f++){let seen=0,past=0;for(let y=0;y<64;y++)for(let x=0;x<64;x++){const i=(y*w[s].width+f*64+x)*4;if(!eq(w[s].data,n[s].data,i)){seen++;if(!n[s].data[i+3])past++;}}out[s].push(seen+"/"+past);}}
 console.log(c,t,it,JSON.stringify(out)); }
