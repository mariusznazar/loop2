// The lasting layer of Otulina around the mage (D-316, D-317, D-318) on jsdom through
// tests/view/page-document.mjs (D-264): while Otulina lasts on the map run the scene holds one element
// of it, in the layer order between the mage and the tint; it stands as a state of the scene in the
// player's pause and at the three moments in which time stands still, and goes when Otulina ends or
// breaks. The mage stays where it stands at „Otul”, „Wyczuj — {rzecz}” and „Odnów — {rzecz}”. The glow
// the stylesheet draws on the mage's box while the element stands is no part of jsdom's reading; the
// cases read only whether the element stands, where and as long as it does.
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
  newKnowingGame,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";

const SENT = { mapId: "forest", characterId: 1 };
const ALWAYS = { kind: "always" };
const GATHER_STICK = { kind: "gather", resource: "stick" };
const WRAP = { kind: "wrap" };
const SENSE_STICK = { kind: "sense", resource: "stick" };
const RENEW_CLUB = { kind: "renew", item: "club" };
const NO_UNDERSTANDING_ITEMS = {
  trees: [],
  actions: [],
  conditions: [],
  items: [],
  creatures: [],
};
const LASTING = { kind: "timed", minutesLeft: 60 };
const LASTING_BLOWS = { kind: "lasting", blowsLeft: 2 };

/** A new game with one character sent into its map, its program explores at once. */
function sent() {
  const program = setProgram(
    withEdgeSolved(newKnowingGame()),
    programFromRules({ condition: ALWAYS, action: { kind: "explore" } }),
  ).state;
  return send(createCharacter(program, "Ala").state, SENT, 1760000000000).state;
}

const withRun = (state, patch) => ({
  ...state,
  run: { ...state.run, ...patch },
});

/** An action picked as the current activity from `startMinute` for ten minutes of the map run. */
const current = (action, startMinute = 0) => ({
  activity: { kind: "rule", ruleId: 1, action },
  startMinute,
  endMinute: startMinute + 10,
  stepTo: null,
});

/** The sent state doing the action from `startMinute`, with the fields given on the map run. */
const doing = (action, patch = {}, startMinute = 0) =>
  withRun(sent(), { current: current(action, startMinute), ...patch });

/** The events of an ordinary change of activity at `minute`, as a game minute returns them. */
const changed = (from, to, minute) => [
  {
    kind: "activityFinished",
    minute,
    activity: { kind: "rule", ruleId: 1, action: from },
  },
  {
    kind: "activityStarted",
    minute,
    activity: { kind: "rule", ruleId: 1, action: to },
    stepTo: null,
  },
];

/** Mounts the scene of a state at its one size and returns the way to draw it again. */
async function mounted({ document }, state, events = []) {
  const container = document.createElement("div");
  document.body.append(container);
  const root = createRoot(container);
  const draw = (next, nextEvents = []) =>
    inAct(() =>
      root.render(
        createElement(Scene, {
          state: next,
          width: 672,
          height: 304,
          events: nextEvents,
        }),
      ),
    );
  await draw(state, events);
  return {
    draw,
    scene: () => one(container, ".scene"),
    mage: () => one(container, ".scene-mage"),
  };
}

const one = (scene, selector) => {
  const found = scene.querySelectorAll(selector);
  assert.equal(found.length, 1, `exactly one ${selector}`);
  return found[0];
};

/** The names of the scene's direct children, in the order they are painted, from the bottom. */
const layersOf = (scene) =>
  [...scene.children].map((element) => element.className.split(" ")[0]);

// D-316, D-318. Catches a scene that draws no layer of Otulina while it lasts, or draws it above the
// tint, or under the mage it surrounds: the layer stands once, between the mage and the tint.
test("while Otulina lasts the scene holds its layer once, over the mage and under the tint", async () => {
  // decision: D-316 "While Otulina lasts the scene draws its lasting effect around the mage from the game state"
  await withPage(async (page) => {
    const scene = await mounted(page, doing(WRAP, { wrap: LASTING }));
    const layers = layersOf(scene.scene());
    assert.equal(
      layers.filter((name) => name === "scene-otulina").length,
      1,
      "exactly one layer of Otulina",
    );
    assert.ok(
      layers.indexOf("scene-mage") < layers.indexOf("scene-otulina"),
      "the layer lies over the mage",
    );
    assert.ok(
      layers.indexOf("scene-otulina") < layers.indexOf("scene-tint"),
      "the layer lies under the tint",
    );
  });
});

// D-317. Catches a layer that is an effect of an ordinary event: it must stand as long as Otulina lasts,
// so a reading that keeps Otulina keeps the layer, and a reading that ends it removes the layer at once.
test("the layer stands for as long as Otulina lasts and goes when the reading ends it", async () => {
  // decision: D-317 "The effect that Otulina shows around the mage is no effect of an ordinary event: it lasts as long as Otulina lasts."
  await withPage(async (page) => {
    const scene = await mounted(page, doing(WRAP, { wrap: LASTING }));
    await scene.draw(doing(WRAP, { wrap: LASTING }, 10));
    assert.equal(scene.scene().querySelectorAll(".scene-otulina").length, 1);
    await scene.draw(doing(WRAP, { wrap: null }, 10));
    assert.equal(scene.scene().querySelectorAll(".scene-otulina").length, 0);
  });
});

// D-316. Catches a layer that goes when Otulina breaks, as the blows of „Druga skóra” run out, and one
// that does not stand on the blows that still hold it: a lasting Otulina with blows left stands.
test("Otulina that holds blows stands its layer while blows are left, and it goes when they are gone", async () => {
  // decision: D-316 "While Otulina lasts the scene draws its lasting effect around the mage from the game state"
  await withPage(async (page) => {
    const scene = await mounted(page, doing(WRAP, { wrap: LASTING_BLOWS }));
    assert.equal(scene.scene().querySelectorAll(".scene-otulina").length, 1);
    await scene.draw(doing(WRAP, { wrap: null }));
    assert.equal(scene.scene().querySelectorAll(".scene-otulina").length, 0);
  });
});

// D-317. Catches a layer that goes in the player's pause or at a moment in which time stands still,
// because those readings are no ordinary reading: Otulina still lasts in them, so the layer stands.
test("the layer stands in the pause, at a discovery, at a death and at a completion", async () => {
  // decision: D-317 "The effect that Otulina shows around the mage is no effect of an ordinary event: it lasts as long as Otulina lasts."
  await withPage(async (page) => {
    const standings = {
      paused: { ...doing(WRAP, { wrap: LASTING }), paused: true },
      discovery: {
        ...doing(WRAP, { wrap: LASTING }),
        paused: true,
        discovery: NO_UNDERSTANDING_ITEMS,
      },
      dead: withRun(
        { ...sent(), paused: false },
        { wrap: LASTING, death: { minute: 4, cause: "cold" } },
      ),
      completed: withRun(
        { ...sent(), paused: false },
        { wrap: LASTING, completion: { minute: 4 } },
      ),
    };
    for (const [standing, state] of Object.entries(standings)) {
      const scene = await mounted(page, state);
      assert.equal(
        scene.scene().querySelectorAll(".scene-otulina").length,
        1,
        `the layer stands at ${standing}`,
      );
    }
  });
});

// D-318. Catches a mage that walks at „Otul”, „Wyczuj — {rzecz}” or „Odnów — {rzecz}” as it walks for
// an action that names a place: the mage stays where the previous reading left it, with no walk.
test("the mage stays where it stands at „Otul”, „Wyczuj — stick” and „Odnów — club”, with no walk", async () => {
  // decision: D-318 "Where its action leads nowhere — „Zbierz” and „Obchód” with fibre, mushrooms or herbs as the target, „Zapal” and „Zjedz” with an item as the target, „Wytwórz” and „Opatrz” with an item as the target, „Otul”, „Wyczuj — {rzecz}” and „Odnów — {rzecz}”, and a fight — the mage stays where it stands."
  for (const action of [WRAP, SENSE_STICK, RENEW_CLUB]) {
    await withPage(async (page) => {
      const before = await mounted(page, doing(GATHER_STICK));
      const left = before.mage().style.left;
      await before.draw(
        doing(action, { wrap: action === WRAP ? LASTING : null }, 10),
        changed(GATHER_STICK, action, 10),
      );
      const mage = before.mage();
      assert.equal(
        mage.hasAttribute("data-walking"),
        false,
        JSON.stringify(action),
      );
      assert.equal(mage.style.left, left, JSON.stringify(action));
    });
  }
});
