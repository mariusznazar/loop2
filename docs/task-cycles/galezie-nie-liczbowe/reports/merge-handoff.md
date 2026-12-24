# Handoff: the merge of origin/main into the task branch

You merge `origin/main` (fetched, d93b9cc1 or newer: the enchanting task is in it) into `task/galezie-nie-liczbowe` (head fc4ebfe9) and do the written work the merge needs. A fresh reviewer reads your merge afterwards. Read `guidelines/coding.md` and `guidelines/testing.md` before changing code and tests; the method of making a change is `.the-way/task-cycle/change/SKILL.md`.
Task (frozen): `.runs/task-cycles/galezie-nie-liczbowe/task.md`. Plan: `.runs/task-cycles/galezie-nie-liczbowe/plan.md`. Record: `.runs/task-cycles/galezie-nie-liczbowe/cycle.md` (table of questions C1–C10). Reports of the cycle beside it in `reports/`.
The split with the parallel tasks, read whole: `.runs/project-refinement/podzial-11-8.md` (read-only).

## What must hold after the merge
1. Both sides' behaviour: lists, data, decisions and tests united, no assertion weakened, nothing of main lost.
2. The shared behaviours of point 6 of the split, written and tested by this task: a throw of an enchanted weapon; „Wielka odnowa” on an enchanted piece; the warm-clothing sentence before the warm-meal sentence; the order of subtraction from a blow (weakening, flame, shield, „Kopnij w łapę”). Take what each should do from main's decisions and this task's; where they do not settle it, report it and choose the smallest.
3. Main's tests require a movement and a held thing for actions outside a fight (`src/browser/sim/data/movements-doings.ts`, D-710 and following). „Rozbierz — ognisko”, „Wielka odnowa”, „Przywołaj”, and as far as the tests ask „Rzuć” and „Kopnij w łapę”, get one. A ready movement, a repeated one included, is allowed (point 8 of https://github.com/mariusznazar/loop2/pull/253#issuecomment-8026743059, read with `gh`). Read `.claude/skills/loop2-scene-art/SKILL.md` first.
4. The sentence of the warm meal (the day adviser's answer, record C10): it shows only where the meal really slows the cooling. Add that condition to D-450 (by `.the-way/elements/decisions/skill/SKILL.md`), fix the code on main's version of the temperature explanation, with a test.
5. `src/browser/sim/data/skills.ts` keeps at least 40 free code lines under the size rule (limit 800). If the merge breaks that, move data of this task or a tree into its own data file; only this task moves parts of that file.
6. The saved game's version: first run `gh pr view 256 --json state`. If PR 256 (the hints of program errors) is merged, it took 31: take 32 and handle the four seams of `podzial-11-8.md`, "Trzeci cykl obok". If it is open, take main's version plus one, and say so in your report: a second merge will follow.
7. Decision numbers of this task are D-770..D-775; main held none of D-770..D-789 at d93b9cc1.
8. Run no `progression` measurement. A known defect on main, not yours and not to be fixed: the balance instrument gathers no hammerstone for the dead zone.

## Checks and commits
Memory at least 5 GB free before every build or test, at most 2 test processes, no `npm test`. Build and typecheck outside the queue, batches of tests and `tests/quality` through it. After the merge run: build, typecheck, foundation check, instruction check, size test, prettier, eslint, and all of `tests/sim`, `tests/view` and `tests/balance` once, in batches; name every red test, and say whether it is red on origin/main too. The movement: a walk in one headless browser with at least 6 GB free.
Commit the merge as a merge commit; further fixes may be commits after it. Commit by path, never `git add -A`. Do not push. Never touch another worktree or the main checkout.
Report path: `.runs/task-cycles/galezie-nie-liczbowe/reports/merge-report.md`: the head, the conflicts and how each was settled, what you wrote beyond resolving lines, the checks, the foundation entries main brought in that bear on the parts this task touches, the searches not found or unclear, the unread material. Your directory for working copies: `.runs/merge/`.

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


## Rules of this cycle that bind every agent

- Delegation: the person who requested this cycle delegated intermediate choices to the orchestrator. Questions go back to the orchestrator in your return, never to the human.
- Worktree: `the worktree of the task`, branch `task/galezie-nie-liczbowe`. Work from its root. Every other worktree and checkout of this repository is read-only for you; other cycles work in them now. Never run `git stash`.
- The files of `.runs/task-cycles/galezie-nie-liczbowe/` other than those this handoff names are not yours to read.
- Memory of the computer is nearly full. Before every test run and every build check the free physical memory and go on only with at least 5 GB free (PowerShell: `(Get-CimInstance Win32_OperatingSystem).FreePhysicalMemory/1MB`); if it is less, wait and check again. Tests run with at most 2 processes at once (`node --test --test-concurrency=2 <files>`). Do NOT run `npm test` or any other run of the whole gate: CI on the request is the gate. Run focused tests of what you change.
- Browser: at most one at a time, only with at least 6 GB free, headless (no window). Close it when done.
- Do not run a `progression` measurement of the balance instrument; the human gives its start signal later.
- New decisions of this task are numbered D-770 to D-789, and no other number. D-790 and above belong to other tasks.
- After this task `src/browser/sim/data/skills.ts` must keep at least 40 free lines of code under the limit of 800.
- The version of the saved game is one higher than the one on `main` today (29); it is checked again just before the merge, since parallel cycles raise it too.
- The pinned the-way is `.the-way` in the worktree. Name of the other parallel cycles: enchanting (`task/zaklinanie`, merges after this one) and hints of program errors (`task/podpowiedzi-bledow-programu`). Their shared behaviour is written by the cycle merged second, not by this one.
- Your report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so writing it is required; write it at the report path given.
- `npm run build` and `npm run typecheck` run directly (outside the queue), only with at least 5 GB free. `tests/quality` checks, `npm ci`, stryker and larger batches of test files go through the queue shared by all cycles: `python .runs/heavy/heavy.py -- <command>`, in the background. A command that has waited long at its start runs an old version of the queue: stop it and start it again; do not interrupt one that already runs. A single test file and the browser never go through the queue.
- Every path you edit lies under this worktree: the main checkout `src` and `.../tests` are not yours.
- Make no junction and no link to `node_modules`. A working copy under `.runs/` has none of its own and `npm run build` fails there; compile it with the parent worktree's `tsc -p tsconfig.browser.json`.
