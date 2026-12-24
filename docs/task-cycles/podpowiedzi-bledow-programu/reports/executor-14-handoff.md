# Handoff: executor of slice 14, `podpowiedzi-bledow-programu`

The person who requested this cycle delegated intermediate choices to the orchestrator; nothing here is that person's approval.

- Worktree (your root): `the task's worktree`, branch `task/podpowiedzi-bledow-programu`.
- Your stage: a slice, or the retry of a slice. Read `.the-way/task-cycle/change/SKILL.md` whole and follow it, with the file it names for a slice.
- Frozen task: `.runs/task-cycles/podpowiedzi-bledow-programu/task.md`; plan: `plan.md` beside it (read only the passages your *Read* names). Spec: none.
- `node_modules` is installed. The foundation entries of the task are written (commits 6bde5350 and e9cdfe31); read them at the ranges given below.
- Your working-copy directory: `.runs/executor-14/`.
- Report: `.runs/task-cycles/podpowiedzi-bledow-programu/reports/executor-14-report.md`.

## Your section of the plan (copied word for word; ranges of the decision log are the current ones)

### Slice 14 — The walk of the marks and the advice in the running game

- **Goal:** Added by the orchestrator: the parts of To do 3, 4, 5 and 6 that no slice walked in the running game are walked in it, and what the walk finds wrong is fixed. Slices 9 and 10 walked only the layout of one made state. Walked here, headless, at 1280 × 720 and at 360 px: the mark of a threshold fault after 15 seconds of a live manual map run at two paces with a pause between; its going after a change of another rule and staying, with new numbers, after a change of its own number; its standing after a reload, a death and „Zakończ”, also on Programy; a covered and a contradictory rule; the mark of a folded group and „Pokaż obie reguły” with its scroll and outline; a click, Enter and Space on the mark opening no editing and beginning no drag; the advice of the common condition of Slice 13, on the screen of a map run and on Programy, with a folded group. Found by Slice 13 and fixed here, its failing test first: the advice does not stand when the advised first rule carries the amber bar, since `rule-row.tsx` uses one attribute for both. Slice 13 made no test of the panel's side (the close of an editing, the choice of an unfolded group, the mark of the row): this slice adds one. Walked too: „Pokaż podpowiedzi od nowa” brings the advice back.
- **Change:** what the walk finds wrong in the files of Slices 6 to 13 and their tests, `src/browser/view/tutorial-shared.ts` (made by Slice 13) and a test of the panel's side of the advice
- **Read:** `.runs/task-cycles/podpowiedzi-bledow-programu/task.md:40-69` To do 3 to 6 · `.claude/skills/loop2-play/SKILL.md` · `.the-way/task-cycle/change/walkthrough.md` · `.the-way/task-cycle/change/ui_check.md`
- **Model:** same — the cheaper class left the walks of Slices 9 and 10 partly undone
- **Risk:** none
- **Checks:** `npm run build`; the walk; the focused tests of every file it changes
- **Depends on:** Slice 13

## Added by the orchestrator

- Read the reports `reports/executor-9-report.md`, `reports/executor-10-report.md` and `reports/executor-13-report.md` (sections on what was not walked and on concerns); the slices before you also skipped `guidelines/testing.md`, `guidelines/styleguide-browser-view.md` and `src/browser/AGENTS.md` — read them for the files you change.
- One browser at a time, headless, only when at least 6 GB of memory are free; wait for it with a bounded wait, never lower it. A made game state is allowed (`.claude/skills/loop2-play/SKILL.md`, "Compose a game state"), but the threshold mark's first appearance after 15 seconds is walked on a live manual map run.
- Another agent reads the range of slice 5 at the same time in `.runs/review-slice-5/`; leave that directory alone.
- Work only in this worktree; every file you write takes its full path under it.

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
