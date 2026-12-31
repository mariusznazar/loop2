import { play, line, P, N, n, hides } from "./hides.mjs";
const change = (berries, first) => { const p = structuredClone(P.forestHidesCarrier);
  for (const g of p.groups) for (const r of g.rules) { const c = r.condition; if (JSON.stringify(c).includes('"berry"')) r.condition = JSON.parse(JSON.stringify(c).replace(/("value"|"count"|"below"):3/g, `$1:${berries}`)); }
  return p; };
console.log(JSON.stringify(P.forestHidesCarrier.groups.at(-1).rules[1]));
for (const h of [14, 15]) for (const b of [1, 2, 3, 4]) for (const c of [true, false])
  line(`h${h} berries ${b} ${c ? "carrier" : "none"}`, play({ map: "forestHides", program: change(b), branches: n.branches, enchanted: n.enchanted, gear: n.gear.filter((i) => c || i !== "hideCarrier"), seeds: 100, over: hides(h) }));
