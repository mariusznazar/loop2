// Plants one closing import in the head copy at a time and runs the third case of the test.
import {readFileSync,writeFileSync} from "node:fs";import {spawnSync} from "node:child_process";
const S="src/browser/sim/";
const cases=[
 ["re-export star","data/skills.ts",'export * from "../branch-ranks.js";\n',true],
 ["bare import","skills.ts",'import "./branch-ranks.js";\n',true],
 ["dynamic import","skills.ts",'export const later = () => import("./branch-ranks.js");\n',true],
 ["namespace import used","skills.ts",'import * as br from "./branch-ranks.js";\nexport const z = () => br.buyBranch;\n',true],
 ["mixed type and value","skills.ts",'import { type buyBranch as T, takeBackBranch } from "./branch-ranks.js";\nexport const z = (): T | undefined => takeBackBranch as never;\n',true],
 ["export type from","skills.ts",'export type { buyBranch as T } from "./branch-ranks.js";\n',false],
 ["export {type} from","skills.ts",'export { type buyBranch as T } from "./branch-ranks.js";\n',false],
 ["text in a comment","skills.ts",'// import { buyBranch } from "./branch-ranks.js";\n',false],
];
for(const [name,f,line,expected] of cases){const p=S+f,o=readFileSync(p,"utf8");
 try{writeFileSync(p,line+o);const r=spawnSync(process.execPath,["--test","tests/sim/import-cycles.test.mjs"],{encoding:"utf8"});
  console.log(name,"| expected failure",expected,"| failed",r.status!==0,"|",(r.stdout.match(/circle: [^\n\\]*/)||[""])[0].slice(0,120));}
 finally{writeFileSync(p,o)}}
