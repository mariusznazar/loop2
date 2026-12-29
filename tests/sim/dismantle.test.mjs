// „Rozbierz — ognisko” (D-68, D-380, D-479, D-772): the action that the branch „Rozbiórka” opens takes
// a campfire that does not burn off the tile of the character and gives sticks back. Every number
// below is written out by hand: it lasts 10 game minutes, uses nothing up and gives 3 sticks, the
// branch costs 3 points in tier 4 of „Wytwarzanie ogniska”, and the backpack of the runs below holds
// 10 pieces at most.
import assert from "node:assert/strict";
import { test } from "node:test";
import { ACTIONS } from "../../dist/browser/sim/data/actions.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { BRANCHES, SKILLS } from "../../dist/browser/sim/data/skills.js";
import {
  createCharacter,
  send,
  setProgram,
  advanceMinutes,
} from "../../dist/browser/sim/game.js";
import {
  neighbours,
  offsetToAxial,
  sameHex,
} from "../../dist/browser/sim/hex.js";
import { actionRefusal } from "../../dist/browser/sim/program.js";
import { checkProgram } from "../../dist/browser/sim/program-check.js";
import { newMapRun, stepMinute } from "../../dist/browser/sim/run.js";
import { programFromRules, ruleActivity } from "./program-fixture.mjs";
import { newKnowingGame } from "./understanding-fixture.mjs";

const mapId = "forest";
const forest = MAPS[mapId];
const characterId = 1;
const DISMANTLE = { kind: "dismantleCampfire" };
const TO_CAMPFIRE = { kind: "walkToCampfire" };
const CRAFT = { kind: "craftCampfire" };
const ALWAYS = { kind: "always" };
const IDLE = programFromRules();
const entrance = offsetToAxial(forest.entrance.col, forest.entrance.row);
const BOUGHT = {
  campfireCrafting: { practice: 110, ranks: { dismantling: 1 } },
};

/**
 * A run at minute 0 at the revealed entrance with the given campfires, sticks and berries, a
 * backpack of 10 pieces and the bought branch „Rozbiórka” unless `skills` says otherwise.
 */
function at({
  campfires = [
    { at: entrance, minutesLeft: 0, emberMinutesLeft: 0, embersUsed: false },
  ],
  sticks = 0,
  berries = 0,
  skills = BOUGHT,
} = {}) {
  const { run } = newMapRun(forest, 3, IDLE, { mapId, characterId });
  const backpack = Object.fromEntries(
    Object.keys(run.character.backpack).map((id) => [id, 0]),
  );
  return {
    ...run,
    campfires,
    tiles: run.tiles.map((tile) =>
      sameHex(tile.at, run.character.at) ? { ...tile, revealed: true } : tile,
    ),
    character: {
      ...run.character,
      traits: { ...run.character.traits, carryingCapacity: 10 },
      skills: { ...run.character.skills, ...skills },
      backpack: { ...backpack, stick: sticks, berry: berries },
    },
  };
}

/** The run with `action` as its current activity, ending in the next minute. */
const endingNext = (run, action) => ({
  ...run,
  current: {
    activity: ruleActivity(action),
    startMinute: run.minute - 9,
    endMinute: run.minute + 1,
    stepTo: null,
  },
});

const finish = (run) =>
  stepMinute(endingNext(run, DISMANTLE), forest, IDLE).run;

const away = () => neighbours(at().tiles, entrance)[0].at;

test("a finished „Rozbierz — ognisko” takes the campfire off the tile, puts 3 sticks in the backpack and practises the campfire tree once", () => {
  // decision: D-68 "It stays so until the character takes it apart: „Rozbierz — ognisko”, which the bought branch „Rozbiórka” opens, takes from the tile of the character a campfire that does not burn, burnt out or not yet lit, in 10 game minutes and using nothing up."
  // decision: D-479 "The taking apart of a campfire, „Rozbierz — ognisko”, grows „Wytwarzanie ogniska” too."
  const run = at({ sticks: 1, berries: 2 });
  const next = finish(run);
  assert.deepEqual(next.campfires, []);
  assert.deepEqual(next.character.backpack, {
    ...run.character.backpack,
    stick: 4,
  });
  assert.deepEqual(next.practice, { campfireCrafting: 1 });
});

test("a taking apart takes only the campfire of the character's tile", () => {
  const other = {
    at: away(),
    minutesLeft: 0,
    emberMinutesLeft: 0,
    embersUsed: false,
  };
  const next = finish(
    at({
      campfires: [
        other,
        {
          at: entrance,
          minutesLeft: 0,
          emberMinutesLeft: 0,
          embersUsed: false,
        },
      ],
    }),
  );
  assert.deepEqual(next.campfires, [other]);
});

test("it lasts 10 game minutes", () => {
  const program = programFromRules({ condition: ALWAYS, action: DISMANTLE });
  const run = at();
  const started = stepMinute(
    {
      ...run,
      current: {
        activity: { kind: "wait" },
        startMinute: 0,
        endMinute: 1,
        stepTo: null,
      },
    },
    forest,
    program,
  ).run.current;
  assert.deepEqual(started.activity.action, DISMANTLE);
  assert.equal(started.endMinute - started.startMinute, 10);
});

test("the sticks with no room are lost with no entry of the chronicle", () => {
  // decision: D-68 "The campfire is then gone and 3 sticks come into the backpack, those with no room being lost with no entry of the chronicle."
  const { run: next, events } = stepMinute(
    endingNext(at({ berries: 8 }), DISMANTLE),
    forest,
    IDLE,
  );
  assert.equal(next.character.backpack.stick, 2);
  assert.deepEqual(next.campfires, []);
  assert.deepEqual(
    events.map((event) => event.kind),
    ["activityFinished", "activityStarted"],
  );
});

test("it is refused where no campfire stands on the tile, then where the campfire burns, then where the backpack is full", () => {
  // decision: D-380 "At „Rozbierz — ognisko” and at „Przywołaj” a reason about the place, the campfire on the tile or where the thing lies, stands before „plecak pełny”."
  const refusal = (fields) => actionRefusal(at(fields), DISMANTLE);
  assert.equal(refusal({ campfires: [] }), "tu nie stoi ognisko");
  assert.equal(
    refusal({
      campfires: [
        { at: away(), minutesLeft: 0, emberMinutesLeft: 0, embersUsed: false },
      ],
      berries: 10,
    }),
    "tu nie stoi ognisko",
  );
  assert.equal(
    refusal({
      campfires: [{ at: entrance, minutesLeft: 12 }],
      berries: 10,
    }),
    "ognisko jeszcze płonie",
  );
  assert.equal(refusal({ berries: 10 }), "plecak pełny");
  assert.equal(refusal({ berries: 9 }), null);
});

test("a taking apart that ends where the campfire is gone, burns or the backpack is full changes nothing", () => {
  for (const fields of [
    { campfires: [] },
    { campfires: [{ at: entrance, minutesLeft: 12 }] },
    { berries: 10 },
  ]) {
    const run = at(fields);
    const next = finish(run);
    assert.equal(next.campfires.length, run.campfires.length);
    assert.equal(next.character.backpack.stick, 0);
    assert.deepEqual(next.practice, {});
  }
});

test("it is closed to a character who has not bought „Rozbiórka”", () => {
  const run = at({ skills: {} });
  assert.equal(actionRefusal(run, DISMANTLE), "gałąź niewykupiona");
});

test("after the taking apart a new campfire can be made on the tile, and „Idź — ognisko” leads to another one or refuses", () => {
  const next = finish(at({ sticks: 6 }));
  assert.equal(actionRefusal(next, CRAFT), null);
  assert.equal(actionRefusal(next, TO_CAMPFIRE), "nie ma ogniska");
  const other = finish(
    at({
      campfires: [
        {
          at: entrance,
          minutesLeft: 0,
          emberMinutesLeft: 0,
          embersUsed: false,
        },
        { at: away(), minutesLeft: 0, emberMinutesLeft: 0, embersUsed: false },
      ],
    }),
  );
  assert.equal(actionRefusal(other, TO_CAMPFIRE), null);
});

test("an attack that interrupts it leaves the campfire and gives no stick", () => {
  // Attack generator state 35 draws below the 0.01 chance of Las — głębiej, whose start cooldown
  // lets the first attack fall in minute 181.
  const game = setProgram(
    createCharacter({ ...newKnowingGame(), solvedMaps: ["forest"] }, "Ala")
      .state,
    programFromRules({ condition: ALWAYS, action: { kind: "kick" } }),
  ).state;
  const sent = send(game, { mapId: "forestDeep", characterId: 1 }, 1000).state;
  const campfire = {
    at: { ...sent.run.character.at },
    minutesLeft: 0,
    emberMinutesLeft: 0,
    embersUsed: false,
  };
  const state = {
    ...sent,
    run: {
      ...sent.run,
      campfires: [campfire],
      minute: 180,
      attackRandom: 35,
      current: {
        activity: ruleActivity(DISMANTLE),
        startMinute: 175,
        endMinute: 185,
        stepTo: null,
      },
    },
  };
  const { state: next, events } = advanceMinutes(state, 1);
  assert.ok(events.some((event) => event.kind === "attacked"));
  assert.equal(next.run.current, null);
  assert.deepEqual(next.run.campfires, [campfire]);
  assert.equal(next.run.character.backpack.stick, 0);
});

test("the program takes „Rozbierz — ognisko”, which names nothing", () => {
  const program = programFromRules({ condition: ALWAYS, action: DISMANTLE });
  assert.deepEqual(checkProgram(program, null), program);
  const named = programFromRules({
    condition: ALWAYS,
    action: { ...DISMANTLE, item: "stick" },
  });
  assert.deepEqual(checkProgram(named, null), program);
});

test("the branch „Rozbiórka” of „Wytwarzanie ogniska” is tier 4, costs 3 and opens it, and it is revealed with the tree", () => {
  // decision: D-496 "Each of the seven branches of D-772 stands in the tier of level 4 of its skill"
  // decision: D-772 "Each branch below is no number, has one rank at the price of 3 points and gives what follows its name: „Rozbiórka” of „Wytwarzanie ogniska” opens „Rozbierz — ognisko” (D-68)"
  const branch = BRANCHES.dismantling;
  assert.equal(branch.skill, "campfireCrafting");
  assert.equal(branch.tier, 4);
  assert.deepEqual(branch.costs, [3]);
  assert.deepEqual(branch.effect, {
    kind: "action",
    action: "dismantleCampfire",
  });
  assert.deepEqual(SKILLS.campfireCrafting.thresholds.slice(-2), [900, 1200]);
  assert.deepEqual(ACTIONS.dismantleCampfire.revealedBy, {
    kind: "treeDiscovered",
    skill: "campfireCrafting",
  });
});
