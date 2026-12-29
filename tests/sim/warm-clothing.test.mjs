// What worn clothing enchanted with „ciepło” does in a map run (D-58, D-71, D-791). Every number below
// is written out by hand: in an air of −10 °C a bare body cools by 0.0004 × 30 + 0.00004 × 30² = 0.048 °C
// a minute, a tunic of 20 percent leaves 0.0384 and with a cap of 10 percent 0.0336; the warm clothing
// adds 0.1 °C, a campfire on the tile 0.5 °C, and Otulina 0.1 °C.
import assert from "node:assert/strict";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import {
  clothingWarmth,
  clothingWarmthLeft,
} from "../../dist/browser/sim/enchanting.js";
import { newMapRun, stepMinute } from "../../dist/browser/sim/run.js";
import { programFromRules, ruleActivity } from "./program-fixture.mjs";

const cold = { ...MAPS.forestDeep, ambientTemperature: -10 };
const ids = { mapId: "forestDeep", characterId: 1 };
const IDLE = programFromRules();
/** Kicks beat a wolf in the turns of an encounter. */
const KICKING = programFromRules({
  condition: { kind: "always" },
  action: { kind: "kick" },
});

const warmth = (value) => ({ enchantment: { kind: "warmth", value } });
const tunic = (extra = {}, wear = 0) => ({
  kind: "fiberTunic",
  numbers: { insulation: 20, minutes: 480 },
  wear,
  ...extra,
});
const cap = (extra = {}, wear = 0) => ({
  kind: "fiberCap",
  numbers: { insulation: 10, minutes: 480 },
  wear,
  ...extra,
});

/**
 * A map run of Las — głębiej standing at game minute `minute`, its character at 34 °C wearing `worn`,
 * pieces by their slots, with `fields` then replaced.
 */
function wearing(worn, { minute = 0, fields = {}, carried = [] } = {}) {
  const { run } = newMapRun(cold, 3, IDLE, ids);
  const gear = { ...run.character.gear };
  const gearPieces = { ...run.character.gearPieces };
  for (const [slot, piece] of Object.entries(worn)) {
    gear[slot] = piece.kind;
    gearPieces[slot] = piece;
  }
  const backpack = { ...run.character.backpack };
  for (const piece of carried) backpack[piece.kind] += 1;
  return {
    ...run,
    minute,
    body: { temperature: 34, satiety: 100, health: 100 },
    character: {
      ...run.character,
      gear,
      gearPieces,
      backpack,
      backpackPieces: carried,
    },
    ...fields,
  };
}

/** The change of the body temperature in each of the next `count` game minutes, at six places. */
function changes(run, count, program = IDLE) {
  const found = [];
  let current = run;
  for (let i = 0; i < count; i += 1) {
    const next = stepMinute(current, cold, program).run;
    found.push(
      Math.round((next.body.temperature - current.body.temperature) * 1e6) /
        1e6,
    );
    current = next;
  }
  return found;
}

/** The map run after `count` game minutes. */
function after(run, count) {
  let current = run;
  for (let i = 0; i < count; i += 1)
    current = stepMinute(current, cold, IDLE).run;
  return current;
}

// Catches warmth that ends a minute early or late, and one that ignores the minutes the piece holds.
test("a warm tunic warms through minute 60 of the map run and no longer, one of 90 minutes through minute 90", () => {
  // decision: D-58 "Worn clothing enchanted with „ciepło” (D-791) warms the body by 0.1 °C in each game minute outside combat among the first 60 of the map run, 90 where the mage that enchanted it held „Dłuższe ciepło” (D-793), counted from the start of the map run, so that taking the piece off and putting it on again renews nothing."
  assert.deepEqual(
    changes(wearing({ torso: tunic(warmth(60)) }, { minute: 58 }), 3),
    [0.0616, 0.0616, -0.0384],
  );
  assert.deepEqual(
    changes(wearing({ torso: tunic(warmth(90)) }, { minute: 88 }), 3),
    [0.0616, 0.0616, -0.0384],
  );
});

// Catches minutes counted from the moment the piece was put on.
test("a warm tunic put on first in minute 30 warms through minute 60 of the map run", () => {
  // decision: D-58 "Worn clothing enchanted with „ciepło” (D-791) warms the body by 0.1 °C in each game minute outside combat among the first 60 of the map run, 90 where the mage that enchanted it held „Dłuższe ciepło” (D-793), counted from the start of the map run, so that taking the piece off and putting it on again renews nothing."
  const start = wearing(
    {},
    {
      minute: 29,
      carried: [tunic(warmth(60))],
      fields: {
        current: {
          activity: ruleActivity({ kind: "equip", item: "fiberTunic" }),
          startMinute: 29,
          endMinute: 30,
          stepTo: null,
        },
      },
    },
  );
  const found = changes(start, 32);
  assert.equal(found[0], -0.048, "minute 30: the tunic is not yet on");
  assert.deepEqual(found.slice(1, 31), Array(30).fill(0.0616));
  assert.equal(found[31], -0.0384, "minute 61");
});

// Catches the warmth of two pieces added, and the shorter piece deciding how long they warm.
test("two warm pieces warm by 0.1 °C together, as long as the one that lasts longer", () => {
  // decision: D-58 "The warmth of two such pieces is not added together, the one that lasts longer giving it, and is not added to that of Otulina, whose minutes pass as they do without it."
  const worn = { head: cap(warmth(90)), torso: tunic(warmth(60)) };
  assert.deepEqual(changes(wearing(worn, { minute: 59 }), 2), [0.0664, 0.0664]);
  assert.deepEqual(
    changes(wearing(worn, { minute: 89 }), 2),
    [0.0664, -0.0336],
  );
  assert.equal(clothingWarmthLeft(wearing(worn, { minute: 20 })), 70);
});

// Catches the warmth of the clothing added to that of Otulina, and Otulina's minutes held while the
// clothing is warm.
test("while Otulina warms the clothing adds nothing and Otulina's minutes pass as usual", () => {
  // decision: D-58 "The warmth of two such pieces is not added together, the one that lasts longer giving it, and is not added to that of Otulina, whose minutes pass as they do without it."
  const start = wearing(
    { torso: tunic(warmth(60)) },
    { fields: { wrap: { kind: "timed", minutesLeft: 2 } } },
  );
  assert.deepEqual(changes(start, 3), [0.0616, 0.0616, 0.0616]);
  assert.deepEqual(after(start, 1).wrap, { kind: "timed", minutesLeft: 1 });
  assert.equal(after(start, 2).wrap, null);
});

// Catches warm clothing taking the place of the fire's warmth, or left out where a fire burns.
test("the warmth of a fire adds to that of warm clothing", () => {
  const idle = wearing({ torso: tunic(warmth(60)) });
  const campfire = { at: idle.character.at, minutesLeft: 30 };
  assert.deepEqual(changes({ ...idle, campfires: [campfire] }, 1), [0.5616]);
});

// Catches a piece that warms no more in the minute it breaks, or goes on warming after it.
test("a warm tunic with one minute of wear left warms in that minute and no longer", () => {
  const start = wearing({ torso: tunic(warmth(60), 479) }, { minute: 10 });
  assert.equal(clothingWarmthLeft(start), 1);
  assert.deepEqual(changes(start, 2), [0.0616, -0.048]);
  assert.equal(clothingWarmthLeft(after(start, 1)), null);
});

// Catches minutes left read from the enchantment alone, from the wear alone, or from the piece that
// breaks first.
test("the minutes of warmth left end with the minutes of the piece or with its break, whichever is first, the longest counting", () => {
  const worn = { torso: tunic(warmth(60), 475) };
  assert.equal(clothingWarmthLeft(wearing(worn, { minute: 20 })), 5);
  assert.equal(clothingWarmthLeft(wearing(worn, { minute: 58 })), 2);
  assert.equal(clothingWarmthLeft(wearing(worn, { minute: 60 })), null);
  const both = { head: cap(warmth(60)), ...worn };
  assert.equal(clothingWarmthLeft(wearing(both, { minute: 20 })), 40);
});

// Catches warmth given by a piece with no enchantment or in the backpack.
test("clothing that is not enchanted, and warm clothing that is not worn, warm nothing", () => {
  const plain = wearing({ torso: tunic() }, { carried: [cap(warmth(60))] });
  assert.equal(clothingWarmth(plain), 0);
  assert.equal(clothingWarmthLeft(plain), null);
  assert.deepEqual(changes(plain, 1), [-0.0384]);
});

// Catches warmth given in the minutes of an encounter, and minutes of an encounter not counted among
// those of the warmth.
test("an encounter's minutes warm nothing and count in the minutes of the warmth", () => {
  // decision: D-71 "Worn clothing enchanted with „ciepło” (D-58) warms the body in the step of the body, in which a minute of Otulina passes, and warms nothing in the minutes of combat, though they count among the minutes of its warmth."
  const encounter = { creatureId: "wolf", attackMinute: 55, resolveMinute: 60 };
  const start = wearing(
    { torso: tunic(warmth(60)) },
    {
      minute: 55,
      fields: {
        current: null,
        activeCombat: encounter,
        lastCombat: { ...encounter, result: null },
      },
    },
  );
  assert.deepEqual(changes(start, 6, KICKING), [0, 0, 0, 0, 0, -0.0384]);
});
