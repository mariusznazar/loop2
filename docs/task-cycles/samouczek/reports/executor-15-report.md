Executor of slice 15 — report

**Status:** done

## Commits
- `88fed13f` feat: the simulation gives the tutorial the start of the first map run on pause, the step of the first rule and the reading of the pick

## Files (all added, `src/browser/sim/game.ts` unchanged)
- `src/browser/sim/tutorial.ts` (+64): `sendPlayer(state, ids, realMs)`, `writeFirstRule(state)`.
- `src/browser/sim/pick-reading.ts` (+46): `readPick(state)` and the type `PickRow`.
- `tests/sim/tutorial.test.mjs` (+337, 20 cases), `tests/sim/pick-reading.test.mjs` (+168, 8 cases).

## What was made
- `sendPlayer`: calls `send`, then `setPaused(true)` unless `state.hints.shown` holds `firstRunWindow` (D-519). `restart` is untouched and begins running. The window counts as shown only through `markHintShown`/`restoreHints`, so the first map run of a game and the first after the hints are brought back pause, every other one runs.
- `writeFirstRule`: `withFirstChillRule` on the copy's program and base and on the owner's program (`withProgramContent`, which raises the content revision by one where the content differs, D-442; this is what erases the browser's judgings, D-440), `reconcileCounts`. The copy's program is read from the copy at each game minute (`programOf` is computed per minute in `advanceMinutes`), so the state keeps no derived program to "take anew"; a test shows the character explores after the step and does not before it. Where the copy already holds a rule „Eksploruj” it returns the state unchanged (as D-123 writes only there). Throws without a map run.
- `readPick`: rows over `run.copy.program` from `ruleSigns(state).judgement` (the function `ruleSigns` reads): group `holds`/`skipped` (a skipped group's rules are unread), rule `doesNotHold`/`cannotStart`/`wins`; ends at the winner or after the last row. Null without a map run. Kinds are plain words; the player's marks („grupa spełniona”, „✗ nie pasuje” and so on) belong to the data/view slices.

## Checks (command, exit code)
- Written first, seen failing: `npm test -- tests/sim/pick-reading.test.mjs` with the stub (`readPick` returning null) — 6 of 8 failed on assertions (exit non-zero; the two that passed were "no map run gives null" and "input left as it was", which a null stub satisfies). `tests/sim/tutorial.test.mjs` against the stub (`sendPlayer`/`writeFirstRule` returning the state as given): failed on assertions and on `run` being null (exit non-zero).
- `npm test -- tests/sim/tutorial.test.mjs` — exit 0, 20 pass.
- `npm test -- tests/sim/pick-reading.test.mjs` — exit 0, 8 pass.
- `npm test -- tests/sim/rule-signs.test.mjs` — exit 0.
- `npm test -- tests/invariants/test_player_map_run_pace.py` — exit 0 (12 tests). Not seen failing: this slice changes no invariant test and adds no code the invariant's driver calls (it drives `send`, `restart`, `setPaused` and not the new module).
- `npm test -- tests/quality/test_function_and_file_size.py` — exit 0 (2 tests).
- `python -B .the-way/elements/common/foundation_check.py` — exit 1, 2 errors, both `guidelines/styleguide-browser-view.md:1498` and `:1524`: "`D-517` is withdrawn; name its successor". That file is not changed by this slice (not in my diff), so the errors stand on the base too; not corrected (outside my Change). My first run showed 12 more errors, quotations of `decision:` lines of my tests not beginning a sentence of their decision; corrected, and they are gone.
- `npx eslint` on the four files — exit 0; `npx prettier --check` — clean. No full gate run.

## Own-work check
Requirement most likely missed: the first map run after „Pokaż podpowiedzi od nowa” must pause again, and every other start must run (D-519). Check: tests "the first map run after the hints are brought back begins paused again" (shown → runs; `restoreHints` → paused), "the hints shown beside the window ... do not make a map run begin running" (other hints shown → still paused), "a map run begins running once the window ... has been shown", „Restart” of the paused first run running. Showed: all pass. Second: the step is no unsaved change and raises the revision by one in that program only — tests with a revision started at 3 (4) and a second program at 7 (7). Mutations considered and caught: dropping the shown check, dropping the base write, dropping `reconcileCounts`, ending the reading after the winner, reading a skipped group's rules, swapping `cannotStart`/`doesNotHold`.

## Walk
Alters no behaviour a user sees in the running product yet: the two modules are not called by any screen (slices of the view call them); nothing walked.

## Other places that state what changed
- Searched `src/browser/sim` and `guidelines/` for the list of simulation modules: `guidelines/coding-simulation-module.md` "Files of this kind" table lists each file of `src/browser/sim/` (not `tutorial.ts`, `pick-reading.ts`). Outside my Change; not changed; `foundation_check` raises no error for it. Named for the orchestrator: add two rows (`copy`) if the table is to be complete.
- Repeat: the block of `advanceMinutes` in `src/browser/sim/game.ts:894-917` (first chill: `withFirstChillRule` on the copy, base and owner, `reconcileCounts`, `withProgramContent`) is repeated in `writeFirstRule`. Not merged: `game.ts` is out of my Change and must stay unchanged by the plan (800 lines, D-425), and a merge would make `game.ts` and `tutorial.ts` use each other's definitions. No drift between the two: the same functions in the same order, the state version without the local `copy`/`program` variables. A merge would be a function in a third file called from both.

## Reach beyond the handoff
- Read `task-frozen.md` lines 1-226 whole by mistake of range (the file tool returned the first page); only the rows 5 and 9 passages were needed.
- Read `foundations/decisions.md` D-482, D-518 and D-519 whole, and D-440 (the binding paragraphs), which the handoff did not name by number (D-518/D-519 are in its notes; D-440 is named by the row 14 and the quotation checker).
- Read `src/browser/sim/hints.ts`, `src/browser/sim/data/hints.ts:225-345` (id `firstRunWindow`) and `src/browser/sim/program.ts` whole (`judgeProgram`), `tests/sim/understanding-fixture.mjs`, `program-fixture.mjs`, parts of `copy-actions.test.mjs`.

## Unread material
- `foundations/decisions.md:5825-5865` D-21 and `:11140-11219` D-308: not read by line range. D-308's binding sentences were taken from the task quotation and checked by `foundation_check` (the quotation passes). D-21 not read (its content is the pause/pace sentence the invariant `player-map-run-pace` carries, read whole).
- `src/browser/sim/game.ts:880-925` read; `:184-280`, `:530-651` read; `understanding.ts:670-726` read in part (`withFirstChillRule`, `holdsRuleWith`); `programs.ts:520-550` read.
- The plan's *Foundation entries* rows 1, 2, 3, 13, 14, 20 are not in the handoff text; I took them as D-482, D-518/`rule-state-from-pick`, D-519, D-442, D-440 and the animation rows. 
- `task-frozen.md:62-63` (item 9) read; the rest of the file past line 226 not read.

## Searches not found or unclear
- The handoff says "the map run's program taken anew" as a step; no stored program of the map run exists to take anew (see above). Treated as satisfied by reading the copy.

## Choices
- Names `sendPlayer`, `writeFirstRule`, `readPick`, `PickRow` and the found-kinds are mine; the view slices call them. Cost if wrong: a rename.
- `writeFirstRule` returns the state unchanged where the copy holds „Eksploruj”, rather than writing a second one; the step stands only for a copy with no rule, so the case does not arise from the screen.
- Both functions return `GameResult` (`writeFirstRule` with no events) to be called like the other state changes; `readPick` returns rows or null.

## Defects left uncorrected
none (beyond the two `D-517` foundation_check errors in `guidelines/styleguide-browser-view.md`, on the base, named above)

## Working copies
`.runs/executor-15/` of the worktree held scratch files (a probe script, outputs, a copy of one source); removed. No worktree or clone made.

## Addendum: the two places settled on the coordinator's order

### Commits
- (see `git log`) `refactor: the first-chill rule is written by one function that the discovery and the step of the first rule both call`
- `docs: the coding guidelines of the simulation module list the files of the tutorial`

### Changed outside Change because the orchestrator sent me back
- `src/browser/sim/game.ts` — the first-chill block of `advanceMinutes` now calls `withFirstRuleWritten`; the unused import `withFirstChillRule` removed and the doc comment names the new function. Shrank from 1026 to 1008 lines.
- `guidelines/coding-simulation-module.md` — three rows (`first-rule.ts`, `pick-reading.ts`, `tutorial.ts`, status `copy`, the smallest form; the files break no rule). Written by hand following `.the-way/product-guidelines/coding/SKILL.md`, whose refinement dialogue with the human I did not run for a three-row addition.

### Choice
`tutorial.ts` imports `game.ts` (`send`, `setPaused`), so `game.ts` calling `tutorial.ts` would be a cycle. The shared code went into a third file, `src/browser/sim/first-rule.ts` (new, `withFirstRuleWritten(state, copy)`), imported by `game.ts` and `tutorial.ts`; `understanding.ts` or `programs.ts` would have made a cycle through `program.ts`. `writeFirstRule` keeps its guard (rule „Eksploruj” already held) and sets `run.copy`. Behaviour unchanged. The repeat named earlier is gone.

### Commands (exit codes)
`npm test -- tests/sim/tutorial.test.mjs` 0 · `tests/sim/rule-signs.test.mjs` 0 · `tests/sim/copy.test.mjs` 0 · `tests/sim/copy-actions.test.mjs` 0 · `tests/sim/discovery.test.mjs` 0 (the test files of the first-chill rule: no test names `withFirstChillRule`; these carry the D-123 cases) · `tests/invariants/test_player_map_run_pace.py` 0 · `tests/quality/test_function_and_file_size.py` 0 · `foundation_check.py` exit 1, the same two `D-517` errors of the styleguide as on the base · eslint on the three sim files 0 · prettier clean.
