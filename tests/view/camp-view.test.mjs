// The camp picture of Siedziba with its close-up (D-1690, D-1691) on jsdom through
// tests/view/page-document.mjs (D-264): what its controls are named, what the close-up says, who is
// chosen in both layouts and where the focus goes. The look and the painting are other checks'.
import {
  assert,
  drawnPictures,
  inAct,
  press,
  settle,
  withPage,
} from "./page-document.mjs";
import { test } from "node:test";
import { createElement } from "react";
import { createRoot } from "react-dom/client";
import { ARCHETYPES } from "../../dist/browser/sim/data/archetypes.js";
import { setProgram } from "../../dist/browser/sim/game.js";
import { startLoop } from "../../dist/browser/sim/loop.js";
import { CampOverview } from "../../dist/browser/view/camp-view.js";
import { campGame, under } from "../sim/camp-fixture.mjs";
import { programFromRules } from "../sim/program-fixture.mjs";
import { completedByAll } from "../sim/understanding-fixture.mjs";

/** The roots of the case under way, taken down with it so that no painter outlives its page. */
const mounted = [];
const onPage = (body) =>
  withPage(async (page) => {
    try {
      await body(page);
    } finally {
      for (const root of mounted.splice(0)) await inAct(() => root.unmount());
    }
  });

const team = (count) => campGame(Array.from({ length: count }, () => ({})));

/** `state` with each of the characters `ids` on the map run of an earning loop. */
function sentOut(state, ...ids) {
  let next = setProgram(state, programFromRules()).state;
  next = completedByAll({ ...next, solvedMaps: ["forestEdge", "forest"] });
  for (const id of ids)
    next = startLoop(next, { mapId: "forest", characterId: id }, 0).state;
  return next;
}

const nameOf = (state, id) =>
  state.team.characters.find((one) => one.id === id).name;

function setWidth(page, width) {
  Object.defineProperty(page.window, "innerWidth", {
    value: width,
    configurable: true,
  });
}

async function mount(page, state, { width = 1280, visit = 1 } = {}) {
  setWidth(page, width);
  const root = createRoot(page.root);
  mounted.push(root);
  let shown = { state, visit };
  const draw = (next) => {
    shown = { ...shown, ...next };
    return inAct(() => root.render(createElement(CampOverview, shown)));
  };
  await draw({});
  const all = (selector) => [...page.root.querySelectorAll(selector)];
  const figures = () => all(".camp-view-figure");
  const closer = () => page.root.querySelector(".camp-view-closer");
  const shownName = () =>
    closer()?.querySelector(".camp-view-name")?.textContent ?? null;
  const control = (name) =>
    all(".camp-view-closer button, .camp-view-closer a").find(
      (one) => (one.getAttribute("aria-label") ?? one.textContent) === name,
    );
  const focused = () => page.document.activeElement;
  const resize = (next) => {
    setWidth(page, next);
    return inAct(() =>
      page.window.dispatchEvent(new page.window.Event("resize")),
    );
  };
  /** A press of a pointer on `target` at a point of the page counted from the picture's corner. */
  const pointAt = (x, y, target) =>
    inAct(() => {
      const { MouseEvent } = page.window;
      (target ?? page.root.querySelector(".camp-view-stage")).dispatchEvent(
        new MouseEvent("click", {
          bubbles: true,
          detail: 1,
          clientX: x,
          clientY: y,
        }),
      );
    });
  return {
    draw,
    figures,
    closer,
    shownName,
    control,
    focused,
    resize,
    pointAt,
  };
}

test("each character has a control over its figure, in the order of the team, named by its name and the line of the camp, the chosen one pressed", async () => {
  // decision: D-1691 "Each character on the picture is reached by the keyboard as a control of its own, on which the page draws nothing but the focus ring (D-47) and whose name a reader of the screen reads with the line of what it does, while the drawing itself is hidden from readers."
  await onPage(async (page) => {
    const state = team(2);
    const view = await mount(page, state);
    assert.deepEqual(
      view
        .figures()
        .map((one) => [
          one.getAttribute("aria-label"),
          one.getAttribute("aria-pressed"),
          one.textContent,
        ]),
      [
        [`${nameOf(state, 1)}, W obozie`, "true", ""],
        [`${nameOf(state, 2)}, W obozie`, "false", ""],
      ],
    );
    // A button that is not taken out of the keyboard's order is a stop of it.
    for (const one of view.figures())
      assert.deepEqual(
        [one.tagName, one.tabIndex, one.disabled],
        ["BUTTON", 0, false],
      );
    // decision: D-1691 "On the picture an arrow over its head marks the chosen character, above the exclamation mark where its work stops, and no names stand there."
    assert.equal(
      page.root.querySelector(".camp-view-stage").textContent,
      "",
      "no names on the picture",
    );
    const canvases = [...page.root.querySelectorAll("canvas")];
    assert.equal(canvases.length, 2);
    for (const canvas of canvases)
      assert.ok(canvas.closest('[aria-hidden="true"]'), "hidden from readers");
  });
});

// Catches a line cut to „W obozie”, which loses what the character does or why its work stops.
test("the close-up and the name of a control say what the character does or why its work stops", async () => {
  // decision: D-1691 "A click or a touch on a character on the camp picture (D-1690) shows its close-up, to the right of the picture in the computer layout and under it in the phone layout: a part of the picture about 84 × 51 pixels of its drawing, drawn at four times those pixels, 336 × 204 px at a page area 360 px wide too, which follows the character, with its name, its archetype, the line „W obozie …” of its card (D-447)"
  // decision: D-1691 "Each character on the picture is reached by the keyboard as a control of its own, on which the page draws nothing but the focus ring (D-47) and whose name a reader of the screen reads with the line of what it does"
  await onPage(async (page) => {
    const rope = under({ kind: "craft", item: "rope" }, 30, 20);
    const state = campGame([
      { entry: { current: rope } },
      { entry: { stop: { kind: "full" } } },
    ]);
    const lines = [
      "W obozie · robi: sznury",
      "W obozie · praca stoi: skrzynka pełna",
    ];
    const view = await mount(page, state);
    assert.deepEqual(
      view.figures().map((one) => one.getAttribute("aria-label")),
      [`${nameOf(state, 1)}, ${lines[0]}`, `${nameOf(state, 2)}, ${lines[1]}`],
    );
    const said = () =>
      view.closer().querySelector(".camp-view-line").textContent;
    assert.equal(said(), lines[0]);
    await press(view.control("Następna postać"));
    assert.equal(said(), lines[1]);
  });
});

test("the computer layout enters with the close-up of the first character at the camp", async () => {
  // decision: D-1691 "A click or a touch on a character on the camp picture (D-1690) shows its close-up, to the right of the picture in the computer layout and under it in the phone layout: a part of the picture about 84 × 51 pixels of its drawing, drawn at four times those pixels, 336 × 204 px at a page area 360 px wide too, which follows the character, with its name, its archetype, the line „W obozie …” of its card (D-447), „‹” and „›” to the previous and the next character at the camp in the order of the tab „Drużyna” (D-54), round and round, the link „Postać →” to its screen Postać and, in the phone layout, „✕”."
  // decision: D-1691 "In the computer layout an entering of Siedziba shows the close-up of the first character at the camp, and in the phone layout the close-up is closed."
  await onPage(async (page) => {
    const state = sentOut(team(3), 1);
    const view = await mount(page, state);
    assert.equal(view.shownName(), nameOf(state, 2));
    const words = view.closer().textContent;
    assert.match(words, /W obozie/);
    const { archetypeId } = state.team.characters[1];
    assert.ok(words.includes(ARCHETYPES[archetypeId].name), "the archetype");
    assert.equal(view.control("Postać →").getAttribute("href"), "#/postac/2");
    assert.ok(view.control("Poprzednia postać"), "‹ stands");
    assert.ok(view.control("Następna postać"), "› stands");
    assert.equal(view.control("Zamknij"), undefined);
  });
});

test("with one character at the camp „‹” and „›” do not stand", async () => {
  // decision: D-1691 "With one character at the camp „‹” and „›” do not stand."
  await onPage(async (page) => {
    const view = await mount(page, team(1));
    assert.equal(view.control("Poprzednia postać"), undefined);
    assert.equal(view.control("Następna postać"), undefined);
    assert.ok(view.control("Postać →"));
  });
});

test("„›” goes on to the next character and from the last to the first, and „‹” back", async () => {
  await onPage(async (page) => {
    const state = team(2);
    const view = await mount(page, state);
    await press(view.control("Następna postać"));
    assert.equal(view.shownName(), nameOf(state, 2));
    await press(view.control("Następna postać"));
    assert.equal(view.shownName(), nameOf(state, 1));
    await press(view.control("Poprzednia postać"));
    assert.equal(view.shownName(), nameOf(state, 2));
  });
});

test("an empty camp holds its sentence on the computer and nothing on the phone, and who comes back shows on the computer alone", async () => {
  // decision: D-1691 "With nobody at the camp the computer layout holds „W obozie nie ma nikogo.” in the place of the close-up and the phone layout nothing."
  await onPage(async (page) => {
    const here = team(1);
    const gone = sentOut(here, 1);
    const view = await mount(page, gone);
    assert.equal(view.closer().textContent, "W obozie nie ma nikogo.");
    assert.equal(view.figures().length, 0);
    await view.draw({ state: here });
    assert.equal(view.shownName(), nameOf(here, 1));
    await view.draw({ state: gone });
    await view.resize(360);
    assert.equal(view.closer(), null);
    assert.doesNotMatch(page.root.textContent, /nie ma nikogo/);
    await view.draw({ state: here });
    assert.equal(view.closer(), null);
  });
});

test("on the phone a control opens the close-up and „✕” closes it, the focus going back to the control of that character", async () => {
  // decision: D-1691 "A click or a touch on a character on the camp picture (D-1690) shows its close-up, to the right of the picture in the computer layout and under it in the phone layout: a part of the picture about 84 × 51 pixels of its drawing, drawn at four times those pixels, 336 × 204 px at a page area 360 px wide too, which follows the character, with its name, its archetype, the line „W obozie …” of its card (D-447), „‹” and „›” to the previous and the next character at the camp in the order of the tab „Drużyna” (D-54), round and round, the link „Postać →” to its screen Postać and, in the phone layout, „✕”."
  await onPage(async (page) => {
    const state = team(3);
    const view = await mount(page, state, { width: 360 });
    assert.equal(view.closer(), null);
    await press(view.figures()[1]);
    assert.equal(view.shownName(), nameOf(state, 2));
    await press(view.control("Następna postać"));
    await press(view.control("Zamknij"));
    assert.equal(view.closer(), null);
    assert.equal(view.focused(), view.figures()[2]);
  });
});

test("a press of a pointer takes the nearest figure, whichever control it lands on, and far from all nothing", async () => {
  await onPage(async (page) => {
    const state = team(2);
    const view = await mount(page, state);
    // The second place is 184, 142, and the computer layout draws at twice the pixels.
    await view.pointAt(392, 240);
    assert.equal(view.shownName(), nameOf(state, 2));
    await view.pointAt(600, 40);
    assert.equal(view.shownName(), nameOf(state, 2));
    // The first place is 130, 137: the point stands on its figure, the press on the other's control.
    await view.pointAt(260, 240, view.figures()[1]);
    assert.equal(view.shownName(), nameOf(state, 1));
    // The keyboard goes on from the character taken, not from the control the pointer landed on.
    assert.equal(view.focused(), view.figures()[0]);
  });
});

test("the choice stays over new readings and a change of layout, and a new visit starts it anew", async () => {
  await onPage(async (page) => {
    const state = team(2);
    const view = await mount(page, state);
    await press(view.figures()[1]);
    await view.draw({ state: { ...state } });
    await view.draw({ visit: null });
    assert.equal(view.shownName(), nameOf(state, 2));
    await view.resize(360);
    assert.equal(view.shownName(), nameOf(state, 2));
    await view.draw({ visit: 2 });
    assert.equal(view.closer(), null);
    await view.resize(1280);
    assert.equal(view.shownName(), nameOf(state, 1));
  });
});

const LEAVINGS = [
  ["on the computer with the focus on its control", 1280, null],
  ["on the computer with the focus on „‹”", 1280, "Poprzednia postać"],
  ["on the phone with the focus in the close-up", 360, "Postać →"],
];

// Catches a focus that falls to the page with the control or the close-up that goes.
for (const [where, width, held] of LEAVINGS)
  test(`a chosen character that leaves ${where} drops no focus to the page`, async () => {
    await onPage(async (page) => {
      const state = team(2);
      const view = await mount(page, state, { width });
      await press(view.figures()[0]);
      const target = held === null ? view.figures()[0] : view.control(held);
      target.focus();
      assert.equal(view.focused(), target, "precondition: focused");
      await view.draw({ state: sentOut(state, 1) });
      assert.notEqual(view.focused(), page.root);
      assert.ok(page.root.contains(view.focused()), "on the picture");
      assert.equal(view.shownName(), width < 1280 ? null : nameOf(state, 2));
    });
  });

test("the last character leaving drops no focus to the page", async () => {
  await onPage(async (page) => {
    const state = team(1);
    const view = await mount(page, state);
    view.control("Postać →").focus();
    await view.draw({ state: sentOut(state, 1) });
    assert.notEqual(view.focused(), page.root);
    assert.ok(page.root.contains(view.focused()));
  });
});

const SIZES = [
  ["the computer layout", 1280, 0, "672px", "320px"],
  ["a phone of 360 px", 360, 344, "336px", "160px"],
  ["a content a pixel short of twice the picture", 700, 671, "336px", "160px"],
  ["a content that holds twice the picture", 700, 672, "672px", "320px"],
];

for (const [where, width, content, across, down] of SIZES)
  test(`the picture of ${where} is ${across} by ${down} and the close-up 336 by 204`, async () => {
    // decision: D-1690 "The computer layout draws it at twice the pixels of its drawing, and the phone layout at the larger of one and two times that fits the width of the page"
    // decision: D-1691 "A click or a touch on a character on the camp picture (D-1690) shows its close-up, to the right of the picture in the computer layout and under it in the phone layout: a part of the picture about 84 × 51 pixels of its drawing, drawn at four times those pixels, 336 × 204 px at a page area 360 px wide too, which follows the character, with its name, its archetype, the line „W obozie …” of its card (D-447), „‹” and „›” to the previous and the next character at the camp in the order of the tab „Drużyna” (D-54), round and round, the link „Postać →” to its screen Postać and, in the phone layout, „✕”."
    await onPage(async (page) => {
      Object.defineProperty(page.window.HTMLElement.prototype, "clientWidth", {
        get: () => content,
        configurable: true,
      });
      const view = await mount(page, team(2), { width });
      if (width < 1280) await press(view.figures()[0]);
      const [whole, near] = page.root.querySelectorAll("canvas");
      assert.deepEqual([whole.style.width, whole.style.height], [across, down]);
      assert.deepEqual(
        [near.style.width, near.style.height],
        ["336px", "204px"],
      );
    });
  });

test("a page with no canvas shows the controls and the words of the close-up", async (t) => {
  await onPage(async (page) => {
    drawnPictures(page.window);
    page.window.HTMLCanvasElement.prototype.getContext = () => null;
    const lines = [];
    t.mock.method(console, "error", (line) => lines.push(line));
    const state = team(2);
    const view = await mount(page, state);
    await settle();
    assert.equal(view.figures().length, 2);
    assert.equal(view.shownName(), nameOf(state, 1));
    assert.match(lines.join("\n"), /code=canvas-unavailable/);
  });
});

// Catches a canvas the painter is never shown, and a painting while Siedziba is not shown.
test("the picture and the close-up are painted while Siedziba shows and not while it does not", async () => {
  await onPage(async (page) => {
    drawnPictures(page.window);
    const painted = new Set();
    page.window.HTMLCanvasElement.prototype.getContext = function () {
      const canvas = this;
      const nothing = () => {};
      return {
        canvas,
        clearRect: nothing,
        drawImage: () => painted.add(canvas),
        save: nothing,
        restore: nothing,
        beginPath: nothing,
        ellipse: nothing,
        fill: nothing,
        setTransform: nothing,
        resetTransform: nothing,
      };
    };
    const view = await mount(page, team(2), { visit: null });
    await settle();
    assert.equal(painted.size, 0);
    await view.draw({ visit: 1 });
    await settle();
    const canvases = [...page.root.querySelectorAll("canvas")];
    assert.deepEqual(
      canvases.map((canvas) => painted.has(canvas)),
      [true, true],
    );
  });
});

test("„›” that goes as the camp drops to one character drops no focus to the page", async () => {
  await onPage(async (page) => {
    const state = team(2);
    const view = await mount(page, state);
    view.control("Następna postać").focus();
    const [first] = view.figures();
    const focus = first.focus.bind(first);
    let asked;
    first.focus = (options) => {
      asked = options;
      focus(options);
    };
    await view.draw({ state: sentOut(state, 2) });
    assert.equal(view.focused(), first);
    assert.deepEqual(asked, { preventScroll: true });
  });
});

/** Whether the painter of a lit camp asks to be woken again, as a moving flame does. */
async function wakes(page, reduced) {
  drawnPictures(page.window);
  page.window.matchMedia = (query) => ({
    matches: reduced && query === "(prefers-reduced-motion: reduce)",
    addEventListener() {},
    removeEventListener() {},
  });
  const nothing = () => {};
  page.window.HTMLCanvasElement.prototype.getContext = function () {
    return {
      canvas: this,
      clearRect: nothing,
      drawImage: nothing,
      save: nothing,
      restore: nothing,
      beginPath: nothing,
      ellipse: nothing,
      fill: nothing,
      setTransform: nothing,
      resetTransform: nothing,
    };
  };
  const later = page.window.setTimeout.bind(page.window);
  let asked = 0;
  page.window.setTimeout = (run, ms) => {
    asked += 1;
    return later(run, ms);
  };
  const state = team(1);
  await mount(page, {
    ...state,
    camp: { ...state.camp, campfireMinutes: 100 },
  });
  await settle();
  return asked > 0;
}

for (const [setting, reduced] of [
  ["asks for less motion", true],
  ["asks for nothing", false],
])
  test(`the picture ${reduced ? "stands still" : "moves"} where the system ${setting}`, async () => {
    // decision: D-04 "The browser view draws the game only from the game state, the game's content data, the moment of the browser's clock, which it reads and passes to the simulation, the address of the page for the screen it shows (D-281), the system's setting for reduced motion for the scene (D-317) and for the camp picture of Siedziba (D-1690)"
    // decision: D-1690 "Under the system's setting for reduced motion the characters and the fire stand still at their places, with no walk to the chest."
    await onPage(async (page) => {
      assert.equal(await wakes(page, reduced), !reduced);
    });
  });
