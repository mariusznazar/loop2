# Return step — tusze-i-mieso

**Status:** done

## Commit and files

`e50abc145` — `docs: :memo: state the room of the backpack and the chest in places where pieces still stood`, on `task/tusze-i-mieso`, base `fe072a83d`. Not pushed. 30 files, +58 / -55.

- `foundations/decisions.md` (D-85, D-992), `guidelines/testing.md` (the quoted exemplar title).
- `src/browser/sim/data/camp-programs.ts`, `src/browser/sim/revealing-events.ts` (one comment each).
- `tests/sim/`: `camp-cooking`, `camp-dressing`, `camp-pick`, `camp-programs`, `chest-leave`, `data`, `discovery`, `dismantle`, `free-places`, `gather`, `gear-acts`, `gear-transfer`, `judging-whole-take`, `kept-out-items`, `loot`, `over-limit`, `saved-game`, `saved-game-pieces`, `summon`, `traits`, `trip` (`.test.mjs`), `reference-programs.mjs`, `saved-game-fixture.mjs`.
- `tests/view/`: `character-gear-pick`, `chest-leave`, `run-screen-phone` (`.test.mjs`).

Only comments, test titles, quoted sentences and entry wording changed. No product behaviour and no assertion changed.

## Entries written here

| Entry | Mark | English | Polish |
|---|---|---|---|
| D-992 (row 20 of the plan's table; this rewording is beyond the row) | `the cycle's` | The stock of a camp program takes numbers from 0 to 60, as many as the chest has places. | Zapas w programie obozowym przyjmuje od 0 do 60, czyli tyle, ile miejsc ma skrzynka. |
| D-85 (outside the plan's table) | `the cycle's` | The unit exemplar case is renamed to speak of the places of the backpack; the same case stays the exemplar. | Wzorcowy test jednostkowy nazywa się teraz od miejsc w plecaku; to nadal ten sam przypadek. |

- D-992 before: „which is as many pieces as the chest holds”. After: „which is as many places as the chest holds”. A carcass takes 5 places, so 60 is no longer a number of pieces.
- D-85: the case title in the binding sentence, „pieces of all items” to „places of all items”, changed together with the test title and `guidelines/testing.md`. The review of the fix asked for the three to change together. *Rationale* stays.
- No pair of examples added. No *Verification* field changed.

## Settlements

- All 30 rows of *Foundation entries* stand from the foundation step (`foundation-report.md`). *Settlements to record* rows 1-11 and 13-17 each have their place there. No row or projected entry the code makes true is missing.
- New decision, choice that binds after the merge: none. The choices the reports of the slices name are either held by D-1310 to D-1315 and the changed decisions, or are choices of how to build that stay rows of the reports.
- Environment fact: none; the change rests on no source outside the product.
- Glossary: none. „place” is used in its ordinary sense of room for a thing and D-64 defines it; „carcass” and „dressing” carry the meaning of the field.
- Part map: no change; the foundation check claims every file.
- Invariants: none written or altered.

## Comparison of entries with the code

The search of the log for piece wording about room found D-85 and D-992. The search for loot, hunger, food and camp-work wording found no further sentence the code contradicts. The review of the whole change had judged D-1310 to D-1315 and the changed decisions against the code. I also checked:

- D-305 does not name „Opraw” among the other ways a missing thing may come. No false mark follows: meat is gathered from no tile, so `lacksOf` (`src/browser/sim/rule-faults.ts`) gets no supply for it and judges no lack.
- D-289, D-306, D-311 and D-515 keep their unchecked parts about „Opraw” and about a thing of more than one place: I found no test that holds them.

**Parts and their checks:**

- D-992, the range 0 to 60 of the stock at the camp: `tests/sim/camp-programs.test.mjs`, „at the camp the stock takes up to 60 and the campfire up to 1440, on a map 50 and 120”.
- D-85, which case is the unit exemplar: unchecked; its *Verification* is already a comparison by an agent.

## Checks

| Command | Exit | Result |
|---|---|---|
| `npm run build`, then `node --test --test-concurrency=2` on the touched test files (through `heavy.py`, 17.7 GB free before) | 0 | 615 tests, 615 pass |
| `python -B .the-way/elements/common/foundation_check.py` (before and after the commit) | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 errors, 0 warnings |
| ESLint and Prettier `--check` on the changed `.ts` and `.mjs` files | 0 | clean |

Not run: the full gate (CI); the type check (comments alone changed in `.ts`, and the build passed). `.runs/proof/` not touched.

The comments of `tests/sim/reference-programs.mjs` changed. The programs did not.

## Own-work check

Requirement most likely missed: a place that still states the room in pieces. Check: a search after the edits for „pieces of all items” and „as many pieces as the chest / its height / the entry” over the files git lists, without `.the-way`: no hit. The search does not cover other wordings.

## Other places that state what changed

Searched the files git lists, without `.the-way`: `pieces` within 60 characters of backpack, chest, cap, capacity, full, room; „sztuk”; „how many pieces”, „all items together”; „as many pieces”; the warning „najwyżej … sztuk”; the skill counts; `version 47`; „makes or cooks”; „skin and fang”; the hunger wording.

- Changed: the places listed under *Commit and files*, the four of `fix-whole-report.md` among them, and `tests/sim/loot.test.mjs` header. Also two lists the carcasses and meat made incomplete (the comment over `withCatalogItems` in `saved-game.test.mjs`, the list of recipe items in `discovery.test.mjs`) and one test title (`loot.test.mjs`, the rows of the creatures). Rewrapped the three long comment lines of the first new Minor of `review-fix-whole-report.md`.
- Left: the data field `carries.pieces` of an item row (`src/browser/sim/data/items.ts`), a name in the code; its doc comment says places. „pieces” where it counts things in a hand, a list or a test's data and states no rule about room. „The cap of 10 pieces carried in is the predecessor game's” in `data/maps.ts`, which tells of another game. *Rationale* of D-85 and records of earlier cycles.
- Repeats of code: none; no code was taken over.

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| Rename the exemplar case and its quote in D-85 | leave the title, which states the old rule | one title in three places |
| Keep the key `carries.pieces` | rename it to `places` across data, simulation and tests, a change of code in this step | a reader of the row meets „pieces” for places |

## Reaches beyond the dispatch

`foundation-report.md`, `review-whole-report.md`, `proof-report.md`, `fix-ci-2-report.md`, the plan's head and the executor reports by search, to find leftover places and choices; `.the-way/elements/decisions/skill/SKILL.md`, `read.md`, `decide_entry.md`, `elements/common/way_of_working.md` in part, `elements/glossary/skill/SKILL.md`; WAY-95 by search.

## Working copies

`.runs/return-step/` (scan and edit scripts, copies of the log at two commits, build and test logs) and one search output in `.runs/`: removed. No worktree or clone was made.

## Unread material

`foundations/decisions.md` was read by search and by entry, not whole. `elements/decisions/template.md`, `elements/common/rules.md` and the examples that the decision skill names were not read in this run: the two edits change one word each and add no field. `plan.md` was read in its head only.

## Searches not found or unclear

none
