PASS ba8c4f885181c31aa4906bf483d763f858a8e843

# Review of slice 13 (d9e8e0d9..ba8c4f88)

HEAD of the worktree is `b8793f85`, the merge of main the dispatch names as not mine. `git diff ba8c4f88 b8793f85` is empty, so checks run in the worktree are checks of the head of the range.

## Critical

None.

## Important

None.

## Minor

1. **The command's guard against a missing picture never sees the trial's picture.** `scripts/drawings.mjs`, `writeDrawings`: `checkPicturesOfData(root, drawingsList(GAME_DRAWINGS, []), ownPictures)`, against `src/browser/drawings/drawings-page.tsx`, `drawingsList({ ...data, trial: TRIAL }, variants)`. The branch for `pictures/` was built so that a picture the list names with no file stops the command, and the trial is the only drawing with such a picture, but it joins the list only in the browser. If `trial-thing.png` were renamed, `npm run drawings` would succeed and the page would show "Rysunków nie da się teraz pokazać." in place of every drawing, since one failed load takes all of them away. The new case in `tests/view/drawings-page.test.mjs` catches it in the gate (on a case-sensitive disk also a name that differs in case), so nothing ships broken; hence Minor. The author's report names this cost. Evidence: the two lines above, read; not run as a mutation.
2. **The comment that says what to remove with the trial leaves things out.** `src/browser/drawings/drawings-page.tsx`, in `createDrawingsPage`. It lists the argument, the two files and the copying by the command. It does not name the trial's own code in `src/browser/drawings/movement-rows.ts` (`Trial`, `trialOf`, `TRIAL_ID`, and the `ownThings` parameter this slice adds) nor the trial's cases in `tests/view/drawings-page.test.mjs` and `drawings-list.test.mjs`. The report says "these lines go with the trial", but a reader of the code is not told, and would leave dead code. The tests would fail and point to themselves; the parameter would not.
3. **A comment is no longer true.** `src/browser/sim/data/figures.ts`, above `MAGE_ARM_POINTS`: "Both arms of the mage are drawn alike … so their points are the same." The far `straight` arm now has another `pivot` (29 in place of 30). The note at the exception is right; the general sentence contradicts it.

## Out of scope

None.

## Declined to judge

- The lying mage's body a few pixels above the ground, and the open edge of the robe at its hem: the body cells come from slice 3 and the look follows today's sheets; the author discloses both, and the trial imitates no action.
- The pixel comparison of the game's scene before and after (first acceptance criterion): another slice's work.

## What I judged

- **Trial against decision 8 of the spec:** every drawing, turn, length, shift, order, phase and still image it lists is used, on both characters, with no drawing lacking. The movement does not show a thing of its own (the hand is null and the play fills it); decision 8 does not ask for it, and the report says so.
- **Drawings:** I composed all 13 images of both characters facing both ways and looked at them enlarged. In each of the 12 images that hold the thing, it sits at the fist, its two ends tell its turn, and mirroring is right. No painted arm stands beside a new one. The far arm joins the shoulder in every turn, also after its pivot moved. The lowest filled row is 63 in every image but the hop, where it is 58, as its shift of 5 asks. No pixel falls outside the frame.
- **Trust boundary:** both changed or new PNG files are pixels alone by `checkPng`. The mage's arms differ in exactly two pixels, both in cell 2 (near `bent`), at (28,35) and (30,36), both in the opaque colour 20,20,18. The own address is a literal of the code, goes only to the loader of the page, and is taken only for things of the trial, so no game picture changes its address. The picture reaches `dist/drawings/pictures/` byte for byte, and nothing of the game's build.
- **`movement-rows.ts` outside *Change*:** needed. Without it the page would ask `/sprites/pictures/trial-thing.png`, which is not there. The address is taken from the picture's file for own things alone, and the type's comment says so.
- **Test:** by reading, it fails if the row is missing, if a size or the gap is missing, if the thing is asked from `/sprites/`, or if its file is not there. No code made for a test. No invariant test changed.
- **Walk:** its judgment (the developer's page changes, the game does not) agrees with the change; its cases follow the task, and what stayed unchecked has a reason. Four of its six screenshots, looked at, show both sizes, both ways, the labelled gap, the shadow from the ground and the still image. Its "0 misplaced" compares brightness with a wide tolerance and the thing's colour, not exact colours, because the scene lights the picture; the equal-pixel claim rests on the separate spread of 0 in each 2 × 2 block, which is sound. No screenshot file is among the commits.
- **Own-work check:** the requirement it names, the thing in the hand in every image, is the weakest place, and its control shows the check can fail.
- **Reserved choice:** none taken.

## Checks

| Check | Exit | Result |
|---|---|---|
| `npm test -- tests/view/drawings-page.test.mjs` | 0 | 12 pass |
| `npm test -- tests/view/scene-figure.test.mjs` | 0 | 30 pass |
| `npm test -- tests/view/drawings-list.test.mjs` | 0 | 23 pass |
| `npm test -- tests/invariants/test_application_build_drawings.py` | 0 | 14 pass, 83 s |
| `npm run drawings -- --build-only`, then `cmp` of the copied picture | 0 | same bytes |
| `npx eslint`, `npx prettier --check` over the changed code | 0 | clean |
| `review-slice-13-probe.mjs` (kept beside this report): compose, compare the arms, check both PNG files | 0 | as above |
| the author's `slice-13-uses.mjs`, run on my own compile | 0 | 0 missing |
| `git status --short` | 0 | empty |

Not run: a browser, since no finding needed one; so motion in real time, reduced motion and the shadow are verified only by the author's report, its scripts and its screenshots. `npm run typecheck` on its own; the compile of the page's modules passed. The full suite is the cycle's.

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `scripts/drawings.mjs`, `scripts/png-check.mjs`, `scripts/static-files.mjs` in part: what the command takes and checks at the trust boundary.
- `src/browser/view/scene-figure.ts`, `src/browser/sim/data/movements.ts`, `src/browser/drawings/movement-rows.ts`, `drawing-unit.ts`, `motion.ts`: how the trial is drawn and loaded.
- `guidelines/coding-browser-module.md`: the rule for the drawings page.
- `foundations/decisions.md` D-710, D-711 whole; the invariant `application-build-drawings`.
- Reports of slices 3, 4, 7, 11 and 12 by search: what they left to this one.
- The screenshots repository, read only, four pictures at the commit the author names.

## Working copies

`.runs/review-slice-13`, removed. To run the probe again, put it there as `probe.mjs`, with the page's modules compiled into `m/` by `tsc -p tsconfig.drawings.json --outDir .runs/review-slice-13/m`.

## Unread material

- `guidelines/testing.md`: read *When to read*, *Levels* in part and the rules *Where the expected value comes from* to *Behaviour, not implementation*, *Tests on a document imitation* and *Test files in the gate*; the rest not.
- `guidelines/coding-browser-module.md`: rules read, the examples in part.
- Not read: `guidelines/styleguide-browser-view.md` (The screen of a map run), `.claude/skills/loop2-play/SKILL.md`, `.the-way/task-cycle/change/ui_check.md` and `walkthrough.md`.

## Searches not found or unclear

None.
