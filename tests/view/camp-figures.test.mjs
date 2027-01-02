// Who stands where on the camp picture of Siedziba and what each character does there (D-1690): the
// memory kept across readings of the game state, on games built by the camp's fixtures. Places, points
// and times are written out from the numbers of the picture.
import assert from "node:assert/strict";
import { test } from "node:test";
import { CAMP_SITTING } from "../../dist/browser/sim/data/camp-scene.js";
import { MOVEMENTS } from "../../dist/browser/sim/data/movements.js";
import { createCharacter, setProgram } from "../../dist/browser/sim/game.js";
import { startLoop } from "../../dist/browser/sim/loop.js";
import {
  campFigures,
  NO_CAMP_MEMORY,
  readCamp,
} from "../../dist/browser/view/camp-figures.js";
import { campLine } from "../../dist/browser/view/camp-lines.js";
import { campGame, under } from "../sim/camp-fixture.mjs";
import { programFromRules } from "../sim/program-fixture.mjs";
import { completedByAll } from "../sim/understanding-fixture.mjs";

const ROPE = { kind: "craft", item: "rope" };
const ROPE_UNDER_WAY = under(ROPE, 30, 20);
const FIRST_PLACE = { x: 130, y: 137, faces: "right" };

const idle = (count) => campGame(Array.from({ length: count }, () => ({})));

/** The state with `current` under way for character `id` at the camp. */
const doing = (state, current, id = 1) => ({
  ...state,
  camp: {
    ...state.camp,
    characters: {
      ...state.camp.characters,
      [id]: { ...state.camp.characters[id], current },
    },
  },
});

/** The memory after readings of `[state, screen, nowMs]`, one after another. */
const after = (...readings) =>
  readings.reduce(
    (memory, [state, screen, nowMs]) => readCamp(memory, state, screen, nowMs),
    NO_CAMP_MEMORY,
  );

const figures = (memory, nowMs, reducedMotion = false) =>
  campFigures(memory, nowMs, { reducedMotion });
const figure = (memory, nowMs, id = 1, reducedMotion = false) =>
  figures(memory, nowMs, reducedMotion).find((one) => one.id === id);
const spot = ({ x, y, faces }) => ({ x, y, faces });
const places = (memory) =>
  figures(memory, 0).map(({ id, place }) => [id, place]);

/** `state` with character `id` on the map run of an earning loop. */
function sentOut(state, id) {
  let next = setProgram(state, programFromRules()).state;
  next = completedByAll({ ...next, solvedMaps: ["forestEdge", "forest"] });
  return startLoop(next, { mapId: "forest", characterId: id }, 0).state;
}

// Catches a character away from the camp drawn on the picture, and places out of the team's order.
test("a fresh memory gives the characters of the camp places in the order of the team", () => {
  // decision: D-1690 "A character keeps its place while it is at the camp and the page is open, a freed place goes to the next character that comes, after a reload of the page the places go in the order of the tab „Drużyna” (D-54), and characters beyond 16 stand partly behind others and can still be chosen (D-1691)."
  // decision: D-1690 "Every character at the camp stands on the picture"
  const memory = after([sentOut(idle(3), 2), "entered", 0]);
  assert.deepEqual(places(memory), [
    [1, 0],
    [3, 1],
  ]);
  assert.deepEqual(spot(figure(memory, 0, 1)), FIRST_PLACE);
  assert.deepEqual(spot(figure(memory, 0, 3)), {
    x: 184,
    y: 142,
    faces: "left",
  });
});

// Catches places given anew by the order of the team at each reading.
test("a character keeps its place while at the camp, and a freed one goes to the next that comes", () => {
  // decision: D-1690 "A character keeps its place while it is at the camp and the page is open, a freed place goes to the next character that comes"
  const three = idle(3);
  const left = sentOut(three, 1);
  const came = createCharacter(left, "Nowa", "cook").state;
  const memory = after(
    [three, "entered", 0],
    [left, "shown", 100],
    [came, "shown", 200],
  );
  assert.deepEqual(places(memory), [
    [2, 1],
    [3, 2],
    [4, 0],
  ]);
});

// Catches a character past the sixteenth drawn nowhere, or right on top of an earlier one.
test("a character past the last place stands by an earlier one, moved out and up for each round", () => {
  // decision: D-1690 "The picture has 16 places."
  // decision: D-1690 "A character keeps its place while it is at the camp and the page is open, a freed place goes to the next character that comes, after a reload of the page the places go in the order of the tab „Drużyna” (D-54), and characters beyond 16 stand partly behind others and can still be chosen (D-1691)."
  const memory = after([idle(33), "entered", 0]);
  assert.deepEqual(spot(figure(memory, 0, 17)), {
    x: 123,
    y: 133,
    faces: "right",
  });
  assert.deepEqual(spot(figure(memory, 0, 18)), {
    x: 191,
    y: 138,
    faces: "left",
  });
  assert.deepEqual(spot(figure(memory, 0, 33)), {
    x: 116,
    y: 129,
    faces: "right",
  });
});

// Catches the further rounds walking off the picture.
test("however many rounds there are, every character stays inside the picture", () => {
  const memory = after([idle(700), "entered", 0]);
  for (const { x, y } of figures(memory, 0)) {
    assert.ok(x >= 0 && x <= 336, `x ${x}`);
    assert.ok(y >= 0 && y <= 160, `y ${y}`);
  }
});

// Catches a figure drawn in the starting clothes, or as another archetype.
test("each character carries its archetype and what it wears", () => {
  const state = campGame([{}, { archetype: "cook" }]);
  const [first, second] = state.team.characters;
  const gear = { ...second.gear, head: "fiberCap" };
  const characters = [first, { ...second, gear }];
  const worn = { ...state, team: { ...state.team, characters } };
  const one = figure(after([worn, "entered", 0]), 0, 2);
  assert.equal(one.archetypeId, "cook");
  assert.deepEqual(one.gear, gear);
});

// Catches an action shown as standing, and a pot cooked in with nothing in the hands.
test("a character with an action under way plays its movement at its place, with what its hands hold", () => {
  // decision: D-1690 "A character that does something shows at the campfire the movement the scene shows for that action, for every action of a camp program (D-992), a dish cooked at the campfire in a pot held in the hand."
  const soup = under({ kind: "cookPot", item: "berrySoup" }, 30, 20);
  const state = campGame([
    { entry: { current: ROPE_UNDER_WAY } },
    { archetype: "cook", entry: { current: soup } },
  ]);
  const memory = after([state, "entered", 1000]);
  const craft = figure(memory, 1700, 1);
  assert.equal(craft.movement, MOVEMENTS.hammer);
  assert.equal(craft.ms, 700);
  assert.equal(craft.stopped, false);
  assert.deepEqual(spot(craft), FIRST_PLACE);
  const pot = figure(memory, 1700, 2);
  assert.equal(pot.movement, MOVEMENTS.stir);
  assert.deepEqual(pot.held, { near: "ladle", far: "cookingPot" });
});

// Catches a movement begun again at every reading of the clock.
test("the movement goes on from its start across readings of the same action", () => {
  const memory = after(
    [doing(idle(1), ROPE_UNDER_WAY), "entered", 1000],
    [doing(idle(1), under(ROPE, 30, 19)), "shown", 61_000],
  );
  assert.equal(figure(memory, 61_500).ms, 60_500);
});

// Catches a mark read from something else than the line: over a character with no work or hungry with
// no program, or missing over one whose work stops.
test("a character whose line says „praca stoi” sits with the mark, and every other idle one sits without", () => {
  // decision: D-1690 "A character whose line says that its work stops (D-447) sits with a small exclamation mark over its head, and one that does nothing sits with no mark."
  const eats = [{ condition: { kind: "always" }, action: { kind: "feed" } }];
  const fire = { kind: "fire", noEnergy: false };
  const noRule = { kind: "hunger", cause: "noRule" };
  const noFood = { kind: "hunger", cause: "noFood" };
  const state = campGame([
    { entry: { stop: fire } },
    { entry: { stop: noRule }, rules: eats },
    { entry: { stop: noFood }, rules: eats },
    { entry: { stop: noFood } },
    {},
  ]);
  const shown = figures(after([state, "entered", 0]), 500);
  const marks = [true, true, true, false, false];
  assert.deepEqual(
    shown.map(({ stopped }) => stopped),
    marks,
  );
  // The lines those answers go with.
  assert.deepEqual(
    [1, 2, 3, 4, 5].map((id) => campLine(state, id).includes("praca stoi")),
    marks,
  );
  for (const one of shown) {
    assert.equal(one.movement, CAMP_SITTING);
    assert.deepEqual(one.held, {});
  }
});

// Catches a reading that writes its memory into the game state.
test("a reading leaves the game state as it was", () => {
  // decision: D-1690 "Outside the game state and the save the page keeps for the picture its previous reading of the state, by which it knows that an action has just started, where a walking character stands and which place each character takes."
  // decision: D-1690 "At the start of an action that takes something from the chest the character walks to the chest and back to its place in a few seconds, which changes neither the time of the work nor the moment the thing is taken, and on an entering of Siedziba in the middle of an action it works at its place at once."
  const state = doing(idle(2), ROPE_UNDER_WAY);
  const before = structuredClone(state);
  figures(after([state, "entered", 0], [state, "shown", 10]), 20);
  assert.deepEqual(state, before);
});

// The first place to the chest at (188, 119): halfway there and back at (159, 128).
test("an action that takes from the chest starts with a walk to it and back, then its movement", () => {
  // decision: D-1690 "At the start of an action that takes something from the chest the character walks to the chest and back to its place in a few seconds"
  const memory = after(
    [idle(1), "entered", 0],
    [doing(idle(1), ROPE_UNDER_WAY), "shown", 10_000],
  );
  const at = (ms) => figure(memory, 10_000 + ms);
  assert.deepEqual(spot(at(0)), FIRST_PLACE);
  assert.deepEqual(spot(at(600)), { x: 159, y: 128, faces: "right" });
  assert.equal(at(600).movement, MOVEMENTS.run);
  assert.equal(at(600).ms, 600);
  assert.deepEqual(spot(at(1500)), { x: 188, y: 119, faces: "right" });
  assert.equal(at(1500).movement, MOVEMENTS.stand);
  assert.equal(at(1500).ms, 300);
  assert.deepEqual(spot(at(2400)), { x: 159, y: 128, faces: "left" });
  assert.equal(at(2400).movement, MOVEMENTS.run);
  assert.equal(at(2400).ms, 600);
  assert.deepEqual(spot(at(3000)), FIRST_PLACE);
  assert.equal(at(3000).movement, MOVEMENTS.hammer);
  assert.equal(at(3000).ms, 0);
  assert.equal(at(3500).ms, 500);
});

// Catches a walk for the sticks a lighting does not take (D-63).
test("a lighting by the spell walks only where it takes sticks", () => {
  const lighting = under({ kind: "lightCampfire" }, 5, 5);
  const xOnTheWay = (state) => {
    const lit = doing(state, lighting);
    return figure(after([state, "entered", 0], [lit, "shown", 0]), 600).x;
  };
  const plain = idle(1);
  assert.equal(xOnTheWay(plain), 159);
  const [character] = plain.team.characters;
  const skills = {
    ...character.skills,
    flameSpell: { practice: 0, ranks: { cleanFlame: 1 } },
  };
  const characters = [{ ...character, skills }];
  const clean = { ...plain, team: { ...plain.team, characters } };
  assert.equal(xOnTheWay(clean), 130);
});

// Catches a second action of a kind taken for the one before, and the one before taken for new.
test("a new action is one not under way before, by what it is or by more minutes left", () => {
  const walks = (current) => {
    const memory = after(
      [doing(idle(1), under(ROPE, 30, 10)), "entered", 0],
      [doing(idle(1), current), "shown", 100_000],
    );
    return figure(memory, 100_600).x !== 130;
  };
  assert.equal(walks(under(ROPE, 30, 9)), false);
  assert.equal(walks(under(ROPE, 30, 10)), false);
  assert.equal(walks(under(ROPE, 30, 30)), true);
  assert.equal(walks(under({ kind: "craft", item: "fiber" }, 30, 5)), true);
  assert.equal(walks(under({ kind: "eat", item: "berry" }, 30, 5)), true);
});

// Halfway there is (159, 128), and halfway from there to the chest is (173.5, 123.5).
test("a new action on the way starts the walk from the point reached", () => {
  const memory = after(
    [idle(1), "entered", 0],
    [doing(idle(1), under(ROPE, 30, 10)), "shown", 0],
    [doing(idle(1), under(ROPE, 30, 30)), "shown", 600],
  );
  assert.deepEqual(spot(figure(memory, 600)), {
    x: 159,
    y: 128,
    faces: "right",
  });
  assert.deepEqual(spot(figure(memory, 1200)), {
    x: 174,
    y: 124,
    faces: "right",
  });
});

// Catches a walk forgotten at the next reading of the clock.
test("a walk goes on across readings of the same action", () => {
  const working = doing(idle(1), ROPE_UNDER_WAY);
  const memory = after(
    [idle(1), "entered", 0],
    [working, "shown", 0],
    [working, "shown", 1000],
  );
  assert.equal(figure(memory, 1500).x, 188);
  assert.equal(figure(memory, 3500).ms, 500);
});

// Catches a character walking on with no work, over what its line says.
test("the walk ends where no action is under way any more", () => {
  const memory = after(
    [idle(1), "entered", 0],
    [doing(idle(1), ROPE_UNDER_WAY), "shown", 0],
    [idle(1), "shown", 600],
  );
  assert.deepEqual(spot(figure(memory, 600)), FIRST_PLACE);
  assert.equal(figure(memory, 600).movement, CAMP_SITTING);
});

// Catches a return to Siedziba replaying what passed in the meantime.
test("the first reading after an entering starts no walk and ends the one under way", () => {
  // decision: D-1690 "At the start of an action that takes something from the chest the character walks to the chest and back to its place in a few seconds, which changes neither the time of the work nor the moment the thing is taken, and on an entering of Siedziba in the middle of an action it works at its place at once."
  const working = doing(idle(1), ROPE_UNDER_WAY);
  const again = doing(idle(1), under(ROPE, 30, 30));
  const start = [idle(1), "entered", 0];
  for (const memory of [
    after(start, [working, "entered", 100]),
    after(start, [working, "shown", 0], [working, "entered", 100]),
    after(start, [working, "shown", 0], [again, "entered", 100]),
  ]) {
    assert.deepEqual(spot(figure(memory, 700)), FIRST_PLACE);
    assert.equal(figure(memory, 700).movement, MOVEMENTS.hammer);
  }
});

// Catches a screen not shown that forgets the places, or that keeps actions to compare with.
test("readings while the screen is not shown keep the places alone", () => {
  const three = idle(3);
  const left = sentOut(three, 1);
  const hidden = after([three, "entered", 0], [left, "hidden", 100]);
  assert.deepEqual(figures(hidden, 100), []);
  const working = doing(left, ROPE_UNDER_WAY, 2);
  const back = readCamp(
    readCamp(hidden, working, "hidden", 200),
    working,
    "shown",
    300,
  );
  assert.deepEqual(places(back), [
    [2, 1],
    [3, 2],
  ]);
  assert.equal(figure(back, 900, 2).movement, MOVEMENTS.hammer);
});

// Catches a walk or a moving picture under the system's setting for reduced motion.
test("under reduced motion there is no walk and no time of a movement passes, so its still image is drawn", () => {
  // decision: D-1690 "Under the system's setting for reduced motion the characters and the fire stand still at their places, with no walk to the chest."
  const memory = after(
    [idle(1), "entered", 0],
    [doing(idle(1), ROPE_UNDER_WAY), "shown", 0],
  );
  for (const now of [600, 5000]) {
    const one = figure(memory, now, 1, true);
    assert.deepEqual(spot(one), FIRST_PLACE);
    assert.equal(one.movement, MOVEMENTS.hammer);
    assert.equal(one.ms, 0);
  }
});
