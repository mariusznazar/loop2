import { inAct, withPage } from "../../tests/view/page-document.mjs";
import { test } from "node:test";
import { SCENE_FIRE } from "../../dist/browser/sim/data/scene.js";
import { createChronicle } from "../../dist/browser/view/chronicle.js";
import { createRunScreen } from "../../dist/browser/view/run-screen.js";
import { createRunScreenState } from "../../dist/browser/view/run-screen-state.js";
import { createSceneHost } from "../../dist/browser/view/scene-host.js";
import { doing } from "../../tests/view/scene-timeline-fixture.mjs";

const fixed = (value) => ({ value: () => value, watch: () => () => {} });
function realHost(page, told = {}) {
  const draws = [];
  const host = createSceneHost({
    readLook: () => ({}),
    now: () => 0,
    requestFrame: () => 1,
    cancelFrame() {},
    reducedMotion: fixed(false),
    tabInFront: fixed(true),
    density: fixed(1),
    sizeOf: () => ({ width: 672, height: 304 }),
    watchPlace(_place, watcher) {
      told.watcher = watcher;
      return () => {};
    },
    createCanvas() {
      const canvas = page.document.createElement("canvas");
      canvas.getContext = () => ({});
      return canvas;
    },
    openStage: () => ({ draw: (shown) => draws.push(shown), release() {} }),
    loadPicture: async () => ({}),
    later() {},
  });
  return { host, draws };
}
const settle = () => new Promise((resolve) => setTimeout(resolve, 20));
const withFire = (state) => ({
  ...state,
  run: {
    ...state.run,
    campfires: [{ at: state.run.character.at, minutesLeft: 60 }],
  },
});

for (const broken of [false, true])
  test(`the whole run screen, fault in the scene's own code: ${broken}`, async (t) => {
    const lines = [];
    t.mock.method(console, "error", (line) =>
      lines.push(String(line).slice(0, 160)),
    );
    await withPage(async (page) => {
      const start = doing({ kind: "explore" });
      const { host } = realHost(page);
      const screenState = createRunScreenState({
        game: { get: () => start, halted: () => false },
        reducedMotion: () => false,
      });
      const panel = {
        element: page.document.createElement("div"),
        update() {},
        scrollToRule() {},
      };
      const controls = new Proxy({}, { get: () => () => {} });
      const screen = createRunScreen(
        panel,
        controls,
        createChronicle(start),
        screenState,
        undefined,
        { host, stillPicture: "data:," },
      );
      page.document.body.append(screen.element);
      await inAct(async () => {
        host.enter();
        await settle();
      });
      await inAct(() => screen.update(start, start.run, []));
      const told = () =>
        `${host.snapshot().condition}, children ${screen.element.childElementCount}, characters ${screen.element.textContent.length}`;
      console.log("before:", told());
      const next = withFire(start);
      const place = SCENE_FIRE.place;
      if (broken) SCENE_FIRE.place = undefined;
      let thrown = "nothing";
      try {
        await inAct(() => screen.update(next, next.run, []));
      } catch (error) {
        thrown = error.message;
      }
      SCENE_FIRE.place = place;
      console.log("after:", told(), "| thrown out of update:", thrown);
      console.log("console:", lines);
    });
  });

test("a scene uncovered after the window", async () => {
  await withPage(async (page) => {
    const told = {};
    const { host, draws } = realHost(page, told);
    const place = page.document.createElement("div");
    page.document.body.append(place);
    host.enter();
    host.attach(place);
    await settle();
    const state = { ...doing({ kind: "explore" }), paused: true };
    host.read(state, []);
    const before = draws.length;
    host.cover(true);
    told.watcher.inWindow(false);
    host.read(withFire(state), []);
    host.cover(false);
    console.log("frames drawn at the uncovering:", draws.length - before);
    told.watcher.inWindow(true);
    console.log("after the observer's word:", draws.length - before);
  });
});
