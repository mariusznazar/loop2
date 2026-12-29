// Walk of review finding 16: the missing things appearing under „Restart” while the end window stands.
import assert from "node:assert/strict";
import { test } from "node:test";
import { campCharacterOf } from "../../dist/browser/sim/camp-state.js";
import { HINTS } from "../../dist/browser/sim/data/hints.js";
import {
  advanceMinutes,
  createCharacter,
  send,
  setProgram,
  settleCompletion,
  settleDeath,
} from "../../dist/browser/sim/game.js";
import { understandingCounts } from "../../dist/browser/sim/knowledge-seen.js";
import {
  openGame,
  settled,
  withLocalGame,
} from "../../tests/browser/local-game.mjs";
import { programFromRules } from "../../tests/sim/program-fixture.mjs";
import {
  newKnowingGame,
  withEdgeSolved,
} from "../../tests/sim/understanding-fixture.mjs";

const local = withLocalGame();

function ended() {
  const rules = programFromRules({
    condition: { kind: "always" },
    action: { kind: "explore" },
  });
  let state = setProgram(withEdgeSolved(newKnowingGame()), {
    ...rules,
    tripPlan: {
      take: [
        { item: "berry", count: 6 },
      ],
      bring: [],
      waitForAll: true,
    },
  }).state;
  state = createCharacter(state, "Ala").state;
  state = createCharacter(state, "Bela").state;
  state = {
    ...state,
    knowledgeSeen: understandingCounts(state.understanding),
    hints: { shown: Object.keys(HINTS), restored: false },
    team: {
      ...state.team,
      chest: { ...state.team.chest, pieces: { berry: 12 } },
    },
  };
  state = send(state, { mapId: "forest", characterId: 1 }, Date.now()).state;
  assert.ok(state.run, "the map run started");
  for (let step = 0; step < 500; step += 1) {
    if (state.run.death !== null || state.run.completion !== null) break;
    state = advanceMinutes(state, 20).state;
  }
  assert.ok(state.run.death !== null || state.run.completion !== null);
  state = settleDeath(state, Date.now()).state;
  state = settleCompletion(state, Date.now()).state;
  // Bela stands hungry at the camp and eats the berries the next map run waits for.
  state = {
    ...state,
    camp: {
      ...state.camp,
      characters: {
        ...state.camp.characters,
        2: { ...campCharacterOf(state, 2), satiety: 5 },
      },
    },
  };
  return state;
}

const measure = (page) =>
  page.evaluate(() => {
    const { document } = globalThis;
    const window_ = document.querySelector(".end-window");
    const box = (selector) =>
      Math.round(
        window_.querySelector(selector).getBoundingClientRect().height,
      );
    const still = [...window_.children]
      .filter((part) => !part.classList.contains("end-window-body"))
      .reduce((sum, part) => sum + part.getBoundingClientRect().height, 0);
    return {
      fixedProperty: window_.style.getPropertyValue("--end-window-fixed"),
      stillNow: still,
      top: box(".end-window-top"),
      buttons: box(".end-window-buttons"),
      body: box(".end-window-body"),
      sentence: window_.textContent.match(/Brakuje do kompletu:[^.]*\./)?.[0],
      off: [...window_.querySelectorAll("button")].find(
        (button) => button.textContent === "Restart",
      ).disabled,
    };
  });

for (const layout of ["phone", "computer"])
  test(`the end window measures its height anew, ${layout}`, async () => {
    const player = await local.newPlayer();
    await player.putState(ended());
    await local.onPage({ layout, player }, async ({ page }) => {
      await page.clock.install();
      await openGame(page, local.origin(), { kind: "run", characterId: 1 });
      await page.locator(".end-window").waitFor();
      await settled(page);
      const before = await measure(page);
      console.log(layout, "before", JSON.stringify(before));
      for (let minute = 0; minute < 40; minute += 1) {
        await page.clock.fastForward(60_000);
        if ((await measure(page)).sentence) break;
      }
      await settled(page);
      const after = await measure(page);
      console.log(layout, "after", JSON.stringify(after));
      await page.screenshot({
        path: `.runs/fix-whole/end-window-${layout}.png`,
      });
      assert.ok(after.sentence, "the sentence appeared");
      assert.equal(parseFloat(after.fixedProperty), after.stillNow);
    });
  });
