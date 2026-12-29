// Walk of slice 17: the card of a waiting character in Siedziba, in the built game, in both layouts.
import assert from "node:assert/strict";
import { readFileSync, writeFileSync } from "node:fs";
import { test } from "node:test";
import vm from "node:vm";
import {
  createCharacter,
  setProgram,
  withSaveTime,
} from "../../dist/browser/sim/game.js";
import { HINTS } from "../../dist/browser/sim/data/hints.js";
import { passLoops, startLoop } from "../../dist/browser/sim/loop.js";
import {
  loadSavedGame,
  savedGame,
} from "../../dist/browser/sim/saved-game.js";
import {
  openGame,
  settled,
  withLocalGame,
} from "../../tests/browser/local-game.mjs";
import { campEntry, campProgramsOf, rule, under } from "../../tests/sim/camp-fixture.mjs";
import { programFromRules } from "../../tests/sim/program-fixture.mjs";
import {
  completedByAll,
  newKnowingGame,
} from "../../tests/sim/understanding-fixture.mjs";

const { origin, newPlayer, onPage } = withLocalGame();
const measure = vm.runInThisContext(
  `(${readFileSync(new URL("../../.claude/skills/loop2-play/phone-measure.js", import.meta.url), "utf8")})`,
);

const LONG = "Bartłomiejbezżadnejspacjiwimieniubardzodługim";
const entry = (item, count) => ({ item, count });
const craftFlint = rule({ kind: "craft", item: "flint" });
const out = [];
const say = (...words) => out.push(words.join(" "));

function team(names) {
  let state = newKnowingGame();
  for (const name of names)
    state = createCharacter(state, name, "craftsman").state;
  return completedByAll({ ...state, solvedMaps: ["forestEdge", "forest"] });
}

function start(state, characterId, take, bring, realMs, waitForAll = true) {
  const program = {
    ...programFromRules(),
    tripPlan: { take, bring, ...(waitForAll ? { waitForAll } : {}) },
  };
  const set = setProgram(state, program).state;
  const started = startLoop(set, { mapId: "forest", characterId }, realMs);
  assert.notEqual(started.state, set, `loop of ${characterId} started`);
  return started.state;
}

function campPrograms(state, people, entries) {
  const made = campProgramsOf(people);
  return {
    ...state,
    campPrograms: made.campPrograms,
    nextProgramId: 100,
    programs: [...state.programs, ...made.programs],
    camp: { ...state.camp, characters: entries },
  };
}

const chestOf = (state, pieces) => ({
  ...state,
  team: { ...state.team, chest: { pieces } },
});

const players = new Map();
async function playerOf(name) {
  if (!players.has(name)) players.set(name, await newPlayer());
  return players.get(name);
}

async function put(player, composed) {
  const state = {
    ...composed,
    hints: { ...composed.hints, shown: Object.keys(HINTS) },
  };
  const stamped = withSaveTime(state, Date.now());
  const read = loadSavedGame(savedGame(stamped));
  assert.ok(read.state, `the document loads: ${JSON.stringify(read).slice(0, 300)}`);
  await player.putState(state);
}

const card = (page, name) =>
  page.locator(".team-member").filter({
    has: page.locator(".team-member-name", { hasText: name }),
  });

async function cardText(page, name) {
  return (await card(page, name).innerText()).replace(/\n+/g, " | ");
}

async function looks(page, label, layout) {
  const read = await measure(page);
  for (const key of [
    "scrollsToTheSide",
    "framesThatScrollToTheSide",
    "textOverItsFrame",
    ...(layout === "phone" ? ["touchAreasSmallerThan48"] : []),
  ])
    say(label, layout, key, JSON.stringify(read[key]));
}

for (const layout of ["computer", "phone"]) {
  test(`variants and stop ${layout}`, async () => {
    const player = await playerOf("variants");
    const t = Date.now();
    let state = team(["Ala", "Bartek", "Celina", LONG]);
    state = chestOf(state, { berry: 4 });
    state = start(
      state,
      1,
      [entry("flint", 1), entry("stone", 1), entry("berry", 10), entry("wolfHide", 1)],
      [],
      t - 125 * 60_000,
    );
    state = start(state, 3, [], [entry("berry", 10)], t, false);
    state = start(state, 4, [entry("stick", 9)], [entry("flint", 1), entry("berry", 1)], t);
    state = campPrograms(
      state,
      [{ rules: [craftFlint] }, { rules: [craftFlint] }],
      { 2: campEntry() },
    );
    await put(player, state);
    await onPage({ layout, player }, async ({ page }) => {
      await openGame(page, origin(), { kind: "headquarters" });
      await page.waitForTimeout(2500);
      say(layout, "Ala:", await cardText(page, "Ala"));
      say(layout, "Bartek:", await cardText(page, "Bartek"));
      say(
        layout,
        "Ala classes",
        await card(page, "Ala").getAttribute("class"),
        "warning colours",
        JSON.stringify(
          await card(page, "Ala")
            .locator(".team-member-waited li, .team-member-waited-hint")
            .evaluateAll((all) =>
              all.map((one) => getComputedStyle(one).color),
            ),
        ),
      );
      await settled(page);
      await looks(page, "variants", layout);
      await page.screenshot({
        path: `.runs/executor-17/card-${layout}.png`,
        fullPage: true,
      });
      await card(page, "Ala").getByRole("button", { name: "Zatrzymaj: Ala" }).click();
      await card(page, "Ala").locator(".team-member-stopped").waitFor();
      say(layout, "after stop Ala:", await cardText(page, "Ala"));
    });
  });

  test(`sets off once the thing is there ${layout}`, async () => {
    const player = await playerOf("sets");
    let state = team(["Ala", "Bartek", "Celina"]);
    state = start(state, 1, [entry("flint", 1)], [], Date.now());
    state = start(state, 3, [entry("flint", 1)], [], Date.now());
    state = campPrograms(state, [{}, { rules: [craftFlint] }], {
      2: campEntry({ current: under({ kind: "craft", item: "flint" }, 10, 1) }),
    });
    state = chestOf(state, { stone: 1, stick: 1 });
    state = { ...state, camp: { ...state.camp, campfireMinutes: 60 } };
    await put(player, state);
    await onPage({ layout, player }, async ({ page }) => {
      await openGame(page, origin(), { kind: "headquarters" });
      say(layout, "before Ala:", await cardText(page, "Ala"));
      say(layout, "before Celina:", await cardText(page, "Celina"));
      await card(page, "Celina")
        .locator(".team-member-loop", { hasText: "przejście" })
        .waitFor({ timeout: 100_000 });
      say(layout, "after Ala:", await cardText(page, "Ala"));
      say(layout, "after Celina:", await cardText(page, "Celina"));
    });
  });

  test(`waits after a run ${layout}`, async () => {
    const player = await playerOf("waits");
    const t = Date.now() - 3 * 24 * 3600_000;
    let state = team(["Ala"]);
    state = chestOf(state, { stick: 1 });
    state = start(state, 1, [entry("stick", 1)], [], t);
    // The stick is gone on the way, so the run's end leaves the set short.
    const loop = state.loops[1];
    state = {
      ...state,
      loops: { 1: { ...loop, run: { ...loop.run, backpack: {} } } },
    };
    let now = t;
    while (state.loops[1].run !== null && now < t + 2 * 24 * 3600_000) {
      state = passLoops(state, now, now + 60_000).state;
      now += 60_000;
    }
    assert.equal(state.loops[1].run, null, "the loop waits after its run");
    const since = Date.now() - 59 * 60_000 - 55_000;
    state = {
      ...state,
      loops: {
        1: { ...state.loops[1], waiting: { ...state.loops[1].waiting, sinceMs: since } },
      },
    };
    say(layout, "after a run: completed", state.loops[1].completed, "chest", JSON.stringify(state.team.chest.pieces));
    await put(player, state);
    await onPage({ layout, player }, async ({ page }) => {
      await openGame(page, origin(), { kind: "headquarters" });
      say(layout, "below the hour:", await cardText(page, "Ala"));
      await card(page, "Ala")
        .locator(".team-member-loop", { hasText: "1 godz." })
        .waitFor({ timeout: 30_000 });
      say(layout, "from the hour:", await cardText(page, "Ala"));
    });
  });
}

test.after(() => writeFileSync(".runs/executor-17/walk.txt", out.join("\n")));
