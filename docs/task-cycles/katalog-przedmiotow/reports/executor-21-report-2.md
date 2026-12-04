# Report 2 — executor of slice 21 of the task katalog-przedmiotow

- **Status:** done

The words of a piece of clothing and of the shield in the chest list and the pick are left to slice 24, as the handoff answers.

## Commit and files

Commit `6c101f07201f9dded2b8b9d230bd747ae17e8ea7` on `task/katalog-przedmiotow`, after `1af80bd7`.

| File | Added | Removed | In my *Change* of the plan |
|---|---|---|---|
| `foundations/decisions.md` | 53 | 44 | **no** |
| `guidelines/testing.md` | 1 | 1 | **no** |
| `src/browser/sim/data/gear.ts` | 6 | 6 | **no** (comment only) |
| `tests/sim/catalog-loot-weapons.test.mjs` | 1 | 0 | **no** |
| `tests/sim/pieces.test.mjs` | 1 | 0 | **no** |
| `tests/sim/data.test.mjs` | 26 | 4 | yes |
| `tests/sim/catalog-wearables.test.mjs` | 1 | 0 | yes |

## The *Verification* of each entry (no binding sentence changed)

| Entry | Held now | Left unheld (pair of examples) |
|---|---|---|
| D-379 | added: „Sprawne ręce” on each piece of clothing and the shield at its first rank. Dropped „as the data holds no other food yet”, since the data hold dried berries and mushrooms | „Szybka ręka” on every thing to light, „Szybki posiłek” on foods beyond the berry, „Mocniejszy zwój” on the poultice, „Mocne wiązanie” on the spear, „Sprawne ręce” on the knives and the spear |
| D-121 | the three fibre garments by the first gathered fibre; the leather tunic and the shield by the first beaten wolf; the fur tunic with the fur by the first beaten bear (data and the function that reads the minute) | mushroom and herb by a tile that holds them; a wolf beaten with no room in the backpack; the discovery of a bear beaten in a map run |
| D-454 | each slot standing with its name when empty. The clause „a slot that no item of the data fits among them” is gone: every slot now has an item | a slot no item fits: a new pair, my recommendation, for the human to accept at the merge |
| D-456 | the place of every item of the data and no place for the others (new test, below); a misplaced piece of clothing or shield refused by the load; the earlier clauses on slots and the strike | nothing: the pair is removed |
| D-459 | every place offered with the game's data (check and editor's pick); a place no item fits refused and not offered, on data made for the case (check, editor's pick, rule panel) | the rule that fills the pockets (its pair kept; the parts on the new places and on a list kept in the code removed) |
| D-469 | which kinds are kept piece by piece and that every other is counted; each such kind giving the numbers of one of weapon, clothing or shield; the load refusing clothing or the shield with another kind's numbers | nothing: the pair is removed |
| D-478 | every gain as a comparison of the data's numbers, clothing and shield included | the cooling in worn clothing and the damage of a blow with the shield held (new pair) |
| D-479 | the pairs of the data that grow each skill, and no further skill | nothing: the pair is removed |

In D-121 I also dropped two statements that no longer stood: „the loot entering the backpack, which a later slice gives” (`tests/sim/loot.test.mjs` of slice 18 holds the loot coming into the backpack, under D-480) and the reason „since no encounter of five minutes beats a bear” (that file beats a bear in one game minute with a character of 300 health). The discovery of a bear beaten in a run stays unheld.

On the handoff's „the loot's entry of the chronicle”: no *Verification* I changed speaks of it or claims it. D-340 already says that no test holds it.

## Tests changed that hold a decision's sentence (WAY-03)

- `data.test.mjs`: new case „each item of the data fits the one place D-456 gives it, and every other item fits no slot” with two lines of D-456. It **replaces** „the club fits the main hand, and the stone and the rope fit no slot”, whose assertions it covers (the whole list of places in one `deepEqual`). This case is beyond the letter of the handoff: without it no passing case held that the dried berry, mushroom, firewood and torch fit no slot, which D-456 listed as held (the lists that did are among the cases failing on the base).
- `data.test.mjs`, the case of the pairs each skill grows: two lines of D-479.
- `catalog-wearables.test.mjs`, „Sprawne ręce” case: a line of D-379.
- `pieces.test.mjs`, the case of the mark of keeping: a line of D-469 („Clothing and shields are kept piece by piece, …”).
- `catalog-loot-weapons.test.mjs`, the beaten wolf's case: a line of D-121.

## Other edits

- `guidelines/testing.md`, row of `saved-game.ts`: the cases of clothing and the shield stand on the fibre tunic and the shield, and the case of a misplaced piece is named. I edited the row as the handoff gives, without the method of the testing-guidelines skill.
- `src/browser/sim/data/gear.ts`, comment of `PlaceRow`: the words of the line of gear are present for the places that line names, the main hand and the pocket (D-311).

## Checks

| Command | Exit |
|---|---|
| `python -B .the-way/elements/common/foundation_check.py` (before the commit and after it) | 0, 0 errors |
| `npm test -- tests/sim/data.test.mjs` (run again after the last edit, a comment above the new case) | 0 (63 pass) |
| `npm test -- tests/sim/catalog-wearables.test.mjs` | 0 (10) |
| `npm test -- tests/sim/pieces.test.mjs` | 0 (17) |
| `npm test -- tests/sim/catalog-loot-weapons.test.mjs` | 0 (10) |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 |
| `npx prettier --check` on `gear.ts` and the four changed test files (`data.test.mjs` again after its last edit) | 0 |
| `npx eslint` on the same files | 0 |

Not run: the full `npm test` (the limits of the first handoff). No invariant test changed in this step. The new case of D-456 was not seen failing; it holds no invariant. Two runs of my edit script on the decision log stopped on its own assertion before writing anything (the last entry of the log has no `###` heading after it), and the corrected script wrote the file.

## Own-work check

- **Requirement:** each *Verification* claims only what a passing test holds.
- **Check:** for each added clause I searched the tests for a case asserting it, and read D-379's open items against every test naming a branch of a tree. It showed that no passing case held the whole list of places D-456 spoke of (added the case above) and that D-121's two statements named above no longer stood. I did not read every earlier clause of the eight entries against its tests; the earlier clauses are as slices before left them.

## Walk

None: this step changes the foundation, a guideline, a comment and tests, so it alters no behaviour a user sees.

## Choices

- Pairs removed where I judged the sentences held in whole (D-456, D-469, D-479). Rejected: keeping a pair as illustration, against the template; cost: a pair written again if a part turns out unheld.
- The new case for D-456 rather than listing four items under „unheld”. Cost if wrong: one case to remove.

## Reaches beyond the dispatch

- For the method: `elements/common/way_of_working.md`, `elements/decisions/template.md`, `elements/common/rules.md`, `skill/read.md`, `skill/decide_entry.md` (read after the commit; it changed nothing, since no question or number is new), `elements/decisions/examples.md` and WAY-03.
- The index of the decision log by the sections „Character skills and nature energy”, „Discovery and the Understanding”, „Gear of a character”, „Items kept piece by piece” and „Catalog of items” and the parts `simulation` and `browser-view`: 55 listed in full, read, and the headings of the other 337 run through.
- D-379, D-480, D-311 (the passage on the line of gear), the invariants `first-exploration-discovery` and `new-account-first-pass`, the glossary's `gear` and `Understanding`, the part map's `browser-view`; a search of every *Verification* for what stays unheld of loot, clothing, shields and wear.
- `tests/sim/loot.test.mjs`, `skills.test.mjs`, `eating-time.test.mjs`, `craft-and-tend.test.mjs`, `program-editor.test.mjs` (the cases naming branches).

## Working copies

`.runs/executor-21/` (the index, the edit scripts, logs): removed. No worktree made in this step.

## Other places that state what changed

Searched: every *Verification* of the decision log for „no test holds”, „Unheld” and „later slice” beside loot, clothing, shield, garment and wear; the invariants, glossary, part map and environment facts for the numbers of the eight entries (only the *Derives from* of the two invariants of D-121, unchanged in meaning).

Changed: the places of the handoff, all outside my *Change* but the two test files.

Only named, outside my *Change* and the handoff:

- `foundations/decisions.md:8369-8373`, D-128 *Verification*: „Unheld: the loot entering the backpack, which a later slice gives”, stale since slice 18, and the same reason about the bear that I dropped from D-121. A skin brought into a full backpack is still untested as a discovery.
- `foundations/decisions.md:7428`, D-480 *Verification*: by an agent alone, though `tests/sim/loot.test.mjs` carries lines of D-480.
- `src/browser/view/character-gear.tsx:9`, `tests/view/character-gear.test.mjs:163` and the failing cases my first report lists: later slices, as the handoff gives.

## Unread material

- `elements/decisions/skill/projected.md`: not read, no projected mode.
- The invariants whose *Part* names `simulation`, `browser-view` or `every`, beyond those named above and in my first report: not read; no binding sentence changed.
- Of the decisions the index lists, only those named above were opened whole.
- Both handoffs: read whole.

## Searches not found or unclear

- The handoff names „the loot's entry of the chronicle” among what stays unheld; none of the eight entries speaks of it (D-340 does).
- D-128 and D-480 are stale since slice 18 and stand in no list of the handoff.
