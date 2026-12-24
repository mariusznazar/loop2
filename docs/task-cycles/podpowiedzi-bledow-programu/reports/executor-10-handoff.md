# Handoff: executor of slice 10, `podpowiedzi-bledow-programu`

The person who requested this cycle delegated intermediate choices to the orchestrator; nothing here is that person's approval.

- Worktree (your root): `the task's worktree`, branch `task/podpowiedzi-bledow-programu`.
- Your stage: a slice, or the retry of a slice. Read `.the-way/task-cycle/change/SKILL.md` whole and follow it, with the file it names for a slice.
- Frozen task: `.runs/task-cycles/podpowiedzi-bledow-programu/task.md`; plan: `plan.md` beside it (read only the passages your *Read* names). Spec: none.
- `node_modules` is installed. The foundation entries of the task are written (commits 6bde5350 and e9cdfe31); read them at the ranges given below.
- Your working-copy directory: `.runs/executor-10/`.
- Report: `.runs/task-cycles/podpowiedzi-bledow-programu/reports/executor-10-report.md`.

## Your section of the plan (copied word for word; ranges of the decision log are the current ones)

### Slice 10 — A folded group shows the mark, and „Pokaż obie reguły” shows the cause

- **Goal:** Two more ways to the explanation of Slice 9 (`src/browser/view/rule-fault.tsx`: the mark „!” in `warning` and the explanation under the row, one unfolded at a time in a panel). From the task's To do 4:
  - The header of a folded group holds the same mark when any of its rules has one. A click on it unfolds the group and the explanation of the first rule from the top with a mark, and opens no editing. An unfolded group shows none in its header.
  - „Pokaż obie reguły” stands in the explanation of a threshold and of a covered rule, not of a contradictory one. It unfolds the folded groups of both rules, scrolls to the rule that is the cause — the gathering rule or the „Wędruj” above — and sets both apart, with the outline in `warning` inside the edge of the row that the styleguide's section "Program editor and the editing of a rule" gives, with no background of a rule that wins or goes on. Where both fit in the window both are in sight, otherwise the cause. The setting apart lasts until the explanation is folded, and goes with it when the mark goes.
  The permanent test of the layout in a real browser measures the program screen with a mark standing and its explanation unfolded, in both layouts, on a made game state. This slice walks its change in the running game in both layouts. Its walk also covers what Slice 9 could not walk for lack of free memory (To do 3 and 5 and To do 4): the mark after 15 seconds of a manual map run at two paces with a pause between; its going after a change of another rule, and staying after a change of its own number; its standing after a reload, a death and „Zakończ”, also on Programy; the explanation at 1280 × 720 and at 360 px with no text across its frame and no divider drawn between the row and its explanation; the touch field of the mark at 360 px at least 48 × 48 px; a click, Enter and Space on the mark opening no editing and beginning no drag.
- **Change:** `src/browser/view/rule-fault.tsx` · `src/browser/view/rule-row.tsx` · `src/browser/view/rule-list.tsx` · `src/browser/view/program-panel.tsx` · `src/browser/program-panel.css` · `tests/view/rule-fault-both.test.mjs` · `tests/browser/screen-layout.test.mjs`
- **Read:** `.runs/task-cycles/podpowiedzi-bledow-programu/task.md:48-58` To do 4 · Foundation entries, rows 1 to 5 · `guidelines/coding.md` · `src/browser/AGENTS.md` · `guidelines/testing.md:85-155` expected values, inputs, changing a test · `guidelines/testing.md:370-387` Tests on a document imitation · `guidelines/testing.md:463-474` browser test · `guidelines/styleguide-browser-view.md:1-104` When to read, Roles, first rules · `guidelines/styleguide-browser-view.md:1058-1145` touch target and both layouts · `guidelines/styleguide-browser-view.md:1571-1597` Program editor and the editing of a rule · `foundations/decisions.md:11223-11250` D-294 · `foundations/decisions.md:11311-11331` D-298 · `foundations/decisions.md:11755-11835` D-308 · `foundations/invariants.md:477-485` browser-view-token-values · `src/browser/view/open-rule.ts` · tests/view/rule-fault.test.mjs, made by Slice 9, whole · `tests/browser/known-game.mjs` · `tests/browser/local-game.mjs` · `tests/browser/screens.mjs` · `.claude/skills/loop2-play/SKILL.md:1-256` start, operate and phone layout · `.claude/skills/loop2-play/SKILL.md:390-464` Compose a game state · `.the-way/task-cycle/change/ui_check.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm run build`; first the failing `node --test tests/view/rule-fault-both.test.mjs`; `node --test --test-concurrency=3 tests/view/rule-fault.test.mjs tests/view/rule-editor.test.mjs tests/view/program-panel.test.mjs tests/view/rule-drag.test.mjs tests/view/run-screen.test.mjs`; `node --test tests/browser/screen-layout.test.mjs` with at least 6 GB of memory free; `python -B tests/invariants/test_browser_view_token_values.py`; `python -B .the-way/elements/common/foundation_check.py`; the walk in Chromium, headless, at 1280 × 720 and at 360 px
- **Depends on:** Slice 9 · Foundation entries, rows 1 to 5

## Added by the orchestrator

- D-811 (`foundations/decisions.md`, search its heading) settles the outline in `warning`.
- Read `guidelines/coding.md`, `guidelines/testing.md` (the ranges named), `src/browser/AGENTS.md` and the styleguide ranges before you change a file; slice 9 skipped them.
- The walk runs the product as `.the-way/task-cycle/change/walkthrough.md` gives: one browser, headless, only when at least 6 GB of memory are free (the cycle's limit; wait for it with a bounded wait, never lower it). If memory stays below it, commit the code, report the walk as not performed with the readings, and return.
- Work only in this worktree; never edit a file of `a place in the main checkout` outside it (slice 9 once did by mistake).

## Working copies (word for word from the cycle's skill)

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


## Limits of this cycle, set by the person who requested it

- Work only in this worktree. Other worktrees and the main checkout: read only.
- Node tests in the background, at most 3 processes at once (`node --test --test-concurrency=3 <files>`). Do not run the full gate (`npm test`) locally; CI on the request is the final gate.
- `npm run build` and `npm run typecheck` run directly when at least 5 GB of memory are free. tests/quality, npm ci, stryker and larger batches of tests run in the background through the machine-wide queue: `python the heavy-command queue script of the main checkout -- <command>` (it runs up to three at a time, in order of arrival, and returns the command's exit code). A single test file and the browser do not go through it.
- A browser: one at a time, only when at least 6 GB of memory are free, headless.
- Tasks 11 and 8 of project 3 run in parallel in other sessions (new actions, new creature effects, the save version). Do not prepare for their code; take the save version from `main` as it is now.
- New decisions of this task get numbers D-810 to D-829.
- Never `git stash`.

A question of yours comes back to the orchestrator as your return status; do not ask the human.
Do not read `cycle.md` or the other files of `.runs/task-cycles/podpowiedzi-bledow-programu/` that this handoff does not name.
The report file you write is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it): write it at the path given.
