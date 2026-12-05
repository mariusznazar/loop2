// Probe of the reviewer of the return step: on the screen Mapy, hint 1's frame lies over the lines
// above the list "Program:" (maps-screen.css `.maps-who-program > .hint-place { bottom: 100% }`), the
// character's name link among them. The boxes are given by hand, as jsdom lays nothing out: the frame
// at [100, 200], the name link of the first character at [130, 150] (above the list, under the frame),
// the select of the list at [150, 170] (after the stack, made to lie under the frame for contrast).
// The probe prints whether each is `inert`.
import { inAct, withPage } from "../../../../tests/view/page-document.mjs";
import { test } from "node:test";
import { createCharacter, newGame } from "../../../../dist/browser/sim/game.js";
import { createHintTracker } from "../../../../dist/browser/view/hint-tracker.js";
import { createMapsScreen } from "../../../../dist/browser/view/maps-screen.js";
import { withEdgeSolved } from "../../../../tests/sim/understanding-fixture.mjs";

const NOW = 1_800_000_000_000;
const MAP = "forestEdge";

test("probe: reach under hint 1's frame on the screen Mapy", async () => {
  await withPage(async ({ root, window }) => {
    let state = newGame();
    state = createCharacter(state, "Ala").state;
    state = withEdgeSolved(state);
    const box = { state };
    const tracker = createHintTracker({
      get: () => box.state,
      halted: () => false,
      act(body) {
        body((result) => {
          box.state = result.state;
        });
      },
    });
    const noop = () => undefined;
    const controls = { pick: noop, enter: noop, startLoop: noop, stop: noop, judge: noop, hints: tracker };
    const propsOf = (s) => ({ state: s, nowMs: NOW, mapId: MAP, readRecord: () => null, readMapRecord: () => null });
    window.Element.prototype.getBoundingClientRect = function rect() {
      let span = [0, 0, 0, 0];
      if (this.closest(".hint") !== null) span = [100, 200, 0, 400];
      else if (this.matches("a.maps-who-name")) span = [130, 150, 0, 100];
      else if (this.matches(".maps-who-program select")) span = [150, 170, 0, 100];
      const [top, bottom, left, right] = span;
      return { top, bottom, left, right, width: right - left, height: bottom - top };
    };
    let screen = null;
    await inAct(() => {
      screen = createMapsScreen({ controls, props: propsOf(box.state) });
      root.append(screen.element);
    });
    await inAct(() => screen.update(propsOf(box.state)));
    await inAct(() => screen.update(propsOf(box.state)));
    const frames = root.querySelectorAll(".hint").length;
    const name = root.querySelector("a.maps-who-name");
    const select = root.querySelector(".maps-who-program select");
    const placeBeforeName =
      (name.compareDocumentPosition(root.querySelector(".hint-place")) & 4) !== 0;
    console.log(
      `PROBE frames=${frames} stackAfterName=${placeBeforeName} nameInert=${name.hasAttribute("inert")} selectInert=${select.hasAttribute("inert")}`,
    );
  });
});
