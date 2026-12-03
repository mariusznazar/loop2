# Handoff — executor of slice 15, task mapy-maga

## Delegation

The person who requested this cycle has delegated intermediate choices to the orchestrator. Send questions to the orchestrator in your report; never ask the human, never label anything as the human's approval.

## Worktree, method and boundary

- Worktree (work from its root): `the task's worktree`, branch `task/mapy-maga`; the base of your slice: `268dd64659f7f82608288c1db4b72507ba12a268`.
- Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`), your variant: "a slice, or the retry of a slice". Read it whole; read a file it names only when the step or variant that names it comes.
- Your stage: make slice 15 of the plan and nothing of any other slice; commit your work by path on the task branch; return before review.
- The frozen task: `.runs/task-cycles/mapy-maga/task.md`; the reviewed spec: `.runs/task-cycles/mapy-maga/spec.md`; the plan: `.runs/task-cycles/mapy-maga/plan.md`. Read of them the passages copied below.

## Answers of the two questions at start

- Trust boundary: yes — `src/browser/sim/saved-game.ts` (slice 9).
- Irreversible operation: no.

## Your slice, word for word from the plan

### Slice 15 — The tests that write out the game's maps take Pustkowie and Martwa strefa

Added by the orchestrator after slice 8 and made before slice 9.

- **Goal:** the tests that list the game's maps or their data and fail since Slice 2 take `wasteland` and `deadZone` as the data hold them: `tests/view/map-lines.test.mjs` („the list of maps hides maps until their prerequisites are solved; the editor keeps its full map list”), `tests/view/map-catalog.test.mjs` (four cases), `tests/view/catalog-lines.test.mjs` (four cases), the tripwire `test_tripwire_every_map_and_resource_is_written_out` of `tests/invariants/test_map_run_tiles.py` and the tripwire `test_tripwire_every_data_entry_is_written_out` of `tests/invariants/test_content_identifiers.py`. Each expected list gains the new maps and what the data give of them, written out as the file writes out the other maps; no assertion is weakened, no case removed, no control changed. Where an expectation changes for a reason other than the two new maps, the slice reports it and leaves it. Each failing case is named in the report with its result on the base of the slice.
- **Change:** `tests/view/map-lines.test.mjs` · `tests/view/map-catalog.test.mjs` · `tests/view/catalog-lines.test.mjs` · `tests/invariants/test_map_run_tiles.py` · `tests/invariants/test_content_identifiers.py`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `src/browser/sim/data/maps.ts` · `foundations/invariants.md:236-247` content-identifiers
- **Model:** same — two of the failing tests are tripwires of invariants, whose edit has to keep what they guard.
- **Risk:** none
- **Checks:** `npm test -- tests/view/map-lines.test.mjs` · `npm test -- tests/view/map-catalog.test.mjs` · `npm test -- tests/view/catalog-lines.test.mjs` · `npm test -- tests/invariants/test_map_run_tiles.py` · `npm test -- tests/invariants/test_content_identifiers.py`
- **Depends on:** Slice 2

## Passages your *Read* names, word for word

none

## Foundation entries to read, each whole, with their current ranges

- content-identifiers: `foundations/invariants.md:236-247`

## Guidelines, code and tests to read

- `guidelines/coding.md`
- `guidelines/testing.md`
- `src/browser/sim/data/maps.ts`

## Your files

- Do not read `.runs/task-cycles/mapy-maga/cycle.md` or other files of the record directory, other than those this handoff names.
- Your directory for working copies: `.runs/executor-15/`.
- Report: `.runs/task-cycles/mapy-maga/reports/executor-15-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); write it as your method gives it, with each check's command and exit code, your own-work check, the sections **Unread material** and **Searches not found or unclear** (`none` where nothing) and your line on working copies. Return your status, your commits, a one-line check result and the report's path.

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

## A rule of this session

Never run `npm test` without a file, or any other full run of the product's test gate: the human asked that the full gate wait for a signal of the day's advisor, which only the orchestrator handles. A focused test runs with `npm test -- <one file>`, as your slice's *Checks* give.
