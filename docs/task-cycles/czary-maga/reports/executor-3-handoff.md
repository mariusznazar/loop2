# Handoff — the executor of slice 3 of the task `czary-maga`

## The delegation
The person who requested this cycle has delegated intermediate choices to the orchestrator. Answers the orchestrator gives are never the human's approval. Ask the human nothing; questions go to the orchestrator in your report (`questions`, `blocked`, `returned`).

## What you make and where
- You make **slice 3** of the plan, a slice of a planned change: variant of `make-change` "a slice, or the retry of a slice". Method: `.the-way/task-cycle/change/SKILL.md` (read it whole) and, for a slice, `.the-way/task-cycle/change/slice.md` (whole). Read `.the-way/task-cycle/change/ui_check.md` before you finish a change that alters what a screen shows, and `.the-way/task-cycle/change/walkthrough.md` before you finish a change that alters behaviour a user sees in the running product (SKILL.md section 3 says when).
- The worktree: `the task's worktree` (branch `task/czary-maga`); work from its root. **The base of this slice: `a506dce8f00566788149ed80345f1d383cbfcec7`** (the head of the branch now; your commits stand on it). Pinned the-way: the worktree's `.the-way` (`45802dc2`).
- Commit by path (`git add <path> ...`, never `git add -A`, `.` or `commit -a`), English messages in the form of the repository's own (`feat: :sparkles: ...`, `test: :white_check_mark: ...`, `docs: :memo: ...`). Commit before you return; return no uncommitted work. Do the work yourself; dispatch no subagent.
- Your report: `.runs/task-cycles/czary-maga/reports/executor-3-report.md` (its name begins with the role so that the harness does not refuse the write; the file is the input of the cycle's scripts, `task-cycle/remarks_check.py` reads it; if the harness refuses all the same, return the report whole as your answer). Return to the orchestrator the status, the commits, a one-line check result naming what failed or did not run, and the report's path.
- Your directory for working copies: `.runs/executor-3/` of the worktree.
- `cycle.md` and the other files of the record directory (other agents' handoffs, reports, findings) are not yours to read unless this handoff names them.
- **Never run the product's full gate**: not `npm test`, not `npm test -- ...` on many files, not `python -B scripts/test.py` with no file. Your checks are the focused ones of your slice's *Checks* (they run one test file: `npm run build`, then `node scripts/test-node-file.mjs <file>`, or `python -B scripts/test.py <file>`). The worktree has no `node_modules` of its own: link or install as the product's rules give (`AGENTS.md`, `guidelines/coding.md`), in your own directory or in the worktree where a check needs it and git ignores it.
- A command that may run longer than four minutes runs in the background; one not ended 30 minutes after it started is stopped and reported as unfinished.

## The answers of step 4 of the cycle
- Trust boundary: **yes** (`src/browser/sim/saved-game.ts`, `src/browser/sim/previous-programs.ts`, `assets/icons/**`). Slices that touch those files are reviewed by an agent of their own; check crafted input at the boundary where your slice touches it.
- Irreversible operation: no.
- A reviewed spec exists: `.runs/task-cycles/czary-maga/spec.md`; the foundation entries of the plan are written (commits `58718f34`, `50511556`, `b00bdf42`, before slice 1); the decisions you read are the ones now in the log.
- The tests of earlier slices the plan says it leaves failing stand in the *Goal* of the slice that makes them pass; you decide by a measure on your slice's base (`slice.md`) whether a failing test is your slice's fault.

## Working copies (word for word from the process)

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

## Your section of the plan (word for word from `.runs/task-cycles/czary-maga/plan.md`)

### Slice 3 — the tests name the six icons

- **Goal:** `tests/invariants/test_icon_credits.py` names the six new icons in its tables of authors and titles, and its comment that lists the facts its titles rest on names the six new facts; `tests/view/icons.test.mjs` names them in its table of titles and in its list of the actions' icons, in the order the data of slice 1 give the actions. Both tests, failing since slice 1, pass.
- **Change:** `tests/invariants/test_icon_credits.py` · `tests/view/icons.test.mjs`
- **Read:** `tests/view/icons.test.mjs:120-290` · `tests/view/icons.test.mjs:352-361` · `tests/view/icons.test.mjs:492-523` · `.runs/task-cycles/czary-maga/task.md:37-37` To do · `foundations/decisions.md:4980-5034` D-27 · `foundations/invariants.md:331-342` icon-credits · the plan's Foundation entries icon-credits and the six environment facts · `src/browser/view/credit-lines.ts` · `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `python -B scripts/test.py tests/invariants/test_icon_credits.py` (failing on this slice's base, passing after) · `npm run build`, then `node scripts/test-node-file.mjs tests/view/icons.test.mjs` (failing on this slice's base, passing after) · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 2

Rows of the task's *Settlements to record* that the section above names:


## The passages of the task, the spec and the plan your *Read* names (word for word; the file and its lines are the address)

### `.runs/task-cycles/czary-maga/task.md:37-37` To do

```text
10. Panel reguły (pytanie Q2, punkty 10 i 11): każdy nowy czar ma komórkę w siatce wyboru z ceną w nawiasie po nazwie (D-363) i ikoną z game-icons.net z wpisem w sekcji podziękowań (D-27, D-291) — „Otul” `heat-haze`, „Iskra” `spark-spirit`, „Podmuch” `wind-slap`, „Zawierucha” `whirlwind`, „Wyczuj — {rzecz}” `radar-sweep`, „Odnów — {rzecz}” `glowing-hands` (autor Lorc). Siatka dostaje nową grupę „Czary” z „Otul”, „Wyczuj” i „Odnów”; „Iskra”, „Podmuch” i „Zawierucha” stoją w grupie „Żywność i walka”, a Płomyk zostaje w „Ogień” (D-290). „Czary” są szóstą grupą, po „Wytwarzanie”; w „Żywność i walka” czary walki stoją po „Odskocz” i przed „Ucisk”, w kolejności „Iskra”, „Podmuch”, „Zawierucha”, więc „Załóż” dalej kończy grupę (D-290, uzasadnienie: „„Ucisk” stands after „Odskocz”, with the actions of combat, and „Załóż” ends the group „Żywność i walka””); w grupie czynności stoją w kolejności `ACTIONS` (`src/browser/sim/data/actions.ts`, komentarz przed `ACTION_GROUPS`).
```

## The foundation entries your *Read* names — each whole, from its heading to the next heading, at the ranges as they stand now

Decisions (`foundations/decisions.md`):

- D-27 — `foundations/decisions.md:4980-5034`

Invariants (`foundations/invariants.md`):

- `icon-credits` — `foundations/invariants.md:331-342`

Other ranges:

- `tests/view/icons.test.mjs:120-290`
- `tests/view/icons.test.mjs:352-361`
- `tests/view/icons.test.mjs:492-523`

Also named by your *Read* (entries the foundation step wrote, or notes):

- the plan's Foundation entries icon-credits and the six environment facts

## The guideline files — each whole

- `guidelines/coding.md`
- `guidelines/testing.md`
- `guidelines/styleguide-browser-view.md`

## Files and ranges of code or tests your *Read* names

- `src/browser/view/credit-lines.ts`
- `tests/view/icons.test.mjs:120-290`
- `tests/view/icons.test.mjs:352-361`
- `tests/view/icons.test.mjs:492-523`

## Every file you change — read it whole before you change it

- `tests/invariants/test_icon_credits.py`
- `tests/view/icons.test.mjs`

## From the orchestrator

- The worktree's root holds `node_modules`, a directory junction to the main checkout's `node_modules` (git ignores it); never remove it recursively (`rmdir node_modules` removes the junction alone).
- Slices 1 and 2 are made (data of the six spells, icons and credits); read the current files, not the plan's older picture of them. Where your slice's section names something an earlier slice already made, adapt to the code and report it in one line (`slice.md`).


## What you return

The report as `.the-way/task-cycle/change/SKILL.md` section 6 gives: status, files changed with line counts, each check as its command and exit code (the failing run of each test written first included, and for each test that fails the result on the slice's base), the own-work check (the requirement of your slice you judge weakest read against the passages above, the check you made, what it showed), the walk of `walkthrough.md` or the sentence that your slice alters no behaviour a user sees, each reach beyond this handoff, each working copy and its removal, **Unread material:** (each file, entry or passage this handoff names that you did not read whole or read in part, with what you read, or `none`), **Searches not found or unclear:** (each, or `none`), every choice with the way rejected and its cost if wrong, problems as observed.
