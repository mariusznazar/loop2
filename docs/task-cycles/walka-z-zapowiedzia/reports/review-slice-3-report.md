PASS 281707fc66f11f007dab0d6230cc1aeeb21a6f69

# Review of Slice 3, range `9129f8d9b..281707fc6`

No blocking finding. Two Minor findings, none out of scope.

## Findings

### Critical
None.

### Important
None.

### Minor

1. `src/browser/sim/new-condition.ts:38` — the rewritten comment of `newCondition` has one line of 145 characters among lines wrapped near 100; Prettier does not wrap comments, so no check reports it. Why it matters: readability only. Evidence: `awk '{print length($0)}'` on that line prints 145.

2. `src/browser/sim/data/conditions.ts:327-338` (`opponentPrepares`, `suggests: { plain: opens("combat") }`) — no test that passes at this head holds that the condition opens the pick of the actions of combat, which the *Goal* requires. `tests/sim/opponent-prepares.test.mjs` does not assert it; `tests/sim/rule-pick-data.test.mjs` (Slice 6) asserts group and target tables, and I did not establish that any later slice's test will assert the suggestion. Why it matters: dropping or changing `suggests` would go unnoticed. Evidence: the author's report says the same and shows it only by a probe and a walk. Broader coverage, so Minor.

## Checked against the task, plan and foundation

- Identifier `opponentPrepares`, field `move` with `blow` / `strongBlow` / `guard`, target `move`, labels and their order, the default „zwykły cios”, one direction, group „Inne” after „Zdrowie przeciwnika”, `revealedBy: attackedByAny` (D-143), camp refusal: as the *Goal* and D-1242 say.
- Moves of the three creatures agree with D-1240 (damage, kinds, order). Frames are stored counted from 0 (wolf 0, 4, 3; bear 0, 0, 5; fox 0, 3), which matches the task's 1-based 1, 5, 4 / 1, 6 / 1, 4 and the convention of `CreatureImage.frame`.
- The condition is false outside a fight and with no announced move; nothing passes `announced` yet, as the slice intends.
- Trust boundary: `checkMoveKind` takes own keys of `MOVE_KINDS` alone; a probe with 12 crafted values of `move` (absent, `null`, number, `__proto__`, `constructor`, arrays, objects without `toString`, a text of 1e6 characters) was refused by `checkStoredProgram` and turned into the gone part „Przeciwnik szykuje” by `carriedPrograms`, with no throw and no program lost. A stray `move` on another kind is dropped by the reader.
- Irreversible operation (carrying saved games): the range changes no saved game version and carries or writes nothing new; `carried-programs.ts` only copies the field `move` through.
- The two places that handle a sort of target (`new-condition.ts`, `carried-programs.ts`), `pointedAt`, `kindHolds` and `checkKind` are handled; a search of `src/`, `balance/`, `tests/` for `conditionTarget` and `.target ===` found no other place that needs a case.
- Tests: the new file asserts stated expected values and carries `decision:` and `invariant:` lines; the only change to an existing test is the added register entry.
- Walk of the author: its judgment (the user sees the change) and its cases follow from the requirements; the unchecked camp editor has a reason. No screenshot among the commits.

## Declined to judge

- The three identifiers of the kinds of a move are stored in programs but stand in no register of former names: D-549 lists its catalogues and kinds of a move are not among them; outside the task as written (the *Goal* asks for the register to gain the condition's identifier).
- A program can hold the new condition while the saved game is still version 45: the plan raises it in Slice 18, and all slices merge together.
- Creature health differs from D-1240 (wolf 36, bear 90, fox 48) until Slice 7, which the plan gives that change.
- The comment of `conditionTargetPick` in `src/browser/view/rule-picks.ts` („null for a condition that names none”) does not mention a kind of a move: Slice 26 changes that file and the pick.
- The plan's Slice 17 names the frames counted from 1 („the frame the data name, counted from 1”), while the data now hold them counted from 0: not a defect of this range; worth passing to Slice 17's executor so a pose is not off by one.
- Words of the moves beyond „szykuje się do skoku”: the task gives none; the author's wording is content the requester may change.

## Checks

All run in a worktree of the head, `.runs/review-slice-3/wt`, with a junction to the worktree's `node_modules`, unless said otherwise. 16 GB of memory were free.

| Command | Result |
| --- | --- |
| `heavy.py -- npm run build` (first try without the junction failed: `scripts/build.mjs` needs `node_modules` in the root) | exit 0 |
| `heavy.py -- node --test --test-concurrency=2` on `tests/sim/{opponent-prepares,former-names,program-rule-pick,program-functions,conditions,condition-directions,condition-contradictions,content-identifiers,carried-programs,carried-save,carried-functions,carried-team,carried-combat-set,camp-programs,discovery,condition-discovery,knowledge-seen,hints,reset-scope,repertoire,understanding-order,descriptions,gone-parts,free-places,suppression-reasons,rule-signs,condition-tree,joined-program}.test.mjs` and `tests/view/{condition-edits,condition-lines,rule-fault-words,rule-panel-descriptions,rule-editor,gone-part-editing,gone-part-lines,status-row,discovery-band,knowledge-view,knowledge-entering,archetype-band,tutorial-moments,camp-programs}.test.mjs` | exit 0, 789 pass, 0 fail |
| `node probe.mjs` (crafted `move`, see above) | exit 0, results as above |
| `python -B -m unittest discover -s tests/invariants -p test_new_mechanic_entries.py` | OK |
| `heavy.py -- python -B -m unittest discover -s tests/quality -p test_function_and_file_size.py` | OK, 2 tests |
| `eslint` and `prettier --check` on the files of the range | exit 0, exit 0 |
| `python -B .the-way/elements/common/foundation_check.py` (reviewed worktree, read only) | exit 1, 135 errors, all „quotation stands in no binding sentence” but the closing count line; none names a file of this slice |

Not run: the full gate (forbidden here); the tests the *Goal* announces as left failing, so which of them fail is unverified; `tsc --noEmit` on its own (the build passed). No check ran longer than 15 minutes.

## Rows of the handoff

The rows of *Settlements to record* (2, 6, 7) carry their words. No row was missing.

## Reaches beyond the dispatch

- `foundations/decisions.md` D-1240 to D-1243 whole (what the change implements) and D-549 (register of former names).
- `foundations/invariants.md` former-identifiers (the changed register).
- `plan.md`: the Foundation entries table and the goals of Slices 6, 7, 16, 17, 18, 26, 30 (who owns what is left open).
- `task.md` lines 140-210 (frames of the poses).
- Parts of `src/browser/sim/{carried-programs,program-check,rule-conditions,program,understanding}.ts`, `src/browser/view/{condition-edits,action-suggestion,rule-picks,rule-sentence,rule-pick}`, `data/creature-movements.ts` (callers and contracts).

## Working copies

`.runs/review-slice-3/` (the worktree `wt`, `probe.mjs`, logs): the junction was deleted first, then the worktree removed with `git worktree remove --force` and `git worktree prune`, then the directory. Nothing remains; the worktree's `node_modules` is intact.

## Unread material

The task passages, Foundation rows, guideline files and the entries of the handoff's ranges were read whole. The files of the plan section's *Read* `src/browser/sim/types.ts:30-90` and `src/browser/sim/camp-programs.ts` I read only as the diff and search hits.

## Searches not found or unclear

none
