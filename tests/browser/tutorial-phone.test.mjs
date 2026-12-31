// A step of a later moment on a phone, which only a browser lays out: its frame at the bottom of the
// window, the blank room the end of the page holds for it and what a finger still reaches under it.
import assert from "node:assert/strict";
import { test } from "node:test";
import { ACTIONS } from "../../dist/browser/sim/data/actions.js";
import { HINTS } from "../../dist/browser/sim/data/hints.js";
import {
  createCharacter,
  send,
  setPaused,
} from "../../dist/browser/sim/game.js";
import { withProgramContent } from "../../dist/browser/sim/programs.js";
import {
  addRule,
  offeredItems,
  offeredResources,
  withActionKind,
} from "../../dist/browser/view/program-editor.js";
import { amberRules } from "../../dist/browser/view/tutorial-moments.js";
import { newKnowingGame } from "../sim/understanding-fixture.mjs";
import { CHARACTER_ID, FIRST_MAP, PROGRAM_ID } from "./known-game.mjs";
import {
  openGame,
  OPEN_SCREEN,
  settled,
  withLocalGame,
} from "./local-game.mjs";
import { SCREENS } from "./screens.mjs";

/** The touch target of D-396. */
const TOUCH = 48;
const RULES = 8;

/**
 * A stopped map run of the first map whose program is one group of eight rules, the first of which
 * cannot start, with every hint shown but the one of the amber bar.
 */
function amberRun() {
  const team = createCharacter(newKnowingGame(), "Agent").state;
  const state = {
    ...team,
    hints: {
      shown: Object.keys(HINTS).filter((id) => id !== "ruleCannotStart"),
      restored: false,
    },
  };
  const items = offeredItems(state);
  const resources = offeredResources(state);
  const [{ program }] = state.programs;
  const [{ id: groupId }] = program.groups;
  for (const kind of Object.keys(ACTIONS)) {
    let content = program;
    while (content.groups[0].rules.length < RULES)
      content = addRule(content, groupId);
    content = withActionKind(content, groupId, 0, kind, resources, items);
    if (content === null) continue;
    const programs = withProgramContent(state.programs, PROGRAM_ID, content);
    const sent = send(
      { ...state, programs },
      { mapId: FIRST_MAP, characterId: CHARACTER_ID },
      0,
    ).state;
    const run = setPaused(sent, true).state;
    const [amber] = amberRules(run);
    if (amber === content.groups[0].rules[0].id) return run;
  }
  throw new Error("no action of the data gives a rule that cannot start");
}

let player;
const game = withLocalGame(async () => {
  player = await game.newPlayer();
  await player.putState(amberRun());
});

/**
 * Scrolls the page from its top to its end and gives, for each element of `selector`, whether at some
 * scroll a square of the touch target inside it answers a touch: the middle of each of its edges and its own middle answer for it.
 */
const reachable = (page, selector) =>
  page.evaluate(
    async ({ selector: query, touch }) => {
      const { document, window, requestAnimationFrame } = globalThis;
      const elements = [...document.querySelectorAll(query)];
      const found = elements.map(() => false);
      const drawn = () =>
        new Promise((resolve) => {
          requestAnimationFrame(() => requestAnimationFrame(resolve));
        });
      const takes = (element) => {
        const box = element.getBoundingClientRect();
        const own = (x, y) => element.contains(document.elementFromPoint(x, y));
        for (let left = box.left; left + touch <= box.right; left += 24)
          for (let top = box.top; top + touch <= box.bottom; top += 2) {
            const right = left + touch - 1;
            const bottom = top + touch - 1;
            const [x, y] = [left + touch / 2, top + touch / 2];
            // The middles of its edges, not its corners, which a rounded control leaves out.
            if (
              own(x, top + 1) &&
              own(x, bottom) &&
              own(left + 1, y) &&
              own(right, y) &&
              own(x, y)
            )
              return true;
          }
        return false;
      };
      const end = () =>
        document.documentElement.scrollHeight - window.innerHeight;
      for (let y = 0; ; y += 16) {
        window.scrollTo({ top: Math.min(y, end()), behavior: "instant" });
        await drawn();
        elements.forEach((element, index) => {
          found[index] ||= takes(element);
        });
        if (y >= end()) break;
      }
      return found;
    },
    { selector, touch: TOUCH },
  );

// Catches a page that ends so soon under the program that its last rules and „+ reguła” stay under the frame.
test("with the hint of the amber bar every rule, the header of its group and „+ reguła” can be scrolled into reach", async () => {
  // decision: D-482 "A step or a window lies over the screen (D-40) and moves nothing, save that in the phone layout (D-396) the end of the page holds, from the moment a step of a later moment stands until that hint is gone, as much blank room as lets everything at the end of the page be scrolled above the frame of the step."
  await game.onPage({ layout: "phone", player }, async ({ page }) => {
    await openGame(page, game.origin(), SCREENS.run);
    await page.locator(".tutorial-step").waitFor();
    await settled(page);
    const group = `${OPEN_SCREEN} .rule-list-group`;
    const targets = {
      rules: `${group} li.rule-list-row`,
      header: `${group} > :first-child`,
      add: `${group} .rule-list-actions button`,
    };
    // Precondition: one group of eight rules and its button.
    assert.equal(await page.locator(targets.rules).count(), RULES);
    assert.equal(await page.locator(targets.add).innerText(), "+ reguła");
    for (const [name, selector] of Object.entries(targets)) {
      const found = await reachable(page, selector);
      assert.ok(found.length > 0, `no ${name} on the screen`);
      assert.deepEqual(
        found.flatMap((each, index) => (each ? [] : [index + 1])),
        [],
        `${name} never in reach, by number`,
      );
    }
    // The room goes with the hint, and the page ends where it ended before.
    const height = () =>
      page.evaluate(() => globalThis.document.documentElement.scrollHeight);
    const held = await height();
    await page.getByRole("button", { name: "Rozumiem" }).tap();
    await page.locator(".tutorial-step").waitFor({ state: "detached" });
    assert.ok((await height()) < held, "the blank room stays after the hint");
  });
});
