// The stocks of every reference program's list for four maps, by the code at argv[2], as text.
import { createHash } from "node:crypto";
const at=new URL(process.argv[2], import.meta.url).href;
const {stocksFor}=await import(at+"/balance/stock.mjs");
const {rawNamedList}=await import(at+"/balance/character.mjs");
const {givenTo}=await import(at+"/balance/craftwork.mjs");
const {needsOf}=await import(at+"/balance/program-needs.mjs");
const {REFERENCE_PROGRAMS:P}=await import(at+"/tests/sim/reference-programs.mjs");
const practice={campfireCrafting:7,oneHandedCombat:18,dodging:26,kicking:24,eating:8,smallItemGathering:26};
const edge={mapId:"forestEdge",program:P.forestBest,practice:{},feed:null};
const cook=(mapId,id)=>({mapId,archetype:"cook",program:P[id],practice,branches:needsOf(id).branches,given:givenTo(mapId,"cook"),feed:{...edge,target:[{item:"stick",count:10},{item:"berry",count:4}]}});
const candidates=[edge,cook("forestDeep","forestDeepSoup"),cook("forestPack","forestPackCook"),cook("forestUprooted","forestUprootedMeat")];
let lists=0;
for(const archetype of ["cook","elementalMage"]){
 const takes=[...new Map(Object.keys(P).map(id=>{const t=rawNamedList(P[id].tripPlan.take,needsOf(id).gear,"wastelandWreck",needsOf(id).enchanted,archetype);return [JSON.stringify(t),t]})).values()];
 lists+=takes.length;
 const s=stocksFor({takes,candidates,practice:{},maxRuns:8});
 console.log(archetype,takes.length,s.filter(x=>x.complete).length,s.filter(x=>x.feederMapId).length,createHash("sha256").update(JSON.stringify([takes,s])).digest("hex"));
}
