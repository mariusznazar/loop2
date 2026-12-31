// Every screen of the game measured in a real browser, in both layouts, on a state where the
// character knows everything the data hold: whether the page scrolls sideways and, in the phone
// layout, whether a frame scrolls sideways, a text goes over its frame or a control takes the touch
// on less than D-396 asks. The measure is the one of the skill loop2-play, phone-measure.js.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import vm from "node:vm";
import { ACTIONS } from "../../dist/browser/sim/data/actions.js";
import { advanceMinutes } from "../../dist/browser/sim/game.js";
import { HINTS } from "../../dist/browser/sim/data/hints.js";
import { SCREEN_KINDS } from "../../dist/browser/view/screen-address.js";
import { knownGame } from "./known-game.mjs";
import {
  LAYOUTS,
  openGame,
  OPEN_SCREEN,
  settled,
  withLocalGame,
} from "./local-game.mjs";
import { chosen, openTabs, SCREENS } from "./screens.mjs";
import {
  ALWAYS,
  COVERED,
  EXPLORE,
  gatherBelow,
  rule,
  sent,
  WANDER,
} from "../sim/fault-marks-fixture.mjs";

const MEASURE = new URL(
  "../../.claude/skills/loop2-play/phone-measure.js",
  import.meta.url,
);
/** The file holds one function and no module, as `playwright-cli run-code` takes it. */
const measure = vm.runInThisContext(`(${readFileSync(MEASURE, "utf8")})`, {
  filename: "phone-measure.js",
});

/** The lists of the measure that stand empty in the phone layout, save what `ALLOWED` names. */
const PHONE_LISTS = [
  "framesThatScrollToTheSide",
  "textOverItsFrame",
  "touchAreasSmallerThan48",
];

/** What the measure may find, each with the decision that lets it; `at` is the start of the line. */
const ALLOWED = [
  { decision: "D-276", in: "framesThatScrollToTheSide", at: "div.tabs " },
  {
    decision: "D-331",
    in: "framesThatScrollToTheSide",
    at: "div.region-scroll ",
    screen: "maps",
  },
];

/** The faults of what the page shows now, each as one line that names where it stands. */
async function faults(page, layout, screen, part) {
  await settled(page);
  const result = await measure(page);
  const where = `${screen}${part === "" ? "" : `, ${part}`}, ${layout} layout`;
  const found = [];
  if (result.scrollsToTheSide !== false)
    found.push(
      `${where}: the page scrolls sideways: ${result.scrollsToTheSide}`,
    );
  if (layout === "phone")
    for (const list of PHONE_LISTS)
      for (const line of result[list])
        if (
          !ALLOWED.some(
            (each) =>
              each.in === list &&
              line.startsWith(each.at) &&
              (each.screen ?? screen) === screen,
          )
        )
          found.push(`${where}: ${list}: ${line}`);
  return found;
}

const measured = (found) => assert.equal(found.join("\n"), "");

const state = knownGame();
// A made state with a standing fault: the covered rule of `COVERED`, 15 real seconds into the run (D-305).
// The hints are shown, as in `knownGame`, so no tutorial layer covers the screen.
const faulty = {
  ...advanceMinutes(sent(COVERED), 40).state,
  hints: { shown: Object.keys(HINTS), restored: false },
};
/** Three groups: rule 1 alone, three gathering rules, then the covered rule 2. */
function farProgram() {
  const group = (id, name, rules) => ({ id, name, condition: ALWAYS, rules });
  return {
    groups: [
      group(1, "A", [rule(1, WANDER)]),
      group(2, "B", [
        gatherBelow(10, 3),
        gatherBelow(11, 4),
        gatherBelow(12, 5),
      ]),
      group(3, "C", [rule(2, EXPLORE)]),
    ],
    tripPlan: { take: [], bring: [] },
    nextGroupId: 4,
    nextRuleId: 13,
  };
}

// The covered rule 2 three rules under the rule 1 that covers it: the pair the tab bar can hide.
const far = {
  ...advanceMinutes(sent(farProgram()), 60).state,
  hints: { shown: Object.keys(HINTS), restored: false },
};
// The same state with every program named by a long name, its first word without a space (D-396).
const LONG_NAME =
  "Programzbardzodługąnazwąktórejnierozbijesięnicspacjąanitrochę dalej";
const longNamed = {
  ...state,
  programs: state.programs.map((saved, index) => ({
    ...saved,
    name: `${LONG_NAME} ${index + 1}`,
  })),
};
let owner;
let withFault;
let withFar;
let withLong;
const game = withLocalGame(async () => {
  owner = await game.newPlayer();
  game.operate("account-role", "owner", owner.email);
  await owner.putState(state);
  withFault = await game.newPlayer();
  await withFault.putState(faulty);
  withFar = await game.newPlayer();
  await withFar.putState(far);
  withLong = await game.newPlayer();
  await withLong.putState(longNamed);
});

/** Opens the pick of the action of the first rule whose action takes a target, so both steps stand. */
async function openActionPick(page) {
  const [rule] = state.programs[0].program.groups
    .flatMap(({ rules }) => rules)
    .filter(({ action }) => ACTIONS[action.kind].question !== undefined);
  const row = page.locator(`${OPEN_SCREEN} [data-rule="${rule.id}"]`);
  await row.locator(".rule-condition").click();
  await page
    .locator(`${OPEN_SCREEN} button[aria-label^="Czynność"]`)
    .filter({ visible: true })
    .click();
  await page
    .locator(`${OPEN_SCREEN} .rule-panel-action-open`)
    .filter({ visible: true })
    .waitFor();
}

// Catches a new kind of screen that no measure looks at.
test("every kind of screen the game knows has a screen measured here", () => {
  // decision: D-75 "Permanent tests in a real browser hold a chosen set of what the player meets: every screen opened and measured, a screen scrolled under its tabs, a rule dragged to another group, the focus after a change of the address, and a save whose answer was lost (D-209, D-211)."
  assert.deepEqual(Object.keys(SCREENS).sort(), [...SCREEN_KINDS].sort());
});

for (const layout of Object.keys(LAYOUTS)) {
  for (const [kind, screen] of Object.entries(SCREENS)) {
    // Catches a name longer than its place, a row wider than the window and a button drawn small.
    test(`${kind} fits the ${layout} layout under each of its tabs`, async () => {
      // decision: D-396 "In the phone layout every screen fits the width of the window with no scroll to the side and no text over the border of its frame, and everything the game offers is done by touch."
      // decision: D-396 "Nothing in the phone layout scrolls to the side, in a frame either, save a bar of tabs wider than its frame (D-276) and the strip of a region on Mapy (D-331), each scrolling inside its own frame while the page keeps the width of the window."
      // decision: D-75 "Permanent tests in a real browser hold a chosen set of what the player meets: every screen opened and measured, a screen scrolled under its tabs, a rule dragged to another group, the focus after a change of the address, and a save whose answer was lost (D-209, D-211)."
      // decision: D-88 "Real browser events, focus and SVG rendering are checked manually after a change, save what the permanent tests in a real browser hold: the scrolling of a screen under its tabs, the dragging of a rule, the focus after a change of the address and the measure of the layout."
      await game.onPage({ layout, player: owner }, async ({ page }) => {
        await openGame(page, game.origin(), screen);
        const tabs = openTabs(page);
        const count = await tabs.count();
        const found = [];
        if (count === 0) found.push(...(await faults(page, layout, kind, "")));
        // The first tab with a fault ends the walk: a page wider than the phone takes no further click.
        for (let index = 0; index < count && found.length === 0; index += 1) {
          const tab = tabs.nth(index);
          if ((await tab.getAttribute("aria-pressed")) !== "true")
            await tab.click();
          await chosen(page, tab);
          const name = `the tab „${await tab.innerText()}”`.replace(
            /\s+/g,
            " ",
          );
          found.push(...(await faults(page, layout, kind, name)));
        }
        measured(found);
      });
    });
  }

  // Catches the names of the actions going over the frames of their cells.
  test(`the open pick of an action fits the ${layout} layout`, async () => {
    // decision: D-396 "In the phone layout every screen fits the width of the window with no scroll to the side and no text over the border of its frame, and everything the game offers is done by touch."
    await game.onPage({ layout, player: owner }, async ({ page }) => {
      await openGame(page, game.origin(), SCREENS.program);
      await openActionPick(page);
      measured(await faults(page, layout, "program", "the pick of an action"));
    });
  });

  // Catches a long text of „Teraz” cut at the top of its row or lying over its border on a phone,
  // which only a browser lays out. The text is put in the page, so that no name of the data decides
  // what is measured.
  if (layout === "phone")
    test("a text of Teraz longer than two lines stays inside its row on a phone", async () => {
      // decision: D-396 "In the phone layout every screen fits the width of the window with no scroll to the side and no text over the border of its frame, and everything the game offers is done by touch."
      await game.onPage({ layout, player: owner }, async ({ page }) => {
        await openGame(page, game.origin(), SCREENS.run);
        const row = page.locator(`${OPEN_SCREEN} .now-row`);
        const height = (await row.boundingBox()).height;
        await row.locator(".now-text").evaluate((text) => {
          text.textContent = "a long name of an action ".repeat(6);
        });
        await settled(page);
        const frame = await row.boundingBox();
        const text = await row.locator(".now-text").boundingBox();
        assert.equal(frame.height, height, "the height of the row");
        assert.ok(
          text.y >= frame.y && text.y + text.height <= frame.y + frame.height,
          `the text from ${text.y}, ${text.height} high, in the row from ${frame.y}, ${frame.height} high`,
        );
      });
    });

  // Catches a form of the card that no signed-in screen shows.
  test(`every form of the login card fits the ${layout} layout`, async () => {
    // decision: D-396 "In the phone layout every screen fits the width of the window with no scroll to the side and no text over the border of its frame, and everything the game offers is done by touch."
    await game.onPage({ layout }, async ({ page }) => {
      const found = [];
      const look = async (heading) =>
        found.push(...(await faults(page, layout, "login card", heading)));
      await page.goto(game.origin());
      for (const name of ["Załóż konto", "Zaloguj się"]) {
        const tab = openTabs(page).filter({ hasText: name });
        await tab.click();
        await chosen(page, tab);
        await look(`„${name}”`);
      }
      const forgotten = "Nie pamiętam hasła";
      await page.getByRole("button", { name: forgotten }).click();
      await page.getByRole("heading", { name: forgotten }).waitFor();
      await look(`„${forgotten}”`);
      // The form a link of an e-mail opens; it reads its token only when it is sent.
      await page.goto("about:blank");
      await page.goto(`${game.origin()}/#reset-password=token`);
      await page.getByLabel("Nowe hasło").waitFor();
      await look("„Ustaw nowe hasło”");
      measured(found);
    });
  });
}

for (const layout of Object.keys(LAYOUTS)) {
  // Catches a mark or an explanation that widens its row, or a touch field under 48 px in the phone layout.
  test(`the run with a mark standing and its explanation unfolded fits the ${layout} layout`, async () => {
    // decision: D-396 "Every control of the phone layout — a button, a cell of a pick, an arrow, an item of a menu — has a touch target at least 48 px high and 48 px wide, a value taken from Android's accessibility guidance, and a control drawn smaller holds it by the area that takes its touch."
    // decision: D-396 "In the phone layout every screen fits the width of the window with no scroll to the side and no text over the border of its frame, and everything the game offers is done by touch."
    // decision: D-305 "A problem is in sight from the start of the map run for conditions that cannot hold together, or from the change that made them so, for a covered rule once it would start but for the rule above, and for a threshold once no rule gathers a missing item any more and the rule would start but for the missing pieces alone."
    await game.onPage({ layout, player: withFault }, async ({ page }) => {
      await openGame(page, game.origin(), SCREENS.run);
      const mark = page
        .locator(`${OPEN_SCREEN} .rule-fault-mark button`)
        .first();
      // Catches the mark drawn as ordinary text: it speaks of something that will not be done, in `warning` (D-305).
      const [drawn, warning] = await mark.evaluate((button) => {
        const page = button.ownerDocument;
        const probe = page.createElement("span");
        probe.style.color = "var(--warning)";
        page.body.append(probe);
        const read = [
          page.defaultView.getComputedStyle(button).color,
          page.defaultView.getComputedStyle(probe).color,
        ];
        probe.remove();
        return read;
      });
      assert.equal(drawn, warning);
      await mark.click();
      await page
        .locator(`${OPEN_SCREEN} .rule-fault-explain`)
        .first()
        .waitFor();
      measured(await faults(page, layout, "run", "the explanation of a mark"));
      // Catches the mark of a folded header losing the „·” before the count, or lying over the header (D-305, D-396).
      await page
        .locator(
          `${OPEN_SCREEN} .rule-list-header button[aria-label="Zwiń grupę"]`,
        )
        .first()
        .click();
      const count = page.locator(`${OPEN_SCREEN} .rule-list-count`).first();
      assert.equal(
        await count.evaluate(
          (each) =>
            each.ownerDocument.defaultView.getComputedStyle(each, "::before")
              .content,
        ),
        '"·"',
      );
      measured(await faults(page, layout, "run", "a folded group with a mark"));
    });
  });
}

for (const layout of Object.keys(LAYOUTS)) {
  // Catches a cause that a pair set apart puts under the bar of tabs, which stays on top of the window.
  test(`the cause of a pair set apart stays in sight under the bar of tabs in the ${layout} layout`, async () => {
    await game.onPage({ layout, player: withFar }, async ({ page }) => {
      await openGame(page, game.origin(), SCREENS.run);
      await page
        .locator(
          `${OPEN_SCREEN} .rule-list-header button[aria-label="Zwiń grupę"]`,
        )
        .first()
        .click();
      await page
        .locator(`${OPEN_SCREEN} [data-rule="2"] .rule-fault-mark button`)
        .click();
      await page.getByRole("button", { name: "Pokaż obie reguły" }).click();
      await settled(page);
      const hit = await page
        .locator(`${OPEN_SCREEN} [data-rule="1"]`)
        .evaluate((row) => {
          const box = row.getBoundingClientRect();
          return row.contains(
            row.ownerDocument.elementFromPoint(
              box.left + 60,
              (box.top + box.bottom) / 2,
            ),
          );
        });
      assert.ok(
        hit,
        "the middle of the cause's row is hidden by another element, the bar of tabs in the phone layout",
      );
    });
  });
}

// Catches a long program name that widens the screen of a map run or the screen Programy on a phone,
// and takes the clock or the „⋯” off the window (D-396).
test("a long program name fits the screens of a map run and of Programy in the phone layout", async () => {
  // decision: D-396 "In the phone layout every screen fits the width of the window with no scroll to the side and no text over the border of its frame, and everything the game offers is done by touch."
  await game.onPage({ layout: "phone", player: withLong }, async ({ page }) => {
    const found = [];
    await openGame(page, game.origin(), SCREENS.run);
    const width = await page.evaluate(() => globalThis.innerWidth);
    for (const selector of [".run-header-clock", ".run-header .more-menu"]) {
      const box = await page
        .locator(`${OPEN_SCREEN} ${selector}`)
        .boundingBox();
      if (box === null || box.x < 0 || box.x + box.width > width)
        found.push(
          `the run screen: ${selector} is off the window of ${width} px: ${JSON.stringify(box)}`,
        );
    }
    found.push(...(await faults(page, "phone", "run", "a long program name")));
    await openGame(page, game.origin(), SCREENS.programs);
    found.push(
      ...(await faults(page, "phone", "programs", "a long program name")),
    );
    measured(found);
  });
});

// Catches a header of a group that takes one line more at one count of its rules than at another on a phone, so the rows
// under it jump: the count of the rules and the count of the actions stand under the name, which holds one line.
test("the header of a group keeps its height on a phone whatever its count of rules and of actions says", async () => {
  await game.onPage({ layout: "phone", player: owner }, async ({ page }) => {
    await openGame(page, game.origin(), SCREENS.run);
    await settled(page);
    const header = page.locator(`${OPEN_SCREEN} .rule-list-header`).first();
    const counts = [
      ["1 reguła", "Wykonano 0×"],
      ["4 reguły", "Wykonano 0×"],
      ["5 reguł", "Wykonano 0×"],
      ["21 reguł", "Wykonano 1234×"],
      ["22 reguły", "Wykonano 1234×"],
    ];
    const heights = [];
    for (const [rules, actions] of counts) {
      await header.evaluate(
        (each, [size, count]) => {
          each.querySelector(".rule-list-size").textContent = size;
          each.querySelector(".rule-list-count").textContent = count;
        },
        [rules, actions],
      );
      heights.push((await header.boundingBox()).height);
    }
    assert.deepEqual(
      heights,
      heights.map(() => heights[0]),
      `the height of the header at each count, from the first: ${heights.join(", ")} px`,
    );
  });
});
