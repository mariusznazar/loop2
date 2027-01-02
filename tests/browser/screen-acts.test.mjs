// What a player does on the screens with the real events of a browser: scrolling under the bar of
// tabs, dragging a rule, copying a group and changing the address.
import assert from "node:assert/strict";
import { test } from "node:test";
import { screenAddress } from "../../dist/browser/view/screen-address.js";
import { knownGame } from "./known-game.mjs";
import {
  addressOf,
  goTo,
  LAYOUTS,
  openGame,
  OPEN_SCREEN,
  settled,
  withLocalGame,
} from "./local-game.mjs";
import { chosen, openTabs, SCREENS } from "./screens.mjs";

let player;
const game = withLocalGame(async () => {
  player = await game.newPlayer();
  game.operate("account-role", "owner", player.email);
  await player.putState(knownGame());
});

// The wheel turns the page by at most this many px at a time, as a player's wheel does; the page
// stands still after one turn where it is locked, and the test then fails.
const WHEEL_PX = 100;
const WHEEL_TURNS = 200;
// The tabs test stops the page at each of these many px on its way down.
const STEP_PX = 40;

/** Waits until the page has stopped scrolling, and gives where it stands: a scroll takes some frames. */
const settledScroll = (page) =>
  page.evaluate(async () => {
    const { requestAnimationFrame } = globalThis;
    let last = globalThis.scrollY;
    let still = 0;
    for (let frame = 0; frame < 600 && still < 3; frame += 1) {
      await new Promise((resolve) => requestAnimationFrame(resolve));
      still = globalThis.scrollY === last ? still + 1 : 0;
      last = globalThis.scrollY;
    }
    return last;
  });

/**
 * Turns the wheel of the mouse over the page, as a player does, until the page stands at `height` or
 * stops moving; gives where it stands. A page locked against scrolling stands where it was.
 */
async function wheelTo(page, height) {
  const middle = await page.evaluate(() => ({
    x: globalThis.innerWidth / 2,
    y: globalThis.innerHeight / 2,
  }));
  await page.mouse.move(middle.x, middle.y);
  let at = await settledScroll(page);
  for (
    let turn = 0;
    turn < WHEEL_TURNS && Math.abs(height - at) >= 1;
    turn += 1
  ) {
    const by = Math.max(-WHEEL_PX, Math.min(WHEEL_PX, height - at));
    await page.mouse.wheel(0, by);
    const next = await settledScroll(page);
    if (next === at) break;
    at = next;
  }
  return at;
}

/**
 * What the player sees on the page as it stands: where it scrolls, the bar of tabs and the tabs in
 * sight, each with the point a finger meets, and what lies over a tab where that is no part of it.
 */
const viewNow = (page) =>
  page.evaluate(() => {
    const { document, innerHeight, innerWidth, scrollY } = globalThis;
    const bar = [...document.querySelectorAll(".tab-bar")].find((each) =>
      each.checkVisibility(),
    );
    const tabs = [
      ...document.querySelectorAll(".tab-bar .tabs > button"),
    ].filter((each) => each.checkVisibility());
    const inSight = (tab, index) => {
      const r = tab.getBoundingClientRect();
      const row = tab.closest(".tabs").getBoundingClientRect();
      const left = Math.max(r.left, row.left, 0);
      const right = Math.min(r.right, row.right, innerWidth);
      const x = (left + right) / 2;
      const y = r.top + r.height / 2;
      if (left >= right || y <= 0 || y >= innerHeight) return [];
      const over = [0.1, 0.5, 0.9]
        .map((part) => r.top + r.height * part)
        .filter((height) => height > 0 && height < innerHeight)
        .map((height) => document.elementFromPoint(x, height))
        .find((top) => !tab.contains(top));
      return [{ index, name: tab.textContent, x, y, over: over?.className }];
    };
    const box = bar.getBoundingClientRect();
    return {
      scrollY,
      innerHeight,
      bar: { top: box.top, height: box.height },
      inSight: tabs.flatMap(inSight),
    };
  });

/**
 * Turns the page to each height of `tops` in turn and checks what the player sees there: that the
 * page scrolls, that the bar of tabs stays at the top, that a tab is in sight while the bar is in the
 * window, and that no content lies over a tab. Gives what the player sees at the last height.
 */
async function assertScrolling(page, where, tops) {
  await page.evaluate(() =>
    globalThis.scrollTo({ top: 0, behavior: "instant" }),
  );
  await settled(page);
  const start = (await viewNow(page)).bar.top;
  const covered = new Map();
  let view;
  for (const top of tops) {
    const at = `${where}, scrolled by ${top} px`;
    await wheelTo(page, top);
    view = await viewNow(page);
    assert.ok(
      Math.abs(view.scrollY - top) < 1,
      `${at}: the page does not scroll there under the wheel, it stands at ${view.scrollY} px`,
    );
    const place = Math.max(start - view.scrollY, 0);
    assert.equal(
      Math.round(view.bar.top),
      Math.round(place),
      `${at}: the top of the bar of tabs, in px`,
    );
    if (place + view.bar.height <= view.innerHeight)
      assert.ok(view.inSight.length > 0, `${at}: no tab in sight`);
    for (const { name, over } of view.inSight)
      if (over !== undefined && !covered.has(name))
        covered.set(name, `${at}: „${over}” lies over the tab „${name}”`);
  }
  assert.equal([...covered.values()].join("\n"), "");
  return view;
}

/** How far the page scrolls down: 0 where the window holds the whole of it. */
const pageEnd = (page) =>
  page.evaluate(
    () =>
      globalThis.document.documentElement.scrollHeight - globalThis.innerHeight,
  );

/** Chooses each tab of the open screen, scrolls under it and taps every tab in sight. */
async function scrollUnderTabs(page, kind) {
  const tabs = openTabs(page);
  const choose = async (index) => {
    await tabs.nth(index).click();
    await chosen(page, tabs.nth(index));
    await settled(page);
  };
  let long = 0;
  for (let index = 0; index < (await tabs.count()); index += 1) {
    await choose(index);
    const scrollable = await pageEnd(page);
    if (scrollable <= 0) continue;
    long += 1;
    // The wheel takes the page down as far as it goes: a locked page stands at its top, and the
    // heights the tabs are checked at stop where the page does.
    const end = await wheelTo(page, scrollable);
    const tops =
      end < 1
        ? [scrollable]
        : Array.from({ length: Math.ceil(end / STEP_PX) }, (_, step) =>
            Math.min((step + 1) * STEP_PX, end),
          );
    const view = await assertScrolling(
      page,
      `${kind}, the tab ${index + 1}, phone layout`,
      tops,
    );
    for (const { index: other, name } of view.inSight) {
      if (other === index) continue;
      await wheelTo(page, end);
      const at = (await viewNow(page)).inSight.find(
        (each) => each.index === other,
      );
      assert.ok(at, `${kind}: the tab „${name}” stays in sight`);
      await page.touchscreen.tap(at.x, at.y);
      await chosen(page, tabs.nth(other));
      await choose(index);
    }
  }
  return long;
}

/**
 * Enters `screen` by a change of the address from a screen of another entry of the registry, since
 * a move between two screens of one entry enters none; the page stands at its top before.
 */
async function enter(page, screen) {
  const { headquarters, knowledge } = SCREENS;
  const from = screen === headquarters ? knowledge : headquarters;
  if ((await addressOf(page)) !== screenAddress(from)) await goTo(page, from);
  await wheelTo(page, 0);
  await goTo(page, screen);
}

// Catches a bar of tabs that scrolls away with the content, a content of a screen lying over its bar
// of tabs, where a tap meets the content, and a page that does not scroll under the wheel at all.
test("every screen longer than the window keeps its bar of tabs on top and each tab open to a tap as the page scrolls", async () => {
  // decision: D-276 "The bar of tabs stays at the top of the window while the content under it scrolls."
  // decision: D-75 "Permanent tests in a real browser hold a chosen set of what the player meets: every screen opened and measured, a screen scrolled under its tabs, a rule dragged to another group, the focus after a change of the address, and a save whose answer was lost (D-209, D-211)."
  // decision: D-88 "Real browser events, focus and SVG rendering are checked manually after a change, save what the permanent tests in a real browser hold: the scrolling of a screen under its tabs, the dragging of a rule, the focus after a change of the address and the measure of the layout."
  await game.onPage({ layout: "phone", player }, async ({ page }) => {
    await openGame(page, game.origin(), SCREENS.knowledge);
    let long = 0;
    for (const [kind, screen] of Object.entries(SCREENS)) {
      await enter(page, screen);
      if ((await openTabs(page).count()) > 0)
        long += await scrollUnderTabs(page, kind);
    }
    assert.ok(long > 0, "a screen with tabs is longer than the window");
  });
});

/** Where the focus stands after a change of the address, and what the player sees of it. */
const focusNow = (page) =>
  page.evaluate((openScreen) => {
    const { document, getComputedStyle, scrollY } = globalThis;
    const screen = [...document.querySelectorAll(openScreen)].find((each) =>
      each.checkVisibility(),
    );
    const { activeElement } = document;
    const rings = [];
    for (let each = activeElement; each !== null; each = each.parentElement)
      if (getComputedStyle(each).outlineStyle !== "none")
        rings.push(each.className);
    return {
      // The screen itself holds the focus, not one of its controls.
      onOpenScreen:
        screen.contains(activeElement) && activeElement.tabIndex === -1,
      rings,
      scrolledBy: scrollY,
    };
  }, OPEN_SCREEN);

for (const layout of Object.keys(LAYOUTS))
  // Catches the focus left on the page, a ring round a whole screen and the page scrolled to it.
  test(`an address opened in the ${layout} layout gives its screen the focus, with no ring and no scroll`, async () => {
    // decision: D-75 "Permanent tests in a real browser hold a chosen set of what the player meets: every screen opened and measured, a screen scrolled under its tabs, a rule dragged to another group, the focus after a change of the address, and a save whose answer was lost (D-209, D-211)."
    // decision: D-88 "Real browser events, focus and SVG rendering are checked manually after a change, save what the permanent tests in a real browser hold: the scrolling of a screen under its tabs, the dragging of a rule, the focus after a change of the address and the measure of the layout."
    await game.onPage({ layout, player }, async ({ page }) => {
      await openGame(page, game.origin(), SCREENS.knowledge);
      for (const [kind, screen] of Object.entries(SCREENS)) {
        await enter(page, screen);
        assert.deepEqual(
          await focusNow(page),
          { onOpenScreen: true, rings: [], scrolledBy: 0 },
          `${kind} in the ${layout} layout`,
        );
      }
    });
  });

/** The rules the list shows, group by group, with the height each stands at in the window. */
const rulesNow = (page) =>
  page.locator(`${OPEN_SCREEN} .rule-list`).evaluate((list) =>
    [...list.querySelectorAll("[data-group]")].map((group) => ({
      id: Number(group.dataset.group),
      bottom: group.getBoundingClientRect().bottom,
      rules: [...group.querySelectorAll("[data-rule]")].map((rule) => {
        const { left, top, width, height } = rule.getBoundingClientRect();
        return {
          id: Number(rule.dataset.rule),
          x: left + width / 2,
          y: top + height / 2,
          height,
        };
      }),
    })),
  );
const orderOf = (groups) =>
  groups.map(({ id, rules }) => ({ id, rules: rules.map((rule) => rule.id) }));

/** The places of the line „tu wyląduje” in the frames of half a second, as the pointer stands. */
const linesOverTime = (page) =>
  page.evaluate(async () => {
    const { document, requestAnimationFrame } = globalThis;
    const frames = [];
    for (let frame = 0; frame < 30; frame += 1) {
      await new Promise((resolve) => requestAnimationFrame(resolve));
      frames.push(
        [...document.querySelectorAll(".drop-line")]
          .filter((line) => line.checkVisibility())
          .map((line) => line.getBoundingClientRect().top),
      );
    }
    return frames;
  });

/** The order of the rules once `moved` lands where the line stands, at the height `line`. */
function landedAt(groups, moved, line) {
  const target = groups.find(({ bottom }) => bottom > line);
  return groups.map((group) => {
    const rest = group.rules.filter(({ id }) => id !== moved);
    const ids = rest.map(({ id }) => id);
    if (group === target)
      ids.splice(rest.filter(({ y }) => y < line).length, 0, moved);
    return { id: group.id, rules: ids };
  });
}

/** The mouse of a computer: pressed on the rule, it drags once it has moved. */
const mouse = {
  press: async (page, { x, y }) => {
    await page.mouse.move(x, y);
    await page.mouse.down();
    await page.mouse.move(x, y + 10);
  },
  move: (page, { x, y }) => page.mouse.move(x, y, { steps: 12 }),
  release: (page) => page.mouse.up(),
};

/** A finger, sent as the browser gets it from the screen: held on the rule until it lifts. */
function finger(session) {
  const send = (type, touchPoints) =>
    session.send("Input.dispatchTouchEvent", { type, touchPoints });
  let last;
  return {
    press: async (_, point) => {
      last = point;
      await send("touchStart", [point]);
    },
    async move(_, { x, y }) {
      const from = last;
      for (let step = 1; step <= 12; step += 1)
        await send("touchMove", [
          { x, y: from.y + ((y - from.y) * step) / 12 },
        ]);
      last = { x, y };
    },
    release: () => send("touchEnd", []),
  };
}

for (const layout of Object.keys(LAYOUTS))
  // Catches a drag no real pointer starts, a second line, a line that jumps under a pointer that
  // stands, and a rule that lands elsewhere than the line said.
  test(`a rule dragged in the ${layout} layout lands in another group, where its one line stood`, async () => {
    // decision: D-75 "Permanent tests in a real browser hold a chosen set of what the player meets: every screen opened and measured, a screen scrolled under its tabs, a rule dragged to another group, the focus after a change of the address, and a save whose answer was lost (D-209, D-211)."
    // decision: D-88 "Real browser events, focus and SVG rendering are checked manually after a change, save what the permanent tests in a real browser hold: the scrolling of a screen under its tabs, the dragging of a rule, the focus after a change of the address and the measure of the layout."
    // decision: D-297 "A rule dragged across the edge of its group lands where the line „tu wyląduje” stands"
    await game.onPage({ layout, player }, async ({ page, context }) => {
      await openGame(page, game.origin(), SCREENS.program);
      const first = (await rulesNow(page)).findIndex(
        ({ rules }, index, all) =>
          rules.length > 1 && all[index + 1]?.rules.length > 1,
      );
      const near = (await rulesNow(page))[first + 1].rules[0];
      await wheelTo(page, near.y - LAYOUTS[layout].viewport.height / 2);
      await settled(page);

      const start = await rulesNow(page);
      const moved = start[first].rules.at(-1);
      const over = start[first + 1].rules[0];
      const hand =
        layout === "phone" ? finger(await context.newCDPSession(page)) : mouse;
      await hand.press(page, { x: moved.x, y: moved.y });
      await page.locator(".rule-drag-lift").waitFor();
      // The lower half of the row, so the line stands under it and not at the edge of the group.
      await hand.move(page, { x: over.x, y: over.y + over.height / 4 });
      await page.locator(".drop-line").first().waitFor();
      await settled(page);

      const frames = await linesOverTime(page);
      const [[line]] = frames;
      assert.deepEqual(
        frames,
        frames.map(() => [line]),
        "one line, in one place, in every frame",
      );
      const expected = landedAt(await rulesNow(page), moved.id, line);
      assert.notDeepEqual(expected, orderOf(start), "the line moves the rule");
      await hand.release(page);
      await page.locator(".drop-line").waitFor({ state: "detached" });
      assert.deepEqual(orderOf(await rulesNow(page)), expected);
    });
  });

// Catches the header of a copied group left under the bar of tabs, which is held at the top of the window, so
// that the player sees rules and not whose they are.
test("a group copied in a map run stands with its header under the bar of tabs in the phone layout", async () => {
  // decision: D-75 "A new scenario comes with the fix of a defect that only a browser shows."
  // decision: D-987 "„Kopiuj regułę”, at the bottom of the editing of a rule, puts a duplicate of the rule right under it in its rule group and opens the editing of the duplicate, and „Kopiuj z regułami”, at the bottom of the editing of a rule group, puts a duplicate of the group with its rules, in their order, right under it and brings back the list with the duplicate unfolded and in sight"
  await game.onPage({ layout: "phone", player }, async ({ page }) => {
    await openGame(page, game.origin(), SCREENS.run);
    const headers = page.locator(`${OPEN_SCREEN} .rule-list-header`);
    const count = await headers.count();
    // The group with the most rules, taller than the window, so the page scrolls to its copy.
    const sizes = (await rulesNow(page)).map(({ rules }) => rules.length);
    const longest = sizes.indexOf(Math.max(...sizes));
    // The header takes the focus and Enter opens its editing, as a tap does, wherever the page stands.
    await headers.nth(longest).press("Enter");
    await page
      .locator(OPEN_SCREEN)
      .getByRole("button", { name: "Kopiuj z regułami" })
      .tap();
    await headers.nth(count).waitFor();
    await settled(page);
    const { header, bar, height } = await headers
      .nth(longest + 1)
      .evaluate((copy) => ({
        header: copy.getBoundingClientRect(),
        bar: [...globalThis.document.querySelectorAll(".tab-bar")]
          .find((each) => each.checkVisibility())
          .getBoundingClientRect(),
        height: globalThis.innerHeight,
      }));
    assert.ok(
      header.top >= bar.bottom && header.bottom <= height,
      `the header from ${header.top} to ${header.bottom} px stands between the bar of tabs, which ends at ${bar.bottom} px, and the edge of the window at ${height} px`,
    );
  });
});
