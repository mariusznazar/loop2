FAIL ba38a4b024ef3f9a5b0bc4915915dd36de4ed4cd

Review of the whole change, range `6f6a61a55630a9040c569eef856aa2a69e2d89d0..ba38a4b0`. One Important finding, small to fix. The product's behaviour met every point of the task I checked.

## Critical

None.

## Important

### I1. Five new simulation test files are missing from the mutation runner's list, so `npm test` fails

- **Place:** `stryker.config.json`, `tap.testFiles` (not changed in the range).
- **What is wrong:** the list lacks `tests/sim/enchanted-piece.test.mjs`, `tests/sim/enchanting.test.mjs`, `tests/sim/enchanting-tree.test.mjs`, `tests/sim/warm-clothing.test.mjs` and `tests/sim/weapon-powers.test.mjs`. D-94: "The configuration lists every `tests/sim/*.test.mjs` file except `rules.test.mjs`." The invariant `mutation-test-selection` says the same and is not marked violated.
- **Why it matters:** the one command of the repository, and so CI, is red at this head. Mutation testing would also ignore the very tests that hold the new behaviour, and report most of `enchanting.ts` as unprotected.
- **Evidence:** at `ba38a4b0`, `python -B -m unittest discover -s tests/quality` ends with exit 1: 103 tests, 1 failure, `test_mutation_test_selection.MutationTestSelection.test_every_simulation_test_except_source_rules_is_listed`, which names exactly these five files. At `6f6a61a5` the same test file passes.
- **Contradiction: yes — D-94 and the invariant `mutation-test-selection`**
- **Slice:** 2 (`8fc223c3`, enchanted-piece), 3 (`d31302c5`, weapon-powers), 4 (`18d8cb51`, warm-clothing), 6 (`01433f21`, enchanting) and 7 (`fbb9262f`, enchanting-tree). No slice ran `tests/quality`, and none names the gap.
- **Fix:** add the five paths to the list, in its alphabetical places.

## Minor

All lie within the task unless a finding says otherwise.

1. **Foundation sentences that say no test holds what a test now holds.** `foundations/decisions.md`, the *Verification* of D-548, D-71, D-58, D-120, D-121, D-144, D-147, D-290, D-306, D-327, D-380, D-450, D-467, D-470, D-471, D-477, D-495, D-496, D-497, D-509 and D-582 (its burning half; the slowing half has no test, see 5). D-790 to D-794 name an agent's comparison alone, though tests hold parts of them. The binding sentences agree with the code. The return step after this review has these to correct. This takes in Minor 1 of the reviews of slices 2, 3 and 13, and Minor 2 of slices 5 and 6.
2. **The comment over the full saved document has no end in time.** `tests/sim/saved-game-fixture.mjs`, over `DOCUMENT`: "later changes of its shape do not raise the version (D-206)". After the first deployment this is false. The guideline allows the rewrite only until a saved game of the version exists somewhere, and D-206 does not state the exception. An author of the next change of shape would read here that no raise is needed. Kept from the review of slice 1. Suggested: "until this change reaches a server …; from then on every change of the shape raises the version (D-206)".
3. **The hour of „Zaklnij żarem” and „Zaklnij szronem” is held by no test.** `src/browser/sim/run.ts:184-185`. Taking either `case` out of the switch survives mutation: the action then falls to the one minute of waiting, and every test passes, since the tests run 61 minutes and read only the end. D-792 asks for the same 60 minutes for every power, and the code is right today. Closing it: assert in `enchanting.test.mjs` that the piece is not yet enchanted at minute 60 of those two runs, or read `current.endMinute`.
4. **A comment names the wrong use of the fang.** `tests/sim/reference-programs.mjs:1206-1208`, over `forestClearcutMaker`: one fang "which the stock keeps for the enchantment of the club of Las — matecznik (D-794)". By point 8 of the task the stock of that club comes from Zbocze II with Las — wyręb II. Las — wyręb gives the hides and the fang of the leather tunic of `slopeRidgeWarmTunic`.
5. **Gaps in the tests of the weapon's power** (from the review of slice 3, still open). `tests/sim/weapon-powers.test.mjs`: no case for „Kontra” carrying no power; no case for the spell „Szron” refused on a creature that a weapon slows; and `assert.equal(result.exchanges[2].creatureEffects, undefined)` cannot fail for its reason, since a burning set there would show one exchange later. The code is right in all three.
6. **An item revealed by a crafting could be taken as proof with no test failing** (from the review of slice 5, still open). `tests/sim/completed-understanding.test.mjs`, "a held action of the crafting of any thing of a list proves no thing…": add `grip` to the held items. No item of today's data is revealed by a crafting.
7. **Descriptions left behind by the key `enchanted` of the balance instrument.**
   - `tests/sim/reference-programs.mjs:1577-1583`, over `REFERENCE_PROGRAM_NEEDS`: names `branches` and `gear` only and says "either list may be left out".
   - `balance/stock.mjs`, over `stocksFor` and `stockFor`: the shape of a candidate lacks `enchanted`.
   - `balance/progression.mjs:978-981`, over `renderProgression`: "the one place that names an item", then "It names no condition, action, skill, branch or item".
8. **An old count in the balance skill.** `.claude/skills/loop2-balance/SKILL.md:132` and its copy under `.agents/`: "each reference program (45 programs …)". There are 47 with the two of this change.
9. **A comment about the amber frame.** `src/browser/run-screen.css`, over `.frame-warming`: amber "while something burns on the character's tile". It names neither Otulina (an older omission) nor the warm clothing of this change (D-509).

### Findings of the slice reviews that no longer stand

- Slice 5, `sameRevelation` without `property`: fixed in slice 7; every mutation of the property's comparison there but the name of the key inside `in` is caught.
- Slice 6, the revealing events held by no test: held since slices 7, 14 and 15.
- Slice 6, `USES_BACKPACK` in `scene-gathering.ts`: completed in slice 13.
- Slice 13, „Teraz” cutting a long name on a phone (D-396): fixed in slice 20, with a browser test that passes here.

### Outside the task

None graded. The review of slice 6 noted the price at each target beside the price at the action. „Odnów” does the same without this change, so it is no fault of it.

## The change against the task

- **To do and settlements:** the enchantment at the piece, the four powers with their order, floor, waiting and one per encounter, the warmth of clothing, the four actions with their price and refusals, the tree with five branches, the discovery, the carrying of older saves, the silence on Martwa strefa, the words on the screens, the icons and credits, and the balance instrument are each in the code and agree with D-790 to D-794 and the changed decisions. Point 10, the full `progression` measurement, is still to run (below).
- **Unreviewed slices (4, 7, 8, 9, 10, 11, 12, 14 to 20):** read in the diff. The own-work check of each fits its weakest place. The walks of 7, 9, 10, 11, 12 and 20 cover what a player sees. The slices with no walk either change nothing a player sees (8, 14 to 19) or were walked by a later slice: 12 for 4, 11 for 3, 7 for 6, 9 for 2. Slice 7 left in tests alone the craftsman's „robi to mag”, a bought „Żar w broni”, the first clothing crafted and the carrying of an older save; the tests cover them.
- **Trust boundary:** the load and the reader refuse a wrong enchantment and a wrong `power` in every place a piece or a blow is read; tests hold each refusal, and two hand mutations of the check of `power` were caught. The four new icon files pass `icon-file-content`.
- **Invariant tests changed:** `save-version` (`saved-game.test.mjs`, `saved-game-pieces.test.mjs`, `saved-game-spells.test.mjs`, `carried-versions.test.mjs`), `saved-game-reader` (`carried-versions.test.mjs`, `carried-fields.test.mjs`), `former-identifiers` (`former-names.test.mjs`), `program-closed-lists`, `icon-credits`. In each the lists grow or the version moves; no assertion is weakened. Changed files that also hold `first-exploration-discovery`, `action-duration-minimum`, `resurrection-renewal`, `solved-map-manual-run`, `sprite-credits` and `loop2-container-sprites` do not touch those tests. New tests carry `save-version` and `saved-game-reader` in `enchanted-piece.test.mjs`.
- **To know before the full measurement:** by the handoff and slice 18, the stock of `forestLairFlameClub` is not complete on seeds 1 to 10, as that of `forestLairClub` was not before the change. On those seeds the club is neither made nor enchanted, so that row says nothing about „płomyk”.

## Declined to judge

- The shared behaviour with task 11 (throwing, „Wielka odnowa”, the order of a kick, the sentence of a warm meal): its code is not in this range.
- Whether the maps pass with the new numbers: the full `progression` measurement runs later.
- The order in D-310 that the task sends to the foundation review.
- „Autorzy grafiki” with ✕ over the text, the narrow details sheet at 360 px and „Potem” at minute 0: side observations of the walks, not caused by the range.
- The text of the request.

## Checks

Run on a worktree of `ba38a4b0` unless said otherwise.

| Command | Result |
|---|---|
| `python -B .the-way/task-cycle/change_file_sizes.py 6f6a61a5 ba38a4b0` | exit 0, 114 files, 84883 to 90704 lines |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 errors, 0 warnings |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| `node tests/quality/eslint-size-rules.mjs`, head and base | 0 over a threshold in both |
| `npm run build`, `npm run typecheck` | exit 0, exit 0 |
| `python -B -m unittest discover -s tests/quality` (through the queue) | **exit 1**, 103 tests, 1 failure: finding I1 |
| `test_mutation_test_selection.py` at the base | exit 0 |
| `python -B -m unittest discover -s tests/agent_workflow` | exit 0 |
| `python -B -m unittest` on 13 files of `tests/invariants`: icon content, simulation isolation and type check, cross-part imports, tokens (3), balance instrument (2), focus outline, view framework, Node and Python script rules | exit 0 each |
| `node --test --test-concurrency=2` on the 54 changed test files of `tests/sim` and `tests/view` with `memory-limit` and `content-identifiers` | exit 0, 1077 pass |
| `node --test` on `craftwork`, `progression-character` and `progression` of `tests/balance` | exit 0 each, 18, 21 and 38 pass |
| `node --test tests/browser/screen-layout.test.mjs` | exit 0, 24 pass |
| `diff -r` of the two copies of `loop2-balance` and `loop2-play` | no difference |

`prettier --check` run by hand over all changed files, Markdown included, reported 9 files. The repository's own format check, part of `tests/quality`, passes, so this is no finding.

**Mutation testing** (StrykerJS on a copy whose list held chosen test files, the five missing ones among them):

- Smaller functions and new files whole, 728 mutants: 625 killed, 5 timed out, 98 survived or not reached (`review-whole-survivors-1.txt`).
- `saved-game.ts`, 90 mutants: 70 killed, 20 survived or not reached (`review-whole-survivors-2.txt`).
- `landing.ts`, `program-check.ts`, `program.ts`, `run.ts`, whole changed functions, 641 mutants: 575 killed, 4 timed out, 62 survived or not reached (`review-whole-survivors-3.txt`).

Classes of the survivors on lines this change writes:

- A real gap: `run.ts:184-185`, Minor 3.
- Held by tests outside the run: `body.ts:267-268` by `tests/view/body-row-warm-clothing.test.mjs`; the check and the keeping of `power` in `saved-game.ts:1042` and `:1051` by `saved-game.test.mjs`, which failed under a hand mutation of each.
- Equivalent: `enchanting.ts:111`, `:149`, `:151` and `:174` (a weapon fits the main hand alone, and a slot that names a piece holds one), `combat.ts:317`, the values of `WEAPON_POWERS` whose keys alone are read, and a made-up entry in the lists of `completed-understanding.ts`.

The rest stand on lines this change did not write, many of them held by files left out of these runs. I did not class each.

**Not run:** `npm test` whole and the full `progression` measurement (the handoff forbids both); the remaining tests of `tests/invariants` and `tests/deploy`, which concern the server and the container, untouched here; a walk of my own in a browser beyond the layout test.

**Long commands:** two StrykerJS runs with nearly the whole list of the configuration gave no result. One stopped at the tool's own limit of 5 minutes for the first test run. The other I stopped after about 15 minutes, still in the first test run. That first run goes through the test files one at a time; the mutants then ran in 2 processes. `tests/sim/saved-game.test.mjs` alone takes over 100 seconds. With a list of the fast files 728 mutants took under 9 minutes. No command passed 30 minutes.

## Reaches beyond

None outside the worktree but the shared queue script `.runs/heavy/heavy.py`, which the handoff names.

## Working copies

Worktrees at `.runs/review-whole/head` (`ba38a4b0`) and `.../review-whole/base` (`6f6a61a5`), each with a copy of `.the-way` and a junction to `node_modules`. In `head` I changed `stryker.config.json` and, for the hand mutations, `dist/`. The junctions were removed first, then both worktrees, then `git worktree prune` and the whole directory `review-whole`. Nothing remains. The reviewed worktree is clean at `ba38a4b0`. Kept beside this report: the three lists of survivors.

## Unread material

Decisions read whole: 5 of the 565 of the index, D-790 to D-794. I read the index of the relevant sections by title.

- Of the 27 changed decisions I read the changed sentences, and the question, answer and *Verification* of D-20, D-120, D-121, D-140 and D-144; not whole: D-58, D-71, D-120, D-121, D-144, D-147, D-290, D-306, D-327, D-337, D-378, D-379, D-380, D-450, D-467, D-470, D-471, D-477, D-479, D-481, D-494, D-495, D-496, D-497, D-509, D-548, D-582.
- Unchanged decisions that bear on the change and stayed unread or partly read: D-20, D-140, D-193, D-195, D-206, D-213, D-310, D-386, D-396, D-416, D-438, D-469, D-480, D-487, D-498, D-580.
- `guidelines/testing.md`: read but for most of the trust-boundary table and the recipes.
- `guidelines/coding-browser-module.md`: the rules read; the table of files and the examples not.
- `guidelines/styleguide-browser-view.md`: searched for the places the change touches and read there, not whole.
- `tests/sim/carried-documents.mjs`: the document of version 29 not read line by line; the review of slice 1 compared it with the fixture.
- Parts of the diffs of `data.test.mjs`, `spells-data.test.mjs`, `skills.test.mjs`, `spells-pick.test.mjs`, `wearable-words.test.mjs` and `world-look.test.mjs`: run, not read whole.

## Searches not found or unclear

- No report of the cycle mentions `stryker.config.json` or the test of its list.
- The styleguide has no rule for a long text of „Teraz” on a phone; slice 20 settled it in the stylesheet with D-396.
- No test reads the minutes of `enchantEmber` or `enchantFrost`.
