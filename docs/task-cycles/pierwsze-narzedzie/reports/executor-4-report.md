# Executor report: slice 4 of task pierwsze-narzedzie

**Status:** done with concerns

**Commit:** `1f0b52f8` on branch `task/pierwsze-narzedzie` (base `8b2c490d`), made from the worktree `the task's worktree`.

## Files changed

| File | Added | Removed | Note |
|---|---|---|---|
| `tests/sim/hatchet.test.mjs` | 161 | 0 | new file, 7 tests |
| `tests/sim/data.test.mjs` | 8 | 2 | list of items, draw kinds, fits, words, craft pairs, revealing row, campfire list, quotation of D-469 |
| `tests/sim/discovery.test.mjs` | 3 | 2 | row of the first gathered stone brings the hatchet |
| `tests/sim/gear-state.test.mjs` | 6 | 0 | the pocket fittings of the expected list |

Total: 4 files, 178 insertions, 4 deletions. Commit made by path; no product code changed.

## Checks (command and exit code)

Base = head `8b2c490d` before my change, measured on the same worktree.

- `npm test -- tests/sim/data.test.mjs`: base exit 1, 7 failing tests (the item list, the draw kinds, the words, the fits, the craft pairs, the revealing rows, the campfire list). After: exit 0, 63 pass, 0 fail.
- `npm test -- tests/sim/discovery.test.mjs`: base exit 1, 1 failing (the first gathered stone row). After: exit 0, 53 pass.
- `npm test -- tests/sim/gear-state.test.mjs`: base exit 1, 2 failing (the fittings of the pockets). After: exit 0, 13 pass.
- `npm test -- tests/sim/hatchet.test.mjs`: exit 0, 7 pass, on the first run. The row came in slice 3, so no test of this file failed before the code; the failing run is the mutation below.
- Mutation check of the binding test: I added `binding: true` to the toporek row in `src/browser/sim/data/items.ts` in the worktree, ran `npm test -- tests/sim/hatchet.test.mjs`: exit 1, 1 failing ("the toporek has no mark of binding ..."). I restored the file from a copy and `git status` on it is clean. Rerun after restore: exit 0, 7 pass.
- `python -B .the-way/elements/common/foundation_check.py`: base exit 1, 7 errors (one of them in `tests/sim/data.test.mjs`). After: exit 1, 6 errors, none in my files. The remaining six are outside this slice: `tests/sim/gear-combat-wear.test.mjs:215` and `:399`, `tests/sim/gear-wear.test.mjs:250` and `:320`, `tests/sim/pressure.test.mjs:224` (quotations of D-380), `tests/sim/skills.test.mjs:899` (quotation of D-374), and `foundations/invariants.md:968` (`action-duration-minimum` changed with no citing file changed, `tests/sim/skills.test.mjs`). The handoff assigns these to slices 7 and 8.
- `npx prettier --check` on the four changed files: exit 0.
- `npx eslint` on the four changed files: exit 0.
- Not run: `npm test` with no file (forbidden by the handoff); the view tests `tests/view/program-editor.test.mjs`, `tests/view/gear-rule-panel.test.mjs`, `tests/view/gear-editor.test.mjs` (left failing until slice 5, as the plan says); the other `tests/sim` files that also list `hideShield` (`catalog-loot-weapons`, `catalog-wearables`, `clothing`, `pieces`, `saved-game-pieces`, `saved-game`, `shield`, `gear-wear`) and `tests/invariants/test_content_identifiers.py`. They were not in my section and I did not run them, so they are unchecked by this slice.

## Own-work check (section 3)

Requirements of the slice, each checked by a test:
- Row 5 (not a weapon, no target of "Uderz"): `weapon` undefined, `strike` takes no hatchet, `club` still a target (control). Test in `hatchet.test.mjs`.
- Row 10 (no mark of binding): `binding` undefined; `bindingBlowsOf` gives 0 for the hatchet and 10 for the club under the same ranks; the draw is the same with and without the binding rank. Test in `hatchet.test.mjs`; the mutation above shows it fails when the mark is added.
- Row 11 (no mark of repair): `repair` undefined; the hatchet is no target of `repair` or `renew`, the club is. Test in `hatchet.test.mjs`.
- D-456 fit: `fits` is `pocket`; `equip` takes it. Test in `hatchet.test.mjs`.
- D-121 row 9 (first gathered stone reveals the hatchet): updated rows in `discovery.test.mjs` and `data.test.mjs`.
- D-469 (kept piece by piece, numbers of a tool): `keeping`, `tool`, and the draw kinds in `data.test.mjs` now include `tool: [shortening, uses]`.
- D-470 and D-472 (maker at level 1 draws around 4 minutes and 30 uses; each level above the first moves by its bonus, 1 minute and 2 uses): literal intervals, shortening 2 to 6 at level 1, uses 27 to 33; levels 2 to 4 shifted, all checked over 600 generator states. Test in `hatchet.test.mjs`.
- D-479 (making grows "Wytwarzanie prostych narzędzi"): `skillsGrowing("craft", "stoneHatchet")` gives `toolmaking` only; the pair is in the data list in the data test.
- Recipe: stone 1, stick 1, rope 1, 15 minutes. Test in `hatchet.test.mjs`.

## Choices and adaptations

1. The craft pair of the hatchet in the toolmaking list of `data.test.mjs` is placed after `repair spear`, where the data `src/browser/sim/data/skills.ts` put it, not at the end of the list. Way rejected: the end of the list; cost: none, it is a test expectation that follows the data.
2. `tests/sim/data.test.mjs` line 1044 quoted D-469 as "Clothing and shields are kept piece by piece, as the club is", a sentence that D-469 no longer states. It now quotes the current sentence "Clothing, shields and the hatchet, a tool, are kept piece by piece, as the club is, and loot, food, fuel and poultices are counted." This changes a quotation, not an expectation. The foundation check reported it, and it was the one error the handoff assigned to me. Cost if wrong: a stale quotation would stay.
3. The new `hatchet.test.mjs` has its own copy of the `maker` helper (levels through `SKILLS.toolmaking.thresholds`), as `pieces.test.mjs` has one; I did not import it, because it is not exported.
4. Quotations in the new file are taken from the foundation as it stands: D-456 (the hatchet sentence), D-469 (kept piece by piece and the tool sentence), D-470, D-472, D-379 and D-469 (binding mark). The recipe test has no decision quotation beyond D-479 as the data test quotes it.
5. The items.ts mutation touched the worktree file only for one test run and was reverted from a copy taken before the change.

## Unread material

- `foundations/decisions.md` ranges for D-379, D-144, D-145 and D-479, and the glossary entry `gear` at `foundations/glossary.md:338-342`: not read. The slice relies on the quotations already in the test files and on the data row.
- `foundations/decisions.md` for D-145 is quoted only through the comment in `src/browser/sim/data/items.ts`, which I did not verify against the decision.
- The task passages (`task.md`) and the plan were used as the handoff gives them, not read whole.

## Searches not found or unclear

- Searched `tests/` and `src/` for the list of items with `hideShield`: it appears in `tests/invariants/test_content_identifiers.py`, `tests/sim/catalog-loot-weapons.test.mjs`, `tests/sim/catalog-wearables.test.mjs`, `tests/sim/clothing.test.mjs`, `tests/sim/gear-wear.test.mjs`, `tests/sim/pieces.test.mjs`, `tests/sim/saved-game-pieces.test.mjs`, `tests/sim/saved-game.test.mjs`, `tests/sim/shield.test.mjs`, `tests/view/body-row-clothing.test.mjs`, `tests/view/program-editor.test.mjs`, `tests/view/wearable-words.test.mjs`. I did not check whether these list the whole item set or only a shield; I did not change them. Named here as other places that may state the item list; not changed by this slice.

## Other places that state what changed

Searched for `stoneHatchet`-relevant lists in the test files. Changed: the four files above. Named, not changed: the view tests and the other files in the list above, which are slice 5 or outside my section.

## Working copies

- `.runs/executor-4/` (logs, a copy of `items.ts`): removed with `rm -rf`, path written in full. No copy remains.
- No separate worktree was made.
