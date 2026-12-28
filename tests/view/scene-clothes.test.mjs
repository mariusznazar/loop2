// What the character of the scene wears outside a fight: the gear of its map run, at the end of „Załóż”,
// at a break, at a death and in a run loaded from an earlier save, for the mage and the craftsman. The layers each
// case expects are written out here by their files' names.
import assert from "node:assert/strict";
import { test } from "node:test";
import { advanceMinutes, settleDeath } from "../../dist/browser/sim/game.js";
import { pieceOfKind } from "../../dist/browser/sim/pieces.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import { ruleActivity } from "../sim/program-fixture.mjs";
import { sceneOf, sent, withRun } from "./scene-timeline-fixture.mjs";

const ARCHETYPES = [
  ["elementalMage", "mage"],
  ["craftsman", "craftsman"],
];

/** A sent game whose one character is of the archetype; its Understanding holds them all. */
function sentAs(archetypeId) {
  const state = sent();
  const { characters } = state.team;
  return {
    ...state,
    team: {
      ...state.team,
      characters: characters.map((one) => ({ ...one, archetypeId })),
    },
  };
}

/** The state with the pieces given worn, by their slots, and those carried in the backpack. */
function dressed(state, worn, carried = []) {
  const { character } = state.run;
  const gear = { ...character.gear };
  const gearPieces = { ...character.gearPieces };
  for (const [slot, piece] of Object.entries(worn)) {
    // A kind with no numbers of its own, the carrier, is worn as its name alone.
    if (typeof piece === "string") gear[slot] = piece;
    else {
      gear[slot] = piece.kind;
      gearPieces[slot] = piece;
    }
  }
  const backpack = { ...character.backpack };
  for (const { kind } of carried) backpack[kind] += 1;
  return withRun(state, {
    character: {
      ...character,
      gear,
      gearPieces,
      backpack,
      backpackPieces: carried,
    },
  });
}

/** The layers of its own the character of the scene shows at the time, by their names. */
function layersShown(scene, who, ms) {
  const character = scene.character(ms);
  assert.ok("layers" in character, "a figure of layers");
  const own = new RegExp(`^${who}-(.+?)(-parts)?\\.png$`);
  const names = character.layers.flatMap(
    ({ picture }) => own.exec(picture.file)?.[1] ?? [],
  );
  return [...new Set(names)].sort();
}

/**
 * The state one minute on, the character dead of cold in it and the death settled with no use of the
 * resurrection left, so that the team loses the gear (D-190).
 */
function diedForGood(state) {
  const { team, run } = state;
  const cold = withRun(state, {
    body: { ...run.body, temperature: 30, health: 0.1 },
  });
  const spent = {
    ...team,
    resurrectionUsesSpent: 3,
    resurrectionNextReturnAtMs: 1_760_000_100_000,
  };
  const dead = advanceMinutes({ ...cold, team: spent }, 1).state;
  assert.notEqual(dead.run.death, null, "precondition: it died");
  return settleDeath(dead, 1_760_000_000_000).state;
}

const START = ["body", "start-head", "start-legs", "start-torso"];

for (const [archetype, who] of ARCHETYPES) {
  test(`without gear the ${who} shows its body in its starting clothes`, () => {
    const scene = sceneOf(sentAs(archetype));
    assert.deepEqual(layersShown(scene, who, 0), START);
  });

  test(`the ${who} shows the tunic of „Załóż” from the reading at which it ends`, () => {
    // decision: D-540 "Outside the scene the figure wears what the tiles of its gear show, in the scene what the character has in that map run"
    const old = pieceOfKind("fiberTunic");
    const fresh = pieceOfKind("leatherTunic");
    const state = withRun(dressed(sentAs(archetype), { torso: old }, [fresh]), {
      current: {
        activity: ruleActivity({ kind: "equip", item: "leatherTunic" }),
        startMinute: 0,
        endMinute: 1,
        stepTo: null,
      },
    });
    const scene = sceneOf(state);
    const before = ["body", "fiber-tunic", "start-head", "start-legs"];
    assert.deepEqual(layersShown(scene, who, 0), before);
    const done = advanceMinutes(state, 1).state;
    assert.equal(done.run.character.gear.torso, "leatherTunic", "precondition");
    scene.read(1000, done);
    const after = ["body", "leather-tunic", "start-head", "start-legs"];
    for (const ms of [1000, 3000])
      assert.deepEqual(layersShown(scene, who, ms), after);
  });

  test(`the ${who} shows its starting cap again from the reading at which the cap breaks`, () => {
    // decision: D-540 "Once its own drawing is chosen (D-271), the figure wears, in the scene and in every picture of a player's character that D-272 places, save the one in a window of the tutorial, what the character has on its gear"
    const cap = pieceOfKind("fiberCap");
    const worn = { ...cap, wear: cap.numbers.minutes - 1 };
    const state = dressed(sentAs(archetype), { head: worn });
    const scene = sceneOf(state);
    const before = ["body", "fiber-cap", "start-legs", "start-torso"];
    assert.deepEqual(layersShown(scene, who, 0), before);
    const done = advanceMinutes(state, 1).state;
    assert.equal(done.run.character.gear.head, null, "precondition");
    scene.read(1000, done);
    assert.deepEqual(layersShown(scene, who, 3000), START);
  });

  test(`the dead ${who} lies grey in what it wore, also where its death took the team's gear`, () => {
    // decision: D-190 "The gear of a character, which is no part of what it carried (D-183), is taken by a death when the resurrection has no use left to spend on it, and by no other"
    // decision: D-540 "Outside the scene the figure wears what the tiles of its gear show, in the scene what the character has in that map run"
    // decision: D-322 "In the three moments in which time stands still, a discovery, a death and a completion, the scene plays an effect once"
    const state = dressed(sentAs(archetype), {
      head: pieceOfKind("fiberCap"),
      back: "hideCarrier",
    });
    const scene = sceneOf(state);
    const dead = diedForGood(state);
    assert.equal(dead.team.characters[0].gear.head, null, "precondition");
    scene.read(1000, dead);
    assert.deepEqual(layersShown(scene, who, 9000), [
      "body",
      "fiber-cap",
      "hide-carrier",
      "start-legs",
      "start-torso",
    ]);
    assert.equal(scene.character(9000).grey, true);
  });

  test(`the dead ${who} with nothing on lies grey in its starting clothes`, () => {
    // decision: D-322 "In the three moments in which time stands still, a discovery, a death and a completion, the scene plays an effect once"
    const state = sentAs(archetype);
    const scene = sceneOf(state);
    scene.read(1000, diedForGood(state));
    assert.deepEqual(layersShown(scene, who, 9000), START);
    assert.equal(scene.character(9000).grey, true);
  });

  test(`the ${who} of a run loaded from an earlier save shows its gear at once`, () => {
    // decision: D-540 "Outside the scene the figure wears what the tiles of its gear show, in the scene what the character has in that map run"
    // decision: D-550 "Siedziba, the screen Postać and the scene show a figure and what it wears from the same picture files."
    const state = dressed(sentAs(archetype), {
      head: pieceOfKind("fiberCap"),
      secondHand: pieceOfKind("hideShield"),
      back: "hideCarrier",
    });
    const stamped = { ...state, saveTimeMs: 1_760_000_000_000 };
    const loaded = loadSavedGame(
      JSON.parse(JSON.stringify(savedGame(stamped))),
    );
    assert.equal(loaded.ok, true, "precondition: the save loads");
    const scene = sceneOf(loaded.state);
    assert.deepEqual(layersShown(scene, who, 0), [
      "body",
      "fiber-cap",
      "hide-carrier",
      "hide-shield",
      "start-legs",
      "start-torso",
    ]);
  });
}
