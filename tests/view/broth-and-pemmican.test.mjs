// What the screens say of „pemikan” and „polewka ziołowa” (D-1023, D-1027, D-450, D-416): the line under
// satiety and under health while the dish works, their explanations, and their cards on the screen Wiedza.
// The broth hastens the return of health, not of nature energy. The expected words are written out here.
import assert from "node:assert/strict";
import { test } from "node:test";
import { createCharacter, newGame, send } from "../../dist/browser/sim/game.js";
import { BALANCE } from "../../dist/browser/sim/data/balance.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { stepMinute } from "../../dist/browser/sim/run.js";
import {
  bodyExplanation,
  bodyRowCells,
} from "../../dist/browser/view/body-row.js";
import { itemBaseValues } from "../../dist/browser/view/knowledge-facts.js";
import { programFromRules } from "../sim/program-fixture.mjs";
import { withEdgeSolved } from "../sim/understanding-fixture.mjs";

const EDGE = MAPS.forestEdge;
const PEMMICAN = { item: "pemmican", minutesLeft: 300 };
const BROTH = { item: "herbBroth", minutesLeft: 120 };

/** A map run of „Ala” on Skraj lasu at 80 % satiety and full health, with the `dish` and `skills` given. */
function runOf(dish = null, skills = {}) {
  const { run } = send(
    createCharacter(withEdgeSolved(newGame()), "Ala").state,
    { mapId: "forestEdge", characterId: 1 },
    1760000000000,
  ).state;
  return {
    ...run,
    minute: 0,
    body: { temperature: 36.5, satiety: 80, health: 100 },
    dish,
    character: { ...run.character, skills },
  };
}

const explain = (id, dish, skills) => {
  const run = runOf(dish, skills);
  return bodyExplanation(id, EDGE, run.character, run);
};

const dishLines = (run) =>
  bodyRowCells(run, EDGE)
    .filter((cell) => cell.dish !== null)
    .map((cell) => [cell.id, cell.dish]);

// Catches either line missing, standing under another value, or giving the wrong word or minutes.
test("„pemikan 300 min” stands under satiety and „polewka 120 min” under health, each under that value alone", () => {
  // decision: D-1027 "„Pemikan” stands under satiety in the same way, as „pemikan {n} min”"
  assert.deepEqual(dishLines(runOf(PEMMICAN)), [
    ["satiety", "pemikan\u00a0300\u00a0min"],
  ]);
  // decision: D-1027 "„Polewka ziołowa” stands under health in the same way, as „polewka {n} min”."
  assert.deepEqual(dishLines(runOf(BROTH)), [
    ["health", "polewka\u00a0120\u00a0min"],
  ]);
});

// Catches an explanation of satiety that leaves out the dish, its minutes or its 75 %, and one that names
// it where another dish works.
test("the explanation of satiety names „pemikan”, its minutes left and that it slows the fall by 75 %", () => {
  // decision: D-1027 "„Pemikan” stands under satiety in the same way, as „pemikan {n} min”, and the explanation of satiety names it, its minutes left and by how much it slows hunger, as it names the soup."
  assert.equal(
    explain("satiety", PEMMICAN),
    `${explain("satiety", null)} Pemikan działa jeszcze przez 300 min i spowalnia ten spadek o 75 %.`,
  );
  assert.doesNotMatch(explain("satiety", BROTH), /Pemikan|Polewka/);
});

// Catches an explanation of health that counts the broth into its rate, names a percent or nature energy,
// gives another number than the 0,2 the broth adds, or names the broth after another dish was eaten.
test("the explanation of health keeps the rate of the return and adds that the broth gives 0,2 a minute more", () => {
  // decision: D-1027 "The explanation of health keeps the rate of the return it gives without the dish and adds the sentence „Polewka ziołowa działa jeszcze przez {n} min i dodaje do tego powrotu 0,2 na minutę.”"
  const plain = explain("health", null);
  assert.match(plain, /wraca o 0,05 na minutę/);
  assert.equal(
    explain("health", BROTH),
    `${plain} Polewka ziołowa działa jeszcze przez 120 min i dodaje do tego powrotu 0,2 na minutę.`,
  );
  assert.doesNotMatch(explain("health", PEMMICAN), /Polewka|Pemikan/);
});

/** The health one game minute gives a wounded character of a run with the `dish` and `skills` given. */
function gained(dish, skills) {
  const run = {
    ...runOf(dish, skills),
    body: { temperature: 37, satiety: 100, health: 50 },
  };
  const { health } = stepMinute(run, EDGE, programFromRules()).run.body;
  return Math.round((health - 50) * 1e6) / 1e6;
}

/** The number a minute that `text` names between `before` and „na minutę”. */
const named = (text, before) =>
  Number(
    text
      .match(new RegExp(`${before} ([\\d,]+) na minutę`))[1]
      .replace(",", "."),
  );

// Catches a rule of the return, or a number of it, that the screen holds by itself: changed in the rules of
// the game alone, the game would give one number and the explanation say another.
test("the explanation of health names the numbers a game minute gives, the dish's own apart", () => {
  // decision: D-1027 "The explanation of health keeps the rate of the return it gives without the dish and adds the sentence „Polewka ziołowa działa jeszcze przez {n} min i dodaje do tego powrotu 0,2 na minutę.”, its number following the game's data."
  const kept = BALANCE.body.healthRegain;
  const { effect } = ITEMS[BROTH.item].dish;
  const { percent } = effect;
  try {
    // The numbers of the data as they are, and other ones put in the place of each in turn.
    for (const [regain, hastened] of [
      [kept, percent],
      [0.1, percent],
      [kept, 200],
    ]) {
      BALANCE.body.healthRegain = regain;
      effect.percent = hastened;
      for (const count of [0, 2]) {
        const skills = {
          tending: { practice: 0, ranks: { quickHealing: count } },
        };
        const text = explain("health", BROTH, skills);
        const alone = gained(null, skills);
        assert.equal(named(text, "wraca o"), alone);
        assert.equal(
          named(text, "do tego powrotu"),
          Math.round((gained(BROTH, skills) - alone) * 1e6) / 1e6,
        );
      }
    }
  } finally {
    BALANCE.body.healthRegain = kept;
    effect.percent = percent;
  }
});

// Catches the broth taking its share of the return a rank of „Szybkie gojenie” raised.
test("with „Szybkie gojenie” the rate rises and the broth still adds 0,2 a minute", () => {
  const skills = { tending: { practice: 0, ranks: { quickHealing: 2 } } };
  const plain = explain("health", null, skills);
  assert.match(plain, /wraca o 0,15 na minutę/);
  assert.equal(
    explain("health", BROTH, skills),
    `${plain} Polewka ziołowa działa jeszcze przez 120 min i dodaje do tego powrotu 0,2 na minutę.`,
  );
});

// Catches a card of the broth that says it hastens nature energy, and a card of either dish with wrong numbers.
test("the cards of the two dishes say what each does, with its numbers", () => {
  // decision: D-1023 "„Polewka ziołowa” is cooked of 2 herbs and 1 mushroom, gives 30 satiety and is eaten in 5 game minutes, and for 240 game minutes health comes back five times as fast"
  const broth = itemBaseValues("herbBroth").replaceAll("\u00a0", " ");
  assert.match(
    broth,
    /\+30 % sytości · jedzenie 5 min · działa 240 min · przyspiesza powrót zdrowia o 400 %(?= ·|$)/,
  );
  assert.doesNotMatch(broth, /energii natury/);
  // decision: D-1023 "„Pemikan” is cooked of 2 pieces of meat and 3 berries, gives 80 satiety and is eaten in 5 game minutes, and for 480 game minutes satiety falls 75 % slower"
  assert.match(
    itemBaseValues("pemmican").replaceAll("\u00a0", " "),
    /\+80 % sytości · jedzenie 5 min · działa 480 min · zwalnia spadek sytości o 75 %(?= ·|$)/,
  );
});
