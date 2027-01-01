# Handoff: executor of slice 3

The user of this cycle has delegated intermediate choices to the orchestrator; no answer of the orchestrator is the user's approval.

- Worktree (work from its root, never from another checkout): `.runs/wt-slice-3`
- Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`), your variant: "a slice, or the retry of a slice". Read it whole.
- Stage and boundary: slice 3 of the plan alone. Commit your work on the branch your worktree stands on; do not push, do not merge, do not start another slice.
- Base of the slice: `0c5b56a1c`
- Frozen task: `.runs/task-cycles/rekordy-i-wprawa/task.md` (the passages you need are copied below). Plan: `.runs/task-cycles/rekordy-i-wprawa/plan.md` (your section is copied below). No spec.
- Two questions at start: trust boundary — yes (the saved game readers of `src/browser/sim/`); irreversible operation — no.
- Directory for working copies: `.runs/executor-3/`
- Report path: `.runs/task-cycles/rekordy-i-wprawa/reports/executor-3-report.md`. This file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- `cycle.md` and the other files of the record directory are not yours to read, except the ones named here.
- The repository is public: no path and no title of a private note in any committed file or commit message. Do not write such a path into your report either.
- Commit messages in English, in the style of `git log`; `git add` by path, never `git add -A`.

## Limits of the user on this computer

- No run of the full set of tests, no run of the whole directories `tests/sim` or `tests/view`, no full gate. GitHub Actions runs them.
- Before any test or build, check that at least 5 GB of memory is free. Tests run in 2 processes (`--test-concurrency=2`).
- `tests/quality`, `npm ci` and larger batches of tests always run in the background through the shared queue: `python <the shared queue script> -- <command>`. Wait for a result with a loop that checks it, never with a fixed sleep.
- Code broken on purpose to try a test runs only with the test that has to catch it.

## Your worktree

It is a side worktree of the task on the branch `slice/rekordy-3`, made for your slice beside other executors. It has no dependencies yet: first run `npm ci` in it through the shared queue. Commit on that branch; the orchestrator moves your commits to the task branch. Do not touch the task worktree or another side worktree.

## Your section of the plan

### Slice 3 — the kept documents and the tests that read them

- **Goal:** The full documents of the current shape and every older test that reads them hold the numbers that
  Slice 2 added, and pass again. What Slice 2 brought: `Character` in `src/browser/sim/types.ts` gets two whole numbers, `farthest` („Najdalej”) and `farthestReturn` („Najdalej z powrotem”), both 0 at creation. `GameJourney` keeps its `farthest` („Najdalej w tej podróży”) and gets two numbers bound at its start and never changed: `practiceFrom`, the character's `farthestReturn` at the start, which is the threshold of practice, and `farthestBefore`, the character's `farthest` at the start. The strict load checks only what every game state the rules make keeps: each of the four numbers is a whole number from 0 up to the largest safe one; `farthestReturn` is not above `farthest`; `practiceFrom` is not above `farthestBefore`; and the character of the journey, which the team holds, has a `farthest` neither below `farthestBefore` nor below the `farthest` of the journey. It does not compare `practiceFrom` with the character's present `farthestReturn`, which a death may have set to 0, nor the practice of the journey with the distance. In the fixture at least one
  character has both records above 0 and different from each other, and the journey has a `practiceFrom`
  above 0, so that a mix-up of the fields is seen. The table of the fields a carrying keeps or skips, in
  `tests/sim/carried-fields-fixture.mjs`, lists the records of a character as carried and, as skipped for now, the two
  numbers bound at the start of a journey; `game.journey.farthest` and the practice of a journey stay skipped
  here, and Slice 8 makes them carried. `tests/sim/team.test.mjs` expects the two zeros at a created character.
  The expectations change only by the new numbers; any other failing expectation goes into the report. Slice 2 reported further files that read the kept documents or compare characters: `tests/sim/carried-combat-set.test.mjs`, `tests/sim/carried-decisions.test.mjs`, `tests/sim/carried-trees.test.mjs`, `tests/sim/carried-outings.test.mjs`, `tests/view/page-carried-save.test.mjs` and `tests/view/page-restore.test.mjs`; run them and, where one fails only by the new numbers, change its expectation too and name it in the report (`tests/sim/closed-outings.test.mjs` belongs to Slice 8). The
  slice may be made beside Slices 4, 5, 6 and 7: it changes none of their files and needs nothing of them.
- **Change:** `tests/sim/saved-game-fixture.mjs` · `tests/sim/saved-game-documents.mjs` · `tests/sim/carried-fields-fixture.mjs` · `tests/sim/saved-game-journey.test.mjs` · `tests/sim/team.test.mjs`
- **Read:** `.runs/task-cycles/rekordy-i-wprawa/task.md:25-28` To do, item 1 ·
  `guidelines/coding.md` · `guidelines/coding-saved-game.md` · `guidelines/testing.md` ·
  `src/browser/sim/saved-game.ts:857-918` team · `src/browser/sim/saved-game.ts:2300-2345` journeyOf ·
  `src/browser/sim/types.ts:940-970` GameJourney · `src/browser/sim/types.ts:1063-1110` Character ·
  `tests/sim/carried-fields.test.mjs` · `tests/sim/carried-version-groups.test.mjs` ·
  `foundations/decisions.md:4130-4180` D-206 · `foundations/decisions.md:709-781` D-213 ·
  Foundation entries, rows 2 and 6 ·
  `foundations/invariants.md:1438-1446` saved-game-reader · `foundations/invariants.md:1088-1096` save-version
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm run build`, then, as one batch through the shared queue of heavy commands, `node --test --test-concurrency=2`
  with the files Slice 2 left failing, by name: `tests/sim/team.test.mjs tests/sim/saved-game.test.mjs tests/sim/saved-game-journey.test.mjs tests/sim/saved-game-camp.test.mjs tests/sim/saved-game-dish.test.mjs tests/sim/saved-game-extracted-here.test.mjs tests/sim/saved-game-fed.test.mjs tests/sim/saved-game-fight.test.mjs tests/sim/saved-game-functions.test.mjs tests/sim/saved-game-made-here.test.mjs tests/sim/saved-game-meal.test.mjs tests/sim/saved-game-waiting.test.mjs tests/sim/journey-size.test.mjs tests/sim/enchanted-piece.test.mjs tests/sim/furnace-walk.test.mjs tests/sim/carried-fields.test.mjs tests/sim/carried-functions.test.mjs tests/sim/carried-journey.test.mjs tests/sim/carried-save.test.mjs tests/sim/carried-versions.test.mjs tests/sim/carried-version-groups.test.mjs tests/sim/carried-waiting-loop.test.mjs`,
  and a second batch with the files `tests/sim/carried-fields-26.test.mjs` to `tests/sim/carried-fields-52.test.mjs` and
  `tests/sim/carried-sweep-1.test.mjs` to `tests/sim/carried-sweep-4.test.mjs`, each named in the command; `npm run typecheck`; `npx eslint <changed files>` and `npx prettier --check <changed files>`; `python -B .the-way/elements/common/foundation_check.py`, whose only errors may be those Slice 1 left.
  The limits of the user on checks: no full run of the tests and no run of the whole directories `tests/sim` or `tests/view` on this computer (GitHub Actions runs them); only the files named here; `tests/quality`, `npm ci` and a batch of more than about five test files go through the computer's shared queue of heavy commands, `heavy.py -- <command>` at the path the handoff gives, in the background, with two test processes, and only with at least 5 GB of memory free; wait for a result with a loop that checks it, never with a fixed sleep; code broken on purpose is run only with the test that has to catch it.
- **Depends on:** Slice 2

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 2 — new decision — Which records of its journeys does a character keep? — D-1531
- Foundation entries, row 6 — D-206 — both records are carried — D-206 — D-206 (unchanged: the new sentence stands in D-1531)

## Entries the foundation step wrote for the rows of the plan

- row 2: D-1531

## Current ranges of the foundation entries it names

Where these differ from the ranges in the plan, these hold.

- `foundations/decisions.md:709-782` D-213
- `foundations/decisions.md:4130-4181` D-206
- `foundations/decisions.md:18012-18030` D-1531
- `foundations/invariants.md:1088-1097` save-version
- `foundations/invariants.md:1438-1447` saved-game-reader

## Passages of the task it names

#### task.md:25-28

1. **Dwa rekordy każdej postaci.**
   - „Najdalej” to największa odległość od obozu kafelka, na którym postać kiedykolwiek stała w podróży. Rośnie od razu w trakcie podróży i zostaje po każdym jej końcu: po powrocie, śmierci, „Zakończ”, „Restart” i wyzerowaniu gry, po którym postać zostaje.
   - „Najdalej z powrotem” to największe „Najdalej w tej podróży” z podróży, z których postać wróciła do obozu. Rośnie w minucie powrotu.
   - Nowa postać ma obie liczby równe 0.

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
