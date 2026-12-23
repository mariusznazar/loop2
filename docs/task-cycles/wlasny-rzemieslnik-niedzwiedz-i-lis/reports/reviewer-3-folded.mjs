// Run from the worktree root. Prints folded arms as text (B body, K kaftan, H hand point) and where hand points fall in the kaftan, craftsman 1 and mage 2.
import { pathToFileURL } from "node:url"; import { join } from "node:path";
const imp = (p) => import(pathToFileURL(join(process.cwd(), p)).href);
const { readFigure } = await imp("scripts/mage-materials.mjs");
for (const m of ["craftsman-1", "craftsman-2", "mage-2"]) { const f = readFigure(`assets/sprite-sources/${m}`);
  for (const d of ["straight","slanted","bent","folded"]) { const g = f.drawings.get("nearArm").get(d), [hx,hy]=g.points.hand; const {width:w,height:h}=g.layers.body; const on=(l,x,y)=>g.layers[l].data[(y*w+x)*4+3]; console.log(m,d,"kaftan over hand point:",!!on("kaftan",hx,hy),"hand",hx-g.points.pivot[0],hy-g.points.pivot[1]);
    if (d==="folded") for (let y=0;y<h;y++){let r="";for(let x=0;x<w;x++)r+=x===hx&&y===hy?"H":on("kaftan",x,y)?"K":on("start",x,y)?"s":on("body",x,y)?"B":".";if(/[^.]/.test(r))console.log(r)} }
}
