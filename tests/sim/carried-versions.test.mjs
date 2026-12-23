// The carried versions: one full document each of versions 24, 25, 26 and 27 carried into a new game,
// what stayed of each and what was named as lost, the identifiers of the version 24 document found in
// today's data, and the numbers at their edge and the former names made up beside it (D-206, D-213,
// D-549). The documents stand in `carried-documents.mjs`, whole and unchanged.
// invariant: save-version
// invariant: saved-game-reader
import assert from "node:assert/strict";
import { test } from "node:test";
import { carriedSave } from "../../dist/browser/sim/carried-save.js";
import { ACTIONS } from "../../dist/browser/sim/data/actions.js";
import { ARCHETYPES } from "../../dist/browser/sim/data/archetypes.js";
import {
  CONDITIONS,
  CONNECTIVES,
} from "../../dist/browser/sim/data/conditions.js";
import { CREATURES } from "../../dist/browser/sim/data/creatures.js";
import { GEAR_PLACES } from "../../dist/browser/sim/data/gear.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { BRANCHES, SKILLS } from "../../dist/browser/sim/data/skills.js";
import { formerIdentifier } from "../../dist/browser/sim/former-names-lookup.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import {
  DOCUMENT_OF_24,
  DOCUMENT_OF_25,
  DOCUMENT_OF_26,
  DOCUMENT_OF_27,
} from "./carried-documents.mjs";

/** The real moment of the carrying, after the save of every document here. */
const NOW = 1_760_000_100_000;
const MAX = Number.MAX_SAFE_INTEGER;

/** The data of today as a former-name source with no former names, which the tables start as. */
const TODAY = {
  actions: ACTIONS,
  conditions: CONDITIONS,
  connectives: CONNECTIVES,
  gearPlaces: GEAR_PLACES,
  items: ITEMS,
  skills: SKILLS,
  branches: BRANCHES,
  maps: MAPS,
  creatures: CREATURES,
  archetypes: ARCHETYPES,
};

/** The practice of simple tools that Ala alone had of the three mages of each carried document. */
const ALA_LOSES = [
  {
    kind: "skill",
    name: "Wytwarzanie prostych narzędzi",
    of: "Ala",
    count: 1,
  },
];

const NO_FORMER_NAMES = Object.fromEntries(
  Object.keys(TODAY).map((catalogue) => [catalogue, {}]),
);

/** Former names made up beside today's data: `rows` name the identifiers gone, by catalogue. */
const formerly = (rows) => ({
  today: TODAY,
  former: { ...NO_FORMER_NAMES, ...rows },
});

/** A deep copy of `document` with `change` applied to its game, the version kept as it is. */
function edited(document, change) {
  const copy = structuredClone(document);
  change(copy.game, copy);
  return copy;
}

/** What the carrying of `document` gives, which must be a carried game the strict load accepts. */
function carried(document, source) {
  const answer = carriedSave(document, NOW, source);
  assert.equal(answer.kind, "carried");
  const loaded = loadSavedGame(savedGame(answer.state));
  assert.equal(loaded.ok, true, loaded.ok ? "" : loaded.reason);
  return answer;
}

/** The names of the programs of a carried game, in their order. */
const programNames = (state) => state.programs.map((program) => program.name);

/** The names of the characters of a carried game, in their order. */
const characterNames = (state) =>
  state.team.characters.map((character) => character.name);

/** The ways a version 24 or 25 document keeps its game, which both share (the first case, D-206). */
function assertKeptWhole(answer) {
  assert.equal(answer.report.rescued, false);
  assert.equal(answer.report.outingEnded, true);
  assert.deepEqual(answer.report.lost, ALA_LOSES);
  assert.deepEqual(answer.report.emptiedTrees, []);
  assert.deepEqual(answer.report.programsWithGone, []);
  assert.deepEqual(answer.report.programsPassedOver, []);
  assert.deepEqual(characterNames(answer.state), ["Ala", "Ola", "Ewa"]);
  assert.deepEqual(
    answer.state.team.characters.map((character) => character.id),
    [1, 2, 3],
  );
  assert.deepEqual(programNames(answer.state), [
    "Program",
    "Las nocą",
    "Trzy czasowniki",
    "Program 2 (z wyprawy)",
  ]);
  assert.equal(answer.report.keptProgram, "Program 2 (z wyprawy)");
}

test("the document of version 24 keeps its characters and its programs, and names the lost skill of Ala alone", () => {
  assertKeptWhole(carried(DOCUMENT_OF_24));
});

test("the document of version 25 keeps its characters and its programs, and names the lost skill of Ala alone", () => {
  assertKeptWhole(carried(DOCUMENT_OF_25));
});

test("the document of version 26 keeps its characters and its programs, and names the lost skill of Ala alone", () => {
  // decision: D-563 "A game carried (D-206) from a version whose data hold „Wytwarzanie prostych narzędzi” loses the practice of that character skill and the branches bought in it, and the notice of D-96 names the skill among the lost things once for each mage that had practice in it"
  const answer = carried(DOCUMENT_OF_26);
  assert.equal(answer.report.rescued, false);
  assert.equal(answer.report.outingEnded, true);
  assert.deepEqual(answer.report.lost, ALA_LOSES);
  assert.deepEqual(answer.report.emptiedTrees, []);
  assert.deepEqual(characterNames(answer.state), ["Ala", "Ola", "Ewa"]);
  assert.deepEqual(programNames(answer.state), [
    "Program",
    "Las nocą",
    "Trzy czasowniki",
    "Tłuk i sznur",
    "Naprawa",
    "Program 2 (z wyprawy)",
  ]);
  assert.equal(answer.report.keptProgram, "Program 2 (z wyprawy)");
  // The programs that hold a gone part (D-547) are named as such, not as lost: the version 26 document
  // keeps those parts from the fixture of the test, and the carrying keeps them as they are.
  assert.deepEqual(answer.report.programsWithGone, [
    "Las nocą",
    "Trzy czasowniki",
    "Program 2 (z wyprawy)",
  ]);
  // The programs with a rule of making a craftsman's thing or of repair, which the mage now passes over
  // (D-563), in the order of the list: „Tłuk i sznur” makes the club and the rope, „Naprawa” mends.
  // decision: D-563 "The last sentence of the notice of such a game, standing only where a program of the player's list holds a rule „Wytwórz” of a thing the craftsman alone makes or a rule „Napraw”"

  assert.deepEqual(answer.report.programsPassedOver, [
    "Tłuk i sznur",
    "Naprawa",
  ]);
  // Their rules are carried as the document holds them, the rules the mage passes over among them.
  for (const name of ["Tłuk i sznur", "Naprawa"]) {
    const held = DOCUMENT_OF_26.game.programs.find((p) => p.name === name);
    const carriedProgram = answer.state.programs.find((p) => p.name === name);
    assert.deepEqual(carriedProgram.program, held.program, name);
  }
  const [ala] = answer.state.team.characters;
  assert.equal(ala.skills.toolmaking, undefined);
  assert.equal(answer.state.understanding.trees.includes("toolmaking"), false);
});

test("the document of version 27 keeps its characters, programs and skills, and names nothing as lost", () => {
  const answer = carried(DOCUMENT_OF_27);
  assert.equal(answer.report.rescued, false);
  assert.equal(answer.report.outingEnded, true);
  assert.deepEqual(answer.report.lost, []);
  assert.deepEqual(answer.report.emptiedTrees, []);
  // The programs that hold a gone part (D-547) are named as such, not as lost.
  assert.deepEqual(answer.report.programsWithGone, [
    "Las nocą",
    "Trzy czasowniki",
    "Program 2 (z wyprawy)",
  ]);
  assert.deepEqual(answer.report.programsPassedOver, []);
  assert.deepEqual(characterNames(answer.state), ["Ala", "Ola", "Ewa"]);
  assert.deepEqual(programNames(answer.state), [
    "Program",
    "Las nocą",
    "Trzy czasowniki",
    "Program 2 (z wyprawy)",
  ]);
  // Every skill of the document is kept; the carried game may hold empty ones beside them. Ola's loop
  // closes with the carrying: it gives the 12 and 30 waiting in it and the 2 of its run going on.
  const fromTheLoop = {
    exploration: { practice: 14, ranks: {} },
    smallItemGathering: { practice: 30, ranks: {} },
  };
  DOCUMENT_OF_27.game.team.characters.forEach((character, at) => {
    const kept = answer.state.team.characters[at];
    const skills = {
      ...character.skills,
      ...(character.name === "Ola" ? fromTheLoop : {}),
    };
    for (const [id, skill] of Object.entries(skills)) {
      assert.deepEqual(kept.skills[id], skill, `${character.name} ${id}`);
    }
  });
});

test("a second mage with practice in the gone skill is named once beside the first", () => {
  // decision: D-563 "A game carried (D-206) from a version whose data hold „Wytwarzanie prostych narzędzi” loses the practice of that character skill and the branches bought in it, and the notice of D-96 names the skill among the lost things once for each mage that had practice in it"
  const document = edited(DOCUMENT_OF_26, (game) => {
    game.team.characters[1].skills.toolmaking.practice = 1;
  });
  assert.deepEqual(carried(document).report.lost, [
    ...ALA_LOSES,
    { ...ALA_LOSES[0], of: "Ola" },
  ]);
});

/**
 * The identifiers the document of version 24 holds, by catalogue: the actions, conditions and
 * connectives of its programs, its skills, archetypes, items and maps, and the discovered ones.
 */
function identifiersOf(document) {
  const found = {
    actions: new Set(),
    conditions: new Set(),
    connectives: new Set(),
    skills: new Set(),
    archetypes: new Set(),
    items: new Set(),
    maps: new Set(),
    creatures: new Set(),
  };
  const add = (catalogue, ids) => ids.forEach((id) => found[catalogue].add(id));
  const walk = (value, key) => {
    if (Array.isArray(value)) {
      if (key === "take" || key === "bring") {
        add(
          "items",
          value.map((entry) => entry.item),
        );
      }
      value.forEach((entry) => walk(entry, key));
      return;
    }
    if (value === null || typeof value !== "object") return;
    if (typeof value.connective === "string") {
      found.connectives.add(value.connective);
    } else if (key === "action" && typeof value.kind === "string") {
      found.actions.add(value.kind);
    } else if (typeof value.kind === "string" && key !== "action") {
      found.conditions.add(value.kind);
    }
    for (const [childKey, child] of Object.entries(value)) {
      walk(child, childKey);
    }
  };
  for (const entry of document.game.programs) walk(entry.program, "program");
  for (const character of document.game.team.characters) {
    add("skills", Object.keys(character.skills));
    add("archetypes", [character.archetypeId]);
    add("maps", character.completedMaps);
  }
  add("maps", document.game.solvedMaps);
  add("items", Object.keys(document.game.team.chest.pieces));
  const { discovery, understanding } = document.game;
  add("skills", discovery.trees);
  add("actions", discovery.actions);
  add("conditions", discovery.conditions);
  add("items", discovery.items);
  add("creatures", discovery.creatures);
  add("archetypes", discovery.archetypes ?? []);
  add(
    "creatures",
    understanding.creatures.map((entry) => entry.id ?? entry),
  );
  return found;
}

test("every identifier the document of version 24 holds is in today's data but the gone skill, which its former name answers", () => {
  const found = identifiersOf(DOCUMENT_OF_24);
  const catalogues = {
    actions: "actions",
    conditions: "conditions",
    connectives: "connectives",
    skills: "skills",
    archetypes: "archetypes",
    items: "items",
    maps: "maps",
    creatures: "creatures",
  };
  for (const [name, catalogue] of Object.entries(catalogues)) {
    const gone = name === "skills" ? ["toolmaking"] : [];
    if (name === "skills") assert.ok(found.skills.has("toolmaking"));
    const ids = [...found[name]].filter((id) => !gone.includes(id));
    if (name !== "creatures") {
      assert.ok(ids.length > 0, `${name} of the document are none`);
    }
    for (const id of ids) {
      assert.deepEqual(
        formerIdentifier(catalogue, id, formerly({})),
        { kind: "today", id },
        `${name} ${id} is not in today's data`,
      );
    }
  }
  assert.deepEqual(formerIdentifier("skills", "toolmaking"), {
    kind: "gone",
    name: "Wytwarzanie prostych narzędzi",
  });
  assert.deepEqual(formerIdentifier("branches", "nimbleHands"), {
    kind: "gone",
    name: "Sprawne ręce",
  });
});

test("the former names start empty: no catalogue has a row", () => {
  for (const catalogue of Object.keys(TODAY)) {
    assert.deepEqual(NO_FORMER_NAMES[catalogue], {});
  }
});

test("the numbers at their edge are carried with no exception and pass the last gate", () => {
  const cases = {
    "the ids of the character and the program": (game) => {
      game.team.characters[0].id = MAX;
      game.programs[0].id = MAX;
    },
    "the counter of characters and the counter of programs": (game) => {
      game.nextCharacterId = MAX;
      game.nextProgramId = MAX;
    },
    "a count of the chest at the bound": (game) => {
      game.team.chest.pieces.stick = MAX;
    },
    "a resurrection moment at the top of the safe integers": (game, copy) => {
      copy.game.team.resurrectionNextReturnAtMs = MAX;
    },
    "a resurrection moment at the bottom of the safe integers": (
      game,
      copy,
    ) => {
      copy.game.team.resurrectionNextReturnAtMs = -MAX;
    },
  };
  for (const [label, change] of Object.entries(cases)) {
    for (const document of [
      DOCUMENT_OF_24,
      DOCUMENT_OF_25,
      DOCUMENT_OF_26,
      DOCUMENT_OF_27,
    ]) {
      const answer = carried(
        edited(document, (game, copy) => change(game, copy)),
      );
      assert.equal(answer.report.rescued, false, label);
    }
  }
});

test("made-up former names: a removed item is named as lost with its count", () => {
  const document = edited(DOCUMENT_OF_24, (game) => {
    game.team.chest.pieces.oldNut = 2;
  });
  const answer = carried(
    document,
    formerly({ items: { oldNut: { removed: "Orzech" } } }),
  );
  assert.deepEqual(
    answer.report.lost.filter((loss) => loss.kind === "item"),
    [{ kind: "item", name: "Orzech", count: 2 }],
  );
});

test("made-up former names: an item that became today's item adds its count to it", () => {
  // The rope the carrying holds without the made-up item is the baseline: the manual run's backpack
  // goes to the chest too, so the count is not the chest's alone.
  const baseline = carried(DOCUMENT_OF_24).state.team.chest.pieces.rope;
  const document = edited(DOCUMENT_OF_24, (game) => {
    game.team.chest.pieces.oldHide = 3;
  });
  const answer = carried(
    document,
    formerly({ items: { oldHide: { became: "rope" } } }),
  );
  assert.equal(answer.state.team.chest.pieces.rope, baseline + 3);
  assert.equal(answer.state.team.chest.pieces.oldHide, undefined);
});

test("made-up former names: two items merged into one at the bound stop at it and load", () => {
  const document = edited(DOCUMENT_OF_24, (game) => {
    game.team.chest.pieces.oldA = MAX;
    game.team.chest.pieces.oldB = MAX;
  });
  const answer = carried(
    document,
    formerly({
      items: { oldA: { became: "rope" }, oldB: { became: "rope" } },
    }),
  );
  assert.equal(answer.state.team.chest.pieces.rope, MAX);
});
