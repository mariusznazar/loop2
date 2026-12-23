// joins the text cells into one grid of the skill for each sheet; grid.mjs writes the PNG
import { readFileSync, writeFileSync } from "node:fs";
const PAL={A:'#141412',B:'#261a26',C:'#47280d',D:'#432341',E:'#463d35',F:'#804a1e',G:'#5f2e5c',H:'#7c6c5e',I:'#932d8b',J:'#f09a53',K:'#cbc3bc',L:'#fdfdfd',M:'#b56c30'};
for (const [f,left] of [['bodies',16],['arms',26]]) {
  const cells=readFileSync(new URL(f+'.txt',import.meta.url),'utf8').split(/^# .*\n/m).slice(1).map(t=>{
    const g=Array.from({length:64},()=>'.'.repeat(64));
    for (const l of t.trim().split('\n')) { const [y,s]=l.trim().split(' '); g[+y]=('.'.repeat(left)+s).padEnd(64,'.'); if(g[+y].length!==64) throw Error(f+l); }
    return g; });
  const rows=Array.from({length:64},(_,y)=>cells.map(c=>c[y]).join(''));
  const used=new Set(rows.join('')); used.delete('.');
  writeFileSync(new URL(f+'.grid.txt',import.meta.url),[...Object.entries(PAL).filter(([k])=>used.has(k)).map(([k,v])=>`${k} ${v}`),'---',...rows].join('\n')+'\n');
}
