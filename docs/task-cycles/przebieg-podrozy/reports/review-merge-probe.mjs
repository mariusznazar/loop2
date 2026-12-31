// node probe.mjs <root of a built tree>
// Plays journeys to their end and prints counts and a digest of every state and event.
import { createHash } from "node:crypto";
import { pathToFileURL } from "node:url";
const at = (p) => import(new URL(p, pathToFileURL(process.argv[2] + "/")).href);
const f = await at("tests/sim/journey-fixture.mjs");
const game = await at("dist/browser/sim/game.js");
const { startJourney, endJourney } = await at("dist/browser/sim/journey.js");
const { newUnderstanding } = await at("dist/browser/sim/understanding.js");
const { always, rule, tripProgram, toItsEnd, T } = f;
const below = (item, value) => ({ kind: "itemBelow", item, value });
const atLeast = (item, value) => ({ ...below(item, value), opposite: true });
const gather = (resource) => ({ kind: "gather", resource });
const wander = always({ kind: "wander" });
const explore = always({ kind: "explore" });
const home = (item, n) => rule(atLeast(item, n), { kind: "walkToCamp" });
const eat = (item) =>
  rule({ kind: "satietyBelow", value: 60 }, { kind: "eat", item });
const programs = {
  back: [
    { bring: [{ item: "moss", count: 9 }] },
    home("moss", 3),
    explore,
    eat("berry"),
    rule(below("moss", 3), gather("moss")),
    rule(below("berry", 6), gather("berry")),
    wander,
  ],
  die: [{}, explore, wander],
  dress: [
    {
      take: [{ item: "wolfCarcass", count: 1 }],
      bring: [{ item: "meat", count: 3 }],
    },
    rule(atLeast("wolfCarcass", 1), { kind: "dress", item: "wolfCarcass" }),
    home("berry", 4),
    explore,
    rule(below("berry", 4), gather("berry")),
    wander,
  ],
};
const union = (a, b) => [...new Set([...a, ...b])];
const all = createHash("sha256");
for (const [name, rules] of Object.entries(programs))
  for (const fresh of [false, true]) {
    const count = { back: 0, dead: 0, dressed: 0, discoveries: 0, minutes: 0 };
    for (let n = 0; n < 40; n += 1) {
      let state = f.atCamp(tripProgram(...rules), { wolfCarcass: 2 });
      state = game.createCharacter(state, "Kuba", "cook").state;
      if (fresh) {
        const u = newUnderstanding();
        state = {
          ...state,
          understanding: {
            ...u,
            archetypes: union(u.archetypes, ["cook"]),
            actions: union(u.actions, ["dress", "walkToCamp"]),
            items: union(u.items, ["wolfCarcass", "meat"]),
          },
        };
      }
      const characterId = name === "dress" ? 3 : 1;
      const begun = startJourney(state, { characterId }, T + n * 60000);
      const { states, events, last } = toItsEnd(begun.state, 3000);
      const held = (s) => s.journey.character.backpack.wolfCarcass;
      count.minutes += states.length;
      if (last.journey.completion) count.back += 1;
      if (last.journey.death) count.dead += 1;
      if (held(states[0]) > held(last)) count.dressed += 1;
      count.discoveries += events.filter((e) => e.kind === "discovered").length;
      const ended = last.journey.death ? null : endJourney(last);
      for (const s of states) all.update(JSON.stringify(s));
      all.update(JSON.stringify([events, ended]));
    }
    console.log(name, fresh ? "fresh" : "knowing", JSON.stringify(count));
  }
console.log(all.digest("hex"));
