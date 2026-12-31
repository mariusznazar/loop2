// The line of the camp in the report after being away (D-246, D-1009): its pure text, the lines of a
// card, the sentence above the tabs and the screen drawn anew. Expected words are written out from
// the decisions, not computed from the module. The screen runs on jsdom through page-document.mjs
// (D-264), which proves the elements it builds, never real layout or rendering.
import { assert, inAct, press } from "./page-document.mjs";
import { test } from "node:test";
import { createCharacter, newGame } from "../../dist/browser/sim/game.js";
import {
  reportLinesOf,
  reportSummary,
} from "../../dist/browser/view/away-report.js";
import { campReportText } from "../../dist/browser/view/camp-report.js";
import { createHeadquarters } from "../../dist/browser/view/headquarters.js";

/** A game with Ala (1) and Ola (2). */
function game() {
  let state = newGame();
  for (const name of ["Ala", "Ola"]) state = createCharacter(state, name).state;
  return state;
}

const campLineOf = (characterId, rest = {}) => ({
  characterId,
  minutes: 600,
  made: {},
  practice: {},
  stops: [],
  ...rest,
});

const textOf = (rest, leaveAtLeast = {}) =>
  campReportText(campLineOf(1, rest), leaveAtLeast);

const noFood = { kind: "hunger", cause: "noFood" };
const stood = (stop, minutes) => ({ stop, minutes });

// Catches another wording of the line than the one of the task and the decision.
test("the line says what was made, the practice and how long and why the work stood", () => {
  // decision: D-1009 "Each character with a camp program (D-991) that spent at least one game minute at the camp in the absence has in the report (D-246) one line of the camp, under the line of its earning loop where it has one, which says what it made, the practice it got, and how long and why its work stood, as „W obozie: zrobione suszone jagody ×12, wprawa Jedzenie +12; praca stała 3 godz.: brak jedzenia”, with no „Odbierz”."
  assert.equal(
    textOf({
      made: { driedBerry: 12 },
      practice: { eating: 12 },
      stops: [stood(noFood, 180)],
    }),
    "W obozie: zrobione suszone jagody ×12, wprawa Jedzenie +12; praca stała 3 godz.: brak jedzenia",
  );
});

// Catches things or skills taken in the order of the line's keys, and „zrobione” or „wprawa” said
// once for each.
test("made things and practice stand in the order of the data, each list after one word", () => {
  assert.equal(
    textOf({
      made: { driedBerry: 12, bandage: 2 },
      practice: { eating: 12, campfireCrafting: 3 },
    }),
    "W obozie: zrobione opatrunki ×2, suszone jagody ×12, wprawa Wytwarzanie ogniska +3, Jedzenie +12",
  );
});

// Catches a cooking counted as one thing made, or its portions written in the singular or left out of
// the „zrobione” part, where the portions stand as the things made do.
test("the portions of a cooking stand in „zrobione” as the things made do", () => {
  // decision: D-1009 "A cooking counts in what that line says the character made by the portions it gave."
  assert.equal(
    textOf({ made: { berrySoup: 3 } }),
    "W obozie: zrobione zupy jagodowe ×3",
  );
  assert.equal(
    textOf({ made: { berrySoup: 1 } }),
    "W obozie: zrobione zupy jagodowe ×1",
  );
});

// Catches the meat dressed or dried at the camp named as several things.
test("meat stands in „zrobione” in the singular, whatever its count", () => {
  assert.equal(
    textOf({ made: { meat: 8, driedMeat: 2 } }),
    "W obozie: zrobione mięso ×8, suszone mięso ×2",
  );
});

// Catches an empty part drawn, and the separator before the stops kept with nothing before them.
test("an empty part is left out, and the stops stand first where nothing stands before them", () => {
  assert.equal(
    textOf({ made: { driedBerry: 1 } }),
    "W obozie: zrobione suszone jagody ×1",
  );
  assert.equal(
    textOf({ practice: { eating: 2 } }),
    "W obozie: wprawa Jedzenie +2",
  );
  assert.equal(
    textOf({ practice: { eating: 2 }, stops: [stood(noFood, 45)] }),
    "W obozie: wprawa Jedzenie +2; praca stała 45 min: brak jedzenia",
  );
  assert.equal(
    textOf({ stops: [stood(noFood, 45)] }),
    "W obozie: praca stała 45 min: brak jedzenia",
  );
  assert.equal(textOf({}), "W obozie: nic nie zrobione");
});

// Catches stops in the order they came, „praca stała” said again, and the number to leave left out.
test("the stops stand in the order hunger, fire, energy, the number to leave, full chest, missing things", () => {
  assert.equal(
    textOf(
      {
        stops: [
          stood({ kind: "missing", item: "stick" }, 1),
          stood({ kind: "full" }, 2),
          stood({ kind: "leave", item: "berry" }, 3),
          stood({ kind: "energy" }, 6),
          stood({ kind: "fire", noEnergy: true }, 4),
          stood({ kind: "hunger", cause: "noRule" }, 5),
        ],
      },
      { berry: 6 },
    ),
    "W obozie: praca stała 5 min: głód, program nie ma reguły Zjedz, 4 min: ognisko zgasło, brak energii natury, 6 min: brak energii natury, 3 min: zostaw co najmniej 6: jagoda, 2 min: skrzynka pełna, 1 min: brakuje: patyk",
  );
});

// Catches an hour written as „60 min”, „godz.” with a zero of minutes, and hours left as minutes.
test("a time below an hour is in minutes, from an hour on in hours with the minutes over", () => {
  const timeOf = (minutes) =>
    textOf({ stops: [stood(noFood, minutes)] }).replace(
      /^W obozie: praca stała (.*): brak jedzenia$/,
      "$1",
    );
  assert.deepEqual([1, 59, 60, 61, 90, 180, 1441].map(timeOf), [
    "1 min",
    "59 min",
    "1 godz.",
    "1 godz. 1 min",
    "1 godz. 30 min",
    "3 godz.",
    "24 godz. 1 min",
  ]);
});

const loopLineOf = (characterId) => ({
  characterId,
  minutes: 5,
  chest: {},
  resurrectionUsed: false,
  stop: null,
});

const reported = (state, awayReport, report) => ({
  ...state,
  awayReport,
  camp: { ...state.camp, report },
});

// Catches the camp line above the loop's, in another card, with „Odbierz” or in danger.
test("a card holds the line of the camp under the lines of its loops, in text, with no „Odbierz”", () => {
  // decision: D-1009 "Each character with a camp program (D-991) that spent at least one game minute at the camp in the absence has in the report (D-246) one line of the camp, under the line of its earning loop where it has one, which says what it made, the practice it got, and how long and why its work stood, as „W obozie: zrobione suszone jagody ×12, wprawa Jedzenie +12; praca stała 3 godz.: brak jedzenia”, with no „Odbierz”."
  const state = reported(
    game(),
    [loopLineOf(1)],
    [campLineOf(2), campLineOf(1, { practice: { eating: 1 } })],
  );
  assert.deepEqual(reportLinesOf(state, 1), [
    { text: "5 min", danger: false, takeFor: null },
    { text: "W obozie: wprawa Jedzenie +1", danger: false, takeFor: null },
  ]);
  assert.deepEqual(reportLinesOf(state, 2), [
    { text: "W obozie: nic nie zrobione", danger: false, takeFor: null },
  ]);
});

const whole = stood(noFood, 600);
const part = stood(noFood, 599);
const summaryOf = (awayReport, report) =>
  reportSummary(reported(game(), awayReport, report));

// Catches lines of the camp counted as loops, and „stała” said while one of the characters worked.
test("with lines of the camp alone the sentence says that the camp worked, or in warning that it stood", () => {
  // decision: D-1009 "Where the report holds lines of the camp alone, the sentence above the tabs of Siedziba reads „Obóz pracował bez ciebie.”, or „Praca w obozie stała.” where the work of each of those characters stood the whole time."
  const worked = { text: "Obóz pracował bez ciebie.", danger: false };
  assert.deepEqual(summaryOf([], [campLineOf(1)]), worked);
  assert.deepEqual(
    summaryOf(
      [],
      [campLineOf(1, { stops: [whole] }), campLineOf(2, { stops: [part] })],
    ),
    worked,
  );
  assert.deepEqual(
    summaryOf(
      [],
      [
        campLineOf(1, { stops: [whole] }),
        campLineOf(2, {
          stops: [stood(noFood, 200), stood({ kind: "full" }, 400)],
        }),
      ],
    ),
    { text: "Praca w obozie stała.", danger: false, warning: true },
  );
  assert.equal(summaryOf([], [campLineOf(9)]), null);
});

test("with a line of a loop the sentence counts the loops alone, whatever the camp did", () => {
  // decision: D-246 "While the report holds a line, one row above the tabs of Siedziba holds a sentence that counts its lines of earning loops, each line of an earning loop a death stopped as a loop that stopped and every other such line as a loop that went on, in `danger` where a loop stopped and in `positive` otherwise, then „Skrzynka jest pełna.” in `warning` where the chest is full, and one button „Zamknij” that closes the whole report."
  assert.deepEqual(
    summaryOf([loopLineOf(1)], [campLineOf(2, { stops: [whole] })]),
    { text: "Bez ciebie 1 pętla chodziła bez przeszkód.", danger: false },
  );
});

// Catches the camp's report left out of what makes Siedziba draw anew, the sentence of a camp that
// stood in another role than `warning`, and „Zamknij” missing.
test("Siedziba draws the line and the sentence anew where the camp's report changes", async () => {
  const root = globalThis.document.createElement("div");
  globalThis.document.body.append(root);
  const state = game();
  const calls = [];
  const propsOf = (report) => ({
    state: { ...state, camp: { ...state.camp, report } },
    nowMs: 0,
  });
  let screen = null;
  await inAct(() => {
    screen = createHeadquarters({
      controls: { closeReport: () => calls.push("closeReport") },
      props: propsOf([]),
    });
    root.append(screen.element);
  });
  const row = root.querySelector(".away-report");
  const lines = () =>
    [...root.querySelectorAll(".away-report-line")].map(
      (line) => line.textContent,
    );
  assert.equal(row.hidden, true);

  await inAct(() =>
    screen.update(propsOf([campLineOf(1, { stops: [whole] })])),
  );
  assert.equal(row.hidden, false);
  const sentence = row.querySelector(".away-report-summary");
  assert.equal(sentence.textContent, "Praca w obozie stała.");
  assert.equal(sentence.className, "away-report-summary warning");
  assert.deepEqual(lines(), ["W obozie: praca stała 10 godz.: brak jedzenia"]);

  const close = [...row.querySelectorAll("button")].find(
    (button) => button.textContent === "Zamknij",
  );
  await press(close);
  assert.deepEqual(calls, ["closeReport"]);
  await inAct(() => screen.dispose());
  root.remove();
});

// Catches a number to leave left out of what makes Siedziba draw anew: the report stays the same
// while the words of its stop change.
test("Siedziba draws the line anew where the number to leave changes under the same report", async () => {
  const root = globalThis.document.createElement("div");
  globalThis.document.body.append(root);
  const state = game();
  const report = [
    campLineOf(1, { stops: [stood({ kind: "leave", item: "berry" }, 30)] }),
  ];
  const propsOf = (leaveAtLeast) => ({
    state: { ...state, camp: { ...state.camp, report, leaveAtLeast } },
    nowMs: 0,
  });
  let screen = null;
  await inAct(() => {
    screen = createHeadquarters({ controls: {}, props: propsOf({ berry: 6 }) });
    root.append(screen.element);
  });
  const line = () => root.querySelector(".away-report-line").textContent;
  assert.equal(
    line(),
    "W obozie: praca stała 30 min: zostaw co najmniej 6: jagoda",
  );
  await inAct(() => screen.update(propsOf({ berry: 4 })));
  assert.equal(
    line(),
    "W obozie: praca stała 30 min: zostaw co najmniej 4: jagoda",
  );
  await inAct(() => screen.dispose());
  root.remove();
});
