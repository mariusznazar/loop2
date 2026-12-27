PASS c738f6962c7c9fa874541cf3e5f980c7b5a6ca1c

# Review of slice 13, range 69eb6669..c738f696

Blocking: 0. Minor: 2. Out of scope: 0.

## Findings

### Critical

None.

### Important

None.

### Minor

**M1. Four *Verification* lines still say that no test checks what this slice's tests now check.**
- Places: `foundations/decisions.md:6492-6507` (D-131: "or that the count of extracted pieces goes to zero as that of made ones does"), `:6662` (D-136: "that the pieces of a material extracted on the map count as those of an item made there do"), `:7709` (D-484: "or that the ores that do not count leave the backpack first"), `:15681` (D-474: "or „Wyrzuć” among extracted pieces").
- Why it matters: a later agent reads these parts as unchecked and compares by hand, and does not learn which test breaks with them.
- Evidence: `tests/sim/extracted-here.test.mjs`, tests 1 and 3 (D-131), 4 and 5 (D-136, D-484), 4 (D-474). Breaking the built code made each of them fail (see *Checks*).
- The slice's *Change* does not list `foundations/decisions.md`, so this is work for the return step, not a fault of the executor. Each sentence keeps its other unchecked parts.

**M2. The comment on the field of the count still speaks of made items alone.**
- Place: `src/browser/sim/types.ts:499-502`, "For each counted item made in this map run that still counts as made here".
- Why it matters: the record now holds extracted ore too, and this is the comment a reader of the type sees. The same change corrected the matching comment in `saved-game.ts` and the guideline paragraph.
- Evidence: the line itself; the executor's report names it and leaves it, as the file is outside the slice's *Change*.

## The executor's concern: the reader does not compare the ore count with the map

Judged correct, no finding. The slice's *Goal* gives "or as today's rule for made pieces says"; that rule does not compare the count with the map's condition; D-213 refuses only a badly formed document; section 5 of the spec gives the reader "from 1 up to the number the backpack holds" and states "only on a map that asks for it" as a separate sentence, which the simulation holds (`madeOnOrder` with `askedItems`, case "another map" of `tests/sim/extraction.test.mjs`). The guideline paragraph now says this and agrees with the code. No change of D-213 is needed.

## Trust boundary (`saved-game.ts`)

The code of the reader is unchanged; only its comment differs. Crafted `madeHereCounts` on a run with 3 ores in the backpack: `__proto__`, `constructor`, `toString`, 2^53+1, -1, `null`, `true`, `[1]`, `1e400`, `{"valueOf":1}`, a list in place of the record, a text in place of the record, `whetstone` (kept piece by piece), and a valid ore beside an unknown item are each refused as `shape`; `{"ore":3}` loads. No input threw.

## Declined to judge

- The reader of older and damaged documents (`carried-save.ts`) passing over the ore count: the slice does not change it, and it passes over every count as before.

## Checks

| Check | Result |
| --- | --- |
| `npm test -- tests/sim/extracted-here.test.mjs` | exit 0, 5 of 5 |
| `npm test -- tests/sim/saved-game-extracted-here.test.mjs` | exit 0, 2 of 2 |
| `npm test -- tests/sim/saved-game-made-here.test.mjs` | 8 of 8 passed |
| `npm test -- tests/sim/extraction.test.mjs` | 21 of 21 passed |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `npx prettier --check` on the three changed code files and `stryker.config.json` | exit 0 |
| `npx eslint` on the three changed code files | exit 0 |
| `heavy.py -- npm test -- tests/quality/test_mutation_test_selection.py` | OK, 1 test |
| `.the-way` HEAD against the gitlink | equal (41f4444b) |

Manual check, breaks of the built code in a copy of `dist/` and `tests/sim/`, the two new test files run against each:

| Break | Failed tests |
| --- | --- |
| the count falls when counted ore is taken first | 4, 5 |
| the count is never lowered | 4, 5 |
| a split counts one ore | 4 |
| `nothingCounted` keeps the counts | 1 |
| a new map run starts with a count | 3, 4 |
| the reader refuses every ore count | 6 |
| the reader drops the upper bound | 7 |

This covers the two tests the executor did not see failing (the new run and the reader's accept case). No test computes its expected value with the product's code, and no product code was added for a test.

Not run: the full suite (the cycle's own run). No walk is due: the slice changes no behaviour a user sees, which agrees with the diff.

## Reaches beyond the dispatch

- `foundations/decisions.md` D-213 and D-136, whole: the reader clause and the sentences the tests quote; D-469, whole (search hit for the counted record).
- `task.md` and `plan.md`, lines found by search: the reader clause and the owner of the *Foundation entries* rows.
- `src/browser/sim/`: `made-here.ts`, passages of `landing.ts`, `extraction.ts`, `programs.ts`, `saved-game.ts`, `types.ts`: where the count is written, lowered, reset and read.
- `tests/sim/`: `laid-map.mjs`, lines of `extraction.test.mjs` found by search.

## Working copies

`.runs/review-slice-13/` (a copy of `dist/` and `tests/sim/`, `mutate.py`, `probe.mjs`), removed by its full path. No worktree or clone; no `node_modules` in it. Nothing from it is needed by a finding.

## Unread material

- `src/browser/sim/saved-game.ts`: lines 1440-1640 only, and search hits.
- `tests/sim/made-here-leaves.test.mjs` and `foundations/part_map.md:37-53`: not read.
- The rest of what the section names was read.

## Searches not found or unclear

- The *Goal*'s clause "on a map that asks for it alone ... or as today's rule for made pieces says" offers two readings in one sentence; resolved above.
