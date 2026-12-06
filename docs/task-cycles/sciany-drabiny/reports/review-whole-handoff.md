# Handoff — reviewer of the whole change (task cycle `sciany-drabiny`)

The person who requested this cycle has delegated the intermediate choices to the orchestrator; no
answer here is that person's approval.

- Worktree (the reviewed one, do not change it): the task's worktree, branch task/sciany-drabiny. The process root is `.the-way` of this worktree (pin 0e88493bb5d2ccc316b49d25033cb8b2d460988d).
- Method: `.the-way/task-cycle/review/SKILL.md`, and for the review of the whole change `.the-way/task-cycle/review/whole_change.md`; read both whole and follow them. You select your own foundation and guidelines as the method gives; you made none of this change.
- What you review: the whole change, range 4b5997b2091c0ef478064873d09d4f26f0973be1..dbefd3ef4d5c7e9e54b9855eb10b4e69100ef213 (70 commits, 119 files). Confirm `git rev-parse HEAD` is dbefd3ef4d5c7e9e54b9855eb10b4e69100ef213.
- The frozen task, read whole: `.runs/task-cycles/sciany-drabiny/task.md`. No spec. The plan, read whole: `.runs/task-cycles/sciany-drabiny/plan.md`. The plan's route: slices made one after another; a slice's range is in the table below.
- Answers of the two questions at start: trust boundary yes (`src/browser/sim/saved-game.ts`, `assets/icons/**`): check crafted input at the saved-game boundary and the origin of the two new icon files; irreversible operation none.
- Slices 2, 6 and 7 had a review of their own, with a fix and its review for slice 6 (reports `reports/review-2-report.md`, `review-6-report.md`, `fix-review-6-report.md`, `review-7-report.md`); every other slice, the foundation entries of the first row included, is judged by this review alone.
- Directory for working copies: `.runs/review-whole/`; make the worktrees of the base and of the head that the method asks for in it, populate `.the-way` and install the dependencies as the product's rules give. Your report path: `.runs/task-cycles/sciany-drabiny/reports/review-whole-report.md`; its first line is `PASS <sha>` or `FAIL <sha>` (or `questions`); the report file is the input of the cycle's scripts, so write it as a file. Do not read `cycle.md` or other files of the record directory that this handoff does not name.
- No run of the product's full gate (`npm test` with no file), nor of every test file of a directory one by one: the day advisor holds that gate back. Focused runs, the type check, `check_instructions.py`, `change_file_sizes.py`, the size test the method names, and a balance run of at most 10 minutes (one `progression` over one or two maps, or the whole ladder on seeds 1-100) are allowed. Put no file into the session's scratch directory or the system's temporary directory.

## Working copies (copied word for word)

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

## Slices, their ranges and their reports

| Slice | Range | Review of its own | Risk | Executor's report |
|---|---|---|---|---|
| Foundation entries | 4b5997b2..8d62b254 | judged by the whole-change review | none | `reports/foundation-report.md, foundation-report-2.md` |
| 1 | 8d62b254..18c211fb | judged by the whole-change review | none | `reports/executor-1-report.md` |
| 2 | 18c211fb..39f88cd3 | own review | trust boundary — `assets/icons/**` | `reports/executor-2-report.md` |
| 3 | 39f88cd3..a3cfe32e | judged by the whole-change review | none | `reports/executor-3-report.md` |
| 4 | a3cfe32e..69be2447 | judged by the whole-change review | none | `reports/executor-4-report.md` |
| 5 | 69be2447..c4114aa5 | judged by the whole-change review | none | `reports/executor-5-report.md` |
| 6 | c4114aa5..6c1e79cb | own review | trust boundary — `src/browser/sim/saved-game.ts` | `reports/executor-6-report.md` |
| 7 | d162ce56..6d63a013 | own review | trust boundary — `src/browser/sim/saved-game.ts` | `reports/executor-7-report.md` |
| 8 | 6d63a013..9875ab65 | judged by the whole-change review | none | `reports/executor-8-report.md` |
| 9 | 9875ab65..4c099b1a | judged by the whole-change review | none | `reports/executor-9-report.md` |
| 10 | 4c099b1a..03b971fc | judged by the whole-change review | none | `reports/executor-10-report.md` |
| 11 | 03b971fc..72d2db11 | judged by the whole-change review | none | `reports/executor-11-report.md` |
| 12 | 72d2db11..9e44840a | judged by the whole-change review | none | `reports/executor-12-report.md` |
| 13 | 9e44840a..fb81634a | judged by the whole-change review | none | `reports/executor-13-report.md` |
| 14 | fb81634a..0d08b3ae | judged by the whole-change review | none | `reports/executor-14-report.md` |
| 15 | 0d08b3ae..760a138f | judged by the whole-change review | none | `reports/executor-15-report.md` |
| 16 | 760a138f..cff31917 | judged by the whole-change review | none | `reports/executor-16-report.md` |
| 17 | cff31917..1cf52127 | judged by the whole-change review | none | `reports/executor-17-report.md` |
| 18 | 1cf52127..6826528b | judged by the whole-change review | none | `reports/executor-18-report.md` |
| 19 | 6826528b..5c2596b7 | judged by the whole-change review | none | `reports/executor-19-report.md` |
| 19b | 5c2596b7..6e6f8d65 | judged by the whole-change review | none | `reports/executor-19b-report.md` |
| 19c | 6e6f8d65..97713c45 | judged by the whole-change review | none | `reports/executor-19c-report.md` |
| 20 | 97713c45..2865023b | judged by the whole-change review | none | `reports/executor-20-report.md` |
| 21 | 2865023b..88291bef | judged by the whole-change review | none | `reports/executor-21-report.md` |
| 21b | 88291bef..2f3f5689 | judged by the whole-change review | none | `reports/executor-21b-report.md` |
| 21c | 2f3f5689..9c2dfee2 | judged by the whole-change review | none | `reports/executor-21c-report.md` |
| 22 | 9c2dfee2..4f76d6f3 | judged by the whole-change review | none | `reports/executor-22-report.md` |
| 23 | 4f76d6f3..4350b4c5 | judged by the whole-change review | none | `reports/executor-23-report.md` |
| 24 | 4350b4c5..c7b29894 | judged by the whole-change review | none | `reports/executor-24-report.md` |
| 25 | c7b29894..94726278 | judged by the whole-change review | none | `reports/executor-25-report.md` |
| 26a | 94726278..b023c817 | judged by the whole-change review | none | `reports/executor-26a-report.md` |
| 26b | b023c817..7f4c95d0 | judged by the whole-change review | none | `reports/executor-26b-report.md` |
| 27a | 7f4c95d0..22edbb25 | judged by the whole-change review | none | `reports/executor-27a-report.md` |
| 27b | 22edbb25..e88242a0 | judged by the whole-change review | none | `reports/executor-27b-report.md` |
| 28 | e88242a0..2397e732 | judged by the whole-change review | none | `reports/executor-28-report.md` |
| 29 | 2397e732..e546a9a9 | judged by the whole-change review | none | `reports/executor-29-report.md` |
| 30 | e546a9a9..e28e3b63 | judged by the whole-change review | none | `reports/executor-30-report.md` |
| 31 | e28e3b63..dbefd3ef | judged by the whole-change review | none | `reports/executor-31-report.md` |

The reports of the executors whose slice took a walk over, and of those with a mismatch the orchestrator's mechanical check passed on, are in that column; read the ones the method names (WAY-164, WAY-406); the other reports are there to resolve a doubt. Slices 4, 6, 7, 11, 12, 15, 17, 20, 21 changed files outside their own *Change* (named in their reports); 4, 7, 12, 15, 17 and 18 also changed the foundation or a guideline outside their entries' rows.

## Findings of the slice reviews and defects the fixes left, for you to grade

- `reports/review-2-report.md`: Minor, out of the slice: `tests/invariants/test_icon_credits.py` `AUTHORS` has no rows for `trash-can.svg` and `knapsack.svg`.
- `reports/review-6-report.md`: Minor M-1 (`tests/view/gear-editor.test.mjs:139`, given to Slice 19c and done) and M-2 (`src/browser/sim/saved-game.ts` about line 1580: a combat result's backpack is checked against the run's height, not the height of the result's own gear); declined to judge: the load reads a run character's counted backpack with no check (Slice 7 added one).
- `reports/review-7-report.md`: Minor m-1 (the slot check at the map run's gear is never tested alone), m-2 (no crafted entry for `hideCarrier` or `drop` counts), m-3 (no kept test loads a game-made state of a backpack above 15).
- `reports/fix-6-report.md`: Defects left uncorrected: Verification sentences of D-64, D-187, D-439, D-455, D-456, D-479, D-481, D-121 (later fixed by slice 7's second turn), the card's „Wejdzie” (slice 21), the version (slice 7).

## Things the cycle knows and the human will be shown, so that you judge them rather than discover them

# Items for the request description, gathered during the cycle

## Findings outside the scope / defects left uncorrected (for the request's lower list; the return step may fix some)
- fix-6-report: foundations/decisions.md Verification sentences that say no test holds what tests now hold in part: D-64, D-187, D-439, D-455, D-456, D-479, D-481, D-121
- review-6-report (declined): the load reads a run character's counted backpack (saved-game.ts about 1490) with no check against the height; the base does the same

## Minor findings left (slice reviews, for the whole-change review first)
- review-2: tests/invariants/test_icon_credits.py AUTHORS lacks trash-can.svg and knapsack.svg (out of slice)
- review-6 M-1: gear-editor.test.mjs:139 (given to slice 19c)
- review-6 M-2: saved-game.ts about 1580, the combat result's backpack checked against the run's height, not the result's own gear

## For the request
- screenshots: slice 4 (commit e0ed39cb... in screenshots repo), slice 6 (72d4b1d7...)
- walk side observation (executor 6): a framed trash-can mark among the trees of the scene after „Odkryto: Wyrzuć.” (for the whole-change review)
- Q-12: the load refuses a run's counted backpack above its height; lowering the carrier's raise after release would discard saves of wearers holding more (human item)
- reworded Verification pairs (the cycle's) in executor-4-report-2 (D-121, D-474) and executor-7-report-2 (D-64, D-456, D-479 removed, D-455, D-481, D-121 ...)
- executor-7 problem observed (out of scope): tests/sim/saved-game.test.mjs entries "game minutes by action with Załóż below 0/fractional, Wytwórz below 0, Opatrz fractional" are refused by the sum, not the checked count
- review-7 Minor: m-1, m-2, m-3 (saved-game test coverage), see review-7-report
- D-438 Verification: executor 12 wrote one violating example (the cycle's); pair in executor-12-report
- slice 12: engine.mjs outside Change (gearPieces)
- slice 13 walk: the card of Pustkowie — legowisko does not name „Podmuch” (streak and bear only) — for the human
- screenshots: slice 13 (screenshots commit afb5b602)
- slice 14 numbers (final at 0d08b3ae): wyręb check 92.6 % vs IV 100 %, comparison P2 0 % / P32 46.8 %; legowisko 98 % vs Pustkowie 100 % (calm 60→50), comparison P34 22.4 % / P35 98 %; Pustkowie P22 wood+Czysty płomień 94.6 %, P33 Otul 100 % (full tables in executor-14-report)
- Q-22: six maps lose "harder than opener" with new programs (executor 14)
- screenshot slice 14 (screenshots commit c4e74e02)
- slice 15 (final at 760a138f): Zbocze 99.4 % (was 0.2 %), no number changed; carrier raise 5 kept (table of raises); carrier+Wyrzuć table; Zbocze — grań frost 0→-20 °C (D-448), 98.6 % vs Zbocze 99.4 %, comparison P38 40.4 % / P39 98.6 %; margin 4 seeds; stock of carrier/tunic hangs on maker P36 best on a wolf map by 1 minute median (fragile)
- slice 15 screenshots (screenshots commit 68419d8d); card writes „-20 °C” with a hyphen
- slice 16 (final at cff31917): Matecznik 54.8 % (P40), harder than wataha (0 % with its char vs 93.6 %); bear 70/12 (was 120/20); pocket bandages inert (Q-26, human item); club-only 54.8 %; Zbocze 99.4, grań 98.8 (3 seeds margin); Martwa strefa 2.8→45.4 %; stock fragility P36 by one seed of 500; D-477 fed attempt narrow shape
- slice 16 screenshot (screenshots commit 13d3f66e)
- slice 17 (final at 1cf52127): full ladder on 1-500 all solvable and harder, 8 min 44 s; each changed number of a maps already in the game in executor-17-report (table) — HUMAN ITEM: Las/Las—głębiej berries 0.5→0.35, II/III/IV 0.3/0.25/0.3, Las—wyręb 7→4 °C and streak 780→900, Pustkowie streak 196→480 (answer 5a said unchanged; 10.1a), D-388 changed (cycle's); thin margins 1-6 seeds; Las—wyręb not harder on seeds 1-100 (100 vs 98); the five comparisons and Martwa strefa club (45.4 % P40, P10 2.8 %, P29 1.8 %) and Pustkowie Otul 99.4/wood 94.6 in executor-17-report; screenshot commit 1228eead
- sixteen test files outside Change updated (executor-17-report Tests changed)
- slice 20 screenshots (screenshots commit 51875ffe): postac-1280-worn.png https://github.com/mariusznazar/screenshots/blob/51875ffe6577be52f314f463b63719855062363a/loop2/sciany-drabiny/postac-1280-worn.png?raw=true ; postac-360-pick.png https://github.com/mariusznazar/screenshots/blob/51875ffe6577be52f314f463b63719855062363a/loop2/sciany-drabiny/postac-360-pick.png?raw=true
- slice 25: walk of the case a gathering and Wyrzuć ending in one reading unchecked (Q-32); held by the test of slice 24

## What to return

As the method gives: the report's first line, blocking findings each with its slice, Minor findings each with place and words, which lie outside the task, the checks you ran with command and exit code, the numbers of the structure section, **Unread material** and **Searches not found or unclear** (each `none` where nothing), the count of decisions you read whole, working copies, and the report's path.

## Second-turn reports

Where a slice's executor was sent back, the later report stands beside the first: `executor-4-report-2.md`, `executor-7-report-2.md`, `executor-15-report-2.md` (the finished slice 15; the first holds its questions), `executor-20-report-2.md`, `executor-29-report-2.md`, `fix-6-report.md`, `fix-review-6-report.md`, `foundation-report-2.md`; the planner's reports `planner-report.md`, `planner-report-2.md`, `planner-report-3.md` and the plan `plan.md` (the orchestrator edited its slices' *Change* and *Goal* during the cycle for places the reports named, WAY-420; `plan.before-edit1.md` is not part of the record).
