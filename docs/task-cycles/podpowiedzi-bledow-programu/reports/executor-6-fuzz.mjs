// Random sequences of the game's own acts: after each, the strict load takes the state and keeps its faults.
import {
  advanceMinutes,
  createCharacter,
  end,
  passRealTime,
  restart,
  send,
  setPace,
  setPaused,
  setProgram,
  settleCompletion,
  settleDeath,
  withSaveTime,
} from "../../dist/browser/sim/game.js";
import {
  createProgram,
  deleteProgram,
  discardCopyChanges,
  editProgram,
  switchProgram,
} from "../../dist/browser/sim/programs.js";
import { resetByScope } from "../../dist/browser/sim/reset-scope.js";
import { buyBranch, takeBackBranch } from "../../dist/browser/sim/skills.js";
import { writeFirstRule } from "../../dist/browser/sim/tutorial.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import {
  newKnowingGame,
  withEdgeSolved,
} from "../../tests/sim/understanding-fixture.mjs";

let seed = 1;
const random = (n) => {
  seed = (seed * 48271) % 2147483647;
  return seed % n;
};
const pick = (list) => list[random(list.length)];
const ALWAYS = { kind: "always" };
const CONDITIONS = [
  ALWAYS,
  ALWAYS,
  { kind: "itemBelow", item: "stick", value: 4 },
  { kind: "itemBelow", item: "stick", value: 0 },
  { kind: "itemAtLeast", item: "stick", value: 6 },
  { kind: "satietyBelow", value: 100 },
  {
    connective: "all",
    parts: [
      { kind: "itemBelow", item: "stick", value: 4 },
      { kind: "itemAtLeast", item: "stick", value: 6 },
    ],
  },
];
const ACTIONS = [
  { kind: "wander" },
  { kind: "explore" },
  { kind: "gather", resource: "stick" },
  { kind: "patrol", resource: "stick" },
  { kind: "craftCampfire" },
];

function randomProgram(previous) {
  let next = previous?.nextRuleId ?? 1;
  const old = previous?.groups[0].rules ?? [];
  const rules = old.filter(() => random(4) !== 0);
  while (rules.length < 1 + random(4))
    rules.splice(random(rules.length + 1), 0, {
      id: next++,
      condition: pick(CONDITIONS),
      action: pick(ACTIONS),
    });
  return {
    groups: [
      { id: 1, name: "Program", condition: pick(CONDITIONS.slice(0, 3)), rules },
    ],
    tripPlan: {
      take: random(6) === 0 ? [{ item: "stick", count: 6 }] : [],
      bring: [],
    },
    nextGroupId: 2,
    nextRuleId: next,
  };
}

function start() {
  const state = createCharacter(
    withEdgeSolved(newKnowingGame()),
    "Ala",
  ).state;
  const [character] = state.team.characters;
  const skills = {
    ...character.skills,
    smallItemGathering: { practice: 100_000, ranks: {} },
  };
  return {
    ...state,
    team: { ...state.team, characters: [{ ...character, skills }] },
  };
}

const NOW = 1_760_000_000_000;
const ids = (s) => s.programs.map((p) => p.id);
const current = (s) =>
  s.run ? s.run.copy.program : s.programs[0].program;
const ACTS = {
  send: (s) =>
    s.run || !s.team.characters.length
      ? null
      : send(
          s,
          { mapId: pick(["forestEdge", "forest"]), characterId: 1, programId: pick(ids(s)) },
          NOW + random(1000),
        ).state,
  minutes: (s) => advanceMinutes(s, pick([1, 1, 3, 20, 200])).state,
  real: (s) => passRealTime(s, random(20_000)).state,
  pace: (s) => setPace(s, pick([1, 2, 4, 8, 16])).state,
  pause: (s) => setPaused(s, random(2) === 0).state,
  stock: (s) =>
    s.run && !s.run.death && !s.run.completion
      ? {
          ...s,
          run: {
            ...s.run,
            character: {
              ...s.run.character,
              backpack: { ...s.run.character.backpack, stick: random(8) },
            },
          },
        }
      : null,
  die: (s) =>
    s.run && !s.run.death && !s.run.completion && random(3) === 0
      ? settleDeath(
          advanceMinutes(
            { ...s, run: { ...s.run, body: { temperature: 30, satiety: 0, health: 0.01 } } },
            1,
          ).state,
          NOW,
        ).state
      : null,
  complete: (s) => settleCompletion(s, NOW).state,
  set: (s) => setProgram(s, randomProgram(current(s))).state,
  edit: (s) => {
    const saved = pick(s.programs);
    return editProgram(s, saved.id, randomProgram(saved.program)).state;
  },
  restart: (s) => (s.run ? restart(s).state : null),
  end: (s) => (s.run ? end(s).state : null),
  create: (s) => (s.programs.length < 3 ? createProgram(s).state : null),
  delete: (s) =>
    s.programs.length > 1 && random(3) === 0
      ? deleteProgram(s, pick(ids(s))).state
      : null,
  switch: (s) => {
    if (!s.run || s.run.death || s.run.completion) return null;
    const others = ids(s).filter((id) => id !== s.run.copy.programId);
    return others.length ? switchProgram(s, pick(others)).state : null;
  },
  discard: (s) => discardCopyChanges(s).state,
  first: (s) => writeFirstRule(s).state,
  buy: (s) => buyBranch(s, 1, pick(["fullHand", "patrol"])).state,
  back: (s) => takeBackBranch(s, 1, pick(["fullHand", "patrol"])).state,
  reset: (s) => {
    if (random(20) !== 0) return null;
    const scope = {
      characters: random(2) === 0,
      chest: random(2) === 0,
      maps: false,
      discoveries: false,
      programs: random(2) === 0,
    };
    if (!Object.values(scope).some(Boolean)) return null;
    const next = resetByScope(s, scope, NOW).state;
    return next.team.characters.length
      ? next
      : createCharacter(next, "Ala").state;
  },
};

let checked = 0;
let withEntries = 0;
let standing = 0;
const failures = [];
for (let round = 0; round < 400 && failures.length === 0; round += 1) {
  seed = 1000 + round;
  let state = start();
  state = editProgram(state, 1, randomProgram()).state;
  const trail = [];
  for (let step = 0; step < 80; step += 1) {
    const name = pick(Object.keys(ACTS));
    let next;
    try {
      next = ACTS[name](state);
    } catch (error) {
      if (/fault-marks|rule-faults/.test(error.stack)) {
        failures.push({ round, trail, name, error: error.stack });
        break;
      }
      continue;
    }
    if (next === null) continue;
    state = next;
    trail.push(name);
    const dead = state.run?.death && !state.run.deathSettlement;
    if (dead) state = settleDeath(state, NOW).state;
    const going = state.run && !state.run.death && !state.run.completion;
    const saved = going ? setPaused(state, true).state : state;
    const document = JSON.parse(
      JSON.stringify(savedGame(withSaveTime(saved, NOW + 100_000))),
    );
    const loaded = loadSavedGame(document);
    checked += 1;
    const count = Object.keys(state.ruleFaults.rules).length;
    if (count) withEntries += 1;
    if (Object.values(state.ruleFaults.rules).some((e) => e.waitedMs === 15000))
      standing += 1;
    const started = Object.keys(state.ruleFaults.rules).filter(
      (id) => (state.ruleCounts?.[id] ?? 0) > 0,
    );
    if (!loaded.ok || started.length) {
      failures.push({ round, trail: trail.slice(-8), ok: loaded.ok, started, faults: state.ruleFaults, counts: state.ruleCounts });
      break;
    }
  }
}
console.log(JSON.stringify({ checked, withEntries, standing, failures: failures.slice(0, 2) }, null, 1));
