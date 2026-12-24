// Crafted values of `warmMeal` against the strict load; run from the worktree root after a build.
import { loadSavedGame } from "../../dist/browser/sim/saved-game.js";
import {
  DOCUMENT,
  HEADQUARTERS,
} from "../../tests/sim/saved-game-fixture.mjs";

const accessor = Object.defineProperty({}, "minutesLeft", {
  enumerable: true,
  get() {
    throw new Error("accessor called");
  },
});
const revoked = Proxy.revocable({}, {});
revoked.revoke();

const CASES = {
  accessor,
  inherited: Object.create({ minutesLeft: 5 }),
  protoKey: JSON.parse('{"minutesLeft":5,"__proto__":{}}'),
  symbolKey: { minutesLeft: 5, [Symbol("x")]: 1 },
  array: [5],
  nan: { minutesLeft: NaN },
  infinity: { minutesLeft: Infinity },
  huge: { minutesLeft: 1e300 },
  negative: { minutesLeft: -1 },
  objectValue: { minutesLeft: { valueOf: () => 5 } },
  undefinedValue: undefined,
  falseValue: false,
  zero: 0,
  text: "x",
  meal61: { minutesLeft: 61 },
  meal90: { minutesLeft: 90 },
};

const places = [
  ["manual", DOCUMENT, (g) => g.run],
  ["loop", HEADQUARTERS, (g) => g.loops[1].run],
];
for (const [place, source, runOf] of places)
  for (const [name, value] of Object.entries(CASES)) {
    const document = structuredClone(source);
    runOf(document.game).warmMeal = value;
    try {
      const result = loadSavedGame(document);
      console.log(place, name, result.ok ? "LOADED" : result.reason);
    } catch (error) {
      console.log(place, name, "THREW", error.message);
    }
  }

// The same out-of-data number on the Otulina beside it, for comparison.
const document = structuredClone(DOCUMENT);
document.game.run.wrap = { kind: "timed", minutesLeft: 100000 };
console.log("manual otulina 100000", loadSavedGame(document).ok);
