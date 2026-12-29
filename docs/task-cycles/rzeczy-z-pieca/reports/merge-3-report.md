# Report — take main (PR 287 and PR 288) into the task branch

**Status:** done with concerns (6 tests fail only for the missing drawings of the cook's breastplate; the next step adds them).

Trust boundary: yes (`src/browser/sim/saved-game.ts`, `assets/icons/**`). Irreversible operation: no.

## Map of decision numbers

| Old (at cc74f136a) | New |
|---|---|
| D-1016 (the breastplate) | D-1019 |

It went in two passes, because PR 288 merged while this agent worked: D-1016 to D-1018 (a0d3f9ac8), then D-1018 to D-1019 (1deaf9aca). D-1018 in the branch is now main's (the pick of a thing by kind), D-1016 and D-1017 are main's (the lantern, the cook).

Count in each pass: 86 references before, 86 after, 0 of the old number left in the rewritten texts.

Left as written in the record: `cycle.md` rows 81, 122, 125, 160 (first pass) and the row of 01:39 (line 136, second pass), `reports/merge-2-handoff.md`, `reports/merge-2-report.md` (the earlier conversion), and `reports/merge-3-handoff.md` (the dispatch of this reconciliation). No event row for this reconciliation is written in `cycle.md`; that is the orchestrator's.

## Commits

- a0d3f9ac8 `docs: :memo: renumber the breastplate decision from D-1016 to D-1018`
- a32d05b29 `merge: ... take main with the cook and the lantern, saved game version 39` (main at a763c374)
- 1deaf9aca `docs: :memo: renumber the breastplate decision from D-1018 to D-1019`
- 05f679463 `merge: ... take main with the pick of a thing by kind, keep the worn rows in one file` (main at e31111df)

HEAD 05f679463 holds origin/main e31111df. `git diff --shortstat origin/main HEAD`: 132 files, +5226 -501. Not pushed. package.json did not change on main, so no `npm ci`.

## Saved game version

main holds **38** (the cook and the lantern; PR 288 does not raise it). This branch holds **39**.

- `tests/sim/carried-document-38.mjs` (new): `DOCUMENT` of main's fixture at a763c374, whole.
- `tests/sim/carried-fields-38.test.mjs` (new).
- `tests/sim/carried-versions.test.mjs`: version 38 in every list and one test of its own; its two lanterns are expected in the chest.
- `tests/sim/carried-document-37.mjs`: both sides had added the same document; main's comment kept. Of the two tests of carried version 37, this branch's was dropped, since main's checks the same and more.
- The reader needed no code: no former name, no new field to carry.

## Other resolutions

- **One home for the rows of worn items:** `src/browser/sim/data/item-rows-clothing.ts` (main's), now with the breastplate (`group: "clothing"`). `items-worn.ts` is deleted; its row in `guidelines/coding-content-data.md` and the mention in `data/gear.ts` point at the new file.
- **The check of a misspelled field: restored.** `CLOTHING_ROWS satisfies KnownKeys<...>` in `items.ts`. Seen failing: with an added `blwos: 1` in the breastplate's `armour`, `npm run typecheck` gave TS1360 at `items.ts`; the row was restored.
- `ironPickaxe` got `group: "tools"`.
- Text conflicts (both sides kept): `README.md`, `foundations/invariants.md`, `foundations/environment_facts.md`, comments in `items.ts`, `pieces.ts`, `program.ts`, `knowledge-facts.ts`, and `gear-lines.ts` (lamp line and armour line).
- Tests changed for the meeting of the sides: `furnace-things.test.mjs` (the two rows now name `group`), `gear-rule-panel.test.mjs` and `thing-pick.test.mjs` (breastplate and iron pickaxe in their kinds), and the version literals in the saved-game tests and `camp-programs.test.mjs`.

## Checks

- `npm run build` (through heavy.py): run after the last change of product code.
- `node --test --test-concurrency=2 "tests/*.test.mjs" "tests/sim/*.test.mjs" "tests/view/*.test.mjs"`: 8406 tests, 8395 pass, 11 fail. Five of the 11 were faults of the merge and are fixed (below); 6 are the expected ones.
  - Fixed and rerun: the two tests of carried version 38 in `carried-versions.test.mjs` and the two of `furnace-things.test.mjs` (both files: 78 of 78), and „a click on the name of a kind shows its things” in `thing-pick.test.mjs` (file: 12 of 12).
  - The whole set was not run again after these three test files changed.
- `npm run typecheck`: exit 0.
- `foundation_check.py`: 0 errors. `check_instructions.py`: 0 errors, 0 warnings.
- Size test (`tests/quality`, `test_function_and_file_size.py`): 2 tests, OK.
- `prettier --check` and `eslint` on the changed `src/` and `tests/` files: no findings (the first attempt named the deleted `items-worn.ts` and stopped; rerun without it).
- Not run: `tests/balance`, `tests/invariants`, `tests/browser`, the rest of `tests/quality`, the whole gate. CI on the request runs them.

## Failing tests left (all 6: no drawing of the breastplate for the cook)

- `tests/mage-sprites.test.mjs`: „every ready frame of the cook laid from the committed files is what the script joins, in each outfit” (`assets/sprite-sources/cook: it has no layer breastplate`)
- `tests/mage-sprites.test.mjs`: „every part cell of the cook laid from the committed files is what the script joins, in each outfit”
- `tests/mage-sprites.test.mjs`: „no layer of the cook leaves the parts and depths of its place, the figure's box or the standing envelope”
- `tests/view/scene-picture.test.mjs`: „every file the scene's and the picture band's data name ... stands directly in assets/sprites/ as a .png file” (`cook-breastplate.png`)
- `tests/view/worn-coverage.test.mjs`: „every item worn on the body has both its pictures on the cook, drawn in each cell of its place's parts”
- `tests/view/worn-coverage.test.mjs`: „no two items worn on the cook share a picture”

None of them was run on cc74f136a or on origin/main. By inference they do not fail there: cc74f136a has no cook, and origin/main has no breastplate. No test failed for a drawing of the iron pickaxe.

For the drawing step: the `README.md` paragraph and file list of the cook do not name `breastplate` yet.

## Other

- Running tests of the first merge (287 alone) were stopped when PR 288 arrived; no process of this worktree is left running or queued.
- Working copy: `.runs/merge3/` in the task's worktree (helper scripts, copies of fixtures, test output); removed.
