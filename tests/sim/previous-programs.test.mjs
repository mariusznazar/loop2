// The reader of the programs of a previous save: a document of an older version, handed over as an
// unknown, gives its programs one by one through the program check of the editor. Expectations come
// from D-401, D-442, D-206 and D-213 in foundations/decisions.md, and from the invariant
// previous-save-programs-reader and save-version in foundations/invariants.md; every expected value
// is written out here.
import assert from "node:assert/strict";
import { test } from "node:test";
import { newGame } from "../../dist/browser/sim/game.js";
import { readPreviousPrograms } from "../../dist/browser/sim/previous-programs.js";
import { appendPrograms } from "../../dist/browser/sim/programs.js";
import { SAVED_GAME_VERSION } from "../../dist/browser/sim/saved-game.js";

const ALWAYS = { kind: "always" };

/** A program of versions 3 to 8: one rule group under „Zawsze” with a trip plan. */
const EXPLORE = {
  groups: [
    {
      id: 1,
      name: "Program",
      condition: ALWAYS,
      rules: [{ id: 1, condition: ALWAYS, action: { kind: "explore" } }],
    },
  ],
  nextGroupId: 2,
  nextRuleId: 2,
  tripPlan: { take: [], bring: [] },
};

/** A program of versions 1 and 2, which has no trip plan: the check refuses it. */
const OLD_EXPLORE = {
  groups: EXPLORE.groups,
  nextGroupId: 2,
  nextRuleId: 2,
};

/** A program with a trip plan, two groups and conditions and actions of several kinds. */
const LAS = {
  groups: [
    {
      id: 1,
      name: "Program",
      condition: ALWAYS,
      rules: [
        {
          id: 1,
          condition: { kind: "hereBelow", resource: "berry", value: 1 },
          action: { kind: "walkTo", resource: "berry" },
        },
      ],
    },
    {
      id: 2,
      name: "Noc",
      condition: { kind: "temperatureBelow", value: 35.5 },
      rules: [
        {
          id: 2,
          condition: { kind: "itemBelow", item: "berry", value: 12 },
          action: { kind: "walkToCampfire" },
        },
      ],
    },
  ],
  nextGroupId: 3,
  nextRuleId: 3,
  tripPlan: {
    take: [{ item: "berry", count: 2 }],
    bring: [{ item: "stick", count: 12 }],
  },
};

/**
 * LAS as version 21 writes it: the condition of its group 2 is a list with the
 * connective „którykolwiek” of the temperature and a bracket, which holds „awayFromCampfire” beside
 * „Mam co najmniej” for the berries (D-491).
 */
const LAS_JOINED = {
  ...LAS,
  groups: [
    LAS.groups[0],
    {
      ...LAS.groups[1],
      condition: {
        connective: "any",
        parts: [
          { kind: "temperatureBelow", value: 35.5 },
          {
            connective: "all",
            parts: [
              { kind: "awayFromCampfire" },
              { kind: "itemAtLeast", item: "berry", value: 2 },
            ],
          },
        ],
      },
    },
  ],
};

/** The document of the current version, written out with every kind of program it can hold. */
const DOCUMENT = {
  version: SAVED_GAME_VERSION,
  game: {
    programs: [
      { id: 1, name: "Program", program: EXPLORE, contentRevision: 0 },
      { id: 3, name: "Las nocą", program: LAS, contentRevision: 4 },
    ],
    nextProgramId: 4,
    pickedPrograms: { 2: 3 },
    lastUsedPrograms: { 1: 1 },
    lastEnteredProgram: 3,
  },
};

/** Each place under `value`: the path of keys that leads to it. */
function placesIn(value, path = []) {
  if (typeof value !== "object" || value === null) return [];
  return Object.keys(value).flatMap((key) => [
    [...path, key],
    ...placesIn(value[key], [...path, key]),
  ]);
}

/** A copy of `document` with `edit` applied to the object holding the place `path` ends at. */
function editedAt(document, path, edit) {
  const copy = structuredClone(document);
  let holder = copy;
  for (const key of path.slice(0, -1)) holder = holder[key];
  edit(holder, path.at(-1));
  return copy;
}

/** Values a JSON document can hold in place of any other, among them objects that refuse to become text. */
const HOSTILE_VALUES = [
  null,
  true,
  0,
  -1,
  1.5,
  2 ** 53,
  "",
  "x",
  [],
  [null],
  {},
  { toString: 1, valueOf: 1 },
  { kind: { toString: 1, valueOf: 1 } },
  JSON.parse('{"__proto__":null}'),
  JSON.parse('{"__proto__":{"kind":"always"}}'),
];

function deepFreeze(value) {
  if (value !== null && typeof value === "object" && !Object.isFrozen(value)) {
    Object.freeze(value);
    for (const inner of Object.values(value)) deepFreeze(inner);
  }
  return value;
}

/** A document of each version of the saved game the reader reads, each under its version. */
const DOCUMENT_OF_VERSION = {
  1: {
    version: 1,
    game: {
      programs: [
        { id: 1, name: "Program", program: OLD_EXPLORE },
        { id: 2, name: "Las", program: EXPLORE },
      ],
    },
  },
  2: {
    version: 2,
    game: {
      programs: [
        { id: 1, name: "Dom", program: OLD_EXPLORE },
        { id: 2, name: "Las", program: EXPLORE },
      ],
    },
  },
  3: {
    version: 3,
    game: {
      programs: [
        { id: 1, name: "Program", program: EXPLORE },
        { id: 2, name: "Las nocą", program: LAS },
      ],
    },
  },
  4: {
    version: 4,
    game: {
      programs: [{ id: 2, name: "Las nocą", program: LAS }],
    },
  },
  5: {
    version: 5,
    game: {
      programs: [
        { id: 1, name: "Program", program: EXPLORE },
        { id: 2, name: "Las nocą", program: LAS },
      ],
    },
  },
  6: {
    version: 6,
    game: {
      programs: [
        { id: 1, name: "Program", program: EXPLORE },
        { id: 2, name: "Las nocą", program: LAS },
      ],
    },
  },
  7: {
    version: 7,
    game: {
      programs: [
        { id: 1, name: "Program", program: EXPLORE },
        { id: 2, name: "Las nocą", program: LAS },
      ],
    },
  },
  8: {
    version: 8,
    game: {
      programs: [
        { id: 1, name: "Program", program: EXPLORE },
        { id: 2, name: "Las nocą", program: LAS },
      ],
    },
  },
  9: {
    version: 9,
    game: {
      programs: [
        { id: 1, name: "Program", program: EXPLORE, contentRevision: 0 },
        { id: 2, name: "Las nocą", program: LAS, contentRevision: 3 },
      ],
    },
  },
  10: {
    version: 10,
    game: {
      programs: [
        { id: 1, name: "Program", program: EXPLORE, contentRevision: 0 },
        { id: 2, name: "Las nocą", program: LAS, contentRevision: 3 },
      ],
    },
  },
  11: {
    version: 11,
    game: {
      programs: [
        { id: 1, name: "Program", program: EXPLORE, contentRevision: 0 },
        { id: 2, name: "Las nocą", program: LAS, contentRevision: 3 },
      ],
    },
  },
  12: {
    version: 12,
    game: {
      programs: [
        { id: 1, name: "Program", program: EXPLORE, contentRevision: 0 },
        { id: 2, name: "Las nocą", program: LAS, contentRevision: 3 },
      ],
    },
  },
  13: {
    version: 13,
    game: {
      programs: [
        { id: 1, name: "Program", program: EXPLORE, contentRevision: 0 },
        { id: 2, name: "Las nocą", program: LAS, contentRevision: 3 },
      ],
    },
  },
  14: {
    version: 14,
    game: {
      programs: [
        { id: 1, name: "Program", program: EXPLORE, contentRevision: 0 },
        { id: 2, name: "Las nocą", program: LAS, contentRevision: 3 },
      ],
    },
  },
  15: {
    version: 15,
    game: {
      programs: [
        { id: 1, name: "Program", program: EXPLORE, contentRevision: 0 },
        { id: 2, name: "Las nocą", program: LAS, contentRevision: 3 },
      ],
    },
  },
  16: {
    version: 16,
    game: {
      programs: [
        { id: 1, name: "Program", program: EXPLORE, contentRevision: 0 },
        { id: 2, name: "Las nocą", program: LAS, contentRevision: 3 },
      ],
    },
  },
  17: {
    version: 17,
    game: {
      programs: [
        { id: 1, name: "Program", program: EXPLORE, contentRevision: 0 },
        { id: 2, name: "Las nocą", program: LAS, contentRevision: 3 },
      ],
    },
  },
  18: {
    version: 18,
    game: {
      programs: [
        { id: 1, name: "Program", program: EXPLORE, contentRevision: 0 },
        { id: 2, name: "Las nocą", program: LAS, contentRevision: 3 },
      ],
      hints: { shown: ["headquartersSteps"], restored: false },
    },
  },
  19: {
    version: 19,
    game: {
      programs: [
        { id: 1, name: "Program", program: EXPLORE, contentRevision: 0 },
        { id: 2, name: "Las nocą", program: LAS, contentRevision: 3 },
      ],
      hints: { shown: ["headquartersSteps"], restored: false },
    },
  },
  20: {
    version: 20,
    game: {
      programs: [
        { id: 1, name: "Program", program: EXPLORE, contentRevision: 0 },
        { id: 2, name: "Las nocą", program: LAS, contentRevision: 3 },
      ],
      hints: { shown: ["headquartersSteps"], restored: false },
    },
  },
  21: {
    version: 21,
    game: {
      programs: [
        { id: 1, name: "Program", program: EXPLORE, contentRevision: 0 },
        { id: 2, name: "Las nocą", program: LAS_JOINED, contentRevision: 3 },
      ],
      hints: { shown: ["headquartersSteps"], restored: false },
    },
  },
  22: {
    version: 22,
    game: {
      programs: [
        { id: 1, name: "Program", program: EXPLORE, contentRevision: 0 },
        { id: 2, name: "Las nocą", program: LAS_JOINED, contentRevision: 3 },
      ],
      hints: { shown: ["headquartersSteps"], restored: false },
    },
  },
  23: {
    version: 23,
    game: {
      programs: [
        { id: 1, name: "Program", program: EXPLORE, contentRevision: 0 },
        { id: 2, name: "Las nocą", program: LAS_JOINED, contentRevision: 3 },
      ],
      hints: { shown: ["headquartersSteps"], restored: false },
    },
  },
  24: {
    version: 24,
    game: {
      programs: [
        { id: 1, name: "Program", program: EXPLORE, contentRevision: 0 },
        { id: 2, name: "Las nocą", program: LAS_JOINED, contentRevision: 3 },
      ],
      hints: { shown: ["headquartersSteps"], restored: false },
      knowledgeSeen: {
        trees: 1,
        actions: 2,
        conditions: 3,
        items: 4,
        creatures: 5,
      },
    },
  },
  25: {
    version: 25,
    game: {
      programs: [
        { id: 1, name: "Program", program: EXPLORE, contentRevision: 0 },
        { id: 2, name: "Las nocą", program: LAS_JOINED, contentRevision: 3 },
      ],
      hints: { shown: ["headquartersSteps"], restored: false },
      knowledgeSeen: {
        trees: 1,
        actions: 2,
        conditions: 3,
        items: 4,
        creatures: 5,
        archetypes: 1,
      },
    },
  },
};

// Versions 1 and 2 have programs with no trip plan; versions 3 to 8 have the trip plan; the items
// of versions 9 to 25, the current version, carry the content revision beside the other three keys,
// so the bound of the readable versions is read in as well.
test("a document of each readable version, the current one included, gives its programs in order, a program without a trip plan skipped and named", () => {
  // decision: D-401 "The programs are read by a reader of their own, `src/browser/sim/previous-programs.ts`, apart from the load of D-206 and D-213, which reads from the document only its version, from 1 up to the game's current one, the list of programs of its game and the items of that list, takes an item only when its keys are exactly `id`, `name`, `program` and the content revision (D-442) in a document of version 9 or above, or exactly `id`, `name` and `program` in one of an earlier version, and its name is not empty after trimming, accepts the program of an item only through the check the program editor uses, skips every other item and goes on"
  // decision: D-206 "The game discards a saved game state of any other version, loading none of it as a game, and starts the player anew; the server keeps the document that a save of a higher version replaces as the previous save (D-399), and an account with the previous-save privilege (D-400) can append its programs one by one (D-401)"
  assert.equal(
    SAVED_GAME_VERSION,
    25,
    "precondition: the last document of the table is the current version",
  );
  assert.deepEqual(readPreviousPrograms(DOCUMENT_OF_VERSION[1]), {
    ok: true,
    items: [
      { kind: "skipped", name: "Program" },
      { kind: "read", name: "Las", program: EXPLORE },
    ],
  });
  assert.deepEqual(readPreviousPrograms(DOCUMENT_OF_VERSION[2]), {
    ok: true,
    items: [
      { kind: "skipped", name: "Dom" },
      { kind: "read", name: "Las", program: EXPLORE },
    ],
  });
  assert.deepEqual(readPreviousPrograms(DOCUMENT_OF_VERSION[3]), {
    ok: true,
    items: [
      { kind: "read", name: "Program", program: EXPLORE },
      { kind: "read", name: "Las nocą", program: LAS },
    ],
  });
  assert.deepEqual(readPreviousPrograms(DOCUMENT_OF_VERSION[4]), {
    ok: true,
    items: [{ kind: "read", name: "Las nocą", program: LAS }],
  });
  assert.deepEqual(readPreviousPrograms(DOCUMENT_OF_VERSION[5]), {
    ok: true,
    items: [
      { kind: "read", name: "Program", program: EXPLORE },
      { kind: "read", name: "Las nocą", program: LAS },
    ],
  });
  for (const version of [
    6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
  ]) {
    // The result holds no content revision: the pull makes each program one of revision 0.
    assert.deepEqual(readPreviousPrograms(DOCUMENT_OF_VERSION[version]), {
      ok: true,
      items: [
        { kind: "read", name: "Program", program: EXPLORE },
        { kind: "read", name: "Las nocą", program: LAS },
      ],
    });
  }
  // Version 20 is read and appended with its conditions as they stand: one condition of the closed
  // list is the form a list of conditions keeps for it, so nothing is translated and D-401 gets no
  // sentence (D-491).
  const appended = appendPrograms(
    newGame(),
    readPreviousPrograms(DOCUMENT_OF_VERSION[20]).items,
  );
  assert.deepEqual(
    appended.programs.slice(-2).map((each) => each.program),
    [EXPLORE, LAS],
  );
  // Versions 21 to 24 and the current version 25 hold their joined conditions, which are read as they stand.
  for (const version of [21, 22, 23, 24, 25])
    assert.deepEqual(readPreviousPrograms(DOCUMENT_OF_VERSION[version]), {
      ok: true,
      items: [
        { kind: "read", name: "Program", program: EXPLORE },
        { kind: "read", name: "Las nocą", program: LAS_JOINED },
      ],
    });
});

// invariant: previous-save-programs-reader
test("a program whose conditions stand over the bound is skipped and named, a bracket 100 deep is read, and nothing throws", () => {
  // decision: D-401 "The programs are read by a reader of their own, `src/browser/sim/previous-programs.ts`, apart from the load of D-206 and D-213, which reads from the document only its version, from 1 up to the game's current one, the list of programs of its game and the items of that list, takes an item only when its keys are exactly `id`, `name`, `program` and the content revision (D-442) in a document of version 9 or above, or exactly `id`, `name` and `program` in one of an earlier version, and its name is not empty after trimming, accepts the program of an item only through the check the program editor uses, skips every other item and goes on"
  // decision: D-491 "A condition nested so deep that the game does not read it is refused by the program check, as any faulty program is, and the editor makes no such condition."
  const withCondition = (condition) => ({
    ...LAS_JOINED,
    groups: [LAS_JOINED.groups[0], { ...LAS_JOINED.groups[1], condition }],
  });
  const document = {
    version: SAVED_GAME_VERSION,
    game: {
      programs: [
        { id: 1, name: "Program", program: EXPLORE, contentRevision: 0 },
        {
          id: 2,
          name: "Las nocą",
          program: withCondition(listsDeep(101)),
          contentRevision: 3,
        },
        {
          id: 3,
          name: "Las",
          program: withCondition(listsDeep(100)),
          contentRevision: 1,
        },
        {
          id: 4,
          name: "Las deep",
          program: withCondition(listsDeep(100000)),
          contentRevision: 1,
        },
      ],
    },
  };
  assert.deepEqual(readPreviousPrograms(document), {
    ok: true,
    items: [
      { kind: "read", name: "Program", program: EXPLORE },
      { kind: "skipped", name: "Las nocą" },
      { kind: "read", name: "Las", program: withCondition(listsDeep(100)) },
      { kind: "skipped", name: "Las deep" },
    ],
  });
});

/** A condition of lists, `depth` of them, the list at the top counting as the first (D-491). */
function listsDeep(depth) {
  let value = { kind: "always" };
  for (let level = 0; level < depth; level += 1)
    value = { connective: "all", parts: [value, { kind: "always" }] };
  return value;
}

// invariant: previous-save-programs-reader
test("an item with a key besides those of the items of its version is skipped and named, and the others go on", () => {
  // decision: D-401 "The programs are read by a reader of their own, `src/browser/sim/previous-programs.ts`, apart from the load of D-206 and D-213, which reads from the document only its version, from 1 up to the game's current one, the list of programs of its game and the items of that list, takes an item only when its keys are exactly `id`, `name`, `program` and the content revision (D-442) in a document of version 9 or above, or exactly `id`, `name` and `program` in one of an earlier version"
  const document = {
    version: 5,
    game: {
      programs: [
        { id: 1, name: "Las", program: EXPLORE, extra: true },
        { id: 2, name: "Dom", program: EXPLORE },
      ],
    },
  };
  assert.deepEqual(readPreviousPrograms(document), {
    ok: true,
    items: [
      { kind: "skipped", name: "Las" },
      { kind: "read", name: "Dom", program: EXPLORE },
    ],
  });
  const current = {
    version: 9,
    game: {
      programs: [
        {
          id: 1,
          name: "Las",
          program: EXPLORE,
          contentRevision: 0,
          extra: true,
        },
        { id: 2, name: "Dom", program: EXPLORE, contentRevision: 0 },
      ],
    },
  };
  assert.deepEqual(readPreviousPrograms(current), {
    ok: true,
    items: [
      { kind: "skipped", name: "Las" },
      { kind: "read", name: "Dom", program: EXPLORE },
    ],
  });
});

// invariant: previous-save-programs-reader
test("an item of a document of version 9 holds the content revision, which is neither read nor checked, and the result has no revision to pull", () => {
  // decision: D-401 "Each program appended starts at the content revision 0, and the content revision an item holds, like its `id`, is neither read nor checked."
  // decision: D-442 "Each program of the player's list carries a content revision, a whole number kept with its number, its name and its content: 0 when the program is made"
  const revisions = [0, 1, 7, 2 ** 53 - 1, -1, 1.5, 2 ** 53, "7", null, [], {}];
  const document = {
    version: 9,
    game: {
      programs: revisions.map((contentRevision, index) => ({
        id: index + 1,
        name: `Program ${index + 1}`,
        program: EXPLORE,
        contentRevision,
      })),
    },
  };
  assert.deepEqual(readPreviousPrograms(document), {
    ok: true,
    items: revisions.map((_, index) => ({
      kind: "read",
      name: `Program ${index + 1}`,
      program: EXPLORE,
    })),
  });
});

// invariant: previous-save-programs-reader
test("an item of a document of version 9 without the content revision, and one of a version from 1 to 8 with it, is skipped and named", () => {
  // decision: D-401 "The programs are read by a reader of their own, `src/browser/sim/previous-programs.ts`, apart from the load of D-206 and D-213, which reads from the document only its version, from 1 up to the game's current one, the list of programs of its game and the items of that list, takes an item only when its keys are exactly `id`, `name`, `program` and the content revision (D-442) in a document of version 9 or above, or exactly `id`, `name` and `program` in one of an earlier version, and its name is not empty after trimming, accepts the program of an item only through the check the program editor uses, skips every other item and goes on"
  const crafted = JSON.parse(
    '{"id":3,"name":"Proto","program":null,"__proto__":0}',
  );
  crafted.program = EXPLORE;
  const items = (version) => ({
    version,
    game: {
      programs: [
        { id: 1, name: "Bez", program: EXPLORE },
        { id: 2, name: "Z", program: EXPLORE, contentRevision: 0 },
        { id: 4, name: "Inny", program: EXPLORE, revision: 0 },
        { name: "Bez numeru", program: EXPLORE, contentRevision: 0 },
        crafted,
        { id: 5, name: "Dwa", program: EXPLORE, contentRevision: 0, rev: 0 },
      ],
    },
  });
  // From version 9 only the item with the four keys is read.
  assert.deepEqual(readPreviousPrograms(items(9)), {
    ok: true,
    items: [
      { kind: "skipped", name: "Bez" },
      { kind: "read", name: "Z", program: EXPLORE },
      { kind: "skipped", name: "Inny" },
      { kind: "skipped", name: "Bez numeru" },
      { kind: "skipped", name: "Proto" },
      { kind: "skipped", name: "Dwa" },
    ],
  });
  // Before it only the item with the three keys is read.
  for (const version of [1, 5, 8]) {
    const read = readPreviousPrograms(items(version));
    assert.equal(read.ok, true, `version ${version}`);
    assert.deepEqual(
      read.items.map((item) => item.kind === "read"),
      [true, false, false, false, false, false],
      `version ${version}`,
    );
  }
});

// invariant: previous-save-programs-reader
test("an item with three keys of which one is not id, name or program is skipped and named", () => {
  const document = {
    version: 5,
    game: {
      programs: [
        { ident: 1, name: "Las", program: EXPLORE },
        { id: 2, name: "Noc", programme: EXPLORE },
        { id: 3, name: "Dom", program: EXPLORE },
      ],
    },
  };
  assert.deepEqual(readPreviousPrograms(document), {
    ok: true,
    items: [
      { kind: "skipped", name: "Las" },
      { kind: "skipped", name: "Noc" },
      { kind: "read", name: "Dom", program: EXPLORE },
    ],
  });
});

// invariant: previous-save-programs-reader
test("an item missing a key is skipped: named when its name is text, by its place when it is not", () => {
  const document = {
    version: 5,
    game: {
      programs: [
        { id: 1, name: "Las", program: EXPLORE },
        { id: 2, program: EXPLORE },
        { id: 3, name: "Noc" },
        { name: "Dom", program: EXPLORE },
        { id: 5, name: "Kot", program: EXPLORE },
      ],
    },
  };
  assert.deepEqual(readPreviousPrograms(document), {
    ok: true,
    items: [
      { kind: "read", name: "Las", program: EXPLORE },
      { kind: "skipped", place: 2 },
      { kind: "skipped", name: "Noc" },
      { kind: "skipped", name: "Dom" },
      { kind: "read", name: "Kot", program: EXPLORE },
    ],
  });
});

// invariant: previous-save-programs-reader
test("an item whose name is spaces or is no text is skipped and named by its place on the list", () => {
  // decision: D-401 "The programs are read by a reader of their own, `src/browser/sim/previous-programs.ts`, apart from the load of D-206 and D-213, which reads from the document only its version, from 1 up to the game's current one, the list of programs of its game and the items of that list, takes an item only when its keys are exactly `id`, `name`, `program` and the content revision (D-442) in a document of version 9 or above, or exactly `id`, `name` and `program` in one of an earlier version, and its name is not empty after trimming"
  const document = {
    version: 5,
    game: {
      programs: [
        { id: 1, name: "   ", program: EXPLORE },
        { id: 2, name: 5, program: EXPLORE },
        { id: 3, name: null, program: EXPLORE },
        { id: 4, name: ["Las"], program: EXPLORE },
        { id: 5, name: "Dom", program: EXPLORE },
      ],
    },
  };
  assert.deepEqual(readPreviousPrograms(document), {
    ok: true,
    items: [
      { kind: "skipped", place: 1 },
      { kind: "skipped", place: 2 },
      { kind: "skipped", place: 3 },
      { kind: "skipped", place: 4 },
      { kind: "read", name: "Dom", program: EXPLORE },
    ],
  });
});

// invariant: previous-save-programs-reader
test("the name read is trimmed of the white space at its start and end", () => {
  // decision: D-401 "Each program appended takes the next program number (D-165) and its trimmed name"
  const document = {
    version: 5,
    game: {
      programs: [
        { id: 1, name: "  Las nocą \t", program: EXPLORE },
        { id: 2, name: " Dom ", program: { groups: [] } },
      ],
    },
  };
  assert.deepEqual(readPreviousPrograms(document), {
    ok: true,
    items: [
      { kind: "read", name: "Las nocą", program: EXPLORE },
      { kind: "skipped", name: "Dom" },
    ],
  });
});

// invariant: previous-save-programs-reader
test("a program naming an action, a resource or an item the data lacks is skipped; refusing one refuses no other", () => {
  // decision: D-401 "The programs are read by a reader of their own, `src/browser/sim/previous-programs.ts`, apart from the load of D-206 and D-213, which reads from the document only its version, from 1 up to the game's current one, the list of programs of its game and the items of that list, takes an item only when its keys are exactly `id`, `name`, `program` and the content revision (D-442) in a document of version 9 or above, or exactly `id`, `name` and `program` in one of an earlier version, and its name is not empty after trimming, accepts the program of an item only through the check the program editor uses, skips every other item and goes on"
  const withAction = {
    ...EXPLORE,
    groups: [
      {
        id: 1,
        name: "Program",
        condition: ALWAYS,
        rules: [{ id: 1, condition: ALWAYS, action: { kind: "fly" } }],
      },
    ],
  };
  const withItem = {
    ...LAS,
    tripPlan: { take: [{ item: "unobtainium", count: 1 }], bring: [] },
  };
  const withResource = {
    ...EXPLORE,
    groups: [
      {
        id: 1,
        name: "Program",
        condition: ALWAYS,
        rules: [
          {
            id: 1,
            condition: ALWAYS,
            action: { kind: "walkTo", resource: "no-such-resource" },
          },
        ],
      },
    ],
  };
  const document = {
    version: 5,
    game: {
      programs: [
        { id: 1, name: "Akcja", program: withAction },
        { id: 2, name: "Przedmiot", program: withItem },
        { id: 3, name: "Zasób", program: withResource },
        { id: 4, name: "Las", program: LAS },
      ],
    },
  };
  assert.deepEqual(readPreviousPrograms(document), {
    ok: true,
    items: [
      { kind: "skipped", name: "Akcja" },
      { kind: "skipped", name: "Przedmiot" },
      { kind: "skipped", name: "Zasób" },
      { kind: "read", name: "Las", program: LAS },
    ],
  });
});

/** A program of one rule under „Zawsze” holding `action`, with a trip plan. */
function programWith(action) {
  return {
    ...EXPLORE,
    groups: [
      {
        ...EXPLORE.groups[0],
        rules: [{ id: 1, condition: ALWAYS, action }],
      },
    ],
  };
}

/** The document of the current version with one item per program, named by the keys of `programs`. */
function documentOf(programs) {
  return {
    version: SAVED_GAME_VERSION,
    game: {
      programs: Object.entries(programs).map(([name, program], index) => ({
        id: index + 1,
        name,
        program,
        contentRevision: 0,
      })),
    },
  };
}

// invariant: previous-save-programs-reader
test("an item whose program holds „Wytwórz” or „Opatrz” with a target the data do not give, or with none, is skipped and named while the reading goes on", () => {
  // decision: D-443 "An action is a verb with a target, and the targets a verb takes follow from the properties of the items in the game's data"
  // decision: D-401 "The programs are read by a reader of their own, `src/browser/sim/previous-programs.ts`, apart from the load of D-206 and D-213, which reads from the document only its version, from 1 up to the game's current one, the list of programs of its game and the items of that list, takes an item only when its keys are exactly `id`, `name`, `program` and the content revision (D-442) in a document of version 9 or above, or exactly `id`, `name` and `program` in one of an earlier version, and its name is not empty after trimming, accepts the program of an item only through the check the program editor uses, skips every other item and goes on, and throws for no value a document can hold."
  const bandage = (kind) => programWith({ kind, item: "bandage" });
  const refused = {};
  for (const kind of ["craft", "tend"]) {
    for (const [label, item] of [
      ["moss", "moss"],
      ["an item of no verb", "stick"],
      ["an identifier the data lack", "unobtainium"],
      ["a case variant", "Bandage"],
      ["a number", 0],
      ["null", null],
      ["a list", ["bandage"]],
      ["an object that refuses to become text", { toString: 1, valueOf: 1 }],
    ])
      refused[`${kind} with ${label}`] = programWith({ kind, item });
    refused[`${kind} with no item`] = programWith({ kind });
    refused[`${kind} with a resource in place of the item`] = programWith({
      kind,
      resource: "moss",
    });
  }
  const document = documentOf({
    Wytwórz: bandage("craft"),
    ...refused,
    Opatrz: bandage("tend"),
  });
  const read = readPreviousPrograms(document);
  assert.equal(read.ok, true);
  assert.deepEqual(read.items, [
    { kind: "read", name: "Wytwórz", program: bandage("craft") },
    ...Object.keys(refused).map((name) => ({ kind: "skipped", name })),
    { kind: "read", name: "Opatrz", program: bandage("tend") },
  ]);
});

// invariant: previous-save-programs-reader
test("a field of an action „Wytwórz” or „Opatrz” beyond its kind and its item is dropped, and the program is appended without it", () => {
  // decision: D-443 "An action is a verb with a target, and the targets a verb takes follow from the properties of the items in the game's data"
  const extras = { at: { q: 1, r: 2 }, count: 3, resource: "moss" };
  const read = readPreviousPrograms(
    documentOf({
      Wytwórz: programWith({ kind: "craft", item: "bandage", ...extras }),
      Opatrz: programWith({ kind: "tend", item: "bandage", ...extras }),
    }),
  );
  assert.equal(read.ok, true);
  assert.deepEqual(read.items, [
    {
      kind: "read",
      name: "Wytwórz",
      program: programWith({ kind: "craft", item: "bandage" }),
    },
    {
      kind: "read",
      name: "Opatrz",
      program: programWith({ kind: "tend", item: "bandage" }),
    },
  ]);
  const appended = appendPrograms(
    newGame(),
    read.items.filter((item) => item.kind === "read"),
  );
  assert.deepEqual(
    appended.programs.slice(1).map((saved) => saved.program),
    [
      programWith({ kind: "craft", item: "bandage" }),
      programWith({ kind: "tend", item: "bandage" }),
    ],
  );
});

// invariant: previous-save-programs-reader
// Fault: a value a document holds at the item of „Wytwórz” or „Opatrz”, or at any other place of
// a program that holds them, makes the reading throw. The expected result comes from D-213 and
// D-401: the reader refuses or skips and never throws.
test("no value a document can hold, at any place of a program holding „Wytwórz” and „Opatrz”, throws out of the reading", () => {
  const program = {
    ...EXPLORE,
    groups: [
      {
        ...EXPLORE.groups[0],
        rules: [
          {
            id: 1,
            condition: ALWAYS,
            action: { kind: "craft", item: "bandage" },
          },
          {
            id: 2,
            condition: ALWAYS,
            action: { kind: "tend", item: "bandage" },
          },
        ],
      },
    ],
    nextRuleId: 3,
  };
  const document = documentOf({ Opatrunki: program });
  const places = placesIn(document);
  assert.ok(
    places.some((path) => path.join(".").endsWith("action.item")),
    "precondition: the sweep reaches the item of an action",
  );
  for (const path of places) {
    const label = path.join(".");
    for (const hostile of HOSTILE_VALUES) {
      const edited = editedAt(document, path, (holder, key) => {
        holder[key] = structuredClone(hostile);
      });
      const before = structuredClone(edited);
      assert.doesNotThrow(() => readPreviousPrograms(edited), label);
      assert.deepEqual(edited, before, label);
    }
    const removed = editedAt(document, path, (holder, key) => {
      delete holder[key];
    });
    assert.doesNotThrow(
      () => readPreviousPrograms(removed),
      `${label} removed`,
    );
  }
});

// invariant: previous-save-programs-reader
test("a program holding every kind of action of today, as a document of version 9 holds it, is read, checked and appended with exactly that content", () => {
  // decision: D-443 "An action made before this rule keeps a kind of its own until a change rewrites it."
  // The kinds of today the reader translates none of, written out: walkTo, gather and patrol name a
  // resource; the rest name nothing. The three verbs that took a target are read by the cases below.
  // The former strike is no kind of today: the case after this one reads it.
  const actions = [
    { kind: "explore" },
    { kind: "wander" },
    { kind: "walkTo", resource: "berry" },
    { kind: "walkToCampfire" },
    { kind: "gather", resource: "moss" },
    { kind: "patrol", resource: "stick" },
    { kind: "craftCampfire" },
    { kind: "lightCampfire" },
    { kind: "kick" },
    { kind: "dodge" },
  ];
  const everyKind = {
    groups: [
      {
        id: 1,
        name: "Program",
        condition: ALWAYS,
        rules: actions.map((action, index) => ({
          id: index + 1,
          condition: ALWAYS,
          action,
        })),
      },
    ],
    nextGroupId: 2,
    nextRuleId: actions.length + 1,
    tripPlan: { take: [{ item: "berry", count: 2 }], bring: [] },
  };
  const document = {
    version: 9,
    game: {
      programs: [
        { id: 1, name: "Wszystko", program: everyKind, contentRevision: 5 },
      ],
    },
  };
  const expected = structuredClone(everyKind);
  const read = readPreviousPrograms(document);
  assert.deepEqual(read, {
    ok: true,
    items: [{ kind: "read", name: "Wszystko", program: expected }],
  });
  const appended = appendPrograms(newGame(), [read.items[0]]);
  assert.deepEqual(appended.programs.at(-1).program, expected);
});

// invariant: previous-save-programs-reader
test("a program of the current version holding „Wyrzuć — {rzecz}” is read and appended with exactly that content", () => {
  // decision: D-484 "„Wyrzuć — {rzecz}” is an ordinary action of the character, carried out outside combat, that takes 1 game minute and takes one piece of its item out of the backpack, never out of the gear."
  // The reader translates no action of this kind, so the program of the current version is read as it stands.
  const drops = {
    groups: [
      {
        id: 1,
        name: "Program",
        condition: ALWAYS,
        rules: [
          { id: 1, condition: ALWAYS, action: { kind: "drop", item: "berry" } },
          {
            id: 2,
            condition: ALWAYS,
            action: { kind: "drop", item: "hideCarrier" },
          },
        ],
      },
    ],
    nextGroupId: 2,
    nextRuleId: 3,
    tripPlan: { take: [], bring: [] },
  };
  const document = {
    version: SAVED_GAME_VERSION,
    game: {
      programs: [{ id: 1, name: "Wyrzuć", program: drops, contentRevision: 0 }],
    },
  };
  const expected = structuredClone(drops);
  const read = readPreviousPrograms(document);
  assert.deepEqual(read, {
    ok: true,
    items: [{ kind: "read", name: "Wyrzuć", program: expected }],
  });
  const appended = appendPrograms(newGame(), [read.items[0]]);
  assert.deepEqual(appended.programs.at(-1).program, expected);
});

/**
 * The document of `version` with one item per program, named by the keys of `programs`; the items
 * carry the content revision from version 9.
 */
function documentOfVersion(version, programs) {
  return {
    version,
    game: {
      programs: Object.entries(programs).map(([name, program], index) => ({
        id: index + 1,
        name,
        program,
        ...(version >= 9 ? { contentRevision: 0 } : {}),
      })),
    },
  };
}

/** The former strike, which a document up to version 12 holds, and the action that took its place. */
const FORMER_STRIKE = { kind: "strikeWithStick" };
const STRIKE_WITH_STICK = { kind: "strike", item: "stick" };

/** A program of two groups whose rules hold `strike` at two places, among actions of other kinds. */
function programStriking(strike) {
  return {
    groups: [
      {
        id: 1,
        name: "Program",
        condition: ALWAYS,
        rules: [
          {
            id: 1,
            condition: { kind: "healthBelow", value: 50 },
            action: strike,
          },
          {
            id: 2,
            condition: ALWAYS,
            action: { kind: "walkTo", resource: "berry" },
          },
          {
            id: 3,
            condition: { kind: "opponentHealthBelow", value: 10 },
            action: { kind: "kick" },
          },
        ],
      },
      {
        id: 2,
        name: "Noc",
        condition: { kind: "temperatureBelow", value: 35.5 },
        rules: [
          { id: 4, condition: ALWAYS, action: strike },
          { id: 5, condition: ALWAYS, action: { kind: "dodge" } },
        ],
      },
    ],
    nextGroupId: 3,
    nextRuleId: 6,
    tripPlan: {
      take: [{ item: "berry", count: 2 }],
      bring: [{ item: "stick", count: 12 }],
    },
  };
}

// invariant: previous-save-programs-reader
test("a program of a document of version up to 12 with the former „Uderz — patyk” is read and appended with the strike with the stick as its target, and with exactly its content otherwise", () => {
  // decision: D-401 "Before that check, the reader translates in a program each kind of action that a change of the game rewrote into the action that took its place, with the same item as its target — „Uderz — patyk” into „Uderz — Patyk”, „Zjedz — jagoda” into „Zjedz — Jagoda”, „Zasil — ognisko” into „Zasil — Patyk” and „Zapal — patyk” into „Zapal — Patyk” — and changes nothing else of the program, which is still accepted only through the check the program editor uses."
  // decision: D-443 "An action made before this rule keeps a kind of its own until a change rewrites it."
  assert.ok(
    SAVED_GAME_VERSION > 12,
    "precondition: version 12, the last that wrote the former strike, is below the current version",
  );
  for (const version of [3, 8, 9, 10, 11, 12]) {
    const read = readPreviousPrograms(
      documentOfVersion(version, {
        Uderz: programStriking(FORMER_STRIKE),
        Obok: EXPLORE,
      }),
    );
    assert.deepEqual(
      read,
      {
        ok: true,
        items: [
          {
            kind: "read",
            name: "Uderz",
            program: programStriking(STRIKE_WITH_STICK),
          },
          { kind: "read", name: "Obok", program: EXPLORE },
        ],
      },
      `version ${version}`,
    );
  }
  const read = readPreviousPrograms(
    documentOfVersion(12, { Uderz: programStriking(FORMER_STRIKE) }),
  );
  const appended = appendPrograms(newGame(), read.items);
  assert.deepEqual(
    appended.programs.at(-1).program,
    programStriking(STRIKE_WITH_STICK),
  );
});

// invariant: previous-save-programs-reader
// Fault: the translation reads a document of a version that no longer writes the former strike as
// one that does, and turns into a strike a kind no game of that version wrote. Version 13 writes the
// strike with its target, so a program of it holding the former kind is one the check refuses.
test("a program of a document of version 13 holding the former „Uderz — patyk” is skipped and named, and one holding the strike with a weapon as its target is read", () => {
  // decision: D-401 "The programs are read by a reader of their own, `src/browser/sim/previous-programs.ts`, apart from the load of D-206 and D-213, which reads from the document only its version, from 1 up to the game's current one, the list of programs of its game and the items of that list, takes an item only when its keys are exactly `id`, `name`, `program` and the content revision (D-442) in a document of version 9 or above, or exactly `id`, `name` and `program` in one of an earlier version, and its name is not empty after trimming, accepts the program of an item only through the check the program editor uses, skips every other item and goes on"
  const strikeWithClub = { kind: "strike", item: "club" };
  const read = readPreviousPrograms(
    documentOfVersion(13, {
      Przed: EXPLORE,
      Dawne: programStriking(FORMER_STRIKE),
      Patyk: programStriking(STRIKE_WITH_STICK),
      Tłuk: programStriking(strikeWithClub),
    }),
  );
  assert.deepEqual(read, {
    ok: true,
    items: [
      { kind: "read", name: "Przed", program: EXPLORE },
      { kind: "skipped", name: "Dawne" },
      {
        kind: "read",
        name: "Patyk",
        program: programStriking(STRIKE_WITH_STICK),
      },
      { kind: "read", name: "Tłuk", program: programStriking(strikeWithClub) },
    ],
  });
});

// invariant: previous-save-programs-reader
test("a field of the former strike beyond its kind is dropped, and the program is appended with the strike with the stick alone", () => {
  // decision: D-401 "Before that check, the reader translates in a program each kind of action that a change of the game rewrote into the action that took its place, with the same item as its target — „Uderz — patyk” into „Uderz — Patyk”, „Zjedz — jagoda” into „Zjedz — Jagoda”, „Zasil — ognisko” into „Zasil — Patyk” and „Zapal — patyk” into „Zapal — Patyk” — and changes nothing else of the program, which is still accepted only through the check the program editor uses."
  const read = readPreviousPrograms(
    documentOfVersion(12, {
      Pola: programStriking({
        kind: "strikeWithStick",
        item: "bandage",
        resource: "moss",
        count: 3,
      }),
    }),
  );
  assert.deepEqual(read, {
    ok: true,
    items: [
      {
        kind: "read",
        name: "Pola",
        program: programStriking(STRIKE_WITH_STICK),
      },
    ],
  });
});

// invariant: previous-save-programs-reader
test("a program of a version up to 12 holding an action the translation does not name is still skipped and named, whatever else it holds", () => {
  // decision: D-401 "Before that check, the reader translates in a program each kind of action that a change of the game rewrote into the action that took its place, with the same item as its target — „Uderz — patyk” into „Uderz — Patyk”, „Zjedz — jagoda” into „Zjedz — Jagoda”, „Zasil — ognisko” into „Zasil — Patyk” and „Zapal — patyk” into „Zapal — Patyk” — and changes nothing else of the program, which is still accepted only through the check the program editor uses."
  // decision: D-401 "The programs are read by a reader of their own, `src/browser/sim/previous-programs.ts`, apart from the load of D-206 and D-213, which reads from the document only its version, from 1 up to the game's current one, the list of programs of its game and the items of that list, takes an item only when its keys are exactly `id`, `name`, `program` and the content revision (D-442) in a document of version 9 or above, or exactly `id`, `name` and `program` in one of an earlier version, and its name is not empty after trimming, accepts the program of an item only through the check the program editor uses, skips every other item and goes on"
  const refused = {};
  for (const [label, action] of [
    ["a case variant", { kind: "StrikeWithStick" }],
    ["a kind with a space", { kind: "strikeWithStick " }],
    ["a kind of a weapon no version wrote", { kind: "strikeWithClub" }],
    ["a list holding the former kind", { kind: ["strikeWithStick"] }],
    ["a name every object answers to", { kind: "constructor" }],
    ["another such name", { kind: "toString" }],
    ["the prototype's name", { kind: "__proto__" }],
    ["the strike with no target", { kind: "strike" }],
    [
      "the strike with a target that is no weapon",
      { kind: "strike", item: "bandage" },
    ],
    ["no kind", {}],
  ])
    refused[label] = programStriking(action);
  refused["the former strike beside an unlisted kind"] = {
    ...programStriking(FORMER_STRIKE),
    groups: [
      {
        ...programStriking(FORMER_STRIKE).groups[0],
        rules: [
          { id: 1, condition: ALWAYS, action: FORMER_STRIKE },
          { id: 2, condition: ALWAYS, action: { kind: "fly" } },
        ],
      },
    ],
    nextRuleId: 3,
  };
  const read = readPreviousPrograms(
    documentOfVersion(12, {
      Przed: EXPLORE,
      ...refused,
      Po: programStriking(FORMER_STRIKE),
    }),
  );
  assert.equal(read.ok, true);
  assert.deepEqual(read.items, [
    { kind: "read", name: "Przed", program: EXPLORE },
    ...Object.keys(refused).map((name) => ({ kind: "skipped", name })),
    {
      kind: "read",
      name: "Po",
      program: programStriking(STRIKE_WITH_STICK),
    },
  ]);
});

// invariant: previous-save-programs-reader
// Fault: a value a document holds at the place of a group, a rule or an action, or at any other
// place of a program holding the former strike, makes the translation throw. The expected result
// comes from D-213 and D-401: the reader refuses or skips and never throws, and leaves the document
// as it was.
test("no value a document can hold, at any place of a program holding the former strike, throws out of the reading", () => {
  const program = programStriking(FORMER_STRIKE);
  for (const version of [12, 8]) {
    const document = documentOfVersion(version, { Uderz: program });
    const places = placesIn(document);
    assert.ok(
      places.some((path) => path.join(".").endsWith("rules.0.action.kind")),
      "precondition: the sweep reaches the kind of an action",
    );
    for (const path of places) {
      const label = `version ${version}, ${path.join(".")}`;
      for (const hostile of HOSTILE_VALUES) {
        const edited = editedAt(document, path, (holder, key) => {
          holder[key] = structuredClone(hostile);
        });
        const before = structuredClone(edited);
        assert.doesNotThrow(() => readPreviousPrograms(edited), label);
        assert.deepEqual(edited, before, label);
      }
      const removed = editedAt(document, path, (holder, key) => {
        delete holder[key];
      });
      assert.doesNotThrow(
        () => readPreviousPrograms(removed),
        `${label} removed`,
      );
    }
  }
});

// invariant: previous-save-programs-reader
test("a document frozen all the way down, holding the former strike, is read without error and is left holding it, and the result shares no action with the translation", () => {
  // decision: D-401 "The programs are read by a reader of their own, `src/browser/sim/previous-programs.ts`, apart from the load of D-206 and D-213, which reads from the document only its version, from 1 up to the game's current one, the list of programs of its game and the items of that list, takes an item only when its keys are exactly `id`, `name`, `program` and the content revision (D-442) in a document of version 9 or above, or exactly `id`, `name` and `program` in one of an earlier version, and its name is not empty after trimming, accepts the program of an item only through the check the program editor uses, skips every other item and goes on, and throws for no value a document can hold."
  const document = deepFreeze(
    documentOfVersion(12, { Uderz: programStriking(FORMER_STRIKE) }),
  );
  const first = readPreviousPrograms(document);
  assert.deepEqual(first.items, [
    {
      kind: "read",
      name: "Uderz",
      program: programStriking(STRIKE_WITH_STICK),
    },
  ]);
  assert.deepEqual(
    document,
    documentOfVersion(12, { Uderz: programStriking(FORMER_STRIKE) }),
    "the document still holds the former strike",
  );
  // A change of an action of the result reaches neither the document nor a later reading.
  first.items[0].program.groups[0].rules[0].action.item = "bandage";
  first.items[0].program.groups[1].rules[0].action.kind = "kick";
  assert.deepEqual(readPreviousPrograms(document).items, [
    {
      kind: "read",
      name: "Uderz",
      program: programStriking(STRIKE_WITH_STICK),
    },
  ]);
});

// invariant: save-version
test("a document of another version or with no whole version is unreadable", () => {
  // decision: D-401 "The programs are read by a reader of their own, `src/browser/sim/previous-programs.ts`, apart from the load of D-206 and D-213, which reads from the document only its version, from 1 up to the game's current one"
  const programs = [{ id: 1, name: "Las", program: EXPLORE }];
  // The first version above the current one is unreadable: the reader admits versions up to the current.
  for (const version of [
    SAVED_GAME_VERSION + 1,
    0,
    1.5,
    -1,
    "5",
    2 ** 53,
    null,
    undefined,
  ]) {
    assert.deepEqual(
      readPreviousPrograms({ version, game: { programs } }),
      { ok: false },
      `version ${String(version)}`,
    );
  }
  const noVersion = { game: { programs } };
  assert.deepEqual(
    readPreviousPrograms(noVersion),
    { ok: false },
    "no version",
  );
});

// invariant: save-version
test("a value that is no document, or has no game, no program list or a list with a hole, is unreadable", () => {
  const programs = [{ id: 1, name: "Las", program: EXPLORE }];
  const holed = [{ id: 1, name: "Las", program: EXPLORE }];
  holed.length = 2;
  const unreadable = [
    null,
    "Las",
    [{ version: 5, game: { programs } }],
    { version: 5 },
    { version: 5, game: null },
    { version: 5, game: [] },
    { version: 5, game: "Las" },
    { version: 5, game: {} },
    { version: 5, game: { programs: null } },
    { version: 5, game: { programs: { 0: programs[0] } } },
    { version: 5, game: { programs: "Las" } },
    { version: 5, game: { programs: holed } },
  ];
  for (const document of unreadable) {
    assert.deepEqual(
      readPreviousPrograms(document),
      { ok: false },
      JSON.stringify(document),
    );
  }
});

// invariant: previous-save-programs-reader
test("an empty list of programs is read as a readable document with no item", () => {
  assert.deepEqual(
    readPreviousPrograms({ version: 5, game: { programs: [] } }),
    {
      ok: true,
      items: [],
    },
  );
});

// invariant: previous-save-programs-reader
test("the id of an item is neither used nor checked", () => {
  for (const id of [0, -1, "x", null, 999, 2 ** 60, { toString: 1 }]) {
    const document = {
      version: 5,
      game: { programs: [{ id, name: "Las", program: EXPLORE }] },
    };
    assert.deepEqual(
      readPreviousPrograms(document),
      {
        ok: true,
        items: [{ kind: "read", name: "Las", program: EXPLORE }],
      },
      `id ${JSON.stringify(id)}`,
    );
  }
});

// invariant: save-version
// Fault: a hostile value at some place of a document makes the reading throw a
// message-quoting error, and the page shows the player a failure for a
// document that should only be skipped. The expected result comes from D-213
// and D-401: the reader refuses or skips and never throws.
test("no value a document can hold, at any place of it, throws out of the reading, and the document is left as it was", () => {
  const joined = DOCUMENT_OF_VERSION[SAVED_GAME_VERSION];
  const reached = placesIn(joined).map((path) => path.join("."));
  for (const place of [
    "game.programs.1.program.groups.1.condition.connective",
    "game.programs.1.program.groups.1.condition.parts.1.parts.1.item",
  ])
    assert.ok(
      reached.includes(place),
      `precondition: the sweep reaches ${place}`,
    );
  for (const swept of [DOCUMENT, joined]) {
    const places = placesIn(swept);
    assert.ok(
      places.length > 40,
      "precondition: the sweep reaches the programs",
    );
    for (const path of places) {
      const label = path.join(".");
      for (const hostile of HOSTILE_VALUES) {
        const document = editedAt(swept, path, (holder, key) => {
          holder[key] = structuredClone(hostile);
        });
        const before = structuredClone(document);
        assert.doesNotThrow(() => readPreviousPrograms(document), label);
        assert.deepEqual(document, before, label);
      }
      const removed = editedAt(swept, path, (holder, key) => {
        delete holder[key];
      });
      assert.doesNotThrow(
        () => readPreviousPrograms(removed),
        `${label} removed`,
      );
    }
  }
});

// invariant: previous-save-programs-reader
// Fault: the reading accepts any value that is an object for a document, a game or an item, so
// a Map or a class instance of the right keys passes. The expected result comes from D-401: a
// value that does not look like what the game wrote gives a refusal or a skip and no guess. An
// object with no prototype looks like a literal, so it is read.
test("a document, a game or an item that is undefined, a Map or a class instance is not a plain object, and one with no prototype is", () => {
  class Holder {
    constructor(fields) {
      Object.assign(this, fields);
    }
  }
  const bare = (fields) => Object.assign(Object.create(null), fields);
  const item = { id: 1, name: "Las", program: EXPLORE };
  const game = { programs: [item] };
  const read = [{ kind: "read", name: "Las", program: EXPLORE }];
  for (const [label, document] of [
    ["undefined", undefined],
    [
      "a Map",
      new Map([
        ["version", 5],
        ["game", game],
      ]),
    ],
    ["a class instance", new Holder({ version: 5, game })],
  ]) {
    assert.deepEqual(
      readPreviousPrograms(document),
      { ok: false },
      `${label} as the document`,
    );
  }
  for (const [label, held] of [
    ["undefined", undefined],
    ["a Map", new Map([["programs", [item]]])],
    ["a class instance", new Holder({ programs: [item] })],
  ]) {
    assert.deepEqual(
      readPreviousPrograms({ version: 5, game: held }),
      { ok: false },
      `${label} as the game`,
    );
  }
  for (const [label, held] of [
    ["undefined", undefined],
    ["a Map", new Map(Object.entries(item))],
    ["a class instance", new Holder(item)],
  ]) {
    assert.deepEqual(
      readPreviousPrograms({ version: 5, game: { programs: [held] } }),
      { ok: true, items: [{ kind: "skipped", place: 1 }] },
      `${label} as the item`,
    );
  }
  assert.deepEqual(
    readPreviousPrograms(
      bare({ version: 5, game: bare({ programs: [bare(item)] }) }),
    ),
    { ok: true, items: read },
    "no prototype at all three places",
  );
});

// invariant: previous-save-programs-reader
// Fault: the reading recurses on, or copies as text, a value of the document, so a very deep
// value or a very long list ends in a RangeError and the page shows the player a failure. The
// expected result comes from D-213 and D-401: the reader refuses or skips and never throws.
test("a very deep value at a place of the document and a very long list of items are read without error", () => {
  const deep = () => {
    let value = [];
    for (let level = 0; level < 30_000; level += 1) value = [value];
    return value;
  };
  const program = (changes) => ({ ...EXPLORE, ...changes });
  const document = {
    version: 5,
    game: {
      programs: [
        { id: deep(), name: "Id", program: EXPLORE },
        { id: 2, name: deep(), program: EXPLORE },
        { id: 3, name: "Program", program: deep() },
        { id: 4, name: "Klucz", program: EXPLORE, extra: deep() },
        {
          id: 5,
          name: "Warunek",
          program: program({
            groups: [{ ...EXPLORE.groups[0], condition: deep() }],
          }),
        },
        {
          id: 6,
          name: "Plan",
          program: program({ tripPlan: { take: deep(), bring: [] } }),
        },
      ],
      note: deep(),
    },
  };
  assert.deepEqual(readPreviousPrograms(document), {
    ok: true,
    items: [
      { kind: "read", name: "Id", program: EXPLORE },
      { kind: "skipped", place: 2 },
      { kind: "skipped", name: "Program" },
      { kind: "skipped", name: "Klucz" },
      { kind: "skipped", name: "Warunek" },
      { kind: "skipped", name: "Plan" },
    ],
  });
  assert.doesNotThrow(
    () => readPreviousPrograms({ version: deep(), game: document.game }),
    "a deep version",
  );
  const count = 200_000;
  const long = readPreviousPrograms({
    version: 5,
    game: { programs: new Array(count).fill(null) },
  });
  assert.equal(long.ok, true);
  assert.equal(long.items.length, count);
  assert.deepEqual(long.items.at(-1), { kind: "skipped", place: count });
});

// invariant: save-version
test("a document frozen all the way down is read without error, which shows the reading writes nothing", () => {
  const frozen = deepFreeze(structuredClone(DOCUMENT));
  assert.deepEqual(readPreviousPrograms(frozen), {
    ok: true,
    items: [
      { kind: "read", name: "Program", program: EXPLORE },
      { kind: "read", name: "Las nocą", program: LAS },
    ],
  });
});

// invariant: previous-save-programs-reader
test("the result shares nothing with the document: a later change of the document leaves it as it was", () => {
  const document = structuredClone(DOCUMENT);
  const result = readPreviousPrograms(document);
  const snapshot = structuredClone(result);
  document.game.programs[1].program.groups[0].name = "zmieniony";
  document.game.programs[1].program.groups[0].rules[0].action.kind = "wander";
  document.game.programs[1].program.tripPlan.take[0].count = 99;
  document.game.programs[1].name = "zmieniona";
  assert.deepEqual(result, snapshot);
  assert.equal(result.items[1].program.groups[0].name, "Program");
});

// invariant: previous-save-programs-reader
test("nothing of the document beside its version, its game's programs and the items' name and program is read", () => {
  const reads = [];
  const named = (key) =>
    typeof key === "string" && !/^\d+$/.test(key) && key !== "length";
  const watched = (target, label) =>
    new Proxy(target, {
      get(object, key, receiver) {
        if (named(key)) reads.push(`${label}.${key}`);
        return Reflect.get(object, key, receiver);
      },
      getOwnPropertyDescriptor(object, key) {
        if (named(key)) reads.push(`${label}.${key}`);
        return Reflect.getOwnPropertyDescriptor(object, key);
      },
    });
  const items = [
    watched(
      { id: 1, name: "Las", program: EXPLORE, contentRevision: 1, extra: 1 },
      "item",
    ),
    watched(
      { id: 2, name: "Dom", program: EXPLORE, contentRevision: 2 },
      "item",
    ),
  ];
  const game = watched({ programs: items, nextProgramId: 3 }, "game");
  const document = watched({ version: 9, game, note: "x" }, "document");
  readPreviousPrograms(document);
  const allowed = new Set([
    "document.version",
    "document.game",
    "game.programs",
    "item.name",
    "item.program",
  ]);
  assert.ok(reads.length > 0, "precondition: the reading reads the document");
  for (const read of reads) assert.ok(allowed.has(read), read);
});

// invariant: previous-save-programs-reader
// Fault: the reading catches every error as a refusal, so a fault of the code
// is shown as a damaged save. The expected result comes from D-213: only the
// reader's own refusal is a skip; every other error propagates.
test("an error that is no refusal of the check propagates out of the reading", () => {
  const faulty = new Proxy(structuredClone(DOCUMENT), {
    getOwnPropertyDescriptor(target, key) {
      if (key === "game") throw new TypeError("a fault of the code");
      return Reflect.getOwnPropertyDescriptor(target, key);
    },
  });
  assert.throws(() => readPreviousPrograms(faulty), TypeError);
});

// invariant: previous-save-programs-reader
// Fault: the reading catches the program check's own refusal and every other
// error as well, so a fault inside checkProgram is shown as a skipped program.
// The expected result comes from D-213 and D-401: only ProgramCheckError skips.
test("a fault inside the program check of an item propagates out of the reading", () => {
  const faultyProgram = new Proxy(structuredClone(EXPLORE), {
    get() {
      throw new TypeError("a fault of the code");
    },
  });
  const document = {
    version: 5,
    game: { programs: [{ id: 1, name: "Las", program: faultyProgram }] },
  };
  assert.throws(() => readPreviousPrograms(document), TypeError);
});

/** The former verbs without a target, which a document up to version 15 holds (D-443), and their targets. */
const FORMER_EAT = { kind: "eat" };
const EAT_BERRY = { kind: "eat", item: "berry" };

// invariant: previous-save-programs-reader
test("a program of a document of version up to 15 with the former „Zjedz — jagoda” is read and appended with the eat with the berry as its target, and with exactly its content otherwise", () => {
  // decision: D-401 "Before that check, the reader translates in a program each kind of action that a change of the game rewrote into the action that took its place, with the same item as its target — „Uderz — patyk” into „Uderz — Patyk”, „Zjedz — jagoda” into „Zjedz — Jagoda”, „Zasil — ognisko” into „Zasil — Patyk” and „Zapal — patyk” into „Zapal — Patyk” — and changes nothing else of the program, which is still accepted only through the check the program editor uses."
  // decision: D-443 "An action made before this rule keeps a kind of its own until a change rewrites it."
  for (const version of [3, 8, 9, 12, 14, 15]) {
    const read = readPreviousPrograms(
      documentOfVersion(version, {
        Jedz: programStriking(FORMER_EAT),
        Obok: EXPLORE,
      }),
    );
    assert.deepEqual(
      read,
      {
        ok: true,
        items: [
          { kind: "read", name: "Jedz", program: programStriking(EAT_BERRY) },
          { kind: "read", name: "Obok", program: EXPLORE },
        ],
      },
      `version ${version}`,
    );
  }
});

const FORMER_FEED = { kind: "feedCampfire" };
const FEED_STICK = { kind: "feedCampfire", item: "stick" };
const FORMER_LIGHT = { kind: "lightItem" };
const LIGHT_STICK = { kind: "lightItem", item: "stick" };

// invariant: previous-save-programs-reader
test("a program of a document of version up to 15 with the former „Zasil — ognisko” or „Zapal — patyk” is read and appended with the verb and the stick as its target", () => {
  // decision: D-401 "Before that check, the reader translates in a program each kind of action that a change of the game rewrote into the action that took its place, with the same item as its target — „Uderz — patyk” into „Uderz — Patyk”, „Zjedz — jagoda” into „Zjedz — Jagoda”, „Zasil — ognisko” into „Zasil — Patyk” and „Zapal — patyk” into „Zapal — Patyk” — and changes nothing else of the program, which is still accepted only through the check the program editor uses."
  // decision: D-443 "An action made before this rule keeps a kind of its own until a change rewrites it."
  for (const version of [3, 9, 12, 15]) {
    const read = readPreviousPrograms(
      documentOfVersion(version, {
        Zasil: programStriking(FORMER_FEED),
        Zapal: programStriking(FORMER_LIGHT),
      }),
    );
    assert.deepEqual(
      read,
      {
        ok: true,
        items: [
          { kind: "read", name: "Zasil", program: programStriking(FEED_STICK) },
          {
            kind: "read",
            name: "Zapal",
            program: programStriking(LIGHT_STICK),
          },
        ],
      },
      `version ${version}`,
    );
  }
});

// invariant: previous-save-programs-reader
// The cause of the version 16 wording: the raises of the version to 17, to 18, to 19 and to 20 (D-206) make a document of 16
// an earlier version that the reader still reads, so the case names version 16 as D-401 and D-443 do.
test("a program of a version 16 document holding one of the three verbs with no target is skipped and named, and one holding it with its target is read as it stands", () => {
  // decision: D-443 "An action made before this rule keeps a kind of its own until a change rewrites it."
  // The former kinds of version 16 are skipped: D-401 names as its violation a program of version 16
  // holding one of these three former actions appended with it translated.
  checkVerbsWithoutTarget(16);
});

// invariant: previous-save-programs-reader
test("a program of the current-version document holding one of the three verbs with no target is skipped and named, and one holding it with its target is read as it stands", () => {
  // decision: D-443 "An action made before this rule keeps a kind of its own until a change rewrites it."
  checkVerbsWithoutTarget(SAVED_GAME_VERSION);
});

/** A document of `version` holding the three former verbs with no target is skipped, one with its target read. */
function checkVerbsWithoutTarget(version) {
  for (const former of [FORMER_EAT, FORMER_FEED, FORMER_LIGHT]) {
    const read = readPreviousPrograms(
      documentOfVersion(version, {
        Bez: programStriking(former),
        Obok: EXPLORE,
      }),
    );
    assert.deepEqual(
      read,
      {
        ok: true,
        items: [
          { kind: "skipped", name: "Bez" },
          { kind: "read", name: "Obok", program: EXPLORE },
        ],
      },
      JSON.stringify(former),
    );
  }
  const held = readPreviousPrograms(
    documentOfVersion(version, {
      Cel: programStriking({ kind: "eat", item: "berry" }),
    }),
  );
  assert.deepEqual(held, {
    ok: true,
    items: [{ kind: "read", name: "Cel", program: programStriking(EAT_BERRY) }],
  });
}

// invariant: previous-save-programs-reader
test("a former verb beyond its kind is dropped, and the program is appended with the verb and its item as its target alone", () => {
  // decision: D-401 "Before that check, the reader translates in a program each kind of action that a change of the game rewrote into the action that took its place, with the same item as its target — „Uderz — patyk” into „Uderz — Patyk”, „Zjedz — jagoda” into „Zjedz — Jagoda”, „Zasil — ognisko” into „Zasil — Patyk” and „Zapal — patyk” into „Zapal — Patyk” — and changes nothing else of the program, which is still accepted only through the check the program editor uses."
  const read = readPreviousPrograms(
    documentOfVersion(15, {
      Pola: programStriking({ kind: "eat", item: "bandage", value: 3 }),
    }),
  );
  assert.deepEqual(read, {
    ok: true,
    items: [
      { kind: "read", name: "Pola", program: programStriking(EAT_BERRY) },
    ],
  });
});

// invariant: previous-save-programs-reader
test("no value a document can hold, at any place of a program holding one of the former verbs, throws out of the reading, and the document stays as it was", () => {
  // decision: D-401 "Before that check, the reader translates in a program each kind of action that a change of the game rewrote into the action that took its place, with the same item as its target — „Uderz — patyk” into „Uderz — Patyk”, „Zjedz — jagoda” into „Zjedz — Jagoda”, „Zasil — ognisko” into „Zasil — Patyk” and „Zapal — patyk” into „Zapal — Patyk” — and changes nothing else of the program, which is still accepted only through the check the program editor uses."
  for (const former of [FORMER_EAT, FORMER_FEED, FORMER_LIGHT]) {
    const document = deepFreeze(
      documentOfVersion(15, { Dawne: programStriking(former) }),
    );
    const before = structuredClone(document);
    for (const path of placesIn(document)) {
      for (const value of HOSTILE_VALUES) {
        const edited = editedAt(document, path, (holder, key) => {
          holder[key] = value;
        });
        assert.doesNotThrow(() => readPreviousPrograms(edited), `${path}`);
      }
    }
    assert.deepEqual(document, before);
  }
});
