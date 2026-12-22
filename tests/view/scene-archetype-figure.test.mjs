// The figure of an archetype met at a discovery as the scene draws it (D-316, D-322) on jsdom through
// tests/view/page-document.mjs (D-264): standing beside the mage at the stop, running off after
// „Wznów”, and both under the system's setting for reduced motion. jsdom runs no animation, so the
// motion itself is left to the browser; the cases read the elements, their places and their ends.
import { assert, inAct, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { createElement } from "react";
import { createRoot } from "react-dom/client";
import {
  createCharacter,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { Scene } from "../../dist/browser/view/scene.js";
import { programFromRules } from "../sim/program-fixture.mjs";
import {
  completeRevelation,
  newKnowingGame,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";

// The frame is 336 by 152 pixels, the figure's frame 64 by 64 on the ground line 136. The mage stands
// at 42 at the sticks and at 275 at the right edge, where „Eksploruj” leads it; the craftsman's frame
// stands 28 pixels beside the mage's.
const percentOfWidth = (x) => (x / 336) * 100;
const TOP = ((136 - 64) / 152) * 100;

const GATHER = { kind: "gather", resource: "stick" };
const EXPLORE = { kind: "explore" };

/** A new game with one character sent into its map. */
function sent() {
  const program = setProgram(
    withEdgeSolved(newKnowingGame()),
    programFromRules({ condition: { kind: "always" }, action: EXPLORE }),
  ).state;
  return send(
    createCharacter(program, "Ala").state,
    { mapId: "forest", characterId: 1 },
    1760000000000,
  ).state;
}

const doing = (action) => {
  const state = sent();
  return {
    ...state,
    paused: false,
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
};

/** The stop at the meeting of the craftsman, the next action already begun. */
const meeting = () => ({
  ...doing(EXPLORE),
  paused: true,
  discovery: completeRevelation({ archetypes: ["craftsman"] }),
});

const resumed = () => ({ ...meeting(), paused: false, discovery: null });

/** The scene drawn of the mage at the sticks and then at the stop of the meeting. */
async function metAtSticks({ document }) {
  const container = document.createElement("div");
  document.body.append(container);
  const root = createRoot(container);
  const draw = (state) =>
    inAct(() =>
      root.render(
        createElement(Scene, { state, width: 672, height: 304, events: [] }),
      ),
    );
  await draw(doing(GATHER));
  await draw(meeting());
  return { draw, scene: () => container.firstElementChild };
}

const all = (scene, selector) => [...scene.querySelectorAll(selector)];
const one = (scene, selector) => {
  const found = all(scene, selector);
  assert.equal(found.length, 1, `exactly one ${selector}`);
  return found[0];
};
const near = (text, expected, message) =>
  assert.ok(
    Math.abs(Number.parseFloat(text) - expected) < 0.001,
    `${message}: expected ${expected}%, got ${text}`,
  );
const sheetSources = (element) =>
  all(element, "img").map((image) => image.getAttribute("src"));

async function fire(element, type) {
  const { Event } = element.ownerDocument.defaultView;
  await inAct(() =>
    element.dispatchEvent(new Event(type, { bubbles: true, cancelable: true })),
  );
}

test("the met craftsman stands in its frames of standing beside the held mage, between the creature's layer and the mage", async () => {
  // decision: D-316 "The figure of an archetype the player meets (D-541) stands at the stop of that discovery beside the place where the scene draws the character"
  await withPage(async (page) => {
    const { scene } = await metAtSticks(page);
    const figure = one(scene(), ".scene-figure");
    assert.deepEqual(sheetSources(figure), ["/sprites/craftsman-idle.png"]);
    near(figure.style.left, percentOfWidth(42 + 28), "left");
    near(figure.style.top, TOP, "top");
    assert.equal(figure.getAttribute("data-facing"), "left");
    const layers = [...scene().children];
    assert.ok(
      layers.indexOf(figure) < layers.indexOf(one(scene(), ".scene-mage")),
    );
    assert.equal(
      one(scene(), ".scene-mage").getAttribute("data-facing"),
      "right",
    );
  });
});

test("after „Wznów” the craftsman runs off from its place in its frames of running, and is gone when the run has ended or was cancelled", async () => {
  // decision: D-316 "The figure of an archetype the player meets (D-541) stands at the stop of that discovery beside the place where the scene draws the character"
  await withPage(async (page) => {
    for (const end of ["animationend", "animationcancel"]) {
      const { draw, scene } = await metAtSticks(page);
      await draw(resumed());
      const out = one(scene(), ".scene-figure");
      assert.deepEqual(sheetSources(out), ["/sprites/craftsman-run.png"]);
      near(out.style.left, percentOfWidth(42 + 28), end);
      // To the right edge of the frame: 266 pixels, as a part of the figure's frame of 64.
      near(out.style.getPropertyValue("--run"), (266 / 64) * 100, end);
      assert.equal(out.getAttribute("data-facing"), "right");
      if (end === "animationend") await fire(out, "webkitAnimationEnd");
      await fire(out, end);
      assert.equal(all(scene(), ".scene-figure").length, 0, end);
    }
  });
});

test("under reduced motion the walk is over at once, and the craftsman stands and leaves beside the place of the next action", async () => {
  // decision: D-319 "At the start of a map run, after „Restart”, after a load and under the system's setting for reduced motion the mage stands at its place at once"
  await withPage(async (page) => {
    page.document.defaultView.matchMedia = (query) => ({
      matches: query === "(prefers-reduced-motion: reduce)",
    });
    const { draw, scene } = await metAtSticks(page);
    assert.equal(all(scene(), ".scene-mage[data-walking]").length, 0);
    // The mage is drawn at 275, the craftsman does not fit on its right and stands on its left.
    const figure = one(scene(), ".scene-figure");
    near(figure.style.left, percentOfWidth(275 - 28), "left");
    assert.equal(figure.getAttribute("data-facing"), "right");
    assert.equal(
      one(scene(), ".scene-mage").getAttribute("data-facing"),
      "left",
    );
    await draw(resumed());
    near(
      one(scene(), ".scene-figure").style.left,
      percentOfWidth(275 - 28),
      "it leaves from where it stood",
    );
  });
});
