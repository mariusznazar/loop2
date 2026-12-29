# Merge report — origin/main (e3bcef95) into task/rzeczy-z-pieca

**Status:** done with concerns (42 tests fail, all inherited from e40f571a; see below).

## Renumbering map

| Old | New |
| --- | --- |
| D-1002 | D-1012 |

Counts before and after match: 7 references in tracked files (`foundations/decisions.md`, `items-worn.ts`, `items.ts`, `furnace-things.test.mjs`, `saved-game-pieces.test.mjs` 3), 22 in the record originals (executor-1 to -5 handoffs, executor-5 report, foundation report, review-slice-3 handoff and report). `merge-handoff.md` is left as written (it orders the pass). No old number remains in those texts. The *Events* row of `cycle.md` with this map is the orchestrator's to write.

## Commits (not pushed)

- `e0239fc0` docs: renumber the breastplate decision (5 files, +7/-7)
- `6f7afe13` merge of origin/main, saved game version 38

## Changes beyond the automatic merge (lines against e40f571a include main's)

Conflicts:
- `tests/sim/carried-document-36.mjs` (add/add): main's kept.
- `tests/sim/saved-game-fixture.mjs`: comment joined; `DOCUMENT` and `HEADQUARTERS` at version 38. The camp state comes from main, the `ironPickaxe` and `breastplate` keys from the branch.
- `tests/sim/saved-game-spells.test.mjs`: version 38; refusal case for 37 added.

Version 38:
- `src/browser/sim/saved-game.ts`: constant 38.
- New `tests/sim/carried-document-37.mjs` (main's `DOCUMENT` at e3bcef95, copied verbatim) and `carried-fields-37.test.mjs`.
- `carried-versions.test.mjs`: version 37 in the lists; the branch's own "version 36 is carried" test (now covered by main's loop) replaced by a test of the carried version 37 with its camp.
- `saved-game.test.mjs`, `saved-game-pieces.test.mjs`, `camp-programs.test.mjs`, `saved-game-camp.test.mjs`: current version 38, 37 refused.

Step 4:
- The code already held the rule, so no code fix. `tests/sim/camp-programs.test.mjs`: precondition names the sword, breastplate and iron pickaxe (command path refuses them); new test that the strict load refuses a camp program making either of the two and takes it in a map program. `tests/view/camp-programs.test.mjs`: a map offers them, the camp does not.
- D-996 changed to D-992 in the two comments (`camp-programs.ts`, `program-editor.ts`).

## Checks (on the merged tree)

| Command | Exit |
| --- | --- |
| `npm run typecheck` | 0 |
| `npm run build` | 0 |
| `node --test --test-concurrency=2 "tests/sim/*.test.mjs" "tests/view/*.test.mjs"` (7731 tests, 7689 pass, 42 fail) | 1 |
| `python -B scripts/test.py tests/quality/test_function_and_file_size.py` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 |
| `npx eslint tests/sim tests/view src/browser` | 0 |
| `npx prettier --check` on the changed test files and `saved-game.ts` | 0 |

New invariant test seen failing: with `programMayHold` broken in the built `dist/browser/sim/camp-programs.js` (`recipe?.workplace === undefined` replaced by `recipe !== null`), `node --test --test-name-pattern="breastplate or the iron pickaxe|needs no furnace" tests/sim/camp-programs.test.mjs` exit 1, both failing on assertions; restored, and the full run after it passes both.

Not run: the whole gate, so the other tests of `tests/quality`, the server, invariant and browser tests are unchecked.

## The 42 failing tests

All 42 fail on e40f571a with the same names, and none fails on origin/main (the 18 failing files run on both parents after a build of each: e40f571a 430 tests, 42 fail; e3bcef95 430 tests, 0 fail). The merge broke nothing.

- `sim/action-targets`: both verb pairs with the bandage are grown by the tree of tending.
- `sim/content-identifiers`: tripwire: every data entry is written out.
- `sim/data`: the sword alone is reforged; the items are the eight resources ...; every kind kept piece by piece draws each number; every item of a resource takes its words; every item carries the gender; each item of the data fits the one place; each revealing event; the campfire is revealed by the first gathered stick.
- `sim/gear-state`: the items the data give each place; with no item fitting the second hand ...
- `sim/gear-wear`: the targets of „Załóż”.
- `sim/mending`: the hatchet and the pickaxe carry the mark of sharpening.
- `sim/pieces`: every row of the items carries the mark of its keeping.
- `sim/repertoire`: Wytwórz and Opatrz with the bandage leave the repertoire.
- `sim/sword`: no recipe but the sword's names a place of work.
- `view/action-suggestion`: „Zapas” writes the gathering.
- `view/archetype-picks`: the craftsman's actions stand greyed.
- `view/furnace-pick`: the mage sees the work of the furnace greyed.
- `view/gear-editor`: the action „Załóż” takes the items.
- `view/gear-rule-panel`: „Załóż” takes its item from a pick.
- `view/icons`: the section credits the campfire's, extinguished campfire's, furnace's, „Opatrz”'s, actions', wolf's, bear's, fox's, archetypes', magnifying glass's and padlock's icons (11 tests); the folded collapser; each line of the section; the section links each icon's page (14 tests in the file).
- `view/program-editor`: a known resource the map lacks; the pick of the target of „Wytwórz” and „Opatrz”; a second item with a recipe and a healing property.
- `view/rule-picks`: „Naostrz” and „Załataj” stand greyed.
- `view/worn-coverage`: every item worn on the body has both its pictures, elementalMage and craftsman (breastplate has no layer).

## Own-work check

Requirement most likely unmet: the camp refusing to load the two things. Check: the new strict-load test, seen failing with the rule broken and passing on the real code.

## Walk

The merge adds no behaviour of the task's own that a user sees beyond what the branch and main already hold; not walked.

## Other places that state what changed

Searched tracked `tests`, `src`, `balance`, `scripts`, `foundations`, `guidelines` for 36, 37 and 38 beside version words, and `src` and `tests` for `D-996`. Changed: the places listed above. The other `D-996` hits are about the sword and are right.

## Working copies

`.runs/merge/` (in the worktree) held run scripts, logs and two worktrees, `branch` (e40f571a) and `main` (e3bcef95), each with a junction `node_modules` to the worktree's own for the build. Junctions removed first (the worktree's `node_modules` is intact), both worktrees removed and pruned, the directory removed. The logs are gone with it. No command of mine is queued or running.

## Reaches beyond the dispatch

`foundations/decisions.md` D-992 and D-996 (to check the comment citation); `scripts/test.py` and `scripts/build.mjs` (how to run a subset and build a copy); `carried-save.ts` (how the camp of a former version is carried).

## Defects left uncorrected

None met beyond the failing tests left to later slices.

## Unread material

`guidelines/coding.md` and `coding-saved-game.md` read whole; `guidelines/testing.md` only its opening part. The change method and the renumbering section read whole. Changed test files were read in the passages the diffs and searches showed, not whole.

## Searches not found or unclear

- A copy of a parent worktree under `.runs/` has no `node_modules`, and its build fails without them; the first comparison run failed on this and was repeated.

## Step 4 of the handoff

Trust boundary: yes (`src/browser/sim/saved-game.ts`, `assets/icons/**`). Irreversible operation: no.
