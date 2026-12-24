import fs from "node:fs";
import * as m from "../../dist/browser/sim/data/hints.js";
const D=".runs/executor-20/states/";
const H=Object.values(m).find((v)=>typeof v==="object"); const ids=Array.isArray(H)?H.map((h)=>h.id??h):Object.keys(H); console.log(ids.join());
for(const f of fs.readdirSync(D)){const d=JSON.parse(fs.readFileSync(D+f));d.game.hints={shown:ids,restored:false};fs.writeFileSync(D+f,JSON.stringify(d));}
