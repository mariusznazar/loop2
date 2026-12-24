import {readFileSync} from "node:fs";
const lin=v=>{v/=255;return v<=0.04045?v/12.92:((v+0.055)/1.055)**2.4};
const L=h=>.2126*lin(parseInt(h.slice(1,3),16))+.7152*lin(parseInt(h.slice(3,5),16))+.0722*lin(parseInt(h.slice(5,7),16));
const o=L("#234756"),f=L("#f3fbff");
console.log("outline 3:1 from L >=",3*(o+.05)-.05,"fill 3:1 up to L <=",(f+.05)/3-.05);
const src=readFileSync("src/browser/sim/data/scene-landscape.ts","utf8");
const size={pineLow:[45,47],pineLow2:[45,47],pineTall:[37,76],pineTall2:[37,76],treeSnow:[26,46],saplingSnow:[16,34]};
const trees=[...src.matchAll(/SCENE_TREE_PICTURES\.(\w+), x: (\d+), y: (\d+)/g)].map(m=>({p:m[1],x:+m[2],y:+m[3]}));
console.log("trees",trees.length,"max line",Math.max(...trees.map(t=>t.y)));
for(const eq of [false,true]) for(const t of trees){const s=eq?1:2*(t.y-80)/56;const w=size[t.p][0]*s,h=size[t.p][1]*s;
 const b=[t.x-w/2,t.x+w/2,t.y-h,t.y]; if(b[0]<0||b[1]>336||b[2]<=0) console.log("leaves frame",eq,t,b);
 if(b[0]<249&&b[1]>104&&b[3]>113) console.log("specks",eq,t,b);}
const taken=[[40,52],[80,102],[124,156],[252,281]];let at=16,n=0;for(const [a,b] of [...taken,[320,320]]){n+=Math.floor((a-at)/29);console.log("gap",at,a,a-at);at=b}
console.log("further places of 29 px beside today's three:",n);
const code=readFileSync("src/browser/sim/data/maps.ts","utf8").replace(/\/\*[\s\S]*?\*\//g,"").replace(/^\s*\/\/.*$/gm,"").split("\n").filter(l=>l.trim());
console.log("maps.ts code lines",code.length);
