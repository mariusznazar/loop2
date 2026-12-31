// Review probe: a row for every action of the data, plain and in a function; each row is measured
// bare, then with the longest reason, then with both plaques, then with a wide count.
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { ACTIONS } from "../../dist/browser/sim/data/actions.js";
import { HINTS } from "../../dist/browser/sim/data/hints.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { advanceMinutes, setPaused } from "../../dist/browser/sim/game.js";
import {
  addGroup,
  addRule,
  offeredItems,
  offeredResources,
  withActionKind,
} from "../../dist/browser/view/program-editor.js";
import { itemTargets } from "../../dist/browser/sim/action-targets.js";
import { attackedRun } from "../sim/attack-fixture.mjs";
import { ALWAYS, functionOf, rule } from "../sim/function-fixture.mjs";
import { newKnowingGame } from "../sim/understanding-fixture.mjs";
import {
  LAYOUTS,
  openGame,
  OPEN_SCREEN,
  settled,
  withLocalGame,
} from "./local-game.mjs";

const known = newKnowingGame();
const base = addGroup({
  tripPlan: { take: [], bring: [] },
  groups: [],
  nextGroupId: 1,
  nextRuleId: 1,
});
const id = base.groups[0].id;
const byName = Object.keys(ITEMS).toSorted(
  (a, b) => ITEMS[b].name.length - ITEMS[a].name.length,
);
const actions = [];
for (const kind of Object.keys(ACTIONS)) {
  const q = addRule(base, id);
  const made =
    withActionKind(
      q,
      id,
      0,
      kind,
      offeredResources(known),
      offeredItems(known),
    ) ?? q;
  const action = made.groups[0].rules[0].action;
  const longest =
    "item" in action
      ? byName.find((item) => itemTargets(kind).includes(item))
      : undefined;
  actions.push(longest === undefined ? action : { ...action, item: longest });
}
console.log("actions", actions.length);
const programOf = (some) => ({
  tripPlan: { take: [], bring: [] },
  groups: [{ id: 1, name: "A", condition: ALWAYS, rules: [
    ...some.map((x, i) => rule(i + 1, { kind: "satietyBelow", value: 100 }, x)),
    rule(90, ALWAYS, { use: 1 }),
  ] }],
  nextGroupId: 2,
  nextRuleId: 92,
});
const still = (s) =>
  setPaused(
    { ...s, hints: { shown: Object.keys(HINTS), restored: false } },
    true,
  ).state;
const states = [0, 11, 22, 33, 44].map((at) => {
  const some = actions.slice(at, at + 11);
  const F = functionOf(1, "Zapasy", some.map((x, i) => rule(i + 1, ALWAYS, x)));
  return still(attackedRun(programOf(some), { functions: [F] }));
});
console.log("states made");
const measure = readFileSync(
  new URL("../../.claude/skills/loop2-play/phone-measure.js", import.meta.url),
  "utf8",
);

const players = [];
const game = withLocalGame(async () => {
  for (const s of states) {
    const q = await game.newPlayer();
    await q.putState(s);
    players.push(q);
  }
});

function variants(rows) {
  const h = (r) => Math.round(r.getBoundingClientRect().height * 10) / 10;
  const doc = globalThis.document;
  const name = (r) =>
    `${r.querySelector(".rule-number").textContent} ${r.querySelector(".rule-line").textContent}`;
  const first = rows.map((r) => ({ n: name(r), h: h(r) }));
  const odd = [];
  const why = "nie znasz miejsca, gdzie leżą jagoda, włókno i kamień";
  for (const r of rows) {
    const use = r.querySelector(".rule-use-line");
    r.querySelector(".rule-plaques")?.remove();
    r.querySelector(".rule-act > .rule-reason")?.remove();
    if (use) {
      use.textContent = "";
      use.className = "rule-use-line";
    }
    const bare = h(r);
    let reason = null;
    if (use) {
      use.textContent = why;
      use.className = "rule-use-line rule-reason";
      reason = use;
    } else if (!r.matches(".rule-use")) {
      reason = doc.createElement("span");
      reason.className = "rule-reason";
      reason.textContent = why;
      r.querySelector(".rule-act").append(reason);
    }
    const withReason = h(r);
    const room = reason && Math.round(reason.getBoundingClientRect().width);
    const pl = doc.createElement("span");
    pl.className = "rule-plaques";
    pl.innerHTML =
      '<span class="rule-plaque rule-plaque-now">teraz</span><span class="rule-plaque rule-plaque-next">potem</span>';
    r.querySelector(".rule-head").append(pl);
    const both = h(r);
    const over =
      Math.round(
        (pl.getBoundingClientRect().bottom - r.getBoundingClientRect().bottom) *
          10,
      ) / 10;
    const c = r.querySelector(".rule-count");
    const keep = c?.textContent;
    if (c) c.textContent = "Wykonano 1234×";
    const wide = h(r);
    if (c) c.textContent = keep;
    if (
      bare !== withReason ||
      bare !== both ||
      over > 0 ||
      bare !== wide ||
      (room !== null && room < 60)
    )
      odd.push({ n: name(r), bare, withReason, both, over, wide, room });
  }
  return { first, odd };
}

for (const layout of Object.keys(LAYOUTS))
  test(`probe ${layout}`, async () => {
    const natural = [];
    for (const [i, player] of players.entries())
      await game.onPage({ layout, player }, async ({ page }) => {
        await openGame(page, game.origin(), { kind: "run", characterId: 1 });
        const tab = page
          .locator(`${OPEN_SCREEN} .tabs > button`)
          .filter({ visible: true, hasText: "Program" });
        if ((await tab.count()) > 0) await tab.first().click();
        await page.locator(`${OPEN_SCREEN} .rule-list`).waitFor();
        await page
          .locator(`${OPEN_SCREEN} [data-rule="90"] .collapser`)
          .click();
        await settled(page);
        for (const n of ["3", "5", "7", "8"]) {
          const r = page.locator(`${OPEN_SCREEN} [data-rule="${n}"]`);
          if (layout === "computer" && (await r.count()) > 0) {
            console.log(i, n, JSON.stringify(await r.evaluate((e) => {
              const x = e.querySelector(".rule-reason");
              return [e.textContent, x && x.getBoundingClientRect().width, x && x.scrollWidth];
            })));
            if (i === 2 || i === 4) await r.screenshot({ path: `../shots/natural-${i}-${n}.png` });
          }
        }
        const out = await page
          .locator(`${OPEN_SCREEN} .rule-list-row`)
          .evaluateAll(variants);
        natural.push(out.first);
                  console.log(
            layout,
            "rows",
            out.first.length,
            "odd",
            JSON.stringify(out.odd, null, 1),
          );
      });
  });
