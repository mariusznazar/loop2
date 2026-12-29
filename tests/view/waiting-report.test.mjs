// What the report after being away says of an earning loop that waited for its whole set (D-246), its
// pure texts, tested without a browser. The expected wordings are written out from D-246.
import assert from "node:assert/strict";
import { test } from "node:test";
import { createCharacter, newGame } from "../../dist/browser/sim/game.js";
import {
  reportLinesOf,
  reportSummary,
} from "../../dist/browser/view/away-report.js";

/** A game of Ala (1), Ola (2) and Ela (3), in the order they were created. */
function game() {
  let state = newGame();
  for (const name of ["Ala", "Ola", "Ela"])
    state = createCharacter(state, name).state;
  return state;
}

const line = (characterId, minutes, rest = {}) => ({
  characterId,
  minutes,
  chest: {},
  resurrectionUsed: false,
  stop: null,
  ...rest,
});
const waited = (minutes, missing = null) => ({ waited: { minutes, missing } });
const stopped = (characterId, minutes, rest = {}) =>
  line(characterId, minutes, {
    stop: { generation: 2, away: true },
    ...rest,
  });

const textOf = (report) =>
  reportLinesOf({ awayReport: [report], loops: {}, camp: game().camp }, 1)[0]
    .text;

const summaryOf = (awayReport) => {
  const { team, camp } = game();
  return reportSummary({ team, camp, awayReport });
};

const FLINT = [{ item: "flint", count: 1 }];

// Catches the time waited or what is missing left out, put after the chest, or the time in minutes
// from an hour on.
test("the line of a loop that waited says how long and what is missing, before the chest", () => {
  // decision: D-246 "A `text` line whose loop waited in the absence says how long, as D-244 gives, and, where it still waits, what is missing"
  assert.equal(
    textOf(
      line(1, 480, {
        chest: { stick: 3 },
        resurrectionUsed: true,
        ...waited(239, FLINT),
      }),
    ),
    "480 min · czekała na komplet 3 godz., brakuje: krzesiwo 1 · skrzynka: patyk +3 · wskrzeszenie zużyte",
  );
  assert.equal(
    textOf(line(1, 90, waited(59, [...FLINT, { item: "stick", count: 6 }]))),
    "90 min · czekała na komplet 59 min, brakuje: krzesiwo 1, patyk 6",
  );
});

// Catches „brakuje” said of a loop that set off before the absence ended, or with nothing after it for
// one that waited only for its character's action to end.
test("the line says nothing is missing where the loop did not wait at the end, or waited only for an action", () => {
  // decision: D-246 "A `text` line whose loop waited in the absence says how long, as D-244 gives, and, where it still waits, what is missing"
  for (const missing of [null, []])
    assert.equal(
      textOf(line(1, 480, waited(60, missing))),
      "480 min · czekała na komplet 1 godz.",
    );
});

// Catches the time waited added to the fixed words of a stopped line.
test("the line of a loop a death stopped says nothing of its waiting", () => {
  // decision: D-246 "A `text` line whose loop waited in the absence says how long, as D-244 gives, and, where it still waits, what is missing"
  assert.equal(textOf(stopped(1, 7, waited(7))), textOf(stopped(1, 7)));
});

// Catches a loop that waited the whole absence counted among those that went on, one that waited a
// part of it counted apart, and the parts in another order.
test("the sentence counts apart the loops that waited the whole absence, after those that stopped", () => {
  // decision: D-246 "A `text` line whose loop waited in the absence says how long, as D-244 gives, and, where it still waits, what is missing; the sentence counts apart, after the loops that stopped, those that waited the whole absence: „Bez ciebie 1 pętla czekała na komplet, 2 chodziły bez przeszkód.”"
  assert.deepEqual(
    summaryOf([
      line(1, 480, waited(480, FLINT)),
      line(2, 480, waited(479)),
      line(3, 480),
    ]),
    {
      text: "Bez ciebie 1 pętla czekała na komplet, 2 chodziły bez przeszkód.",
      danger: false,
    },
  );
  assert.deepEqual(
    summaryOf([line(1, 480), line(2, 480, waited(480)), stopped(3, 7)]),
    {
      text: "Bez ciebie 1 pętla stanęła, 1 czekała na komplet, 1 chodziła bez przeszkód.",
      danger: true,
    },
  );
  // A loop that waited until a death stopped it is a loop that stopped.
  assert.deepEqual(summaryOf([stopped(1, 7, waited(7))]), {
    text: "Bez ciebie 1 pętla stanęła.",
    danger: true,
  });
});

// Catches a count not declined, the noun missing from the first part or repeated after it.
test("the loops that waited are declined, with the noun only at the first part", () => {
  // decision: D-246 "A `text` line whose loop waited in the absence says how long, as D-244 gives, and, where it still waits, what is missing; the sentence counts apart, after the loops that stopped, those that waited the whole absence"
  const waiting = (count) =>
    Array.from({ length: count }, (_, at) =>
      line((at % 3) + 1, 5, waited(5, FLINT)),
    );
  for (const [report, text] of [
    [waiting(1), "Bez ciebie 1 pętla czekała na komplet."],
    [waiting(2), "Bez ciebie 2 pętle czekały na komplet."],
    [waiting(5), "Bez ciebie 5 pętli czekało na komplet."],
    [
      [stopped(1, 3), ...waiting(2)],
      "Bez ciebie 1 pętla stanęła, 2 czekały na komplet.",
    ],
    [
      [stopped(1, 3), ...waiting(5)],
      "Bez ciebie 1 pętla stanęła, 5 czekało na komplet.",
    ],
  ])
    assert.equal(summaryOf(report).text, text);
});
