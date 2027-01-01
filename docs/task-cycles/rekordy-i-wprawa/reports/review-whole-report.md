FAIL a0564dd5c6d976641c56df6c7d3d2604ab611451

2 blocking findings (both Important), 12 Minor, 1 out of scope.

The simulation, the strict load, the reader of older documents and the five screens do what To do 1-13 ask. What blocks is one loss of keyboard focus on the screen Postać and one false sentence in the skill `loop2-play`. Both fixes are small.

## Critical

None.

## Important

### I1. During a journey, a purchase that closes „Kup” drops the keyboard focus to the page

- **Slice:** 10, commit `0b7ebb841`.
- **Place:** `src/browser/view/character-trees.tsx`, `BranchTile`, `act` (`if (held && pressed.disabled) other.current?.focus();`).
- **What is wrong:** when „Kup” disables itself, the tile hands the focus to „Cofnij”. The change makes „Cofnij” disabled while the journey of the character goes on, and a disabled button takes no focus. The focus falls to `<body>`.
- **Why it matters:** `guidelines/styleguide-browser-view.md` binds this twice. The rule "Focus does not fall to the page" names exactly this as its bad example, and "The screen Postać" says „Gdy „Kup” albo „Cofnij” z fokusem samo się wyłącza, fokus przechodzi na drugi przycisk kafelka”. It is the usual case, not an edge: spending the last point closes „Kup”. To do 13 is what makes buying on a journey possible. Before the change „Cofnij” was always active after a purchase, so the rule held. The comment of `BranchTile` still claims the hand-over.
- **Evidence:** a temporary browser test on the built game, one character with exactly one point in „Eksploracja”, „Kup: Wprawny krok” focused and pressed with Enter. At the camp: focus on `BUTTON „Cofnij: Wprawny krok”`. On a paused journey: focus on `BODY`; the rank was bought in both. Executor 10 noted the case from reading and left it.
- **A fix has to settle:** where the focus goes when both buttons are disabled (for instance the collapser of the tree), the sentence of the styleguide for that case, and a test.

### I2. `loop2-play` says „Najdalej z powrotem” stays after a death

- **Slice:** 11, commit `bd04ce04e`.
- **Place:** `.claude/skills/loop2-play/SKILL.md:180-181` and the identical copy in `.agents/`.
- **What is wrong:** „Both are 0 for a new character and stay after „Zakończ”, „Restart” and a death.” A death that takes all the practice sets „Najdalej z powrotem” to 0. The sentence has no such qualification and nothing else in the section says it.
- **Why it matters:** the change itself writes that rule (D-1531, D-190, To do 2), and a file of the change restates it more broadly than it is. An agent that checks the game by this skill would take the zeroed record for a fault, or a record wrongly kept for correct.
- **Evidence:** D-1531; `tests/sim/journey-practice.test.mjs`, „a death of a … that takes all practice zeroes „Najdalej z powrotem” alone”, passes; a search of the skill for „takes all”, „resurrection” and „Najdalej z powrotem” finds no mention of the zeroing.

## Minor (all inside the task)

1. `.claude/skills/loop2-play/SKILL.md:208-209` (and the `.agents` copy): „A journey that has already ended cannot be composed, since the load refuses its shape” is not true as written. Executor 7 composed two returned journeys (its cases B and C) that loaded, and `tests/sim/saved-game-records.test.mjs` and `tests/view/journey-end-window.test.mjs` save and load ended ones. The load refuses only ends whose fields disagree. Slice 11. Worth correcting together with I2.
2. Same section, lines 194 and 201-202: „Practice is paid at the return alone” leaves out the carrying to a new version, and „„Kup” … works … for the whole journey” leaves out that a manual map run going on refuses it (D-200).
3. `src/browser/sim/types.ts:969-970`: a doubled `/**` above `practiceFrom`, left by merge `71e99b97a`.
4. `foundations/decisions.md`, D-201 *Verification*: the former list of what tests check was replaced by the journey's test alone and „An agent compares a change with the rest”. The tests of the words, the roles and the absence of the line of a map run still stand (`tests/view/world-area.test.mjs:249-251, 687-707`, `tests/view/character-skills.test.mjs:223-237`), so the entry now presents tested parts as compared by hand. No part lost its test. D-200 *Verification* likewise names two of the many tests that cite it.
5. `src/browser/sim/branch-ranks.ts`, `buyBranch`: at a journey going on, only the faults of the journey are judged anew. Marks kept beside a program from an ended and closed map run of the same character (`state.ruleFaults`) are not, which the former path did. By reading only: nothing wrong is shown, since `standingMarks` finds the faults anew at each showing, but the stale entry stays in the saved game until the next judging.
6. `guidelines/coding-browser-module.md`, the passage on „Kup” and „Cofnij” of the screen Postać: it first says both buttons follow `purchaseOpen`, then that „Cofnij” follows `takeBackOpen`, in one line several times longer than those around it.
7. `guidelines/styleguide-browser-view.md`: a doubled blank line after the added bullets of Siedziba, Postać and Mapy.
8. `tests/sim/closed-outings.test.mjs:303-304`: the marker quotes D-546 „its practice paid”, while the test takes the path of a reset and asserts no practice; neither title nor marker says it is the reset (D-1530). From the review of slice 8, still at the head.
9. `src/browser/sim/carried-outings.ts`, `carriedTravel`: a journey going on in a document of version 50 or 51 raises no record, since those hold no distance, while D-546 says „with both records raised” with no exception. The plan chose the behaviour and a test states it; the sentence of D-546 lacks the exception. From the review of slice 8.
10. `src/browser/sim/carried-closing.ts:~480`: no test separates `journey.run?.characterId` from the character the closing counts, which differ only in a damaged document with the character in two outings. The behaviour is right. From the review of slice 8.
11. `tests/sim/carried-versions.test.mjs:1498-1514`: cites „Both records stay with the character…” (D-1531) on documents that hold no record, so it cannot see that sentence broken; `carried-journey.test.mjs` and `carried-team.test.mjs` can. From the review of slice 12.
12. Two tests weakened by the merge with the attacks of the lands: in `tests/sim/journey-practice.test.mjs`, „a blow of a fight counts by the same rule”, the built fight lacks `tilesToCamp`, so the game could not hold it; in `tests/sim/saved-game-records.test.mjs`, „a span of many minutes raises „Najdalej”…”, the spans after a death do nothing (`nobodyAttacks(t)` restores them). From the first merge review.

Closed since its review: the Minor of slice 2 („Najdalej” through the death that takes all practice) is held by `journey-practice.test.mjs` for a journey, a map run and a loop.

## Out of scope

- The tutorial window „{imię} nabiera wprawy” (`src/browser/sim/data/hints.ts:535-540`) says practice gathered on an outing is paid when the character first solves the map. During a journey it can open, and there the rule is another. The task does not name this text.

## Declined to judge

- The user's choices of the task answered by the advisor of the day and marked as not confirmed by the user. I judged the change against them as written.
- Settlements 5 and 4 stand in D-1531 and D-1533 with references, not as sentences of D-402 and D-368 as the task's table names. I take it as the same content in a better place; whether the table binds the place is the orchestrator's.
- The balance of practice from journeys: measured at the end of the project, by `AGENTS.md`.

**Parts neither checked nor named:** none known beyond *Unread material* and the checks listed as not run.

## Checks the product gives this review

- **Mutation testing of changed rules (`guidelines/testing.md`)**: run, twice, about one minute each, since the first set lacked the tests of discoveries on maps. Command: `node node_modules/@stryker-mutator/core/bin/stryker.js run --mutate <ranges> --testFiles <files>` through `heavy.py`, exit 0 both times.
  - First: `journey-records.ts`, and the changed ranges of `branch-ranks.ts`, `skills.ts`, `revealing-events.ts`, `closed-outings.ts`, `carried-outings.ts`, `carried-team.ts`, `resurrection.ts`, `saved-game.ts`, `journey.ts`; 8 test files; 221 changes, 194 killed, 26 survived, 1 not reached.
  - Second: the ranges with survivors in `journey-records.ts`, `revealing-events.ts` and `closed-outings.ts` with 11 test files; 91 changes, 76 killed, 14 survived, 1 not reached.
  - Survivors: lists of events always empty; equal-value branches (`>=` against `>`, the very team against an equal copy); guards that `settleJourneyDeath` or the lookup repeats; comparisons with the fires before the minute, which no state of play tells apart, since a lighting on a burning fire is refused. None shows a wrong behaviour. The thresholds of practice, the records, the three agreements of the load and `takeBackOpen` had no survivor but those.
  - Not covered: `game.ts` (one line), `carried-save.ts`, `carried-closing.ts`.
- **The pair of the version and the kept document (`coding-saved-game.md`)**: checked by reading: version 57, the document and field test of 56, the fixtures and the lists of refused versions agree.
- **Conditions of „Not tested on purpose” (`guidelines/testing.md`)**: checked. The change as it stands meets none. The fix of I1 does meet one: a defect that only a browser shows (jsdom keeps the focus on a disabled button) brings a scenario in the browser back, so the test of that fix belongs in `tests/browser`.
- **The screens looked at in the game**: done by the cycle's walk, both layouts, whose report I read; I walked only the case of I1. No screenshot is among the commits.
- **Size rule**: run, `node tests/quality/eslint-size-rules.mjs`, exit 0, none over a threshold in 1475 files.

## Checks run

| Check | Result |
|---|---|
| `git rev-parse HEAD`, `git status --short` | the head above, clean, before and after |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0: 0 errors, 0 warnings |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `python -B .the-way/task-cycle/change_file_sizes.py 3b3b8d345 a0564dd5c` | exit 0, 66 files |
| `cmp` of the two copies of `loop2-play/SKILL.md` | the same |
| `npm run build` in the copy | exit 0 |
| `node --test --test-concurrency=2` on `journey-practice`, `journey-purchases`, `journey-discoveries`, `saved-game-records`, `closed-outings` (sim), `journey-skills-tab`, `world-area`, `character-skills` (view) | 102 tests, 102 passed |
| temporary browser test of I1, headless | ran; result in I1 |

Not run: the full `npm test`, the whole of `tests/sim`, `tests/view` and `tests/quality`: CI runs them on this commit by the handoff, and I did not read its result. Linters and type check: in the same CI run.

Long checks (over 15 minutes): none.

Invariant tests: the change adds the invariant `journey-practice` with its tests in `journey-practice.test.mjs` and `carried-journey.test.mjs`. It changes expectations under `saved-game-reader`, `save-version` and `death-settled-once` (a carried journey now pays practice; version 57); each follows the changed D-546 and the raise. No file of `tests/invariants` changed.

Reaches beyond the dispatch: none. Installed headless browser used for one test.

Working copies: `.runs/review-whole/` held one worktree of the head; it and the directory are removed, `git worktree prune` run, the links to `node_modules` and `.the-way` removed first and both directories whole.

**Unread material:** 36 decisions of my index read whole as their index form (the section „Journeys”); beyond them the binding text and *Verification* of D-164, D-190, D-200, D-201, D-206, D-287, D-368, D-402 (in part), D-447 (*Verification*), D-492 (*Verification*), D-546 and D-1013 (*Verification*), with their changes in the diff. Not read: the other sections of the decision log, of which I listed the headings only. Of `guidelines/styleguide-browser-view.md` I read the changed passages, the whole section „The screen Postać” down to its end, the rule on focus and a search for focus, not the rest. The part map I searched only. Of `tests/sim/carried-document-56.mjs` (a kept document) I read nothing beyond its use. The executor reports of slices 2, 8 and 12 were not read, their reviews were.

**Searches not found or unclear:** glossary entries naming practice, records or ranks of a journey: none, and `journey`, `practice` and `resurrection` need no change. Other statements of the former rules (a purchase only in a pause of the journey; no practice at the carrying): none left in the decisions, invariants, guidelines or skills. A move and an effect with practice in one game minute: none found, so the tile at the end of the minute is the right one.
