# Handoff — the executor of slice 4 of the task `czary-maga`

## The delegation
The person who requested this cycle has delegated intermediate choices to the orchestrator. Answers the orchestrator gives are never the human's approval. Ask the human nothing; questions go to the orchestrator in your report (`questions`, `blocked`, `returned`).

## What you make and where
- You make **slice 4** of the plan, a slice of a planned change: variant of `make-change` "a slice, or the retry of a slice". Method: `.the-way/task-cycle/change/SKILL.md` (read it whole) and, for a slice, `.the-way/task-cycle/change/slice.md` (whole). Read `.the-way/task-cycle/change/ui_check.md` before you finish a change that alters what a screen shows, and `.the-way/task-cycle/change/walkthrough.md` before you finish a change that alters behaviour a user sees in the running product (SKILL.md section 3 says when).
- The worktree: `the task's worktree` (branch `task/czary-maga`); work from its root. **The base of this slice: `0475148a26e7df3b19068356ce103704b4b6277f`** (the head of the branch now; your commits stand on it). Pinned the-way: the worktree's `.the-way` (`45802dc2`).
- Commit by path (`git add <path> ...`, never `git add -A`, `.` or `commit -a`), English messages in the form of the repository's own (`feat: :sparkles: ...`, `test: :white_check_mark: ...`, `docs: :memo: ...`). Commit before you return; return no uncommitted work. Do the work yourself; dispatch no subagent.
- Your report: `.runs/task-cycles/czary-maga/reports/executor-4-report.md` (its name begins with the role so that the harness does not refuse the write; the file is the input of the cycle's scripts, `task-cycle/remarks_check.py` reads it; if the harness refuses all the same, return the report whole as your answer). Return to the orchestrator the status, the commits, a one-line check result naming what failed or did not run, and the report's path.
- Your directory for working copies: `.runs/executor-4/` of the worktree.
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

### Slice 4 — what reveals each spell

- **Goal:** A new test `tests/sim/spells-discovery.test.mjs` holds, from the changed D-121 and D-143 (row 15), that the first chill brings „Otul”, the first finished exploration „Wyczuj”, the first club crafted „Odnów”, the first wolf attack „Iskra” and „Podmuch”, each with its tree (D-195), and that „Zawierucha” enters with the tree of „Podmuch”, in the game minute of each event; the tests that pin what a revealing event brings — `tests/sim/discovery.test.mjs`, `tests/sim/encounters.test.mjs` and `tests/sim/craft-and-tend.test.mjs` — add the spells there, so they pass again after slice 1. No code changes: every revealing event the spells use is a kind the simulation handles (D-128); where a test shows otherwise, the slice stops and reports it.
- **Change:** `tests/sim/spells-discovery.test.mjs` · `tests/sim/discovery.test.mjs` · `tests/sim/encounters.test.mjs` · `tests/sim/craft-and-tend.test.mjs`
- **Read:** `.runs/task-cycles/czary-maga/task.md:36-36` To do · `.runs/task-cycles/czary-maga/task.md:246-246` Settlements to record · `foundations/decisions.md:7849-7912` D-121 · `foundations/decisions.md:7086-7107` D-143 · `foundations/decisions.md:7502-7522` D-195 · `foundations/decisions.md:8074-8115` D-128 · `foundations/invariants.md:1388-1407` first-exploration-discovery · new-account-first-pass · `foundations/part_map.md:34-65` simulation · the plan's Foundation entries D-121 and D-143 · `tests/sim/understanding-fixture.mjs` · `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm run build`, then `node scripts/test-node-file.mjs tests/sim/spells-discovery.test.mjs` · `node scripts/test-node-file.mjs tests/sim/discovery.test.mjs` (failing on this slice's base, passing after) · `node scripts/test-node-file.mjs tests/sim/encounters.test.mjs` (failing on this slice's base, passing after) · `node scripts/test-node-file.mjs tests/sim/craft-and-tend.test.mjs` · `node scripts/test-node-file.mjs tests/sim/new-account-first-pass.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 1

Rows of the task's *Settlements to record* that the section above names:
- row 15 — „Otul” odsłania pierwsze wychłodzenie, „Wyczuj — {rzecz}” pierwsza ukończona eksploracja, „Iskra” i „Podmuch” pierwsza napaść wilka, „Odnów — {rzecz}” pierwszy wytworzony tłuk, a „Zawierucha” wchodzi razem ze swoim drzewem. — D-121 and D-143


## The passages of the task, the spec and the plan your *Read* names (word for word; the file and its lines are the address)

### `.runs/task-cycles/czary-maga/task.md:36-36` To do

```text
9. Odkrycie (pytanie Q2, punkt 9; D-121, D-128): „Otul” odsłania pierwsze wychłodzenie, „Wyczuj — {rzecz}” pierwsza ukończona eksploracja, „Iskra” i „Podmuch” pierwsza napaść wilka, „Odnów — {rzecz}” pierwszy wytworzony tłuk, a „Zawierucha” wchodzi do Zrozumienia razem ze swoim drzewem (D-195).
```

### `.runs/task-cycles/czary-maga/task.md:246-246` Settlements to record

```text
| 15 | „Otul” odsłania pierwsze wychłodzenie, „Wyczuj — {rzecz}” pierwsza ukończona eksploracja, „Iskra” i „Podmuch” pierwsza napaść wilka, „Odnów — {rzecz}” pierwszy wytworzony tłuk, a „Zawierucha” wchodzi razem ze swoim drzewem. | sentences of D-121 and D-143 (Iskra i Podmuch przy pierwszej napaści wilka) | Pytanie Q2, punkt 9 (Not chosen: czar naprawy z pierwszą napaścią wilka) — wybór Mariusza | czy czar naprawy odsłania pierwsza napaść wilka, jak w starej grze | accepted — wybór Mariusza |
```

## The foundation entries your *Read* names — each whole, from its heading to the next heading, at the ranges as they stand now

Decisions (`foundations/decisions.md`):

- D-121 — `foundations/decisions.md:7924-7995`
- D-143 — `foundations/decisions.md:7121-7146`
- D-195 — `foundations/decisions.md:7571-7591`
- D-128 — `foundations/decisions.md:8157-8198`

Invariants (`foundations/invariants.md`):

- `first-exploration-discovery` — `foundations/invariants.md:1388-1397`
- `new-account-first-pass` — `foundations/invariants.md:1398-1407`

Other ranges:

- `foundations/part_map.md:34-65` simulation

Also named by your *Read* (entries the foundation step wrote, or notes):

- the plan's Foundation entries D-121 and D-143

## The guideline files — each whole

- `guidelines/coding.md`
- `guidelines/coding-simulation-module.md`
- `guidelines/testing.md`

## Files and ranges of code or tests your *Read* names

- `tests/sim/understanding-fixture.mjs`

## Every file you change — read it whole before you change it

- `tests/sim/spells-discovery.test.mjs`
- `tests/sim/discovery.test.mjs`
- `tests/sim/encounters.test.mjs`
- `tests/sim/craft-and-tend.test.mjs`

## From the orchestrator

- The worktree's root holds `node_modules`, a directory junction to the main checkout's `node_modules` (git ignores it); never remove it recursively (`rmdir node_modules` removes the junction alone).
- Slices 1 and 2 are made (data of the six spells, icons and credits); read the current files, not the plan's older picture of them. Where your slice's section names something an earlier slice already made, adapt to the code and report it in one line (`slice.md`).


## What you return

The report as `.the-way/task-cycle/change/SKILL.md` section 6 gives: status, files changed with line counts, each check as its command and exit code (the failing run of each test written first included, and for each test that fails the result on the slice's base), the own-work check (the requirement of your slice you judge weakest read against the passages above, the check you made, what it showed), the walk of `walkthrough.md` or the sentence that your slice alters no behaviour a user sees, each reach beyond this handoff, each working copy and its removal, **Unread material:** (each file, entry or passage this handoff names that you did not read whole or read in part, with what you read, or `none`), **Searches not found or unclear:** (each, or `none`), every choice with the way rejected and its cost if wrong, problems as observed.
