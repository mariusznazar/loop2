# Report: executor-5, slice 5 — a program holds a joined condition

## Status

done with concerns

The slice is made and its checks pass. The concerns are two failures that already stand on the
slice's base `7b748c7d` and will stop the full gate (see "Problems as observed"), and one gap of the
rule window that Slice 9 has to close (see "Own-work check").

## Commits and files

Commit `f1072dd2` — feat: :sparkles: let a program rule and a rule group hold a condition of several

| File | Added | Removed |
|---|---|---|
| `src/browser/sim/program.ts` | 5 | 4 |
| `src/browser/sim/programs.ts` | 19 | 11 |
| `src/browser/sim/types.ts` | 10 | 3 |
| `src/browser/sim/understanding.ts` | 8 | 3 |
| `src/browser/view/condition-edits.ts` | 8 | 2 |
| `src/browser/view/program-editor.ts` | 7 | 2 |
| `src/browser/view/rule-panel.tsx` | 27 | 12 |
| `src/browser/view/rule-sentence.ts` | 26 | 4 |
| `stryker.config.json` | 1 | 0 |
| `tests/sim/joined-program.test.mjs` (new) | 331 | 0 |

## Checks

Test written first, `npm test -- tests/sim/joined-program.test.mjs`:

- before the code: exit 1, 11 of 12 failed, each on the check refusing a list or on the pick taking
  nothing. The one that passed is the refusal test: the base refused every list;
- after the code: exit 1, 11 passed, 1 failed — the load test saved a state with no save time, which
  the load refuses for any program. The test was at fault and now sets the time (`withSaveTime`);
- then: exit 0, 12 of 12;
- the refusal test seen failing once, with the refusal of a top list of one condition switched off in
  `programs.ts`: exit 1 ("Missing expected exception (ProgramCheckError): one condition of the closed
  list in a list at the top"). The code was restored before the commit.

The slice's *Checks*, each `npm test -- <file>`, all exit 0: `tests/sim/joined-program.test.mjs`,
`condition-tree`, `program`, `rule-signs`, `repertoire`, `combat`, `copy`, `saved-game`,
`previous-programs` (all `tests/sim/`); `tests/view/program-editor`, `rule-editor`, `rule-signs`,
`chronicle-entries`, `end-window-lines`; `tests/invariants/test_program_rule_pick.py`,
`tests/invariants/test_simulation_type_check.py`, `tests/quality/test_function_and_file_size.py`.

Tests of the code touched, each exit 0: `tests/sim/discovery`, `program-counts`, `purity`;
`tests/view/rule-window`, `rule-panel-descriptions`, `item-at-least-editor`, `gear-editor`,
`gear-rule-panel`, `program-panel`; `tests/invariants/test_simulation_inputs.py`.

Other checks:

- `npx prettier --check src tests/sim/joined-program.test.mjs stryker.config.json`: exit 1 once (the
  new test file unformatted), exit 0 after `--write`.
- `npx eslint` on the changed `.ts`, `.tsx` and `.mjs` files: exit 0.
- `npm test -- tests/quality/test_mutation_test_selection.py`: **exit 1**, the same on the base
  (`tests/sim/item-at-least.test.mjs` is not listed). The new test file of this slice is listed.
- `python -B .the-way/elements/common/foundation_check.py` after the commit: **exit 1**, 5 errors,
  output identical to the base's. None is in a file of this slice.

Not run: the full `npm test` and the full `progression` measurement (forbidden by the handoff);
Stryker (the reviewer's); Ruff (no Python file changed). No check ran longer than a minute
(`saved-game`, 52 s).

## Own-work check

Requirement picked as the likeliest unmet: the program, the check and the "same rule" comparison
agree on one form of each condition (task, "Questions carried to cycle"), and the browser view takes
a list without breaking, since the type check cannot show what it draws.

Probe: `reports/executor-5-probe-view.mjs`, output `reports/executor-5-probe-view.txt` (it ran from
`.runs/executor-5/`, and its relative imports need that place).

- The same joined condition offered with its keys in another order keeps „Wykonano n×” (7) and the
  streak (3); the same parts under the other connective set both to 0.
- A saved document with lists 100 deep loads; 101 and 3000 deep are refused as `shape`, with no
  crash. The probe's `.mjs` prints the 100 and 101 results to the console (`depth 100: ok=true`,
  `depth 101: ok=false`); the `.txt` holds the 3000 one.
- Sentences read in one string with „i”, „lub” and parentheses; the five edits give null on a list;
  `conditionFields` gives none and `ruleFields` the action's fields alone.
- **Gap found:** the window of a rule or group whose condition is a list opens with no focus inside
  (it asks for the field „condition”, which such a holder lacks), and no pick of a rule stands open,
  so Escape does not reach the window until the player clicks in it. No control builds a list before
  Slice 9; only a saved document or a previous save could hold one. Not changed: the *Goal* limits
  the view to what builds and keeps the tests green, and Slices 8 to 10 replace this window.
  Slice 9 should keep it in mind.

## Walk of the running product

No walk: the change alters no behaviour a player can reach, since no control builds a joined
condition yet, and a condition of the closed list reads, picks and draws as before. The walk of
To do 1 and To do 4 is left to Slice 9, as the *Goal* gives. No screenshot for the same reason.

## Reaches beyond the dispatch

- `.the-way/elements/decisions/template.md`, first lines: the form of the `decision:` line.
- `tests/sim/condition-tree.test.mjs`: what Slice 4 already tests, so as not to repeat it.
- `src/browser/sim/game.ts`, `saved-game.ts`, `data/conditions.ts`, `data/creatures.ts` (parts), and
  `previous-programs.ts` whole: the callers of the program check and the trust boundary.
- `src/browser/view/rule-pick.tsx`, `rule-window.tsx`, `chronicle-entries.ts` (parts),
  `balance/describe.mjs`: other readers of a rule's condition.
- `tests/sim/combat.test.mjs`, `discovery.test.mjs`, `program-fixture.mjs`,
  `understanding-fixture.mjs`, `tests/view/rule-editor.test.mjs` (parts),
  `tests/invariants/test_program_rule_pick.py`, `test_simulation_inputs.py`,
  `tests/quality/test_mutation_test_selection.py`: test forms and what a check covers.

## Working copies

All removed: `.runs/executor-5/` with the probe, the logs and a worktree of the base commit at
`.runs/executor-5/base` (`git worktree remove --force`, `git worktree prune`), and the three run logs
`.runs/executor-5-red.txt`, `-green.txt`, `-mutant.txt`. The probe and its output are kept beside this
report. No server, monitor or test is left running.

## Other places that state what changed

Searched over the files git tracks, `.the-way` left out: "one condition", "a single condition",
"jeden warunek", "a condition and an action", "pair of (a) condition", `conditionSentence`; and by
Grep every reader of `.condition`, `Condition`, `ProgramRule` and `RuleGroup` in `src/`, `balance/`
and `tests/`.

- Changed: the doc comment of `Condition` in `src/browser/sim/types.ts`; the header comment of
  `src/browser/view/rule-panel.tsx` on the fields of the window.
- Named only, outside my *Change*: `balance/describe.mjs:28-39` and `:91-95` word a condition of the
  closed list alone (`condition.kind`). The reference programs hold no list today, so nothing fails;
  a reference program with one would not be described.
- Named only, outside my *Change*: the *Verification* of D-126 and D-127
  (`foundations/decisions.md:8910-8914`, `:8939-8943`) gives a review clause "until a test holds the
  sentence on it"; `tests/sim/condition-tree.test.mjs` and now `joined-program.test.mjs` hold it.

## Unread material

none

## Searches not found or unclear

- Which slice raises the saved game's version: my section does not say. After this commit a document
  of the current version that holds a joined condition passes the load, since the load takes what the
  program check rebuilds.
- Which field the window of a rule opens on where its condition is a list: the *Goal* does not say
  (see "Own-work check").

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| `checkProgram` calls an internal `checkTopCondition` over its own set of resources; `checkJoinedCondition` stays the exported form of it | calling `checkJoinedCondition` per condition, which rebuilds the set each time | none in behaviour |
| `conditionAt` in `condition-edits.ts` gives no condition for a list, one guard for all five edits | a guard in each edit | none in behaviour |
| The rule panel carries `Condition \| null`, null for a list | a stand-in „Zawsze” for a list, which would show its picks for a condition it is not | a few lines Slice 9 replaces |
| `reconcileCounts` left as it is | comparing with `sameData` | none while the check builds one order of keys, which `condition-tree` tests |
| Two tests beyond those the *Goal* lists: the chill hint under a list, and a saved game that loads back | leaving both to later slices | two tests to keep |

Adaptation: `src/browser/sim/combat.ts`, listed in *Change*, needed no change — it reads conditions of
the creatures' rules alone, and the program's combat pick is `chooseCombatRule` in `program.ts`.

No invariant test was changed.

## Problems as observed (on the base, from earlier slices)

- `tests/view/item-at-least-editor.test.mjs` lines 66, 80, 150, 190 and 207 quote sentences that stand
  in no binding sentence of D-423, D-290 and D-376, so the foundation check exits 1.
- `stryker.config.json` does not list `tests/sim/item-at-least.test.mjs`, so
  `tests/quality/test_mutation_test_selection.py` fails.

Both were run on a worktree of `7b748c7d` and gave the same result there.
