// The tracker of the hints of the tutorial (D-482, D-04): `createHintTracker({ get, act, halted })` of
// src/browser/view/hint-tracker.ts keeps in the page's memory which hints stood on the screen and
// which moments once begun still last, and hands a hint that comes to count as shown to
// `markHintShown`. `standing({ mapCard, places })` gives the hints that stand now, each as
// `{ id, place }` with the place of the data it stands at, and at a second place also the `window` whose
// pick began it; `mapCard` says that a card of an open map with a character is drawn, and `places`,
// where given, which places the list holds. `subscribe(listener)` tells of each change. The screens tell
// it `stood(id)`, `closed(id)` („✕”), and, for the window of a program rule, `began(id, window)` at the
// pick and `ended(id)` at its close, `begunIn(which)` naming the hints begun in a window; the store
// tells it `sent()` at a „Wejdź” and `observe()` after each result.
//
// The store is stood in for by `pageOf`: it holds the game state, gives each result of an act to the
// state and calls `observe()` after it, as the store does. It does not refuse a result after a halt,
// so that a case sees what the tracker itself does then. Nor does it call `runStopped()`, which the
// store calls at a „Restart” or „Zakończ” (tests/view/state-store.test.mjs). The game states are
// made by the simulation.
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  advanceMinutes,
  createCharacter,
  end,
  mapRunEnded,
  newGame,
  nowAndNext,
  send,
  setPace,
  setPaused,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { markHintShown, restoreHints } from "../../dist/browser/sim/hints.js";
import {
  createProgram,
  deleteProgram,
  discardCopyChanges,
  saveCopyIntoProgram,
} from "../../dist/browser/sim/programs.js";
import { createHintTracker } from "../../dist/browser/view/hint-tracker.js";
import {
  always,
  explore,
  gather,
  kick,
  lightFire,
  program,
} from "../sim/reference-programs.mjs";
import {
  fullUnderstanding,
  newKnowingGame,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";

const HINT_IDS = [
  "whoGoes",
  "streak",
  "noRule",
  "discovery",
  "ruleOrder",
  "chill",
  "campfire",
  "copyChange",
];

/** A program of one group with the actions of `actions`, each under „Zawsze”. */
const rulesOf = (...actions) =>
  program({
    groups: [{ name: "Program", rules: actions.map((each) => [always, each]) }],
  });

/** A new game with Ala, in no map run, with Las open to send her to. */
const idle = () => createCharacter(withEdgeSolved(newGame()), "Ala").state;

/** A game with Ala that knows everything, with Las — głębiej, where a wolf attacks, open. */
const knowing = () => ({
  ...createCharacter(newKnowingGame(), "Ala").state,
  solvedMaps: ["forestEdge", "forest", "forestDeep"],
});

/** The game with its one program replaced by `content`. */
const withProgram = (game, content) => ({
  ...game,
  programs: [{ ...game.programs[0], program: content }],
});

const sent = (game, mapId = "forest", realMs = 0) =>
  send(game, { mapId, characterId: 1 }, realMs).state;

const nextMinute = (state) =>
  advanceMinutes(setPaused(state, false).state, 1).state;

const resumed = (state) => setPaused(state, false).state;

const copyOf = (state, ...actions) =>
  setProgram(state, rulesOf(...actions)).state;

const atTemperature = (state, temperature) => ({
  ...state,
  run: { ...state.run, body: { ...state.run.body, temperature } },
});

/** The first state after a further game minute of `state`'s map run in which `found` holds. */
function advanceUntil(state, found) {
  let next = state;
  for (let minute = 0; minute < 400; minute += 1) {
    next = nextMinute(next);
    if (found(next)) return next;
    if (mapRunEnded(next.run)) break;
  }
  return assert.fail("precondition: the map run reaches the state of the case");
}

const death = (state) => advanceUntil(state, (next) => next.run.death !== null);

/** The band at the first chill of a new game in Las, at which the game writes a rule (D-123). */
const firstChill = () =>
  advanceUntil(sent(idle()), (state) => state.discovery !== null);

/** The band that names the campfire: the first stick gathered by a game that does not know it. */
function campfireBand() {
  const understanding = fullUnderstanding();
  understanding.items = understanding.items.filter(
    (item) => item !== "campfire",
  );
  const game = createCharacter(
    withEdgeSolved({ ...newGame(), understanding }),
    "Ala",
  ).state;
  const state = advanceUntil(
    sent(withProgram(game, rulesOf(gather("stick"), explore))),
    (next) => next.discovery !== null,
  );
  assert.deepEqual(
    state.discovery.items,
    ["campfire"],
    "precondition: the band names the campfire",
  );
  return state;
}

/**
 * A page holding the game state `start` and a tracker on it. `take` is a result the store took from
 * the game; `walk` takes one game minute after another until `found` holds; `acts` counts the
 * results the tracker handed to the game; `readingBeforeAct` makes the next act of the tracker begin
 * with a reading of the clock, as the store's `act` does.
 */
function pageOf(start) {
  let state = start;
  let halted = false;
  let reading = null;
  let acts = 0;
  const observe = () => tracker.observe();
  const taken = (next) => {
    if (next === state) return;
    state = next;
    observe();
  };
  const tracker = createHintTracker({
    get: () => state,
    act(body) {
      if (reading !== null) {
        const read = reading;
        reading = null;
        taken(read(state));
      }
      body((result) => {
        acts += 1;
        taken(result.state);
      });
    },
    halted: () => halted,
  });
  return {
    tracker,
    state: () => state,
    shown: () => state.hints.shown,
    acts: () => acts,
    take: taken,
    walk(found) {
      for (let minute = 0; minute < 400; minute += 1) {
        taken(nextMinute(state));
        if (found(state)) return;
        if (mapRunEnded(state.run)) break;
      }
      assert.fail("precondition: the map run reaches the state of the case");
    },
    halt() {
      halted = true;
    },
    readingBeforeAct(read) {
      reading = read;
    },
    /** The hints standing now, as „identifier place”, in the order of the identifiers. */
    standing(mapCard = false) {
      return tracker
        .standing({ mapCard })
        .map((hint) => `${hint.id} ${hint.place.kind}`)
        .sort();
    },
    stands(id, mapCard = false) {
      return tracker.standing({ mapCard }).some((hint) => hint.id === id);
    },
    /** The screen draws the standing hint `id`, and its frame reports that it stood. */
    draw(id, mapCard = false) {
      assert.ok(this.stands(id, mapCard), `precondition: ${id} stands`);
      tracker.stood(id);
    },
  };
}

// Catches a hint given in another place than its data give it, one given where its moment does not
// hold, or one left out where it does.
test("standing gives each hint whose moment holds, with the place it stands at, and no other", () => {
  // decision: D-482 "A hint stands from the start of its moment to its end"
  const page = pageOf(idle());
  assert.deepEqual(page.standing(), []);
  assert.deepEqual(page.standing(true), ["whoGoes whoGoesProgram"]);

  const run = pageOf(sent(idle()));
  assert.deepEqual(run.standing(), ["noRule nowRow", "streak runHeader"]);
  run.walk((state) => state.discovery !== null);
  assert.deepEqual(run.standing(), [
    "chill bodyCells",
    "discovery programColumn",
    "streak runHeader",
  ]);

  const band = pageOf(campfireBand());
  assert.deepEqual(band.standing(), [
    "campfire programColumn",
    "discovery programColumn",
    "ruleOrder programColumn",
    "streak runHeader",
  ]);
  band.take(copyOf(band.state(), explore));
  assert.ok(band.standing().includes("copyChange programColumn"));
});

// Catches moments begun only by `observe`, which a loaded paused game, with no result to take, would
// never call, and a hint counted as shown by the drawing of the page after a reload.
test("a tracker made on a game whose moments hold gives them at once and counts none as shown", () => {
  const page = pageOf(campfireBand());
  assert.deepEqual(page.standing(), [
    "campfire programColumn",
    "discovery programColumn",
    "ruleOrder programColumn",
    "streak runHeader",
  ]);
  assert.deepEqual(page.shown(), []);
  assert.equal(page.acts(), 0);
});

// Catches a standing hint list that does not read which hints the game counts as shown.
test("a hint the game counts as shown stands no more, at its moment or at a window's pick", () => {
  // decision: D-482 "A hint that has been shown does not come back in that game on any device"
  const state = HINT_IDS.reduce(markHintShown, restoreHints(campfireBand()));
  const page = pageOf(state);
  page.tracker.began("campfire");
  assert.deepEqual(page.standing(true), []);
});

/** The ends of the moments the game state holds: a state in the moment, and one after its end. */
function momentEnds() {
  const running = sent(idle());
  const chill = firstChill();
  const band = campfireBand();
  const edited = copyOf(running, explore);
  return [
    ["streak", "„Zakończ”", running, end(running).state],
    ["streak", "the death", running, death(running)],
    ["discovery", "„Wznów”", chill, resumed(chill)],
    ["campfire", "„Wznów”", band, resumed(band)],
    ["chill", "the warmth", chill, atTemperature(chill, 36)],
    ["chill", "„Zakończ”", chill, end(chill).state],
    [
      "copyChange",
      "„Zapisz w programie”",
      edited,
      saveCopyIntoProgram(edited).state,
    ],
    ["copyChange", "„Porzuć zmiany”", edited, discardCopyChanges(edited).state],
    ["copyChange", "„Zakończ”", edited, end(edited).state],
  ];
}

// Catches a hint not counted as shown at the end of its moment, one counted while the moment lasts,
// a hint counted that never stood because another did, or one handed to the game twice.
test("a hint that stood is counted as shown once its moment ends, it alone and once", () => {
  // decision: D-482 "A hint counts as shown only once it has stood on the screen at least once."
  for (const [id, name, within, after] of momentEnds()) {
    const page = pageOf(within);
    page.draw(id);
    page.tracker.observe();
    assert.deepEqual(page.shown(), [], `${id}: the moment lasts`);
    page.take(after);
    assert.deepEqual(page.shown(), [id], `${id}: ended by ${name}`);
    page.tracker.observe();
    page.take(setPace(page.state(), 4).state);
    page.tracker.sent();
    assert.equal(page.acts(), 1, `${id}: handed to the game once`);
  }
});

// Catches a hint counted as shown because its moment held or was asked for, though no frame of it
// ever stood on the screen: a moment gone by at a fast pace or under the end-of-run window.
test("a hint that never stood is not counted as shown, whatever its moment did", () => {
  // decision: D-482 "A hint counts as shown only once it has stood on the screen at least once."
  for (const [id, name, within, after] of momentEnds()) {
    const page = pageOf(within);
    assert.ok(page.stands(id), `precondition: ${id} stands`);
    page.take(after);
    assert.deepEqual(page.shown(), [], `${id}: ended by ${name}`);
    assert.equal(page.acts(), 0);
  }
  const whole = pageOf(sent(idle()));
  whole.standing(true);
  whole.walk((state) => state.run.death !== null);
  whole.take(end(whole.state()).state);
  whole.tracker.sent();
  assert.deepEqual(whole.shown(), []);
});

// Catches the end of a moment read from the frame no longer drawn: the player who left the screen of
// the hint would have it counted as shown, and would not see it on return.
test("a hint that stood and whose place was left is not counted while its moment lasts, and stands again", () => {
  // decision: D-482 "A hint stands from the start of its moment to its end"
  const page = pageOf(sent(idle()));
  page.draw("streak");
  page.draw("noRule");
  // The player goes to Mapy, where `standing` is asked with other facts, and then to a screen that
  // asks for nothing, while the run goes on.
  page.standing(true);
  for (let minute = 0; minute < 10; minute += 1) {
    page.take(nextMinute(page.state()));
  }
  assert.deepEqual(page.shown(), []);
  assert.equal(page.acts(), 0);
  assert.ok(page.stands("streak"));
  assert.ok(page.stands("noRule"));
});

// Catches „✕” that waits for the end of the moment, or that closes every hint standing.
test("„✕” counts the hint as shown at once, and it alone", () => {
  // decision: D-482 "A hint stands from the start of its moment to its end, and the player closes it earlier with „✕”."
  const page = pageOf(sent(idle()));
  page.draw("streak");
  page.draw("noRule");
  page.tracker.closed("streak");
  assert.deepEqual(page.shown(), ["streak"]);
  assert.deepEqual(page.standing(), ["noRule nowRow"]);
  page.take(end(page.state()).state);
  assert.deepEqual(page.shown(), ["streak", "noRule"]);
  assert.equal(page.acts(), 2);
});

// Catches a mark made from the state read before the act, which would put back the state from before
// the reading of the clock the act begins with, and lose its game minute.
test("counting a hint as shown keeps what the reading of the clock before the act changed", () => {
  const page = pageOf(sent(idle()));
  page.draw("streak");
  page.readingBeforeAct(nextMinute);
  page.tracker.closed("streak");
  assert.equal(page.state().run.minute, 1);
  assert.deepEqual(page.shown(), ["streak"]);
});

/** A page in Las — głębiej with a copy holding no rule, in a game that knows everything. */
const wolfRun = () => pageOf(sent(knowing(), "forestDeep", 7919));

const inFight = (state) => nowAndNext(state).now.kind === "combat";

// Catches hint 3's moment read from the state at each result, so that an attack, in which the
// character does not wait, ends it and counts it as shown over a copy still without a rule.
test("hint 3, begun while the character waits, lasts through a minute of an attack until the copy's first rule", () => {
  // decision: D-482 "A hint stands from the start of its moment to its end"
  const page = wolfRun();
  page.draw("noRule");
  page.walk(inFight);
  assert.deepEqual(page.shown(), []);
  assert.ok(page.stands("noRule"), "it stands in the minute of the attack");
  page.take(copyOf(page.state(), explore));
  assert.deepEqual(page.shown(), ["noRule"]);
  assert.equal(page.stands("noRule"), false);
});

// Catches hint 3 begun over a copy without a rule where the character does not wait.
test("hint 3 does not begin in a minute of an attack over a copy without a rule", () => {
  const fighting = wolfRun();
  fighting.walk(inFight);
  const page = pageOf(fighting.state());
  assert.equal(page.stands("noRule"), false);
  page.tracker.observe();
  assert.equal(page.stands("noRule"), false);
});

// Catches an end of hint 3 the tracker misses: the rule the game writes, the death in a fight, in
// which the character does not wait, and „Zakończ”.
test("hint 3 that stood is counted as shown at the rule the game writes, at the death and at „Zakończ”", () => {
  // decision: D-482 "A hint counts as shown only once it has stood on the screen at least once."
  const written = pageOf(sent(idle()));
  written.draw("noRule");
  written.walk((state) => state.discovery !== null);
  assert.deepEqual(written.shown(), ["noRule"]);

  const killed = wolfRun();
  killed.draw("noRule");
  killed.walk((state) => state.run.death !== null);
  assert.equal(killed.state().run.death.cause, "combat", "precondition");
  assert.deepEqual(killed.shown(), ["noRule"]);
  assert.equal(killed.stands("noRule"), false);

  const stopped = pageOf(sent(idle()));
  stopped.draw("noRule");
  stopped.take(end(stopped.state()).state);
  assert.deepEqual(stopped.shown(), ["noRule"]);
});

// Catches a moment that passed before the hint stood treated as spent.
test("hint 3 whose moment passed before it stood is not counted, and stands again at the next such wait", () => {
  // decision: D-482 "A hint counts as shown only once it has stood on the screen at least once."
  const page = pageOf(sent(idle()));
  assert.ok(page.stands("noRule"), "precondition");
  page.take(copyOf(page.state(), kick));
  assert.equal(page.stands("noRule"), false);
  assert.deepEqual(page.shown(), []);
  page.take(copyOf(page.state()));
  assert.ok(page.stands("noRule"));
});

// Catches hint 5 read from the state at each result, so that a copy brought below two rules ends it.
test("hint 5, begun in a map run, lasts until that run ends though the copy drops below two rules", () => {
  // decision: D-482 "A hint stands from the start of its moment to its end"
  for (const [name, finish] of [
    ["„Zakończ”", (state) => end(state).state],
    ["the death", death],
  ]) {
    const page = pageOf(sent(withProgram(idle(), rulesOf(kick, kick))));
    page.draw("ruleOrder");
    page.take(copyOf(page.state(), kick));
    assert.ok(page.stands("ruleOrder"), "one rule left");
    page.take(copyOf(page.state()));
    page.take(nextMinute(page.state()));
    assert.ok(page.stands("ruleOrder"), "no rule left");
    assert.deepEqual(page.shown(), []);
    page.take(finish(page.state()));
    assert.deepEqual(page.shown(), ["ruleOrder"], `ended by ${name}`);
  }
});

// Catches a begun moment left standing on the screen of an ended run, or carried into the next one.
test("hint 5, begun in a map run and never stood, stands neither after its end nor in a next run of one rule", () => {
  const page = pageOf(sent(withProgram(idle(), rulesOf(kick, kick))));
  assert.ok(page.stands("ruleOrder"), "precondition");
  page.take(copyOf(page.state(), kick));
  page.take(death(page.state()));
  assert.equal(page.stands("ruleOrder"), false, "the ended run");
  page.take(end(page.state()).state);
  page.take(sent(withProgram(page.state(), rulesOf(kick))));
  assert.equal(page.stands("ruleOrder"), false, "the next run");
  assert.deepEqual(page.shown(), []);
});

// Catches hint 1 ended by leaving the screen Mapy, or by the map run the game state holds, which the
// store's result of the „Wejdź” brings before `sent()`; or never counted as shown.
test("hint 1 begins at a card of an open map, lasts away from it, and is counted as shown at the next „Wejdź”", () => {
  // decision: D-482 "A hint stands from the start of its moment to its end"
  const page = pageOf(idle());
  assert.equal(page.stands("whoGoes"), false, "no card drawn yet");
  page.draw("whoGoes", true);
  page.standing(false);
  page.take(setPace(page.state(), 4).state);
  assert.deepEqual(page.shown(), []);
  assert.ok(page.stands("whoGoes", true), "it stands again on a card");
  page.take(sent(page.state()));
  page.tracker.sent();
  assert.deepEqual(page.shown(), ["whoGoes"]);
  assert.equal(page.stands("whoGoes", true), false);
});

// Catches hint 1 refused after the hints are brought back to a game whose characters entered maps
// before, or ended by the map run of an earlier „Wejdź” before the next one.
test("hint 1 brought back in a game whose characters entered maps before stands at a card and is counted at the next „Wejdź”", () => {
  // decision: D-482 "A hint the player brings back returns at the next occurrence of its moment, whether or not that occurrence is the first of its kind in the game"
  const running = sent(idle());
  for (const [name, state] of [
    ["with the run of an earlier „Wejdź”", running],
    ["after „Zakończ”", end(running).state],
  ]) {
    const page = pageOf(restoreHints(state));
    page.draw("whoGoes", true);
    page.tracker.observe();
    page.take(setPace(page.state(), 4).state);
    assert.deepEqual(page.shown(), [], name);
    assert.ok(page.stands("whoGoes", true), name);
    page.tracker.sent();
    assert.deepEqual(page.shown(), ["whoGoes"], name);
  }
});

// Catches a „Wejdź” that spends hint 1 though no frame of it stood, or one that keeps it from the
// next card after the hints are brought back.
test("a „Wejdź” counts no hint 1 that never stood, and after the hints come back the next card brings it again", () => {
  // decision: D-482 "A hint counts as shown only once it has stood on the screen at least once."
  const page = pageOf(restoreHints(idle()));
  page.tracker.sent();
  assert.ok(page.stands("whoGoes", true), "precondition");
  page.tracker.sent();
  assert.deepEqual(page.shown(), []);
  assert.equal(page.acts(), 0);
  assert.equal(page.stands("whoGoes"), false, "the „Wejdź” ended its moment");
  assert.ok(page.stands("whoGoes", true), "the next card");
});

// Catches hints brought back that wait for a new start of a moment that holds already.
test("after the hints are brought back, a hint whose moment holds stands at once", () => {
  // decision: D-482 "A hint the player brings back returns at the next occurrence of its moment, whether or not that occurrence is the first of its kind in the game"
  const twoRules = sent(withProgram(idle(), rulesOf(kick, kick)));
  for (const [id, state] of [
    ["streak", sent(idle())],
    ["noRule", sent(idle())],
    ["discovery", firstChill()],
    ["chill", firstChill()],
    ["ruleOrder", twoRules],
    ["campfire", campfireBand()],
    ["copyChange", copyOf(sent(idle()), explore)],
  ]) {
    const page = pageOf(HINT_IDS.reduce(markHintShown, state));
    assert.equal(page.stands(id), false, `precondition: ${id} is shown`);
    page.take(restoreHints(page.state()));
    assert.ok(page.stands(id), id);
  }
});

// Catches the memory that a hint stood kept after the hint was counted, so that the hint brought
// back is counted at the end of a moment in which no frame of it stood.
test("a hint brought back is counted as shown again only once it has stood again", () => {
  // decision: D-482 "A hint counts as shown only once it has stood on the screen at least once."
  const closed = pageOf(sent(idle()));
  closed.draw("streak");
  closed.tracker.closed("streak");
  closed.take(restoreHints(closed.state()));
  closed.take(end(closed.state()).state);
  assert.deepEqual(closed.shown(), []);

  const chill = firstChill();
  const warmed = pageOf(chill);
  warmed.draw("chill");
  warmed.take(atTemperature(warmed.state(), 36));
  assert.deepEqual(warmed.shown(), ["chill"], "precondition");
  warmed.take(restoreHints(warmed.state()));
  warmed.take(atTemperature(warmed.state(), 34));
  warmed.take(atTemperature(warmed.state(), 36));
  assert.deepEqual(warmed.shown(), []);
});

// Catches the memory of the page kept past the page, such as in the module, or written into the game
// state: after a reload a hint that did not yet count as shown starts over.
test("a reload empties the page's memory: a hint that stood and was not counted starts over", () => {
  // decision: D-04 "For the hints of the tutorial (D-482) the browser view also draws from a memory of the page, in neither the game state nor the save, of which hints have stood on the screen without yet counting as shown"
  const running = sent(withProgram(idle(), rulesOf(kick, kick)));
  const before = pageOf(running);
  before.draw("streak");
  before.draw("ruleOrder");
  before.tracker.observe();
  assert.equal(before.state(), running, "the game state holds none of it");
  before.take(copyOf(before.state(), kick));

  const after = pageOf(before.state());
  assert.equal(after.stands("ruleOrder"), false, "the begun moment is gone");
  assert.ok(after.stands("streak"), "a moment that holds starts again");
  after.take(end(after.state()).state);
  assert.deepEqual(after.shown(), [], "nothing stood since the reload");
});

// Catches the second place of hint 7 working before the hints are brought back, after hint 7 is
// counted again, with no pick, or only on the screen of a map run.
test("the second place of hint 7 begins at a window's pick only once the hints are brought back and while hint 7 is not shown", () => {
  // decision: D-482 "A hint the player brings back returns at the next occurrence of its moment, whether or not that occurrence is the first of its kind in the game, and the hint on the campfire, whose band of discovery does not come a second time, once brought back also stands in the window of a program rule"
  for (const [name, state] of [
    ["before the hints are brought back", idle()],
    [
      "with hint 7 shown again",
      markHintShown(restoreHints(idle()), "campfire"),
    ],
  ]) {
    const page = pageOf(state);
    page.tracker.began("campfire");
    assert.equal(page.stands("campfire"), false, name);
    page.tracker.ended("campfire");
    assert.equal(page.acts(), 0, name);
  }
  const lighting = sent(withProgram(knowing(), rulesOf(lightFire)));
  for (const [name, state] of [
    ["on Programy, with no map run", idle()],
    ["on the screen of a map run, over a rule that lights one", lighting],
  ]) {
    const page = pageOf(restoreHints(state));
    assert.equal(page.stands("campfire"), false, `${name}: no pick yet`);
    page.tracker.began("campfire");
    assert.ok(page.standing().includes("campfire ruleWindow"), name);
  }
});

// Catches the second place ended by anything but the close of its window, such as a later edit of
// the copy, another pick, the window moving to another rule or the player leaving the screen.
test("hint 7, begun in a window, stands there until the window closes, and is then counted as shown", () => {
  // decision: D-482 "A hint stands from the start of its moment to its end"
  const page = pageOf(restoreHints(sent(knowing())));
  page.tracker.began("campfire");
  page.draw("campfire");
  page.take(copyOf(page.state(), explore));
  page.standing(true);
  page.take(setPaused(page.state(), true).state);
  page.take(nextMinute(page.state()));
  page.tracker.began("campfire");
  assert.ok(page.standing().includes("campfire ruleWindow"));
  assert.deepEqual(page.shown(), []);
  page.tracker.ended("campfire");
  assert.deepEqual(page.shown(), ["campfire"]);
  assert.equal(page.stands("campfire"), false);
});

// Catches a close of a window that spends hint 7 though its frame never stood in it.
test("a window that closes before hint 7 stood counts nothing, and the next pick brings it again", () => {
  // decision: D-482 "A hint counts as shown only once it has stood on the screen at least once."
  const page = pageOf(restoreHints(idle()));
  page.tracker.began("campfire");
  page.tracker.ended("campfire");
  assert.deepEqual(page.shown(), []);
  assert.equal(page.stands("campfire"), false);
  page.tracker.began("campfire");
  assert.ok(page.stands("campfire"));
});

// Catches the close of a window in which hint 7 never began taken for the end of the hint at the
// band, which still stands.
test("the close of a window in which hint 7 did not begin leaves the hint at the band standing", () => {
  const page = pageOf(campfireBand());
  page.draw("campfire");
  page.tracker.ended("campfire");
  assert.deepEqual(page.shown(), []);
  assert.ok(page.standing().includes("campfire programColumn"));
});

// Catches a tracker that goes on counting hints as shown after the error that stops the game.
test("with the game halted, nothing is counted as shown", () => {
  const page = pageOf(restoreHints(sent(idle())));
  page.draw("streak");
  page.draw("noRule");
  page.draw("whoGoes", true);
  page.tracker.began("campfire");
  page.draw("campfire");
  page.halt();
  page.tracker.closed("streak");
  page.tracker.ended("campfire");
  page.tracker.sent();
  page.take(end(page.state()).state);
  page.tracker.observe();
  assert.deepEqual(page.shown(), []);
  assert.equal(page.acts(), 0);
});

// Catches hint 7 standing in a window while the moment at the band, which began before the pick, goes
// on, or the close of that window taken for the end of the hint.
test("hint 7, picked in a window while its band stands, stays at the band, whose end counts it", () => {
  const page = pageOf(restoreHints(campfireBand()));
  page.tracker.began("campfire");
  assert.ok(page.standing().includes("campfire programColumn"));
  assert.equal(page.standing().includes("campfire ruleWindow"), false);
  page.draw("campfire");
  page.tracker.ended("campfire");
  assert.deepEqual(page.shown(), []);
  page.tracker.began("campfire");
  page.take(resumed(page.state()));
  assert.deepEqual(page.shown(), ["campfire"]);
});

// Catches a window opened during the band that loses hint 7 with the band, though it never stood.
test("hint 7 that never stood at its band stands in the window picked there once the band is gone", () => {
  const page = pageOf(restoreHints(campfireBand()));
  page.tracker.began("campfire");
  page.take(resumed(page.state()));
  assert.ok(page.standing().includes("campfire ruleWindow"));
  assert.deepEqual(page.shown(), []);
});

// Catches the window's hint moved to a band that comes after the pick, or counted at that band's end.
test("hint 7, begun in a window before its band, stays in the window through the band", () => {
  const page = pageOf(restoreHints(idle()));
  page.tracker.began("campfire");
  page.draw("campfire");
  page.take(restoreHints(campfireBand()));
  assert.ok(page.standing().includes("campfire ruleWindow"));
  assert.equal(page.standing().includes("campfire programColumn"), false);
  page.take(resumed(page.state()));
  assert.deepEqual(page.shown(), []);
  page.tracker.ended("campfire");
  assert.deepEqual(page.shown(), ["campfire"]);
});

// Catches a begun moment forgotten at „✕”, so that the hint brought back waits for a new start of a
// moment that has not ended.
test("a begun moment of hint 3 or 5 outlasts „✕”, and the hint brought back stands in it at once", () => {
  // decision: D-482 "A hint the player brings back returns at the next occurrence of its moment, whether or not that occurrence is the first of its kind in the game"
  const waiting = wolfRun();
  waiting.draw("noRule");
  waiting.walk(inFight);
  waiting.tracker.closed("noRule");
  waiting.take(restoreHints(waiting.state()));
  assert.ok(waiting.stands("noRule"), "in a minute of an attack");

  const ordered = pageOf(sent(withProgram(idle(), rulesOf(kick, kick))));
  ordered.draw("ruleOrder");
  ordered.tracker.closed("ruleOrder");
  ordered.take(copyOf(ordered.state(), kick));
  ordered.take(restoreHints(ordered.state()));
  assert.ok(ordered.stands("ruleOrder"), "with one rule left");
});

// Catches the end of hint 8 read from the copy matching its program alone.
test("hint 8 that stood is counted as shown when the program of the copy is deleted", () => {
  const page = pageOf(copyOf(sent(idle()), explore));
  page.draw("copyChange");
  page.take(deleteProgram(createProgram(page.state()).state, 1).state);
  assert.deepEqual(page.shown(), ["copyChange"]);
});

// Catches hint 1 refused, in a game never brought back, because a character has entered a map.
test("hint 1 that never stood begins at a card also after a character has entered a map", () => {
  const page = pageOf(end(sent(idle())).state);
  assert.ok(page.stands("whoGoes", true));
});

// Catches a list of the standing hints made anew at each asking, which a screen reading it through
// `useSyncExternalStore` would draw without end, and a listener not told of a change that comes with
// no new game state, or still told after it left.
test("standing gives the same list until what stands changes, and a listener hears each change", () => {
  // decision: D-407 "The game state lives in a store outside React and the state of the screen Przejście, which is the question „Zapisać, odrzucić, wrócić?” and the end-of-run window, in a module of its own outside React; memory several screens share is a memory of the page, given to the factories of the screens and read through `useSyncExternalStore`"
  let state = restoreHints(sent(idle()));
  const tracker = createHintTracker({
    get: () => state,
    halted: () => true,
    act: () => assert.fail("a halted game takes no act"),
  });
  let heard = 0;
  const stop = tracker.subscribe(() => {
    heard += 1;
  });
  const listed = () => tracker.standing({ mapCard: false });
  const withCard = () => tracker.standing({ mapCard: true });
  const first = listed();
  const card = withCard();
  assert.equal(listed(), first, "the same list while nothing changes");
  assert.equal(withCard(), card, "also beside the list asked with a card");
  const changes = [
    ["a pick in a window", () => tracker.began("campfire"), "campfire", true],
    ["its close", () => tracker.ended("campfire"), "campfire", false],
    ["„✕”", () => tracker.closed("streak"), "streak", false],
    [
      "„Wejdź”",
      () => {
        tracker.stood("whoGoes");
        tracker.sent();
      },
      "whoGoes",
      false,
    ],
  ];
  for (const [name, change, hint, there] of changes) {
    const before = heard;
    change();
    assert.ok(heard > before, `${name}: the listener hears it`);
    assert.equal(
      withCard().some((each) => each.id === hint),
      there,
      `${name}: what stands changed`,
    );
  }
  const before = heard;
  state = { ...state, run: null };
  tracker.observe();
  assert.ok(heard > before, "a result taken: the listener hears it");
  stop();
  const left = heard;
  tracker.closed("noRule");
  assert.equal(heard, left, "a listener that left hears nothing");
});

// Catches an asking that changes the tracker's memory: a screen asks while it draws, so a moment
// would begin or end by what happened to be drawn and not by a result of the simulation.
test("asking which hints stand begins no moment", () => {
  const fighting = wolfRun();
  fighting.walk(inFight);
  let state = idle();
  const tracker = createHintTracker({
    get: () => state,
    halted: () => false,
    act: () => assert.fail("nothing is due"),
  });
  const stands = () =>
    tracker.standing({ mapCard: false }).some((each) => each.id === "noRule");
  state = wolfRun().state();
  assert.ok(stands(), "precondition: hint 3 stands while the character waits");
  state = fighting.state();
  assert.equal(stands(), false, "no result brought the moment of the wait");
});

// Catches the window that began a moment forgotten, or replaced by the window of a later pick.
test("the window whose pick began a hint's moment keeps it until the moment ends", () => {
  const page = pageOf(restoreHints(idle()));
  const first = { run: true };
  const second = { run: false };
  page.tracker.began("campfire", first);
  page.tracker.began("campfire", second);
  const [standing] = page.tracker.standing({ mapCard: false });
  assert.equal(standing.window, first);
  assert.deepEqual(
    page.tracker.begunIn((window) => window === second),
    [],
  );
  assert.deepEqual(
    page.tracker.begunIn((window) => window.run),
    ["campfire"],
  );
  page.tracker.ended("campfire");
  assert.deepEqual(
    page.tracker.begunIn(() => true),
    [],
  );
});

// Catches a root of the page drawn anew by a hint of another place: the screen Mapy drawn again
// while one of its acts runs moves the focus its click is owed before the act has ended.
test("the list of the places a root draws stays the same through a change at other places", () => {
  let state = idle();
  const tracker = createHintTracker({
    get: () => state,
    halted: () => false,
    act: () => assert.fail("nothing is due"),
  });
  const card = () =>
    tracker.standing({ mapCard: true, places: ["whoGoesProgram"] });
  const run = () =>
    tracker.standing({ mapCard: false, places: ["runHeader", "nowRow"] });
  const before = card();
  assert.deepEqual(
    before.map((each) => each.id),
    ["whoGoes"],
  );
  assert.deepEqual(run(), []);
  state = sent(state);
  tracker.observe();
  assert.deepEqual(
    run().map((each) => each.id),
    ["streak", "noRule"],
    "precondition: the map run brought hints at other places",
  );
  assert.equal(card(), before, "the card's list is the same list");
});
