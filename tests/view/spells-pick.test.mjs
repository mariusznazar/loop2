// The spells in the pick of the rule panel: the group „Czary” with its nine cells, the spells of combat in
// „Żywność i walka” in their order, each with its price in brackets, a spell's price after a rank of its
// branch, the greyed „Zawierucha” without its branch, the target of „Wyczuj” as the resource pick gives it,
// and the state of the program that a resource action takes with no resource to name. The view computes
// these from the data; the expected words and values are written out here, not read from the code under test.
import assert from "node:assert/strict";
import { test } from "node:test";
import { ACTIONS } from "../../dist/browser/sim/data/actions.js";
import { createCharacter, send } from "../../dist/browser/sim/game.js";
import { BRANCH_NOT_BOUGHT } from "../../dist/browser/sim/understanding.js";
import { withActionKind } from "../../dist/browser/view/program-editor.js";
import { actionSentence } from "../../dist/browser/view/rule-sentence.js";
import {
  actionPickGroups,
  actionTargetStep,
} from "../../dist/browser/view/rule-picks.js";
import {
  newKnowingGame,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";

const SENT = { mapId: "forest", characterId: 1 };
const T0 = 1_760_000_000_000;
const EXPLORE = { kind: "explore" };

/** The cells of the group of the pick that bears `name`. */
function group(groups, name) {
  const found = groups.find((named) => named.label === name);
  assert.ok(found, `the group „${name}” is in the pick`);
  return found.cells;
}

/** Every cell of a pick, flat, by its value. */
function cellsOf(groups) {
  return Object.fromEntries(
    groups.flatMap((group) => group.cells.map((cell) => [cell.value, cell])),
  );
}

/** The cells of the second step of an action's pick, or null where the action names no target (D-306). */
function targetCells(state, held) {
  const step = actionTargetStep(state, held);
  return step.takesTarget ? step.cells : null;
}

/** A map run of the new character, which holds the Understanding of everything the data lists. */
function runningGame() {
  return send(
    createCharacter(withEdgeSolved(newKnowingGame()), "Ala").state,
    SENT,
    T0,
  ).state;
}

/** The map run's character with the given skills, the branch ranks of the spell trees, set. */
function withSkills(state, skills) {
  return {
    ...state,
    run: {
      ...state.run,
      character: { ...state.run.character, skills },
    },
  };
}

/** A program of one group with one rule, the rule's action as given. */
function programWith(action) {
  return {
    groups: [
      {
        id: 1,
        name: "Grupa 1",
        condition: { kind: "always" },
        rules: [{ id: 1, condition: { kind: "always" }, action }],
      },
    ],
    nextGroupId: 2,
    nextRuleId: 2,
  };
}

test("„Czary” is the sixth group of the pick, after „Wytwarzanie”, with „Otul”, „Wyczuj”, „Przywołaj”, „Odnów”, „Wielka odnowa” and the four „Zaklnij” in that order", () => {
  // decision: D-290 "The pick of an action sets the actions in six named groups: Ruch — „Eksploruj”, „Wędruj”, „Idź”, „Idź — ognisko”; Zbieranie — „Zbierz”, „Obchód”, „Odłup”, „Rozłup”, „Wyrzuć”; Ogień — „Wytwórz — ognisko”, „Zapal — ognisko”, „Zapal”, „Skrzesaj — ognisko”, „Skrzesaj”, „Zasil”; Żywność i walka — „Zjedz”, „Opatrz”, „Uderz”, „Kopnij”, „Odskocz”, „Iskra”, „Podmuch”, „Zawierucha”, „Żar”, „Szron”, „Ucisk”, „Załóż”; Wytwarzanie — „Wytwórz”, „Napraw”, „Naostrz”, „Załataj”; and Czary — „Otul”, „Wyczuj”, „Odnów”, „Zaklnij płomykiem”, „Zaklnij żarem”, „Zaklnij szronem”, „Zaklnij ciepłem”."
  const groups = actionPickGroups(runningGame(), EXPLORE);
  assert.deepEqual(
    groups.map((named) => named.label),
    ["Ruch", "Zbieranie", "Ogień", "Żywność i walka", "Wytwarzanie", "Czary"],
  );
  assert.deepEqual(
    group(groups, "Czary").map((cell) => cell.value),
    [
      "wrap",
      "sense",
      "summon",
      "renew",
      "greatRenewal",
      "enchantFlame",
      "enchantEmber",
      "enchantFrost",
      "enchantWarmth",
    ],
  );
});

test("each „Zaklnij” shows the fang and the energy it takes in brackets after its name, and has its description", () => {
  // decision: D-363 "The rule panel shows beside an action what it costs, read from the game's data, in brackets after the action's name, in the same text as the name, so that it takes the name's role and dims with a greyed cell — such as „Wytwórz — ognisko (6 patyków)” — at every cell of its pick, a greyed one included, save the cell of an action whose price its target gives"
  const cells = cellsOf(actionPickGroups(runningGame(), EXPLORE));
  const price = "(1 kieł wilka, 40 energii natury)";
  assert.equal(cells.enchantFlame.label, `Zaklnij płomykiem ${price}`);
  assert.equal(cells.enchantEmber.label, `Zaklnij żarem ${price}`);
  assert.equal(cells.enchantFrost.label, `Zaklnij szronem ${price}`);
  assert.equal(cells.enchantWarmth.label, `Zaklnij ciepłem ${price}`);
  assert.deepEqual(
    [
      ACTIONS.enchantFlame.description,
      ACTIONS.enchantEmber.description,
      ACTIONS.enchantFrost.description,
      ACTIONS.enchantWarmth.description,
    ],
    [
      "Długi czar, który wkłada w broń płomyk: raz na walkę oślepia on stworzenie i osłabia jego cios.",
      "Długi czar, który wkłada w broń żar: raz na walkę podpala on stworzenie.",
      "Długi czar, który wkłada w broń szron: raz na walkę zabiera on stworzeniu turę.",
      "Długi czar, który wkłada w ubranie ciepło: grzeje ono na początku wyprawy.",
    ],
  );
});

test("the targets of the four „Zaklnij” take no note in a map run, though the backpack holds none of them", () => {
  // decision: D-306 "Of the actions that take a target, „Idź”, „Zbierz”, „Obchód”, „Odłup”, „Rozłup” and „Wyczuj” count as seeking theirs on the map and „Wyrzuć”, „Zapal”, „Skrzesaj”, „Zasil”, „Zjedz”, „Opatrz” and „Załóż” as taking theirs from the backpack, while „Uderz”, „Napraw”, „Naostrz”, „Załataj”, „Odnów”, „Zaklnij płomykiem”, „Zaklnij żarem”, „Zaklnij szronem”, „Zaklnij ciepłem”, „Ucisk” and „Wytwórz” count as neither, so their targets take no note."
  for (const [kind, item] of [
    ["enchantFlame", "club"],
    ["enchantEmber", "club"],
    ["enchantFrost", "club"],
    ["enchantWarmth", "fiberTunic"],
  ]) {
    const targets = targetCells(runningGame(), { kind, item });
    assert.ok(targets?.length, `„${kind}” has targets`);
    assert.deepEqual(
      targets.map((cell) => cell.note),
      targets.map(() => null),
      kind,
    );
  }
});

test("each spell of „Czary” shows its price in brackets after its name, „Otul” at the data's price", () => {
  // decision: D-363 "The rule panel shows beside an action what it costs, read from the game's data, in brackets after the action's name, in the same text as the name, so that it takes the name's role and dims with a greyed cell — such as „Wytwórz — ognisko (6 patyków)” — at every cell of its pick, a greyed one included, save the cell of an action whose price its target gives"
  const cells = cellsOf(actionPickGroups(runningGame(), EXPLORE));
  assert.equal(cells.wrap.label, "Otul (25 energii natury)");
  assert.equal(cells.sense.label, "Wyczuj (10 energii natury)");
  assert.equal(cells.summon.label, "Przywołaj (35 energii natury)");
  assert.equal(cells.renew.label, "Odnów (15 energii natury)");
  assert.equal(cells.greatRenewal.label, "Wielka odnowa (30 energii natury)");
});

test("the spells of combat stand in „Żywność i walka” after „Odskocz” and before „Ucisk”, „Żar” and „Szron” after „Zawierucha”, with „Załóż” ending the group", () => {
  // decision: D-290 "The pick of an action sets the actions in six named groups: Ruch — „Eksploruj”, „Wędruj”, „Idź”, „Idź — ognisko”; Zbieranie — „Zbierz”, „Obchód”, „Odłup”, „Rozłup”, „Wyrzuć”; Ogień — „Wytwórz — ognisko”, „Zapal — ognisko”, „Zapal”, „Skrzesaj — ognisko”, „Skrzesaj”, „Zasil”; Żywność i walka — „Zjedz”, „Opatrz”, „Uderz”, „Kopnij”, „Odskocz”, „Iskra”, „Podmuch”, „Zawierucha”, „Żar”, „Szron”, „Ucisk”, „Załóż”; Wytwarzanie — „Wytwórz”, „Napraw”, „Naostrz”, „Załataj”; and Czary — „Otul”, „Wyczuj”, „Odnów”, „Zaklnij płomykiem”, „Zaklnij żarem”, „Zaklnij szronem”, „Zaklnij ciepłem”."
  const groups = actionPickGroups(runningGame(), EXPLORE);
  assert.deepEqual(
    group(groups, "Żywność i walka").map((cell) => cell.value),
    [
      "eat",
      "tend",
      "strike",
      "throwWeapon",
      "kick",
      "kickPaw",
      "dodge",
      "spark",
      "gust",
      "gale",
      "ember",
      "frost",
      "pressure",
      "equip",
    ],
  );
});

test("each spell of combat shows its price in brackets: „Iskra” 10, „Podmuch” 20, „Zawierucha” 30, „Żar” 15 and „Szron” 25 energii natury", () => {
  // decision: D-363 "The rule panel shows beside an action what it costs, read from the game's data, in brackets after the action's name, in the same text as the name, so that it takes the name's role and dims with a greyed cell — such as „Wytwórz — ognisko (6 patyków)” — at every cell of its pick, a greyed one included, save the cell of an action whose price its target gives"
  const cells = cellsOf(actionPickGroups(runningGame(), EXPLORE));
  assert.equal(cells.spark.label, "Iskra (10 energii natury)");
  assert.equal(cells.gust.label, "Podmuch (20 energii natury)");
  assert.equal(cells.gale.label, "Zawierucha (30 energii natury)");
  assert.equal(cells.ember.label, "Żar (15 energii natury)");
  assert.equal(cells.frost.label, "Szron (25 energii natury)");
});

test("a rank of „Tańsza otulina” in a map run makes „Otul” cost 20 energii natury", () => {
  // decision: D-363 "During a map run the price follows the character of the map run, as the time does (D-293), so the character with the bought branch „Czysty płomień” reads „Zapal — ognisko (10 energii natury)”"
  const state = withSkills(runningGame(), {
    wrapSpell: { practice: 35, ranks: { cheaperWrap: 1 } },
  });
  assert.equal(
    cellsOf(actionPickGroups(state, EXPLORE)).wrap.label,
    "Otul (20 energii natury)",
  );
});

test("„Zawierucha” stands greyed „gałąź niewykupiona” in a map run without its branch, and is picked once the branch is bought", () => {
  // decision: D-289 "The pick of the rule panel holds nothing undiscovered, and what is discovered but may not be picked stands greyed with its reason: a branch action the character of the map run has not bought, „gałąź niewykupiona”;"
  const gale = cellsOf(actionPickGroups(runningGame(), EXPLORE)).gale;
  assert.deepEqual([gale.greyed, gale.reason], [true, BRANCH_NOT_BOUGHT]);
  const bought = withSkills(runningGame(), {
    gustSpell: { practice: 35, ranks: { galeOpening: 1 } },
  });
  const picked = cellsOf(actionPickGroups(bought, EXPLORE)).gale;
  assert.deepEqual([picked.greyed, picked.reason], [false, null]);
});

test("„Wyczuj” takes a resource as its target, with the moss held, and the bandage is no target of it", () => {
  // decision: D-289 "A thing that lies on no map, such as the bandage, is no target of „Idź”, „Zbierz”, „Obchód”, „Tu leży mniej niż” or „Wyczuj”, in a map run or outside one."
  const sense = cellsOf(actionPickGroups(newKnowingGame(), EXPLORE)).sense;
  assert.deepEqual([sense.greyed, sense.reason], [false, null]);
  const targets = targetCells(newKnowingGame(), {
    kind: "sense",
    resource: "moss",
  });
  assert.ok(targets, "„Wyczuj” has a target pick");
  assert.ok(
    targets.some((cell) => cell.label === "Mech" && cell.chosen),
    "the held target, the moss, is the chosen one",
  );
  assert.equal(
    targets.some((cell) => cell.value === "bandage"),
    false,
    "the bandage is no target of „Wyczuj”",
  );
});

test("the row of a rule with „Wyczuj” reads „Wyczuj — Mech”, its target named", () => {
  // decision: D-289 "A thing that lies on no map, such as the bandage, is no target of „Idź”, „Zbierz”, „Obchód”, „Tu leży mniej niż” or „Wyczuj”, in a map run or outside one."
  assert.equal(
    actionSentence({ kind: "sense", resource: "moss" }),
    "Wyczuj — Mech",
  );
});

test("choosing „Wyczuj” with no resource to name gives no action, and with one it takes the first", () => {
  const program = programWith({ kind: "explore" });
  assert.equal(
    withActionKind(program, 1, 0, "sense", [], []),
    null,
    "no resource to name gives no action",
  );
  const chosen = withActionKind(program, 1, 0, "sense", ["moss"], []);
  assert.deepEqual(chosen.groups[0].rules[0].action, {
    kind: "sense",
    resource: "moss",
  });
});

test("the spells' icons are the names of the game-icons.net pictures the task gives", () => {
  assert.deepEqual(
    [
      ACTIONS.wrap.icon,
      ACTIONS.sense.icon,
      ACTIONS.renew.icon,
      ACTIONS.spark.icon,
      ACTIONS.gust.icon,
      ACTIONS.gale.icon,
      ACTIONS.ember.icon,
      ACTIONS.frost.icon,
      ACTIONS.enchantFlame.icon,
      ACTIONS.enchantEmber.icon,
      ACTIONS.enchantFrost.icon,
      ACTIONS.enchantWarmth.icon,
    ],
    [
      "heat-haze",
      "radar-sweep",
      "glowing-hands",
      "spark-spirit",
      "wind-slap",
      "whirlwind",
      "burning-embers",
      "frozen-orb",
      "candle-flame",
      "flaming-arrow",
      "ice-spear",
      "sun",
    ],
  );
});
