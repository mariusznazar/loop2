// The card „Wyślij na wyprawę” of the page of a map: its pure functions, tested without a browser.
// Importing the module must not touch the DOM.
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  createCharacter,
  newGame,
  send,
  setPaused,
} from "../../dist/browser/sim/game.js";
import { ARCHETYPES } from "../../dist/browser/sim/data/archetypes.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import {
  cannotMakeSentence,
  emptyTeamSentence,
  enterActive,
  enterText,
  firstPick,
  pickAfter,
  runNote,
  takesPick,
  tileLine,
} from "../../dist/browser/view/send-lines.js";
import { neverSolves } from "../../dist/browser/view/viewer-lines.js";

// A real moment of the browser's clock, in ms, and one minute.
const NOW = 1_760_000_000_000;
const MINUTE = 60 * 1000;

/** A game whose team holds the characters named, in the order given, created one after another. */
function teamOf(...names) {
  let state = newGame();
  for (const name of names) state = createCharacter(state, name).state;
  return state;
}

/** The id of the character at `index` in the team's order. */
const idOf = (state, index) => state.team.characters[index].id;

/** `state` with the team's resurrection spent by `spent` uses, the next of them returning at `nextMs`. */
const withUses = (state, spent, nextMs) => ({
  ...state,
  team: {
    ...state.team,
    resurrectionUsesSpent: spent,
    resurrectionNextReturnAtMs: nextMs,
  },
});

/** `state` with the character of `id` in an earning loop on the forest map. */
const looping = (state, id) => ({
  ...state,
  loops: {
    ...state.loops,
    [id]: { runNumber: 1, completed: 0, run: { mapId: "forest", minute: 5 } },
  },
});

/**
 * `state` with the character of `id` as the character of a manual map run on the forest map, which
 * opens after the forest edge map that this state has solved.
 */
const running = (state, id) =>
  send(
    { ...state, solvedMaps: ["forestEdge"] },
    { mapId: "forest", characterId: id },
    NOW,
  ).state;

/** `state` whose manual map run has ended by a death of its character. */
const dead = (state) => ({
  ...state,
  run: { ...state.run, death: { minute: 40 } },
});

/** `state` whose manual map run has ended by a completion of its map. */
const completed = (state) => ({
  ...state,
  run: { ...state.run, completion: { minute: 40 } },
});

test("a character takes a pick in the camp, and takes none in an earning loop or as the character of the manual map run", () => {
  // decision: D-329 "The player picks one character by a click or tap on its tile, which then stands framed in `selected`, while the tile of a character in an earning loop or in the manual map run (D-55) stands dimmed and takes no pick"
  const state = teamOf("Ala", "Bo");
  const [ala, bo] = [idOf(state, 0), idOf(state, 1)];
  assert.equal(takesPick(state, ala), true);
  assert.equal(takesPick(looping(state, ala), ala), false);
  const run = running(state, ala);
  assert.equal(takesPick(run, ala), false);
  assert.equal(takesPick(run, bo), true);
  assert.equal(takesPick(dead(run), ala), false);
  assert.equal(takesPick(completed(run), ala), false);
});

test("the card opens with the first character in the order of the team that takes a pick, and with none where none does", () => {
  // decision: D-329 "The player picks one character by a click or tap on its tile, which then stands framed in `selected`, while the tile of a character in an earning loop or in the manual map run (D-55) stands dimmed and takes no pick; the card opens with the first character of D-54 that takes a pick, and the pick lives while the screen Mapy stands"
  const state = teamOf("Ala", "Bo");
  const [ala, bo] = [idOf(state, 0), idOf(state, 1)];
  assert.equal(firstPick(state), ala);
  assert.equal(firstPick(looping(state, ala)), bo);
  assert.equal(firstPick(looping(looping(state, ala), bo)), null);
  assert.equal(firstPick(newGame()), null);
});

test("the pick passes to the first character that takes one when the picked one stops taking one, and stays where it still takes one", () => {
  // decision: D-329 "Where the picked character stops taking a pick, as after „Puść w pętlę”, the pick passes to the first character of D-54 that takes one, with its program and lines."
  const state = teamOf("Ala", "Bo", "Cy");
  const [ala, bo] = [idOf(state, 0), idOf(state, 1)];
  assert.equal(pickAfter(state, bo), bo);
  assert.equal(pickAfter(looping(state, bo), bo), ala);
  assert.equal(pickAfter(looping(state, ala), bo), bo);
  assert.equal(pickAfter(state, null), ala);
  const allLooping = looping(looping(looping(state, ala), bo), idOf(state, 2));
  assert.equal(pickAfter(allLooping, bo), null);
});

test("the line of a character that takes a pick says it is in the camp, its resurrection in text-secondary, and in danger at zero uses", () => {
  // decision: D-217 "The tile of a character in the card „Wyślij na wyprawę” of the page of a map (D-329) shows, from the character's creation, „wskrzeszenia {u} z {c}” after its state, as „W obozie · wskrzeszenia 3 z 3”, in `text-secondary` while a use is left and in `danger` at zero uses."
  const state = teamOf("Ala");
  const ala = idOf(state, 0);
  assert.deepEqual(tileLine(state, ala, NOW), [
    { text: "W obozie · ", role: "text-secondary" },
    { text: "wskrzeszenia 3 z 3", role: "text-secondary" },
  ]);
  assert.deepEqual(tileLine(withUses(state, 2, NOW + MINUTE), ala, NOW), [
    { text: "W obozie · ", role: "text-secondary" },
    { text: "wskrzeszenia 1 z 3", role: "text-secondary" },
  ]);
  assert.deepEqual(tileLine(withUses(state, 3, NOW + 40 * MINUTE), ala, NOW), [
    { text: "W obozie · ", role: "text-secondary" },
    { text: "wskrzeszenia 0 z 3", role: "danger" },
  ]);
});

test("the line of a character that takes no pick names its state cut down to the map and its resurrection, all in text-disabled, at zero uses too", () => {
  // decision: D-505 "Its line of where the character is holds, before „ · wskrzeszenia {u} z {c}” (D-217), the words of the state of D-447 and D-244 cut down to the map, with no minute and no numbers of the earning loop"
  // decision: D-217 "Those two roles hold on a tile that takes a pick; on a tile that takes no pick (D-505) the whole line of where the character is, „wskrzeszenia {u} z {c}” included, stands in `text-disabled`, as every text of that tile does, at zero uses too"
  const state = teamOf("Ala");
  const ala = idOf(state, 0);
  const run = running(state, ala);
  assert.deepEqual(tileLine(looping(state, ala), ala, NOW), [
    { text: "Pętla: Las · wskrzeszenia 3 z 3", role: "text-disabled" },
  ]);
  assert.deepEqual(
    tileLine(withUses(looping(state, ala), 3, NOW + 40 * MINUTE), ala, NOW),
    [{ text: "Pętla: Las · wskrzeszenia 0 z 3", role: "text-disabled" }],
  );
  assert.deepEqual(tileLine(run, ala, NOW), [
    { text: "Przejście: Las · wskrzeszenia 3 z 3", role: "text-disabled" },
  ]);
  assert.deepEqual(tileLine(dead(run), ala, NOW), [
    {
      text: "Przejście: Las · postać zginęła · wskrzeszenia 3 z 3",
      role: "text-disabled",
    },
  ]);
  assert.deepEqual(tileLine(completed(run), ala, NOW), [
    {
      text: "Przejście: Las · mapa rozwiązana · wskrzeszenia 3 z 3",
      role: "text-disabled",
    },
  ]);
});

// Catches a waiting loop read as one with a map run on the dimmed tile.
test("the line of a character whose loop waits says so after the map", () => {
  // decision: D-505 "Its line of where the character is holds, before „ · wskrzeszenia {u} z {c}” (D-217), the words of the state of D-447 and D-244 cut down to the map, with no minute and no numbers of the earning loop: „Przejście: {mapa}” while the manual map run of its character goes on or waits in a pause, „Przejście: {mapa} · postać zginęła” or „Przejście: {mapa} · mapa rozwiązana” once that map run has ended and waits for „Restart” or „Zakończ”, and „Pętla: {mapa}” while the character is in an earning loop, with „ · czeka na komplet” after it while that earning loop waits"
  const state = teamOf("Ala");
  const ala = idOf(state, 0);
  const waiting = {
    ...state,
    loops: {
      [ala]: {
        runNumber: 1,
        completed: 0,
        run: null,
        waiting: { mapId: "forest" },
      },
    },
  };
  assert.deepEqual(tileLine(waiting, ala, NOW), [
    {
      text: "Pętla: Las · czeka na komplet · wskrzeszenia 3 z 3",
      role: "text-disabled",
    },
  ]);
});

test("the main button names the picked character, and reads „Wejdź →” with none", () => {
  // decision: D-287 "„{imię}” in „Wejdź jako {imię} →” is the name of the character picked in the card."
  const state = teamOf("Ala", "Bo");
  assert.equal(enterText(state, idOf(state, 0)), "Wejdź jako Ala →");
  assert.equal(enterText(state, idOf(state, 1)), "Wejdź jako Bo →");
  assert.equal(enterText(state, null), "Wejdź →");
});

test("the main button is active with a picked character and no manual map run, and inactive while a run goes on, waits in a pause or has ended", () => {
  // decision: D-287 "While the game state holds a manual map run that waits in a pause, or that has ended and waits for „Restart” or „Zakończ”, Siedziba, the screen Postać and the screen Mapy keep active what the simulation allows, while „Wejdź jako {imię} →” and „Wejdź →” of the bar of the phone stand inactive"
  const state = teamOf("Ala", "Bo");
  const [ala, bo] = [idOf(state, 0), idOf(state, 1)];
  const run = running(state, ala);
  assert.equal(enterActive(state, ala, null), true);
  assert.equal(
    enterActive(state, ala, "Brakuje do kompletu: jagoda 1."),
    false,
  );
  assert.equal(enterActive(state, null, null), false);
  assert.equal(enterActive(run, bo, null), false);
  assert.equal(enterActive(setPaused(run, true).state, bo, null), false);
  assert.equal(enterActive(dead(run), bo, null), false);
  assert.equal(enterActive(completed(run), bo, null), false);
});

test("the sentence of a waiting or ended run stands under the main button whether a character is picked or not, and names the run's map and its character", () => {
  // decision: D-287 "Under the inactive „Wejdź jako {imię} →” of that card stands „Przejście na mapie {mapa} jest niezakończone."
  // decision: D-287 "Where the card holds no picked character while such a map run waits or has ended, as where its character is the only one of the team or each other character is in an earning loop, the same sentence, its link included, stands under the inactive „Wejdź →” of the card (D-329)."
  const state = teamOf("Ala", "Bo");
  const [ala, bo] = [idOf(state, 0), idOf(state, 1)];
  assert.equal(runNote(state), null);
  assert.deepEqual(runNote(running(state, ala)), {
    parts: {
      lead: "Przejście na mapie Las jest niezakończone. ",
      link: "Wróć do niego i je zakończ, żeby wysłać postać.",
    },
    runCharacterId: ala,
  });
  assert.equal(runNote(running(state, bo)).runCharacterId, bo);
});

test("a team with no character has the sentence of the card, and a team with one has none", () => {
  // decision: D-329 "„Wejdź jako {imię} →” opens the screen of the map run of the picked character, „Puść w pętlę” leaves the player on the page, and a team with no character has in the card the sentence „Drużyna nie ma jeszcze postaci. Załóż ją w Siedzibie.”"
  assert.equal(
    emptyTeamSentence(newGame()),
    "Drużyna nie ma jeszcze postaci. Załóż ją w Siedzibie.",
  );
  assert.equal(emptyTeamSentence(teamOf("Ala")), null);
});

// Catches a missing warning for a character who cannot dress, or one named after another archetype.
test("a mage and a craftsman are warned that they dress no animal and cannot solve the map of the lynxes", () => {
  // decision: D-1331 "The card „Wyślij na wyprawę” (D-327) warns in `warning` where those fed on the map eat only things that come from a carcass and the character picked could never dress one (D-1313), as „Mag nie oprawia zwierząt, więc tej mapy nie rozwiąże.”."
  assert.equal(
    cannotMakeSentence("elementalMage", "forestUprooted"),
    "Mag nie oprawia zwierząt, więc tej mapy nie rozwiąże.",
  );
  assert.equal(
    cannotMakeSentence("craftsman", "forestUprooted"),
    "Rzemieślnik nie oprawia zwierząt, więc tej mapy nie rozwiąże.",
  );
});

// Catches a warning for a cook who has not yet bought the branch that opens „Opraw”.
test("a cook is not warned of the map of the lynxes, with no branch bought", () => {
  assert.equal(cannotMakeSentence("cook", "forestUprooted"), null);
});

// Catches a card that names whom to warn instead of asking what the character can do.
test("the warning of the dressing moves with what an archetype can do, its name unchanged", () => {
  // decision: D-1331 "The warning follows what the character can do and not the name of its archetype"
  const mage = ARCHETYPES.elementalMage.predispositions;
  const cook = ARCHETYPES.cook.predispositions;
  const dressingAt = cook.indexOf("dressing");
  mage.push("dressing");
  cook.splice(dressingAt, 1);
  try {
    assert.equal(cannotMakeSentence("elementalMage", "forestUprooted"), null);
    assert.equal(
      cannotMakeSentence("cook", "forestUprooted"),
      "Kucharz nie oprawia zwierząt, więc tej mapy nie rozwiąże.",
    );
  } finally {
    mage.pop();
    cook.splice(dressingAt, 0, "dressing");
  }
});

// Catches a warning of the dressing on a map whose fed eat other food, or that has no one to feed.
test("no other map warns of dressing", () => {
  for (const mapId of Object.keys(MAPS)) {
    if (mapId === "forestUprooted") continue;
    assert.doesNotMatch(
      cannotMakeSentence("elementalMage", mapId) ?? "",
      /oprawia/,
      mapId,
    );
  }
  assert.equal(cannotMakeSentence("elementalMage", "forestCrossroads"), null);
});

// Catches those fed on one of the two maps eating only what comes from a carcass, which would warn the
// mage and the craftsman off a map they can feed.
test("no archetype is warned off the hut on the slope or the wrecked wagon", () => {
  // decision: D-1331 "The card „Wyślij na wyprawę” (D-327) warns in `warning` where those fed on the map eat only things that come from a carcass and the character picked could never dress one (D-1313), as „Mag nie oprawia zwierząt, więc tej mapy nie rozwiąże.”."
  for (const mapId of ["slopeHut", "wastelandWreck"])
    for (const archetype of ["elementalMage", "cook", "craftsman"])
      assert.equal(
        cannotMakeSentence(archetype, mapId),
        null,
        `${archetype} on ${mapId}`,
      );
});

// Catches the screen Mapy counting the map as one the mage can solve while the card says it cannot.
test("the screen Mapy reads the map of the lynxes as one a mage never solves", () => {
  const viewer = (archetypeId) => ({
    id: 1,
    name: "Ala",
    archetypeId,
    completedMaps: [],
  });
  assert.equal(neverSolves(viewer("elementalMage"), "forestUprooted"), true);
  assert.equal(neverSolves(viewer("cook"), "forestUprooted"), false);
});
