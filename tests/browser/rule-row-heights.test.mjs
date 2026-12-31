// The heights of the rows of the program of a map run in a real browser, in both layouts (D-1370): the
// same before an attack, in its minutes and after it, whatever a row says then, and what stands in the
// room a row keeps for it. The states are those of rule-row-states.mjs.
import assert from "node:assert/strict";
import { test } from "node:test";
import { ACTIONS } from "../../dist/browser/sim/data/actions.js";
import { CHARACTER_ID } from "./known-game.mjs";
import {
  LAYOUTS,
  openGame,
  OPEN_SCREEN,
  settled,
  withLocalGame,
} from "./local-game.mjs";
import {
  ACTING_USE,
  MARKED,
  MARKED_FIGHT,
  MARKED_USE,
  MOMENTS,
  PLAIN_WALK,
} from "./rule-row-states.mjs";

const players = {};
const game = withLocalGame(async () => {
  for (const [name, state] of Object.entries({ ...MOMENTS, marked: MARKED })) {
    players[name] = await game.newPlayer();
    await players[name].putState(state);
  }
});

/** Opens the program of the map run of the player signed in to `page`. */
async function openProgram(page) {
  await openGame(page, game.origin(), {
    kind: "run",
    characterId: CHARACTER_ID,
  });
  const tab = page
    .locator(`${OPEN_SCREEN} .tabs > button`)
    .filter({ visible: true, hasText: "Program" });
  if ((await tab.count()) > 0) await tab.first().click();
  await page.locator(`${OPEN_SCREEN} .rule-list`).waitFor();
  await settled(page);
}

const row = (page, id) => page.locator(`${OPEN_SCREEN} [data-rule="${id}"]`);

/**
 * Every row of the open list by its number: its height, what it says besides its sentence, and what of it
 * lies where it must not: a plaque over the number, the words, the collapser or the edge of the row, and
 * a count, a time or a caption that is cut.
 */
const readRows = (page) =>
  page.locator(`${OPEN_SCREEN} .rule-list-row`).evaluateAll((rows) =>
    rows.map((each) => {
      const box = (part) => part.getBoundingClientRect();
      const meets = (one, other) =>
        one.left < other.right &&
        other.left < one.right &&
        one.top < other.bottom &&
        other.top < one.bottom;
      const all = (selector) => [...each.querySelectorAll(selector)];
      const beside = all(
        ".rule-number, .rule-condition, .rule-line, .rule-reason, .rule-use-line, .button",
      );
      const wrong = [];
      for (const plaque of all(".rule-plaque").map(box)) {
        for (const part of beside)
          if (meets(plaque, box(part))) wrong.push(`over ${part.className}`);
        const { left, top, bottom } = box(each);
        if (plaque.left < left || plaque.top < top || plaque.bottom > bottom)
          wrong.push("over the edge");
      }
      for (const part of all(".rule-count, .rule-time, .rule-turn"))
        if (part.scrollWidth > part.clientWidth + 1 && part.clientWidth > 0)
          wrong.push(`${part.className} cut`);
      return {
        number: each.querySelector(".rule-number").textContent,
        height: Math.round(box(each).height * 10) / 10,
        plaques: all(".rule-plaque").map((part) => part.textContent),
        reason: each.querySelector(".rule-reason")?.textContent ?? null,
        wrong,
      };
    }),
  );

for (const layout of Object.keys(LAYOUTS)) {
  // Catches a reason, a plaque or a caption that gives its row a line or a wider column of its own.
  test(`every row of a map run is as high before, in and after a fight in the ${layout} layout`, async () => {
    // decision: D-1370 "In the program of the screen of a map run the row of a rule is as high while the rule names a reason it cannot start (D-308), while it carries the plaque „teraz” or „potem” (D-334, D-335) and while a fight goes on as it is without them, in both layouts, whether the row is that of a plain rule, of a folded function or of a rule of an unfolded one."
    // decision: D-1372 "In the computer layout every row of the program of a map run is therefore at least 62 px high."
    const read = {};
    for (const name of Object.keys(MOMENTS))
      await game.onPage({ layout, player: players[name] }, async ({ page }) => {
        await openProgram(page);
        const folded = await readRows(page);
        await row(page, ACTING_USE).locator(".collapser").click();
        await settled(page);
        read[name] = { folded, unfolded: await readRows(page) };
      });
    const heights = (name, fold) =>
      read[name][fold].map(({ number, height }) => `${number}: ${height}`);
    for (const fold of ["folded", "unfolded"]) {
      const first = heights("before", fold);
      assert.deepEqual(heights("fight", fold), first, `${fold}, in the fight`);
      assert.deepEqual(heights("after", fold), first, `${fold}, after it`);
    }
    const rows = Object.values(read).flatMap(({ folded, unfolded }) => [
      ...folded,
      ...unfolded,
    ]);
    assert.deepEqual(
      rows.filter(({ wrong }) => wrong.length > 0),
      [],
    );
    if (layout === "computer")
      assert.ok(Math.min(...rows.map(({ height }) => height)) >= 62);
    // What the heights are compared over: a long and a short reason and every set of plaques.
    const said = (fold) => read.after[fold].map(({ plaques }) => plaques);
    assert.ok(said("folded").some((words) => words.length === 2));
    assert.ok(said("unfolded").some((words) => words.length === 2));
    const reasons = rows.map(({ reason }) => reason);
    assert.ok(reasons.includes("trwa walka"));
    assert.ok(reasons.some((reason) => reason?.length > 50));
  });

  // Catches a place too low for the longest reason, so that the fields under it move as it comes.
  test(`the longest reason fits the place kept for it in the editing in the ${layout} layout`, async () => {
    // decision: D-1371 "The editing of a rule of the copy shows the whole reason in `warning` under the sentence of the rule (D-288), in a place that has room for the longest reason of the game and stays, empty, where the rule names none."
    await game.onPage({ layout, player: players.before }, async ({ page }) => {
      await openProgram(page);
      await row(page, PLAIN_WALK).locator(".rule-condition").click();
      const place = page.locator(`${OPEN_SCREEN} .rule-panel-reason`);
      await place.waitFor();
      await settled(page);
      const [whole, empty] = await place.evaluate((each) => {
        const full = each.getBoundingClientRect().height;
        const words = each.textContent;
        each.textContent = "";
        const bare = each.getBoundingClientRect().height;
        each.textContent = words;
        return [full, bare];
      });
      assert.ok((await place.textContent()).length > 50, "precondition");
      assert.equal(whole, empty);
    });
  });
}

// Catches the word of an action cut in the narrow line of a folded function; only the thing after it may be.
test("the name of every action is read whole in the line of a folded function in the phone layout", async () => {
  const names = [
    ...new Set(
      Object.values(ACTIONS).map(({ label }) => label.split(" — ")[0]),
    ),
  ];
  const phone = { layout: "phone", player: players.after };
  await game.onPage(phone, async ({ page }) => {
    await openProgram(page);
    const line = row(page, ACTING_USE).locator(".rule-use-line");
    const cut = await line.evaluate(
      (each, words) =>
        words.filter((name) => {
          each.textContent = `10. ${name}`;
          return each.scrollWidth > each.clientWidth;
        }),
      names,
    );
    assert.deepEqual(cut, []);
  });
});

// Catches the count under the name of the function, where it narrows the line that says what acts.
test("the count of a function stands at the end of the line of its condition in the phone layout", async () => {
  // decision: D-1373 "In the phone layout „Wykonano {n}×” (D-93) of the row stands at the end of the line of its condition."
  const phone = { layout: "phone", player: players.after };
  await game.onPage(phone, async ({ page }) => {
    await openProgram(page);
    const [count, condition, name] = await row(page, ACTING_USE).evaluate(
      (each) =>
        [".rule-count", ".rule-condition", ".rule-line"].map((selector) => {
          const { left, right, top, bottom } = each
            .querySelector(selector)
            .getBoundingClientRect();
          return { left, right, top, bottom };
        }),
    );
    assert.ok(count.left >= condition.right, "after the condition");
    assert.ok(count.top < condition.bottom && count.bottom <= name.top);
  });
});

// Catches the mark that takes a line of its own, or whose touch field is narrower than a finger needs.
test("the mark of a fault stands at the right beside the whole sentence in the phone layout", async () => {
  // decision: D-1371 "In the phone layout the mark of D-305 stands at the right beside the whole sentence, which is narrower for it in a row with the mark alone."
  const phone = { layout: "phone", player: players.marked };
  await game.onPage(phone, async ({ page }) => {
    await openProgram(page);
    for (const id of [MARKED_FIGHT, MARKED_USE]) {
      const [mark, words, whole] = await row(page, id).evaluate((each) => {
        const box = (part) => {
          const { left, right, top, bottom } = part.getBoundingClientRect();
          return { left, right, top, bottom };
        };
        const words = [
          ...each.querySelectorAll(
            ".rule-condition, .rule-line, .rule-turn, .rule-count, .rule-use-line",
          ),
        ];
        return [
          box(each.querySelector(".rule-fault-mark .button")),
          words.map((part) => box(part).right),
          box(each),
        ];
      });
      assert.ok(mark.right - mark.left >= 48 && mark.bottom - mark.top >= 48);
      assert.ok(Math.max(...words) <= mark.left, "the words end before it");
      const above = mark.top - whole.top;
      const under = whole.bottom - mark.bottom;
      assert.ok(Math.abs(above - under) <= 2, "in the middle of the height");
    }
  });
});
