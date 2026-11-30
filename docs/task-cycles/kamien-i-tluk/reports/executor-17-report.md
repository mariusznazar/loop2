# Executor 17 report — Slice 17, the requirement of pieces in the backpack at the completion and its bar

**Status:** done

**Commit:** `8747c3a7` on `task/kamien-i-tluk` (base `a1af2366698e85bc76cd3f1d9c338d36d78b72f5`), one commit, by path, not pushed.

## Files changed (added / removed lines)

| File | + / − |
|---|---|
| `src/browser/sim/data/maps.ts` | 8 / 1 |
| `src/browser/sim/run.ts` | 29 / 9 |
| `src/browser/view/status-row.ts` | 17 / 4 |
| `stryker.config.json` | 1 / 0 |
| `tests/sim/held-items.test.mjs` (new, 9 cases) | 280 / 0 |
| `tests/view/held-items-bar.test.mjs` (new, 8 cases) | 314 / 0 |

## What was made

- `SolvingDef` (maps.ts) gets `backpackItem?: { item: ItemId; count: number }`, the pieces of an item in the backpack at the completion, alone or with `streak` and `defeatedAttacks`. A rung's row keeps its opener's kinds by the existing `solvingOf` (a row giving this kind to an opener that lacks it is refused as for the other kinds, a row giving it to an opener that has it replaces the object, item and count).
- `solvingRequirements` (run.ts) gives it third, after the streak and the beaten attacks, as `{ kind: "backpackItem", item, count, required, met }`, the count read from `run.character.backpack[item]`, so a piece in the gear counts for none (D-455) and a change of the program does not touch it (nothing of it is stored in the map run). `SolvingRequirement` is now a union: `streak` and `defeatedAttacks` as before, `backpackItem` with its `item`. `meetsSolving` and the completion check in `finishMinute` need no change: they read `solvingRequirements` at the completing minute, after the ending action has landed (D-71), so the pieces counted are those of the minute of the check.
- `requirementText` (status-row.ts) gives „{Przedmiot} w plecaku {count}/{required}”, the name from `ITEMS[item].name` with a capital first letter (a small local `capitalizedName`, not shared with the discovery-name helpers, which I left as they are). `requirementShare` and `run-header.tsx` needed no change: the header already keys the requirement by `kind`, draws one bar per requirement and gives the class `positive` when `met`.
- Not touched (later slices, as the plan has them): the card of a map, `rowFacts` of the catalog, `map-lines.ts`, the sentences, Zbocze itself. `scene-picture.ts` `tintOf` reads the streak only, as before.

## Checks (command and exit code)

Failing runs of the tests written first, before the code (against the base code, with the tests as written then):
- `npm test -- tests/sim/held-items.test.mjs` — exit 1, 8 of 9 failed by assertion (the 9th, the rung case, passes on the base: the rung code is generic by kind). One case had a wrong expectation of mine (the event list of the completing minute held `activityFinished` before `mapRunCompleted`); I corrected the test (it now asserts the last event) before the code was written; the other 8 failed for the expected reason (a condition of pieces alone completed with 9 stones; the requirement absent from `solvingRequirements`).
- `npm test -- tests/view/held-items-bar.test.mjs` — exit 1, 8 of 8 failed by assertion.

After the change:
- `npm test -- tests/sim/held-items.test.mjs` — exit 0, 9 pass.
- `npm test -- tests/view/held-items-bar.test.mjs` — exit 0, 8 pass.
- `npm test -- tests/sim/completion.test.mjs` — exit 0.
- `npm test -- tests/view/status-row.test.mjs` — exit 0.
- `npm test -- tests/view/run-header.test.mjs` — exit 0.
- `npm test -- tests/quality/test_mutation_test_selection.py` — exit 0.
- `npm test -- tests/quality/test_node_test_selection.py` — exit 0.
- `npm run typecheck` — exit 0.
- `node tests/quality/eslint-size-rules.mjs` — exit 0 ("0 functions and files over a threshold in 392 files").
- `npx eslint` on the 5 changed source and test files — first run exit 1 (one `no-useless-assignment` in my new view test, `let [streak, stones]`), after the rewrite of that case exit 0 (both runs: eslint on the changed files; the failing run named only `tests/view/held-items-bar.test.mjs:261`).
- `npx prettier --check` on the changed files and `stryker.config.json` — exit 0.
- Asked by the dispatch beyond the slice's *Checks*: `npm test -- tests/sim/rules.test.mjs` — exit 0; the invariants of the simulation part that the change can reach, `tests/invariants/test_content_identifiers.py`, `test_simulation_isolation.py`, `test_simulation_inputs.py`, `test_streak_program_change.py` — each exit 0; the view tests that read the changed code, `tests/view/end-window.test.mjs`, `map-lines.test.mjs`, `catalog-lines.test.mjs`, `scene-picture.test.mjs` — each exit 0; `tests/sim/streak.test.mjs` and `tests/sim/data.test.mjs` — each exit 0; `python -B .the-way/elements/common/foundation_check.py` — exit 0 ("0 errors", it reads the `decision:` lines of the new tests).
- Not run: the full gate `npm test` (the cycle's), Stryker (the reviewer's, by the testing guidelines).

No test fails after the change, so no measure on the base was needed.

## The own-work check

- The requirement my work most likely does not meet: *"a map run meets it only in the game minute in which its completion is checked with at least that many pieces in the backpack"* — the risk is a count taken at another moment than the check (before the ending action lands, or over the run), or the gear counted. The check: three cases that move the pieces across the minute. (1) A club's making (1 stone, 1 stick, 1 rope) ends in the minute the streak reaches 480 with 10 stones in the backpack before it: the stone count is 9 after the landing, the streak 480, no completion. (2) 9 stones at the minute the streak reaches 480: no completion; the 10th piece put in after: completion in the next minute. (3) 2 sticks in the backpack and 1 in the main hand against 3 required: count 2, not met, no completion; 3 in the backpack: completion. All pass.
- Also: a change of the program through `setProgram` on a map run with a streak of 10 and 10 stones sets the streak to 0 and leaves the pieces counted (count 10, met).

## Walkthrough, screenshot

The change alters nothing a user sees in the running product today: no map of the data holds the new kind of solving condition (Slice 20 gives it to Zbocze), and the header's classes, markup and styles are unchanged, so no walk of `walkthrough.md` was made and no screenshot (`ui_check.md`) was taken. The bar's third requirement is checked on jsdom through the real stylesheet (roles of the track, the fill and the words, unmet and met) by `tests/view/held-items-bar.test.mjs`; a check in a real browser stands for Slice 20, when a map holds the condition.

## Choices (with the way rejected and its cost if wrong)

- Shape of the data: one object `backpackItem: { item, count }`. Rejected: two flat fields (`backpackItem` and `backpackCount`), which allow half a condition and need a check for it. Cost if wrong: Slice 20 and the later slices that name the field (the card, the catalog, the sentences) read the name; renaming it is a one-line change in each.
- `SolvingRequirement` as a union with `item` only on the pieces, not an optional `item` on one flat type. Rejected: the optional field, which makes every reader of a streak requirement check for an item. Cost if wrong: small.
- A row of a rung that gives `backpackItem` replaces the whole object (item and count) by the existing shallow merge in `solvingOf`; so a rung may change the item as well as the count. D-464 says a rung changes "numbers alone". I did not add a guard for the item, since no decision or task text names one and no map needs it; the case "a rung keeps the pieces its opener asks…" holds the count change. If the reviewer wants the item locked, `solvingOf` would compare `item` of the row with the opener's.
- Test overlay: no overlay of the data in the simulation file (cases pass a made-up map, `{ ...MAPS.forest, solving }`, to `newMapRun`, `stepMinute` and `solvingRequirements`, which take the map as an argument); in the view file `MAPS.forest` (or `forestDeep`) is replaced for the case in a `try`/`finally` and restored, as `run-header.test.mjs` already does for the trip-plan warning.

## Concerns, mismatches, searches

- No mismatch between the plan and the code beyond line numbers (the handoff's ranges held).
- `SolvingRequirementKind` stays exported (it grew a member); nothing imports it besides `run.ts`.
- The `decision:` lines of the new tests quote a sentence start of D-136, D-133, D-71, D-455 and D-464 (the last for the rung case; the plan names D-136 and D-133 for the slice). The rung case holds the sentence of D-464 about the same kinds of solving condition; no `decision:` line asserts what a decision does not say (the "a change of the program leaves the pieces" case holds the first sentence of D-136 only, the rest stands on the slice's Goal).

## Reach beyond the dispatch

- `foundations/decisions.md` D-455 (read the entry, lines 13025-13036) and D-464 (the first two paragraphs, `foundations/decisions.md:6277-6279`), for the gear case and the rung case: the plan's *Read* names D-136, D-133 and D-71, not these two.
- Code read beyond *Read*: `src/browser/view/run-header.tsx:55-125` (how the bar is drawn and when the class `positive` is given), `src/browser/view/end-window-lines.ts:65-85` and `src/browser/view/scene-picture.ts:445-465` (the other readers of `solvingRequirements` and `map.solving`), `src/browser/sim/data/items.ts` (item names, `fits`), tests `tests/sim/completion.test.mjs`, `tests/view/run-header.test.mjs`, `tests/view/status-row.test.mjs`, `tests/sim/copy-actions.test.mjs`, `tests/sim/craft-and-tend.test.mjs` as models for the fixtures.
- `.the-way/task-cycle/change/ui_check.md` and `walkthrough.md` (read to decide that neither applies).

## Working copies

None made outside the worktree; my directory `.runs/executor-17/` held the outputs of the runs (failing runs, check output) and was removed with `rm -rf` before returning. No background process left.

## Unread material

- `src/browser/sim/run.ts` lines 140-380 (the plan's *Read* names 477-523, which I read, and I read 1-140 and 380-873); the changed part and every reader of it lie outside the unread lines.
- `task-frozen.md` was not opened; its three passages came word for word in the handoff.
- Everything else the handoff names was read whole: the six guideline files (the styleguide in 11 pieces, `testing.md` in 4), D-136, D-133 and D-71 whole, the part map lines 34-65.

## Searches not found or unclear

- No existing name for the data field of the pieces (searched `heldItem`, `backpackItem`, `held-item`, `piecesInBackpack` in the repository without `.runs`, `.the-way`, `dist`, `node_modules`: none), so the field name `backpackItem` is mine; the file names `held-items.test.mjs` and `held-items-bar.test.mjs` come from the plan.
