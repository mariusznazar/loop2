// The row of a rule that is running, the one the plaque „teraz” names, shows no reason why it could
// not start (D-308), and the reason stands again once its action has ended, while a rule that does
// not run keeps its reason meanwhile. The judging stays as it is; only the drawing of the row is
// checked here, on jsdom through tests/view/page-document.mjs. The helpers below are copies of those
// at the head of tests/view/rule-signs.test.mjs, so that this file stands alone.
import { assert, inAct, withPage } from "./page-document.mjs";
import { test } from "node:test";
import {
  createCharacter,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { createProgramPanel } from "../../dist/browser/view/program-panel.js";
import {
  newKnowingGame,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";

const SENT = { mapId: "forest", characterId: 1 };
const REAL_MS = 1760000000000;
const ALWAYS = { kind: "always" };
const act = (kind) => ({ kind });
const rule = (id, condition, action) => ({ id, condition, action });
const group = (id, condition, rules) => ({
  id,
  name: `Group ${id}`,
  condition,
  rules,
});
const program = (...groups) => ({
  tripPlan: { take: [], bring: [] },
  nextGroupId: 100,
  nextRuleId: 1000,
  groups,
});

/** The rule that wins: it can always start. */
const EXPLORE = rule(7, ALWAYS, act("explore"));
/** The rule that cooks a soup at a campfire; on this map no fire burns under the character. */
const COOK = rule(12, ALWAYS, { kind: "cookDish", item: "berrySoup" });
/**
 * A second cooking below the first: its condition holds and its action cannot start on this tile, and
 * it does not run, so its reason stands in every state of the case.
 */
const SECOND_COOK = rule(13, ALWAYS, { kind: "cookDish", item: "berrySoup" });

/** The panel of the screen of a map run, its copy edits being real simulation calls. */
async function wired({ root }, start) {
  const game = {
    state: start,
    apply(result) {
      game.state = result.state;
      game.panel.update(game.state, result.events);
    },
    change: (result) => inAct(() => game.apply(result)),
  };
  const refused = () => {
    throw new Error("the case calls no other control");
  };
  game.panel = createProgramPanel(
    {
      editCopy: (edited) => game.apply(setProgram(game.state, edited)),
      editProgram: refused,
      createProgram: refused,
      renameProgram: refused,
      deleteProgram: refused,
      saveCopy: refused,
      saveCopyAsNew: refused,
      discardCopy: refused,
      switchProgram: refused,
    },
    "run",
  );
  game.root = game.panel.element;
  root.append(game.root);
  await inAct(() => game.panel.update(game.state, []));
  return game;
}

/** A game whose program 1 holds `groups`, the character Ala in the team, sent to the forest. */
function sentWith(...groups) {
  const created = createCharacter(
    withEdgeSolved(newKnowingGame()),
    "Ala",
    "cook",
  ).state;
  const set = setProgram(created, program(...groups)).state;
  return send(set, SENT, REAL_MS).state;
}

/**
 * The same state with the action of `ruleId` under way until `minutes` game minutes from now, as the
 * pick that started it leaves it in `current` (D-147).
 */
function running(state, ruleId, action, minutes) {
  const minute = state.run.minute;
  return {
    ...state,
    run: {
      ...state.run,
      current: {
        activity: { kind: "rule", ruleId, action },
        startMinute: minute,
        endMinute: minute + minutes,
        stepTo: null,
      },
    },
  };
}

const rowOf = (root, id) => root.querySelector(`[data-rule="${id}"]`);
const reasonOf = (row) =>
  row.querySelector(".rule-reason")?.textContent ?? null;
const plaqueOf = (row) =>
  [...row.querySelectorAll(".rule-plaque")].map((each) => each.textContent);

// Catches the running row drawn with the reason of its refusal beside the plaque „teraz”, and a
// row that does not run losing its reason while another one runs.
test("a cooking that runs on a tile with no fire names no reason, and the reason stands again when it ends", async () => {
  // decision: D-308 "The rule whose action is being carried out names no reason why it could not start, whatever that action is. Once the action has ended and the rule still cannot start, it names its reason again."
  await withPage(async (page) => {
    const start = sentWith(group(1, ALWAYS, [EXPLORE, COOK, SECOND_COOK]));
    // precondition: both cookings name their refusal while nothing runs beside them.
    const idle = await wired(page, start);
    assert.notEqual(
      reasonOf(rowOf(idle.root, COOK.id)),
      null,
      "precondition: the cooking names its reason while it is not under way",
    );
    assert.notEqual(reasonOf(rowOf(idle.root, SECOND_COOK.id)), null);
    idle.panel.element.remove();

    const cooking = running(start, COOK.id, COOK.action, 5);
    const game = await wired(page, cooking);
    const { root } = game;

    // precondition: the cooking stands under way, so the plaque „teraz” names it.
    assert.deepEqual(plaqueOf(rowOf(root, COOK.id)), ["teraz"]);
    assert.ok(
      rowOf(root, COOK.id).classList.contains("running"),
      "precondition: the cooking row stands as running",
    );
    assert.equal(
      reasonOf(rowOf(root, COOK.id)),
      null,
      "the running row names no reason beside the plaque „teraz”",
    );
    assert.notEqual(
      reasonOf(rowOf(root, SECOND_COOK.id)),
      null,
      "a rule that does not run keeps its reason meanwhile",
    );

    // the action ends: nothing is under way any more, and the rule that still cannot start names its
    // reason again.
    const ended = { ...game.state, run: { ...game.state.run, current: null } };
    await game.change({ state: ended, events: [] });
    assert.equal(plaqueOf(rowOf(root, COOK.id)).includes("teraz"), false);
    assert.notEqual(
      reasonOf(rowOf(root, COOK.id)),
      null,
      "once the action has ended the rule that still cannot start names its reason again",
    );
  });
});
