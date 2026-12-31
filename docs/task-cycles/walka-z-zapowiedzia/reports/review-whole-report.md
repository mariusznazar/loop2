FAIL a2f062c198b305cded8f1fe1ad574cef9f80fd8f

Review of the whole change, range `3d32afc5df3e40b5e660d1af1bff3bbcfc4fd3f6..a2f062c198b305cded8f1fe1ad574cef9f80fd8f`, the task's own change read as `git diff origin/main...HEAD` (merge-base `5d8a9392d3b760238e21e00c95fbbc6088fdb96f`).

Counts: 1 blocking (0 Critical, 1 Important), 14 Minor in the task, 2 outside the task.

## Critical

None.

## Important

**I1. The mage's explanation of „Energia natury” says something the new fight makes false.** Slice: 42, commit `1f6e6db33` (it rewrote this very `case` and left the sentence; the rule that makes it false came with slice 36).

- Place: `src/browser/view/body-row.ts:532`; pinned by `tests/view/body-row-explanation.test.mjs:105` (`ENERGY_EXPLANATION`).
- The text: „Czary kosztują energię natury; pusta energia nie odbiera zdrowia, zamyka tylko czary.”
- Reasoning: after this change a mage pays nature energy in a fight for „Uderz” and „Rzuć” (4 each) and for „Odskocz” (5) too; „Kopnij” is free (D-175 as this change rewrote it, D-1260, `src/browser/sim/data/actions.ts:561,578,606`), and a rule of such an action is passed over when the energy does not reach its price (D-177). So "spells cost" is incomplete, and "closes only the spells" is false: an empty pool also closes the strike, the throw and the dodge, and in a fight nothing comes back. The change itself says so elsewhere: `tests/sim/rule-signs.test.mjs` expects the reason „brak energii natury: 4 z 5” on „Odskocz”. D-450 requires this explanation to tell what happens below the value.
- Consequence for the player: a mage who stops striking and dodging opens the one place that explains the value and reads that this cannot be the cause. The craftsman's „Wytrzymałość”, written by the same slice in the same file (`staminaExplanation`), does list the costs.
- Fix wanted: the sentence tells that the strike, the throw and the dodge of a fight cost it too and are passed over without it, that nothing comes back in a fight, with prices read from the data as `staminaExplanation` reads them, and the test follows. A search of `src/` finds the sentence in this one place.

## Minor

In the task:

- **M1.** `src/browser/view/clock.ts`, `passRun` (slice 24, `393b2ab62`): each pass of the loop runs the whole remaining gap and then again only to the next attack, so the work after a long frozen gap grows faster than the gap. Measured with a scratch probe (creature that does no damage, one reading at 16×): 162–388 ms for a gap of 60 s and up to 887 ms for 1800 s, against 15–43 ms on `origin/main`. With the game's unchanged reference programs at most 39 ms, hence Minor.
- **M2.** Code nothing reaches: `src/browser/view/scene-turn-looks.ts:80-82` `power.takesTurn` is never set yet read in `src/browser/view/scene-fight-plan.ts:256,261`; `CREATURE_SIGN_SHIFTS` is `{}` (`src/browser/sim/data/creature-movements.ts:71`), its machinery stands in `src/browser/view/scene-fight-frame.ts:14,101,160-161` and `src/browser/view/scene-fight-shown.ts:144,155`, and `tests/view/creature-movements.test.mjs:247` only asserts that it is empty.
- **M3.** `firstChanged` stands twice, in `src/browser/view/clock.ts` and `src/browser/view/scene-fight-plan.ts:479`; two copies of "the first turn that changed" can drift apart.
- **M4.** Fallbacks for fields the type makes mandatory (`CombatExchange` in `src/browser/sim/types.ts:501`): `exchange.announced ?? null` and `exchange.defends ?? false` in `src/browser/view/scene-turn-looks.ts:230,237`, `strengths === undefined` in `src/browser/view/fight-strength.ts:96`, `typeof exchange.announced === "number"` in `src/browser/view/combat-line.ts:262` (there `!== null` is the meant question). They hide a badly built round instead of failing.
- **M5.** *Verification* lines of D-175, D-1240, D-1242, D-1244, D-1264, D-140, D-141, D-143, D-151, D-309, D-388, D-498, D-582, D-830 and D-833 in `foundations/decisions.md` say no test checks things that tests of this change check. Known, for the return step; plan slice 33 asked to name them.
- **M6.** Wording left in decisions the change touched: D-833's *complies* example with a creature „Kopnij” toppled, though „Kopnij” alone throws nothing over (D-498); a doubled space before `derives` in D-833 and D-144; D-147's rationale „since this game counts no rounds”, though rounds are now the unit.
- **M7.** Comments with old lists or counts: `src/browser/run-screen.css:994` („Four stand in two lines of two”, no strength rows), `src/browser/run-screen.css:26`, `src/browser/styles.css:1676`, `src/browser/fed-row.css:3`, `src/browser/fed-row.tsx:2`, and D-1060. The first, the third and D-1060 are known for the return step.
- **M8.** Test comments that still give „0.01 chance of (the wolf of) Las — głębiej”, now a fox at 0.028: `tests/sim/catch-up.test.mjs:48`, `tests/sim/combat-spells.test.mjs:11`, `tests/sim/dismantle.test.mjs:223`, `tests/sim/flint.test.mjs:272`, `tests/sim/great-renewal.test.mjs:248`, `tests/sim/lantern-fire.test.mjs:178`, `tests/sim/summon.test.mjs:367`.
- **M9.** `src/browser/sim/saved-game.ts`, `agreeEnd` (slice 18): a last round in which the creature acted is not compared with `outcome`, so a crafted document whose end disagrees with that round loads. The numbers stay in range and nothing breaks.
- **M10.** No test for two pieces of data: that `opponentPrepares` suggests combat (`src/browser/sim/data/conditions.ts`, slice 3), and the 0 of `staminaBelow` in `LOWEST_READ` (`src/browser/sim/rule-conditions.ts:58`, slice 37).
- **M11.** No case of `tests/view/fight-effects.test.mjs:258-272` tells the sign of a dodge from that of a counter (slice 41).
- **M12.** `tests/sim/carried-versions.test.mjs:1335-1339` (slice 20) carries a map run in a fight in a shape no old version wrote; slice 20's probe showed the code right on the real shape, the test does not.
- **M13.** `tests/view/icons.test.mjs`: a comment names the task it came from (slice 15), against D-82.
- **M14.** Comment lines far longer than their neighbours: `src/browser/sim/new-condition.ts:38` (145 characters), `src/browser/view/fight-effects.ts:4`; stray blank lines in `tests/sim/saved-game-fixture.mjs` (slice 18).

Outside the task:

- **O1.** `src/browser/view/combat-line.ts`, `refillWords`: throws for a crafted saved game with `refill: true` on an action without an item. Older than the task.
- **O2.** D-450's *Verification: none* though tests check it; the entry is older and unchanged here.

## What was looked at and found right

- The round's order, the reaction in each turn, both pools, the draws of dodges, lost turns and the overturn against D-140, D-1240, D-1260 to D-1263: code read and mutated, below.
- Saved games: the reader of the rounds and the carrying of versions up to 46. Crafted-input evidence is the probes of slices 3, 18, 20 and 37 (40,000 crafted documents in slice 18) and my reading; I ran no crafted-input run of my own beyond the focused tests.
- The blocking finding of slice 15 (sign not over the head) is fixed and tested.
- Withdrawn D-771 and D-1241 stand only in the table of withdrawn numbers; removed branch names stand only in the carrying data and in decisions.
- The reach of unchanged decisions: a search of every unchanged entry for the words of the old fight found no sentence this change contradicts.
- Executor 16's concern that the negative check in `tests/view/world-area.test.mjs:139` uses an old sentence no longer holds: it is today's.
- Changed invariant: `program-rule-pick` in `foundations/invariants.md`, its test `tests/sim/program-rule-pick.test.mjs` changed with it and passes. No file of `tests/invariants` changed.
- No code special-cased for a test found.

**Declined to judge:**

- wataha, wataha II, wilczy trop and wyręb not harder than their opening maps: accepted for the project's end.
- The human's taste in the scene's pictures and movements: nothing was opened in a browser by me.

**Parts neither checked nor named:** none

**Checks the product gives this review:**

- Mutation run by the whole-change reviewer (`guidelines/testing.md`, "Mutation testing"): run in part, `combat.ts:196-240,275-640,716-760`, `fight-resources.ts`, `random.ts:77-87`.
  - First run, 8 test files: 307 mutants, 262 killed, 30 survived, 15 uncovered; `fight-resources.ts` and the dodge draw 100 %.
  - Second run on `combat.ts` alone with 36 test files: 280 mutants, 256 killed, 21 survived, 3 uncovered. All 24 classified. Same behaviour with today's data (14): 206 (a mage's return is 0), 226 (`<=` differs only at an exact draw), 319 and 597 (the name of the character's side), 358, 442, 444, 483, 445, 484 (errors no state reaches), 453 twice (damage is never 0), 518 twice. A non-empty list of broken things in results where nothing breaks (8): 361, 390, 392, 557, 562, 564, 566, 599; no test asserts the empty list, weak and harmless. The item of the practice (2): 457, 502, `combatItem(action) && undefined`; no test of these files sees a skill grown by the item in a fight. None is a finding by itself.
  - Not covered: the rest of `combat.ts`, `combat-spells.ts`, `program.ts`, `run-readouts.ts`, `rule-faults.ts`, `saved-game.ts`, `clock.ts`, the view.
- Size of functions and files: run, 0 errors; growth noted (`combat.ts` 605 to 849 lines, `clock.ts` 268 to 461, `saved-game.ts` 2590 to 2751), nothing over a threshold.
- The full gate `npm test`: not run, as the handoff forbids.

## Checks run

All in a detached copy of HEAD unless said; heavy ones through `.runs/heavy/heavy.py`.

| Command | Exit |
| --- | --- |
| `git rev-parse HEAD` | 0, `a2f062c19` |
| `python -B .the-way/task-cycle/change_file_sizes.py origin/main HEAD` | 0 |
| `npm run build`, HEAD and `origin/main` | 0 and 0 |
| `python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"` | 0, 2 tests |
| `python -B .the-way/elements/common/foundation_check.py` | 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0, 0 errors, 0 warnings, 174 info |
| `node --test --test-concurrency=2` on 19 files of `tests/sim` and 13 of `tests/view` that hold the fight, its record, the save and its carrying, the signs, the clock and the explanations | 0, 795 pass, 0 fail, 0 skipped |
| `node node_modules/@stryker-mutator/core/bin/stryker.js run --mutate … --testFiles …`, twice | 0 and 0 |
| `gh run list --branch task/walka-z-zapowiedzia` | 0, empty list: no CI run seen for the branch |
| `git diff origin/main...HEAD -- tests/invariants tests/quality scripts .github package.json stryker.config.json` | 0, empty |

Not run: `npm test` (forbidden here); balance measurements (not this stage's); a browser walk (not needed for a finding).

Commands longer than 15 minutes: none.

Reach beyond the dispatch: `gh run list` read the host of the repository, nothing written.

Working copies: `.runs/review-whole/head` and `.runs/review-whole/base` made and removed with `git worktree remove --force` and `git worktree prune`, their `node_modules` links removed first; `.runs/review-whole/` deleted; the reviewed worktree is clean and on the same commit.

**Unread material:** 32 decisions read whole at HEAD (D-21, D-22, D-140 to D-144, D-151, D-175, D-177, D-193, D-309, D-311, D-379, D-450, D-498, D-581, D-582, D-791, D-830, D-831, D-833, D-1240, D-1242 to D-1245, D-1260 to D-1264, the added ones as added text). The other changed decisions were read as their diffs, and D-147, D-388, D-448, D-545 and D-563 without all of their rationale. The remaining decisions of the parts `simulation` and `browser-view` were searched and not read.

- Relevant and not read whole: D-178, D-450's neighbours D-337 and D-334, D-546, D-547.
- `guidelines/styleguide-browser-view.md` read only as its diff.
- The plan's slices beyond their goals; reports merge-3, merge-4, merge-5 and measure-1 (one table of the last seen); of most executor reports only status, concerns and problems.
- Of the diffs of `tests/sim/fight-turns.test.mjs`, `tests/sim/random.test.mjs` and `tests/sim/map-attackers.test.mjs` the titles only.

**Searches not found or unclear:** none
