// The walk of correction 1 in the running game, headless Chromium, one browser. Observations go to walk.log.
import assert from "node:assert/strict";
import { appendFileSync, writeFileSync } from "node:fs";
import { test } from "node:test";
import { freemem } from "node:os";
import { HINTS } from "../../dist/browser/sim/data/hints.js";
import {
  advanceMinutes,
  createCharacter,
  end,
  setPaused,
} from "../../dist/browser/sim/game.js";
import {
  openGame,
  OPEN_SCREEN,
  settled,
  goTo,
  withLocalGame,
} from "../../tests/browser/local-game.mjs";
import {
  ALWAYS,
  EXPLORE,
  WANDER,
  GATHER,
  dying,
  gatherBelow,
  programOf,
  ready,
  rule,
  sent,
  withSticks,
} from "../../tests/sim/fault-marks-fixture.mjs";

const LOG = new URL("./walk.log", import.meta.url);
writeFileSync(LOG, "");
const log = (...words) => appendFileSync(LOG, `${words.join(" ")}\n`);
const shot = (page, name) =>
  page.screenshot({ path: new URL(`./${name}.png`, import.meta.url).pathname.slice(1) });

const deadline = Date.now() + 15 * 60_000;
while (freemem() < 6 * 1024 ** 3) {
  if (Date.now() > deadline) throw new Error("less than 6 GB free for 15 min");
  await new Promise((done) => setTimeout(done, 10_000));
}
log("free GB at start", (freemem() / 1024 ** 3).toFixed(1));

const quiet = {
  shown: Object.keys(HINTS).filter((id) => id !== "sharedCondition"),
  restored: false,
};
const all = { shown: Object.keys(HINTS), restored: false };
const cold = (value) => ({ kind: "temperatureBelow", value });
const RUN = { kind: "run", characterId: 1 };
const PROGRAM = { kind: "program", programId: 1 };

const programmed = (program) => ({ ...ready(program), hints: quiet });
const atStart = programOf(
  rule(1, EXPLORE, cold(36.5)),
  rule(2, GATHER, cold(36.5)),
  rule(3, WANDER, cold(36.5)),
  rule(4, EXPLORE),
);
const atEnd = programOf(
  rule(1, EXPLORE),
  rule(2, EXPLORE, cold(35)),
  rule(3, GATHER, cold(35)),
  rule(4, WANDER, cold(35)),
);
const twoGroups = {
  ...atStart,
  groups: [
    atStart.groups[0],
    {
      id: 2,
      name: "Druga",
      condition: ALWAYS,
      rules: [
        rule(5, EXPLORE, cold(34)),
        rule(6, GATHER, cold(34)),
        rule(7, WANDER, cold(34)),
      ],
    },
  ],
  nextGroupId: 3,
  nextRuleId: 8,
};

let player;
const game = withLocalGame(async () => {
  player = await game.newPlayer();
});

const open = (layout, body) => game.onPage({ layout, player }, body);
const screen = (page, selector) => page.locator(`${OPEN_SCREEN} ${selector}`);
const press = (layout, target) =>
  layout === "phone" ? target.tap() : target.click();

async function closeEditing(page, layout, ruleId) {
  await press(layout, screen(page, `[data-rule="${ruleId}"] .rule-sentence`));
  await press(
    layout,
    page.getByRole("button", { name: "Gotowe", exact: true }),
  );
  await settled(page);
}

/** The step on screen, the rules marked for it and the condition of each marked rule. */
async function readStep(page) {
  await page.waitForTimeout(700);
  return page.evaluate(() => {
    const step = [...document.querySelectorAll(".tutorial-step")].find((each) =>
      each.checkVisibility(),
    );
    const marked = [
      ...document.querySelectorAll('[data-tutorial="sharedRule"]'),
    ]
      .filter((each) => each.checkVisibility())
      .map((each) => {
        const row = each.closest("[data-rule]");
        const box = each.getBoundingClientRect();
        return {
          rule: row.getAttribute("data-rule"),
          condition: row.querySelector(".rule-condition").textContent,
          box: [box.left, box.top, box.width, box.height].map(Math.round),
        };
      });
    const hole = step?.parentElement
      .querySelector(".tutorial-step-hole")
      ?.getBoundingClientRect();
    return {
      text: step?.querySelector(".tutorial-step-text")?.textContent ?? null,
      title: step?.querySelector(".tutorial-step-title")?.textContent ?? null,
      hole: hole
        ? [hole.left, hole.top, hole.width, hole.height].map(Math.round)
        : null,
      marked,
    };
  });
}

async function adviceCase(name, layout, program, ruleId, expected) {
  await player.putState(programmed(program));
  await open(layout, async ({ page }) => {
    await openGame(page, game.origin(), PROGRAM);
    log(name, "on entry:", JSON.stringify(await readStep(page)));
    await closeEditing(page, layout, ruleId);
    const step = await readStep(page);
    log(name, "after closing:", JSON.stringify(step));
    await shot(page, name);
    assert.ok(step.text?.startsWith(expected.start), step.text);
    assert.equal(step.marked[0]?.rule, expected.rule);
    assert.ok(step.text.includes(`„${step.marked[0].condition}”`), step.text);
  });
}

test("a: three at the start, computer", () =>
  adviceCase("a1", "computer", atStart, 2, {
    start: "Trzy pierwsze",
    rule: "1",
  }));

test("a: three at the end, computer", () =>
  adviceCase("a2", "computer", atEnd, 3, {
    start: "Trzy ostatnie",
    rule: "2",
  }));

test("d: three at the start, phone 360", () =>
  adviceCase("d", "phone", atStart, 2, {
    start: "Trzy pierwsze",
    rule: "1",
  }));

test("a+: the first of two fitting groups folded", async () => {
  await player.putState(programmed(twoGroups));
  await open("computer", async ({ page }) => {
    await openGame(page, game.origin(), PROGRAM);
    await closeEditing(page, "computer", 2);
    log("a+ before folding:", JSON.stringify(await readStep(page)));
    await screen(page, 'button[aria-label="Zwiń grupę"]').first().click();
    const step = await readStep(page);
    log("a+ after folding:", JSON.stringify(step));
    await shot(page, "a-folded");
    assert.equal(step.marked[0]?.rule, "5");
    assert.ok(step.text.includes(`„${step.marked[0].condition}”`), step.text);
  });
});

const order = (page) =>
  page.evaluate(
    (open) =>
      [...document.querySelectorAll(`${open} [data-rule]`)].map((row) =>
        row.getAttribute("data-rule"),
      ),
    OPEN_SCREEN,
  );

test("b: a drag brings three neighbours together", async () => {
  await player.putState(
    programmed(
      programOf(
        rule(1, EXPLORE, cold(36.5)),
        rule(2, GATHER, cold(36.5)),
        rule(3, EXPLORE),
        rule(4, WANDER, cold(36.5)),
      ),
    ),
  );
  await open("computer", async ({ page }) => {
    await openGame(page, game.origin(), PROGRAM);
    const from = await screen(page, '[data-rule="4"] .rule-number').boundingBox();
    const over = await screen(page, '[data-rule="3"]').boundingBox();
    const x = from.x + from.width / 2;
    await page.mouse.move(x, from.y + from.height / 2);
    await page.mouse.down();
    await page.mouse.move(x, from.y - 10);
    await page.locator(".rule-drag-lift").waitFor();
    await page.mouse.move(x, over.y + over.height / 4, { steps: 12 });
    await page.locator(".drop-line").first().waitFor();
    await page.mouse.up();
    await page.waitForTimeout(3000);
    const rules = await order(page);
    const step = await readStep(page);
    log("b order:", rules.join(","), "step:", JSON.stringify(step));
    await shot(page, "b");
    assert.deepEqual(rules, ["1", "2", "4", "3"]);
    assert.equal(step.text, null);
    await goTo(page, { kind: "headquarters" });
    await goTo(page, PROGRAM);
    const again = await readStep(page);
    log("b after leaving and entering:", JSON.stringify(again));
    assert.equal(again.text, null);
  });
});

/** Ala's run in which rule 2 waits for 5 sticks over a gathering that stops below 4, the mark standing. */
function markedRun() {
  const program = programOf(
    gatherBelow(1, 4),
    rule(2, EXPLORE, { kind: "itemAtLeast", item: "stick", value: 5 }),
    rule(3, EXPLORE),
    rule(4, WANDER),
  );
  const skills = {
    smallItemGathering: { practice: 980, ranks: {} },
  };
  let state = withSticks(sent(program, skills), 4);
  state = advanceMinutes(state, 20).state;
  return { ...setPaused(state, true).state, hints: all };
}

const marksShown = (page) =>
  screen(page, ".rule-fault-mark")
    .filter({ visible: true })
    .count();

async function buyFullHand(page) {
  await goTo(page, { kind: "character", characterId: 1 });
  const buy = page.getByRole("button", { name: "Kup: Pełna garść" });
  await screen(page, "button").filter({ hasText: /Umiejętności/ }).first().click();
  await page.getByRole("button", { name: /Zbieranie małych/ }).filter({ visible: true }).first().click()
    .catch(async (error) => {
      await shot(page, "tree");
      log("tree not found:", (await screen(page, "button").allInnerTexts()).join(" | "));
      throw error;
    });
  await settled(page);
  await buy.click();
  await page.waitForTimeout(500);
}

test("c: a bought branch and a map run stopped by „Zakończ”", async () => {
  const state = markedRun();
  log("c composed faults:", JSON.stringify(state.ruleFaults));
  await player.putState(state);
  await open("computer", async ({ page }) => {
    await openGame(page, game.origin(), RUN);
    const before = await marksShown(page);
    await buyFullHand(page);
    await goTo(page, RUN);
    const bought = await marksShown(page);
    await screen(page, "button").filter({ hasText: /^Zakończ$/ }).first().click();
    await page.waitForTimeout(700);
    await goTo(page, PROGRAM);
    const after = await marksShown(page);
    log("c marks: run", before, "run after buying", bought, "Programy after Zakończ", after);
    await shot(page, "c-zakoncz");
    assert.equal(before, 1);
    assert.equal(after, 0);
  });
});

test("c: a bought branch and a map run ended by a death", async () => {
  await player.putState(dying(markedRun()));
  await open("computer", async ({ page }) => {
    await openGame(page, game.origin(), RUN);
    const before = await marksShown(page);
    await buyFullHand(page);
    await goTo(page, RUN);
    const bought = await marksShown(page);
    await shot(page, "c-death-before");
    await page.getByRole("button", { name: /Wznów/ }).filter({ visible: true }).first().click();
    await page.waitForTimeout(3000);
    await page.getByRole("button", { name: "Zamknij okno" }).click();
    await settled(page);
    log("c death: rows of the run drawn", await screen(page, "[data-rule]").filter({ visible: true }).count());
    const dead = await marksShown(page);
    await shot(page, "c-death");
    const end = page.getByRole("button", { name: "Zakończ", exact: true }).filter({ visible: true });
    log("c death: clicking the header Zakończ");
    await end.first().click();
    await page.waitForTimeout(700);
    await goTo(page, PROGRAM);
    const after = await marksShown(page);
    log("c death marks: run", before, "after buying", bought, "after the death", dead, "Programy", after);
    assert.equal(before, 1);
    assert.equal(dead, 0);
    assert.equal(after, 0);
  });
});

test("c: another character takes the program", async () => {
  let state = end(markedRun()).state;
  state = createCharacter(state, "Bob").state;
  log("c2 composed faults:", JSON.stringify(state.ruleFaults));
  await player.putState(state);
  await open("computer", async ({ page }) => {
    await openGame(page, game.origin(), PROGRAM);
    const before = await marksShown(page);
    await goTo(page, { kind: "map", mapId: "forestEdge" });
    await screen(page, "button").filter({ hasText: /Bob/ }).filter({ hasNotText: /Wejdź/ }).first().click().catch((error) => log("c2 no tile of Bob:", error.message.split("\n")[0]));
    const sendBob = page.getByRole("button", { name: /Wejdź jako Bob/ }).filter({ visible: true });
    await sendBob.first().click();
    await page.waitForTimeout(1500);
    const bobRun = await marksShown(page);
    await goTo(page, PROGRAM);
    const during = await marksShown(page);
    await goTo(page, { kind: "run", characterId: 2 });
    await screen(page, "button").filter({ hasText: /^Zakończ$/ }).first().click();
    await page.waitForTimeout(700);
    await goTo(page, PROGRAM);
    const after = await marksShown(page);
    await shot(page, "c-other");
    log("c2 marks: Programy before", before, "Bob's run", bobRun, "Programy during", during, "after his Zakończ", after);
    assert.equal(before, 1);
    assert.equal(bobRun, 0);
    assert.equal(during, 0);
    assert.equal(after, 0);
  });
});
