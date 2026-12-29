// What the spells leave in a game state the game itself made, saved and loaded back, against the skills
// of the map run's character: the Otulina „Otul” casts, of minutes or, with „Druga skóra”, of blows; the
// turns of an encounter „Zawierucha” took from the creature; and the damage of a turn of „Podmuch” or
// „Zawierucha”. A crafted state that the rules would not make, such as more minutes than the skills give or a
// lost turn with no „Zawierucha” before it, loads back as it stands (D-213, D-386). The states are made by the
// game's functions: a character created, the ranks bought with
// `buyBranch`, the map run sent and its game minutes passed; the practice that pays for the ranks is
// written into the team's character, and the result of an encounter, made by `resolveCombat`, is set as
// the map run's last combat, as the other tests of the saved game do. The expectations come from D-58
// („Otul” gives 60 minutes, 20 more for each rank of „Dłuższa otulina”, and with „Druga skóra” an
// Otulina of 3 blows), D-140 (the creature loses its next two turns to „Zawierucha”), D-144 („Podmuch”
// and „Zawierucha” deal no damage), D-386 (the load admits every game state the game's own functions
// make) and D-213 (a crafted document is refused only where it is badly built) in foundations/decisions.md.
// The last two cases take the turns of „Żar” and „Szron”: a fight with both loads back, and a turn of
// effects whose own fields are badly built or disagree is refused (D-213).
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
import { buyBranch } from "../../dist/browser/sim/branch-ranks.js";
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
// Catches a load that refuses the Otulina the game casts, of minutes at its most or of blows, which the game's
// own states must load back as they were; and a load that refuses or changes a crafted Otulina of more minutes
// than the map run's character could cast, or of blows from a character that never bought „Druga skóra”: such
// a state the rules would not make loads back as it stands (D-213, D-386).
test("the Otulina „Otul” casts load back at its most, and a minute more, or blows the character did not buy, load back as they stand", () => {
  // decision: D-386 "The load of a saved game state admits every game state the game's own functions make, so the game never writes a saved game state that its own load discards."
  // decision: D-213 "Saved-game code turns a game state into the saved document of the current version of its shape, and an unknown value — a saved game state downloaded from the server or the unsaved game state kept in the page's memory (D-211) — into a game state or a refusal naming why, inside the simulation, no value a document can hold making it throw, and changing nothing passed to it"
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
      assertLoads(
        `${name}: ${most + 1} minutes in ${place}`,
        changed(document, (game) =>
          set(game, { kind: "timed", minutesLeft: most + 1 }),
        ),
      );
      for (const blows of [1, 3])
        assertLoads(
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
  assertLoads(
    "„Druga skóra”: 4 blows",
    changed(document, (game) => (game.run.wrap.blowsLeft = 4)),
  );
  // The other tree of the bought branch does not open the blows: „Zawierucha” is no „Druga skóra”.
  assertLoads(
    "blows with a branch of another tree bought",
    changed(
      documentOf(
        playing({
          practice: { gustSpell: 55 },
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
// Catches a load that refuses the turns the creature lost to „Zawierucha” in the game's own encounter, which
// must load back; and a load that refuses or changes a crafted lost turn with no „Zawierucha” before it, which
// the rules would not make and the load keeps as it stands (D-213, D-386).
test("an encounter whose turns „Zawierucha” took loads back, and a lost turn in an encounter with no „Zawierucha” loads back as it stands", () => {
  // decision: D-386 "The load of a saved game state admits every game state the game's own functions make, so the game never writes a saved game state that its own load discards."
  // decision: D-213 "Saved-game code turns a game state into the saved document of the current version of its shape, and an unknown value — a saved game state downloaded from the server or the unsaved game state kept in the page's memory (D-211) — into a game state or a refusal naming why, inside the simulation, no value a document can hold making it throw, and changing nothing passed to it"
  const { state, program } = playing({
    practice: { gustSpell: 55 },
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
  assertLoads(
    "each cast of „Zawierucha” a kick",
    everyCast((turn) => (turn.characterAction.action = { kind: "kick" })),
  );
  assertLoads(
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
  assertLoads(
    "a lost turn in an encounter of kicks",
    changed(kicks, (game) => {
      fought(game).exchanges[1].creatureAction = { kind: "lost" };
    }),
  );
});

// invariant: save-version
// Catches a load that refuses or changes the damage of a turn of a spell that the game gives none: a crafted
// save with such damage is a state the rules would not make, which the load keeps as it stands (D-213, D-386).
test("a turn of „Podmuch” or „Zawierucha” loads back with no damage, and with damage the game gives none loads back as it stands", () => {
  // decision: D-386 "The load of a saved game state admits every game state the game's own functions make, so the game never writes a saved game state that its own load discards."
  // decision: D-213 "Saved-game code turns a game state into the saved document of the current version of its shape, and an unknown value — a saved game state downloaded from the server or the unsaved game state kept in the page's memory (D-211) — into a game state or a refusal naming why, inside the simulation, no value a document can hold making it throw, and changing nothing passed to it"
  const gale = playing({
    practice: { gustSpell: 55 },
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
      assertLoads(
        `${name} with ${damage} damage`,
        changed(document, (game) => {
          fought(game).exchanges.find(
            (turn) => turn.characterAction?.action.kind !== "kick",
          ).characterAction.damage = damage;
        }),
      );
  }
});

/**
 * The fight with the wolf of a mage who casts „Żar” and „Szron” and then kicks, saved: both effects
 * take turns and end, and the fire beats the wolf before its action.
 */
function burningDocument() {
  const { state, program } = playing({ kinds: ["ember", "frost", "kick"] });
  return documentOf(state, program, true);
}

/** `document` with `change` made to the turns of its fight. */
const changedTurns = (document, change) =>
  changed(document, (game) => change(fought(game).exchanges, fought(game)));

// invariant: save-version
// Catches a load that refuses or changes the record of a fight in which „Żar” and „Szron” acted, the game's
// own fire death with no action of either side among its turns (D-213, D-386); and one that refuses a turn of
// an effect only because today's data would not give it.
test("a fight with turns of burning and slowing, the fire beating the wolf, loads back as it was saved", () => {
  // decision: D-386 "The load of a saved game state admits every game state the game's own functions make, so the game never writes a saved game state that its own load discards."
  const document = burningDocument();
  const turns = fought(document.game).exchanges;
  assert.equal(
    turns.some((turn) => turn.creatureEffects?.slow?.takesTurn === true),
    true,
    "precondition: slowing took a turn",
  );
  assert.deepEqual(
    turns.filter((turn) => turn.creatureEffects?.burn?.ends === true).length,
    1,
    "precondition: the burning ended once",
  );
  assert.deepEqual(
    turns.filter((turn) => turn.creatureEffects?.slow?.ends === true).length,
    2,
    "precondition: the slowing of each of the two casts ended",
  );
  assert.deepEqual(
    turns.at(-1),
    {
      creatureAction: null,
      characterAction: null,
      creatureEffects: {
        burn: { damage: 3, creatureHealth: 0, ends: false },
      },
    },
    "precondition: the fire beat the wolf",
  );
  assertLoads("the fight", document);
  // Numbers and turns no data of today gives: the load compares none of them.
  assertLoads(
    "a burning of 1000 health, a turn of slowing with no cast before it",
    changedTurns(document, (exchanges) => {
      exchanges[1].creatureEffects.burn.damage = 1000;
      exchanges[0].creatureEffects = {
        slow: { takesTurn: false, ends: true },
      };
    }),
  );
  // Acting first, the character may or may not have had an action in the turn the fire beat the
  // creature.
  for (const [name, at] of [
    ["with an action", 2],
    ["with no action", -1],
  ])
    assertLoads(
      `the fire death of a character acting first, ${name}`,
      changedTurns(document, (exchanges, result) => {
        result.characterFirst = true;
        exchanges.at(-1).characterAction = exchanges.at(at).characterAction;
      }),
    );
});

// invariant: save-version
// Catches a load that admits a turn of effects badly built: an empty, foreign or missing key, a value of a
// wrong type, a turn slowing took that is no lost turn, an action of a creature the fire left with no
// health, and a turn with no part of the creature that neither the character's ending of the fight nor the
// fire explains (D-213).
test("a badly built turn of burning or slowing is refused", () => {
  // decision: D-213 "The agreement of fields of the same document with each other that reads no game data belongs to the build of the document, and a document whose fields disagree so is refused."
  const document = burningDocument();
  const turns = fought(document.game).exchanges;
  // The turn slowing took, the turn the fire beat the wolf, and a turn with a strike of the wolf.
  const taken = turns.findIndex((t) => t.creatureEffects?.slow?.takesTurn);
  const last = turns.length - 1;
  const effects = (at) => (exchanges) => exchanges[at].creatureEffects;
  const inEffects = (at, change) => (exchanges) =>
    change(effects(at)(exchanges));
  const crafted = {
    "no effect": (exchanges) => (exchanges[0].creatureEffects = {}),
    "a foreign effect": inEffects(taken, (held) => (held.stun = {})),
    "a foreign key of burn": inEffects(taken, (held) => (held.burn.turns = 1)),
    "a missing key of burn": inEffects(taken, (held) => delete held.burn.ends),
    "a negative damage": inEffects(taken, (held) => (held.burn.damage = -1)),
    "a health of a text": inEffects(
      taken,
      (held) => (held.burn.creatureHealth = "3"),
    ),
    "an end of burning of a number": inEffects(
      taken,
      (held) => (held.burn.ends = 0),
    ),
    "a foreign key of slow": inEffects(taken, (held) => (held.slow.turns = 1)),
    "a missing key of slow": inEffects(
      taken,
      (held) => delete held.slow.takesTurn,
    ),
    "a turn taken of a number": inEffects(
      taken,
      (held) => (held.slow.takesTurn = 1),
    ),
    "an end of slowing of null": inEffects(
      taken,
      (held) => (held.slow.ends = null),
    ),
    "effects of null": (exchanges) => (exchanges[taken].creatureEffects = null),
    "effects of a list": (exchanges) => (exchanges[taken].creatureEffects = []),
    "a foreign key of a turn": (exchanges) => (exchanges[taken].fire = true),
    "a turn slowing took with a strike": (exchanges) =>
      (exchanges[taken].creatureAction = exchanges[0].creatureAction),
    "a strike with no health left by the fire": (exchanges) =>
      (exchanges[0].creatureEffects = {
        burn: { damage: 3, creatureHealth: 0, ends: false },
      }),
    "the character first ending the fight before a turn of the fire": (
      exchanges,
      result,
    ) => {
      result.characterFirst = true;
      exchanges[last].characterAction = exchanges[2].characterAction;
      exchanges[last].creatureEffects.burn.creatureHealth = 1;
    },
    "no part of the creature with health left by the fire": inEffects(
      last,
      (held) => (held.burn.creatureHealth = 1),
    ),
    "no part of the creature where the fire ends": inEffects(
      last,
      (held) => (held.burn.ends = true),
    ),
    "no part of the creature with slowing": inEffects(
      last,
      (held) => (held.slow = { takesTurn: false, ends: false }),
    ),
    "no part of the creature with no effect": (exchanges) =>
      delete exchanges[last].creatureEffects,
    "no part of the creature with the character's action after it": (
      exchanges,
    ) => (exchanges[last].characterAction = exchanges[2].characterAction),
    "no part of the creature before the last turn": (exchanges) =>
      exchanges.push(structuredClone(exchanges[0])),
    "no part of the creature in a fight it did not lose": (_, result) =>
      (result.outcome = "creatureDeparted"),
  };
  for (const [name, change] of Object.entries(crafted))
    assert.deepEqual(
      loadSavedGame(changedTurns(document, change)),
      { ok: false, reason: "shape" },
      name,
    );
});
