import { readFileSync } from "node:fs";
import { inflateSync } from "node:zlib";
import * as chk from "../../scripts/png-check.mjs";
import { decodePng } from "../../tests/view/png-pixels.mjs";
const b = readFileSync("assets/sprites/wolf-poses.png");
let at = 8, ids = [], list = [];
while (at < b.length) { const n = b.readUInt32BE(at), t = b.toString("latin1", at+4, at+8); list.push(t+":"+n); if (t==="IDAT") ids.push(b.subarray(at+8, at+8+n)); at += 12+n; }
console.log(Object.keys(chk), list, "end", at === b.length);
const z = Buffer.concat(ids), r = inflateSync(z, { info: true });
console.log("raw", r.buffer.length, "expected", 32*(704*4+1), "zlib used", r.engine.bytesWritten, "of", z.length);
const p = decodePng("wolf-poses.png"), pal = new Set(), a = new Set(); let hidden = 0;
for (const s of ["idle","run","bite","death"]) for (const row of decodePng(`wolf-${s}.png`).pixels) for (const q of row) if (q[3]) pal.add(q.join());
let out = new Set();
for (const row of p.pixels) for (const q of row) { a.add(q[3]); if (!q[3] && (q[0]|q[1]|q[2])) hidden++; if (q[3] && !pal.has(q.join())) out.add(q.join()); }
console.log("alpha", [...a], "hidden rgb", hidden, "foreign colours", [...out], p.width, p.height);
const fr = (k, f) => decodePng(`wolf-${k}.png`).pixels.map(w => w.slice(f*64, f*64+64));
const sh = [ ["idle",0],["bite",1],["bite",2],...Array.from({length:11},(_,i)=>["poses",i])].map(([k,f])=>[k+f, fr(k,f)]);
for (const [n, f] of sh) { const bot = f[31].map((q,x)=>q[3]?x:-1).filter(x=>x>=0); console.log(n, "bottom px", bot.length, bot[0]+"-"+bot.at(-1)); }
const d = (A,B)=>{ let best=9; for(let dx=-8;dx<=8;dx++)for(let dy=-4;dy<=4;dy++){let u=0,x=0;for(let y=-4;y<36;y++)for(let i=-8;i<72;i++){const p=!!A[y]?.[i]?.[3],q=!!B[y+dy]?.[i+dx]?.[3];u+=p||q;x+=p!==q;}best=Math.min(best,x/u);}return best.toFixed(2)};
console.log("smallest silhouette difference over shifts, share of union");
console.log("      "+sh.map(s=>s[0].padStart(7)).join("")); for (const s of sh) console.log(s[0].padEnd(6)+sh.map(t=>d(s[1],t[1]).padStart(7)).join(""));
