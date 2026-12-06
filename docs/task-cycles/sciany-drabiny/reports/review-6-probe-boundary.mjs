// Reviewer's probe of Slice 6 at the trust boundary: crafted saved documents around the slot „Plecy”
// Run from .runs/review-6/ of the task worktree, beside a worktree of the head 6c1e79cb at
// .runs/review-6/head built with `npm test -- <file>` or `npm run build`: node probe-boundary.mjs
import assert from "node:assert/strict";
import { createCharacter, newGame, send, advanceMinutes, setPaused, withSaveTime, settleDeath } from "./head/dist/browser/sim/game.js";
import { editProgram, emptyProgram } from "./head/dist/browser/sim/programs.js";
import { loadSavedGame, savedGame } from "./head/dist/browser/sim/saved-game.js";
import { fullUnderstanding, withEdgeSolved } from "./head/tests/sim/understanding-fixture.mjs";

const NOW = 1760000000000;
const results = [];

function game({ back = null, mapsSolved = [], chest = {}, program = emptyProgram() }) {
  let state = createCharacter(withEdgeSolved(newGame()), "Tester").state;
  state = {
    ...state,
    solvedMaps: [...new Set([...state.solvedMaps, ...mapsSolved])],
    understanding: fullUnderstanding(),
    team: {
      ...state.team,
      chest: { pieces: chest },
      characters: state.team.characters.map((character) => ({
        ...character,
        gear: { ...character.gear, back },
      })),
    },
  };
  return editProgram(state, 1, program).state;
}

const doc = (state) => JSON.parse(JSON.stringify(savedGame(withSaveTime(state, NOW))));
function verdict(label, document, expected) {
  let got;
  try {
    const loaded = loadSavedGame(document);
    got = loaded.ok ? "accepted" : `refused:${loaded.reason}`;
  } catch (error) {
    got = `threw:${error?.name}`;
  }
  results.push(`${got === expected ? "ok  " : "FAIL"} ${label}: expected ${expected}, got ${got}`);
}

// A map run with a wolf fight resolved, the carrier worn or not.
function fought(back) {
  let state = send(
    game({ back, mapsSolved: ["forestEdge", "forest"] }),
    { mapId: "forestDeep", characterId: 1 },
    NOW,
  ).state;
  // A wolf attacks at once, as the run itself starts an encounter (run.ts), so the fight resolves
  // before the cold ends the run.
  const at = state.run.minute;
  const activeCombat = { creatureId: "wolf", attackMinute: at, resolveMinute: at + 5 };
  state = {
    ...state,
    run: { ...state.run, current: null, activeCombat, lastCombat: { ...activeCombat, result: null } },
  };
  for (let minute = 0; minute < 3000; minute += 1) {
    state = advanceMinutes(setPaused(state, false).state, 1).state;
    const run = state.run;
    if (run.lastCombat?.result && !run.activeCombat) {
      results.push(`info fight back=${back} outcome=${run.lastCombat.result.outcome} death=${run.death?.cause ?? "none"}`);
      return run.death ? settleDeath(state, NOW).state : state;
    }
    if (run.death || run.completion) break;
  }
  return null;
}

const bareFight = fought(null);
const wornFight = fought("hideCarrier");
assert.ok(bareFight && wornFight, "a resolved fight in each run");

verdict("bare run, fight result as made", doc(bareFight), "accepted");
verdict("worn run, fight result as made", doc(wornFight), "accepted");

const withResultBerries = (state, count, resultBack) => {
  const d = doc(state);
  const result = d.game.run.lastCombat.result;
  result.backpack.berry = count;
  if (resultBack !== undefined) result.gear.back = resultBack;
  return d;
};
verdict("bare run, result backpack 15", withResultBerries(bareFight, 15 - 0), "accepted");
verdict("bare run, result backpack 16", withResultBerries(bareFight, 16), "refused:shape");
verdict("worn run, result backpack 20, result gear back worn", withResultBerries(wornFight, 20), "accepted");
verdict("worn run, result backpack 21", withResultBerries(wornFight, 21), "refused:shape");
// The executor's named choice: the result is checked against the run's height, not its own gear.
verdict("worn run, result backpack 20, result gear back empty", withResultBerries(wornFight, 20, null), "accepted");

// The run character's gear and pieces at the slot „Plecy”.
const mutateRunChar = (state, change) => {
  const d = doc(state);
  change(d.game.run.character);
  return d;
};
verdict("run gear lacking the key back", mutateRunChar(wornFight, (c) => delete c.gear.back), "refused:shape");
verdict("run gear back = __proto__", mutateRunChar(wornFight, (c) => (c.gear.back = "__proto__")), "refused:shape");
verdict("run gear back = toString", mutateRunChar(wornFight, (c) => (c.gear.back = "toString")), "refused:shape");
verdict("run gear back = leatherTunic", mutateRunChar(wornFight, (c) => (c.gear.back = "leatherTunic")), "refused:shape");
verdict("run gear back = 5", mutateRunChar(wornFight, (c) => (c.gear.back = 5)), "refused:shape");
verdict(
  "run gearPieces back holding a club piece",
  mutateRunChar(wornFight, (c) => (c.gearPieces.back = { kind: "club", numbers: { damage: 12, blows: 20 }, wear: 0 })),
  "refused:shape",
);
verdict(
  "run gearPieces back holding a carrier 'piece'",
  mutateRunChar(wornFight, (c) => (c.gearPieces.back = { kind: "hideCarrier", numbers: {}, wear: 0 })),
  "refused:shape",
);
verdict("team character gear lacking back", (() => {
  const d = doc(bareFight);
  delete d.game.team.characters[0].gear.back;
  return d;
})(), "refused:shape");
verdict("team character back = bandage", (() => {
  const d = doc(bareFight);
  d.game.team.characters[0].gear.back = "bandage";
  return d;
})(), "refused:shape");

// The carrier lying in the backpack raises nothing at the load either.
const packed = send(
  game({ chest: { hideCarrier: 1, berry: 40 }, program: { ...emptyProgram(), tripPlan: { take: [{ item: "hideCarrier", count: 1 }, { item: "berry", count: 40 }], bring: [] } } }),
  { mapId: "forest", characterId: 1 },
  NOW,
).state;
assert.equal(packed.run.character.backpack.berry, 14);
verdict("carrier in backpack, 15 entered", doc(packed), "accepted");
verdict("carrier in backpack, 16 entered", (() => {
  const d = doc(packed);
  d.game.run.enteredWith = [{ item: "berry", count: 15 }, { item: "hideCarrier", count: 1 }];
  return d;
})(), "refused:shape");
verdict("carrier in backpack, 16 counted in backpack", (() => {
  const d = doc(packed);
  d.game.run.character.backpack.berry = 15;
  return d;
})(), "accepted-or-refused (counts are not cap-checked on the run character, base too)");

console.log(results.join("\n"));
