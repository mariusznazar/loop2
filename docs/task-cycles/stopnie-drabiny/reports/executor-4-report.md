# Executor report — Slice 4 (the rungs of Las — wyręb)

**Status:** done with concerns

The concern: the line of rungs of Las — wyręb has **one** rung, not the two the choice aims at, because a
second rung leaves the check of Zbocze — grań at a margin of one run of 500 (219 before). The report gives
the numbers of the line of two that I measured, so the orchestrator can overrule the choice (see "Choices").

## Commits and files

- Commit `139c4804` on `task/stopnie-drabiny`: `feat: :sparkles: add the rung Las — wyręb II after Las — wyręb, a line of one rung`
- Commit `a9fa0129`: `test: :white_check_mark: keep the solved maps of the tile driver to the opener of the new rung` (takes `forestClearcut2` out of the driver's list of solved maps, which the first commit had added without need)
- `src/browser/sim/data/maps.ts`: +10 / -0 (the row `forestClearcut2`, right after `forestClearcut` and before `wasteland`)
- `tests/sim/data.test.mjs`: +19 / -3 (regions, order, openers, the names of the rungs, the shared parts of the rungs, and a check that no rung gives a resource the density 0)
- `tests/invariants/test_map_run_tiles.py`: +7 / -1 (the `MAP_RESOURCES` row of `forestClearcut2`; `forestClearcut`, the opener of the new row, added to the driver's solved maps and to the docstring that lists them)
- `tests/invariants/test_content_identifiers.py`: +1 / -0 (`ENTRIES` row)
- `tests/sim/reference-programs.mjs`: not changed — no program was written (see "Programs added").
- Copy of the two tables of the full run: `.runs/task-cycles/stopnie-drabiny/reports/executor-4-progression.md` (copy of `.runs/executor-4/progression2.md`, the run on the committed data).


## The numbers of the rung

`forestClearcut2` — „Las — wyręb II”, opener `forestClearcut` (Las — wyręb). The row gives only what differs:

| Number | Las — wyręb (opener) | Las — wyręb II |
|---|---|---|
| wolf, chance per minute | 0.014 | 0.014 (same) |
| wolf, cooldown (minutes) | 40 | 38 |
| solving: streak (minutes) | 780 | 840 |
| solving: attacks to beat | 6 | 7 |

Everything else (grid 5×5, entrance, 7 °C, 5 min a step, the four resources with their densities and stocks, no
renewal, no caps) is the opener's; no resource has the density 0 and no creature changes. Sentences written by
hand: `solvingText` „840 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz siedem pokonanych napaści wilka”,
`goalText` „Czternaście godzin bez zmiany programu i siedem pokonanych wilków.”, `completionText` „Las — wyręb II rozwiązany”
(the name the game composes is „Las — wyręb II”).

## Length of the line, and why it is one rung

The line of Las — wyręb is **one** rung. Reason: a second rung (`forestClearcut3`, „Las — wyręb III”) passed its own
two checks (solvable, harder than its opener) but made the check of **Zbocze — grań**, a map standing after it, nearly
fail: the margin fell from 219 runs (baseline) to **1 run of 500** (99.2 % with the character of Zbocze against 99.4 %
for Zbocze; both read `yes`). Measured cause (probe of `measureProgression`, seeds 1–100, 18 threads, `.runs/executor-4/probeE.txt`):
the practice of the spell of Otulina (`wrapSpell`) that Zbocze's character holds is 37 with two rungs and stays below its
third threshold (35, `src/browser/sim/data/skills.ts`, `wrapSpell.thresholds`) with one; at 35 the character buys the
branch „Druga skóra”, which the best program of Zbocze — grań (`slopeRidgeTunic`, needs `secondSkin`) needs, and that
program then passes the wall at 98–99 % instead of 64 %. (The link from the threshold to the branch is my reading of
`REFERENCE_PROGRAM_NEEDS` and the thresholds; I verified the practice numbers, not the purchase itself — a guess for the
last step.)

Variants of the second rung tried for Zbocze — grań (seeds 1–100, `--maps forestClearcut3,slopeRidge`), each leaving
Zbocze — grań at 98 % against 100 % for Zbocze (margin about 10 runs of 500 at most), none restoring the margin:
streak 900 / 8 attacks; streak 840 / 8 attacks, wolf 0.0155 per minute, cooldown 34; streak 780 / 8 attacks (this one also
read `no` in „harder than the opener”); streak 900 / 8 attacks, ambient 15 °C, wolf 0.016, cooldown 32; and ambient 25 °C
for the second rung (temperature barely moves the practice of the spell: 35 against 36–37). A first rung measured with a
warmer 11 °C read not harder than its opener (90 % against 86 %), so it was dropped. The full 500-seed run of the line of two
(streak 840 / 7 attacks, wolf 0.014 / 38 for the first rung; streak 900 / 8 attacks, wolf 0.015 / 36 for the second) is kept at
`.runs/executor-4/progression-two-rungs.md`: every map `yes` but Pustkowie, margins as in the table below except Zbocze — grań 1
and Las — wyręb III 86. If the orchestrator accepts a margin of 1 run for a wall, the second rung is these numbers, in
`.runs/executor-4/maps-2rungs.ts` (the row, with the two rungs, as it stood).

## Each rung retuned or line shortened for an old map

| Rung | Map it overturned | What was done |
|---|---|---|
| Las — wyręb III (second rung of the line) | Zbocze — grań (margin 219 → 1 run of 500; formally still `yes`) | the line shortened: the second rung is not in the data |

No old map's number was changed.

## Margins of every map in runs of 500 (the opener's best share less the map's best share with the opener's character, times 500)

From the full run on the committed data (`executor-4-progression.md`); the baseline is `baseline-margins.md`.

| Map | Opener | Opener's best share | Best share with the opener's character | Margin | Baseline margin |
|---|---|---|---|---|---|
| Las | Skraj lasu | 97 % | 71.8 % | 126 | 126 |
| Las — głębiej | Las | 94 % | 92.8 % | 6 | 6 |
| Las — wataha | Las — głębiej | 92.8 % | 46.6 % | 231 | 231 |
| Las — głębiej II | Las — głębiej | 92.8 % | 90 % | 14 | 14 |
| Las — głębiej III | Las — głębiej II | 90 % | 81.8 % | 41 | 41 |
| Las — głębiej IV | Las — głębiej III | 81.8 % | 68.2 % | 68 | 68 |
| Las — wyręb | Las — głębiej IV | 68.2 % | 53.2 % | 75 | 75 |
| **Las — wyręb II** (new) | Las — wyręb | 84 % | 75.4 % | **43** | — |
| Pustkowie | Las | 94 % | 100 % | −30 (reads `no`; D-448's exception, until Slice 5) | −30 |
| Pustkowie — legowisko | Pustkowie | 100 % | 98 % | 10 | 10 |
| Zbocze | Las — głębiej | 92.8 % | 81.8 % | 55 | 55 |
| Zbocze — grań | Zbocze | 97.4 % | 63.8 % | 168 | 219 |
| Las — matecznik | Las — wataha | 46.6 % | 0 % | 233 | 233 |
| Las — jar | Las — wataha | 46.6 % | 23 % | 118 | 118 |
| Martwa strefa | Las — jar | 99.8 % | 45.4 % | 272 | 272 |

Zbocze — grań's margin moved from 219 to 168 only because the character of its opener now carries the practice of the new
rung; the check still holds with a wide margin. Every map reads `yes` in „Can be solved” and in „Harder than the opener” but
Pustkowie, which reads `no`. 16 maps stand in the data.

## Time of the full run

`npm run --silent balance -- progression --out .runs/executor-4/progression2.md`, on the committed data: started 13:49:47,
ended 13:58:10, **8 min 23 s**, exit 0, 19 threads (the default). It is below the handoff's 20–25 minute estimate. (An earlier full
run of the line of two rungs: 12:56:37 – 13:06:23, 9 min 46 s, exit 0.)

## Programs added

None. The best program on „Las — wyręb II” is `forestClearcutMaker` (written for Las — wyręb), which solves 75.4 % of its runs
with the opener's character; no program had to be written for the rung, so `REFERENCE_PROGRAM_MAPS` and
`REFERENCE_PROGRAM_NEEDS` are unchanged.

## Checks

Commands and exit codes (cwd the worktree root). Logs are in `.runs/executor-4/`.

Failing first (the new test files against the new data are the reverse of "new test, old code": the old test files were put
back from `HEAD` with the new `maps.ts`, then the new test files restored):
- `npm test -- tests/sim/data.test.mjs` with the old test file and the new data — exit 1, 64 pass, 2 fail; the order test failed on
  the assertion of the ids (`forestClearcut2` in the actual list, not in the expected) — `red-data.log`.
- `npm test -- tests/invariants/test_map_run_tiles.py` with the old file — exit 1, the tripwire „the data gives the game map
  'forestClearcut2', which MAP_RESOURCES … does not hold” — `red-tiles.log`.
- `npm test -- tests/invariants/test_content_identifiers.py` with the old file — exit 1, the tripwire „the data gives the map
  'forestClearcut2' … ENTRIES … does not hold” — `red-ident.log`.

Passing, after the change (all after `git add` of the four files; the commit is the same files):
- `npm test -- tests/sim/data.test.mjs` — exit 0
- `npm test -- tests/sim/discovery.test.mjs` — exit 0 (the invariant `first-exploration-discovery` holds on the new map)
- `npm test -- tests/sim/rules.test.mjs` — exit 0
- `npm test -- tests/invariants/test_map_run_tiles.py` — exit 0
- `npm test -- tests/invariants/test_content_identifiers.py` — exit 0
- `npm test -- tests/balance/progression.test.mjs` — exit 0
- `npm test -- tests/quality/test_function_and_file_size.py` — exit 0
- `python -B .the-way/elements/common/foundation_check.py` — exit 0, „0 errors”
- `npm run --silent balance -- progression --out .runs/executor-4/progression2.md` — exit 0 (above)
- Also: `npx prettier --check src/browser/sim/data/maps.ts tests/sim/data.test.mjs` — exit 0; `ruff format --check` of the two Python
  tests — exit 0; `npx eslint` of `maps.ts` and `data.test.mjs` — exit 0.

Not run: the product's full gate (`npm test` with no file), held back by the handoff.

Time of runs over 15 minutes: none.

**Tests the slice leaves failing, as its Goal announces** (they write out the maps of the data; Slices 12–15 make them pass), with their result on the base `23f119e6`/`HEAD~1` (measured by putting the base `maps.ts` back for one run, then restoring it):
- `tests/view/map-lines.test.mjs` — base exit 0; after the change exit 1 (17 pass, 1 fail)
- `tests/view/catalog-lines.test.mjs` — base exit 0; after the change exit 1 (12 pass, 5 fail)
- `tests/view/map-catalog.test.mjs` — base exit 0; after the change exit 1 (11 pass, 4 fail)
- `tests/view/end-window-lines.test.mjs` — after the change **exit 0** (12 pass, 0 fail): the Goal names it among the failing tests, but it does not fail with a line of one rung (its cases name the opener buttons of Las — głębiej, Las — głębiej IV and others; none of them lists Las — wyręb's buttons). Base was not run for it, since it passes now. Slice 15 (or whoever repairs it) may find nothing to repair.

## Own-work check

- Requirement most likely not met: „each rung goes through the instrument before it stays … reads `yes` in Can be solved and in Harder than the opener, and so does every other map but Pustkowie” — and, from To do 3, that no map after the rung is overturned. A rung can pass its own two checks and still damage a later map's margin, which is exactly what the second rung did.
- Check: the full run on the committed data (all maps, seeds 1–500, every reference program, no overlay, 19 threads); the second table read for every row, and the margin of each row computed as the baseline file does.
- Showed: every row `yes` but Pustkowie `no`; every old map's margin equal to the baseline except Zbocze — grań (168 against 219, explained above); Las — wyręb II margin 43.
- A second requirement, „no rung gives a resource the density 0”: a test (`data.test.mjs`, the shared-parts case) now asserts every resource of every rung has a density above 0. I did not run it red (it passes on the data as they stand); the break it catches is a later retune that sets a density to 0 and leaves the card showing „≈ 0 z … kafelków” (D-464, second paragraph) — a deliberate decision when the view is changed, so the test would then change with it.

## Walk of the running product (`walkthrough.md`)

Where: Windows 11, Chromium through Playwright CLI 0.1.22 at 1280×720, `https://127.0.0.1:65062` (`npm run local`, since stopped), an account `agent@example.test` of that start. State composed with `.runs/executor-4/compose.mjs` (the copy of the skill's compose script with a list of solved maps, not kept in the repository) and sent by the skill's PUT.

What the change alters, in the player's words: a new map „Las — wyręb II” stands in the catalog of Mapy, in Las, after Las — wyręb; it opens when Las — wyręb is solved; its card shows 14 hours and 7 wolves; the player can enter it. Shared code touched: the maps' data read by the catalog (`Dokąd`, `Co daje`, `Postęp`), the card, the opening rule, the map run. No code of the view was changed.

| Case | By what | Verdict |
|---|---|---|
| With Las — wyręb solved, „Las — wyręb II” stands open in `Dokąd`, in the region Las, first of the open maps, with 14 h · 7 do pokonania · bez ognia 33 min | the screen of Mapy in the browser, read through the accessibility snapshot | passed |
| Its card: heading, „otwarta · odsłania ją Las — wyręb”, the one sentence „Czternaście godzin …”, `Żąda` (passa 14 h, do pokonania 7, the sentence of the condition), `Teren` with 5 × 5, 7 °C, wolf with 1,4 % per minute and 38 min of calm, the four resources with „nie odnawia się”, the button „Wejdź: Agent, mapa Las — wyręb II” | same | passed |
| In `Postęp` it stands after Las — wyręb and before Las — matecznik, as D-466 gives; in `Co daje` it follows Las — wyręb under each resource (mech, włókno …) | same, text of the page | passed |
| With Las — wyręb not solved the map is not among the known maps („12 poznanych · 7 rozwiązanych”, and the list of open maps does not hold it) | same, a second composed state | passed |
| Entering the map: the map run opens on `#/postac/1/przejscie`, the line „Minuta …” grows | same, text of the page after 2.5 s | passed |
| No console error during the walk | `playwright-cli console error` — 0 errors | passed |
| Side observation | — | none |

What I did not check: the phone layout (360 px) of the new row and card — the name „Las — wyręb II” is the length of „Las — głębiej IV”, which the layout already holds, and no code of the view changed; the completion of the map (a 14-hour streak with 7 wolves, played through) — not played, the instrument measures it (75.4 %); the end-of-run window after a completion of Las — wyręb (it should show „Otwarte: Las — wyręb II →”), which Slice 15 owns. The requirements left to later slices: the four view tests above (Slices 12–15). Errors outside the task's scope: none observed.

## Choices

- **A line of one rung, not two.** Rejected: keeping the second rung with a margin of 1 run for Zbocze — grań (it still reads `yes`). Reason: To do 3 and D-449 name the remedy for a rung that overturns a later map's check as „retune or shorten”, and a margin of 1 of 500 is no check any more (a seed set of 501 would flip it) while the baseline was 219. Cost if wrong: the ladder has one map fewer than a line of two would give (16 maps in the data); the second rung's numbers are kept in `.runs/executor-4/maps-2rungs.ts` and `progression-two-rungs.md` and take a minute to put back. Rejected also: retuning the second rung so that its practice stays under the threshold — five variants (listed above) did not bring the margin back, and a warmer rung is a distorted ladder.
- **Tuned by editing `maps.ts` and running `--maps … --seeds 1-100`, not by an overlay.** An overlay adds a map that „stands after every map of the game”, so it would not show the effect of the rung's place before Pustkowie and Zbocze, which is the point of the check. Cost if wrong: none, the file is the data.
- **The numbers of the first rung** (cooldown 38, streak 840, 7 attacks, the wolf's chance as the opener's): chosen so that the rung is harder than its opener by 8.6 points (margin 43 runs), between the margins of the earlier rungs (14, 41, 68). The cooldown of 38 against 40 and the streak of 840 against 780 do the work; a 0.0145 chance with the same cooldown made it harder than needed (69 % on 100 seeds, a step of 17 points) so I took the chance back.
- **Test of the density**: added to the shared-parts case, not as a case of its own.
- **The driver's solved maps** in `test_map_run_tiles.py` hold `forestClearcut` (the opener of the new row), and no rung of its own: the line has one rung, so no other map needs it.

## Reaches beyond the dispatch

- Read for the choice of the method: `.the-way/task-cycle/change/slice.md`, `.the-way/task-cycle/change/walkthrough.md` (both named by `SKILL.md`), `.claude/skills/loop2-play/SKILL.md` (named in the handoff notes).
- Read in `balance/progression.mjs` (lines 295–330, 495–600, 790–870) and `balance/threads.mjs` (lines 190–221): to understand how the practice of a first solving reaches the character of a later map and to write the probe script (`.runs/executor-4/probe.mjs`). The need arose when the second rung overturned Zbocze — grań and the instrument's tables did not say why.
- Read in `src/browser/sim/data/skills.ts` the thresholds of the spell trees (lines 108–150) and the branches `longerWrap`, `cheaperWrap`, `secondSkin`, `strongerSpark` (lines 410–445), for the same reason.
- Searched `foundations/decisions.md` for D-485 and D-425 (read their text), and `foundations/invariants.md` lines 236–246, 1388–1396, 1428–1436 as the handoff names them.

## Other places that state what changed

Searched for: `forestClearcut`, `Las — wyręb`, `wastelandDen`/`slopeRidge` (lists of the maps of the data), `forestDeep4`, `15 maps`/`fifteen maps` across `src`, `tests`, `balance`, `foundations`, `guidelines`, `.claude/skills`, `.agents/skills`, `docs`.

Changed in the files of my *Change*: the four files above.

Found outside my *Change*, named, not changed:
- `foundations/decisions.md`, D-466: the second sentence of the body lists the maps of Las in the order of the data (…, Las — głębiej IV, Las — wyręb, Las — matecznik, Las — jar) and the *Verification* lists the whole order of the game's data (…, Las — wyręb, Pustkowie, …) — both now lack Las — wyręb II. The *complies* example („a rung that Las — głębiej IV opens standing after Las — wyręb … and before Pustkowie”) stays true. A foundation entry is written through `the-way-record-decision`, not by me.
- `.claude/skills/loop2-balance/SKILL.md:46` and `.agents/skills/loop2-balance/SKILL.md:46`: the list of the game's maps in `--map` names `forestClearcut` and not `forestClearcut2`. Slice 5 (Pustkowie) is said to change these two files; the list should get `forestClearcut2` (Las — wyręb II) then.
- `tests/view/map-lines.test.mjs:86-95`, `tests/view/catalog-lines.test.mjs`, `tests/view/map-catalog.test.mjs:660-710`: write out the order of the data and fail now (Slices 12–14, as announced).
- `tests/view/end-window-lines.test.mjs:445-468`: names the opener buttons; passes after the change (see above).

## Unread material

- `guidelines/testing.md`: read lines 1–370 (through „Test files in the gate”); not read: lines 370–510 (the recipes, „Not tested on purpose”, the examples and the list of files) — they cover how a new test file is shaped, and I added no test file.
- `.runs/task-cycles/stopnie-drabiny/task.md`: read whole.
- `foundations/decisions.md` D-438, D-448, D-449, D-464, D-465, D-466, D-485, D-427, D-425: read whole (D-438 by the first 5 lines of the entry in the output, the rest of its *Verification*, *Rationale* and *Rejected* not read).
- `foundations/invariants.md` content-identifiers (236–246), first-exploration-discovery and function-and-file-size (1388–1396, 1428–1436): read; `map-run-tiles` (297–307): not read separately — the test file's docstring states it whole and I read the file whole.
- `tests/sim/data.test.mjs`: read lines 60–190 and 380–460 plus the blocks I edited, not the whole file (1977 lines).
- `tests/sim/reference-programs.mjs`: read lines 1000–1516; not 1–1000 — no program was written, the programs of Las — wyręb and the exports are in the part read.
- `guidelines/coding.md`, `guidelines/coding-content-data.md`: read whole.

## Searches not found or unclear

- The handoff asks for the margins „beside baseline-margins.md” and says the plan's `Read` for `tests/invariants/test_map_run_tiles.py` is the solved maps of the driver; the driver's list needs `forestClearcut` solved to open `forestClearcut2`, and the plan does not say which opener maps the list must hold. I added `forestClearcut`, the opener of the new row (see Commits and files).
- The handoff says the slice leaves `tests/view/end-window-lines.test.mjs` failing; it does not fail with a one-rung line (above). Unclear whether Slice 15 still has work on it.
- The Goal's wording „Each line of rungs aims at two rungs” and the margin check leave open how thin a margin may be before a rung „overturns” a later map; nothing in D-438, D-448 or D-449 names a minimum margin. I took 1 run of 500 as overturning in substance and said so.

## Working copies

- `.runs/executor-4/` holds the measurement files of this slice (`progression1.md`, `progression2.md`, `progression-two-rungs.md`, `maps-2rungs.ts`, the probe script and its outputs, the logs of the checks, `compose.mjs`, `backup/`). It stays for the orchestrator; it is ignored by git. `progs/` holds the reference programs written out by `programs --out` (JSON). `.playwright-cli/` and the local start were removed/stopped.
- The Playwright session was closed and `npm run local:stop` ended the start.

## Defects left uncorrected

- none observed in the slice's scope.
