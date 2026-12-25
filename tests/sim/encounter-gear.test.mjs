// D-141, D-481, D-830: the gear each side of a turn leaves, told beside the turns of an attack under
// way, so that the scene can dress the character turn by turn. Every expected gear and turn is written
// out here: the wolf bites in each of its first turns, and a shield of 3 blows breaks at the third.
import assert from "node:assert/strict";
import { test } from "node:test";
import { CREATURES } from "../../dist/browser/sim/data/creatures.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import {
  advanceMinutes,
  createCharacter,
  send,
  setProgram,
  withSaveTime,
} from "../../dist/browser/sim/game.js";
import { encounterTurns } from "../../dist/browser/sim/run-readouts.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import { programFromRules } from "./program-fixture.mjs";
import { newKnowingGame } from "./understanding-fixture.mjs";

const ALWAYS = { kind: "always" };
const KICK = programFromRules({ condition: ALWAYS, action: { kind: "kick" } });
const PUT_ON_CAP = programFromRules(
  { condition: ALWAYS, action: { kind: "equip", item: "fiberCap" } },
  { condition: ALWAYS, action: { kind: "kick" } },
);
/** „Rozbłysk” bought: the character acts first in every turn (D-140). */
const FIRST = { sparkSpell: { practice: 70, ranks: { firstBlow: 1 } } };
// This real generator state draws 0.0074537..., below every chance of attack used here.
const HIT = 35;
const SAVED_MS = 1_760_000_000_000;
/** A map each creature attacks on; a creature added to the data needs its row here. */
const MAP_OF = { wolf: "forestDeep", bear: "forestLair", fox: "forestRavine" };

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
 * second hand, a fibre cap in its backpack and `skills` bought.
 */
function attacked(program, { worn = null, skills = {}, mapId = "forestDeep" }) {
  const game = setProgram(
    createCharacter(
      { ...newKnowingGame(), solvedMaps: Object.keys(MAPS) },
      "Ala",
    ).state,
    program,
  ).state;
  const sent = send(game, { mapId, characterId: 1 }, 1000).state;
  const before = MAPS[mapId].attackers[0].cooldownMinutes;
  const { character } = sent.run;
  const state = advanceMinutes(
    {
      ...sent,
      run: {
        ...sent.run,
        character: {
          ...character,
          skills,
          gear: { ...character.gear, secondHand: worn && worn.kind },
          gearPieces: { ...character.gearPieces, secondHand: worn },
          backpack: { ...character.backpack, fiberCap: 1 },
          backpackPieces: [CAP],
        },
        minute: before,
        longestStreak: before,
        minutesByAction: { ...sent.run.minutesByAction, wait: before },
        attackRandom: HIT,
        current: {
          activity: { kind: "rule", ruleId: 1, action: { kind: "explore" } },
          startMinute: before - 5,
          endMinute: before + 30,
          stepTo: null,
        },
      },
    },
    1,
  ).state;
  assert.equal(
    state.run.activeCombat?.attackMinute,
    before + 1,
    "precondition",
  );
  return state;
}

/** The head and the second hand told after each side of the turn `turn`. */
function told(turns, turn) {
  const { creature, character } = turns.gearAfterTurns?.[turn] ?? {};
  const places = (gear) => gear && [gear.head, gear.secondHand];
  return { creature: places(creature), character: places(character) };
}

test("„Załóż” in a turn before the last is told after the character's side of that turn", () => {
  const turns = encounterTurns(attacked(PUT_ON_CAP, {}));

  assert.equal(turns.result.exchanges[0].characterAction.action.kind, "equip");
  assert.ok(turns.result.exchanges.length > 1, "precondition: not the last");
  assert.deepEqual(told(turns, 0), {
    creature: [null, null],
    character: ["fiberCap", null],
  });
  assert.deepEqual(told(turns, 1), {
    creature: ["fiberCap", null],
    character: ["fiberCap", null],
  });
});

for (const [name, reduction, damage] of [
  ["a blow that took health", 2, 5],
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
    assert.deepEqual(told(turns, 2), {
      creature: [null, null],
      character: [null, null],
    });
  });
}

test("with the character acting first, a shield broken by the bite is still told on the character's side before it", () => {
  const turns = encounterTurns(
    attacked(KICK, { worn: shield(3), skills: FIRST }),
  );

  assert.equal(turns.result.characterFirst, true, "precondition");
  assert.deepEqual(told(turns, 2), {
    creature: [null, null],
    character: [null, "hideShield"],
  });
});

test("the gear told for the last turn is the gear of the run once the fight is resolved, for every creature and either side first", () => {
  assert.deepEqual(Object.keys(CREATURES).sort(), Object.keys(MAP_OF).sort());
  for (const [creature, mapId] of Object.entries(MAP_OF)) {
    for (const skills of [{}, FIRST]) {
      const label = `${creature}, ${skills === FIRST ? "character" : "creature"} first`;
      const state = attacked(PUT_ON_CAP, { worn: shield(1), skills, mapId });
      const turns = encounterTurns(state);
      const after = advanceMinutes(state, 5).state.run;

      assert.equal(turns.result.characterFirst, skills === FIRST, label);
      assert.deepEqual(
        [after.character.gear.head, after.character.gear.secondHand],
        ["fiberCap", null],
        `precondition: the fight changed the gear, ${label}`,
      );
      assert.equal(
        turns.gearAfterTurns?.length,
        turns.result.exchanges.length,
        label,
      );
      const later = turns.result.characterFirst ? "creature" : "character";
      assert.deepEqual(
        turns.gearAfterTurns.at(-1)[later],
        after.character.gear,
        label,
      );
    }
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
  // The third bite breaks the shield; its record holds the blow alone.
  assert.deepEqual(Object.keys(exchanges[2]).sort(), [
    "exchange",
    "kind",
    "minute",
  ]);
  assert.deepEqual(exchanges[2].exchange.creatureAction, {
    kind: "strike",
    damage: 5,
    characterHealth: 85,
  });
  assert.equal(
    events.some((event) => event.kind === "pieceBroke"),
    false,
  );
});
