// What the spells leave in a game state the game itself made, saved and loaded back, against the skills
// of the map run's character: the Otulina „Otul” casts, of minutes or, with „Druga skóra”, of blows; the
// turns of an encounter „Zawierucha” took from the creature; and the damage of a turn of „Podmuch” or
// „Zawierucha”. The states are made by the game's functions: a character created, the ranks bought with
// `buyBranch`, the map run sent and its game minutes passed; the practice that pays for the ranks is
// written into the team's character, and the result of an encounter, made by `resolveCombat`, is set as
// the map run's last combat, as the other tests of the saved game do. The expectations come from D-58
// („Otul” gives 60 minutes, 20 more for each rank of „Dłuższa otulina”, and with „Druga skóra” an
// Otulina of 3 blows), D-140 (the creature loses its next two turns to „Zawierucha”), D-144 („Podmuch”
// and „Zawierucha” deal no damage), D-386 (the load admits every game state the game's own functions
// make) and D-213 (a crafted document is refused) in foundations/decisions.md.
import assert from "node:assert/strict";
import { test } from "node:test";
import { resolveCombat } from "../../dist/browser/sim/combat.js";
import {
  advanceMinutes,
  createCharacter,
  send,
  setPaused,
  withSaveTime,
} from "../../dist/browser/sim/game.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import { buyBranch } from "../../dist/browser/sim/skills.js";
import { programFromRules } from "./program-fixture.mjs";
import { newKnowingGame, withEdgeSolved } from "./understanding-fixture.mjs";

const REAL_MS = 1760000000000;
const SAVE_MS = REAL_MS + 60000;
const ALWAYS = { kind: "always" };
const rule = (kind) => ({ condition: ALWAYS, action: { kind } });

/**
 * Ala, created in a game that knows everything and has solved Skraj lasu, with `practice` written into
 * the trees it names and `branches` bought in order, sent to Las with the program of the rules of
 * `kinds`, each always holding, and `minutes` game minutes of her map run passed.
 */
function playing({ practice = {}, branches = [], kinds, minutes = 0 }) {
  let state = createCharacter(withEdgeSolved(newKnowingGame()), "Ala").state;
  state = {
    ...state,
    team: {
      ...state.team,
      characters: state.team.characters.map((character) => ({
        ...character,
        skills: Object.fromEntries(
          Object.entries(character.skills).map(([id, skill]) => [
            id,
            id in practice ? { ...skill, practice: practice[id] } : skill,
          ]),
        ),
      })),
    },
  };
  for (const branch of branches) {
    const bought = buyBranch(state, 1, branch).state;
    assert.notEqual(bought, state, `precondition: ${branch} bought`);
    state = bought;
  }
  const program = programFromRules(...kinds.map(rule));
  state = { ...state, programs: [{ ...state.programs[0], program }] };
  state = send(state, { mapId: "forest", characterId: 1 }, REAL_MS).state;
  return { state: advanceMinutes(state, minutes).state, program };
}

/**
 * The saved document of `state`, paused, as the page saves it, with the encounter with the wolf that
 * `resolveCombat` gives in the map run's minute set as its last combat where `fought` is true.
 */
function documentOf(state, program, fought = false) {
  const { run } = state;
  const lastCombat = fought
    ? {
        creatureId: "wolf",
        attackMinute: run.minute,
        resolveMinute: run.minute,
        result: resolveCombat(run, "wolf", program),
      }
    : run.lastCombat;
  const paused = setPaused({ ...state, run: { ...run, lastCombat } }, true);
  return JSON.parse(
    JSON.stringify(savedGame(withSaveTime(paused.state, SAVE_MS))),
  );
}

function assertLoads(name, document) {
  assert.deepEqual(
    loadSavedGame(structuredClone(document)),
    { ok: true, state: document.game },
    name,
  );
}

function assertRefused(name, document) {
  let result;
  assert.doesNotThrow(() => {
    result = loadSavedGame(document);
  }, `${name}: the load threw`);
  assert.deepEqual(result, { ok: false, reason: "shape" }, name);
}

/** `document` with `change` made to a copy of its game. */
function changed(document, change) {
  const copy = structuredClone(document);
  change(copy.game);
  return copy;
}

/** The result of the last encounter of a document's map run. */
const fought = (game) => game.run.lastCombat.result;

/** The trees of Otulina: 35 practice give the 3 points of „Druga skóra”, 15 the 2 of „Dłuższa otulina”. */
const SECOND_SKIN = { practice: { wrapSpell: 35 }, branches: ["secondSkin"] };
const LONGER = (ranks) => ({
  practice: { wrapSpell: 15 },
  branches: Array(ranks).fill("longerWrap"),
});

// invariant: save-version
// Catches a load that refuses the Otulina the game casts, of minutes at its most or of blows, or a game
// that writes an Otulina its own load refuses, as one of a form the load does not know; and a load that
// takes more minutes than the map run's character could cast, or blows from a character that never
// bought „Druga skóra”, so that a crafted save gives the mage warmth the game never gives it.
test("the Otulina „Otul” casts loads back at its most, and a minute more, or blows the character did not buy, is refused whole as shape", () => {
  // decision: D-386 "The load of a saved game state admits every game state the game's own functions make, so the game never writes a saved game state that its own load discards."
  // decision: D-213 "Saved-game code turns a game state into the saved document of the current version of its shape, and an unknown value — a saved game state downloaded from the server or the unsaved game state kept in the page's memory (D-211) — into a game state or a refusal naming why, inside the simulation, no value a document can hold making it throw, and changing nothing passed to it"
  // decision: D-58 "„Otul” gives 60 minutes of Otulina, which ends with the map run, and with „Druga skóra” bought Otulina does not pass with time but breaks after 3 blows."
  // „Otul” lands in game minute 5, so the Otulina stands there at its most, and the result of the
  // encounter resolved then keeps its minutes (D-141).
  for (const [ranks, most] of [
    [0, 60],
    [1, 80],
    [2, 100],
  ]) {
    const { state, program } = playing({
      ...LONGER(ranks),
      kinds: ["wrap", "kick"],
      minutes: 5,
    });
    const document = documentOf(state, program, true);
    const wrap = { kind: "timed", minutesLeft: most };
    assert.deepEqual(document.game.run.wrap, wrap, "precondition: cast");
    assert.deepEqual(fought(document.game).wrap, wrap, "precondition: kept");
    const name = `${ranks} ranks of „Dłuższa otulina”`;
    assertLoads(name, document);
    for (const [place, set] of [
      ["the map run", (game, value) => (game.run.wrap = value)],
      ["the result", (game, value) => (fought(game).wrap = value)],
    ]) {
      assertRefused(
        `${name}: ${most + 1} minutes in ${place}`,
        changed(document, (game) =>
          set(game, { kind: "timed", minutesLeft: most + 1 }),
        ),
      );
      for (const blows of [1, 3])
        assertRefused(
          `${name}: ${blows} blows with no „Druga skóra”, in ${place}`,
          changed(document, (game) =>
            set(game, { kind: "lasting", blowsLeft: blows }),
          ),
        );
    }
  }
  // With „Druga skóra” the Otulina holds its 3 blows through the minutes after its landing.
  const { state, program } = playing({
    ...SECOND_SKIN,
    kinds: ["wrap", "kick"],
    minutes: 8,
  });
  const document = documentOf(state, program);
  assert.deepEqual(
    document.game.run.wrap,
    { kind: "lasting", blowsLeft: 3 },
    "precondition: cast and kept through minutes 6 to 8",
  );
  assertLoads("„Druga skóra”", document);
  assertRefused(
    "„Druga skóra”: 4 blows",
    changed(document, (game) => (game.run.wrap.blowsLeft = 4)),
  );
  // The other tree of the bought branch does not open the blows: „Zawierucha” is no „Druga skóra”.
  assertRefused(
    "blows with a branch of another tree bought",
    changed(
      documentOf(
        playing({
          practice: { gustSpell: 30 },
          branches: ["galeOpening"],
          kinds: ["wrap"],
        }).state,
      ),
      (game) => (game.run.wrap = { kind: "lasting", blowsLeft: 2 }),
    ),
  );
});

/** The kinds of the creature's actions of the turns of a result, `null` for a turn with none. */
const creatureKinds = (result) =>
  result.exchanges.map((turn) => turn.creatureAction?.kind ?? null);

// invariant: save-version
// Catches a load that refuses the turns the creature lost to „Zawierucha”, or one that takes a lost turn
// in an encounter in which the character never cast it, so that a crafted save takes the creature's
// turns for a spell the mage did not cast.
test("an encounter whose turns „Zawierucha” took loads back, and a lost turn in an encounter with no „Zawierucha” is refused whole as shape", () => {
  // decision: D-386 "The load of a saved game state admits every game state the game's own functions make, so the game never writes a saved game state that its own load discards."
  // decision: D-213 "Saved-game code turns a game state into the saved document of the current version of its shape, and an unknown value — a saved game state downloaded from the server or the unsaved game state kept in the page's memory (D-211) — into a game state or a refusal naming why, inside the simulation, no value a document can hold making it throw, and changing nothing passed to it"
  // decision: D-140 "After „Zawierucha” the creature loses its next two turns and the encounter goes on."
  const { state, program } = playing({
    practice: { gustSpell: 30 },
    branches: ["galeOpening"],
    kinds: ["gale", "kick"],
  });
  const document = documentOf(state, program, true);
  const result = fought(document.game);
  assert.deepEqual(
    creatureKinds(result).slice(0, 3),
    ["strike", "lost", "lost"],
    "precondition: the wolf lost its second and third turns",
  );
  assert.equal(result.exchanges[0].characterAction.action.kind, "gale");
  assertLoads("the encounter of „Zawierucha”", document);
  // The mage casts „Zawierucha” again while its energy lasts, so each of its casts is changed.
  const everyCast = (change) =>
    changed(document, (game) => {
      for (const turn of fought(game).exchanges)
        if (turn.characterAction?.action.kind === "gale") change(turn);
    });
  assertRefused(
    "each cast of „Zawierucha” a kick",
    everyCast((turn) => (turn.characterAction.action = { kind: "kick" })),
  );
  assertRefused(
    "each turn of „Zawierucha” with no action of the character",
    everyCast((turn) => (turn.characterAction = null)),
  );
  // An encounter of kicks alone, in which the game gives no lost turn.
  const kicking = playing({ kinds: ["kick"] });
  const kicks = documentOf(kicking.state, kicking.program, true);
  assert.equal(
    creatureKinds(fought(kicks.game)).includes("lost"),
    false,
    "precondition: no lost turn",
  );
  assertLoads("an encounter of kicks", kicks);
  assertRefused(
    "a lost turn in an encounter of kicks",
    changed(kicks, (game) => {
      fought(game).exchanges[1].creatureAction = { kind: "lost" };
    }),
  );
});

// invariant: save-version
// Catches a load that takes damage in a turn of a spell whose data give it none, so that a crafted save
// records a blow „Podmuch” or „Zawierucha” never dealt.
test("a turn of „Podmuch” or „Zawierucha” loads back with no damage, and with any damage is refused whole as shape", () => {
  // decision: D-386 "The load of a saved game state admits every game state the game's own functions make, so the game never writes a saved game state that its own load discards."
  // decision: D-213 "Saved-game code turns a game state into the saved document of the current version of its shape, and an unknown value — a saved game state downloaded from the server or the unsaved game state kept in the page's memory (D-211) — into a game state or a refusal naming why, inside the simulation, no value a document can hold making it throw, and changing nothing passed to it"
  // decision: D-144 "„Iskra” deals 6 damage, 2 more for each bought rank of „Mocniejsza iskra”; „Podmuch” ends the encounter in flight (D-146); „Zawierucha”, which the bought branch „Zawierucha” of „Rzucanie czaru Podmuch” opens, takes the creature's next two turns (D-140)."
  const gale = playing({
    practice: { gustSpell: 30 },
    branches: ["galeOpening"],
    kinds: ["gale", "kick"],
  });
  const gust = playing({ kinds: ["gust"] });
  for (const [name, { state, program }] of [
    ["„Zawierucha”", gale],
    ["„Podmuch”", gust],
  ]) {
    const document = documentOf(state, program, true);
    const cast = fought(document.game).exchanges.find(
      (turn) => turn.characterAction?.action.kind !== "kick",
    ).characterAction;
    assert.equal(cast.damage, 0, `precondition: ${name} dealt none`);
    assertLoads(name, document);
    for (const damage of [6, 0.5])
      assertRefused(
        `${name} with ${damage} damage`,
        changed(document, (game) => {
          fought(game).exchanges.find(
            (turn) => turn.characterAction?.action.kind !== "kick",
          ).characterAction.damage = damage;
        }),
      );
  }
});
