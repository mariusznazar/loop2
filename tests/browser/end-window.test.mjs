// The window of the end of a map run (D-368) after the completion of the map that opens the most maps,
// whose „Otwarte: …” buttons are more than a phone holds beside the report, which only a browser lays
// out.
import assert from "node:assert/strict";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { send } from "../../dist/browser/sim/game.js";
import { CHARACTER_ID, FIRST_MAP, knownTeam } from "./known-game.mjs";
import {
  LAYOUTS,
  openGame,
  OPEN_SCREEN,
  settled,
  withLocalGame,
} from "./local-game.mjs";
import { SCREENS } from "./screens.mjs";

const openedBy = (mapId) =>
  Object.values(MAPS).filter((map) => map.opensAfter === mapId).length;
const [widest] = Object.keys(MAPS).sort((a, b) => openedBy(b) - openedBy(a));

/** The team of `knownTeam`, every map solved, with a map run of `mapId` that has just completed. */
function completed(mapId) {
  const sent = send(knownTeam(), { mapId, characterId: CHARACTER_ID }, 0).state;
  const { run } = sent;
  return {
    ...sent,
    run: {
      ...run,
      completion: { minute: run.minute },
      current: null,
      deposited: [],
    },
  };
}

/** The touch target of D-396: the report keeps two of them, one line of it being no report. */
const TOUCH = 48;

let player;
let single;
const game = withLocalGame(async () => {
  player = await game.newPlayer();
  await player.putState(completed(widest));
  single = await game.newPlayer();
  await single.putState(completed(FIRST_MAP));
});

async function openWindow(page) {
  await openGame(page, game.origin(), SCREENS.run);
  const dialog = page.locator(`${OPEN_SCREEN} [role="dialog"]`);
  await dialog.waitFor();
  await settled(page);
  return dialog;
}

const boxOf = (locator) => locator.boundingBox();

// Catches the buttons of the way on taking the height of the report, and a list of them that hides
// that it goes on, takes „Restart” or „Zakończ” into it, or keeps a map out of the keyboard's reach.
for (const height of [740, 640])
  test(`with many maps opened the report stays readable at 360 × ${height}`, async () => {
    // decision: D-368 "The window scrolls in itself while its buttons — „Restart” with the warnings of D-188, „Zakończ” and, after a completion of a map that opens another, „Otwarte: {mapa} →” (D-132) — stay fixed at its bottom, where in the phone layout three or more „Otwarte: {mapa} →” scroll in a box of their own, with „Restart” and „Zakończ” outside it"
    // decision: D-396 "Every control of the phone layout — a button, a cell of a pick, an arrow, an item of a menu — has a touch target at least 48 px high and 48 px wide, a value taken from Android's accessibility guidance, and a control drawn smaller holds it by the area that takes its touch."
    await game.onPage({ layout: "phone", player }, async ({ page }) => {
      await page.setViewportSize({ width: 360, height });
      const dialog = await openWindow(page);
      const opened = dialog.getByRole("button", { name: /^Otwarte: / });
      // Precondition: more maps opened than the two buttons „Restart” and „Zakończ”.
      assert.ok((await opened.count()) > 2);
      const report = await boxOf(dialog.locator(".end-window-body"));
      assert.ok(
        report.height >= 2 * TOUCH,
        `the report is ${report.height} high`,
      );
      const area = await boxOf(dialog.locator(".end-window-ways"));
      assert.ok(area.height <= 0.3 * height, `the list is ${area.height} high`);
      const bottom = area.y + area.height;
      const cut = [];
      for (const button of await opened.all()) {
        const box = await boxOf(button);
        assert.ok(box.height >= TOUCH, `a button ${box.height} high`);
        if (box.y < bottom && box.y + box.height > bottom) cut.push(box);
      }
      assert.ok(
        cut.length > 0,
        "no button is cut to show that the list goes on",
      );

      const fixed = ["Restart", "Zakończ"].map((name) =>
        dialog.getByRole("button", { name, exact: true }),
      );
      const before = await Promise.all(fixed.map(boxOf));
      for (const box of before)
        assert.ok(box.y + box.height <= area.y, "a button stands in the list");
      await fixed[1].focus();
      for (const button of await opened.all()) {
        await page.keyboard.press("Tab");
        assert.ok(await button.evaluate((each) => each.matches(":focus")));
        const box = await boxOf(button);
        assert.ok(
          box.y >= area.y && box.y + box.height <= bottom,
          `the focused button from ${box.y} stands outside the list`,
        );
      }
      assert.deepEqual(await Promise.all(fixed.map(boxOf)), before);
    });
  });

// Catches a window cut to a room too low for its heading and buttons, the last of them drawn outside its frame.
test("on a screen too low for the window its frame still holds a line of the report and every button", async () => {
  // decision: D-370 "Where that room is too low for the heading, the buttons and a line of the middle part, the window is as tall as these three and the page scrolls to its buttons."
  await game.onPage({ layout: "phone", player }, async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 440 });
    const dialog = await openWindow(page);
    const frame = await boxOf(dialog);
    const buttons = await boxOf(dialog.locator(".end-window-buttons"));
    // Precondition: the window does not fit on the screen.
    assert.ok(buttons.y + buttons.height > 440);
    assert.ok(buttons.y + buttons.height <= frame.y + frame.height);
    const report = await boxOf(dialog.locator(".end-window-body"));
    assert.ok(report.height >= TOUCH, `the report is ${report.height} high`);
  });
});

// Catches a window with one way on drawn as the list of many: its button leaving the row of „Restart”.
// The page is wider than a phone held upright, still in the phone layout: at 360 px the three buttons
// fill the row to under a pixel, so whether they share it turns on how a system sets the font, while
// the list takes a row of its own at any width.
test("with one map opened its button stands beside Restart on a phone", async () => {
  await game.onPage({ layout: "phone", player: single }, async ({ page }) => {
    await page.setViewportSize({ width: 600, height: 740 });
    const dialog = await openWindow(page);
    // Precondition: the first map of the game opens one map.
    assert.equal(openedBy(FIRST_MAP), 1);
    const restart = dialog.getByRole("button", {
      name: "Restart",
      exact: true,
    });
    const way = dialog.getByRole("button", { name: /^Otwarte: / });
    assert.equal((await boxOf(way)).y, (await boxOf(restart)).y);
  });
});

// Catches the list of the phone reaching the computer layout.
test("with many maps opened every button is in sight in the computer layout", async () => {
  await game.onPage({ layout: "computer", player }, async ({ page }) => {
    const dialog = await openWindow(page);
    const frame = await boxOf(dialog);
    const buttons = await dialog
      .getByRole("button", { name: /^Otwarte: / })
      .all();
    assert.equal(buttons.length, openedBy(widest));
    for (const button of buttons) {
      const box = await boxOf(button);
      assert.ok(box.y + box.height <= frame.y + frame.height);
      assert.ok(box.y + box.height <= LAYOUTS.computer.viewport.height);
    }
  });
});
