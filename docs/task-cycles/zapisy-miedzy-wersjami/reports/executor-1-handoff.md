# Handoff — executor of slice 1

You are the executor of one slice of a planned change. The person who requested this cycle has delegated intermediate choices to the orchestrator; send questions to the orchestrator, never to the human.

- Worktree (work from its root): `the worktree of the task`, branch `task/zapisy-miedzy-wersjami`.
- Method: read whole `.the-way/task-cycle/change/SKILL.md`; your variant is "a slice, or the retry of a slice".
- Frozen task: `.runs/task-cycles/zapisy-miedzy-wersjami/task.md` (the passages your slice needs are copied below; you do not open the plan).
- Report path: `.runs/task-cycles/zapisy-miedzy-wersjami/reports/executor-1-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: `.runs/executor-1/`
- Commit by path on the branch, messages in English in the manner of `git log`. Do not push.
- Node tests run one run at a time: never start two test commands at once, and run your focused checks only, never the whole gate (`npm test` with no file) and no full `progression` measurement.
- Trust boundary: yes for the load of a saved game state, the reader and `src/server/**`. No operation that cannot be undone.
- The other files of the record directory are not yours to read.
- Your walk through the change runs the product as `.the-way/task-cycle/change/walkthrough.md` gives.

## Your slice, copied from the plan

### Slice 1 — the list of programs without the pull, and its controls of the saved game in a file of their own

- **Goal:** The screen Programy no longer offers „Wciągnij programy z poprzedniego zapisu”: the list draws
  neither that button nor its line, and the entry of Programy neither builds the pull nor asks the
  server about a previous save. „Zacznij od zera”, its confirmation, its failure sentence and its
  handling of the focus leave the function `ProgramListView`, with no change of behaviour, for a
  component of their own in the new `src/browser/view/saved-game-controls.tsx`, which the list draws
  from one property and one group of callbacks it only passes on. That is where later slices of this
  plan put „Zacznij od nowa” and „Przywróć poprzedni zapis” (Choices, „The two controls”: „a component
  of their own, which the list draws from one property”), so they need not touch the list. The cases
  of the reset move from `tests/view/program-list.test.mjs` to
  `tests/view/saved-game-controls.test.mjs`; those of the pull go. Start from a case that the list of
  a privileged account holds no button of the pull. The file `src/browser/view/programs-pull.ts`
  stays, unused, for Slice 2, which deletes it. `tests/view/previous-save.test.mjs` fails after this
  slice in its cases of the pull, and Slice 2 makes it pass. The slice walks the change itself: a
  privileged account sees the list without the pull and can still open and withdraw „Zacznij od zera”.
- **Change:** `src/browser/view/program-list.tsx` · `src/browser/view/saved-game-controls.tsx` · `src/browser/view/programs-entry.ts` · `tests/view/program-list.test.mjs` · `tests/view/saved-game-controls.test.mjs`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `foundations/decisions.md:9703-9721` D-167 · `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:57-57` To do, item 10 · Foundation entries, rows 5 and 29
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/saved-game-controls.test.mjs` · `npm test -- tests/view/program-list.test.mjs` · `npm run typecheck` · `npm test -- tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py`, read for reports that name a file of this slice's *Change*: none may stand
- **Depends on:** Foundation entries, rows 5 and 29

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 7 — „Przywróć poprzedni zapis” zamienia obecną grę z poprzednią miejscami, a każdy reset odkłada najpierw obecną grę. — entry: D-544

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 5 — D-167 — the buttons of the list of programs — D-167
- Foundation entries, row 29 — „Przywróć poprzedni zapis” swaps the present game and the previous save, and every reset first puts the present game away; D-401 withdrawn — entry: D-544

## Current ranges of the foundation entries

These hold where they differ from the ranges in the copied section. Read each whole.

- `foundations/decisions.md:9763-9780` D-167
- `foundations/decisions.md:4472-4490` D-544

## Passages the slice's Read names

### From `task.md`, lines 57-57

10. Każdy reset odkłada obecną grę jako poprzedni zapis. Przycisk „Wciągnij programy z poprzedniego zapisu” znika, a w jego miejscu stoi „Przywróć poprzedni zapis”: obecna gra i poprzednia zamieniają się miejscami, a starsza z nich przechodzi przez czytnik z punktu 1 (Q8). Przycisk pyta o potwierdzenie: „Obecna gra i poprzedni zapis zamienią się miejscami. Jeśli poprzedni zapis jest ze starszej wersji, jego wyprawy i pętle się zakończą.” (Q14)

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
