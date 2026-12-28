// The furnace of a map in the chronicle and in the body row: the entry of a furnace going out and the
// words of the explanation of temperature on its tile. Each case composes its own map with a furnace.
import assert from "node:assert/strict";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { neighbours, offsetToAxial } from "../../dist/browser/sim/hex.js";
import { newMapRun, stepMinute } from "../../dist/browser/sim/run.js";
import {
  bodyExplanation,
  bodyRowCells,
} from "../../dist/browser/view/body-row.js";
import { eventEntries } from "../../dist/browser/view/chronicle-entries.js";
import { programFromRules } from "../sim/program-fixture.mjs";

const withFurnace = { ...MAPS.forest, furnace: { col: 2, row: 1 } };
const furnaceAt = offsetToAxial(2, 1);
const IDLE = programFromRules();

/** A map run on `withFurnace`, its character on the furnace's tile, the furnace in the given state. */
function started(minutesLeft, emberMinutesLeft = 0) {
  const { run } = newMapRun(withFurnace, 3, IDLE, {
    mapId: "forest",
    characterId: 1,
  });
  return {
    ...run,
    character: { ...run.character, at: furnaceAt },
    furnace: { ...run.furnace, minutesLeft, emberMinutesLeft },
  };
}

/** The texts, kinds and roles of the chronicle's entries of one game minute of `run`. */
function written(run) {
  return stepMinute(run, withFurnace, IDLE)
    .events.flatMap((event) => eventEntries(event, {}))
    .filter((entry) => entry.kind !== "action");
}

const OUT = { kind: "world", minute: 1, text: "Piec wygasł", role: "text" };

test("a furnace that goes out writes one line of the kind Świat", () => {
  // decision: D-344 "„Piec wygasł” stands there too, in `text`, when the furnace of the map goes out (D-992)."
  // Breaks: no event of the furnace going out, or an entry in another kind, role or words.
  assert.deepEqual(written(started(1)), [OUT]);
});

test("a furnace that goes out in a minute of an encounter writes its line too", () => {
  // Breaks: the minutes of combat pass the world without the event of the furnace.
  // decision: D-348 "The running out of the burning minutes of the furnace of the map (D-992) is such an event of the simulation too."
  const run = {
    ...started(1),
    current: null,
    activeCombat: { creatureId: "wolf", attackMinute: 0, resolveMinute: 100 },
  };
  assert.deepEqual(written(run), [OUT]);
});

test("a furnace that burns on, one whose embers pass and one that goes on cold write nothing", () => {
  // Breaks: the line written at the end of the embers, or in every minute of a cold furnace.
  assert.deepEqual(written(started(2)), []);
  assert.deepEqual(written(started(0, 1)), []);
  assert.deepEqual(written(started(0)), []);
});

const BOTH_WARM =
  "a ognisko podnosi ją o 0,5 °C na minutę, piec o 0,5 °C na minutę, najwyżej do 37 °C.";

test("on the furnace's tile the explanation of temperature gives the warmth of the furnace beside the campfire's", () => {
  // Breaks: the furnace's warmth left out where the character stands at it.
  const run = started(30);
  const words = bodyExplanation("temperature", withFurnace, run.character, run);
  assert.ok(words.endsWith(BOTH_WARM), words);
});

test("on another tile and on a map without a furnace the explanation names the campfire alone", () => {
  // Breaks: the furnace named wherever the map holds one, or for a run with none.
  const run = started(30);
  const beside = neighbours(run.tiles, furnaceAt)[0].at;
  for (const other of [
    { ...run, character: { ...run.character, at: beside } },
    { ...run, furnace: null },
  ]) {
    const words = bodyExplanation(
      "temperature",
      withFurnace,
      other.character,
      other,
    );
    assert.ok(
      words.endsWith(
        "a ognisko podnosi ją o 0,5 °C na minutę, najwyżej do 37 °C.",
      ),
      words,
    );
  }
});

test("by the burning furnace the note under temperature reads „przy ogniu” and the frame warms", () => {
  // Breaks: the body row reading the campfires alone, so that the furnace's warmth does not show.
  const [temperature] = bodyRowCells(started(30), withFurnace);
  assert.deepEqual(temperature.note, { text: "przy ogniu", danger: false });
  assert.equal(temperature.frame, "warming");
});
