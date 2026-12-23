// The component of the scene (D-320 to D-322, D-551, D-552) on jsdom through
// tests/view/page-document.mjs (D-264): the still picture and the sentence where the canvas does not
// show the scene, the place the host puts the canvas into, the page elements over it and the grey of
// the pause. The host is one the case drives, except where the real one is named. jsdom lays nothing
// out and draws nothing, so the look is read in the browser (D-88).
import { assert, inAct, withPage } from "./page-document.mjs";
import { gameStylesheetText } from "./game-stylesheets.mjs";
import { test } from "node:test";
import { newGame } from "../../dist/browser/sim/game.js";
import { createSceneHost } from "../../dist/browser/view/scene-host.js";
import { BADGE_AT, STILL, fakeHost, mounted } from "./scene-view-fixture.mjs";
import { doing, waiting, withRun } from "./scene-timeline-fixture.mjs";
import { completeRevelation } from "../sim/understanding-fixture.mjs";

const STYLES = gameStylesheetText();
const GATHER_STICK = { kind: "gather", resource: "stick" };
const SENTENCE = "Nie da się teraz pokazać animacji, ale gra działa dalej.";
const CONDITIONS = ["drawn", "waiting", "not-drawn"];

const gathering = () => doing(GATHER_STICK);
const paused = () => ({ ...gathering(), paused: true });
const STANDINGS = {
  going: gathering,
  paused,
  discovery: () => ({
    ...paused(),
    discovery: completeRevelation({ actions: ["wander"] }),
  }),
  dead: () => withRun(gathering(), { death: { minute: 4, cause: "cold" } }),
  completed: () => withRun(gathering(), { completion: { minute: 4 } }),
};

const one = (parent, selector) => {
  const found = parent.querySelectorAll(selector);
  assert.equal(found.length, 1, `exactly one ${selector}`);
  return found[0];
};
const none = (parent, selector) =>
  assert.equal(parent.querySelectorAll(selector).length, 0, `no ${selector}`);

/** A property of an element as the game's stylesheets, laid on its page, give it. */
function computed(element, property) {
  const { document, getComputedStyle } = element.ownerDocument.defaultView;
  if (!document.querySelector("style[data-test-styles]")) {
    const style = document.createElement("style");
    style.setAttribute("data-test-styles", "");
    style.textContent = STYLES;
    document.head.append(style);
  }
  return getComputedStyle(element).getPropertyValue(property);
}

/** The filter the game's stylesheets give an element; "" where they give none. */
function filterOf(element) {
  const filter = computed(element, "filter");
  return filter === "none" ? "" : filter;
}

// Catches a root that loses a mark the bar „Teraz” and the stylesheet read, or that is read by
// assistive technology, in any of the three conditions of the place.
test("the root keeps its class, is hidden from assistive technology and marks how the scene stands, in every condition", async () => {
  await withPage(async (page) => {
    for (const condition of CONDITIONS)
      for (const [standing, make] of Object.entries(STANDINGS)) {
        const { scene } = await mounted(page, make(), fakeHost(condition));
        assert.ok(scene().classList.contains("scene"), condition);
        assert.equal(scene().getAttribute("aria-hidden"), "true", condition);
        assert.equal(scene().getAttribute("data-standing"), standing);
      }
  });
});

// Catches an empty place while the pictures load, a sentence that flashes then, a sentence hidden
// from a screen reader, page elements or a grey left over the still picture, and a still picture
// left once the scene is drawn.
test("the still picture stands alone while the scene waits, with the sentence under it where it cannot be drawn, and goes once it is drawn", async () => {
  // decision: D-551 "Where the browser cannot draw the scene, or stops being able to during a map run, the map run goes on, and in the place of the scene stands a still picture of the scene's forest with nothing laid over it, and under it, on a solid background, a sentence that the animation cannot be shown now and that the game still works."
  // decision: D-552 "Until the pictures of the scene have loaded, the still picture of the forest that D-551 gives stands in the place of the scene, with no sentence under it."
  await withPage(async (page) => {
    const flight = { x: 100, y: 90, href: "/icons/grab.svg", opacity: 1 };
    const fake = fakeHost("waiting", { ...BADGE_AT, flight });
    const { container, scene } = await mounted(page, paused(), fake);
    const alone = (sentence) => {
      const picture = one(scene(), "img");
      assert.equal(picture.getAttribute("src"), STILL);
      assert.equal(picture.getAttribute("alt"), "");
      assert.equal(picture.getAttribute("decoding"), "sync");
      none(scene(), ".scene-badge");
      none(scene(), ".scene-flight-plaque");
      for (const element of [scene(), ...scene().querySelectorAll("*")])
        assert.equal(filterOf(element), "", element.className);
      assert.equal(container.textContent, sentence);
    };
    alone("");

    await fake.condition("not-drawn");
    alone(SENTENCE);
    const note = one(container, "p");
    assert.equal(note.closest("[aria-hidden]"), null);
    assert.equal(note.previousElementSibling, scene(), "under the picture");

    await fake.condition("drawn");
    none(scene(), "img");
    none(container, "p");
    one(scene(), ".scene-badge");
  });
});

// Catches a reading passed to the host while rendering, before the place is in the page, one passed
// again at a redraw of the same reading, and a place the component puts anything into or leaves
// attached after it is gone.
test("the host gets an empty place in the page and each reading, after the component is in the page", async () => {
  await withPage(async (page) => {
    const state = gathering();
    const events = [{ kind: "mapRunStarted", minute: 0 }];
    const { draw, fake, scene, container } = await mounted(page, state);
    const [attach] = fake.calls.filter((call) => call.kind === "attach");
    assert.equal(attach.connected, true);
    assert.equal(attach.place.childNodes.length, 0);
    assert.ok(scene().contains(attach.place));
    const reads = () => fake.calls.filter((call) => call.kind === "read");
    assert.equal(reads().length, 1);
    assert.equal(reads()[0].state, state);
    assert.ok(
      fake.calls.indexOf(attach) < fake.calls.indexOf(reads()[0]),
      "the place first",
    );

    await draw(state);
    assert.equal(reads().length, 1, "the same reading again");
    const next = paused();
    await draw(next, events);
    assert.equal(reads().length, 2);
    assert.equal(reads()[1].state, next);
    assert.equal(reads()[1].events, events);

    await draw(newGame());
    assert.equal(container.childElementCount, 0, "no map run, no scene");
    assert.ok(fake.calls.some((call) => call.kind === "detach"));
  });
});

// The real host with a drawing side that records: catches a component that does not work with it,
// such as a place that goes away or a canvas that lies on the still picture.
test("with the real host the canvas takes the place of the still picture once the pictures have come", async () => {
  await withPage(async (page) => {
    const requests = [];
    const quiet = { value: () => false, watch: () => () => {} };
    const host = createSceneHost({
      createCanvas() {
        const canvas = page.document.createElement("canvas");
        canvas.getContext = () => ({});
        return canvas;
      },
      openStage: () => ({ draw() {}, release() {} }),
      readLook: () => null,
      loadPicture: (href) =>
        new Promise((resolve) => requests.push(() => resolve(href))),
      later() {},
      now: () => 1000,
      requestFrame: () => 1,
      cancelFrame() {},
      reducedMotion: quiet,
      tabInFront: { ...quiet, value: () => true },
      density: { ...quiet, value: () => 1 },
      sizeOf: () => ({ width: 672, height: 304 }),
      watchPlace: () => () => {},
    });
    host.enter();
    const { scene } = await mounted(page, gathering(), { host });
    one(scene(), "img");
    none(scene(), "canvas");

    await inAct(async () => {
      for (const answer of requests) answer();
      await new Promise((resolve) => setImmediate(resolve));
    });
    one(scene(), "canvas");
    none(scene(), "img");
    one(scene(), ".scene-badge");
  });
});

// Catches a badge with another icon than the action's, or a bar that does not show its progress.
test("the badge over the character holds the icon of the action as a mask and a fill as long as the progress", async () => {
  // decision: D-43 "None is `0`, a percentage, a size in `fr`, `vw` or `vh`, a keyword such as `transparent`, `currentColor`, `inherit` or `none`, a screen-width threshold of an `@media` rule, the geometry of the terrain drawing or of the scene computed in TypeScript, the frames and positions of a sprite, the `width` and `height` attributes of an image, a layout dimension — a width or height with its minimum and maximum, or the sizes of the columns of a layout grid — or the content of an icon file in `assets/icons/`, which is drawn as a mask and takes its colour from the text beside it or, where no text stands beside it — on the plaque of the icon flying to the mage and in the drawing of the map among them — from `text-strong`"
  // decision: D-320 "Over the mage's head stands a badge"
  // decision: D-291 "Each action has one icon, which stands for it in a program rule's row, in its cell of the pick, over the mage's head, in the rows „Teraz” and „Potem” under the scene and on the screen Wiedza, above its name on a tile and beside its name in its card; an action with a target shows the icon of the action, never one of its target"
  await withPage(async (page) => {
    const state = {
      ...withRun(gathering(), { minute: 4 }),
      realMsCarry: 500,
    };
    const { scene } = await mounted(page, state);
    const badge = one(scene(), ".scene-badge-carrier .scene-badge");
    assert.equal(
      one(badge, ".icon-mask").style.getPropertyValue("--icon"),
      'url("/icons/grab.svg")',
    );
    // Midway: 4 minutes and 0.5 of one, of 10.
    const fill = one(badge, ".scene-badge-bar .scene-badge-fill");
    assert.equal(fill.style.getPropertyValue("--progress"), "0.45");

    const other = await mounted(page, doing({ kind: "explore" }));
    assert.equal(
      one(other.scene(), ".scene-badge .icon-mask").style.getPropertyValue(
        "--icon",
      ),
      'url("/icons/binoculars.svg")',
    );
  });
});

// Catches a badge drawn where the action has none, though the last frame still gives it a place.
test("no badge while waiting, in combat, after a death and after a completion", async () => {
  // decision: D-320 "While the character waits no icon, no words and no bar stand there"
  // decision: D-322 "In the three moments in which time stands still, a discovery, a death and a completion, the scene plays an effect once"
  await withPage(async (page) => {
    const states = [
      waiting(),
      withRun(gathering(), { current: null }),
      STANDINGS.dead(),
      STANDINGS.completed(),
    ];
    for (const state of states)
      none((await mounted(page, state)).scene(), ".scene-badge");
  });
});

// Catches a badge, a flying icon or a plaque placed in pixels or away from the place the frame of the
// canvas gives, an opacity left out, and page elements in the wrong order. A frame is 336 × 152 scene
// pixels; the carrier is as wide as the frame, so its middle stands at the badge's point.
test("the page elements stand at the places of the frame last drawn, as percentages: the flying icon, the plaques, then the badge", async () => {
  // decision: D-322 "In the three moments in which time stands still, a discovery, a death and a completion, the scene plays an effect once"
  // decision: D-365 "The icon on its plaque stands in `text-strong`, a role of the kind text, though it is no text and no text stands beside it, the role the icon in the badge over the mage's head takes too (D-320)."
  await withPage(async (page) => {
    const fake = fakeHost("drawn", {
      badge: { x: 84, y: 76 },
      flight: { x: 168, y: 38, href: "/icons/a.svg", opacity: 0.5 },
      plaques: [
        { x: 33.6, y: 15.2, href: "/icons/b.svg", opacity: 0.25 },
        { x: 67.2, y: 30.4, href: "/icons/c.svg", opacity: 1 },
      ],
    });
    const { scene } = await mounted(page, gathering(), fake);
    const elements = () => [
      ...scene().querySelectorAll(
        ".scene-flight-plaque, .scene-discovery-plaque, .scene-badge-carrier",
      ),
    ];
    const read = () =>
      elements().map((element) => [
        element.className,
        element.style.left,
        element.style.top,
        element.style.opacity,
        element.querySelector(".icon-mask").style.getPropertyValue("--icon"),
      ]);
    assert.deepEqual(read(), [
      ["scene-flight-plaque", "50%", "25%", "0.5", 'url("/icons/a.svg")'],
      ["scene-discovery-plaque", "10%", "10%", "0.25", 'url("/icons/b.svg")'],
      ["scene-discovery-plaque", "20%", "20%", "1", 'url("/icons/c.svg")'],
      ["scene-badge-carrier", "-25%", "50%", "", 'url("/icons/grab.svg")'],
    ]);
    assert.equal(
      computed(one(scene(), ".scene-flight-plaque .icon-mask"), "color"),
      "var(--text-strong)",
    );

    await fake.show({ badge: { x: 252, y: 76 }, flight: null, plaques: [] });
    assert.deepEqual(read(), [
      ["scene-badge-carrier", "25%", "50%", "", 'url("/icons/grab.svg")'],
    ]);

    await fake.show(null);
    assert.equal(elements().length, 0, "before the first frame of a game");
  });
});

// Catches a bar that carries the fill of the action before it, or one rebuilt at each reading.
test("a new action's bar is a bar of its own, after „Restart” too, and one action's bar stays the same from reading to reading", async () => {
  // decision: D-320 "Over the mage's head stands a badge"
  await withPage(async (page) => {
    const from = (startMinute) =>
      withRun(gathering(), {
        current: {
          ...gathering().run.current,
          startMinute,
          endMinute: startMinute + 10,
        },
        minute: startMinute + 9,
      });
    const { draw, scene } = await mounted(page, from(0));
    const fill = () => one(scene(), ".scene-badge-fill");
    const first = fill();
    await draw({ ...from(0), realMsCarry: 500 });
    assert.equal(fill(), first);

    await draw(from(10));
    const second = fill();
    assert.notEqual(second, first);

    await draw(from(10), [{ kind: "mapRunStarted", minute: 0 }]);
    assert.notEqual(fill(), second, "after „Restart”");
  });
});

// Catches a pause that leaves the canvas or a page element in colour, or a grey on any other stop.
test("the player's pause greys the canvas and the page elements by one filter, and no other stop greys them", async () => {
  // decision: D-322 "While the player's pause holds a map run"
  // decision: D-122 "A band in the role `discovery` above the program names what was discovered and the program rule the game wrote, the discoveries of one game minute in one band, with „Wznów”, whose „Wznów” goes on as the „Wznów” of the header does, and it stands until the player goes on, the scene keeping its colours"
  await withPage(async (page) => {
    for (const [standing, make] of Object.entries(STANDINGS)) {
      const fake = fakeHost();
      const { scene } = await mounted(page, make(), fake);
      const [attach] = fake.calls.filter((call) => call.kind === "attach");
      const greyed = [scene(), ...scene().querySelectorAll("*")].filter(
        (element) => filterOf(element) !== "",
      );
      if (standing !== "paused") {
        assert.equal(greyed.length, 0, standing);
        continue;
      }
      assert.equal(greyed.length, 1, "one filter");
      assert.equal(filterOf(greyed[0]), "grayscale(1) brightness(0.5)");
      assert.ok(greyed[0].contains(attach.place));
      assert.ok(greyed[0].contains(one(scene(), ".scene-badge")));
    }
  });
});

// Catches text on the scene other than the badge's words, a stop for the keyboard, and a click that
// does something.
test("the scene is a picture: no text but the badge's, nothing the keyboard reaches, a click does nothing", async () => {
  // decision: D-321 "The scene is a picture, not a control"
  // decision: D-272 "A picture of the game stands behind the login card"
  await withPage(async (page) => {
    const flight = { x: 100, y: 90, href: "/icons/grab.svg", opacity: 1 };
    for (const condition of CONDITIONS) {
      const fake = fakeHost(condition, { ...BADGE_AT, flight });
      const { scene, container } = await mounted(page, gathering(), fake);
      const words =
        scene().querySelector(".scene-badge-words")?.textContent ?? "";
      assert.equal(scene().textContent, words);
      const parts = [scene(), ...scene().querySelectorAll("*")];
      for (const element of parts) {
        assert.equal(element.getAttribute("tabindex"), null);
        assert.equal(element.getAttribute("title"), null);
        assert.ok(
          !element.matches(
            "a, button, input, select, textarea, [contenteditable]",
          ),
        );
      }
      const before = container.innerHTML;
      const calls = fake.calls.length;
      for (const element of parts)
        await inAct(() =>
          element.dispatchEvent(
            new page.window.MouseEvent("click", { bubbles: true }),
          ),
        );
      assert.equal(container.innerHTML, before);
      assert.equal(fake.calls.length, calls);
    }
  });
});
