// What the choice of a program costs in a fight, the acceptance criteria of the fight in turns: each
// program plays 1000 fights against a creature, each with its own seed and attack minute, so its own
// draws of the dodges, from 100 health, with a character that fights with stamina, no shield and no
// healing.
import assert from "node:assert/strict";
import { test } from "node:test";
import { resolveCombat } from "../../dist/browser/sim/combat.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { pieceOfKind } from "../../dist/browser/sim/pieces.js";
import { newMapRun } from "../../dist/browser/sim/run.js";
import {
  always,
  dodge,
  kick,
  prepares,
  program,
  staminaAtLeast,
  strike,
  strikeWith,
} from "./reference-programs.mjs";

const FIGHTS = 1000;

const fight = (...rules) =>
  program({ groups: [{ name: "Walka", rules: [...rules] }] });

/** What holds the weapon: a club in the main hand, or a stick taken from the backpack into it. */
const WEAPONS = {
  club: { held: "club", blow: strikeWith("club") },
  stick: { held: null, blow: strike },
};

/** The health the character has lost and whether it died, in each of the fights. */
function fights(creature, { held }, played) {
  return Array.from({ length: FIGHTS }, (_, index) => {
    const { run } = newMapRun(
      MAPS.forest,
      index + 1,
      played,
      { mapId: "forest", characterId: 1 },
      { hasNatureEnergy: false },
    );
    const character = {
      ...run.character,
      gear: { ...run.character.gear, mainHand: held },
      gearPieces: {
        ...run.character.gearPieces,
        mainHand: held && pieceOfKind(held),
      },
      backpack: { ...run.character.backpack, stick: 10 },
    };
    const result = resolveCombat(
      {
        ...run,
        character,
        minute: 7 * index,
        body: { ...run.body, health: 100 },
      },
      creature,
      played,
    );
    return {
      lost: 100 - result.characterHealth,
      died: result.outcome === "characterDied",
    };
  });
}

const deaths = (results) => results.filter(({ died }) => died).length;

const meanLost = (results) =>
  results.reduce((sum, { lost }) => sum + lost, 0) / results.length;

const kicking = (blow) =>
  fight(
    [always, dodge],
    [prepares("guard"), kick],
    [always, blow],
    [always, kick],
  );

test("the program that kicks into the defence dies to the bear in at most 5 % of fights", () => {
  const { club } = WEAPONS;
  const died = deaths(fights("bear", club, kicking(club.blow)));
  assert.ok(died <= 50, `it died in ${died} of ${FIGHTS}`);
});

test("the program of strikes alone always dies to the bear", () => {
  const { club } = WEAPONS;
  assert.equal(
    deaths(fights("bear", club, fight([always, club.blow]))),
    FIGHTS,
  );
});

test("on the wolf the program that kicks into the defence loses at least one and a half times what the program with a reserve of stamina loses", () => {
  const { club } = WEAPONS;
  const reserve = fight(
    [always, dodge],
    [staminaAtLeast(50), club.blow],
    [always, kick],
  );
  const kicked = meanLost(fights("wolf", club, kicking(club.blow)));
  const reserved = meanLost(fights("wolf", club, reserve));
  assert.ok(
    kicked >= 1.5 * reserved,
    `kicking loses ${kicked}, the reserve ${reserved}`,
  );
});

test("with a stick the program of strikes alone never dies to the fox and loses less on it than on the wolf", () => {
  const { stick } = WEAPONS;
  const strikes = fight([always, stick.blow]);
  const fox = fights("fox", stick, strikes);
  assert.equal(deaths(fox), 0);
  const wolf = meanLost(fights("wolf", stick, strikes));
  assert.ok(
    meanLost(fox) < wolf,
    `the fox takes ${meanLost(fox)}, the wolf ${wolf}`,
  );
});
