// Many places of the functions, the copy and the uses broken at once; the carried game must load.
import { carry, holderOf } from "../../tests/sim/carried-reading.mjs";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import { DOCUMENTS } from "../../tests/sim/saved-game-documents.mjs";
import { HOSTILE_VALUES, placesIn } from "../../tests/sim/saved-game-fixture.mjs";
let seed = 7;
const rnd = (n) => (seed = (seed * 1103515245 + 12345) % 2147483648) % n;
const PUT = [...HOSTILE_VALUES, 1, 2, 3, 5, 7, "map", "camp", "thing", "number", "berry", "stick", "tallow",
  "satietyBelow", "campfireLeftBelow", { gone: "Tłuk" }, 2 ** 53 - 1, 2 ** 26, 1e300, -0, "rzecz", "Jedzenie"];
let runs = 0, bad = 0;
for (const base of Object.values(DOCUMENTS)) {
  const places = placesIn(base).filter((p) => p[1] === "functions" || (p[1] === "programs" && p.length > 8) || (p[1] === "run" && p[2] === "copy"));
  if (places.length === 0) continue;
  for (let i = 0; i < 2500; i += 1) {
    const doc = structuredClone(base);
    const did = [];
    for (let k = 1 + rnd(6); k > 0; k -= 1) {
      const path = places[rnd(places.length)];
      try {
        const holder = holderOf(doc, path);
        if (typeof holder !== "object" || holder === null) continue;
        const v = PUT[rnd(PUT.length)];
        if (rnd(5) === 0) delete holder[path.at(-1)]; else holder[path.at(-1)] = structuredClone(v);
        did.push([path.join("."), JSON.stringify(v)]);
      } catch {}
    }
    runs += 1;
    try {
      const a = carry(doc);
      if (a.kind === "carried" && !loadSavedGame(savedGame(a.state)).ok) throw new Error("load");
    } catch (e) { bad += 1; if (bad < 8) console.log(e.message, did); }
  }
}
console.log({ runs, bad });
