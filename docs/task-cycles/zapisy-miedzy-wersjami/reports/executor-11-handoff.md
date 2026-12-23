# Handoff — executor of slice 11

You are the executor of one slice of a planned change. The person who requested this cycle has delegated intermediate choices to the orchestrator; send questions to the orchestrator, never to the human.

- Worktree (work from its root): `the worktree of the task`, branch `task/zapisy-miedzy-wersjami`.
- Method: read whole `.the-way/task-cycle/change/SKILL.md`; your variant is "a slice, or the retry of a slice".
- Frozen task: `.runs/task-cycles/zapisy-miedzy-wersjami/task.md` (the passages your slice needs are copied below; you do not open the plan).
- Report path: `.runs/task-cycles/zapisy-miedzy-wersjami/reports/executor-11-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: `.runs/executor-11/`
- Commit by path on the branch, messages in English in the manner of `git log`. Do not push.
- Node tests run one run at a time: never start two test commands at once, and run your focused checks only, never the whole gate (`npm test` with no file) and no full `progression` measurement.
- Before you commit, run `npx prettier --check` and `npx eslint` on the files you changed; the whole gate fails on either.
- Trust boundary: yes for the load of a saved game state, the reader and `src/server/**`. No operation that cannot be undone.
- The other files of the record directory are not yours to read.
- The plan's measure fits this slice by ranges of `tests/sim/saved-game.test.mjs`: do not read that file whole; read it by the ranges named and by search.
- Earlier slices changed these files, so the line ranges the copied section gives are stale: `tests/sim/saved-game.test.mjs:200-260`, `tests/sim/saved-game.test.mjs:1735-1760`, `tests/sim/saved-game.test.mjs:2200-2246`, `tests/sim/saved-game.test.mjs:2565-2676`. Find the passages by their headings and by search.

## From the orchestrator

## From the orchestrator

Slices 7 to 10 taught the view to take a gone part (rule-sentence.ts, rule-row.tsx, rule-editing.tsx, rule-pick.tsx, rule-panel.tsx, condition-field.tsx, condition-edits.ts, rule-picks.ts, program-editor.ts, trip-plan.tsx, trip-editor.ts, trip-lines.ts). Once you widen the types, those files should name no error; `actionFieldValue`, `actionTime` and `switchItems` still take a plain `Action`, so their callers must have checked for a gone part.

## Your slice, copied from the plan

### Slice 11 — a program may hold a gone part: the types, the strict load of version 26, the editor's check

- **Goal:** From here a program of the game can hold a gone part, `{gone: name}` in place of an action, a
  condition, a part of a list or a list, and `{gone: name, count}` in place of a trip position. The
  types of the action of a rule, of `JoinedCondition` and of the lists of `TripPlan` admit one;
  `Action`, `Condition` and `TripEntry` do not, and nothing else does. `SAVED_GAME_VERSION` is 26. The
  strict load takes a well-formed gone part in a saved program, a copy, its base and a loop's program:
  a name not empty after trimming and at most 100 characters, exactly the fields of its kind, and
  refuses one anywhere else. The editor's check takes one only where the program before the edit held
  one of the same name in the same kind of place — action, condition, „Zabierz”, „Wynieś” — and no more
  of them than before; adding, doubling and renaming are refused, moving, wrapping and a changed count
  pass. The simulation and the view know what to do with a gone part since Slices 6 to 10, which the
  type checker now confirms: where it names a file outside *Change*, that place is fixed here and
  named in the report. The current full document of the tests gets the version 26 and gone parts in
  its programs, the versions 24 and 25 stay refused by `loadSavedGame` with the reason `version`, and
  the small document of version 25 joins the table of refused versions. The first case: a document
  whose program holds a gone action loads as it stands. The new test carries a `decision:` line of
  Foundation entries, row 32.
- **Change:** `src/browser/sim/types.ts` · `src/browser/sim/saved-game.ts` · `src/browser/sim/program-check.ts` · `tests/sim/gone-part-check.test.mjs` · `tests/sim/saved-game.test.mjs` · `tests/sim/saved-game-pieces.test.mjs` · `tests/sim/saved-game-spells.test.mjs` · `stryker.config.json`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-saved-game.md` · `guidelines/testing.md` · `tests/sim/saved-game.test.mjs:200-260` the current full document · `tests/sim/saved-game.test.mjs:1735-1760` the document of headquarters · `tests/sim/saved-game.test.mjs:2200-2246` the current version · `tests/sim/saved-game.test.mjs:2565-2676` the refused versions · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:64-70` Rules of its life, name to editing · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:94-96` Cost if wrong and the version · `foundations/decisions.md:9598-9629` D-491 · `foundations/decisions.md:4000-4077` D-206 · `foundations/invariants.md:1047-1055` save-version · `foundations/invariants.md:363-372` program-closed-lists · `foundations/invariants.md:857-865` saved-program-edit · Foundation entries, rows 8, 11, 25, 32, 35 and 41
- **Model:** same — a type change that reaches the whole game and a check that compares a program with the one before the edit
- **Risk:** trust boundary — the strict load of a saved state, `src/browser/sim/saved-game.ts`, and the check of a program, `src/browser/sim/program-check.ts`
- **Checks:** `npm run typecheck` · `npm test -- tests/sim/gone-part-check.test.mjs` · `npm test -- tests/sim/saved-game.test.mjs` · `npm test -- tests/sim/saved-game-pieces.test.mjs` · `npm test -- tests/sim/saved-game-spells.test.mjs` · `npm test -- tests/sim/saved-program-edit.test.mjs` · `npm test -- tests/sim/program-closed-lists.test.mjs` · `npm test -- tests/view/judging-cache-page.test.mjs` · `npm test -- tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py`, read for reports that name a file of this slice's *Change*: none may stand
- **Depends on:** Slices 3, 6, 7, 8, 9 and 10 · Foundation entries, rows 8, 11, 25, 32, 35 and 41

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Zapis starszej wersji, od 24 wzwyż, przechodzi do gry częściami: osobny czytnik bierze to, co rozumie, a resztę pomija i wymienia graczowi. — entry: D-206
- Settlements to record, row 5 — Element programu, którego gra już nie ma, zostaje na swoim miejscu ze starą nazwą i powodem „nie działa w tej wersji: {nazwa}”, a jego reguła jest pomijana. — entry: D-547

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 8 — D-181 — a position of the trip plan may be a gone part — D-181
- Foundation entries, row 11 — D-206 — a save from version 24 up is carried in parts — D-206
- Foundation entries, row 25 — D-491 — a part of a condition may be a gone part — D-491
- Foundation entries, row 32 — Gone elements — an element the game lacks stays in its place under its old name, is passed over, cannot be added, is not revived — entry: D-547
- Foundation entries, row 35 — save-version — nothing of a save of another version enters the game except through the reader, from version 24 on; check: `tests/sim/saved-game.test.mjs` and the tests of Slice 18
- Foundation entries, row 41 — The gone part, named as the player reads it, an element that does not work in this version

## Current ranges of the foundation entries

These hold where they differ from the ranges in the copied section. Read each whole.

- `foundations/decisions.md:9636-9667` D-491
- `foundations/decisions.md:3997-4056` D-206
- `foundations/invariants.md:1047-1056` save-version
- `foundations/invariants.md:363-373` program-closed-lists
- `foundations/invariants.md:857-866` saved-program-edit
- `foundations/decisions.md:9668-9686` D-547
- `foundations/decisions.md:10074-10097` D-181
- `foundations/glossary.md:412-417` element that does not work in this version

## Passages the slice's Read names

### From `spec.md`, lines 64-70


Rules of its life:

- **Name.** Not empty after trimming, at most 100 characters. It is made once, by the reader, and never looked up again, so the state needs no row to show it.
- **Strict load.** A saved program with a well-formed gone part loads as it stands. A gone part anywhere else is refused.
- **Making one.** Only the reader makes one. A stored gone part that the reader meets passes unchanged.
- **Editing.** The editor's check accepts a gone part only where the program before the edit held one of the same name in the same kind of place — action, condition, „Zabierz”, „Wynieś” — and no more of them than before. Moving a rule or a row, wrapping a row in a bracket and changing the count of a marked trip thing pass; adding one, doubling one or renaming one is refused. A copy of a program carries its gone parts. A copy of a run saved into a program compares with what that copy held.

### From `spec.md`, lines 94-96

Cost if wrong: the shape goes into the saved document, so changing it later is one more raise of the version, with this same reader to carry it. Cost accepted: no revival, and about a dozen places of the view and of `balance/` that must handle the new case.

The document and the state hold the same shape, so `SAVED_GAME_VERSION` becomes 26 with no other new field.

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
