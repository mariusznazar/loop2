// Carried programs decide as before (D-206, D-549). A save of version 33 holds programs with every
// kind of condition of that version, in a rule, in a bracket and as a group's condition. After the
// carrying they are picked from in a manual map run and in an earning loop started with them, since
// the carried game ends the run and the loops under way (D-546). The expected picks follow from the
// meaning each kind had in version 33, which the situations below spell out: „below the number” for
// the kinds named „…Below”, „at least the number” for `itemAtLeast`, no campfire on the tile for
// `awayFromCampfire`, an empty slot for `emptyPlace`, and fewer minutes than the number to the
// first possible attack for `attackPossibleWithin`.
import assert from "node:assert/strict";
import { test } from "node:test";
import { carriedSave } from "../../dist/browser/sim/carried-save.js";
import {
  advanceMinutes,
  programOf,
  send,
} from "../../dist/browser/sim/game.js";
import { neighbours, sameHex } from "../../dist/browser/sim/hex.js";
import { advanceLoopRun, startLoop } from "../../dist/browser/sim/loop.js";
import { chooseCombatRule } from "../../dist/browser/sim/program.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import { suppressedOn } from "../../dist/browser/sim/surroundings.js";
import { DOCUMENT_OF_33 } from "./carried-document-33.mjs";
import "./rare-attack-fixture.mjs";

/** The real moment of the carrying, after the save of the document. */
const NOW = 1_760_000_100_000;
/** A map with attacks, which the character of the document has completed for the earning loop. */
const MAP = "forestDeep";
const ALA = 1;

/** The conditions of version 33 in the shape that version wrote, `always` last. */
const OLD_CONDITIONS = [
  { kind: "hereBelow", resource: "berry", value: 1 },
  { kind: "temperatureBelow", value: 35.5 },
  { kind: "satietyBelow", value: 35 },
  { kind: "natureEnergyBelow", value: 30 },
  { kind: "itemBelow", item: "berry", value: 3 },
  { kind: "itemAtLeast", item: "stick", value: 4 },
  { kind: "campfireLeftBelow", value: 20 },
  { kind: "healthBelow", value: 40 },
  { kind: "opponentHealthBelow", value: 50 },
  { kind: "awayFromCampfire" },
  { kind: "emptyPlace", place: "pocket" },
  { kind: "attackPossibleWithin", value: 40 },
  { kind: "always" },
];

/** The kind of the rule numbered `id`, the rules standing in the order of `OLD_CONDITIONS`. */
const kindOfRule = (id) => OLD_CONDITIONS[id - 1].kind;

/** A rule that wanders, or kicks for the condition that only a fight can meet. */
const rule = (id, condition) => ({
  id,
  condition,
  action: {
    kind: kindOfRule(id) === "opponentHealthBelow" ? "kick" : "wander",
  },
});

const group = (id, condition, rules) => ({
  id,
  name: `Grupa ${id}`,
  condition,
  rules,
});

const program = (groups) => ({
  groups,
  nextGroupId: groups.length + 1,
  nextRuleId: OLD_CONDITIONS.length + 1,
  tripPlan: { take: [], bring: [] },
});

const ALWAYS = { kind: "always" };
const bracketed = (condition) => ({
  connective: "all",
  parts: [ALWAYS, { connective: "any", parts: [condition] }],
});

/** The three places a condition can stand in, each a program whose rule `n` asks the condition `n`. */
const PROGRAMS = {
  "w regule": program([
    group(
      1,
      ALWAYS,
      OLD_CONDITIONS.map((condition, at) => rule(at + 1, condition)),
    ),
  ]),
  "w nawiasie": program([
    group(
      1,
      ALWAYS,
      OLD_CONDITIONS.map((condition, at) => rule(at + 1, bracketed(condition))),
    ),
  ]),
  "w grupie": program(
    OLD_CONDITIONS.map((condition, at) =>
      group(at + 1, condition, [rule(at + 1, ALWAYS)]),
    ),
  ),
};

/** The document of version 33 with the three programs beside its own, and `MAP` completed by Ala. */
function document() {
  const copy = structuredClone(DOCUMENT_OF_33);
  const { game } = copy;
  for (const [name, content] of Object.entries(PROGRAMS))
    game.programs.push({
      id: game.nextProgramId++,
      name,
      kind: "map",
      program: structuredClone(content),
      contentRevision: 0,
    });
  game.solvedMaps.push(MAP);
  game.team.characters[0].completedMaps.push(MAP);
  game.understanding.conditions = OLD_CONDITIONS.map((each) => each.kind);
  return copy;
}

function carried(saved) {
  const answer = carriedSave(saved, NOW);
  assert.equal(answer.kind, "carried");
  const loaded = loadSavedGame(savedGame(answer.state));
  assert.equal(loaded.ok, true, loaded.ok ? "" : loaded.reason);
  return answer;
}

/** A map run one minute before its next pick, in which no condition but „Zawsze” holds. */
function neutral(run) {
  const here = run.character.at;
  const backpack = Object.fromEntries(
    Object.keys(run.character.backpack).map((item) => [item, 0]),
  );
  const pockets = (value) => ({
    pocket1: value,
    pocket2: value,
    pocket3: value,
  });
  return {
    ...run,
    tiles: run.tiles.map((tile) =>
      sameHex(tile.at, here)
        ? { ...tile, revealed: true, stock: { berry: 1 } }
        : tile,
    ),
    campfires: [{ at: here, minutesLeft: 100 }],
    body: { temperature: 37, satiety: 80, health: 100 },
    natureEnergy: 80,
    attackCooldownStart: run.minute,
    current: {
      activity: { kind: "wait" },
      endMinute: run.minute + 1,
      stepTo: null,
    },
    character: {
      ...run.character,
      backpack: { ...backpack, berry: 3, stick: 3 },
      gear: { ...run.character.gear, ...pockets("bandage") },
      gearPieces: { ...run.character.gearPieces, ...pockets(null) },
    },
  };
}

const body = (change) => (run) => ({
  ...run,
  body: { ...run.body, ...change },
});

const holding = (pieces) => (run) => ({
  ...run,
  character: {
    ...run.character,
    backpack: { ...run.character.backpack, ...pieces },
  },
});

const campfireLeft = (minutesLeft) => (run) => ({
  ...run,
  campfires: [{ at: run.character.at, minutesLeft }],
});

/** The situations of a run: what changes in `neutral` and which kind then holds first. */
const SITUATIONS = [
  ["nothing but „Zawsze”", (run) => run, "always"],
  [
    "no berry on the tile",
    (run) => ({
      ...run,
      tiles: run.tiles.map((tile) =>
        sameHex(tile.at, run.character.at) ? { ...tile, stock: {} } : tile,
      ),
    }),
    "hereBelow",
  ],
  ["33 °C", body({ temperature: 33 }), "temperatureBelow"],
  ["satiety 10", body({ satiety: 10 }), "satietyBelow"],
  [
    "nature energy 5",
    (run) => ({ ...run, natureEnergy: 5 }),
    "natureEnergyBelow",
  ],
  ["2 berries", holding({ berry: 2 }), "itemBelow"],
  ["4 sticks", holding({ stick: 4 }), "itemAtLeast"],
  ["campfire with 5 minutes", campfireLeft(5), "campfireLeftBelow"],
  ["health 10", body({ health: 10 }), "healthBelow"],
  [
    "campfire on a neighbouring tile only",
    (run) => {
      const [beside] = neighbours(run.tiles, run.character.at);
      return {
        ...run,
        tiles: run.tiles.map((tile) =>
          sameHex(tile.at, beside.at) ? { ...tile, revealed: true } : tile,
        ),
        campfires: [{ at: beside.at, minutesLeft: 100 }],
      };
    },
    "awayFromCampfire",
  ],
  [
    "one empty pocket",
    (run) => ({
      ...run,
      character: {
        ...run.character,
        gear: { ...run.character.gear, pocket2: null },
      },
    }),
    "emptyPlace",
  ],
  [
    // A wolf of this map can first attack 181 minutes after the start of the quiet.
    "about 30 minutes to a possible attack",
    (run) => ({ ...run, attackCooldownStart: run.minute - 150 }),
    "attackPossibleWithin",
  ],
];

/** The two ways of going on a map, each giving the run and the program and passing one minute. */
const WAYS = {
  "a manual map run": {
    start: (state, programId) =>
      send(state, { mapId: MAP, characterId: ALA, programId }, NOW).state,
    run: (state) => state.run,
    withRun: (state, run) => ({ ...state, run: { ...state.run, ...run } }),
    program: (state) => state.run.copy.program,
    minute: (state) => advanceMinutes(state, 1).state,
  },
  "an earning loop": {
    start: (state, programId) => {
      const started = startLoop(
        state,
        { mapId: MAP, characterId: ALA, programId },
        NOW,
      ).state;
      assert.ok(started.loops[ALA], "precondition: the loop started");
      return started;
    },
    run: (state) => state.loops[ALA].run,
    withRun: (state, run) => ({
      ...state,
      loops: { ...state.loops, [ALA]: { ...state.loops[ALA], run } },
    }),
    program: (state) => state.loops[ALA].program,
    minute: (state) => advanceLoopRun(state, ALA, 1).state,
  },
};

for (const [wayName, way] of Object.entries(WAYS))
  for (const name of Object.keys(PROGRAMS))
    test(`a carried program with every condition of version 33 ${name} picks in ${wayName} as before`, () => {
      // decision: D-549 "A successor of a condition may name a direction beside the identifier that took its place, and the reader then takes the element as that condition in that direction."
      const { state, report } = carried(document());
      assert.deepEqual(report.lost, []);
      assert.equal(report.programsWithGone.includes(name), false, name);
      const { id } = state.programs.find((each) => each.name === name);
      const started = way.start(state, id);
      const ready = neutral(way.run(started));
      for (const [label, change, expected] of SITUATIONS) {
        const after = way.minute(way.withRun(started, change(ready)));
        const { activity } = way.run(after).current;
        assert.equal(
          activity.kind === "rule" ? kindOfRule(activity.ruleId) : null,
          expected,
          label,
        );
      }
      // In a fight no rule but the kick can act, and it is picked below the opponent's health alone.
      const picked = programOf(
        started,
        way.program(started),
        ALA,
        ready.character.skills,
        suppressedOn(MAP),
      );
      const inFight = (opponentHealth) => {
        const winner = chooseCombatRule(ready, picked, 100, opponentHealth);
        return winner && kindOfRule(winner.id);
      };
      assert.equal(inFight(49), "opponentHealthBelow");
      assert.equal(inFight(50), null);
    });

/** The conditions of version 33 but the two on the stock. */
const OTHERS = [
  "always",
  "hereBelow",
  "temperatureBelow",
  "satietyBelow",
  "natureEnergyBelow",
  "campfireLeftBelow",
  "healthBelow",
  "opponentHealthBelow",
  "awayFromCampfire",
  "emptyPlace",
  "attackPossibleWithin",
];

/** The conditions a player of version 33 knew, the two on the stock among them or not. */
const KNOWN_BEFORE = {
  "„Zapas poniżej” alone": [...OTHERS, "itemBelow"],
  "„Mam co najmniej” alone": [...OTHERS, "itemAtLeast"],
  both: [...OTHERS, "itemAtLeast", "itemBelow"],
};

for (const [label, conditions] of Object.entries(KNOWN_BEFORE))
  test(`a player of version 33 who knew ${label} knows „Zapas” once and keeps every other condition`, () => {
    // decision: D-549 "A successor of a condition may name a direction beside the identifier that took its place, and the reader then takes the element as that condition in that direction."
    const saved = structuredClone(DOCUMENT_OF_33);
    saved.game.understanding.conditions = [...conditions];
    const { state, report } = carried(saved);
    assert.deepEqual(report.lost, []);
    // The carrying adds „Przeciwnik szykuje” and „Wytrzymałość”, which an attack of the creature held
    // proves (D-548).
    assert.deepEqual(
      [...state.understanding.conditions].sort(),
      [...OTHERS, "itemBelow", "opponentPrepares", "staminaBelow"].sort(),
    );
  });
