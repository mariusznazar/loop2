// The clothes of the character in a fight follow the turn the scene shows (D-540, D-831): the turns are
// those the game itself resolves. The wolf of forestDeep attacks in minute 181 and the fight ends in
// minute 186, so at the pace 1 the attack read at 1000 runs the wolf in until 1300 and the turns divide
// the time to 6000. With „Załóż” a fight has 9 turns of 522.2 ms: in the first one the bite takes to
// 1460.7 and the putting on to 1822.2. With the shield a fight has 8 turns of 587.5 ms, and the third
// one, from 2475, breaks it: the bite takes the first 293.75 ms of it, a share of its own 400 ms.
import assert from "node:assert/strict";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import {
  advanceMinutes,
  createCharacter,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { encounterTurns } from "../../dist/browser/sim/run-readouts.js";
import { programFromRules } from "../sim/program-fixture.mjs";
import { newKnowingGame } from "../sim/understanding-fixture.mjs";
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
  const game = setProgram(
    createCharacter(
      { ...newKnowingGame(), solvedMaps: Object.keys(MAPS) },
      "Ala",
    ).state,
    program,
  ).state;
  const mapId = "forestDeep";
  const sent = send(game, { mapId, characterId: 1 }, 1000).state;
  const before = MAPS[mapId].attackers[0].cooldownMinutes;
  const { character } = sent.run;
  const cap = {
    kind: "fiberCap",
    numbers: { insulation: 8, minutes: 480 },
    wear: 0,
  };
  const { state } = advanceMinutes(
    {
      ...sent,
      run: {
        ...sent.run,
        character: {
          ...character,
          gear: { ...character.gear, secondHand: worn && worn.kind },
          gearPieces: { ...character.gearPieces, secondHand: worn },
          backpack: { ...character.backpack, fiberCap: 1 },
          backpackPieces: [cap],
        },
        minute: before,
        longestStreak: before,
        minutesByAction: { ...sent.run.minutesByAction, wait: before },
        // This real generator state draws below every chance of attack.
        attackRandom: 35,
        current: {
          activity: { kind: "rule", ruleId: 1, action: { kind: "explore" } },
          startMinute: before - 5,
          endMinute: before + 30,
          stepTo: null,
        },
      },
    },
    1,
  );
  assert.equal(state.run.activeCombat?.attackMinute, 181, "precondition");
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
