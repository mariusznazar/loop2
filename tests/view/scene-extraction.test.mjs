// What the scene shows of „Odłup” and „Rozłup”, the two actions that chip and split a material off the rock
// with the pickaxe of the main hand: where the craftsman goes, which way it turns, and what flies or falls at
// the end. Every place is written out here, in the pixels of the 336 × 152 frame of the scene.
import assert from "node:assert/strict";
import { test } from "node:test";
import { RESOURCES } from "../../dist/browser/sim/data/resources.js";
import {
  propSide,
  sceneEffect,
} from "../../dist/browser/view/scene-gathering.js";
import { sceneDrawing } from "../../dist/browser/view/scene-picture.js";
import { doing, sent, withRun } from "./scene-timeline-fixture.mjs";

const CHIP = { kind: "chip", resource: "ore" };
const SPLIT = { kind: "split", resource: "ore" };

// The ore lies at 59 × 132, 17 × 13 px, so its middle is 67.5 and its top 125.5; the craftsman stands at
// 21, where its body is 53 and its feet are on the ground line 136.
const MAGE_AT_ORE = 21;
const GROUND = 136;
const ORE_MIDDLE = { x: 67.5, y: 125.5 };
const ORE_ICON = RESOURCES.ore.icon;

/** The state with the character a craftsman, in place of the mage. */
const asCraftsman = (state) => ({
  ...state,
  team: {
    ...state.team,
    characters: state.team.characters.map((character) => ({
      ...character,
      archetypeId: "craftsman",
    })),
  },
});

/** The state with `count` pieces of the ore carried. */
function carrying(state, count) {
  return withRun(state, {
    character: {
      ...state.run.character,
      backpack: { ...state.run.character.backpack, ore: count },
    },
  });
}

const finished = (action) => ({
  kind: "activityFinished",
  minute: 10,
  activity: { kind: "rule", ruleId: 1, action },
});

/** The effect of a reading from `before` ore to `after`, the craftsman standing at `mageX`. */
function effectOf(before, after, events, mageX = MAGE_AT_ORE) {
  return sceneEffect(
    carrying(sent(), before),
    carrying(sent(), after),
    events,
    mageX,
  );
}

const goalAt = (x) => ({ kind: "at", place: { x, y: GROUND } });

test("a craftsman who chips or splits ore walks to the place at the ore's prop, as one who gathers does", () => {
  // decision: D-318 "The character walks to the place its current action leads it to: with „Zbierz”, „Obchód”, „Odłup” and „Rozłup” to the prop of the resource the target names, with „Wytwórz — ognisko”, „Zapal — ognisko”, „Skrzesaj — ognisko” and „Zasil” with every fuel to the place of the campfire, with „Eksploruj”, „Wędruj”, „Idź” and „Idź — ognisko” to the right edge of the scene, and while it waits, no program rule fitting, to the middle of the clearing."
  // decision: D-720 "„Odłup” and „Rozłup” are such actions, done at the prop of their material"
  for (const action of [CHIP, SPLIT]) {
    const state = asCraftsman(doing(action));
    assert.deepEqual(
      sceneDrawing(state).mage.goal,
      goalAt(MAGE_AT_ORE),
      action.kind,
    );
  }
});

test("the craftsman chipping or splitting ore faces the ore's prop from its right", () => {
  // decision: D-720 "„Odłup” and „Rozłup” are such actions, done at the prop of their material"
  for (const action of [CHIP, SPLIT]) {
    const state = asCraftsman(doing(action));
    const { doing: now } = sceneDrawing(state).mage;
    assert.deepEqual(
      { kind: now.kind, target: now.target },
      { kind: action.kind, target: "ore" },
      action.kind,
    );
    assert.equal(propSide(now.target, MAGE_AT_ORE), "right", action.kind);
  }
});

test("a piece of ore that „Odłup” puts into the backpack flies its icon from the ore's prop to the craftsman's body", () => {
  // decision: D-367 "„Przywołaj”, „Odłup” and „Rozłup” count here as gatherings, and „Rozbierz — ognisko”, which puts sticks into the backpack, shuts the effect out as an action that takes pieces out of the backpack does."
  // decision: D-365 "At the end of „Odłup” and of „Rozłup” the icon of the ore flies in the same way from its prop"
  assert.deepEqual(effectOf(0, 1, [finished(CHIP)]), {
    kind: "flight",
    look: { icon: ORE_ICON },
    from: ORE_MIDDLE,
    to: { x: 53, y: 118 },
  });
});

test("„Rozłup” that brings two pieces flies one icon of the ore for the whole result", () => {
  // decision: D-367 "„Przywołaj”, „Odłup” and „Rozłup” count here as gatherings, and „Rozbierz — ognisko”, which puts sticks into the backpack, shuts the effect out as an action that takes pieces out of the backpack does."
  // decision: D-365 "At the end of „Odłup” and of „Rozłup” the icon of the ore flies in the same way from its prop"
  assert.deepEqual(effectOf(0, 2, [finished(SPLIT)]), {
    kind: "flight",
    look: { icon: ORE_ICON },
    from: ORE_MIDDLE,
    to: { x: 53, y: 118 },
  });
});

test("an „Odłup” that puts no piece into the backpack puts the cloud of dust at the ore's prop", () => {
  // decision: D-366 "When „Zbierz” or „Odłup” ends with no piece more in the backpack"
  // The ore's middle is 67.5, so the 16-wide cloud starts at 59.5; its y is the prop's line, 132, plus 2.
  const effect = effectOf(3, 3, [finished(CHIP)]);
  assert.equal(effect.kind, "dust");
  assert.equal(effect.sprite.x, 59.5);
  assert.equal(effect.sprite.y, 134);
});

test("„Rozłup” has no miss: when it puts no piece into the backpack it shows nothing", () => {
  // decision: D-366 "When „Zbierz” or „Odłup” ends with no piece more in the backpack"
  assert.equal(effectOf(0, 0, [finished(SPLIT)]), null);
});
