// The texts of the end-of-run window (D-368, D-132, D-133, D-135,
// D-185, D-216, D-122, D-93, D-53, D-136): the title and its role, the line of the longest streak
// against the map's streak, the line of what the end cost or gave, the discovery and whether its rule
// can be added, the rules that never fired, the shares of time, the trip rows and the buttons of the
// way on. Each case states the words it expects, written out from the decisions (D-73).
import assert from "node:assert/strict";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import {
  createCharacter,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { emptyProgram } from "../../dist/browser/sim/programs.js";
import { MINUTE_KINDS } from "../../dist/browser/sim/run-record.js";
import {
  discoveryLine,
  endCostLine,
  endRenewalLine,
  endTitle,
  longestStreakLine,
  renewalSpanText,
  timeShares,
  tripRows,
  unfiredRules,
  wayOnButtons,
} from "../../dist/browser/view/end-window-lines.js";
import { programFromRules } from "../sim/program-fixture.mjs";
import {
  completeRevelation,
  newKnowingGame,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";

const REAL_MS = 1760000000000;
const ALWAYS = { kind: "always" };
const rule = (action) => ({ condition: ALWAYS, action });

/** A game with a map run of the map given, sent under the rules given. */
function sent(rules, mapId = "forest") {
  const program = setProgram(
    withEdgeSolved(newKnowingGame()),
    programFromRules(...rules),
  ).state;
  return send(
    createCharacter(program, "Ala").state,
    { mapId, characterId: 1 },
    REAL_MS,
  ).state;
}

const RUNNING = sent([]);

/** The same game with the fields of its map run given, such as a death or a completion. */
function withRun(state, fields) {
  return { ...state, run: { ...state.run, ...fields } };
}

/** The map run of the running game with the fields given. */
function runOf(fields) {
  return { ...RUNNING.run, ...fields };
}

/** Every kind of the closed list at 0 game minutes, with the counts given for some kinds. */
function minutes(counts) {
  return Object.fromEntries(
    MINUTE_KINDS.map((kind) => [kind, counts[kind] ?? 0]),
  );
}

// Catches a title that is the death's words in another role, or a completion that shows the cause or
// is missing from a map run that ended in a completion of another map (D-334, D-132).
test("the title after a death is the words of its cause in text-strong, after a completion the map's completion text in positive", () => {
  // decision: D-132 "After a completion the screen stays on the state of the game minute of the completion and time stands still for that map run, and „Teraz” reads the map's completion text, in Las „Las rozwiązany” and in Las — głębiej „Las — głębiej rozwiązany”, in the role `positive`, the clock in the header standing at that game minute, such as „Minuta 480”, and the end-of-run window (D-368) opens of itself over the screen, its header included and the menu bar not, under the same completion text as its title, in the role `positive`"
  // decision: D-368 "When a manual map run ends in a character's death or a completion, the end-of-run window opens of itself over the screen of the map run"
  assert.equal(endTitle(RUNNING), null, "a running map run has no title");
  for (const [cause, text] of [
    ["cold", "Mag zamarzł"],
    ["hunger", "Mag umarł z głodu"],
    ["combat", "Mag zginął w walce"],
  ]) {
    assert.deepEqual(
      endTitle(
        withRun(RUNNING, { minute: 312, death: { minute: 312, cause } }),
      ),
      { text, role: "text-strong" },
    );
  }
  assert.deepEqual(
    endTitle(withRun(RUNNING, { minute: 480, completion: { minute: 480 } })),
    { text: "Las rozwiązany", role: "positive" },
  );
  assert.deepEqual(
    endTitle(
      withRun(RUNNING, {
        mapId: "forestDeep",
        minute: 540,
        completion: { minute: 540 },
      }),
    ),
    { text: "Las — głębiej rozwiązany", role: "positive" },
  );
});

// Catches the longest streak shown as the streak of the current run, a met requirement in another role,
// a line on a map that asks no streak, or a share that counts the longest streak against the wrong number
// (D-135, D-133). 116/480 is the example of D-135; 116 / 480 is hand-derived.
test("the longest streak line gives the longest streak against the map's streak, positive where met, and none where the map asks no streak", () => {
  // decision: D-135 "A manual map run keeps the longest streak it reached, and the end-of-run window (D-368) shows it against the map's condition, as „najdłuższa passa {longest}/{required}” with its bar in the form of the bar of the solving condition in the header (D-133)"
  // decision: D-368 "When a manual map run ends in a character's death or a completion, the end-of-run window opens of itself over the screen of the map run"
  assert.deepEqual(
    longestStreakLine(runOf({ longestStreak: 116 }), MAPS.forest),
    { text: "najdłuższa passa 116/480", share: 116 / 480, role: "text" },
  );
  assert.deepEqual(
    longestStreakLine(runOf({ longestStreak: 480 }), MAPS.forest),
    { text: "najdłuższa passa 480/480", share: 1, role: "positive" },
  );
  assert.deepEqual(
    longestStreakLine(runOf({ longestStreak: 120 }), MAPS.forestDeep),
    { text: "najdłuższa passa 120/540", share: 120 / 540, role: "text" },
  );
  assert.equal(
    longestStreakLine(runOf({ longestStreak: 3 }), {
      ...MAPS.forest,
      solving: { defeatedAttacks: 2 },
    }),
    null,
  );
});

// Catches a deposit line that follows the copy after the completion, or one that stands with a death
// (D-185, D-216). The deposit line keeps the text the trip lines already give, with its full stop.
test("the cost line after a completion is the deposit frozen at the completion, unchanged by later edits of the copy", () => {
  // decision: D-185 "After completion the line „Do skrzynki: {item} {count}, ….” or „Do skrzynki nic nie trafiło.” in `text-secondary` stands in the section of the end-of-run window (D-368) saying what the end gave, until „Restart” or „Zakończ”"
  const done = withRun(RUNNING, {
    minute: 480,
    streak: 480,
    completion: { minute: 480 },
    deposited: [{ item: "stick", count: 3 }],
  });
  assert.deepEqual(endCostLine(done), {
    text: "Do skrzynki: patyk 3.",
    role: "text-secondary",
  });
  const edited = setProgram(done, emptyProgram()).state;
  assert.deepEqual(endCostLine(edited), {
    text: "Do skrzynki: patyk 3.",
    role: "text-secondary",
  });
  assert.deepEqual(
    endCostLine(
      withRun(RUNNING, {
        minute: 480,
        streak: 480,
        completion: { minute: 480 },
        deposited: [],
      }),
    ),
    { text: "Do skrzynki nic nie trafiło.", role: "text-secondary" },
  );
});

// Catches a used-up line that reads the uses spent as the uses left, a count other than the data's, a
// span other than the data's four hours, a line in the other role, or a line shown while the death is
// unsettled (D-216, D-39). The data's count is 3 and its span 240 real minutes; the words are D-216's.
test("after a death that spent a use the cost line gives the uses left in text-secondary, a missing one in danger with the generation, and nothing while the death is unsettled", () => {
  // decision: D-216 "After a character's death, in the section of the end-of-run window (D-368) saying what it cost, until „Restart” or „Zakończ” and after a load too, a line stands: „Zużyte jedno użycie wskrzeszenia drużyny: wprawa z tego przejścia przepada, wcześniejsza i wykupione stopnie zostają. Po tej śmierci zostały użycia {u} z {c}; zużyte wracają po kolei, jedno {r} czasu realnego, a jedno od razu przy pierwszym rozwiązaniu mapy, której żadna postać drużyny jeszcze nie rozwiązała.”"
  const dead = (deathSettlement) =>
    withRun(RUNNING, {
      minute: 312,
      death: { minute: 312, cause: "cold" },
      deathSettlement,
    });
  assert.deepEqual(
    endCostLine(dead({ kind: "resurrectionUsed", usesSpent: 1 })),
    {
      text: "Zużyte jedno użycie wskrzeszenia drużyny: wprawa z tego przejścia przepada, wcześniejsza i wykupione stopnie zostają. Po tej śmierci zostały użycia 2 z 3; zużyte wracają po kolei, jedno co 4 godziny czasu realnego, a jedno od razu przy pierwszym rozwiązaniu mapy, której żadna postać drużyny jeszcze nie rozwiązała.",
      role: "text-secondary",
    },
  );
  assert.equal(
    endCostLine(dead({ kind: "resurrectionUsed", usesSpent: 3 })).text,
    "Zużyte jedno użycie wskrzeszenia drużyny: wprawa z tego przejścia przepada, wcześniejsza i wykupione stopnie zostają. Po tej śmierci zostały użycia 0 z 3; zużyte wracają po kolei, jedno co 4 godziny czasu realnego, a jedno od razu przy pierwszym rozwiązaniu mapy, której żadna postać drużyny jeszcze nie rozwiązała.",
    "the last use spent leaves 0 of 3 in the same role",
  );
  assert.deepEqual(endCostLine(dead({ kind: "progressLost", generation: 3 })), {
    text: "Wskrzeszenie drużyny nie miało żadnego użycia: postać straciła całą wprawę i wykupione stopnie. Teraz to pokolenie 3.",
    role: "danger",
  });
  assert.equal(endCostLine(dead(null)), null);
});

// Catches the line of the death of a character with no practice standing in the other role, or with
// a use spent or a generation in it (D-216, D-190, D-39).
test("after the death of a character with no practice the cost line says the death spared the team's resurrection, in text-secondary", () => {
  // decision: D-216 "After a character's death, in the section of the end-of-run window (D-368) saying what it cost, until „Restart” or „Zakończ” and after a load too, a line stands: „Zużyte jedno użycie wskrzeszenia drużyny: wprawa z tego przejścia przepada, wcześniejsza i wykupione stopnie zostają. Po tej śmierci zostały użycia {u} z {c}; zużyte wracają po kolei, jedno {r} czasu realnego, a jedno od razu przy pierwszym rozwiązaniu mapy, której żadna postać drużyny jeszcze nie rozwiązała.”"
  const bare = withRun(RUNNING, {
    minute: 312,
    death: { minute: 312, cause: "cold" },
    deathSettlement: { kind: "noPractice" },
  });
  assert.deepEqual(endCostLine(bare), {
    text: "Postać nie miała jeszcze wprawy, więc śmierć nie zabrała drużynie żadnego użycia wskrzeszenia.",
    role: "text-secondary",
  });
});

// Catches the span of the return written with another plural, with the hours and minutes in another
// split, or with the minutes rounded or dropped (D-216). Each expectation is written from
// the words D-216 gives: a whole number of hours declined as the game's counters are (1 hour is
// „godzinę”, 12 to 14 and the rest of the teens take „godzin”), otherwise „co {g} godz. {m} min”, and
// below an hour „co {m} min”.
test("the span of the return reads the whole hours declined, the hours and minutes of a part, and the minutes below an hour", () => {
  // decision: D-216 "The span {r} reads „co godzinę”, „co 2 godziny” or „co 5 godzin” where it is a whole number of hours, declined by the number as the other counters of the game are, and otherwise „co {g} godz. {m} min”, below one hour „co {m} min”, in the form of the time reading of D-217."
  assert.equal(renewalSpanText(60), "co godzinę");
  assert.equal(renewalSpanText(120), "co 2 godziny");
  assert.equal(renewalSpanText(240), "co 4 godziny");
  assert.equal(renewalSpanText(300), "co 5 godzin");
  assert.equal(renewalSpanText(720), "co 12 godzin");
  assert.equal(renewalSpanText(1320), "co 22 godziny");
  assert.equal(renewalSpanText(90), "co 1 godz. 30 min");
  assert.equal(renewalSpanText(150), "co 2 godz. 30 min");
  assert.equal(renewalSpanText(61), "co 1 godz. 1 min");
  assert.equal(renewalSpanText(59), "co 59 min");
  assert.equal(renewalSpanText(1), "co 1 min");
});

// Catches a renewal line after a completion that found the stock of uses full, one before the
// completion is settled, one on a death or a map run going on, or in the other role (D-216, D-185).
test("the line of the use a first solving returned stands only after a first completion that returned one", () => {
  // decision: D-216 "After the first completion of a map that returned a use of the resurrection, in the section saying what the end gave, below the line of D-185, until „Restart” or „Zakończ” and after a load too, the line „Wróciło jedno użycie wskrzeszenia drużyny: pierwsze rozwiązanie tej mapy.” stands in `text-secondary`; a completion that finds the stock of uses full shows none."
  const completion = { minute: 480 };
  const done = (completionSettlement) =>
    withRun(RUNNING, {
      minute: 480,
      streak: 480,
      completion,
      deposited: [],
      completionSettlement,
    });
  assert.deepEqual(endRenewalLine(done({ kind: "resurrectionRenewed" })), {
    text: "Wróciło jedno użycie wskrzeszenia drużyny: pierwsze rozwiązanie tej mapy.",
    role: "text-secondary",
  });
  assert.equal(endRenewalLine(done({ kind: "resurrectionReady" })), null);
  assert.equal(endRenewalLine(done(null)), null);
  assert.equal(endRenewalLine(RUNNING), null);
  assert.equal(
    endRenewalLine(
      withRun(RUNNING, {
        minute: 312,
        death: { minute: 312, cause: "cold" },
        deathSettlement: { kind: "resurrectionUsed", usesSpent: 1 },
      }),
    ),
    null,
  );
  assert.equal(endRenewalLine({ ...RUNNING, run: null }), null);
});

// Catches a discovery shown with no band text, or a discovery line standing with no discovery (D-122, D-312).
test("the discovery line gives the band text of the discovery, and none without a discovery", () => {
  // decision: D-122 "Where the map run ends in a completion or a character's death in the game minute of a discovery, the end-of-run window (D-368) takes the place of the pause and names that discovery in its part about what happened, with the text of the band"
  // decision: D-368 "When a manual map run ends in a character's death or a completion, the end-of-run window opens of itself over the screen of the map run"
  const discovered = {
    ...RUNNING,
    discovery: completeRevelation({ actions: ["explore"] }),
  };
  assert.deepEqual(discoveryLine(discovered), {
    text: "Odkryto: Eksploruj.",
  });
  assert.equal(discoveryLine(RUNNING), null);
});

// Catches a rule with a count shown as never fired, a rule with a count of 0 left out, or a number that
// follows the saved program instead of the copy (D-93). The rule ids of the copy are 1, 2 and 3.
test("the rules that never fired are the rules of the copy whose count is absent or 0, each with its number and its sentence", () => {
  // decision: D-368 "Each section of why stands only where it has content"
  const state = {
    ...sent([
      rule({ kind: "explore" }),
      rule({ kind: "wander" }),
      rule({ kind: "explore" }),
    ]),
    ruleCounts: { 1: 3, 3: 0 },
  };
  assert.deepEqual(unfiredRules(state), [
    { number: "1.2", text: "Zawsze → Wędruj" },
    { number: "1.3", text: "Zawsze → Eksploruj" },
  ]);
  assert.deepEqual(
    unfiredRules({ ...state, ruleCounts: { 1: 3, 2: 1, 3: 1 } }),
    [],
  );
});

// Catches a share of time with a wrong threshold, a sixth piece or a missing „reszta”, a kind not joined
// into „W drodze”, „Czeka” or „Walka”, and a bar drawn where no minute was counted (D-368 gives the
// shares of time in percentages). Hand-derived: 30/85 is 35 %, 20/85 is 24 %, 8/85 is 9 %, 2/85 is 2 %.
test("the shares of time join the walk kinds, wait and fight, keep at most five pieces of at least 8 %, and the rest in reszta", () => {
  // decision: D-368 "Each section of why stands only where it has content"
  assert.deepEqual(
    timeShares(
      runOf({
        minutesByAction: minutes({
          walkTo: 10,
          walkToCampfire: 5,
          wander: 5,
          wait: 15,
          combat: 10,
          gather: 30,
          explore: 8,
          eat: 2,
        }),
      }),
    ),
    [
      { label: "Zbierz", percent: 35 },
      { label: "W drodze", percent: 24 },
      { label: "Czeka", percent: 18 },
      { label: "Walka", percent: 12 },
      { label: "Eksploruj", percent: 9 },
      { label: "reszta", percent: 2 },
    ],
  );
  // The bar counts minutes by kind of action, not by target, so „Zjedz” stands with no item beside it.
  assert.deepEqual(
    timeShares(
      runOf({
        minutesByAction: minutes({
          gather: 20,
          explore: 16,
          eat: 15,
          craftCampfire: 14,
          lightCampfire: 13,
          feedCampfire: 12,
        }),
      }),
    ),
    [
      { label: "Zbierz", percent: 22 },
      { label: "Eksploruj", percent: 18 },
      { label: "Zjedz", percent: 17 },
      { label: "Wytwórz — ognisko", percent: 16 },
      { label: "Zapal — ognisko", percent: 14 },
      { label: "reszta", percent: 13 },
    ],
  );
  // Exactly 8 of 100 minutes is a piece of its own; 7 of 100 is not (Catches a floor other than 8 %).
  assert.deepEqual(
    timeShares(
      runOf({
        minutesByAction: minutes({
          gather: 60,
          explore: 8,
          eat: 7,
          craftCampfire: 25,
        }),
      }),
    ),
    [
      { label: "Zbierz", percent: 60 },
      { label: "Wytwórz — ognisko", percent: 25 },
      { label: "Eksploruj", percent: 8 },
      { label: "reszta", percent: 7 },
    ],
  );
  assert.deepEqual(timeShares(runOf({ minutesByAction: minutes({}) })), []);
});

// Catches an item list in another form than the trip lines write it, the empty backpack given with items,
// a count of tiles off the map's size (4 × 4 is 16), or minutes on the way that miss one of its kinds.
test("the trip rows give what the character entered with, the revealed terrain and the minutes on the way", () => {
  // decision: D-368 "Each section of why stands only where it has content"
  const tiles = RUNNING.run.tiles.map((tile, index) => ({
    ...tile,
    revealed: index < 5,
  }));
  const run = runOf({
    enteredWith: [
      { item: "stick", count: 3 },
      { item: "berry", count: 2 },
    ],
    tiles,
    minutesByAction: minutes({
      walkTo: 4,
      walkToCampfire: 2,
      wander: 1,
      gather: 9,
    }),
  });
  assert.deepEqual(tripRows(run), [
    "weszła z patyk 3, jagoda 2",
    "odsłonięto 5 z 16 kafelków",
    "w drodze 7 min",
  ]);
  assert.deepEqual(tripRows({ ...run, enteredWith: [] }), [
    "weszła z pustym plecakiem",
    "odsłonięto 5 z 16 kafelków",
    "w drodze 7 min",
  ]);
});

// Catches a button after a death, a button for a map that the completed map does not open, or a missing
// button after the completion of Las (D-132, D-53, D-149), and the buttons of a map that opens several maps out
// of the order of the maps' data (D-466).
test("the way-on buttons after a completion of Las name the maps it opens, and none after a death or a completion of a map that opens none", () => {
  // decision: D-132 "„Pauza” and the switch of the pace are gone, and the player has „Restart” and „Zakończ” as after a character's death, and, after a completion of a map that opens another, „Otwarte: {mapa} →” in the window, the way to the map it opened (D-53, D-173)"
  // decision: D-53 "„Otwarte: {mapa} →” of the end-of-run window (D-368), which stands after a completion of a map that opens another, leads to the page of the map it opened on the screen Mapy"
  // decision: D-368 "The window scrolls in itself while its buttons"
  // decision: D-466 "The catalog of the screen Mapy, within the groups each of its views makes and after the place each view gives the solved maps among them (D-325, D-331, and for „Co daje” the rule of the screen Mapy in `guidelines/styleguide-browser-view.md`), and the end-of-run window show the maps in the order of the game maps' data, the buttons „Otwarte: {mapa} →” after a completion included"
  // decision: D-1351 "The solving of „Las — rozstaje” opens „Zbocze — chata”, and that of „Zbocze — chata” opens „Pustkowie — rozbity wóz”."
  // Las opens Las — głębiej and then Pustkowie, in the data's order (D-466).
  assert.deepEqual(wayOnButtons(runOf({ completion: { minute: 480 } })), [
    { mapId: "forestDeep", text: "Otwarte: Las — głębiej →" },
    { mapId: "wasteland", text: "Otwarte: Pustkowie →" },
  ]);
  // Las — głębiej opens Las — wataha, the rung Las — głębiej II, Zbocze and then Las — rozstaje, in the data's order (D-466).
  assert.deepEqual(
    wayOnButtons(runOf({ mapId: "forestDeep", completion: { minute: 540 } })),
    [
      { mapId: "forestPack", text: "Otwarte: Las — wataha →" },
      { mapId: "forestDeep2", text: "Otwarte: Las — głębiej II →" },
      { mapId: "slope", text: "Otwarte: Zbocze →" },
      { mapId: "forestCrossroads", text: "Otwarte: Las — rozstaje →" },
    ],
  );
  // Las — rozstaje opens Zbocze — chata, which opens Pustkowie — rozbity wóz (D-1351).
  assert.deepEqual(
    wayOnButtons(
      runOf({ mapId: "forestCrossroads", completion: { minute: 240 } }),
    ),
    [{ mapId: "slopeHut", text: "Otwarte: Zbocze — chata →" }],
  );
  assert.deepEqual(
    wayOnButtons(runOf({ mapId: "slopeHut", completion: { minute: 120 } })),
    [{ mapId: "wastelandWreck", text: "Otwarte: Pustkowie — rozbity wóz →" }],
  );
  // Las — wataha opens Las — matecznik, Las — jar, Las — wataha II and then Las — wykrot, in the data's order (D-466).
  assert.deepEqual(
    wayOnButtons(runOf({ mapId: "forestPack", completion: { minute: 540 } })),
    [
      { mapId: "forestLair", text: "Otwarte: Las — matecznik →" },
      { mapId: "forestRavine", text: "Otwarte: Las — jar →" },
      { mapId: "forestPack2", text: "Otwarte: Las — wataha II →" },
      { mapId: "forestUprooted", text: "Otwarte: Las — wykrot →" },
    ],
  );
  assert.deepEqual(
    wayOnButtons(runOf({ mapId: "forestDeep2", completion: { minute: 600 } })),
    [{ mapId: "forestDeep3", text: "Otwarte: Las — głębiej III →" }],
  );
  // Las — jar opens Martwa strefa and then Las — jar II, in the data's order (D-466).
  assert.deepEqual(
    wayOnButtons(runOf({ mapId: "forestRavine", completion: { minute: 540 } })),
    [
      { mapId: "deadZone", text: "Otwarte: Martwa strefa →" },
      { mapId: "forestRavine2", text: "Otwarte: Las — jar II →" },
    ],
  );
  // Las — głębiej IV opens Las — wyręb, the map the data gives it (forestDeep4 in the maps' data, opensAfter).
  assert.deepEqual(
    wayOnButtons(runOf({ mapId: "forestDeep4", completion: { minute: 600 } })),
    [{ mapId: "forestClearcut", text: "Otwarte: Las — wyręb →" }],
  );
  // Pustkowie opens Pustkowie — legowisko and then Pustkowie II, and Zbocze opens Zbocze — grań and then Zbocze II
  // (their opensAfter in the maps' data, D-466), and after those Zbocze opens its four order maps of the craftsman, then
  // Zbocze — żleb and at the end Zbocze — hala.
  assert.deepEqual(
    wayOnButtons(runOf({ mapId: "wasteland", completion: { minute: 480 } })),
    [
      { mapId: "wastelandDen", text: "Otwarte: Pustkowie — legowisko →" },
      { mapId: "wasteland2", text: "Otwarte: Pustkowie II →" },
    ],
  );
  assert.deepEqual(
    wayOnButtons(runOf({ mapId: "slope", completion: { minute: 540 } })),
    [
      { mapId: "slopeRidge", text: "Otwarte: Zbocze — grań →" },
      { mapId: "slope2", text: "Otwarte: Zbocze II →" },
      { mapId: "forestGlade", text: "Otwarte: Las — polana →" },
      { mapId: "slopeScree", text: "Otwarte: Zbocze — rumowisko →" },
      { mapId: "slopePass", text: "Otwarte: Zbocze — przełęcz →" },
      { mapId: "forestWolfTrail", text: "Otwarte: Las — wilczy trop →" },
      { mapId: "slopeGully", text: "Otwarte: Zbocze — żleb →" },
      { mapId: "slopeAlp", text: "Otwarte: Zbocze — hala →" },
    ],
  );
  // Zbocze — żleb opens its rung and then Zbocze — stary piec (their opensAfter in the maps' data, D-466).
  assert.deepEqual(
    wayOnButtons(runOf({ mapId: "slopeGully", completion: { minute: 240 } })),
    [
      { mapId: "slopeGully2", text: "Otwarte: Zbocze — żleb II →" },
      { mapId: "slopeFurnace", text: "Otwarte: Zbocze — stary piec →" },
    ],
  );
  // Zbocze — stary piec opens Zbocze — długi stok and then Zbocze — kuźnia pod granią (their opensAfter in the
  // maps' data, D-466).
  assert.deepEqual(
    wayOnButtons(runOf({ mapId: "slopeFurnace", completion: { minute: 240 } })),
    [
      { mapId: "slopeLong", text: "Otwarte: Zbocze — długi stok →" },
      { mapId: "slopeForge", text: "Otwarte: Zbocze — kuźnia pod granią →" },
    ],
  );
  // Las — polana opens its rung and then Las — młodnik, which opens nothing, and each other order map of the
  // craftsman its rung alone (their opensAfter in the maps' data, D-466).
  for (const [mapId, rung, name] of [
    ["slopeScree", "slopeScree2", "Zbocze — rumowisko II"],
    ["slopePass", "slopePass2", "Zbocze — przełęcz II"],
    ["forestWolfTrail", "forestWolfTrail2", "Las — wilczy trop II"],
  ])
    assert.deepEqual(
      wayOnButtons(runOf({ mapId, completion: { minute: 240 } })),
      [{ mapId: rung, text: `Otwarte: ${name} →` }],
      mapId,
    );
  assert.deepEqual(
    wayOnButtons(runOf({ mapId: "forestGlade", completion: { minute: 240 } })),
    [
      { mapId: "forestGlade2", text: "Otwarte: Las — polana II →" },
      { mapId: "forestSaplings", text: "Otwarte: Las — młodnik →" },
    ],
  );
  // Martwa strefa opens Martwa strefa II, which opens Martwa strefa III (D-466).
  assert.deepEqual(
    wayOnButtons(runOf({ mapId: "deadZone", completion: { minute: 600 } })),
    [{ mapId: "deadZone2", text: "Otwarte: Martwa strefa II →" }],
  );
  for (const mapId of [
    "forestLair",
    "forestSaplings",
    "forestUprooted",
    "wastelandWreck",
    "deadZone3",
    "slopeGully2",
    "slopeAlp",
    "slopeLong",
    "slopeForge",
  ])
    assert.deepEqual(
      wayOnButtons(runOf({ mapId, completion: { minute: 600 } })),
      [],
      `${mapId} opens no map`,
    );
  assert.deepEqual(
    wayOnButtons(runOf({ death: { minute: 312, cause: "cold" } })),
    [],
  );
});
