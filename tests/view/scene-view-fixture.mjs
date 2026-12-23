// What the cases of the scene's component share: a host that a case drives by hand, which tells the
// condition of the place and the places of the page elements, and the component mounted on it.
import { inAct } from "./page-document.mjs";
import { createElement } from "react";
import { createRoot } from "react-dom/client";
import { SceneView } from "../../dist/browser/view/scene-view.js";

export const STILL = "data:image/png;base64,still";

/** The places a frame of the canvas gives the page elements: a badge in the middle, nothing else. */
export const BADGE_AT = {
  badge: { x: 168, y: 76 },
  flight: null,
  plaques: [],
};

/** A host that records what the component asks of it and tells what the case sets. */
export function fakeHost(first = "drawn", elements = BADGE_AT) {
  let snapshot = { condition: first };
  let shown = elements;
  const listeners = { condition: new Set(), elements: new Set() };
  const listen = (set) => (listener) => {
    set.add(listener);
    return () => set.delete(listener);
  };
  const calls = [];
  return {
    calls,
    host: {
      read: (state, events) => calls.push({ kind: "read", state, events }),
      attach(place) {
        calls.push({ kind: "attach", place, connected: place.isConnected });
        return () => calls.push({ kind: "detach", place });
      },
      snapshot: () => snapshot,
      subscribe: listen(listeners.condition),
      elements: () => shown,
      subscribeElements: listen(listeners.elements),
    },
    async condition(next) {
      await inAct(() => {
        snapshot = { condition: next };
        for (const listener of listeners.condition) listener();
      });
    },
    async show(next) {
      await inAct(() => {
        shown = next;
        for (const listener of listeners.elements) listener();
      });
    },
  };
}

/** The component mounted once on `fake` and drawn again at each state given, with its events. */
export async function mounted({ document }, state, fake = fakeHost()) {
  const container = document.createElement("div");
  document.body.append(container);
  const root = createRoot(container);
  const draw = (next, events) =>
    inAct(() =>
      root.render(
        createElement(SceneView, {
          host: fake.host,
          state: next,
          events,
          stillPicture: STILL,
        }),
      ),
    );
  await draw(state);
  return { container, draw, fake, scene: () => container.firstElementChild };
}
