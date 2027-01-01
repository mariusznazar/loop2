# Handoff: executor of slice 13

The user of this cycle has delegated intermediate choices to the orchestrator; no answer of the orchestrator is the user's approval.

- Worktree (work from its root, never from another checkout): `.runs/wt-merge`
- Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`), your variant: "a slice, or the retry of a slice". Read it whole.
- Stage and boundary: slice 13 of the plan alone. Commit your work on the branch your worktree stands on; do not push, do not merge, do not start another slice.
- Base of the slice: `29422a254`
- Frozen task: `.runs/task-cycles/rekordy-i-wprawa/task.md` (the passages you need are copied below). Plan: `.runs/task-cycles/rekordy-i-wprawa/plan.md` (your section is copied below). No spec.
- Two questions at start: trust boundary — yes (the saved game readers of `src/browser/sim/`); irreversible operation — no.
- Directory for working copies: `.runs/executor-13/`
- Report path: `.runs/task-cycles/rekordy-i-wprawa/reports/executor-13-report.md`. This file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- `cycle.md` and the other files of the record directory are not yours to read, except the ones named here.
- The repository is public: no path and no title of a private note in any committed file or commit message. Do not write such a path into your report either.
- Commit messages in English, in the style of `git log`; `git add` by path, never `git add -A`.

## Limits of the user on this computer

- No run of the full set of tests, no run of the whole directories `tests/sim` or `tests/view`, no full gate. GitHub Actions runs them.
- Before any test or build, check that at least 5 GB of memory is free. Tests run in 2 processes (`--test-concurrency=2`).
- `tests/quality`, `npm ci` and larger batches of tests always run in the background through the shared queue: `python <the shared queue script> -- <command>`. Wait for a result with a loop that checks it, never with a fixed sleep.
- Code broken on purpose to try a test runs only with the test that has to catch it.

## Your worktree

It is a side worktree of the task on the branch `merge/rekordy-main`; the dependencies are installed. Commit on that branch and do not push. Slice 12 is committed there (`29422a254`): the version of the save is 57. Its report, `reports/executor-12-report.md`, names the test files left to you.

## Your section of the plan

### Slice 13 — the older tests that name the version of the save

- **Goal:** Every older test that names the current version of the save says 57, which Slice 12 set, and names 56 and the earlier ones as the versions
  refused. Only the number and the sentences about it change; where the merge left a number of another task, it is brought to 57 too. A search of `tests/` and `src/` finds no other line that calls 53, 54, 55 or 56 the current version; a line in a file
  outside *Change* is changed as well and named in the report. The slice may be made beside no other slice.
- **Change:** `tests/sim/saved-game.test.mjs` · `tests/sim/saved-game-dish.test.mjs` · `tests/sim/saved-game-fight.test.mjs` · `tests/sim/saved-game-pieces.test.mjs` · `tests/sim/saved-game-spells.test.mjs` · `tests/sim/carried-save.test.mjs`
- **Read:** `.runs/task-cycles/rekordy-i-wprawa/task.md:61-61` To do, item 11 ·
  `guidelines/coding.md` · `guidelines/coding-saved-game.md` · `guidelines/testing.md` ·
  `tests/sim/saved-game.test.mjs:325-365` the versions refused · `tests/sim/saved-game.test.mjs:870-900` another version in place of the current one ·
  `foundations/invariants.md:1088-1096` save-version
- **Model:** cheaper
- **Risk:** none
- **Checks:** `git ls-files -z -- tests src | xargs -0 rg -n "SAVED_GAME_VERSION, 5|version = 5[3-6]|5[3-6]\s+is\s+the\s+current|current\s+version\s+5[3-6]"` prints nothing that calls another number current; `npm run build`, then through the shared queue
  `node --test --test-concurrency=2 tests/sim/saved-game.test.mjs tests/sim/saved-game-dish.test.mjs tests/sim/saved-game-fight.test.mjs tests/sim/saved-game-pieces.test.mjs tests/sim/saved-game-spells.test.mjs tests/sim/carried-save.test.mjs`; `npm run typecheck`; `npx eslint <changed files>` and `npx prettier --check <changed files>`; `python -B .the-way/elements/common/foundation_check.py`, with no error. The limits of the user on checks: no full run of the tests and no run of the whole directories `tests/sim` or `tests/view` on this computer (GitHub Actions runs them); only the files named here; `tests/quality`, `npm ci` and a batch of more than about five test files go through the computer's shared queue of heavy commands, `heavy.py -- <command>` at the path the handoff gives, in the background, with two test processes, and only with at least 5 GB of memory free; wait for a result with a loop that checks it, never with a fixed sleep; code broken on purpose is run only with the test that has to catch it.
- **Depends on:** Slice 12

## Entries the foundation step wrote for the rows of the plan

none

## Current ranges of the foundation entries it names

Where these differ from the ranges in the plan, these hold.

- `foundations/invariants.md:1088-1097` save-version

## Passages of the task it names

#### task.md:61-61

11. **Numer wersji zapisu** rośnie do następnego. Postacie ze starszego zapisu zaczynają od 0 i 0, a podróż, która w nim trwa, kończy się jak powrót: liczy oba rekordy i wypłaca całą zebraną w niej wprawę, także tę z kafelka obozu, bo starszy zapis nie mówi, gdzie ją zebrano. Podróż już zakończona, ale niezamknięta, nie daje ani rekordu, ani wprawy.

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
