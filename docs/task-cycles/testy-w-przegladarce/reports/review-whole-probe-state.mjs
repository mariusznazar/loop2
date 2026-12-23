import {pathToFileURL} from "node:url"; import {join} from "node:path";
const r=process.argv[2]; const l=p=>import(pathToFileURL(join(r,p)).href);
const {knownGame}=await l("tests/browser/known-game.mjs");
const {savedGame,...sg}=await l("dist/browser/sim/saved-game.js");
const {withSaveTime}=await l("dist/browser/sim/game.js");
const {ACTIONS}=await l("dist/browser/sim/data/actions.js");const {CONDITIONS}=await l("dist/browser/sim/data/conditions.js");const {ITEMS}=await l("dist/browser/sim/data/items.js");
console.log(Object.keys(sg));
const s=knownGame(); const rules=s.programs[0].program.groups.flatMap(g=>g.rules);
const ak=new Set(rules.map(x=>x.action.kind)); console.log("groups",s.programs[0].program.groups.map(g=>g.rules.length),"missing actions",Object.keys(ACTIONS).filter(k=>!ak.has(k)));
const js=JSON.stringify(rules); console.log("missing conditions",Object.keys(CONDITIONS).filter(k=>!js.includes('"'+k+'"')));
console.log("backpack",Object.keys(s.run.character.backpack).length,"of",Object.keys(ITEMS).length,"run",s.run.mapId);
const doc=JSON.parse(JSON.stringify(savedGame(withSaveTime(s,Date.now()))));
console.log("bytes",Buffer.byteLength(JSON.stringify(doc.game)),Object.keys(doc));
for(const n of Object.keys(sg)){ if(typeof sg[n]==="function"&&/load|read/i.test(n)){const o=sg[n](doc); console.log(n,Object.keys(o??{}),JSON.stringify(o).slice(0,150));}}
