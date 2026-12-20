PASS 4a9d2f5a98272e0c4865340ef4c3488c3bc97329

# Review of correction 1 (`review-change`)

Range `56a3f5157d8574e9ff747f47d49c6d197cb6aff7..4a9d2f5a98272e0c4865340ef4c3488c3bc97329`, one commit
(`4a9d2f5a fix: read a rank above its branch's prices as full in the screen-reader label ...`), three
files: `src/browser/view/character-skills.ts`, `tests/view/over-limit-lines.test.mjs`,
`tests/sim/over-limit.test.mjs`. `git rev-parse HEAD` is the given head. `.the-way` stands on the
pinned commit `fad4c659650a3cfa7fe161de0a5dcd2e400fcc6f`.

## Findings

### Critical

None.

### Important

None.

### Minor

1. `src/browser/view/character-skills.ts:92` — the doc comment line of `BranchCard` the correction
   lengthened is now 129 characters, against 99-101 for its neighbours (lines 91, 93, 94). Prettier
   does not wrap comments, so no check catches it. It is the same defect remark "Minor findings 3"
   asked to fix in `tests/sim/over-limit.test.mjs:14`, brought into the source file by this
   correction. It affects only how the code reads; no user sees it. Evidence: `awk` widths of lines
   88-96 (91: 101, 92: 129, 93: 101, 94: 99).

No out-of-scope findings.

## Remarks of the human, made or not

1. **Screen-reader label "stopnie 3 z 2" (fix): made.** `branchCard` now returns `rank: filled`,
   where `filled = Math.min(rank, maxRank)`, the same value the dots use, so the label
   `stopnie ${card.rank} z ${card.maxRank}` (`src/browser/view/character-trees.tsx:89`) reads a
   rank above the prices as full. I checked this in the rendered output and not only in the card. A
   scratch probe rendered the screen Postać on jsdom (through `tests/view/page-document.mjs`, after
   `startMemoryLimit`), opened the tree „Zbieranie małych przedmiotów” and read the tile of
   „Wprawne oko” (3 prices). Results: rank 1 gives `stopnie 1 z 3` / `●○○`; ranks 3, 4, 7 and
   `Number.MAX_SAFE_INTEGER` give `stopnie 3 z 3` / `●●●`; „Cofnij” stays enabled at every one.
   The test that holds it is the card-level assertion in
   `tests/view/over-limit-lines.test.mjs:151-152` (`card.rank === 2`, `card.maxRank === 2` for
   „Kontra” at ranks 3 and `MAX_SAFE_INTEGER`). On the base `card.rank` was the raw rank, so the
   assertion fails there with `3 !== 2`, as the correction report says it was seen to fail.
   Judgement on the test's level: the template at `character-trees.tsx:89` only passes the two
   card fields through and has no rule of its own. By "Choosing the level" of
   `guidelines/testing.md` (a smallest fragment that detects the bug; "Kod tylko kopiuje lub
   przekazuje dane ... bez osobnego stałego testu"), the card is the right level, and the existing
   render case `tests/view/character-screen.test.mjs:2166` already holds the template reading
   `card.rank`/`card.maxRank`. The expected 2 is written out from the data („Kontra” has two
   prices) and D-386, not computed by the code under test.
2. **Program condition matched by kind and number (let through): not changed, as required.** The
   diff touches no program code.
3. **Full tests take 25 minutes (let through): not changed, as required.**
4. **Minor findings 3, rewrap of `tests/sim/over-limit.test.mjs:14`: made.** Lines 14-19 are
   rewrapped to 97-109 characters, the width of their neighbours (98-108). A word-by-word diff of
   the comment between base and head shows no word changed.

## Review of the correction's diff

- **Readers of `card.rank`**: I grepped all tracked files outside `.the-way`, `.runs`,
  `node_modules` and `dist` for `\.rank\b|branchCard|maxRank`. They are:
  `character-trees.tsx:89` (the label, fixed); `character-trees.tsx:113` („Cofnij” disabled at
  `card.rank === 0`); `tests/view/branch-words.mjs:10`; and the `deepEqual` cases of
  `tests/view/character-skills.test.mjs:428-489` and `tests/view/spell-trees.test.mjs:443-460`,
  all at ranks within the prices. The cap changes the outcome at `:113` only where `rank > 0` and
  `maxRank === 0`. Every branch in `src/browser/sim/data/skills.ts` has a literal non-empty `costs`
  (44 of 44), so that case does not exist. The probe shows „Cofnij” enabled above the prices. The
  `value` line and `price` still read the raw rank, so they are unchanged.
- **Trust boundary** (saved state read above its limits): `characterSkills` in
  `src/browser/sim/saved-game.ts:426-443` admits a rank only through `identity`, a safe integer from
  1 up. `filled` therefore lies in `[1, maxRank]`, is an integer and is never negative. No crafted
  rank can make the label negative or non-integer, and no `repeat` gets a negative count.
  `MAX_SAFE_INTEGER` renders without throwing (probe and test).
- **Against D-386** (read whole): its verification line names "the screens reading ... a rank above
  their limits as full or exhausted, never with a negative number". The label now does what the
  entry requires; the entry needs no change.
- **Against the guidelines the executor did not read** (`guidelines/coding.md`,
  `guidelines/coding-browser-module.md`, `guidelines/testing.md`, `src/browser/AGENTS.md`, each
  read whole by me):
  - Linter and formatter: prettier and eslint pass on the three files.
  - Size (D-425): one changed line in `branchCard`, no growth.
  - Comments: the added test comment says why the assertion stands, and the doc comment states the
    contract. The one fault is the line width (Minor 1).
  - Browser module: no hook, effect, content identifier, control or DOM building is touched.
  - Design tokens (`src/browser/AGENTS.md`): no style or value is touched.
  - Testing:
    - The expected value is written out from the data and D-386.
    - The test still asserts behaviour. `card.rank` is the documented contract of `BranchCard`,
      which the existing card cases already assert whole.
    - No existing expectation was weakened; two assertions were added.
    - No code in the product exists only to make the test pass. `filled` was already computed for
      the dots, and the cap is the requirement itself.
- **Own-work check** of the executor: "the label reads a rank above the prices as full", checked at
  the card. It fits the weakest point, the template in between, which my render probe covered.

## Declined to judge

- The line „teraz {v}” of a tile above its prices reads the value at the raw rank (for example the
  step of rank 3 of 2). This is outside the remarks and the correction's diff, and it is unchanged
  from the base.
- A branch with no prices (`maxRank === 0`), where the cap would disable „Cofnij” for a held rank.
  It is hypothetical: no such branch exists in the data, and D-386 speaks of a data change that
  drops a price.

## Checks run

- `npm test -- tests/view/over-limit-lines.test.mjs`: exit 0, 7 pass, 0 fail (11:09:40-11:09:44).
- `npm test -- tests/sim/over-limit.test.mjs`: exit 0, 8 pass, 0 fail.
- `npm test -- tests/view/character-skills.test.mjs` (a reader of `branchCard`): exit 0, 15 pass,
  0 fail.
- `npm test -- tests/view/spell-trees.test.mjs` (a reader of `branchCard`): exit 0, 7 pass, 0 fail.
- `npx prettier --check` on the three files: exit 0. `npx eslint` on the three files: exit 0, no
  output.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.
- Manual check: the scratch probe `.runs/review-correction-1/label-probe.mjs`, run with
  `node`, exit 0. It showed the rendered labels listed under remark 1.
- Not run: the full gate (`npm test` with no file), which is the orchestrator's by the dispatch. A
  real screen reader in a real browser was not used either: the change alters an attribute's value,
  which jsdom shows, and touches no event, focus or drawing (D-88).
- The `npm test -- <file>` runs rebuild `dist/`, which git ignores. `git status --short` stayed
  empty, so the worktree, its index and its branch were not changed.

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- D-386 in `foundations/decisions.md:4334`, read whole: to judge the label against the entry that
  requires over-limit states to read as full.
- `src/browser/sim/saved-game.ts:205-212, 415-443`: to learn which ranks the load admits, for the
  trust-boundary check.
- `src/browser/sim/skills.ts:73-75` (`branchRank`) and the `costs:` lines of
  `src/browser/sim/data/skills.ts`: to judge the reader at `character-trees.tsx:113`.
- `tests/view/character-screen.test.mjs:1-160, 2086-2175`: the existing render case of the label
  and the helpers I copied for the probe.
- `tests/view/memory-limit.mjs`: to load jsdom outside `tests/` as the testing guideline requires.
- Not read: `guidelines/styleguide-browser-view.md`. The dispatch did not name it, and the
  correction changes no wording, style or appearance, only the number the label already shows.

## Working copies

`.runs/review-correction-1/` of the worktree (`label-probe.mjs`, `out.txt`): removed after the
report was written. The temporary logs of the test runs in the system's temporary folder are
removed too.

## Unread material

none

## Searches not found or unclear

none
