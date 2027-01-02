// What a journey reveals when it is too near the camp to give practice (D-1530): a lighting nearer than
// the threshold of practice reveals what it reveals beyond it (D-121). Each case is a journey one game
// minute before the end of a lighting, on a tile one step from the camp.
import assert from "node:assert/strict";
import { test } from "node:test";
import { advanceJourney } from "../../dist/browser/sim/journey.js";
import { happened } from "../../dist/browser/sim/revealing-events.js";
import { newUnderstanding } from "../../dist/browser/sim/understanding.js";
import {
  always,
  atCamp,
  setOff,
  tripProgram,
  withJourney,
} from "./journey-fixture.mjs";

const HERE = { q: 1, r: 0 };
const COLD_CAMPFIRE = {
  at: HERE,
  minutesLeft: 0,
  emberMinutesLeft: 0,
  embersUsed: false,
};
const piece = (kind) => ({ kind, numbers: { uses: 20 }, wear: 0 });

/** The journey's minute in which `action` ends, with `practiceFrom` as the threshold. */
function lighting(action, practiceFrom) {
  const program = tripProgram({}, always({ kind: "wander" }));
  const knowing = atCamp(program);
  const gone = setOff({ ...knowing, understanding: newUnderstanding() });
  const { minute, character } = gone.journey;
  const ready = withJourney(gone, {
    practiceFrom,
    campfires: [COLD_CAMPFIRE],
    character: {
      ...character,
      at: HERE,
      backpack: { ...character.backpack, stick: 5, flint: 1, lantern: 1 },
      backpackPieces: [piece("flint"), piece("lantern")],
    },
    current: {
      activity: { kind: "rule", ruleId: 1, action },
      startMinute: minute - 4,
      endMinute: minute + 1,
      stepTo: null,
    },
  });
  return { ready, ...advanceJourney(ready, 1) };
}

// The condition a lighting by the spell reveals, beside „Zasil” that every fire started reveals.
const CASES = [
  [{ kind: "lightCampfire" }, true],
  [{ kind: "lightItem", item: "stick" }, true],
  [{ kind: "flintCampfire" }, false],
  [{ kind: "flintItem", item: "stick" }, false],
  [{ kind: "lanternCampfire" }, false],
];

for (const [action, bySpell] of CASES)
  test(`„${action.kind}” nearer than the threshold reveals what it reveals beyond it, and gives no practice`, () => {
    // A fire started by a lighting, not the practice it gave, is what reveals (D-121).
    const passed = lighting(action, 0);
    const beyond = passed.state;
    const nearer = lighting(action, 1).state;
    assert.ok(beyond.journey.discovery.actions.includes("feedCampfire"));
    assert.equal(beyond.journey.discovery.conditions.length > 0, bySpell);
    assert.deepEqual(nearer.journey.discovery, beyond.journey.discovery);
    assert.deepEqual(nearer.understanding, beyond.understanding);
    assert.ok(Object.keys(beyond.journey.practice).length > 0);
    assert.deepEqual(nearer.journey.practice, {});

    // The fire started reveals, whatever the practice of the minute.
    const { ready, events } = passed;
    const unpractised = { ...beyond.journey, practice: ready.journey.practice };
    const kinds = happened(ready.journey, unpractised, events).map(
      ({ kind }) => kind,
    );
    assert.ok(kinds.includes("kindled"));
    assert.equal(kinds.includes("lit"), bySpell);
  });
