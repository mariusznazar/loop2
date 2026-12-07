# Handoff: the executor of Slice 7 of the task `stopnie-drabiny` (the rungs of Zbocze - gran and of Zbocze)

You are the executor of one slice of a planned change in a task cycle of the-way. The person who
requested the cycle has delegated intermediate choices to the orchestrator; nothing here is that
person's approval of an open question. If a value of the slice does not pass your own arithmetic,
say so in the report instead of fitting the code to it.

## Where and how

- Worktree: `the worktree's root` (branch `task/stopnie-drabiny`).
  Work from its root. Slice base: `e49f995e`. The pinned the-way is `.the-way`.
- Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`); read it whole; your variant is
  "a slice, or the retry of a slice". Read a file it names only when the step that names it comes.
- Frozen task: `.runs/task-cycles/stopnie-drabiny/task.md`; plan: `.runs/task-cycles/stopnie-drabiny/plan.md`;
  no spec. Answers of the cycle's step 4: trust boundary no; irreversible operation no.
- Commit your work on the branch by path (`git add <file> ...`; never `git add -A`, `.` or `commit -a`);
  commit messages in English like the repository's.
- Your directory for working copies: `.runs/executor-7/`. Report: `.runs/task-cycles/stopnie-drabiny/reports/executor-7-report.md`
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

- D-427: `foundations/decisions.md:13341-13357`
- D-438: `foundations/decisions.md:6279-6297`
- D-448: `foundations/decisions.md:6298-6318`
- D-449: `foundations/decisions.md:6319-6333`
- D-464: `foundations/decisions.md:6334-6350`
- D-465: `foundations/decisions.md:6351-6365`
- D-466: `foundations/decisions.md:6366-6380`
- D-485 (new, written by the foundation step: a line of rungs has from one to three rungs): find it by its heading.


## Your slice (copied word for word from the plan)

### Slice 7 — the rungs of Zbocze — grań and of Zbocze

- **Goal:** As Slice 4 gives for its line, for two lines of rungs: that of Zbocze — grań (`slopeRidge`, „Zbocze — grań II” and „III”) and that of Zbocze (`slope`, „Zbocze II” and „III”), each from one to three rungs, two where the measurement allows (Choice „length of a line”: "Each line of rungs aims at two rungs; the measurement of its slice sets it at one, two or three; a line of one names in the slice's report where and why it is shorter"), with the identifiers of Choice „rung identifiers” ("A rung's identifier is the identifier of the first map of its line that is no rung followed by the Arabic numeral of the rung's place in the line, the first rung taking 2, as `forestDeep2` does"), standing by D-466 after `slopeRidge` and before `forestLair` (Choice „order of the rows”, the part of this slice: "`slope`, `slopeRidge`, `slopeRidge2`, `slopeRidge3`, `slope2`, `slope3`, `forestLair`"), with no resource of density 0 (Choice „no density 0”: "No rung gives a resource the density 0, so every resource of its opener stays on its tiles and the view of the card, of „Co daje” and of the search needs no change (D-464, second paragraph)") and no creature changed. A rung of Zbocze keeps the stones in the backpack of Zbocze's solving condition, their count a number it may change (D-464). What Slices 4 to 6 bring: the rungs of Las — wyręb, of Pustkowie — legowisko and of Pustkowie before Zbocze, Pustkowie harder than Las, and the tests of the simulation already extended by those rungs; every map of the full `progression` run on the slice's head reads `yes` in Can be solved and in Harder than the opener. Tune as Slice 4 gives; the maps already in the game keep their numbers: a rung that overturns the check of a map after it — Las — matecznik, Las — jar and Martwa strefa among them — is retuned or its line shortened (To do 3, row 2). The rungs of Zbocze lay mushrooms and herbs as Zbocze does, so `tests/sim/catalog-maps.test.mjs`, which holds that only three maps lay them, holds the rungs of those maps too, by D-464's sentence that a rung has the resources of the map that opens it. Programs written for the rungs, the other tests of the simulation that write out the maps, the walk and the report as Slice 4 gives; a rung of Zbocze — grań or Zbocze may later host a program that makes bandages (Slice 8), which this slice does not write. The slice leaves failing `tests/view/map-lines.test.mjs`, `tests/view/catalog-lines.test.mjs`, `tests/view/map-catalog.test.mjs` and `tests/view/end-window-lines.test.mjs`; Slices 12 to 15 make them pass.
- **Change:** `src/browser/sim/data/maps.ts` · `tests/sim/reference-programs.mjs` · `tests/sim/data.test.mjs` ·
  `tests/invariants/test_map_run_tiles.py` · `tests/invariants/test_content_identifiers.py` · `tests/sim/catalog-maps.test.mjs`
- **Read:** `.runs/task-cycles/stopnie-drabiny/task.md:27-39` To do ·
  `.runs/task-cycles/stopnie-drabiny/task.md:47-58` Questions to settle, questions 1 and 2 ·
  `.runs/task-cycles/stopnie-drabiny/task.md:79-99` Context; Questions carried to cycle ·
  `.runs/task-cycles/stopnie-drabiny/reports/baseline-margins.md` · `foundations/decisions.md:6279-6296` D-438 ·
  `foundations/decisions.md:6298-6317` D-448 · `foundations/decisions.md:6319-6332` D-449 ·
  `foundations/decisions.md:6334-6349` D-464 · `foundations/decisions.md:6351-6364` D-465 ·
  `foundations/decisions.md:6366-6379` D-466 · `foundations/decisions.md:13326-13341` D-427 ·
  Foundation entries row 1 · Foundation entries row 2 · `foundations/invariants.md:236-246` content-identifiers ·
  `foundations/invariants.md:297-307` map-run-tiles · `foundations/invariants.md:1388-1396` first-exploration-discovery ·
  `foundations/invariants.md:1428-1436` function-and-file-size · `guidelines/coding.md` ·
  `guidelines/coding-content-data.md` · `guidelines/testing.md` · `.claude/skills/loop2-balance/SKILL.md` ·
  `.claude/skills/loop2-play/SKILL.md` · `tests/sim/data.test.mjs:96-171` the tests of the regions, the order and the openers ·
  `tests/sim/data.test.mjs:399-436` the tests of the rungs of the game
- **Model:** same — as Slice 4: a line of rungs tuned by measurement with stops of its own (orchestrator, plan review)
- **Risk:** none
- **Checks:** `npm test -- tests/sim/data.test.mjs` · `npm test -- tests/sim/catalog-maps.test.mjs` · `npm test -- tests/sim/discovery.test.mjs` · `npm test -- tests/sim/rules.test.mjs` · `npm test -- tests/invariants/test_map_run_tiles.py` · `npm test -- tests/invariants/test_content_identifiers.py` · `npm test -- tests/balance/progression.test.mjs` · `npm test -- tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py` · `npm run --silent balance -- progression --out .runs/<your directory>/progression.md`
- **Depends on:** Slice 6 · Foundation entries row 1 · Foundation entries row 2

Rows of the task's *Settlements to record* that the section above names:
- row 1 — Za każdą ścianą i każdą mapą z nową regułą w warunku rozwiązania stoi od 1 do 3 stopni. (written as D-485, in commit aa7584bf, as the length of a line of rungs)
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

- Slice 4: `forestClearcut2` ("Las — wyręb II"), a line of one. Slice 6: `wastelandDen2` (a line of one for
  the legowisko; a fourth rung of the two lines pushed the practice of the spell Otul that the character
  built for Zbocze holds over its threshold of 35 and cut Zbocze — grań from 168 to 1 run) and `wasteland2`,
  `wasteland3` (Pustkowie's line of two). Reports `reports/executor-4-report.md`, `executor-6-report.md`;
  tables of the last full run `reports/executor-6-progression.md`. The data hold 19 maps. Zbocze — grań
  stands at a best share of 99.2 % (63.8 % with its opener's character, margin 168); Las — matecznik now
  needs 17 manual runs for its stock; watch both.
- Pustkowie's `ambientTemperature` is -5 since Slice 5; the legowisko's numbers are unchanged.
- Tests failing by plan now: `tests/view/map-lines.test.mjs`, `catalog-lines.test.mjs`, `map-catalog.test.mjs`
  and `end-window-lines.test.mjs` (Slices 12-15) and `tests/view/maps-screen.test.mjs` (Slice 18).
- `rg` is not installed on this computer: run a check written with `rg` with the Grep tool or `git grep`.
- D-438, D-448, D-466 and both copies of the `loop2-balance` skill are written by Slice 17, not by you.
