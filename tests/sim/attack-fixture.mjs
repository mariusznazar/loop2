// A map run in the minute of an attack, set up once for the cases that read the turns of that attack.
import assert from "node:assert/strict";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import {
  advanceMinutes,
  createCharacter,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { newKnowingGame } from "./understanding-fixture.mjs";

// This real generator state draws 0.0074537..., below every chance of attack used here.
const HIT = 35;

/**
 * The game in the minute M of an attack on `mapId`, the program `program` running, M being one
 * minute after `before`, a minute past the cooldown of the map. `change` gives the character of the
 * map run as it goes into that minute, and `functions` are those `program` may use.
 */
export function attackedRun(
  program,
  {
    mapId = "forestDeep",
    before = MAPS[mapId].attackers[0].cooldownMinutes,
    change = (character) => character,
    functions = [],
  } = {},
) {
  const game = setProgram(
    createCharacter(
      {
        ...newKnowingGame(),
        solvedMaps: Object.keys(MAPS),
        ...(functions.length > 0 && {
          functions,
          nextFunctionId: Math.max(...functions.map(({ id }) => id)) + 1,
        }),
      },
      "Ala",
    ).state,
    program,
  ).state;
  const sent = send(game, { mapId, characterId: 1 }, 1000).state;
  const { state } = advanceMinutes(
    {
      ...sent,
      run: {
        ...sent.run,
        character: change(sent.run.character),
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
  );
  assert.equal(
    state.run.activeCombat?.attackMinute,
    before + 1,
    "precondition",
  );
  return state;
}

/** The character with `worn` in its second hand, or nothing there, and `cap` in its backpack. */
export const shieldedWithCap = (character, worn, cap) => ({
  ...character,
  gear: { ...character.gear, secondHand: worn && worn.kind },
  gearPieces: { ...character.gearPieces, secondHand: worn },
  backpack: { ...character.backpack, fiberCap: 1 },
  backpackPieces: [cap],
});
