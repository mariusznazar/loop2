// „Przywołaj — {jedzenie}” (D-25, D-772, D-775): the spell that the branch „Przywołanie” opens brings
// one piece of a food from a revealed tile nearby into the backpack. Every number below is written
// out by hand: it lasts 5 game minutes and costs 35 nature energy, it reaches 2 steps and one more for
// each rank of „Dalsze wyczucie”, and the branch costs 3 points in tier 4 of „Rzucanie czaru
// Wyczucie”.
import assert from "node:assert/strict";
import { test } from "node:test";
import { resourceTargets } from "../../dist/browser/sim/action-targets.js";
import { ACTIONS } from "../../dist/browser/sim/data/actions.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { BRANCHES, SKILLS } from "../../dist/browser/sim/data/skills.js";
import {
  advanceMinutes,
  createCharacter,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { natureEnergyCost } from "../../dist/browser/sim/action-price.js";
import { actionRefusal, judgeProgram } from "../../dist/browser/sim/program.js";
import { checkProgram } from "../../dist/browser/sim/program-check.js";
import { newMapRun, stepMinute } from "../../dist/browser/sim/run.js";
import { reachOf } from "../../dist/browser/sim/understanding.js";
import { programFromRules, ruleActivity } from "./program-fixture.mjs";
import { newKnowingGame } from "./understanding-fixture.mjs";

const forest = MAPS.forest;
const BERRY = { kind: "summon", resource: "berry" };
const ALWAYS = { kind: "always" };
const IDLE = programFromRules();

/** 70 practice give „Rzucanie czaru Wyczucie” 3 points, the price of the branch. */
const BOUGHT = { senseSpell: { practice: 70, ranks: { summoning: 1 } } };
/** 130 practice give 4 points: the branch and one rank of „Dalsze wyczucie”. */
const FARTHER = {
  senseSpell: { practice: 130, ranks: { summoning: 1, furtherSense: 1 } },
};

const HERE = { q: 0, r: 0 };
const ONE = { q: 1, r: 0 };
const OTHER_ONE = { q: -1, r: 0 };
const TWO = { q: 2, r: 0 };
const THREE = { q: 3, r: 0 };

/** A tile of the hand-made layout: revealed, holding `stock`, unless `revealed` says otherwise. */
const tile = (at, stock = {}, revealed = true) => ({
  col: at.q + 5,
  row: at.r + 5,
  at,
  revealed,
  stepMinutes: 10,
  stock,
});

/**
 * A run of Las whose character stands on the first tile of the hand-made `tiles`, at `HERE`, with a
 * backpack of 10 pieces holding `sticks`, 50 nature energy and the branch „Przywołanie” bought unless
 * `skills` says otherwise. The character's own tile holds nothing unless `tiles` gives it.
 */
function at({ tiles = [], skills = BOUGHT, energy = 50, sticks = 0 } = {}) {
  const { run } = newMapRun(forest, 1, IDLE, {
    mapId: "forest",
    characterId: 1,
  });
  const own = tiles.some((each) => each.at.q === 0 && each.at.r === 0);
  const backpack = Object.fromEntries(
    Object.keys(run.character.backpack).map((id) => [id, 0]),
  );
  return {
    ...run,
    natureEnergy: energy,
    tiles: own ? tiles : [tile(HERE), ...tiles],
    character: {
      ...run.character,
      at: HERE,
      traits: { ...run.character.traits, carryingCapacity: 10 },
      skills: { ...run.character.skills, ...skills },
      backpack: { ...backpack, stick: sticks },
    },
  };
}

/** The minute in which the `action` of `run` ends: the run after it and its events. */
const land = (run, action = BERRY) =>
  stepMinute(
    {
      ...run,
      current: {
        activity: ruleActivity(action),
        startMinute: run.minute - 4,
        endMinute: run.minute + 1,
        stepTo: null,
      },
    },
    forest,
    IDLE,
  );

/** The map run of `run` after the minute in which its `action` ends. */
const finish = (run, action = BERRY) => land(run, action).run;

/** The pieces of the resource left on the tile at `place`. */
const left = (run, place, resource = "berry") =>
  run.tiles.find((each) => each.at.q === place.q && each.at.r === place.r)
    .stock[resource];

test("a berry of a revealed tile 2 steps away is in the backpack after 5 minutes, the tile holds one less and 35 nature energy leaves at the end", () => {
  // decision: D-775 "It takes the piece from the nearest revealed tile that holds the thing within the radius of „Wyczuj” (D-25), the bought ranks of „Dalsze wyczucie” and the tile of the character included, and of tiles equally near from the one earlier in the list of the map's tiles."
  // decision: D-775 "It lasts 5 game minutes and costs 35 nature energy, which leaves when the piece comes"
  const program = programFromRules({ condition: ALWAYS, action: BERRY });
  const ready = {
    ...at({ tiles: [tile(TWO, { berry: 3 })] }),
    current: {
      activity: { kind: "wait" },
      startMinute: 0,
      endMinute: 1,
      stepTo: null,
    },
  };
  let run = stepMinute(ready, forest, program).run;
  assert.deepEqual(run.current.activity.action, BERRY);
  assert.equal(run.current.endMinute - run.current.startMinute, 5);
  for (let minute = 0; minute < 4; minute += 1)
    run = stepMinute(run, forest, program).run;
  assert.equal(run.character.backpack.berry, 0);
  assert.equal(run.natureEnergy, 52.5, "nothing paid before the end");
  run = stepMinute(run, forest, program).run;
  assert.equal(run.character.backpack.berry, 1);
  assert.equal(left(run, TWO), 2);
  assert.equal(run.natureEnergy, 18, "50 + 6 × 0.5 − 35");
  assert.deepEqual(run.character.at, HERE);
});

test("the character's own tile comes first, then the nearest tile, then of equally near ones the earlier on the list", () => {
  const here = finish(
    at({
      tiles: [tile(ONE, { berry: 2 }), tile(HERE, { berry: 2 })],
    }),
  );
  assert.deepEqual([left(here, ONE), left(here, HERE)], [2, 1]);
  const nearer = finish(
    at({ tiles: [tile(TWO, { berry: 2 }), tile(ONE, { berry: 2 })] }),
  );
  assert.deepEqual([left(nearer, TWO), left(nearer, ONE)], [2, 1]);
  const first = finish(
    at({ tiles: [tile(ONE, { berry: 2 }), tile(OTHER_ONE, { berry: 2 })] }),
  );
  assert.deepEqual([left(first, ONE), left(first, OTHER_ONE)], [1, 2]);
  const turned = finish(
    at({ tiles: [tile(OTHER_ONE, { berry: 2 }), tile(ONE, { berry: 2 })] }),
  );
  assert.deepEqual([left(turned, OTHER_ONE), left(turned, ONE)], [1, 2]);
});

test("a nearer tile that is unrevealed or holds no piece is passed over, and the last piece leaves the tile holding none", () => {
  const run = finish(
    at({
      tiles: [
        tile(HERE, { berry: 0 }),
        tile(ONE, { berry: 2 }, false),
        tile(TWO, { berry: 1 }),
      ],
    }),
  );
  assert.equal(run.character.backpack.berry, 1);
  assert.deepEqual([left(run, ONE), left(run, TWO)], [2, 0]);
});

test("a rank of „Dalsze wyczucie” reaches a berry 3 steps away, which is too far without it", () => {
  // decision: D-775 "It takes the piece from the nearest revealed tile that holds the thing within the radius of „Wyczuj” (D-25), the bought ranks of „Dalsze wyczucie” and the tile of the character included, and of tiles equally near from the one earlier in the list of the map's tiles."
  const tiles = [tile(THREE, { berry: 1 })];
  assert.equal(actionRefusal(at({ tiles }), BERRY), "jagoda leży za daleko");
  assert.equal(finish(at({ tiles })).character.backpack.berry, 0);
  const farther = at({ tiles, skills: FARTHER });
  assert.equal(actionRefusal(farther, BERRY), null);
  assert.equal(finish(farther).character.backpack.berry, 1);
});

test("it always brings the piece, whatever the generator of gathering holds, and leaves that generator", () => {
  // decision: D-775 "It always brings the piece, where a gathering may miss (D-66)"
  for (let gatherRandom = 1; gatherRandom <= 20; gatherRandom += 1) {
    const run = finish({
      ...at({ tiles: [tile(ONE, { berry: 1 })] }),
      gatherRandom,
    });
    assert.equal(run.character.backpack.berry, 1, `generator ${gatherRandom}`);
    assert.equal(run.gatherRandom, gatherRandom);
  }
});

test("it practises „Rzucanie czaru Wyczucie” once and no gathering", () => {
  // decision: D-775 "One finished „Przywołaj” gives one practice of „Rzucanie czaru Wyczucie” and none of „Zbieranie małych przedmiotów”."
  const run = finish(at({ tiles: [tile(ONE, { berry: 2 })] }));
  assert.deepEqual(run.practice, { senseSpell: 1 });
});

test("it is refused with no known place, then too far, then the backpack full, then too little energy, then with no branch", () => {
  // decision: D-380 "At „Rozbierz — ognisko” and at „Przywołaj” a reason about the place, the campfire on the tile or where the thing lies, stands before „plecak pełny”."
  const unknown = [
    tile(ONE, { berry: 1 }, false),
    tile(TWO, { berry: 0 }),
    tile(OTHER_ONE, { mushroom: 1 }),
  ];
  const far = [tile(THREE, { berry: 1 })];
  const near = [tile(ONE, { berry: 1 })];
  const refusal = (fields) => actionRefusal(at(fields), BERRY);
  const full = { sticks: 10, energy: 0, skills: {} };
  assert.equal(
    refusal({ tiles: unknown, ...full }),
    "nie znasz miejsca, gdzie leży jagoda",
  );
  assert.equal(refusal({ tiles: far, ...full }), "jagoda leży za daleko");
  assert.equal(refusal({ tiles: near, ...full }), "plecak pełny");
  assert.equal(
    refusal({ tiles: near, energy: 34, skills: {} }),
    "brak energii natury: 34 z 35",
  );
  assert.equal(refusal({ tiles: near, skills: {} }), "gałąź niewykupiona");
  assert.equal(refusal({ tiles: near, energy: 35 }), null);
});

test("landing with no place, too far, the backpack full or short of its price changes nothing and gives no practice", () => {
  for (const fields of [
    { tiles: [tile(ONE, { berry: 1 }, false)] },
    { tiles: [tile(THREE, { berry: 1 })] },
    { tiles: [tile(ONE, { berry: 1 })], sticks: 10 },
    { tiles: [tile(ONE, { berry: 1 })], energy: 20 },
  ]) {
    const before = at(fields);
    const run = finish(before);
    assert.deepEqual(run.tiles, before.tiles);
    assert.deepEqual(run.character.backpack, before.character.backpack);
    assert.equal(run.natureEnergy, before.natureEnergy + 0.5);
    assert.deepEqual(run.practice, {});
  }
});

test("a landing with exactly the price left brings the piece, and no landing gives an event of its own", () => {
  // decision: D-775 "It lasts 5 game minutes and costs 35 nature energy, which leaves when the piece comes"
  const kinds = (events) => events.map((event) => event.kind);
  const ended = ["activityFinished", "activityStarted"];
  // 34.5 and the 0.5 that comes back in the minute make the price of 35.
  const paid = land(at({ tiles: [tile(ONE, { berry: 1 })], energy: 34.5 }));
  assert.equal(paid.run.character.backpack.berry, 1);
  assert.equal(paid.run.natureEnergy, 0);
  assert.deepEqual(kinds(paid.events), ended);
  const short = land(at({ tiles: [tile(ONE, { berry: 1 })], energy: 34 }));
  assert.equal(short.run.character.backpack.berry, 0);
  assert.deepEqual(kinds(short.events), ended);
});

test("a rule with a food not yet discovered names the food", () => {
  const knowing = newKnowingGame();
  const understanding = {
    ...knowing.understanding,
    items: knowing.understanding.items.filter((item) => item !== "mushroom"),
  };
  const program = programFromRules({
    condition: ALWAYS,
    action: { kind: "summon", resource: "mushroom" },
  });
  const run = at();
  const judged = judgeProgram(run, program, {
    reach: reachOf({ ...knowing, understanding, run }),
  });
  assert.equal(judged.rules[1].reason, "jeszcze nieodkryte: grzyb");
});

test("„Tańsze wyczucie” does not lower its price", () => {
  // decision: D-775 "It lasts 5 game minutes and costs 35 nature energy, which leaves when the piece comes, so an attack that interrupts it takes neither energy nor a piece, and „Tańsze wyczucie” does not lower the price."
  const skills = {
    senseSpell: { practice: 710, ranks: { summoning: 1, cheaperSense: 2 } },
  };
  assert.equal(natureEnergyCost(BERRY, skills), 35);
});

test("it brings the foods of the maps, and the check of a program refuses a stick and every other thing", () => {
  // decision: D-775 "„Przywołaj — {jedzenie}”, a spell outside combat that the bought branch „Przywołanie” opens, brings into the backpack one piece of a food that lies on the map, the berry or the mushroom, and never a stick, a stone or another thing that is no food."
  assert.deepEqual(resourceTargets("summon"), ["berry", "mushroom"]);
  const program = (resource) =>
    programFromRules({
      condition: ALWAYS,
      action: { kind: "summon", resource },
    });
  for (const resource of ["berry", "mushroom"])
    assert.deepEqual(
      checkProgram(program(resource), null),
      program(resource),
      resource,
    );
  for (const resource of ["stick", "moss", "nothing"])
    assert.throws(
      () => checkProgram(program(resource), null),
      /^ProgramCheckError|program:/,
      resource,
    );
  const run = finish(at({ tiles: [tile(ONE, { mushroom: 2 })] }), {
    kind: "summon",
    resource: "mushroom",
  });
  assert.equal(run.character.backpack.mushroom, 1);
  assert.equal(left(run, ONE, "mushroom"), 1);
});

/** A game whose character, sent to `mapId`, holds „Przywołanie” and a revealed berry 1 step away. */
function sentWith(mapId, { game = newKnowingGame(), current, run = {} }) {
  const created = setProgram(
    createCharacter({ ...game, solvedMaps: ["forest"] }, "Ala").state,
    programFromRules({ condition: ALWAYS, action: { kind: "kick" } }),
  ).state;
  const sent = send(created, { mapId, characterId: 1 }, 1000).state;
  return {
    ...sent,
    run: {
      ...sent.run,
      tiles: [tile(HERE), tile(ONE, { berry: 2 })],
      character: {
        ...sent.run.character,
        at: HERE,
        skills: { ...sent.run.character.skills, ...BOUGHT },
      },
      natureEnergy: 50,
      current: {
        activity: ruleActivity(BERRY),
        stepTo: null,
        ...current,
      },
      ...run,
    },
  };
}

test("a summoned berry reveals what a gathered one reveals", () => {
  // decision: D-121 "A piece that „Przywołaj” brings (D-775) brings into the Understanding what the same thing gathered brings, „Wytwórz” included."
  const knowing = newKnowingGame();
  const { understanding } = knowing;
  const game = {
    ...knowing,
    understanding: {
      ...understanding,
      actions: understanding.actions.filter(
        (kind) => kind !== "eat" && kind !== "craft",
      ),
      conditions: understanding.conditions.filter(
        (kind) => kind !== "itemBelow",
      ),
    },
  };
  const state = sentWith("forestDeep", {
    game,
    current: { startMinute: 0, endMinute: 1 },
  });
  const { state: next } = advanceMinutes(state, 1);
  assert.equal(next.run.character.backpack.berry, 1);
  assert.ok(next.understanding.actions.includes("eat"), "a berry gathered");
  assert.ok(
    next.understanding.actions.includes("craft"),
    "an ingredient of a recipe",
  );
  assert.ok(
    !next.understanding.conditions.includes("itemBelow"),
    "the ingredient brings no condition",
  );
});

test("an attack that interrupts it takes neither a berry nor nature energy", () => {
  // decision: D-775 "It lasts 5 game minutes and costs 35 nature energy, which leaves when the piece comes, so an attack that interrupts it takes neither energy nor a piece, and „Tańsze wyczucie” does not lower the price."
  // Attack generator state 35 draws below the 0.01 chance of Las — głębiej, whose start cooldown
  // lets the first attack fall in minute 181.
  const state = sentWith("forestDeep", {
    current: { startMinute: 180, endMinute: 185 },
    run: { minute: 180, attackRandom: 35 },
  });
  const { state: next, events } = advanceMinutes(state, 1);
  assert.ok(events.some((event) => event.kind === "attacked"));
  assert.equal(next.run.current, null);
  assert.equal(next.run.character.backpack.berry, 0);
  assert.equal(left(next.run, ONE), 2);
  assert.ok(next.run.natureEnergy >= 50, "nothing paid");
});

test("the branch „Przywołanie” closes tier 4 of „Rzucanie czaru Wyczucie” for 3 points and opens „Przywołaj” of the group Czary, after „Wyczuj”", () => {
  // decision: D-496 "Each of the seven branches of D-772 stands in the tier of level 4 of its skill"
  // decision: D-772 "Each branch below is no number, has one rank at the price of 3 points and gives what follows its name"
  const branch = BRANCHES.summoning;
  assert.equal(branch.skill, "senseSpell");
  assert.equal(branch.tier, 4);
  assert.deepEqual(branch.costs, [3]);
  assert.deepEqual(branch.effect, { kind: "action", action: "summon" });
  assert.deepEqual(
    SKILLS.senseSpell.thresholds,
    [10, 30, 70, 130, 220, 340, 500, 710],
  );
  const kinds = Object.keys(ACTIONS);
  assert.equal(kinds[kinds.indexOf("sense") + 1], "summon");
  assert.equal(ACTIONS.summon.group, "spells");
  assert.deepEqual(ACTIONS.summon.revealedBy, {
    kind: "treeDiscovered",
    skill: "senseSpell",
  });
});
