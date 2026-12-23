// A gone thing in the trip plan (D-547, D-181): the folded line and the unfolded lists show it marked in
// its place, its own select list holds the marked text as the present value, its count, „↑”, „↓” and
// „Usuń” work as for any position, choosing a thing replaces it, and the empty-loop mark counts only the
// positions that work. The harness stands first, and every comparison is of plain data (D-268).
import { assert, inAct, typeInto, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { createElement } from "react";
import { createRoot } from "react-dom/client";
import { TripPlanView } from "../../dist/browser/view/trip-plan.js";
import { emptyLoopMark } from "../../dist/browser/view/trip-lines.js";
import { emptyProgram } from "../../dist/browser/sim/programs.js";

const OFFERED = ["stick", "berry", "moss"];
const MARKED = "nie działa w tej wersji: tłuk";
const EMPTY_LOOP = "Pętla nic nie zarobi do skrzynki";

/** A program of the given trip plan; its other parts are those of an empty program. */
const withTrip = (take, bring = []) => ({
  ...emptyProgram(),
  tripPlan: { take, bring },
});

/**
 * Draws the trip plan of `program` so that each commit draws the program it gives, as the page does;
 * `commits` collects each program it gives.
 */
async function drawAgain(document, program, items = OFFERED) {
  const container = document.createElement("div");
  document.body.append(container);
  const root = createRoot(container);
  const commits = [];
  const show = (current) =>
    createElement(TripPlanView, {
      program: current,
      items,
      onCommit: (next) => {
        commits.push(next);
        root.render(show(next));
      },
    });
  await inAct(() => root.render(show(program)));
  return { root: container, commits };
}

const lineButton = (root) =>
  root.querySelector(".trip-plan-line").querySelector("button");
const labelled = (root, label) => root.querySelector(`[aria-label="${label}"]`);
const labelledAll = (root, label) => [
  ...root.querySelectorAll(`[aria-label="${label}"]`),
];

/** Clicks the element `inAct`, as a browser clicks it. */
const click = (element) =>
  inAct(() => {
    element.click();
  });

/** Chooses `value` in a select list the way the browser reports it: the value, then a change event. */
const choose = (select, value) =>
  inAct(() => {
    select.value = value;
    select.dispatchEvent(
      new select.ownerDocument.defaultView.Event("change", { bubbles: true }),
    );
  });

test("a list whose bring holds only a gone thing shows it marked in the folded line, and the empty loop mark stands", async () => {
  // decision: D-547 "An action, a condition or a part of one, a list of conditions whose connective is gone, or an item of the trip plan that the game's data no longer hold stays in its place in a carried program as an element that does not work in this version: it holds its former name alone, in the trip plan with its count, and its place always reads „nie działa w tej wersji: {name}”."
  // decision: D-547 "A trip plan whose list of what comes out holds nothing but such elements earns nothing"
  await withPage(async ({ document }) => {
    const plan = { take: [], bring: [{ gone: "tłuk", count: 2 }] };
    const { root } = await drawAgain(document, {
      ...emptyProgram(),
      tripPlan: plan,
    });
    const side = root.querySelectorAll(".trip-plan-side")[1];
    assert.equal(
      side.textContent,
      `Wynieś${MARKED}2`,
      "the list names the marked text, then the count",
    );
    assert.equal(
      side.querySelectorAll(".icon-mask").length,
      0,
      "a gone thing has no icon",
    );
    assert.equal(emptyLoopMark(plan), EMPTY_LOOP, "the loop earns nothing");
    assert.equal(
      emptyLoopMark({ take: [], bring: [{ item: "stick", count: 1 }] }),
      null,
      "a working position leaves no mark",
    );
  });
});

test("unfolded, a gone position's select holds its marked text as the present value and offers the items its list does not hold", async () => {
  // decision: D-181 "In place of an item a position can hold an element that does not work in this version (D-547), one of each name on a list, with a count of the same bounds, which the player can change or delete with the position."
  // decision: D-547 "An action, a condition or a part of one, a list of conditions whose connective is gone, or an item of the trip plan that the game's data no longer hold stays in its place in a carried program as an element that does not work in this version: it holds its former name alone, in the trip plan with its count, and its place always reads „nie działa w tej wersji: {name}”."
  await withPage(async ({ document }) => {
    const { root } = await drawAgain(
      document,
      withTrip(
        [],
        [
          { gone: "tłuk", count: 2 },
          { item: "berry", count: 1 },
        ],
      ),
    );
    await click(lineButton(root));
    const select = labelled(root, "Wynieś: przedmiot");
    assert.equal(
      select.value,
      "gone/0",
      "the marked text is the present value",
    );
    assert.deepEqual(
      [...select.options].map((option) => option.textContent),
      [MARKED, "patyk", "mech"],
      "the marked text, then the items the list does not hold",
    );
    const other = root.querySelectorAll("select")[1];
    assert.equal(other.value, "berry", "the item row keeps its item");
    assert.ok(
      ![...other.options].some((option) => option.textContent === MARKED),
      "the marked text is not among the choices of another field",
    );
  });
});

test("choosing a thing replaces the gone position in its place and keeps its count", async () => {
  // decision: D-181 "In place of an item a position can hold an element that does not work in this version (D-547), one of each name on a list, with a count of the same bounds, which the player can change or delete with the position."
  await withPage(async ({ document }) => {
    const { root, commits } = await drawAgain(
      document,
      withTrip(
        [],
        [
          { gone: "tłuk", count: 3 },
          { item: "berry", count: 1 },
        ],
      ),
    );
    await click(lineButton(root));
    await choose(labelled(root, "Wynieś: przedmiot"), "stick");
    assert.deepEqual(commits.at(-1).tripPlan.bring, [
      { item: "stick", count: 3 },
      { item: "berry", count: 1 },
    ]);
  });
});

test("a count typed in a gone position commits that position with its gone name kept", async () => {
  // decision: D-547 "An action, a condition or a part of one, a list of conditions whose connective is gone, or an item of the trip plan that the game's data no longer hold stays in its place in a carried program as an element that does not work in this version: it holds its former name alone, in the trip plan with its count, and its place always reads „nie działa w tej wersji: {name}”."
  await withPage(async ({ document }) => {
    const { root, commits } = await drawAgain(
      document,
      withTrip([], [{ gone: "tłuk", count: 3 }]),
    );
    await click(lineButton(root));
    const count = labelled(root, "Wynieś: liczba");
    await inAct(() => count.focus());
    await typeInto(count, "5");
    await inAct(() => count.blur());
    assert.deepEqual(commits.at(-1).tripPlan.bring, [
      { gone: "tłuk", count: 5 },
    ]);
  });
});

test("gone positions move and are removed in their order, as any position is", async () => {
  // decision: D-547 "The player replaces it with an element of today or deletes it"
  await withPage(async ({ document }) => {
    const { root, commits } = await drawAgain(
      document,
      withTrip(
        [],
        [
          { gone: "tłuk", count: 1 },
          { gone: "łuk", count: 2 },
        ],
      ),
    );
    await click(lineButton(root));
    await click(labelledAll(root, "Wynieś: w górę")[1]);
    assert.deepEqual(commits.at(-1).tripPlan.bring, [
      { gone: "łuk", count: 2 },
      { gone: "tłuk", count: 1 },
    ]);
    await click(labelledAll(root, "Wynieś: usuń przedmiot")[1]);
    assert.deepEqual(commits.at(-1).tripPlan.bring, [
      { gone: "łuk", count: 2 },
    ]);
  });
});

test("Dodaj przedmiot adds an item beside a gone position and never offers the marked text", async () => {
  await withPage(async ({ document }) => {
    const { root, commits } = await drawAgain(
      document,
      withTrip([], [{ gone: "tłuk", count: 2 }]),
    );
    await click(lineButton(root));
    await click(labelled(root, "Wynieś: dodaj przedmiot"));
    assert.deepEqual(commits.at(-1).tripPlan.bring, [
      { gone: "tłuk", count: 2 },
      { item: "stick", count: 1 },
    ]);
  });
});
