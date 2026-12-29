// The nature energy of a making at the camp: a lantern, whose recipe names 40, is begun only with that
// energy and takes it with its pieces at the end, its lack being a stop of its own (D-1004, D-1016).
import {
  campCharacter,
  campEntry,
  campProgramsOf,
  campStore,
  rule,
  under,
} from "./camp-fixture.mjs";
import assert from "node:assert/strict";
import { test } from "node:test";
import { campLanded } from "../../dist/browser/sim/camp-landing.js";
import {
  campCharacterMinute,
  campFrame,
  campFrameState,
  campMinuteStarts,
} from "../../dist/browser/sim/camp-minutes.js";
import { campPick, campProgramFor } from "../../dist/browser/sim/camp-pick.js";
import { createCharacter } from "../../dist/browser/sim/game.js";
import { newKnowingGame } from "./understanding-fixture.mjs";

const LANTERN = { kind: "craft", item: "lantern" };
const ENERGY = { kind: "energy" };
const NOTHING_IN_CHEST = { stick: 6, fiber: 2 };

const mage = () => campCharacter("elementalMage");

/** A game with a camp program of the rules given assigned to `who`. */
function assigned(who, ...rules) {
  const { programs, campPrograms } = campProgramsOf([{ rules }]);
  const game = newKnowingGame();
  return {
    ...game,
    programs: [...game.programs, ...programs],
    campPrograms: { [who.id]: campPrograms[1] },
  };
}

function picked(store, natureEnergy, ...rules) {
  const who = mage();
  const program = campProgramFor(assigned(who, ...rules), who);
  return campPick(store, who, campEntry({ natureEnergy }), program);
}

const lit = (pieces, options) => campStore(pieces, { fire: 100, ...options });

// Catches a lantern begun without its energy, or refused with exactly it.
test("a making of a lantern starts only with the nature energy of its recipe", () => {
  // decision: D-1004 "A thing whose recipe takes nature energy, as the lantern does, is begun only by a character that has that energy, and its lack stops the work with a reason of its own, „brak energii natury”, until the energy has come back."
  const store = lit(NOTHING_IN_CHEST);
  assert.deepEqual(picked(store, 39, rule(LANTERN)), ENERGY);
  assert.deepEqual(picked(store, 40, rule(LANTERN)).action, LANTERN);
});

// Catches the lack of energy named before the fire or hunger, or after what the chest lacks.
test("the lack of energy comes after the fire and before what the chest lacks or keeps", () => {
  assert.deepEqual(picked(campStore(NOTHING_IN_CHEST), 0, rule(LANTERN)), {
    kind: "fire",
    noEnergy: false,
  });
  assert.deepEqual(picked(lit({}), 0, rule(LANTERN)), ENERGY);
  const kept = lit(NOTHING_IN_CHEST, { leave: { stick: 1 } });
  assert.deepEqual(picked(kept, 0, rule(LANTERN)), ENERGY);
  // Of the reasons of different rules the energy stands for all, whichever rule comes first.
  const meal = rule({ kind: "eat", item: "berry" });
  assert.deepEqual(picked(lit({}), 0, meal, rule(LANTERN)), ENERGY);
});

const ending = (natureEnergy) =>
  campEntry({ natureEnergy, current: under(LANTERN, 10, 1) });

// Catches a lantern reported made and its practice given although nothing was made, and pieces taken
// with no energy to pay for them.
test("a making of a lantern ending without the energy makes, takes and teaches nothing", () => {
  // decision: D-1004 "Where something that a making or a lighting with a lantern takes is lacking as it ends, nothing comes of it and nothing is taken."
  const who = mage();
  const store = lit(NOTHING_IN_CHEST);
  const result = campLanded(store, who, ending(39));
  assert.deepEqual(result.store, store);
  assert.deepEqual(result.character, who);
  assert.deepEqual(result.camp, { ...ending(39), current: null });
  assert.equal(result.made, null);
  assert.deepEqual(result.practice, {});
  assert.deepEqual(result.reason, ENERGY);
});

// Catches the energy left unpaid where the lantern is made.
test("a making of a lantern takes its pieces and 40 nature energy at its end", () => {
  const result = campLanded(lit(NOTHING_IN_CHEST), mage(), ending(41));
  assert.deepEqual(result.store.chest.pieces, { lantern: 1 });
  assert.equal(result.camp.natureEnergy, 1);
  assert.equal(result.made, "lantern");
  assert.equal(result.reason, null);
});

/** A mage at the camp with `entry`, whose program makes lanterns, beside a burning campfire. */
function game(entry) {
  const made = createCharacter(newKnowingGame(), "Ala").state;
  const { id } = made.team.characters[0];
  const { programs, campPrograms } = campProgramsOf([
    { rules: [rule(LANTERN)] },
  ]);
  return {
    ...made,
    programs: [...made.programs, ...programs],
    campPrograms: { [id]: campPrograms[1] },
    team: { ...made.team, chest: { pieces: NOTHING_IN_CHEST } },
    camp: {
      campfireMinutes: 500,
      leaveAtLeast: {},
      characters: { [id]: campEntry(entry) },
      report: [],
    },
  };
}

/** `minutes` of an absence at the camp of the one character of `state`. */
function passed(state, minutes) {
  let frame = campFrame(state);
  for (let minute = 0; minute < minutes; minute += 1)
    frame = campCharacterMinute(campMinuteStarts(frame), 0, true);
  return campFrameState(frame);
}

const campOf = (state) => state.camp.characters[state.team.characters[0].id];

// Catches a standing mage that does not look again when its energy has come back.
test("a mage standing for lack of energy starts the lantern once the energy has come back", () => {
  // Half a point a minute from 30: the 40 of the recipe are there in the twentieth minute.
  const state = game({ natureEnergy: 30 });
  const before = passed(state, 19);
  assert.deepEqual(campOf(before).stop, ENERGY);
  assert.equal(campOf(before).current, null);
  assert.deepEqual(campOf(passed(state, 20)).current?.action, LANTERN);
});

// Catches minutes of a stop of this kind lost or split in the line of an absence, and a making that
// ended in nothing counted as made.
test("the line of an absence holds the minutes without energy and nothing made", () => {
  assert.deepEqual(passed(game({ natureEnergy: 30 }), 5).camp.report, [
    {
      characterId: 1,
      minutes: 5,
      made: {},
      practice: {},
      stops: [{ stop: ENERGY, minutes: 5 }],
    },
  ]);
  const failing = game({ natureEnergy: 0, current: under(LANTERN, 10, 3) });
  assert.deepEqual(passed(failing, 4).camp.report[0].made, {});
  assert.deepEqual(passed(failing, 4).camp.report[0].practice, {});
  assert.deepEqual(passed(failing, 4).camp.report[0].stops, [
    { stop: ENERGY, minutes: 4 },
  ]);
});
