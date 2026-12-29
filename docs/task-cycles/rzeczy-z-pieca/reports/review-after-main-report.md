PASS 97110008cfb558114a4555c1a87389ac21a7e4c4

Review of this task's part of `cc74f136a..97110008c`: renumberings a0d3f9ac8 and 1deaf9aca, the resolutions of merges a32d05b29 (PR 287) and 05f679463 (PR 288), and slice 21 (97110008c). Main's own changes were not reviewed. No finding.

## Findings

### Critical

none

### Important

none

### Minor

none

## What was judged and holds

- **Renumberings.** Each commit changes nothing but the number, compared line by line. At the head every D-1021 is the breastplate, and every D-1016, D-1017 and D-1018 is main's (the lantern, the cook, the pick by kind). No number stands twice. Against main's list of decisions the branch adds D-1021 and rewords the question of D-956, as before.
- **Merge a32d05b29.** Both sides are kept in every conflict:
  - `gear-lines.ts` gives the lantern its minutes alone, before the line that reads a warming number the lantern does not have, and gives the breastplate its blows, its reduction and its warmth.
  - The comments of `program.ts`, `pieces.ts`, `items.ts` and `knowledge-facts.ts` name both the armour and the lamp, and the two tools of extraction. A line doubled in the comment of `items.ts` is gone in the second merge.
  - `invariants.md`, `environment_facts.md` and the README hold the entries of both sides.
- **Saved game, version 39** (trust boundary). The constant rises by one; the reader and the strict load are unchanged by this task.
  - `carried-document-38.mjs` equals main's `DOCUMENT` value by value.
  - The current document differs from it by the version and by the counts of the two new items alone, eight places.
  - The dropped test of version 37 is held whole by main's: refusal, campfire, what is left, and the satiety and nature energy of all three characters.
  - The test of version 38 fails when the built constant is put back to 38, so it does see a version that was not raised.
- **Merge 05f679463.** One file holds the worn rows, `item-rows-clothing.ts`, with the breastplate's row unchanged but for `group`. `items-worn.ts` has left no mention in code, guidelines or tests. The check of an unknown key works on the new constant: on a copy of the source, `blwos` in `armour` and `armuor` in the row each gave one error, a missing `group` gave two, the untouched copy none.
- **`group`.** The iron pickaxe is among „Narzędzia” beside the pickaxe, the breastplate among „Ubrania i osłony” beside the shield. That name covers armour, so it does not go against "armour and no piece of clothing" (D-1021).
- **Slice 21.** `node scripts/cook-sprites.mjs` writes the very files committed. The layer stands in the same order as for the mage and the craftsman. In the frames I looked at (standing, running, dying, bare and in full dress) the plate covers the cook's wider torso, the shoulder plates sit on the arms, and the pickaxe covers no face. README and the list of packs name the new files. The short check reads as in slice 20, by the executor's report.

## Declined to judge

- In „Naostrz” one image lays the head of a pickaxe over part of the face, on all three characters, the plain pickaxe included (executor 21's observation): a shared movement from before this task.
- D-1021's *Verification* still says that no test checks it: on the return step's known list, under its former number D-1016.

## Checks run

| Check | Exit | Result |
|---|---|---|
| `git rev-parse HEAD`; `git status --short` | 0 | 97110008c; clean before and after |
| `npm run typecheck`; `npm run build` | 0; 0 | |
| `node --test --test-concurrency=2`, through heavy.py: every test file that differs from main, and those of the saved game, carried versions, lantern, camp, pieces, worn things, pick, icons and sprites | 0 | 2098 pass, 0 fail, 18 min 17 s; the six tests merge-3-report.md left failing are in these files |
| the test of version 38 on a built constant put back to 38 | - | fails, as it should; built anew after |
| type check of a copy with a misspelled or missing key, three cases | 1 each | above |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 errors, 0 warnings |
| `scripts/test.py` on the size test, `test_icon_file_content.py`, `test_sprite_file_content.py` | 0 each | 2, 2 and 6 pass |
| `npx prettier --check`, `npx eslint` on the changed data, saved-game, pick and icon files | 0; 0 | |
| `node scripts/cook-sprites.mjs` | 0 | no difference to the committed files |

**Not run:** the full gate, the rest of `tests/quality` and `tests/invariants`, `tests/browser`, `tests/balance` beyond the files this branch changes, and the rest of `tests/sim` and `tests/view` (CI on the request is the final gate); the short check and the walk, which slice 21 ran.

**Longer than 15 minutes:** the focused tests, 18 min 17 s in 2 processes. Most of it is `carried-fields-*.test.mjs`, one file for each of 13 versions at 80 to 130 s; they run in parallel by file, so more processes shorten it, and each raise of the version adds one more.

## Reaches beyond the dispatch

- `node scripts/cook-sprites.mjs` writes over the tracked pictures of the cook. I ran it in the worktree to compare them; the content came out the same and git shows no change, but it was a write to tracked files in a read-only review.
- `reports/merge-3-handoff.md` and the picture `reports/executor-21-probes/a screenshot of the cook's ready hands (kept out of the record)`.

## Working copies

`.runs/review-main/` (probes, a copy of the source, logs): removed. No command of mine is left queued or running.

**Unread material:** `tests/sim/carried-document-38.mjs`, compared by program and not read. Of the decisions main added, D-1018 read whole; D-1016 and D-1017 by their heads and mentions.

**Searches not found or unclear:** none
