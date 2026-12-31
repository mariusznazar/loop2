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
  UNMARKED,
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
 * lies where it must not: a plaque over the number, the words, the collapser or the edge of the row, a
 * count, a time or a caption that is cut, and, with `beside`, a reason of a plain rule that does not stand
 * after its action on the line of it.
 */
const readRows = (page, beside) =>
  page.locator(`${OPEN_SCREEN} .rule-list-row`).evaluateAll(
    (rows, inLine) =>
      rows.map((each) => {
        const box = (part) => part.getBoundingClientRect();
        const meets = (one, other) =>
          one.left < other.right &&
          other.left < one.right &&
          one.top < other.bottom &&
          other.top < one.bottom;
        const all = (selector) => [...each.querySelectorAll(selector)];
        const texts = all(
          ".rule-number, .rule-condition, .rule-line, .rule-reason, .rule-use-line, .button",
        );
        const wrong = [];
        for (const plaque of all(".rule-plaque").map(box)) {
          for (const part of texts)
            if (meets(plaque, box(part))) wrong.push(`over ${part.className}`);
          const { left, top, bottom } = box(each);
          if (plaque.left < left || plaque.top < top || plaque.bottom > bottom)
            wrong.push("over the edge");
        }
        for (const part of all(".rule-count, .rule-time, .rule-turn"))
          if (part.scrollWidth > part.clientWidth + 1 && part.clientWidth > 0)
            wrong.push(`${part.className} cut`);
        const [reason] = all(".rule-act > .rule-reason").map(box);
        const [action] = all(".rule-line").map(box);
        if (inLine && reason !== undefined)
          if (
            reason.left < action.right ||
            reason.top >= action.bottom ||
            reason.bottom <= action.top
          )
            wrong.push("the reason off the line of the action");
        return {
          number: each.querySelector(".rule-number").textContent,
          height: Math.round(box(each).height * 10) / 10,
          plaques: all(".rule-plaque").map((part) => part.textContent),
          reason: each.querySelector(".rule-reason")?.textContent ?? null,
          lost: all(".rule-reason")
            .filter(
              (part) =>
                part.scrollWidth > part.clientWidth && part.clientWidth < 48,
            )
            .map((part) => `${each.textContent}: ${part.clientWidth} px`),
          wrong,
        };
      }),
    beside,
  );

for (const layout of Object.keys(LAYOUTS)) {
  // Catches a reason, a plaque or a caption that gives its row a line or a wider column of its own.
  test(`every row of a map run is as high before, in and after a fight in the ${layout} layout`, async () => {
    // decision: D-1370 "In the program of the screen of a map run the row of a rule is as high while the rule names a reason it cannot start (D-308), while it carries the plaque „teraz” or „potem” (D-334, D-335) and while a fight goes on as it is without them, in both layouts, whether the row is that of a plain rule, of a folded function or of a rule of an unfolded one."
    // decision: D-1371 "In the computer layout the reason stands after the action, on its line, and a long action breaks early enough to leave room for the first letters of a reason, in a map run also where the rule names none."
    // decision: D-1371 "In both a reason that does not fit is cut with „…” and never goes to a new line, and the count, the time and the caption are never cut."
    // decision: D-1372 "In the computer layout every row of the program of a map run is therefore at least 62 px high."
    const read = {};
    for (const name of Object.keys(MOMENTS))
      await game.onPage({ layout, player: players[name] }, async ({ page }) => {
        await openProgram(page);
        const folded = await readRows(page, layout === "computer");
        await row(page, ACTING_USE).locator(".collapser").click();
        await settled(page);
        read[name] = {
          folded,
          unfolded: await readRows(page, layout === "computer"),
        };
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
    assert.deepEqual(
      rows.flatMap(({ lost }) => lost),
      [],
      "a cut reason keeps the room of its first letters and „…”",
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

  // Catches a long action that breaks into a second line only as a reason comes to stand beside it.
  test(`a row is as high with its reason as with the reason taken away in the ${layout} layout`, async () => {
    // decision: D-1371 "In the computer layout the reason stands after the action, on its line, and a long action breaks early enough to leave room for the first letters of a reason, in a map run also where the rule names none."
    await game.onPage({ layout, player: players.after }, async ({ page }) => {
      await openProgram(page);
      await row(page, ACTING_USE).locator(".collapser").click();
      await settled(page);
      const rows = await page
        .locator(`${OPEN_SCREEN} .rule-list-row`)
        .filter({ has: page.locator(".rule-act > .rule-reason") })
        .evaluateAll((each) =>
          each.map((one) => {
            const height = () => one.getBoundingClientRect().height;
            const beside = height();
            const action = one.querySelector(".rule-action").textContent;
            one.querySelector(".rule-reason").remove();
            return { action, beside, alone: height() };
          }),
        );
      assert.ok(rows.length > 0, "a row with a reason");
      assert.deepEqual(
        rows.filter(({ beside, alone }) => beside !== alone),
        [],
      );
    });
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

// Catches a time, a caption or a count that leaves its place at the end of a line, or „tura” beside the caption.
test("the time or the caption ends the line of the action and the count the line of the reason in the phone layout", async () => {
  // decision: D-1371 "In the phone layout the row of a rule has no column at the right: at the end of the line of the action stands its time or the caption of its turn (D-293), and on the line under it the reason of D-308 and at its end „Wykonano {n}×” (D-93), a line that stands in the program of a map run with no reason too."
  // decision: D-293 "In the phone layout the row of a rule of a fight shows the caption of its turn (D-1263) in the place of „tura”."
  const phone = { layout: "phone", player: players.after };
  await game.onPage(phone, async ({ page }) => {
    await openProgram(page);
    const rows = await page
      .locator(`${OPEN_SCREEN} .rule-list-row:not(.rule-use)`)
      .evaluateAll((each) =>
        each.map((one) => {
          const box = (selector) => {
            const part = one.querySelector(selector);
            if (part === null || !part.checkVisibility()) return null;
            const { left, right, top, bottom } = part.getBoundingClientRect();
            return { left, right, top, bottom };
          };
          return {
            name: one.textContent,
            whole: box(".rule-content"),
            condition: box(".rule-condition"),
            action: box(".rule-line"),
            time: box(".rule-time"),
            turn: box(".rule-turn"),
            reason: box(".rule-reason"),
            count: box(".rule-count"),
          };
        }),
      );
    const misplaced = rows.filter(
      ({ whole, condition, action, time, turn, reason, count }) => {
        const end = turn ?? time;
        const ends = (part) => Math.abs(part.right - whole.right) <= 1;
        return !(
          (time === null || turn === null) &&
          ends(end) &&
          end.left >= action.right &&
          end.top >= condition.bottom &&
          end.bottom <= action.bottom + 1 &&
          ends(count) &&
          count.top >= action.bottom - 1 &&
          (reason === null ||
            (reason.right <= count.left &&
              Math.abs(reason.left - whole.left) <= 1 &&
              reason.top < count.bottom &&
              count.top < reason.bottom))
        );
      },
    );
    assert.deepEqual(misplaced, []);
    for (const part of ["time", "turn", "reason"])
      assert.ok(
        rows.some((each) => each[part] !== null),
        `a row with ${part}`,
      );
  });
});

// Catches the count under the name of the function, where it narrows the line that says what acts.
test("the count of a function stands at the end of the line of its condition in the phone layout", async () => {
  // decision: D-1373 "In the phone layout „Wykonano {n}×” (D-93) of the row stands at the end of the line of its condition."
  const phone = { layout: "phone", player: players.after };
  await game.onPage(phone, async ({ page }) => {
    await openProgram(page);
    const [count, condition, name, whole] = await row(
      page,
      ACTING_USE,
    ).evaluate((each) =>
      [".rule-count", ".rule-condition", ".rule-line", ".rule-content"].map(
        (selector) => {
          const { left, right, top, bottom } = each
            .querySelector(selector)
            .getBoundingClientRect();
          return { left, right, top, bottom };
        },
      ),
    );
    assert.ok(count.left >= condition.right, "after the condition");
    assert.ok(Math.abs(count.right - whole.right) <= 1, "at the end");
    assert.ok(count.top < condition.bottom && count.bottom <= name.top);
  });
});

// Catches the mark that takes a line of its own, or whose touch field is narrower than a finger needs.
test("the mark of a fault stands at the right beside the whole sentence in the phone layout", async () => {
  // decision: D-1371 "In the phone layout the mark of D-305 stands at the right beside the whole sentence, which is narrower for it in a row with the mark alone."
  const phone = { layout: "phone", player: players.marked };
  await game.onPage(phone, async ({ page }) => {
    await openProgram(page);
    const box = (id, part) => row(page, id).locator(part).boundingBox();
    const plain = await box(UNMARKED, ".rule-content");
    const place = await box(MARKED_FIGHT, ".rule-fault-mark .button");
    assert.ok(
      plain.x + plain.width > place.x + place.width / 2,
      "a row with no mark keeps its whole width",
    );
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
