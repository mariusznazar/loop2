# Report — executor of Slice 19c (task cycle `sciany-drabiny`)

**Status:** done

**One-line note:** `tests/view/gear-editor.test.mjs` now lists the seven targets of „Puste” (Plecy last) and the carrier of „Plecy” in the „Załóż” pick; both cases that Slice 6 left failing pass; the change touches nothing else.

**Commits:** `97713c45` on `task/sciany-drabiny` (not pushed).

**Check result:** `npm test -- tests/view/gear-editor.test.mjs` and `npm test -- tests/view/gear-rule-panel.test.mjs` pass; `foundation_check.py` exits 1 with 5 quotation errors, all of D-188 in files this slice does not change and owned by other slices (see below).

## Files changed

- `tests/view/gear-editor.test.mjs`: +7 / −3 (commit `97713c45`).
  - Case "the targets of „Puste” are the places some item fits, each place of the gear": added „Plecy” after „Kieszeń” to the expected labels, `false` for it in the chosen list; added a comment that „Plecy” is last because the item of „Plecy” fits it. Decision quotation unchanged.
  - Case "the action „Załóż” takes the items whose row names a place, and no others": added „Nosidło ze skóry” as the last expected label and one more `false` in the chosen list; the comment now says the carrier is the last row of the data. Its row is last in `src/browser/sim/data/items.ts` (name at line 543, `fits: "back"` at line 556).
  - Case on data with no item fitting the worn places: not changed; it already passes and keeps „Ręka główna” and „Kieszeń”.
  - Prettier was applied to the file after the edit (the first label array became one line). `npx prettier --check` on the base version of the file passed before the change.

## Checks

| Check | Command | Exit | Result |
|---|---|---|---|
| Editor test on the base (before the edit) | `npm test -- tests/view/gear-editor.test.mjs` | 1 | 9 pass, 2 fail: the two cases named in the plan |
| Editor test after the edit | `npm test -- tests/view/gear-editor.test.mjs` | 0 | 11 pass, 0 fail |
| Rule panel test | `npm test -- tests/view/gear-rule-panel.test.mjs` | 0 | 4 pass, 0 fail |
| Foundation check | `python -B .the-way/elements/common/foundation_check.py` | 1 | 5 errors, none in this slice's files (below) |
| Prettier on the changed file | `npx prettier --check tests/view/gear-editor.test.mjs` | 1 before `--write`, 0 after | formatting applied with `--write`, then clean |

Logs are in `.runs\executor-19c\` (`editor-base.log`, `editor-after.log`, `editor-final.log`, `rule-panel.log`, `foundation.log`).

No run of the full gate (`npm test` with no file), as the handoff forbids.

### Foundation check errors (not this slice's)

All five report `the quotation stands in no binding sentence of D-188`:
- `tests/view/end-window.test.mjs:634`
- `tests/view/maps-screen.test.mjs:976`
- `tests/view/run-header.test.mjs:383`
- `tests/view/trip.test.mjs:157`
- `tests/view/trip.test.mjs:158`

The handoff gives D-188 to Slices 5, 21b, 21c and 28; none of these files is in this slice's *Change*. Nothing in `gear-editor.test.mjs` or `gear-rule-panel.test.mjs` was reported.

## Own-work check

- **Requirement:** D-459 *Verification*: all seven places are targets of „Puste” with the data of the game, and the „Załóż” pick names the items whose row names a place, the carrier of „Plecy” among them.
- **Check:** the two named cases of `gear-editor.test.mjs`, run on the base and after the change.
- **Showed:** on the base both fail, with the actual lists containing „Plecy” and „Nosidło ze skóry” respectively; after the change both pass.
- **Not done:** no mutation run (removing the back's item from the data, or dropping „Plecy” from the places, was not tried). The failing base run is the only evidence that the new expectations bite.

## Other places that state what changed

- Search: `Plecy` or `Nosidło` in `tests/` (16 files) and `Druga ręka` in `tests/` (the target list of „Puste” would carry it). The files with `Plecy` are about the tile of the screen Postać, the gear state and the data (`character-gear.test.mjs`, `gear-state.test.mjs`, `data.test.mjs`, `saved-game.test.mjs` and others); none of them states the target list of „Puste” or the „Załóż” pick. The only other list with the target labels is `tests/view/gear-rule-panel.test.mjs`, which lays data on `WORN_PLACES` and keeps „Ręka główna” and „Kieszeń”; it is unchanged and passes.
- Not searched: the repository's `docs` and `foundations` text, which state the targets as decisions; not in my *Change* and not read.
- Changed outside my *Change*: none.

## Unread material

- `guidelines/styleguide-browser-view.md`: 2427 lines; I read lines 1–509 only (the read was capped). Its remaining part was not read. The part of it that binds a test file is "Design tokens" in `src/browser/AGENTS.md` and the invariants listed there, which concern styling, not this test file.
- `guidelines/testing.md`: 510 lines; I read lines 1–173 only. The rest holds the trust-boundary table and further rules; the test I changed is a unit test of pure functions and the rules I read (choosing the level, expected values, changing an existing test, behaviour not implementation) apply to it.
- `foundations/decisions.md` D-459 and `foundations/invariants.md` document-test-memory-limit, `foundations/part_map.md` browser-view, `tests/sim/unfitted-fixture.mjs`, `tests/view/gear-rule-panel.test.mjs:100-160`, `guidelines/coding.md`, `src/browser/AGENTS.md`: read whole or as the handoff's ranges.
- Row 27 of *Foundation entries* is taken from the handoff (copied from the plan); I did not open the foundation file for it beyond the D-459 range.

## Searches not found or unclear

- The handoff's ranges for D-459 (`decisions.md:13725-13739`) and the *Read* range (`13728-13742`) differ; I read the wider range, which holds the whole entry.
- The `D-461` number I first put in a test comment has not been verified against the foundation (the commit message of `5c2596b7` cites D-461 for the tile of Plecy, not for the carrier), so I removed it from the comment.

## Working copies

- No worktree or clone was made. Two copies of the test file I made for the base run (`base-editor.mjs`, `base-check.mjs` in `.runs/executor-19c/`) were removed before return. Nothing remains outside `.runs/executor-19c/`, which holds only the logs listed above.

## Choices

- Placed „Plecy” and the carrier last in the expected lists, following the data's order (places as the data gives them; the carrier is the last row of `items.ts`). Rejected: sorting the labels. Cost if wrong: none found; the test asserts the same order the code returns.
- Let Prettier reflow the first label array to one line. Rejected: hand-keeping the multi-line form, which Prettier would reject.

## Worktree

- Branch `task/sciany-drabiny`, HEAD `97713c45`, `git status` clean. Not pushed.
