# Author report — `zasady-z-kafelka`

**Status:** done

**Commits** on `task/zasady-z-kafelka`, base `152fb7732`:
- `68a3c3088` refactor: ask one point what the place where the character stands does to it (code, tests, foundation, guideline row)
- `68c9f7d20` test: hand the suppressed skills to two callers in the tests

## What was made

`src/browser/sim/surroundings.ts` is the one common point. `surroundingsHere` gives the ambient temperature and the suppressed skills of the place where the character stands: of a map its data, of a tile of a journey the temperature of the tile and exactly the skills of its land. `suppressedHere` and `skillsHere` stand on it. `suppressedOn(mapId)` in the same file asks a map for a character that is not on it yet.

- The rules of a going run and the run screen ask the common point.
- The list of rules the character can carry out is made anew in `passMinutes` (`game.ts`) after a change of what is suppressed, before the pick of the same minute. The remembered search of rule faults is keyed by the suppressed skills too.
- The map is still asked, through `suppressedOn`: map page and `couldEver*` (`understanding.ts`), send card, things for the way, waiting, start, loop, judging, the instrument, and „Restart” (`run-header.tsx`, `end-window.tsx`). `map-lines.ts` reads the map's data directly, as before.
- `SAVED_GAME_VERSION` stays 48, `saved-game.ts` is unchanged, no screen text changed.

No caller hands in a journey tile yet: the walk on the journey world and the border-crossing test are plan task 2, as the answer to question 3 says.

## Files (added/removed)

New: `src/browser/sim/surroundings.ts` 69/0, `tests/sim/surroundings.test.mjs` 113/0.

`balance/engine.mjs` 4/2, `foundations/decisions.md` 10/14, `guidelines/coding-simulation-module.md` 1/0.

`src/browser/sim/`: activity-start 4/8, body 28/22, branch-actions 4/3, character 9/9, combat 6/5, cooking 4/3, enchanting 18/16, extraction 14/11, fault-marks 35/19, furnace 9/7, game 19/18, gathering 7/3, judging 3/2, landing 4/3, loop 10/3, loot 3/3, program 10/11, revealing-events 2/1, rule-conditions 5/8, rule-faults 7/6, run-readouts 2/1, run 9/5, skills 2/22, trip 2/1, understanding 49/42, unusable-rules 10/4, waited-things 2/1, waiting-loop 2/1.

`src/browser/view/`: backpack-badges 8/5, body-row-cells 4/4, body-row 18/17, end-window 2/1, gear-lines 18/14, item-target-pick 7/12, program-editor 9/14, rule-picks 4/3, run-header 2/1, run-screen 4/1, send-card 2/1, waiting-lines 2/1, world-area 3/2.

`tests/sim/`: action-targets 1/1, branch-condition 8/1, condition-tree 1/1, craftsman-first-maps 2/1, data 4/1, extraction 1/6, gear-wear 1/1, gone-parts 1/1, great-renewal 7/3, places 8/3, rule-faults-reference 4/3, spells-actions 1/1, strong-back 21/6, suppression-effects 33/3, suppression-reasons 15/11, suppression 5/2, throw 6/2. `tests/view/`: gear-words 8/5, item-badges 2/1, scene-frost-contrast 2/2. The changed older tests only hand over other arguments; what they expect did not change.

## Comparison: same runs give the same result

Files in this directory: `compare-runs.mjs` (script), `compare-result.json` (input list and result of each program and map), `compare-sensitivity.sh` and `compare-sensitivity.txt` (the probe).

Command: `node compare-runs.mjs --base <checkout of 152fb7732> --change <checkout of the change> --seeds 1-500 --workers 8 --out compare-result.json`, exit 0. Each checkout needs `npm ci` and `node scripts/build.mjs`.

| | |
|---|---|
| Programs | 77: the 74 reference programs and 3 of the script |
| Maps | 33 |
| Pairs of program and map | 219 |
| Seeds | 1–500 on each pair |
| Runs | 109,500 a side (45,977,589 game minutes; 23,009 solved, 85,983 deaths, 508 at the cap of 4,000 minutes) |
| Events compared | 26,090,226 a side |
| Runs that differ | **0** |

What is compared, value by value: the whole game state at the end of each run and, beyond what the task asks, every event of the run in order. Settings are the same on both sides: archetype, gear, branches at their highest rank, enchantments and chest of the program's needs. Programs that use a suppressed skill or an enchanted thing also played `deadZone` (74 pairs) and `wastelandHush` (73 pairs); nearly all do, since „Otul” is a spell.

The side of the change was a copy of the build made before the last edits. After them I rebuilt and compared the two `dist/`: the only file that differs is `view/rule-picks.js`, by one comment. The simulation compared is the one committed.

**Sensitivity probe**, 90 runs each (6 programs, seeds 1–5):

| Broken in the copy | Runs that differ |
|---|---|
| nothing | 0 |
| temperature one degree lower | 56 |
| no skill suppressed | 35 |
| only the powers of enchanted things not suppressed | 15 |

**Finding about the reference programs.** My first version compared the end state alone and played the reference programs alone. It did not notice the last break (0 of 220 runs). The sword beats a wolf at its first blow, so its power never acts, and the club of `forestLairFlameClub` strikes no wolf on Martwa strefa. So the enchanted reference programs cannot prove that part of the acceptance criteria. I added the events and three small programs that strike with a club of „płomyk”, „żar” and „szron” and wear a warm tunic, on `deadZone`, `wastelandHush` and `forestHunt`; all 15 differing runs above are theirs. No map that suppresses enchanting is cold, so „ciepło” there is held by the existing test in `suppression-effects.test.mjs` and not by the comparison.

## Checks

| Check | Result |
|---|---|
| `git -C .the-way rev-parse HEAD` against the gitlink | the same commit |
| all node tests of `tests/sim`, `tests/view`, `tests/balance` and the root, two processes, through `heavy.py` | first run stopped by me with over 100 failures in `tests/balance`; second run **exit 1**, 10,058 tests, 2 failed |
| `npm test -- <file>` after the fix: `suppression`, `gear-words`, `surroundings`, `suppression-effects`, `item-badges` | exit 0 each; 11, 12, 6, 20, 22 pass |
| `python -m unittest tests.quality.test_function_and_file_size tests.quality.test_guideline_tables` | OK, 4 tests |
| ESLint and Prettier on the changed code files | exit 0 |
| `node scripts/build.mjs --check` and `node scripts/build.mjs` | exit 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 errors, 0 warnings |

- **The first run's failures** were a defect of my code: the instrument's „Wynieś” calls the loot without a map name, and `suppressedHere` took that for a map. Corrected in `surroundings.ts`; the second run had none of them.
- **The two failures of the second run** (`suppression.test.mjs`, `gear-words.test.mjs`) were tests calling a function by its old arguments. I corrected the tests and ran those files, not the whole batch again.
- **New tests seen failing** on deliberate breaks of the build: powers not suppressed (3 tests fail, the new „szron”/„żar” test among them), a tile suppressing a map's skills or none (2), one temperature for a land (1), the handed map ignored (1), no place given (1). The precondition test was not broken on purpose.
- **Recompute after a change of place**, by a throwaway probe on a copy of the build in which every other column of tiles suppressed the skills of Martwa strefa: 160 starts of „Otul”, 0 of them where it is suppressed; with the recompute taken out, 51 of 90 stood where it is suppressed. For the fault search the probe showed that the remembered reach follows the place (0, 9, 9, 0 suppressed skills) and stays at 0 without the new key; it showed no fault mark on the screen changing. **No committed test holds either recompute**: that is the deferred border-crossing test.

**Not run:** the full `npm test` and the rest of `tests/quality` (CI does); the two `progression --full` measurements (the orchestrator's); no browser.

**Longer than 15 minutes:** the comparison, 36 minutes with 7.5 of them waiting for a place, runs in parallel by its `--workers`; the node tests, 43 minutes on two processes beside other work, run in parallel by `--test-concurrency`.

## Walk

The change alters no behaviour a user sees: it gives the same runs and the same words, so there is no walk and no screenshot.

## Foundation entries

- **D-58** — `row 1`. English: on a journey the body is cooled by the temperature of the tile on which the character stands. Polish: W podróży ciało chłodzi temperatura kafelka, na którym stoi postać.
- **D-120** — `row 2`. English: on a journey the skills of the land in which the character stands are suppressed, together with the power of enchanted things where that land suppresses enchanting. Polish: W podróży wyciszone są umiejętności krainy, w której stoi postać, razem z mocą zaklętych rzeczy, gdy kraina wycisza zaklinanie.

Both got a sentence of *Rationale* and, in *Rejected*, that what was weighed is unknown. *Verification* of D-120 and of D-1340 is now `none`: the part each named as unchecked is held by a new test. The meaning of D-1340 did not change. No new decision number was used.

## Places checked after the merge of `tusze-i-mieso`

- **„Opraw” (`dressing.ts`)** reads neither the temperature nor the suppressed skills itself. It gets the skills and the room of the backpack from `landing.ts`, which now asks the common point.
- **Its branches** are read through those skills, so a suppressed tree silences them as before.
- **Its fault mark** (`notBrought` in `rule-faults.ts`) reads the map's name only for the attackers of the map, which is outside this task. It stays.
- **`backpackCap` and `backpackRoom`** count in places now and take the list of suppressed skills in place of the map's name. All callers were changed, the loot and „Wynieś” (`loot.ts`, `trip.ts`) among them. `places.ts` reads neither value.
- **The task's file list** holds, with two files beside it: `src/browser/view/world-area.tsx`, which hands the list to the badges, and `balance/engine.mjs`.
- **Save version:** 48, unchanged.

## Choices

- **The common point is a set of functions that take the run itself**, since a run already names its map. Rejected: a separate object of the place carried through every function; it adds a value to keep in step with the run. Cost if wrong: small, the callers go through three functions.
- **Rules that need only the suppressed skills take the list**, in place of a map's name. Rejected: handing the place to each of them; they would then depend on maps and journeys they do not use. Cost if wrong: changed parameters.
- **The recompute compares the list of suppressed skills**, not the tile, so steps within one map cost nothing. It relies on each land and map giving the same list object each time; were it a new object each time, only time would be lost.
- **Renamed:** `mapCooling` to `coolingIn`, `suppressedActionOn` to `suppressedAction`, since they no longer take a map.
- No invariant's test was changed.

## Other places that state what changed

Searched in all tracked files outside `.the-way`: `suppressedOn`, `skillsOn`, `mapCooling`, `suppressedActionOn`; and in `src`, `balance`, `guidelines`, `.claude`, `README.md`, the glossary and the invariants: "map suppresses", "suppressed on the map", "ambient temperature".
- Changed: the table in `guidelines/coding-simulation-module.md` (row of the new file); the comment of `closedConditionReason` in `rule-picks.ts`.
- Left, still true since they speak of a map before a run or of a map's data: comments in `understanding.ts` (`couldEver*`), `map-card.ts`, `map-defs.ts`, `map-lines.ts`, `saved-game.ts`, `balance/engine.mjs`.
- Named only: D-1162 speaks of the same border and needed no change; *Verification* of D-791 was left as it is.
- The part map covers both new files by its patterns.
- Repeats: `suppressedOn` moved from `skills.ts` to the new file and `skillsOn` was replaced by `skillsHere`; no second copy stays.

## Reaches beyond the dispatch

- The user's rules `git.md` and `scripts.md`, which a hook showed before the first commit work and the first script.
- `package.json`, the TypeScript configurations, the heads of `heavy.py` and `scripts/test.py`, to run the checks.
- The whole of `.claude/skills/loop2-balance/SKILL.md`, for the section on a rebuild of the simulation.

## Working copies

All under `.runs\author\`, all removed:
- `base`, a worktree of `152fb7732` with its own `npm ci`: removed with `git worktree remove --force`, then `git worktree prune`.
- `probe`, a copy of `dist`, `balance` and `tests` for the breaks and the comparison, and the helper scripts: the directory was deleted.

A rerun of the comparison needs a new checkout of the base.

**Unread material:** `ui_check.md` and `walkthrough.md` of the change method, read in part (their first 40 and 30 lines), since no visible behaviour changes.

**Searches not found or unclear:** none
