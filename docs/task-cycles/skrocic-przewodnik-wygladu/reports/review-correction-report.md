PASS dc86971562c1f77f6662f1d9c39ac14f881a048d

Review of the correction after the human's remarks, range 35ff6de606086b85eb80b353a98c12c4e86fea43..dc869715. `git rev-parse HEAD` is the head given.

## Findings

### Critical

none

### Important

none

### Minor

none within the range.

Out of scope (Minor): `tests/view/shared-controls.test.mjs` lines 858, 1642, 5039 and 5188 still cite an earlier task's „To do” or „Settlements to record”, as line 918 did. `guidelines/testing.md`, "Where the expected value comes from", says a test's comment names no document outside the foundation. The remark names line 918 alone and the correction did not touch the others.

## Remarks

### Remark 1 — all removed sentences checked, the lacking ones back: made

The four checkers' reports cover 116 + 116 + 117 + 117 = 466 entries and name 3 + 3 + 6 + 6 = 18 lacking. The list `removed-sentences.md` marks exactly 18 entries "correction 1", the same ones. I judged the 18, not the other 448 again.

Each was compared with the quoted base sentence and, where the diff could be wrong for the product, with the code:

| Entry | Result |
| --- | --- |
| 13 | back: the answer refuses nothing, so not `warning`; agrees with D-222 |
| 71 | back, with the reason |
| 84 | back; `.checkbox-row` in `src/browser/styles.css:1603` holds the frame and `text` |
| 132 | back; narrowed from every disabled button to the plain one, rightly: D-505 gives the character's tile a frame in `text-disabled`. `.button.item-tile:disabled` changes the colour alone |
| 208 | back; the reasons of the single backgrounds stand in „Section headings, group headings and cards” and D-500 |
| 214 | back, wording of the base |
| 238 | back; the five values equal `--character-tile-*` in `src/browser/tokens.css:420-424` |
| 247 | back, as the reason of `focusVisible: false` |
| 290 | back; `DrawingsFoot` is drawn last on the page. The list no longer ends cut off |
| 308 | back, a paragraph of its own that names no layout |
| 323 | back, wording of the base |
| 346 | back, with the reason; no gap and no tab narrower than its text stay with the named test |
| 364 | back; the colours the base listed stand in D-331, D-149 and D-329 |
| 396 | back whole; `src/browser/over-screen.css:74` (80vh) and `:113` (the slide only under `no-preference`) agree |
| 440 | back, wording of the base |
| 443 | back, with the behaviour of D-295 |
| 454 | back, with the later step and the header of the map run; `zonesOf` in `react-tutorial-step.tsx` and `measuredTakenBottom` in `react-tutorial-window.tsx` agree |
| 457 | back, wording of the base; `makeRoomFor` in `react-tutorial-window.tsx` agrees (only `:focus-visible`, only where the room is too low) |

### Remark 2 — the six flaws: made

1. **D-180:** stands in *Decision* of „Program editor and the editing of a rule”. Fixed.
2. **Source in D-932:** *Based on* names `prettier-markdown-table-columns`. Fixed. The fact is right: I read `table.js` and `common-options.evaluate.js` of Prettier at the commit cited. Its `package.json` says 3.9.10, the version this repository pins and has installed; each quoted passage stands there; `proseWrap` defaults to `preserve`; any value but `never` returns the aligned table. The binding text of D-932 did not change.
3. **`shared-controls.test.mjs:918`:** the citation of the task is gone, the source D-44 stays. Fixed.
4. **`rule-row.tsx:151`:** names a rule that exists and holds the D-547 bullet. Fixed.
5. **End of the drawings list:** fixed with entry 290.
6. **Contrast pair:** `text-secondary` on `text-disabled` at 3:1 is in `PAIRS`. The sentence of the invariant `design-token-contrast` already held it, and the docstring now matches that sentence. The test passes on the product's tokens and no colour changed. The failing control changes `text-secondary` alone and expects the message of this pair; 1.888:1 and 4.099:1 worked out by hand agree. Fixed.

Changed invariant test: `tests/invariants/test_design_token_contrast.py`; it is stricter, nothing in it is weakened.

The author's judgment that no walk is due agrees with the diff: in `src/` one comment changes.

## Declined to judge

- The other 448 entries the checkers called covered: the handoff bounds this review to the 18.
- The defect left uncorrected in the author's report (the headers of „Co daje” in „Section headings, group headings and cards” against `tests/view/map-catalog.test.mjs:606`): outside the remarks and the range.

## Checks

18.6 GB of memory free before the tests; the tests ran one at a time through `heavy.py`.

- `npm test -- tests/invariants/test_design_token_contrast.py` — exit 0, 5 tests
- `npm test -- tests/quality/test_guideline_tables.py` — exit 0, 2 tests
- `npm test -- tests/quality/test_styleguide_length.py` — exit 0, 2 tests
- `python -B .the-way/elements/common/foundation_check.py` — exit 0, 0 errors
- `npx --no-install prettier --check src/browser/view/rule-row.tsx tests/view/shared-controls.test.mjs` — all files formatted
- `git diff --check 35ff6de6..dc869715` — exit 0
- Manual: the names of styleguide rules that comments in `src/` and `tests/` cite were searched by one pattern; no other missing rule showed among those it printed whole (a few names were cut by the output's encoding and were not read).

Not run: `tests/view/shared-controls.test.mjs`, since only a comment changed in it (the author reports exit 0); `check_instructions.py` (the author reports exit 0, no instruction file changed); the full gate and a browser, by the handoff.

No check ran longer than 15 minutes.

## Reach beyond the dispatch

- `foundations/decisions.md`: D-149, D-222, D-286, D-295, D-305, D-329, D-331, D-501, D-503, D-505, D-513, D-529, D-536 — the entries the restored sentences cite. `foundations/invariants.md`: `design-token-contrast`.
- `src/browser/`: `styles.css`, `over-screen.css`, `tokens.css`, `drawings/drawings-foot.tsx`, `view/controls/react-tutorial-step.tsx`, `view/controls/react-tutorial-window.tsx`, at the places the sentences describe.
- Prettier's public repository at the commit the fact cites, to check its source.
- `reports/review-gap-findings.md`, met in a search for the six flaws.

## Working copies

None made in `.runs/review-correction/`. One temporary file with the base text of the styleguide, `.runs/base-sg.tmp` of the worktree, stood outside that directory by my mistake, for one command; removed. `git status --short` is empty.

## Unread material

- `reports/removed-sentences.md`: read by its first lines, the 18 entries marked and the entries near the tutorial and D-180.
- `task.md`: lines 20-50.
- The styleguide at the places changed, as the handoff asks.

## Searches not found or unclear

none
