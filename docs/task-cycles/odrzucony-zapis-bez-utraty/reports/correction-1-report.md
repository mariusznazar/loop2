Status: done

# Correction 1 report

Commit: 4a9d2f5a

Remarks made:
1. Label of the branch tile on the screen Postać. `branchCard` in `src/browser/view/character-skills.ts` now returns `rank: filled` (the rank capped at the number of prices), so the `aria-label` `stopnie {rank} z {maxRank}` in `character-trees.tsx:89` reads "stopnie 2 z 2" for rank 3 of 2, as the dots do. The doc comment of `BranchCard` says "at most all ranks". Test first: in `tests/view/over-limit-lines.test.mjs` the existing over-limit case now asserts `card.rank === 2` and `maxRank === 2` for ranks 3 and MAX_SAFE_INTEGER. It failed first (`3 !== 2`, `npm test -- tests/view/over-limit-lines.test.mjs`, exit 1) and passes now (7 pass, 0 fail). The "Cofnij" disabled test (`card.rank === 0`) is unaffected.
2. Items 2 and 3 of the remarks: let through, nothing changed.
3. Header comment of `tests/sim/over-limit.test.mjs` lines 12-19 rewrapped to about 105 columns (words unchanged).

Checks (command, result):
- `npm test -- tests/view/over-limit-lines.test.mjs`: 7 pass, 0 fail.
- `npm test -- tests/sim/over-limit.test.mjs`: 8 pass, 0 fail.
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors.
- `npx prettier --check` on the three files: pass. `npx eslint` on them: no output.
- Not run: the full gate (the orchestrator's).

Own-work check: requirement "the label reads a rank above the prices as full"; check is the card-level assertion above (the label is a template of these two fields). No page-level render of the label was added.

Other places that state what changed: searched `card.rank`, `.maxRank` and the doc phrase across tracked files. `tests/view/branch-words.mjs:10` reads `card.rank/card.maxRank` (a helper of the tile's words; its tests use ranks within the prices, so unchanged). No other place.

Defects left uncorrected: none.

Unread material: `guidelines/coding.md`, `coding-browser-module.md`, `testing.md`, `src/browser/AGENTS.md` and the styleguide were not read in this run; only the files I changed and the method file were read. The change touches no label wording.

Searches not found or unclear: none.

Working copies: none made.
