# Handoff: the executor of Slice 10 of the task `stopnie-drabiny` (the rungs of Martwa strefa and of Las - jar)

You are the executor of one slice of a planned change in a task cycle of the-way. The person who
requested the cycle has delegated intermediate choices to the orchestrator; nothing here is that
person's approval of an open question. If a value of the slice does not pass your own arithmetic,
say so in the report instead of fitting the code to it.

## Where and how

- Worktree: `the worktree's root` (branch `task/stopnie-drabiny`).
  Work from its root. Slice base: `ac7c1b8e`. The pinned the-way is `.the-way`.
- Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`); read it whole; your variant is
  "a slice, or the retry of a slice". Read a file it names only when the step that names it comes.
- Frozen task: `.runs/task-cycles/stopnie-drabiny/task.md`; plan: `.runs/task-cycles/stopnie-drabiny/plan.md`;
  no spec. Answers of the cycle's step 4: trust boundary no; irreversible operation no.
- Commit your work on the branch by path (`git add <file> ...`; never `git add -A`, `.` or `commit -a`);
  commit messages in English like the repository's.
- Your directory for working copies: `.runs/executor-10/`. Report: `.runs/task-cycles/stopnie-drabiny/reports/executor-10-report.md`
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

### Slice 10 — the rungs of Martwa strefa and of Las — jar

- **Goal:** As Slice 4 gives for its line, for two lines of rungs: that of Martwa strefa (`deadZone`, „Martwa strefa II” and „III”) and that of Las — jar (`forestRavine`, „Las — jar II” and „III”), each from one to three rungs, two where the measurement allows (Choice „length of a line”: "Each line of rungs aims at two rungs; the measurement of its slice sets it at one, two or three; a line of one names in the slice's report where and why it is shorter"), with the identifiers of Choice „rung identifiers” ("A rung's identifier is the identifier of the first map of its line that is no rung followed by the Arabic numeral of the rung's place in the line, the first rung taking 2, as `forestDeep2` does"), standing by D-466 at the end of the data, the rungs of Martwa strefa right after it and those of Las — jar after them (Choice „order of the rows”, the part of this slice: "`forestLair`, `forestRavine`, `deadZone`, `deadZone2`, `deadZone3`, `forestRavine2`, `forestRavine3`"), with no resource of density 0 (Choice „no density 0”: "No rung gives a resource the density 0, so every resource of its opener stays on its tiles and the view of the card, of „Co daje” and of the search needs no change (D-464, second paragraph)") and no creature changed. A rung of Martwa strefa takes the skills Martwa strefa suppresses from it, as the game composes every rung from its opener. What Slices 4 to 9 bring: every map before Las — matecznik final, the bandages of Las — matecznik and the price of „Ucisk” where Slice 9 was made; every map of the full `progression` run on the slice's head reads `yes` in Can be solved and in Harder than the opener. Tune as Slice 4 gives; the maps already in the game keep their numbers (To do 3, row 2). The rungs of Las — jar lay mushrooms and herbs as Las — jar does, so `tests/sim/catalog-maps.test.mjs` holds them too, by D-464's sentence that a rung has the resources of the map that opens it. Programs written for the rungs, the other tests of the simulation that write out the maps, the walk and the report as Slice 4 gives. The slice leaves failing `tests/view/map-lines.test.mjs`, `tests/view/catalog-lines.test.mjs`, `tests/view/map-catalog.test.mjs` and `tests/view/end-window-lines.test.mjs`; Slices 12 to 15 make them pass.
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
- **Checks:** `npm test -- tests/sim/data.test.mjs` · `npm test -- tests/sim/catalog-maps.test.mjs` · `npm test -- tests/sim/discovery.test.mjs` · `npm test -- tests/sim/rules.test.mjs` · `npm test -- tests/sim/suppression.test.mjs` · `npm test -- tests/sim/saved-game-suppression.test.mjs` · `npm test -- tests/invariants/test_map_run_tiles.py` · `npm test -- tests/invariants/test_content_identifiers.py` · `npm test -- tests/balance/progression.test.mjs` · `npm test -- tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py` · `npm run --silent balance -- progression --out .runs/<your directory>/progression.md`
- **Depends on:** Slice 9, or Slice 8 where Slice 9 is dropped · Foundation entries row 1 · Foundation entries row 2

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

- The data hold 23 maps; every map of the last full run (`reports/executor-8-progression.md`, 17 min 48 s; Slice 9's
  narrowed run `reports/executor-9-lair.md`) reads `yes` in both columns. Rungs so far: `forestClearcut2` (Slice 4);
  `wastelandDen2`, `wasteland2`, `wasteland3` (Slice 6); `slopeRidge2`, `slopeRidge3`, `slope2`, `slope3` (Slice 7).
  Slice 8 added two reference programs (now 42), `forestLairClub` carries bandages again, and the wolves of Zbocze II and
  III come oftener; Slice 9 set the price of „Ucisk” to 1. Reports `reports/executor-4-report.md` ... `executor-9-report.md`.
- Las — jar's margin is 63 now (it was 118: the programs of Slice 8 count on it); Las — matecznik's measured character needs
  about 25 manual runs for its stock. Both stand before your rows in the data; your rungs change neither.
- The practice of „Opatrywanie małych ran” that the maps before Las — matecznik pay is 11 against the threshold 10 (price 1
  of „Ucisk”): your rungs stand after Las — matecznik, so they cannot touch it. Do not add a program that counts on a map
  before Las — matecznik.
- Tests failing by plan now: `tests/view/map-lines.test.mjs`, `catalog-lines.test.mjs`, `map-catalog.test.mjs` and
  `end-window-lines.test.mjs` (Slices 12-15) and `tests/view/maps-screen.test.mjs` (Slice 18).
- `rg` is not installed on this computer: run a check written with `rg` with the Grep tool or `git grep`.
- D-438, D-448, D-466 and both copies of the `loop2-balance` skill are written by Slice 17, not by you.
