// The card of a waiting character in Siedziba (D-244): the line of its loop with the time waited, a line for
// each missing thing with who sees to it and the hint on the camp's use, and the line of the camp. The screen
// is built on jsdom through tests/view/page-document.mjs (D-264), on a composed game state.
import { assert, inAct, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { createCharacter } from "../../dist/browser/sim/game.js";
import { createHeadquarters } from "../../dist/browser/view/headquarters.js";
import { waitedTime } from "../../dist/browser/view/waiting-lines.js";
import { campEntry, campProgramsOf, rule } from "../sim/camp-fixture.mjs";
import { programFromRules } from "../sim/program-fixture.mjs";
import { newKnowingGame } from "../sim/understanding-fixture.mjs";

const NOW = 1_800_000_000_000;
const MINUTE = 60_000;

const craftFlint = rule({ kind: "craft", item: "flint" });
const entry = (item, count) => ({ item, count });
const WAITS = [entry("flint", 1), entry("berry", 10)];

const programWith = (tripPlan) => ({
  ...programFromRules(),
  tripPlan: { take: [], bring: [], waitForAll: true, ...tripPlan },
});

/** A loop that has waited since `sinceMs`, with three map runs completed. */
const waiting = (take, sinceMs = NOW - 125 * MINUTE, bring = []) => ({
  program: programWith({ take, bring }),
  run: null,
  waiting: { mapId: "forest", seed: 1, sinceMs },
  runNumber: 4,
  completed: 3,
  inARow: 0,
  loopRecord: 0,
  practice: {},
});

/** A loop whose map run goes on, bringing the things of `bring`. */
const running = (bring) => ({
  program: programWith({ bring }),
  run: { mapId: "forest", minute: 5 },
  runNumber: 1,
  completed: 0,
  inARow: 0,
  loopRecord: 0,
  practice: {},
});

/**
 * Characters numbered from 1 in the order of `people`, each a craftsman with the name, and the camp rules,
 * entry of the camp and loop as far as given; `chest` holds the counts.
 */
function teamState(people, chest = {}) {
  let state = newKnowingGame();
  for (const { name } of people)
    state = createCharacter(state, name, "craftsman").state;
  const { programs, campPrograms } = campProgramsOf(people);
  const loops = {};
  const entries = {};
  for (const [index, person] of people.entries()) {
    if (person.loop) loops[index + 1] = person.loop;
    if (person.camp) entries[index + 1] = campEntry(person.camp);
  }
  return {
    ...state,
    programs: [...state.programs, ...programs],
    campPrograms,
    loops,
    camp: { ...state.camp, characters: entries },
    team: { ...state.team, chest: { pieces: chest } },
  };
}

/** Runs `body` with Siedziba built on `state` at the moment `NOW`. */
async function onHeadquarters(state, body) {
  await withPage(async ({ root }) => {
    let screen = null;
    await inAct(() => {
      screen = createHeadquarters({
        controls: {},
        props: { state, nowMs: NOW },
      });
      root.append(screen.element);
    });
    try {
      await body({
        root,
        update: (next, nowMs = NOW) =>
          inAct(() => screen.update({ state: next, nowMs })),
      });
    } finally {
      await inAct(() => screen.dispose());
    }
  });
}

/** The card of the character named `name`. */
const card = (root, name) =>
  [...root.querySelectorAll(".team-member")].find(
    (one) => one.querySelector(".team-member-name").textContent === name,
  );

/** The lines of the missing things of a card, as the word of each with its hint and its role. */
const waitedOf = (root, name) =>
  [...card(root, name).querySelectorAll(".team-member-waited > li")].map(
    (line) => ({
      text: line.querySelector(".team-member-waited-thing").textContent,
      warning: line.classList.contains("warning"),
      hint: line.querySelector(".team-member-waited-hint")?.textContent ?? null,
    }),
  );

const line = (text, { warning = false, hint = null } = {}) => ({
  text,
  warning,
  hint,
});

// Catches a time, a thing or a hint left out of the card, and lines in the wrong order or place.
test("the card of a character that waits for a flint and berries says the time, each thing and the camp", async () => {
  // decision: D-179 "Siedziba says what a waiting character waits for and whether anyone makes it."
  // decision: D-244 "An earning loop that waits for the things of its list „Zabierz” (D-179) shows in place of that line „Pętla: {mapa} · czeka na komplet od {czas} · domknięte {k}” with „Zatrzymaj”"
  // decision: D-244 "Under it stands a line for each missing thing in the order of the list"
  // decision: D-244 "Where the camp uses a missing thing and „Zostaw co najmniej” (D-1008) is below its number in the whole set"
  const state = teamState([{ name: "Ala", loop: waiting(WAITS) }], {
    berry: 4,
  });
  await onHeadquarters(state, ({ root }) => {
    const ala = card(root, "Ala");
    const loop = ala.querySelector(".team-member-loop");
    assert.equal(
      loop.textContent,
      "Pętla: Las · czeka na komplet od 2 godz. · domknięte 3",
    );
    assert.deepEqual(waitedOf(root, "Ala"), [
      line("krzesiwo 0 z 1 — nikt tego nie robi ani nie przynosi", {
        warning: true,
      }),
      // A character with no camp program eats by itself, so the camp uses the berries.
      line("jagoda 4 z 10 — nikt tego nie robi ani nie przynosi", {
        warning: true,
        hint: "obóz też tego używa — możesz ustawić „zostaw co najmniej 10”",
      }),
    ]);
    const parts = [
      ".team-member-loop",
      ".button.destructive",
      ".team-member-waited",
      ".team-member-state",
    ].map((selector) => ala.querySelector(selector));
    for (let index = 1; index < parts.length; index += 1)
      assert.equal(
        (parts[index - 1].compareDocumentPosition(parts[index]) & 4) !== 0,
        true,
        `part ${index} after part ${index - 1}`,
      );
  });
});

// Catches the wrong words of who sees to a thing, a flag left out and the waiting one named.
test("a thing names who makes it and who brings it, with whose work stands and who waits too", async () => {
  // decision: D-244 "The names stand in the team's order, those who make before those who bring and each name once, with „(praca stoi)” after one whose work stands and „(też czeka)” after one who brings and whose own earning loop waits."
  const state = teamState([
    { name: "Ala", loop: waiting(WAITS), rules: [craftFlint] },
    {
      name: "Bartek",
      rules: [craftFlint],
      camp: { stop: { kind: "full" } },
    },
    { name: "Celina", loop: running([entry("berry", 10)]) },
    { name: "Dorota", loop: waiting([entry("rope", 1)], NOW, WAITS) },
  ]);
  await onHeadquarters(state, ({ root }) => {
    const [flint, berries] = waitedOf(root, "Ala");
    assert.equal(
      flint.text,
      "krzesiwo 0 z 1 — robi sama, Bartek (praca stoi), przynosi Dorota (też czeka)",
    );
    assert.equal(flint.warning, false);
    assert.equal(
      berries.text,
      "jagoda 0 z 10 — przynosi Celina, Dorota (też czeka)",
    );
    assert.equal(
      berries.hint,
      "obóz też tego używa — gdy rzecz będzie w skrzynce, ustaw „zostaw co najmniej 10”",
    );
  });
});

// Catches things still listed once the set is whole.
test("a set that is whole while the character ends its action is said in place of the things", async () => {
  // decision: D-244 "Where the whole set is in the chest while the character ends its action, „komplet gotowy, kończy pracę” stands in place of the things."
  const state = teamState([{ name: "Ala", loop: waiting(WAITS) }], {
    flint: 1,
    berry: 10,
  });
  await onHeadquarters(state, ({ root }) => {
    assert.deepEqual(waitedOf(root, "Ala"), [
      line("komplet gotowy, kończy pracę"),
    ]);
  });
});

// Catches a time rounded up, and an hour read as sixty minutes.
test("the time waited stands in minutes below an hour and in whole hours, rounded down, from it", () => {
  // decision: D-244 "An earning loop that waits for the things of its list „Zabierz” (D-179) shows in place of that line „Pętla: {mapa} · czeka na komplet od {czas} · domknięte {k}” with „Zatrzymaj”, {czas} in minutes below an hour and in whole hours, rounded down, from an hour on."
  assert.deepEqual([0, 59, 60, 119, 120].map(waitedTime), [
    "0 min",
    "59 min",
    "1 godz.",
    "1 godz.",
    "2 godz.",
  ]);
});

// Catches a screen that does not draw again when only the hour, or only another character's program, changes.
test("Siedziba draws again when the hour of the time or who sees to a thing changes", async () => {
  // decision: D-244 "An earning loop that waits for the things of its list „Zabierz” (D-179) shows in place of that line „Pętla: {mapa} · czeka na komplet od {czas} · domknięte {k}” with „Zatrzymaj”, {czas} in minutes below an hour and in whole hours, rounded down, from an hour on."
  // decision: D-244 "Who makes or brings a thing the game reads from the programs"
  const state = teamState([
    { name: "Ala", loop: waiting([entry("flint", 1)]) },
    { name: "Bartek" },
  ]);
  await onHeadquarters(state, async ({ root, update }) => {
    const loopText = () =>
      card(root, "Ala").querySelector(".team-member-loop").textContent;
    await update(state, NOW + 55 * MINUTE);
    assert.equal(
      loopText(),
      "Pętla: Las · czeka na komplet od 3 godz. · domknięte 3",
    );
    const { programs, campPrograms } = campProgramsOf([
      {},
      { rules: [craftFlint] },
    ]);
    await update(
      {
        ...state,
        programs: [...state.programs, ...programs],
        campPrograms,
      },
      NOW + 55 * MINUTE,
    );
    assert.equal(waitedOf(root, "Ala")[0].text, "krzesiwo 0 z 1 — robi Bartek");
  });
});
