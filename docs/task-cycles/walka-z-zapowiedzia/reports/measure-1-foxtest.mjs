// The four acceptance fights of tests/sim/fight-losses.test.mjs for the fox, under variants of its numbers.
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
const load = (p) => import(pathToFileURL(resolve("tuned", p)).href);
const { resolveCombat } = await load("dist/browser/sim/combat.js");
const { MAPS } = await load("dist/browser/sim/data/maps.js");
const { CREATURES } = await load("dist/browser/sim/data/creatures.js");
const { newMapRun } = await load("dist/browser/sim/run.js");
const { always, program, strike } = await load("tests/sim/reference-programs.mjs");
const played = program({ groups: [{ name: "Walka", rules: [ [always, strike] ] }] });
function fights(creature) {
  let dead = 0, lost = 0;
  for (let i = 0; i < 1000; i++) {
    const { run } = newMapRun(MAPS.forest, i + 1, played, { mapId: "forest", characterId: 1 }, { hasNatureEnergy: false });
    const character = { ...run.character, backpack: { ...run.character.backpack, stick: 10 } };
    const r = resolveCombat({ ...run, character, minute: 7 * i, body: { ...run.body, health: 100 } }, creature, played);
    lost += 100 - r.characterHealth;
    if (r.outcome === "characterDied") dead++;
  }
  return { dead, lost: lost / 1000 };
}
console.log("wolf", fights("wolf"));
for (const [a, b, h] of [ [3,8,24],[4,9,24],[4,10,24],[4,9,30],[4,10,30],[4,10,36],[4,10,25] ]) {
  CREATURES.fox.moves[0].damage = a; CREATURES.fox.moves[1].damage = b;
  CREATURES.fox.health = h;
  console.log(a, b, h, fights("fox"));
}
