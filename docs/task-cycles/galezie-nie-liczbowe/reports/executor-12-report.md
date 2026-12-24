# Report: executor of Slice 12, „Ciepły posiłek”

**Status:** done with concerns

Concerns: (1) the temperature explanation on the run screen still gives the cooling without the meal and lacks the sentence of task point 3; (2) nine tests stay red, as on the base; (3) a new branch with its price and tier needs the full `progression` measurement before the merge.

## Commit and files

`7a0608a7` on `task/galezie-nie-liczbowe` (base `4d7bf35d`), not pushed.

| File | + | - |
|---|---|---|
| `src/browser/sim/body.ts` | 18 | 9 |
| `src/browser/sim/data/branch-effects.ts` | 5 | 0 |
| `src/browser/sim/data/branches-without-number.ts` | 9 | 0 |
| `src/browser/sim/data/skills.ts` | 2 | 1 |
| `src/browser/sim/landing.ts` | 18 | 0 |
| `src/browser/sim/run.ts` | 8 | 3 |
| `src/browser/sim/worn.ts` | 20 | 3 |
| `tests/sim/warm-meal.test.mjs` (new) | 230 | 0 |

`src/browser/sim/skills.ts`, named in *Change*, needed no edit: `skillBonus(skills, "warmMeal") > 0` tells whether the branch is bought.

## Checks

| Command | Exit | Result |
|---|---|---|
| `npm run build`, then `node --test --test-concurrency=2 tests/sim/warm-meal.test.mjs`, before the code | 1 | 20 tests, 14 failed (failing run of the test written first) |
| `npm run build` | 0 | |
| `node --test --test-concurrency=2 tests/sim/{warm-meal,body,clothing,otulina,eating-time}.test.mjs` | 0 | 96 of 96 |
| `node --test tests/sim/warm-meal.test.mjs`, after the quotations were fixed | 0 | 20 of 20 |
| `npm run typecheck` | 0 | |
| `python -B tests/quality/test_function_and_file_size.py` (through the queue) | 0 | 2 tests OK |
| `python -B .the-way/elements/common/foundation_check.py` | 1, then 0 | first run: two `decision:` quotations of my test did not begin a sentence of D-58; fixed; 0 errors |
| Prettier check of `tests/sim/warm-meal.test.mjs`, ESLint of `src/browser/sim` and that file | 0 | |
| Wider batch of 28 files (through the queue): tiers, deeper-branches, effect-branches, former-names, skills, data, archetypes, take-back, trip, repertoire, team, saved-game*, carried-{fields,versions,trees}, minute-span-split, made-here, campfire, catalog-food-fire, view/{character-skills,character-screen,body-row,body-row-clothing,body-row-explanation,knowledge-lines}, balance/progression-character | 1 | 563 of 572, 9 failed |

Not run: the whole gate (forbidden by the handoff), mutation testing (the reviewer's), `progression` (human's start signal).

### The nine red tests and the base

Run on a working copy of `4d7bf35d`: the same nine names fail there, so none is a new red of this slice.

- `tests/sim/data.test.mjs:812`, `:1586`, `:2078` (lists of actions, conditions, skill pairs)
- `tests/sim/deeper-branches.test.mjs:96` (order of branches)
- `tests/sim/former-names.test.mjs:346` (register; `warmMeal` must join it, as the earlier new branches must; `guidelines/coding-content-data.md` asks for it in the same change, the plan leaves it to a later slice)
- `tests/sim/skills.test.mjs:120` (thresholds; line 132 still lists `eating: [15, 40, 80, 140, 230]`), `:165`
- `tests/sim/tiers.test.mjs:153`
- `tests/view/knowledge-lines.test.mjs:63`

I compared names only, not the assertion messages; `warmMeal` and the two thresholds add to what several of these lists have to hold.

## Own-work check

Requirement taken as most likely unmet: the step of the body and the forecast agree with the task's table (the plan's *Model* note). A probe stepped a real map run (no attackers) on the four maps and four columns until the body was first chilled: `forestDeep 33 63 45 80`, `wastelandDen 31 61 42 77`, `wasteland 23 47 32 67`, `slopeRidge 17 35 23 58`, equal to the table. Exit 0.

## Walk through the running product

The change alters what a player sees. System Windows 11, headless Chromium through Playwright CLI, `npm run local` at `https://127.0.0.1:54107`, computer layout 1280 x 720; states composed with the functions of the simulation and sent by the ordinary save request.

| Case | By what | Verdict |
|---|---|---|
| „Jedzenie” at 80 practice stands at level 4, „80 / 140”, 3 points | screen of the character, tab „Umiejętności” | pass |
| „Ciepły posiłek” stands at the end of the tree under „od poziomu 4”, one rank, description as the task, no „teraz → po kupnie”; „Kup” buys it | the same screen | pass |
| A berry eaten at a burning campfire: „przy ogniu” while it burns | run screen on „Las — głębiej” | pass |
| After the fire is out, „bez ognia {n} min” counts the slower cooling (61 at minute 8 with 57 minutes of meal left, 60 at minute 9; 33 would be the bare body) | run screen | pass |
| The frame of the temperature cell stays bluish | screenshot | pass |
| „Restart” clears the meal: „bez ognia 33 min” at minute 0 | run screen | pass |
| Side observation: the explanation of temperature reads 0,06 °C a minute while the meal lasts, with no sentence about the meal | run screen, explanation open | falls short of task point 3, see below |

Console: no errors after the runs (one console error on the login card before sign-in, which the skill names as ordinary).

**What I did not check:** the phone layout (no view file changed); a map that does not cool, a fight, „Zakończ” and an earning loop in the browser (tests hold the first two, `newMapRun` and `end` give the others).

**Left uncorrected, outside this slice's *Change* and *Goal*:** task point 3 asks that the temperature explanation end with „Po ciepłym posiłku ciało jeszcze przez {n} min stygnie o 50 % wolniej.” and that its degrees per minute count the meal. `src/browser/view/body-row.ts` (about line 296) still calls `wornInsulation(character)`. `coolingTakenAway(character, run.warmMeal)` from `worn.ts` is what it needs. I do not know whether a later slice of the plan takes this; the orchestrator should check. The walk of that requirement goes with it.

### Screenshots

- ![the branch „Ciepły posiłek” bought in the tree „Jedzenie”](https://github.com/mariusznazar/screenshots/blob/8c914a6d078469cffd1cd5d61e54536d3921aa11/loop2/galezie-nie-liczbowe/slice12-warm-meal-branch.png?raw=true)
- ![the run screen with „bez ognia 55 min” after the meal (a tutorial hint covers part of it)](https://github.com/mariusznazar/screenshots/blob/8c914a6d078469cffd1cd5d61e54536d3921aa11/loop2/galezie-nie-liczbowe/slice12-warm-meal-note.png?raw=true)

Pushed to the screenshots repository, branch `loop2/galezie-nie-liczbowe` (D-418, D-419, and `ui_check.md` on a handoff that forbids a push). The task's branch was not pushed.

## Reach beyond the dispatch

- `tests/sim/{summon,clothing,otulina}.test.mjs` and `understanding-fixture.mjs`, parts: the shape of a test run.
- `src/browser/sim/{world,branch-actions,types}.ts`, `data/{items,maps}.ts`, the diffs of `9e43ff9b` and `4d7bf35d`: how the campfire burns, the food rows, how Slice 11 holds the meal.
- `tests/quality/eslint-size-rules.mjs`, `scripts/build.mjs`: how size is counted and which compiler a working copy uses.
- `.claude/skills/loop2-play/SKILL.md`, `compose-state.mjs`: for the walk.
- `a note in the author's private notes`, `git.md`: the user's rules before a script and a commit.

## Working copies

All removed: `.runs/executor-12/` (the worktree of `4d7bf35d` at `base/`, then `git worktree prune`; the probe and compose scripts; the clone of the screenshots repository; the log of the local start) and `.playwright-cli/`. The local game was stopped and the browser closed. Temporary outputs and two edit scripts stay in the session's scratch directory, `a directory on the author's computer` (outside the rule of working copies under `.runs/`, a departure from it).

## Other places that state what changed

Searched: the thresholds `15, 40, 80, 140, 230`; „worn clothing takes” / „ubranie zwalnia”; callers of `wornInsulation`, `minutesUntilChilled`, `needNotes`, `finishUse`, `Landing`, `warmMeal`.

- Changed: the comments of `body.ts`, `worn.ts`, `run.ts` in *Change*.
- Named only, outside *Change*: `src/browser/sim/data/balance.ts:30` (the comment says the cap bounds what worn clothing takes; it now bounds the meal too); `src/browser/view/body-row.ts` explanation (above); `tests/sim/skills.test.mjs:132` (thresholds); `tests/sim/data.test.mjs:965` (comment on the cap).
- Named only, foundation: the *Verification* of D-58, D-71 and D-141 in `foundations/decisions.md` say that no test holds the warm meal yet; `tests/sim/warm-meal.test.mjs` now holds most of it. Not held by a test: a meal under „Restart” in an earning loop, and the wear of clothing and the loot (D-71).
- No code taken over from elsewhere.

## Choices

- The percent and the minutes are read from `BRANCHES.warmMeal.effect`; a meal on a run stores its minutes only, as Slice 11 gave. Rejected: a second field for the percent on the run, which would need a new saved shape. Cost if wrong: a second branch with this effect kind would need the lookup changed.
- `coolingTakenAway` and `mealMinute` stand in `worn.ts`, beside the cap. Rejected: a new module for the meal. Cost if wrong: a move of two functions.
- `minutesUntilChilled` takes the meal as an optional fourth argument, none by default, as `map-card.ts` reads a new character.
- „A campfire that burns in that moment” is read after the world step of the minute: a campfire that burns out in the minute the eating ends gives no meal (D-71: burning loses its minute before the action takes effect). A test holds it.

## Notes for the merge

`AGENTS.md`: a change of tiers or prices of branches and of thresholds needs one full `progression` measurement before the merge.

**Unread material:** none. `guidelines/testing.md` was read at the ranges named.

**Searches not found or unclear:** the plan's section does not say which slice writes the explanation sentence of task point 3.
