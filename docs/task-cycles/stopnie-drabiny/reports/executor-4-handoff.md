# Handoff: the executor of Slice 4 of the task `stopnie-drabiny` (the rungs of Las - wyreb)

You are the executor of one slice of a planned change in a task cycle of the-way. The person who
requested the cycle has delegated intermediate choices to the orchestrator; nothing here is that
person's approval of an open question. If a value of the slice does not pass your own arithmetic,
say so in the report instead of fitting the code to it.

## Where and how

- Worktree: `the worktree's root` (branch `task/stopnie-drabiny`).
  Work from its root. Slice base: `23f119e6`. The pinned the-way is `.the-way`.
- Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`); read it whole; your variant is
  "a slice, or the retry of a slice". Read a file it names only when the step that names it comes.
- Frozen task: `.runs/task-cycles/stopnie-drabiny/task.md`; plan: `.runs/task-cycles/stopnie-drabiny/plan.md`;
  no spec. Answers of the cycle's step 4: trust boundary no; irreversible operation no.
- Commit your work on the branch by path (`git add <file> ...`; never `git add -A`, `.` or `commit -a`);
  commit messages in English like the repository's.
- Your directory for working copies: `.runs/executor-4/`. Report: `.runs/task-cycles/stopnie-drabiny/reports/executor-4-report.md`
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

### Slice 4 — the rungs of Las — wyręb

- **Goal:** The game maps' data hold the line of rungs of Las — wyręb (`forestClearcut`): from one to three rungs, two where the measurement allows (Choice „length of a line”: "Each line of rungs aims at two rungs; the measurement of its slice sets it at one, two or three; a line of one names in the slice's report where and why it is shorter"), each a row of its own that names its opener and gives only the numbers it changes (D-464), its name composed by the game, „Las — wyręb II” and „Las — wyręb III” (D-465), its three sentences written by hand, the completion text agreeing with the name. The identifiers follow Choice „rung identifiers”, copied: "A rung's identifier is the identifier of the first map of its line that is no rung followed by the Arabic numeral of the rung's place in the line, the first rung taking 2, as `forestDeep2` does". The rows stand by D-466 right after `forestClearcut` and before `wasteland` (Choice „order of the rows”, the part of this slice: "`forestClearcut`, `forestClearcut2`, `forestClearcut3`, `wasteland`"). No rung gives a resource the density 0 (Choice „no density 0”: "No rung gives a resource the density 0, so every resource of its opener stays on its tiles and the view of the card, of „Co daje” and of the search needs no change (D-464, second paragraph)"), and no rung changes a creature. Each rung goes through the instrument before it stays (To do 2): in the full `progression` run on the slice's head — every map, seeds 1–500, every reference program, no overlay — it reads `yes` in Can be solved and in Harder than the opener, and so does every other map but Pustkowie, which reads `no` until Slice 5 and which D-448 lets through by name until then. Tune with runs narrowed by `--maps` and `--seeds 1-100`, `--programs` too where it helps, and the numbers of a rung tried through an overlay under your directory of `.runs/`; end with the full run. The maps already in the game keep their numbers (To do 3, row 2): where a rung overturns the check of a map after it — Pustkowie — legowisko against Pustkowie, or a map whose opener stands after the rung — retune the rung or shorten the line, never the old map. A reference program is written for a rung only where the programs that count on it do not solve it, with its line in `REFERENCE_PROGRAM_MAPS` naming the rung (D-427) and its needs where it has any; a program written for a rung counts on every map after it, so the full run shows whether it moved an old map. The tests of the simulation that write out the maps of the data take the new rows: the regions, the order, the openers, the names of the rungs and their shared parts in `tests/sim/data.test.mjs`, `MAP_RESOURCES` and the solved maps of the driver, which hold each new map's opener, in `tests/invariants/test_map_run_tiles.py`, and `ENTRIES` of `tests/invariants/test_content_identifiers.py`. The slice leaves failing `tests/view/map-lines.test.mjs`, `tests/view/catalog-lines.test.mjs`, `tests/view/map-catalog.test.mjs` and `tests/view/end-window-lines.test.mjs`, which write out the maps of the data; Slices 12, 13, 14 and 15 make them pass. Walk the new maps in the running game: in the catalog of Mapy in their region and order, their cards, their opening once their opener is solved. The report holds, for the request's description: the numbers of each rung; the length of the line and, where shorter than two, why; each rung retuned or line shortened for an old map, with the rung, the map and what was done; the margin of every map in runs of 500 — the opener's best share less the map's best share with the opener's character, times 500 — beside `.runs/task-cycles/stopnie-drabiny/reports/baseline-margins.md`; the time of the full run; the programs added with the map each is written for.
- **Change:** `src/browser/sim/data/maps.ts` · `tests/sim/reference-programs.mjs` · `tests/sim/data.test.mjs` ·
  `tests/invariants/test_map_run_tiles.py` · `tests/invariants/test_content_identifiers.py`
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
- **Model:** same — ordinary tuning by measurement of a line of rungs, with stops of its own and full runs of 20-25 minutes; a cheaper class has to pass the whole measurement-and-retune loop (orchestrator, plan review)
- **Risk:** none
- **Checks:** `npm test -- tests/sim/data.test.mjs` · `npm test -- tests/sim/discovery.test.mjs` · `npm test -- tests/sim/rules.test.mjs` · `npm test -- tests/invariants/test_map_run_tiles.py` · `npm test -- tests/invariants/test_content_identifiers.py` · `npm test -- tests/balance/progression.test.mjs` · `npm test -- tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py` · `npm run --silent balance -- progression --out .runs/<your directory>/progression.md`
- **Depends on:** Foundation entries row 1 · Foundation entries row 2

Rows of the task's *Settlements to record* that the section above names:
- row 1 — Za każdą ścianą i każdą mapą z nową regułą w warunku rozwiązania stoi od 1 do 3 stopni. (written as D-485, in the foundation step's commit aa7584bf, as the length of a line of rungs)
- row 2 — Mapa, która już stoi w grze, zachowuje swoje liczby, gdy nowa mapa przewraca jej sprawdzenie; przestraja się albo skraca nową mapę. (written as a sentence of D-449, in commit aa7584bf)

## Notes from the orchestrator (for a slice of data)

- Read each guideline file of your Read whole (use `offset` and `limit` until every line is read).
- Your slice changes what a user sees in the running product (new maps in the catalog of Mapy, their
  cards, their opening), so the walk of the new maps in the running game, as your Goal asks, runs the
  product as `.the-way/task-cycle/change/walkthrough.md` gives it,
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
