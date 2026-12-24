PASS 00fb606361124c6d203c5ffbfc32ffdc08ecfe1f

# Review of the whole change — range a433af13..00fb6063

Blocking: 0 · Minor: 11 · of the task's surroundings, out of scope: 1

The change does what the task asks. The fire acts before the creature, a slowing takes every other turn, a turn that a stunning and a slowing take together is lost once, „Żar” and „Szron” are refused while they last and „Zawierucha” is cast anew. The six branches, the two trees, the prices, the thresholds, the tiers, the pick, the icons and their credits agree with the decisions the change writes. The first attack of any creature brings the set of combat and the bear brings both spells. The saved game stands at version 28, loads the new record of turns strictly, and the reader carries version 27. The three-turn example of the task, run from the engine through to the paragraph, reads word for word as asked.

## Critical

None.

## Important

None.

## Minor

1. **The rationale of D-145 names a cause that the change made untrue.** `foundations/decisions.md:7938` says that „Zdrowie poniżej” "is known to the player only from the first wolf attack (D-143)". Since this change D-143 gives it at the first attack of any creature. No binding sentence is wrong. Evidence: search for "wolf attack" over the tracked files. Reported in the second foundation step and left standing.
2. **A case about the strict load holds nothing.** `tests/sim/saved-game-spells-cast.test.mjs:370`, "no effect", deletes the burning from the turn in which the fire beat the wolf; the load refuses it for the missing part of the creature, not for the empty record of effects. With `if (acted.length === 0) refuse();` (`src/browser/sim/saved-game.ts:1026`) switched off, all the focused tests still pass. An empty record of effects does no harm in the game, so the loss is a check that can fall out unseen. The case belongs in a turn in which the creature acts.
3. **The strict load admits two records of turns that disagree with themselves.** In the last turn of a fight the character ended acting first, a record of effects with no part of the creature loads (`src/browser/sim/saved-game.ts`, the line `if (endedByCharacter && turn.characterAction !== null) return;`); and a turn in which the fire left 0 health and the creature still strikes loads too. D-213 counts the agreement of fields among the build of the document. Only a crafted document has these records; the paragraph reads oddly and nothing throws.
4. **Two conditions decide nothing.** `first ||` in `burnedDown` (`src/browser/sim/saved-game.ts:1080`), since the line above has already returned for that case; and `&& creatureHealth > 0` in `src/browser/sim/combat-spells.ts:163`, since `unended` in `combat.ts` clears the ends whenever the fight ended. Removing either leaves the focused tests green, as it leaves the behaviour the same.
5. **Comments and a test that speak of an earlier step of the task.** `tests/view/combat-line-spells.test.mjs:309` says the two spells "do not exist yet" and lays the made-up actions `testFrost` and `testEmber` on the data; both spells exist, so the case could cast them. `tests/sim/saved-game-spells.test.mjs:608-630` speaks of "the three spells of combat", which are five.
6. **`tests/sim/saved-game.test.mjs:285`** gives `trees: 12` where the document of the fixture now has 16 trees. The case checks a counter that is not the length of its list, so it still works, but the number no longer is what its reader takes it for.
7. **The passive branches of the two new trees have no case on Martwa strefa.** `tests/sim/suppression-effects.test.mjs` has a case for each branch of the six older spell trees and its header now names the two new ones as left out. The code reads every branch through the same function, and `tests/sim/suppression.test.mjs` holds that both spells are passed over there, so no branch of them can act; what is missing is the coverage alone.
8. **`COMBAT_KINDS` in `tests/view/scene-picture.test.mjs:81`** lists three verbs of combat and none of the spells, so „Żar” and „Szron”, as „Iskra”, „Podmuch” and „Zawierucha” before them, are tested there as ordinary actions. The file passes (85 of 85).
9. **The version-27 case of the reader** asserts nothing about the programs with elements that are gone. The fields of version 27 do have their own cases in `tests/sim/carried-fields.test.mjs`.
10. **`src/browser/sim/data/skills.ts` stands at 786 of the 800 lines** D-425 allows. The next tree will not fit and will begin with a split. No threshold is passed.
11. **Form.** In D-140, D-143, D-147 and D-309 some lines break in the middle of a sentence after the edits; one line of the header of `tests/sim/combat-effects.test.mjs` is over-long; the item after „Mam co najmniej” is written with a capital and after „Zapas poniżej” in lower case in one paragraph of an encounter (`src/browser/view/combat-line.ts`, near line 84). The capital follows the text of the task.

Out of scope of the task: versions 24 and 25 have no case for each field of their own in the test of the reader. It was so before this change.

### Findings of the slice reviews that are closed

The two of slice 8 (the comment in `completed-understanding.ts`, the narrow cases) and the red `rule-picks` test and the comments of slice 6 are repaired. Of slice 13, no screenshot was made of the credits window or of Wiedza in the phone layout; the credits and the tiles of the trees are held by tests on a document imitation, and I count it as a check not made, not as a defect.

## Verification lines that say no test holds what a test now holds

| Entry | What the entry says no test holds | Test that holds it now |
|---|---|---|
| D-121 | what the first attack of the bear brings | `combat-discovery`, `data` |
| D-140 | the effects over turns (where a creature's behaviour comes from stays untested) | `combat-effects`, `effect-spells` |
| D-143 | a first attack of the fox or the bear (a later attack in a minute that discovers something else stays) | `combat-discovery`, `fox` |
| D-144 | a weaker reduction set later; „Iskra” with the three ranks of „Mocniejsza iskra” | `weakening`; `effect-branches` |
| D-147 | the turns and ends of effects; the weapon of a blow | `combat-line-spells`; `combat-line`, `gear-words` |
| D-150 | the trees of „Żar” and „Szron” | `data`, `spells-data`, `effect-spells` |
| D-199 | the price alone of „Podsycenie” and „Kruchy lód” („Czysty płomień” I did not check) | `spell-trees` |
| D-290 | the places of „Żar” and „Szron” | `spells-pick`, `rule-picks`, `program-editor` |
| D-309 | the reason while the effect lasts | `effect-spells` |
| D-495 | the thresholds of the two trees | `skills`, `spells-data` |
| D-496 | the tiers of their branches | `tiers`, `effect-branches` |
| D-497 | „Tańszy szron” (the floor of 0 stays) | `effect-branches` |
| D-548 | an attack of any creature | `completed-understanding`, `carried-combat-set` |
| D-581 | an agent alone compares | `effect-branches`, `spells-data` |
| D-582 | an agent alone compares | `effect-spells`, `combat-effects`, `spells-data` |

D-497 also still compares "each of the five branches" while it lists six, and D-144 still says "the three spells of combat". D-580 keeps a comparison by an agent, which fits what it says.

## Changed tests of invariants

Tests under `save-version` changed in `tests/sim/saved-game.test.mjs`, `saved-game-pieces`, `saved-game-spells` and `saved-game-fixture.mjs`: the version is 28 and the documents hold the new fields; 27 joins the refused versions. Two new cases under `save-version` stand in `saved-game-spells-cast`. Under `saved-game-reader`, `carried-fields`, `carried-versions` and `carried-documents.mjs` gained version 27, and `completed-understanding` and `carried-combat-set` hold the attack of any creature. `icon-credits` gained the two titles. No expectation was weakened without a source: the two removed cases of `weakening` state the rule D-144 no longer gives and are replaced by the new rule for „Uderz” and for „Kopnij”.

## Declined to judge

- Whether every map still passes the balance conditions with the three new reference programs: the full `progression` measurement comes in slice 16.
- The record of fights and the texts of the request that stand in no tracked file.
- The history of `a433af13`, merged into the branch.

## Checks run

In the reviewed worktree at 00fb6063, unless said otherwise. None ran over 15 minutes.

| Check | Result |
|---|---|
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0; 0 errors, 0 warnings |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0; 0 errors |
| `python -B .the-way/task-cycle/change_file_sizes.py a433af13 00fb6063` | exit 0; 81 files, +3938 lines |
| `npm run build` | exit 0 |
| `npm run typecheck` | exit 0 |
| `node --test --test-concurrency=3` on the combat, effects, weakening, carried, completed-understanding, saved-game, suppression, tiers, spells, fox, encounters tests of `tests/sim` and the combat-line, spell, rule-pick and icon tests of `tests/view` | exit 0; 632 of 632 pass, 264 s |
| `npm test -- tests/view/scene-picture.test.mjs` | 85 of 85 pass; exit code not captured |
| `npm test -- tests/quality/test_function_and_file_size.py` | exit 0; so no comparison with the base was needed |
| `npx eslint` and `npx prettier --check` on the changed TypeScript and JavaScript files | exit 0 each |
| `git diff --check` over the range | no output |
| `.the-way` at the pinned commit | both 49639a42 |
| `reports/review-whole-mutations.mjs`, in a copy of the build | baseline exit 0; 15 changes: 11 caught, 4 passed unseen (one is finding 2; the two conditions of finding 4; and feeding the fire of a creature the spark beat, which changes nothing as the fight is over) |
| `reports/review-whole-probe.mjs`, in the same copy | exit 0; four fights read as D-140, D-147 and D-582 give, the character first among them |

The orchestrator ran the node tests of `tests/sim`, `tests/view` and `tests/balance` at 6e917033 (5996 of 5996); I did not repeat them whole.

## Checks not run

- The full gate and the full `progression`: the handoff forbids both.
- Any walk in a browser: the walks belong to the executors of slices 7 and 13; I relied on their reports.

## Reaches beyond the dispatch

`npm run build` and the test runs rebuilt `dist/` in the reviewed worktree, a directory git ignores, because the tests import it. Nothing tracked changed; `git status` is clean.

## Working copies

`.runs/worktrees/skutki-w-walce-i-czary-fundament/.runs/review-whole/` held the diffs, the index and a copy of the build and the tests for the mutations and the probe. It was removed. I made no worktree. Kept beside this report: `review-whole-mutations.mjs` and `review-whole-probe.mjs`; the first runs from the root of a copy that holds `dist/browser` and `tests`, the second from its `tests/sim/`.

## Unread material

Read whole as an index entry: 83 decisions — the sections Combat, Character skills and nature energy, Discovery and the Understanding, How a program runs, and D-27, D-206, D-213, D-290, D-386, D-416, D-444 and D-548. I also read the binding sentences of D-309, D-310, D-318, D-328, D-340, D-439, D-441, D-482 and D-720. The other decisions of the parts `simulation` and `browser-view` (387 headings) I ran through by their questions.

Left unread though they bear on the change:
- D-363, D-487, D-440 and D-531 beyond what the diff and the tests quote.
- *Rationale* and *Rejected* of most changed decisions, beyond what the diff shows.
- The entries of the invariants I read only where a changed test names one and where the diff touches one.

Guidelines not read whole: `guidelines/styleguide-browser-view.md` (none of its parts opened in this review; the diff has no stylesheet, no colour and no new control), `guidelines/testing.md` (read: the sources of expected values, inputs, changing a test, behaviour, trust boundaries in part; not read: levels, mutation, flaky tests, recipes, examples), `guidelines/coding.md` (the last examples), `guidelines/coding-browser-module.md` (in part), `guidelines/coding-balance-instrument.md` (not opened; no file of `balance/` changed).

## Searches not found or unclear

- Statements that the wolf alone brings the set of combat: only D-145 (finding 1); the other hits speak of the wolf rightly.
- Old counts, "eighteen" skills, "fifty-seven" branches, "42 programs": no hit.
- Places that name „Zawierucha” or `gale` in a list and lack the new spells, over `src`: none.
- A text of the tutorial about the wolf, a fight or an attack, which D-482 would have this change correct: none.
- Screenshots among the commits: none. A reserved choice taken: none found.
