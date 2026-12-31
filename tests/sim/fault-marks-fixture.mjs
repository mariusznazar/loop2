// The game states the tests of the fault marks share: Ala sent with a program whose rules have a fault.
import assert from "node:assert/strict";
import {
  createCharacter,
  send,
  setPaused,
  withSaveTime,
} from "../../dist/browser/sim/game.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import { newKnowingGame, withEdgeSolved } from "./understanding-fixture.mjs";

export const REAL_MS = 1_760_000_000_000;
export const SENT = { mapId: "forestEdge", characterId: 1 };

export const ALWAYS = { kind: "always" };
export const EXPLORE = { kind: "explore" };
export const WANDER = { kind: "wander" };
export const PATROL = { kind: "patrol", resource: "stick" };
export const GATHER = { kind: "gather", resource: "stick" };

export const rule = (id, action, condition = ALWAYS) => ({
  id,
  condition,
  action,
});

export const gatherBelow = (id, value) =>
  rule(id, GATHER, { kind: "itemBelow", item: "stick", value });

/** A condition no backpack fulfils: fewer than 4 sticks and at least 6 at once. */
export const CONTRADICTORY = {
  connective: "all",
  parts: [
    { kind: "itemBelow", item: "stick", value: 4 },
    { kind: "itemBelow", item: "stick", value: 6, opposite: true },
  ],
};

export function programOf(...rules) {
  return {
    groups: [{ id: 1, name: "Program", condition: ALWAYS, rules }],
    tripPlan: { take: [], bring: [] },
    nextGroupId: 2,
    nextRuleId: Math.max(0, ...rules.map((one) => one.id)) + 1,
  };
}

/** „Zawsze → Wędruj” above „Zawsze → Eksploruj”, which it covers and which could start at once. */
export const COVERED = programOf(rule(1, WANDER), rule(2, EXPLORE));

/** A rule that asks for 6 sticks over a gathering that stops below 4. */
export const THRESHOLD = programOf(
  gatherBelow(1, 4),
  rule(2, EXPLORE, {
    kind: "itemBelow",
    item: "stick",
    value: 6,
    opposite: true,
  }),
  rule(3, EXPLORE),
  rule(4, WANDER),
);

/** Ala created, the program of the list holding `program`; `skills` replace hers where given. */
export function ready(program, skills) {
  const state = createCharacter(withEdgeSolved(newKnowingGame()), "Ala").state;
  const [character] = state.team.characters;
  return {
    ...state,
    programs: [{ ...state.programs[0], program }],
    team: {
      ...state.team,
      characters: [
        { ...character, skills: { ...character.skills, ...skills } },
      ],
    },
  };
}

export function sent(program, skills, ids = SENT) {
  return send(ready(program, skills), ids, REAL_MS).state;
}

/** Ala, a cook as the dressing asks, sent to a map where a wolf attacks. */
export function toWolves(program) {
  const state = ready(program);
  const [ala] = state.team.characters;
  return send(
    {
      ...state,
      solvedMaps: ["forestDeep", ...state.solvedMaps],
      team: { ...state.team, characters: [{ ...ala, archetypeId: "cook" }] },
    },
    { ...SENT, mapId: "forestPack" },
    REAL_MS,
  ).state;
}

/** `state` with `count` sticks in the backpack of its map run. */
export function withSticks(state, count) {
  const { run } = state;
  const backpack = { ...run.character.backpack, stick: count };
  return {
    ...state,
    run: { ...run, character: { ...run.character, backpack } },
  };
}

/** A character who dies in the next game minute. */
export function dying(state) {
  const body = { temperature: 30, satiety: 0, health: 0.01 };
  return { ...state, run: { ...state.run, body } };
}

export const marks = (state) => state.ruleFaults.rules;

/** The strict load takes the state and gives back its faults as they were (D-386). */
export function assertLoads(state) {
  const paused =
    state.run && !state.run.death && !state.run.completion
      ? setPaused(state, true).state
      : state;
  const document = savedGame(withSaveTime(paused, REAL_MS + 60_000));
  const loaded = loadSavedGame(JSON.parse(JSON.stringify(document)));
  assert.equal(loaded.ok, true, "the strict load takes the state");
  assert.deepEqual(loaded.state.ruleFaults, state.ruleFaults);
  return loaded.state;
}
