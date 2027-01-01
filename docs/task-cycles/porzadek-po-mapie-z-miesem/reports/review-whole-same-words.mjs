// Compares what the base build and the built change give for every item, map, archetype and dish.
import assert from "node:assert/strict";

const load = async (root) => {
  const get = (path) => import(new URL(`${root}/${path}.js`, import.meta.url));
  return {
    items: (await get("sim/data/items")).ITEMS,
    maps: (await get("sim/data/maps")).MAPS,
    archetypes: (await get("sim/data/archetypes")).ARCHETYPES,
    actions: (await get("sim/data/actions")).ACTIONS,
    targets: (await get("sim/action-targets")).itemTargets,
    facts: await get("view/knowledge-facts"),
    send: await get("view/send-lines"),
    body: await get("view/body-row"),
    run: await get("sim/run"),
  };
};
const base = await load("../../base/dist/browser");
const now = await load("../head/dist/browser");

const said = (build) => {
  const out = [];
  for (const id of Object.keys(build.items))
    out.push([id, build.facts.itemBaseValues(id), build.facts.itemOrigins(id)]);
  for (const kind of Object.keys(build.actions))
    out.push([kind, build.targets(kind)]);
  for (const archetype of Object.keys(build.archetypes))
    for (const map of Object.keys(build.maps))
      out.push([archetype, map, build.send.cannotMakeSentence(archetype, map)]);
  const cold = { ambientTemperature: -10 };
  const { run } = build.run.newMapRun(
    build.maps.forest,
    3,
    { functions: [], groups: [], tripPlan: { take: [], bring: [] } },
    { mapId: "forest", characterId: 1 },
  );
  const dishes = Object.keys(build.items).filter((id) => build.items[id].dish);
  for (const item of [null, ...dishes])
    for (const natureEnergy of [false, true]) {
      const dish = item === null ? null : { item, minutesLeft: 42 };
      const at = { ...run, dish, hasNatureEnergy: natureEnergy };
      const cells = build.body.bodyRowCells(at, build.maps.forest);
      out.push([item, cells.map((cell) => [cell.id, cell.dish])]);
      for (const { id } of cells)
        for (const around of [build.around, cold])
          if (around)
            out.push([item, id, build.body.bodyExplanation(id, around, undefined, at)]);
    }
  return out;
};
const surroundings = async (root) =>
  (await import(new URL(`${root}/sim/surroundings.js`, import.meta.url)));
const before = said(base);
const after = said(now);
assert.deepEqual(after, before);
const text = JSON.stringify(after);
console.log("equal entries:", after.length);
for (const words of ["zupa", "wywar", "grzyby", "gulasz", "spowalnia ten spadek", "przyspieszają ten powrót", "zadaje 4 obrażenia więcej", "wolniej", "oprawia zwierząt"])
  console.log(words, text.includes(words));
const wide = (b) => { const out=[]; const ids=Object.keys(b.items).filter(i=>b.items[i].dish);
 const {run}=b.run.newMapRun(b.maps.forest,3,{functions:[],groups:[],tripPlan:{take:[],bring:[]}},{mapId:"forest",characterId:1});
 for (const d of [null,...ids]) for (const t of [-40,-10,0,15,30]) for (const meal of [null,{minutesLeft:30,percent:50}]) for (const id of ["satiety","temperature","health","natureEnergy","stamina"]) {
   const at={...run,dish:d?{item:d,minutesLeft:7}:null,warmMeal:meal}; let r; try{r=b.body.bodyExplanation(id,{ambientTemperature:t},undefined,at)}catch(e){r="E "+e.message} out.push([d,t,id,r]); }
 return out;};
const a=wide(base), c=wide(now); assert.deepEqual(c,a); console.log("wide equal:",a.length,"errors:",a.filter(x=>String(x[3]).startsWith("E ")).length,"distinct:",new Set(a.map(x=>x[3])).size);
