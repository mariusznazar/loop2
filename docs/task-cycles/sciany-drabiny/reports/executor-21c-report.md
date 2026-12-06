# Report — executor of Slice 21c (task cycle `sciany-drabiny`)

**Status:** done

**Note:** The `decision:` line quoting D-188 in the header test of a map run now quotes the sentence the foundation gives D-188 (the backpack's height in place of carrying capacity). Nothing else changed.

**Commits:** `9c2dfee2` on branch `task/sciany-drabiny` (base `2f3f5689`).

**Check result:** `npm test -- tests/view/run-header.test.mjs` passes 25 of 25. `foundation_check.py` no longer reports line 384 of this file; it still reports one error, `tests/view/maps-screen.test.mjs:1024`, which belongs to another slice and stays for it.

**Report path:** `.runs\task-cycles\sciany-drabiny\reports\executor-21c-report.md`

---

## Files changed

- `tests/view/run-header.test.mjs`: 1 line added, 1 removed (line 384, a comment only).

## Change made

The old quotation read: "when carrying capacity itself clips the plan and the map does not, this line is absent". The current D-188 sentence in `foundations/decisions.md:9509-9510` reads: "when the backpack's height itself clips the plan and the map does not, this line is absent". The quoted words no longer begin a binding sentence of D-188 word for word, so the line was changed, not kept. The new quote matches D-188 word for word, which `foundation_check.py` confirms for this line.

Choice made: I took the quote from the wording the foundation gives in `decisions.md`, not from the row-29 summary in the handoff ("the warning goes by the height of the character's backpack"), because `decision:` lines quote the decision's sentence. The same quote form already appears in `tests/view/trip.test.mjs:158` and `tests/view/end-window.test.mjs:634`.

## Own-work check

- Requirement: the `decision:` line must quote the sentence of D-188 the foundation now gives, and nothing else in the file may change.
- Check 1: `python -B .the-way/elements/common/foundation_check.py` run after the change. It no longer reports `tests/view/run-header.test.mjs:384`. Its only remaining error is `tests/view/maps-screen.test.mjs:1024`, which is another slice's quotation (the handoff gives D-188 to Slices 5, 21b, 21c and 28, and this file is not mine).
- Check 2: `git diff` shows a single changed line, the quote on line 384. No code, no assertion and no other comment changed.
- Check 3: `npm test -- tests/view/run-header.test.mjs` passes 25 of 25, including "the height of the backpack, raised by the item worn on „Plecy”, is what the header's clipped-plan warning reads" and "the warning of a cut trip plan follows the current copy's take list", which the handoff's row-29 change concerns. These passed before the change too, so they show nothing new about the quote; the change is a comment and has no failing run of its own.
- Result: the own-work check passes. The only foundation error left in the check is another slice's.

## Checks run

1. `python -B .the-way/elements/common/foundation_check.py` before the change. Exit code **1**, 2 errors:
   - `tests/view/maps-screen.test.mjs:1024: the quotation stands in no binding sentence of D-188`
   - `tests/view/run-header.test.mjs:384: the quotation stands in no binding sentence of D-188` (this one is the failing run for the quote change)
2. `npm test -- tests/view/run-header.test.mjs`. Exit code **0**, 25 pass, 0 fail. The run ran `scripts/test.py`, which first ran `node scripts/build.mjs` to build `dist/`; that output is ignored by git and left the worktree clean.
3. `python -B .the-way/elements/common/foundation_check.py` after the change. Exit code **1**, 1 error: `tests/view/maps-screen.test.mjs:1024` (another slice's quotation, left as the handoff says).
4. `git status --short` after the commit: empty output, the worktree is clean.

Checks the slice did not run: none of the product's full gate (`npm test` with no file), as the handoff forbids. No type check and no balance run, because the slice's *Checks* do not name them and the change is a comment.

## Other places that state what changed

- Search: `Grep` for the old words "carrying capacity itself clips" across the worktree, excluding `.the-way/`. The only hit was `tests/view/run-header.test.mjs:384`, which is now changed.
- Search: the pattern "when (carrying capacity|the backpack's height) itself clips" across the worktree, excluding `.the-way/`. Other hits all already carry the new wording: `foundations/decisions.md:9509` (the decision itself), `tests/sim/trip.test.mjs:283`, `tests/view/end-window.test.mjs:634`, `tests/view/trip.test.mjs:158`. None of them is in this slice's *Change*; none was changed.
- The remaining foundation error at `tests/view/maps-screen.test.mjs:1024` is the other place that quotes D-188 and is out of date. It belongs to another slice and was not read or changed by me.

## Reaches beyond the dispatch

None.

## Working copies

None made. No copy to remove.

## Unread material

- `walkthrough.md` and `task-cycle/change/ui_check.md`: not read. The change alters no screen or user-visible behaviour, a comment in a test, so neither applies.
- `foundations/decisions.md:13443-13481` (D-439): not read. The Read list does not name it.
- Read whole: the handoff, `task-cycle/change/SKILL.md`, `slice.md`, `guidelines/styleguide-browser-view.md` (all 2427 lines), `guidelines/coding.md`, `guidelines/testing.md` (all 510 lines), `src/browser/AGENTS.md`. Read in part: `foundations/part_map.md` lines 1-40 (covers the named 3-33), `foundations/decisions.md` lines 9500-9534 (covers the named 9501-9524 and the current 9507-9530). The row-29 entry is taken from the handoff's copy; I did not open the foundation entries file for it.

## Searches not found or unclear

- none

## Notes for the orchestrator

- The foundation check remains red because of `tests/view/maps-screen.test.mjs:1024`. This is the other slice's D-188 quotation, not this slice's. The handoff's list of slices owning D-188 quotes (5, 21b, 21c, 28) suggests the owner is one of 21b or 28, but I did not verify which one.
