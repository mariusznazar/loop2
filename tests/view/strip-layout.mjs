// The layout a strip of Mapy has in a browser, which jsdom does not give (D-264, D-88): the scroll box
// of each strip (`.region-scroll`) is `view` px wide, its content as wide as its track, and its
// scrollLeft is held and kept between 0 and the end, as a browser keeps it. No scroll event comes of
// a change of scrollLeft here, as none does in jsdom; a case fires it, as the browser would. It
// imports no jsdom and is no test file: a test of the strips calls it with the window of its page.
// The real layout is the browser check's (D-88).

/** Gives the page's strips the width `view`, and what a scroll box does with scrollLeft. */
export function layOutStrips(window, view) {
  const proto = window.HTMLElement.prototype;
  const base = Object.getOwnPropertyDescriptor(
    window.Element.prototype,
    "scrollLeft",
  );
  const isStrip = (element) => element.classList.contains("region-scroll");
  const contentOf = (element) =>
    Math.max(
      view,
      Number.parseFloat(
        element.querySelector(".region-track").style.minWidth || "0",
      ),
    );
  const left = new WeakMap();
  Object.defineProperty(proto, "clientWidth", {
    configurable: true,
    get() {
      return isStrip(this) ? view : 0;
    },
  });
  Object.defineProperty(proto, "scrollWidth", {
    configurable: true,
    get() {
      return isStrip(this) ? contentOf(this) : 0;
    },
  });
  Object.defineProperty(proto, "scrollLeft", {
    configurable: true,
    get() {
      return isStrip(this) ? (left.get(this) ?? 0) : base.get.call(this);
    },
    set(value) {
      if (!isStrip(this)) {
        base.set.call(this, value);
        return;
      }
      left.set(this, Math.min(Math.max(value, 0), contentOf(this) - view));
    },
  });
}
