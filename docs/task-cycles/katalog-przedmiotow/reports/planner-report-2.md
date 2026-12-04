# Planner report 2 — katalog-przedmiotow, repair of the plan

- **Status:** done with concerns
- **Plan:** `.runs/task-cycles/katalog-przedmiotow/plan.md` (rewritten)
- **Size report:** `.runs/task-cycles/katalog-przedmiotow/plan-size.md` — 30 slices, every one `fits` or `fits by ranges of <file>`; the script ended with 0.
- **Check result:** slice_size passes for all 30 slices; no product test ran (no slice made).

## What the repair changed

1. **The foundation entries are written by the agent of the foundation entries, not by slices.** The table now numbers its rows 1–22. Rows 1–18 are the environment facts of the icons with the change of `icon-credits`, every decision changed and every new decision. That agent writes them before Slice 1, together with the decision lines of the tests that quote a changed sentence; the plan lists the fourteen test files the base's search found. Each row that rests on one of my choices names it (C1–C3, C5–C12, C15, C18, C19), and Choice C5 now carries each icon's folder, so the writer of row 1 gets the files word for word. No slice changes `foundations/`.
   - Gone: the former Slice 1 (the icon facts) and the former Slices 12 and 13, whose whole content was decisions and their quotations.
   - Kept, without the decisions: the former Slice 14, now Slice 11, which still fixes the expectations of four view tests.
   - The test fix of the former Slice 12, `tests/sim/craft-and-tend.test.mjs` pricing „Zjedz” by its target, moved to Slice 4.
   - The slices that mixed decisions with code — 1, 2, 14, 17, 18, 21, 22, 23, 25 — keep their code and tests and name in *Goal* and *Read* the rows they rest on.
   - Every slice keeps its *Model*; no slice writes an entry, so none needs to be raised.
2. **No entry has to wait for its code.** I checked the reports of `.the-way/elements/common/foundation_check.py` (its docstring): quotations of the `decision:` lines, references, fields, the size of binding sentences and "a decision that nothing holds". A changed decision is held by the tests that already cite it. A new one (rows 9, 10, 13, 17) holds itself by `- complies:` / `- violates:` lines in its *Verification* until the slices' tests cite it. The plan's note under the table asks the writer for those lines. The rows of guidelines (19–22) stay with the slices.
3. **Slice 30's material** goes to `.runs/task-cycles/katalog-przedmiotow/request-material.md`, outside `reports/`.
4. **Reading added:** D-64 to the slice of the loot (Slice 18), D-145 to the slice of the shield (Slice 23), D-454 to the slice of the screen Postać (Slice 24).
5. **The decisions the plan changes were read whole:** D-58, D-63, D-72, D-121, D-128, D-144, D-145, D-175, D-177, D-192, D-290, D-310, D-318, D-340, D-363, D-379, D-380, D-401, D-443, D-455, D-456 and D-469, with *Verification*, *Rationale* and *Rejected*. The plan was missing these, now corrected:
   - D-121 *Verification*: "each revealing event … bringing exactly what this decision gives it", and "the first gathered fibre bringing the rope and the first gathered stone the club". The new items revealed by the first gathered stone (Slice 17) and fibre (Slice 21) break `tests/sim/discovery.test.mjs` there too, not only in Slice 14. That file is now in the *Change* of Slices 17 and 21.
   - D-469 *Verification*: "every row of the items' data carrying the mark of its keeping, and only the club kept piece by piece". This is false from Slice 17. Row 15 has the writer change that *Verification*, and Slices 17 and 21 change `tests/sim/data.test.mjs` where it lists the kinds kept piece by piece.
   - D-363 *Verification*: "„1 jagoda” for eating, the first food of the data". D-310's examples and *Verification* use „brak opału: patyk”. Row 2 names both for the writer.
   - D-290 *Verification* names „Patyk” and „Tłuk” as the targets of „Uderz”. Row 8 adds the knives and the spear, and Slice 28 follows it.
   - D-379 *Verification* lists the items of „Mocne wiązanie” (the club; the stick, the rope and the bandage none) and of „Sprawne ręce” (the rope and the club). Row 6 names the spear and the new items of the tree.
   - D-63's binding sentence prices lighting by "the sticks they use"; row 5 says the piece of its target. D-128's *Verification* lists the kinds of revealing event; row 11 adds `beaten`. D-401's *Verification* names version 12 and 13 for the strike; row 3 adds the bound of version 15.
   - Nothing in D-58, D-144, D-145, D-175, D-177, D-192, D-318, D-340, D-380, D-443, D-455 or D-456 asks more than the rows already give.

## The saved game (repair 4)

Nothing this change adds to a map run's state needs a change of `src/browser/sim/saved-game.ts` beyond Slices 2 and 19. From the code I read:

- **The event of the loot.** A `GameEvent` is returned by `stepMinute` and `finishMinute` (`src/browser/sim/run.ts`, the type at lines 107–122) and held by no field of `MapRun`. The chronicle that reads it lives in the page's memory (D-339). The plan keeps the event out of the game state (Choices C8 and C12, Slice 18's *Goal*). The pieces of loot land in the backpack. Its keys are those of the items' data, which the load reads by `ITEMS`; the new keys come through the rewrites of the version 16 document in Slices 14, 17 and 21 (Choice C4).
- **The wear of clothing and of the shield.** Both are the field `wear` of a `Piece` (`src/browser/sim/pieces.ts:26-30`), which the load reads in `piece` (`src/browser/sim/saved-game.ts:732-743`): today `numbers` exactly `damage` and `blows`, and `wear` below `numbers.blows`. A piece of clothing or of the shield reaches that function from the gear, the backpack, the chest and the result of an encounter alike. Slice 19 changes it to read the numbers of each kind and the wear below its limit number, and is marked with the trust-boundary risk.
- **A piece of the shield in an encounter's result.** `combatResult` (`saved-game.ts:1162-1209`) reads `gear`, `gearPieces`, `backpack` and `backpackPieces` with the same `gear`, `gearPieces` and `pieceList` as the map run, so Slice 19's change covers it. A creature's strike in the record of a turn is read with any `damage` from 0 (`saved-game.ts:980-987`, `finite(read.damage, 0)`), so a blow lowered by the shield loads unchanged. Choice C12 adds no field to the record of a turn at a break.
- **The new kind of revealing event.** The Understanding keeps only lists of identifiers of trees, actions, conditions, items and creatures (`understanding` at `saved-game.ts:393-408`; the items checked against `DISCOVERABLE_ITEMS`). No revealing event, of any kind, is stored. New items enter the list through the data, with no change of the load.

## Concerns

1. **The view's guidelines nearly fill a slice's reading.** The same holds as in the first report, so eleven slices touch the view. The answer to question 2 is applied: the slices changing only `tests/view/` read neither `coding-browser-module.md` nor `src/browser/AGENTS.md`.
2. **Slice 28's *Change* is provisional.** The orchestrator sets it from the view tests Slices 14, 17 and 21 report failing.
3. **Long windows of failing tests.** Slice 1 leaves about 45 test files failing until Slices 2–11; each is named in its Goal with the slice that fixes it. After each icon slice, the credit tests fail until the next item slice.
4. **The icons of row 1 were picked from the tree of game-icons/icons at the source commit, not from their pages.** The writer of row 1 checks each page; a replacement changes Choice C5 and the file names of Slices 13, 16 and 20.
5. **Between Slices 21 and 24, a piece of clothing or of the shield is named with the weapon's words in the chest list and the pick.** No test reads this.
6. **`src/browser/sim/run.ts` stands at 766 of the 800 lines D-425 allows** (`reports/planner-near-size.txt`). The new code goes to `loot.ts` and `worn.ts`.

## Guidelines found missing or uncertain

As in `reports/planner-report.md`; nothing new:
- the missing rows of `guidelines/coding-simulation-module.md` (Slice 29);
- the piece numbers of `guidelines/coding-saved-game.md` (Slice 29);
- the size of the trust-boundary table of `guidelines/testing.md`.

## Reaches beyond the dispatch

- `.the-way/task-cycle/skill/foundation_step.md`, read whole.
- `.the-way/task-cycle/skill/SKILL.md`, step 9, searched.
- The docstring of `.the-way/elements/common/foundation_check.py`, lines 1–120, to judge whether any entry must wait for its code.
- `src/browser/sim/saved-game.ts` at 393–408, 970–1009 and 1155–1226, for repair 4.

## Working copies

- `.runs/planner/` held one extract of the decisions the plan changes. It was removed with `rm -rf` on its full path.
- Nothing new is kept in `reports/`. The first report's kept files stay there: `planner-near-size.mjs`, `planner-near-size.txt` and `planner-game-icons-tree.txt`.

## Unread material

- `guidelines/styleguide-browser-view.md` is still read in part, as the first report says.
- The decisions the plan changes are now read whole (above).
- The other decisions a slice's *Read* names were read as the orchestrator's index gives them, or by their line ranges only, not whole: D-64, D-454, D-293, D-374, D-122, D-249 and the like.

## Searches not found or unclear

none

## Open questions

none
