FAIL 54460ee1ce8a3c4ef4317012112d2e0ae9ca37db

# Review of the whole change, origin/main...54460ee1c

One blocking finding (Important), 13 Minor, 2 out of scope. The game itself does what the task asks: every item of *To do* and every row of *Settlements to record* is met by the commits, except item 15 on the cook's lantern (finding 1).

## Findings

### Critical

None.

### Important (blocking)

**1. The balance instrument gives the cook a free lantern, against the task and against D-1098, which this change writes.** Slice 20, commit `edb20cf11` (the entry is of the foundation commit `449ea741d`).

- Place: `balance/craftwork.mjs:115-119` (`givenTo`), `balance/character.mjs` (`withGiven`, `rawNamedList`), `balance/stock.mjs`; `foundations/decisions.md`, D-1098; `.claude/skills/loop2-balance/SKILL.md:258-261` and its copy in `.agents`.
- What: the task, item 15, says „Kucharz dostaje latarenkę zrobioną z tego, co dały wcześniejsze mapy”. D-1098 says the instrument makes the lantern "from what the maps before the measured one gave (D-477)", and names as a violation "a lantern put into the stock with its ingredients missing". The code does that: the first lantern is given for nothing, and only a second one is made from 6 sticks and 2 fiber. The skill and three comments cite D-1098 for the opposite of what it says. D-477's *Rationale* ("the only thing given so" is the craftsman's stone) is untrue too.
- Why: the change merges a decision its own code violates, and the next agent who follows the entry will take the lantern away again, or measure on a wrong assumption. It also departs from a sentence of the task without the human having settled it.
- Evidence: `node .runs/review-whole/probe-lantern.mjs` (kept as `reports/review-whole-probe-lantern.mjs`; run it from a directory two levels under the worktree's root, after a build). It prints `given [ { item: 'lantern', count: 1 } ]` and `asked of the stock for one lantern []` on `forestDeep` and `forestCrossroads`. `reports/executor-20-report.md` names the divergence and leaves it "for the return step"; nothing has corrected it.
- Ways to fix: (a) correct D-1098 (decision, *Rationale*, *Verification*) and D-477's *Rationale* to the first lantern given as D-541 gives it in the game, and say in the request that item 15 was met another way; or (b) make the code build the first lantern from the stock. (a) agrees with the game after D-541, where the meeting leaves the cook a lantern. In both, the citations of D-1098 in the skill and the comments have to agree with it.

### Minor, within the task

2. **The *Verification* of about 39 entries says no test checks what the tests of this change now check** (`foundations/decisions.md`). D-1090 to D-1096, D-1098 and D-1006 say "No invariant and no test checks any part of this decision", while tests with `decision:` lines hold their parts. The parts on those fed, the dish or the recipe are likewise tested in D-19, D-24, D-71, D-118, D-131, D-133, D-135, D-136, D-290, D-306, D-308, D-311, D-318, D-344, D-363, D-368, D-369, D-377, D-380, D-443, D-455, D-479, D-512, D-622, D-720, D-982, D-988, D-1007, D-1023, D-1027. D-1097 names two parts that `tests/view/scene-fed.test.mjs` holds. This is the return step's work; it has not run yet. It also carries review-5 #3, review-8 #2, review-9 M-2 and review-14 #2.
3. **Headers of tests say no map holds those fed or names a recipe; Las — rozstaje does.** `tests/sim/fed.test.mjs:2-3`, `fed-condition.test.mjs:3`, `fed-goal.test.mjs:2`, `feed.test.mjs:2`, `feed-skill.test.mjs:2-3`, `map-recipe.test.mjs:2`; `tests/view/chronicle-fed.test.mjs:2`, `fed-end-window.test.mjs:2`, `fed-header.test.mjs:2`, `fed-map-lines.test.mjs:2`, `fed-row.test.mjs:2-3`, `scene-fed.test.mjs:3`, `fed-pictures.test.mjs:83`. Also `tests/sim/dishes-data.test.mjs:13` ("as no dish of the data has one yet": the mushrooms with berries have two ingredients).
4. **`tests/view/catalog-lines.test.mjs:126` says "nineteen maps of Las"** and line 129 adds that there are twenty. One comment contradicts itself; the old number should go.
5. **No test renders the row of the list of tiles with „wędrowcy”.** `src/browser/view/tile-table.tsx:73`; `tests/view/fed-terrain.test.mjs` reads the field of `tileList` alone (review-14 #1, its probe keeps showing it). The behaviour is right and was walked in slice 26.
6. **A comment that restates its lines and cites the wrong entry.** `src/browser/view/terrain-picture.ts:154`, "The places follow one order ... (D-543)" (review-14 #3).
7. **Comment lines far longer than their neighbours.** `src/browser/view/terrain-drawing.tsx:3`, `balance/character.mjs:6` and `:8`, more than 140 characters.
8. **A test title wider than the test.** `tests/sim/mushrooms-with-berries.test.mjs:251` names "its gathering", but only a cooking is run; no case shows that work at the camp reveals no recipe (review-5 #2).
9. **The first number and the unit of „Sytość wędrowców” are checked nowhere.** `tests/sim/fed-condition.test.mjs:73` quotes "with 50 at first" and reads neither; no other file under `tests/` does (review-8 #1). The data are right.
10. **No test holds that only „Nakarm” gives the event of a portion.** `src/browser/sim/run.ts:429-432`: with the condition `action.kind === "feed" && used !== left` made always true, the eight files of `tests/sim` given to Stryker pass, and I found no case elsewhere that does another action on such a map and reads the event. Eating a berry on such a map would then write „Starzec zjadł jagodę” in the chronicle. One case of „Zjedz” with those fed on the map closes it.
11. **The refusal of a map that teaches a thing that is no dish is not held by itself.** `src/browser/sim/data/map-checks.ts:75`: with that check taken out the case of `map-recipe.test.mjs` still passes, since the berry is refused by the check after it.
12. **The rule of hunger is written three times.** `src/browser/sim/fed.ts:33` (`isHungry`, not exported), `src/browser/view/fed-lines.ts:37` and `src/browser/view/scene-picture.ts:266`. Exporting `isHungry` serves all three. Likewise `tests/sim/unusable-rules.test.mjs:44` keeps its own `lanternFire` beside the one `tests/sim/reference-programs.mjs` now exports.
13. **The ore of a later cook's map would reach the craftsman.** `balance/extraction-stock.mjs:99` takes every archetype but the mage, against the sentence this change adds to D-982. No map of the cook lays ore, so nothing is wrong today; the skip belongs beside the others or in D-982 as a known gap.
14. **Two walked places have no verdict.** `reports/executor-26-report.md`, case 4: the lower part of the send card was not read on the phone. `reports/executor-24-report.md`: the report after a long absence with such a loop was left with no reason (review-24 #2).

Of the slice reviews, no longer open: review-16 #3 (`guidelines/testing.md` names `fed-pictures`), review-9 M-1, the stale "two dishes" of `saved-game-dish.test.mjs`.

### Out of scope

15. **On the phone the page grows wider than the screen with a long program name** (392 to 410 px on 360 px). The select „Program:” in the head of the program; it stands on other maps too and was there before this change (executor 26). Minor.
16. **A crafted satiety near 1e308 of those fed loads, and the next save of it is refused** (`src/browser/sim/saved-game.ts`, `fedPeople`; review-24 #1). The character's own satiety does the same; a bound belongs to both together, against D-386. Minor.

## The slices with no review of their own

1, 2, 3, 4, 6, 10, 11, 12, 13, 15, 17, 18, 19, 21, 22, 23, 25, 26: sound but for the Minor findings above. 20: finding 1. The foundation entries agree with the task and with the code but for D-1098 and the *Verification* fields. The writes of slices 1, 10, 15 and 21 into the main checkout left nothing in the range.

- Moves of slice 1 (WAY-365): each takes out a part that changes on its own, `map-checks.ts` takes its types from `map-defs.ts`, nothing is re-exported, no import runs back.
- Changed expectations of tests follow from the new map, the new dish or D-1096. None is weakened.
- Walks taken over by slice 26 (from 6, 11, 12, 13, 14, 15, 17, 18): each requirement has a case with a verdict, or a named reason, but for finding 14.
- Acceptance: the best program of the cook solves 85 % of Las — rozstaje, 38.4 % at the shared measure against 92.6 % of the map that opens it (`reports/progression-main-vs-branch.diff`). That file also shows no changed row for the other 42 maps, so the rebuilds of slices 1, 3 and 4 changed no measured result.

## Declined to judge

- The recipe comes back at a later completion after „Odkrycia” were reset, while D-1006 says "the first completion". A test holds it on purpose; whether the word "first" should go is the return step's.
- The best program lets the wanderers go hungry first and takes two lanterns. It meets the acceptance condition; whether the map plays as wished is the human's.
- „2 wędrowców”, „240 min najedzeni wędrowcy”: the words are those of the decisions.

**Parts neither checked nor named:** none

**Checks the product gives this review:**

- Mutation testing by the reviewer of the whole change: run once, on the changed statements of `fed.ts`, `map-checks.ts`, `body.ts`, `cooking.ts`, `understanding.ts`, `game.ts`, `solving.ts`, `run.ts`, `character.ts`, `camp-pick.ts`, with 8 test files, 2 processes, 1 min 33 s. 323 changes: 244 killed, 39 runtime errors, 34 survived, 6 not covered.
  - Real gaps: findings 10 and 11.
  - The checks of the asked pieces and of the furnace (`map-checks.ts:17-41`), the lines on a finished run, the streak and the events in a fight (`run.ts:583-677`), and `solving.ts:92`: code from before this change, or held by test files not given to the run (`tests/view/chronicle-fed.test.mjs` for the hunger told between two ends of an action).
  - `map-checks.ts:77-79`, `fed.ts:70-151`, the optional chains of `cooking.ts`, `game.ts:806`, `understanding.ts:978`, `run.ts:713`: no input of the data reaches the difference, or it is equivalent.
  - Not covered by the run: `landing.ts`, `conditions.ts`, `saved-game.ts`, `camp-minutes.ts`.
- Where the expected value comes from, behaviour and not implementation, a changed test with its cause: read over the whole diff of the tests; results above.
- The refusal at each trust boundary (`saved-game.ts`, `program-check.ts`, `assets/icons`, `assets/sprites`): permanent tests stand; judged in the reviews of slices 8, 9, 14, 16, 24.
- Hooks and effects of the view (`coding-browser-module.md`): the change adds no Hook and no Effect.

## Checks run

| Command | Exit | Result |
|---|---|---|
| `git rev-parse HEAD`, `git status --short` | 0 | the given head, clean, before and after |
| `git -C .the-way rev-parse HEAD` | 0 | the pinned commit 9614d4fdd |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 error, 0 warn |
| `python -B .the-way/task-cycle/change_file_sizes.py origin/main HEAD` | 0 | 176 files, 98251 to 106439 lines; largest growth of code `run.ts` 859 to 893, `understanding.ts` 1051 to 1086; `maps.ts`, `actions.ts`, `rule-fault-words.ts` got shorter |
| `python -B -m unittest tests.quality.test_function_and_file_size tests.quality.test_guideline_tables` (heavy queue, in the reviewed worktree) | 0 | 4 tests; nothing over a threshold, so no run on the base |
| `node --test --test-concurrency=2` on 12 files of those fed, the recipe, the running rule and the craftwork (heavy queue) | 0 | 139 pass, 0 fail |
| Stryker, as above (heavy queue) | 0 | as above |
| `node .runs/review-whole/probe-lantern.mjs` | 0 | finding 1 |
| `gh run view 52671591255` | 0 | the full gate on GitHub, workflow `tests`, success on this head |

Not run: `npm test` on this computer (forbidden; the run on GitHub is the gate); the browser (slice 26 walked it, and no finding needed it); the measurement of all maps (judged without it, as the handoff says; the finished run 52669198269 of `measure-progression` on `0c2e4a280` ended with success).

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

`reports/progression-main-vs-branch.diff`; the runs on GitHub; `.the-way/task-cycle/skill/return_step.md`; the reports of the slices with a review of their own, in part.

## Working copies

`.runs/review-whole/` with a worktree of the head, and `.runs/stryker/`: removed. Kept: `reports/review-whole-probe-lantern.mjs`.

**Unread material:** Of the index 22 decisions were read with their binding text whole: D-131, D-302, D-306, D-368, D-377, D-387, D-438, D-477, D-479, D-541, D-982, D-1006, D-1023, D-1090 to D-1098 (the *Rationale* and *Rejected* of D-438, D-477 and D-479 in part); of the other changed decisions, their changed sentences and *Verification*. Not read: the rest of the decisions of the parts simulation and browser-view, `foundations/invariants.md`, `guidelines/styleguide-browser-view.md` whole, the parts of `guidelines/coding.md` beyond size, comments and splitting, the long table rows of `guidelines/testing.md` and the end of `coding-saved-game.md`; the body of `tests/sim/carried-document-42.mjs`, a stored document.

**Searches not found or unclear:** `progression-main-vs-branch.diff` does not name the two measurements it compares; it equals `.runs/pomiar.diff`, beside the directories `pomiar-main` and `pomiar-branch`.
