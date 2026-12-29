PASS 3cb4b4bc4ceac7d430cddf5042777e3fd31435c2

Review of slice 3, range 264e2a9c..3cb4b4bc. No blocking finding, 6 Minor.

## Findings

### Critical

none

### Important

none

### Minor

1. **The reforge refusal of the iron pickaxe counts "ciosów" (blows), not uses.** `src/browser/sim/furnace.ts`, `reforgePieceRefusal`. This slice gives `ironPickaxe`, a tool worn in uses, a `reforge` row, so "Przekuj — żelazny kilof" of a little worn pickaxe says "za małe zużycie: 10 z 25 ciosów" (probe, last line). The numbers are right and the unit word is wrong. The task names this case (item 3), and the file is not in this slice's *Change*, so whoever takes it should be named.
2. **Accepted decisions now say less than, or other than, the code does.** `foundations/decisions.md`:
   - D-998: the first finished lighting "brings „Dołóż do pieca” and the sword". It now brings the iron pickaxe and the breastplate too (`revealedBy: furnaceLit`; test "a lighting reveals both").
   - D-469: "The numbers the data give a kind kept piece by piece are those of a weapon, of a piece of clothing, of a shield or of a tool". Armour is now a fifth group (`NUMBERED.armour` in `pieces.ts`). "They mark for sharpening only ... the hatchet and the pickaxe" leaves out the iron pickaxe, which D-953 says is sharpened.
   - The *Verification* lines of D-953 ("No invariant and no test checks ... how the iron pickaxe takes ore and is sharpened") and D-1021 ("No invariant and no test checks any part of this decision") are false now that `tests/sim/furnace-things.test.mjs` carries `decision:` lines for both.

   None of the plan rows named in the handoff covers D-998 or D-469. Correct them before the merge, for example in the return step. I grade this Minor for the slice because the code follows the task and D-1021; the text is what lags.
3. **The maker half of the D-1021 test proves nothing.** `tests/sim/furnace-things.test.mjs`, "a piece of each is drawn...". `skilled` holds practice of `furnaceWork`, but no skill grows the making of either item yet, so `makerLevel` is 1 whatever the practice. The assertion `limits("breastplate", skilled) == [37, 43]` also fixes an interim state that task item 3 contradicts (the maker's bonus comes from this skill). Slice 7 will have to change it, and should then keep reduction 2 and insulation 10 asserted for a maker of a higher level.
4. **The comment of `SAVED_GAME_VERSION` lists what the version added.** `src/browser/sim/saved-game.ts`, the appended sentence on the two items. `guidelines/coding.md`, "Comments", gives that as its bad example. The plan asked for the comment to say why, which the earlier sentence on changed keys already does.
5. **Two comments still speak of one tool of extraction.** `src/browser/sim/extraction.ts` above `toolInHand` ("the tool of extraction alone ... so a tool there is that tool") and `src/browser/sim/program.ts` above `extractionTool` ("the pickaxe, read from its mark"). Two rows now match, and `extractionTool()` picks by the order of the items. Behaviour of the chip and split is read from the piece in the hand, so nothing breaks there; the price shown is the case under Declined to judge.
6. **The walk leaves cases unchecked without a reason.** `executor-3-report.md`, "Not checked": the two pieces on „Postać”, the chest and „Wiedza”, and the phone layout. Looking at „Postać” with a breastplate would have shown the line under Declined to judge below.

## Trust boundaries

- `src/browser/sim/saved-game.ts`: only the version number and its comment changed; the piece reader is generic over `pieceNumberNames`. Crafted breastplate pieces are refused as `shape`: insulation 101, reduction -1, blows 0, missing insulation, an extra `damage`, wear equal to blows, a warmth enchantment, and the piece in the main hand or second hand. A good piece loads, also on the torso. No crafted case for the breastplate stands in the tests; the loader's existing tests hold the generic refusals, which I did not rerun.
- `assets/icons/breastplate.svg`, `war-pick.svg`: one path each, identical to the chosen source files with the background path removed. `test_icon_file_content.py` passes.
- No operation that cannot be undone.
- Invariant tests and entries changed: `tests/view/icon-credits.test.mjs` (two added authors and titles, nothing weakened), `foundations/invariants.md` `icon-credits` *Rests on* (two facts added). Both game-icons pages give the titles and authors the credits and facts name.
- The range alters no binding sentence of a decision, so WAY-419 does not apply.

## Declined to judge

- The words of a breastplate piece read "Napierśnik — 40/40 ciosów, undefined obrażeń" (`src/browser/view/gear-lines.ts` `kindNumbers`, probe line "words"): a player sees this once a breastplate is made at the end of this slice. It is inside the task but not inside this slice; the slice's Goal gives the view tests to slice 11, and I did not read whether slice 11 names this function. Please confirm it does; if not, it is an Important defect.
- `view/knowledge-facts.ts` `gearParts` gives armour no base numbers: view work, same reason.
- The breastplate has no picture layer on either figure (`view/worn-coverage` fails): the drawings come later.
- The price of „Odłup” and „Rozłup” names the stone pickaxe while the iron one is held: the Goal leaves the extraction price to slice 7.
- No skill grows the making of the two items, the branches of „Praca przy piecu” name the sword only and do not act on the two: slice 7.
- Armour does not lower blows, wear or warm: slice 8.
- Old saves and the full document of version 37 in the tests: slices 4 and 5; version number provisional.
- `content-identifiers` `ENTRIES` lacks the two identifiers: slices 6 and 6b. No file under `src/browser/` outside `sim/data/` in this range names them.

## Checks

| Command | Exit |
| --- | --- |
| `npm test -- tests/sim/furnace-things.test.mjs` | 0 (9 pass) |
| `npm test -- tests/sim/former-names.test.mjs` | 0 (20 pass) |
| `npm test -- tests/view/icon-credits.test.mjs` | 0 (3 pass) |
| `npm test -- tests/invariants/test_icon_file_content.py` | 0 (2 pass) |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 |
| `npm run typecheck` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| `node .runs/task-cycles/rzeczy-z-pieca/reports/review-slice-3-probe.mjs` (after the build) | 0 |

All `npm test` runs and the typecheck went through `heavy.py`. `git status` was clean afterwards. Not run: the full suite (the cycle's own run), so the executor's list of 109 failing tests and its claim that they pass on the base are unverified.

## Reach beyond the dispatch

- `foundations/decisions.md` D-1021 whole (the plan's row 6 names it).
- `furnace.ts`, `pieces.ts`, `extraction.ts`, parts of `skills.ts`, `program.ts`, `worn.ts`, `branch-actions.ts`, `saved-game.ts`, `branches-of-furnace.ts`, `view/gear-lines.ts`, `view/knowledge-facts.ts`: to see who reads the new mark and rows.
- The two icon source files under the main checkout's `.runs/project-refinement/piec/ic/` (named by the task), and the two game-icons.net pages.

## Working copies

No worktree or clone. An empty directory `.runs/review-slice-3/` was made and removed. The probe stays at `.runs/task-cycles/rzeczy-z-pieca/reports/review-slice-3-probe.mjs`.

## Unread material

`tests/sim/sword.test.mjs`, `tests/sim/forge.test.mjs` and `.claude/skills/loop2-play/SKILL.md`: not read (I did not walk the game).

## Searches not found or unclear

none
