// The reason a program rule shows when it cannot start (D-308, D-310, D-289): a rule whose action belongs
// to a character skill the map of the map run suppresses reads „wygaszone na tej mapie”, taken from the
// map of the run and not from the knowledge the editor shows, so a discovered action of such a skill never
// reads „jeszcze nieodkryte”; where a rule has several reasons, the first of „jeszcze nieodkryte: {name}”,
// „gałąź niewykupiona” and „wygaszone na tej mapie” stands.
import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import { test } from "node:test";
import {
  createCharacter,
  newGame,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { ruleSigns } from "../../dist/browser/sim/run-readouts.js";
import { SKILLS } from "../../dist/browser/sim/data/skills.js";
import { suppressedAction } from "../../dist/browser/sim/understanding.js";
import {
  suppressedHere,
  suppressedOn,
} from "../../dist/browser/sim/surroundings.js";
import { fullUnderstanding } from "./understanding-fixture.mjs";

const REAL_MS = 1760000000000;
const ALWAYS = { kind: "always" };
const NEVER = { kind: "hereBelow", resource: "stick", value: 0 };
const SATIETY = { kind: "satietyBelow", value: 50 };
const DEAD_ZONE = "deadZone";
const RAVINE = "forestRavine";
/** The maps that open Martwa strefa, which the game needs solved to send a character there (as in suppression.test). */
const SOLVED = ["forestPack", RAVINE, DEAD_ZONE];
/** The skills with the bought branch „Zawierucha”: 30 practice give the 3 points it costs. */
const GALE = { gustSpell: { practice: 30, ranks: { galeOpening: 1 } } };

const act = (kind) => ({ kind });
const rule = (id, condition, action) => ({ id, condition, action });
const group = (id, condition, rules) => ({
  id,
  name: `Group ${id}`,
  condition,
  rules,
});
const program = (...groups) => ({
  tripPlan: { take: [], bring: [] },
  nextGroupId: 100,
  nextRuleId: 1000,
  groups,
});

/** The understanding of a new game with the conditions and the actions named in `without` left out. */
function knowing(without = {}) {
  const known = fullUnderstanding();
  return {
    ...known,
    conditions: known.conditions.filter(
      (kind) => !(without.conditions ?? []).includes(kind),
    ),
    actions: known.actions.filter(
      (kind) => !(without.actions ?? []).includes(kind),
    ),
  };
}

/**
 * The game sent to `mapId` with the program `groups`: the character „Ala” of the mage, with the skills
 * `skills` laid over those of a new character, and the maps of `SOLVED` solved.
 */
function sentWith(mapId, groups, { understanding = knowing(), skills } = {}) {
  let state = { ...newGame(), understanding, solvedMaps: [...SOLVED] };
  state = setProgram(state, program(...groups)).state;
  state = createCharacter(state, "Ala").state;
  if (skills) {
    const [character] = state.team.characters;
    state = {
      ...state,
      team: {
        ...state.team,
        characters: [
          { ...character, skills: { ...character.skills, ...skills } },
        ],
      },
    };
  }
  return send(state, { mapId, characterId: 1 }, REAL_MS).state;
}

/** The reason the pick shows for the rule `id` of a sent game. */
function reasonOf(state, id) {
  return ruleSigns(state).judgement.rules[id].reason;
}

test("precondition: Martwa strefa suppresses the spell trees, and Las — jar suppresses none", () => {
  assert.equal(suppressedAction("gust", suppressedOn(DEAD_ZONE)), true);
  assert.equal(suppressedAction("gale", suppressedOn(DEAD_ZONE)), true);
  assert.equal(suppressedAction("gust", suppressedOn(RAVINE)), false);
  assert.equal(suppressedAction("gale", suppressedOn(RAVINE)), false);
});

test("an action kind is suppressed on a map by the skill its pairs name, and by no other", () => {
  // decision: D-120 "On a map whose data list a character skill as suppressed, a character in a map run there uses neither the actions of that skill nor its branches, though it has them, as if the skill did not stand among the predispositions of its archetype, and a program rule with such an action is passed over as a rule outside the repertoire (D-126)."
  assert.equal(suppressedAction("wander", suppressedOn(DEAD_ZONE)), false);
  assert.equal(suppressedAction("kick", suppressedOn(DEAD_ZONE)), false);
  assert.equal(suppressedAction("sense", suppressedOn(DEAD_ZONE)), true);
  assert.equal(suppressedAction("sense", suppressedHere(null)), false);
});

/** The mark in the address of a module of a copy of the built simulation. */
const OWN_COPY = "?own-copy";

/**
 * A copy of the built modules of the simulation for one case that changes the skill data: the files are
 * loaded again under an address with `OWN_COPY`, which every import of theirs takes on, down to the data
 * files, so the tables this copy reads are not the ones the other cases read.
 */
async function ownSimulation() {
  const hooks = registerHooks({
    resolve(specifier, context, nextResolve) {
      const resolved = nextResolve(specifier, context);
      return context.parentURL?.endsWith(OWN_COPY)
        ? { ...resolved, url: resolved.url + OWN_COPY }
        : resolved;
    },
  });
  try {
    const built = "../../dist/browser/sim";
    const skills = await import(`${built}/data/skills.js${OWN_COPY}`);
    const understanding = await import(`${built}/understanding.js${OWN_COPY}`);
    return { ...skills, ...understanding };
  } finally {
    hooks.deregister();
  }
}

// Catches a reason judged by the verb alone, which would read „wygaszone na tej mapie” at an action that
// another skill of the character grows too and the map therefore leaves in the repertoire.
test("an action that a skill the map does not suppress grows too is not suppressed there", async () => {
  // decision: D-120 "An archetype opens character skills, not actions: an action is open to a character when the character skill that its pair of verb and target grows is among the predispositions of the character's archetype"
  const own = await ownSimulation();
  assert.notEqual(
    own.SKILLS,
    SKILLS,
    "precondition: the case changes skill data of its own",
  );

  own.SKILLS.kicking.grownBy.push({ action: "spark" });

  assert.equal(own.suppressedAction("spark", suppressedOn(DEAD_ZONE)), false);
  assert.equal(own.suppressedAction("gust", suppressedOn(DEAD_ZONE)), true);
});

test("a discovered spell action of Martwa strefa, „Podmuch”, reads „wygaszone na tej mapie”", () => {
  // decision: D-308 "A rule whose action belongs to a character skill that the map of the map run suppresses (D-120) shows as a rule outside the repertoire, with the reason „wygaszone na tej mapie”."
  const state = sentWith(DEAD_ZONE, [
    group(1, ALWAYS, [rule(11, ALWAYS, act("gust"))]),
  ]);

  assert.equal(reasonOf(state, 11), "wygaszone na tej mapie");
});

test("„Zawierucha” on Martwa strefa with its branch not bought reads „gałąź niewykupiona”", () => {
  // decision: D-310 "A rule outside the repertoire for more than one of these causes names the first of „jeszcze nieodkryte: {name}”, „robi to {archetyp}”, „gałąź niewykupiona” and „wygaszone na tej mapie”, in that order."
  const state = sentWith(DEAD_ZONE, [
    group(1, ALWAYS, [rule(11, ALWAYS, act("gale"))]),
  ]);

  assert.equal(reasonOf(state, 11), "gałąź niewykupiona");
});

test("„Zawierucha” on Martwa strefa with its branch bought reads „wygaszone na tej mapie”", () => {
  // decision: D-308 "A rule whose action belongs to a character skill that the map of the map run suppresses (D-120) shows as a rule outside the repertoire, with the reason „wygaszone na tej mapie”."
  const state = sentWith(
    DEAD_ZONE,
    [group(1, ALWAYS, [rule(11, ALWAYS, act("gale"))])],
    { skills: GALE },
  );

  assert.equal(reasonOf(state, 11), "wygaszone na tej mapie");
});

test("on Martwa strefa a rule whose condition is undiscovered too reads „jeszcze nieodkryte” first, bought branch or not", () => {
  // decision: D-310 "A rule outside the repertoire for more than one of these causes names the first of „jeszcze nieodkryte: {name}”, „robi to {archetyp}”, „gałąź niewykupiona” and „wygaszone na tej mapie”, in that order."
  const understanding = knowing({ conditions: ["satietyBelow"] });
  const branchNotBought = sentWith(
    DEAD_ZONE,
    [group(1, ALWAYS, [rule(11, SATIETY, act("gale"))])],
    { understanding },
  );
  const branchBought = sentWith(
    DEAD_ZONE,
    [group(1, ALWAYS, [rule(11, SATIETY, act("gale"))])],
    { understanding, skills: GALE },
  );
  const spell = sentWith(
    DEAD_ZONE,
    [group(1, ALWAYS, [rule(11, SATIETY, act("gust"))])],
    { understanding },
  );

  assert.equal(reasonOf(branchNotBought, 11), "jeszcze nieodkryte: Sytość");
  assert.equal(reasonOf(branchBought, 11), "jeszcze nieodkryte: Sytość");
  assert.equal(reasonOf(spell, 11), "jeszcze nieodkryte: Sytość");
});

test("on Martwa strefa an action not yet discovered reads „jeszcze nieodkryte”, not „wygaszone na tej mapie”", () => {
  // decision: D-310 "A rule outside the repertoire for more than one of these causes names the first of „jeszcze nieodkryte: {name}”, „robi to {archetyp}”, „gałąź niewykupiona” and „wygaszone na tej mapie”, in that order."
  const understanding = knowing({ actions: ["gust"] });
  const state = sentWith(
    DEAD_ZONE,
    [group(1, ALWAYS, [rule(11, NEVER, act("gust"))])],
    { understanding },
  );

  assert.equal(reasonOf(state, 11), "jeszcze nieodkryte: Podmuch");
});

test("outside a suppressing map an undiscovered condition comes before a branch not bought: „jeszcze nieodkryte” first", () => {
  // decision: D-310 "A rule outside the repertoire for more than one of these causes names the first of „jeszcze nieodkryte: {name}”, „robi to {archetyp}”, „gałąź niewykupiona” and „wygaszone na tej mapie”, in that order."
  const understanding = knowing({ conditions: ["satietyBelow"] });
  const state = sentWith(
    RAVINE,
    [group(1, ALWAYS, [rule(11, SATIETY, act("gale"))])],
    { understanding },
  );

  assert.equal(reasonOf(state, 11), "jeszcze nieodkryte: Sytość");
});

test("outside a suppressing map a branch not bought with a known condition reads „gałąź niewykupiona”", () => {
  // decision: D-289 "The pick of the rule panel holds nothing undiscovered, and what is discovered but may not be picked stands greyed with its reason: a branch action the character of the map run has not bought, „gałąź niewykupiona”;"
  const state = sentWith(RAVINE, [
    group(1, ALWAYS, [rule(11, ALWAYS, act("gale"))]),
  ]);

  assert.equal(reasonOf(state, 11), "gałąź niewykupiona");
});
