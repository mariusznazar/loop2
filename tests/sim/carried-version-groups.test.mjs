// The groups of versions the reader of saved game states treats alike (D-206). The full documents are
// carried once for a group, under its first checked version (`carried-fields-fixture.mjs`), so these
// tests hold that no version is read otherwise than the others of its group.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import ts from "typescript";
import { FIRST_CARRIED_VERSION } from "../../dist/browser/sim/carried-save.js";
import { SAVED_GAME_VERSION } from "../../dist/browser/sim/saved-game.js";
import {
  checkGroupIsReadAlike,
  checkJourneyIsReadAlike,
  GROUPS_FROM,
} from "./carried-fields-fixture.mjs";

const READER = readFileSync(
  new URL("../../src/browser/sim/carried-save.ts", import.meta.url),
  "utf8",
);

const {
  LessThanToken,
  LessThanEqualsToken,
  GreaterThanToken,
  GreaterThanEqualsToken,
  EqualsEqualsEqualsToken,
  ExclamationEqualsEqualsToken,
  QuestionQuestionToken,
} = ts.SyntaxKind;

/** What each comparison becomes with its two sides changed over. */
const TURNED = new Map([
  [LessThanToken, GreaterThanToken],
  [LessThanEqualsToken, GreaterThanEqualsToken],
  [GreaterThanToken, LessThanToken],
  [GreaterThanEqualsToken, LessThanEqualsToken],
  [EqualsEqualsEqualsToken, EqualsEqualsEqualsToken],
  [ExclamationEqualsEqualsToken, ExclamationEqualsEqualsToken],
]);

/** The first versions read otherwise than the one before, where a version is compared so with `number`. */
function firstVersions(comparison, number) {
  if ([LessThanToken, GreaterThanEqualsToken].includes(comparison))
    return [number];
  if ([LessThanEqualsToken, GreaterThanToken].includes(comparison))
    return [number + 1];
  return [number, number + 1];
}

/**
 * The versions from which `source`, the text of the reader, treats a document otherwise than the version
 * before, by every number its `version` is compared with. A use of `version` other than a comparison or
 * the handing of it to a parameter `version` of a function of the same text fails, and so does a second
 * reading of it from the document, since what such a use does with it is not seen here.
 */
function thresholdsOf(source) {
  const file = ts.createSourceFile(
    "reader.ts",
    source,
    ts.ScriptTarget.Latest,
    true,
  );
  const constants = new Map();
  const functions = new Map();
  for (const statement of file.statements) {
    if (ts.isFunctionDeclaration(statement))
      functions.set(statement.name.text, statement.parameters);
    if (ts.isVariableStatement(statement))
      for (const { name, initializer } of statement.declarationList
        .declarations)
        constants.set(name.text, initializer);
  }
  const unknownUse = (node) =>
    `a use of the version that is no comparison with a number: ${node.getText()}`;
  /**
   * The numbers `node` can stand for: a number written out, a constant of the text, an entry of a table
   * of the text, or one of these in place of a missing one (`??`). Anything else, a sum among them,
   * fails, since the number it gives is not seen here.
   */
  const numbersIn = (node) => {
    if (ts.isNumericLiteral(node)) return [Number(node.text)];
    if (ts.isParenthesizedExpression(node)) return numbersIn(node.expression);
    if (ts.isIdentifier(node) && constants.has(node.text))
      return numbersIn(constants.get(node.text));
    if (
      ts.isBinaryExpression(node) &&
      node.operatorToken.kind === QuestionQuestionToken
    )
      return [...numbersIn(node.left), ...numbersIn(node.right)];
    const table =
      ts.isElementAccessExpression(node) &&
      constants.get(node.expression.getText());
    assert.ok(table && ts.isObjectLiteralExpression(table), unknownUse(node));
    return table.properties.flatMap((entry) => {
      assert.ok(ts.isPropertyAssignment(entry), unknownUse(entry));
      return numbersIn(entry.initializer);
    });
  };
  const found = new Set();
  const read = (node) => {
    const { parent } = node;
    const unknown = unknownUse(parent);
    if (ts.isCallExpression(parent)) {
      const parameter = functions.get(parent.expression.getText())?.[
        parent.arguments.indexOf(node)
      ];
      assert.equal(parameter?.name.getText(), "version", unknown);
      return;
    }
    const comparison = ts.isBinaryExpression(parent)
      ? parent.operatorToken.kind
      : undefined;
    assert.ok(TURNED.has(comparison), unknown);
    const isLeft = parent.left === node;
    const other = isLeft ? parent.right : parent.left;
    // The current version is the end of the last group, and `undefined` is no version.
    if (["SAVED_GAME_VERSION", "undefined"].includes(other.getText())) return;
    for (const number of numbersIn(other))
      for (const first of firstVersions(
        isLeft ? comparison : TURNED.get(comparison),
        number,
      ))
        found.add(first);
  };
  const walk = (node) => {
    if (ts.isIdentifier(node) && node.text === "version") {
      const { parent } = node;
      const declares =
        (ts.isVariableDeclaration(parent) || ts.isParameter(parent)) &&
        parent.name === node;
      if (!declares) read(node);
    }
    // The key of the document's version: what is read by it has to become the `version` followed here.
    if (ts.isStringLiteral(node) && node.text === "version") {
      const declaration = ts.findAncestor(node, ts.isVariableDeclaration);
      assert.equal(
        declaration?.name.getText(),
        "version",
        unknownUse(node.parent),
      );
    }
    ts.forEachChild(node, walk);
  };
  walk(file);
  return [...found].sort((one, other) => one - other);
}

test("a comparison of the version is found with the first version read otherwise, and another use of it fails", () => {
  const reader = (use) =>
    `const FROM = 30;\nconst SINCE = { a: 31 };\nfunction part(version: number) { return ${use}; }`;
  for (const [use, first] of [
    ["version < FROM", [30]],
    ["version >= 40", [40]],
    ["version <= FROM", [31]],
    ["40 < version", [41]],
    ["version === 33", [33, 34]],
    ["version < (SINCE[key] ?? 0)", [0, 31]],
    ["part(version)", []],
    [
      '() => { const version = own(saved, "version"); return version < 40; }',
      [40],
    ],
  ])
    assert.deepEqual(thresholdsOf(reader(use)), first, use);
  for (const use of [
    "elsewhere(version)",
    "OLD.has(version)",
    "{ version }",
    "version - 1",
    "version < FROM - 7",
    "version < IMPORTED",
    "version < (SINCE[key] ?? IMPORTED)",
    'own(saved, "version") < 40',
    "saved.version < 40",
  ])
    assert.throws(
      () => thresholdsOf(reader(use)),
      /a use of the version that is no comparison/,
      use,
    );
});

test("a group of versions begins at every version the reader compares a document's with", (t) => {
  // Fault: a new threshold in the reader, and the full documents carried on one side of it alone.
  // StrykerJS runs the tests on a source it has written its own comparisons into.
  if (READER.includes("stryMutAct"))
    return t.skip("the source is instrumented");
  assert.deepEqual(GROUPS_FROM, [
    FIRST_CARRIED_VERSION,
    ...thresholdsOf(READER).filter((first) => first > FIRST_CARRIED_VERSION),
  ]);
});

/** The first version whose saved game may hold a journey. */
const FIRST_WITH_JOURNEYS = 50;

test("a journey is read alike under every version that holds one", () => {
  // invariant: saved-game-reader
  // Fault: a threshold in the reading of a journey, which no group of full documents carries.
  checkJourneyIsReadAlike(
    Array.from(
      { length: SAVED_GAME_VERSION - FIRST_WITH_JOURNEYS + 1 },
      (_, step) => FIRST_WITH_JOURNEYS + step,
    ),
  );
});

for (const [at, from] of GROUPS_FROM.entries()) {
  const next = GROUPS_FROM[at + 1] ?? SAVED_GAME_VERSION + 1;
  const versions = Array.from(
    { length: next - from },
    (_, step) => from + step,
  );
  if (versions.length > 1)
    test(`the full documents are read alike under each version from ${from} to ${next - 1}`, () => {
      // invariant: saved-game-reader
      // Fault: the reader loses, reads or stumbles over a field in one version of the group alone.
      checkGroupIsReadAlike(versions);
    });
}
