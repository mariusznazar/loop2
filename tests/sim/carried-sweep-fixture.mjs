// The sweep of the whole reader of saved game states (D-206, D-213): each value a document can hold,
// at any place of it. It is dealt out to files that run beside one another, since every request waits
// for the longest file.
import assert from "node:assert/strict";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import { carry, holderOf } from "./carried-reading.mjs";
import {
  DOCUMENT,
  HEADQUARTERS,
  HOSTILE_VALUES,
  placesIn,
} from "./saved-game-fixture.mjs";

/** How many files share the sweep: `carried-sweep-1.test.mjs` up to this number. */
export const SHARES = 4;

const PUT = [...HOSTILE_VALUES, Number.MAX_SAFE_INTEGER, "__proto__"];

/** Whether a place stands in a tile after the first of its map, of the same shape as the first. */
const inLaterTile = (path) => {
  const at = path.indexOf("tiles");
  return at >= 0 && path[at + 1] !== undefined && path[at + 1] !== "0";
};

/** The places an end not settled is read with: the character and the ends of the run, and the team. */
const readAtTheEnd = ([, part, field]) =>
  part === "team" ||
  (part === "run" && /^(character|death|completion|solved)/.test(field));

/** `DOCUMENT` with its run ended by `end`, which is not settled. */
function withEnd(end) {
  const document = structuredClone(DOCUMENT);
  document.game.run[end] = { minute: 212, cause: "cold" };
  return document;
}

/** Every document of the sweep with its places, the same whichever file asks. */
function swept() {
  const all = [DOCUMENT, HEADQUARTERS].map((document) => ({
    document,
    places: placesIn(document).filter((path) => !inLaterTile(path)),
  }));
  const atTheEnd = ["death", "completion"].map(withEnd).map((document) => ({
    document,
    places: placesIn(document).filter(readAtTheEnd),
  }));
  return [...all, ...atTheEnd];
}

/** Carries `document` and fails where that throws, or where the load refuses the game it gives. */
function carriedWithoutThrowing(name, document) {
  let answer;
  assert.doesNotThrow(() => {
    answer = carry(document);
  }, name);
  if (answer.kind === "carried")
    assert.equal(loadSavedGame(savedGame(answer.state)).ok, true, name);
}

/**
 * Carries a copy of `document` with each hostile value in each of `places`, and with the place taken
 * out. One copy serves the sweep, each place put back after its turn, as the carrying changes nothing
 * of a document and a copy for each value would take most of the time.
 */
function sweep(document, places) {
  const copy = structuredClone(document);
  for (const path of places) {
    const label = path.join(".");
    const key = path.at(-1);
    const holder = holderOf(copy, path);
    const stood = holder[key];
    for (const hostile of PUT) {
      holder[key] = hostile;
      carriedWithoutThrowing(label, copy);
    }
    delete holder[key];
    carriedWithoutThrowing(`${label} removed`, copy);
    holder[key] = stood;
  }
  assert.deepEqual(copy, document);
}

/** Sweeps the share of the places that the number in the name of `testFile`, its address, stands for. */
export function sweepShareOf(testFile) {
  const share = Number(/\/carried-sweep-(\d+)\.test\.mjs$/.exec(testFile)?.[1]);
  assert.ok(
    share >= 1 && share <= SHARES,
    `precondition: ${testFile} is the file of one of the ${SHARES} shares`,
  );
  for (const { document, places } of swept()) {
    assert.ok(places.length > 50, "precondition: the sweep reaches the game");
    // Dealt one by one, so that the places dear to carry are spread over the files.
    sweep(
      document,
      places.filter((_, at) => at % SHARES === share - 1),
    );
  }
}
