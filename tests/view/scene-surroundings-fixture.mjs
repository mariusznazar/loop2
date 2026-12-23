// The stand-in of what the scene's host takes from the browser, one for the tests that build the real
// host, so that a new field of `SceneSurroundings` is given here once. A case overrides what it drives.

/** A value of the browser that stays as it is while a case runs. */
export const steady = (value) => ({
  value: () => value,
  watch: () => () => {},
});

/** A value of the browser that the case changes, as the host watches it. */
export function watched(first) {
  let value = first;
  const listeners = new Set();
  return {
    value: () => value,
    watch(changed) {
      listeners.add(changed);
      return () => listeners.delete(changed);
    },
    set(next) {
      value = next;
      for (const listener of [...listeners]) listener();
    },
  };
}

/**
 * A page where nothing happens by itself: a still clock, no frame run, motion as it is, the tab in
 * front, a scene of the large size at density 1 whose place tells nothing.
 */
export const sceneSurroundings = (driven = {}) => ({
  readLook: () => null,
  now: () => 0,
  requestFrame: () => 0,
  cancelFrame: () => {},
  reducedMotion: steady(false),
  tabInFront: steady(true),
  density: steady(1),
  sizeOf: () => ({ width: 672, height: 304 }),
  watchPlace: () => () => {},
  ...driven,
});

/** An empty element of the page, which holds what is put into it. */
export function emptyPlace() {
  const place = {
    children: [],
    append(child) {
      child.remove();
      child.parent = place;
      place.children.push(child);
    },
  };
  return place;
}

/** A canvas outside any document, which tells the events the case dispatches on it. */
export function fakeCanvas(getContext) {
  const canvas = Object.assign(new EventTarget(), {
    parent: null,
    getContext,
    remove() {
      if (canvas.parent === null) return;
      const { children } = canvas.parent;
      children.splice(children.indexOf(canvas), 1);
      canvas.parent = null;
    },
  });
  return canvas;
}
