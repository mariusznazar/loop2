// The chronicle of a journey (D-338, D-339, D-344): a memory of its own beside that of the map run,
// which takes the results of the journey alone, and its row of filters. Results come from the real
// functions of the simulation where the case is about the flow of a journey, and are written out by
// hand where the case is about the words one event gives (D-73).
import { assert, inAct, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { createElement } from "react";
import { createRoot } from "react-dom/client";
import {
  advanceMinutes,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import {
  advanceJourney,
  endJourney,
  restartJourney,
  startJourney,
} from "../../dist/browser/sim/journey.js";
import { CAMP } from "../../dist/browser/sim/journey-tiles.js";
import { inJourney, journeyShown } from "../../dist/browser/sim/outing.js";
import { saveCopyAsNewProgram } from "../../dist/browser/sim/programs.js";
import { createChronicle } from "../../dist/browser/view/chronicle.js";
import { TabsArea } from "../../dist/browser/view/tabs-area.js";
import {
  T,
  aboutToEnter,
  always,
  atCamp,
  tripProgram,
} from "../sim/journey-fixture.mjs";

const WANDER = tripProgram({}, always({ kind: "wander" }));
const RETURNED = "Postać wróciła do obozu";

/** The rows of a memory, newest first, as the entries they hold. */
const entriesOf = (chronicle) =>
  chronicle
    .window("all", 100)
    .rows.flatMap((row) => (row.kind === "entry" ? [{ ...row.entry }] : []));
const textsOf = (chronicle) => entriesOf(chronicle).map((entry) => entry.text);

/** Both memories, fed with every result as the game view feeds them. */
function both(state) {
  const journey = createChronicle(state, "journey");
  const map = createChronicle(state);
  let now = state;
  const take = (result, act) => {
    journey.record(result, now, act);
    map.record(result, now, act);
    now = result.state;
    return now;
  };
  return { journey, map, take, state: () => now };
}

/** The game with „Ala” on a journey and no entry recorded yet, and the memories built before it. */
function setOff(program = tripProgram({})) {
  const memories = both(atCamp(program));
  memories.take(startJourney(memories.state(), { characterId: 1 }, T));
  return memories;
}

test("a journey's chronicle begins at its start and takes nothing of a map run that goes on beside it", () => {
  // decision: D-338 "A journey keeps a chronicle of its own of what happened in it, apart from that of a map run."
  const memories = both(atCamp(tripProgram({})));
  memories.take(send(memories.state(), { mapId: "forest", characterId: 2 }, T));
  const ofTheMap = textsOf(memories.map);
  assert.equal(ofTheMap.length, 1, "the map run's wait");
  assert.deepEqual(textsOf(memories.journey), []);

  memories.take(startJourney(memories.state(), { characterId: 1 }, T + 1));
  assert.deepEqual(textsOf(memories.journey), [
    "Czeka — żadna reguła nie pasuje",
  ]);
  assert.deepEqual(textsOf(memories.map), ofTheMap);

  memories.journey.pickFilter("action");
  memories.take(advanceMinutes(memories.state(), 30));
  assert.equal(textsOf(memories.journey).length, 1);
});

test("„Restart” begins the journey's chronicle anew and keeps the picks, and „Zakończ” clears it", () => {
  const memories = setOff();
  memories.journey.record(
    {
      state: journeyShown(memories.state()),
      events: [{ kind: "characterDied", minute: 3, cause: "cold" }],
    },
    journeyShown(memories.state()),
  );
  memories.journey.pickFilter("world");
  assert.equal(textsOf(memories.journey).length, 2);

  memories.take(restartJourney(memories.state(), T + 1));
  assert.deepEqual(textsOf(memories.journey), [
    "Czeka — żadna reguła nie pasuje",
  ]);
  assert.equal(memories.journey.snapshot().filter, "world");
  assert.equal(memories.journey.snapshot().runNumber, 2);

  memories.take(endJourney(memories.state()));
  assert.deepEqual(textsOf(memories.journey), []);
  assert.deepEqual(textsOf(memories.map), []);
});

test("the return ends the journey's chronicle with „Postać wróciła do obozu” in the role of „Teraz”", () => {
  // decision: D-344 "A return of a journey to the camp gives there too the entry „Postać wróciła do obozu”, in the words of „Teraz”."
  const memories = setOff(WANDER);
  const near = aboutToEnter(
    memories.state(),
    T,
    { q: CAMP.q + 1, r: CAMP.r },
    CAMP,
  );
  memories.take({ state: near, events: [] });
  const result = advanceJourney(near, 1);
  memories.take(result);
  assert.deepEqual(entriesOf(memories.journey)[0], {
    kind: "world",
    minute: result.state.journey.minute,
    text: RETURNED,
    role: "positive",
  });
  assert.ok(!textsOf(memories.map).includes(RETURNED));
});

test("a death ends the journey's chronicle with the words of the character's archetype", () => {
  const memories = setOff();
  const shown = journeyShown(memories.state());
  memories.journey.record(
    {
      state: shown,
      events: [{ kind: "characterDied", minute: 7, cause: "cold" }],
    },
    shown,
  );
  assert.equal(textsOf(memories.journey)[0], "Mag zamarzł");
  assert.equal(memories.journey.entriesToDeath(1)[0].minute, 7);
});

test("a journey's chronicle makes no entry of a streak", () => {
  const memories = setOff();
  const shown = journeyShown(memories.state());
  memories.journey.record(
    {
      state: shown,
      events: [{ kind: "streakLost", minute: 5, streak: 3, cause: "cold" }],
    },
    shown,
  );
  assert.equal(textsOf(memories.journey).length, 1);
  assert.deepEqual(memories.journey.window("streak", 10).rows, []);
});

test("an act on the journey's copy is an entry of the journey's chronicle alone", () => {
  const memories = both(atCamp(tripProgram({})));
  memories.take(send(memories.state(), { mapId: "forest", characterId: 2 }, T));
  memories.take(startJourney(memories.state(), { characterId: 1 }, T + 1));
  const ofTheMap = textsOf(memories.map);
  memories.take(
    inJourney(memories.state(), (shown) => setProgram(shown, WANDER)),
    { kind: "edit", move: null },
  );
  memories.take(
    inJourney(memories.state(), (shown) =>
      saveCopyAsNewProgram(shown, "Wędrówka"),
    ),
    { kind: "saveAsNew" },
  );
  const [saved, added] = textsOf(memories.journey);
  assert.equal(saved, "Zapisano jako nowy program „Wędrówka”");
  assert.ok(added.startsWith("Dodano regułę 1.1: "), added);
  assert.deepEqual(textsOf(memories.map), ofTheMap);
});

test("a journey's chronicle built from a loaded game holds the paragraph of its last encounter", () => {
  // decision: D-339 "The chronicle of a journey lives and stands after a load as that of a map run does."
  const { state } = setOff();
  const attacked = {
    ...state(),
    journey: {
      ...state().journey,
      lastCombat: {
        creatureId: "wolf",
        attackMinute: 12,
        resolveMinute: 15,
        result: null,
      },
    },
  };
  assert.deepEqual(
    createChronicle(attacked, "journey").window("all", 10).rows,
    [{ kind: "paragraph", minute: 12 }],
  );
  assert.deepEqual(createChronicle(attacked).window("all", 10).rows, []);
});

test("the row of filters of a journey has no „Passa”", async () => {
  // decision: D-343 "The chronicle of a journey, which has no streak, has no filter „Passa”."
  const { journey, state } = setOff();
  await withPage(async ({ document }) => {
    const container = document.createElement("div");
    document.body.append(container);
    await inAct(() =>
      createRoot(container).render(
        createElement(TabsArea, {
          state: journeyShown(state()),
          chronicle: journey,
          hovered: null,
          onHover: () => {},
        }),
      ),
    );
    assert.deepEqual(
      [...container.querySelectorAll(".chronicle-filters button")].map(
        (button) => button.textContent,
      ),
      ["Wszystko", "Odkrycia", "Czynności", "Walka", "Moje zmiany", "Świat"],
    );
  });
});
