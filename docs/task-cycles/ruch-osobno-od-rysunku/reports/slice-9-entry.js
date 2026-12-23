// One build of the game's scene: the real host, stage and SceneView, on a clock held by the page.
import { createElement } from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { createSceneHost, pageSurroundings } from "./view/scene-host.js";
import { openStage } from "./view/stage.js";
import { SceneView } from "./view/scene-view.js";

window.harness = async ({ reducedMotion = false }) => {
  await Promise.all([...document.fonts].map((face) => face.load()));
  let clock = 1000;
  let frames = new Map();
  let timers = [];
  let next = 1;
  const still = (value) => ({ value: () => value, watch: () => () => {} });
  const host = createSceneHost({
    ...pageSurroundings(window),
    now: () => clock,
    requestFrame: (run) => (frames.set(next, run), next++),
    cancelFrame: (id) => frames.delete(id),
    reducedMotion: still(reducedMotion),
    tabInFront: still(true),
    density: still(1),
    watchPlace: () => () => {},
    createCanvas: () => document.createElement("canvas"),
    openStage,
    async loadPicture(href) {
      const picture = document.createElement("img");
      picture.src = href;
      await picture.decode();
      return picture;
    },
    later: (run, ms) => timers.push({ run, due: clock + ms }),
  });
  const root = createRoot(document.getElementById("root"));
  host.enter();
  const painted = () =>
    new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
  window.read = async (t, state, events) => {
    clock = 1000 + t;
    flushSync(() =>
      root.render(createElement(SceneView, { host, state, events, stillPicture: "" })),
    );
    for (let i = 0; i < 500 && host.snapshot().condition === "waiting"; i++)
      await new Promise((done) => setTimeout(done, 10));
    flushSync(() => {});
  };
  window.shoot = async (t) => {
    clock = 1000 + t;
    flushSync(() => {
      for (const timer of timers.filter((x) => x.due <= clock)) timer.run();
      timers = timers.filter((x) => x.due > clock);
      const due = [...frames.values()];
      frames = new Map();
      for (const run of due) run();
    });
    await document.fonts.ready;
    await painted();
    const canvas = document.querySelector(".scene canvas");
    const gl = canvas?.getContext("webgl2");
    const info = gl?.getExtension("WEBGL_debug_renderer_info");
    const box = document.querySelector(".scene").getBoundingClientRect();
    return {
      condition: host.snapshot().condition,
      still: document.querySelector(".scene-still") !== null,
      badge: document.querySelectorAll(".scene-badge").length,
      plaques: document.querySelectorAll(".scene-discovery-plaque").length,
      size: `${box.width}x${box.height}`,
      renderer: info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : null,
    };
  };
};
