// The caption that says whose turn a rule of a fight works in (D-1263), on jsdom through
// tests/view/page-document.mjs: which rows of the program bear it, in the copy of a map run, on
// Programy and among the rules of an unfolded function, and that it stands in the column at the right,
// after the sentence in reading order. Its look is the stylesheet's and the browser check's (D-88).
// Every comparison is of plain data (D-268).
import { assert, inAct, withPage } from "./page-document.mjs";
import { test } from "node:test";
import {
  createCharacter,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { createProgramPanel } from "../../dist/browser/view/program-panel.js";
import { functionOf, rule as numbered } from "../sim/function-fixture.mjs";
import {
  newKnowingGame,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";

const SENT = { mapId: "forest", characterId: 1 };
const REAL_MS = 1760000000000;
const ALWAYS = { kind: "always" };
const act = (kind) => ({ kind });
const rule = (id, action) => ({ id, condition: ALWAYS, action });
const program = (...rules) => ({
  tripPlan: { take: [], bring: [] },
  nextGroupId: 100,
  nextRuleId: 1000,
  groups: [{ id: 1, name: "Group 1", condition: ALWAYS, rules }],
});

const DODGE = rule(11, act("dodge"));
const KICK = rule(12, act("kick"));
const STRIKE = rule(13, { kind: "strike", item: "stick" });
const EQUIP = rule(14, { kind: "equip", item: "stick" });
const EXPLORE = rule(15, act("explore"));

/** A game whose program 1 holds `rules`, the character Ala in the team, sent to the forest. */
function sentWith(...rules) {
  const created = createCharacter(
    withEdgeSolved(newKnowingGame()),
    "Ala",
  ).state;
  const set = setProgram(created, program(...rules)).state;
  return send(set, SENT, REAL_MS).state;
}

/** The panel of `mode` showing `state`. */
async function wired({ root }, state, mode = "run") {
  const refused = () => {
    throw new Error("the case calls no other control");
  };
  const panel = createProgramPanel(
    {
      editCopy: refused,
      editProgram: refused,
      createProgram: refused,
      renameProgram: refused,
      deleteProgram: refused,
      saveCopy: refused,
      saveCopyAsNew: refused,
      discardCopy: refused,
      switchProgram: refused,
    },
    mode,
  );
  root.append(panel.element);
  await inAct(() => panel.update(state, []));
  return panel.element;
}

const rowOf = (root, id) => root.querySelector(`[data-rule="${id}"]`);
const captionOf = (row) =>
  row.querySelector(".rule-side .rule-turn")?.textContent ?? null;
const captions = (root, ids) => ids.map((id) => captionOf(rowOf(root, id)));

// Catches a caption missing on a rule of a fight, the two words swapped, and a caption on a rule that
// works outside a fight too or only there.
for (const mode of ["run", "programs"])
  test(`a rule of a fight says whose turn it works in and no other rule does, mode ${mode}`, async () => {
    // decision: D-1263 "A rule of a fight carries a caption that says whose turn it works in, „Twoja tura” or „tura zwierzęcia”."
    await withPage(async (page) => {
      const root = await wired(
        page,
        sentWith(DODGE, KICK, STRIKE, EQUIP, EXPLORE),
        mode,
      );
      assert.deepEqual(captions(root, [11, 12, 13, 14, 15]), [
        "tura zwierzęcia",
        "Twoja tura",
        "Twoja tura",
        null,
        null,
      ]);
    });
  });

// Catches a caption read out before the sentence of its rule, or hidden from a reader of the screen.
test("the caption follows the sentence of its rule in reading order", async () => {
  await withPage(async (page) => {
    const root = await wired(page, sentWith(DODGE));
    const row = rowOf(root, 11);
    const sentence = row.querySelector(".rule-sentence");
    const caption = row.querySelector(".rule-turn");
    const { Node } = row.ownerDocument.defaultView;
    assert.ok(
      sentence.compareDocumentPosition(caption) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    );
    assert.equal(caption.closest("[aria-hidden='true']"), null);
  });
});

// Catches the rules inside a function left without their captions, and a caption on the row of the use.
test("the rules of an unfolded function bear their captions, the row of its use none", async () => {
  await withPage(async (page) => {
    const state = sentWith(EXPLORE);
    const copy = {
      ...state.run.copy,
      program: program(rule(11, { use: 1 })),
      functions: [
        functionOf(1, "Odpowiedź", [
          numbered(1, ALWAYS, act("kick")),
          numbered(2, ALWAYS, act("dodge")),
        ]),
      ],
    };
    const root = await wired(page, { ...state, run: { ...state.run, copy } });
    assert.equal(captionOf(rowOf(root, 11)), null);
    await inAct(() => rowOf(root, 11).querySelector(".collapser").click());
    const inner = [...root.querySelectorAll(".rule-list-row")]
      .filter((row) => row !== rowOf(root, 11))
      .map(captionOf);
    assert.deepEqual(inner, ["Twoja tura", "tura zwierzęcia"]);
  });
});
