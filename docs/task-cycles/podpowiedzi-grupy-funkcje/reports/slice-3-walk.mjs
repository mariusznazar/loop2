// Walk of slice 3 in the built game: the blank room, the one scroll, a real sheet, the pace buttons.
import { test } from "node:test";
import { writeFileSync } from "node:fs";
import { ACTIONS } from "../../dist/browser/sim/data/actions.js";
import { HINTS } from "../../dist/browser/sim/data/hints.js";
import { send, setPaused } from "../../dist/browser/sim/game.js";
import { withProgramContent } from "../../dist/browser/sim/programs.js";
import {
  addRule,
  offeredItems,
  offeredResources,
  withActionKind,
} from "../../dist/browser/view/program-editor.js";
import { amberRules } from "../../dist/browser/view/tutorial-moments.js";
import { createCharacter } from "../../dist/browser/sim/game.js";
import { newKnowingGame } from "../../tests/sim/understanding-fixture.mjs";
import {
  CHARACTER_ID,
  FIRST_MAP,
  PROGRAM_ID,
  knownTeam,
} from "../../tests/browser/known-game.mjs";
import {
  openGame,
  goTo,
  settled,
  withLocalGame,
} from "../../tests/browser/local-game.mjs";
import { SCREENS } from "../../tests/browser/screens.mjs";

const RULES = 8;
const fresh = createCharacter(newKnowingGame(), "Agent").state;

/** A paused run whose program is one group of eight rules with the amber one at `at`. */
function run(at, shownAll = false) {
  const base = knownTeam();
  const state = {
    ...base,
    hints: {
      shown: Object.keys(HINTS).filter(
        (id) => shownAll || id !== "ruleCannotStart",
      ),
      restored: false,
    },
  };
  const [{ program }] = fresh.programs;
  const [{ id: groupId }] = program.groups;
  const items = offeredItems(state);
  const resources = offeredResources(state);
  for (const kind of Object.keys(ACTIONS)) {
    let content = program;
    while (content.groups[0].rules.length < RULES)
      content = addRule(content, groupId);
    content = withActionKind(content, groupId, at, kind, resources, items);
    if (content === null) continue;
    const programs = withProgramContent(state.programs, PROGRAM_ID, content);
    const sent = send(
      { ...state, programs },
      { mapId: FIRST_MAP, characterId: CHARACTER_ID },
      0,
    ).state;
    const paused = setPaused(sent, true).state;
    if (amberRules(paused)[0] === content.groups[0].rules[at].id) return paused;
  }
  throw new Error("no amber rule");
}

const out = [];
const log = (...words) => out.push(words.join(" "));
let players;
const game = withLocalGame(async () => {
  players = {};
  for (const [name, state] of Object.entries({
    top: run(0),
    low: run(7),
    done: run(0, true),
  })) {
    players[name] = await game.newPlayer();
    await players[name].putState(state);
  }
});

const read = (page) =>
  page.evaluate(() => {
    const { document, window } = globalThis;
    const box = (e) => {
      if (!e) return null;
      const r = e.getBoundingClientRect();
      return `${Math.round(r.top)}-${Math.round(r.bottom)}`;
    };
    const frame = document.querySelector(".tutorial-step");
    const sheet = document.querySelector(".over-screen-sheet");
    return JSON.stringify({
      y: Math.round(window.scrollY),
      max: document.documentElement.scrollHeight - window.innerHeight,
      room: document.documentElement.style.getPropertyValue(
        "--tutorial-step-room",
      ),
      pad: window.getComputedStyle(document.body).paddingBottom,
      frame: frame
        ? frame.style.visibility === "hidden"
          ? "hidden"
          : box(frame)
        : null,
      amber: box(
        [...document.querySelectorAll('[data-tutorial~="amberBar"]')].find((e) =>
          e.checkVisibility(),
        ),
      ),
      sheet: box(sheet),
    });
  });

const scroll = async (page, to) => {
  await page.evaluate((top) => {
    globalThis.window.scrollTo({ top, behavior: "instant" });
  }, to);
  await settled(page);
  await page.waitForTimeout(150);
};
const end = (page) => scroll(page, 100000);
const understood = (page) => page.getByRole("button", { name: "Rozumiem" });
const step = async (page) => {
  await page.locator(".tutorial-step").waitFor();
  await settled(page);
  await page.waitForTimeout(300);
};
const paces = (page) =>
  page.evaluate(() => {
    const all = [...globalThis.document.querySelectorAll("button")].filter(
      (b) => b.checkVisibility(),
    );
    const small = all.filter((b) => {
      const r = b.getBoundingClientRect();
      return r.width < 48 || r.height < 48;
    });
    const pace = all.filter((b) => /×|Pauza|Wzn|Zako/.test(b.textContent));
    const size = (b) => {
      const r = b.getBoundingClientRect();
      return `${b.textContent || b.className}:${r.width.toFixed(0)}x${r.height.toFixed(0)}`;
    };
    return `pace ${pace.map(size).join(" ")} | under 48: ${small.map(size).join(" ")}`;
  });

test("walk", { timeout: 200000 }, async () => {
  for (const name of ["top", "low"])
    await game.onPage(
      { layout: "phone", player: players[name] },
      async ({ page }) => {
        await openGame(page, game.origin(), SCREENS.run);
        await step(page);
        log(name, "stands", await read(page));
        for (const label of [/Wzn/, /Pauza/, /Zako/])
          for (const b of await page.getByRole("button", { name: label }).all()) {
            const box = await b.boundingBox();
            log(name, "button", String(label), box ? `${box.width}x${box.height}` : "hidden");
          }
        await page.screenshot({ path: `.runs/executor-3/${name}-stands.png` });
        log(name, "paces paused with hint", await paces(page));
        await scroll(page, 0);
        log(name, "player to top", await read(page));
        await end(page);
        log(name, "player to end", await read(page));
        await page.screenshot({ path: `.runs/executor-3/${name}-end.png` });
        await page.getByRole("button", { name: /Wznów/ }).first().tap().catch((e) => log(name, "resume tap failed", e.message.split("\n")[0]));
        await settled(page);
        await page.waitForTimeout(600);
        log(name, "paces running", await paces(page), await read(page));
        await page.getByRole("button", { name: /Pauza/ }).first().tap().catch((e) => log(name, "pause tap failed", e.message.split("\n")[0]));
        await end(page);
        log(name, "at end before Rozumiem", await read(page));
        if ((await understood(page).count()) > 0) {
          await understood(page).tap();
          await settled(page);
          await page.waitForTimeout(600);
          log(name, "after Rozumiem", await read(page));
          log(name, "paces paused no hint", await paces(page));
        }
      },
    );

  await game.onPage(
    { layout: "computer", player: players.top },
    async ({ page }) => {
      await openGame(page, game.origin(), SCREENS.run);
      await page.waitForTimeout(1000);
      log("computer", await read(page));
      await page.setViewportSize({ width: 360, height: 740 });
      await page.waitForTimeout(800);
      log("computer resized to 360", await read(page));
      await page.setViewportSize({ width: 1280, height: 720 });
      await page.waitForTimeout(800);
      log("back to 1280", await read(page));
    },
  );

  // A substitute sheet (no screen shows a later step beside a real one): high, low, with the page at its end.
  await players.top.putState(run(0));
  await game.onPage({ layout: "phone", player: players.top }, async ({ page }) => {
    await openGame(page, game.origin(), SCREENS.run);
    await step(page);
    const sheet = (top) =>
      page.evaluate((at) => {
        const { document } = globalThis;
        document.querySelector(".over-screen-sheet")?.remove();
        if (at === null) return;
        const made = document.createElement("section");
        made.className = "over-screen-sheet";
        made.style.cssText = `position:fixed;left:0;right:0;bottom:0;top:${at}px;background:gray;z-index:2`;
        document.body.append(made);
      }, top);
    log("sheet case stands", await read(page));
    await sheet(100);
    await page.waitForTimeout(500);
    log("high sheet: waits", await read(page));
    await sheet(null);
    await page.waitForTimeout(500);
    log("high sheet gone", await read(page));
    await end(page);
    await sheet(500);
    await page.waitForTimeout(500);
    log("low sheet at the end", await read(page));
    await understood(page).tap();
    await page.waitForTimeout(600);
    log("low sheet after Rozumiem", await read(page));
  });

  // A step of a first visit holds no room.
  const visitor = await game.newPlayer();
  await game.onPage({ layout: "phone", player: visitor }, async ({ page }) => {
    await openGame(page, game.origin(), SCREENS.headquarters);
    await page.waitForTimeout(1000);
    log("first visit", await read(page));
  });
});

process.on("exit", () =>
  writeFileSync(".runs/executor-3/walk.log", out.join("\n")),
);
