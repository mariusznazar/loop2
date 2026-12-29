// What worn clothing does in a map run: it slows the cooling of the body (D-58), each piece of the
// catalog giving its gain over the body without it (D-478), it wears by the minutes it is worn and
// breaks at the minutes of its piece (D-481), its wear stays with the piece (D-471), and the minutes
// under temperature count with it (D-337). Every expected number is worked out by hand: in an air
// of 0 °C a body with no clothing cools by 0.0004 × 20 + 0.00004 × 20² = 0.024 °C a minute (D-387).
import assert from "node:assert/strict";
import { test } from "node:test";
import { needNotes } from "../../dist/browser/sim/body.js";
import { BALANCE } from "../../dist/browser/sim/data/balance.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import {
  advanceMinutes,
  createCharacter,
  end,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { putOnPiece, takeOffPiece } from "../../dist/browser/sim/gear.js";
import {
  advanceLoopRun,
  startLoop,
  stopLoop,
} from "../../dist/browser/sim/loop.js";
import { pieceOfKind } from "../../dist/browser/sim/pieces.js";
import { newMapRun, stepMinute } from "../../dist/browser/sim/run.js";
import { programFromRules, ruleActivity } from "./program-fixture.mjs";
import { newKnowingGame, completedByAll } from "./understanding-fixture.mjs";

/** Las with an air of 0 °C, whatever air its data gives. */
const forest = { ...MAPS.forest, ambientTemperature: 0 };
/** Las with its air at the body's starting temperature: a map that does not cool the body. */
const warm = { ...forest, ambientTemperature: 37 };
const ids = { mapId: "forest", characterId: 1 };
const ALWAYS = { kind: "always" };
const IDLE = programFromRules();
const EXPLORING = programFromRules({
  condition: ALWAYS,
  action: { kind: "explore" },
});
const KICKING = programFromRules({
  condition: ALWAYS,
  action: { kind: "kick" },
});
/** A real moment of the browser's clock, in ms. */
const T0 = 1_760_000_000_000;

/** A piece of clothing written out: its insulation, its minutes and the minutes it has been worn. */
const clothing = (kind, insulation, wear = 0, minutes = 480) => ({
  kind,
  numbers: { insulation, minutes },
  wear,
});

/**
 * A map run of Las at minute 0 with `worn`, pieces by their slots, on its character and `carried`,
 * pieces, in its backpack.
 */
function wearing(worn = {}, { carried = [], program = IDLE } = {}) {
  const { run } = newMapRun(forest, 3, program, ids);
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
    character: {
      ...run.character,
      gear,
      gearPieces,
      backpack,
      backpackPieces: carried,
    },
  };
}

/** The run after `count` game minutes on `map` with `program`. */
function after(run, count, { map = forest, program = IDLE } = {}) {
  let current = run;
  for (let minute = 0; minute < count; minute += 1)
    current = stepMinute(current, map, program).run;
  return current;
}

/** The temperature after one game minute on Las of a body at 37.0 °C wearing `worn`. */
const afterOneMinute = (worn, carried) =>
  after(wearing(worn, { carried }), 1).body.temperature;

/** The minutes each worn piece of the slots given has borne. */
const wearOf = (run, ...slots) =>
  slots.map((slot) => run.character.gearPieces[slot].wear);

// Catches a body that cools as a bare one whatever it wears, a slot of the three that insulates
// nothing, and percents each taken from what the piece before it left (0.9 × 0.8 × 0.85 gives 36.985312).
test("on Las the pieces on the head, the torso and the legs add their percents and take that share off the cooling", () => {
  // decision: D-71 "Worn clothing slows the cooling of the body in that step (D-58), and each worn piece bears its minute of wear in the same step, before the ending action takes effect (D-481)."
  // decision: D-58 "Worn clothing slows the cooling of the body: the insulation of each worn piece, a whole percent of the cooling it takes away, adds to that of the other worn pieces up to a cap in the body's data, and the body cools by that cooling times 100 less the sum, divided by 100."
  assert.equal(afterOneMinute({}), 36.976, "a bare body: 37 − 0.024");
  // 10 + 15 = 25 percent: 0.024 × 75 / 100 = 0.018.
  assert.equal(
    afterOneMinute({
      head: clothing("fiberCap", 10),
      legs: clothing("fiberLeggings", 15),
    }),
    36.982,
  );
  // 10 + 20 + 15 = 45 percent: 0.024 × 55 / 100 = 0.0132.
  assert.equal(
    afterOneMinute({
      head: clothing("fiberCap", 10),
      torso: clothing("fiberTunic", 20),
      legs: clothing("fiberLeggings", 15),
    }),
    36.9868,
  );
});

// Catches a piece carried in the backpack, or the shield in the second hand, that slows the cooling.
test("a piece of clothing in the backpack and a shield in the second hand leave the body cooling as a bare one", () => {
  // decision: D-58 "Worn clothing slows the cooling of the body: the insulation of each worn piece, a whole percent of the cooling it takes away, adds to that of the other worn pieces up to a cap in the body's data, and the body cools by that cooling times 100 less the sum, divided by 100."
  const shield = pieceOfKind("hideShield");
  assert.equal(
    afterOneMinute({ secondHand: shield }, [clothing("furTunic", 40)]),
    36.976,
  );
});

// Catches a sum of percents taken past the cap of the body's data, and a cap that bounds one piece and
// not the sum. The cap is a number of the data, so it is read there and the pieces are made past it.
test("worn pieces whose percents add up past the cap of the body's data take away the cap and no more", () => {
  // decision: D-58 "Worn clothing slows the cooling of the body: the insulation of each worn piece, a whole percent of the cooling it takes away, adds to that of the other worn pieces up to a cap in the body's data, and the body cools by that cooling times 100 less the sum, divided by 100."
  const cap = BALANCE.body.insulationCap;
  assert.ok(Number.isInteger(cap) && cap >= 50 && cap < 100, `cap ${cap}`);
  const each = 50;
  const temperature = afterOneMinute({
    head: clothing("fiberCap", each),
    torso: clothing("fiberTunic", each),
    legs: clothing("fiberLeggings", each),
  });
  const cooled = 37 - (0.024 * (100 - cap)) / 100;
  assert.ok(Math.abs(temperature - cooled) < 5e-7, `${temperature} ${cooled}`);
});

// Catches a row of clothing whose piece leaves the body cooling as fast as a bare one, a leather tunic
// no warmer than the fibre one, and a fur tunic no warmer than the leather one, as the map run cools.
test("each piece of clothing of the catalog cools the body less than none, the leather tunic less than the fibre one and the fur tunic less than the leather one", () => {
  // decision: D-478 "Each piece of clothing makes the body cool more slowly than it does without it, the leather tunic more slowly than the fibre tunic too and the fur tunic more slowly than the leather one, and the hide shield makes the damage of a blow lower than with a second hand without it."
  const bare = afterOneMinute({});
  const warmed = (slot, item) => afterOneMinute({ [slot]: pieceOfKind(item) });
  assert.ok(warmed("head", "fiberCap") > bare);
  assert.ok(warmed("legs", "fiberLeggings") > bare);
  const fibre = warmed("torso", "fiberTunic");
  const leather = warmed("torso", "leatherTunic");
  const fur = warmed("torso", "furTunic");
  assert.ok(fibre > bare, `${fibre} against ${bare}`);
  assert.ok(leather > fibre, `${leather} against ${fibre}`);
  assert.ok(fur > leather, `${fur} against ${leather}`);
});

// Catches a piece that wears only in the minutes an action ends or only in those it goes on, a shield
// that wears by the minutes it is held, and a piece that wears while it is carried.
test("in a map run each worn piece of clothing wears one minute in each game minute, and neither a shield held nor a piece carried does", () => {
  // decision: D-481 "A piece of clothing wears by the game minutes it is worn in a map run, one minute for each worn piece in each game minute outside combat in which the step of the body runs, on every map."
  // decision: D-471 "The wear of a piece, the blows, the minutes or the uses it has already borne, counts at the piece."
  // decision: D-481 "A shield wears one blow at each blow of a creature that reaches it with damage above 0 (D-144)."
  const shield = { ...pieceOfKind("hideShield"), wear: 4 };
  const carried = clothing("fiberCap", 10, 2);
  const start = wearing(
    {
      head: clothing("fiberCap", 10),
      torso: clothing("fiberTunic", 20, 3),
      legs: clothing("fiberLeggings", 15, 7),
      secondHand: shield,
    },
    { carried: [carried], program: EXPLORING },
  );
  const before = structuredClone(start);
  const run = after(start, 30, { program: EXPLORING });
  assert.deepEqual(wearOf(run, "head", "torso", "legs"), [30, 33, 37]);
  assert.deepEqual(run.character.gearPieces.secondHand, shield);
  assert.deepEqual(run.character.backpackPieces, [carried]);
  assert.deepEqual(start, before, "the run given is not changed");
});

// Catches wear counted from the cooling, so that nothing wears on a map that does not cool the body.
test("on a map that does not cool the body worn clothing wears all the same", () => {
  // decision: D-481 "A piece of clothing wears by the game minutes it is worn in a map run, one minute for each worn piece in each game minute outside combat in which the step of the body runs, on every map."
  const run = after(wearing({ head: clothing("fiberCap", 10) }), 12, {
    map: warm,
  });
  assert.equal(run.body.temperature, 37);
  assert.deepEqual(wearOf(run, "head"), [12]);
});

// Catches clothing worn out in the minutes of an encounter, in which the body's step does not run.
test("a cap worn through 60 minutes outside combat and the 5 minutes of an encounter has borne 60", () => {
  // decision: D-481 "A piece of clothing wears by the game minutes it is worn in a map run, one minute for each worn piece in each game minute outside combat in which the step of the body runs, on every map."
  const outside = after(wearing({ head: clothing("fiberCap", 10) }), 60);
  const encounter = { creatureId: "wolf", attackMinute: 60, resolveMinute: 65 };
  const fought = after(
    {
      ...outside,
      current: null,
      activeCombat: encounter,
      lastCombat: { ...encounter, result: null },
    },
    5,
    { program: KICKING },
  );
  assert.equal(fought.minute, 65);
  assert.equal(fought.activeCombat, null, "precondition: the turns resolved");
  assert.deepEqual(wearOf(fought, "head"), [60]);
});

// Catches a piece that stays on past its minutes, one broken at the 480 minutes of its kind's data and
// not at the 300 of its own, one that breaks a minute early or insulates nothing in its last minute,
// one that goes to the backpack, and one with no event of its break.
test("a cap with one minute left insulates through that minute and breaks in it, the head empty and one event of it", () => {
  // decision: D-481 "Each breaks at the limit of minutes or of blows of its piece, a number the data give its kind (D-471), and leaves its slot, and its wear lasts from map run to map run, as a weapon's does, and is a number of the piece."
  // decision: D-481 "The break of a piece of clothing gives one event of the simulation and one entry of the chronicle (D-340)."
  const start = wearing({
    head: clothing("fiberCap", 10, 298, 300),
    legs: clothing("fiberLeggings", 15),
  });
  const oneLeft = after(start, 1);
  assert.deepEqual(wearOf(oneLeft, "head"), [299], "precondition: one left");
  const stepped = stepMinute(oneLeft, forest, IDLE);
  const { character, body } = stepped.run;
  assert.equal(character.gear.head, null);
  assert.equal(character.gearPieces.head, null);
  assert.equal(character.backpack.fiberCap, 0);
  assert.deepEqual(character.backpackPieces, []);
  assert.equal(character.gear.legs, "fiberLeggings");
  // Two minutes of 25 percent: 37 − 2 × 0.018.
  assert.equal(body.temperature, 36.964);
  assert.deepEqual(
    stepped.events.map((event) => event.kind),
    ["activityFinished", "pieceBroke", "activityStarted"],
  );
  assert.deepEqual(stepped.events[1], {
    kind: "pieceBroke",
    minute: 2,
    item: "fiberCap",
  });
  // The legs alone after it: 0.024 × 85 / 100 = 0.0204.
  assert.equal(after(stepped.run, 1).body.temperature, 36.9436);
});

// Catches the minute of a death that wears nothing, though the body's step runs in it.
test("the minute in which the character dies wears its clothing too", () => {
  // decision: D-481 "A piece of clothing wears by the game minutes it is worn in a map run, one minute for each worn piece in each game minute outside combat in which the step of the body runs, on every map."
  const start = wearing({ head: clothing("fiberCap", 10, 5) });
  const dying = {
    ...start,
    body: { temperature: 30, satiety: 100, health: 0.1 },
  };
  const run = after(dying, 1);
  assert.notEqual(run.death, null, "precondition: the character died");
  assert.deepEqual(wearOf(run, "head"), [6]);
});

// Catches a walk that ends in the minute and gives the character back as it was before the wear.
test("the minute in which a walk ends keeps the wear of that minute", () => {
  // decision: D-481 "A piece of clothing wears by the game minutes it is worn in a map run, one minute for each worn piece in each game minute outside combat in which the step of the body runs, on every map."
  const start = wearing({ head: clothing("fiberCap", 10, 5) });
  const { at } = start.character;
  const to = start.tiles.find(
    (tile) => tile.at.q !== at.q || tile.at.r !== at.r,
  ).at;
  const run = after(
    {
      ...start,
      current: {
        activity: ruleActivity({ kind: "wander" }),
        startMinute: 0,
        endMinute: 1,
        stepTo: { ...to },
      },
    },
    1,
  );
  assert.deepEqual(run.character.at, to, "precondition: the walk ended");
  assert.deepEqual(wearOf(run, "head"), [6]);
});

// Catches wear counted after „Załóż” lands: the piece just put on would bear a minute it was not worn
// in, and the one taken off would lose the minute it was.
test("in the minute in which „Załóż” changes the tunic, the tunic taken off bears the minute and the one put on does not", () => {
  // decision: D-71 "Worn clothing slows the cooling of the body in that step (D-58), and each worn piece bears its minute of wear in the same step, before the ending action takes effect (D-481)."
  // decision: D-481 "A piece of clothing wears by the game minutes it is worn in a map run, one minute for each worn piece in each game minute outside combat in which the step of the body runs, on every map."
  // decision: D-471 "The wear of a piece, the blows, the minutes or the uses it has already borne, counts at the piece."
  const old = clothing("fiberTunic", 16, 3);
  const fresh = clothing("leatherTunic", 26);
  const start = wearing({ torso: old }, { carried: [fresh] });
  const run = after(
    {
      ...start,
      current: {
        activity: ruleActivity({ kind: "equip", item: "leatherTunic" }),
        startMinute: 0,
        endMinute: 1,
        stepTo: null,
      },
    },
    1,
  );
  assert.deepEqual(run.character.gearPieces.torso, fresh);
  assert.deepEqual(run.character.backpackPieces, [{ ...old, wear: 4 }]);
});

/** A knowing game with Skraj lasu and Las solved, Ala wearing `piece` on her head, put on from the chest. */
function capped(piece, program) {
  let state = createCharacter(
    setProgram(newKnowingGame(), program).state,
    "Ala",
  ).state;
  state = completedByAll({
    ...state,
    solvedMaps: ["forestEdge", "forest"],
    team: {
      ...state.team,
      chest: { pieces: { [piece.kind]: 1 } },
      chestPieces: [piece],
    },
  });
  return putOnPiece(state, 1, "head", piece.kind).state;
}

const headOf = (state) => state.team.characters[0].gearPieces.head;

// Catches wear that a map run loses at its end, a later map run that starts the piece afresh, and a
// piece that comes back to the chest as new.
test("the wear of a cap lasts from one manual map run to the next and goes with it into the chest", () => {
  // decision: D-481 "Each breaks at the limit of minutes or of blows of its piece, a number the data give its kind (D-471), and leaves its slot, and its wear lasts from map run to map run, as a weapon's does, and is a number of the piece."
  // decision: D-471 "The wear of a piece, the blows, the minutes or the uses it has already borne, counts at the piece."
  const sent = (state) => send(state, ids, T0).state;
  const first = end(
    advanceMinutes(sent(capped(clothing("fiberCap", 10), EXPLORING)), 25).state,
  ).state;
  assert.equal(headOf(first).wear, 25);
  const second = end(advanceMinutes(sent(first), 5).state).state;
  assert.equal(headOf(second).wear, 30);
  const off = takeOffPiece(second, 1, "head").state;
  assert.deepEqual(off.team.chestPieces, [clothing("fiberCap", 10, 30)]);
});

// Catches an earning loop whose map runs wear nothing, or whose wear never reaches the character.
test("the map run of an earning loop wears the clothing, and the wear reaches the character", () => {
  // decision: D-481 "Each breaks at the limit of minutes or of blows of its piece, a number the data give its kind (D-471), and leaves its slot, and its wear lasts from map run to map run, as a weapon's does, and is a number of the piece."
  const looping = startLoop(
    capped(clothing("fiberCap", 10, 8), EXPLORING),
    ids,
    T0,
  ).state;
  const advanced = advanceLoopRun(looping, 1, 40);
  assert.equal(advanced.passed, 40);
  assert.equal(advanced.state.loops[1].run.character.gearPieces.head.wear, 48);
  assert.equal(headOf(stopLoop(advanced.state, 1).state).wear, 48);
});

// Catches a piece broken in an earning loop that the character still wears after it, or that goes to
// the chest.
test("a cap that breaks in the map run of an earning loop is gone from the character and from the chest", () => {
  // decision: D-481 "Each breaks at the limit of minutes or of blows of its piece, a number the data give its kind (D-471), and leaves its slot, and its wear lasts from map run to map run, as a weapon's does, and is a number of the piece."
  const looping = startLoop(
    capped(clothing("fiberCap", 10, 470), EXPLORING),
    ids,
    T0,
  ).state;
  const stopped = stopLoop(advanceLoopRun(looping, 1, 40).state, 1).state;
  assert.equal(stopped.team.characters[0].gear.head, null);
  assert.equal(headOf(stopped), null);
  assert.deepEqual(stopped.team.chestPieces, []);
});

// Catches the minutes under temperature counted for a bare body whatever the character wears.
test("the minutes without fire under temperature count with the clothing worn", () => {
  // decision: D-337 "{n} is the whole game minutes, rounded down, left until the character starts to be chilled or to starve"
  const note = (worn) => needNotes(wearing(worn), forest).temperature;
  assert.deepEqual(note({}), { kind: "minutes", minutes: 83 });
  // 0.018 a minute: minute 111 ends at 35.002 °C, minute 112 at 34.984 °C.
  assert.deepEqual(
    note({
      head: clothing("fiberCap", 10),
      legs: clothing("fiberLeggings", 15),
    }),
    { kind: "minutes", minutes: 111 },
  );
});

// Catches minutes that count a piece as worn after it has broken (111 here).
test("the minutes under temperature count a piece only for the minutes it has left", () => {
  // decision: D-337 "{n} is the whole game minutes, rounded down, left until the character starts to be chilled or to starve"
  // Ten minutes at 0.018 end at 36.82 °C; then 0.024 a minute: 75 more end at 35.02 °C.
  const run = wearing({ torso: clothing("fiberTunic", 25, 470) });
  const before = structuredClone(run);
  assert.deepEqual(needNotes(run, forest).temperature, {
    kind: "minutes",
    minutes: 85,
  });
  assert.deepEqual(run, before, "the run given is not changed");
});

// Catches clothing that makes the note of a map that does not cool the body read minutes.
test("on a map that does not cool the body the note of a clothed body reads not cooling", () => {
  // decision: D-337 "The note under temperature reads the first of these that holds"
  const run = wearing({ head: clothing("fiberCap", 10) });
  assert.deepEqual(needNotes(run, warm).temperature, { kind: "not-cooling" });
});
