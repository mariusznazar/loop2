PASS dbefd3ef4d5c7e9e54b9855eb10b4e69100ef213

# Review of the whole change — task cycle `sciany-drabiny`

Range `4b5997b2091c0ef478064873d09d4f26f0973be1..dbefd3ef4d5c7e9e54b9855eb10b4e69100ef213`
(70 commits, 119 files). `git rev-parse HEAD` in the reviewed worktree gave
`dbefd3ef4d5c7e9e54b9855eb10b4e69100ef213`; `.the-way` stands at the pinned
`0e88493bb5d2ccc316b49d25033cb8b2d460988d`.

Blocking findings: 0. Minor findings: 9 (8 within the task, 1 outside it). Declined to judge: 2.

## Findings

### Critical

none

### Important

none

### Minor

**m-1 (within the task; review-2's finding, graded here).** `tests/invariants/test_icon_credits.py:66-68`
and the dictionary `AUTHORS` below it. The comment says „Authors of the current icon files”, and
the dictionary lists the author of every icon file of `assets/icons/` except the two this change
adds, `trash-can.svg` and `knapsack.svg`. For a file missing from `AUTHORS`, the test does not
check that the credit names the author, nor that the page stands under the author's folder
(`:334-337`). The credits in `src/browser/view/credits.ts:362-371` are right today. Review-2
compared both files byte for byte with the game-icons.net downloads, and the files have not changed
since `39f88cd3`. What is missing is the regression guard: a later change to either credit's author
or page would pass the invariant test, and the comment is now untrue. The fix is two rows,
`"trash-can.svg": "Delapouite"` and `"knapsack.svg": "Lorc"`. I grade it Minor, not Important
under WAY-419: the clause „names the author” keeps its test, and only these two files are outside
it.

**m-2 (within the task; review-6's M-2, graded here).** `src/browser/sim/saved-game.ts:1206`,
reached from `:1582`. The load checks the backpack of the last combat's result against the height
of the map run's character (`backpackCap(character)`), not against the gear the result itself
holds (`held`, read at `:1209`). A crafted document can therefore have the run wear „nosidło ze
skóry” while the combat result has an empty „Plecy” and 20 pieces, and the load accepts it.
The game never makes such a state, because no combat turn changes the back slot.
`guidelines/coding-saved-game.md` (the changed sentence at about line 127) states the bound as „the
height of the run's character” for the combat result too, so the code matches the guideline. The
document is admitted but harmless: the result is a record of the last fight.

**m-3 (within the task; review-7's m-1).** `tests/sim/saved-game.test.mjs:4309-4314`, applied at
`:4355-4358`. On the map run's gear, the crafted entries that put another item on „Plecy” are also
refused by the height (20 drops to 15 below the run's 18 pieces). So the refusal of the slot by
`gear()` (`src/browser/sim/saved-game.ts:717`) is never seen alone there. The team character's
gear does see it alone.

**m-4 (within the task; review-7's m-2).** `tests/sim/saved-game.test.mjs`, `CRAFTED`. Earlier
version rises added crafted entries for each new key. This one adds none for `hideCarrier` in a
backpack or the chest, nor for `drop` in `minutesByAction`. The keys are read from the data
(`ITEM_IDS`, `MINUTE_KINDS`), so the loss of coverage is small.

**m-5 (within the task; review-7's m-3).** No permanent test loads back a state that the game's
own functions made with the carrier worn and a backpack above 15. The refusal at
`src/browser/sim/saved-game.ts:1496` is a new condition of the load, and D-386 requires the load to
admit every state the game makes. Executor 6's probe (`reports/executor-6-probe-load.mjs`) and
executor 7's probe (`reports/executor-7-probe-play.mjs`) showed this once; no permanent test holds
it.

**m-6 (within the task).** `foundations/decisions.md`, D-188 *Verification* (the entry starts at
about line 9507; the sentence „For the role of the line and for the height that the item worn on
„Plecy” raises, which no test holds yet, an agent compares a change with the part no test holds”).
That is no longer true after Slice 21. The case „the height of the backpack, raised by the item worn
on „Plecy”, is what the header's clipped-plan warning reads” in `tests/view/run-header.test.mjs`
holds it, and so do its counterparts in `tests/view/end-window.test.mjs` and
`tests/view/maps-screen.test.mjs`. Executor 21's mutations showed both fail when the read goes back
to `carryingCapacity`. The entry understates its coverage, so a later reviewer does a hand
comparison the tests already make. No binding sentence departs from the code, so I grade it Minor.

I checked the Verification sentences that fix-6 left uncorrected against the tests of the head:
D-64, D-187, D-439, D-455, D-456 and D-121 (the latter after slice 7's second turn). Each now says
„no test holds” only of parts that no test holds: gathering with the carrier, gathering bounded by
the raised height, gear at a judging, „Wyrzuć — opatrunek” with a pocket, a strike beside a hatchet,
and „Wyrzuć” revealed by loot or by entering full. D-479 and D-481 were not checked.

**m-7 (within the task; the task mandates it).** `tests/sim/reference-programs.mjs:1472-1475`,
`forestLairClub` names `gear: ["club", "bandage", "bandage", "bandage"]`. The three pocket
bandages do nothing for the measured character. Only „Ucisk” uses a pocket piece, and the practice
of the maps before Las — matecznik cannot buy it: executor 16 measured 54.8 % both with the
bandages and without them. To do 5 asks for „program wzorcowy Matecznika z opatrunkami i tłukiem”,
and that wording is met. But the program lists a need that the measurement shows is no need, so a
reader takes the bandages as part of the answer to Matecznik. This is the human's item Q-26; I list
it so the cycle can cut it or carry it.

**m-8 (within the task; structure).** Some names stopped being true. The parameter `capacity` of
`sendTake` and `takeTrip` (`src/browser/sim/trip.ts`, about line 40, whose doc now says „the
height of the character's backpack (D-64), which `capacity` gives”), the parameter `capacity` of
`combatResult` and `lastCombat` (`src/browser/sim/saved-game.ts:1186`, `:1236`) and the local
`capacity` of `CharacterRow` (`src/browser/view/maps-screen.tsx:263`) now carry the height, not
the carrying capacity. The docs say so. The names mislead a reader of the call alone, at the very
place where D-64 now separates the two words. The function and file size rule
(`guidelines/coding.md` `### Size of a function and a file`) does not reach this, so it is Minor
(WAY-363).

**m-9 (OUTSIDE the task; executor 7's observation, graded here).** In `tests/sim/saved-game.test.mjs`,
the base's crafted entries „game minutes by action with Załóż below 0 / fractional, Wytwórz below
0, Opatrz fractional” are refused by the sum check of `record()`, not by the count check they
name. So these entries do not show that check alone. The tests come from before this change, and
this change does not alter them.

## Declined to judge

- `src/browser/sim/saved-game.ts:418-419`: the load reads the trait `carryingCapacity` as any count,
  so a crafted document can raise the height of a backpack without bound. This is the base's
  behaviour, which the change neither adds nor alters. D-64 fixes the capacity at 15, and the load
  does not compare it with that value. Outside the task.
- The card of Pustkowie — legowisko does not name „Podmuch” (Slice 13's walk, case 8). Neither the
  task nor D-327 asks a card to name what a wall asks for. To do 4 asks for a comment in the data,
  and `src/browser/sim/data/maps.ts` has one. This is the human's item, outside what the task
  requires.

## Checks against the task

- To do 1. The instrument builds the character from every map before it in the order of the data
  rows: `ladder`, `mapsBefore`, `summariesBefore` and `candidatesOf(solvedOf(before))` in
  `balance/progression.mjs`. It buys the named passive branches in one pass with the action
  branches, in the order of the data, rank by rank (`skillsFor`, `balance/character.mjs`). It puts
  the named gear on from the stock with `putOnPiece` and adds nothing the stock lacks
  (`wornFromStock`). A candidate's stock runs keep the measured map's practice (`stockOnMap`,
  `fedAttempt`). The height acts wherever the capacity acted: gathering (`gathering.ts:89,96`),
  send (`game.ts:355`), loop (`loop.ts:83`), judging (`judging.ts:84`), completion (`trip.ts:122`),
  loot (`loot.ts:35`), the „Zbierz” refusal (`program.ts:574`), the load (`saved-game.ts:1495,
  1582, 1632`), the instrument (`balance/engine.mjs:219`) and the views (`body-row.ts:328`,
  `end-window.tsx:113`, `run-header.tsx:76`, `maps-screen.tsx:263`). No read of
  `traits.carryingCapacity` as the height remains: a search of `src` and `balance` finds only
  `character.ts:39` and the load's reading of the trait. Met.
- To do 2. The ninth slot `back` „Plecy” is last, and only `hideCarrier` „nosidło ze skóry” fits
  it. The carrier is counted, `carries: { pieces: 5 }`, made from 2 × `wolfHide` and 1 × `rope` in
  20 minutes, grows `toolmaking`, and is revealed by a beaten wolf. It has its tile on the screen
  Postać and is in the saved game of version 19. Met.
- To do 3. `drop` comes right after `patrol`, takes 1 minute, targets every item through `keeping`,
  takes the first piece, and the piece goes nowhere. Without a piece the rule is refused with
  „brakuje 1 × {rzecz}”. `backpackFull` is read every minute from the run after the minute, not in
  the minute of a death. Met.
- To do 4. The three walls stand where D-466 puts them (checked against the rule's text: each
  opener opened no map before). Each is solvable and harder on seeds 1-500 (executor 17's ladder).
  I reproduced Las — wyręb, the thinnest case: 98.8 % against 99.2 %. Comparisons are reported, not
  tuned to. Met.
- To do 5 and 6. Matecznik has cap 0 and the gear enters. The bear stays at 70 / 12. D-438 loses
  its exception paragraph and the clause. Met, apart from m-7.
- To do 7 and 8. Martwa strefa and Pustkowie were measured. Pustkowie's streak changed from 196 to
  480 under 10.1 a; executor 17 tried shorter streaks (300, 360 and 420) first, and they did not
  pass. Each changed number is listed with the check that required it (executor-17 report, „Each
  changed number of a map already in the game”). Met.
- To do 9 falls to the orchestrator.
- Settlements rows 1-11. They are recorded in D-438, D-448, D-468, D-477, D-456, D-64, D-481, D-455,
  the new D-484 and D-121, and in the data rows of `items.ts`, `maps.ts` and `creatures.ts`. Met.
- Walks taken over (WAY-406). Slice 20 walked the slot left by Slice 6 (cases 1-14, including
  „Plecak 0/20” after a send). Slice 21 walked „Wejdzie”, which Slice 6 saw fail, and gave reasons
  for cases 4 and 5. Slice 25 left the case „a gathering and Wyrzuć end in one reading” unchecked,
  with its reason; the Slice 24 test holds that case. No requirement is left without a case or a
  reason.
- Slice 6's side observation, the framed trash-can mark among the trees after „Odkryto: Wyrzuć.”:
  this is the plaque of a discovery coming out of the forest, which the scene draws for every
  discovered action (`src/browser/view/scene-picture.ts:59`, `:316-327`). It is behaviour the game
  already had, now with the new icon. No finding.
- Trust boundaries. For `src/browser/sim/saved-game.ts`, I re-read the new refusal (`:1494-1498`),
  the gear slot check (`:708-721`) and `record()` (`:1632`). A mutation that removes the run
  backpack's refusal of the height makes „a crafted document of the current version is refused
  whole as shape” fail (exit 1, 1 of 67). For `assets/icons/**`, the two files are ASCII-only,
  `svg` and `path` alone, and unchanged since review-2 verified them against their downloads;
  `test_icon_file_content.py` and `test_icon_credits.py` pass.
- Changed invariant tests, named as section 2 asks: `tests/invariants/test_icon_credits.py`,
  `test_content_identifiers.py`, `test_map_run_tiles.py`, `test_program_closed_lists.py`,
  `test_exploring_reveal.py`, `test_minute_span_split.py`, `test_simulation_inputs.py` and
  `test_walk_target.py`. Each changed for a cause in the data that its executor names. I read the
  diffs of the last four: a seed or moment moved, a control widened to more moments, and a case
  exception removed, which strengthens it. No assertion was weakened.
- Reserved choices: no new language, library, store, login or place to run.
- Screenshot files among the commits: none (WAY-316).

## The structure of the code the change leaves

`python -B .the-way/task-cycle/change_file_sizes.py 4b5997b2… dbefd3ef…`, run in the reviewed
worktree, exit 0: 119 files changed (5 added), 90852 lines before, 94113 after, +3261. The largest
growths in product code:

- `src/browser/sim/data/maps.ts`: 553 → 631 (data rows of three walls).
- `src/browser/sim/run.ts`: 889 → 916 (the new `dropped`, 20 lines, and one case of `landUse`).
- `src/browser/sim/data/items.ts`: 570 → 598.
- `balance/progression.mjs`: 924 → 927. 159 lines went out to the new `balance/character.mjs`.
- `src/browser/sim/understanding.ts`: 679 → 687.

In the tests: `tests/sim/reference-programs.mjs` 1072 → 1476, `tests/sim/saved-game.test.mjs` 6301 →
6538, and the new `tests/balance/progression-character.test.mjs` (424) and
`tests/sim/drop.test.mjs` (277).

`npm test -- tests/quality/test_function_and_file_size.py` (the test of the invariant
function-and-file-size, not marked as an expected failure) gave exit 0 (2 tests OK) in a worktree
of the base and in one of the head, so the change pushed no function or file over a threshold. The
only structure finding is m-8. The re-exports of `neededBranches` and `skillsFor` from
`balance/progression.mjs` still have users (three test files).

## Checks run

| Command | Where | Exit |
|---|---|---|
| `python -B .the-way/instruction-files/check_instructions.py` | reviewed worktree | 0 (0 error, 0 warn, 120 info) |
| `python -B .the-way/task-cycle/change_file_sizes.py <base> <head>` | reviewed worktree | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | reviewed worktree | 0 (0 errors) |
| `npm test -- tests/quality/test_function_and_file_size.py` | base worktree / head worktree | 0 / 0 |
| `npm test --` each of `tests/sim/drop`, `discovery`, `data`, `saved-game`, `traits`, `trip`, `loot`, `judging`, `previous-programs`, `gear-state`, `gear-condition`, `shield` (`.test.mjs`) | head worktree | 0 each (8, 56, 66, 67, 16, 27, 13, 21, 38 tests…) |
| `npm test --` each of `tests/balance/progression`, `progression-feed`, `progression-character`, `agreement`, `threads` | head worktree | 0 each (29, 14, 9, 21, 10) |
| `npm test --` each of `tests/view/character-gear`, `icons`, `scene-picture`, `maps-screen`, `map-lines`, `catalog-lines`, `map-catalog`, `maps-record`, `end-window`, `end-window-lines`, `run-header`, `rule-editor`, `program-editor`, `gear-editor`, `gear-rule-panel`, `judging-cache-record`, `trip` | head worktree | 0 each |
| `npm test --` each of `tests/invariants/test_icon_credits.py`, `test_icon_file_content.py`, `test_simulation_type_check.py`, `test_map_run_tiles.py`, `test_content_identifiers.py`, `test_program_closed_lists.py`, `tests/agent_workflow/test_loop2_balance_skill.py`, `tests/quality/test_mutation_test_selection.py` | head worktree | 0 each |
| `npm run --silent balance -- progression --seeds 1-100 --jobs 18 --out …` (whole ladder) | head worktree | 0, 289 s. Its second table is identical, row by row, to executor 17's on seeds 1-100: Las — wyręb is „no” there (100 % against 98 %). Kept as `reports/review-whole-ladder-100.md` |
| `npm run --silent balance -- progression --maps forestClearcut --jobs 18 --out …` (seeds 1-500) | head worktree | 0, 151 s. Las — wyręb 98.8 % against Las — głębiej IV's 99.2 %, harder: yes, as executor 17 reports. Kept as `reports/review-whole-wyreb-500.md` |
| Mutation: `src/browser/sim/saved-game.ts:1496` replaced by a comment, then `npm test -- tests/sim/saved-game.test.mjs`, then the file restored with `git checkout` | head worktree | 1 (1 of 67 failed, as expected); restored |
| `cmp .claude/skills/loop2-balance/SKILL.md .agents/skills/loop2-balance/SKILL.md` | reviewed worktree | 0 (identical) |

Not run: the product's full gate, `npm test` with no file, which the handoff holds back, and the
full ladder on seeds 1-500 (8 min 44 s for executor 17), which is over the handoff's limit for a
balance run. No check command ran longer than 15 minutes; both balance runs counted on 18 threads
(`--jobs 18`) of the machine's 20.

## Reaches beyond the dispatch

- `src/browser/sim/game.ts:330-410` (`startRun`), `src/browser/sim/judging.ts:60-110`,
  `src/browser/sim/saved-game.ts:700-800, 1180-1250, 1480-1640`: the source of the gear that the
  height reads at each start, and the load at the trust boundary.
- `src/browser/view/scene-picture.ts` (a search for discovery and plaque): to judge Slice 6's side
  observation.
- `src/browser/sim/data/hints.ts` (a search): Choice C24.
- `foundations/decisions.md`: D-376 (its binding sentence: is the backpack condition capped at
  15? No, 0-50), and the Verification of D-64, D-187, D-188, D-439, D-455, D-456 and D-121 (to grade
  fix-6's list).
- Executor reports beyond those the method names, to resolve doubts: 11, 12, 14, 15-2 and 16
  (own-work checks), 17 (tuning, changed numbers, tests), and review-2 and review-7 (icon origin,
  minor findings).

## Working copies

- `.runs/review-whole/base`: a worktree of `4b5997b2`,
  with `.the-way` populated by `git submodule update --init` and `npm ci`. Removed with
  `git worktree remove --force`.
- `.runs/review-whole/head`: a worktree of `dbefd3ef`,
  set up the same way, and the place of the mutation, restored before removal. Removed with
  `git worktree remove --force`.
- `git worktree prune` was run, then the directory
  `.runs/review-whole` (logs, the decision index, both
  balance outputs) was removed whole by its full path. No remainder.
- Kept beside this report: `review-whole-ladder-100.md` and `review-whole-wyreb-500.md`, the
  outputs of the two balance runs above.
- The reviewed worktree was not changed: `git status --short` is empty.

## Unread material

Decisions read whole: 1 of the 400 in the index of my selection (D-484). The index has 101
decisions listed in full and 299 by heading alone. It was written by `decision_index.py` with
sections Maps, Gathering/campfire/backpack, Discovery, Trip plan/chest/items, Balance measurement,
Gear of a character, and Items kept piece by piece; with `--decision` for every decision of
*Decisions in play* and those that altered tests quote; and with `--part` simulation, browser-view
and balance-tools.

- I ran through the 299 headings.
- Of the 101 listed in full, I did not read the index's full text. Instead I read what the change
  does to each decision it writes, in the word diff of `foundations/decisions.md`: the changed
  sentences of D-438, D-448, D-468, D-477, D-466, D-64, D-187, D-188, D-121, D-455, D-456, D-439,
  D-459, D-474, D-479, D-481, D-380, D-290, D-363, D-318, D-144, D-478 and D-388. For D-64, D-187,
  D-188, D-121, D-439, D-455 and D-456 I read the *Verification* whole.
- D-376: binding sentence only.
- Not read whole although they bear on the change: D-438, D-448, D-468, D-477 (only their changed
  passages and *Verification*), D-206 and D-386 (only their index lines, read in the saved-game
  check), D-58 (the claim of the comment of `slopeRidge` on insulation and „Otul” not checked
  against it), D-146 and D-425.

Guideline files:

- `guidelines/coding.md`: read whole.
- `guidelines/testing.md`: read lines 1-172 and the rows the change alters; lines 173-509 not read.
- `guidelines/styleguide-browser-view.md`: not read whole, only the diff.
- `guidelines/coding-saved-game.md` and `guidelines/coding-balance-instrument.md`: only their diff.
- `guidelines/coding-content-data.md`, `guidelines/coding-simulation-module.md`,
  `guidelines/coding-browser-module.md` and `src/browser/AGENTS.md`: not read.

Other foundation entries:

- Invariants: icon-credits and trip-transfer (their changed lines) and function-and-file-size (by
  its guideline). The other invariants of the touched parts were not read.
- Part map: read whole.
- Glossary: `wall`, only as the task quotes it.

Reports and tests:

- Executor reports: not read whole. I read 4, 6, 13, 17 (most of it), 20, 21 and 25 in their
  own-work and walk sections; 11, 12, 14, 15-2 and 16 in their own-work sections; and the rest only
  for the presence of an own-work check.
- `foundation-report.md` and `foundation-report-2.md`: not read. I judged the foundation entries
  from the diff of the foundation itself.
- The test diffs of Slices 8-10, 19b and 29 (mechanical `back: null` slices): not read line by line.
  They are covered by the passing runs above.

## Searches not found or unclear

- Whether D-479 and D-481 *Verification* still say „no test holds” of a part that a test now
  holds: not searched.
- Whether the comment of `slopeRidge` (`src/browser/sim/data/maps.ts`, „„Otul” alone does not hold
  a bare body warm, while on a body in „kaftan ze skóry” … it does”) is true of D-58's cooling: not
  checked. The comparison executor 17 reports (P38 40.4 % without the tunic, P39 98.6 % with it)
  agrees with it in direction only.

## Report path

`.runs/task-cycles/sciany-drabiny/reports/review-whole-report.md`
