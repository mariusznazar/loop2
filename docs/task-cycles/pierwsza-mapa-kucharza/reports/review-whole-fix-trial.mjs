import {readFileSync as r,writeFileSync as w} from "node:fs"; import {spawnSync} from "node:child_process";
const D="dist/browser/";
const T=[
 ["price at the bare cell of Nakarm",D+"sim/action-price.js",/(const own = )priceOfKind\(kind, target, skills, held\)/,'$1(kind==="feed"&&target===undefined?{pieces:[{item:"berry",count:1}]}:priceOfKind(kind, target, skills, held))',["sim/feed","sim/action-targets","view/rule-picks","view/rule-pick-view","view/rule-editor","view/program-editor","view/knowledge-card-facts"]],
 ["5 wedrowcy out of the tile table",D+"view/tile-table.js",/\bfed\b/g,"notFed",["view/fed-terrain"]],
 ["9 unit",D+"sim/data/conditions.js",/(fedSatietyBelow: \{[\s\S]*?unit: )"%"/,'$1"pkt"',["view/rule-editor","view/rule-picks"]],
 ["9 first number",D+"sim/data/conditions.js",/(fedSatietyBelow: \{[\s\S]*?)\b50\b/,'$140',["view/rule-picks"]],
 ["10 event for any action",D+"sim/run.js",/action\.kind === "feed" && /,'',["sim/feed-skill"]],
 ["11 no-dish check off",D+"sim/data/map-checks.js",null,null,["sim/map-recipe"]],
 ["12 hunger threshold",D+"sim/fed.js",/satiety < BALANCE\.body\.starvingBelow/,"satiety <= BALANCE.body.starvingBelow",["sim/fed","view/scene-fed","view/fed-row"]],
];
for(const [n,f,a,b,t] of T){ const o=r(f,"utf8"); if(!a){console.log(n,"skipped",/no dish/.test(o));continue;}
 const c=o.replace(a,b); if(c===o){console.log(n,"NO CHANGE");continue;}
 w(f,c); try{ const x=spawnSync(process.execPath,["--test","--test-concurrency=2",...t.map(y=>`tests/${y}.test.mjs`)],{encoding:"utf8"}); const s=x.stdout; console.log(n,"|",/pass (\d+)/.exec(s)?.[0],/fail (\d+)/.exec(s)?.[0],[...new Set([...s.matchAll(/✖ ([^\n(]{5,110})/g)].map(m=>m[1]))].slice(0,4).join(" || ")); } finally { w(f,o);} }
