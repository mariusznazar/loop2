# Executor 23 — Slice 23: a turn of a fight lasts one second

**Status:** done with concerns — `tests/view/scene-fight-frame.test.mjs` (in the slice's *Checks*, outside its *Change*, not named by the *Goal* as left failing) passes 35/35 on the base and fails 15 of 35 after the slice.

## Commits and files

Base `91352a38a`; commit `280c1641b` (author: the repository owner), tree clean, not pushed.

- `src/browser/view/fight-time.ts` (new, +78)
- `src/browser/view/scene-fight-plan.ts` (75 lines changed)
- `guidelines/coding-browser-module.md` (+1, the row of `fight-time.ts`)
- `tests/view/scene-fight-plan.test.mjs` (259 changed)
- `tests/view/scene-fight-plan-changes.test.mjs` (252 changed)
- Total +408 / -257.

## The concern: `scene-fight-frame.test.mjs`

- Command: `node --test --test-concurrency=2 tests/view/scene-fight-frame.test.mjs` (through `heavy.py`, after `npm run build`).
- Base `91352a38a`: exit 0, 35 pass, 0 fail. After the slice: exit 1, 15 fail (that run also held the two plan test files: 91 tests, 76 pass, all 15 failures are of the frame file).
- Cause: the file is written for turns that divide the time of the fight ("one turn at 1x runs in until 300 and ends at 5000, so its two steps begin at 4200 and 4600"), which the *Goal* replaces.
- Probe: after the build, `TURN_MS = 1000` in `dist/browser/view/fight-time.js` replaced by `4700` (a single turn then lies at 300-5000, as before), the same test run: 32 pass, 3 fail; restored to 1000 afterwards (the next build overwrote `dist` too). The 3 are "a flinch with less time than its length…", "the halves lie through the rest of the turn…" and "a sign stands from the action…": each states in its comments or times turns of 800, 5000 or 1000 ms got by dividing `leftMs`. So the 15 are timing expectations; this is an inference for the 3, read from their code, not proven by a passing run.
- The plan's Slice 23 names it neither as left failing nor as its own to change. The orchestrator decides which slice repairs it.
- The five files and `scene-memory-fight.test.mjs` that the *Goal* announces as failing were not run.

## Checks

| Check | Exit |
| --- | --- |
| red run before the code, stub `fight-time.ts`: `node --test … tests/view/scene-fight-plan.test.mjs` | 1 (27 tests, 20 fail on assertions) |
| `npm run build` | 0 |
| `node --test … scene-fight-plan.test.mjs scene-fight-plan-changes.test.mjs` | 0 (56/56) |
| `scene-fight-frame.test.mjs` | 1 (above) |
| `python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"` | 0 |
| `npx eslint` on the four source and test files; `prettier --check` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 1: 9 errors (quotes). One was mine (`scene-fight-plan.test.mjs:121`), fixed before the commit; a recount then showed none in my files, and that test file passed again (exit 0). The other 8 are in files I did not touch: `tests/sim/saved-game-spells.test.mjs:932`, `tests/view/chronicle-game.test.mjs:287`, `gear-words.test.mjs:97`, `program-editor.test.mjs:1271`, `scene-timeline-fight.test.mjs:271`, `spell-trees.test.mjs:125`, `tabs-area.test.mjs:562` and `:617`. Only the timeline one is a file a later slice of this list owns by the *Goal*; the others are the same kind of quote finding, not checked on the base. |

The red run of the changes file was not made on its own before the code; its expectations were written from the *Goal* by hand before the code.

No full suite, no long measurement.

## Own-work check

Requirement most likely missed: "a change of the pace takes back no turn" with fixed turn lengths. Check: cases "a pace changed again and again plays each blow once and to its end", "a blow under way when the pace grows/falls…", and the `turnAdvanced` case at another pace. All pass.

## Walk

None: the section leaves the walk to Slice 25. Until Slice 24 slows the clock, a long fight is cut off at its end on the screen, as the *Goal* says.

## What the later slices read from `fight-time.ts`

`turnMs(pace)`, `runInMs(pace)`, `TurnShown = { turn, share }`, `ATTACK_SHOWN`, `needMs(shown, turns, pace)`, `clockRate(leftMs, neededMs)`, `turnEntered(part, turns)`, `turnAdvanced(before, { elapsedMs, pace, turns, changed })`. The plan reads `turnMs`, `runInMs` and `turnEntered`. `needMs`, `clockRate`, `ATTACK_SHOWN` and `turnAdvanced` have no caller outside tests yet (Slice 24 / 42).

## Choices (way rejected, cost if wrong)

- `share` is pace-independent, and below 0 during the run-in (so need = `(turns - turn - share) * turnMs`). Rejected: a separate run-in field or a turn -1. Cost: a reader of `share` for a bar must clamp it at 0.
- After a load, the position is the passed part of the fight's minutes times the number of turns (`part * turns`), the run-in not counted. Rejected: the screen time a player would have watched (`part * max(fight time, need)`), which differs only where the turns need less than the fight: this way a return can replay part of a turn where watching would show the last image standing. Cost: one function and two test cases.
- `FightRead.leftMs` now serves only a fight met under way; `planFightAnew` takes `Pick<FightRead, "turns" | "pace">`. `SHORTEST_LEFT_MS` and the cap of the run-in by the time left are gone: the run-in counts in the need.
- A fight under way with no turns (map solved first, or not counted) keeps the old placing of its threat.
- `clockRate` stands in `fight-time.ts` as part of "this count". Rejected: leaving it to Slice 24.

## Test changes and their cause

Every changed expectation follows from the *Goal* (fixed turn length in place of divided time). Removed: "a fight read with less time left than the run-in takes has no turn to show" and "a reading 200 ms late leaves the scene 200 ms at 16x…" (both rested on turns bounded by the time left), replaced by "the run-in and the turns keep their own length whatever time is left". At 16x no turn is shown now (62.5 ms), so the one-turn-at-16x case is gone. Several cases use steps of 200 ms or another pace to keep the situation they test. Quotes of D-831 that used its old wording now quote the current one.

## Other places that state what changed

Searched: `divid… turns/time`, `turns divid…`, `dividedTurns`, `SHORTEST_LEFT`, the glob `scene-fight*.ts` (over tracked files without `.the-way`). Changed: the comments in my files. Named only, all outside my *Change*:

- `foundations/decisions.md:448` (D-532): "from what moment the rest divide the time that is left".
- `foundations/decisions.md:14949` (D-316): "a fight's … turns divide its time".
- `guidelines/styleguide-browser-view.md:1311` (run screen, *Plik*): lists the walk of a fight as `src/browser/view/scene-fight*.ts`, which does not cover `fight-time.ts`.
- `tests/view/scene-timeline-fight.test.mjs:4` and `:320`, `tests/view/scene-fight-clothes.test.mjs:3`: comments of tests Slice 25 owns.

## Reaches beyond the dispatch

- `.runs/task-cycles/walka-z-zapowiedzia/task.md` lines 1-15: which description binds.
- `src/browser/view/scene-memory.ts` lines 480-620 and `tests/view/scene-fight-frame.test.mjs` (lines 1-80 and the three cases above): how the plan is called and why the frame tests fail.
- A search of `plan.md` for the module's name (one line of the slice's *Change* and of the neighbouring one shown).

## Working copies

`.runs/executor-23/` held two edit scripts, logs and a worktree of the base at `.runs/executor-23/base` (with its own `npm ci`). The worktree was removed with `git worktree remove --force` and `git worktree prune`; the directory is removed.

## Unread material

none. `guidelines/styleguide-browser-view.md` (in pages), `coding.md`, `coding-browser-module.md`, `testing.md`, `src/browser/AGENTS.md`, D-830 and D-831 were read whole.

## Searches not found or unclear

- The handoff and the plan name `foundations` entries by row only; the decision log is `foundations/decisions.md`, not `decision_log.md` (my own wrong first guess).
- The *Checks* hold `scene-fight-frame.test.mjs` while the *Goal* does not list it as failing and *Change* does not hold it.

## Addition: `scene-fight-frame.test.mjs` repaired (orchestrator's message)

The orchestrator said no later slice changes the file and sent this slice back to it. **It replaces "The concern" above and the status: done.** Commit `3f68d6113`, that file alone.

- Run after `npm run build`: `node --test --test-concurrency=2 tests/view/scene-fight-frame.test.mjs` exit 0, 35/35. `eslint` 0, `prettier` unchanged. `foundation_check.py` exit 1 with no finding in this file.
- Product unchanged: no failure showed the product wrong.
- Times moved to a turn of 1000 ms (one turn ends at 1300, two steps of 400 ms begin at 500 and 900, where it was 5000, 4200, 4600). What each case holds stays. Where the setup had to change:
  - "a fight runs in, stands and then both sides threaten": steps of 300 ms, so that 500 ms is still 200 ms into the threat.
  - "the wolf stands until a blow, a kick and a throw hit it…": the blow stands alone in its turn. After a bite, a turn of 1000 ms has no room for the whole flinch of a strike or a throw, and D-831 then shortens the answer. The assertion that the bite's step is 500 ms long left this case; "the bite lands 100 ms into its step" holds it.
  - "a flinch with less time than its length…": the shortage comes from a fall of 550 ms in place of a turn of 800 ms, with the same times and images.
- Worth knowing for the look of the game, within D-831 and not changed: at 1x, after a bite of the wolf, the flinch is cut for a strike (350 of 400 ms) and a throw (150 of 400 ms). These two numbers are worked out from the movement lengths `fightTurns` gives ([500, 400] and [500, 450]), not observed in a test.
- Working copy: `.runs/executor-23/` again for an edit script and logs; removed.
