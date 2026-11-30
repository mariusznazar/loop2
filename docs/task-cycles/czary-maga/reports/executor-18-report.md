# Executor report — slice 18 of `czary-maga` (the new trees on Postać and in Wiedza)

**Status:** done

**Base:** `d674d26996c82ea29f41eb1bb5cbcf127f2cfbf9` (branch `task/czary-maga`, pinned the-way `45802dc2`, verified equal to the gitlink).

## Commits

- `d8ebcb72` — `test: :white_check_mark: the five spell trees stand on the screen Postać and in Wiedza with their words, values, prices and lines of steps as the data give them (D-199, D-416, D-379)`

## Files changed

- `tests/view/spell-trees.test.mjs` — new, 352 lines added, 0 removed. Six `node:test` cases.

No other file is changed. The worktree is clean after the commit.

## What the test holds

All expected values are written out by hand from the decision text (D-199, D-416, D-379) and the numbers of the task's Q8 points 2 and 3, not computed by the code under test.

1. Rows on Postać at practice 0 for the five trees: name, `poziom 1`, share 0, `0 / 5` or `0 / 10`, no points, no waiting mark.
2. Row counts: Podmuch at practice 15 gives `poziom 3`, share 0.5, `15 / 30`, `2 pkt`. Otulina at practice 35 gives `poziom 4`, a full bar, `najwyższy`, `3 pkt`.
3. The „+{n} pkt czeka w pętli” mark: Odnowa with 5 waiting practice shows `+1 pkt czeka w pętli`; with 4 it shows nothing.
4. `branchText` on Postać for every numeric branch at every rank, with its unit and price: Dłuższa otulina 60 → 80 → 100 „min”; Tańsza otulina 25 → 20 → 15 „energii natury”; Mocniejsza iskra 6 → 8 → 10 → 12 „obrażeń”; Dalsze wyczucie 2 → 3 → 4 „kroki”; Szersze wyczucie 1 → 2 → 3 „szt.”; Głębsza odnowa 4 → 6 → 8 → 10 „ciosów”. Prices as in the data.
5. The branches with no number, Druga skóra, Rozbłysk and Zawierucha, show description and price only, with no „teraz → po kupnie”.
6. `knownTrees` in Wiedza, with the trees passed in reverse order to show the data's order: the five trees in data order, branch counts, branch names, steps counts, prices, and `values` for each numeric branch (`without` plus each step with numeral, value and price); `values` is `null` for the three branches with no number and for Rozbłysk, Zawierucha and Druga skóra.

Decision quotes in the comments are sentence-initial passages, as the foundation check requires. The foundation check passes with 0 errors.

## Checks

| Check | Command | Exit | Result |
|---|---|---|---|
| Build | `npm run build` | 0 | — |
| New test | `node scripts/test-node-file.mjs tests/view/spell-trees.test.mjs` | 0 | 6 of 6 pass |
| Character skills | `node scripts/test-node-file.mjs tests/view/character-skills.test.mjs` | 0 | pass |
| Knowledge lines | `node scripts/test-node-file.mjs tests/view/knowledge-lines.test.mjs` | 0 | pass |
| Foundation | `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors (run after `git add` of the new file) |
| Format | `node_modules/.bin/prettier --check tests/view/spell-trees.test.mjs` | 0 | pass |
| Lint | `node_modules/.bin/eslint tests/view/spell-trees.test.mjs` | 0 | pass |

**The failing run, written first.** The data of the five trees already exist from slice 1 at the base, so the new test passes on its first run and on the base; there is no code of this slice that it could fail on first. To show that it catches a break, I changed one number in the data in the worktree: `longerWrap` preview base 60 → 65 in `src/browser/sim/data/skills.ts`. Then `npm run build` (exit 0), then `node scripts/test-node-file.mjs tests/view/spell-trees.test.mjs` exited **1** with two failing tests: „the numeric branches of the spell trees read …” and „the five spell trees stand in the screen Wiedza …”. I then ran `git checkout -- src/browser/sim/data/skills.ts`, rebuilt (exit 0) and reran the test (exit 0, 6 pass). `git status` is clean again apart from my commit.

Not run: `npm test` (the full gate, excluded by the handoff) and the jsdom screen tests `tests/view/character-screen.test.mjs` and `tests/view/knowledge-screen.test.mjs`, which the handoff does not name.

## Own-work check

- **Weakest requirement:** "the five trees stand on the screen Postać and in Wiedza as the others do". The test asserts the pure functions the screens call, not the rendered screens.
- **Check made:** grep for the callers. `src/browser/view/character-trees.tsx:64` calls `branchText(character, branch)` and `:102` calls `treeRow(character, id, waiting)`. `src/browser/view/knowledge-screen.tsx:76` calls `knownTrees(understanding)` and `:190` draws the line of steps only when `branch.values !== null`.
- **What it showed:** the screens draw from those functions, with no change of their code, so the data-level test covers what the screens show. Whether the rendered DOM matches was not checked here.

## Walkthrough and ui_check

This change alters no behaviour a user sees: it adds a test file only. So `walkthrough.md` does not apply, and `ui_check.md` was not read because no screen changes.

## Reaches beyond the handoff

- `src/browser/view/character-trees.tsx` and `src/browser/view/knowledge-screen.tsx`: grep only, for the callers.
- `src/browser/sim/data/archetypes.ts` and `src/browser/sim/skills.ts`: grep only (`predispositions`, `branchRank`).
- `scripts/test-node-file.mjs`: read whole.
- `package.json`: grep only (`build`, `test`).
- `tests/view/character-skills.test.mjs` and `tests/view/knowledge-lines.test.mjs`: read whole, as the existing pattern for these functions.

## Working copies

None made. The only temporary change was the mutation in `src/browser/sim/data/skills.ts`, reverted by `git checkout` as above. No copy to remove.

## Unread material

- `.runs/task-cycles/czary-maga/task.md:35-35` and `:136-137`: read only as the handoff copies them, not the file itself.
- `.runs/task-cycles/czary-maga/plan.md` (the plan's Foundation entries D-199, D-416, D-379): not read; I used the decisions file at the handoff's ranges.
- `guidelines/styleguide-browser-view.md`: read lines 1–518 of 2214 only. No browser-view file changed, so the rest does not apply to this slice's edits.
- `src/browser/sim/data/skills.ts`: read lines 1–140 and 300–450. Lines 140–300 hold earlier slices' branch data, not used by this test.
- `src/browser/sim/data/actions.ts`: not read. The test does not use the `spell` fields of the actions.
- `.the-way/task-cycle/change/ui_check.md` and `walkthrough.md`: not read, as above.
- Read whole: `.the-way/task-cycle/change/SKILL.md`, `slice.md`, `guidelines/coding.md`, `guidelines/testing.md`, `src/browser/view/character-skills.ts`, `src/browser/view/knowledge-lines.ts`, the decisions D-199 (7648–7679), D-416 (4849–4888), D-379 (7768–7814).

## Searches not found or unclear

- None missing. Note: the handoff gives D-199 at 7648–7679 and the task's own reference at 7579–7609; the ranges I read at 7648 matched the D-199 heading, so I used those.

## Choices and their cost if wrong

1. **Pure-function tests, not jsdom renders of the screens.** Rejected: rendering the two screens in jsdom (as `character-screen.test.mjs` does). Cost if wrong: a broken call in a component, such as dropping `branchText` for one branch, passes this test. The grep above shows the wiring is in place today.
2. **Expected values written by hand** from the decisions and Q8, not taken from the data at run time. Cost if wrong: a deliberate data change needs an edit of this file, which is the point of the test.
3. **Trees passed in reverse order to `knownTrees`** to show the screen follows the data's order. Cost if wrong: none; the test is stricter this way.

## Problems as observed

- **Grammar of „ciosów” with the count 4.** The unit of Głębsza odnowa is fixed as „ciosów” (Q8 point 3, the task's text, and the data's preview unit), so the screens show `teraz 4 ciosów → po kupnie 6 ciosów` and the Wiedza line `4 ciosów`. Polish takes „ciosy” after 4, so the screen reads ungrammatically for that one value. I did not change the data or the test; the unit is set by the task. This is for the orchestrator or the human to decide.
- The new test passes on its base, as noted above; its value is as a guard against later changes to the data. Its failing run is the mutation run.
