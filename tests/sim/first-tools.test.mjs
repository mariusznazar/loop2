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

test("the meeting of the cook leaves one lantern of 20 uses in the chest", () => {
  // decision: D-541 "A figure met leaves in the chest one piece of the first tool of its archetype, once at that meeting: the craftsman a flint and the cook a lantern, while a game that already knows the archetype gets nothing."
  const state = met(before("cook"), "cook");
  assert.ok(state.understanding.archetypes.includes("cook"), "precondition");
  assert.equal(state.team.chest.pieces.lantern, 1);
  assert.deepEqual(state.team.chestPieces, [
    { kind: "lantern", numbers: { uses: 20 }, wear: 0 },
  ]);
  assert.deepEqual(state.toolsLeftBy, ["cook"]);
});

test("the meeting of the craftsman leaves one flint of 17 to 23 uses, drawn as a found thing", () => {
  // decision: D-541 "The piece has no maker, as a thing found (D-470)."
  // decision: D-476 "Besides by its making, the game gives a piece of a kind kept piece by piece only as the first tool that a figure met leaves in the chest (D-541)"
  const uses = new Set();
  for (let seed = 1; seed <= 40; seed += 1) {
    const start = before("craftsman");
    const sent = send(start, { mapId: "slope", characterId: 1 }, T0).state;
    const run = { ...sent.run, pieceRandom: seed };
    const state = advanceMinutes({ ...sent, run }, 20).state;
    assert.equal(state.team.chest.pieces.flint, 1);
    const [flint] = state.team.chestPieces;
    assert.equal(flint.kind, "flint");
    assert.equal(flint.wear, 0);
    uses.add(flint.numbers.uses);
    assert.notEqual(state.run.pieceRandom, seed, "the draw moves the stream");
  }
  for (const value of uses) assert.ok(value >= 17 && value <= 23, `${value}`);
  assert.ok(uses.size > 3, "the uses are drawn");
});

test("a game that already knows the archetype gets no tool on its map", () => {
  // decision: D-541 "A figure met leaves in the chest one piece of the first tool of its archetype, once at that meeting"
  const known = met(before("nobody"), "craftsman");
  assert.deepEqual(known.team.chest.pieces, {});
  assert.deepEqual(known.toolsLeftBy, []);
});

test("the tool comes once: the next run of the map leaves nothing more", () => {
  // decision: D-541 "A figure met leaves in the chest one piece of the first tool of its archetype, once at that meeting"
  const first = met(before("cook"), "cook");
  const again = met(end(first).state, "cook");
  assert.equal(again.team.chest.pieces.lantern, 1);
  assert.equal(again.team.chestPieces.length, 1);
});

test("a chest with no room gets no tool, then or later, and the last free place takes it", () => {
  // decision: D-541 "Where the chest has no room for the tool at the meeting, it does not arrive and does not come later."
  const refused = met(before("cook", full()), "cook");
  assert.ok(refused.understanding.archetypes.includes("cook"), "precondition");
  assert.deepEqual(refused.team.chest.pieces, { stick: 60 });
  assert.deepEqual(refused.toolsLeftBy, []);
  const emptied = {
    ...end(refused).state,
    team: { ...refused.team, chest: { pieces: {} } },
  };
  assert.deepEqual(met(emptied, "cook").team.chest.pieces, {});
  const taken = met(before("cook", full(1)), "cook");
  assert.equal(taken.team.chest.pieces.lantern, 1);
});

test("after a reset of the discoveries the archetype is met anew and leaves a tool again", () => {
  // decision: D-541 "A figure met leaves in the chest one piece of the first tool of its archetype, once at that meeting"
  const first = end(met(before("cook"), "cook")).state;
  // The whole scope as the window sends it: a part left out counts as chosen, and all chosen is a new game.
  const scope = {
    characters: false,
    chest: false,
    maps: false,
    discoveries: true,
    programs: false,
  };
  const reset = resetByScope(first, scope, T0).state;
  assert.deepEqual(reset.toolsLeftBy, []);
  assert.ok(
    !reset.understanding.archetypes.includes("cook"),
    "precondition: the cook is unknown again",
  );
  assert.equal(reset.team.chest.pieces.lantern, 1, "precondition: it stays");
  // The characters leave with the discoveries, so a new mage goes to meet the cook.
  const made = createCharacter(reset, "Ela").state;
  const [{ id }] = made.team.characters;
  const sent = send(made, { mapId: MAP_OF.cook, characterId: id }, T0).state;
  const again = advanceMinutes(sent, 20).state;
  assert.equal(again.team.chest.pieces.lantern, 2);
  assert.deepEqual(again.toolsLeftBy, ["cook"]);
});

test("the meeting of the craftsman brings the flint, both „Skrzesaj” and their tree, also with a full chest", () => {
  // decision: D-1110 "The meeting of the craftsman (D-541) brings the flint, „Skrzesaj — ognisko” and „Skrzesaj”, and with them their tree, „Krzesanie ognia” (D-195), whether or not the flint it leaves found room in the chest."
  const start = before("craftsman", full());
  const held = start.understanding;
  const state = met(
    {
      ...start,
      understanding: {
        ...held,
        items: held.items.filter((id) => id !== "flint"),
        actions: held.actions.filter(
          (id) => id !== "flintCampfire" && id !== "flintItem",
        ),
        trees: held.trees.filter((id) => id !== "fireStriking"),
      },
    },
    "craftsman",
  );
  assert.deepEqual(state.team.chest.pieces, { stick: 60 });
  assert.ok(state.understanding.items.includes("flint"));
  assert.ok(state.understanding.actions.includes("flintCampfire"));
  assert.ok(state.understanding.actions.includes("flintItem"));
  assert.ok(state.understanding.trees.includes("fireStriking"));
});

test("a new craftsman takes the flint left at the meeting and strikes a campfire on a map before making any", () => {
  // decision: D-541 "A figure met leaves in the chest one piece of the first tool of its archetype, once at that meeting"
  const left = end(met(before("craftsman"), "craftsman")).state;
  const program = {
    ...programFromRules(
      { condition: ALWAYS, action: { kind: "flintCampfire" } },
      { condition: ALWAYS, action: { kind: "craftCampfire" } },
      { condition: ALWAYS, action: { kind: "explore" } },
    ),
    tripPlan: {
      take: [
        { item: "flint", count: 1 },
        { item: "stick", count: 8 },
      ],
      bring: [],
    },
  };
  const created = createCharacter(left, "Olek", "craftsman").state;
  const craftsman = created.team.characters.at(-1);
  const ready = setProgram(
    {
      ...created,
      team: {
        ...created.team,
        chest: {
          pieces: { ...created.team.chest.pieces, stick: 8 },
        },
      },
    },
    program,
  ).state;
  const sent = send(
    ready,
    { mapId: "forestEdge", characterId: craftsman.id },
    T0,
  ).state;
  assert.equal(sent.run.character.backpack.flint, 1, "precondition: taken");
  let state = sent;
  for (let minute = 0; minute < 60; minute += 1) {
    state = advanceMinutes({ ...state, paused: false }, 1).state;
    if (state.run.campfires.some((fire) => fire.minutesLeft > 0)) break;
  }
  assert.ok(state.run.campfires.some((fire) => fire.minutesLeft > 0));
  assert.equal(state.run.character.backpack.flint, 1);
  assert.equal(state.run.character.backpackPieces[0].wear, 1);
});
