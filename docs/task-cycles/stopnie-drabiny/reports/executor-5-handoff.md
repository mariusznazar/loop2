# Handoff: the executor of Slice 5 of the task `stopnie-drabiny` (Pustkowie harder than Las, and Pustkowie - legowisko after it)

You are the executor of one slice of a planned change in a task cycle of the-way. The person who
requested the cycle has delegated intermediate choices to the orchestrator; nothing here is that
person's approval of an open question. If a value of the slice does not pass your own arithmetic,
say so in the report instead of fitting the code to it.

## Where and how

- Worktree: `the worktree's root` (branch `task/stopnie-drabiny`).
  Work from its root. Slice base: `a9fa0129`. The pinned the-way is `.the-way`.
- Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`); read it whole; your variant is
  "a slice, or the retry of a slice". Read a file it names only when the step that names it comes.
- Frozen task: `.runs/task-cycles/stopnie-drabiny/task.md`; plan: `.runs/task-cycles/stopnie-drabiny/plan.md`;
  no spec. Answers of the cycle's step 4: trust boundary no; irreversible operation no.
- Commit your work on the branch by path (`git add <file> ...`; never `git add -A`, `.` or `commit -a`);
  commit messages in English like the repository's.
- Your directory for working copies: `.runs/executor-5/`. Report: `.runs/task-cycles/stopnie-drabiny/reports/executor-5-report.md`
  (the report file is the input of the cycle's scripts; `task-cycle/remarks_check.py` reads it). It holds,
  as your method gives, your checks with command and exit code, **Unread material**, **Searches not found
  or unclear**, **Other places that state what changed**, and the own-work check.
- `cycle.md` and the other files of `.runs/task-cycles/stopnie-drabiny/` are not yours to read unless
  this handoff names them.
- Held back: the product's full gate (`npm test` with no file) is the orchestrator's; run only the
  focused checks of your slice. A held-back check does not hold back a walk of the running product
  where your slice asks for one.
- A full `progression` run takes 20-25 minutes (estimate) on this computer; no gate runs beside it, so
  it may use the default threads. Run it in the background and name its start, end and time in the
  report; a run you stop at 30 minutes is a check that did not run.

## Working copies (word for word)

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own
directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never
in the system's temporary directory, in the scratch directory of a session or in the main checkout
of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way`
populated, and the dependencies those checks need installed as the product's own rules give,
before they run; otherwise they fail for that reason.


## Current ranges of the foundation (the foundation step moved the log; these hold, not the plan's)

- D-206: `foundations/decisions.md:3929-3981`
- D-386: `foundations/decisions.md:4288-4306`
- D-438: `foundations/decisions.md:6279-6297`
- D-448: `foundations/decisions.md:6298-6318`
- D-449: `foundations/decisions.md:6319-6333`
- D-468: `foundations/decisions.md:13390-13413`
- D-485 (new, written by the foundation step: a line of rungs has from one to three rungs): find it by its heading.


## Your slice (copied word for word from the plan)

### Slice 5 — Pustkowie harder than Las, and Pustkowie — legowisko after it

- **Goal:** Pustkowie's numbers change so that in the full `progression` run on the slice's head it reads `yes` in Harder than the opener: its best share, measured with the character built for Las, falls below the best share of Las, 94 % at the base, which is 469 runs of 500 or fewer (task To do 4). Pustkowie still asks for „Otul”, never refuses entry or solving without it (D-448), and can be passed without it with wood carried in: in the comparison of D-468 for Pustkowie — `--maps wasteland`, the program that casts „Otul” written for Pustkowie as `--thing-program`, the other programs that cast „Otul” as `--holder-programs` — the row without „Otul” solves one seed or more of 1–500. The numbers that may change follow Choice „levers of the two old maps”, copied: "Pustkowie and Pustkowie — legowisko change only their ambient temperature, game minutes to enter a tile, entrance, the density, stock and renewal of the berry, the streak, the cap carried in and, on the legowisko, the chance and cooldown of the bear; their grid, the kinds of their resources and attackers and their lack of sticks stay, so that a saved game state with a map run on either map still loads, and the version of the saved game state does not change (D-386, D-206)". Pustkowie — legowisko, measured against the changed Pustkowie, keeps `yes` in both checks; where it reads `no`, its numbers change only as far as its check needs (To do 3, the second exception). Every other map of the run keeps `yes` in both checks; where an old map other than these two would turn to `no`, choose other numbers of Pustkowie, and where none keep it, stop and return the case. The comment above Pustkowie's row in `src/browser/sim/data/maps.ts` loses "so it is the one map let through as not harder than its opener (D-448)" and says what is true of its numbers now; the comment of the legowisko says what is true of its numbers where they change. The tests that write out a changed number take it: the stock of the berry in `MAP_RESOURCES` of `tests/invariants/test_map_run_tiles.py`, and `tests/sim/saved-game-suppression.test.mjs` where its case rests on Pustkowie's streak of 196 minutes. Walk Pustkowie and the legowisko in the running game: their cards with the new numbers, and a map run of each that enters. The report holds each changed number of Pustkowie and of the legowisko as its own item, the number before and after; the shares and margins of both maps in runs of 500; the comparison's two rows; the time of the full run.
- **Change:** `src/browser/sim/data/maps.ts` · `tests/invariants/test_map_run_tiles.py` · `tests/sim/saved-game-suppression.test.mjs`
- **Read:** `.runs/task-cycles/stopnie-drabiny/task.md:27-39` To do ·
  `.runs/task-cycles/stopnie-drabiny/task.md:73-77` Questions to settle, question 5 ·
  `.runs/task-cycles/stopnie-drabiny/task.md:79-91` Context ·
  `.runs/task-cycles/stopnie-drabiny/reports/baseline-margins.md` · `foundations/decisions.md:6279-6296` D-438 ·
  `foundations/decisions.md:6298-6317` D-448 · `foundations/decisions.md:6319-6332` D-449 ·
  `foundations/decisions.md:13375-13397` D-468 · `foundations/decisions.md:3929-3980` D-206 ·
  `foundations/decisions.md:4288-4305` D-386 · Foundation entries row 2 · `foundations/invariants.md:297-307` map-run-tiles ·
  `foundations/invariants.md:1048-1056` save-version · `foundations/invariants.md:1388-1396` first-exploration-discovery ·
  `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/testing.md` ·
  `.claude/skills/loop2-balance/SKILL.md` · `.claude/skills/loop2-play/SKILL.md` ·
  `src/browser/sim/saved-game.ts:663-694` the check of a saved map run's tiles against its map
- **Model:** same — it changes two maps already in the game within the exceptions the task allows, with stops of its own, and its levers are narrowed by the saved games
- **Risk:** none
- **Checks:** `npm test -- tests/sim/saved-game-suppression.test.mjs` · `npm test -- tests/sim/discovery.test.mjs` · `npm test -- tests/invariants/test_map_run_tiles.py` · `npm test -- tests/sim/data.test.mjs` · `git ls-files -z | xargs -0 rg -U -n "one\s+map\s+let\s+through\s+as\s+not\s+harder"` finds nothing · `npm run --silent balance -- progression --maps wasteland --thing-program <the program with „Otul” written for Pustkowie> --holder-programs <the other programs with „Otul”> --out .runs/<your directory>/pustkowie-otul.md` · `npm run --silent balance -- progression --out .runs/<your directory>/progression.md`
- **Depends on:** Slice 4 · Foundation entries row 2

Rows of the task's *Settlements to record* that the section above names:
- row 2 — Mapa, która już stoi w grze, zachowuje swoje liczby, gdy nowa mapa przewraca jej sprawdzenie; przestraja się albo skraca nową mapę. (written as a sentence of D-449, in commit aa7584bf)

## Notes from the orchestrator (for a slice of data)

- Read each guideline file of your Read whole (use `offset` and `limit` until every line is read).
- Your slice changes what a user sees in the running product (new maps in the catalog of Mapy, their
  cards, their opening), so the walk of the new maps in the running game, as your Goal asks, runs the
  product as `.the-way/task-cycle/walkthrough.md` gives it - the path is `.the-way/task-cycle/change/walkthrough.md` -
  with `.claude/skills/loop2-play/SKILL.md`. Held back is only the full gate.
- The numbers you set are data of the moment (D-449): nothing but order of difficulty and solvability
  binds them. Tune with the narrowest runs that answer the question (`--maps`, `--seeds 1-100`,
  `--programs`, an overlay under your `.runs/<your directory>/`), and end with the one full run your
  Goal names. If tuning does not converge for a line, say so and shorten the line (D-485: a line has from
  one to three rungs); a line of one names where and why it is shorter in the report.
- If a value of the plan does not pass your own arithmetic, say so; the plan may be wrong.
- The baseline is `.runs/task-cycles/stopnie-drabiny/reports/baseline-margins.md`; the baseline tables are
  `.runs/task-cycles/stopnie-drabiny/reports/baseline-progression.md`. Your report's margins are computed
  as the baseline file shows: (opener's best share - best share with the opener's character) x 500.
- Put the two tables of your full run into `.runs/task-cycles/stopnie-drabiny/reports/executor-N-progression.md`
  (copy the output file of the instrument there; N is your slice number).

## What earlier slices left (orchestrator's note)

- Slice 4 added one rung, `forestClearcut2` ("Las — wyręb II", after `forestClearcut`), a line of one: a
  second rung cut the margin of Zbocze — grań from 219 to 1 run of 500 (the executor's report:
  `.runs/task-cycles/stopnie-drabiny/reports/executor-4-report.md`, table of its full run
  `.runs/task-cycles/stopnie-drabiny/reports/executor-4-progression.md`). Its margin is 43; Zbocze — grań
  now shows 168 because its opener's character carries the new rung's practice. The data now hold 16 maps.
- Three view tests (`map-lines`, `catalog-lines`, `map-catalog`) fail by plan; `end-window-lines` passes.
- The two copies of the `loop2-balance` skill and D-466 are written by Slice 17, not by you.
