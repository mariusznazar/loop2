// The clothes of the character in a fight follow the turn the scene shows (D-540, D-831): the turns are
// those the game itself resolves. The fox of forestDeep attacks and the fight has the rounds of the
// program, each the character's turn and then the fox's. At the pace 1 the attack read at 1000 runs the
// fox in until 1300 and every turn lasts 1000, its step at its end: „Załóż” takes 900 ms, a bite lands
// 100 ms into its step of 500 and the character then takes it for 400. With the shield the third blow of
// the fox, in the sixth turn, breaks it: that turn begins at 6300 and its step at 6800.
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
  assert.equal(state.run.activeCombat.creatureId, "fox", "precondition");
  return { ...state, paused: false, discovery: null };
}

/** A scene that reads at 1000 the attack with the turns the game resolves it to. */
function fight(state, { turns = encounterTurns(state), ...options } = {}) {
  const calm = withRun(state, { activeCombat: null, lastCombat: null });
  const { attackMinute: minute, creatureId: creature } = state.run.activeCombat;
  return sceneOf(calm, options)
    .tells(turns)
    .read(1000, state, [{ kind: "attacked", minute, creature }]);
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
  assert.deepEqual(wornAt(scene, [1100, 1300, 1500, 2298]), [[], [], [], []]);
  assert.deepEqual(wornAt(scene, [2302, 3000, 5999]), [CAP, CAP, CAP]);
});

test("the figure stands dressed in the run's gear while the creature runs in", () => {
  const scene = fight(attacked(KICK, shield(2)));
  assert.deepEqual(wornAt(scene, [1100, 1300]), [SHIELD, SHIELD]);
});

test("a shield that breaks is gone from the end of the blow in the character's answer", () => {
  // decision: D-540 "Once its own drawing is chosen (D-271), the figure wears, in the scene and in every picture of a player's character that D-272 places, save the one in a window of the tutorial, what the character has on its gear: a hat, a coat, leggings, a shield, a pack on the back and a weapon in the hand, each seen from the moment it is put on until it is taken off or worn out."
  // The blow of the hurt ends 300 ms into its own 400, that of a blow held off 150 ms into its own.
  for (const [reduction, gone] of [
    [2, 7200],
    [100, 7050],
  ]) {
    const scene = fight(attacked(KICK, shield(reduction)));
    assert.deepEqual(
      wornAt(scene, [1400, 6000, gone - 1.5]),
      [SHIELD, SHIELD, SHIELD],
      `${reduction}`,
    );
    assert.deepEqual(
      wornAt(scene, [gone + 1.5, 7400, 12000]),
      [[], [], []],
      `${reduction}`,
    );
  }
});

test("a turn passed over shows what it begins with, and the next one what it left", () => {
  // At 8× a turn has 125 ms, too little to show; the first one begins after the run-in, at 1037.5.
  const state = { ...attacked(PUT_ON_CAP), pace: 8 };
  const scene = fight(state);
  assert.deepEqual(wornAt(scene, [1020, 1050, 1160]), [[], [], []]);
  assert.deepEqual(wornAt(scene, [1165, 1400, 1624]), [CAP, CAP, CAP]);
});

test("with no turns the figure wears the run's gear", () => {
  for (const kind of ["mapSolvedFirst", "notYet"]) {
    const scene = fight(attacked(KICK, shield(2)), { turns: { kind } });
    assert.deepEqual(wornAt(scene, [1100, 3000]), [SHIELD, SHIELD], kind);
  }
});

test("a change of the program that takes „Załóż” out of the turns takes the thing off again", () => {
  const scene = fight(attacked(PUT_ON_CAP));
  assert.deepEqual(worn(scene, 3000), CAP, "precondition");
  const changed = attacked(KICK);
  scene.tells(encounterTurns(changed)).read(3000, changed);
  assert.deepEqual(wornAt(scene, [3001, 4000, 5999]), [[], [], []]);
});

test("a change of the pace moves the change of clothes with the movement", () => {
  const state = attacked(PUT_ON_CAP);
  const scene = fight(state);
  // At 2× the 900 ms left of the turn under way, and the putting on with them, take 450.
  scene.read(1400, { ...state, pace: 2 });
  assert.deepEqual(wornAt(scene, [1848, 1852]), [[], CAP]);
});

test("under reduced motion the still picture of a step shows what the step leaves", () => {
  // A turn has one still picture of its step, from its beginning.
  const putting = fight(attacked(PUT_ON_CAP), { reducedMotion: true });
  assert.deepEqual(wornAt(putting, [1200, 1400]), [[], CAP]);
  const breaking = fight(attacked(KICK, shield(2)), { reducedMotion: true });
  assert.deepEqual(wornAt(breaking, [6200, 6400]), [SHIELD, []]);
});

test("after a return to the screen the clothes begin with the run's gear, and the outcome brings the state's", () => {
  const state = attacked(PUT_ON_CAP);
  const scene = fight(state);
  assert.deepEqual(worn(scene, 3000), CAP, "precondition");
  scene.cut().read(3100, state);
  assert.deepEqual(wornAt(scene, [3200, 8000]), [[], CAP]);
  // The turns began anew at the return, so the putting on ends 1000 ms after it.
  assert.deepEqual(wornAt(scene, [4098, 4102]), [[], CAP]);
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

/** When the turns of the fight of `state`, read at 1000 at the pace 1, have all ended. */
function turnsEnd(state) {
  const { exchanges } = encounterTurns(state).result;
  const turns = exchanges.flatMap((exchange) =>
    exchange.creatureAction === null ? [1] : [1, 2],
  );
  return 1300 + 1000 * turns.length;
}

/** Whether the weapon is in the hand every 10 ms of the turns, as runs of equal answers. */
function told(scene, end) {
  const runs = [];
  for (let ms = 1310; ms < end; ms += 10)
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
    assert.deepEqual(told(fight(state), turnsEnd(state)), [1], kind);
  }
});

test("the hand is empty from the end of the blow that breaks the last weapon to the end of the fight", () => {
  // decision: D-832 "A weapon that breaks in the blow falls apart at the end of the blow into two pieces of its own picture, which drop, and the hand stays empty until another weapon comes into it."
  const state = armed(STRIKE_OR_KICK, { left: 1 });
  const scene = fight(state);
  assert.equal(inHand(scene, 1310), 1, "precondition: armed before the blow");
  assert.deepEqual(told(scene, turnsEnd(state)), [1, 0]);
});

test("a weapon the next blow takes from the backpack is in the hand from that blow on", () => {
  // decision: D-832 "A weapon that breaks in the blow falls apart at the end of the blow into two pieces of its own picture, which drop, and the hand stays empty until another weapon comes into it."
  const state = armed(STRIKE_OR_KICK, { left: 1, spare: 1 });
  assert.deepEqual(told(fight(state), turnsEnd(state)), [1, 0, 1]);
});

test("a thrown weapon leaves the hand empty until another weapon comes into it", () => {
  // decision: D-832 "At „Rzuć” the character holds the very weapon it throws until the hand lets it go; the weapon then flies whole to the creature, and the hand stays empty until another weapon comes into it."
  const program = programFromRules(
    { condition: ALWAYS, action: { kind: "throwWeapon", item: "spear" } },
    { condition: ALWAYS, action: { kind: "kick" } },
  );
  const piece = { kind: "spear", numbers: { damage: 12, blows: 20 }, wear: 0 };
  const state = armed(program, { item: "spear", piece });
  assert.deepEqual(told(fight(state), turnsEnd(state)), [1, 0]);
});
