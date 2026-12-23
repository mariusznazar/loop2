# Handoff — executor of slice 2

You are the executor of one slice of a planned change. The person who requested this cycle has delegated intermediate choices to the orchestrator; send questions to the orchestrator, never to the human.

- Worktree (work from its root): `the worktree of the task`, branch `task/zapisy-miedzy-wersjami`.
- Method: read whole `.the-way/task-cycle/change/SKILL.md`; your variant is "a slice, or the retry of a slice".
- Frozen task: `.runs/task-cycles/zapisy-miedzy-wersjami/task.md` (the passages your slice needs are copied below; you do not open the plan).
- Report path: `.runs/task-cycles/zapisy-miedzy-wersjami/reports/executor-2-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: `.runs/executor-2/`
- Commit by path on the branch, messages in English in the manner of `git log`. Do not push.
- Node tests run one run at a time: never start two test commands at once, and run your focused checks only, never the whole gate (`npm test` with no file) and no full `progression` measurement.
- Trust boundary: yes for the load of a saved game state, the reader and `src/server/**`. No operation that cannot be undone.
- The other files of the record directory are not yours to read.
- The plan's measure fits this slice by ranges of `tests/view/previous-save.test.mjs`: do not read that file whole; read it by the ranges named and by search.

## Your slice, copied from the plan

### Slice 2 — the page's code of the pull removed

- **Goal:** Nothing of the page pulls programs any more. `src/browser/view/programs-pull.ts`, which nothing
  uses since Slice 1 took the pull off the screen Programy, is deleted; `previous-save-lines.ts`
  keeps only the sentences of the reset, so it imports nothing of the reader of previous programs;
  the options of the game view and of the entry of Programy lose the client's
  `loadPreviousSavedGame`. The cases of the pull go from `tests/view/previous-save.test.mjs`: they
  stand between lines 273 and 936 of the file at the plan's base, all of them about the pull except
  the one that the page gives the game the account's flag, which stays, rewritten to the reset
  control; the cases of the reset from line 937 on stay, less the one that a new game's programs can
  be pulled. The user sees nothing change, so no walk is due. Slice 1 left three places that still speak of the pull and are fixed here: the unread options `client` and `onSignedOut` of the entry of Programy with their documentation in `programs-entry.ts` and what the callers pass, the comment in `game-view.ts` that the pull fetches through the client, and the comment in `previous-save-lines.ts` that names the pull's button.
- **Change:** `src/browser/view/programs-pull.ts` · `src/browser/view/previous-save-lines.ts` · `src/browser/view/programs-entry.ts` · `src/browser/view/game-view.ts` · `tests/view/previous-save.test.mjs`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `tests/view/previous-save.test.mjs:1-60` imports and constants · `tests/view/previous-save.test.mjs:801-865` the account's flag · `tests/view/previous-save.test.mjs:937-990` the reset control · `tests/view/previous-save.test.mjs:1270-1304` the new game's Programy · `foundations/decisions.md:9703-9721` D-167 · Foundation entries, rows 2, 5, 13, 27 and 29
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/previous-save.test.mjs` · `npm test -- tests/view/page-programs.test.mjs` · `npm run typecheck` · `python -B .the-way/elements/common/foundation_check.py`, read for reports that name a file of this slice's *Change*: none may stand
- **Depends on:** Slice 1 · Foundation entries, rows 2, 5, 13, 27 and 29

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 7 — „Przywróć poprzedni zapis” zamienia obecną grę z poprzednią miejscami, a każdy reset odkłada najpierw obecną grę. — entry: D-544

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 2 — D-44 — the names of the two controls and their waiting, and a shared checkbox in its list of the shared controls, for the fields of the window „Zacznij od nowa” — D-44
- Foundation entries, row 5 — D-167 — the buttons of the list of programs — D-167
- Foundation entries, row 13 — D-208 — a save at once after a carrying, a restore and a partial reset, in place of the pull — D-208
- Foundation entries, row 27 — D-514 — the waiting of the two controls — D-514
- Foundation entries, row 29 — „Przywróć poprzedni zapis” swaps the present game and the previous save, and every reset first puts the present game away; D-401 withdrawn — entry: D-544

## Current ranges of the foundation entries

These hold where they differ from the ranges in the copied section. Read each whole.

- `foundations/decisions.md:9763-9780` D-167
- `foundations/decisions.md:5406-5426` D-44
- `foundations/decisions.md:4143-4173` D-208
- `foundations/decisions.md:5992-6006` D-514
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
