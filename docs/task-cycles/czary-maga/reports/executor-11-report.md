# Executor report — slice 11 of `czary-maga`: the pick of the rule panel offers the spells

## Status

**done with concerns.** The code and the tests of the slice are committed and their checks pass. Two points need the orchestrator's decision (see "Choices" 2 and "Problems" 1); the running-product walk of `walkthrough.md` was not performed (see "Walkthrough").

## Commits (on `task/czary-maga`, base `3202930d`)

- `2ed10890` — test: the new `tests/view/spells-pick.test.mjs`, written first and failing.
- `c2f4e14b` — feat: `src/browser/view/program-editor.ts`, the change that makes the test pass.

## Files changed

- `src/browser/view/program-editor.ts` — 7 insertions, 5 deletions. `RESOURCE_ACTION_KINDS` takes `"sense"` (the data kind of „Wyczuj”) beside `walkTo`, `gather` and `patrol`; the doc comments of the resource action, `actionPick` and `actionTargetPick` name „Wyczuj”.
- `tests/view/spells-pick.test.mjs` — 210 insertions, new file, 10 tests.

## Checks (each command and exit code)

Before the change (on the base build, the test file committed first):
- `node scripts/test-node-file.mjs tests/view/spells-pick.test.mjs` — exit 1, 7 pass, 3 fail. The three failures are the expected ones: `actionTargetPick` for „Wyczuj” returned `null` (no target pick); the row sentence was `Wyczuj` instead of `Wyczuj — Mech`; `withActionKind(…, "sense", [], [])` returned a rule with no resource instead of `null`. Output in `.runs/executor-11/executor-11-spells-red.txt`.

After the change:
- `npm run build` — exit 0.
- `node scripts/test-node-file.mjs tests/view/spells-pick.test.mjs` — exit 0, 10 pass.
- `node scripts/test-node-file.mjs tests/view/repair-pick.test.mjs` — exit 0, 5 pass.
- `node scripts/test-node-file.mjs tests/view/item-verb-panel.test.mjs` — exit 0, 6 pass.
- `npm run typecheck` — exit 0.
- `python -B .the-way/elements/common/foundation_check.py` — exit 0, "0 errors" (run after the test file was staged, as the new file is tracked only then).

Neighbouring tests (not in the slice's *Checks*, run to measure the change against its base):
- `tests/view/now-lines.test.mjs` — exit 0, 13 pass; `tests/view/rule-window.test.mjs` — exit 0, 10 pass.
- `tests/view/rule-editor.test.mjs`, `pressure-pick.test.mjs`, `gear-editor.test.mjs`, `program-editor.test.mjs` — exit 1 both on the base and after the change, with the same failing tests (group order of five groups, „Ucisk” and „Załóż” position, and `every program the editor builds passes setProgram`, whose failure lists the six spells the pick now holds). The plan names these as the work of slices 12 and 13; I did not edit them. I measured the base by checking out the base `program-editor.ts` into the worktree, building, running the four files, and restoring the committed version (`git checkout HEAD --`), then rebuilding.

Not run:
- `npm test` and any full gate — not run (forbidden by the handoff).
- The 360 px page check and the screenshot — slice 23's check, as the handoff says; no screenshot was taken, so no screenshot file exists to move.

## Own-work check

- Requirement judged weakest: that every spell's cell carries its price in brackets, as the task's row 10 and D-363 require. The plan's own list shows „Wyczuj” and „Odnów” without a price (see "Choices" 2).
- Check: `spells-pick` test "each spell of „Czary” shows its price in brackets after its name" reads the cell labels from `actionPick` in a map run.
- It showed: `Otul (25 energii natury)`, `Wyczuj (10 energii natury)`, `Odnów (15 energii natury)`; `Iskra (10 energii natury)`, `Podmuch (20 energii natury)`, `Zawierucha (30 energii natury)`. These match the data's `natureEnergy` values.
- Second check: the throw path. The throw of the handoff came from a rule with a resource action and no resource. I checked `withActionKind` only: with no resource it now returns `null`, with `["moss"]` it returns `{kind:"sense", resource:"moss"}`. I did not reproduce the throw in the running page, so "no longer throws" is verified at the function, not in the UI.

## Walkthrough

This change alters a behaviour a user sees (the pick of the rule panel and the sentence of a rule row), so `walkthrough.md` applies. **The walk in the running product was not performed.** The cases I would walk are: the Czary group in the pick, the food group order, the greyed „Zawierucha” without its branch, the target pick of „Wyczuj”, and the row of a rule with „Wyczuj — Mech”. I did not start the game or a browser; the handoff scoped this slice's checks to the states in code. The verdicts of these cases are therefore "unchecked, not walked". The orchestrator should decide whether to run the walk (the `loop2-play` skill names the route) before the request.

## Ui check

The change alters what the pick shows. States checked in code only: the greyed cell with its reason (`Zawierucha`, „gałąź niewykupiona”), the chosen cell (`actionPick` `chosen` on the held kind), the greyed target. The screenshot is slice 23's; none was taken or kept.

## Reaches beyond the handoff

- Read `foundations/decisions.md` at D-289, D-290 and D-363 (the ranges the handoff names) and the D-309 range around them, only for the bounds of the entries.
- Read `src/browser/sim/data/actions.ts` (the `ACTION_GROUPS`, the `ActionDef` type, the spell entries), `src/browser/sim/data/skills.ts` (the spell branches, by grep and ranges), `src/browser/sim/action-targets.ts`, `src/browser/view/item-target-pick.ts` (`priceText`, `targetName`, `itemTargetPick`, by grep and ranges), `src/browser/sim/program.ts` (`actionPrice`, `energyPrice`).
- Read the user's `.ai/rules/git.md` before the commits (the hook asked for it).

## Unread material

- `guidelines/styleguide-browser-view.md` — read lines 1–518 of 2214; lines 519–2214 not read. The rules of the pick (the greyed cell and the chosen cell, roles `text-secondary`, `selected`, `text-disabled`) sit in the earlier part, which I read; the remainder I did not check against the slice.
- `guidelines/testing.md` — read lines 1–192 of 510; lines 193–510 not read (its trust-boundary table is about other parts; this slice touches no trust boundary).
- `.the-way/task-cycle/change/*` — read whole (`SKILL.md`, `slice.md`, `ui_check.md`, `walkthrough.md`).
- `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `src/browser/AGENTS.md`, `tests/view/repair-pick.test.mjs` (the pattern) — read whole.
- `src/browser/view/program-editor.ts` — read whole.
- The handoff's named passages of `task.md:37`, `D-290`, `D-363`, `D-289` — read from the handoff and the decisions file.
- `D-27` and `D-291` (the credit and icon decisions) — not read; the icon names were checked against the data in `actions.ts` only.

## Searches not found or unclear

- The plan's list gives „Wyczuj” and „Odnów” without a price (see Choices 2); the task row 10 and D-363 say every new spell's cell has its price in brackets. Unclear, not searched further.
- Whether the target pick of „Odnów” shows an energy price: `itemTargetPick` reads `actionPriceText` with the item, and `natureEnergy` is set for „Odnów”, so the price may appear at each target too. I did not check this; it is not in the slice's tests.

## Choices

1. **The data kind is `sense`, not the plan's `Wyczuj`.** I added `"sense"` to `RESOURCE_ACTION_KINDS`. Adaptation, reported in one line as the handoff asks. Cost if wrong: none found; the rule row, the target pick and the choice all follow from the one list.
2. **Prices shown at the cells of „Wyczuj” and „Odnów”.** The task's row 10 and D-363 say each new spell's cell carries its price in brackets, and D-363 exempts only an action whose price its *target* gives. Both spells have a fixed energy cost from the data, so the cells read `Wyczuj (10 energii natury)` and `Odnów (15 energii natury)`. The plan's wording lists them bare. Rejected: the bare names of the plan, which would need a special case in `actionCellLabel` against D-363. Cost if wrong: the test "each spell of „Czary” shows its price" pins these two labels; a change to bare names is a one-line change plus that test. This needs the orchestrator's ruling.
3. **The choice of „Wyczuj” with no resource gives `null`** (no rule is changed), rather than a rule with an empty resource that the row cannot name. Rejected: a fallback resource, which would make the player's choice silent. Cost if wrong: none known; the rule panel's existing `withActionKind` contract returns `null` for an empty target list.
4. **Two commits, the test first.** The test commit is red on its own; it is the test-first record the handoff asks for. Rejected: one commit, which would hide the red run from review.
5. **No change to the four failing test files** named by the plan (slices 12–13).

## Problems observed

1. See Choices 2 and Searches: the plan's bare-name wording for „Wyczuj” and „Odnów” conflicts with D-363 and task row 10; I followed D-363.
2. The rule panel's pick of „Odnów” at its targets may show the energy price at each target (`itemTargetPick` uses the same `actionPriceText` with the item). Not verified; it is a question for slice 12/13 or the orchestrator, not a defect I confirmed.
3. The walk of `walkthrough.md` is missing (see Walkthrough).
4. Working copies: none made in the worktree except the run logs under `.runs/executor-11/` (ignored by `.gitignore`); no screenshot, no second worktree. Nothing to remove.
