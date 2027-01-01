import { stockFor } from "../../balance/stock.mjs";
import { rawNamedList } from "../../balance/character.mjs";
import { givenTo } from "../../balance/craftwork.mjs";
import { needsOf } from "../../balance/program-needs.mjs";
import { REFERENCE_PROGRAMS as P } from "../../tests/sim/reference-programs.mjs";
const practice={exploration:2,campfireCrafting:7,cooking:1,oneHandedCombat:18,dodging:26,kicking:24,eating:8,smallItemGathering:26};
const c=(mapId,id)=>({mapId,archetype:"cook",practice,program:P[id],branches:needsOf(id).branches,given:givenTo(mapId,"cook"),gear:[],standing:[]});
const deep={mapId:"forestEdge",archetype:"elementalMage",practice:{},program:P.forestBest,branches:[],given:[],gear:[],standing:[],feed:null};
const pack={...c("forestPack","forestPackCook"),feed:{...deep,target:[{item:"stick",count:10},{item:"berry",count:4}]}};
for (const [pem, sticks] of a note of the author's backlog) for (const gear of [[],["hideCarrier"]]) for (const cs of [[{...pack,feed:null}],[deep,pack]]) {
 const list = rawNamedList([{item:"lantern",count:1},{item:"pemmican",count:pem},{item:"stick",count:sticks}],gear,"wastelandWreck",{},"cook");
 const t=Date.now();
 const s = stockFor({take:list,practice,candidates:cs});
 console.log(JSON.stringify(list.map(e=>[e.item,e.count])), cs.length, s.runs, s.complete, s.mapId, s.feederMapId, JSON.stringify(s.chest), Date.now()-t,"ms");
}
