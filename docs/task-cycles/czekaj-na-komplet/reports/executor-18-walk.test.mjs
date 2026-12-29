// Walk of slice 18: the screen Postać of a waiting character, in the built game, in both layouts.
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
import { startLoop } from "../../dist/browser/sim/loop.js";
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

const skilled = (state, id, skills) => ({
  ...state,
  team: {
    ...state.team,
    characters: state.team.characters.map((one) =>
      one.id === id ? { ...one, skills: { ...one.skills, ...skills } } : one,
    ),
  },
});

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

const flat = async (locator) =>
  (await locator.innerText()).replace(/\n+/g, " | ");
const header = (page) => flat(page.locator(".character-header"));
const gearNote = (page) => page.locator(".character-gear-note").count();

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

const act = async (page, locator, layout) =>
  layout === "phone" ? locator.tap() : locator.click();

for (const layout of ["computer", "phone"]) {
  test(`waiting, gear, ranks and stop ${layout}`, async () => {
    const player = await newPlayer();
    const t = Date.now();
    let state = team([LONG, "Bartek", "Celina"]);
    state = chestOf(state, { berry: 4, poultice: 2 });
    state = start(
      state,
      1,
      [entry("flint", 1), entry("berry", 10), entry("wolfHide", 1)],
      [],
      t - 59 * 60_000 - 50_000,
    );
    state = start(state, 3, [], [entry("berry", 10)], t, false);
    state = campPrograms(state, [{}, { rules: [craftFlint] }], {
      2: campEntry(),
    });
    state = skilled(state, 1, { toolCrafting: { practice: 40, ranks: {} } });
    await put(player, state);
    await onPage({ layout, player }, async ({ page }) => {
      await openGame(page, origin(), { kind: "character", characterId: 1 });
      await page.locator(".character-screen-waited").waitFor();
      say(layout, "header:", await header(page));
      say(layout, "maps buttons:", String(await page.getByRole("link", { name: "Wybierz mapę →" }).count()));
      say(layout, "gear sentence count:", String(await gearNote(page)));
      say(layout, "colours",
        JSON.stringify(await page.locator(".character-screen-waited li, .character-screen-waited-hint, .character-screen-camp, .character-screen-dot")
          .evaluateAll((all) => all.map((one) => `${one.className}:${getComputedStyle(one).color}`))));
      await page.locator(".character-screen-state", { hasText: "1 godz." }).waitFor({ timeout: 30_000 });
      say(layout, "after the hour:", await flat(page.locator(".character-screen-state")));
      await settled(page);
      await looks(page, "waiting", layout);
      await page.screenshot({ path: `.runs/executor-18/screen-${layout}.png`, fullPage: true });

      // Gear while waiting.
      const pocket = page.locator(".character-gear-pockets .button.tile").first();
      await act(page, pocket, layout);
      await act(page, page.locator(".character-gear-pick .pick-cell", { hasText: "×" }).first(), layout);
      say(layout, "pocket after put on:", await pocket.getAttribute("aria-label"), "counter:", await flat(page.locator(".character-tabs .tab-bar")), "sentence:", String(await gearNote(page)));
      await act(page, pocket, layout);
      say(layout, "pick:", await flat(page.locator(".character-gear-pick")));
      await act(page, page.locator(".character-gear-pick .pick-cell", { hasText: "Zdejmij" }), layout);
      await act(page, pocket, layout);
      say(layout, "after take off:", await flat(page.locator(".character-gear-pick")));
      await act(page, pocket, layout);

      // A rank bought and taken back while waiting.
      await act(page, page.locator(".tab-bar").getByText("Umiejętności"), layout);
      await act(page, page.locator(".character-tree-row", { hasText: "Wytwarzanie narzędzi" }), layout);
      const tile = page.locator(".character-screen-branch").first();
      say(layout, "tile before:", await flat(tile));
      await act(page, tile.getByRole("button", { name: "Kup" }), layout);
      say(layout, "tile after buy:", await flat(tile));
      await act(page, tile.getByRole("button", { name: "Cofnij" }), layout);
      say(layout, "tile after take back:", await flat(tile));
      say(layout, "skills notes:", String(await page.locator(".character-screen-skills-note").count()), "next-run words:", String((await page.locator(".character-screen-skills").innerText()).includes("od następnego")));
      await looks(page, "skills", layout);

      await act(page, page.getByRole("button", { name: `Zatrzymaj: ${LONG}` }), layout);
      await page.locator(".character-screen-stopped").waitFor();
      say(layout, "after stop:", await header(page));
      say(layout, "focus:", await page.evaluate(() => document.activeElement.textContent));
    });
  });

  test(`ready set and map run ${layout}`, async () => {
    const player = await newPlayer();
    let state = team(["Ala", "Bartek"]);
    state = start(state, 1, [entry("berry", 1)], [], Date.now());
    state = chestOf(state, { berry: 1 });
    state = start(state, 2, [], [], Date.now(), false);
    state = {
      ...state,
      camp: { ...state.camp, campfireMinutes: 600, characters: { 1: campEntry({ current: under({ kind: "craft", item: "rope" }, 30, 20) }) } },
    };
    await put(player, state);
    await onPage({ layout, player }, async ({ page }) => {
      await openGame(page, origin(), { kind: "character", characterId: 1 });
      await page.locator(".character-header").waitFor();
      say(layout, "ready:", await header(page), "sentence:", String(await gearNote(page)));
      await looks(page, "ready", layout);
      await openGame(page, origin(), { kind: "character", characterId: 2 });
      await page.locator(".character-gear-note").waitFor();
      say(layout, "on the map run:", await header(page), "| sentence:", await flat(page.locator(".character-gear-note")), "waited lists:", String(await page.locator(".character-screen-waited").count()));
    });
  });
}

test.after(() => writeFileSync(".runs/executor-18/walk.txt", out.join("\n")));
