// „Rozpal latarenką — ognisko”, the lighting of a campfire with the lantern of the mage, on a map
// (D-560, D-1017, D-380, D-290, D-120). Every number below is written out by hand: the lighting lasts
// 5 game minutes and takes 2 sticks, a campfire burns 60 minutes, a lantern holds 20 uses.
import assert from "node:assert/strict";
import { test } from "node:test";
import { ACTIONS } from "../../dist/browser/sim/data/actions.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { BRANCHES } from "../../dist/browser/sim/data/skills.js";
import {
  createCharacter,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { offsetToAxial, sameHex } from "../../dist/browser/sim/hex.js";
import { actionPrice } from "../../dist/browser/sim/action-price.js";
import { actionRefusal } from "../../dist/browser/sim/program.js";
import { checkProgram } from "../../dist/browser/sim/program-check.js";
import {
  newMapRun,
  pickActivity,
  stepMinute,
} from "../../dist/browser/sim/run.js";
import { ruleSigns } from "../../dist/browser/sim/run-readouts.js";
import {
  discover,
  newUnderstanding,
} from "../../dist/browser/sim/understanding.js";
import { programFromRules, ruleActivity } from "./program-fixture.mjs";
import { newKnowingGame, withEdgeSolved } from "./understanding-fixture.mjs";

const mapId = "forest";
const forest = MAPS[mapId];
const entrance = offsetToAxial(forest.entrance.col, forest.entrance.row);
const LIGHT = { kind: "lanternCampfire" };
const ALWAYS = { kind: "always" };
const IDLE = programFromRules();

/** A piece of the lantern that has borne `wear` of its 20 uses. */
const lantern = (wear = 0) => ({
  kind: "lantern",
  numbers: { uses: 20 },
  wear,
});

/** A flint of the data with all its uses. */
const flint = () => ({
  kind: "flint",
  numbers: { shortening: 2, uses: 20 },
  wear: 0,
});

const unlit = () => [{ at: entrance, minutesLeft: 0 }];

/** A run at minute 0 at the entrance, with the sticks and the pieces in the backpack and a campfire. */
function at({ sticks = 2, pieces = [lantern()], campfires = unlit() } = {}) {
  const { run } = newMapRun(forest, 3, IDLE, { mapId, characterId: 1 });
  const backpack = Object.fromEntries(
    Object.keys(run.character.backpack).map((id) => [id, 0]),
  );
  for (const piece of pieces) backpack[piece.kind] += 1;
  return {
    ...run,
    campfires,
    tiles: run.tiles.map((tile) =>
      sameHex(tile.at, run.character.at) ? { ...tile, revealed: true } : tile,
    ),
    character: {
      ...run.character,
      backpack: { ...backpack, stick: sticks },
      backpackPieces: pieces,
    },
  };
}

/** The run with `action` as its current activity, ending in the next minute. */
const endingNext = (run, action = LIGHT) => ({
  ...run,
  current: {
    activity: ruleActivity(action),
    startMinute: run.minute - 4,
    endMinute: run.minute + 1,
    stepTo: null,
  },
});

const step = (run) => stepMinute(run, forest, IDLE);

test("„Rozpal latarenką — ognisko” stands right after both „Skrzesaj” in Ogień, 5 minutes, for archetypes with no nature energy alone", () => {
  // decision: D-290 "„Rozpal latarenką — ognisko” stands right after both „Skrzesaj” in Ogień."
  // decision: D-560 "„Rozpal latarenką — ognisko”, an action of the group „Ogień” too, is open to every archetype with no nature energy that has the skill it grows"
  const ids = Object.keys(ACTIONS);
  assert.equal(ids[ids.indexOf("flintItem") + 1], "lanternCampfire");
  const def = ACTIONS.lanternCampfire;
  assert.equal(def.label, "Rozpal latarenką — ognisko");
  assert.equal(def.group, "fire");
  assert.equal(def.status, ACTIONS.flintCampfire.status);
  assert.equal(def.minutes, 5);
  assert.equal(def.icon, "lantern-campfire");
  assert.equal(def.onlyWithoutNatureEnergy, true);
});

test("it takes 2 sticks and no energy, and no branch of any tree changes its time or its sticks", () => {
  // decision: D-560 "It is carried out outside combat on a campfire on the tile of the character, lasts 5 game minutes, uses up 2 sticks"
  const skills = {};
  for (const [id, branch] of Object.entries(BRANCHES)) {
    skills[branch.skill] ??= { practice: 100000, ranks: {} };
    skills[branch.skill].ranks[id] = branch.costs.length;
  }
  assert.deepEqual(actionPrice("lanternCampfire", skills), {
    pieces: [{ item: "stick", count: 2 }],
    natureEnergy: 0,
    toolUse: { item: "lantern", uses: 1 },
  });
  const run = at({ pieces: [lantern(), flint()] });
  const picked = pickActivity(
    { ...run, character: { ...run.character, skills } },
    programFromRules({ condition: ALWAYS, action: LIGHT }),
  ).run.current;
  assert.equal(picked.activity.action.kind, "lanternCampfire");
  assert.equal(picked.endMinute - picked.startMinute, 5);
});

test("it refuses for the campfire, its fire, the sticks and then the lantern", () => {
  // decision: D-451 "Besides these, only „Rozpal latarenką — ognisko”, which takes a use of a lantern there (D-560), and the two actions at a furnace below use such a piece of the backpack."
  // decision: D-380 "„Rozpal latarenką — ognisko” names its reasons in the order of „Skrzesaj — ognisko”, the lack of a lantern, „brakuje 1 × latarenka”, in the place of that of the flint."
  const nothing = { sticks: 0, pieces: [] };
  const reason = (state) => actionRefusal(at(state), LIGHT);
  assert.equal(reason({ ...nothing, campfires: [] }), "tu nie stoi ognisko");
  assert.equal(
    reason({ ...nothing, campfires: [{ at: entrance, minutesLeft: 30 }] }),
    "ognisko już płonie",
  );
  assert.equal(reason({ sticks: 1, pieces: [] }), "brakuje 1 × patyk");
  assert.equal(reason({ pieces: [] }), "brakuje 1 × latarenka");
  assert.equal(reason({}), null);
});

test("its end lights the campfire for 60 minutes, takes the 2 sticks and one use of the first lantern, none of a flint", () => {
  // decision: D-560 "It needs a lantern (D-1016) in the backpack, one use of which leaves with the sticks as the lighting finishes, and a lighting an attack interrupts takes neither."
  const start = at({ sticks: 3, pieces: [lantern(4), lantern(), flint()] });
  const lit = step(endingNext(start)).run;
  assert.equal(lit.campfires[0].minutesLeft, 60);
  assert.equal(lit.character.backpack.stick, 1);
  assert.deepEqual(lit.character.backpackPieces, [
    lantern(5),
    lantern(),
    flint(),
  ]);
  assert.deepEqual(lit.practice, { campfireCrafting: 1 });
});

// Catches minutes of a map run that take uses of a lantern, as they took its minutes before.
test("the minutes of a map run take no use of a lantern", () => {
  // decision: D-1016 "It starts with 20 uses, and each finished „Rozpal latarenką — ognisko” takes one, on a map and at the camp alike, while the passing of time takes none."
  let run = at({ pieces: [lantern(4)] });
  for (let minute = 0; minute < 30; minute += 1) run = step(run).run;
  assert.deepEqual(run.character.backpackPieces, [lantern(4)]);
});

test("the lighting that takes the last use breaks the lantern, and the run tells of the break", () => {
  // decision: D-340 "That of a lantern (D-1016) reads „Latarenka pękła” likewise."
  const { run, events } = step(endingNext(at({ pieces: [lantern(19)] })));
  assert.deepEqual(run.character.backpackPieces, []);
  assert.equal(run.character.backpack.lantern, 0);
  assert.deepEqual(
    events
      .filter((event) => event.kind === "pieceBroke")
      .map((event) => event.item),
    ["lantern"],
  );
});

// Catches a lighting an attack interrupts that takes its sticks all the same: the attack of Las —
// głębiej comes in the next minute, past the cooldown of its attacker.
test("an attack that interrupts it takes no sticks and no use, and lights nothing", () => {
  // decision: D-560 "It needs a lantern (D-1016) in the backpack, one use of which leaves with the sticks as the lighting finishes, and a lighting an attack interrupts takes neither."
  const start = endingNext({ ...at(), minute: 200 });
  // This generator state draws 0.0074537..., below the map's 0.028 chance of an attack in a minute.
  let run = {
    ...start,
    attackRandom: 35,
    current: { ...start.current, endMinute: start.minute + 3 },
  };
  run = stepMinute(run, MAPS.forestDeep, IDLE).run;
  assert.notEqual(run.activeCombat, null, "precondition: an attack came");
  for (let minute = 0; minute < 5; minute += 1)
    run = stepMinute(run, MAPS.forestDeep, IDLE).run;
  assert.equal(run.character.backpack.stick, 2);
  assert.equal(run.campfires[0].minutesLeft, 0);
  assert.deepEqual(run.character.backpackPieces, [lantern()]);
});

test("its first finish reveals „Zasil” and not the condition „Energia natury”, and one that lights nothing reveals nothing", () => {
  // decision: D-1017 "The first finished „Rozpal latarenką — ognisko” brings „Zasil” and not the condition „Energia natury”, as the first finished „Skrzesaj” does (D-121)."
  const found = (start) => {
    const before = endingNext(start);
    const { run, events } = step(before);
    return discover(newUnderstanding(), before, run, events);
  };
  const lit = found(at());
  assert.ok(lit.revealed.actions.includes("feedCampfire"));
  assert.deepEqual(lit.revealed.conditions, []);
  assert.equal(found(at({ sticks: 0 })), null);
});

test("the meeting of the cook reveals the action", () => {
  // decision: D-1017 "The meeting of the cook (D-541) brings the lantern (D-1016) and „Rozpal latarenką — ognisko”."
  const run = at();
  const { understanding } = newKnowingGame();
  const unknown = {
    ...understanding,
    actions: understanding.actions.filter((id) => id !== "lanternCampfire"),
    archetypes: understanding.archetypes.filter((id) => id !== "cook"),
  };
  const met = { ...run, figure: { at: entrance, archetype: "cook" } };
  const found = discover(unknown, run, met, [
    { kind: "tileRevealed", at: entrance, minute: 1 },
    {
      kind: "activityFinished",
      activity: ruleActivity({ kind: "explore" }),
      minute: 1,
    },
  ]);
  assert.ok(found.revealed.actions.includes("lanternCampfire"));
});

test("the mage reads „robi to kucharz” at it, and the cook and the craftsman do not", () => {
  // decision: D-120 "Such an action is open to a character by the rule above only where its archetype has no nature energy, and for any other character it is an action its archetype does not teach, outside the repertoire (D-126, D-310)."
  const reasonOf = (archetype) => {
    let state = withEdgeSolved(newKnowingGame());
    state = setProgram(
      state,
      programFromRules({ condition: ALWAYS, action: LIGHT }),
    ).state;
    state = createCharacter(state, "Ala", archetype).state;
    state = send(state, { mapId, characterId: 1 }, 1_760_000_000_000).state;
    return ruleSigns(state).judgement.rules[1].reason;
  };
  assert.equal(reasonOf("elementalMage"), "robi to kucharz");
  for (const archetype of ["cook", "craftsman"])
    assert.doesNotMatch(reasonOf(archetype) ?? "", /^robi to /, archetype);
});

test("the check of a program accepts it", () => {
  const program = programFromRules({ condition: ALWAYS, action: LIGHT });
  assert.deepEqual(checkProgram(program, null), program);
});
