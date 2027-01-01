FAIL 9f07519281388922aa6136d6e0d938a8073bcb01

# Review of the fix of the whole change's findings

Range: `ae3c7ed1b..9f0751928`, commits `e0bcc883e`, `18096810c`, `34b069924` and their merges.

## Blocking findings: 1 (new, in the fix)

### 1. Important. D-1352 says all of it is checked, but one part of its new sentence is not (commit `34b069924`)

- **Where:** `foundations/decisions.md:16385` (D-1352, second paragraph and *Verification*), `tests/balance/meat-stock.test.mjs` (the two cases on the supplier).
- **The entry:** the supplier of a fed attempt brings carcasses out "by the same rule", that is, only where it is measured with the cook and its map has a creature that leaves such a carcass. *Verification* now reads `none`, which by the template means no unchecked part.
- **What is missing:** both cases use the cook on „Las — wataha” as the supplier, so neither has a supplier to which the rule gives nothing. The case of a candidate without wolves, or played by the mage, has no feed.
- **Shown by:** I made `triedFor` treat every supplier as the cook on a map with wolves. All 10 tests of `meat-stock.test.mjs` still passed. The probe beside this report shows the difference: for a mage on the map with wolves the right code names no carcass, and the changed code names two.
- **Why it matters:** the code is right today. But a mage's map can supply a cook's map, so a later change could put meat into the cook's stock that only the cook can win, with no test failing and an entry that says nothing is unchecked. A part of a binding sentence with no test and no mention in *Verification* is Important by the review method (WAY-419).
- **Smallest fix:** in "the supplier of a fed attempt brings out the carcasses of the dish its candidate takes", add two suppliers: the same one with `archetype: MAGE`, and `DEEP`. Each is to get no carcass. *Verification* can then stay `none`.

## The findings of the findings file

| Finding | Verdict | Evidence |
| --- | --- | --- |
| 1. D-1352 and the skill say less than the instrument | fixed | The entry and both copies of the skill (byte for byte the same) now give the supplier's carcasses and exempt the supplier from the last sentence. This agrees with `triedFor`. Blocking finding 1 is about the check of the new words, not about their truth. |
| 2. Only the wolf's carcass counts | fixed, in the words | The entry and the skill say the meat counts as the one kind with the fewest pieces, and that a map with bears alone gives none. This agrees with `withCarcasses`. |
| 3. Place of those fed counted per group | fixed | New case in `scene-landscape.test.mjs`, passes. It has one rock that is a fault for the residents and none for the lynxes, and one that is a fault for the lynxes. I did not repeat the executor's two breaks. |
| 4. `some` to `every` in `map-checks.ts` | fixed | The case has two resources, only one with the mark, so `every` would not refuse the map. Read, not run as a mutant. |
| 5. The version 52 save | fixed | The new case asserts the three solved maps, and neither dish in the Understanding or the chest. |
| 6. Comment "the last two maps" | fixed | Reads "two maps of the cook". |

## The two other fixes in the range

- **The measurement crash (`e0bcc883e`): right.** The supplier's carcasses for the list and for the fill target are now added into one entry, so the trip list names the item once. The new case runs the fed attempt itself and expects 1 + 2 = 3. It fails when either of the two sources is dropped. Lists with one source keep their result. The measurement of „Las — wykrot” on GitHub now ends.
- **`dishes.test.mjs` (`18096810c`): right.** It names the exact dishes each program holds and asks for, both new programs included, and still holds every other program to none.

## Minor findings: 1

- `balance/character.mjs:187` still says "meat as the carcasses it is dressed from (D-1352)", the words the fix narrowed in the entry. Not false, only looser.

A second change of the instrument also passed the tests: taking the candidate's own count in place of the count of the fill target. I do not report it as a finding, since each run is cut to what the chest lacks of the fill target (`bringingLacked`, D-952), so the stock does not change.

## Declined to judge: 1

- „Las — wykrot” at 61 % against 57 % on main. Point 12 of the task says the results of the earlier maps do not change. The plan, first row of *Choices*, foresaw that this map may move, since by D-438 the cook's practice comes from every earlier map in the data. The executor did not verify that this is the cause. It is to be named in the request.

## Checks run, at `9f0751928`

| Check | Result |
| --- | --- |
| `npm test -- tests/balance/meat-stock.test.mjs` | exit 0, 10 of 10 |
| `npm test -- tests/balance/dishes.test.mjs` | exit 0, 11 of 11 |
| `npm test -- tests/balance/craftwork.test.mjs` | exit 0, 42 of 42 |
| `npm test -- tests/sim/fed-map.test.mjs` | exit 0, 9 of 9 |
| `npm test -- tests/sim/hut-and-wreck-maps.test.mjs` | exit 0, 12 of 12 |
| `npm test -- tests/sim/land-bounds.test.mjs` | exit 0, 6 of 6 |
| `npm test -- tests/sim/carried-versions.test.mjs` | exit 0, 109 of 109 |
| `npm test -- tests/view/scene-landscape.test.mjs` | exit 0, 28 of 28 |
| Five hand-made changes of `balance/stock.mjs` against `meat-stock.test.mjs` | 3 caught, 2 passed (finding 1 and the one named above) |
| `node review-fix-1-probe-supplier.mjs <root of a worktree with a build>` | exit 0 |
| `foundation_check.py` | 0 errors |
| `check_instructions.py` | 0 errors, 0 warnings |
| `git diff --check` | clean |

Not run: the full tests. I saw no GitHub test run of this head; the measurement run 53124112423 is of `18096810c`, and only its state was looked up. ESLint and Prettier were not repeated here; the executor left `hut-and-wreck-maps.test.mjs` out of ESLint, where one comment changed. No check took over 15 minutes.

## Reaches beyond the dispatch

`balance/craftwork.mjs`, `balance/progression.mjs` and `balance/character.mjs` for what the supplier's list and the fill target hold; D-438, and rows of `task.md` and `plan.md`, for the change of „Las — wykrot”; the decision template of the-way for what *Verification* `none` means.

## Working copies

A git worktree at `.runs/review-whole/head` and scratch files beside it. Both were removed and `git worktree prune` was run. The probe `review-fix-1-probe-supplier.mjs` stays beside this report.

## Unread material

None of the dispatch.

## Searches not found or unclear

None.
