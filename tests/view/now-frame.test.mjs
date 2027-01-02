// The frame „Teraz / Potem” under the scene of the screen of a map run in React (D-334, D-335, D-311):
// the card that holds the scene and the two rows with no title, the word „Teraz” that opens its row as
// „Potem” opens its own, and the progress bar of the action under way, on jsdom through
// tests/view/page-document.mjs (D-264). The look — the capitals of the words, the colours, the
// thickness and the smooth growth of the bar, the one height — is the stylesheet's, which jsdom does not
// judge (D-88), so a case here holds the structure and the share the bar shows. Every comparison is of
// plain data or of a handful of words (D-268). The scene's host is one of the test's own, which draws, so
// the badge stands over the character's head.
import { assert, inAct, withPage } from "./page-document.mjs";
import { STILL, fakeHost } from "./scene-view-fixture.mjs";
import { test } from "node:test";
import { createElement } from "react";
import { createRoot } from "react-dom/client";
import {
  advanceMinutes,
  createCharacter,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { nowProgress } from "../../dist/browser/view/now-lines.js";
import { WorldArea } from "../../dist/browser/view/world-area.js";
import { programFromRules } from "../sim/program-fixture.mjs";
import {
  newKnowingGame,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";

const SENT = { mapId: "forest", characterId: 1 };
const ALWAYS = { kind: "always" };

/** A map run of „Ala” on Las under a program of these rules, in a game that knows every action. */
function sentUnder(...rules) {
  const program = setProgram(
    withEdgeSolved(newKnowingGame()),
    programFromRules(...rules),
  ).state;
  return send(createCharacter(program, "Ala").state, SENT, 1760000000000).state;
}

/** The same game with the given fields of its map run replaced. */
const withRun = (state, fields) => ({
  ...state,
  run: { ...state.run, ...fields },
});

/** Explore, which runs 20 game minutes, then wander, as the two rules of the program. */
const exploring = () =>
  sentUnder(
    { condition: ALWAYS, action: { kind: "explore" } },
    { condition: ALWAYS, action: { kind: "wander" } },
  );

/** Draws the world area alone in a root of its own; `show(state)` draws it anew. */
async function draw(document, state) {
  const scene = { host: fakeHost("drawn").host, stillPicture: STILL };
  const container = document.createElement("div");
  document.body.append(container);
  const root = createRoot(container);
  const show = (next) =>
    inAct(() =>
      root.render(
        createElement(WorldArea, {
          state: next,
          events: [],
          onShowRule: () => {},
          scene,
        }),
      ),
    );
  await show(state);
  return { container, show };
}

const frameOf = (container) => container.querySelector(".now-frame");
const nowOf = (container) => container.querySelector(".now-row");
const barOf = (row) => row.querySelector(".now-bar");
const shareOf = (row) =>
  barOf(row)
    .querySelector(".now-bar-fill")
    .style.getPropertyValue("--progress");

// Catches the scene or one of the two rows left outside the card, the rows in another order, or a title
// put on the card, which the frame has none of (D-334, makieta line 251).
test("the scene, Teraz and Potem stand in one card with no title, as the first part of the world area", async () => {
  // decision: D-334 "Under the scene of the screen of a map run, in one block with it, the frame „Teraz / Potem” holds the row „Teraz” over the row „Potem” (D-335)"
  await withPage(async ({ document }) => {
    const { container } = await draw(document, exploring());
    const world = container.querySelector(".world-area");
    const card = frameOf(container);
    assert.equal(world.firstElementChild, card, "the card opens the world");
    assert.deepEqual(
      [...card.children].map((part) => part.className),
      ["scene-place", "now-row", "next-row"],
    );
    assert.equal(
      card.querySelector("h1, h2, h3, h4, h5, h6, [role='heading']"),
      null,
      "no title in the card",
    );
    // The words of the badge over the character's head are the scene's own text (D-320), not a row's.
    const badgeWords = card.querySelector(".scene-badge-words")?.textContent;
    assert.equal(
      badgeWords,
      "Eksploruj",
      "the badge over the mage names the action",
    );
    assert.equal(
      card.textContent.replace(badgeWords, ""),
      "TerazEksplorujreguła 1.1 · zostało 20 z 20 minPotemWędrujreguła 1.2",
      "the card holds the words of the two rows and the badge's, nothing else",
    );
  });
});

// Catches the word „Teraz” missing from a state of the row, written in capitals in the page (the
// capitals are the stylesheet's), standing in no element of its own, or „Potem” changed.
test("every state of Teraz opens with the word Teraz written plainly in an element of its own, as Potem opens with its own", async () => {
  // decision: D-334 "Under the scene of the screen of a map run, in one block with it, the frame „Teraz / Potem” holds the row „Teraz” over the row „Potem” (D-335), and the row „Teraz” begins with the word „Teraz”"
  await withPage(async ({ document }) => {
    const { container, show } = await draw(document, exploring());
    const never = { kind: "hereBelow", resource: "stick", value: 0 };
    const states = [
      ["an action", exploring()],
      ["a wait", sentUnder({ condition: never, action: { kind: "explore" } })],
      [
        "a fight",
        withRun(exploring(), {
          current: null,
          activeCombat: {
            creatureId: "wolf",
            attackMinute: 0,
            resolveMinute: 5,
          },
          lastCombat: {
            creatureId: "wolf",
            attackMinute: 0,
            resolveMinute: 5,
            result: null,
          },
        }),
      ],
      [
        "a death",
        withRun(exploring(), { death: { minute: 5, cause: "cold" } }),
      ],
    ];
    for (const [name, state] of states) {
      await show(state);
      const row = nowOf(container);
      const label = row.firstElementChild;
      assert.equal(label.className, "now-label", `the label in ${name}`);
      assert.equal(label.textContent, "Teraz", `the word in ${name}`);
      assert.equal(
        container.querySelector(".next-row > .next-label").textContent,
        "Potem",
      );
    }
  });
});

// Catches a bar that is missing while an action goes on, one that shows another share than the minutes
// passed of the minutes in all, one that stands beside the text and not under it, or one that grows the
// row into a second row (D-334).
test("while an action goes on Teraz draws a bar under the action and its minutes, filled by the minutes passed of those in all", async () => {
  // decision: D-334 "While the character carries out an action the row holds the icon of the action and the action as the row of its program rule writes it, such as „Zbierz — Patyk”, at its right the number of the program rule the action comes from and the minutes of the action, such as „reguła 2.1 · zostało 3 z 5 min”, and under them a progress bar of the action"
  await withPage(async ({ document }) => {
    const started = exploring();
    const { container, show } = await draw(document, started);
    const row = nowOf(container);
    assert.equal(shareOf(row), "0", "no minute of 20 has passed");
    assert.deepEqual(
      [...row.children].map((part) => part.className),
      ["now-label", "now-main", "now-right", "now-bar"],
      "the bar comes last, under the action and its minutes, in the one row",
    );
    // Explore takes 20 game minutes: 5 passed leave 15 (the words say it), and the bar shows 5 of 20.
    await show(advanceMinutes(started, 5).state);
    assert.equal(
      nowOf(container).querySelector(".now-right").textContent,
      "reguła 1.1 · zostało 15 z 20 min",
      "precondition: 5 of 20 minutes have passed",
    );
    assert.equal(shareOf(nowOf(container)), "0.25");
    assert.equal(nowOf(container), row, "the same row, not a new one");
    await show(advanceMinutes(started, 15).state);
    assert.equal(shareOf(nowOf(container)), "0.75");
    assert.equal(
      container.querySelectorAll(".now-bar").length,
      1,
      "one bar, in Teraz alone",
    );
  });
});

// Catches a bar under a wait, in the minutes of an attack or after the end, where D-334 gives none.
test("Teraz draws no bar while the character waits, in the minutes of an attack and after a death", async () => {
  // decision: D-334 "While the character waits the row reads „Czeka — żadna reguła nie pasuje”"
  // decision: D-334 "In the minutes of an attack before the minute of its resolution the row holds „Walczy z wilkiem” alone, or „Walczy z” and the name of another creature, as D-147 gives, with no icon, no number of a rule, no minutes and no bar."
  // decision: D-334 "After the end of the map run it holds no bar either"
  await withPage(async ({ document }) => {
    const { container, show } = await draw(document, exploring());
    assert.notEqual(barOf(nowOf(container)), null, "precondition: a bar");
    const never = { kind: "hereBelow", resource: "stick", value: 0 };
    await show(sentUnder({ condition: never, action: { kind: "explore" } }));
    assert.equal(
      nowOf(container).querySelector(".now-main").textContent,
      "Czeka — żadna reguła nie pasuje",
      "precondition: the wait",
    );
    assert.equal(barOf(nowOf(container)), null, "no bar in a wait");

    await show(
      withRun(exploring(), {
        activeCombat: { creatureId: "wolf", attackMinute: 0, resolveMinute: 5 },
        lastCombat: {
          creatureId: "wolf",
          attackMinute: 0,
          resolveMinute: 5,
          result: null,
        },
      }),
    );
    assert.equal(
      nowOf(container).querySelector(".now-main").textContent,
      "Walczy z wilkiem",
      "precondition: the fight",
    );
    assert.equal(barOf(nowOf(container)), null, "no bar in a fight");

    await show(withRun(exploring(), { death: { minute: 5, cause: "cold" } }));
    assert.equal(
      nowOf(container).querySelector(".now-main").textContent,
      "Mag zamarzł",
      "precondition: the death",
    );
    assert.equal(barOf(nowOf(container)), null, "no bar after a death");
  });
});

// Catches the share taken from anything but the minutes passed of the minutes in all, and a share of
// a line that holds no action under way, or one out of the range of 0 to 1.
test("the share of the bar is the minutes passed of the minutes in all of an action, and no line but an action has one", () => {
  // decision: D-334 "While the character carries out an action the row holds the icon of the action and the action as the row of its program rule writes it, such as „Zbierz — Patyk”, at its right the number of the program rule the action comes from and the minutes of the action, such as „reguła 2.1 · zostało 3 z 5 min”, and under them a progress bar of the action"
  const action = (minutesLeft, minutes) => ({
    kind: "action",
    ruleId: 1,
    action: { kind: "explore" },
    minutesLeft,
    minutes,
  });
  assert.equal(nowProgress(action(5, 5)), 0);
  assert.equal(nowProgress(action(3, 5)), 0.4);
  assert.equal(nowProgress(action(1, 4)), 0.75);
  assert.equal(nowProgress(action(0, 5)), 1);
  assert.equal(nowProgress({ kind: "wait" }), null);
  assert.equal(nowProgress({ kind: "combat", creatureId: "wolf" }), null);
  assert.equal(nowProgress({ kind: "death", cause: "cold" }), null);
  assert.equal(
    nowProgress({ kind: "completion", text: "Las rozwiązany" }),
    null,
  );
});
