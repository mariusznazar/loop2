// The loot of a beaten attack (D-480): a beaten wolf leaves its skin and its fang, a beaten bear its fur, and
// a fox nothing. The pieces come into the backpack in the minute the turns of the encounter resolve, in the
// order of the creature's row, each while the backpack has room under its height, the cap of all pieces
// together (D-64), which the item worn on „Plecy” raises; what has no room is lost (D-460). No attack that
// is not beaten leaves loot, and the event of the loot follows the events of the turns (D-340). Expected
// values are written out here from the rows of the data and the decision's examples: a backpack of 15
// pieces, a wolf of 8 kicks and a bear of 6 blows of a club.
import assert from "node:assert/strict";
import { test } from "node:test";
import { createCharacter, setProgram } from "../../dist/browser/sim/game.js";
import { CREATURES } from "../../dist/browser/sim/data/creatures.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { pieceOfKind } from "../../dist/browser/sim/pieces.js";
import {
  endLoopRun,
  advanceLoopRun,
  startLoop,
} from "../../dist/browser/sim/loop.js";
import { newMapRun, stepMinute } from "../../dist/browser/sim/run.js";
import { programFromRules } from "./program-fixture.mjs";
import { newKnowingGame, completedByAll } from "./understanding-fixture.mjs";

/** A real moment of the browser's clock, in ms. */
const T0 = 1_760_000_000_000;
const ALWAYS = { kind: "always" };
const rule = (action) => ({ condition: ALWAYS, action });
const entry = (item, count) => ({ item, count });
const KICK = programFromRules(rule({ kind: "kick" }));
const GUST = programFromRules(rule({ kind: "gust" }));
const CLUB = programFromRules(rule({ kind: "strike", item: "club" }));
const NOTHING = programFromRules();

/**
 * A map run of Las at minute 0 whose character holds `backpack` in counts and `backpackPieces`, wears the
 * `gear` given beside the empty slots, whose body holds `health`, and whose encounter with `creature`
 * resolves in the next game minute.
 */
function encounter({
  program,
  creature = "wolf",
  backpack = {},
  backpackPieces = [],
  gear = {},
  health = 100,
}) {
  const { run } = newMapRun(MAPS.forest, 1, program, {
    mapId: "forest",
    characterId: 1,
  });
  return {
    ...run,
    body: { ...run.body, health },
    character: {
      ...run.character,
      backpack: { ...run.character.backpack, ...backpack },
      backpackPieces,
      gear: { ...run.character.gear, ...gear },
    },
    activeCombat: { creatureId: creature, attackMinute: 0, resolveMinute: 1 },
  };
}

/** The events of the one game minute in which the encounter resolves, and the run after it. */
function resolve(options) {
  return stepMinute(encounter(options), MAPS.forest, options.program);
}

function kindsOf(events) {
  return events.map((event) => event.kind);
}

test("the rows of the data give a wolf its skin and fang, a bear its fur, and a fox nothing", () => {
  // decision: D-480 "A beaten attack leaves the loot the data of its creature give — from each wolf 1 skin and 1 fang, from the bear 1 fur, always — as pieces of counted items, which come by themselves at the beating, with no action of the character, into the backpack in the order of the creature's row of data."
  assert.deepEqual(CREATURES.wolf.loot, [
    entry("wolfHide", 1),
    entry("wolfFang", 1),
  ]);
  assert.deepEqual(CREATURES.bear.loot, [entry("bearFur", 1)]);
  assert.deepEqual(CREATURES.fox.loot, []);
});

test("a beaten wolf with room puts its skin and its fang into the backpack in the minute its turns resolve, then the loot event", () => {
  // decision: D-480 "What the backpack cannot hold is lost, and the chronicle gives the loot and what of it was lost in an entry of its own (D-340)."
  // decision: D-64 "The backpack's cap counts the places that all its items take together, and its height is the character's carrying capacity, raised by the item worn on „Plecy” where one is worn."
  const { run, events } = resolve({ program: KICK });

  assert.equal(
    events.find((event) => event.kind === "combatEnded")?.outcome,
    "creatureDefeated",
    "precondition: the wolf is beaten",
  );
  assert.equal(run.character.backpack.wolfHide, 1);
  assert.equal(run.character.backpack.wolfFang, 1);
  assert.equal(run.minute, 1, "the loot comes in the minute the turns resolve");
  const ended = kindsOf(events).indexOf("combatEnded");
  assert.deepEqual(events[ended + 1], {
    kind: "looted",
    minute: 1,
    creature: "wolf",
    taken: [entry("wolfHide", 1), entry("wolfFang", 1)],
    lost: [],
  });
});

// Catches a completion checked before the loot enters the backpack. No map of the data asks for a piece
// of loot, so a solving condition that does is laid on Las.
test("the loot of a beaten wolf can complete the map in the minute its turns resolve", () => {
  // decision: D-71 "The loot of a creature beaten in those turns enters the backpack (D-480) before completion is checked."
  const asking = {
    ...MAPS.forest,
    solving: { backpackItem: { item: "wolfHide", count: 1 } },
  };
  const { run, events } = stepMinute(
    encounter({ program: KICK }),
    asking,
    KICK,
  );

  assert.equal(run.completion?.minute, 1);
  assert.deepEqual(kindsOf(events).slice(-2), ["looted", "mapRunCompleted"]);
});

test("a beaten wolf with room for one piece takes the skin and loses the fang, in the order of the row", () => {
  // decision: D-480 "What the backpack cannot hold is lost, and the chronicle gives the loot and what of it was lost in an entry of its own (D-340)."
  // decision: D-64 "The backpack's cap counts the places that all its items take together, and its height is the character's carrying capacity, raised by the item worn on „Plecy” where one is worn."
  const { run, events } = resolve({ program: KICK, backpack: { stone: 14 } });

  assert.equal(run.character.backpack.wolfHide, 1);
  assert.equal(run.character.backpack.wolfFang, 0);
  assert.equal(
    Object.values(run.character.backpack).reduce((sum, n) => sum + n, 0),
    15,
  );
  assert.deepEqual(
    events.find((event) => event.kind === "looted"),
    {
      kind: "looted",
      minute: 1,
      creature: "wolf",
      taken: [entry("wolfHide", 1)],
      lost: [entry("wolfFang", 1)],
    },
  );
});

test("a row that leaves more pieces of an item than the backpack has room for takes what fits and loses the rest", () => {
  // decision: D-480 "What the backpack cannot hold is lost, and the chronicle gives the loot and what of it was lost in an entry of its own (D-340)."
  // No row of the data leaves more than one piece of an item, so a row of three skins is laid on the wolf.
  const row = CREATURES.wolf.loot;
  CREATURES.wolf.loot = [entry("wolfHide", 3)];
  try {
    const { run, events } = resolve({ program: KICK, backpack: { stone: 14 } });

    assert.equal(run.character.backpack.wolfHide, 1);
    assert.deepEqual(
      events.find((event) => event.kind === "looted"),
      {
        kind: "looted",
        minute: 1,
        creature: "wolf",
        taken: [entry("wolfHide", 1)],
        lost: [entry("wolfHide", 2)],
      },
    );
  } finally {
    CREATURES.wolf.loot = row;
  }
});

test("a beaten wolf with a full backpack takes nothing and loses both pieces", () => {
  // decision: D-64 "The backpack's cap counts the places that all its items take together, and its height is the character's carrying capacity, raised by the item worn on „Plecy” where one is worn."
  const { run, events } = resolve({ program: KICK, backpack: { stone: 15 } });

  assert.equal(run.character.backpack.wolfHide, 0);
  assert.equal(run.character.backpack.wolfFang, 0);
  assert.equal(run.character.backpack.stone, 15);
  assert.deepEqual(
    events.find((event) => event.kind === "looted"),
    {
      kind: "looted",
      minute: 1,
      creature: "wolf",
      taken: [],
      lost: [entry("wolfHide", 1), entry("wolfFang", 1)],
    },
  );
});

// The height of the backpack with the item worn on „Plecy” is 15 raised by the pieces its row gives, so
// the loot is bounded by that height (D-64). The raise is read from the row, never pinned here.
const RAISE = ITEMS.hideCarrier?.carries?.pieces;
const WORN_ON_BACK = { back: "hideCarrier" };

test("a beaten wolf takes its loot up to the height the item worn on „Plecy” raises, and loses what is left", () => {
  // decision: D-64 "The backpack's cap counts the places that all its items take together, and its height is the character's carrying capacity, raised by the item worn on „Plecy” where one is worn."
  // decision: D-480 "What the backpack cannot hold is lost, and the chronicle gives the loot and what of it was lost in an entry of its own (D-340)."
  assert.ok(Number.isInteger(RAISE) && RAISE > 0, `the raise ${RAISE}`);
  // One piece of room under the height: the skin fits, the fang is lost.
  const { run, events } = resolve({
    program: KICK,
    backpack: { stone: 15 + RAISE - 1 },
    gear: WORN_ON_BACK,
  });
  assert.equal(run.character.backpack.wolfHide, 1);
  assert.equal(run.character.backpack.wolfFang, 0);
  assert.deepEqual(
    events.find((event) => event.kind === "looted"),
    {
      kind: "looted",
      minute: 1,
      creature: "wolf",
      taken: [entry("wolfHide", 1)],
      lost: [entry("wolfFang", 1)],
    },
  );
});

test("a beaten wolf with the backpack at the height the item worn on „Plecy” raises takes nothing", () => {
  // decision: D-64 "The backpack's cap counts the places that all its items take together, and its height is the character's carrying capacity, raised by the item worn on „Plecy” where one is worn."
  assert.ok(Number.isInteger(RAISE) && RAISE > 0, `the raise ${RAISE}`);
  const { run, events } = resolve({
    program: KICK,
    backpack: { stone: 15 + RAISE },
    gear: WORN_ON_BACK,
  });
  assert.equal(run.character.backpack.wolfHide, 0);
  assert.equal(run.character.backpack.wolfFang, 0);
  assert.deepEqual(
    events.find((event) => event.kind === "looted"),
    {
      kind: "looted",
      minute: 1,
      creature: "wolf",
      taken: [],
      lost: [entry("wolfHide", 1), entry("wolfFang", 1)],
    },
  );
});

test("a beaten bear puts its fur into the backpack", () => {
  // decision: D-480 "A beaten attack leaves the loot the data of its creature give — from each wolf 1 skin and 1 fang, from the bear 1 fur, always — as pieces of counted items, which come by themselves at the beating, with no action of the character, into the backpack in the order of the creature's row of data."
  // The club of 12 damage and 20 blows beats the bear's 66 health in 6 strikes; the bear's blows of 7, 7 and 24
  // and its counterattack of 15 need the character's 300 health to last them, so the beating is the one this
  // test reads.
  const { run, events } = resolve({
    program: CLUB,
    creature: "bear",
    backpack: { club: 1 },
    backpackPieces: [pieceOfKind("club")],
    health: 300,
  });

  assert.equal(
    events.find((event) => event.kind === "combatEnded")?.outcome,
    "creatureDefeated",
    "precondition: the bear is beaten",
  );
  assert.equal(run.character.backpack.bearFur, 1);
  assert.deepEqual(
    events.find((event) => event.kind === "looted"),
    {
      kind: "looted",
      minute: 1,
      creature: "bear",
      taken: [entry("bearFur", 1)],
      lost: [],
    },
  );
});

test("a beaten fox leaves no loot and no loot event", () => {
  // decision: D-480 "A beaten attack leaves the loot the data of its creature give — from each wolf 1 skin and 1 fang, from the bear 1 fur, always — as pieces of counted items, which come by themselves at the beating, with no action of the character, into the backpack in the order of the creature's row of data."
  const { run, events } = resolve({
    program: KICK,
    creature: "fox",
    health: 300,
  });

  assert.equal(
    events.find((event) => event.kind === "combatEnded")?.outcome,
    "creatureDefeated",
    "precondition: the fox is beaten",
  );
  assert.equal(
    events.some((event) => event.kind === "looted"),
    false,
  );
  assert.equal(run.character.backpack.wolfHide, 0);
  assert.equal(run.character.backpack.bearFur, 0);
});

test("an attack the character does not beat leaves nothing: a flight by „Podmuch” does", () => {
  // decision: D-480 "A beaten attack leaves the loot the data of its creature give — from each wolf 1 skin and 1 fang, from the bear 1 fur, always — as pieces of counted items, which come by themselves at the beating, with no action of the character, into the backpack in the order of the creature's row of data."
  // decision: D-146 "„Podmuch” ends the encounter at the action of the character with no beaten creature: the attack remains unbeaten, and the record of the encounter gives that end a result of its own, other than the leaving of the creature at the limit of turns."
  const { run, events } = resolve({ program: GUST });

  assert.equal(
    events.find((event) => event.kind === "combatEnded")?.outcome,
    "characterFled",
    "precondition: the flight",
  );
  assert.equal(
    events.some((event) => event.kind === "looted"),
    false,
  );
  assert.equal(run.character.backpack.wolfHide, 0);
  assert.equal(run.character.backpack.wolfFang, 0);
});

test("an attack that leaves its creature at the limit of turns leaves nothing", () => {
  // decision: D-146 "The current data limits an encounter to 40 rounds, in each of which the character has an action and a defence; if both survive that limit the creature leaves and the attack remains unbeaten."
  // The character holds 1000 health, so the wolf's 40 blows of 4 and 10 in turn do not kill it, and no rule is feasible.
  const { run, events } = resolve({ program: NOTHING, health: 1000 });

  assert.equal(
    events.find((event) => event.kind === "combatEnded")?.outcome,
    "creatureDeparted",
    "precondition: the creature leaves",
  );
  assert.equal(
    events.some((event) => event.kind === "looted"),
    false,
  );
  assert.equal(run.character.backpack.wolfHide, 0);
});

test("a character that dies in the turns leaves no loot", () => {
  // decision: D-146 "The encounter ends immediately when either side reaches zero health: a creature at zero makes a beaten attack, and a character at zero dies of combat in the minute of the turns, before it can answer a lethal strike"
  const { run, events } = resolve({ program: NOTHING });

  assert.equal(
    events.find((event) => event.kind === "characterDied")?.cause,
    "combat",
    "precondition: the character dies",
  );
  assert.equal(
    events.some((event) => event.kind === "looted"),
    false,
  );
  assert.equal(run.character.backpack.wolfHide, 0);
});

test("in an earning loop the beaten wolf's skin goes into the backpack, and reaches the chest at the completion by the trip plan", () => {
  // decision: D-179 "The trip plan is a field of the program, both its lists are bound at the start of a map run — the list of what comes out as a frozen snapshot — and at a completion only what that list names goes to the chest."
  const program = {
    ...KICK,
    tripPlan: { take: [], bring: [entry("wolfHide", 1)] },
  };
  let state = setProgram(newKnowingGame(), program).state;
  state = createCharacter(state, "Ala").state;
  state = completedByAll({
    ...state,
    solvedMaps: ["forestEdge", "forest"],
    team: { ...state.team, chest: { pieces: {} } },
  });
  const started = startLoop(
    state,
    { mapId: "forest", characterId: 1 },
    T0,
  ).state;
  const loop = started.loops[1];
  // One game minute before the streak of 480 solves Las, the wolf's encounter resolves in that minute.
  const primed = {
    ...started,
    loops: {
      ...started.loops,
      1: {
        ...loop,
        run: {
          ...loop.run,
          body: { ...loop.run.body, health: 100 },
          streak: 479,
          activeCombat: {
            creatureId: "wolf",
            attackMinute: loop.run.minute,
            resolveMinute: loop.run.minute + 1,
          },
        },
      },
    },
  };
  const passed = advanceLoopRun(primed, 1, 1).state;

  assert.ok(
    passed.loops[1].run.completion,
    "precondition: the fight completes the map",
  );
  assert.equal(passed.loops[1].run.character.backpack.wolfHide, 1);
  const ended = endLoopRun(passed, 1, T0).state;
  assert.equal(ended.team.chest.pieces.wolfHide, 1);
});
