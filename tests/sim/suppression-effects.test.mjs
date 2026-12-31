// The branches of a suppressed skill on its map (D-120): on Martwa strefa, which suppresses every spell
// tree of the mage, no bought branch of those trees changes anything, while on Las — jar, which
// suppresses nothing, the same character gets what each branch gives; the bought ranks stay as they are.
// A case of its own for each passive effect of a branch of the eight spell trees; „Zawierucha”, the one
// branch that opens an action, leaves the repertoire with its tree (`suppression.test.mjs`). The run of a
// map takes the program as it is given, so a case gives it a rule of a spell, which the game itself would
// pass over there, and what shows is what the run reads of the character's skills. Every number below is
// written out by hand from the data of the actions, the branches and the maps.
import assert from "node:assert/strict";
import { test } from "node:test";
import { resolveCombat } from "../../dist/browser/sim/combat.js";
import { clothingWarmthLeft } from "../../dist/browser/sim/enchanting.js";
import {
  newBackpack,
  newGear,
  newGearPieces,
} from "../../dist/browser/sim/character.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import {
  advanceMinutes,
  createCharacter,
  end,
  newGame,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import {
  newMapRun,
  pickActivity,
  stepMinute,
} from "../../dist/browser/sim/run.js";
import { programFromRules } from "./program-fixture.mjs";
import { fullUnderstanding } from "./understanding-fixture.mjs";

const REAL_MS = 1760000000000;
const DEAD_ZONE = "deadZone";
const RAVINE = "forestRavine";
const HEALTHY = { temperature: 37, satiety: 100, health: 100 };
const HERE = { q: 0, r: 0 };
const IDLE = programFromRules();
const rule = (action) => ({ condition: { kind: "always" }, action });
const LIGHT = { kind: "lightCampfire" };
const WRAP = { kind: "wrap" };
const SENSE_MOSS = { kind: "sense", resource: "moss" };
const RENEW_CLUB = { kind: "renew", item: "club" };
const MOSS = { moss: 2 };

/** The skills of one tree: the practice that gives the points its bought `ranks` cost, and those ranks. */
const bought = (tree, practice, ranks) => ({ [tree]: { practice, ranks } });
/** „Rozbłysk”: 70 practice of „Rzucanie czaru Iskra” give the 3 points it costs. */
const FLARE = bought("sparkSpell", 70, { firstBlow: 1 });

/** A tile at axial `q`, `r`, with its stock and its reveal. */
function tile(q, r, { revealed = true, stock = {} } = {}) {
  return {
    col: q + Math.floor(r / 2),
    row: r,
    at: { q, r },
    revealed,
    stepMinutes: 5,
    stock,
  };
}

/**
 * A map run of `mapId` at minute 0 whose character, of `skills`, stands on a revealed tile at HERE, with
 * the tiles `around` beside it, `natureEnergy`, a healthy body and the fields of `character` replaced.
 */
function standing(
  mapId,
  { skills, around = [], natureEnergy = 50, character = {}, fields = {} },
) {
  const { run } = newMapRun(
    MAPS[mapId],
    1,
    IDLE,
    { mapId, characterId: 1 },
    { skills },
  );
  return {
    ...run,
    tiles: [tile(0, 0), ...around],
    character: { ...run.character, at: HERE, ...character },
    body: HEALTHY,
    natureEnergy,
    ...fields,
  };
}

/** The activity the pick of `run` starts with a program of the one rule of `action`. */
const picked = (run, action) =>
  pickActivity(run, programFromRules(rule(action))).run.current;

/** The map run of `mapId` after the next game minute, in which `action`, under way, lands. */
function landed(mapId, run, action) {
  const current = {
    activity: { kind: "rule", ruleId: 1, action },
    startMinute: run.minute,
    endMinute: run.minute + 1,
    stepTo: null,
  };
  return stepMinute({ ...run, current }, MAPS[mapId], IDLE).run;
}

/** The first turn of a fight with a wolf in a map run of `mapId`, with a program of the one rule. */
function wolfFight(mapId, skills, action) {
  const run = standing(mapId, { skills, natureEnergy: 100 });
  return resolveCombat(run, "wolf", programFromRules(rule(action)));
}

// Catches the drain of „Rozbłysk” read from the bought branch whatever the map, and lost on a map that
// suppresses nothing.
test("„Iskra” of a character that bought „Rozbłysk” leaves the wolf its strength on Martwa strefa, and takes that of a defence on Las — jar", () => {
  // decision: D-120 "On a map whose data list a character skill as suppressed, a character in a map run there uses neither the actions of that skill nor its branches, though it has them, as if the skill did not stand among the predispositions of its archetype, and a program rule with such an action is passed over as a rule outside the repertoire (D-126)."
  const first = (mapId) =>
    wolfFight(mapId, FLARE, { kind: "spark" }).exchanges[0];
  const onDeadZone = first(DEAD_ZONE);
  const onRavine = first(RAVINE);

  assert.equal(onDeadZone.characterAction.reaction, null);
  assert.equal(onDeadZone.strengths.afterCharacter.creature, 30);
  assert.deepEqual(onRavine.characterAction.reaction, { kind: "drained" });
  assert.equal(onRavine.strengths.afterCharacter.creature, 0);
});

// Catches the skills as the map lets them act written back into the map run or into the team, so that a
// bought rank or the practice is lost by a fight or by the end of the map run.
test("the ranks bought in the tree of „Rozbłysk” stand as they were in the map run on Martwa strefa and after it ends", () => {
  // decision: D-120 "On a map whose data list a character skill as suppressed, a character in a map run there uses neither the actions of that skill nor its branches, though it has them"
  let state = {
    ...newGame(),
    understanding: fullUnderstanding(),
    solvedMaps: ["forestPack", RAVINE],
  };
  state = setProgram(state, programFromRules(rule({ kind: "kick" }))).state;
  state = createCharacter(state, "Ala").state;
  const [character] = state.team.characters;
  const skills = { ...character.skills, ...FLARE };
  state = {
    ...state,
    team: { ...state.team, characters: [{ ...character, skills }] },
  };
  const sent = send(state, { mapId: DEAD_ZONE, characterId: 1 }, REAL_MS).state;
  const activeCombat = {
    creatureId: "wolf",
    attackMinute: 181,
    resolveMinute: 186,
  };
  const attacked = {
    ...sent,
    run: {
      ...sent.run,
      minute: 181,
      body: HEALTHY,
      current: null,
      activeCombat,
      lastCombat: { ...activeCombat, result: null },
    },
  };

  const fought = advanceMinutes(attacked, 10).state;
  const ended = end(fought).state;

  assert.notEqual(
    fought.run.lastCombat.result,
    null,
    "precondition: the fight resolved",
  );
  assert.deepEqual(fought.run.character.skills.sparkSpell, {
    practice: 70,
    ranks: { firstBlow: 1 },
  });
  assert.equal(ended.run, null, "precondition: the map run ended");
  assert.deepEqual(ended.team.characters[0].skills.sparkSpell.ranks, {
    firstBlow: 1,
  });
});

// Catches the shorter lighting of „Szybka ręka” taken on a map that suppresses its tree.
test("„Szybka ręka” shortens no lighting of a campfire on Martwa strefa: 5 minutes there, 4 on Las — jar", () => {
  // decision: D-120 "On a map whose data list a character skill as suppressed, a character in a map run there uses neither the actions of that skill nor its branches, though it has them, as if the skill did not stand among the predispositions of its archetype, and a program rule with such an action is passed over as a rule outside the repertoire (D-126)."
  const skills = bought("flameSpell", 2, { quickHand: 1 });
  const minutes = (mapId) => {
    const run = standing(mapId, {
      skills,
      character: { backpack: { ...newBackpack(), stick: 5 } },
      fields: { campfires: [{ at: HERE, minutesLeft: 0 }] },
    });
    const current = picked(run, LIGHT);
    assert.equal(current.activity.action?.kind, "lightCampfire", mapId);
    return current.endMinute - current.startMinute;
  };

  assert.equal(minutes(DEAD_ZONE), 5);
  assert.equal(minutes(RAVINE), 4);
});

// Catches „Czysty płomień” sparing the sticks on a map that suppresses its tree, at the pick or at the
// landing.
test("„Czysty płomień” spares no stick on Martwa strefa: a lighting there needs 2 sticks and uses them, on Las — jar none", () => {
  // decision: D-120 "On a map whose data list a character skill as suppressed, a character in a map run there uses neither the actions of that skill nor its branches, though it has them, as if the skill did not stand among the predispositions of its archetype, and a program rule with such an action is passed over as a rule outside the repertoire (D-126)."
  const skills = bought("flameSpell", 14, { cleanFlame: 1 });
  const campfire = (mapId, sticks) =>
    standing(mapId, {
      skills,
      character: { backpack: { ...newBackpack(), stick: sticks } },
      fields: { campfires: [{ at: HERE, minutesLeft: 0 }] },
    });

  assert.equal(picked(campfire(DEAD_ZONE, 0), LIGHT).activity.kind, "wait");
  assert.equal(picked(campfire(RAVINE, 0), LIGHT).activity.kind, "rule");

  const onDeadZone = landed(DEAD_ZONE, campfire(DEAD_ZONE, 5), LIGHT);
  const onRavine = landed(RAVINE, campfire(RAVINE, 5), LIGHT);

  assert.equal(onDeadZone.character.backpack.stick, 3);
  assert.equal(onRavine.character.backpack.stick, 5);
  assert.deepEqual(onDeadZone.character.skills, skills);
});

// Catches the price of „Otul” lessened by „Tańsza otulina” on a map that suppresses its tree, at the
// pick or at the landing.
test("„Tańsza otulina” takes nothing off the price of „Otul” on Martwa strefa: 25 nature energy there, 20 on Las — jar", () => {
  // decision: D-120 "On a map whose data list a character skill as suppressed, a character in a map run there uses neither the actions of that skill nor its branches, though it has them, as if the skill did not stand among the predispositions of its archetype, and a program rule with such an action is passed over as a rule outside the repertoire (D-126)."
  const skills = bought("wrapSpell", 5, { cheaperWrap: 1 });
  const mage = (mapId, natureEnergy) =>
    standing(mapId, { skills, natureEnergy });

  assert.equal(picked(mage(DEAD_ZONE, 22), WRAP).activity.kind, "wait");
  assert.equal(picked(mage(RAVINE, 22), WRAP).activity.kind, "rule");

  const onDeadZone = landed(DEAD_ZONE, mage(DEAD_ZONE, 50), WRAP);
  const onRavine = landed(RAVINE, mage(RAVINE, 50), WRAP);

  assert.equal(onDeadZone.natureEnergy, 25.5, "50 + 0.5 − 25");
  assert.equal(onRavine.natureEnergy, 30.5, "50 + 0.5 − 20");
});

// Catches the minutes of „Dłuższa otulina” added on a map that suppresses its tree.
test("„Dłuższa otulina” adds no minute to an Otulina on Martwa strefa: 60 minutes there, 80 on Las — jar", () => {
  // decision: D-120 "On a map whose data list a character skill as suppressed, a character in a map run there uses neither the actions of that skill nor its branches, though it has them, as if the skill did not stand among the predispositions of its archetype, and a program rule with such an action is passed over as a rule outside the repertoire (D-126)."
  const skills = bought("wrapSpell", 5, { longerWrap: 1 });
  const after = (mapId) =>
    landed(mapId, standing(mapId, { skills }), WRAP).wrap;

  assert.deepEqual(after(DEAD_ZONE), { kind: "timed", minutesLeft: 60 });
  assert.deepEqual(after(RAVINE), { kind: "timed", minutesLeft: 80 });
});

// Catches an Otulina made lasting by „Druga skóra” on a map that suppresses its tree.
test("„Druga skóra” makes no Otulina lasting on Martwa strefa: minutes there, 3 blows on Las — jar", () => {
  // decision: D-120 "On a map whose data list a character skill as suppressed, a character in a map run there uses neither the actions of that skill nor its branches, though it has them, as if the skill did not stand among the predispositions of its archetype, and a program rule with such an action is passed over as a rule outside the repertoire (D-126)."
  const skills = bought("wrapSpell", 35, { secondSkin: 1 });
  const after = (mapId) =>
    landed(mapId, standing(mapId, { skills }), WRAP).wrap;

  assert.deepEqual(after(DEAD_ZONE), { kind: "timed", minutesLeft: 60 });
  assert.deepEqual(after(RAVINE), { kind: "lasting", blowsLeft: 3 });
});

// Catches the damage of „Mocniejsza iskra” added on a map that suppresses its tree.
test("„Mocniejsza iskra” adds no damage to „Iskra” on Martwa strefa: 12 there, 14 on Las — jar", () => {
  // decision: D-120 "On a map whose data list a character skill as suppressed, a character in a map run there uses neither the actions of that skill nor its branches, though it has them, as if the skill did not stand among the predispositions of its archetype, and a program rule with such an action is passed over as a rule outside the repertoire (D-126)."
  const skills = bought("sparkSpell", 10, { strongerSpark: 1 });
  const damage = (mapId) =>
    wolfFight(mapId, skills, { kind: "spark" }).exchanges[0].characterAction
      .damage;

  assert.equal(damage(DEAD_ZONE), 12);
  assert.equal(damage(RAVINE), 14);
});

// Catches the step of „Dalsze wyczucie” added to the radius on a map that suppresses its tree, at the
// pick or at the landing.
test("„Dalsze wyczucie” reaches no further on Martwa strefa: a tile 3 steps away stays unrevealed there and not on Las — jar", () => {
  // decision: D-120 "On a map whose data list a character skill as suppressed, a character in a map run there uses neither the actions of that skill nor its branches, though it has them, as if the skill did not stand among the predispositions of its archetype, and a program rule with such an action is passed over as a rule outside the repertoire (D-126)."
  const skills = bought("senseSpell", 10, { furtherSense: 1 });
  const sensing = (mapId) =>
    standing(mapId, {
      skills,
      around: [tile(3, 0, { revealed: false, stock: MOSS })],
    });

  assert.equal(picked(sensing(DEAD_ZONE), SENSE_MOSS).activity.kind, "wait");
  assert.equal(picked(sensing(RAVINE), SENSE_MOSS).activity.kind, "rule");

  const onDeadZone = landed(DEAD_ZONE, sensing(DEAD_ZONE), SENSE_MOSS);
  const onRavine = landed(RAVINE, sensing(RAVINE), SENSE_MOSS);

  assert.equal(onDeadZone.tiles[1].revealed, false);
  assert.equal(onRavine.tiles[1].revealed, true);
});

// Catches the tile more of „Szersze wyczucie” revealed on a map that suppresses its tree.
test("„Szersze wyczucie” reveals no tile more on Martwa strefa: 1 tile there, 2 on Las — jar", () => {
  // decision: D-120 "On a map whose data list a character skill as suppressed, a character in a map run there uses neither the actions of that skill nor its branches, though it has them, as if the skill did not stand among the predispositions of its archetype, and a program rule with such an action is passed over as a rule outside the repertoire (D-126)."
  const skills = bought("senseSpell", 10, { widerSense: 1 });
  const around = [
    tile(1, 0, { revealed: false, stock: MOSS }),
    tile(2, 0, { revealed: false, stock: MOSS }),
  ];
  const revealed = (mapId) =>
    landed(mapId, standing(mapId, { skills, around }), SENSE_MOSS).tiles.map(
      (each) => each.revealed,
    );

  assert.deepEqual(revealed(DEAD_ZONE), [true, true, false]);
  assert.deepEqual(revealed(RAVINE), [true, true, true]);
});

// Catches the blows of „Głębsza odnowa” given back on a map that suppresses its tree, and the skills the
// renewal read left in the character of the map run in place of its own.
test("„Głębsza odnowa” gives back no blow more on Martwa strefa: 4 blows there, 6 on Las — jar", () => {
  // decision: D-120 "On a map whose data list a character skill as suppressed, a character in a map run there uses neither the actions of that skill nor its branches, though it has them, as if the skill did not stand among the predispositions of its archetype, and a program rule with such an action is passed over as a rule outside the repertoire (D-126)."
  const skills = bought("renewSpell", 5, { deeperRenew: 1 });
  const club = { kind: "club", numbers: { damage: 13, blows: 22 }, wear: 7 };
  const after = (mapId) =>
    landed(
      mapId,
      standing(mapId, {
        skills,
        character: {
          gear: { ...newGear(), mainHand: "club" },
          gearPieces: { ...newGearPieces(), mainHand: club },
        },
      }),
      RENEW_CLUB,
    ).character;

  assert.equal(after(DEAD_ZONE).gearPieces.mainHand.wear, 3);
  assert.equal(after(RAVINE).gearPieces.mainHand.wear, 1);
  assert.deepEqual(after(DEAD_ZONE).skills, skills);
});

/** The turns of a fight with `creatureId` in a map run of `mapId`, a rule of each of `kinds` in order. */
function spellTurns(mapId, skills, kinds, creatureId = "wolf", energy = 100) {
  const run = standing(mapId, { skills, natureEnergy: energy });
  const program = programFromRules(...kinds.map((kind) => rule({ kind })));
  return resolveCombat(run, creatureId, program).exchanges;
}

/** The turn of a fight, counted from the cast's as 0, in which `effect` first ends. */
const endsIn = (turns, effect) =>
  turns.findIndex((turn) => turn.creatureEffects?.[effect]?.ends === true);

// Catches the damage of „Mocniejszy żar” added on a map that suppresses its tree.
test("„Mocniejszy żar” adds no damage to the fire on Martwa strefa: 3 a turn there, 4 on Las — jar", () => {
  // decision: D-120 "On a map whose data list a character skill as suppressed, a character in a map run there uses neither the actions of that skill nor its branches, though it has them, as if the skill did not stand among the predispositions of its archetype, and a program rule with such an action is passed over as a rule outside the repertoire (D-126)."
  const skills = bought("emberSpell", 100, { strongerEmber: 1 });
  const damage = (mapId) =>
    spellTurns(mapId, skills, ["ember"])[1].creatureEffects.burn.damage;

  assert.equal(damage(DEAD_ZONE), 3);
  assert.equal(damage(RAVINE), 4);
});

// Catches the turn of „Dłuższy żar” added on a map that suppresses its tree.
test("„Dłuższy żar” adds no turn to the fire on Martwa strefa: 4 turns there, 5 on Las — jar", () => {
  // decision: D-120 "On a map whose data list a character skill as suppressed, a character in a map run there uses neither the actions of that skill nor its branches, though it has them, as if the skill did not stand among the predispositions of its archetype, and a program rule with such an action is passed over as a rule outside the repertoire (D-126)."
  const skills = bought("emberSpell", 100, { longerEmber: 1 });
  const ends = (mapId) => endsIn(spellTurns(mapId, skills, ["ember"]), "burn");

  // The fire burns first in the turn after the cast's action, so its 4th turn is that of index 3.
  assert.equal(ends(DEAD_ZONE), 3);
  assert.equal(ends(RAVINE), 4);
});

// Catches the fire fed by „Podsycenie” on a map that suppresses its tree.
test("„Podsycenie” feeds no fire on Martwa strefa: it ends after 4 turns there despite „Iskra”, not on Las — jar", () => {
  // decision: D-120 "On a map whose data list a character skill as suppressed, a character in a map run there uses neither the actions of that skill nor its branches, though it has them, as if the skill did not stand among the predispositions of its archetype, and a program rule with such an action is passed over as a rule outside the repertoire (D-126)."
  const skills = bought("emberSpell", 100, { emberFeeding: 1 });
  const fourth = (mapId) =>
    spellTurns(mapId, skills, ["ember", "spark"], "bear")[3].creatureEffects
      .burn.ends;

  assert.equal(fourth(DEAD_ZONE), true);
  assert.equal(fourth(RAVINE), false);
});

// Catches the price of „Szron” lessened by „Tańszy szron” on a map that suppresses its tree.
test("„Tańszy szron” takes nothing off the price of „Szron” on Martwa strefa: 25 nature energy there, 20 on Las — jar", () => {
  // decision: D-120 "On a map whose data list a character skill as suppressed, a character in a map run there uses neither the actions of that skill nor its branches, though it has them, as if the skill did not stand among the predispositions of its archetype, and a program rule with such an action is passed over as a rule outside the repertoire (D-126)."
  const skills = bought("frostSpell", 100, { cheaperFrost: 1 });
  const first = (mapId) =>
    spellTurns(mapId, skills, ["frost"], "wolf", 22)[0].characterAction?.action
      .kind;

  assert.equal(first(DEAD_ZONE), undefined);
  assert.equal(first(RAVINE), "frost");
});

// Catches the turns of „Dłuższy szron” added on a map that suppresses its tree.
test("„Dłuższy szron” takes no turn more on Martwa strefa: the wolf loses 1 turn there, 2 on Las — jar", () => {
  // decision: D-120 "On a map whose data list a character skill as suppressed, a character in a map run there uses neither the actions of that skill nor its branches, though it has them, as if the skill did not stand among the predispositions of its archetype, and a program rule with such an action is passed over as a rule outside the repertoire (D-126)."
  const skills = bought("frostSpell", 100, { longerFrost: 1 });
  // The creature's turns after that of the cast, in which the announced bite still comes.
  const after = (mapId) =>
    spellTurns(mapId, skills, ["frost"])
      .slice(1, 3)
      .map((turn) => turn.creatureAction.kind);

  assert.deepEqual(after(DEAD_ZONE), ["lost", "strike"]);
  assert.deepEqual(after(RAVINE), ["lost", "lost"]);
});

// Catches the damage of „Kruchy lód” added on a map that suppresses its tree.
test("„Kruchy lód” adds no damage to „Iskra” on a wolf that loses its turn on Martwa strefa: 12 there, 15 on Las — jar", () => {
  // decision: D-120 "On a map whose data list a character skill as suppressed, a character in a map run there uses neither the actions of that skill nor its branches, though it has them, as if the skill did not stand among the predispositions of its archetype, and a program rule with such an action is passed over as a rule outside the repertoire (D-126)."
  const skills = bought("frostSpell", 100, { brittleIce: 1 });
  const damage = (mapId) =>
    spellTurns(mapId, skills, ["frost", "spark"])[1].characterAction.damage;

  assert.equal(damage(DEAD_ZONE), 12);
  assert.equal(damage(RAVINE), 15);
});

/** A club of 12 damage with „płomyk” of 4, and a tunic of 20 percent with „ciepło” of 60 minutes. */
const FLAME_CLUB = {
  kind: "club",
  numbers: { damage: 12, blows: 22 },
  wear: 0,
  enchantment: { kind: "flame", value: 4 },
};
const WARM_TUNIC = {
  kind: "fiberTunic",
  numbers: { insulation: 20, minutes: 480 },
  wear: 0,
  enchantment: { kind: "warmth", value: 60 },
};
/** The skills of a craftsman: no spell and no enchanting. */
const CRAFTSMAN = bought("weaponCrafting", 35, {});

/** A map run of `mapId` whose craftsman holds the club `mainHand`, the flame one by default, and wears the warm tunic. */
const enchantedThings = (mapId, fields, mainHand = FLAME_CLUB) =>
  standing(mapId, {
    skills: CRAFTSMAN,
    natureEnergy: 0,
    character: {
      gear: { ...newGear(), mainHand: "club", torso: "fiberTunic" },
      gearPieces: {
        ...newGearPieces(),
        mainHand,
        torso: WARM_TUNIC,
      },
    },
    // A craftsman strikes with stamina (D-1260).
    fields: { hasNatureEnergy: false, ...fields },
  });

// Catches the power of a weapon acting on a map that suppresses enchanting, for a character that has no
// skill the map takes away, and a power silent on another map.
test("a craftsman's club with „płomyk” gives no power in a fight on Martwa strefa and takes 4 off the wolf's blow on Las", () => {
  // decision: D-120 "Where the map suppresses „Zaklinanie przedmiotów”, the power in an enchanted piece (D-791) does not act there either, in a weapon or in clothing, whichever character uses the piece, and the piece keeps its enchantment, whose power acts again on another map."
  const fought = (mapId) =>
    resolveCombat(
      enchantedThings(mapId),
      "wolf",
      programFromRules(rule({ kind: "strike", item: "club" })),
    );
  const onDeadZone = fought(DEAD_ZONE);
  const onForest = fought("forest");
  const blows = (result) =>
    result.exchanges.slice(0, 4).map((turn) => turn.creatureAction.damage);

  // The wolf dodges the first three strikes on this seed, so the fourth is the first to carry a power.
  assert.deepEqual(blows(onDeadZone), [4, 10, 4, 10]);
  assert.equal(onDeadZone.exchanges[3].characterAction.damage, 12);
  assert.equal(onDeadZone.exchanges[3].characterAction.power, undefined);
  assert.equal(onForest.exchanges[3].characterAction.power, "flame");
  assert.deepEqual(blows(onForest), [4, 10, 4, 6]);
});

// Catches „żar” or „szron” acting on a map that suppresses enchanting, and one silent on another map.
test("a craftsman's club with „szron” takes no turn of the wolf on Martwa strefa and one on Las, and „żar” burns it on Las alone", () => {
  // decision: D-120 "Where the map suppresses „Zaklinanie przedmiotów”, the power in an enchanted piece (D-791) does not act there either, in a weapon or in clothing, whichever character uses the piece, and the piece keeps its enchantment, whose power acts again on another map."
  const fought = (mapId, enchantment) =>
    resolveCombat(
      enchantedThings(mapId, {}, { ...FLAME_CLUB, enchantment }),
      "wolf",
      programFromRules(rule({ kind: "strike", item: "club" })),
    );
  const FROST = { kind: "frost", value: 1 };
  const EMBER = { kind: "ember", value: 5 };
  const turns = (result) =>
    result.exchanges.slice(3, 5).map((turn) => turn.creatureAction.kind);
  const burns = (result) =>
    result.exchanges.some((turn) => turn.creatureEffects?.burn !== undefined);

  // The wolf dodges the first three strikes on this seed, so the fourth is the first to carry a power,
  // and the blow it announced before still comes.
  const onDeadZone = fought(DEAD_ZONE, FROST);
  const onForest = fought("forest", FROST);
  assert.equal(onDeadZone.exchanges[3].characterAction.power, undefined);
  assert.equal(onForest.exchanges[3].characterAction.power, "frost");
  assert.deepEqual(turns(onDeadZone), ["strike", "strike"]);
  assert.deepEqual(turns(onForest), ["strike", "lost"]);
  assert.deepEqual(onDeadZone.gearPieces.mainHand.enchantment, FROST);

  assert.equal(burns(fought(DEAD_ZONE, EMBER)), false);
  assert.equal(burns(fought("forest", EMBER)), true);
});

// Catches warm clothing that warms the body on a map that suppresses enchanting, one that stays silent
// on another map, and an enchantment taken off the piece.
test("a craftsman's warm tunic warms nothing on Martwa strefa and 0.1 °C a minute on Las", () => {
  // decision: D-120 "Where the map suppresses „Zaklinanie przedmiotów”, the power in an enchanted piece (D-791) does not act there either, in a weapon or in clothing, whichever character uses the piece, and the piece keeps its enchantment, whose power acts again on another map."
  const cold = { body: { temperature: 34, satiety: 100, health: 100 } };
  const after = (mapId) =>
    stepMinute(enchantedThings(mapId, cold), MAPS[mapId], IDLE).run;

  assert.equal(clothingWarmthLeft(enchantedThings(DEAD_ZONE)), null);
  assert.equal(clothingWarmthLeft(enchantedThings("forest")), 60);
  assert.equal(after(DEAD_ZONE).body.temperature, 34);
  // Las, at −1 °C, cools a tunic of 20 percent by 0.0208 a minute, and the warmth adds 0.1.
  assert.equal(
    Math.round(after("forest").body.temperature * 1e4) / 1e4,
    34.0792,
  );
  assert.deepEqual(
    after(DEAD_ZONE).character.gearPieces.torso.enchantment,
    WARM_TUNIC.enchantment,
  );
});
