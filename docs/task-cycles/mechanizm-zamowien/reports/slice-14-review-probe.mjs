import {loadSavedGame,savedGame} from "../../dist/browser/sim/saved-game.js";
import {carriedSave} from "../../dist/browser/sim/carried-save.js";
import {DOCUMENT} from "../../tests/sim/saved-game-fixture.mjs";
import {DOCUMENT_OF_27} from "../../tests/sim/carried-documents.mjs";
const N=1760000100000;
const c=(d)=>{try{const l=loadSavedGame(d);let r=l.ok?"ok":l.reason;if(!l.ok){const a=carriedSave(d,N);r+=" -> "+a.kind+(a.state?" rescued="+a.report.rescued+" gate="+loadSavedGame(savedGame(a.state)).ok+" mark="+JSON.stringify(a.state).includes("madeHere"):"");}return r}catch(e){return "THROW "+e.message}};
const own=(v,g=DOCUMENT.game)=>({version:v,game:structuredClone(g)});
for(const v of [28,27,26,24,23,29,"28","27",28.5,27.5,NaN,Infinity,-28,null,undefined,[28],{valueOf:()=>28},28n,true,2**53]) console.log(typeof v,Array.isArray(v)?"[28]":String(v&&typeof v=="object"?"obj":v),c(own(v)));
console.log("27 shape under 28",c(own(28,DOCUMENT_OF_27.game)));
console.log("doc27",c(DOCUMENT_OF_27));
console.log("inherited version",c(Object.assign(Object.create({version:28}),{game:DOCUMENT.game})));
for(const m of [false,null,1,"true",{},[]]){const d=own(28);d.game.run.character.backpackPieces[0].madeHere=m;const e=own(27);e.game.run.character.backpackPieces[0].madeHere=m;console.log("mark",JSON.stringify(m),c(d),"|",c(e))}
for(const m of [null,{rope:-1},{rope:1e9},{club:1},{__proto__x:1},"x",[]]){const d=own(28);d.game.run.madeHereCounts=m;const e=own(27);e.game.run.madeHereCounts=m;console.log("counts",JSON.stringify(m),c(d),"|",c(e))}
{const d=own(28);d.game.team.chestPieces[0].madeHere=true;const e=own(27);e.game.team.chestPieces[0].madeHere=true;console.log("chest mark",c(d),"|",c(e))}
