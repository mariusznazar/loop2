// What the scene's timeline shows of a fight whose turns a reading brings (D-831): both sides in the
// movements of their steps, the thing in the hand, the signs, the spells and the halves of a broken
// weapon. The wolf attacks at minute 2 and the fight ends at minute 7, so at the pace 1 the attack read
// at 1000 runs the wolf in until 1300 and its three turns divide the time to 6000: they end at 2866.7,
// 4433.3 and 6000, and each step is 400 ms. The mage stands in the clearing, its frame at 144, and the
// wolf's frame of 64 starts at 203 on the line 136.
import assert from "node:assert/strict";
import { test } from "node:test";
import { ARCHETYPE_FIGURES } from "../../dist/browser/sim/data/figures.js";
import { MOVEMENTS } from "../../dist/browser/sim/data/movements.js";
import {
  GAME_MOVEMENTS,
  movementImage,
} from "../../dist/browser/view/scene-movement.js";
import { sceneFigure } from "../../dist/browser/view/scene-thing.js";
import { dressOf } from "../../dist/browser/view/worn-layers.js";
import {
  characterOf,
  doing,
  fileOf,
  sceneOf,
  sent,
  withRun,
} from "./scene-timeline-fixture.mjs";

const EXPLORE = { kind: "explore" };
const KICK = { kind: "kick" };
const KICK_PAW = { kind: "kickPaw" };
const SPARK = { kind: "spark" };
const GALE = { kind: "gale" };
const EMBER = { kind: "ember" };
const FROST = { kind: "frost" };
const GUST = { kind: "gust" };
const STRIKE = { kind: "strike", item: "stick" };

const bite = { kind: "strike", damage: 3, characterHealth: 50 };
const did = (action, more = {}) => ({
  ruleId: 1,
  action,
  refill: false,
  damage: 3,
  creatureHealth: 20,
  characterHealth: 50,
  broke: false,
  ...more,
});
/** The turns of a fight in which the wolf bites in each and the character does each action given. */
const turnsOf = (...actions) => ({
  kind: "turns",
  result: {
    exchanges: actions.map((action) => ({
      creatureAction: bite,
      characterAction: action.action ? action : did(action),
    })),
    characterFirst: false,
    outcome: "creatureDeparted",
  },
});
const THREE_KICKS = turnsOf(KICK, KICK, KICK);
const COMBAT = { creatureId: "wolf", attackMinute: 2, resolveMinute: 7 };

/** The state in the minutes of the fight, its minute and pace the ones given. */
const fighting = (patch = {}, from = sent()) =>
  withRun(from, {
    minute: 2,
    current: null,
    activeCombat: COMBAT,
    lastCombat: { ...COMBAT, result: null },
    ...patch,
  });
const ATTACKED = [{ kind: "attacked", minute: 2, creature: "wolf" }];

/** The state before the attack, the mage waiting in the clearing. */
const before = () => withRun(sent(), { minute: 1, current: null });

/** A scene that reads at 1000 the attack of the wolf or another creature, with the turns given. */
function attacked(
  turns = THREE_KICKS,
  { pace = 1, from, creatureId = "wolf", ...options } = {},
) {
  const combat = { ...COMBAT, creatureId };
  const attack = {
    activeCombat: combat,
    lastCombat: { ...combat, result: null },
  };
  const scene = sceneOf(from ?? before(), {
    turns: { kind: "noEncounter" },
    ...options,
  });
  return scene
    .tells(turns)
    .read(1000, { ...fighting(attack, from), pace }, [
      { ...ATTACKED[0], creature: creatureId },
    ]);
}

const beastOf = (shown, creatureId) =>
  shown.things.find((thing) => fileOf(thing).startsWith(`${creatureId}-`));
const wolfOf = (shown) => beastOf(shown, "wolf");
/** The wolf as its file, the frame of it and the left edge of its frame. */
const wolf = (shown) => {
  const thing = wolfOf(shown);
  return [fileOf(thing), thing.frame, thing.x];
};

const MAGE = ARCHETYPE_FIGURES.elementalMage;
/** The mage at 144, in its starting clothes, in the image that `movement` has `ms` after its start. */
const posed = (movement, ms, held = {}, faces = "right") =>
  sceneFigure(
    MAGE,
    movementImage(MOVEMENTS[movement], ms),
    held,
    GAME_MOVEMENTS.things,
    { x: 144, y: 136, faces },
    dressOf("elementalMage", null),
  );
/** The character of the figure's layers, the halves of a broken weapon left out. */
const whole = (shown) => ({
  ...shown.character,
  layers: shown.character.layers.filter((layer) => !layer.part),
});

const marked = (shown, mark) =>
  shown.things.filter((thing) => thing.mark === mark);
/** A picture in the air as its file, cell, left edge and lower edge, to a hundredth of a pixel. */
const placed = ({ picture, frame, x, y, mirrored }) => [
  picture.href.replace("/sprites/", ""),
  frame,
  Number(x.toFixed(2)),
  Number(y.toFixed(2)),
  mirrored,
];

test("through a fight of three turns each side shows the picture of its step, and no cloud", () => {
  // decision: D-830 "Through the minutes of a fight the scene shows its real turns one after another"
  const scene = attacked();
  // The steps of a turn are its last 800 ms: the bite first, then the kick.
  for (const end of [2866.7, 4433.4, 6000]) {
    const bitten = scene.at(end - 800 + 150);
    assert.deepEqual(wolf(bitten), ["wolf-bite.png", 2, 199], `bite ${end}`);
    const hurt = posed("takeHit", 150);
    assert.deepEqual(bitten.character, hurt, `hurt ${end}`);
    const kicked = scene.at(end - 400 + 150);
    assert.deepEqual(wolf(kicked), ["wolf-poses.png", 6, 207], `kick ${end}`);
    assert.deepEqual(kicked.character, posed("kick", 150), `kick ${end}`);
    for (const shown of [bitten, kicked]) {
      assert.equal(marked(shown, "dust").length, 0, "no cloud");
      assert.equal(shown.things.at(-1), shown.character);
    }
  }
});

test("between the blows both sides threaten, with no loop of bites", () => {
  const scene = attacked();
  const shown = scene.at(1500);
  assert.equal(fileOf(wolfOf(shown)), "wolf-poses.png");
  assert.ok([0, 1].includes(wolfOf(shown).frame));
  assert.deepEqual(shown.character, posed("standReady", 200));
});

test("where the map is solved first no blow falls and both sides threaten", () => {
  const scene = attacked({ kind: "mapSolvedFirst" });
  for (const ms of [1500, 2066.7, 2800, 4200, 5999]) {
    const shown = scene.at(ms);
    assert.equal(fileOf(wolfOf(shown)), "wolf-poses.png", `at ${ms}`);
    assert.ok([0, 1].includes(wolfOf(shown).frame), `at ${ms}`);
    assert.deepEqual(
      shown.character,
      posed("standReady", ms - 1300),
      `at ${ms}`,
    );
  }
});

test("where every turn is too short to show both sides threaten to the end of the fight", () => {
  // At 8× the fight has 625 ms, and four turns after the run-in of 37.5 ms have 146.9 ms each.
  const scene = attacked(turnsOf(KICK, KICK, KICK, KICK), { pace: 8 });
  for (const ms of [1040, 1200, 1400, 1624]) {
    const shown = scene.at(ms);
    assert.equal(fileOf(wolfOf(shown)), "wolf-poses.png", `at ${ms}`);
    assert.ok([0, 1].includes(wolfOf(shown).frame), `at ${ms}`);
    assert.deepEqual(
      shown.character,
      posed("standReady", ms - 1037.5),
      `at ${ms}`,
    );
  }
});

test("the wolf runs in from the right edge in 300 ms divided by the pace, to the kept place", () => {
  // decision: D-317 "The run of a creature to the character it attacks shortens with the pace of the game: it lasts 300 ms divided by the pace."
  for (const [pace, lasts] of [
    [1, 300],
    [8, 37.5],
  ]) {
    const scene = attacked(THREE_KICKS, { pace });
    const at = (share) => wolf(scene.at(1000 + share * lasts));
    assert.deepEqual(at(0), ["wolf-run.png", 0, 336], `${pace}×`);
    assert.deepEqual(at(0.5).toSpliced(1, 1), ["wolf-run.png", 269.5]);
    assert.deepEqual(at(1), ["wolf-idle.png", 0, 203], `${pace}×`);
    const running = wolfOf(scene.at(1000));
    assert.deepEqual([running.faces, running.mirrored], ["left", false]);
  }
});

test("a wolf that stands on the left runs in from the left edge and the mage turns to it", () => {
  // decision: D-316 "What attacks the character stands on the right of the character, facing it, or on its left where its frame does not fit inside the scene on the right, and it runs in from the edge of the frame on the side it stands on"
  // The mage at the right edge, 275; the wolf's frame starts at 216, and at its run's start at -64.
  const scene = attacked(THREE_KICKS, { from: doing(EXPLORE) });
  const at = (ms) => {
    const thing = wolfOf(scene.at(ms));
    return [thing.x, thing.faces, thing.mirrored];
  };
  assert.deepEqual(at(1000), [-64, "right", true]);
  assert.deepEqual(at(1150), [76, "right", true]);
  assert.deepEqual(at(1300), [216, "right", true]);
  assert.equal(characterOf(scene.at(1150)).faces, "left");
  // The bite carries it 4 pixels forward, toward the mage.
  assert.deepEqual(wolf(scene.at(2066.7 + 150)), ["wolf-bite.png", 2, 220]);
});

test("a spell shows its picture on its way to the wolf, the flash over it, behind the mage", () => {
  const scene = attacked(turnsOf(SPARK, KICK, KICK));
  const step = 2866.7 - 400;
  // The cast starts 18 ahead of the mage's middle, 176, and 18 above the line: (194, 118). The wolf's
  // middle is 235 and its height 32. At 150 ms the thread is 0.45 of the way, its end 0.6 up the wolf.
  assert.deepEqual(marked(scene.at(step + 150), "spell").map(placed), [
    ["fight-spells.png", 1, 188.45, 137.46, false],
  ]);
  const flashing = scene.at(step + 310);
  assert.deepEqual(marked(flashing, "spell").map(placed), [
    ["fight-spells.png", 3, 206.9, 136.92, false],
    ["fight-spells.png", 4, 206.9, 136.92, false],
  ]);
  const order = flashing.things.map((thing) => thing.mark ?? fileOf(thing));
  assert.deepEqual(order.slice(-4, -1), ["wolf-idle.png", "spell", "spell"]);
});

test("a sign stands on the wolf, mirrored with it, behind the mage", () => {
  // Gale stuns: stars round the head, 0.2 of the wolf's length from the nose, at the top of its box.
  // Under reduced motion the sign is the still picture, from 2082 to the end of the gale's turn.
  for (const [from, expected] of [
    [undefined, ["fight-signs.png", 0, 202.4, 106, false]],
    [doing(EXPLORE), ["fight-signs.png", 0, 252.6, 106, true]],
  ]) {
    const turns = turnsOf(did(GALE, { damage: 0 }), KICK, KICK);
    const scene = attacked(turns, { from, reducedMotion: true });
    const shown = scene.at(2500);
    assert.deepEqual(marked(shown, "sign").map(placed), [expected]);
    assert.equal(shown.things.at(-1), shown.character);
  }
});

test("the fire goes down with the back of a wolf that falls, and the ice stays at its feet", () => {
  // decision: D-833 "An effect that lasts over turns (D-140) stands as a sign of its own on the creature for as long as it lasts"
  const turns = turnsOf(EMBER, FROST, did(KICK, { creatureHealth: 0 }));
  turns.result.outcome = "creatureDefeated";
  const scene = attacked(turns);
  const signs = (ms) => {
    const shown = scene.at(ms);
    const lines = marked(shown, "sign").map(({ y }) => Number(y.toFixed(2)));
    return [fileOf(wolfOf(shown)), wolfOf(shown).frame, ...lines];
  };
  // Of the box of 32 the fire is on three quarters and the ice on the line 136, each cell reaching 2
  // below its place; the back of the lying wolf is 14 lower than that of the standing one.
  assert.deepEqual(signs(5645), ["wolf-idle.png", 0, 114, 138]);
  assert.deepEqual(signs(5990), ["wolf-death.png", 3, 128, 138]);
});

test("the sign of a hurt fore paw goes with the paws of a fox that leaps to a bite, and only with the frame of a wolf and a bear", () => {
  // decision: D-833 "The cut of the creature's blows that „Kopnij w łapę” leaves (D-771) has its own sign too, at a fore paw, from the kick to the end of the fight."
  for (const [creatureId, from, paws] of [
    ["fox", undefined, [10, 6]],
    ["fox", doing(EXPLORE), [10, 6]],
    ["wolf", undefined, [0, 0]],
    ["bear", undefined, [0, 0]],
  ]) {
    const scene = attacked(turnsOf(KICK_PAW, KICK, KICK), { from, creatureId });
    // How far the sign stands off the frame of the creature, the way it faces and up, in the leap of a
    // bite and in every other frame.
    const leap = new Set();
    const other = new Set();
    // From the threat of the second turn, with the sign on, to the end of the last.
    for (let ms = 2700; ms < 6000; ms += 50) {
      const shown = scene.at(ms);
      const [sign] = marked(shown, "sign");
      const beast = beastOf(shown, creatureId);
      const leaps =
        fileOf(beast) === `${creatureId}-bite.png` && beast.frame === 2;
      const across = Math.round(sign.x - beast.x);
      const forward = beast.faces === "left" ? -across : across;
      (leaps ? leap : other).add(`${forward} ${beast.y - sign.y}`);
    }
    assert.deepEqual([leap.size, other.size], [1, 1], creatureId);
    const [there, usual] = [leap, other].map((set) =>
      [...set][0].split(" ").map(Number),
    );
    assert.deepEqual(
      [there[0] - usual[0], there[1] - usual[1]],
      paws,
      creatureId,
    );
  }
});

test("the weapon is in the hand until it breaks, and its halves then lie behind the mage", () => {
  const scene = attacked(turnsOf(did(STRIKE, { broke: true }), KICK, KICK));
  // The blow of 400 ms is a step of 550, whose last 400 are the answer of the wolf to it.
  const step = 2866.7 - 550;
  const armed = scene.at(step + 100).character;
  assert.deepEqual(armed, posed("strike", 100, { near: "stick" }));
  const broken = scene.at(step + 399);
  const halves = broken.character.layers.filter((layer) => layer.part);
  assert.equal(halves.length, 2);
  assert.deepEqual(broken.character.layers.slice(0, 2), halves);
  assert.deepEqual(whole(broken), posed("strike", 399));
});

test("after a change of the program the turns from the changed one show the new actions", () => {
  // At 3000 the second turn has begun, so it goes back: the two turns left divide the time to 6000, each
  // 1500, and the first of them bites at 3700 and casts at 4100.
  const scene = attacked();
  scene
    .tells(turnsOf(KICK, did(GUST, { damage: 0 }), KICK))
    .read(3000, fighting({ minute: 4 }));
  const cast = scene.at(4100 + 150);
  assert.deepEqual(wolf(cast).slice(0, 2), ["wolf-poses.png", 10]);
  assert.deepEqual(cast.character, posed("castGust", 150));
});

test("under reduced motion each step is a still picture, the wolf at its place from the attack", () => {
  // decision: D-317 "The blows and spells of a fight flash at most three times in a second, and under that setting the movements of a fight stand still as pictures."
  const scene = attacked(THREE_KICKS, { reducedMotion: true });
  assert.deepEqual(wolf(scene.at(1100)), ["wolf-idle.png", 0, 203]);
  // The two stills share the turn from 1300 to 2866.7.
  for (const ms of [1400, 2000])
    assert.deepEqual(wolf(scene.at(ms)), ["wolf-bite.png", 2, 199]);
  for (const ms of [2200, 2800]) {
    assert.deepEqual(wolf(scene.at(ms)), ["wolf-poses.png", 6, 206]);
    assert.deepEqual(scene.at(ms).character, posed("kick", null));
  }
  // The stills change with the scene time, so the scene is drawn on.
  assert.equal(scene.at(1400).moves, true);
});

test("the glow of Otulina stays around the character's figure through a fight", () => {
  const from = withRun(before(), {
    wrap: { kind: "timed", minutesLeft: 30 },
  });
  const waited = sceneOf(from).at(500);
  const fought = attacked(THREE_KICKS, { from }).at(2500);
  assert.ok(fought.character.layers, "the character is a figure in the fight");
  assert.notEqual(fought.glow, null);
  assert.deepEqual(fought.glow, waited.glow);
});
