// The eight spells of the mage as actions of a program: what the check of a program takes, the reasons
// that refuse them and the price they ask in nature energy, the minutes an ordinary spell lasts and the
// repertoire that counts the thing „Wyczuj” names. The expectations come from the decisions quoted at
// each case and from the numbers of the task: „Otul” 25 nature energy and 5 game minutes, „Wyczuj —
// {rzecz}” 10 and 5, „Odnów — {rzecz}” 15 and 10, „Iskra”, „Podmuch”, „Zawierucha”, „Żar” and
// „Szron” only in a fight; a radius of 2 steps with one more for each rank of „Dalsze wyczucie”, and 5 nature energy less for
// each rank of „Tańsza otulina”.
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  newBackpack,
  newGear,
  newGearPieces,
} from "../../dist/browser/sim/character.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { RESOURCES } from "../../dist/browser/sim/data/resources.js";
import { SKILLS } from "../../dist/browser/sim/data/skills.js";
import { createCharacter, send } from "../../dist/browser/sim/game.js";
import { pieceOfKind } from "../../dist/browser/sim/pieces.js";
import { actionPrice } from "../../dist/browser/sim/action-price.js";
import {
  actionFeasible,
  actionRefusal,
  judgeProgram,
} from "../../dist/browser/sim/program.js";
import {
  checkProgram,
  ProgramCheckError,
} from "../../dist/browser/sim/program-check.js";
import { newMapRun } from "../../dist/browser/sim/run.js";
import { newWear } from "../../dist/browser/sim/wear.js";
import {
  actionInRepertoire,
  outsideReason,
  programInRepertoire,
  repertoireOf,
} from "../../dist/browser/sim/understanding.js";

// The reach of a test that holds one knowledge: the repertoire, what the Understanding knows and what the archetype teaches alike.
function sameReach(repertoire) {
  return { repertoire, known: repertoire, taught: repertoire, suppressed: [] };
}
import { programFromRules } from "./program-fixture.mjs";
import {
  fullUnderstanding,
  newKnowingGame,
  withEdgeSolved,
} from "./understanding-fixture.mjs";

const map = MAPS.forest;
const characterId = 1;
const REAL_MS = 1760000000000;

const ALWAYS = { kind: "always" };
const rule = (condition, action) => ({ condition, action });
const WRAP = { kind: "wrap" };
const SPARK = { kind: "spark" };
const GUST = { kind: "gust" };
const GALE = { kind: "gale" };
const EMBER = { kind: "ember" };
const FROST = { kind: "frost" };
const sense = (resource) => ({ kind: "sense", resource });
const renew = (item) => ({ kind: "renew", item });
const EXPLORE = { kind: "explore" };

/** The distance in steps of the hexagonal grid between two axial coordinates, written out here. */
function distance(a, b) {
  const dq = a.q - b.q;
  const dr = a.r - b.r;
  return (Math.abs(dq) + Math.abs(dr) + Math.abs(dq + dr)) / 2;
}

/** The skills of a mage with the first rank of „Tańsza otulina”: 5 practice give its 1 point. */
const CHEAPER_ONCE = { wrapSpell: { practice: 5, ranks: { cheaperWrap: 1 } } };
/** The skills with both ranks of „Tańsza otulina”: 15 practice give its 2 points. */
const CHEAPER_TWICE = {
  wrapSpell: { practice: 15, ranks: { cheaperWrap: 2 } },
};
/** The skills with the first rank of „Dalsze wyczucie”: 10 practice give its 1 point. */
const FURTHER_ONCE = {
  senseSpell: { practice: 10, ranks: { furtherSense: 1 } },
};

/**
 * A map run of Las at its start, whose character holds `hand` in the main hand, a club piece worn by
 * `clubWear` blows where the hand holds the club, the `skills` and `energy` nature energy; `revealed`
 * says of each tile, given the run's character tile, whether it stands revealed, none holding any stock.
 */
function mage({
  hand = null,
  clubWear = 0,
  skills = {},
  energy = 100,
  revealed = () => false,
  program = programFromRules(rule(ALWAYS, EXPLORE)),
} = {}) {
  const worn = () => ({ ...pieceOfKind("club"), wear: clubWear });
  const gear = { ...newGear(), mainHand: hand };
  const gearPieces = {
    ...newGearPieces(),
    mainHand: hand === "club" ? worn() : null,
  };
  const { run } = newMapRun(
    map,
    3,
    program,
    { mapId: "forest", characterId },
    {
      skills,
      backpack: newBackpack(),
      gear,
      wear: newWear(),
      backpackPieces: [],
      gearPieces,
    },
  );
  return {
    ...run,
    natureEnergy: energy,
    tiles: run.tiles.map((tile) => ({
      ...tile,
      revealed: revealed(tile, run.character.at),
      stock: {},
    })),
  };
}

/** The tiles every one of which is revealed but those `unrevealed(tile, at)` names. */
const revealedBut = (unrevealed) => (tile, at) => !unrevealed(tile, at);

const MOSS = sense("moss");
const CLUB = renew("club");

test("each of the eight spells is taken by the check of a program, „Wyczuj” with a resource of the maps and „Odnów” with a target of the mark of repair", () => {
  // decision: D-289 "A thing that lies on no map, such as the bandage, is no target of „Idź”, „Zbierz”, „Obchód”, „Tu leży” or „Wyczuj”, in a map run or outside one."
  const checked = (action, run = null) =>
    checkProgram(programFromRules(rule(ALWAYS, action)), run).groups[0].rules[0]
      .action;
  for (const bare of [WRAP, SPARK, GUST, GALE, EMBER, FROST])
    assert.deepEqual(checked(bare), bare, bare.kind);
  assert.deepEqual(checked(MOSS), MOSS);
  assert.deepEqual(checked(CLUB), CLUB);
  // A field beyond the kind of a spell that names nothing is not carried into the checked action.
  assert.deepEqual(
    checked({ kind: "wrap", resource: "moss", item: "club" }),
    WRAP,
  );
  // „Wyczuj” takes the resources of the map of the map run, as „Zbierz” does.
  const run = mage();
  assert.deepEqual(checked(MOSS, run), MOSS);
  assert.deepEqual(checked(sense("stick"), run), sense("stick"));
});

test("the check of a program refuses „Wyczuj” with a thing that lies on no map and „Odnów” with an item no mark of repair names", () => {
  // decision: D-289 "A thing that lies on no map, such as the bandage, is no target of „Idź”, „Zbierz”, „Obchód”, „Tu leży” or „Wyczuj”, in a map run or outside one."
  const refused = (action, run = null) =>
    assert.throws(
      () => checkProgram(programFromRules(rule(ALWAYS, action)), run),
      ProgramCheckError,
      JSON.stringify(action),
    );
  refused(sense("bandage"));
  refused(sense("bandage"), mage());
  refused(sense("club"));
  refused(sense("unknown"));
  refused(sense(undefined));
  refused(sense(null));
  refused(sense(7));
  refused(sense({ toString: 1, valueOf: 1 }));
  refused({ kind: "sense" });
  refused(renew("stick"));
  refused(renew("moss"));
  refused(renew("unknown"));
  refused(renew(undefined));
  refused(renew({ toString: 1, valueOf: 1 }));
  refused({ kind: "renew" });
  // The resource of a map the run is not on is none of its map's.
  const edge = newMapRun(
    MAPS.forestEdge,
    3,
    programFromRules(rule(ALWAYS, EXPLORE)),
    { mapId: "forestEdge", characterId },
  ).run;
  refused(MOSS, edge);
});

test("„Wyczuj — Mech” is carried out where an unrevealed tile lies within 2 steps, the character's own tile included, and read „wokół wszystko odkryte” where none does", () => {
  // decision: D-25 "It is carried out where any unrevealed tile lies within those 2 steps, and one that found nothing takes the energy and gives no practice."
  // decision: D-25 "„Wyczuj — {rzecz}” reveals the nearest unrevealed tile within 2 steps of the character, the tile it stands on included, on which the thing lies, with the discoveries of an exploration."
  const only = (steps) =>
    mage({
      revealed: revealedBut((tile, at) => distance(tile.at, at) === steps),
    });
  const reason = (run) => actionRefusal(run, MOSS);
  assert.equal(
    reason(mage({ revealed: () => true })),
    "wokół wszystko odkryte",
    "every tile of the map revealed",
  );
  // Preconditions: the map holds a tile at each of the distances the cases use.
  for (const steps of [0, 1, 2, 3]) {
    const run = only(steps);
    assert.ok(
      run.tiles.some((tile) => !tile.revealed),
      `precondition: a tile at ${steps} steps`,
    );
  }
  assert.equal(reason(only(0)), null, "only the character's own tile");
  assert.equal(reason(only(1)), null, "only a tile at 1 step");
  assert.equal(reason(only(2)), null, "only a tile at 2 steps");
  assert.equal(
    reason(only(3)),
    "wokół wszystko odkryte",
    "only a tile at 3 steps, beyond the radius",
  );
  assert.equal(actionFeasible(only(2), MOSS), true);
  assert.equal(actionFeasible(only(3), MOSS), false);
});

test("each rank of „Dalsze wyczucie” takes the radius of „Wyczuj” one step further", () => {
  // decision: D-379 "Each rank of a branch gives the effect below, and the ranks of a branch cost the points listed, in order:"
  const onlyAtThree = (skills) =>
    mage({
      skills,
      revealed: revealedBut((tile, at) => distance(tile.at, at) === 3),
    });
  assert.equal(
    actionRefusal(onlyAtThree({}), MOSS),
    "wokół wszystko odkryte",
    "no rank: 2 steps",
  );
  assert.equal(
    actionRefusal(onlyAtThree(FURTHER_ONCE), MOSS),
    null,
    "one rank: 3 steps",
  );
  // The bought ranks of another tree do not reach.
  assert.equal(
    actionRefusal(onlyAtThree(CHEAPER_TWICE), MOSS),
    "wokół wszystko odkryte",
  );
});

test("„Odnów — Tłuk” reads „nic do naprawy” with an empty hand, another item in it and a club not worn, and is carried out with a worn club in the hand", () => {
  // decision: D-310 "A program rule whose condition holds and whose action cannot be carried out names one reason: when there are several, the reason of a rule outside the repertoire stands before the three of combat, of the world and the backpack, and of the nature energy, and among those three the one of combat comes first, then the world and the backpack, then the nature energy."
  const reason = (options) => actionRefusal(mage(options), CLUB);
  assert.equal(reason({ hand: null }), "nic do naprawy", "an empty hand");
  assert.equal(
    reason({ hand: "stick" }),
    "nic do naprawy",
    "a stick in the hand",
  );
  assert.equal(
    reason({ hand: "club", clubWear: 0 }),
    "nic do naprawy",
    "a club not worn",
  );
  assert.equal(reason({ hand: "club", clubWear: 1 }), null, "a club worn by 1");
  assert.equal(
    reason({ hand: "club", clubWear: 12 }),
    null,
    "a club worn by 12, with no threshold of lost blows",
  );
  assert.equal(reason({ hand: "club", clubWear: 1, energy: 15 }), null);
});

test("a spell is refused for the lack of nature energy with what the character has and what it needs, and carried out with exactly the price", () => {
  // decision: D-177 "A mage carries out a spell while its nature energy reaches the spell's price in the game's data, and the energy leaves when the spell takes place; with less, the program passes over a program rule with that spell and picks a later one, as for any action of the character not feasible then, and the rule stays in the program, naming „brak energii natury: {ma} z {trzeba}”."
  const worn = { hand: "club", clubWear: 5 };
  const open = revealedBut((tile, at) => distance(tile.at, at) === 1);
  const cases = [
    ["„Otul” at 24", WRAP, { energy: 24 }, "brak energii natury: 24 z 25"],
    ["„Otul” at 25", WRAP, { energy: 25 }, null],
    ["„Otul” at 0", WRAP, { energy: 0 }, "brak energii natury: 0 z 25"],
    [
      "„Wyczuj — Mech” at 9",
      MOSS,
      { energy: 9, revealed: open },
      "brak energii natury: 9 z 10",
    ],
    ["„Wyczuj — Mech” at 10", MOSS, { energy: 10, revealed: open }, null],
    [
      "„Odnów — Tłuk” at 14",
      CLUB,
      { ...worn, energy: 14 },
      "brak energii natury: 14 z 15",
    ],
    ["„Odnów — Tłuk” at 15", CLUB, { ...worn, energy: 15 }, null],
  ];
  for (const [name, action, options, reason] of cases)
    assert.equal(actionRefusal(mage(options), action), reason, name);
  assert.equal(
    actionFeasible(mage({ energy: 24.9 }), WRAP),
    false,
    "24.9 does not reach 25",
  );
});

test("each rank of „Tańsza otulina” lowers what „Otul” asks by 5 nature energy, in the refusal, the feasibility and the price, and no other spell", () => {
  // decision: D-379 "Each rank of a branch gives the effect below, and the ranks of a branch cost the points listed, in order:"
  const wrapAt = (skills, energy) =>
    actionRefusal(mage({ skills, energy }), WRAP);
  assert.equal(wrapAt({}, 24), "brak energii natury: 24 z 25");
  assert.equal(wrapAt(CHEAPER_ONCE, 20), null, "20 is enough at one rank");
  assert.equal(
    wrapAt(CHEAPER_ONCE, 19),
    "brak energii natury: 19 z 20",
    "19 is short at one rank",
  );
  assert.equal(wrapAt(CHEAPER_TWICE, 15), null, "15 is enough at two ranks");
  assert.equal(
    wrapAt(CHEAPER_TWICE, 14),
    "brak energii natury: 14 z 15",
    "14 is short at two ranks",
  );
  assert.equal(
    actionFeasible(mage({ skills: CHEAPER_ONCE, energy: 20 }), WRAP),
    true,
  );
  assert.equal(actionFeasible(mage({ skills: {}, energy: 20 }), WRAP), false);
  const price = (kind, skills, item) =>
    actionPrice(kind, skills, item).natureEnergy;
  assert.equal(price("wrap", {}), 25);
  assert.equal(price("wrap", CHEAPER_ONCE), 20);
  assert.equal(price("wrap", CHEAPER_TWICE), 15);
  // The other spells ask their data's price whatever „Tańsza otulina” was bought.
  assert.equal(price("lightCampfire", CHEAPER_TWICE), 10);
  assert.equal(price("lightItem", CHEAPER_TWICE, "stick"), 10);
  assert.equal(price("sense", CHEAPER_TWICE), 10);
  assert.equal(price("renew", CHEAPER_TWICE), 15);
  assert.equal(price("spark", CHEAPER_TWICE), 10);
  assert.equal(price("gust", CHEAPER_TWICE), 20);
  assert.equal(price("gale", CHEAPER_TWICE), 30);
  assert.equal(price("explore", CHEAPER_TWICE), 0);
});

test("the price of a spell in a map run follows the character of the map run", () => {
  // decision: D-363 "During a map run the price follows the character of the map run, as the time does (D-293), so the character with the bought branch „Czysty płomień” reads „Zapal — ognisko (10 energii natury)”, while on the screen Programy and outside a map run the price is the data's, „Zapal — ognisko (2 patyki, 10 energii natury)”."
  const created = createCharacter(
    withEdgeSolved(newKnowingGame()),
    "Ala",
  ).state;
  const bought = {
    ...created,
    team: {
      ...created.team,
      characters: created.team.characters.map((character) => ({
        ...character,
        skills: { ...character.skills, ...CHEAPER_ONCE },
      })),
    },
  };
  const sent = send(bought, { mapId: "forest", characterId }, REAL_MS).state;
  assert.deepEqual(sent.run.character.skills.wrapSpell, CHEAPER_ONCE.wrapSpell);
  assert.equal(
    actionPrice("wrap", sent.run.character.skills).natureEnergy,
    20,
    "the price the panel reads during the map run",
  );
  assert.equal(actionPrice("wrap", {}).natureEnergy, 25, "outside a map run");
  assert.equal(
    actionRefusal({ ...sent.run, natureEnergy: 19 }, WRAP),
    "brak energii natury: 19 z 20",
  );
  assert.equal(actionRefusal({ ...sent.run, natureEnergy: 20 }, WRAP), null);
});

test("a reason of the world stands before the lack of nature energy, and the lack of energy before nothing the world refuses", () => {
  // decision: D-310 "A program rule whose condition holds and whose action cannot be carried out names one reason: when there are several, the reason of a rule outside the repertoire stands before the three of combat, of the world and the backpack, and of the nature energy, and among those three the one of combat comes first, then the world and the backpack, then the nature energy."
  assert.equal(
    actionRefusal(mage({ revealed: () => true, energy: 0 }), MOSS),
    "wokół wszystko odkryte",
    "„Wyczuj” with nothing to reveal and no energy",
  );
  assert.equal(
    actionRefusal(mage({ hand: null, energy: 0 }), CLUB),
    "nic do naprawy",
    "„Odnów” with nothing to renew and no energy",
  );
  assert.equal(
    actionRefusal(mage({ hand: "club", clubWear: 0, energy: 14 }), CLUB),
    "nic do naprawy",
    "„Odnów” with a club not worn and too little energy",
  );
  assert.equal(
    actionRefusal(mage({ hand: "club", clubWear: 3, energy: 0 }), CLUB),
    "brak energii natury: 0 z 15",
    "the world allows, the energy refuses",
  );
});

test("„Iskra”, „Podmuch”, „Zawierucha”, „Żar” and „Szron” read „tylko w walce” outside combat, whatever the energy", () => {
  // decision: D-310 "A program rule whose condition holds and whose action cannot be carried out names one reason: when there are several, the reason of a rule outside the repertoire stands before the three of combat, of the world and the backpack, and of the nature energy, and among those three the one of combat comes first, then the world and the backpack, then the nature energy."
  for (const action of [SPARK, GUST, GALE, EMBER, FROST])
    for (const energy of [0, 100]) {
      const run = mage({ energy });
      assert.equal(
        actionRefusal(run, action),
        "tylko w walce",
        `${action.kind} at ${energy}`,
      );
      assert.equal(actionFeasible(run, action), false, action.kind);
    }
});

test("a rule of a spell the check refuses for its reason is passed over by the pick, stays in the program with its reason and wins again with the energy", () => {
  // decision: D-177 "A mage carries out a spell while its nature energy reaches the spell's price in the game's data, and the energy leaves when the spell takes place; with less, the program passes over a program rule with that spell and picks a later one, as for any action of the character not feasible then, and the rule stays in the program, naming „brak energii natury: {ma} z {trzeba}”."
  const program = programFromRules(
    rule(ALWAYS, WRAP),
    rule(ALWAYS, SPARK),
    rule(ALWAYS, EXPLORE),
  );
  const short = judgeProgram(mage({ energy: 24, program }), program);
  assert.deepEqual(short.rules[1], {
    bar: "blocked",
    reason: "brak energii natury: 24 z 25",
  });
  assert.deepEqual(short.rules[2], { bar: "blocked", reason: "tylko w walce" });
  assert.equal(short.winner.id, 3, "the next rule that can start");
  const enough = judgeProgram(mage({ energy: 25, program }), program);
  assert.equal(enough.rules[1].bar, "go");
  assert.equal(enough.winner.id, 1, "the spell wins again with its price");
});

test("an ordinary spell lasts the game minutes of its data from its start: „Otul” 5, „Wyczuj” 5 and „Odnów” 10", () => {
  // decision: D-177 "A mage carries out a spell while its nature energy reaches the spell's price in the game's data, and the energy leaves when the spell takes place; with less, the program passes over a program rule with that spell and picks a later one, as for any action of the character not feasible then, and the rule stays in the program, naming „brak energii natury: {ma} z {trzeba}”."
  const lasting = (action, options) => {
    const { current } = mage({
      ...options,
      program: programFromRules(rule(ALWAYS, action)),
    });
    assert.deepEqual(
      current.activity,
      { kind: "rule", ruleId: 1, action },
      `precondition: ${action.kind} is the activity`,
    );
    return current.endMinute - current.startMinute;
  };
  assert.equal(lasting(WRAP, {}), 5, "„Otul”");
  assert.equal(lasting(MOSS, {}), 5, "„Wyczuj — Mech”");
  assert.equal(
    lasting(CLUB, { hand: "club", clubWear: 2 }),
    10,
    "„Odnów — Tłuk”",
  );
});

/** The understanding and the repertoire of a mage that knows „Wyczuj” and the things in `items`. */
function sensing(items) {
  const understanding = { ...fullUnderstanding(), items };
  return repertoireOf(understanding, Object.keys(SKILLS));
}

test("the repertoire counts the resource of „Wyczuj” as it counts that of „Zbierz”: a thing not discovered puts the rule outside it", () => {
  const sensed = rule(ALWAYS, MOSS);
  const gathered = rule(ALWAYS, { kind: "gather", resource: "moss" });
  const unknown = sensing(["stick"]);
  assert.equal(actionInRepertoire(unknown, MOSS), false);
  assert.equal(actionInRepertoire(unknown, sense("stick")), true);
  const name = RESOURCES.moss.name;
  assert.equal(
    outsideReason(sameReach(unknown), { id: 1, ...sensed }),
    `jeszcze nieodkryte: ${name}`,
  );
  assert.equal(
    outsideReason(sameReach(unknown), { id: 1, ...sensed }),
    outsideReason(sameReach(unknown), { id: 1, ...gathered }),
    "the same words as for the resource of „Zbierz”",
  );
  const known = sensing(["stick", "moss"]);
  assert.equal(actionInRepertoire(known, MOSS), true);
  assert.equal(outsideReason(sameReach(known), { id: 1, ...sensed }), null);
  // A program holding both rules is cut to the rule of the thing discovered.
  const program = programFromRules(
    rule(ALWAYS, sense("stick")),
    rule(ALWAYS, MOSS),
  );
  const cut = programInRepertoire(program, unknown);
  assert.deepEqual(
    cut.groups[0].rules.map((each) => each.action),
    [sense("stick")],
  );
});
