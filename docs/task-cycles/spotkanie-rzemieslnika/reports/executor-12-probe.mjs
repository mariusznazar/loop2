import { createCharacter } from "../../dist/browser/sim/game.js";
import { judgeOnSeeds } from "../../dist/browser/sim/judging.js";
import { programFromRules } from "../../tests/sim/program-fixture.mjs";
import { newKnowingGame, withEdgeSolved } from "../../tests/sim/understanding-fixture.mjs";

const game = (archetype, program) => {
  let s = createCharacter(newKnowingGame(), "P", archetype).state;
  s = { ...s, programs: s.programs.map((e, i) => (i === 0 ? { ...e, program } : e)) };
  return withEdgeSolved(s);
};
const actions = {
  explore: { kind: "explore" },
  wander: { kind: "wander" },
  gatherStick: { kind: "gather", resource: "stick" },
  gatherBerry: { kind: "gather", resource: "berry" },
  sense: { kind: "sense", resource: "moss" },
};
for (const archetype of ["elementalMage", "craftsman"]) {
  const judge = (program) => {
    const s = game(archetype, program);
    return JSON.stringify(judgeOnSeeds(s, { mapId: "forest", characterId: 1, programId: 1 }).results);
  };
  const empty = judge(programFromRules());
  for (const [name, action] of Object.entries(actions)) {
    const withRule = judge(programFromRules({ condition: { kind: "always" }, action }));
    console.log(archetype, name, "differs from empty:", withRule !== empty);
  }
}
