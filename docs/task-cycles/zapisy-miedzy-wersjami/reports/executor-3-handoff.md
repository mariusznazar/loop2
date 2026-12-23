# Handoff — executor of slice 3

You are the executor of one slice of a planned change. The person who requested this cycle has delegated intermediate choices to the orchestrator; send questions to the orchestrator, never to the human.

- Worktree (work from its root): `the worktree of the task`, branch `task/zapisy-miedzy-wersjami`.
- Method: read whole `.the-way/task-cycle/change/SKILL.md`; your variant is "a slice, or the retry of a slice".
- Frozen task: `.runs/task-cycles/zapisy-miedzy-wersjami/task.md` (the passages your slice needs are copied below; you do not open the plan).
- Report path: `.runs/task-cycles/zapisy-miedzy-wersjami/reports/executor-3-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: `.runs/executor-3/`
- Commit by path on the branch, messages in English in the manner of `git log`. Do not push.
- Node tests run one run at a time: never start two test commands at once, and run your focused checks only, never the whole gate (`npm test` with no file) and no full `progression` measurement.
- Trust boundary: yes for the load of a saved game state, the reader and `src/server/**`. No operation that cannot be undone.
- The other files of the record directory are not yours to read.

## Your slice, copied from the plan

### Slice 3 — the reader of previous programs removed

- **Goal:** The simulation holds no reader of programs of versions before 24. `previous-programs.ts`, its test
  and `FORMER_ACTION_ITEMS` in the data of the items are deleted; nothing outside the tests uses them
  since Slice 2 removed the page's code of the pull. `appendPrograms` in `programs.ts` stays: Slice 14
  uses it to put the program kept from a copy on the list. The test of the content revision keeps its
  case of appended programs with programs written in the test in place of read ones.
  `document-checks.test.mjs` names, in each `invariant:` line, the invariant of the reader that
  Foundation entries, row 37 writes. The part map's *Trust boundary*, the test list of the mutation
  tool and the table of files in `guidelines/coding-simulation-module.md` lose the deleted file.
  `guidelines/coding.md` and `guidelines/testing.md` still name it until Slice 32. Before deleting
  the test, list in the report which of its cases the new reader must have too — no value throws, a
  frozen document, nothing shared with the document, a very deep value, a very long list, inherited
  and accessor properties — so that the orchestrator can hand the list to Slices 12 and 18. The comment at the head of `document-checks.ts` stops naming D-401, which is withdrawn.
- **Change:** `src/browser/sim/previous-programs.ts` · `tests/sim/previous-programs.test.mjs` · `src/browser/sim/data/items.ts` · `tests/sim/content-revision.test.mjs` · `tests/sim/document-checks.test.mjs` · `stryker.config.json` · `foundations/part_map.md` · `guidelines/coding-simulation-module.md` · `src/browser/sim/document-checks.ts`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-saved-game.md` · `guidelines/testing.md` · `guidelines/coding-content-data.md` · `src/browser/sim/document-checks.ts` · `foundations/part_map.md:30-48` simulation · `tests/sim/previous-programs.test.mjs:1-60` imports · `foundations/decisions.md:9571-9596` D-443 · `foundations/decisions.md:9910-9940` D-442 · `foundations/invariants.md:1387-1395` previous-save-programs-reader · `foundations/invariants.md:1047-1055` save-version · Foundation entries, rows 24, 29, 35, 37 and 42
- **Model:** cheaper
- **Risk:** trust boundary — the reader of a stored document's programs, `src/browser/sim/previous-programs.ts`, removed
- **Checks:** `npm test -- tests/sim/document-checks.test.mjs` · `npm test -- tests/sim/content-revision.test.mjs` · `npm test -- tests/quality/test_mutation_test_selection.py` · `npm run typecheck` · `python -B .the-way/elements/common/foundation_check.py`, read for reports that name a file of this slice's *Change*: none may stand
- **Depends on:** Slice 2 · Foundation entries, rows 24, 29, 35, 37 and 42

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 7 — „Przywróć poprzedni zapis” zamienia obecną grę z poprzednią miejscami, a każdy reset odkłada najpierw obecną grę. — entry: D-544

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 24 — D-443 — the former verbs of versions before 24 are read no more — D-443
- Foundation entries, row 29 — „Przywróć poprzedni zapis” swaps the present game and the previous save, and every reset first puts the present game away; D-401 withdrawn — entry: D-544
- Foundation entries, row 35 — save-version — nothing of a save of another version enters the game except through the reader, from version 24 on; check: `tests/sim/saved-game.test.mjs` and the tests of Slice 18
- Foundation entries, row 37 — The reader — it throws for no document value, and every game it gives is accepted by the strict load; in place of previous-save-programs-reader; check: `tests/sim/document-checks.test.mjs` from Slice 3, `tests/sim/carried-save.test.mjs` from Slice 18 — entry: saved-game-reader
- Foundation entries, row 42 — Part map, *simulation*, *Trust boundary* — `previous-programs.ts` out, the reader's files in; each change written by the slice that removes or adds the file — entry: no entry

## Current ranges of the foundation entries

These hold where they differ from the ranges in the copied section. Read each whole.

- simulation: not found in the worktree (withdrawn or written by a slice)
- `foundations/decisions.md:9618-9639` D-443
- `foundations/decisions.md:9972-10002` D-442
- previous-save-programs-reader: not found in the worktree (withdrawn or written by a slice)
- `foundations/invariants.md:1047-1056` save-version
- `foundations/invariants.md:1387-1396` saved-game-reader
- `foundations/decisions.md:4472-4490` D-544

## Working copies

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own
directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never
in the system's temporary directory, in the scratch directory of a session or in the main checkout
of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way`
populated, and the dependencies those checks need installed as the product's own rules give,
before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by
itself under its session's directory is moved into the agent's directory and the original removed,
except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md`
says, to the place the product's foundation settles for screenshots, and into the agent's directory
only where no such place is settled. The files that a product's own tools and tests make by
themselves are no working copy of the agent and stay outside this rule. Before the agent returns,
each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then
`git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and
command of a probe that shows a finding among them, and states in
the report where each copy stood and that it was removed. Where a removal fails, the agent finishes
all the same and names in the report the remainder, with its full path and the reason it stayed. It
removes a copy, as any directory, by its path written out in full in the command, never through a
shell variable: an empty variable turns the removal on the directory the shell stands in.
