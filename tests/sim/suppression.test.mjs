// The character skills a map suppresses (D-120): on a map whose data list a skill as suppressed the
// character in a map run there uses neither its actions nor its branches, as if the skill did not stand
// among the predispositions of its archetype, and a rule with such an action is passed over and stays in
// the program (D-126). A discovery is made there as on any other map (D-119). Martwa strefa suppresses
// every spell tree of the mage and „Zaklinanie przedmiotów”; Las — jar, which opens it, suppresses none.
import assert from "node:assert/strict";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import {
  advanceMinutes,
  createCharacter,
  newGame,
  programOf,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { judgeOnSeeds } from "../../dist/browser/sim/judging.js";
import { startLoop } from "../../dist/browser/sim/loop.js";
import { suppressedOn } from "../../dist/browser/sim/surroundings.js";
import {
  editorRepertoire,
  knownRepertoire,
  newUnderstanding,
} from "../../dist/browser/sim/understanding.js";
import { programFromRules } from "./program-fixture.mjs";
import { fullUnderstanding, completedByAll } from "./understanding-fixture.mjs";

const REAL_MS = 1760000000000;
const ALWAYS = { kind: "always" };
const rule = (kind) => ({ condition: ALWAYS, action: { kind } });
const HEALTHY = { temperature: 37, satiety: 100, health: 100 };
const DEAD_ZONE = "deadZone";
const RAVINE = "forestRavine";
/** The maps that open Las — jar and Martwa strefa, and Martwa strefa itself, which an earning loop needs solved. */
const SOLVED = ["forestPack", RAVINE, DEAD_ZONE];
/** The actions of the eight spell trees of the mage (D-150), „Zawierucha” among them, and of enchanting. */
const SPELL_ACTIONS = [
  "lightCampfire",
  "lightItem",
  "wrap",
  "spark",
  "gust",
  "gale",
  "sense",
  "renew",
  "ember",
  "frost",
  "enchantFlame",
  "enchantEmber",
  "enchantFrost",
  "enchantWarmth",
];
/** The skills with the bought branch „Zawierucha”: 30 practice give the 3 points it costs. */
const GALE = { gustSpell: { practice: 30, ranks: { galeOpening: 1 } } };
/** The branches that open „Zaklnij — Żar” and „Zaklnij — Szron”, bought. */
const ENCHANTER = {
  enchanting: { practice: 100, ranks: { weaponEmber: 1, weaponFrost: 1 } },
};
/** The actions of `SPELL_ACTIONS` that a bought branch opens. */
const BRANCH_ACTIONS = ["gale", "enchantEmber", "enchantFrost"];

/**
 * A game of one character, „Ala”, with the Understanding given, the program given as the one it goes
 * with, and the maps of `SOLVED` solved; the skills of `skills` laid over those of a new character.
 */
function ready(program, { understanding = fullUnderstanding(), skills } = {}) {
  let state = { ...newGame(), understanding, solvedMaps: [...SOLVED] };
  state = setProgram(state, program).state;
  state = completedByAll(createCharacter(state, "Ala").state);
  if (!skills) return state;
  const [character] = state.team.characters;
  return {
    ...state,
    team: {
      ...state.team,
      characters: [
        { ...character, skills: { ...character.skills, ...skills } },
      ],
    },
  };
}

const sentTo = (state, mapId) =>
  send(state, { mapId, characterId: 1 }, REAL_MS).state;

/** The kinds of the rules of the first group of a program, in order. */
const ruleKinds = (program) =>
  program.groups[0].rules.map((each) => each.action.kind);

/**
 * The game sent to `mapId` and stood at the minute 181 of an attack of the wolf, whose turns resolve
 * in the minute 186, the character healthy and holding 100 nature energy.
 */
function fighting(state, mapId) {
  const sent = sentTo(state, mapId);
  const activeCombat = {
    creatureId: "wolf",
    attackMinute: 181,
    resolveMinute: 186,
  };
  return {
    ...sent,
    run: {
      ...sent.run,
      minute: 181,
      body: HEALTHY,
      natureEnergy: 100,
      current: null,
      activeCombat,
      lastCombat: { ...activeCombat, result: null },
    },
  };
}

/** The actions of the character in the turns of the fight `fighting` stood the game at. */
function characterTurns(state) {
  const { run } = advanceMinutes(state, 5).state;
  assert.ok(run.lastCombat?.result, "precondition: the turns resolved");
  return run.lastCombat.result.exchanges.map(
    (exchange) => exchange.characterAction?.action.kind ?? null,
  );
}

test("precondition: Martwa strefa suppresses every spell tree of the mage and enchanting, and Las — jar suppresses none", () => {
  assert.deepEqual([...MAPS.deadZone.suppresses].sort(), [
    "emberSpell",
    "enchanting",
    "flameSpell",
    "frostSpell",
    "gustSpell",
    "renewSpell",
    "senseSpell",
    "sparkSpell",
    "wrapSpell",
  ]);
  assert.equal(MAPS.forestRavine.suppresses, undefined);
});

test("on Martwa strefa the pick passes over a rule „Otul” for the next rule and the copy keeps it, while on Las — jar the same rule is carried out", () => {
  // decision: D-120 "On a map whose data list a character skill as suppressed, a character in a map run there uses neither the actions of that skill nor its branches, though it has them, as if the skill did not stand among the predispositions of its archetype, and a program rule with such an action is passed over as a rule outside the repertoire (D-126)."
  // decision: D-126 "The simulation passes over a program rule whose condition, action or the target of either lies outside the character's repertoire to the next program rule, as over a program rule whose action cannot be carried out in that game minute, and the program rule stays in the program."
  const state = ready(programFromRules(rule("wrap"), rule("explore")));

  const onDeadZone = sentTo(state, DEAD_ZONE);
  const onRavine = sentTo(state, RAVINE);

  assert.equal(onDeadZone.run.current.activity.action.kind, "explore");
  assert.equal(onRavine.run.current.activity.action.kind, "wrap");
  const later = advanceMinutes(onDeadZone, 60).state;
  assert.equal(later.run.minutesByAction.wrap, 0);
  assert.deepEqual(ruleKinds(later.run.copy.program), ["wrap", "explore"]);
  assert.deepEqual(ruleKinds(later.programs[0].program), ["wrap", "explore"]);
});

test("on Martwa strefa the turn of a fight passes over a rule „Iskra” for the next rule, while on Las — jar the same rule is carried out", () => {
  // decision: D-120 "On a map whose data list a character skill as suppressed, a character in a map run there uses neither the actions of that skill nor its branches, though it has them, as if the skill did not stand among the predispositions of its archetype, and a program rule with such an action is passed over as a rule outside the repertoire (D-126)."
  const state = ready(programFromRules(rule("spark"), rule("kick")));

  const onDeadZone = characterTurns(fighting(state, DEAD_ZONE));
  const onRavine = characterTurns(fighting(state, RAVINE));

  assert.equal(onDeadZone[0], "kick");
  assert.ok(!onDeadZone.includes("spark"));
  assert.equal(onRavine[0], "spark");
});

test("on Martwa strefa a character that bought „Zawierucha” passes over its rule in a fight, and on Las — jar carries it out", () => {
  // decision: D-120 "On a map whose data list a character skill as suppressed, a character in a map run there uses neither the actions of that skill nor its branches, though it has them, as if the skill did not stand among the predispositions of its archetype, and a program rule with such an action is passed over as a rule outside the repertoire (D-126)."
  const state = ready(programFromRules(rule("gale"), rule("kick")), {
    skills: GALE,
  });

  const onDeadZone = characterTurns(fighting(state, DEAD_ZONE));
  const onRavine = characterTurns(fighting(state, RAVINE));

  assert.ok(!onDeadZone.includes("gale"));
  assert.equal(onRavine[0], "gale");
});

test("on Martwa strefa a mage passes over its rules „Żar” and „Szron” in a fight, and on Las — jar carries them out", () => {
  // decision: D-120 "On a map whose data list a character skill as suppressed, a character in a map run there uses neither the actions of that skill nor its branches, though it has them, as if the skill did not stand among the predispositions of its archetype, and a program rule with such an action is passed over as a rule outside the repertoire (D-126)."
  const state = ready(
    programFromRules(rule("frost"), rule("ember"), rule("kick")),
  );

  const onDeadZone = characterTurns(fighting(state, DEAD_ZONE));
  const onRavine = characterTurns(fighting(state, RAVINE));

  assert.ok(!onDeadZone.includes("frost"));
  assert.ok(!onDeadZone.includes("ember"));
  assert.deepEqual(onRavine.slice(0, 2), ["frost", "ember"]);
});

test("the repertoire in a map run on Martwa strefa holds no action of a spell tree, while on Las — jar it holds them all and outside a map run every one that no branch opens", () => {
  // decision: D-120 "On a map whose data list a character skill as suppressed, a character in a map run there uses neither the actions of that skill nor its branches, though it has them, as if the skill did not stand among the predispositions of its archetype, and a program rule with such an action is passed over as a rule outside the repertoire (D-126)."
  const state = ready(programFromRules(rule("explore")), {
    skills: { ...GALE, ...ENCHANTER },
  });

  const onDeadZone = editorRepertoire(sentTo(state, DEAD_ZONE)).actions;
  const onRavine = editorRepertoire(sentTo(state, RAVINE)).actions;
  const outside = editorRepertoire(state).actions;

  for (const kind of SPELL_ACTIONS) {
    assert.ok(!onDeadZone.includes(kind), `${kind} on Martwa strefa`);
    assert.ok(onRavine.includes(kind), `${kind} on Las — jar`);
    // Outside a map run the editor offers no action of a branch, „Zawierucha” among them (D-120).
    if (!BRANCH_ACTIONS.includes(kind))
      assert.ok(outside.includes(kind), `${kind} outside a map run`);
  }
  assert.ok(onDeadZone.includes("kick"));
  assert.ok(onDeadZone.includes("explore"));
});

test("the knowledge the editor shows in a map run on Martwa strefa still holds the actions of the spell trees", () => {
  const sent = sentTo(ready(programFromRules(rule("explore"))), DEAD_ZONE);

  const known = knownRepertoire(sent).actions;

  for (const kind of SPELL_ACTIONS) assert.ok(known.includes(kind), kind);
});

test("the program reduced for a character without a map is reduced as before, and with Martwa strefa leaves out the rule of a spell", () => {
  const state = ready(programFromRules(rule("spark"), rule("kick")));
  const [character] = state.team.characters;
  const program = state.programs[0].program;

  const without = programOf(state, program, 1, character.skills);
  const reducedOn = (mapId) =>
    programOf(state, program, 1, character.skills, suppressedOn(mapId));
  const onDeadZone = reducedOn(DEAD_ZONE);
  const onRavine = reducedOn(RAVINE);

  assert.deepEqual(ruleKinds(without), ["spark", "kick"]);
  assert.deepEqual(ruleKinds(onDeadZone), ["kick"]);
  assert.deepEqual(ruleKinds(onRavine), ["spark", "kick"]);
});

test("the first map run of an earning loop on Martwa strefa passes over a rule „Otul”, and on Las — jar carries it out", () => {
  // decision: D-120 "On a map whose data list a character skill as suppressed, a character in a map run there uses neither the actions of that skill nor its branches, though it has them, as if the skill did not stand among the predispositions of its archetype, and a program rule with such an action is passed over as a rule outside the repertoire (D-126)."
  const state = ready(programFromRules(rule("wrap"), rule("explore")));

  const onDeadZone = startLoop(
    state,
    { mapId: DEAD_ZONE, characterId: 1 },
    REAL_MS,
  ).state;
  const onRavine = startLoop(
    state,
    { mapId: RAVINE, characterId: 1 },
    REAL_MS,
  ).state;

  assert.equal(onDeadZone.loops[1].run.current.activity.action.kind, "explore");
  assert.equal(onRavine.loops[1].run.current.activity.action.kind, "wrap");
});

test("a judging on Martwa strefa of a program with a rule „Iskra” first gives what the same program without it gives, and on Las — jar it does not", () => {
  // decision: D-120 "On a map whose data list a character skill as suppressed, a character in a map run there uses neither the actions of that skill nor its branches, though it has them, as if the skill did not stand among the predispositions of its archetype, and a program rule with such an action is passed over as a rule outside the repertoire (D-126)."
  const withSpark = programFromRules(
    rule("spark"),
    rule("kick"),
    rule("explore"),
  );
  // The same rules „Kopnij” and „Eksploruj”, with the same identities, and no rule „Iskra” before them.
  const withoutSpark = {
    ...withSpark,
    groups: [
      { ...withSpark.groups[0], rules: withSpark.groups[0].rules.slice(1) },
    ],
  };
  const judged = (program, mapId) =>
    judgeOnSeeds(ready(program), { mapId, characterId: 1, programId: 1 });

  assert.notDeepEqual(
    judged(withSpark, RAVINE),
    judged(withoutSpark, RAVINE),
    "precondition: on Las — jar the rule „Iskra” changes the map runs",
  );
  assert.deepEqual(
    judged(withSpark, DEAD_ZONE),
    judged(withoutSpark, DEAD_ZONE),
  );
});

test("a discovery is made on Martwa strefa: the first exploration there reveals „Wyczuj” and its tree, which the character knows and does not use there", () => {
  // decision: D-119 "The Understanding belongs to the player and is one for all characters, and what any character discovers enters it for every character."
  const state = ready(programFromRules(rule("explore")), {
    understanding: newUnderstanding(),
  });
  const sent = sentTo(state, DEAD_ZONE);
  assert.ok(
    !sent.understanding.actions.includes("sense"),
    "precondition: a new game does not know „Wyczuj”",
  );

  const { state: found, events } = advanceMinutes(sent, 100);

  const discovered = events.find((event) => event.kind === "discovered");
  assert.ok(discovered, "a discovery was made");
  assert.ok(discovered.actions.includes("sense"));
  assert.ok(discovered.trees.includes("senseSpell"));
  assert.ok(found.understanding.actions.includes("sense"));
  assert.ok(found.understanding.trees.includes("senseSpell"));
  assert.ok(knownRepertoire(found).actions.includes("sense"));
  assert.ok(!editorRepertoire(found).actions.includes("sense"));
});
