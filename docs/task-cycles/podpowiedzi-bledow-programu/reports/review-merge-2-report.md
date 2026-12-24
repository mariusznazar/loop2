PASS ce1b8f26f871cf4609afa0cb952483b690b3a46f

# Review of the second reconciliation with the target branch

The two sides hold together: no blocking finding, 1 Minor in scope, 0 out of scope.

## Findings

### Critical

none

### Important

none

### Minor

1. **D-306 lost two texts of this task in the merge.** `foundations/decisions.md`, D-306, Rationale and Rejected.
   - Lost from the Rationale: „The mark answers why a rule does not start and is no wish to change the rule, so a click on it leaves the list where it is.”
   - Lost from the end of Rejected: „for the click on the mark, unknown” (main's text for the targets of „Zaklnij” stands there alone; both belong).
   - Why it matters: this was the only place in the foundation that gave the reason for the one click on a row that opens no editing. The Rejected line no longer says that what was weighed for it is unknown. The merge report says that no sentence of either side was rewritten and names only the insertions into Verification, so the loss would go unseen.
   - Evidence: `git show 5fc474a4:foundations/decisions.md | grep -c "The mark answers why"` gives 1, the same command at `ce1b8f26` gives 0. A comparison by words of all entries shows D-306 as the only entry that lost text of either side.
   - Grade: the answer of the entry and its Verification are whole and agree with the code, so no reader learns a wrong rule. I recommend putting both texts back before the merge; it is a change of text alone and touches nothing the running measurement reads.

## What holds

- **Conflicts.** Against git's own merge, the hand edits are only the ones the author's report names, plus the loss above. Every other decision this task or main changed stands word for word.
- **Save version 31.** Version 30 is on main without `ruleFaults`, so the raise is needed. The strict load refuses the document of 30 as `version`, and refuses its content under number 31 as `shape`. The reader carries it, enchantments included, names nothing as lost and starts with no marks.
- **Frozen documents.** `DOCUMENT_OF_30` is deep-equal to `DOCUMENT` of main's fixture at `d93b9cc1`. The remaining `DOCUMENT_OF_29` is deep-equal to the removed copy of the branch. The current fixture differs from main's only in `ruleFaults`.
- **„Zaklnij” and the backpack.** `enchanted` in `src/browser/sim/enchanting.ts` only takes one fang and writes into the worn piece, so `addsToBackpack: "none"` is true for all four (D-792).
- **No false mark.** Each of the four actions with each target on every map is silent alone, with „Mam co najmniej 2 kły” and with „Zapas poniżej 0” (1479 cases, both branches bought). It is `covered` under „Zawsze → Wędruj” and `contradictory` with contradicting conditions, and silent on the three maps that suppress enchanting. „Żarem” and „szronem” with no bought branch are silent; the author's probe had not judged them with the branch bought.
- **In a map run.** „Wędruj” above „Zaklnij płomykiem” gives the mark after the count when club, fang and energy are there, and none when the fang is missing. „Zaklnij” above „Wędruj” fires and gets no mark. Each state loads strictly.
- **Threshold.** The threshold of sticks is the same with and without enchanting rules in the program. No rule gathers a fang, so a missing fang gives no threshold mark.
- **Advice.** `shared-condition.ts` reads conditions alone and main adds no kind of condition, so the new actions change no advice.
- **Main's changed reference programs** have no fault on their maps (`rule-faults-reference.test.mjs`).
- **Noun „Zaklęcie”** in `rule-fault-words.ts` cannot be reached today, as the author says.

Changed invariant tests: `save-version` and `saved-game-reader`, moved to 31 with 30 added to the refused and the carried versions; nothing weakened.

## Declined to judge

- The balance of enchanting and the new loot of main's reference programs: main's own work, held by the running `progression` measurement.
- Main's faster checks (`scripts/test.py`, D-951): this task touches none of them.

## Checks

- `node .runs/review-merge-2/p.mjs` (kept as `review-merge-2-probe.mjs`): exit 0.
- `node .runs/review-merge-2/live.mjs` (kept as `review-merge-2-live.mjs`): exit 0; five map runs of 100 game minutes.
- `node --test --test-concurrency=2` on 14 files (item-sources, rule-faults, rule-faults-reference, fault-marks, fault-marks-kept, carried-versions, carried-fields, saved-game, saved-game-pieces, saved-game-spells, enchanted-piece, enchanting, rule-fault-words, rule-fault): 339 passed, 0 failed, exit 0, 8.5 minutes beside the measurement. The handoff asked for one process at a time; this ran two.
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors.
- Comparison by words of every entry of `foundations/decisions.md` at the base, both parents and the merge: finding 1.
- Not run: the whole suites, build and typecheck (the handoff excludes repeating them); I used the built `dist/` that stood in the worktree. The browser: no finding needed it. The `progression` measurement: not mine, and its result was not known when I wrote this.

The probes import by relative paths and run from a directory directly under `.runs/`. The first also needs `fix30.mjs` (`git show d93b9cc1:tests/sim/saved-game-fixture.mjs`) and `b29.mjs` (`git show 5fc474a4:tests/sim/carried-document-29.mjs`) beside it.

No check ran longer than 15 minutes.

## Reach beyond the dispatch

- D-305, D-306, D-790 to D-793, D-810, D-811 in `foundations/decisions.md`: the entries both sides brought on the touched parts.
- `guidelines/coding-saved-game.md`, whole: the rules of the save version and the frozen documents.
- Main's diff of `src/browser/sim`, `src/browser/view` and `guidelines`: to look for conflicts git does not see.

## Working copies

`.runs/review-merge-2/`: probes, two old test files and logs. Removed. `.runs/measure/` untouched.

## Unread material

- D-794 (enchantment on Zbocze — grań) and the changed text of D-58, D-120 and D-720: not read whole; seen only through the code and the guidelines' diff.
- Main's diff of `src/browser/view`: read in part (the start, up to `body-row.ts`).
- `guidelines/testing.md`, `guidelines/coding.md` and `guidelines/styleguide-browser-view.md`: only main's diff.
- Rationale and Rejected of D-790 to D-793.

## Searches not found or unclear

none
