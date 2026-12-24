PASS b1b765a27edc297d6610106754342916a81117eb

# Review of the reconciliation with main (5e6e31a2, PR 257)

## Findings

**Critical, Important:** none.

**Minor 1 — main's new movements were not looked at in the dark or at phone size.** Place: `src/browser/sim/data/things-doings.ts`, `movements-doings.ts` on the maps whose time is night; `merge-6-report.md`, "The look on the graphics card". Item 12 of the task's *To do* asks that the character and its movement read at night on a phone. PR 257 was drawn for the single lighter forest, and the merge is the first place where its 21 movements and 30 held things meet the night (`wastelandDen2`, `slopeRidge3`, `forestPack3`). The look of the merge covered four maps, none of them at night, at the computer's width and says itself that phone width was not looked at. No fault is shown, so this is a gap of evidence, not a defect: the held things are drawn by the same group and light as the character. Look at two or three actions on a night map at phone width in the next browser check.

**Out of scope:** none.

## What holds

- For 48 of main's 53 files the change the merge makes to the branch has exactly the lines main changed; the merge changes no file main did not. The other five are the hand-joined ones.
- `README.md`: all 30 `held-*.png` named once each, the branch's text of the landscapes kept, item 1 the branch's; its command `scene-stills.mjs` stands and main's old `forest-scene.mjs` did not return.
- `styleguide-browser-view.md`: only D-720 is added to the branch's list, and main's new rule.
- `scene-timeline.ts`: imports `standingFaces` and `warmthReturned`; main's turning code is unchanged and touches none of the warmth's code.
- `icons.test.mjs`: the 30 rows; `scene-pictures.test.mjs`: the set of a made-up kind joins the branch's per-kind set with main's held things. It lists them from the directory, not from the code under test, so a held thing the data no longer load, or load without a file, fails it.
- Interaction of the two sides: things and figures are a group with `renderOrder` 1 over the landscape, with `depthTest: false` (`stage-things.ts:87,218`, `stage-landscape.ts:80,372`), so no wall covers a held thing or the character walking in place at the right edge. The places of D-622 are not moved by PR 257. No main text or data speaks of snow or of the tint. The two copies of the scene-art skill are equal; the skill's new parts agree with the branch's.
- No invariant test is changed by the hand joins; the invariant `scene-picture-coverage` came widened from main, as main has it.

## Declined to judge

- Whether PR 257's movements are good in themselves: reviewed on main.

## Checks

- `git show --remerge-diff b1b765a2`; per-file comparison of main's diff with the merge's: as above.
- `node --test --test-concurrency=3` on `tests/view/` scene-timeline, scene-picture, scene-pictures, icons, doing-movements, drawings-list, scene-landscape: exit by its summary, 249 pass, 0 fail, 4 s, on the `dist` built in the worktree (it holds the merged code).
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors.
- `cmp` of the two skill copies: equal. Search for conflict markers, `tintReturned`, `forest-scene.mjs` outside `.the-way`: none.
- Not run: browser look (no doubt that needed it beyond Minor 1), typecheck, eslint, build, `npm test` whole (CI; the merge's agent reports the first three green).

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

D-552, D-622 and `tests/view/layout-rules.mjs`, `stage-things.ts`, `stage-landscape.ts`: to check held things against the landscapes.

## Working copies

None made; `.runs/review-merge/` not created.

## Unread material

`task.md` read to item 15 of *To do*; D-720 and the invariant read as main's diff, not whole; main's `movements-doings.ts` and `things-doings.ts` only searched; guideline files read only where the merge changed them.

## Searches not found or unclear

The handoff's command `git diff 5e6e31a2...5e6e31a2^` gives nothing (the parent is an ancestor); main's foundation changes were read from the merge base b2e70fd8 instead.
