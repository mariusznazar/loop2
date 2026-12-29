// The view lines of the chest, of the gear, of the end-of-run window, of the body row and of the branch
// tiles of the screen Postać for a game state
// above a limit of the balance data, which the load admits (D-386): the share of the chest's cap reads as
// full, the blows left of a weapon counted in pieces and of a piece kept past its limit read as exhausted,
// the uses of the resurrection left after a death read as none, and nature energy above its cap reads as
// full, never as a negative number or a value out of its type. The lines that already bear such a state
// (the chest tiles' counts) stay as they are. Expected values are written out here from the data and the
// decision, not computed by the code under test (D-73).
import assert from "node:assert/strict";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { GEAR_SLOTS } from "../../dist/browser/sim/data/gear.js";
import { createCharacter, newGame, send } from "../../dist/browser/sim/game.js";
import { chestShare, chestTiles } from "../../dist/browser/view/chest-lines.js";
import { bodyRowCells } from "../../dist/browser/view/body-row.js";
import { endCostLine } from "../../dist/browser/view/end-window-lines.js";
import {
  branchCard,
  branchTiers,
} from "../../dist/browser/view/character-skills.js";
import {
  gearBadges,
  mainHandWords,
  pieceNumbers,
  pieceWords,
  wearWords,
} from "../../dist/browser/view/gear-lines.js";
import { withEdgeSolved } from "../sim/understanding-fixture.mjs";

// Catches a share above 1 for a chest over its capacity of 60, such as 61 / 60 (no clamp to the cap), and a
// share that turns NaN or negative for a counter above the limit.
test("a chest above its capacity reads as full, with a share of 1 and no more", () => {
  // decision: D-386 "The simulation keeps the limits of the balance data at the move that would pass them, not the load, and a game state above such a limit reads as full or exhausted."
  assert.equal(chestShare({ pieces: { stick: 60 } }), 1);
  assert.equal(chestShare({ pieces: { stick: 61 } }), 1);
  assert.equal(chestShare({ pieces: { stick: 70, club: 5 } }), 1);
  assert.equal(chestShare({ pieces: { stick: 1000 } }), 1);
});

// Catches a wear above the blow limit of the weapon (stick: 8 blows) turning the blows left into a negative
// number, such as „Patyk — -1/8 ciosów”, in the words of the weapon in the main hand and in the count.
test("a weapon counted in pieces worn above its blow limit reads with no blow left, never a negative number", () => {
  // decision: D-386 "The simulation keeps the limits of the balance data at the move that would pass them, not the load, and a game state above such a limit reads as full or exhausted."
  assert.equal(wearWords("stick", { stick: 9 }), "Patyk — 0/8 ciosów");
  assert.equal(wearWords("stick", { stick: 20 }), "Patyk — 0/8 ciosów");
  assert.equal(
    mainHandWords("stick", null, { stick: 9 }),
    "Patyk — 0/8 ciosów",
  );
});

// Catches a line that already bears an over-limit state changing with this change: the count of the chest
// tile above the capacity is the stored count, and the weapon at exactly its limit already reads exhausted.
test("the lines that already bear a state above a limit stay as they are: the chest tile shows the stored count, and a weapon at its limit reads 0 left", () => {
  // decision: D-386 "The simulation keeps the limits of the balance data at the move that would pass them, not the load, and a game state above such a limit reads as full or exhausted."
  assert.deepEqual(chestTiles({ pieces: { stick: 61 } }, []), [
    {
      item: "stick",
      count: 61,
      piece: null,
      title: "Patyk",
      label: "patyk: 61",
    },
  ]);
  assert.equal(wearWords("stick", { stick: 8 }), "Patyk — 0/8 ciosów");
});

// Catches a negative number of uses left after a death whose settlement spent more uses than the data hold:
// the data hold 3 uses (BALANCE.resurrectionUses), so 5 spent leave none, and the line reads 0 of 3.
test("the uses of the resurrection spent above the data's number leave 0 of 3 in the end's cost line, never a negative number", () => {
  // decision: D-386 "Uses spent above the number of uses in the balance data, in the team or in the settlement of a death, leave none to spend and make no refusal of the load, so a saved game state stays loadable whatever the number of uses the data give."
  const dead = {
    run: {
      death: { minute: 312, cause: "cold" },
      deathSettlement: { kind: "resurrectionUsed", usesSpent: 5 },
    },
  };
  assert.equal(
    endCostLine(dead).text,
    "Zużyte jedno użycie wskrzeszenia drużyny: wprawa z tego przejścia przepada, wcześniejsza i wykupione stopnie zostają. Po tej śmierci zostały użycia 0 z 3; zużyte wracają po kolei, jedno co 4 godziny czasu realnego, a jedno od razu przy pierwszym rozwiązaniu mapy, której żadna postać drużyny jeszcze nie rozwiązała.",
  );
});

// Catches the body row's nature energy above its cap of 100 (BALANCE.natureEnergy.max) drawn as 150, not
// as full: the bar already holds 100 %, and the number must read the cap too.
test("nature energy above its cap reads as full: the number 100 and the bar at 100 %", () => {
  // decision: D-386 "The simulation keeps the limits of the balance data at the move that would pass them, not the load, and a game state above such a limit reads as full or exhausted."
  const state = send(
    createCharacter(withEdgeSolved(newGame()), "Ala").state,
    { mapId: "forest", characterId: 1 },
    1760000000000,
  ).state;
  const run = { ...state.run, natureEnergy: 150 };
  const energy = bodyRowCells(run, MAPS.forest)[3];
  assert.equal(energy.id, "natureEnergy");
  assert.equal(energy.number, "100");
  assert.deepEqual(energy.meter, { kind: "bar", share: 100 });
});

// Catches a piece kept piece by piece and worn past its limit (the blows of a club, 22) reading a negative
// count in its words, in `pieceNumbers` and `pieceWords`, and the pocket tool of a map run reading one in its
// badge: the count of a worn piece reads 0 of its limit, as the weapon counted in pieces does.
test("a piece kept piece by piece worn past its limit reads 0 of its limit, in its numbers, its words and its pocket badge", () => {
  // decision: D-386 "The simulation keeps the limits of the balance data at the move that would pass them, not the load, and a game state above such a limit reads as full or exhausted."
  const club = { kind: "club", numbers: { damage: 14, blows: 22 }, wear: 23 };
  assert.equal(pieceNumbers(club), "0/22 ciosów, 14 obrażeń");
  assert.equal(pieceWords(club), "Tłuk — 0/22 ciosów, 14 obrażeń");

  const hatchet = {
    kind: "stoneHatchet",
    numbers: { shortening: 4, uses: 30 },
    wear: 31,
  };
  assert.equal(pieceNumbers(hatchet), "0/30 użyć, 4 min szybciej");
  const emptyGear = Object.fromEntries(
    Object.keys(GEAR_SLOTS).map((slot) => [slot, null]),
  );
  const pocketed = {
    gear: { ...emptyGear, pocket1: "stoneHatchet" },
    gearPieces: { ...emptyGear, pocket1: hatchet },
    wear: { stick: 0, club: 0 },
  };
  assert.deepEqual(gearBadges(pocketed), [
    {
      icon: "stone-hatchet",
      text: "toporek pod ręką (Toporek — 0/30 użyć)",
    },
  ]);
});

// Catches the tile of a branch throwing for a rank above the number of its prices, which a change of the data
// that drops a price leaves (`"○".repeat` of a negative count), and a huge rank throwing in the first
// `repeat`: „Kontra” has two prices, so a rank of 3 or of the largest safe integer reads as both dots filled,
// with nothing left to buy.
test("a rank above the number of its branch's prices reads as full on the branch tile, with no price, and never throws", () => {
  // decision: D-386 "The simulation keeps the limits of the balance data at the move that would pass them, not the load, and a game state above such a limit reads as full or exhausted."
  const [character] = createCharacter(newGame(), "Ala").state.team.characters;
  for (const rank of [3, Number.MAX_SAFE_INTEGER]) {
    const above = {
      ...character,
      skills: {
        ...character.skills,
        dodging: { practice: 65, ranks: { counter: rank } },
      },
    };
    const card = branchCard(above, "counter");
    assert.equal(card.dots, "●●", `rank ${rank}`);
    assert.equal(card.price, null, `rank ${rank}`);
    // The screen-reader label reads „stopnie {rank} z {maxRank}” from these two numbers, so a rank
    // above the prices must read as all of them, the way the dots do.
    assert.equal(card.rank, 2, `rank ${rank}: the rank the label reads`);
    assert.equal(card.maxRank, 2, `rank ${rank}`);
    assert.ok(
      branchTiers(above, "dodging").some((tier) =>
        tier.tiles.some(({ id }) => id === "counter"),
      ),
      `rank ${rank}: the tier of „Kontra” drawn`,
    );
  }
});
