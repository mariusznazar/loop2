// What the tests of a journey share: a game that knows everything, with a mage „Ala” of number 1 and a
// mage „Ola” of number 2, the program Ala goes with, and a journey put where a test needs it.
import { LANDS } from "../../dist/browser/sim/data/lands.js";
import { createCharacter, setProgram } from "../../dist/browser/sim/game.js";
import {
  advanceJourney,
  setJourneyPaused,
  startJourney,
} from "../../dist/browser/sim/journey.js";
import { newJourneyWorld } from "../../dist/browser/sim/journey-world.js";
import { programFromRules } from "./program-fixture.mjs";
import { completedByAll, newKnowingGame } from "./understanding-fixture.mjs";

/** A real moment, in milliseconds, at which the journeys of the tests start. */
export const T = 1_760_000_000_000;

export const ALWAYS = { kind: "always" };
export const rule = (condition, action) => ({ condition, action });
export const always = (action) => rule(ALWAYS, action);

/** A map program of `rules` with the lists „Zabierz” and „Wynieś” given. */
export const tripProgram = (tripPlan, ...rules) => ({
  ...programFromRules(...rules),
  tripPlan: { take: [], bring: [], ...tripPlan },
});

/** The game at the camp whose first program is `program`; `chest` counts the pieces of the chest. */
export function atCamp(program, chest = {}) {
  let state = setProgram(newKnowingGame(), program).state;
  state = createCharacter(state, "Ala", "elementalMage").state;
  state = createCharacter(state, "Ola", "elementalMage").state;
  state = completedByAll({
    ...state,
    solvedMaps: ["forestEdge", "forest", "forestDeep"],
  });
  return {
    ...state,
    team: { ...state.team, chest: { pieces: { ...chest } } },
  };
}

/** `state` with each character's trained skills, so that a death takes a use of the resurrection. */
export function practised(state) {
  const characters = state.team.characters.map((character) => ({
    ...character,
    skills: Object.fromEntries(
      Object.entries(character.skills).map(([id, skill]) => [
        id,
        { ...skill, practice: 50 },
      ]),
    ),
  }));
  return { ...state, team: { ...state.team, characters } };
}

export const setOff = (state, realMs = T, characterId = 1) =>
  startJourney(state, { characterId }, realMs).state;

/** `state` with its journey changed by `change`. */
export const withJourney = (state, change) => ({
  ...state,
  journey: { ...state.journey, ...change },
});

/**
 * `state` with its character on the tile `at` of the world of `seed`, in the last minute of the step
 * onto `to`, which it enters in the next minute.
 */
export function aboutToEnter(state, seed, at, to) {
  const { minute, character } = state.journey;
  return withJourney(state, {
    seed,
    world: newJourneyWorld(seed),
    character: { ...character, at },
    current: {
      activity: { kind: "rule", ruleId: 1, action: { kind: "wander" } },
      startMinute: minute - 4,
      endMinute: minute + 1,
      stepTo: to,
    },
  });
}

/**
 * The journey minute by minute to its end, going on after each pause of a discovery: every state from
 * the one given, and all the events.
 */
export function toItsEnd(state, limit = 3000) {
  const states = [state];
  const events = [];
  while (states.length <= limit) {
    const { journey } = states.at(-1);
    if (journey.death || journey.completion) break;
    const going = setJourneyPaused(states.at(-1), false).state;
    const passed = advanceJourney(going, 1);
    states.push(passed.state);
    events.push(...passed.events);
  }
  return { states, events, last: states.at(-1) };
}

/**
 * Nobody attacks on a journey until the test `t` ends, for a test of what a journey does between fights.
 */
export function nobodyAttacks(t) {
  const kept = Object.values(LANDS).map((land) => [land, land.attackers]);
  for (const [land] of kept) land.attackers = [];
  t.after(() => {
    for (const [land, attackers] of kept) land.attackers = attackers;
  });
}
