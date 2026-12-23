# Executor report — slice 14: the unsaved changes of a copy kept as a program

**Status:** done with concerns

**Commit:** `7a4677f5` — `feat: :sparkles: keep the unsaved changes of a closed map run's copy as a program` (branch `task/zapisy-miedzy-wersjami`, not pushed).

## Files changed

| File | Change | Lines (+/-) |
|---|---|---|
| `src/browser/sim/kept-copy.ts` | new: `keepCopy(programs, nextProgramId, copy)` returns `{ programs, nextProgramId, name }` | +43 / -0 |
| `src/browser/sim/programs.ts` | `copyDiffers(programs, copy)` split out of `copyHasUnsavedChanges`, which now calls it (no caller changed); `appendPrograms` made generic over `Pick<GameState, "programs" | "nextProgramId">` and its comment says who calls it now (`keepCopy`); `freeName` comment no longer says "carried"; `copyProgram` comment no longer says "pulled" | +29 / -18 |
| `tests/sim/kept-copy.test.mjs` | new: six cases, with `decision:` lines for D-169 and D-546 | +118 / -0 |
| `tests/sim/program-list.test.mjs` | the five `appendPrograms` cases: the D-169 `decision:` line now quotes the current D-169 sentence about a program carried from a saved game state (D-206), no longer D-401 | +5 / -5 |
| `stryker.config.json` | `tests/sim/kept-copy.test.mjs` added to the tap `testFiles` list | +1 / -0 |

## Behaviour of `keepCopy`

- Measure: `copyDiffers` (the copy differs from its base, or its program is not on the list). Without a change it returns the list unchanged and `name: null`.
- Name: the copy's program's current name, else `deletedName`, else `suggestedProgramName(programs)`; then ` (z wyprawy)` is appended and numbered through `appendPrograms` (D-169 rule).
- The new program gets the next id, content revision 0 and `copy.program`; the source program is not touched; no pick or last-used record is touched.

## Checks

Test-first: `tests/sim/kept-copy.test.mjs` was written first, with a stub `keepCopy` that returns the list with `name: null`.

- First run (stub), `npm test -- tests/sim/kept-copy.test.mjs`: exit 1, four assertion failures (`null` vs `'Las (z wyprawy)'`, `'Las (z wyprawy) (2)'`, `'Program 2 (z wyprawy)'`), two passing cases (the no-change case and source-untouched case). Failing for the expected reason (assertions), not a missing module.
- `npm test -- tests/sim/kept-copy.test.mjs`, after the implementation: exit 0, 6 of 6 pass.
- `npm test -- tests/sim/program-list.test.mjs`: exit 0, 39 of 39 pass.
- `npm test -- tests/sim/copy.test.mjs`: exit 0, 12 of 12 pass.
- `python -B .the-way/elements/common/foundation_check.py`: exit 1, 38 errors. None names a file of this slice's *Change* (kept-copy, programs.ts, stryker.config.json, the two tests). The errors are about other files (withdrawn D-401/D-403 references, `tests/view/*` decision quotations, `trip-run-end` and `understanding-order` in `foundations/invariants.md`). I did not run the check on the base to prove they are old, so they are reported as unverified-as-base rather than as passes.
- `npx prettier --check` on the five files: exit 0. `npx eslint` on the four JS/TS files: exit 0. `npx tsc -p tsconfig.browser.json --noEmit`: exit 0.

Not run:
- Full gate `npm test` with no file: not run, as the handoff forbids it.
- Full `progression` measurement: not run, as the handoff forbids it. `guidelines/coding-simulation-module.md` says a simulation change that is not meant to change play proves it with an identical full `progression` measurement. This slice adds a unit that no game path calls yet, so play is unchanged by construction, but the measurement has not been run and is unchecked.
- Mutation run with StrykerJS on `kept-copy.ts`: not run. Mental mutations checked: a wrong content revision, a wrong suffix, a measure inverted to always add, and a mutated source are each caught by an assertion in the tests.

## Concerns and choices

1. **Row 7 of the foundation entries (D-173) is not held by this unit.** D-173 is about the question screen after a death or completion and about closing with no question; `keepCopy` has no question to ask. I added no `decision:` line for it. The orchestrator should decide whether it belongs to a later slice.
2. **Wrong-path edits in the main checkout, reverted.** During this slice I twice wrote edits to `the main checkout` instead of the worktree path. The affected files were `src/browser/sim/programs.ts`, `stryker.config.json`, `tests/sim/program-list.test.mjs`, and an untracked `src/browser/sim/kept-copy.ts` (a copy of the implementation). I checked each diff in the main checkout, found only my own lines, and reverted them with `git checkout --` on the three tracked files and `rm` on the untracked file. The main checkout (branch `main`) now shows an empty `git status`. The worktree edits were redone with the correct path and are what the commit contains. The "changed on disk" notices I saw during this were the effect of these reverts.
3. **The `appendPrograms` signature is wider now.** It accepts any object with `programs` and `nextProgramId` and returns the same type. No existing caller changed, since `kept-copy.ts` is its only src caller.
4. The `programs.ts` comments are changed where the spec asks (the `appendPrograms` comment and the `copyProgram` comment). The `freeName` comment was changed only from "carried" to "copied or appended". Test titles that still say "pulled" (the helper `pulled` and the five titles in `tests/sim/program-list.test.mjs`) were not renamed; they are not comments and the spec did not ask for it.

## Other places that state what changed

- Search: `appendPrograms`, `copyHasUnsavedChanges`, "pulled" and "D-401" across `src` and `tests`, and the `freeName` and `appendPrograms` comments.
- Changed in my *Change*: `src/browser/sim/programs.ts` (comments at former lines 215, 227 and 256; the `copyHasUnsavedChanges` split), `tests/sim/program-list.test.mjs` (five `decision:` lines).
- Named, not changed (outside my *Change*): `tests/sim/content-revision.test.mjs:190` — the title "a program pulled from a previous save" and the variable `pulled` at line 194. This is a test title, not a decision citing D-401, so it stays.
- No other place states the copy's unsaved-changes measure as a count or a name.
- Repeats of code: none taken over; `kept-copy.ts` builds its name with a template and calls `appendPrograms`, so no merge was needed.

## Reaches beyond the dispatch

- Read `.the-way/elements/decisions/template.md` in part (the *Verification* rules: lines 42–46, 139–146, 161, 231, 300–320) to get the `decision:` line format.
- Read `tests/sim/program-fixture.mjs` (to build programs), the head of `tests/sim/copy.test.mjs`, and the first 40 lines plus lines 440–575 of `tests/sim/program-list.test.mjs`.
- Read `stryker.config.json` whole.

## Unread material

- `tests/sim/program-list.test.mjs`: read in part (lines 1–40, 440–575), not whole. It is in my *Change*, and I edited only the lines carrying the D-401 citation.
- `.the-way/task-cycle/change/SKILL.md`, `slice.md`, the guideline files and `src/browser/sim/types.ts`: read whole.
- Foundation ranges from the handoff: read as given.

## Searches not found or unclear

- The handoff's *Read* list names `foundations/decisions.md` for D-169, D-173 and D-546 at the ranges given; these ranges matched the text I read.
- The handoff's "two comments of programs.ts that speak of 'a pulled or a copied program'": only one comment says "pulled" (`copyProgram`, now changed). The `freeName` comment says "carried or a copied program", which I changed to "copied or appended". I did not find a second "pulled" comment; this may be what the handoff meant.

## Working copies

No worktree or clone was made. The logs `program-list.log`, `copy.log` and `foundation.log` are kept under `.runs/executor-14/` as the record of the runs above; they are not working copies.

## Status for the cycle

- `done with concerns`: the concerns are item 1 (row 7 not held here) and the unchecked progression measurement and full gate.
