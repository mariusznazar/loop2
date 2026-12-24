// A piece of an item may carry an enchantment (D-791): it stays with the piece through the end of a
// map run, a save, a load and the carrying of an older save, and the load and the reader admit it only
// on a thing its power goes into. Every number is written out here.
import assert from "node:assert/strict";
import { test } from "node:test";
import { copyPiece } from "../../dist/browser/sim/character.js";
import { carriedSave } from "../../dist/browser/sim/carried-save.js";
import { carriedTeam } from "../../dist/browser/sim/carried-team.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { teamAtRunEnd } from "../../dist/browser/sim/gear.js";
import { samePiece } from "../../dist/browser/sim/pieces.js";
import { stepMinute } from "../../dist/browser/sim/run.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import { laidRun } from "./order-fixture.mjs";
import { programFromRules } from "./program-fixture.mjs";
import { DOCUMENT, HEADQUARTERS, editedAt } from "./saved-game-fixture.mjs";

const club = (enchantment) => ({
  kind: "club",
  numbers: { damage: 12, blows: 20 },
  wear: 0,
  ...(enchantment && { enchantment }),
});
const tunic = (enchantment) => ({
  kind: "fiberTunic",
  numbers: { insulation: 20, minutes: 2000 },
  wear: 1500,
  ...(enchantment && { enchantment }),
});

/** The headquarters state with the first character holding `piece` in its main hand. */
function stateHolding(piece) {
  const state = structuredClone(HEADQUARTERS.game);
  const [character] = state.team.characters;
  character.gear.mainHand = piece.kind;
  character.gearPieces.mainHand = piece;
  character.changedSlots = [];
  return state;
}

test("a weapon enchanted in a map run without a blow is enchanted after the run ends, saved and loaded", () => {
  const state = stateHolding(club());
  const [character] = state.team.characters;
  const enchanted = club({ kind: "flame", value: 4 });
  const team = teamAtRunEnd(
    state.team,
    character.id,
    {
      gear: character.gear,
      gearPieces: { ...character.gearPieces, mainHand: enchanted },
      wear: character.wear,
    },
    false,
  );
  assert.deepEqual(team.characters[0].gearPieces.mainHand, enchanted);
  const loaded = loadSavedGame(savedGame({ ...state, team }));
  assert.equal(loaded.ok, true);
  assert.deepEqual(
    loaded.state.team.characters[0].gearPieces.mainHand,
    enchanted,
  );
});

test("a copy of an enchanted piece does not change with the original", () => {
  const original = club({ kind: "ember", value: 5 });
  const copy = copyPiece(original);
  original.enchantment.value = 9;
  original.enchantment.kind = "frost";
  assert.deepEqual(copy.enchantment, { kind: "ember", value: 5 });
  assert.equal("enchantment" in copyPiece(club()), false);
});

test("two pieces that differ by the enchantment alone are different pieces", () => {
  // decision: D-471 "A piece may also carry an enchantment (D-791), which is drawn at no making and no winning."
  const flame = () => club({ kind: "flame", value: 4 });
  assert.equal(samePiece(flame(), flame()), true);
  assert.equal(samePiece(flame(), club()), false);
  assert.equal(samePiece(club(), flame()), false);
  assert.equal(samePiece(flame(), club({ kind: "frost", value: 4 })), false);
  assert.equal(samePiece(flame(), club({ kind: "flame", value: 5 })), false);
});

/** The places of the full document where the load reads a piece, and the power that goes in there. */
const PLACES = [
  ["game.team.chestPieces.0", "flame"],
  ["game.team.characters.0.gearPieces.torso", "warmth"],
  ["game.run.character.backpackPieces.0", "frost"],
  ["game.loops.2.run.character.gearPieces.mainHand", "ember"],
  ["game.run.lastCombat.result.backpackPieces.0", "flame"],
  ["game.loops.2.run.lastCombat.result.gearPieces.mainHand", "ember"],
];

/** The full document with `enchantment` on the piece at `place`. */
const enchantedAt = (place, enchantment) =>
  editedAt(DOCUMENT, place.split("."), (holder, key) => {
    holder[key] = { ...holder[key], enchantment };
  });

test("the load reads an enchantment wherever it reads a piece and refuses a wrong one", () => {
  // invariant: save-version
  // decision: D-791 "A shield, a tool and a counted item take no enchantment."
  for (const [place, kind] of PLACES) {
    const admitted = loadSavedGame(enchantedAt(place, { kind, value: 1 }));
    assert.equal(admitted.ok, true, place);
    const wrong = [
      { kind: "spark", value: 1 },
      { kind: "__proto__", value: 1 },
      { value: 1 },
      { kind },
      { kind, value: 1, extra: 1 },
      { kind, value: 0 },
      { kind, value: -1 },
      { kind, value: 1.5 },
      { kind, value: "4" },
      { kind, value: 2 ** 53 },
      { kind: kind === "warmth" ? "flame" : "warmth", value: 1 },
      null,
      "flame",
      [kind, 1],
    ];
    for (const enchantment of wrong)
      assert.deepEqual(
        loadSavedGame(enchantedAt(place, enchantment)),
        { ok: false, reason: "shape" },
        `${place}: ${JSON.stringify(enchantment)}`,
      );
  }
});

test("the load refuses a power on a shield, a tool and a flint", () => {
  // invariant: save-version
  // decision: D-791 "A shield, a tool and a counted item take no enchantment."
  for (const at of ["2", "3"])
    for (const kind of ["flame", "ember", "frost", "warmth"])
      assert.deepEqual(
        loadSavedGame(
          enchantedAt(`game.team.chestPieces.${at}`, { kind, value: 1 }),
        ),
        { ok: false, reason: "shape" },
        `${at}: ${kind}`,
      );
  assert.deepEqual(
    loadSavedGame(
      enchantedAt("game.run.character.backpackPieces.1", {
        kind: "warmth",
        value: 60,
      }),
    ),
    { ok: false, reason: "shape" },
  );
});

test("the reader keeps an enchantment, leaves a piece without one unenchanted and loses a piece with a wrong one", () => {
  // invariant: saved-game-reader
  const team = structuredClone(HEADQUARTERS.game.team);
  const [character] = team.characters;
  character.gear.torso = "fiberTunic";
  character.gearPieces.torso = tunic({ kind: "flame", value: 4 });
  team.chestPieces = [
    club({ kind: "frost", value: 1 }),
    club(),
    club({ kind: "warmth", value: 60 }),
    club({ kind: "flame", value: 0 }),
    club(null),
  ];
  team.chestPieces[4].enchantment = null;
  team.chest.pieces = { club: 5 };
  const carried = carriedTeam(team, 9, 1_760_000_100_000);
  assert.deepEqual(carried.team.chestPieces, [
    club({ kind: "frost", value: 1 }),
    club(),
  ]);
  assert.equal(carried.team.chest.pieces.club, 2);
  assert.equal(carried.team.characters.length, 1);
  assert.equal(carried.team.characters[0].gearPieces.torso, null);
  assert.equal(carried.team.characters[0].gear.torso, null);
  assert.equal(carried.lost.filter((thing) => thing.kind === "item").length, 4);
});

test("a weapon enchanted on a map run of an older save is its character's enchanted weapon as the carrying ends that map run", () => {
  // invariant: saved-game-reader
  const enchanted = club({ kind: "frost", value: 1 });
  const document = structuredClone(DOCUMENT);
  document.version = 30;
  const [character] = document.game.team.characters;
  assert.equal(document.game.run.character.id, character.id, "precondition");
  character.gear.mainHand = "club";
  character.gearPieces.mainHand = club();
  character.changedSlots = [];
  document.game.run.character.gear.mainHand = "club";
  document.game.run.character.gearPieces.mainHand = enchanted;
  const carried = carriedSave(document, 1_760_000_100_000);
  assert.equal(carried.kind, "carried");
  assert.deepEqual(
    carried.state.team.characters[0].gearPieces.mainHand,
    enchanted,
  );
});

const ORDER = MAPS.forest;
const IDLE = programFromRules();

/** The piece of `slot` after a map run of `action` that ends in its next minute. */
function afterAction(piece, slot, action, items) {
  const run = laidRun({
    map: ORDER,
    gearPieces: { [slot]: piece },
    items,
    fields: { natureEnergy: 100 },
  });
  const carrying = {
    ...run,
    current: {
      activity: { kind: "rule", ruleId: 1, action },
      startMinute: run.minute - 4,
      endMinute: run.minute + 1,
      stepTo: null,
    },
  };
  return stepMinute(carrying, ORDER, IDLE).run.character.gearPieces[slot];
}

test("„Odnów”, „Napraw” and „Załataj” leave the enchantment as it was", () => {
  // decision: D-791 "„Odnów”, „Wielka odnowa”, „Napraw” and „Załataj” leave the enchantment as it was."
  const worn = () => ({ ...club({ kind: "flame", value: 4 }), wear: 15 });
  for (const [kind, item, slot, piece, items] of [
    ["renew", "club", "mainHand", worn(), {}],
    ["repair", "club", "mainHand", worn(), { rope: 1 }],
    [
      "patch",
      "fiberTunic",
      "torso",
      tunic({ kind: "warmth", value: 60 }),
      { fiber: 9 },
    ],
  ]) {
    const enchantment = { ...piece.enchantment };
    const after = afterAction(piece, slot, { kind, item }, items);
    assert.ok(after.wear < piece.wear, `precondition: ${kind} took hold`);
    assert.deepEqual(after.enchantment, enchantment, kind);
  }
});
