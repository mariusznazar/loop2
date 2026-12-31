import assert from "node:assert/strict";
import {carriedSave} from "./head/dist/browser/sim/carried-save.js";
for(const v of [44,45,46]){
 const doc=(await import(`./head/tests/sim/carried-document-${v}.mjs`))[`DOCUMENT_OF_${v}`];
 const d=structuredClone(doc),r=d.game.run,m=r.minute;
 const active={creatureId:"wolf",attackMinute:m,resolveMinute:m+5};
 r.current=null;r.activeCombat=active;r.lastCombat={...active,result:null};
 const a=carriedSave(d,1760000100000);
 assert.deepEqual(a,carriedSave(doc,1760000100000));
 console.log(v,a.report.outingEnded,a.state.run,JSON.stringify(a.report.lost));
}
