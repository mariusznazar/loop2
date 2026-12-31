// „Oprawianie” (D-1312, D-495, D-496): the levels of the cook's tree, its two branches with their
// tiers and prices, the minutes a dressing takes by the ranks of „Szybkie oprawianie”, and the piece
// of meat more of „Dokładne cięcie”. A dressing takes 20 game minutes and gives 3 pieces of meat from
// a wolf, 5 from a bear, and a carcass takes 5 places. Every number below is written out by hand,
// except the draws, which come from the generator itself and decide only which of two expectations
// holds.
import assert from "node:assert/strict";
import { test } from "node:test";
import { ARCHETYPES } from "../../dist/browser/sim/data/archetypes.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { BRANCHES, SKILLS } from "../../dist/browser/sim/data/skills.js";
import { nextRandom } from "../../dist/browser/sim/random.js";
import {
  newMapRun,
  pickActivity,
  stepMinute,
} from "../../dist/browser/sim/run.js";
import {
  actionMinutes,
  newSkills,
  skillBonus,
  skillProgress,
} from "../../dist/browser/sim/skills.js";
import { programFromRules } from "./program-fixture.mjs";

const forest = MAPS.forest;
const IDLE = programFromRules();
const dress = (item) => ({ kind: "dress", item });

/** The skills of a cook that has `practice` in „Oprawianie” and the ranks `ranks` of its branches. */
const dressing = (practice, ranks = {}) => ({
  dressing: { practice, ranks },
});

/**
 * A map run of Las of a cook at minute 0 whose backpack holds `pieces` and nothing else, with the
 * ranks `ranks` of „Oprawianie”. `capacity` lowers the height of its backpack, where a test needs a
 * full one.
 */
function cookRun({ pieces, ranks = {}, seed = 1, capacity }) {
  const { run } = newMapRun(
    forest,
    seed,
    IDLE,
    { mapId: "forest", characterId: 1 },
    {
      skills: {
        ...newSkills(ARCHETYPES.cook.predispositions),
        ...dressing(5, ranks),
      },
      hasNatureEnergy: false,
    },
  );
  const empty = Object.fromEntries(
    Object.keys(run.character.backpack).map((id) => [id, 0]),
  );
  return {
    ...run,
    character: {
      ...run.character,
      traits:
        capacity === undefined
          ? run.character.traits
          : { ...run.character.traits, carryingCapacity: capacity },
      backpack: { ...empty, ...pieces },
    },
  };
}

/** `run` after it picks „Opraw” of `item` and carries it to its end, with the events of its last minute. */
function dressed(run, item) {
  let current = pickActivity(
    run,
    programFromRules({
      condition: { kind: "always" },
      action: dress(item),
    }),
  ).run;
  assert.deepEqual(
    current.current.activity.action,
    dress(item),
    "precondition",
  );
  const { endMinute } = current.current;
  let events = [];
  while (current.minute < endMinute)
    ({ run: current, events } = stepMinute(current, forest, IDLE));
  return { run: current, events };
}

test("the levels of „Oprawianie” come at 2, 5, 10 and 17 practice, and its 4 points buy 4 of its 6", () => {
  // decision: D-495 "A twenty-fifth character skill, „Oprawianie” (D-1312), gives a level and a point at 2, 5, 10 and 17, in the same data."
  assert.equal(SKILLS.dressing.name, "Oprawianie");
  for (const [practice, level] of [
    [1, 1],
    [2, 2],
    [4, 2],
    [5, 3],
    [10, 4],
    [17, 5],
  ])
    assert.equal(
      skillProgress(dressing(practice), "dressing").level,
      level,
      `practice ${practice}`,
    );
  assert.equal(skillProgress(dressing(17), "dressing").points, 4);
  const costs = Object.values(BRANCHES)
    .filter((branch) => branch.skill === "dressing")
    .flatMap((branch) => branch.costs);
  assert.equal(
    costs.reduce((sum, cost) => sum + cost, 0),
    6,
  );
});

test("„Oprawianie” holds „Szybkie oprawianie” of the first tier and „Dokładne cięcie” of the second, and no third branch", () => {
  // decision: D-496 "„Oprawianie” holds „Szybkie oprawianie” 1 and „Dokładne cięcie” 2, in the same data."
  // decision: D-1312 "„Oprawianie”, a character skill among the predispositions of the cook alone that grows as D-479 gives, has one tree of two branches, whose levels D-495 gives and whose tiers D-496 gives, and holds no branch „Przynęta” (D-770)."
  // decision: D-1312 "Each rank of a branch gives the effect below, and the ranks of a branch cost the points listed, in order"
  assert.deepEqual(
    Object.entries(BRANCHES)
      .filter(([, branch]) => branch.skill === "dressing")
      .map(([id, branch]) => [id, branch.name, branch.tier, branch.costs]),
    [
      ["quickDressing", "Szybkie oprawianie", 1, [1, 1, 1]],
      ["carefulCutting", "Dokładne cięcie", 2, [1, 2]],
    ],
  );
  assert.ok(ARCHETYPES.cook.predispositions.includes("dressing"));
  for (const other of ["elementalMage", "craftsman"])
    assert.equal(
      ARCHETYPES[other].predispositions.includes("dressing"),
      false,
      other,
    );
});

test("the screens show the minutes of „Szybkie oprawianie” and the percent of „Dokładne cięcie” by rank", () => {
  assert.deepEqual(BRANCHES.quickDressing.preview, {
    base: 0,
    step: 4,
    unit: "min skrócenia",
  });
  assert.deepEqual(BRANCHES.carefulCutting.preview, {
    base: 0,
    step: 15,
    unit: "%",
  });
});

test("each rank of „Szybkie oprawianie” takes 4 minutes off a dressing, and no other action", () => {
  // decision: D-1312 "Each rank of a branch gives the effect below, and the ranks of a branch cost the points listed, in order"
  const quick = (ranks) => dressing(2, { quickDressing: ranks });
  for (const [ranks, minutes] of [
    [0, 20],
    [1, 16],
    [2, 12],
    [3, 8],
  ])
    assert.equal(
      actionMinutes(20, "dress", quick(ranks), "bearCarcass"),
      minutes,
      `${ranks} ranks`,
    );
  assert.equal(actionMinutes(15, "cookDish", quick(3), "berrySoup"), 15);
  const run = cookRun({
    pieces: { wolfCarcass: 1 },
    ranks: { quickDressing: 2 },
  });
  assert.equal(dressed(run, "wolfCarcass").run.minute, 12);
});

test("with no rank of „Dokładne cięcie” a dressing draws nothing from its generator", () => {
  const run = cookRun({ pieces: { wolfCarcass: 1 } });
  const done = dressed(run, "wolfCarcass").run;
  assert.equal(done.character.backpack.meat, 3);
  assert.equal(done.dressingRandom, run.dressingRandom);
});

test("a rank of „Dokładne cięcie” gives one piece of meat more exactly when the one draw of a dressing falls under 15 percent, and two under 30", () => {
  // decision: D-1312 "Each rank of a branch gives the effect below, and the ranks of a branch cost the points listed, in order"
  // decision: D-1312 "The chance of „Dokładne cięcie” is drawn once for a dressing, whatever the number of its pieces, from a random generator of its own (D-22)"
  assert.equal(
    skillBonus(dressing(5, { carefulCutting: 1 }), "extraPiece"),
    0.15,
  );
  for (const [ranks, chance] of [
    [1, 0.15],
    [2, 0.3],
  ]) {
    for (const [item, meat] of [
      ["wolfCarcass", 3],
      ["bearCarcass", 5],
    ]) {
      const outcomes = new Set();
      for (let seed = 1; seed <= 40; seed += 1) {
        const run = cookRun({
          pieces: { [item]: 1 },
          ranks: { carefulCutting: ranks },
          seed,
        });
        const draw = nextRandom(run.dressingRandom);
        const done = dressed(run, item).run;
        const extra = draw.value < chance ? 1 : 0;
        const label = `${item}, ${ranks} ranks, seed ${seed}`;
        assert.equal(done.character.backpack.meat, meat + extra, label);
        assert.equal(done.dressingRandom, draw.state, label);
        outcomes.add(extra);
      }
      assert.deepEqual([...outcomes].sort(), [0, 1], "both outcomes were seen");
    }
  }
});

test("a piece of meat more with no room is lost with no word, and the draw is made all the same", () => {
  // decision: D-1312 "The chance of „Dokładne cięcie” is drawn once for a dressing, whatever the number of its pieces, from a random generator of its own (D-22), and the piece more with no room is lost with no entry of the chronicle."
  // A backpack of height 5 holding one bear carcass: the dressing frees 5 places, which its 5 pieces
  // of meat fill. One of height 6 has room for the sixth.
  let drawn = 0;
  for (let seed = 1; seed <= 40; seed += 1) {
    const at = (capacity, ranks) =>
      cookRun({ pieces: { bearCarcass: 1 }, ranks, seed, capacity });
    const full = at(5, { carefulCutting: 2 });
    const draw = nextRandom(full.dressingRandom);
    const lost = dressed(full, "bearCarcass");
    assert.equal(lost.run.character.backpack.meat, 5, `seed ${seed}`);
    assert.equal(lost.run.dressingRandom, draw.state, `seed ${seed}`);
    if (draw.value >= 0.3) continue;
    drawn += 1;
    assert.deepEqual(
      lost.events,
      dressed(at(5, {}), "bearCarcass").events,
      `seed ${seed}`,
    );
    const roomy = dressed(at(6, { carefulCutting: 2 }), "bearCarcass").run;
    assert.equal(roomy.character.backpack.meat, 6, `seed ${seed}`);
  }
  assert.ok(drawn > 0, "precondition: some draw gave the extra piece");
});

test("the same seed gives the same dressing, and the chance moves no generator but its own", () => {
  // decision: D-1312 "The chance of „Dokładne cięcie” is drawn once for a dressing, whatever the number of its pieces, from a random generator of its own (D-22)"
  const run = (ranks) =>
    dressed(
      cookRun({ pieces: { wolfCarcass: 1 }, ranks, seed: 7 }),
      "wolfCarcass",
    ).run;
  const careful = run({ carefulCutting: 2 });
  assert.deepEqual(run({ carefulCutting: 2 }), careful);
  const bare = run({});
  const streams = Object.keys(bare).filter(
    (key) => key.endsWith("Random") && key !== "dressingRandom",
  );
  assert.ok(streams.includes("gatherRandom"), "precondition");
  for (const key of streams) assert.equal(careful[key], bare[key], key);
});
