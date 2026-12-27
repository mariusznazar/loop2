// The program panel of Programy or of the screen of a map run, wired to the game as the game view wires
// it: each edit is a real call of the simulation whose result is drawn at once. For the tests of the
// copying of a rule and a group and of the actions a condition suggests; it holds no test.
import { assert, inAct, press } from "./page-document.mjs";
import {
  createCharacter,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { editProgram } from "../../dist/browser/sim/programs.js";
import {
  createFolding,
  createProgramPanel,
} from "../../dist/browser/view/program-panel.js";
import {
  newKnowingGame,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";

/** The two screens the panel stands on. */
export const SCREENS = ["programs", "run"];

/**
 * The panel of `mode` over a knowing game whose program 1 holds `groups`, on the screen of a map run
 * with Ala sent to Las. `edits` counts the edits handed to the game; `program` reads the program shown.
 */
export async function wiredPanel({ root }, mode, groups) {
  const rules = groups.flatMap((group) => group.rules);
  const program = {
    groups,
    tripPlan: { take: [], bring: [] },
    nextGroupId: Math.max(...groups.map((group) => group.id)) + 1,
    nextRuleId: Math.max(0, ...rules.map((rule) => rule.id)) + 1,
  };
  const known = withEdgeSolved(newKnowingGame());
  const ready = createCharacter(
    { ...known, programs: [{ ...known.programs[0], program }] },
    "Ala",
  ).state;
  const game = {
    edits: 0,
    folding: createFolding(),
    state:
      mode === "run"
        ? send(ready, { mapId: "forest", characterId: 1 }, 1760000000000).state
        : ready,
    program: () =>
      mode === "run"
        ? game.state.run.copy.program
        : game.state.programs[0].program,
  };
  const taken = (result) => {
    game.edits += 1;
    game.state = result.state;
    game.panel.update(game.state, []);
  };
  const editCopy = (next) => taken(setProgram(game.state, next));
  const editSaved = (id, next) => taken(editProgram(game.state, id, next));
  /** Hands the game an edit of the program shown, as a control of the panel does. */
  game.edit = (next) => (mode === "run" ? editCopy(next) : editSaved(1, next));
  game.panel = createProgramPanel(
    { editCopy, editProgram: editSaved },
    mode,
    game.folding,
  );
  game.root = game.panel.element;
  root.append(game.root);
  await inAct(() => game.panel.update(game.state, []));
  return game;
}

/** A press on what the case names, which must stand. */
export async function pressed(target, what) {
  assert.ok(target, `${what} stands`);
  await press(target);
}

export const editingOf = (root) => root.querySelector(".rule-panel");
export const buttonNamed = (root, text) =>
  [...root.querySelectorAll("button")].find(
    (button) => button.textContent === text,
  );
