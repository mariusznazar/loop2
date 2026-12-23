# Handoff — executor of slice 37

You are the executor of one slice of a planned change. The person who requested this cycle has delegated intermediate choices to the orchestrator; send questions to the orchestrator, never to the human.

- Worktree (work from its root): `the worktree of the task`, branch `task/zapisy-miedzy-wersjami`.
- Method: read whole `.the-way/task-cycle/change/SKILL.md`; your variant is "a slice, or the retry of a slice".
- Frozen task: `.runs/task-cycles/zapisy-miedzy-wersjami/task.md` (the passages your slice needs are copied below; you do not open the plan).
- Report path: `.runs/task-cycles/zapisy-miedzy-wersjami/reports/executor-37-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: `.runs/executor-37/`
- Commit by path on the branch, messages in English in the manner of `git log`. Do not push.
- Node tests run one run at a time: never start two test commands at once, and run your focused checks only, never the whole gate (`npm test` with no file) and no full `progression` measurement.
- Before you commit, run `npx prettier --check` and `npx eslint` on the files you changed; the whole gate fails on either.
- Trust boundary: yes for the load of a saved game state, the reader and `src/server/**`. No operation that cannot be undone.
- The other files of the record directory are not yours to read.

## Your slice, copied from the plan

### Slice 37 — the old words „od zera”

- **Goal:** The sentences the player reads and the comments say „od nowa”, as the control „Zacznij od nowa” does (D-507): `RESET_NOT_ALLOWED` and `RESET_FAILED` of `previous-save-lines.ts`, and the comments of `app.ts` and `game-view.ts` that say „Zacznij od zera”. The same holds for the comment at `page-swap-acts.ts` about line 218, the comment of `control-samples.tsx` about line 58 and the name of the case of `accounts-screen.test.mjs` about line 349. A test that holds one of the old sentences is brought to the new one.
- **Change:** `src/browser/view/previous-save-lines.ts` · `src/browser/view/app.ts` · `src/browser/view/game-view.ts` · `tests/view/previous-save.test.mjs` · `src/browser/view/page-swap-acts.ts` · `src/browser/kitchen-sink/control-samples.tsx` · `tests/view/accounts-screen.test.mjs`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/previous-save.test.mjs` · `npm run typecheck`
- **Depends on:** Slice 30

## Current ranges of the foundation entries

These hold where they differ from the ranges in the copied section. Read each whole.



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
