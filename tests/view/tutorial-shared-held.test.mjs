// The held advice of a common condition, as `nextShared` takes it from the reports of the program panel
// (D-810, D-525): a report of the panel that holds the advice keeps it while the program it shows and the group
// it names still stand, and a closed editing alone begins a new one. Pure; the tracker that calls it is
// tested in tests/view/tutorial-tracker.test.mjs.
import assert from "node:assert/strict";
import { test } from "node:test";
import { nextShared } from "../../dist/browser/view/tutorial-shared.js";

const advice = (groupId) => ({
  groupId,
  place: "rule",
  count: 3,
  firstRuleId: groupId * 10,
  condition: { kind: "always" },
});

const held = { owner: "programs", place: "saved:1", advice: advice(1) };

test("a report of the holding panel with another group's advice keeps the held one, while its group stands", () => {
  const next = nextShared(held, {
    owner: "programs",
    place: "saved:1",
    groups: [1, 2],
    advice: advice(2),
  });
  assert.equal(next, held);
});

test("a report of the holding panel for another program keeps the held one", () => {
  const next = nextShared(held, {
    owner: "programs",
    place: "saved:2",
    groups: [1, 2],
    advice: advice(1),
  });
  assert.equal(next, held);
});

test("a report of the holding panel whose group is gone takes the advice of the group that replaces it", () => {
  const next = nextShared(held, {
    owner: "programs",
    place: "saved:1",
    groups: [2],
    advice: advice(2),
  });
  assert.deepEqual(next, {
    owner: "programs",
    place: "saved:1",
    advice: advice(2),
  });
});

test("a closed editing begins the advice it reports, whatever is held", () => {
  const next = nextShared(held, {
    owner: "programs",
    place: "saved:1",
    groups: [1, 2],
    advice: advice(2),
    closed: true,
  });
  assert.deepEqual(next, {
    owner: "programs",
    place: "saved:1",
    advice: advice(2),
  });
});
