// The walk through the running game, and the time of the catch-up in a headless Chromium with its CPU slowed 4 times.
// Run from the worktree's root, after `npm run build`: node --test .runs/task-cycles/nieobecnosc-razem/reports/walk.mjs
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { test } from "node:test";
import { withLocalGame, openGame, settled } from "../../../../tests/browser/local-game.mjs";
import { createCharacter, setProgram, withSaveTime } from "../../../../dist/browser/sim/game.js";
import { startLoop } from "../../../../dist/browser/sim/loop.js";
import { loadSavedGame, savedGame } from "../../../../dist/browser/sim/saved-game.js";
import { makeState, prerequisitesOf } from "../../../../balance/engine.mjs";
import { REFERENCE_PROGRAMS } from "../../../../tests/sim/reference-programs.mjs";
import { programFromRules } from "../../../../tests/sim/program-fixture.mjs";
import { completedByAll, newKnowingGame } from "../../../../tests/sim/understanding-fixture.mjs";

const MIN = 60000;
const EMPTY = programFromRules();
const EXPLORE = { kind: "explore" };
const trip = (take, bring) => ({ ...EMPTY, tripPlan: { take, bring } });
function team(now) {
  let s = setProgram(newKnowingGame(), EMPTY).state;
  s = createCharacter(createCharacter(s, "Ala").state, "Ola").state;
  s = completedByAll({ ...s, solvedMaps: ["forestEdge", "forest"], team: { ...s.team, characters: s.team.characters.map((c) => ({ ...c, skills: Object.fromEntries(Object.entries(c.skills).map(([k, v]) => [k, { ...v, practice: 1 }])) })) } });
  for (const characterId of [1, 2]) s = startLoop(s, { mapId: "forest", characterId }, now).state;
  return s;
}
const loop = (s, id, change, run) => ({ ...s, loops: { ...s.loops, [id]: { ...s.loops[id], ...change, run: { ...s.loops[id].run, ...run } } } });
const near = (s, id, minutes, program, backpack = {}) => {
  const run = s.loops[id].run;
  return loop(s, id, { program }, { minute: 480 - minutes, body: { temperature: 37, satiety: 100, health: 100 }, streak: 480 - minutes, current: { activity: { kind: "rule", ruleId: 1, action: EXPLORE }, startMinute: 480 - minutes, endMinute: 481 - minutes, stepTo: null }, character: { ...run.character, backpack: { ...run.character.backpack, ...backpack } } });
};
// Health 0.1 dies in the next minute of a chilled body; 0.1 above one minute's loss dies in the minute after it.
const dying = (s, id, health) => loop(s, id, {}, { body: { temperature: 30, satiety: 100, health } });
const oneUse = (s, now) => ({ ...s, team: { ...s.team, resurrectionUsesSpent: 2, resurrectionNextReturnAtMs: now + 10000 * MIN } });

const game = withLocalGame();
const texts = (page) => page.evaluate(() => globalThis.document.body.innerText);
const put = (player, state, savedAt) => (assert.deepEqual(loadSavedGame(JSON.parse(JSON.stringify(savedGame(withSaveTime(state, savedAt))))).ok, true, "precondition: the load admits the state"), player).putState(state, savedGame(withSaveTime(state, savedAt)));
const pick = (text) => text.split("\n").filter((l) => /min ·|\d min|pętl|chodzi|wskrzeszenie zużyte/.test(l));

test("handover, the last use, the waking computer", async () => {
  const { catchUp } = await import("../../../../dist/browser/sim/loop.js");
  const player = await game.newPlayer();
  // 1: Ola, second on the list, brings 4 sticks in minute 1; Ala ends in minute 2 and takes 2 of them.
  let now = Date.now();
  let s = near(near(team(now), 1, 2, trip([{ item: "stick", count: 2 }], [])), 2, 1, trip([], [{ item: "stick", count: 4 }]), { stick: 4 });
  await put(player, s, now - 2 * MIN - 5000);
  await game.onPage({ layout: "computer", player }, async ({ page }) => {
    await openGame(page, game.origin(), { kind: "headquarters" });
    console.log("HANDOVER", JSON.stringify(pick(await texts(page))));
    await page.getByRole("button", { name: /^Skrzynka/ }).first().click();
    await settled(page);
    console.log("CHEST", JSON.stringify((await texts(page)).split("\n").filter((l) => /atyk|×|\/ ?60/.test(l)).slice(0, 8)));
  });
  const saved = (await player.readSave()).game;
  console.log("SAVED chest", JSON.stringify(saved.team.chest.pieces), "report", JSON.stringify(saved.awayReport));
  // 2: Ola dies in minute 1, Ala in minute 2, one use left.
  now = Date.now();
  const deaths = (t) => { let d = oneUse(team(t), t); d = dying(d, 2, 0.1); return near2(d); };
  const near2 = (d) => { for (let h = 0.2; h < 5; h += 0.1) { const c = dying(d, 1, h); const r = catchUp(withSaveTime(c, 0), 3 * MIN).state.awayReport[0]; if (r.minutes === 2 || r.stop?.away && r.minutes === 2) return c; } throw new Error("no health"); };
  const d = deaths(now);
  await put(player, d, now - 3 * MIN - 5000);
  await game.onPage({ layout: "computer", player }, async ({ page }) => {
    await openGame(page, game.origin(), { kind: "headquarters" });
    console.log("LAST USE", JSON.stringify(pick(await texts(page))));
    await page.reload(); await page.getByText("Drużyna").first().waitFor(); await settled(page);
    console.log("AFTER RELOAD", JSON.stringify(pick(await texts(page))));
  });
  // 3: the page stays open and the computer sleeps 3 minutes.
  await game.onPage({ layout: "phone", player }, async ({ page }) => {
    await page.clock.install({ time: Date.now() });
    const t = Date.now(); await put(player, deaths(t), t);
    await openGame(page, game.origin(), { kind: "headquarters" });
    console.log("BEFORE SLEEP", JSON.stringify(pick(await texts(page))));
    await page.clock.fastForward(3 * MIN + 3000); await page.clock.runFor(1000); await settled(page);
    console.log("AFTER SLEEP", JSON.stringify(pick(await texts(page))));
  });
});

test("the catch-up on a slowed CPU", { timeout: 600000 }, async () => {
  const T = 1760000000000;
  await game.onPage({ layout: "phone" }, async ({ page, context }) => {
    await page.route("**/__dist/**", (route) => {
      const path = new URL(route.request().url()).pathname.replace("/__dist/", "");
      return route.fulfill({ contentType: "text/javascript", body: readFileSync(resolve("dist/browser", path), "utf8") });
    });
    await page.goto(game.origin());
    const cdp = await context.newCDPSession(page);
    console.log("browser", (await cdp.send("Browser.getVersion")).product);
    for (const rate of [1, 4]) {
      await cdp.send("Emulation.setCPUThrottlingRate", { rate });
      for (const [mapId, program] of [["forest", "forestBest"], ["forestDeep", "forestDeepBest"]]) for (const n of [1, 3, 12]) for (const [label, days] of [["8 h", 1 / 3], ["30 d", 30]]) {
        let s = makeState({ program: REFERENCE_PROGRAMS[program], solvedMaps: [...prerequisitesOf(mapId), mapId] });
        const proto = s.team.characters[0];
        for (let i = 1; i < n; i++) s = createCharacter(s, "M" + i, proto.archetypeId).state;
        s = { ...s, team: { ...s.team, characters: s.team.characters.map((c) => ({ ...c, completedMaps: proto.completedMaps })) } };
        for (const c of s.team.characters) s = startLoop(s, { mapId, characterId: c.id }, T + c.id * 7919).state;
        const r = await page.evaluate(async ([state, ms]) => {
          const { catchUp } = await import("/__dist/sim/loop.js");
          const ts = []; let report;
          for (let i = 0; i < 5; i++) { const t = performance.now(); report = catchUp(state, ms).state.awayReport; ts.push(performance.now() - t); }
          return { ts: ts.sort((a, b) => a - b), minutes: report.reduce((a, l) => a + l.minutes, 0), going: report.filter((l) => !l.stop).length };
        }, [{ ...s, saveTimeMs: T }, T + Math.round(days * 86400000)]);
        console.log(`| ${rate}x | ${mapId} | ${n} | ${label} | ${r.ts[2].toFixed(0)} ms | ${r.going} | ${r.minutes} |`);
      }
    }
  });
});
