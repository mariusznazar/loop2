// random programs whose fights have N turns; keeps a set covering every action at each turn length
import { make, r, st, A, NE, OH, HB, HAS, EMPTY, WEAPONS, line } from "./lib.mjs";
import { writeFileSync } from "node:fs";
let seed=+process.argv[2]||7; const rnd=()=>(seed=(seed*1103515245+12345)%2147483648)/2147483648; const pick=a=>a[Math.floor(rnd()*a.length)];
const mage=["kick","dodge","spark","gust","gale","ember","frost",{kind:"pressure",item:"bandage"},{kind:"pressure",item:"poultice"},...WEAPONS.map(st),{kind:"equip",item:"hideShield"}];
const maps={forestLair:"bear",forestRavine:"fox",forestDeep:"wolf"};
// [label, pace, N]
const want=[ ["T161",2,14],["T118",2,19],["T205",2,11] ];
const key={}; let id=0;
for(const [label,pace,N] of want){
  const covered=new Set(); let kept=[];
  for(let i=0;i<30000&&covered.size<14&&kept.length<4;i++){
    const rules=[]; for(let k=0;k<5;k++) rules.push(r(pick([OH(15+rnd()*85|0),NE(20+rnd()*80|0),HB(30+rnd()*70|0)]),pick(mage))); rules.push(r(A,pick(mage)));
    let o; try{o=make("x",{map:pick(Object.keys(maps)),rules,pace});}catch{continue}
    if(!o.ok||o.kind!=="turns"||o.turns.length!==N||o.events.includes("streakLost")&&false) continue;
    const acts=o.turns.map(e=>(e.characterAction?.action.kind??"none")+":"+(e.characterAction?.action.item??""));
    if(acts.filter(a=>!covered.has(a)).length<2) continue;
    acts.forEach(a=>covered.add(a)); const name="b"+String(++id).padStart(2,"0"); make(name,{map:o.at.run.mapId,rules,pace,write:true}); kept.push(name);
    key[name]={label,pace,N,map:o.at.run.mapId,turns:o.turns.map(line)};
  }
  console.log(label,kept.join(),covered.size);
}
writeFileSync(".runs/executor-28/KEY.json",JSON.stringify(key,null,1));
