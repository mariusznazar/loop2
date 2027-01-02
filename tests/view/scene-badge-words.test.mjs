// The words of the badge over the character's head (D-320, D-349) on jsdom through tests/view/page-document.mjs
// (D-264): beside the icon of the action its name and its target in small letters, „Zbierz · patyk”,
// the name alone where the action has no target, „Eksploruj”, the three actions whose name in the data
// carries the target by that name, and the badge kept whole inside the frame of the scene where the
// mage stands near its edge. jsdom lays nothing out, so the cases that read the edge give the elements
// the measures a browser would (offsetLeft, offsetWidth and clientWidth); that the badge then stands
// inside the frame in a real browser is read in the browser (D-88). The look of the words stands in the
// stylesheet and is read there too.
import { assert, inAct, withPage } from "./page-document.mjs";
import { test } from "node:test";
import {
  createCharacter,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { mounted } from "./scene-view-fixture.mjs";
import { programFromRules } from "../sim/program-fixture.mjs";
import {
  newKnowingGame,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";

const SENT = { mapId: "forest", characterId: 1 };
const ALWAYS = { kind: "always" };

/** A new game with one character sent into its map, its program explores at once. */
function sent() {
  const program = setProgram(
    withEdgeSolved(newKnowingGame()),
    programFromRules({ condition: ALWAYS, action: { kind: "explore" } }),
  ).state;
  return send(createCharacter(program, "Ala").state, SENT, 1760000000000).state;
}

/** The sent state doing the action from minute 0 to minute 10 of the map run. */
function doing(action) {
  const state = sent();
  return {
    ...state,
    run: {
      ...state.run,
      current: {
        activity: { kind: "rule", ruleId: 1, action },
        startMinute: 0,
        endMinute: 10,
        stepTo: null,
      },
    },
  };
}

/** Draws the scene of a state where the canvas shows it and returns its element. */
async function drawn(page, state) {
  const scene = (await mounted(page, state)).scene();
  assert.ok(scene, "the scene stands in the page");
  return scene;
}

const badgeOf = (scene) => scene.querySelector(".scene-badge");
const wordsOf = (scene) =>
  badgeOf(scene)?.querySelector(".scene-badge-words")?.textContent;

// Catches a badge that gives the icon alone, the words of another form than the name, „ · ” and the
// target in small letters, or the target on an action that has none. The expected words are written
// out from the names of the data (decision D-320: „Zbierz · patyk”, „Eksploruj”).
test("the badge holds the name of the action and its target in small letters, the name alone where there is none, and the three whose name carries the target by that name", async () => {
  // decision: D-320 "Over the character's head stands a badge on a solid `panel` background, never an icon, a word or a bar straight on the picture of the landscape, holding the icon of the current action (D-291), beside it the action and its target, such as „Zbierz · patyk”, or the action alone where it has no target, such as „Eksploruj”, in `text-strong`"
  const cases = [
    [{ kind: "gather", resource: "stick" }, "Zbierz · patyk"],
    [{ kind: "gather", resource: "berry" }, "Zbierz · jagoda"],
    [{ kind: "walkTo", resource: "moss" }, "Idź · mech"],
    [
      {
        kind: "walkTo",
        resource: "stick",
        besides: [{ resource: "berry" }],
      },
      "Idź · patyk i jagoda",
    ],
    [{ kind: "patrol", resource: "stick" }, "Obchód · patyk"],
    [{ kind: "sense", resource: "fiber" }, "Wyczuj · włókno"],
    [{ kind: "eat", item: "berry" }, "Zjedz · jagoda"],
    [{ kind: "craft", item: "club" }, "Wytwórz · tłuk"],
    [{ kind: "tend", item: "bandage" }, "Opatrz · opatrunek"],
    [{ kind: "feedCampfire", item: "stick" }, "Zasil · patyk"],
    [{ kind: "lightItem", item: "stick" }, "Zapal · patyk"],
    [{ kind: "drop", item: "driedBerry" }, "Wyrzuć · suszona jagoda"],
    [{ kind: "explore" }, "Eksploruj"],
    [{ kind: "wander" }, "Wędruj"],
    [{ kind: "wander", away: true }, "Wędruj · dalej od obozu"],
    [{ kind: "wrap" }, "Otul"],
    [{ kind: "walkToCampfire" }, "Idź — ognisko"],
    [{ kind: "craftCampfire" }, "Wytwórz — ognisko"],
    [{ kind: "lightCampfire" }, "Zapal — ognisko"],
  ];
  await withPage(async (page) => {
    for (const [action, words] of cases) {
      const scene = await drawn(page, doing(action));
      assert.equal(wordsOf(scene), words, action.kind);
    }
  });
});

// Catches the words standing apart from the icon and the bar, or after the bar, or the bar of another
// shape: icon, words and bar are the three parts of one badge, in that order.
test("the badge draws the icon, the words and the bar of the action as three parts of one element, in that order", async () => {
  // decision: D-320 "Over the character's head stands a badge on a solid `panel` background, never an icon, a word or a bar straight on the picture of the landscape, holding the icon of the current action (D-291), beside it the action and its target, such as „Zbierz · patyk”, or the action alone where it has no target, such as „Eksploruj”, in `text-strong`"
  await withPage(async (page) => {
    const scene = await drawn(
      page,
      doing({ kind: "gather", resource: "stick" }),
    );
    const badge = badgeOf(scene);
    const parts = [...badge.children].map((part) =>
      part.classList.contains("game-icon")
        ? "icon"
        : part.classList.contains("scene-badge-words")
          ? "words"
          : part.classList.contains("scene-badge-bar")
            ? "bar"
            : part.className,
    );
    assert.deepEqual(parts, ["icon", "words", "bar"]);
    assert.equal(badge.querySelectorAll(".scene-badge-fill").length, 1);
  });
});

// Catches words standing while the character waits, fights, or the map run has ended: there is no
// badge then, so no words.
test("no words stand over the character while it waits, in combat and after an end of the map run", async () => {
  // decision: D-320 "While the character waits no icon, no words and no bar stand there, and in combat neither an icon nor words do."
  await withPage(async (page) => {
    const state = doing({ kind: "gather", resource: "stick" });
    const withRun = (patch) => ({ ...state, run: { ...state.run, ...patch } });
    const none = async (patched, name) =>
      assert.equal(
        (await drawn(page, patched)).querySelector(".scene-badge-words"),
        null,
        name,
      );
    await none(
      withRun({
        current: {
          activity: { kind: "wait" },
          startMinute: 0,
          endMinute: 10,
          stepTo: null,
        },
      }),
      "waiting",
    );
    await none(withRun({ current: null }), "combat");
    await none(withRun({ death: { minute: 4, cause: "cold" } }), "death");
    await none(withRun({ completion: { minute: 4 } }), "completion");
  });
});

/**
 * Gives the elements of the scene the measures a browser would: the frame is 672 px wide, the carrier
 * of the badge stands at `carrierLeft` and the badge, 150 px wide, at `badgeLeft` inside it. What a
 * case changes it changes in the returned object. The page here has no stylesheet, so the root gets the
 * spacing step the badge keeps from the edge.
 */
function layOut(window, measures) {
  window.document.documentElement.style.setProperty("--space-xs", "4px");
  const byClass = (element, names) => {
    for (const [name, value] of Object.entries(names))
      if (element.classList.contains(name)) return value();
    return 0;
  };
  const define = (property, names) =>
    Object.defineProperty(window.HTMLElement.prototype, property, {
      configurable: true,
      get() {
        return byClass(this, names);
      },
    });
  define("offsetLeft", {
    "scene-badge-carrier": () => measures.carrierLeft,
    "scene-badge": () => measures.badgeLeft,
  });
  define("offsetWidth", { "scene-badge": () => measures.badgeWidth });
  define("clientWidth", { scene: () => measures.frameWidth });
}

/** How far the badge is moved along the frame, in px, as its `translate` says; 0 where it says none. */
const shiftOf = (scene) => {
  const value = badgeOf(scene).style.translate;
  return value === "" ? 0 : Number.parseFloat(value);
};

// Catches a badge that is cut at the edge of the frame or touches it where the mage stands near it: it
// must be moved inward until the step `--space-xs`, 4 px, is left, to the left at the right edge and to
// the right at the left, and left where it is where it keeps the step. The move is written out from the
// measures: the badge's left edge is the carrier's plus its own, so 0 + (−11) and 15 to 4 at the left
// edge, 544 + (−11) + 150 = 683 and 15 to 668 at the right, and 272 + (−11) inside.
test("a badge nearer than 4 px to the left or right edge of the frame is moved inward until 4 px are left, and one farther off is left where it is", async () => {
  await withPage(async (page) => {
    const measures = {
      frameWidth: 672,
      badgeWidth: 150,
      carrierLeft: 0,
      badgeLeft: -11,
    };
    layOut(page.window, measures);
    const draw = () =>
      drawn(page, doing({ kind: "gather", resource: "stick" }));

    assert.equal(shiftOf(await draw()), 15, "at the left edge");

    measures.carrierLeft = 544;
    assert.equal(shiftOf(await draw()), -15, "at the right edge");

    measures.carrierLeft = 12;
    assert.equal(shiftOf(await draw()), 3, "inside, 1 px from the left edge");

    measures.carrierLeft = 532;
    assert.equal(shiftOf(await draw()), -3, "inside, 1 px from the right");

    for (const carrierLeft of [15, 529]) {
      measures.carrierLeft = carrierLeft;
      assert.equal(shiftOf(await draw()), 0, "4 px from an edge");
    }

    measures.carrierLeft = 272;
    assert.equal(shiftOf(await draw()), 0, "inside the frame");

    measures.carrierLeft = 5;
    measures.badgeLeft = -30;
    assert.equal(shiftOf(await draw()), 29, "a carrier that is not at 0");
  });
});

// Catches a badge that is moved once and left where a changed window puts it: a window resized while
// the clock stands, as at the player's pause, changes the frame and the badge must follow.
test("a badge moved inward is placed again where the window is resized", async () => {
  await withPage(async (page) => {
    const measures = {
      frameWidth: 672,
      badgeWidth: 150,
      carrierLeft: 544,
      badgeLeft: -11,
    };
    layOut(page.window, measures);
    const scene = await drawn(
      page,
      doing({ kind: "gather", resource: "stick" }),
    );
    assert.equal(shiftOf(scene), -15, "at the right edge of the large frame");

    // The window gets narrower: the frame is 336 px wide and the carrier stands at 272, so the badge,
    // from 261 to 411, overhangs by 75 and leaves 4 px.
    measures.frameWidth = 336;
    measures.carrierLeft = 272;
    await inAct(() =>
      page.window.dispatchEvent(new page.window.Event("resize")),
    );
    assert.equal(shiftOf(scene), -79, "at the right edge of the small frame");
  });
});
