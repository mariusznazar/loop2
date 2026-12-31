// „Wielka odnowa” (D-451, D-772, D-773): the spell that the branch of the same name opens mends the
// weapon of the main hand and the shield of the second hand. Every number below is written out by
// hand: it lasts 40 game minutes and costs 30 nature energy, the branch costs 3 points in tier 4 of
// „Rzucanie czaru Odnowa”, and a piece that has borne more than half of its blows ends with half of
// them borne, rounded down.
import assert from "node:assert/strict";
import { test } from "node:test";
import { ACTIONS } from "../../dist/browser/sim/data/actions.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { BRANCHES, SKILLS } from "../../dist/browser/sim/data/skills.js";
import {
  advanceMinutes,
  createCharacter,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { actionRefusal } from "../../dist/browser/sim/program.js";
import { checkProgram } from "../../dist/browser/sim/program-check.js";
import { newMapRun, stepMinute } from "../../dist/browser/sim/run.js";
import { suppressedAction } from "../../dist/browser/sim/understanding.js";
import { suppressedOn } from "../../dist/browser/sim/surroundings.js";
import { programFromRules, ruleActivity } from "./program-fixture.mjs";
import { newKnowingGame } from "./understanding-fixture.mjs";

const forest = MAPS.forest;
const RENEWAL = { kind: "greatRenewal" };
const ALWAYS = { kind: "always" };
const IDLE = programFromRules();

/** 80 practice give „Rzucanie czaru Odnowa” 4 points, 3 of them for the branch. */
const BOUGHT = { renewSpell: { practice: 80, ranks: { greatRenewing: 1 } } };

const weapon = (kind, blows, wear) => ({
  kind,
  numbers: { damage: 10, blows },
  wear,
});
const shield = (blows, wear) => ({
  kind: "hideShield",
  numbers: { reduction: 2, blows },
  wear,
});

const EMPTY_GEAR = {
  mainHand: null,
  secondHand: null,
  head: null,
  torso: null,
  legs: null,
  pocket1: null,
  pocket2: null,
  pocket3: null,
  back: null,
};

/**
 * A run of Las whose character holds the piece `main` in its main hand, or the stick where it is
 * "stick", and the piece `second` in its second hand, with 50 nature energy.
 */
function at({
  main = null,
  second = null,
  skills = BOUGHT,
  energy = 50,
  torso = null,
  packed = [],
} = {}) {
  const stick = main === "stick";
  const { run } = newMapRun(
    forest,
    1,
    IDLE,
    { mapId: "forest", characterId: 1 },
    {
      skills,
      gear: {
        ...EMPTY_GEAR,
        mainHand: stick ? "stick" : (main?.kind ?? null),
        secondHand: second?.kind ?? null,
        torso: torso?.kind ?? null,
      },
      backpackPieces: packed,
      gearPieces: {
        ...Object.fromEntries(Object.keys(EMPTY_GEAR).map((id) => [id, null])),
        mainHand: stick ? null : main,
        secondHand: second,
        torso,
      },
    },
  );
  return { ...run, natureEnergy: energy };
}

/** The map run of `run` after the minute in which its „Wielka odnowa” ends. */
const finish = (run) =>
  stepMinute(
    {
      ...run,
      current: {
        activity: ruleActivity(RENEWAL),
        startMinute: run.minute - 39,
        endMinute: run.minute + 1,
        stepTo: null,
      },
    },
    forest,
    IDLE,
  ).run;

const hands = (run) => [
  run.character.gearPieces.mainHand?.wear,
  run.character.gearPieces.secondHand?.wear,
];

test("one action ends a shield of 17 of 20 blows at 10 and a spear of 12 of 15 at 7, takes 30 nature energy and practises once", () => {
  // decision: D-773 "Each of the two that has borne more than half of the blows its own piece withstands ends with half of them borne, rounded down"
  // decision: D-773 "One finished „Wielka odnowa” gives one practice of „Rzucanie czaru Odnowa”, also where it mended both pieces."
  const run = finish(
    at({ main: weapon("spear", 15, 12), second: shield(20, 17) }),
  );
  assert.deepEqual(hands(run), [7, 10]);
  assert.deepEqual(
    run.character.gearPieces.secondHand,
    shield(20, 10),
    "the numbers of the piece stay",
  );
  assert.equal(run.natureEnergy, 20.5, "50 + 0.5 − 30");
  assert.deepEqual(run.practice, { renewSpell: 1 });
});

test("the mended weapon keeps its enchantment as it was", () => {
  // decision: D-791 "„Odnów”, „Wielka odnowa”, „Napraw” and „Załataj” leave the enchantment as it was."
  // Catches a piece made anew without its power, or a power whose number the mending changes.
  for (const enchantment of [
    { kind: "flame", value: 4 },
    { kind: "frost", value: 1 },
  ]) {
    const run = finish(
      at({ main: { ...weapon("spear", 15, 12), enchantment } }),
    );
    assert.deepEqual(run.character.gearPieces.mainHand, {
      ...weapon("spear", 15, 7),
      enchantment,
    });
  }
});

test("every weapon kept in pieces is mended", () => {
  for (const kind of ["club", "stoneKnife", "fangKnife", "spear"]) {
    const run = finish(at({ main: weapon(kind, 20, 19) }));
    assert.equal(run.character.gearPieces.mainHand.wear, 10, kind);
    assert.equal(run.natureEnergy, 20.5, kind);
  }
});

test("a piece alone is enough, and the piece that has borne half or less stays as it is", () => {
  // decision: D-773 "Each of the two that has borne more than half of the blows its own piece withstands ends with half of them borne, rounded down, a piece that has borne half or less stays as it is, and one of the two worn by more than half is enough for the spell to be carried out."
  const after = (main, second) => hands(finish(at({ main, second })));
  assert.deepEqual(after(weapon("spear", 15, 7), shield(20, 11)), [7, 10]);
  assert.deepEqual(after(weapon("spear", 15, 8), shield(20, 10)), [7, 10]);
  assert.deepEqual(after(weapon("spear", 15, 12), shield(20, 2)), [7, 2]);
  assert.deepEqual(after(null, shield(20, 19)), [undefined, 10]);
});

test("it mends no clothing and no piece of the backpack", () => {
  // decision: D-451 "„Wielka odnowa” mends the weapon of the main hand and the shield of the second hand, and no piece of the backpack or the chest (D-773)."
  const tunic = {
    kind: "fiberTunic",
    numbers: { insulation: 20, minutes: 200 },
    wear: 190,
  };
  const packed = [shield(20, 17), weapon("club", 20, 19)];
  const run = finish(at({ second: shield(20, 17), torso: tunic, packed }));
  assert.equal(run.character.gearPieces.secondHand.wear, 10);
  // The minute of the landing wears the tunic by one, as any minute of a map run does.
  assert.deepEqual(run.character.gearPieces.torso, { ...tunic, wear: 191 });
  assert.deepEqual(run.character.backpackPieces, packed);
});

test("it is refused with nothing to mend, then with nothing worn beyond half, then with too little energy, then with no branch", () => {
  const refusal = (fields) => actionRefusal(at(fields), RENEWAL);
  assert.equal(refusal({ energy: 0, skills: {} }), "nic do naprawy");
  assert.equal(refusal({ main: "stick" }), "nic do naprawy");
  assert.equal(
    refusal({
      main: weapon("spear", 15, 7),
      second: shield(20, 10),
      energy: 0,
      skills: {},
    }),
    "zużycie poniżej połowy",
  );
  assert.equal(refusal({ second: shield(20, 0) }), "zużycie poniżej połowy");
  assert.equal(
    refusal({ second: shield(20, 11), energy: 29, skills: {} }),
    "brak energii natury: 29 z 30",
  );
  assert.equal(
    refusal({ second: shield(20, 11), skills: {} }),
    "gałąź niewykupiona",
  );
  assert.equal(refusal({ second: shield(20, 11), energy: 30 }), null);
});

test("landing with nothing to mend or short of its price changes nothing and gives no practice", () => {
  for (const fields of [
    { second: shield(20, 10) },
    { main: "stick" },
    { second: shield(20, 17), energy: 20 },
  ]) {
    const before = at(fields);
    const run = finish(before);
    assert.deepEqual(run.character.gearPieces, before.character.gearPieces);
    assert.equal(run.natureEnergy, before.natureEnergy + 0.5);
    assert.deepEqual(run.practice, {});
  }
});

test("it lasts 40 game minutes, whatever the branches of „Odnów”", () => {
  // decision: D-773 "„Głębsza odnowa” and „Szybka odnowa” do not change it."
  const program = programFromRules({ condition: ALWAYS, action: RENEWAL });
  const skills = {
    renewSpell: {
      practice: 325,
      ranks: { greatRenewing: 1, quickRenew: 2, deeperRenew: 3 },
    },
  };
  const run = at({ second: shield(20, 17), skills });
  const started = stepMinute(
    {
      ...run,
      current: {
        activity: { kind: "wait" },
        startMinute: 0,
        endMinute: 1,
        stepTo: null,
      },
    },
    forest,
    program,
  ).run.current;
  assert.deepEqual(started.activity.action, RENEWAL);
  assert.equal(started.endMinute - started.startMinute, 40);
  assert.deepEqual(hands(finish(run)), [undefined, 10]);
});

test("an attack that interrupts it leaves the wear and the nature energy", () => {
  // decision: D-773 "The whole effect comes in the last game minute, and the nature energy leaves with it, so an attack that interrupts the action loses the work done and takes no energy"
  // Attack generator state 35 draws below the 0.028 chance of Las — głębiej, whose start cooldown
  // lets the first attack fall in minute 181.
  const game = setProgram(
    createCharacter({ ...newKnowingGame(), solvedMaps: ["forest"] }, "Ala")
      .state,
    programFromRules({ condition: ALWAYS, action: { kind: "kick" } }),
  ).state;
  const sent = send(game, { mapId: "forestDeep", characterId: 1 }, 1000).state;
  const second = shield(20, 17);
  const state = {
    ...sent,
    run: {
      ...sent.run,
      character: {
        ...sent.run.character,
        gear: { ...sent.run.character.gear, secondHand: "hideShield" },
        gearPieces: { ...sent.run.character.gearPieces, secondHand: second },
      },
      natureEnergy: 50,
      minute: 180,
      attackRandom: 35,
      current: {
        activity: ruleActivity(RENEWAL),
        startMinute: 145,
        endMinute: 185,
        stepTo: null,
      },
    },
  };
  const { state: next, events } = advanceMinutes(state, 1);
  assert.ok(events.some((event) => event.kind === "attacked"));
  assert.equal(next.run.current, null);
  assert.deepEqual(next.run.character.gearPieces.secondHand, second);
  assert.ok(next.run.natureEnergy >= 50, "nothing paid");
});

test("the program takes „Wielka odnowa”, which names nothing", () => {
  const program = programFromRules({ condition: ALWAYS, action: RENEWAL });
  assert.deepEqual(checkProgram(program, null), program);
  const named = programFromRules({
    condition: ALWAYS,
    action: { ...RENEWAL, item: "club" },
  });
  assert.deepEqual(checkProgram(named, null), program);
});

test("the branch „Wielka odnowa” is tier 4 of „Rzucanie czaru Odnowa” for 3 points, opens it and is closed with its tree on Martwa strefa", () => {
  // decision: D-496 "Each of the six branches of D-772 stands in the tier of level 4 of its skill"
  // decision: D-772 "Each branch below is no number, has one rank at the price of 3 points and gives what follows its name"
  const branch = BRANCHES.greatRenewing;
  assert.equal(branch.skill, "renewSpell");
  assert.equal(branch.tier, 4);
  assert.deepEqual(branch.costs, [3]);
  assert.deepEqual(branch.effect, { kind: "action", action: "greatRenewal" });
  assert.deepEqual(SKILLS.renewSpell.thresholds.slice(-2), [220, 325]);
  assert.deepEqual(ACTIONS.greatRenewal.revealedBy, {
    kind: "treeDiscovered",
    skill: "renewSpell",
  });
  assert.equal(
    suppressedAction("greatRenewal", suppressedOn("deadZone")),
    true,
  );
  assert.equal(suppressedAction("greatRenewal", suppressedOn("forest")), false);
});
