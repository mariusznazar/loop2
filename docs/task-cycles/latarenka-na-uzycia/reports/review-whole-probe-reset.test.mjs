// The first tool a figure leaves in the chest as the player meets it (D-541, D-1110). The meeting on a
// map is that of an exploration of the entrance, which takes the 20 game minutes of a new character.
// A flint found with no maker has 17 to 23 uses, the 20 of its data with their width of 6.
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  advanceMinutes,
  createCharacter,
  end,
  newGame,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { resetByScope } from "../../dist/browser/sim/reset-scope.js";
import { programFromRules } from "./program-fixture.mjs";
import { fullUnderstanding } from "./understanding-fixture.mjs";

const T0 = 1_760_000_000_000;
const ALWAYS = { kind: "always" };
const EXPLORE = programFromRules({
  condition: ALWAYS,
  action: { kind: "explore" },
});

/** A game of one mage that has not met `unmet`, with Zbocze open and the chest `chest`. */
function before(unmet, chest = { pieces: {} }, chestPieces = []) {
  const solved = {
    ...newGame(),
    solvedMaps: ["forestEdge", "forest", "forestDeep"],
  };
  const state = setProgram(createCharacter(solved, "Ala").state, EXPLORE).state;
  const understanding = fullUnderstanding();
  return {
    ...state,
    understanding: {
      ...understanding,
      archetypes: understanding.archetypes.filter((id) => id !== unmet),
    },
    team: { ...state.team, chest, chestPieces },
  };
}

const MAP_OF = { craftsman: "slope", cook: "forestDeep" };

/** The game after the minutes of the first exploration of the map that places `archetype`. */
const met = (state, archetype) =>
  advanceMinutes(
    send(state, { mapId: MAP_OF[archetype], characterId: 1 }, T0).state,
    20,
  ).state;

/** A chest of as many counted pieces as leave `room` places of its 60 free. */
const full = (room = 0) => ({ pieces: { stick: 60 - room } });


const SCOPE = { characters: false, chest: false, maps: false, discoveries: true, programs: false };
for (const [name, scope] of [["scope of the test", { discoveries: true }], ["scope of the window", SCOPE]])
  test(`probe: ${name}`, () => {
    const first = end(met(before("cook"), "cook")).state;
    const reset = resetByScope(first, scope, T0).state;
    console.log(name, "| before", first.team.chest.pieces, first.toolsLeftBy, "| after", reset.team.chest.pieces, reset.toolsLeftBy, "programs", reset.programs.length, "solved", reset.solvedMaps);
    const made = createCharacter(reset, "Ela").state;
    const st = setProgram({ ...made, solvedMaps: ["forestEdge", "forest", "forestDeep"] }, EXPLORE).state;
    let s = send(st, { mapId: "forestDeep", characterId: made.team.characters.at(-1).id }, T0).state;
    for (let i = 0; i < 60 && !s.understanding.archetypes.includes("cook"); i++) s = advanceMinutes({ ...s, paused: false }, 1).state;
    console.log(name, "| met again", s.understanding.archetypes, s.team.chest.pieces, s.toolsLeftBy);
  });
