# Handoff: the executor of Slice 8 of the task `stopnie-drabiny` (bandages before Las - matecznik)

You are the executor of one slice of a planned change in a task cycle of the-way. The person who
requested the cycle has delegated intermediate choices to the orchestrator; nothing here is that
person's approval of an open question. If a value of the slice does not pass your own arithmetic,
say so in the report instead of fitting the code to it.

## Where and how

- Worktree: `the worktree's root` (branch `task/stopnie-drabiny`).
  Work from its root. Slice base: `1ba14451`. The pinned the-way is `.the-way`.
- Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`); read it whole; your variant is
  "a slice, or the retry of a slice". Read a file it names only when the step that names it comes.
- Frozen task: `.runs/task-cycles/stopnie-drabiny/task.md`; plan: `.runs/task-cycles/stopnie-drabiny/plan.md`;
  no spec. Answers of the cycle's step 4: trust boundary no; irreversible operation no.
- Commit your work on the branch by path (`git add <file> ...`; never `git add -A`, `.` or `commit -a`);
  commit messages in English like the repository's.
- Your directory for working copies: `.runs/executor-8/`. Report: `.runs/task-cycles/stopnie-drabiny/reports/executor-8-report.md`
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

- D-379: `foundations/decisions.md:7983-8045`
- D-427: `foundations/decisions.md:13341-13357`
- D-438: `foundations/decisions.md:6279-6297`
- D-448: `foundations/decisions.md:6298-6318`
- D-449: `foundations/decisions.md:6319-6333`
- D-451: `foundations/decisions.md:13614-13629`
- D-457: `foundations/decisions.md:13715-13731`
- D-464: `foundations/decisions.md:6334-6350`
- D-479: `foundations/decisions.md:8046-8076`
- D-485 (new, written by the foundation step: a line of rungs has from one to three rungs): find it by its heading.


## Your slice (copied word for word from the plan)

### Slice 8 — bandages before Las — matecznik

- **Goal:** The character the mode `progression` builds for Las — matecznik holds the branch „Ucisk”, bought from the practice of „Opatrywanie małych ran” that the first solvings of maps standing before Las — matecznik in the data pay through reference programs that make and use bandages (D-438), and `forestLairClub`, the program written for Las — matecznik, names bandages among the gear it wears, in its pockets, and keeps its rule of „Ucisk” with a bandage below 50 health, so that on Las — matecznik a bandage in a pocket heals the measured character in a fight (task To do 5, row 3, the acceptance criterion). A program pays practice on its map only where it is that map's best program, and the instrument buys „Ucisk” for a program whose rules use its action once the practice gives the points of its price: price 3 at the base, which the thresholds 10, 28 and 60 of „Opatrywanie małych ran” reach at 60 practice; price 2 at 28; price 1 at 10. The route follows Choice „route of the bandages”, copied: "The practice comes by measurement from one of these hosts or a combination of them: a reference program written for Las — wataha, whose numbers stay; programs written for the rungs of Las — wyręb; programs written for the rungs of Zbocze — grań and of Zbocze. Slice 8 adds no map, may retune only rungs this change adds, keeps every stock per tile, and measures the prices 2 and 1 with an overlay on the price of „Ucisk”, never changing `src/browser/sim/data/skills.ts`." Of the routes that reach the practice, keep the one that least moves the margins, in runs of 500, of Las — głębiej II, III and IV, Las — wyręb and Zbocze against `.runs/task-cycles/stopnie-drabiny/reports/baseline-margins.md`; the margin of Las — głębiej, 6, is measured with what no route reaches. Find the practice the measured character of Las — matecznik holds with a one-off script under your directory of `.runs/` that calls `measureProgression` of `balance/progression.mjs` with a `runProgram` that records the practice it hands to the measurement of `forestLairClub` on `forestLair`; show the healing with a `trace` of `forestLairClub` on Las — matecznik given that practice, the ranks it buys and the stock's gear, in which a turn of „Ucisk” raises the character's health. The stops, each written in the report: where the practice reaches price 3, this slice ends and the orchestrator drops Slices 9 and 16; where it reaches only price 2 or 1, measured with the overlay, the report names the highest price p it reaches, Slice 9 lowers the price to p, and `forestLairClub` keeps its rule of „Ucisk”, which acts once Slice 9 is made; where no route reaches price 1, remove the rule of „Ucisk” from `forestLairClub`, so that no rule of it never acts for the measured character (the acceptance criterion holds then too), change no price and nothing else, write under "Needed from you" the practice of „Opatrywanie małych ran” the maps before Las — matecznik gave with the overlay of price 1, and the orchestrator drops Slices 9 and 16; the cycle does not stop. Every map of the full `progression` run on the slice's head keeps `yes` in both checks; a host rung retuned keeps its own checks, and an old map keeps its numbers (To do 3, row 2). Walk what a player sees change: the cards of any host rung retuned. The report holds the practice each route measured gave at each price, the margins it moved, the route kept and why, each changed number of a host rung before and after, the programs added with their maps, and the time of the full run.
- **Change:** `tests/sim/reference-programs.mjs` · `src/browser/sim/data/maps.ts`
- **Read:** `.runs/task-cycles/stopnie-drabiny/task.md:27-39` To do ·
  `.runs/task-cycles/stopnie-drabiny/task.md:41-43` Acceptance criteria ·
  `.runs/task-cycles/stopnie-drabiny/task.md:59-67` Questions to settle, question 3 ·
  `.runs/task-cycles/stopnie-drabiny/task.md:79-91` Context ·
  `.runs/task-cycles/stopnie-drabiny/task.md:122-131` Settlements to record ·
  `.runs/task-cycles/stopnie-drabiny/reports/baseline-margins.md` · `foundations/decisions.md:7968-8029` D-379 ·
  `foundations/decisions.md:6279-6296` D-438 · `foundations/decisions.md:6298-6317` D-448 ·
  `foundations/decisions.md:6319-6332` D-449 · `foundations/decisions.md:6334-6349` D-464 ·
  `foundations/decisions.md:13326-13341` D-427 · `foundations/decisions.md:8031-8060` D-479 ·
  `foundations/decisions.md:13599-13613` D-451 · `foundations/decisions.md:13700-13715` D-457 ·
  Foundation entries row 2 · Foundation entries row 3 · `foundations/invariants.md:1438-1446` instrument-game-agreement ·
  `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/testing.md` ·
  `.claude/skills/loop2-balance/SKILL.md` · `.claude/skills/loop2-play/SKILL.md` ·
  `balance/progression.mjs:1-60` the header of the mode progression ·
  `balance/progression.mjs:346-408` measureProgram, programStock, seedRunsOf and programRow ·
  `balance/progression.mjs:797-870` measureProgression ·
  `balance/character.mjs` · `src/browser/sim/data/skills.ts:83-94` the tree „Opatrywanie małych ran” ·
  `src/browser/sim/data/skills.ts:345-377` its branches · `src/browser/sim/data/items.ts:267-277` the bandage ·
  `src/browser/sim/data/items.ts:325-335` the poultice
- **Model:** same — the route is a measured choice among three kinds of host with stops of its own, and its programs have to win their maps to pay practice
- **Risk:** none
- **Checks:** `npm test -- tests/balance/progression.test.mjs` · `npm test -- tests/balance/check-map.test.mjs` · `npm test -- tests/balance/cli.test.mjs` · `npm test -- tests/sim/data.test.mjs` · `npm test -- tests/sim/discovery.test.mjs` · `node .runs/<your directory>/<the one-off script>` · `npm run --silent balance -- trace --map forestLair --program forestLairClub --practice <the practice found> --gear <the gear of the stock>` · `npm run --silent balance -- progression --out .runs/<your directory>/progression.md`
- **Depends on:** Slice 7 · Foundation entries row 2

Rows of the task's *Settlements to record* that the section above names:
- row 2 — Mapa, która już stoi w grze, zachowuje swoje liczby, gdy nowa mapa przewraca jej sprawdzenie; przestraja się albo skraca nową mapę. (written as a sentence of D-449, in commit aa7584bf)
- row 3 — Postać mierzona na Las — matecznik ma „Ucisk” z wprawy, którą dają programy wzorcowe map stojących przed nim w kolejności danych, a program wzorcowy Matecznika niesie opatrunki; gdy wprawy nie starcza, cena „Ucisku” spada tylko tyle, ile trzeba.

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

- The data now hold 23 maps; every map of the last full run (Slice 7: `reports/executor-7-progression.md`, 13 min 33 s)
  reads `yes` in both columns. Rungs added: `forestClearcut2` (Slice 4); `wastelandDen2`, `wasteland2`, `wasteland3`
  (Slice 6); `slopeRidge2`, `slopeRidge3`, `slope2`, `slope3` (Slice 7). Pustkowie's `ambientTemperature` is -5 (Slice 5).
  Reports: `reports/executor-4-report.md` ... `executor-7-report.md`.
- The measured character of Las — matecznik now needs 17 manual runs for its stock (Slice 6's table): look at what
  the new rungs did to it before choosing the route.
- Slice 7 found that the stone count of the solving condition of Zbocze stays at 10, because the only program that solves
  Zbocze keeps exactly ten stones.
- The map rows you may retune are only the rungs this change adds (the list above); an old map keeps its numbers.
- Tests failing by plan now: `tests/view/map-lines.test.mjs`, `catalog-lines.test.mjs`, `map-catalog.test.mjs`
  and `end-window-lines.test.mjs` (Slices 12-15) and `tests/view/maps-screen.test.mjs` (Slice 18).
- `rg` is not installed on this computer: run a check written with `rg` with the Grep tool or `git grep`.
- D-438, D-448, D-466 and both copies of the `loop2-balance` skill are written by Slice 17, not by you. The sentence of D-379
  and the price of „Ucisk” are Slice 9's, only where your report asks for a lower price; you change no price.
- If the route you keep makes a program for a rung that wins its map, name the program, its map in `REFERENCE_PROGRAM_MAPS`
  and its needs in `REFERENCE_PROGRAM_NEEDS` (D-427), in the same commit.
- Your Goal's stops are orders: write in the report which stop you reached and quote its words. Give the orchestrator the exact
  price p in the report where Slice 9 is to be made. Where no route reaches price 1 write the "Needed from you" passage
  as the last section of the report under that heading.
