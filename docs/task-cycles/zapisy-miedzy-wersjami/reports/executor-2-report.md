# Executor report — slice 2: the page's code of the pull removed

**Status:** `done with concerns`

The slice is done as the handoff asks, with one check that does not meet its *Checks* line: the foundation check still shows 10 errors in `tests/view/previous-save.test.mjs`, all of them "the quotation stands in no binding sentence of `D-402`". The same 10 stand on the base commit, so they are not this slice's, but the *Checks* line says none may stand for a file of the *Change*. See "Concerns" below for the question.

## Commits

- `a97b6b23` refactor: take the pull of the previous save off the page (on branch `task/zapisy-miedzy-wersjami`, not pushed)

## Files changed

| File | Change | Added | Removed |
|---|---|---|---|
| `src/browser/view/programs-pull.ts` | deleted (`git rm`) | 0 | 164 |
| `src/browser/view/previous-save-lines.ts` | kept only the three reset sentences, no pull sentences, no import of the reader | 3 | 84 |
| `src/browser/view/programs-entry.ts` | removed the unread options `client` and `onSignedOut`, their docs and the `AccountClient` import | 1 | 6 |
| `src/browser/view/game-view.ts` | removed `loadPreviousSavedGame` from the client's `Pick`, the pull words from its doc, and `client` and `onSignedOut` from the call of `createProgramsEntry` | 2 | 6 |
| `tests/view/previous-save.test.mjs` | removed the pull cases and their helpers; rewrote the flag case; dropped the stale quotations of the pull; removed the question answers from the reset cases | 21 | 807 |

Total of the commit: 5 files, 27 added and 1067 removed lines (the deletion of the test cases dominates).

## Tests removed and rewritten

- Removed: 21 cases of the pull from the old lines 273–936 (no control without the flag, the order of the question, null and failed check, the pull itself, skipped programs, unreadable documents, no previous save, failed fetch, 401, 403, names as text, over the limit, late answers, the map run, the sentences of the count and of the result line, and the button alone on the screen Programy), plus the case "after the reset the new game's Programy asks for the previous save, and its programs can be pulled".
- Rewritten: the account's flag case (`previousSaveAllowed`). It now checks that the reset control stands for a privileged account only and that the page's log holds only `currentAccount` and `loadSavedGame`, so nothing asks for the previous save. Its quotation is D-400 alone. It overlaps in part with the reset-control case that stays.
- Removed helpers that nothing uses now: `PULL_TEXT`, `pullButton`, `waitingButton`, `listed`, `lineOf`, `EXPLORE`, `OLD_EXPLORE`, `ALWAYS`, `LAS`, `item`, `previous`, `NO_PREVIOUS`, `going`, and the imports for them.
- `heldClient` keeps only `saveGame`; `startedPage` no longer gives a `loadPreviousSavedGame` method, so a question would now not be answered.
- Reset cases: the calls of `held.answer(NO_PREVIOUS)` and the `loadPreviousSavedGame` entries in the expected logs were removed.

No new test was added, and no invariant test changed. No failing run was recorded on the base for this slice: the removals leave nothing a failing check of the slice would stand on, and the remaining 24 cases pass.

## Checks run

- `npm run typecheck` — exit 0.
- `npm test -- tests/view/previous-save.test.mjs` — exit 0; tests 24, pass 24, fail 0 (run twice: once after the edits, once after the last comment-only edit).
- `npm test -- tests/view/page-programs.test.mjs` — exit 0; tests 8, pass 8, fail 0.
- `python -B .the-way/elements/common/foundation_check.py` — exit 1, 124 errors. On the base commit `e05a44b7` (a temporary worktree at `.runs/executor-2/base`, removed afterwards) it showed 185 errors.
  - Errors naming a file of this slice's *Change*: 10, all in `tests/view/previous-save.test.mjs`, all "the quotation stands in no binding sentence of `D-402`". The base shows the same 10 on the same quotations. The rewritten flag case first carried an 11th such quotation; I removed it before the commit.
  - Errors naming `programs-pull.ts`, `previous-save-lines.ts`, `programs-entry.ts` or `game-view.ts`: none.
  - Other errors (not this slice's): "`D-401` is withdrawn; name its successor" and "`previous-save-programs-reader` is withdrawn" in files outside the *Change*, e.g. `src/browser/sim/previous-programs.ts:50`, `src/browser/sim/document-checks.ts:3`, `src/server/account-routes.ts:585`, `guidelines/testing.md:157-158`, `guidelines/styleguide-browser-view.md:316`, `tests/sim/previous-programs.test.mjs` and `tests/sim/document-checks.test.mjs`; plus `trip-run-end` and `understanding-order` sentences changed by this change in `foundations/invariants.md:987,1187`. These are all in files outside my *Change*.
- Not run: the full `npm test` (forbidden by the handoff), the full `progression` measurement (not needed for this slice), `python -B .the-way/instruction-files/check_instructions.py` (not part of focused checks).

## Concerns and questions

1. **The 10 `D-402` quotation errors.** The foundation's `D-402` (`foundations/decisions.md:4417`) now describes the control „Zacznij od nowa” with a window of five scopes, and the resetting of a part (D-544 keeps the present game as the previous save). The tests and the code still have the control „Zacznij od zera” with a simple confirmation (`src/browser/view/page-game-acts.ts`, `saved-game-controls.tsx`, the cases of the reset from the old line 937 on). The quotations therefore cite text that no longer binds, and the assertions describe the old control. Recommendation: leave them to the slice that changes the reset control to the window, and have that slice quote the current `D-402` sentence together with its new assertions. Alternative: fix the quotations now, which would make the quoted sentence and the old assertions disagree. I did not do either without your decision.
2. **Reader without a production caller.** `readPreviousPrograms` (`src/browser/sim/previous-programs.ts:197`) is now called only from tests (`tests/sim/previous-programs.test.mjs`, `tests/sim/content-revision.test.mjs`). The handoff keeps the reader, so I left it. The orchestrator may want to decide its future (its invariant `previous-save-programs-reader` and the reading of the saved game are still listed in the foundation).

## Unread material

- `foundations/decisions.md` D-167 (9763–9780), D-44 (5406–5426), D-208 (4143–4173), D-514 (5992–6006) and D-544 (4472–4490): not read. Read only D-402 (4417–4428) and the heading of D-544 (4472), as a reach for the reset cases.
- `guidelines/coding-browser-module.md` and `guidelines/styleguide-browser-view.md`: not read (the handoff lists them; the slice changes no style). `src/browser/AGENTS.md`, `guidelines/coding.md`, `guidelines/testing.md` and `task-cycle/change/SKILL.md` (whole), `slice.md` (whole) were read.
- `walkthrough.md`: not read; the slice alters no behaviour a user sees (the handoff says so; the pull was already off the screen since slice 1).
- `tests/view/previous-save.test.mjs`: read by the ranges the handoff gives and by search; the cases I removed were read in full before deletion.

## Other places that state what changed

Search: `git ls-files` search for `programs-pull`, `previous-save-lines`, `loadPreviousSavedGame`, `onSignedOut`, `createProgramPull`, `programsWord`, `pullResultLine`, `PullLine`, `CHECK_FAILED`, `FETCH_FAILED`, `NO_PREVIOUS_SAVE`, `NOT_ALLOWED`, `NOTHING_READABLE`, and the words `pull`, `Wciąg`, `wciąg` across `src/` and `tests/`.

- Changed: the three places the handoff names (the unread options of `programs-entry.ts`; the comment in `game-view.ts`; the pull button's name in `previous-save-lines.ts`), and the callers in `game-view.ts`.
- Named, not changed (outside *Change*):
  - `src/browser/sim/programs.ts:215` and `:256` — "a pulled or a copied program" (naming wording for a program's name; the pull is gone from the page).
  - `src/browser/sim/previous-programs.ts:156` — "a program pulled starts at …" (the reader's doc; the reader stays).
  - `guidelines/styleguide-browser-view.md:354-356` — the button „Wciągnij programy z poprzedniego zapisu” in the styleguide text, with "Wciąganie…" (D-514). Its text describes the removed control.
  - `guidelines/coding-browser-module.md:66` — the table lists `previous-save-lines.ts` as a "copy" file; the file still exists.
  - `foundations/decisions.md` and the foundation invariants about the withdrawn D-401 and the reader — not this slice's files.
- None of the searched words is left in `src/` or `tests/` except those named above and the test-file's header, which I rewrote.

## Defects left uncorrected

- None observed in the page code; the stale `D-402` quotations are described above under Concerns.

## Reaches beyond the dispatch

- Read `foundations/decisions.md:4417-4428` (D-402) and the heading of `:4472` (D-544) to explain the quotation errors. Nothing else from the foundation.

## Working copies

- `.runs/executor-2/base` — a temporary worktree of `e05a44b7` with a copy of `.the-way`, used for the base foundation check. Removed with `git worktree remove --force`, then `git worktree prune`; it is no longer in `git worktree list`.
- `.runs/executor-2/` — logs of the test runs. Removed; their results are quoted above.
- A worktree `.runs/worktrees/testy-karty-i-python/.runs/base` appears in `git worktree list`; it is not mine and I did not touch it.

## Searches not found or unclear

- None for the slice's own code. The foundation check's "withdrawn" and "binding sentence" errors above are unclear about whether the foundation was meant to be ahead of the code at this commit; I did not decide that.
