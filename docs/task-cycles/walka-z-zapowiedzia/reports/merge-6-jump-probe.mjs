// Probe: a fight starts and ends on a 360 px phone while a later hint stands; where does the rule list go?
import { test } from "node:test";
import { ACTIONS } from "../../dist/browser/sim/data/actions.js";
import { HINTS } from "../../dist/browser/sim/data/hints.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { createCharacter, send, setPaused } from "../../dist/browser/sim/game.js";
import { withProgramContent } from "../../dist/browser/sim/programs.js";
import { addRule, offeredItems, offeredResources, withActionKind } from "../../dist/browser/view/program-editor.js";
import { amberRules } from "../../dist/browser/view/tutorial-moments.js";
import { newKnowingGame } from "../../tests/sim/understanding-fixture.mjs";
import { openGame, settled, withLocalGame, OPEN_SCREEN } from "../../tests/browser/local-game.mjs";
import { SCREENS } from "../../tests/browser/screens.mjs";

function attackRun(mapId, hinted) {
  const team = createCharacter({ ...newKnowingGame(), solvedMaps: Object.keys(MAPS) }, "Agent").state;
  const state = { ...team, hints: { shown: Object.keys(HINTS).filter((id) => !hinted || id !== "ruleCannotStart"), restored: false } };
  const [{ program }] = state.programs;
  const [{ id: groupId }] = program.groups;
  for (const kind of Object.keys(ACTIONS)) {
    let content = program;
    while (content.groups[0].rules.length < 8) content = addRule(content, groupId);
    content = withActionKind(content, groupId, 0, kind, offeredResources(state), offeredItems(state));
    if (content === null) continue;
    content = withActionKind(content, groupId, 1, "kick", offeredResources(state), offeredItems(state));
    const sent = send({ ...state, programs: withProgramContent(state.programs, 1, content) }, { mapId, characterId: 1 }, 0).state;
    const before = MAPS[mapId].attackers[0].cooldownMinutes - 2;
    const run = setPaused({
      ...sent,
      run: {
        ...sent.run, minute: before, longestStreak: before, attackRandom: 35,
        minutesByAction: { ...sent.run.minutesByAction, wait: before },
        current: { activity: { kind: "rule", ruleId: content.groups[0].rules[2].id, action: { kind: "explore" } }, startMinute: before - 3, endMinute: before + 30, stepTo: null },
      },
    }, true).state;
    if (amberRules(run)[0] === content.groups[0].rules[0].id) return run;
  }
  throw new Error("no amber");
}

const game = withLocalGame();

const read = () => {
  const { document, window } = globalThis;
  const screen = document.querySelector(".game-view > :not([hidden])");
  const top = (el) => (el ? Math.round(el.getBoundingClientRect().top * 10) / 10 : null);
  return {
    y: window.scrollY,
    max: document.documentElement.scrollHeight - window.innerHeight,
    row4: top(screen.querySelectorAll("li.rule-list-row")[3]),
    row8: top(screen.querySelectorAll("li.rule-list-row")[7]),
    tabs: top(screen.querySelector("div.tabs")),
    foe: screen.querySelector(".opponent-row") !== null,
    foeTop: top(screen.querySelector(".opponent-row")),
    foeH: screen.querySelector(".opponent-row")?.getBoundingClientRect().height ?? 0,
    heights: [...screen.querySelectorAll("li.rule-list-row")].map((r) => Math.round(r.getBoundingClientRect().height) + " " + r.innerText.replace(/\s+/g, " ")).join(" | "),
    header: Math.round(screen.querySelector(".rule-list-header")?.getBoundingClientRect().height ?? 0),
    listTop: top(screen.querySelector(".rule-list-group")),
    step: document.querySelector(".tutorial-step")?.className ?? null,
    room: document.body.style.paddingBottom || getComputedStyle(document.body).paddingBottom,
    minute: screen.innerText.match(/Minuta \d+/)?.[0] ?? null,
  };
};

for (const mapId of ["forestDeep"])
  for (const hinted of [true])
    test(`${mapId} hinted=${hinted}`, async () => {
      const player = await game.newPlayer();
      for (const at of ["list"]) {
        await player.putState(attackRun(mapId, hinted));
        await game.onPage({ layout: "phone", player }, async ({ page }) => {
          await openGame(page, game.origin(), SCREENS.run);
          if (hinted) await page.locator(".tutorial-step").waitFor();
          await settled(page);
          await page.evaluate((where) => {
            const { document, window } = globalThis;
            const screen = document.querySelector(".game-view > :not([hidden])");
            const abs = (el) => el.getBoundingClientRect().top + window.scrollY;
            const end = document.documentElement.scrollHeight - window.innerHeight;
            const y = { top: 0, tabs: abs(screen.querySelector("div.tabs")) + 20, list: abs(screen.querySelector("li.rule-list-row")) - 120, mid: abs(screen.querySelectorAll("li.rule-list-row")[3]) - 200, end }[where];
            window.scrollTo({ top: y, behavior: "instant" });
          }, at);
          await page.waitForTimeout(300);
          const first = await page.evaluate(read);
          await page.evaluate(() => {
            [...globalThis.document.querySelectorAll("button")].find((b) => (b.getAttribute("aria-label") ?? b.textContent).includes("Wznów") && b.checkVisibility()).click();
          });
          const seen = [{ t: 0, ...first }];
          let last = JSON.stringify({ ...first, minute: 0 });
          const start = Date.now();
          let fought = false, after = 0;
          while (Date.now() - start < 45000 && after < 15) {
            const now = await page.evaluate(read);
            const key = JSON.stringify({ ...now, minute: 0 });
            if (key !== last) seen.push({ t: Date.now() - start, ...now });
            last = key;
            fought ||= now.foe;
            if (fought && !now.foe) after += 1;
            await page.waitForTimeout(100);
          }
          console.log(`### ${mapId} hinted=${hinted} at=${at} fought=${fought} ended=${after > 0}`);
          for (const s of seen) console.log(JSON.stringify(s));
        });
      }
    });
