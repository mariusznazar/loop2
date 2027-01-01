import {MAPS} from "./head/dist/browser/sim/data/maps.js";import {ITEMS} from "./head/dist/browser/sim/data/items.js";import {ARCHETYPES} from "./head/dist/browser/sim/data/archetypes.js";
import {skillsGrowing} from "./head/dist/browser/sim/skills.js";import {leftOnMap} from "./head/dist/browser/sim/map-loot.js";import {winsCarcass} from "./head/balance/craftwork.mjs";
let n=0,t=0,d=0;for(const i of Object.keys(ITEMS))for(const m of Object.keys(MAPS))for(const a of Object.keys(ARCHETYPES)){if(!skillsGrowing("dress",i).length)continue;const o=leftOnMap(m,i)&&ARCHETYPES[a].predispositions.some(s=>skillsGrowing("dress",i).includes(s));const w=winsCarcass(i,m,a);n++;t+=w;d+=w!==o}
console.log({n,t,d});
