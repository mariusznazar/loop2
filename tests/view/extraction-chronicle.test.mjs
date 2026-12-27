// What the browser view writes about the craftsman's extraction: the entry of the chronicle of a pickaxe
// and of a whetstone that break (D-340), and the line „Skąd” of the ore on the screen Wiedza (D-487). No
// map of the data lays ore yet, so the cases lay it on the tile of Las by hand. The numbers are written
// out here: the pickaxe has 30 uses and „Odłup” takes 10 of them, the whetstone has 4 uses.
import assert from "node:assert/strict";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { sameHex } from "../../dist/browser/sim/hex.js";
import { newMapRun, stepMinute } from "../../dist/browser/sim/run.js";
import { eventEntries } from "../../dist/browser/view/chronicle-entries.js";
import { itemOrigins } from "../../dist/browser/view/knowledge-facts.js";
import { programFromRules, ruleActivity } from "../sim/program-fixture.mjs";

const IDLE = programFromRules();

/**
 * A map run of Las at minute 40 on a revealed tile with ore, one minute before the end of `action`,
 * its craftsman holding a pickaxe borne by `wear` of its 30 uses and, in the backpack, a whetstone at
 * its last of 4 uses where `whetstone` is true.
 */
function ending(action, { wear, whetstone = false }) {
  const { run } = newMapRun(MAPS.forest, 3, IDLE, {
    mapId: "forest",
    characterId: 1,
  });
  const { character } = run;
  return {
    ...run,
    minute: 40,
    character: {
      ...character,
      gear: { ...character.gear, mainHand: "pickaxe" },
      gearPieces: {
        ...character.gearPieces,
        mainHand: { kind: "pickaxe", numbers: { uses: 30 }, wear },
      },
      backpack: { ...character.backpack, whetstone: whetstone ? 1 : 0 },
      backpackPieces: whetstone
        ? [{ kind: "whetstone", numbers: { uses: 4 }, wear: 3 }]
        : [],
    },
    tiles: run.tiles.map((tile) =>
      sameHex(tile.at, character.at)
        ? { ...tile, revealed: true, stock: { ore: 6 } }
        : tile,
    ),
    current: {
      activity: ruleActivity(action),
      startMinute: 31,
      endMinute: 41,
      stepTo: null,
    },
  };
}

/** The entries of a break among those of the minute in which the action of `run` ends. */
function breakEntries(run) {
  const stepped = stepMinute(run, MAPS.forest, IDLE);
  return stepped.events
    .flatMap((event) => eventEntries(event, { run: stepped.run }))
    .filter((entry) => entry.text.includes("pękł"));
}

// Catches a break of the pickaxe or the whetstone with no entry, an entry that names an actor, the wrong
// gender of the verb, and one written at another minute than the one its action ends in.
test("the action that takes the last use of a pickaxe or of a whetstone gives one entry of its break with no actor, at the game minute in which it ends", () => {
  // decision: D-340 "The break of a pickaxe (D-953) and that of a whetstone (D-955) give each one entry of its own, „Kilof pękł” and „Osełka pękła”, with no name of an actor, at the game minute in which the action that took its last use ends."
  const cases = [
    ["Odłup", { kind: "chip", resource: "ore" }, { wear: 20 }, "Kilof pękł"],
    ["Rozłup", { kind: "split", resource: "ore" }, { wear: 10 }, "Kilof pękł"],
    [
      "Naostrz",
      { kind: "sharpen", item: "pickaxe" },
      { wear: 20, whetstone: true },
      "Osełka pękła",
    ],
  ];
  for (const [name, action, gear, text] of cases)
    assert.deepEqual(
      breakEntries(ending(action, gear)),
      [{ kind: "action", minute: 41, text, role: "text" }],
      name,
    );
});

// Catches a material taken by extraction alone that the line says is gathered.
test("the line „Skąd” of the ore names „Odłup” and „Rozłup” and not „Zbierz”", () => {
  // decision: D-487 "Where an item comes from — gathered from the tiles of maps by „Zbierz”, or taken from them by „Odłup” and „Rozłup” where it is a material of extraction alone (D-953), made by „Wytwórz” from the pieces of its recipe, left as the loot of a beaten attack by a creature — and what the campfire is made of by „Wytwórz — ognisko”, the game computes from the game's data, never from the text of a description."
  assert.deepEqual(itemOrigins("ore"), [
    "Skąd: Odłup i Rozłup z kafelków mapy",
  ]);
});
