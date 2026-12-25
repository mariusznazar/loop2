// The clothes of the character in a fight follow the turn the scene shows (D-540, D-831): the turns are
// those the game itself resolves. The wolf of forestDeep attacks in minute 181 and the fight ends in
// minute 186, so at the pace 1 the attack read at 1000 runs the wolf in until 1300 and the turns divide
// the time to 6000. With „Załóż” a fight has 9 turns of 522.2 ms: in the first one the bite takes to
// 1460.7 and the putting on to 1822.2. With the shield a fight has 8 turns of 587.5 ms, and the third
// one, from 2475, breaks it: the bite takes the first 293.75 ms of it, a share of its own 400 ms.
import assert from "node:assert/strict";
import { test } from "node:test";
import { ACTIONS } from "../../dist/browser/sim/data/actions.js";
import { advanceMinutes } from "../../dist/browser/sim/game.js";
import { encounterTurns } from "../../dist/browser/sim/run-readouts.js";
import { attackedRun, shieldedWithCap } from "../sim/attack-fixture.mjs";
import { programFromRules } from "../sim/program-fixture.mjs";
import { sceneOf, withRun } from "./scene-timeline-fixture.mjs";

const ALWAYS = { kind: "always" };
const KICK = programFromRules({ condition: ALWAYS, action: { kind: "kick" } });
const PUT_ON_CAP = programFromRules(
  { condition: ALWAYS, action: { kind: "equip", item: "fiberCap" } },
  { condition: ALWAYS, action: { kind: "kick" } },
);
const ATTACKED = [{ kind: "attacked", minute: 181, creature: "wolf" }];

/** A shield that breaks at its third blow and takes `reduction` of the damage of each. */
const shield = (reduction) => ({
  kind: "hideShield",
  numbers: { reduction, blows: 3 },
  wear: 0,
});

/**
 * The game in the minute of the attack of the wolf, with `program`, the shield given in the second
 * hand and a fibre cap in the backpack.
 */
function attacked(program, worn = null) {
  const cap = {
    kind: "fiberCap",
    numbers: { insulation: 8, minutes: 480 },
    wear: 0,
  };
  const state = attackedRun(program, {
    change: (character) => shieldedWithCap(character, worn, cap),
  });
  assert.equal(state.run.activeCombat.attackMinute, 181, "precondition");
  return { ...state, paused: false, discovery: null };
}

/** A scene that reads at 1000 the attack with the turns the game resolves it to. */
function fight(state, { turns = encounterTurns(state), ...options } = {}) {
  const calm = withRun(state, { activeCombat: null, lastCombat: null });
  return sceneOf(calm, options).tells(turns).read(1000, state, ATTACKED);
}

/** Which of the cap and the shield the layers of the character show at `ms`. */
const worn = (scene, ms) =>
  ["fiber-cap", "hide-shield"].filter((name) =>
    scene
      .character(ms)
      .layers.some(({ picture }) => picture.file.includes(name)),
  );
const wornAt = (scene, times) => times.map((ms) => worn(scene, ms));

const CAP = ["fiber-cap"];
const SHIELD = ["hide-shield"];

test("„Załóż” shows the thing from the end of its movement, the run's gear still unchanged", () => {
  // decision: D-540 "Outside the scene the figure wears what the tiles of its gear show, in the scene what the character has in that map run and in a fight what the turn shown leaves on it"
  const state = attacked(PUT_ON_CAP);
  assert.equal(state.run.character.gear.head, null, "precondition");
  const scene = fight(state);
  assert.deepEqual(wornAt(scene, [1100, 1300, 1500, 1821]), [[], [], [], []]);
  assert.deepEqual(wornAt(scene, [1824, 3000, 5999]), [CAP, CAP, CAP]);
});

test("the figure stands dressed in the run's gear while the wolf runs in", () => {
  const scene = fight(attacked(KICK, shield(2)));
  assert.deepEqual(wornAt(scene, [1100, 1300]), [SHIELD, SHIELD]);
});

test("a shield that breaks is gone from the end of the blow in the character's answer", () => {
  // decision: D-540 "Once its own drawing is chosen (D-271), the figure wears, in the scene and in every picture of a player's character that D-272 places, save the one in a window of the tutorial, what the character has on its gear: a hat, a coat, leggings, a shield, a pack on the back and a weapon in the hand, each seen from the moment it is put on until it is taken off or worn out."
  // The blow of the hurt ends 300 ms into its own 400, that of a blow held off 150 ms into its own.
  for (const [reduction, gone] of [
    [2, 2695.3],
    [100, 2585.2],
  ]) {
    const scene = fight(attacked(KICK, shield(reduction)));
    assert.deepEqual(
      wornAt(scene, [1400, 2000, gone - 1.5]),
      [SHIELD, SHIELD, SHIELD],
      `${reduction}`,
    );
    assert.deepEqual(
      wornAt(scene, [gone + 1.5, 3200, 5999]),
      [[], [], []],
      `${reduction}`,
    );
  }
});

test("a turn passed over shows what it begins with, and the next one what it left", () => {
  // At 8× the fight has 625 ms, and its turns after the run-in of 37.5 ms have 65.3 ms each.
  const state = { ...attacked(PUT_ON_CAP), pace: 8 };
  const scene = fight(state);
  assert.deepEqual(wornAt(scene, [1020, 1050, 1100]), [[], [], []]);
  assert.deepEqual(wornAt(scene, [1105, 1400, 1624]), [CAP, CAP, CAP]);
});

test("with no turns the figure wears the run's gear", () => {
  for (const kind of ["mapSolvedFirst", "notYet"]) {
    const scene = fight(attacked(KICK, shield(2)), { turns: { kind } });
    assert.deepEqual(wornAt(scene, [1100, 3000]), [SHIELD, SHIELD], kind);
  }
});

test("a change of the program that takes „Załóż” out of the turns takes the thing off again", () => {
  const scene = fight(attacked(PUT_ON_CAP));
  assert.deepEqual(worn(scene, 2000), CAP, "precondition");
  const changed = attacked(KICK);
  scene.tells(encounterTurns(changed)).read(2000, changed);
  assert.deepEqual(wornAt(scene, [2001, 4000, 5999]), [[], [], []]);
});

test("a change of the pace moves the change of clothes with the movement", () => {
  const state = attacked(PUT_ON_CAP);
  const scene = fight(state);
  // At 2× the turn under way, and the putting on with it, ends at 1629.5 instead of 1822.2.
  scene.read(1400, { ...state, pace: 2 });
  assert.deepEqual(wornAt(scene, [1628, 1631]), [[], CAP]);
});

test("under reduced motion the still picture of a step shows what the step leaves", () => {
  // The two still pictures of a turn share it equally.
  const putting = fight(attacked(PUT_ON_CAP), { reducedMotion: true });
  assert.deepEqual(wornAt(putting, [1400, 1600]), [[], CAP]);
  const breaking = fight(attacked(KICK, shield(2)), { reducedMotion: true });
  assert.deepEqual(wornAt(breaking, [2400, 2500]), [SHIELD, []]);
});

test("after a return to the screen the clothes begin with the run's gear, and the outcome brings the state's", () => {
  const state = attacked(PUT_ON_CAP);
  const scene = fight(state);
  assert.deepEqual(worn(scene, 3000), CAP, "precondition");
  scene.cut().read(3100, state);
  assert.deepEqual(wornAt(scene, [3200, 8000]), [[], CAP]);
  const resolved = advanceMinutes(state, 5).state;
  assert.equal(resolved.run.character.gear.head, "fiberCap", "precondition");
  scene.tells({ kind: "noEncounter" }).read(8100, resolved);
  assert.deepEqual(worn(scene, 8100), CAP);
});

const STRIKE_OR_KICK = programFromRules(
  { condition: ALWAYS, action: { kind: "strike", item: "stick" } },
  { condition: ALWAYS, action: { kind: "kick" } },
);

/** The attack met with `item` in the hand, a stick with `left` blows left, and `spare` sticks carried. */
function armed(program, { item = "stick", piece = null, left = 8, spare = 0 }) {
  const state = attackedRun(program, {
    change: (character) => ({
      ...character,
      gear: { ...character.gear, mainHand: item },
      gearPieces: { ...character.gearPieces, mainHand: piece },
      // „Rzuć” is an action of the branch „Rzut bronią”, „Zawierucha” of one of „Podmuch”.
      skills: {
        ...character.skills,
        gustSpell: { practice: 0, ranks: { galeOpening: 1 } },
        oneHandedCombat: { practice: 0, ranks: { weaponThrow: 1 } },
      },
      wear: { ...character.wear, stick: 8 - left },
      backpack: { ...character.backpack, stick: spare },
    }),
  });
  return { ...state, paused: false, discovery: null };
}

const WEAPON = "held-weapons.png";
/** How many whole weapons are in the hand; the halves of a broken one are parts of a cell. */
const inHand = (scene, ms) =>
  scene
    .character(ms)
    .layers.filter(({ picture, part }) => picture.file === WEAPON && !part)
    .length;

/** Whether the weapon is in the hand every 10 ms of the turns, as runs of equal answers. */
function told(scene) {
  const runs = [];
  for (let ms = 1310; ms < 6000; ms += 10)
    if (runs.at(-1) !== inHand(scene, ms)) runs.push(inHand(scene, ms));
  return runs;
}

/** The spells of a fight, those to come included. */
const SPELLS = Object.keys(ACTIONS).filter(
  (kind) => ACTIONS[kind].combat && ACTIONS[kind].natureEnergy !== undefined,
);

test("the weapon stays in the hand at a kick and at every spell of a fight", () => {
  // decision: D-540 "A weapon is in the hand that strikes in every movement that leaves that hand free, as the game's data say of each movement, and is not seen while that hand gathers, works or holds another thing."
  // decision: D-832 "A hand that casts a spell in a fight holds no other thing and counts as free, so the weapon stays in it (D-540)."
  assert.ok(SPELLS.length > 0, "precondition");
  for (const kind of ["kick", ...SPELLS]) {
    const program = programFromRules(
      { condition: ALWAYS, action: { kind } },
      { condition: ALWAYS, action: { kind: "kick" } },
    );
    const state = armed(program, {});
    assert.ok(
      JSON.stringify(encounterTurns(state)).includes(`"${kind}"`),
      `precondition: ${kind} is done in the fight`,
    );
    assert.deepEqual(told(fight(state)), [1], kind);
  }
});

test("the hand is empty from the end of the blow that breaks the last weapon to the end of the fight", () => {
  // decision: D-832 "A weapon that breaks in the blow falls apart at the end of the blow into two pieces of its own picture, which drop, and the hand stays empty until another weapon comes into it."
  const scene = fight(armed(STRIKE_OR_KICK, { left: 1 }));
  assert.equal(inHand(scene, 1310), 1, "precondition: armed before the blow");
  assert.deepEqual(told(scene), [1, 0]);
});

test("a weapon the next blow takes from the backpack is in the hand from that blow on", () => {
  // decision: D-832 "A weapon that breaks in the blow falls apart at the end of the blow into two pieces of its own picture, which drop, and the hand stays empty until another weapon comes into it."
  const scene = fight(armed(STRIKE_OR_KICK, { left: 1, spare: 1 }));
  assert.deepEqual(told(scene), [1, 0, 1]);
});

test("a thrown weapon leaves the hand empty until another weapon comes into it", () => {
  // decision: D-832 "At „Rzuć” the character holds the very weapon it throws until the hand lets it go; the weapon then flies whole to the creature, and the hand stays empty until another weapon comes into it."
  const program = programFromRules(
    { condition: ALWAYS, action: { kind: "throwWeapon", item: "spear" } },
    { condition: ALWAYS, action: { kind: "kick" } },
  );
  const piece = { kind: "spear", numbers: { damage: 12, blows: 20 }, wear: 0 };
  const scene = fight(armed(program, { item: "spear", piece }));
  assert.deepEqual(told(scene), [1, 0]);
});
