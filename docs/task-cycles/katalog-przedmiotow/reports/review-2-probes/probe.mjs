// Review probe of slice 2: hostile input at the reader of previous programs and at the load.
// Run from the worktree root after a build: node .runs/review-2/probe.mjs
import { writeFileSync } from "node:fs";
import { newGame, withSaveTime } from "../../dist/browser/sim/game.js";
import { readPreviousPrograms } from "../../dist/browser/sim/previous-programs.js";
import { appendPrograms } from "../../dist/browser/sim/programs.js";
import {
  loadSavedGame,
  savedGame,
  SAVED_GAME_VERSION,
} from "../../dist/browser/sim/saved-game.js";

const lines = [];
let unexpected = 0;
function expect(label, actual, wanted) {
  const ok = actual === wanted;
  if (!ok) unexpected += 1;
  lines.push(`${ok ? "ok  " : "BAD "} ${label}: got ${actual}, wanted ${wanted}`);
}

const ALWAYS = { kind: "always" };
function programWith(action) {
  return {
    groups: [
      {
        id: 1,
        name: "Program",
        condition: ALWAYS,
        rules: [{ id: 1, condition: ALWAYS, action }],
      },
    ],
    nextGroupId: 2,
    nextRuleId: 2,
    tripPlan: { take: [], bring: [] },
  };
}
function documentWith(version, action) {
  const item = { id: 1, name: "P", program: programWith(action) };
  if (version >= 9) item.contentRevision = 0;
  return { version, game: { programs: [item] } };
}
function readKind(version, action) {
  try {
    const read = readPreviousPrograms(documentWith(version, action));
    if (!read.ok) return "unreadable";
    const item = read.items[0];
    return item.kind === "read"
      ? `read ${JSON.stringify(item.program.groups[0].rules[0].action)}`
      : "skipped";
  } catch (error) {
    return `threw ${error?.name}`;
  }
}

lines.push(`SAVED_GAME_VERSION ${SAVED_GAME_VERSION}`);

// 1. The reader, version 16: one of the three verbs with no target, with a target of another
// property, an unknown item, an item that is no text, and a prototype key as item.
const wrongTargets = [
  { kind: "eat" },
  { kind: "feedCampfire" },
  { kind: "lightItem" },
  { kind: "eat", item: "stick" },
  { kind: "eat", item: "nothing" },
  { kind: "eat", item: 5 },
  { kind: "eat", item: "__proto__" },
  { kind: "eat", item: "constructor" },
  { kind: "feedCampfire", item: "berry" },
  { kind: "lightItem", item: "berry" },
  { kind: "strikeWithStick" },
];
for (const action of wrongTargets)
  expect(`v16 ${JSON.stringify(action)}`, readKind(16, action), "skipped");

// 2. The reader, version 16 with the right targets: read as they stand.
for (const action of [
  { kind: "eat", item: "berry" },
  { kind: "feedCampfire", item: "stick" },
  { kind: "lightItem", item: "stick" },
])
  expect(`v16 ${JSON.stringify(action)}`, readKind(16, action), `read ${JSON.stringify(action)}`);

// 3. The reader, version 15: the former kinds translated whatever their other fields hold; a kind
// that is no own data key, or no text, is not translated and the check refuses it.
const translated = [
  [{ kind: "eat" }, { kind: "eat", item: "berry" }],
  [{ kind: "eat", item: "stick" }, { kind: "eat", item: "berry" }],
  [{ kind: "eat", item: { toString: 1 } }, { kind: "eat", item: "berry" }],
  [{ kind: "feedCampfire", item: null }, { kind: "feedCampfire", item: "stick" }],
  [{ kind: "lightItem", extra: [1, 2] }, { kind: "lightItem", item: "stick" }],
];
for (const [action, becomes] of translated) {
  expect(`v15 ${JSON.stringify(action)}`, readKind(15, action), `read ${JSON.stringify(becomes)}`);
}
const inherited = Object.create({ kind: "eat" });
expect("v15 inherited kind eat", readKind(15, inherited), "skipped");
const accessor = {};
Object.defineProperty(accessor, "kind", { get: () => "eat", enumerable: true });
expect("v15 accessor kind eat", readKind(15, accessor), "skipped");
const nullProto = Object.assign(Object.create(null), { kind: "eat" });
expect("v15 null-prototype kind eat", readKind(15, nullProto), `read ${JSON.stringify({ kind: "eat", item: "berry" })}`);
expect("v15 kind EAT", readKind(15, { kind: "EAT" }), "skipped");
expect("v15 kind array", readKind(15, { kind: ["eat"] }), "skipped");
expect("v17 eat", readKind(17, { kind: "eat", item: "berry" }), "unreadable");

// 4. The translated action shares nothing with the table: changing one read result leaves the
// next reading as it was.
{
  const first = readPreviousPrograms(documentWith(15, { kind: "eat" }));
  first.items[0].program.groups[0].rules[0].action.item = "stick";
  expect("table not shared", readKind(15, { kind: "eat" }), `read ${JSON.stringify({ kind: "eat", item: "berry" })}`);
}

// 5. The pull end to end: a v15 document with the three former verbs appended into a new game.
{
  const read = readPreviousPrograms({
    version: 15,
    game: {
      programs: [
        { id: 1, name: "A", program: programWith({ kind: "eat" }), contentRevision: 2 },
        { id: 2, name: "B", program: programWith({ kind: "feedCampfire" }), contentRevision: 0 },
        { id: 3, name: "C", program: programWith({ kind: "lightItem" }), contentRevision: 0 },
      ],
    },
  });
  const state = appendPrograms(
    newGame(0),
    read.items.filter((item) => item.kind === "read"),
  );
  const appended = state.programs.slice(-3).map((saved) => saved.program.groups[0].rules[0].action);
  expect("pull appends three", JSON.stringify(appended), JSON.stringify([
    { kind: "eat", item: "berry" },
    { kind: "feedCampfire", item: "stick" },
    { kind: "lightItem", item: "stick" },
  ]));
  // The game with them saves and loads back.
  const document = JSON.parse(JSON.stringify(savedGame(withSaveTime(state, 1000))));
  const loaded = loadSavedGame(document);
  expect("pulled game loads back", loaded.ok, true);

  // 6. The load: the same document under version 15, and with one verb stripped of its target or
  // given a target of another property, at version 16.
  expect("load v15", loadSavedGame({ ...document, version: 15 }).reason, "version");
  for (const [label, edit] of [
    ["no target", (action) => delete action.item],
    ["eat stick", (action) => (action.item = "stick")],
    ["unknown item", (action) => (action.item = "nothing")],
  ]) {
    const copy = JSON.parse(JSON.stringify(document));
    const programs = copy.game.programs;
    edit(programs[programs.length - 3].program.groups[0].rules[0].action);
    let reason;
    try {
      const result = loadSavedGame(copy);
      reason = result.ok ? "loaded" : result.reason;
    } catch (error) {
      reason = `threw ${error?.name}`;
    }
    expect(`load v16 eat ${label}`, reason, "shape");
  }
}

writeFileSync(new URL("./probe-output.txt", import.meta.url), `${lines.join("\n")}\nunexpected ${unexpected}\n`, "utf8");
console.log(`unexpected ${unexpected}`);
