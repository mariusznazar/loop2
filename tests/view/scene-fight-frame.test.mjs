// What stands in the scene of both sides of a fight at an instant (D-831). Every turn here is written
// out by hand, a step of it is 400 ms long where the case does not say otherwise, and one turn at 1× runs
// in until 300 and ends at 1300, so its two steps begin at 500 and 900.
import assert from "node:assert/strict";
import { test } from "node:test";
import { ARCHETYPE_FIGURES } from "../../dist/browser/sim/data/figures.js";
import { MOVEMENTS } from "../../dist/browser/sim/data/movements.js";
import { fightFrame } from "../../dist/browser/view/scene-fight-frame.js";
import { planFight } from "../../dist/browser/view/scene-fight-plan.js";
import { fightTurns } from "../../dist/browser/view/scene-fight-steps.js";
import { GAME_MOVEMENTS } from "../../dist/browser/view/scene-movement.js";
import { turnLooks } from "../../dist/browser/view/scene-turn-looks.js";

const creature = (action, tookHealth, answer, signs = []) => ({
  side: "creature",
  action,
  tookHealth,
  answer,
  signs,
});
const character = (action, answer, more = {}) => ({
  side: "character",
  action,
  thing: null,
  tookHealth: answer === "hurt",
  broke: false,
  answer,
  signs: [],
  ...more,
});
const BITE = creature("strike", true, "hitTaken");
const KICK = character("kick", "hurt");
const STRIKE = character("strike", "hurt", { thing: "stick" });
const BREAKS = character("strike", "hurt", { thing: "stick", broke: true });

const turnOf = (...steps) => ({
  look: { startsWith: [], steps, outcome: null },
  stepsMs: steps.map(() => 400),
});
/** The turn, which begins with the signs `signs`. */
const after = (signs, { look, stepsMs }) => ({
  look: { ...look, startsWith: signs },
  stepsMs,
});

const planOf = (turns, { leftMs = 5000, flashed } = {}) =>
  planFight({ turns, leftMs, minutes: 5, pace: 1 }, 0, "attack", flashed);

const MAGE = ARCHETYPE_FIGURES.elementalMage;
const SIDES = { creature: "wolf", figure: MAGE, faces: "right" };

const frameAt = (plan, at, sides = SIDES) => fightFrame(plan, at, false, sides);
const stillAt = (plan, at, sides = SIDES) => fightFrame(plan, at, true, sides);

/** The creature as its file, the frame of it and how far it stands off its place. */
const beast = ({ creature: { picture, frame, shift } }) => [
  picture.href.replace("/sprites/", ""),
  frame,
  shift.forward,
  shift.up,
];

/** The character as the movement it plays, what it holds and the time it has gone. */
const mage = ({ character: { movement, held, ms } }) => [
  Object.keys(MOVEMENTS).find((id) => MOVEMENTS[id] === movement),
  held,
  ms,
];

test("a fight runs in, stands and then both sides threaten", () => {
  const plan = planOf([turnOf(BITE, KICK)]);
  const running = frameAt(plan, 100);
  assert.deepEqual(beast(running), ["wolf-run.png", 0, 0, 0]);
  assert.equal(running.runIn, 1 / 3);
  assert.deepEqual(mage(running).slice(0, 2), ["stand", {}]);
  const standing = frameAt(plan, 300);
  assert.deepEqual(beast(standing), ["wolf-idle.png", 0, 0, 0]);
  assert.equal(standing.runIn, null);
  assert.deepEqual(mage(standing).slice(0, 2), ["stand", {}]);
  // Steps of 300 ms leave the threat 400 ms, from 300 to 700.
  const brief = { ...turnOf(BITE, KICK), stepsMs: [300, 300] };
  const threat = frameAt(planOf([brief]), 500);
  assert.deepEqual(beast(threat), ["wolf-poses.png", 1, 1, 0]);
  assert.deepEqual(mage(threat), ["standReady", {}, 200]);
});

test("each step shows the acting side and the answer on one clock", () => {
  const cases = [
    [BITE, ["wolf-bite.png", 2, 4, 0], "takeHit", 50],
    [
      creature("strike", false, "hitHeldOff"),
      ["wolf-poses.png", 2, 2, 0],
      "holdOffHit",
      50,
    ],
    [KICK, ["wolf-poses.png", 6, -4, 0], "kick"],
    [
      character("gust", "balanceLost"),
      ["wolf-poses.png", 10, -4, 0],
      "castGust",
    ],
    [character("dodge", "stands"), ["wolf-idle.png", 0, 0, 0], "dodge"],
  ];
  // The character takes a bite from where it lands, 100 ms in, so it is 50 ms into its hit.
  for (const [step, beastThen, movement, gone = 150] of cases) {
    const frame = frameAt(planOf([turnOf(step)]), 900 + 150);
    assert.deepEqual(
      [beast(frame), mage(frame)[0], mage(frame)[2]],
      [beastThen, movement, gone],
      `${step.side} ${step.action} ${step.answer}`,
    );
  }
});

test("the wolf stands until a blow, a kick and a throw hit it and flinches from then on, in a turn as long as before", () => {
  // decision: D-831 "The answer of a creature to a blow, a kick and a throw begins when they hit, and the length of the turn stays the same for it."
  // The weapon of a blow is down on the wolf after 150 ms, the leg of a kick stretched after 100 and a
  // thrown club at the wolf after 350; the flinch is 400 ms long and ends with the turn at 1300. The blow
  // stands alone in its turn, which has the time for all of the flinch.
  for (const [action, thing, hitAfter] of [
    ["strike", "stick", 150],
    ["kick", null, 100],
    ["throwWeapon", "club", 350],
  ]) {
    const looks = [turnOf(character(action, "hurt", { thing })).look];
    const plan = planOf(fightTurns(looks, "wolf"));
    const [blow] = plan.turns[0].steps;
    assert.deepEqual([blow.begins, blow.ends], [900 - hitAfter, 1300], action);
    assert.deepEqual(
      [900 - hitAfter, 899, 900, 1000, 1299].map((at) =>
        beast(frameAt(plan, at)),
      ),
      [
        ["wolf-idle.png", 0, 0, 0],
        ["wolf-idle.png", 0, 0, 0],
        ["wolf-poses.png", 6, -3, 0],
        ["wolf-poses.png", 6, -4, 0],
        ["wolf-idle.png", 0, 0, 0],
      ],
      action,
    );
    assert.deepEqual(beast(stillAt(plan, 1200)), ["wolf-poses.png", 6, -3, 0]);
  }
});

test("a flinch with less time than its length plays all its images in what it has, and the fall comes after it", () => {
  // decision: D-831 "The time the answer needs comes first from the announcement at the start of the turn; where that is not enough the answer is shorter, and where that is not enough either, it begins together with that movement."
  const looks = [turnOf(KICK, { side: "fall", signs: [] }).look];
  // A fall of 550 ms leaves the kick 450 of its 500 in the turn of 1000, so the flinch has 350.
  const [turn] = fightTurns(looks, "wolf");
  const plan = planOf([{ ...turn, stepsMs: [400, 550] }]);
  const { begins, ends } = plan.turns[0].steps[0];
  assert.deepEqual([begins, ends], [300, 750]);
  assert.deepEqual(
    [301, 399, 401, 489, 577, 664, 749, 751].map((at) =>
      beast(frameAt(plan, at)).slice(0, 3),
    ),
    [
      ["wolf-idle.png", 0, 0],
      ["wolf-idle.png", 0, 0],
      ["wolf-poses.png", 6, -3],
      ["wolf-poses.png", 6, -4],
      ["wolf-poses.png", 6, -2],
      ["wolf-idle.png", 0, 0],
      ["wolf-idle.png", 0, 0],
      ["wolf-death.png", 0, 0],
    ],
  );
});

test("a spell and a gust are answered from their start, as their pictures show when they reach the wolf", () => {
  const looks = [character("spark", "hurt"), character("gust", "balanceLost")];
  const [{ hits }] = fightTurns([turnOf(...looks).look], "wolf");
  assert.deepEqual(hits, [null, null]);
});

// Catches the answer to a dodge held back until the dodge is over, as if the dodge were a blow.
test("„Odskocz” with „Kontra” hurts the wolf from its start, in a step no longer than the two movements", () => {
  // decision: D-831 "In a turn of a fight the scene plays the action of one side together with the other side's answer to it, the turns in the order the fight took them, and no movement goes slower than its own length."
  const [turn] = fightTurns([turnOf(character("dodge", "hurt")).look], "wolf");
  const plan = planOf([turn]);
  const [{ begins, ends }] = plan.turns[0].steps;
  assert.deepEqual([begins, ends], [900, 1300]);
  assert.deepEqual(
    [900, 1000, 1299].map((at) => beast(frameAt(plan, at))),
    [
      ["wolf-poses.png", 6, -3, 0],
      ["wolf-poses.png", 6, -4, 0],
      ["wolf-idle.png", 0, 0, 0],
    ],
  );
});

test("the creature falls in the last step while the character stands", () => {
  const plan = planOf([turnOf(KICK, { side: "fall", signs: [] })]);
  const frame = frameAt(plan, 900 + 150);
  assert.deepEqual(beast(frame), ["wolf-death.png", 2, 0, 0]);
  assert.deepEqual(mage(frame).slice(0, 2), ["stand", {}]);
});

test("the free time of a lost turn shows the creature losing it and the character ready", () => {
  const lost = creature("lost", false, "readiness");
  const acted = planOf([turnOf(lost, character("kick", "losingTurn"))]);
  const waiting = frameAt(acted, 400);
  assert.equal(waiting.creature.picture.href, "/sprites/wolf-poses.png");
  assert.ok([7, 8].includes(waiting.creature.frame));
  assert.equal(mage(waiting)[0], "standReady");
  const idle = planOf([turnOf(creature("lost", false, "stands"))]);
  assert.equal(mage(frameAt(idle, 400))[0], "stand");
});

test("before the spell that takes the turn the creature stands still, and after it loses it", () => {
  const plan = planOf([
    turnOf(character("gale", "stands"), creature("lost", false, "readiness")),
  ]);
  assert.deepEqual(beast(frameAt(plan, 400)), ["wolf-idle.png", 0, 0, 0]);
  assert.equal(
    frameAt(plan, 500).creature.picture.href,
    "/sprites/wolf-poses.png",
  );
});

test("the hand holds the weapon until the end of the blow that breaks it, and two halves of it then drop", () => {
  // decision: D-832 "A weapon that breaks in the blow falls apart at the end of the blow into two pieces of its own picture, which drop, and the hand stays empty until another weapon comes into it."
  const plan = planOf([turnOf(BITE, BREAKS)]);
  const before = frameAt(plan, 600);
  assert.deepEqual([mage(before)[1], before.pieces], [{}, []]);
  const inBlow = frameAt(plan, 900 + 299);
  assert.deepEqual([mage(inBlow)[1], inBlow.pieces], [{ near: "stick" }, []]);

  const broke = frameAt(plan, 900 + 300);
  assert.deepEqual(mage(broke)[1], {});
  assert.deepEqual(
    broke.pieces.map(({ picture, cell, part }) => [picture.file, cell, part]),
    [
      ["held-weapons.png", 1, { left: 0, top: 0, width: 20, height: 10 }],
      ["held-weapons.png", 1, { left: 0, top: 10, width: 20, height: 10 }],
    ],
  );
  const [upper, lower] = broke.pieces;
  assert.deepEqual([upper.x, upper.y], [lower.x, lower.y]);

  const fallen = frameAt(plan, 1299);
  assert.deepEqual(mage(fallen)[1], {});
  const [upperDown, lowerDown] = fallen.pieces;
  assert.ok(upperDown.y > upper.y && lowerDown.y > lower.y);
  assert.ok(upperDown.x < upper.x && lowerDown.x > lower.x);
  // Neither half goes below the bottom row of the figure's frame, which the mage stands on.
  assert.ok(upperDown.y + 9 <= 63 && lowerDown.y + 19 <= 63);
});

test("the halves lie through the rest of the turn and are gone in the next one", () => {
  const plan = planOf([turnOf(BREAKS, BITE), turnOf(BITE, KICK)]);
  // Two turns of 1000 ms from 300: the steps of the first begin at 500 and 900.
  const answered = frameAt(plan, 1000);
  assert.deepEqual([mage(answered)[1], answered.pieces.length], [{}, 2]);
  assert.deepEqual(answered.pieces, frameAt(plan, 899).pieces);
  assert.deepEqual(frameAt(plan, 1400).pieces, []);
  assert.deepEqual(frameAt(plan, 2200).pieces, []);
});

test("a weapon that holds stays in the hand to the end of the turn", () => {
  const frame = frameAt(planOf([turnOf(BITE, STRIKE)]), 1299);
  assert.deepEqual([mage(frame)[1], frame.pieces], [{ near: "stick" }, []]);
});

test("a sign stands from the action that leaves it to the last turn it takes", () => {
  const stunned = { signs: ["stun"] };
  const turns = [
    turnOf(BITE, character("gale", "stands", stunned)),
    after(
      ["stun"],
      turnOf(
        creature("lost", false, "readiness", ["stun"]),
        character("kick", "hurt", stunned),
      ),
    ),
    turnOf(BITE, KICK),
  ];
  // Three turns of 1000 ms from 300, their steps at 500 and 900, 1500 and 1900, 2500 and 2900.
  const plan = planOf(turns, { leftMs: 3300 });
  const signs = (at) => frameAt(plan, at).signs.map(({ kind }) => kind);
  assert.deepEqual([400, 600, 950, 1400, 1600, 2299, 2400, 2600].map(signs), [
    [],
    [],
    ["stun"],
    ["stun"],
    ["stun"],
    ["stun"],
    [],
    [],
  ]);
  const [sign] = frameAt(plan, 1600).signs;
  assert.equal(sign.picture.file, "fight-signs.png");
});

/** One turn at 1× in which the character first does `kind` with a club whose `power` acts, then `answer`. */
const poweredTurn = (power, answer, creatureEffects, kind = "strike") => {
  const looks = turnLooks({
    exchanges: [
      {
        announced: 0,
        defends: false,
        creatureAction: answer,
        characterAction: {
          ruleId: 1,
          action: { kind, item: "club" },
          refill: false,
          damage: 5,
          creatureHealth: 20,
          characterHealth: 50,
          broke: false,
          power,
        },
        ...(creatureEffects && { creatureEffects }),
      },
    ],
    outcome: "creatureDeparted",
  });
  return planOf(fightTurns(looks, "wolf"));
};
const kindsOf = ({ signs }) => signs.map(({ kind }) => kind);

test("a blow at which a power of the weapon acts shows its sign and no picture of a spell and no flash", () => {
  // decision: D-833 "Blows, kicks and bites bring no flash and are read from the movement of both sides, and only the spells of a fight flash."
  const bitten = { kind: "strike", damage: 3, characterHealth: 47 };
  for (const [power, sign] of [
    ["flame", "burn"],
    ["ember", "burn"],
    ["frost", "stun"],
  ]) {
    const plan = poweredTurn(power, bitten);
    for (let at = 301; at < 1300; at += 50)
      assert.equal(frameAt(plan, at).spell, null, `${power} ${at}`);
    // The blow lands 150 ms into the character's turn, the first of the two of the round.
    const [turn] = plan.turns;
    const hit = turn.steps[0].begins + 150;
    assert.deepEqual(
      [hit - 1, hit, turn.ends - 1].map((at) => kindsOf(frameAt(plan, at))),
      [[], [sign], [sign]],
      power,
    );
  }
});

test("a thrown weapon leaves the hand, flies ahead whole, and its power leaves its sign as it lands", () => {
  // decision: D-832 "At „Rzuć” the character holds the very weapon it throws until the hand lets it go"
  // decision: D-833 "An effect the power of a weapon leaves (D-791) stands as the same sign as after the spell, from the moment the blow or the throw lands"
  const bitten = { kind: "strike", damage: 3, characterHealth: 47 };
  for (const [power, sign] of [
    ["flame", "burn"],
    ["ember", "burn"],
    ["frost", "stun"],
  ]) {
    const plan = poweredTurn(power, bitten, undefined, "throwWeapon");
    // The hand lets go 250 ms into the throw and the weapon lands 100 ms later.
    const { begins } = plan.turns[0].steps[0];
    const [held, gone, near, landed] = [249, 250, 340, 350].map((ms) =>
      frameAt(plan, begins + ms),
    );
    assert.deepEqual(mage(held)[1], { near: "club" }, power);
    assert.deepEqual(held.pieces, []);
    assert.equal(gone.pieces.length, 1);
    const [{ picture, part }] = gone.pieces;
    assert.equal(picture.file, "held-weapons.png");
    assert.deepEqual(
      [part.width, part.height],
      [picture.width, picture.height],
    );
    assert.ok(near.pieces[0].x > gone.pieces[0].x, "it flies to the creature");
    assert.deepEqual(landed.pieces, []);
    const signs = [held, near, landed].map(kindsOf);
    assert.deepEqual(signs, [[], [], [sign]], power);
  }
});

test("a thrown weapon flies to the left where the character faces left, and shows no flight under reduced motion", () => {
  const throwing = character("throwWeapon", "hurt", { thing: "club" });
  const looks = [turnOf(throwing).look];
  const plan = planOf(fightTurns(looks, "wolf"));
  const left = { ...SIDES, faces: "left" };
  const from = plan.turns[0].steps[0].begins + 250;
  const [gone, near] = [from, from + 90].map((at) => frameAt(plan, at, left));
  assert.ok(near.pieces[0].x < gone.pieces[0].x);
  assert.deepEqual(stillAt(plan, from).pieces, []);
});

test("no sign stands on the last image of a fight", () => {
  const plan = planOf([
    turnOf(character("ember", "hurt", { signs: ["burn"] }), {
      side: "fall",
      signs: ["burn"],
    }),
  ]);
  assert.equal(frameAt(plan, 1299).signs.length, 1);
  assert.deepEqual(frameAt(plan, 1300).signs, []);
});

const SPARK = turnOf(BITE, character("spark", "hurt"));
const spark = { ...SPARK, flashesAtMs: [null, 300] };
const cells = ({ spell }) => [
  spell.steady?.cell ?? null,
  spell.flash?.cell ?? null,
];

test("a spell shows its picture that does not flash, and its flash over it where the plan kept it", () => {
  const plan = planOf([spark]);
  assert.deepEqual(cells(frameAt(plan, 900 + 150)), [1, null]);
  assert.deepEqual(cells(frameAt(plan, 900 + 320)), [3, 4]);
  assert.equal(frameAt(plan, 600).spell, null);
  const late = planOf([spark], { flashed: [300, 400, 500] });
  assert.deepEqual(cells(frameAt(late, 900 + 320)), [3, null]);
});

test("„Ucisk” presses with the thing of its picture, and with an empty hand where it has none", () => {
  const plan = planOf([
    turnOf(BITE, character("pressure", "stands", { thing: "bandage" })),
  ]);
  assert.deepEqual(mage(frameAt(plan, 950)).slice(0, 2), [
    "pressWound",
    { near: "bandage" },
  ]);
  const bare = { ...SIDES, data: { ...GAME_MOVEMENTS, things: {} } };
  assert.deepEqual(mage(frameAt(plan, 950, bare)).slice(0, 2), [
    "pressWound",
    {},
  ]);
});

test("a character that lacks a drawing of a movement stands as with none, and its weapon breaks unseen", () => {
  const armless = { ...MAGE, parts: { ...MAGE.parts, nearArm: {} } };
  const plan = planOf([turnOf(BITE, BREAKS)]);
  const frame = frameAt(plan, 1299, { ...SIDES, figure: armless });
  assert.deepEqual(
    [...mage(frame).slice(0, 2), frame.pieces],
    ["stand", {}, []],
  );
});

test("under reduced motion each step shows one still picture of both sides and no threat stands", () => {
  // decision: D-831 "Under the system's setting for reduced motion (D-317) a turn shows one still picture for each of its actions, in their order, with no threat before them and no flash"
  const plan = planOf([spark]);
  const first = stillAt(plan, 400);
  assert.deepEqual(beast(first), ["wolf-bite.png", 2, 4, 0]);
  assert.deepEqual(mage(first), ["takeHit", {}, null]);
  const second = stillAt(plan, 1100);
  assert.deepEqual(beast(second), ["wolf-poses.png", 6, -3, 0]);
  assert.deepEqual(mage(second), ["castSpark", {}, null]);
  assert.deepEqual(cells(second), [1, null]);
});

test("under reduced motion a weapon that breaks shows its halves down and the hand empty", () => {
  const frame = stillAt(planOf([turnOf(BITE, BREAKS)]), 1100);
  assert.deepEqual([mage(frame)[1], frame.pieces.length], [{}, 2]);
});

test("the same plan and instant give the same answer", () => {
  const plan = planOf([turnOf(BITE, BREAKS)]);
  assert.deepEqual(frameAt(plan, 1250), frameAt(plan, 1250));
});

test("a sign the turn before ended does not stand before the cast that leaves it anew", () => {
  const ember = character("ember", "hurt", { signs: ["burn"] });
  const turn = turnOf(ember, creature("strike", true, "hitTaken", ["burn"]));
  const plan = planOf([turn, turn]);
  // The second turn begins at 1300 with nothing left of the first, its steps at 1500.
  assert.deepEqual(frameAt(plan, 1400).signs, []);
});

test("a step lasts as long as the longer of its two movements, and a spell flashes at its own time in it", () => {
  const looks = [
    {
      startsWith: [],
      steps: [
        BITE,
        character("equip", "stands"),
        character("spark", "hurt"),
        { side: "fall", signs: [] },
      ],
      outcome: "creatureDefeated",
    },
    {
      startsWith: [],
      steps: [creature("lost", false, "readiness")],
      outcome: null,
    },
  ];
  // The hurt of a bite lasts 400 ms from the 100 ms it lands at, putting on lasts 900 ms and the fall 350 ms; a character standing ready, over and over, adds nothing.
  assert.deepEqual(
    fightTurns(looks, "wolf").map(({ stepsMs, flashesAtMs }) => [
      stepsMs,
      flashesAtMs,
    ]),
    [
      [
        [500, 900, 400, 350],
        [null, null, 300, null],
      ],
      [[400], [null]],
    ],
  );
});

/** The turn whose look wears `begins` first and, after each step, the next of `left`. */
const dressed = (begins, left, turn) => ({
  ...turn,
  look: {
    ...turn.look,
    worn: begins,
    steps: turn.look.steps.map((step, index) => ({
      ...step,
      worn: left[index],
    })),
  },
});
const BARE = {};
const CAPPED = { head: "fiberCap" };

test("the character wears what the turn begins with before its steps and what they leave after them", () => {
  // The turn of 1000 ms from 300: the two steps of 400 ms begin at 500.
  const plan = planOf([dressed(BARE, [BARE, CAPPED], turnOf(BITE, KICK))]);
  assert.deepEqual(
    [200, 400, 500, 1299, 1300].map((at) => frameAt(plan, at).worn),
    [null, BARE, BARE, BARE, CAPPED],
  );
});

test("a figure that lacks the movement of a step changes its clothes at the end of the step", () => {
  const data = {
    ...GAME_MOVEMENTS,
    plays: { ...GAME_MOVEMENTS.plays, hitTaken: undefined },
  };
  const sides = { ...SIDES, data };
  // The bite lands 100 ms into the step and the blow of the hurt ends 300 ms later; a step of 600 ms
  // goes on after it, to 900.
  const both = planOf([
    {
      ...dressed(CAPPED, [BARE, BARE], turnOf(BITE, KICK)),
      stepsMs: [600, 400],
    },
  ]);
  assert.deepEqual(
    [899, 901].map((at) => frameAt(both, at, sides).worn),
    [CAPPED, BARE],
  );
  assert.deepEqual(
    [699, 701].map((at) => frameAt(both, at).worn),
    [CAPPED, BARE],
  );
});

/** The cells of the signs of the announced blow and of the defence over the creature. */
const announcedCells = ({ announcement = [] }) =>
  announcement.map(({ cell }) => cell);
const announcing = (move, defends, turn) => ({
  ...turn,
  look: { ...turn.look, announced: { move, defends } },
});
const BEAR_SIDES = { ...SIDES, creature: "bear" };

// Catches a creature that idles before the fight, and one with no signs or those of another creature.
test("before the first round the creature stands in the pose of its first blow with its signs", () => {
  const plan = planOf([]);
  assert.deepEqual(announcedCells(frameAt(plan, 100)), []);
  for (const [sides, sheet, cells] of [
    [SIDES, "wolf-poses.png", [12, 15]],
    [BEAR_SIDES, "bear-poses.png", [12, 16]],
  ])
    for (const at of [300, 500]) {
      const frame = frameAt(plan, at, sides);
      assert.deepEqual(beast(frame).slice(0, 2), [sheet, 0], `${at}`);
      assert.deepEqual(announcedCells(frame), cells, `${at}`);
    }
});

test("the pose of the announced blow and its signs stand from the start of the round, the defence only while it can come", () => {
  // decision: D-1243 "Where the creature has the stamina to defend, the sign of its defence stands beside the sign of the blow"
  for (const [defends, cells] of [
    [true, [13, 15]],
    [false, [13]],
  ]) {
    const plan = planOf([announcing(1, defends, turnOf(KICK))]);
    for (const at of [300, 600]) {
      const frame = frameAt(plan, at);
      assert.deepEqual(beast(frame), ["wolf-poses.png", 4, 0, 0], `${at}`);
      assert.deepEqual(announcedCells(frame), cells, `${at}`);
    }
  }
});

// Catches a scene that throws on the record of a loaded save, whose blow no data hold (D-213).
test("a blow the creature's sequence does not hold brings neither a pose nor signs", () => {
  const quiet = turnOf(KICK);
  quiet.look.announced = null;
  const unknown = planOf([announcing(9, true, turnOf(KICK))]);
  for (const at of [0, 300, 600])
    for (const see of [frameAt, stillAt]) {
      const frame = see(unknown, at);
      assert.deepEqual(beast(frame), beast(see(planOf([quiet]), at)), `${at}`);
      assert.deepEqual(announcedCells(frame), [], `${at}`);
    }
});

// Catches a blow sign kept over a creature that has bitten, and a character hurt before the bite lands.
test("the bite lands 100 ms into its step: the sign of the blow goes and the character takes the hit from then", () => {
  const looks = [announcing(0, false, turnOf(BITE)).look];
  const plan = planOf(fightTurns(looks, "wolf"));
  const [{ begins, ends }] = plan.turns[0].steps;
  assert.equal(ends - begins, 500);
  const seen = (at) => {
    const frame = frameAt(plan, at);
    return [mage(frame)[0], mage(frame)[2], announcedCells(frame)];
  };
  assert.deepEqual(seen(begins + 99), ["standReady", 99, [12]]);
  assert.deepEqual(seen(begins + 100), ["takeHit", 0, []]);
  assert.deepEqual(announcedCells(stillAt(plan, begins)), []);
});

// Catches a dodge shown as the strike begins, and a sign of the dodge kept after the stamina is spent.
test("a wolf that dodged leaves the announced pose as the blow lands, and the sign of its dodge goes with it", () => {
  const dodged = character("strike", "dodge", { thing: "stick" });
  const looks = [
    announcing(1, true, turnOf(dodged)).look,
    announcing(1, false, turnOf(creature("lost", false, "stands"))).look,
  ];
  const plan = planOf(fightTurns(looks, "wolf"), { leftMs: 10300 });
  // The weapon is down 150 ms after the strike begins.
  const [{ begins }] = plan.turns[0].steps;
  const hit = begins + plan.turns[0].steps[0].answersFromMs;
  assert.equal(hit - begins, 150);
  const before = frameAt(plan, hit - 1);
  assert.deepEqual(beast(before), ["wolf-poses.png", 4, 0, 0]);
  assert.deepEqual(announcedCells(before), [13, 15]);
  const after = frameAt(plan, hit);
  assert.deepEqual(beast(after), ["wolf-poses.png", 3, -4, 0]);
  assert.deepEqual(announcedCells(after), [13]);
});

// Catches a counterattack that is not shown, or that hurts the character before its bite lands.
test("a counterattack of the bear follows the blow that hit it, and hurts the character when its bite lands", () => {
  const struck = character("strike", "hurt", {
    thing: "stick",
    counter: "hitTaken",
  });
  const looks = [announcing(0, true, turnOf(struck)).look];
  const plan = planOf(fightTurns(looks, "bear"));
  const [{ begins, answersFromMs }] = plan.turns[0].steps;
  assert.equal(answersFromMs, 150);
  const seen = (ms) => {
    const frame = frameAt(plan, begins + ms, BEAR_SIDES);
    return [beast(frame).slice(0, 2), mage(frame)[0], mage(frame)[2]];
  };
  assert.deepEqual(seen(149), [["bear-poses.png", 0], "strike", 149]);
  assert.deepEqual(seen(250), [["bear-bite.png", 2], "takeHit", 0]);
});

// Catches a character hit before the bite lands, and a dodge dropped before it.
test("at a dodge the character jumps as the bite comes, and a failed one is hit in the jump", () => {
  const biting = { ...BITE, dodge: "failed" };
  const passing = {
    ...creature("strike", false, "readiness"),
    dodge: "avoided",
  };
  for (const [step, at99, at100] of [
    [biting, "dodge", "takeHit"],
    [passing, "dodge", "dodge"],
  ]) {
    const plan = planOf(fightTurns([turnOf(step).look], "wolf"));
    const [{ begins }] = plan.turns[0].steps;
    const [early, late] = [99, 100].map((ms) => frameAt(plan, begins + ms));
    assert.deepEqual([mage(early)[0], mage(late)[0]], [at99, at100]);
    // The bite goes past: the wolf is not thrown back as from a blow held off.
    assert.equal(late.creature.picture.href, "/sprites/wolf-bite.png");
  }
});

// Catches „Kontra” that hurts no creature, or a flinch that takes the place of the bite that missed
// before the player has seen it, also under reduced motion.
test("a wolf that the counterblow at a dodge wounds flinches once the image of its bite has passed", () => {
  // decision: D-831 "Under the system's setting for reduced motion (D-317) a turn shows one still picture for each of its actions"
  const step = {
    ...creature("strike", false, "readiness"),
    dodge: "avoided",
    hurt: true,
  };
  const plan = planOf(fightTurns([turnOf(step).look], "wolf"));
  // The turn stays one second long; the bite of 300 ms and the flinch of 400 stand at its end.
  const [turn] = plan.turns;
  const [{ begins, ends }] = turn.steps;
  assert.deepEqual([turn.ends - turn.begins, begins, ends], [1000, 600, 1300]);
  // The strike image of the wolf stands from 100 to 300 ms of the step.
  const strike = ["wolf-bite.png", 2, 4, 0];
  assert.deepEqual(
    [100, 299].map((ms) => beast(frameAt(plan, begins + ms))),
    [strike, strike],
  );
  assert.deepEqual(beast(frameAt(plan, begins + 300)), [
    "wolf-poses.png",
    6,
    -3,
    0,
  ]);
  assert.deepEqual(beast(stillAt(plan, begins)), strike);
});

// Catches a step of 0 ms, of a turn with no action, whose end is 0/0 and reaches the change of the pace.
test("a turn with no action ends at a time, not at no number", () => {
  const waits = { side: "waits", answer: "stands", signs: [] };
  const looks = [turnOf(waits).look, turnOf(BITE).look];
  const plan = planOf(fightTurns(looks, "wolf"));
  const [turn] = plan.turns;
  assert.deepEqual(
    turn.steps.map(({ begins, ends }) => [begins, ends]),
    [[turn.ends, turn.ends]],
  );
});
