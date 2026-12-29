// The entries of those fed on a map (D-344, D-1090, D-1091): the event of a portion given and of one of
// them who got hungry turned into the words of the chronicle. No map of the game has anybody to feed
// yet, so the case that plays a map run patches Las. The words are the decision's, written out by hand.
import assert from "node:assert/strict";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import {
  advanceMinutes,
  createCharacter,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { createChronicle } from "../../dist/browser/view/chronicle.js";
import { eventEntries } from "../../dist/browser/view/chronicle-entries.js";
import { programFromRules } from "../sim/program-fixture.mjs";
import {
  newKnowingGame,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";

const portion = (person, item) => ({
  kind: "fedPortion",
  minute: 12,
  person,
  item,
});

// Catches an entry missing for a portion, a verb in the wrong gender or an item not in the accusative.
for (const [person, item, text] of [
  ["oldMan", "berrySoup", "Starzec zjadł zupę jagodową"],
  ["girl", "berry", "Dziewczynka zjadła jagodę"],
]) {
  test(`a portion given writes „${text}” once, in the kind „Świat” and the role text`, () => {
    // decision: D-344 "A portion given to one of those fed on the map (D-1091) stands there too, in `text`, as „Starzec zjadł zupę jagodową”"
    assert.deepEqual(eventEntries(portion(person, item), null), [
      { kind: "world", minute: 12, text, role: "text" },
    ]);
  });
}

// Catches an entry of hunger outside the losses of the streak, or one in the wrong gender.
for (const [person, text] of [
  ["girl", "Dziewczynka jest głodna"],
  ["oldMan", "Starzec jest głodny"],
]) {
  test(`one who gets hungry writes „${text}” once, with the losses of the streak and in danger`, () => {
    // decision: D-344 "One of them who gets hungry gives one entry at each fall below the threshold of hunger (D-1090), as „Dziewczynka jest głodna”, which stands in `danger` with the losses of the streak and not in „Świat”."
    assert.deepEqual(
      eventEntries({ kind: "fedHungry", minute: 40, person }, null),
      [{ kind: "streak", minute: 40, text, role: "danger" }],
    );
  });
}

// Catches an entry of hunger in every minute it lasts, or none when the chronicle records a real run.
test("a map run writes the entry of hunger of each of those fed once, at the minute of the fall", (t) => {
  const original = MAPS.forest;
  MAPS.forest = {
    ...original,
    fed: { at: { col: 2, row: 1 }, people: ["oldMan", "girl"] },
  };
  t.after(() => {
    MAPS.forest = original;
  });
  const program = programFromRules({
    condition: { kind: "always" },
    action: { kind: "explore" },
  });
  const game = setProgram(withEdgeSolved(newKnowingGame()), program).state;
  const sent = send(
    createCharacter(game, "Ala").state,
    { mapId: "forest", characterId: 1 },
    1_760_000_000_000,
  ).state;
  let state = {
    ...sent,
    run: {
      ...sent.run,
      fed: sent.run.fed.map((person) => ({ ...person, satiety: 30 })),
    },
  };
  const chronicle = createChronicle(state);
  for (let minute = 1; minute <= 5; minute += 1) {
    const result = advanceMinutes(state, 1);
    chronicle.record(result, state);
    state = result.state;
  }
  const hunger = chronicle
    .window("streak", 100)
    .rows.map((row) => row.entry)
    .filter((entry) => entry.text.includes("jest głodn"));
  assert.deepEqual(
    hunger.map(({ minute, text }) => `${minute} ${text}`).sort(),
    ["1 Dziewczynka jest głodna", "1 Starzec jest głodny"],
  );
});
