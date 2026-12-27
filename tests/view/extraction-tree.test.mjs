// The words of the character's screens about extraction: the tiles of the tree „Wydobycie” with what
// its next rank changes (D-199, D-954), the words of the pickaxe and of the whetstone in the chest and
// in the backpack of a map run (D-957), and the making of the two tools among the works of
// „Wytwarzanie narzędzi” (D-955). The expected values are written out from the data and the decisions.
import assert from "node:assert/strict";
import { test } from "node:test";
import { createCharacter, send } from "../../dist/browser/sim/game.js";
import { backpackBadges } from "../../dist/browser/view/backpack-badges.js";
import {
  branchTiers,
  treeRow,
} from "../../dist/browser/view/character-skills.js";
import { chestTiles } from "../../dist/browser/view/chest-lines.js";
import { actionTargetStep } from "../../dist/browser/view/rule-picks.js";
import {
  newKnowingGame,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";
import { branchWords } from "./branch-words.mjs";

const craftsman = (ranks = {}) => ({
  ...createCharacter(newKnowingGame(), "Ola", "craftsman").state.team
    .characters[0],
  skills: { extraction: { practice: 0, ranks } },
});

// Catches a tree with a branch missing or out of its tier, and a tree under another name.
test("the tree „Wydobycie” holds its five branches in the tiers of levels 1, 3, 4 and 6", () => {
  // decision: D-954 "„Wydobycie” has a tree of its own, whose levels D-495 gives and whose tiers D-496 gives."
  assert.equal(treeRow(craftsman(), "extraction", {}).name, "Wydobycie");
  assert.deepEqual(
    branchTiers(craftsman(), "extraction").map((tier) => [
      tier.heading,
      tier.tiles.map((tile) => tile.card.name),
    ]),
    [
      ["od poziomu 1", ["Pewny cios", "Szybki cios"]],
      ["od poziomu 3", ["Lekka ręka"]],
      ["od poziomu 4", ["Rozłupanie"]],
      ["od poziomu 6", ["Bogata żyła"]],
    ],
  );
});

// Catches a preview that gives the change in place of the value the player gets, another unit or form,
// and a number at „Rozłupanie”, which gives none.
test("the next rank of each branch of „Wydobycie” reads the values before and after, and „Rozłupanie” its price alone", () => {
  // decision: D-199 "A numerical branch gives „teraz {wartość} → po kupnie {wartość}” and, on a line of its own, its price „cena {cena}”, while a branch whose data give no number gives the price and omits numerical before-and-after values"
  assert.equal(
    branchWords(craftsman(), "sureBlow"),
    "Pewny cios 0/3 — Większa szansa odłupania · teraz 70 % → po kupnie 75 % · cena 1",
  );
  assert.equal(
    branchWords(craftsman(), "quickBlow"),
    "Szybki cios 0/2 — Krótsze odłupywanie i rozłupywanie · teraz 15 min → po kupnie 13 min · cena 1",
  );
  assert.equal(
    branchWords(craftsman(), "lightHand"),
    "Lekka ręka 0/2 — Odłupywanie mniej zużywa kilof · teraz 10 użyć → po kupnie 8 użyć · cena 1",
  );
  assert.equal(
    branchWords(craftsman(), "splitting"),
    "Rozłupanie 0/1 — Więcej sztuk naraz, a kilof przy tym pęka · cena 2",
  );
  assert.equal(
    branchWords(craftsman(), "richVein"),
    "Bogata żyła 0/1 — Więcej sztuk przy udanym odłupaniu · teraz 1 szt. → po kupnie 2 szt. · cena 3",
  );
});

const PICKAXE = { kind: "pickaxe", numbers: { uses: 30 }, wear: 6 };
const WHETSTONE = { kind: "whetstone", numbers: { uses: 4 }, wear: 1 };
const NEW_WHETSTONE = { kind: "whetstone", numbers: { uses: 4 }, wear: 0 };

// Catches a tool that reads minutes of shortening, and two whetstones that stand as one counted tile.
test("the chest names the pickaxe and each whetstone with its uses left", () => {
  // decision: D-957 "Of a pickaxe the player reads „Kilof — {n}/{limit} użyć”, such as „Kilof — 24/30 użyć”, with no minutes, since it shortens no action."
  // decision: D-957 "Of a whetstone, which lies in the backpack, the player reads „Osełka — {n}/{limit} użyć” in the name and the details of its tile in the chest of Siedziba."
  const tiles = chestTiles({ pieces: {} }, [PICKAXE, WHETSTONE, NEW_WHETSTONE]);
  assert.deepEqual(
    tiles.map((tile) => tile.label),
    ["Kilof — 24/30 użyć", "Osełka — 3/4 użyć", "Osełka — 4/4 użyć"],
  );
});

// Catches the wear of a whetstone in the badge of the backpack.
test("the backpack of a map run gives the number of whetstones alone", () => {
  // decision: D-957 "The backpack of a map run gives the number of whetstones alone."
  const state = send(
    createCharacter(withEdgeSolved(newKnowingGame()), "Ola", "craftsman").state,
    { mapId: "forest", characterId: 1 },
    0,
  ).state;
  const { character } = state.run;
  const { badges } = backpackBadges({
    ...character,
    backpack: { ...character.backpack, whetstone: 2 },
    backpackPieces: [WHETSTONE, NEW_WHETSTONE],
  });
  assert.deepEqual(
    badges.map((badge) => badge.text),
    ["2 × osełka"],
  );
});

// Catches a pickaxe or a whetstone left out of what „Wytwarzanie narzędzi” grows: „Sprawne ręce”
// shortens the making of the things of its tree alone.
test("„Sprawne ręce” of „Wytwarzanie narzędzi” shortens the making of the pickaxe and of the whetstone in the pick", () => {
  // decision: D-955 "The whetstone holds 6 sharpenings, a number its data mark as fixed (D-472): neither chance, nor the level of its maker, nor „Wytrzymałe narzędzia” or „Ostrzejsze narzędzia” changes it, while „Sprawne ręce” shortens its making."
  const team = createCharacter(
    withEdgeSolved(newKnowingGame()),
    "Ola",
    "craftsman",
  ).state;
  const sent = send(team, { mapId: "forest", characterId: 1 }, 0).state;
  const timeOf = (ranks, item) => {
    const character = {
      ...sent.run.character,
      skills: { toolCrafting: { practice: 0, ranks } },
    };
    const state = { ...sent, run: { ...sent.run, character } };
    return actionTargetStep(state, { kind: "craft", item }).cells.find(
      (cell) => cell.value === item,
    ).time;
  };
  assert.equal(timeOf({}, "pickaxe"), "40 min");
  assert.equal(timeOf({ toolNimbleHands: 1 }, "pickaxe"), "38 min");
  assert.equal(timeOf({}, "whetstone"), "20 min");
  assert.equal(timeOf({ toolNimbleHands: 1 }, "whetstone"), "18 min");
});
