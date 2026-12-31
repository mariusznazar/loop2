// The picks and the counter of the chronicle memory of the screen of a map run (D-346, D-515, D-339):
// the pick of the phone layout beside that of the computer layout, each held through the whole map
// run and across a change of the layout, and the count of the entries gained while the chronicle is
// not shown in the layout in force. Results come from the real functions of the simulation where the
// case is about the game's flow, and are written out by hand where it is about one event.
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  createCharacter,
  end,
  newGame,
  restart,
  send,
} from "../../dist/browser/sim/game.js";
import { createChronicle } from "../../dist/browser/view/chronicle.js";
import { withEdgeSolved } from "../sim/understanding-fixture.mjs";

const SENT = { mapId: "forest", characterId: 1 };
const REAL_MS = 1760000000003;

const started = (minute) => ({
  kind: "activityStarted",
  minute,
  activity: { kind: "rule", ruleId: 1, action: { kind: "explore" } },
  stepTo: null,
});
const attacked = (minute) => ({ kind: "attacked", minute, creature: "wolf" });

/** A new game with one character, not yet sent. */
function readyGame() {
  return createCharacter(withEdgeSolved(newGame()), "Ala").state;
}

/**
 * A chronicle told `layout`, with the send of the character recorded; `state` is the game the send
 * returned. The program of a new game holds no rule, so the send gives one entry, a wait.
 */
function sentIn(layout) {
  const before = readyGame();
  const chronicle = createChronicle(before);
  chronicle.setLayout(layout);
  const sent = send(before, SENT, REAL_MS);
  chronicle.record(sent, before);
  return { chronicle, state: sent.state };
}

/** Records a result of the given events on `state`, as a reading of the clock gives one. */
function recordEvents(chronicle, state, events) {
  chronicle.record({ state, events }, state);
}

const picks = (chronicle) => {
  const { tab, phoneTab } = chronicle.snapshot();
  return { tab, phoneTab };
};

// Catches the phone's pick starting anywhere but „Program”, or the computer's pick moved by the
// second pick's existence, in a chronicle built from a game with no map run and in one built from a
// loaded map run: after a reload both stand at their first tab.
test("a chronicle built before or after a load starts with „Program” picked on the phone and „Kronika” on the computer, and no new entry", () => {
  // decision: D-515 "„Program” stands picked when the character is sent to the map and after a reload of the page"
  const fresh = createChronicle(readyGame());
  assert.deepEqual(picks(fresh), { tab: "chronicle", phoneTab: "program" });
  assert.equal(fresh.snapshot().newEntries, 0);

  const { state } = sentIn("phone");
  const loaded = createChronicle(state);
  assert.deepEqual(picks(loaded), { tab: "chronicle", phoneTab: "program" });
  assert.equal(loaded.snapshot().newEntries, 0);
});

// Catches a phone pick that goes back to „Program” at some result (a rule panel's change of the copy,
// an entry, an attack), at „Restart”, or that a pick of the phone writes into the computer's pick or
// the other way: each layout holds its own through the whole map run.
test("the pick of the phone and the pick of the computer each hold through results and „Restart”, one never moving the other", () => {
  // decision: D-515 "„Program” stands picked when the character is sent to the map and after a reload of the page, and a pick holds through the whole map run, through leaving its screen and coming back and through „Restart”"
  // decision: D-346 "The phone layout keeps a pick of its own among its tabs (D-515)"
  const { chronicle, state } = sentIn("phone");
  chronicle.pickPhoneTab("backpack");
  assert.deepEqual(picks(chronicle), {
    tab: "chronicle",
    phoneTab: "backpack",
  });
  chronicle.pickTab("terrain");
  assert.deepEqual(picks(chronicle), { tab: "terrain", phoneTab: "backpack" });

  recordEvents(chronicle, state, [started(3), attacked(5)]);
  assert.deepEqual(picks(chronicle), { tab: "terrain", phoneTab: "backpack" });

  chronicle.record(restart(state), state);
  assert.deepEqual(picks(chronicle), { tab: "terrain", phoneTab: "backpack" });
});

// Catches a send that keeps the phone's pick (the player would meet the chronicle or the backpack
// where „Program” is promised), or one that resets only one of the two picks.
test("a send picks „Program” on the phone and „Kronika” on the computer, a send after „Zakończ” included", () => {
  // decision: D-515 "„Program” stands picked when the character is sent to the map and after a reload of the page"
  const { chronicle, state } = sentIn("phone");
  chronicle.pickPhoneTab("backpack");
  chronicle.pickTab("terrain");
  const ended = end(state);
  chronicle.record(ended, state);
  assert.deepEqual(picks(chronicle), { tab: "terrain", phoneTab: "backpack" });
  chronicle.pickPhoneTab("terrain");
  chronicle.record(restart(state), state);
  assert.deepEqual(
    picks(chronicle),
    { tab: "terrain", phoneTab: "terrain" },
    "„Teren” of each layout holds through „Restart”",
  );
  chronicle.record(send(ended.state, SENT, REAL_MS + 1), ended.state);
  assert.deepEqual(picks(chronicle), { tab: "chronicle", phoneTab: "program" });
});

// Catches a change of layout that carries one pick over into the other, turns „Teren” into „Plecak”,
// or sends a pick back to its first tab: D-346 names these as what it violates.
test("a change of the layout in the middle of a map run changes neither pick, and the new layout shows its own", () => {
  // decision: D-346 "The phone layout keeps a pick of its own among its tabs (D-515), and a change of the width of the browser window across the threshold of the phone layout (D-396) during a map run changes neither pick"
  const { chronicle } = sentIn("computer");
  chronicle.pickTab("terrain");

  chronicle.setLayout("phone");
  assert.deepEqual(picks(chronicle), { tab: "terrain", phoneTab: "program" });
  chronicle.pickPhoneTab("backpack");
  chronicle.setLayout("computer");
  assert.deepEqual(picks(chronicle), { tab: "terrain", phoneTab: "backpack" });
  chronicle.pickTab("chronicle");
  chronicle.setLayout("phone");
  assert.deepEqual(picks(chronicle), {
    tab: "chronicle",
    phoneTab: "backpack",
  });
});

// Catches a counter that counts only the entries of results, not each entry of a result; one that
// counts while the chronicle is shown; one that does not stop at the pick of „Kronika”; and one that
// counts while the pick of the phone is „Kronika” but the layout is the computer's, or the other way.
test("an entry gained while the chronicle is not shown in the layout in force adds one, showing it zeroes the count", () => {
  // decision: D-515 "The counter of „Kronika” is a part of the chronicle and lives with its entries in the memory of the page (D-339), neither in the game state, nor in the save, nor in the storage of the browser: a new entry while its tab is not shown raises it, showing the tab clears it"
  const { chronicle, state } = sentIn("phone");
  assert.equal(
    chronicle.snapshot().newEntries,
    1,
    "the send's wait, „Program” shown",
  );
  recordEvents(chronicle, state, [started(3), started(4), attacked(5)]);
  assert.equal(
    chronicle.snapshot().newEntries,
    3,
    "two more entries; the paragraph is none",
  );

  chronicle.pickPhoneTab("chronicle");
  assert.equal(chronicle.snapshot().newEntries, 0, "„Kronika” shown");
  recordEvents(chronicle, state, [started(6)]);
  assert.equal(chronicle.snapshot().newEntries, 0, "an entry while shown");

  chronicle.pickPhoneTab("backpack");
  recordEvents(chronicle, state, [started(7)]);
  assert.equal(
    chronicle.snapshot().newEntries,
    1,
    "„Plecak” shown, the chronicle not",
  );
});

// Catches a counter that follows the pick of the other layout: „Teren” picked on the computer makes
// the chronicle not shown there, and a window that narrows while „Kronika” stands picked on the phone
// shows it again, which zeroes the count.
test("the counter counts while the chronicle is not shown in the layout in force, whatever the other layout picked", () => {
  // decision: D-346 "The phone layout keeps a pick of its own among its tabs (D-515), and a change of the width of the browser window across the threshold of the phone layout (D-396) during a map run changes neither pick: after it the pick of the layout in force stands, „Kronika” in the computer layout and „Program” in the phone layout where the player has picked nothing in it yet, and the counter of new entries of the chronicle counts while the chronicle is not shown in the layout in force"
  const { chronicle, state } = sentIn("computer");
  chronicle.pickPhoneTab("chronicle");
  chronicle.pickTab("terrain");
  recordEvents(chronicle, state, [started(3)]);
  assert.equal(chronicle.snapshot().newEntries, 1, "computer, „Teren” picked");

  chronicle.setLayout("phone");
  assert.equal(
    chronicle.snapshot().newEntries,
    0,
    "phone, „Kronika” picked: shown",
  );
  recordEvents(chronicle, state, [started(4)]);
  assert.equal(chronicle.snapshot().newEntries, 0);

  chronicle.setLayout("computer");
  recordEvents(chronicle, state, [started(5)]);
  assert.equal(
    chronicle.snapshot().newEntries,
    1,
    "computer again, „Teren” still picked",
  );
  chronicle.pickTab("chronicle");
  assert.equal(
    chronicle.snapshot().newEntries,
    0,
    "„Kronika” picked on the computer",
  );
});

// Catches the count surviving the entries it counts: after a send or „Restart” the entries are gone,
// so a count above their number would point at nothing (D-515 rejects „+5” over entries that are gone).
test("a send and „Restart” zero the count with the entries, so it holds only the entries gained since", () => {
  // decision: D-515 "The counter of „Kronika” is a part of the chronicle and lives with its entries in the memory of the page (D-339), neither in the game state, nor in the save, nor in the storage of the browser: a new entry while its tab is not shown raises it, showing the tab clears it, a send of the character and „Restart” clear it with the entries"
  const { chronicle, state } = sentIn("phone");
  recordEvents(chronicle, state, [started(3), started(4), started(5)]);
  assert.equal(chronicle.snapshot().newEntries, 4);

  chronicle.record(restart(state), state);
  assert.equal(
    chronicle.snapshot().newEntries,
    1,
    "only the wait of the new start",
  );

  const ended = end(state);
  chronicle.record(ended, state);
  assert.equal(chronicle.snapshot().newEntries, 0, "„Zakończ”");
  chronicle.record(send(ended.state, SENT, REAL_MS + 1), ended.state);
  assert.equal(
    chronicle.snapshot().newEntries,
    1,
    "only the wait of the new send",
  );
});

// Catches the count entering the game state or the saved document: the memory records results and
// never changes the state it is given, and a chronicle built from the same state afterwards starts
// from zero, as after a reload of the page.
test("the count lives in the memory alone: the state is as it was, and a memory built after it starts from zero", () => {
  // decision: D-515 "The counter of „Kronika” is a part of the chronicle and lives with its entries in the memory of the page (D-339), neither in the game state, nor in the save, nor in the storage of the browser"
  const { chronicle, state } = sentIn("phone");
  const before = JSON.stringify(state);
  recordEvents(chronicle, state, [started(3), started(4)]);
  assert.equal(chronicle.snapshot().newEntries, 3);
  assert.equal(JSON.stringify(state), before);
  const reloaded = createChronicle(state);
  reloaded.setLayout("phone");
  assert.equal(reloaded.snapshot().newEntries, 0);
});

// Catches a pick, a layout change or a count that reaches the screen without a call (it would stay
// stale), a call where nothing changed (a draw for nothing) and a snapshot that is not the same
// object while nothing changed (the screen compares it).
test("a listener hears of a pick of the phone, of a count raised and of a count zeroed by a layout, and of nothing else", () => {
  // decision: D-346 "The phone layout keeps a pick of its own among its tabs (D-515)"
  const { chronicle, state } = sentIn("phone");
  let calls = 0;
  chronicle.subscribe(() => {
    calls += 1;
  });
  const snapshot = chronicle.snapshot();

  chronicle.pickPhoneTab("program");
  chronicle.setLayout("phone");
  assert.equal(calls, 0, "a pick and a layout already in force");
  assert.equal(chronicle.snapshot(), snapshot);

  chronicle.pickPhoneTab("backpack");
  assert.equal(calls, 1, "a pick");
  recordEvents(chronicle, state, [started(3), started(4)]);
  assert.equal(calls, 2, "two entries of one result");
  chronicle.pickPhoneTab("chronicle");
  assert.equal(calls, 3, "a pick that zeroes the count is one call");
  chronicle.pickPhoneTab("backpack");
  recordEvents(chronicle, state, [started(5)]);
  chronicle.setLayout("computer");
  assert.equal(
    calls,
    6,
    "a count raised, then a layout that shows the chronicle zeroes it",
  );
  assert.equal(chronicle.snapshot().newEntries, 0);
});
