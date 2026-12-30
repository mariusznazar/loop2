// D-141, D-481, D-830: the gear each side of a turn leaves, told beside the turns of an attack under
// way, so that the scene can dress the character turn by turn. Every expected gear and turn is written
// out here: the fox strikes in each of its turns, and a shield of 3 blows breaks at the third.
import assert from "node:assert/strict";
import { test } from "node:test";
import { CREATURES } from "../../dist/browser/sim/data/creatures.js";
import { advanceMinutes, withSaveTime } from "../../dist/browser/sim/game.js";
import { encounterTurns } from "../../dist/browser/sim/run-readouts.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import { attackedRun, shieldedWithCap } from "./attack-fixture.mjs";
import { programFromRules } from "./program-fixture.mjs";
// The fox of this file, 24 health and bites of 3 and 8, is the one the fixture lays.
import "./small-fox-fixture.mjs";

const ALWAYS = { kind: "always" };
const KICK = programFromRules({ condition: ALWAYS, action: { kind: "kick" } });
const PUT_ON_CAP = programFromRules(
  { condition: ALWAYS, action: { kind: "equip", item: "fiberCap" } },
  { condition: ALWAYS, action: { kind: "kick" } },
);
const SAVED_MS = 1_760_000_000_000;
/** A map each creature attacks on; a creature added to the data needs its row here. */
const MAP_OF = { wolf: "forestRavine", bear: "forestLair", fox: "forestDeep" };

const shield = (blows, reduction = 2) => ({
  kind: "hideShield",
  numbers: { reduction, blows },
  wear: 0,
});
const CAP = {
  kind: "fiberCap",
  numbers: { insulation: 8, minutes: 480 },
  wear: 0,
};

/**
 * The game in the minute of an attack on `mapId` with `program`, the character holding `worn` in its
 * second hand, a fibre cap in its backpack and no branch bought.
 */
function attacked(program, { worn = null, mapId = "forestDeep" }) {
  return attackedRun(program, {
    mapId,
    change: (character) => ({
      ...shieldedWithCap(character, worn, CAP),
      skills: {},
    }),
  });
}

/** The head and the second hand told after each side of the turn `turn`. */
function told(turns, turn) {
  const { creature, character } = turns.gearAfterTurns?.[turn] ?? {};
  const places = (gear) => gear && [gear.head, gear.secondHand];
  return { creature: places(creature), character: places(character) };
}

test("„Załóż” in a turn before the last is told after the character's side of that turn and stays", () => {
  const turns = encounterTurns(attacked(PUT_ON_CAP, {}));

  assert.equal(turns.result.exchanges[0].characterAction.action.kind, "equip");
  assert.ok(turns.result.exchanges.length > 1, "precondition: not the last");
  assert.deepEqual(told(turns, 0), {
    creature: ["fiberCap", null],
    character: ["fiberCap", null],
  });
  assert.deepEqual(told(turns, 1), {
    creature: ["fiberCap", null],
    character: ["fiberCap", null],
  });
});

for (const [name, reduction, damage] of [
  ["a blow that took health", 2, 1],
  ["a blow that took no health", 9, 0],
]) {
  test(`a shield that breaks in the middle at ${name} is gone from the creature's side of that turn`, () => {
    const turns = encounterTurns(
      attacked(KICK, { worn: shield(3, reduction) }),
    );

    assert.equal(turns.result.exchanges[2].creatureAction.damage, damage);
    assert.ok(turns.result.exchanges.length > 3, "precondition: in the middle");
    assert.deepEqual(told(turns, 1), {
      creature: [null, "hideShield"],
      character: [null, "hideShield"],
    });
    // The character's turn comes before the blow that breaks the shield.
    assert.deepEqual(told(turns, 2), {
      creature: [null, null],
      character: [null, "hideShield"],
    });
    assert.deepEqual(told(turns, 3), {
      creature: [null, null],
      character: [null, null],
    });
  });
}

test("the gear told for the last turn is the gear of the run once the fight is resolved, for every creature", () => {
  assert.deepEqual(Object.keys(CREATURES).sort(), Object.keys(MAP_OF).sort());
  for (const [creature, mapId] of Object.entries(MAP_OF)) {
    const state = attacked(PUT_ON_CAP, { worn: shield(1), mapId });
    assert.equal(state.run.activeCombat.creatureId, creature, "precondition");
    const turns = encounterTurns(state);
    const after = advanceMinutes(state, 5).state.run;

    assert.deepEqual(
      [after.character.gear.head, after.character.gear.secondHand],
      ["fiberCap", null],
      `precondition: the fight changed the gear, ${creature}`,
    );
    assert.equal(
      turns.gearAfterTurns?.length,
      turns.result.exchanges.length,
      creature,
    );
    assert.deepEqual(
      turns.gearAfterTurns.at(-1).creature,
      after.character.gear,
      creature,
    );
  }
});

test("the gear of the turns is handed on only where a fight was resolved", () => {
  const state = attacked(KICK, { worn: shield(3) });

  assert.equal(
    Object.hasOwn(advanceMinutes(state, 4), "gearAfterTurns"),
    false,
  );
  assert.equal(Object.hasOwn(advanceMinutes(state, 5), "gearAfterTurns"), true);
  // A later minute of the same span, with no fight, keeps it.
  assert.equal(Object.hasOwn(advanceMinutes(state, 6), "gearAfterTurns"), true);
});

test("a fight that broke a shield leaves the saved game, the events and the records of the turns as before", () => {
  // decision: D-481 "The break of a shield gives no event of the simulation and no entry of the chronicle, and the record of a turn of an encounter holds nothing of it."
  const { state, events } = advanceMinutes(
    attacked(KICK, { worn: shield(3) }),
    5,
  );
  const saved = JSON.parse(
    JSON.stringify(savedGame(withSaveTime(state, SAVED_MS))),
  );

  // The reader refuses a field it does not know.
  assert.equal(loadSavedGame(saved).ok, true);
  assert.equal(JSON.stringify(saved).includes("gearAfterTurns"), false);
  assert.deepEqual(Object.keys(state.run.lastCombat.result).sort(), [
    "backpack",
    "backpackPieces",
    "characterFirst",
    "characterHealth",
    "creatureHealth",
    "exchanges",
    "gear",
    "gearPieces",
    "natureEnergy",
    "outcome",
    "practice",
    "ruleStarts",
    "wear",
    "wrap",
  ]);
  const exchanges = events.filter((event) => event.kind === "combatExchange");
  // The third blow, a bite of 3 less the shield's 2, breaks the shield; its record holds the blow alone.
  assert.deepEqual(Object.keys(exchanges[2]).sort(), [
    "exchange",
    "kind",
    "minute",
  ]);
  assert.deepEqual(exchanges[2].exchange.creatureAction, {
    kind: "strike",
    damage: 1,
    characterHealth: 92,
    missed: false,
    defence: null,
  });
  assert.equal(
    events.some((event) => event.kind === "pieceBroke"),
    false,
  );
});
