FAIL 68c9f7d204252107ccc81a83990e83419fec7aba

Review of the whole change, range `152fb7732df93d658ff86a6d746de1bdba01a69f..68c9f7d204252107ccc81a83990e83419fec7aba`. One author, no plan, so no finding is tied to a slice.

The earlier versions of this report said `PASS`. Reading the decisions whole brought the Important finding below, which I had missed. It concerns the head reviewed here. The later commit `73dd123c6`, outside my range, already names both parts as unchecked, so as far as I can see nothing is left to fix for it on the branch.

## Findings

### Critical

none

### Important

1. **D-58 and D-120 do not say that nothing checks the step onto another tile.** Within the task; blocking on this head.
   - Place: `foundations/decisions.md`, *Verification* of D-120 (`none`) and of D-58 (names the furnace alone).
   - What is wrong: the change writes "On a journey the body is cooled by the temperature of the tile on which the character stands" and "On a journey the skills of the land in which the character stands are suppressed". The tests in `tests/sim/surroundings.test.mjs` hold what one given tile answers. No invariant and no test holds that a run going on follows the character to the next tile, and neither entry says so.
   - Why it matters: *Questions to settle*, question 3, rightly puts that test in plan task 2, but until then a reader of D-120 takes the whole sentence as checked. WAY-419 grades a part with no invariant, no test and no such mention as Important. A mention in *Verification* is enough; no test is due now.
   - Evidence: the probe below. With the recompute by place taken out of `passMinutes`, 31 of 40 spells started where they are suppressed, against the sentence of D-120. The mutants at that recompute (`game.ts:796`) and at its like in `fault-marks.ts` survived the tests. The only test that stands a character on a tile of a journey is `surroundings.test.mjs`, and it steps nowhere.
   - My earlier error: I had listed this gap under *Declined to judge* as deferred by the task, and wrote `none` under *Parts neither checked nor named*.

### Minor

1. **A test still hands the name of a map where the function now takes the list of suppressed skills.** Within the task.
   - Place: `tests/sim/carried-decisions.test.mjs:289-295`, `programOf(started, way.program(started), ALA, ready.character.skills, MAP)` with `MAP = "forestDeep"` (line 27).
   - What is wrong: the fifth argument of `programOf` is now `readonly SkillId[]`. The test passes only because `"forestDeep".includes(skill)` is false for every skill, so nothing is suppressed, which happens to be right for that map. The author's second commit corrected two such callers and missed this one.
   - Why it matters: with a map that suppresses skills the test would silently judge an unsuppressed program. Nothing is wrong today. The fix is `suppressedOn(MAP)` or no argument.
   - Evidence: a scan of every call in `tests/` and `balance/` of the functions whose parameter changed; this is the only stale argument it found. Callers that leave the argument out get "nothing suppressed", as before.

2. **Three comments about a going run still say that the map suppresses the skill.** Within the task.
   - Places: `src/browser/sim/understanding.ts:576` (`SUPPRESSED_ON_MAP`), `src/browser/sim/understanding.ts:605-606` (`CAUSES`), `src/browser/view/rule-picks.ts:236-237` (`actionCells`).
   - What is wrong: they speak of "the map of the map run", while the code under them now asks for the place where the character stands. The change reworded the same sentence elsewhere. The author's report leaves the comments of `understanding.ts` as "a map before a run", which is true of `couldEver*` and not of these two.
   - Why it matters: plan task 2 will read them as the rule. No behaviour depends on them.

3. **The *Verification* of D-791 still says that no test checks the turns that „szron” takes.** Within the task.
   - Place: `foundations/decisions.md`, D-791, *Verification*.
   - What is wrong: the new test in `tests/sim/suppression-effects.test.mjs` ("a craftsman's club with „szron” takes no turn of the wolf on Martwa strefa and one on Las …") asserts the lost turn on Las, so the first item of that list is now at least partly held. The author's report says the entry was left as it is. The other two items stay true.
   - Why it matters: a later reviewer checks by hand what a test already holds. The entry's binding sentences agree with the code.

4. **D-387 still gives the cooling by the map's temperature alone.** Out of scope: the task records its settlements in D-58 and D-120 only and leaves the like sentence of D-71 unchanged.
   - Place: `foundations/decisions.md`, D-387: "d is the degrees by which its map's ambient temperature lies below 20 °C (D-58)".
   - What is wrong: on a journey the temperature is the tile's, as D-58 now says and `coolingIn` computes.
   - Why it matters: nothing today, since nobody walks a journey yet; plan task 2 should take D-387 together with D-71.

## The task, point by point

- **One common point (To do 1):** met. `src/browser/sim/surroundings.ts` answers for a map from its data and for a tile from the tile's temperature and `LANDS[land].suppresses`.
- **Every rule of a going run (To do 2):** met. I repeated the search in `src/` and `balance/` for `suppressedOn`, `skillsOn`, `suppresses`, `ambientTemperature`, `mapCooling`, `powerOf`, `backpackCap`, `backpackRoom`. The remaining reads by a map's name are `suppressedOn` before a run, in the loop, the judging, the instrument and at „Restart”; `map-lines.ts` for the page of the map; and `couldEver*`, called only by `send-lines.ts` and `unusable-rules.ts`. All are places of point 4.
- **Nothing remembered for a whole run (To do 3):** met, by reading and by a probe of my own (below).
- **Before the run the map is asked (To do 4):** met.
- **Settlements 1 and 2:** stand in D-58 and D-120 with the meaning of the task; *Rejected* says what was weighed is unknown, which is true to the task. Each has a test with its `decision:` line, which I opened: it holds the sentence.
- **The two tests the criteria ask for:** present, with expected values written by hand.
- **Save version and shape, words on the screen:** no change in `saved-game.ts` or in any string of the diff.
- **The comparison of runs:** I read the script and its results and did not run it again. It compares the whole state and all events; the settings are equal on both sides; it plays the enchanted programs with enchantments and the programs with spells on `deadZone` and `wastelandHush`. The probe of sensitivity breaks the temperature and the suppression separately. 219 pairs, 109,500 runs a side, 0 differ. That the compared build equals the committed one but for a comment is the author's word.
- **Invariants:** no test of an invariant was changed.
- **Reserved choice, trust boundary, irreversible operation, code written for a test:** none found.
- **The author's judgment that no behaviour a user sees changes, so no walk:** agrees with the change.

## Structure of the code

`change_file_sizes.py`: the largest growths are `fault-marks.ts` 317 to 333, `loop.ts` 855 to 862, `body.ts` 362 to 368; `skills.ts` fell from 401 to 381; the new file has 69 lines. The rule of size names no function or file on the head, so the base was not run. No code was moved because of the threshold. I found no code left without a user and no second copy; the search for a character's archetype, which stood twice, is now one function (`archetypeInTeam`).

## Declined to judge

- That no committed test holds the recomputes after a change of place (`game.ts:796`, `fault-marks.ts:131` and `:242`): *Questions to settle*, question 3, puts the test of a crossing in plan task 2. My probe below shows that the one in `game.ts` works. That the entries do not name the gap is the Important finding above.
- D-71 still says that the body cools "by the map's ambient temperature": the task says D-71 stays unchanged.
- „wygaszone na tej mapie” and „tu” on a journey: *Out of scope*, plan task 4.
- The attackers, resources, minutes of a step and the bring list read by the map's name: *Out of scope*.
- The description of the request (the addresses of the two measurements, the list of places): the request does not exist yet.

**Parts neither checked nor named:** in D-58, that the cooling of a journey going on changes with the step onto another tile; in D-120, that what is suppressed changes with the step into another land (the Important finding)

**Checks the product gives this review:**
- Mutation testing (`guidelines/testing.md`, "Mutation testing"): run, 2 min 2 s, 90 mutants, 66 killed, 23 survived, 1 not covered. Scope: all of `surroundings.ts` and the changed statements of `game.ts`, `fault-marks.ts`, `enchanting.ts`, `character.ts`, `understanding.ts`. Not in the scope: the callers that only hand the value on, and `body.ts`. The survivors:
  - `surroundings.ts` and `enchanting.ts`: none.
  - The recompute by place in `game.ts:796` and `fault-marks.ts:131`, `:242`: the gap deferred by question 3. The mutant that always recomputes gives the same result and only costs time.
  - `game.ts:793` and the `found` half of `:796`, `fault-marks.ts:240-241`: conditions that stood before the change, about discoveries and edits of the program; the test files of discoveries were not among those given.
  - `fault-marks.ts:130-133`: the remembered search. Never reusing it is equivalent; the parts for the character's skills and the run stood before the change.
  - `character.ts:127`, `understanding.ts:234` (`every` to `some`), `understanding.ts:448` (any character of the team): logic that stood before the change; not worth an assertion in this task.
  - `character.ts:128`, not covered: the camp's call with no list; the files given hold no camp.
- The comparison of each test with the rules of `guidelines/testing.md`, the whole file: done; finding 1. The part read last brought no further finding: the new file `tests/sim/surroundings.test.mjs` is a Node test of the built game, tracked by git and inside the patterns of the gate and of the mutation tool, so it is entered nowhere by hand; it is a unit test by its resources, with values written out in the cases and the game's real generator with an explicit seed.
- The full run before the merge: not run by me; that file makes it the run on GitHub at the request.
- The review of changes to workflow, compose and boundary files: not due, none is changed.

## Checks run

| Check | Result |
|---|---|
| `git rev-parse HEAD` | the head given |
| `git -C .the-way rev-parse HEAD` against the gitlink | the same commit |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0 |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0 |
| `python -B .the-way/task-cycle/change_file_sizes.py 152fb7732 68c9f7d20` | numbers above |
| `node scripts/build.mjs`, in a worktree of the head | exit 0 |
| `python -B -m unittest tests.quality.test_function_and_file_size`, there | OK, 2 tests |
| `node --test --test-concurrency=2` on 21 named files of `tests/sim` and `tests/view`, there | exit 0, 329 pass |
| StrykerJS as above, through `heavy.py`, `--concurrency 2` | exit 0 |
| Probe of a change of place | below |

**Probe** (`reports/review-whole-place-probe.mjs`). In a copy of the build, `suppressedHere` began with `if (at?.character?.at) return (at.character.at.q % 2 !== 0) ? MAPS.deadZone.suppresses : NONE;`, so every other column suppressed the skills of Martwa strefa. The script stood in `tests/sim/` of that copy and ran with `node`; 40 runs of up to 240 minutes.

| | spells started | started where suppressed | runs in which one long span differs from the same minutes one by one |
|---|---|---|---|
| the change | 40 | 0 | 0 of 40 |
| `suppressed !== before` taken out of `passMinutes` | 40 | 31 | 40 of 40 |

The whole state was compared, the fault entries included; the program of the probe raises no fault that the place changes, so the key of the fault search was checked by reading alone.

**Could not run or not run:** the full `npm test` and the rest of `tests/quality` (CI's); the comparison of runs again (held back by the handoff); the two `progression --full` (the orchestrator's); no browser, since nothing visible changes.

**Longer than 15 minutes:** none.

## Reaches beyond the dispatch

- `.claude/skills/loop2-balance/SKILL.md`, the section "A rebuild of the simulation", in part: to compare the proof with the rule.
- The user's `scripts.md` and `git.md`, shown by a hook before the first script and the first worktree.
- The head of `heavy.py`, to run the queue.

## Working copies

For this last reading, `review-whole\head` (a worktree of `68c9f7d20`) and the pieces of the index stood in the same directory; both are removed.

All under `.runs\review-whole\`: `head` (a worktree of the head with its own `npm ci`) and `probe` (a copy of `dist`, `balance` and `tests/sim`). The worktree was removed with `git worktree remove --force` and `git worktree prune`, then the directory was deleted. Nothing stayed.

## Unread material

The index of my selection, made again on `68c9f7d20` with the same switches, holds 643 decisions: 97 with their binding sentences and 546 by heading alone. I read the whole index, in pieces, every piece. Of its decisions I read 48 whole, with *Rationale* and *Rejected*: D-18, D-24, D-58, D-64, D-71, D-118, D-119, D-120, D-126, D-127, D-131, D-136, D-142, D-144, D-187, D-196, D-200, D-212, D-289, D-300, D-305, D-308, D-310, D-311, D-327, D-329, D-333, D-337, D-387, D-439, D-450, D-467, D-491, D-496, D-560, D-772, D-791, D-930, D-954, D-1020, D-1023, D-1029, D-1160, D-1161, D-1162, D-1164, D-1165, D-1340. They are those the task names or the change writes, those cited by a line `decision:` in the tests it alters, those I had read in part, and those whose question points to the change.

Decisions that bear on the change and stayed unread: none that I know of. The other 595 I know from the index alone.

Not read whole, of the rest of my selection:
- The invariants of the touched parts: the list of their names, and 6 whole (`journey-tiles`, `simulation-inputs`, `simulation-import-cycles`, `function-and-file-size`, `over-limit-game-state`, `instrument-game-agreement`).
- `guidelines/styleguide-browser-view.md` (160 KB): not read. The change of the view hands other arguments and alters no element, style, word or state.

Read whole: `guidelines/testing.md`, `guidelines/coding.md`, `guidelines/coding-simulation-module.md`, `guidelines/coding-browser-module.md` and `guidelines/coding-balance-instrument.md`. The lines of `testing.md` missing from the first version of this report (the end of "Test files in the gate" and the start of "Recipes") were read afterwards, at the orchestrator's request.

## Searches not found or unclear

none
