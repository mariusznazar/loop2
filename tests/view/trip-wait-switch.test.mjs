// The switch of the trip plan in React (D-179, D-180): „Wchodź z tym, co jest” / „Czekaj na komplet”
// above the list „Zabierz”, and „czeka na komplet” in the folded line. The harness stands first, and
// every comparison is of plain data (D-268).
import { assert, inAct, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { createElement } from "react";
import { createRoot } from "react-dom/client";
import { TripPlanView } from "../../dist/browser/view/trip-plan.js";
import { emptyProgram } from "../../dist/browser/sim/programs.js";

const ANY = "Wchodź z tym, co jest";
const WHOLE = "Czekaj na komplet";

/** A program of the given trip plan; its other parts are those of an empty program. */
const withPlan = (tripPlan) => ({ ...emptyProgram(), tripPlan });

/** Draws the trip plan of `program`, each commit drawn again as the page does; `commits` collects them. */
async function draw(document, program) {
  const container = document.createElement("div");
  document.body.append(container);
  const root = createRoot(container);
  const commits = [];
  const show = (current) =>
    createElement(TripPlanView, {
      program: current,
      items: ["stick", "berry"],
      onCommit: (next) => {
        commits.push(next);
        root.render(show(next));
      },
    });
  await inAct(() => root.render(show(program)));
  return { root: container, commits };
}

/** Clicks the element `inAct`, as a browser clicks it. */
const click = (element) =>
  inAct(() => {
    element.click();
  });

const line = (root) => root.querySelector(".trip-plan-line");
const unfold = (root) => click(line(root).querySelector("button"));
const button = (root, text) =>
  [...root.querySelectorAll("button")].find((b) => b.textContent === text);
const pressed = (root) =>
  [ANY, WHOLE].map((text) => button(root, text).getAttribute("aria-pressed"));

test("a click on „Czekaj na komplet” gives the program with the key, and „Wchodź z tym, co jest” removes it", async () => {
  // decision: D-180 "In that section, above the list „Zabierz”, stands the switch „Wchodź z tym, co jest” / „Czekaj na komplet” of the trip plan (D-179)"
  // decision: D-182 "The switch of the trip plan of a new program, and of one from a saved game state that holds no switch, stands at „Wchodź z tym, co jest” (D-179)"
  await withPage(async ({ document }) => {
    const plan = { take: [{ item: "stick", count: 5 }], bring: [] };
    const { root, commits } = await draw(document, withPlan(plan));
    await unfold(root);
    assert.deepEqual(pressed(root), ["true", "false"]);

    await click(button(root, WHOLE));
    assert.deepEqual(commits.at(-1), withPlan({ ...plan, waitForAll: true }));
    assert.deepEqual(pressed(root), ["false", "true"]);

    await click(button(root, ANY));
    assert.deepEqual(commits.at(-1), withPlan(plan));
    assert.equal("waitForAll" in commits.at(-1).tripPlan, false);
    assert.equal(commits.length, 2);
  });
});

test("a click on the value in force commits nothing", async () => {
  await withPage(async ({ document }) => {
    const { root, commits } = await draw(
      document,
      withPlan({ take: [], bring: [], waitForAll: true }),
    );
    await unfold(root);
    await click(button(root, WHOLE));
    assert.equal(commits.length, 0);
  });
});

test("the switch is a named group above the list „Zabierz”", async () => {
  // decision: D-180 "In that section, above the list „Zabierz”, stands the switch „Wchodź z tym, co jest” / „Czekaj na komplet” of the trip plan (D-179)"
  await withPage(async ({ document }) => {
    const { root } = await draw(document, emptyProgram());
    assert.equal(root.querySelector('[role="group"]'), null, "folded: none");
    await unfold(root);
    const group = root.querySelector('[role="group"]');
    assert.equal(group.getAttribute("aria-label"), "Wejście na mapę");
    const follows = group.compareDocumentPosition(root.querySelector("h4"));
    assert.ok(follows & 4, "the heading „Zabierz” stands after the switch");
  });
});

test("the folded line of a plan that waits holds „czeka na komplet”, with and without things", async () => {
  // decision: D-180 "In that section, above the list „Zabierz”, stands the switch „Wchodź z tym, co jest” / „Czekaj na komplet” of the trip plan (D-179), and with the section folded and „Czekaj na komplet” set its line holds „czeka na komplet”"
  await withPage(async ({ document }) => {
    const stick = [{ item: "stick", count: 5 }];
    for (const [take, waitForAll, expected] of [
      [stick, true, true],
      [[], true, true],
      [stick, undefined, false],
      [[], undefined, false],
    ]) {
      const plan = { take, bring: [], ...(waitForAll && { waitForAll }) };
      const { root } = await draw(document, withPlan(plan));
      const holds = () => line(root).textContent.includes("czeka na komplet");
      assert.equal(holds(), expected, `${take.length} things, ${waitForAll}`);
      await unfold(root);
      assert.equal(holds(), false, "unfolded, the switch says it");
    }
  });
});
