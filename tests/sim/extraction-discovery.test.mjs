// When the player learns extraction and its things (D-958): the revealed tile that holds ore, by
// exploring or by „Wyczuj”, and the first ore that enters the backpack. No map of the game holds ore, so
// the cases lay it on the tiles of Las by hand.
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  advanceMinutes,
  createCharacter,
  newGame,
  send,
} from "../../dist/browser/sim/game.js";
import { sameHex } from "../../dist/browser/sim/hex.js";
import { nextRandom } from "../../dist/browser/sim/random.js";
import { ruleActivity } from "./program-fixture.mjs";
import {
  completeRevelation,
  completeUnderstanding,
  withEdgeSolved,
} from "./understanding-fixture.mjs";

/** The first state of a generator whose next draw lies from `low` up to but not at `high`. */
function stateDrawing(low, high) {
  for (let state = 1; ; state += 1) {
    const { value } = nextRandom(state);
    if (value >= low && value < high) return state;
  }
}

// „Odłup” hits below a draw of 0.7; the branches that raise it are not bought.
const HIT = stateDrawing(0, 0.7);
const MISS = stateDrawing(0.85, 1);

/**
 * The discovery events of the minute in which `action` ends, in a game sent to Las that holds
 * `understanding`, its map run changed by `patch(run)`, and the run after that minute.
 */
function minuteEnding(action, understanding, patch) {
  const created = createCharacter(withEdgeSolved(newGame()), "Ala").state;
  const sent = send(created, { mapId: "forest", characterId: 1 }, 0).state;
  const run = {
    ...sent.run,
    ...patch(sent.run),
    current: {
      activity: ruleActivity(action),
      startMinute: sent.run.minute,
      endMinute: sent.run.minute + 1,
      stepTo: null,
    },
  };
  const result = advanceMinutes({ ...sent, understanding, run }, 1);
  return {
    run: result.state.run,
    discoveries: result.events.filter((event) => event.kind === "discovered"),
  };
}

/** What a discovery of the first minute after the start holds, from the lists named. */
const discovery = (lists) => ({
  kind: "discovered",
  minute: 1,
  ...completeRevelation(lists),
});

// An Understanding to which an exploring or a „Wyczuj” can bring the ore and what comes with it alone.
const BEFORE_ORE = completeUnderstanding({
  actions: ["explore", "walkTo", "gather", "patrol", "sense", "summon"],
  conditions: ["always", "hereBelow", "itemBelow"],
  trees: ["exploration", "smallItemGathering", "senseSpell"],
});

/** The tiles of the run, none revealed, each holding ore alone. */
const oreTiles = (run) => ({
  tiles: run.tiles.map((tile) => ({
    ...tile,
    revealed: false,
    stock: { ore: 6 },
  })),
});

for (const [name, action] of [
  ["an exploration", { kind: "explore" }],
  ["„Wyczuj”", { kind: "sense", resource: "ore" }],
]) {
  test(`${name} that reveals a tile with ore brings the ore, „Odłup”, „Rozłup” and the tree „Wydobycie” in one game minute`, () => {
    // decision: D-958 "The ore comes into the Understanding with the revealed tile that holds it, as every material of a tile does (D-121), and in the same game minute come „Odłup” and with it the tree „Wydobycie” and „Rozłup” (D-195), whether an exploration or „Wyczuj” reveals the tile and whichever character does."
    const { discoveries } = minuteEnding(action, BEFORE_ORE, oreTiles);
    assert.deepEqual(discoveries, [
      discovery({
        actions: ["chip", "split"],
        items: ["ore"],
        trees: ["extraction"],
      }),
    ]);
  });
}

const EXTRACTING = completeUnderstanding({
  actions: ["explore", "chip", "split"],
  conditions: ["always"],
  items: ["ore", "pickaxe"],
  trees: ["exploration", "extraction"],
});

/** The character on a revealed tile with ore, a new pickaxe in the main hand, the draw at `draw`. */
const atOre = (draw) => (run) => {
  const { character } = run;
  return {
    extractionRandom: draw,
    character: {
      ...character,
      gear: { ...character.gear, mainHand: "pickaxe" },
      gearPieces: {
        ...character.gearPieces,
        mainHand: { kind: "pickaxe", numbers: { uses: 30 }, wear: 0 },
      },
    },
    tiles: run.tiles.map((tile) =>
      sameHex(tile.at, character.at)
        ? { ...tile, revealed: true, stock: { ore: 6 } }
        : tile,
    ),
  };
};

for (const [name, kind, taken] of [
  ["the first hit of „Odłup”", "chip", 1],
  ["the first „Rozłup”", "split", 2],
]) {
  test(`${name} brings the whetstone, „Wytwórz” and „Mam co najmniej”`, () => {
    // decision: D-958 "The first gathered stone brings the pickaxe, as it brings the hatchet, and the first ore that enters a character's backpack, by „Odłup” or by „Rozłup”, brings the whetstone. An ore that enters the backpack counts for the Understanding as a thing gathered, so it brings „Wytwórz” and „Mam co najmniej” too where the player does not know them yet."
    const { run, discoveries } = minuteEnding(
      { kind, resource: "ore" },
      EXTRACTING,
      atOre(HIT),
    );
    assert.equal(run.character.backpack.ore, taken, "precondition");
    // The making of the whetstone grows „Wytwarzanie narzędzi”, which brings „Naostrz” (D-195).
    assert.deepEqual(discoveries, [
      discovery({
        actions: ["craft", "sharpen"],
        conditions: ["itemAtLeast"],
        items: ["whetstone"],
        trees: ["toolCrafting"],
      }),
    ]);
  });
}

test("a missed „Odłup” brings nothing", () => {
  // decision: D-958 "The first gathered stone brings the pickaxe, as it brings the hatchet, and the first ore that enters a character's backpack, by „Odłup” or by „Rozłup”, brings the whetstone."
  const { run, discoveries } = minuteEnding(
    { kind: "chip", resource: "ore" },
    EXTRACTING,
    atOre(MISS),
  );
  assert.equal(run.character.gearPieces.mainHand.wear, 10, "precondition");
  assert.equal(run.character.backpack.ore, 0, "precondition");
  assert.deepEqual(discoveries, []);
});
