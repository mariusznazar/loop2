// The scene (D-316 to D-322, D-272, D-43, D-04) on jsdom through tests/view/page-document.mjs
// (D-264): the parts it draws in each way it stands, the badge over the mage, the fire absent,
// burning and extinguished, the greys, that it is a picture nothing in which the keyboard reaches or
// a click moves, and of its motion what jsdom can show — where the mage stands at once and where it
// walks, the place kept where it stays, the stops that hold every animation, the bar of a new action,
// and the elements a redraw keeps. jsdom runs no animation: the motion itself, the beat and reduced
// motion are read from a stream of frames in the browser (D-417, D-88). Every comparison is of plain
// data or of a handful of words (D-268).
import { assert, inAct, withPage } from "./page-document.mjs";
import { gameStylesheetText } from "./game-stylesheets.mjs";
import { test } from "node:test";
import { createElement } from "react";
import { createRoot } from "react-dom/client";
import {
  createCharacter,
  newGame,
  restart,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { createChronicle } from "../../dist/browser/view/chronicle.js";
import { createRunScreen } from "../../dist/browser/view/run-screen.js";
import { Scene } from "../../dist/browser/view/scene.js";
import { programFromRules } from "../sim/program-fixture.mjs";
import {
  newKnowingGame,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";

// The text of the game's stylesheets as the page links them, in their cascade order (D-421).
const STYLES = gameStylesheetText();
const SENT = { mapId: "forest", characterId: 1 };
const ALWAYS = { kind: "always" };
const GATHER_STICK = { kind: "gather", resource: "stick" };
const NO_UNDERSTANDING_ITEMS = {
  trees: [],
  actions: [],
  conditions: [],
  items: [],
  creatures: [],
};
const WAITING = {
  activity: { kind: "wait" },
  startMinute: 0,
  endMinute: 10,
  stepTo: null,
};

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

/** An action picked as the current activity from minute 0 to minute 10 of the map run. */
const current = (action) => ({
  activity: { kind: "rule", ruleId: 1, action },
  startMinute: 0,
  endMinute: 10,
  stepTo: null,
});

/** The sent state doing the action, at the start of the action. */
const doing = (action, patch = {}) =>
  withRun(sent(), { current: current(action), ...patch });

/** The sent state with a campfire on the character's tile that has this many minutes left. */
const withFire = (minutesLeft, state = sent()) =>
  withRun(state, { campfires: [{ at: state.run.character.at, minutesLeft }] });

/** Draws the scene of a state at its one size, 672 × 304, and returns its element. */
async function drawn({ document }, state) {
  const container = document.createElement("div");
  document.body.append(container);
  const root = createRoot(container);
  await inAct(() =>
    root.render(createElement(Scene, { state, width: 672, height: 304 })),
  );
  const scene = container.firstElementChild;
  assert.ok(scene, "the scene stands in the page");
  return scene;
}

const one = (scene, selector) => {
  const found = scene.querySelectorAll(selector);
  assert.equal(found.length, 1, `exactly one ${selector}`);
  return found[0];
};
const near = (text, expected, message) => {
  assert.match(text, /^-?[\d.]+%$/, message);
  assert.ok(
    Math.abs(Number.parseFloat(text) - expected) < 0.001,
    `${message}: expected ${expected}%, got ${text}`,
  );
};

/** Whether a place (left, top, width, height as percentages of the frame) is the one given. */
function placedAt(element, [left, top, width, height], name) {
  near(element.style.left, left, `${name} left`);
  near(element.style.top, top, `${name} top`);
  near(element.style.width, width, `${name} width`);
  near(element.style.height, height, `${name} height`);
}

/** The picture of a sheet, or of the element that holds one: its file, its alt and its frames. */
const sheetOf = (element) => {
  const sheet = element.classList.contains("scene-sheet")
    ? element
    : one(element, ".scene-sheet");
  const image = one(sheet, "img");
  return {
    src: image.getAttribute("src"),
    alt: image.getAttribute("alt"),
    frames: sheet.style.getPropertyValue("--frames"),
  };
};

// Catches a scene that leaves out a part of D-316 (the background, the props, the mage), or draws a
// part from another file. The mage holds its idle sheet and its run sheet, which it shows on a walk
// (D-319).
test("a scene going on draws the background, the three props and the mage with its idle and run sheets, and no fire", async () => {
  // decision: D-316 "Sticks, the berry bush and moss always stand in the scene"
  await withPage(async (page) => {
    const scene = await drawn(page, doing(GATHER_STICK));
    assert.equal(scene.className, "scene");
    assert.equal(scene.getAttribute("data-standing"), "going");

    const background = one(scene, ".scene-background");
    assert.equal(background.getAttribute("src"), "/sprites/forest-scene.png");
    assert.equal(background.getAttribute("alt"), "");
    assert.equal(background.getAttribute("width"), "672");
    assert.equal(background.getAttribute("height"), "304");

    const props = [...scene.querySelectorAll(".scene-prop")];
    assert.deepEqual(
      props.map((prop) => prop.getAttribute("data-resource")),
      ["stick", "berry", "moss"],
    );
    assert.deepEqual(props.map(sheetOf), [
      { src: "/sprites/sticks.png", alt: "", frames: "1" },
      { src: "/sprites/berry-bush.png", alt: "", frames: "1" },
      { src: "/sprites/moss.png", alt: "", frames: "1" },
    ]);

    const mage = one(scene, ".scene-mage");
    const figure = one(mage, ".scene-mage-sprite");
    assert.deepEqual(sheetOf(one(figure, ".scene-mage-idle")), {
      src: "/sprites/mage-idle.png",
      alt: "",
      frames: "4",
    });
    assert.deepEqual(sheetOf(one(figure, ".scene-mage-run")), {
      src: "/sprites/mage-run.png",
      alt: "",
      frames: "6",
    });
    assert.equal(scene.querySelector(".scene-fire"), null, "no fire");
  });
});

// Catches a prop or the mage drawn at a place other than the data's, in percentages of the frame
// (336 × 152 pixels), so that the picture is right at its one size.
test("the props and the mage stand at the places of the data, as percentages of the frame", async () => {
  // decision: D-318 "The mage walks to the place its current action leads it to"
  await withPage(async (page) => {
    const scene = await drawn(page, doing(GATHER_STICK));
    const prop = (resource) =>
      one(scene, `.scene-prop[data-resource="${resource}"]`);
    placedAt(prop("stick"), [23.8095, 78.2895, 6.5476, 8.5526], "sticks");
    placedAt(prop("berry"), [75, 62.5, 8.631, 17.7632], "berry bush");
    placedAt(prop("moss"), [11.9048, 78.2895, 3.5714, 5.9211], "moss");
    // At the sticks the mage stands at 42, its feet on the line 136.
    placedAt(
      one(scene, ".scene-mage"),
      [12.5, 47.3684, 19.0476, 42.1053],
      "mage",
    );
  });
});

// Catches a mage that stands at the same place whatever it does, or one that has no place where it
// stays at a first draw, which has no previous reading: there it stands in the clearing.
test("the mage stands where the activity leads it: the sticks, the fire, the right edge, the clearing", async () => {
  // decision: D-318 "The mage walks to the place its current action leads it to"
  await withPage(async (page) => {
    const leftOf = async (state) =>
      (await drawn(page, state)).querySelector(".scene-mage").style.left;
    near(await leftOf(doing(GATHER_STICK)), 12.5, "sticks 42");
    near(
      await leftOf(doing({ kind: "gather", resource: "berry" })),
      66.6667,
      "berry 224",
    );
    near(await leftOf(doing({ kind: "craftCampfire" })), 23.8095, "fire 80");
    near(await leftOf(doing({ kind: "explore" })), 81.8452, "right edge 275");
    near(
      await leftOf(withRun(sent(), { current: WAITING })),
      42.8571,
      "clearing 144",
    );
    near(
      await leftOf(withRun(sent(), { current: null })),
      42.8571,
      "combat: no place yet",
    );
  });
});

// Catches a badge that is missing, has another icon or a bar of another length than the progress,
// or whose icon is not the mask of the stylesheet's action icon.
test("the badge over the mage holds the icon of the action as a mask and a fill as long as the progress", async () => {
  // decision: D-43 "None is `0`, a percentage, a size in `fr`, `vw` or `vh`, a keyword such as `transparent`, `currentColor`, `inherit` or `none`, a screen-width threshold of an `@media` rule, the geometry of the terrain drawing or of the scene computed in TypeScript, the frames and positions of a sprite, the `width` and `height` attributes of an image, a layout dimension — a width or height with its minimum and maximum, or the sizes of the columns of a layout grid — or the content of an icon file in `assets/icons/`, which is drawn as a mask and takes its colour from the text beside it or, where no text stands beside it — on the plaque of the icon flying to the mage and in the drawing of the map among them — from `text-strong`"
  // decision: D-320 "Over the mage's head stands a badge"
  // decision: D-291 "Each action has one icon, which stands for it in a program rule's row, in its cell of the pick, over the mage's head, in the rows „Teraz” and „Potem” under the scene and beside the action on the screen Wiedza; an action with a target shows the icon of the action, never one of its target"
  await withPage(async (page) => {
    const state = {
      ...withRun(sent(), { current: current(GATHER_STICK), minute: 4 }),
      realMsCarry: 500,
    };
    const scene = await drawn(page, state);
    const badge = one(scene, ".scene-badge-carrier .scene-badge");
    const icon = one(badge, ".icon-mask");
    assert.equal(
      icon.style.getPropertyValue("--icon"),
      'url("/icons/grab.svg")',
    );
    const fill = one(badge, ".scene-badge-bar .scene-badge-fill");
    // Midway: 4 minutes and 0.5 of one, of 10.
    near(
      `${Number(fill.style.getPropertyValue("--progress")) * 100}%`,
      45,
      "fill",
    );

    const other = await drawn(page, doing({ kind: "explore" }));
    assert.equal(
      one(other, ".scene-badge .icon-mask").style.getPropertyValue("--icon"),
      'url("/icons/binoculars.svg")',
    );
    assert.equal(
      one(other, ".scene-badge-fill").style.getPropertyValue("--progress"),
      "0",
    );
  });
});

// Catches a sign over the head while waiting, in combat or after an end of the map run.
test("no badge while waiting, in combat, after a death and after a completion", async () => {
  // decision: D-320 "While the character waits no icon, no words and no bar stand there"
  // decision: D-322 "In the three moments in which time stands still, a discovery, a death and a completion, the scene plays an effect once"
  await withPage(async (page) => {
    const none = async (state, name) =>
      assert.equal(
        (await drawn(page, state)).querySelector(".scene-badge"),
        null,
        name,
      );
    await none(withRun(sent(), { current: WAITING }), "waiting");
    await none(withRun(sent(), { current: null }), "combat");
    await none(
      doing(GATHER_STICK, { death: { minute: 4, cause: "cold" } }),
      "death",
    );
    await none(
      doing(GATHER_STICK, { completion: { minute: 4 } }),
      "completion",
    );
  });
});

// Catches a fire that stands off the character's tile, one that is not the same picture when out, or
// one that is not marked out.
test("the fire is absent without a campfire on the tile, burning with minutes left and the same picture extinguished", async () => {
  // decision: D-316 "Sticks, the berry bush and moss always stand in the scene"
  await withPage(async (page) => {
    const elsewhere = withRun(sent(), {
      campfires: [{ at: { q: 99, r: 99 }, minutesLeft: 5 }],
    });
    assert.equal(
      (await drawn(page, elsewhere)).querySelector(".scene-fire"),
      null,
    );

    const burning = one(await drawn(page, withFire(42)), ".scene-fire");
    const out = one(await drawn(page, withFire(0)), ".scene-fire");
    assert.equal(burning.getAttribute("data-burning"), "true");
    assert.equal(out.getAttribute("data-burning"), "false");
    assert.deepEqual(sheetOf(burning), {
      src: "/sprites/fire.png",
      alt: "",
      frames: "4",
    });
    assert.deepEqual(sheetOf(out), sheetOf(burning), "the same picture");
    for (const fire of [burning, out]) {
      placedAt(fire, [36.9048, 65.7895, 9.5238, 21.0526], "fire");
    }
  });
});

/** The five ways the scene stands, as a state each. */
const STANDINGS = {
  going: () => ({ ...doing(GATHER_STICK), paused: false, discovery: null }),
  paused: () => ({ ...doing(GATHER_STICK), paused: true, discovery: null }),
  discovery: () => ({
    ...doing(GATHER_STICK),
    paused: true,
    discovery: NO_UNDERSTANDING_ITEMS,
  }),
  dead: () =>
    withRun(
      { ...sent(), paused: false },
      { death: { minute: 4, cause: "cold" } },
    ),
  completed: () =>
    withRun({ ...sent(), paused: false }, { completion: { minute: 4 } }),
};

// Catches a standing the scene does not mark, which the stylesheet's greys and the stops of the motion read.
test("the scene marks how it stands: going, paused, at a discovery, dead, completed", async () => {
  await withPage(async (page) => {
    for (const [standing, make] of Object.entries(STANDINGS)) {
      const scene = await drawn(page, make());
      assert.equal(scene.getAttribute("data-standing"), standing);
    }
  });
});

/**
 * A property of an element as the game's stylesheets, laid on its page, give it. jsdom reads no rule
 * inside an `@media` rule of a feature, so this shows what the scene does under any setting of motion.
 */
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

/** The greys of D-322 as the stylesheet gives them. */
function filterOf(element) {
  const filter = computed(element, "filter");
  return filter === "none" ? "" : filter;
}

// Catches a pause that leaves the scene in colour, a discovery that greys it, a death that greys the
// whole scene instead of the mage, a completion that greys the mage, and an extinguished fire left
// in colour. The two values are those D-322 and D-316 give.
test("the greys: the whole scene at the player's pause, the mage after a death, the extinguished fire; every other stop in colour", async () => {
  // decision: D-122 "A band in the role `discovery` above the program names what was discovered and the program rule the game wrote, the discoveries of one game minute in one band, with „Wznów”, whose „Wznów” goes on as the „Wznów” of the header does, and it stands until the player goes on, the scene keeping its colours"
  // decision: D-316 "Sticks, the berry bush and moss always stand in the scene"
  // decision: D-322 "While the player's pause holds a map run, the scene is greyed"
  // decision: D-322 "In the three moments in which time stands still, a discovery, a death and a completion, the scene plays an effect once"
  await withPage(async (page) => {
    const PAUSE = "grayscale(1) brightness(0.5)";
    const OUT = "grayscale(1) brightness(0.55)";
    const mage = (scene) => one(scene, ".scene-mage-sprite");
    const going = await drawn(page, STANDINGS.going());
    assert.equal(filterOf(going), "");
    assert.equal(filterOf(mage(going)), "");

    const paused = await drawn(page, STANDINGS.paused());
    assert.equal(filterOf(paused), PAUSE);

    const discovery = await drawn(page, STANDINGS.discovery());
    assert.equal(filterOf(discovery), "", "a discovery keeps its colours");
    assert.equal(filterOf(mage(discovery)), "");

    const dead = await drawn(page, STANDINGS.dead());
    assert.equal(filterOf(dead), "", "a death does not grey the whole scene");
    assert.equal(filterOf(mage(dead)), OUT);

    const completed = await drawn(page, STANDINGS.completed());
    assert.equal(filterOf(completed), "");
    assert.equal(filterOf(mage(completed)), "", "the mage stands in colour");

    assert.equal(
      filterOf(one(await drawn(page, withFire(42)), ".scene-fire")),
      "",
    );
    assert.equal(
      filterOf(one(await drawn(page, withFire(0)), ".scene-fire")),
      OUT,
    );
  });
});

// Catches a scene read by assistive technology, with text on it or a stop for the keyboard.
test("the scene is a picture: hidden from assistive technology, no text, nothing the keyboard reaches", async () => {
  // decision: D-321 "The scene is a picture, not a control"
  // decision: D-272 "A picture of the game stands behind the login card"
  // decision: D-320 "Over the mage's head stands a badge on a solid `panel` background, never an icon, a word or a bar straight on the picture of the forest, holding the icon of the current action (D-291), beside it the action and its target, such as „Zbierz · patyk”, or the action alone where it has no target, such as „Eksploruj”, both in `text-strong`"
  await withPage(async (page) => {
    const states = [
      doing(GATHER_STICK),
      withFire(42, doing(GATHER_STICK)),
      withRun(sent(), { current: WAITING }),
    ];
    for (const state of states) {
      const scene = await drawn(page, state);
      assert.equal(scene.getAttribute("aria-hidden"), "true");
      // The words of the badge over the mage's head are the one text the scene holds (D-320).
      const words =
        scene.querySelector(".scene-badge-words")?.textContent ?? "";
      assert.equal(scene.textContent, words, "no text on it but the badge's");
      for (const element of [scene, ...scene.querySelectorAll("*")]) {
        assert.equal(element.getAttribute("tabindex"), null, element.className);
        assert.equal(element.getAttribute("title"), null, element.className);
        assert.ok(
          !element.matches(
            "a, button, input, select, textarea, [contenteditable]",
          ),
          `${element.nodeName} is no control`,
        );
      }
      for (const image of scene.querySelectorAll("img")) {
        assert.equal(image.getAttribute("alt"), "");
      }
    }
  });
});

// Catches the old Loop's pause by a click on the scene (D-321): a click on any part of it calls no
// control of the screen and changes nothing the page shows.
test("a click on the scene, on any part of it, does nothing", async () => {
  // decision: D-321 "The scene is a picture, not a control"
  await withPage(async ({ window, document, root }) => {
    const asked = [];
    const controls = {
      togglePause: () => asked.push("togglePause"),
      setPace: () => asked.push("setPace"),
      restart: () => asked.push("restart"),
      end: () => asked.push("end"),
    };
    const panel = {
      element: document.createElement("div"),
      update: () => {},
    };
    const state = withFire(42, doing(GATHER_STICK));
    const screen = await inAct(() =>
      createRunScreen(panel, controls, createChronicle(state)),
    );
    root.append(screen.element);
    await inAct(() => screen.update(state, state.run, []));

    const scene = one(screen.element, ".scene");
    const before = screen.element.innerHTML;
    for (const part of [scene, ...scene.querySelectorAll("*")]) {
      await inAct(() =>
        part.dispatchEvent(
          new window.MouseEvent("click", { bubbles: true, cancelable: true }),
        ),
      );
    }
    assert.deepEqual(asked, []);
    assert.equal(screen.element.innerHTML, before);
  });
});

// A game without a map run draws no scene.
test("a game with no map run draws no scene", async () => {
  await withPage(async ({ document }) => {
    const container = document.createElement("div");
    document.body.append(container);
    const root = createRoot(container);
    await inAct(() =>
      root.render(
        createElement(Scene, {
          state: newGame(),
          width: 672,
          height: 304,
        }),
      ),
    );
    assert.equal(container.childElementCount, 0);
  });
});

// --- motion (D-319) -----------------------------------------------------------------------------

/**
 * A scene mounted once and drawn again at each state given, with the events of the simulation call
 * that returned it, as the screen draws it at each reading of the clock.
 */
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

/** The sent state doing the action from `startMinute`, for ten minutes, at `minute`. */
const doingFrom = (action, startMinute, minute = startMinute) =>
  withRun(sent(), {
    current: { ...current(action), startMinute, endMinute: startMinute + 10 },
    minute,
  });

/** The events of an ordinary change of activity at `minute`, as a game minute returns them. */
const changed = (action, minute) => [
  {
    kind: "activityFinished",
    minute,
    activity: { kind: "rule", ruleId: 1, action: GATHER_STICK },
  },
  {
    kind: "activityStarted",
    minute,
    activity: { kind: "rule", ruleId: 1, action },
    stepTo: null,
  },
];

/** How the mage stands: its left edge, whether it walks, the offset it walks from and its facing. */
const standingOf = (mage) => ({
  left: mage.style.left,
  walking: mage.hasAttribute("data-walking"),
  from: mage.style.getPropertyValue("--walk-start"),
  facing: mage.getAttribute("data-facing"),
});

// D-319. Catches a mage that walks in from somewhere at the scene's first draw, after a load
// included, instead of standing at its place at once.
test("at its first draw, after a load included, the mage stands at its place at once, with no walk", async () => {
  // decision: D-319 "At the start of a map run, after „Restart”, after a load"
  await withPage(async (page) => {
    const { mage } = await mounted(page, doing({ kind: "explore" }));
    const placed = standingOf(mage());
    near(placed.left, 81.8452, "right edge 275");
    assert.equal(placed.walking, false, "no walk");
    assert.equal(placed.from, "", "no place it walks from");
  });
});

// D-319. Catches a mage that jumps to its next place at an ordinary change of activity, walks
// from another place than the one it stands at, or faces away from the way it walks. The offset the
// walk starts from is a percentage of the mage's own frame of 64 pixels: from 42 to 275 it starts
// 233 pixels to the left, -364.0625 %.
test("at an ordinary change of activity the mage walks from where it stands to its next place, facing the way it walks", async () => {
  // decision: D-318 "The mage walks to the place its current action leads it to"
  await withPage(async (page) => {
    const { draw, mage } = await mounted(page, doingFrom(GATHER_STICK, 0));
    await draw(
      doingFrom({ kind: "explore" }, 10),
      changed({ kind: "explore" }, 10),
    );
    const there = standingOf(mage());
    near(there.left, 81.8452, "heading to the right edge 275");
    assert.deepEqual(
      { walking: there.walking, from: there.from, facing: there.facing },
      { walking: true, from: "-364.0625%", facing: "right" },
    );

    await draw(doingFrom(GATHER_STICK, 30), changed(GATHER_STICK, 30));
    const back = standingOf(mage());
    near(back.left, 12.5, "heading back to the sticks 42");
    assert.deepEqual(
      { walking: back.walking, from: back.from, facing: back.facing },
      { walking: true, from: "364.0625%", facing: "left" },
    );
  });
});

// D-319, the glossary's map run restart. Catches a mage that walks across the scene at the
// start of a map run or after „Restart”: the event `mapRunStarted` the simulation returned places it
// at once, where the same state read without that event is an ordinary change and a walk.
test("at „Restart”, the event of a map run started, the mage stands at its place at once, crossing nothing", async () => {
  // decision: D-319 "At the start of a map run, after „Restart”, after a load"
  // decision: D-316 "The scene draws the character, its campfire"
  await withPage(async (page) => {
    const before = doingFrom({ kind: "gather", resource: "berry" }, 0, 4);
    const restarted = restart(before);
    assert.ok(
      restarted.events.some((event) => event.kind === "mapRunStarted"),
      "precondition: „Restart” returns the event of a map run started",
    );
    assert.equal(
      restarted.state.run.current.activity.action.kind,
      "explore",
      "precondition: the restarted map run explores at once",
    );

    const started = await mounted(page, before);
    await started.draw(restarted.state, restarted.events);
    const placed = standingOf(started.mage());
    near(placed.left, 81.8452, "the right edge 275");
    assert.equal(placed.walking, false, "no walk at the start of a map run");

    const read = await mounted(page, before);
    await read.draw(restarted.state, []);
    assert.equal(
      standingOf(read.mage()).walking,
      true,
      "the same state without the event is an ordinary change",
    );
  });
});

// D-318, D-04 (the scene's previous reading). Catches a mage that goes to the clearing, or anywhere,
// where its activity leaves it standing: „Zjedz”, combat and a death keep the place it had.
test("where the activity leaves the mage standing, it keeps the place of the previous reading, in combat and after a death too", async () => {
  // decision: D-318 "Where its action leads nowhere"
  // decision: D-316 "The scene draws the character, its campfire"
  await withPage(async (page) => {
    const berry = { kind: "gather", resource: "berry" };
    const { draw, mage } = await mounted(page, doingFrom(berry, 0));
    near(mage().style.left, 66.6667, "precondition: at the berry bush 224");
    const states = {
      eating: doingFrom({ kind: "eat", item: "berry" }, 10),
      combat: withRun(sent(), { current: null, minute: 20 }),
      dead: withRun(doingFrom(berry, 30), {
        death: { minute: 31, cause: "cold" },
      }),
    };
    for (const [name, state] of Object.entries(states)) {
      await draw(state);
      const kept = standingOf(mage());
      near(kept.left, 66.6667, `${name}: the berry bush kept`);
      assert.equal(kept.walking, false, `${name}: no walk`);
    }
  });
});

// D-318, D-319. Catches a mage that, on a walk cut by an action that leads nowhere, runs on to the
// place of the walk before, instead of standing where its walk has brought it. jsdom runs no
// animation, so the offset CSS has reached is given to the mage's element: -100% of its own frame
// of 64 pixels, so that the walk from the sticks (42) to the right edge (275) has brought it to
// 275 - 64 = 211, which is 62.7976 % of the frame of 336 pixels.
test("a walk cut by an action that leads nowhere stops the mage where it has reached, and the place it was walking to is not reached", async () => {
  // decision: D-318 "Where its action leads nowhere"
  // decision: D-319 "A target that changes on the way turns the mage from the place it has reached"
  await withPage(async (page) => {
    const { window } = page;
    const own = window.getComputedStyle;
    window.getComputedStyle = (element, ...rest) => {
      const style = own.call(window, element, ...rest);
      if (!element.matches(".scene-mage[data-walking]")) return style;
      return {
        getPropertyValue: (name) =>
          name === "translate" ? "-100%" : style.getPropertyValue(name),
      };
    };
    try {
      const states = {
        eating: doingFrom({ kind: "eat", item: "berry" }, 10),
        "lighting a stick": doingFrom({ kind: "lightItem", item: "stick" }, 10),
        combat: withRun(sent(), { current: null, minute: 10 }),
        "gathering fibre": doingFrom(GATHER_FIBER, 10),
        "patrolling for fibre": doingFrom(
          { kind: "patrol", resource: "fiber" },
          10,
        ),
      };
      for (const [name, state] of Object.entries(states)) {
        const { draw, mage } = await mounted(page, doingFrom(GATHER_STICK, 0));
        await draw(
          doingFrom({ kind: "explore" }, 5),
          changed({ kind: "explore" }, 5),
        );
        const walking = standingOf(mage());
        assert.equal(walking.walking, true, `${name}: precondition: it walks`);
        near(walking.left, 81.8452, `${name}: precondition: to the edge 275`);

        await draw(state, changed(state.run.current?.activity.action, 10));
        const stopped = standingOf(mage());
        near(stopped.left, 62.7976, `${name}: where the walk had brought it`);
        assert.equal(stopped.walking, false, `${name}: no walk`);
        assert.equal(stopped.from, "", `${name}: no place it walks from`);
      }
    } finally {
      window.getComputedStyle = own;
    }
  });
});

// D-322. Catches a stop that leaves an animation of the scene running: the frames of
// the mage's sheets, the fire's or the mage's walk, at the player's pause, a discovery, a death or a
// completion; and a scene going on whose animations stand.
test("every stop holds every animation of the scene where it is, and a scene going on runs them", async () => {
  // decision: D-322 "While the player's pause holds a map run, the scene is greyed"
  // decision: D-322 "In the three moments in which time stands still, a discovery, a death and a completion, the scene plays an effect once"
  await withPage(async (page) => {
    const animated = (scene) => [
      ["mage", one(scene, ".scene-mage")],
      ["idle frames", one(scene, ".scene-mage-idle img")],
      ["run frames", one(scene, ".scene-mage-run img")],
      ["run sheet", one(scene, ".scene-mage-run")],
      ["idle sheet", one(scene, ".scene-mage-idle")],
      ["fire frames", one(scene, ".scene-fire img")],
      ["badge's carrier", one(scene, ".scene-badge-carrier")],
      ["tint of the light", one(scene, ".scene-tint")],
    ];
    for (const [standing, make] of Object.entries(STANDINGS)) {
      const scene = await drawn(page, withFire(42, make()));
      assert.equal(scene.getAttribute("data-standing"), standing);
      for (const [name, element] of animated(scene)) {
        const state = computed(element, "animation-play-state");
        if (standing === "going")
          assert.notEqual(state, "paused", `${standing}: ${name}`);
        else assert.equal(state, "paused", `${standing}: ${name}`);
      }
    }
  });
});

// D-320. Catches a bar that runs back from the last action's fill to the next
// action's — the same action again at the same place, where the mage does not walk, and the first
// action after „Restart”, which starts at the same minute 0 as the last — and a bar rebuilt at every
// reading, which could not fill smoothly from one reading to the next.
test("a new action's bar starts empty as a bar of its own, and one action's bar stays the same bar from reading to reading", async () => {
  // decision: D-320 "Over the mage's head stands a badge"
  await withPage(async (page) => {
    const fill = (scene) => one(scene, ".scene-badge-fill");
    const progress = (element) =>
      Number(element.style.getPropertyValue("--progress"));
    const { draw, scene } = await mounted(page, doingFrom(GATHER_STICK, 0, 9));
    const first = fill(scene());
    near(`${progress(first) * 100}%`, 90, "precondition: nine minutes of ten");

    await draw({ ...doingFrom(GATHER_STICK, 0, 9), realMsCarry: 500 });
    assert.equal(fill(scene()), first, "the same action, the same bar");
    near(`${progress(first) * 100}%`, 95, "it fills on");

    await draw(doingFrom(GATHER_STICK, 10), changed(GATHER_STICK, 10));
    assert.equal(
      one(scene(), ".scene-mage").hasAttribute("data-walking"),
      false,
      "precondition: the same place, no walk",
    );
    const next = fill(scene());
    assert.notEqual(next, first, "a new action, a bar of its own");
    assert.equal(progress(next), 0, "empty");

    const restarted = restart(doingFrom(GATHER_STICK, 0, 9));
    const again = await mounted(page, doingFrom(GATHER_STICK, 0, 9));
    const last = fill(again.scene());
    await again.draw(restarted.state, restarted.events);
    assert.equal(
      restarted.state.run.current.startMinute,
      0,
      "precondition: the first action after „Restart” starts at minute 0",
    );
    assert.notEqual(
      fill(again.scene()),
      last,
      "after „Restart” a bar of its own",
    );
  });
});

// D-03's accepted risk: the screen redraws five times a second, and a rebuilt element restarts its
// CSS animations, so the figure would shake. Catches a redraw that rebuilds an element running an
// animation — the mage, its sheets and their pictures, the fire's — or starts a walk where the place
// is the same.
test("a redraw at each reading of the clock keeps every element that runs an animation and starts no walk", async () => {
  await withPage(async (page) => {
    const reading = (minute) =>
      withFire(42, {
        ...doingFrom(GATHER_STICK, 0, minute),
        realMsCarry: 200 * minute,
      });
    const { draw, scene } = await mounted(page, reading(1));
    const parts = () =>
      [
        ".scene-mage",
        ".scene-mage-sprite",
        ".scene-mage-idle",
        ".scene-mage-idle img",
        ".scene-mage-run",
        ".scene-mage-run img",
        ".scene-fire",
        ".scene-fire img",
        ".scene-badge-fill",
      ].map((selector) => one(scene(), selector));
    const before = parts();
    for (const minute of [2, 3, 4]) {
      await draw(reading(minute));
      const now = parts();
      before.forEach((element, index) =>
        assert.equal(now[index], element, `minute ${minute}: element ${index}`),
      );
      assert.equal(
        one(scene(), ".scene-mage").hasAttribute("data-walking"),
        false,
      );
    }
  });
});

// The wiring through run-screen.tsx and world-area.tsx (D-04, D-319). Catches a screen that
// does not hand the events of its update to the scene, so the mage walks across the scene at
// „Restart”.
test("the screen of a map run hands the events of each update to the scene", async () => {
  // decision: D-319 "At the start of a map run, after „Restart”, after a load"
  await withPage(async ({ document, root }) => {
    const controls = {
      togglePause: () => {},
      setPace: () => {},
      restart: () => {},
      end: () => {},
    };
    const panel = () => ({
      element: document.createElement("div"),
      update: () => {},
    });
    const before = doingFrom({ kind: "gather", resource: "berry" }, 0, 4);
    const restarted = restart(before);
    const mageAfter = async (events) => {
      const screen = await inAct(() =>
        createRunScreen(panel(), controls, createChronicle(before)),
      );
      root.append(screen.element);
      await inAct(() => screen.update(before, before.run, []));
      await inAct(() =>
        screen.update(restarted.state, restarted.state.run, events),
      );
      return standingOf(one(screen.element, ".scene-mage"));
    };
    assert.equal((await mageAfter(restarted.events)).walking, false);
    assert.equal((await mageAfter([])).walking, true);
  });
});

// --- the gathering as a spectacle (D-364, D-365, D-366) --------------------

const GATHER_FIBER = { kind: "gather", resource: "fiber" };
const PATROL_STICK = { kind: "patrol", resource: "stick" };

/** The state with `count` pieces of the resource in the character's backpack. */
const carrying = (state, item, count) =>
  withRun(state, {
    character: {
      ...state.run.character,
      backpack: { ...state.run.character.backpack, [item]: count },
    },
  });

/** The events of the end of an activity, as a game minute returns them. */
const ended = (action, minute = 10) => ({
  kind: "activityFinished",
  minute,
  activity: { kind: "rule", ruleId: 1, action },
});

/**
 * A scene that has drawn a gathering of the action with `before` pieces carried, then draws the same
 * map run again with `after` pieces and the events given, as the screen draws a reading that carries
 * the end of the gathering.
 */
async function reading(
  page,
  action,
  { before, after, events, patch = {}, next = action },
) {
  const item = action.resource;
  const mountedScene = await mounted(
    page,
    carrying(doingFrom(action, 0, 9), item, before),
  );
  await mountedScene.draw(
    carrying({ ...doingFrom(next, 10, 10), ...patch }, item, after),
    events,
  );
  return mountedScene;
}

/**
 * Fires the end of an element's animation. A browser fires `animationend`; React reads the name it
 * finds the page's style object able to prefix when it loads, which on jsdom, whose style object
 * holds the prefixed property, is `webkitAnimationEnd`, so the page gets both.
 */
function endAnimation(element) {
  const { Event } = element.ownerDocument.defaultView;
  for (const name of ["animationend", "webkitAnimationEnd"])
    element.dispatchEvent(new Event(name, { bubbles: true }));
}

const effectsOf = (scene) => [...scene.querySelectorAll(".scene-effect")];

// D-364. Catches a mage that stands through the gathering, one that bends at „Zbierz” only, or
// at a target with a prop only, and one that bends where it does something else.
test("the mage bends while it gathers, „Zbierz” and „Obchód”, fibre included, and stands otherwise", async () => {
  // decision: D-364 "While the mage gathers"
  // decision: D-364 "Bending is a continuing occupation of the character"
  // decision: D-317 "What the character does through an action"
  await withPage(async (page) => {
    for (const action of [GATHER_STICK, GATHER_FIBER, PATROL_STICK]) {
      const scene = await drawn(page, doing(action));
      assert.ok(
        one(scene, ".scene-mage").hasAttribute("data-bending"),
        action.kind + " " + action.resource,
      );
    }
    for (const state of [
      doing({ kind: "explore" }),
      doing({ kind: "eat", item: "berry" }),
      withRun(sent(), { current: WAITING }),
      withRun(doing(GATHER_STICK), { death: { minute: 3, cause: "cold" } }),
      withRun(doing(GATHER_STICK), { completion: { minute: 3 } }),
    ]) {
      const scene = await drawn(page, state);
      assert.equal(
        one(scene, ".scene-mage").hasAttribute("data-bending"),
        false,
      );
    }
  });
});

// D-364. Catches a bend sheet that is another file or has another frame count than the data's, and
// a stylesheet that shows the idle sheet with the bend, or the bend sheet while the mage does not bend.
test("the mage's bend sheet is the data's file, shown in place of the idle sheet while it bends and hidden otherwise", async () => {
  // decision: D-364 "While the mage gathers"
  await withPage(async (page) => {
    const gathering = await drawn(page, doing(GATHER_STICK));
    const bend = one(gathering, ".scene-mage-bend");
    assert.deepEqual(sheetOf(bend), {
      src: "/sprites/mage-bend.png",
      alt: "",
      frames: "4",
    });
    assert.equal(computed(bend, "display"), "block");
    assert.equal(
      computed(one(gathering, ".scene-mage-idle"), "display"),
      "none",
    );

    const exploring = await drawn(page, doing({ kind: "explore" }));
    assert.equal(
      computed(one(exploring, ".scene-mage-bend"), "display"),
      "none",
    );
    assert.notEqual(
      computed(one(exploring, ".scene-mage-idle"), "display"),
      "none",
    );
  });
});

// D-364. Catches a mage that bends with its back to the prop: it walks left to the sticks, so its
// figure is mirrored, and the bend sheet, whose frames reach right, must not be.
test("a mage that walked left to the sticks bends facing right, toward them", async () => {
  // decision: D-364 "It faces the prop of what it gathers"
  await withPage(async (page) => {
    const { draw, mage } = await mounted(
      page,
      doingFrom({ kind: "explore" }, 0),
    );
    await draw(doingFrom(GATHER_STICK, 10), changed(GATHER_STICK, 10));
    assert.equal(mage().getAttribute("data-facing"), "left", "precondition");
    const sprite = one(mage(), ".scene-mage-sprite");
    assert.equal(computed(sprite, "transform"), "scaleX(-1)");
    assert.equal(
      computed(one(mage(), ".scene-mage-bend"), "transform"),
      "scaleX(-1)",
      "turned back inside the mirrored figure",
    );
  });
});

// D-365, D-04. Catches an end of gathering that shows no flight, a flight of another icon than
// the resource's, or one that comes without the backpack having gained a piece.
test("a gathering that ends with a piece more in the backpack sends the icon of the resource flying, on a plaque", async () => {
  // decision: D-43 "None is `0`, a percentage, a size in `fr`, `vw` or `vh`, a keyword such as `transparent`, `currentColor`, `inherit` or `none`, a screen-width threshold of an `@media` rule, the geometry of the terrain drawing or of the scene computed in TypeScript, the frames and positions of a sprite, the `width` and `height` attributes of an image, a layout dimension — a width or height with its minimum and maximum, or the sizes of the columns of a layout grid — or the content of an icon file in `assets/icons/`, which is drawn as a mask and takes its colour from the text beside it or, where no text stands beside it — on the plaque of the icon flying to the mage and in the drawing of the map among them — from `text-strong`"
  // decision: D-365 "When a gathering ends with a piece more in the backpack"
  // decision: D-365 "The icon on its plaque stands in `text-strong`, a role of the kind text, though it is no text and no text stands beside it, the role the icon in the badge over the mage's head takes too (D-320)."
  // decision: D-317 "An effect of an ordinary event is a short sign of one event"
  await withPage(async (page) => {
    const { scene } = await reading(page, GATHER_STICK, {
      before: 0,
      after: 1,
      events: [ended(GATHER_STICK)],
    });
    const found = effectsOf(scene());
    assert.equal(found.length, 1);
    assert.ok(found[0].classList.contains("scene-flight"));
    assert.equal(scene().querySelectorAll(".scene-dust").length, 0);
    const icon = one(found[0], ".scene-flight-plaque .icon-mask");
    assert.equal(
      icon.style.getPropertyValue("--icon"),
      'url("/icons/wood-stick.svg")',
    );
    assert.equal(
      found[0].querySelector("img"),
      null,
      "the icon is a mask, not a picture of its file",
    );
    assert.equal(
      computed(icon, "color"),
      "var(--text-strong)",
      "no text stands beside it: text-strong (D-365, D-43)",
    );
    assert.equal(found[0].textContent, "", "no text");
    // It lands on the mage's body: the mage's frame at 42 plus 32, the line 136 less 18, as
    // percentages of 336 × 152 pixels.
    const plaque = one(found[0], ".scene-flight-plaque");
    near(plaque.style.left, (74 / 336) * 100, "lands at x 74");
    near(plaque.style.top, (118 / 152) * 100, "lands at y 118");
    // It starts at the middle of the sticks, 91 and 125.5, which is 17 pixels right of the landing
    // and 7.5 below it.
    near(
      found[0].style.getPropertyValue("--from-x"),
      (17 / 336) * 100,
      "from x",
    );
    near(
      found[0].style.getPropertyValue("--from-y"),
      (7.5 / 152) * 100,
      "from y",
    );
  });
});

// D-365. Catches a flight at „Obchód” that carries one icon per piece, or none for the whole result.
test("„Obchód” sends one icon for its whole result, however many pieces it brought", async () => {
  // decision: D-365 "A resource with no prop sends it from under the mage's feet"
  await withPage(async (page) => {
    const { scene } = await reading(page, PATROL_STICK, {
      before: 0,
      after: 7,
      events: [ended(PATROL_STICK)],
    });
    assert.equal(scene().querySelectorAll(".scene-flight").length, 1);
    assert.equal(
      scene().querySelectorAll(".scene-flight-plaque .icon-mask").length,
      1,
    );
  });
});

// D-365. Catches a flight of the fibre that starts at a prop it has none of, or at the mage's head.
test("the fibre's icon flies up from under the mage's feet, where it has no prop", async () => {
  // decision: D-365 "A resource with no prop sends it from under the mage's feet"
  await withPage(async (page) => {
    const { scene } = await reading(page, GATHER_FIBER, {
      before: 0,
      after: 1,
      events: [ended(GATHER_FIBER)],
    });
    const flight = one(scene(), ".scene-flight");
    assert.equal(
      one(flight, ".scene-flight-plaque .icon-mask").style.getPropertyValue(
        "--icon",
      ),
      'url("/icons/flax.svg")',
    );
    // The mage stands where it did, in the clearing at 144 (its body at 176); the feet are 3 above the
    // line, 133, and the body 118: the icon starts 15 pixels below where it lands.
    assert.equal(
      flight.style.getPropertyValue("--from-x"),
      "0%",
      "straight up",
    );
    near(flight.style.getPropertyValue("--from-y"), (15 / 152) * 100, "from y");
  });
});

// D-366, D-66. Catches a miss that shows no dust, dust where the backpack gained a piece, dust at
// „Obchód”, which never misses, and dust at another place than the prop's.
test("„Zbierz” that ends with no new piece puts a cloud of dust at the prop, and no icon flies", async () => {
  // decision: D-366 "When „Zbierz” ends with no piece more in the backpack"
  // decision: D-365 "When a gathering ends with a piece more in the backpack"
  await withPage(async (page) => {
    const { scene } = await reading(page, GATHER_STICK, {
      before: 2,
      after: 2,
      events: [ended(GATHER_STICK)],
    });
    const found = effectsOf(scene());
    assert.equal(found.length, 1);
    assert.ok(found[0].classList.contains("scene-dust"));
    assert.equal(scene().querySelectorAll(".scene-flight").length, 0);
    assert.deepEqual(sheetOf(found[0]), {
      src: "/sprites/dust.png",
      alt: "",
      frames: "8",
    });
    // Its 16 × 16 frame is centred on the sticks (80 + 11 = 91), 83 from the left, with its bottom at
    // the line 132 and 2 below it.
    placedAt(
      found[0],
      [(83 / 336) * 100, (118 / 152) * 100, (16 / 336) * 100, (16 / 152) * 100],
      "dust",
    );
  });
});

test("a missed „Zbierz” of the fibre puts the cloud under the mage's feet", async () => {
  // decision: D-366 "When „Zbierz” ends with no piece more in the backpack"
  await withPage(async (page) => {
    const { scene } = await reading(page, GATHER_FIBER, {
      before: 0,
      after: 0,
      events: [ended(GATHER_FIBER)],
    });
    const dust = one(scene(), ".scene-dust");
    // Centred on the mage's body at 176, so 168 from the left, its bottom at the ground line 136 + 2.
    placedAt(
      dust,
      [
        (168 / 336) * 100,
        (122 / 152) * 100,
        (16 / 336) * 100,
        (16 / 152) * 100,
      ],
      "dust",
    );
  });
});

test("an „Obchód” that brought nothing shows no effect", async () => {
  // decision: D-365 "When a gathering ends with a piece more in the backpack"
  await withPage(async (page) => {
    const { scene } = await reading(page, PATROL_STICK, {
      before: 3,
      after: 3,
      events: [ended(PATROL_STICK)],
    });
    assert.equal(effectsOf(scene()).length, 0);
  });
});

// D-367, D-317. Catches an effect that comes with no end of a gathering, from a first draw, or from
// a reading that carries two ends, which are overdue; and one at the start of a map run.
test("no effect without exactly one end of a gathering in a reading that has a previous reading", async () => {
  // decision: D-367 "The scene shows an effect of the end of a gathering"
  // decision: D-367 "Any other reading starts none"
  // decision: D-317 "An effect of an ordinary event is a short sign of one event"
  await withPage(async (page) => {
    // A reading with no end of a gathering: the backpack grew, nothing finished.
    const none = await reading(page, GATHER_STICK, {
      before: 0,
      after: 1,
      events: [],
    });
    assert.equal(effectsOf(none.scene()).length, 0);

    // The end of another action.
    const eating = await reading(page, GATHER_STICK, {
      before: 0,
      after: 1,
      events: [ended({ kind: "eat", item: "berry" })],
    });
    assert.equal(effectsOf(eating.scene()).length, 0);

    // Two ends in one reading, as after a catch-up: both overdue.
    const two = await reading(page, GATHER_STICK, {
      before: 0,
      after: 2,
      events: [ended(GATHER_STICK, 8), ended(GATHER_STICK, 10)],
    });
    assert.equal(effectsOf(two.scene()).length, 0);

    // A map run started in the same reading has no previous reading of its own.
    const started = await reading(page, GATHER_STICK, {
      before: 0,
      after: 1,
      events: [{ kind: "mapRunStarted", seed: 1 }, ended(GATHER_STICK)],
    });
    assert.equal(effectsOf(started.scene()).length, 0);

    // The first draw has no previous reading.
    const first = await mounted(
      page,
      carrying(doingFrom(GATHER_STICK, 10, 10), "stick", 1),
      [ended(GATHER_STICK)],
    );
    assert.equal(effectsOf(first.scene()).length, 0);
  });
});

// D-322, D-317. Catches an effect started at a stop, which would stand frozen over a discovery, and
// an effect already running that does not stand still with the rest of the scene at the pause.
test("an effect whose turn comes at a stop is dropped, and one running stands still with the scene at a stop", async () => {
  // decision: D-367 "Any other reading starts none"
  // decision: D-317 "An effect of an ordinary event is a short sign of one event"
  // decision: D-322 "While the player's pause holds a map run, the scene is greyed"
  await withPage(async (page) => {
    const atDiscovery = await reading(page, GATHER_STICK, {
      before: 0,
      after: 1,
      events: [ended(GATHER_STICK)],
      patch: {},
    });
    assert.equal(effectsOf(atDiscovery.scene()).length, 1, "precondition");

    const stopped = await mounted(
      page,
      carrying(doingFrom(GATHER_STICK, 0, 9), "stick", 0),
    );
    await stopped.draw(
      {
        ...carrying(doingFrom(GATHER_STICK, 10, 10), "stick", 1),
        paused: true,
        discovery: NO_UNDERSTANDING_ITEMS,
      },
      [ended(GATHER_STICK)],
    );
    assert.equal(
      effectsOf(stopped.scene()).length,
      0,
      "dropped at a discovery",
    );

    // The pause comes while the effect runs: the effect stays and its animation is held.
    await atDiscovery.draw({
      ...carrying(doingFrom(GATHER_STICK, 10, 10), "stick", 1),
      paused: true,
    });
    const [held] = effectsOf(atDiscovery.scene());
    assert.ok(held, "the effect stays through the pause");
    assert.equal(computed(held, "animation-play-state"), "paused");
    assert.equal(
      computed(one(held, ".scene-flight-plaque"), "animation-play-state"),
      "paused",
    );
  });
});

// D-317. Catches an effect that lasts longer than 300 ms or stays after its animation, and one that a
// redraw at the next reading of the clock starts over.
test("an effect lasts 300 ms, is dropped when its animation ends, and a redraw does not restart it", async () => {
  // decision: D-317 "An effect of an ordinary event is a short sign of one event"
  // decision: D-365 "When a gathering ends with a piece more in the backpack"
  // decision: D-367 "Any other reading starts none"
  await withPage(async (page) => {
    const { draw, scene } = await reading(page, GATHER_STICK, {
      before: 0,
      after: 1,
      events: [ended(GATHER_STICK)],
    });
    const [effect] = effectsOf(scene());
    assert.equal(computed(effect, "animation-duration"), "300ms");
    assert.equal(computed(effect, "animation-fill-mode"), "forwards");

    // The next reading of the clock, with no event, keeps the same element.
    await draw(carrying(doingFrom(GATHER_STICK, 10, 10), "stick", 1));
    assert.equal(effectsOf(scene())[0], effect, "the same element");

    // A child's animation ending is not the effect's end.
    await inAct(() => endAnimation(one(effect, ".scene-flight-plaque")));
    assert.equal(effectsOf(scene()).length, 1);

    await inAct(() => endAnimation(effect));
    assert.equal(effectsOf(scene()).length, 0, "gone after its animation");
  });
});

// D-317, „latest wins”. Catches a second effect that stands beside a running one, or one that the
// first's animation end removes.
test("a new effect takes the place of the one still running, and the old one's end does not remove it", async () => {
  // decision: D-367 "Any other reading starts none"
  await withPage(async (page) => {
    const { draw, scene } = await reading(page, GATHER_STICK, {
      before: 0,
      after: 1,
      events: [ended(GATHER_STICK)],
    });
    const [first] = effectsOf(scene());
    await draw(carrying(doingFrom(GATHER_STICK, 20, 20), "stick", 1), [
      ended(GATHER_STICK, 20),
    ]);
    const found = effectsOf(scene());
    assert.equal(found.length, 1);
    assert.ok(
      found[0].classList.contains("scene-dust"),
      "a miss follows the hit",
    );
    assert.notEqual(found[0], first);
  });
});

// D-317, D-322. Catches an effect left behind when the map run ends or restarts.
test("a map run started drops an effect still standing", async () => {
  // decision: D-367 "Any other reading starts none"
  await withPage(async (page) => {
    const { draw, scene } = await reading(page, GATHER_STICK, {
      before: 0,
      after: 1,
      events: [ended(GATHER_STICK)],
    });
    assert.equal(effectsOf(scene()).length, 1, "precondition");
    await draw(doingFrom(GATHER_STICK, 0, 0), [
      { kind: "mapRunStarted", seed: 2 },
    ]);
    assert.equal(effectsOf(scene()).length, 0);
  });
});

// D-367, D-365, D-366. Catches an effect placed by where the mage goes next instead of where it
// stood when the gathering ended: in the reading that carries the end the next action has started,
// and a walk to the right edge (275) or to the sticks (42) is no place the mage is at. The mage of
// every case stands at its place, which the first draw gives: the sticks 42, the bush 224, the
// clearing 144 for the fibre. Its body is 32 to the right of its frame's edge, its feet likewise.
test("an effect stands at the mage that gathered, though the next action walks elsewhere", async () => {
  // decision: D-367 "The scene shows an effect of the end of a gathering"
  // decision: D-365 "When a gathering ends with a piece more in the backpack"
  // decision: D-366 "When „Zbierz” ends with no piece more in the backpack"
  await withPage(async (page) => {
    const EXPLORE = { kind: "explore" };
    const ended = (action) => [
      {
        kind: "activityFinished",
        minute: 10,
        activity: { kind: "rule", ruleId: 1, action },
      },
      {
        kind: "activityStarted",
        minute: 10,
        activity: { kind: "rule", ruleId: 1, action: EXPLORE },
        stepTo: null,
      },
    ];
    // A hit at the sticks, the mage's frame at 42: the icon lands at 74 and starts at 91, 17 right of it.
    const stick = await reading(page, GATHER_STICK, {
      before: 0,
      after: 1,
      events: ended(GATHER_STICK),
      next: EXPLORE,
    });
    const flight = one(stick.scene(), ".scene-flight");
    near(
      one(flight, ".scene-flight-plaque").style.left,
      (74 / 336) * 100,
      "the icon lands at the sticks' mage, not at 307",
    );
    near(flight.style.getPropertyValue("--from-x"), (17 / 336) * 100, "from x");

    // A hit at the bush, the mage's frame at 224, then back to the sticks: lands at 256.
    const BERRY = { kind: "gather", resource: "berry" };
    const berry = await reading(page, BERRY, {
      before: 0,
      after: 1,
      events: ended(BERRY),
      next: GATHER_STICK,
    });
    near(
      one(berry.scene(), ".scene-flight-plaque").style.left,
      (256 / 336) * 100,
      "the icon lands at the bush's mage",
    );

    // A hit of the fibre at the clearing, the mage's frame at 144: starts under its feet at 176.
    const fibre = await reading(page, GATHER_FIBER, {
      before: 0,
      after: 1,
      events: ended(GATHER_FIBER),
      next: EXPLORE,
    });
    const fibreFlight = one(fibre.scene(), ".scene-flight");
    near(
      one(fibreFlight, ".scene-flight-plaque").style.left,
      (176 / 336) * 100,
      "lands at the mage of the clearing",
    );
    assert.equal(fibreFlight.style.getPropertyValue("--from-x"), "0%");

    // A miss of the fibre: the cloud under the mage's feet, 168 from the left, not at the edge.
    const missed = await reading(page, GATHER_FIBER, {
      before: 0,
      after: 0,
      events: ended(GATHER_FIBER),
      next: EXPLORE,
    });
    near(
      one(missed.scene(), ".scene-dust").style.left,
      (168 / 336) * 100,
      "the cloud under the feet of the mage that gathered",
    );

    // A miss at the sticks stands at the sticks whatever comes next.
    const sticks = await reading(page, GATHER_STICK, {
      before: 1,
      after: 1,
      events: ended(GATHER_STICK),
      next: EXPLORE,
    });
    near(
      one(sticks.scene(), ".scene-dust").style.left,
      (83 / 336) * 100,
      "the cloud at the sticks",
    );
  });
});

// D-364. Catches a mage that bends with its back to its prop: the moss lies to the
// mage's left, the sticks and the bush to its right. The bend sheet's frames reach right and the mage's
// figure is mirrored when it walked left, so the sheet is mirrored again where the two differ.
test("the bending mage faces its prop whatever way it walked: sticks and bush to the right, moss to the left", async () => {
  // decision: D-364 "It faces the prop of what it gathers"
  await withPage(async (page) => {
    const MOSS = { kind: "gather", resource: "moss" };
    const BERRY = { kind: "gather", resource: "berry" };
    const bendMirror = (mage) =>
      computed(one(mage, ".scene-mage-bend"), "transform") === "scaleX(-1)";
    const walked = async (from, to) => {
      const { draw, mage } = await mounted(page, doingFrom(from, 0));
      await draw(doingFrom(to, 10), changed(to, 10));
      return mage();
    };

    // From the clearing's side to the sticks and the moss the mage walks left: its figure is mirrored.
    const sticks = await walked({ kind: "explore" }, GATHER_STICK);
    assert.equal(sticks.getAttribute("data-facing"), "left", "precondition");
    assert.equal(sticks.getAttribute("data-bend-facing"), "right");
    assert.equal(
      bendMirror(sticks),
      true,
      "the sticks: turned back, facing right",
    );

    const moss = await walked({ kind: "explore" }, MOSS);
    assert.equal(moss.getAttribute("data-facing"), "left", "precondition");
    assert.equal(moss.getAttribute("data-bend-facing"), "left");
    assert.equal(
      bendMirror(moss),
      false,
      "the moss: left with the figure, not turned back",
    );

    // To the bush from the sticks the mage walks right: its figure is not mirrored.
    const berry = await walked(GATHER_STICK, BERRY);
    assert.equal(berry.getAttribute("data-facing"), "right", "precondition");
    assert.equal(berry.getAttribute("data-bend-facing"), "right");
    assert.equal(bendMirror(berry), false, "the bush: right with the figure");

    // Placed at the moss at once, as at a first draw, the mage faces right: the bend turns over to the left.
    const placed = (await mounted(page, doingFrom(MOSS, 0))).mage();
    assert.equal(placed.getAttribute("data-facing"), "right", "precondition");
    assert.equal(
      bendMirror(placed),
      true,
      "the moss at a first draw: turned over",
    );

    // The fibre has no prop: the mage bends as it faces, whichever way that is.
    for (const from of [{ kind: "explore" }, BERRY]) {
      const fibre = await walked(from, GATHER_FIBER);
      assert.equal(fibre.getAttribute("data-bend-facing"), null, "no prop");
      assert.equal(bendMirror(fibre), false, "the fibre: as the mage faces");
    }
  });
});

// --- the tint of the light, the smaller flame and the frost -------------------------------------

/** The sent state at a streak, a body temperature and a standing, the rest of the map run as sent. */
const lit = (
  { streak = 0, temperature = 37, ...patch } = {},
  standing = {},
) => ({
  ...doing(GATHER_STICK, {
    streak,
    body: { ...sent().run.body, temperature },
    ...patch,
  }),
  paused: false,
  discovery: null,
  ...standing,
});

/** The names of the scene's direct children, in the order they are painted, from the bottom. */
const layersOf = (scene) =>
  [...scene.children].map((element) => element.className.split(" ")[0]);

// D-315, D-372. Catches a tint that lies under the mage or over the badge, a frost under the tint, a
// flying icon with its plaque over the tint (D-315 puts under the tint everything the scene draws but
// the badge and the frost), and a badge still inside the mage's element, which is under the tint.
test("the layers: the tint over everything the scene draws, the flying icon and the dust included, the frost and the badge over it", async () => {
  // decision: D-315 "The background picture of the scene is in full light"
  // decision: D-315 "The layer lies over everything the scene draws"
  // decision: D-372 "The frost lies over the layer of the tint"
  await withPage(async (page) => {
    const state = withFire(42, lit({ streak: 100, temperature: 36 }));
    const scene = await drawn(page, state);
    assert.deepEqual(layersOf(scene), [
      "scene-background",
      "scene-prop",
      "scene-prop",
      "scene-prop",
      "scene-fire",
      "scene-mage",
      "scene-tint",
      "scene-frost",
      "scene-badge-carrier",
    ]);
    assert.equal(
      scene.querySelector(".scene-mage .scene-badge"),
      null,
      "the badge is not inside the mage's element",
    );

    // A cloud of dust lies under the tint and a flying icon on its plaque over it.
    const dust = await reading(
      page,
      { kind: "gather", resource: "stick" },
      {
        before: 1,
        after: 1,
        events: [ended({ kind: "gather", resource: "stick" })],
      },
    );
    const layers = layersOf(dust.scene());
    assert.ok(
      layers.indexOf("scene-effect") < layers.indexOf("scene-tint"),
      "dust under the tint",
    );
    const flight = await reading(
      page,
      { kind: "gather", resource: "stick" },
      {
        before: 1,
        after: 2,
        events: [ended({ kind: "gather", resource: "stick" })],
      },
    );
    const flying = layersOf(flight.scene());
    assert.ok(
      flying.indexOf("scene-effect") < flying.indexOf("scene-tint"),
      "the plaque of the icon under the tint",
    );
    assert.ok(
      flying.indexOf("scene-effect") > flying.indexOf("scene-mage"),
      "and over the mage it flies to",
    );
  });
});

// D-320. Catches a badge that does not walk with the mage, or stands at another place than over its
// head: its carrier has the mage's box and the mage's walk, on both elements together.
test("the badge's carrier stands where the mage stands and walks as it walks", async () => {
  // decision: D-320 "Over the mage's head stands a badge"
  await withPage(async (page) => {
    const { draw, scene } = await mounted(page, doingFrom(GATHER_STICK, 0));
    const both = () => [
      standingOf(one(scene(), ".scene-mage")),
      standingOf(one(scene(), ".scene-badge-carrier")),
    ];
    const [mage, carrier] = both();
    assert.equal(carrier.left, mage.left);
    assert.equal(carrier.walking, false);
    await draw(
      doingFrom({ kind: "explore" }, 10),
      changed({ kind: "explore" }, 10),
    );
    const [walkingMage, walkingCarrier] = both();
    assert.equal(walkingMage.walking, true, "precondition: the mage walks");
    assert.equal(walkingCarrier.walking, true);
    assert.equal(walkingCarrier.left, walkingMage.left);
    assert.equal(walkingCarrier.from, walkingMage.from);
    assert.equal(
      one(scene(), ".scene-badge-carrier").style.top,
      one(scene(), ".scene-mage").style.top,
    );
  });
});

const tintOf = (scene) => one(scene, ".scene-tint");
const tintValue = (scene) => tintOf(scene).style.getPropertyValue("--tint");

// D-316. Catches a tint that does not follow the streak evenly to 0.8 at the streak the condition
// asks for, one that goes on past it, and one that is full before the completion.
test("the tint goes from 0 at streak 0 to 0.8 at the required streak, stays there and is 1 only at a completion", async () => {
  // decision: D-316 "The tint of its light (D-315), never blue and never greying the scene as the pause does, follows the streak"
  await withPage(async (page) => {
    const at = async (state) => tintValue(await drawn(page, state));
    assert.equal(await at(lit({ streak: 0 })), "0");
    assert.equal(await at(lit({ streak: 120 })), "0.2");
    assert.equal(await at(lit({ streak: 240 })), "0.4");
    assert.equal(await at(lit({ streak: 480 })), "0.8");
    assert.equal(await at(lit({ streak: 700 })), "0.8");
    assert.equal(
      await at(lit({ streak: 480, completion: { minute: 480 } })),
      "1",
    );
  });
});

// D-316. Catches a loss that takes the tint back at once, a return that runs on a rise,
// and a return that restarts when the streak grows again.
test("a loss of the streak in the map run's course returns the tint to the cool one on a new element, and a rise runs no return", async () => {
  // decision: D-316 "A loss of the streak while the map run goes on takes the tint back to the cool one"
  await withPage(async (page) => {
    const { draw, scene } = await mounted(page, lit({ streak: 480 }));
    const first = tintOf(scene());
    assert.equal(tintValue(scene()), "0.8");
    assert.equal(first.hasAttribute("data-returning"), false);

    await draw(lit({ streak: 0 }));
    const back = tintOf(scene());
    assert.notEqual(back, first, "a return starts on an element of its own");
    assert.equal(back.hasAttribute("data-returning"), true);
    assert.equal(back.style.getPropertyValue("--tint-start"), "0.8");
    assert.equal(tintValue(scene()), "0");

    // The streak grows on while the return runs: the return is not restarted.
    await draw(lit({ streak: 24 }));
    assert.equal(tintOf(scene()), back);
    assert.equal(tintValue(scene()), "0.04");
    assert.equal(back.hasAttribute("data-returning"), true);

    // A return that ran to its end is over, so a scene shown anew does not run it again.
    await inAct(() => endAnimation(back));
    assert.equal(tintOf(scene()).hasAttribute("data-returning"), false);
    assert.equal(tintOf(scene()).style.getPropertyValue("--tint-start"), "");

    // A rise from standing runs no return.
    await draw(lit({ streak: 48 }));
    assert.equal(tintOf(scene()).hasAttribute("data-returning"), false);
    assert.equal(tintValue(scene()), "0.08");
  });
});

// D-316, D-322. Catches a pause that returns the tint while time stands: the
// loss in the pause shows no change, and the return runs where the scene goes on.
test("a loss of the streak in the player's pause or at a discovery returns the tint only where the scene goes on", async () => {
  // decision: D-316 "A loss of the streak while the map run goes on takes the tint back to the cool one"
  await withPage(async (page) => {
    for (const standing of [
      { paused: true },
      { paused: true, discovery: NO_UNDERSTANDING_ITEMS },
    ]) {
      const { draw, scene } = await mounted(page, lit({ streak: 480 }));
      const before = tintOf(scene());
      await draw(lit({ streak: 0 }, standing));
      assert.equal(tintOf(scene()), before, "the same layer, unchanged");
      assert.equal(tintValue(scene()), "0.8", "the tint it had");
      assert.equal(before.hasAttribute("data-returning"), false);

      await draw(lit({ streak: 0 }));
      assert.equal(tintOf(scene()).hasAttribute("data-returning"), true);
      assert.equal(
        tintOf(scene()).style.getPropertyValue("--tint-start"),
        "0.8",
      );
      assert.equal(tintValue(scene()), "0");
    }
  });
});

// D-316. Catches a death or a completion that runs a return, a „Restart” that runs one, and a
// first draw, a load included, that shows anything but where the streak puts the tint.
test("at a death, a completion, a map run started and a first draw the tint stands at once where the streak puts it", async () => {
  // decision: D-316 "A loss of the streak while the map run goes on takes the tint back to the cool one"
  await withPage(async (page) => {
    const standsAtOnce = (scene, value, name) => {
      assert.equal(tintValue(scene), value, name);
      assert.equal(tintOf(scene).hasAttribute("data-returning"), false, name);
    };

    const first = await drawn(page, lit({ streak: 300 }));
    standsAtOnce(first, "0.5", "first draw");

    const death = await mounted(page, lit({ streak: 480 }));
    await death.draw(lit({ streak: 0, death: { minute: 480, cause: "cold" } }));
    standsAtOnce(death.scene(), "0", "death");

    const completion = await mounted(page, lit({ streak: 479 }));
    await completion.draw(lit({ streak: 480, completion: { minute: 480 } }));
    standsAtOnce(completion.scene(), "1", "completion");

    const before = lit({ streak: 480 });
    const restarted = restart(before);
    const started = await mounted(page, before);
    await started.draw(restarted.state, restarted.events);
    standsAtOnce(started.scene(), "0", "a map run started");
    const read = await mounted(page, before);
    await read.draw(restarted.state, []);
    assert.equal(
      tintOf(read.scene()).hasAttribute("data-returning"),
      true,
      "the same state without the event is an ordinary loss",
    );
  });
});

// D-43. Catches a tint or a frost that reaches the stylesheet as anything but
// numbers from the state: the colour and the opacity are the stylesheet's, from the tokens.
test("the layer of the tint carries the number and no colour in its style", async () => {
  await withPage(async (page) => {
    const scene = await drawn(page, lit({ streak: 240, temperature: 36 }));
    const style = tintOf(scene).getAttribute("style");
    assert.match(style, /^--tint: 0\.4;?$/);
    assert.doesNotMatch(
      one(scene, ".scene-frost").getAttribute("style"),
      /#|rgb|hsl|oklch|color/i,
    );
  });
});

// D-372, D-271, D-349. Catches a frost at 37 °C, one that does not grow with the cold or has the wrong
// thickness at 36 °C and at 35 °C, and one that goes on below the chill or is built on another pixel
// than the scene's: a pixel is 1/336 of the frame's width and 1/152 of its height.
test("the frost is none at 37 °C, 8 pixels at 36 °C, the whole 16 at 35 °C and below, on the scene's pixel", async () => {
  // decision: D-372 "The scene shows frost on the edges of its frame"
  // decision: D-271 "CSS may draw in the scene layers"
  await withPage(async (page) => {
    const frostAt = async (temperature) => {
      const scene = await drawn(page, lit({ temperature }));
      return scene.querySelector(".scene-frost");
    };
    assert.equal(await frostAt(37), null);
    for (const [temperature, thickness] of [
      [36.5, "4"],
      [36, "8"],
      [35.5, "12"],
      [35, "16"],
      [34, "16"],
      [-20, "16"],
    ]) {
      const frost = await frostAt(temperature);
      assert.equal(
        frost.style.getPropertyValue("--frost"),
        thickness,
        `${temperature} °C`,
      );
    }
    const frost = await frostAt(36);
    assert.equal(frost.style.getPropertyValue("--pixel-x"), "0.297619%");
    assert.equal(frost.style.getPropertyValue("--pixel-y"), "0.657895%");
  });
});

// D-372. Catches a frost that stays when the body is warmed at the fire, and one that is drawn at once
// at its place with no change to run: its thickness is the state's, reading by reading.
test("warming at the fire takes the frost back, reading by reading", async () => {
  // decision: D-372 "The scene shows frost on the edges of its frame"
  await withPage(async (page) => {
    const { draw, scene } = await mounted(page, lit({ temperature: 35.5 }));
    const thickness = () =>
      scene().querySelector(".scene-frost")?.style.getPropertyValue("--frost");
    assert.equal(thickness(), "12");
    await draw(lit({ temperature: 36 }));
    assert.equal(thickness(), "8");
    await draw(lit({ temperature: 37 }));
    assert.equal(thickness(), undefined);
  });
});

// D-373, D-316. Catches a fire that shows the smaller flame too early or too late, the extinguished
// fire that takes it, and a smaller flame of another file or another frame count.
test("a burning fire shows the smaller flame in its last 20 minutes, the full one before and the extinguished fire always the full one", async () => {
  // decision: D-316 "Sticks, the berry bush and moss always stand in the scene"
  // decision: D-373 "A burning campfire in the scene shows its full flame"
  // decision: D-373 "An extinguished campfire stays as D-316 gives it"
  await withPage(async (page) => {
    const flame = async (minutesLeft) =>
      sheetOf(one(await drawn(page, withFire(minutesLeft)), ".scene-fire"));
    const FULL = { src: "/sprites/fire.png", alt: "", frames: "4" };
    const SMALL = { src: "/sprites/fire-small.png", alt: "", frames: "4" };
    assert.deepEqual(await flame(60), FULL);
    assert.deepEqual(await flame(21), FULL);
    assert.deepEqual(await flame(20), SMALL);
    assert.deepEqual(await flame(1), SMALL);
    assert.deepEqual(await flame(0), FULL, "the extinguished fire");
    const small = one(await drawn(page, withFire(5)), ".scene-fire");
    assert.equal(small.getAttribute("data-burning"), "true");
    placedAt(small, [36.9048, 65.7895, 9.5238, 21.0526], "the smaller flame");
  });
});

// D-373, the same beat. Catches a fire whose sheet is swapped on a new element, which would restart
// its frames and show a jump at the minute the flame grows small.
test("the fire's element stays the same when its flame turns small", async () => {
  // decision: D-373 "A burning campfire in the scene shows its full flame"
  await withPage(async (page) => {
    const { draw, scene } = await mounted(page, withFire(25));
    const fire = one(scene(), ".scene-fire");
    const frames = one(fire, "img");
    await draw(withFire(19));
    assert.equal(one(scene(), ".scene-fire"), fire);
    assert.equal(one(fire, "img"), frames);
    assert.equal(frames.getAttribute("src"), "/sprites/fire-small.png");
  });
});

// D-322. Catches a pause that leaves the tint or the frost out of its grey: they lie in the
// scene, so the pause's filter on the scene greys them with the rest.
test("the pause greys the tint and the frost with the whole scene, because they lie inside it", async () => {
  // decision: D-322 "While the player's pause holds a map run, the scene is greyed"
  await withPage(async (page) => {
    const scene = await drawn(
      page,
      lit({ streak: 240, temperature: 36 }, { paused: true }),
    );
    assert.equal(filterOf(scene), "grayscale(1) brightness(0.5)");
    for (const part of [tintOf(scene), one(scene, ".scene-frost")])
      assert.ok(scene.contains(part), part.className);
    assert.equal(filterOf(tintOf(scene)), "", "no second grey of its own");
  });
});

// --- the three moments in which time stands still (D-322) ---------

const dyingOf = (cause) =>
  withRun(
    { ...doing(GATHER_STICK), paused: false, discovery: null },
    { death: { minute: 4, cause } },
  );
const solved = () =>
  withRun(
    { ...doing(GATHER_STICK), paused: false, discovery: null },
    { completion: { minute: 4 } },
  );
const discoveredOf = (found) => ({
  ...doing({ kind: "explore" }),
  paused: true,
  discovery: { ...NO_UNDERSTANDING_ITEMS, ...found },
});
const going = () => doing({ kind: "explore" });
const DIED = { kind: "characterDied", minute: 4, cause: "cold" };
const SOLVED = { kind: "mapRunCompleted", minute: 4 };
const FOUND = (found) => ({
  kind: "discovered",
  minute: 4,
  ...NO_UNDERSTANDING_ITEMS,
  ...found,
});
const playing = (scene) => scene.hasAttribute("data-moment-playing");

/** A scene mounted on `from` and drawn again on `to` with the events of the call that led there. */
async function moment(page, from, to, events, onEffectEnd) {
  const container = page.document.createElement("div");
  page.document.body.append(container);
  const root = createRoot(container);
  const draw = (state, nextEvents = []) =>
    inAct(() =>
      root.render(
        createElement(Scene, {
          state,
          width: 672,
          height: 304,
          events: nextEvents,
          onEffectEnd,
        }),
      ),
    );
  await draw(from);
  await draw(to, events);
  return { draw, scene: () => one(container, ".scene") };
}

/** The element whose animation tells the scene that its moment's effect has ended. */
const master = (scene) => one(scene, ".scene-moment-master[data-moment-key]");

/** Fires `animationcancel`, which a browser fires on an animation whose element is hidden. */
function cancelAnimation(element) {
  const { Event } = element.ownerDocument.defaultView;
  element.dispatchEvent(new Event("animationcancel", { bubbles: true }));
}

// D-322. Catches a moment whose effect plays at the first draw of the scene, which is
// where a return to the screen, a reload and a load draw it: the scene must stand on the last image.
test("a scene drawn on a moment, as after a return to the screen, a reload or a load, plays no effect and stands on its last image", async () => {
  // decision: D-322 "Where the map run ends in the game minute of a discovery"
  // decision: D-317 "The three moments in which time stands still"
  await withPage(async (page) => {
    for (const [name, state] of [
      ["a discovery", discoveredOf({ actions: ["explore"] })],
      ["a death", dyingOf("cold")],
      ["a completion", solved()],
    ]) {
      const scene = await drawn(page, state);
      assert.ok(scene.hasAttribute("data-moment"), name);
      assert.equal(playing(scene), false, name);
    }
    const none = await drawn(page, solved());
    assert.equal(none.querySelectorAll(".scene-speck").length, 0, "no specks");
  });
});

// D-322, D-04. Catches an effect that does not play in the reading that brings the
// moment, one that plays at a reading with another call's events, and one that plays again at a redraw
// of the same state.
test("the effect plays in the reading whose events carry its moment, and not at a redraw of the same state", async () => {
  // decision: D-322 "Where the map run ends in the game minute of a discovery"
  // decision: D-316 "The scene draws the character, its campfire"
  await withPage(async (page) => {
    for (const [name, to, events, wrong] of [
      [
        "a discovery",
        discoveredOf({ actions: ["explore"] }),
        [FOUND({ actions: ["explore"] })],
        [DIED, SOLVED],
      ],
      ["a death", dyingOf("cold"), [DIED], [FOUND({}), SOLVED]],
      ["a completion", solved(), [SOLVED], [FOUND({}), DIED]],
    ]) {
      const read = await moment(page, going(), to, events);
      assert.ok(playing(read.scene()), `${name}: plays at its reading`);
      await read.draw(to, []);
      assert.ok(playing(read.scene()), `${name}: a redraw does not stop it`);
      const other = await moment(page, going(), to, wrong);
      assert.equal(
        playing(other.scene()),
        false,
        `${name}: the events of another moment start none`,
      );
    }
  });
});

// D-322. Catches an effect that never ends, which would keep the window shut, one that tells the end
// more than once, one that ends on the end of a part of it and not of its whole, and a scene hidden
// while the effect runs, which a browser cancels and fires no end for.
test("the end of an effect's own animation stands the scene on its last image and tells the screen once, as does the cancel of a hidden scene", async () => {
  // decision: D-322 "In the three moments in which time stands still, a discovery, a death and a completion, the scene plays an effect once"
  // decision: D-317 "The three moments in which time stands still"
  await withPage(async (page) => {
    for (const [name, to, events, ended] of [
      [
        "a discovery",
        discoveredOf({ actions: ["explore"] }),
        [FOUND({ actions: ["explore"] })],
        endAnimation,
      ],
      ["a death", dyingOf("cold"), [DIED], endAnimation],
      ["a completion", solved(), [SOLVED], endAnimation],
      [
        "a hidden discovery",
        discoveredOf({ actions: ["explore"] }),
        [FOUND({ actions: ["explore"] })],
        cancelAnimation,
      ],
      ["a hidden death", dyingOf("cold"), [DIED], cancelAnimation],
      ["a hidden completion", solved(), [SOLVED], cancelAnimation],
    ]) {
      let told = 0;
      const read = await moment(page, going(), to, events, () => (told += 1));
      assert.ok(playing(read.scene()), `${name}: precondition`);
      const parts = [...read.scene().querySelectorAll(".scene-moment-part")];
      const inner = parts.find((part) => !part.matches(".scene-moment-master"));
      if (inner !== undefined && ended === endAnimation) {
        await inAct(() => endAnimation(inner));
        assert.ok(
          playing(read.scene()),
          `${name}: a part's end is not the end`,
        );
        assert.equal(told, 0);
      }
      await inAct(() => ended(master(read.scene())));
      assert.equal(playing(read.scene()), false, `${name}: last image`);
      assert.equal(told, 1, `${name}: told the screen once`);
      const again = read
        .scene()
        .querySelector(".scene-moment-master[data-moment-key]");
      if (again !== null) await inAct(() => ended(again));
      assert.equal(told, 1, `${name}: told once, however often it ends`);
      await read.draw(to, []);
      assert.equal(playing(read.scene()), false, `${name}: not played afresh`);
    }
  });
});

/** Fires `animationcancel` on an element and on everything under it, as a browser does for a hidden subtree. */
function cancelWithin(element) {
  for (const part of [element, ...element.querySelectorAll("*")])
    cancelAnimation(part);
}

// D-317, D-367, D-316. Catches a flight, a cloud of dust, a wolf's run in, fall or run off and a return of
// the tint that the player cut by leaving the screen, whose animations a browser cancels while the screen
// is hidden and fires no end for: left standing, they play again from their start on the return, an effect
// overdue that D-317 drops and a return of 2 s run twice.
test("an effect or a return of the tint cut by leaving the screen is over as its animation's end makes it, and a scene shown again does not play it", async () => {
  // decision: D-317 "An effect of an ordinary event is a short sign of one event"
  // decision: D-316 "A loss of the streak while the map run goes on takes the tint back to the cool one"
  // decision: D-367 "Any other reading starts none, so that an effect overdue when its turn comes, one at a stop or in a reading that carries several ends, is dropped; an effect already running finishes, standing still while the scene does, unless the map run is left, the scene is hidden"
  await withPage(async (page) => {
    const afterTheCombat = async (outcome) => {
      const read = await mounted(page, inCombat());
      await read.draw(afterCombat(outcome), [OVER(outcome)]);
      return read;
    };
    const cases = [
      {
        name: "the flight of an icon",
        start: () =>
          reading(page, GATHER_STICK, {
            before: 0,
            after: 1,
            events: [ended(GATHER_STICK)],
          }),
        again: carrying(doingFrom(GATHER_STICK, 10, 10), "stick", 1),
        cut: ".scene-flight",
        standing: (scene) => scene.querySelector(".scene-flight") !== null,
      },
      {
        name: "the cloud of dust",
        start: () =>
          reading(page, GATHER_STICK, {
            before: 2,
            after: 2,
            events: [ended(GATHER_STICK)],
          }),
        again: carrying(doingFrom(GATHER_STICK, 10, 10), "stick", 2),
        cut: ".scene-dust",
        standing: (scene) => scene.querySelector(".scene-dust") !== null,
      },
      {
        name: "the wolf's run in",
        start: async () => {
          const read = await mounted(
            page,
            withRun(sent(), { current: WAITING }),
          );
          await read.draw(inCombat(), [ATTACK]);
          return read;
        },
        again: inCombat(),
        cut: ".scene-creature",
        standing: (scene) =>
          one(scene, ".scene-creature").hasAttribute("data-entering"),
      },
      {
        name: "the fall of a defeated wolf",
        start: () => afterTheCombat("creatureDefeated"),
        again: afterCombat("creatureDefeated"),
        cut: ".scene-creature-effect",
        standing: (scene) => scene.querySelector(".scene-creature-effect"),
      },
      {
        name: "the run off of a departing wolf",
        start: () => afterTheCombat("creatureDeparted"),
        again: afterCombat("creatureDeparted"),
        cut: ".scene-creature-effect",
        standing: (scene) => scene.querySelector(".scene-creature-effect"),
      },
      {
        name: "the return of the tint",
        start: async () => {
          const read = await mounted(page, lit({ streak: 480 }));
          await read.draw(lit({ streak: 0 }));
          return read;
        },
        again: lit({ streak: 0 }),
        cut: ".scene-tint",
        standing: (scene) => tintOf(scene).hasAttribute("data-returning"),
      },
    ];
    for (const { name, start, again, cut, standing } of cases) {
      const read = await start();
      assert.ok(standing(read.scene()), `${name}: precondition`);
      await inAct(() => cancelWithin(one(read.scene(), cut)));
      assert.ok(!standing(read.scene()), `${name}: over when cut`);
      await read.draw(again, []);
      assert.ok(!standing(read.scene()), `${name}: not played afresh`);
    }
  });
});

// D-322. Catches a moment that plays again because the same state was drawn after its end, and one that
// does not play when the next moment of the same kind comes after the scene went on.
test("a moment that has played does not play again, and the next one after the scene went on does", async () => {
  // decision: D-322 "In the three moments in which time stands still, a discovery, a death and a completion, the scene plays an effect once"
  // decision: D-317 "The three moments in which time stands still"
  await withPage(async (page) => {
    const read = await moment(page, going(), dyingOf("cold"), [DIED]);
    await inAct(() => endAnimation(master(read.scene())));
    assert.equal(playing(read.scene()), false);
    await read.draw(going(), []);
    assert.equal(read.scene().hasAttribute("data-moment"), false, "gone");
    await read.draw(dyingOf("hunger"), [{ ...DIED, cause: "hunger" }]);
    assert.ok(playing(read.scene()), "the next death plays");
  });
});

// D-322, D-122. Catches a plaque for a thing with no icon, a plaque in another
// place than the data's, a frame-sized layer that does not carry the offsets the effect comes in from,
// and a plaque that outlasts „Wznów”.
test("a discovery shows a plaque for each icon on the clearing, each coming from the forest, and „Wznów” takes them away", async () => {
  // decision: D-322 "In the three moments in which time stands still, a discovery, a death and a completion, the scene plays an effect once"
  await withPage(async (page) => {
    const found = {
      actions: ["explore", "wander"],
      items: ["stick"],
      conditions: ["always"],
    };
    const read = await moment(page, going(), discoveredOf(found), [
      FOUND(found),
    ]);
    const scene = read.scene();
    const items = [...scene.querySelectorAll(".scene-discovery-item")];
    assert.equal(items.length, 3, "none for the condition");
    const expected = [
      ["/icons/binoculars.svg", 154, -34, -6],
      ["/icons/hiking.svg", 176, 89, -6],
      ["/icons/wood-stick.svg", 198, 67, -6],
    ];
    items.forEach((item, index) => {
      const [icon, x, dx, dy] = expected[index];
      const plaque = one(item, ".scene-discovery-plaque");
      near(plaque.style.left, (x / 336) * 100, `${icon} left`);
      near(plaque.style.top, (56 / 152) * 100, `${icon} top`);
      assert.equal(item.style.getPropertyValue("--index"), String(index));
      near(
        item.style.getPropertyValue("--from-x"),
        (dx / 336) * 100,
        `${icon} from x`,
      );
      near(
        item.style.getPropertyValue("--from-y"),
        (dy / 152) * 100,
        `${icon} from y`,
      );
      assert.equal(
        one(plaque, ".icon-mask").style.getPropertyValue("--icon"),
        `url("${icon}")`,
      );
    });
    assert.equal(
      one(scene, ".scene-discovery").style.getPropertyValue("--count"),
      "3",
    );
    // „Wznów” goes on: the state holds no discovery and the plaques are gone.
    await read.draw(going(), []);
    assert.equal(read.scene().querySelectorAll(".scene-discovery").length, 0);
  });
});

// D-322, D-122. Catches a discovery of conditions and trees alone that stands a layer of plaques of nothing.
test("a discovery whose things have no icon shows no plaque, and the scene stays in colour", async () => {
  // decision: D-122 "A band in the role `discovery` above the program names what was discovered and the program rule the game wrote, the discoveries of one game minute in one band, with „Wznów”, whose „Wznów” goes on as the „Wznów” of the header does, and it stands until the player goes on, the scene keeping its colours"
  // decision: D-322 "In the three moments in which time stands still, a discovery, a death and a completion, the scene plays an effect once"
  await withPage(async (page) => {
    const found = { conditions: ["always"], trees: ["exploration"] };
    const scene = await drawn(page, discoveredOf(found));
    assert.equal(scene.querySelectorAll(".scene-discovery-plaque").length, 0);
    assert.equal(filterOf(scene), "");
  });
});

// D-322. Catches the plaques of a discovery over the effect of an end in the game minute
// of that discovery: the end shows alone.
test("a death or a completion in the game minute of a discovery shows no plaque", async () => {
  // decision: D-322 "Where the map run ends in the game minute of a discovery"
  await withPage(async (page) => {
    const held = { ...NO_UNDERSTANDING_ITEMS, actions: ["explore"] };
    for (const [name, state] of [
      [
        "a death",
        withRun(
          { ...going(), paused: true, discovery: held },
          { death: { minute: 4, cause: "hunger" } },
        ),
      ],
      [
        "a completion",
        withRun(
          { ...going(), paused: false, discovery: held },
          { completion: { minute: 4 } },
        ),
      ],
    ]) {
      const read = await moment(page, going(), state, [
        FOUND(held),
        DIED,
        SOLVED,
      ]);
      assert.equal(
        read.scene().querySelectorAll(".scene-discovery").length,
        0,
        name,
      );
    }
  });
});

// D-322. Catches a dead mage drawn in the idle sheet, a death sheet that stands for a mage
// who lives, and the data's file not read from the drawing. The stylesheet decides which sheet shows.
test("after a death the mage shows its death sheet from the data in place of the other three, and a living mage never does", async () => {
  // decision: D-322 "In the three moments in which time stands still, a discovery, a death and a completion, the scene plays an effect once"
  await withPage(async (page) => {
    const dead = await drawn(page, dyingOf("hunger"));
    const sheet = one(dead, ".scene-mage-death");
    assert.deepEqual(sheetOf(sheet), {
      src: "/sprites/mage-death.png",
      alt: "",
      frames: "6",
    });
    assert.equal(computed(sheet, "display"), "block");
    for (const other of ["idle", "run", "bend"])
      assert.equal(
        computed(one(dead, `.scene-mage-${other}`), "display"),
        "none",
        other,
      );
    for (const state of [
      going(),
      solved(),
      discoveredOf({ actions: ["explore"] }),
    ]) {
      const scene = await drawn(page, state);
      assert.equal(
        computed(one(scene, ".scene-mage-death"), "display"),
        "none",
      );
    }
  });
});

// D-322. Catches a mage that falls off the picture or under the frost on its edge: the death sheet
// reaches the whole width of the frame and falls to the right, so a mage in the right half is turned to
// fall to the left, and one in the left half falls to the right.
test("a dead mage falls toward the middle of the frame, whichever way it faced", async () => {
  // decision: D-322 "In the three moments in which time stands still, a discovery, a death and a completion, the scene plays an effect once"
  await withPage(async (page) => {
    for (const [action, facing] of [
      [{ kind: "explore" }, "left"],
      [{ kind: "gather", resource: "stick" }, "right"],
      [{ kind: "gather", resource: "berry" }, "left"],
    ]) {
      const state = withRun(
        { ...doing(action), paused: false },
        { death: { minute: 4, cause: "cold" } },
      );
      const read = await moment(page, doing(action), state, [DIED]);
      assert.equal(
        one(read.scene(), ".scene-mage").getAttribute("data-facing"),
        facing,
        `${action.kind} ${action.resource ?? ""}`,
      );
    }
  });
});

// D-322, D-315, D-317. Catches a cold layer after a death of hunger or in a fight,
// one before a death, one under the tint or over the frost, and one that carries a colour in its style.
test("the cold layer stands after a death of cold alone, over the tint and under the frost, with no colour in its style", async () => {
  // decision: D-322 "In the three moments in which time stands still, a discovery, a death and a completion, the scene plays an effect once"
  // decision: D-315 "The layer lies over everything the scene draws"
  await withPage(async (page) => {
    for (const cause of ["hunger", "combat"])
      assert.equal(
        (await drawn(page, dyingOf(cause))).querySelectorAll(".scene-chill")
          .length,
        0,
        cause,
      );
    assert.equal(
      (await drawn(page, going())).querySelectorAll(".scene-chill").length,
      0,
    );
    const cold = await drawn(
      page,
      withRun(dyingOf("cold"), {
        body: { ...sent().run.body, temperature: 34 },
      }),
    );
    const layers = layersOf(cold);
    assert.deepEqual(
      layers.filter((name) =>
        ["scene-tint", "scene-chill", "scene-frost"].includes(name),
      ),
      ["scene-tint", "scene-chill", "scene-frost"],
    );
    assert.doesNotMatch(
      one(cold, ".scene-chill").getAttribute("style"),
      /#|rgb|hsl|oklch|color/i,
    );
  });
});

// D-322. Catches specks that stand at a completion's last image, specks drawn in a colour
// of their own in the style instead of the token, a count other than the data's, and specks under
// the tint, whose gold would take their colour.
test("the specks of a completion stand only while the effect plays, over the tint, each a pixel of the scene on its grid", async () => {
  // decision: D-322 "In the three moments in which time stands still, a discovery, a death and a completion, the scene plays an effect once"
  // decision: D-315 "The layer lies over everything the scene draws"
  // decision: D-271 "CSS may draw in the scene layers"
  await withPage(async (page) => {
    const read = await moment(page, going(), solved(), [SOLVED]);
    const scene = read.scene();
    const specks = [...scene.querySelectorAll(".scene-speck")];
    assert.equal(specks.length, 24);
    const layers = layersOf(scene);
    assert.ok(layers.indexOf("scene-specks") > layers.indexOf("scene-tint"));
    const first = specks[0];
    near(first.style.left, (104 / 336) * 100, "left");
    near(first.style.top, (112 / 152) * 100, "top");
    assert.equal(first.getAttribute("data-shade"), "bright");
    assert.equal(first.style.getPropertyValue("--rise"), "12");
    assert.equal(first.style.getPropertyValue("--delay"), "0");
    assert.doesNotMatch(
      one(scene, ".scene-specks").getAttribute("style"),
      /#|rgb|hsl|oklch|color/i,
    );
    near(
      one(scene, ".scene-specks").style.getPropertyValue("--pixel-x"),
      100 / 336,
      "a pixel's width",
    );
    await inAct(() => endAnimation(master(scene)));
    assert.equal(read.scene().querySelectorAll(".scene-speck").length, 0);
  });
});

// D-322, D-316. Catches a completion that changes the mage's colour or the full gold the tint stands at.
test("a completion's last image is the mage in colour in the full gold, with no speck", async () => {
  // decision: D-132 "After a completion the screen stays on the state of the game minute of the completion and time stands still for that map run, and „Teraz” reads the map's completion text, in Las „Las rozwiązany” and in Las — głębiej „Las — głębiej rozwiązany”, in the role `positive`, the clock in the header standing at that game minute, such as „Minuta 480”, and the end-of-run window (D-368) opens of itself over the screen, its header included and the menu bar not, under the same completion text as its title, in the role `positive`, and the light of the scene stands in full gold (D-315)"
  // decision: D-322 "In the three moments in which time stands still, a discovery, a death and a completion, the scene plays an effect once"
  // decision: D-316 "The tint of its light (D-315), never blue and never greying the scene as the pause does, follows the streak"
  await withPage(async (page) => {
    const scene = await drawn(page, solved());
    assert.equal(filterOf(one(scene, ".scene-mage-sprite")), "");
    assert.equal(tintOf(scene).style.getPropertyValue("--tint"), "1");
  });
});

// D-322. Catches a stop that holds the effect of its own moment, the effect then standing
// frozen at its first frame, and a moment that lets the rest of the scene move while it plays.
test("at its stop only the effect of a moment runs, and every other animation of the scene stands", async () => {
  // decision: D-322 "In the three moments in which time stands still, a discovery, a death and a completion, the scene plays an effect once"
  await withPage(async (page) => {
    for (const [name, state, events, parts] of [
      [
        "a death",
        dyingOf("cold"),
        [DIED],
        [".scene-mage-death", ".scene-mage-death img", ".scene-chill"],
      ],
      [
        "a discovery",
        discoveredOf({ actions: ["explore"] }),
        [FOUND({ actions: ["explore"] })],
        [".scene-discovery", ".scene-discovery-item"],
      ],
      ["a completion", solved(), [SOLVED], [".scene-specks", ".scene-speck"]],
    ]) {
      const scene = (
        await moment(page, going(), withFire(42, state), events)
      ).scene();
      for (const selector of parts) {
        const element = scene.querySelector(selector);
        if (element === null) continue;
        assert.notEqual(
          computed(element, "animation-play-state"),
          "paused",
          `${name}: ${selector} runs`,
        );
      }
      for (const selector of [".scene-mage", ".scene-fire img", ".scene-tint"])
        assert.equal(
          computed(one(scene, selector), "animation-play-state"),
          "paused",
          `${name}: ${selector} stands`,
        );
    }
  });
});

// D-322, D-317. The one layer of a moment that spans the whole scene, the cold layer,
// blends by `color`, which lays its hue on the picture and leaves the picture's brightness as it is, so
// it never lights or darkens the whole area, whatever its opacity. Catches a change of the blend to a
// mode that moves the brightness (`normal`, `multiply`, `screen`), which would be a flash of the whole
// scene against D-317 as the layer comes in.
test("the cold layer blends by colour, so it keeps the brightness of what it lies over", () => {
  // decision: D-317 "The scene shows no flash of its whole area"
  const match = /\.scene-chill\s*\{([^}]*)\}/.exec(STYLES);
  assert.ok(
    match,
    "the rule of the cold layer stands in the game's stylesheets",
  );
  assert.match(match[1], /mix-blend-mode:\s*color\s*;/);
});

// D-322, D-311. Catches a screen that does not pass the scene's end of an effect on to the
// game view, which opens the window only then.
test("the screen of a map run tells the game view when the scene's effect has ended", async () => {
  await withPage(async ({ document, root }) => {
    const told = [];
    const controls = {
      togglePause: () => {},
      setPace: () => {},
      restart: () => {},
      end: () => {},
      effectEnded: () => told.push("effectEnded"),
    };
    const panel = {
      element: document.createElement("div"),
      update: () => {},
    };
    const before = going();
    const after = dyingOf("cold");
    const screen = await inAct(() =>
      createRunScreen(panel, controls, createChronicle(before)),
    );
    root.append(screen.element);
    await inAct(() => screen.update(before, before.run, []));
    await inAct(() => screen.update(after, after.run, [DIED]));
    assert.deepEqual(told, []);
    await inAct(() => endAnimation(master(one(screen.element, ".scene"))));
    assert.deepEqual(told, ["effectEnded"]);
  });
});

// --- the creature that attacks (D-316, D-317, D-322, D-04) -------------------------------------------

const ATTACK = { kind: "attacked", minute: 181, creature: "wolf" };
const OVER = (outcome) => ({ kind: "combatEnded", minute: 186, outcome });
const COMBAT = { creatureId: "wolf", attackMinute: 181, resolveMinute: 186 };

/** The sent state in the minutes of a combat; `patch` changes the state itself. */
const inCombat = (patch = {}) => ({
  ...withRun(sent(), {
    current: null,
    minute: 181,
    activeCombat: COMBAT,
    lastCombat: { ...COMBAT, result: null },
  }),
  ...patch,
});

/** The state after the combat, with the outcome given. */
const afterCombat = (outcome, patch = {}) =>
  withRun(sent(), {
    current: null,
    minute: 186,
    activeCombat: null,
    lastCombat: { ...COMBAT, result: { outcome } },
    ...patch,
  });

const creatureOf = (scene) => scene.querySelectorAll(".scene-creature");

// D-316. Catches a combat with no wolf in the scene, a wolf drawn from other files than the data's, a wolf
// without its cloud, and a wolf beside the mage of the wrong size or place. The mage stands in the clearing,
// 144; its figure ends at 189, so the wolf's frame of 64 × 32 starts at 191 on the line 136, and the cloud
// of 16 × 16 stands over the gap, from 182, its bottom 3 above the line.
test("in the minutes of a combat the wolf stands beside the mage, on its right, facing it, with the cloud of the scuffle between them", async () => {
  // decision: D-148 "An attacking creature appears in the encounter's text and in the scene"
  // decision: D-316 "What attacks the character stands beside the mage through the minutes of the combat"
  // decision: D-316 "The two scuffle, the creature in the frames of its bite"
  // decision: D-317 "What the character does through an action"
  await withPage(async (page) => {
    const scene = await drawn(page, inCombat());
    const wolf = one(scene, ".scene-creature");
    placedAt(
      wolf,
      [
        (191 / 336) * 100,
        (104 / 152) * 100,
        (64 / 336) * 100,
        (32 / 152) * 100,
      ],
      "wolf",
    );
    assert.equal(wolf.getAttribute("data-facing"), "left");
    assert.ok(wolf.hasAttribute("data-scuffling"));
    assert.equal(wolf.hasAttribute("data-entering"), false);
    assert.deepEqual(sheetOf(one(wolf, ".scene-creature-idle")), {
      src: "/sprites/wolf-idle.png",
      alt: "",
      frames: "1",
    });
    assert.deepEqual(sheetOf(one(wolf, ".scene-creature-run")), {
      src: "/sprites/wolf-run.png",
      alt: "",
      frames: "5",
    });
    assert.deepEqual(sheetOf(one(wolf, ".scene-creature-bite")), {
      src: "/sprites/wolf-bite.png",
      alt: "",
      frames: "5",
    });
    const cloud = one(scene, ".scene-scuffle");
    placedAt(
      cloud,
      [
        (182 / 336) * 100,
        (117 / 152) * 100,
        (16 / 336) * 100,
        (16 / 152) * 100,
      ],
      "cloud",
    );
    assert.equal(sheetOf(cloud).src, "/sprites/dust.png");
    assert.equal(
      one(scene, ".scene-mage").getAttribute("data-facing"),
      "right",
    );
    assert.equal(scene.textContent, "", "no text");
  });
});

// D-316. Catches a bear drawn on the bottom edge of its frame, with its feet above the ground line: the bear's
// frame of 64 × 64 is lowered by 4 rows, so it stands from 191 across and from 76 down (136 + 4 - 64), its
// bottom edge on 140, where the wolf's, lowered by none, ends on the line 136.
test("in the minutes of a combat the bear's frame is lowered by its rows below the ground line", async () => {
  await withPage(async (page) => {
    const bearCombat = {
      creatureId: "bear",
      attackMinute: 181,
      resolveMinute: 186,
    };
    const scene = await drawn(
      page,
      inCombat({
        run: {
          ...inCombat().run,
          activeCombat: bearCombat,
          lastCombat: { ...bearCombat, result: null },
        },
      }),
    );
    placedAt(
      one(scene, ".scene-creature"),
      [(191 / 336) * 100, (76 / 152) * 100, (64 / 336) * 100, (64 / 152) * 100],
      "bear",
    );
  });
});

// D-316. Catches a wolf that stands on the right at the right edge, where its frame would leave the
// picture, and a mage that does not turn to it: the mage there, 275, faces left, so its figure starts at
// 294 and the wolf's frame ends at 292.
test("where the mage stands at the right edge the wolf stands on its left, mirrored, and the mage turns toward it", async () => {
  // decision: D-316 "What attacks the character stands beside the mage through the minutes of the combat"
  await withPage(async (page) => {
    const scene = await drawn(page, {
      ...inCombat(),
      run: { ...inCombat().run, current: null },
    });
    assert.equal(
      one(scene, ".scene-creature").getAttribute("data-facing"),
      "left",
    );
    const { draw, scene: mountedScene } = await mounted(
      page,
      doing({ kind: "explore" }),
    );
    await draw(inCombat(), [ATTACK]);
    const wolf = one(mountedScene(), ".scene-creature");
    assert.equal(
      wolf.getAttribute("data-facing"),
      "right",
      "mirrored, facing the mage",
    );
    near(wolf.style.left, (228 / 336) * 100, "the wolf's frame ends at 292");
    assert.equal(
      one(mountedScene(), ".scene-mage").getAttribute("data-facing"),
      "left",
      "the mage turns to it",
    );
  });
});

// D-319, D-317, D-04. Catches a wolf that runs in at a reading with no attack among its events, as at a
// load or a return to the screen, one that does not, at the reading of the attack, and a run that
// outlasts the attack's effect or does not end with its animation.
test("the wolf runs in from the right edge at the reading whose events carry the attack, and stands at once at any other", async () => {
  // decision: D-316 "What attacks the character stands beside the mage through the minutes of the combat"
  // decision: D-316 "The scene draws the character, its campfire"
  // decision: D-317 "An effect of an ordinary event is a short sign of one event"
  await withPage(async (page) => {
    const { draw, scene } = await mounted(
      page,
      withRun(sent(), { current: WAITING }),
    );
    await draw(inCombat(), [ATTACK]);
    const wolf = one(scene(), ".scene-creature");
    assert.ok(wolf.hasAttribute("data-entering"));
    // From the right edge, 336, to 191: 145 pixels of the wolf's 64.
    near(
      wolf.style.getPropertyValue("--from-x"),
      (145 / 64) * 100,
      "from the right edge",
    );
    // A redraw keeps the run; its animation's end ends it and the wolf stands.
    await draw(inCombat(), []);
    assert.equal(one(scene(), ".scene-creature"), wolf, "the same element");
    assert.ok(wolf.hasAttribute("data-entering"));
    await inAct(() => endAnimation(one(wolf, ".scene-creature-run")));
    assert.ok(
      wolf.hasAttribute("data-entering"),
      "a sheet's end is not the run's",
    );
    await inAct(() => endAnimation(wolf));
    assert.equal(wolf.hasAttribute("data-entering"), false);

    const loaded = await drawn(page, inCombat());
    assert.equal(
      one(loaded, ".scene-creature").hasAttribute("data-entering"),
      false,
    );
    const again = await mounted(page, withRun(sent(), { current: WAITING }));
    await again.draw(inCombat(), []);
    assert.equal(
      one(again.scene(), ".scene-creature").hasAttribute("data-entering"),
      false,
      "a reading with no event of the attack",
    );
  });
});

// D-322, D-316. Catches a wolf that loses its run in at the player's pause within the 300 ms of the run,
// so that it jumps to its place where the pause should hold it on its way, and one whose run is gone
// after „Wznów” or does not end with its own animation: the run stays on the wolf's element through the
// pause and after it, and only the end of the run's animation ends it.
test("a pause and a resumption within the 300 ms of the wolf's run in keep the run, and only the end of its animation ends it", async () => {
  // decision: D-316 "What attacks the character stands beside the mage through the minutes of the combat"
  // decision: D-322 "While the player's pause holds a map run, the scene is greyed"
  await withPage(async (page) => {
    const { draw, scene } = await mounted(
      page,
      withRun(sent(), { current: WAITING }),
    );
    await draw(inCombat(), [ATTACK]);
    const wolf = one(scene(), ".scene-creature");
    assert.ok(wolf.hasAttribute("data-entering"), "precondition: it runs in");

    await draw({ ...inCombat(), paused: true }, []);
    assert.equal(scene().getAttribute("data-standing"), "paused");
    assert.equal(one(scene(), ".scene-creature"), wolf, "the same element");
    assert.ok(wolf.hasAttribute("data-entering"), "the run is held, not over");

    await draw({ ...inCombat(), paused: false }, []);
    assert.equal(scene().getAttribute("data-standing"), "going");
    assert.equal(one(scene(), ".scene-creature"), wolf, "the same element");
    assert.ok(wolf.hasAttribute("data-entering"), "the run goes on");

    await inAct(() => endAnimation(wolf));
    assert.equal(wolf.hasAttribute("data-entering"), false, "over at its end");
  });
});

// D-322. Catches a wolf that runs in at the stop of the first attack, where time stands still, and a
// scuffle that moves at a stop.
test("at the stop at a discovery the wolf stands beside the mage with no run in, and every stop holds its frames and the cloud's", async () => {
  // decision: D-322 "At the stop at a discovery that the first attack makes"
  // decision: D-322 "While the player's pause holds a map run, the scene is greyed"
  await withPage(async (page) => {
    const stopped = {
      ...inCombat(),
      paused: true,
      discovery: { ...NO_UNDERSTANDING_ITEMS, creatures: ["wolf"] },
    };
    const { draw, scene } = await mounted(page, doing({ kind: "explore" }));
    await draw(stopped, [ATTACK, FOUND({ creatures: ["wolf"] })]);
    assert.equal(scene().getAttribute("data-standing"), "discovery");
    const wolf = one(scene(), ".scene-creature");
    assert.equal(wolf.hasAttribute("data-entering"), false, "no run at a stop");
    // The wolf has an icon in the data, so its head comes out of the forest on a plaque over the
    // clearing, beside the wolf that already stands at the mage.
    const plaques = [...scene().querySelectorAll(".scene-discovery-plaque")];
    assert.deepEqual(
      plaques.map((plaque) =>
        one(plaque, ".icon-mask").style.getPropertyValue("--icon"),
      ),
      ['url("/icons/wolf-head.svg")'],
    );
    for (const [standing, state] of [
      ["going", inCombat()],
      ["paused", { ...inCombat(), paused: true }],
      ["discovery", stopped],
    ]) {
      const there = await drawn(page, state);
      assert.equal(there.getAttribute("data-standing"), standing);
      for (const selector of [".scene-creature-bite img", ".scene-scuffle img"])
        assert.equal(
          computed(one(there, selector), "animation-play-state") === "paused",
          standing !== "going",
          `${standing}: ${selector}`,
        );
    }
  });
});

// D-316. Catches a wolf that fights on after the mage's death, one that stands in the bite frames
// where it should stand, and one with a cloud of a scuffle; and one that is gone with the mage's death.
test("the wolf stands still in its idle frame, with no cloud, beside the mage that died in the fight and after a map run solved in the combat", async () => {
  // decision: D-316 "A defeated creature falls where it stood and is gone"
  // decision: D-316 "The two scuffle, the creature in the frames of its bite"
  await withPage(async (page) => {
    for (const state of [
      afterCombat("characterDied", { death: { minute: 186, cause: "combat" } }),
      inCombat({
        run: {
          ...inCombat().run,
          activeCombat: null,
          completion: { minute: 183 },
        },
      }),
    ]) {
      const scene = await drawn(page, state);
      const wolf = one(scene, ".scene-creature");
      assert.equal(wolf.hasAttribute("data-scuffling"), false);
      assert.equal(
        computed(one(wolf, ".scene-creature-idle"), "display"),
        "block",
      );
      assert.equal(
        computed(one(wolf, ".scene-creature-bite"), "display"),
        "none",
      );
      assert.equal(
        scene.querySelectorAll(".scene-scuffle").length,
        0,
        "no cloud",
      );
    }
    // The wolf has its idle frame over its bite frames while it fights, and the other way round.
    const fight = await drawn(page, inCombat());
    assert.equal(
      computed(one(fight, ".scene-creature-idle"), "display"),
      "none",
    );
    assert.equal(
      computed(one(fight, ".scene-creature-bite"), "display"),
      "block",
    );
  });
});

// D-317. Catches an end of a combat that leaves the wolf in the scene, one that shows no effect, an
// effect of the mage's death, an effect longer than 300 ms or that stays after its animation, a wolf that
// runs off the wrong way, and an effect at a reading with several ends.
test("a defeated wolf falls and a departing one runs off to the right, each an effect of 300 ms at the place the wolf stood, and the mage's death shows none", async () => {
  // decision: D-316 "A defeated creature falls where it stood and is gone"
  // decision: D-317 "An effect of an ordinary event is a short sign of one event"
  await withPage(async (page) => {
    const after = async (outcome, events, state = afterCombat(outcome)) => {
      const read = await mounted(page, inCombat());
      await read.draw(state, events);
      return read;
    };
    const defeated = await after("creatureDefeated", [
      OVER("creatureDefeated"),
    ]);
    assert.equal(creatureOf(defeated.scene()).length, 0, "the wolf is gone");
    assert.equal(defeated.scene().querySelectorAll(".scene-scuffle").length, 0);
    const [fall] = effectsOf(defeated.scene());
    assert.ok(fall.classList.contains("scene-creature-effect"));
    assert.equal(fall.getAttribute("data-kind"), "down");
    assert.equal(fall.getAttribute("data-facing"), "left");
    near(fall.style.left, (191 / 336) * 100, "where it stood");
    assert.deepEqual(sheetOf(fall), {
      src: "/sprites/wolf-death.png",
      alt: "",
      frames: "4",
    });
    assert.equal(computed(fall, "animation-duration"), "300ms");
    assert.equal(fall.textContent, "", "no text");
    await inAct(() => endAnimation(one(fall, "img")));
    assert.equal(
      effectsOf(defeated.scene()).length,
      1,
      "an image's end is not the effect's",
    );
    await inAct(() => endAnimation(fall));
    assert.equal(
      effectsOf(defeated.scene()).length,
      0,
      "gone after its animation",
    );

    const departed = await after("creatureDeparted", [
      OVER("creatureDeparted"),
    ]);
    const [run] = effectsOf(departed.scene());
    assert.equal(run.getAttribute("data-kind"), "out");
    assert.equal(run.getAttribute("data-facing"), "right");
    near(
      run.style.getPropertyValue("--run"),
      (145 / 64) * 100,
      "to the right edge",
    );
    assert.deepEqual(sheetOf(run), {
      src: "/sprites/wolf-run.png",
      alt: "",
      frames: "5",
    });

    const died = await after(
      "characterDied",
      [OVER("characterDied"), DIED],
      afterCombat("characterDied", { death: { minute: 186, cause: "combat" } }),
    );
    assert.equal(effectsOf(died.scene()).length, 0);
    assert.equal(creatureOf(died.scene()).length, 1, "the wolf stands");

    const overdue = await after("creatureDefeated", [
      ATTACK,
      OVER("creatureDefeated"),
    ]);
    assert.equal(
      effectsOf(overdue.scene()).length,
      0,
      "overdue effects are dropped",
    );
    const solved = await after(
      "creatureDefeated",
      [OVER("creatureDefeated"), SOLVED],
      afterCombat("creatureDefeated", { completion: { minute: 186 } }),
    );
    assert.equal(effectsOf(solved.scene()).length, 0, "no effect at a stop");
  });
});

// D-316. Catches a mage that goes on facing away from the wolf after the fight, once it stood still
// and turned, and a wolf that is drawn over the tint of the light.
test("the mage keeps the way it turned after the fight, and the wolf and its cloud lie under the tint, the mage between them", async () => {
  // decision: D-316 "What attacks the character stands beside the mage through the minutes of the combat"
  // decision: D-315 "The layer lies over everything the scene draws"
  await withPage(async (page) => {
    const { draw, scene, mage } = await mounted(
      page,
      doing({ kind: "explore" }),
    );
    await draw(inCombat(), [ATTACK]);
    assert.equal(mage().getAttribute("data-facing"), "left");
    await draw(afterCombat("creatureDefeated"), [OVER("creatureDefeated")]);
    assert.equal(mage().getAttribute("data-facing"), "left", "kept");
    await draw(inCombat(), [ATTACK]);
    const layers = [...scene().children].map(
      (part) => part.className.split(" ")[0],
    );
    const at = (name) => layers.indexOf(name);
    assert.ok(
      at("scene-creature") < at("scene-mage"),
      "the wolf under the mage",
    );
    assert.ok(
      at("scene-mage") < at("scene-scuffle"),
      "the cloud over the mage",
    );
    assert.ok(
      at("scene-scuffle") < at("scene-tint"),
      "the cloud under the tint",
    );
  });
});

// D-317, D-316. Catches a wolf that appears at once, with no run in, because the reading of its attack
// also carries the end of a gathering, whose flight or dust takes the scene's one effect: by D-71 a minute
// lets the action that ends in it take effect and then tries the attack, so one reading carries both. The
// two effects belong to different parts of the scene and both play.
test("a reading that carries the attack together with the end of a gathering shows the flight or the dust and the wolf's run in", async () => {
  // decision: D-367 "Any other reading starts none"
  await withPage(async (page) => {
    for (const [name, before, after, selector] of [
      ["a hit", 0, 1, ".scene-flight"],
      ["a miss", 2, 2, ".scene-dust"],
    ]) {
      const { draw, scene } = await mounted(
        page,
        carrying(doingFrom(GATHER_STICK, 0, 9), "stick", before),
      );
      await draw(carrying(inCombat(), "stick", after), [
        ended(GATHER_STICK, 10),
        ATTACK,
      ]);
      assert.equal(
        scene().querySelectorAll(selector).length,
        1,
        `${name}: the effect of the gathering`,
      );
      assert.ok(
        one(scene(), ".scene-creature").hasAttribute("data-entering"),
        `${name}: the wolf runs in`,
      );
      assert.equal(scene().querySelectorAll(".scene-scuffle").length, 1);
      // The run's end does not take the gathering's effect with it, and the effect's end does not
      // stop the run.
      await inAct(() => endAnimation(one(scene(), ".scene-creature")));
      assert.equal(
        one(scene(), ".scene-creature").hasAttribute("data-entering"),
        false,
      );
      assert.equal(
        scene().querySelectorAll(selector).length,
        1,
        `${name}: still there`,
      );
      await inAct(() =>
        endAnimation(
          one(
            scene(),
            selector.startsWith(".scene-flight")
              ? ".scene-flight"
              : ".scene-dust",
          ),
        ),
      );
      assert.equal(
        scene().querySelectorAll(selector).length,
        0,
        `${name}: gone after its own animation`,
      );
    }
  });
});

// D-322, D-316. Catches a wolf frozen part of the way through its run in where the mage dies or the map run is
// solved within the 300 ms of the run: the view reads the game every 200 ms, so the reading that shows the
// combat decided, 312.5 ms after the attack at 16×, can come 200 ms after the reading that showed the attack,
// and a completion can come in any earlier minute of the combat. The run is then overdue, the scene stands
// still for good and the wolf stands beside the mage.
test("a death or a completion in the 300 ms of the run in leaves the wolf standing beside the mage, not held on its way", async () => {
  // decision: D-316 "What attacks the character stands beside the mage through the minutes of the combat"
  await withPage(async (page) => {
    for (const patch of [
      { death: { minute: 182, cause: "cold" } },
      { completion: { minute: 182 } },
    ]) {
      const { draw, scene } = await mounted(
        page,
        withRun(sent(), { current: WAITING }),
      );
      await draw(inCombat(), [ATTACK]);
      assert.ok(
        one(scene(), ".scene-creature").hasAttribute("data-entering"),
        "precondition",
      );
      const ended = inCombat();
      await draw({ ...ended, run: { ...ended.run, ...patch } }, []);
      assert.notEqual(scene().getAttribute("data-standing"), "going");
      assert.equal(
        one(scene(), ".scene-creature").hasAttribute("data-entering"),
        false,
      );
    }
  });
});
