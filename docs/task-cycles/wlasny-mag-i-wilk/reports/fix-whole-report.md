# Report — the fix of the review of the whole change

**Status:** done with concerns (finding 7 is contested; the foundation check shows two errors in files this fix does not touch).

## Commits
- `78906e05` fix: :bug: refuse a mage whose label is another mage's kaftan variant — `scripts/mage-sprites.mjs` +7, `tests/mage-sprites.test.mjs` +10.
- `4fff76bf` fix: :bug: mend the drawings of our own mages and of wolf 3 — `mage-1/frames.json` +6 -3, `mage-2/frames.json` +4 -2, `mage-2/body.png`, `mage-3/kaftan.png`, the sheets of mages 1, 2 and 3 that follow from them, and `wolf/3` `run.png`, `bite.png`, `death.png`.

Not pushed. No `idle` sheet changed.

## Findings
1. **Fixed.** In `.runs/drawing-code/wolf-3/wolf3.mjs` a brush that would pass the right edge is drawn back in half-pixel steps until no pixel of it lies at column 63 or beyond; a brush drawn back short keeps a dark tip (`bite` frame 2). `reviewer-2-tail-probe.py`: wolf 3 has 0 rows on column 63 in all 15 frames. Before and after looked at, frame by frame.
2. **Fixed.** Head shift `[0, 1]` in the half bend. Top rows of the hat over the loop: 34, 30, 30, 30.
3. **Fixed.** One pixel more in the kaftan of the stooped torso. `reviewer-whole-wear-probe.mjs` shows `body.torso` in no frame of any mage.
4. **Fixed.** Run frame 3: near leg `behind` shifted 2 right, far leg `ahead` shifted 2 left. The figure is 27 columns wide there (was 29), frame 1 is 26. The two steps still read as steps with opposite legs. In the wear probe the leg rows of run frame 3 go from 9/7 to 8/6 (running, not standing).
5. **Fixed.** Head shift `[0, 1]` in the full bend: hat top on row 35 (was 34; standing 33). Tried `[0, 2]` (row 36) and rejected it: the far hand went under the bare head and no leg clothes showed in the kaftan.
6. **Fixed.** The bare `bowed` head of mage 2 redrawn tilted forward: crown ahead, eyes and nose lower, closed eyes. It also shows under the hat in `bend` and `death`; those four sheets changed and were looked at.
7. **Contested, not changed.** The review's own numbers give mage 3 22 rows in `death` frame 6, the same as mage 2 and 2 fewer than mage 1. What rises above the body is the hood of the `raised` head lying on its back. Ways tried (`fix-whole-head-probe.mjs`, picture `a picture of the frames, kept only in the working record`, left to right): as committed (22 rows); `level` head turned (19 rows, but the eyes of the fallen mage are open, and the closed eyes are what `raised` has and `level` lacks); torso `leaning` turned (21, one row, hardly different); torso `stooped` turned (24, higher); `bowed` head turned (23, higher). A lower hood with closed eyes needs a redraw of the `raised` head, which changes `death` frames 1 and 5 too, for a finding that may stay. Where the orchestrator prefers the flat head with open eyes, it is one word in `frames.mjs` of mage 3.
8. **Fixed, test first.** `labelsOf` refuses `mage-<label>-kaftan` beside `mage-<label>`, naming the directory, with nothing written. The new case failed before the code (`Missing expected exception`, exit 1) and passes after it. A lone `mage-x-kaftan` with no `mage-x` is still taken, as it collides with nothing.

## Checks
- `node --test --test-concurrency=3 tests/mage-sprites.test.mjs` — before the code of finding 8: exit 1 (31 pass, the new case fails); after all changes: exit 0, 32 pass (the committed variants equal what the script makes).
- `node scripts/mage-sprites.mjs` — exit 0.
- `npx --no-install prettier --check scripts/mage-sprites.mjs tests/mage-sprites.test.mjs` — exit 0.
- `npx --no-install eslint scripts/mage-sprites.mjs tests/mage-sprites.test.mjs` — exit 0.
- `python -B -m unittest tests.quality.test_function_and_file_size` — exit 0 (2 tests). (A first try to run the size rules through `npx eslint -c tests/quality/eslint-size-rules.mjs` ended with exit 2, as that file is a script and no configuration.)
- `python -B .the-way/elements/common/foundation_check.py` — exit 1, two errors: `application-build-drawings` (invariants.md:531) and `drawings-server-access` (:611) have no test that cites them. `git grep` at the head before this fix finds no citing line outside `.md` either; this fix removes none.
- `python -B docs/task-cycles/wlasny-mag-i-wilk/reports/reviewer-2-tail-probe.py` — wolf 3: 0 on column 63 everywhere.
- `node docs/task-cycles/wlasny-mag-i-wilk/reports/reviewer-whole-wear-probe.mjs` — exit 0; its output against the same probe on the head before the fix differs only in the three `body.torso` lines gone and the leg rows of mage 1's run frame 3.
- `node .runs/drawing-code/mage-<1,2,3>/build.mjs` — no `FAULT` line (bounds of standing, line of feet, top row 29, leg rows in `idle`).
- `node own.mjs` in `.runs/drawing-code/wolf-3/`, run after finding 1's first form (before the dark tip of a short brush): bite frame 0 equals idle, no half-transparent pixel, edge pixels outside the darkest shades only nose and mouth.
- Not run: the full test gate and a browser (handoff); no CI result exists for these commits.

## Own-work check
Requirement most likely unmet: a correction must leave the other requirements of the drawings standing (hands on the hand, clothes seen, bounds). Check: the wear probe before and after, compared line by line. It caught the hidden hand of the first form of finding 5; the committed form shows only the differences named above.

## Drawing code (ignored, stays the source of the committed files)
Changed in `.runs/drawing-code/`: `wolf-3/wolf3.mjs`; `mage-1/frames.mjs`; `mage-2/frames.mjs`, `heads.mjs`; `mage-3/parts.mjs`. In `wolf-3/` the paths to the repository in `build.mjs`, `sheet.mjs`, `own.mjs`, `sil.mjs` were one level short since the code was moved there, so the build did not run; corrected. Each mage's `build.mjs` writes `parts.json` in another layout than the committed (Prettier) one, with the same content: after a build the file was restored with `git checkout`.

## Working copies
All under `.runs/fix-whole/` (copies of the earlier sheets, previews, two small probe scripts, an export of the earlier head in `head/`); removed. The probe for finding 7 and its picture are kept beside this report.

## Choices
- Finding 1: the brush drawn back by one rule in the drawing code, rather than tail points edited pose by pose; if wrong, the points of the poses take its place.
- Finding 8: refusal only of the colliding pair, rather than of every label ending `-kaftan`.

**Other places that state what changed:** searched the files git tracks for `mage-sprites` (README.md, guidelines, part_map.md, the two scripts, the test): none lists the refusals or states a value this fix altered.

**Defects left uncorrected:** the two foundation check errors above (`foundations/invariants.md:531` and `:611`, no citing test).

**Unread material:** `guidelines/coding.md` read whole (after the commits); of `guidelines/testing.md` only its headings and the lines naming this test; `.claude/skills/loop2-scene-art/SKILL.md` read in part (its start and the order of steps with the three checks); the names of parts in `git show 79135d51:.../figure-parts.ts` not read, as no name changed.

**Searches not found or unclear:** none.
