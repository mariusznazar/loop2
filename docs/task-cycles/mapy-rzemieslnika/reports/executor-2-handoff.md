# Handoff: executor-2

The person who asked for this cycle delegated intermediate choices to the orchestrator.

- Worktree (work from its root): `the task's worktree`, branch `task/mapy-rzemieslnika`. Commit your work there, by path, never push.
- Your method is `.the-way/task-cycle/change/SKILL.md`; your variant in its table: "a slice, or the retry of a slice". Read it whole.
- Frozen task: `.runs/task-cycles/mapy-rzemieslnika/task.md`; plan: `.runs/task-cycles/mapy-rzemieslnika/plan.md`. Spec: none. Read of them what this handoff names.
- Start answers: no trust boundary touched, no operation that cannot be undone.
- Report path: `.runs/task-cycles/mapy-rzemieslnika/reports/executor-2-report.md`. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); where the harness refuses the write, return the whole report as your answer.
- Your directory for working copies: `.runs/executor-2/`.
- Do not read `cycle.md` or other files of the record directory beyond those named here. The reconciliation report named in a *Read* is `.runs/task-cycles/mapy-rzemieslnika/reports/reconcile-report.md`.
- The ranges of decisions below are those of the worktree now; where a range of code or tests has moved, find it by name.

## Settled by the day's advisor (not yet confirmed by the project's author)

Before the merge the quick `progression` measurement is the one that counts, and the task's limits count quick measurements of every map; `--full` is never run in this cycle. New maps get layouts from pictures the game already has, no new drawing. Each reference program counts only for the archetype it names, and the results of the mage's maps stay the same to the digit: a moved one is a fault of the instrument, never a reason to tune a number.

## Limits of this computer

- Before every run of tests or of a build, check that at least 5 GB of memory are free. Tests run in at most 2 processes at a time.
- `tests/quality`, `npm ci` and larger batches of tests run always in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`. A balance measurement of every map goes the same way.
- The full gate (`npm test` with no file) is not run on this computer.
- One browser at a time, headless, only with at least 6 GB of memory free. This holds for the walk of your change too.
- The full measurement of the base `c33cc25a` is `.runs/pomiary/full/progression-c33cc25a.txt`.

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


## Your section of the plan, word for word

### Slice 2 — A data file that only the file of the maps loads stays out of the fingerprint of the code

- **Goal:** `balance/fingerprint.mjs` treats a file that only `dist/browser/sim/data/maps.js` loads, and that
  holds plain data and nothing else, as it treats the file of the maps itself: it is left out of the digest of
  the game's code, since each key already carries the data of the maps its line plays (D-981). Slice 7 puts the
  order maps into such a file, `src/browser/sim/data/map-rows-orders.ts`; without this slice each number tuned
  there would make every saved result useless. A file that another loaded file imports too, that computes
  a value or that itself imports a value, counts as code as today. The keys of today's repository stay
  what they are but for the instrument's own code. The test written first: on a laid copy, a changed number
  in such a file changes exactly the keys of the lines that play that map, and the same file imported by a
  second loaded file counts as code. Nothing a user sees changes.
- **Change:** `balance/fingerprint.mjs` · `tests/balance/fingerprint.test.mjs`
- **Read:** `foundations/decisions.md:15175-15186 D-981` · `foundations/decisions.md:15158-15173 D-980` · `foundations/invariants.md:1517-1525` balance-instrument-repeatability · `foundations/invariants.md:1507-1515` balance-instrument-file-writes ·
  `foundations/part_map.md:131-141` balance-tools, part map · `guidelines/coding.md` · `guidelines/coding-balance-instrument.md` · `guidelines/testing.md:1-155` When to read, Levels and Rules to Trust boundaries · `guidelines/testing.md:284-624` the rules after Trust boundaries, Recipes, Examples and Where in code · `src/browser/sim/data/maps.ts:1-206` the composing functions ·
  `.claude/skills/loop2-balance/SKILL.md:408-474` The quick and the full measurement, Saved results, Fingerprints
- **Model:** strongest — a wrong key gives a stale result that no later check shows
- **Risk:** none
- **Checks:** first the failing test in `npm test -- tests/balance/fingerprint.test.mjs`; then the whole file and
  `npm test -- tests/balance/saved-progression.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** none

## Passages your section names, word for word



Your report gives each check with its command and exit code, **Unread material** and **Searches not found or unclear** (`none` where nothing), your own-work check as the method gives, **Other places that state what changed**, and a line on working copies. Return the short answer the method gives: status, commits, one line of checks naming what failed or did not run, and the report path.
