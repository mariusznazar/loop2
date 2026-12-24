# Handoff: review of slice 5, `podpowiedzi-bledow-programu`

The person who requested this cycle delegated intermediate choices to the orchestrator; nothing here is that person's approval.

- Worktree (your root): `the task's worktree`, branch `task/podpowiedzi-bledow-programu`.
- Method: read `.the-way/task-cycle/review/SKILL.md` whole and follow it. Read-only. This is the review of a slice with a Risk: slice 5, range `508473b3..f346280b`. Another agent commits later slices on the branch while you read: judge the range by `git show`/`git diff` of those two commits; for a run of tests use a worktree of `f346280b` in your directory.
- Trust boundary: yes. The reader of saves of former versions (`src/browser/sim/carried-save.ts`), whose tests alone change.
- Irreversible operation: no.
- Frozen task: `.runs/task-cycles/podpowiedzi-bledow-programu/task.md`; plan: `plan.md` beside it (the passages the section below names).
- Executor's report: `.runs/task-cycles/podpowiedzi-bledow-programu/reports/executor-5-report.md`.
- Your working-copy directory: `.runs/review-slice-5/`.
- Report: `.runs/task-cycles/podpowiedzi-bledow-programu/reports/review-slice-5-report.md`.

## The slice's section of the plan (word for word) and what its Read names

### Slice 5 — The document of version 29 is kept and carried, and the tests follow version 30

- **Goal:** The version that stopped being the current one has its full document in the tests, as `guidelines/coding-saved-game.md` asks of each version from 24 up. The document is the full document of `tests/sim/saved-game-fixture.mjs` at `6f6a61a5`, copied whole and unchanged from git, into a file of its own, `tests/sim/carried-document-29.mjs`, with a heading that says where it comes from; the file of the older documents, `tests/sim/carried-documents.mjs`, is over 200 000 characters and is not changed. The tests of the carried versions say what stays of it — its characters, its programs, nothing named as lost beyond what the data ask — and that the carried game holds no fault of a rule and no sentence about one; the test of the carried fields goes over it as over versions 26 to 28. Slice 4 brought the field `ruleFaults` (`rules` and `outing`) and the version 30; it left `tests/sim/saved-game-pieces.test.mjs` and `tests/sim/saved-game-spells.test.mjs` failing on the number 29 they hold as the current version, and this slice makes both pass.
- **Change:** `tests/sim/carried-document-29.mjs` · `tests/sim/carried-versions.test.mjs` · `tests/sim/carried-fields.test.mjs` · `tests/sim/saved-game-pieces.test.mjs` · `tests/sim/saved-game-spells.test.mjs`
- **Read:** `.runs/task-cycles/podpowiedzi-bledow-programu/task.md:59-59` To do 5 · `.runs/task-cycles/podpowiedzi-bledow-programu/task.md:101-111` Q5 · `guidelines/coding.md` · `guidelines/coding-saved-game.md` · `guidelines/testing.md:1-155` When to read to Behaviour, not implementation · `guidelines/testing.md:284-520` AI in tests to Where in code · `guidelines/testing.md:156-183` Trust boundaries, `guidelines/testing.md:195-204` trust boundary of the save · `foundations/decisions.md:4060-4128` D-206 · `foundations/decisions.md:3225-3242` D-96 · `foundations/decisions.md:4607-4630` D-548 · `foundations/invariants.md:1417-1425` saved-game-reader · `src/browser/sim/carried-save.ts` · `tests/sim/saved-game-fixture.mjs:1-120` the heads of the document · `tests/sim/carried-documents.mjs:1-16` heading
- **Model:** cheaper
- **Risk:** trust boundary — the reader of saves of former versions, `src/browser/sim/carried-save.ts`, whose tests alone change
- **Checks:** `npm run build`; `node --test --test-concurrency=3 tests/sim/carried-versions.test.mjs tests/sim/carried-fields.test.mjs tests/sim/carried-combat-set.test.mjs tests/sim/saved-game-pieces.test.mjs tests/sim/saved-game-spells.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 4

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
- Heavy commands (tests/quality, typecheck, build, npm ci, larger batches of tests) run through the machine-wide queue, in the background: `python the heavy-command queue script of the main checkout -- <command>`; it waits for its turn and 5 GB free and returns the command's exit code. A single test file and the browser do not go through it.
- A browser: one at a time, only when at least 6 GB of memory are free, headless.
- Tasks 11 and 8 of project 3 run in parallel in other sessions (new actions, new creature effects, the save version). Do not prepare for their code; take the save version from `main` as it is now.
- New decisions of this task get numbers D-810 to D-829.
- Never `git stash`.

A question of yours comes back to the orchestrator as your return status; do not ask the human.
Do not read `cycle.md` or the other files of `.runs/task-cycles/podpowiedzi-bledow-programu/` that this handoff does not name.
The report file you write is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it): write it at the path given.
