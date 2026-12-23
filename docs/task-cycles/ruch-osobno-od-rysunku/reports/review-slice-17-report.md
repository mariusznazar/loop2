PASS 79e8d2f55885b7e7ec5cb0f26c5e1a5b676864b7

Range `0d7c7c87..79e8d2f5` (slice 17), and the conflict resolution of the merge `0d7c7c87` (`git show --remerge-diff`).

## Findings

- **Critical:** none.
- **Important:** none.
- **Minor:** one.

### Minor 1 — the choice of a body cell by the posture of the legs has no user left in the game

- **Place:** `src/browser/view/scene-figure.ts:44-45, 83-116` (`legsOf`, `samePosture`, the first `find`, the field `legs` of a lacked drawing); `src/browser/sim/data/figures.ts:45-52` (`LegsPosture`, the `legs` of `TorsoCell`); `src/browser/drawings/movement-rows.ts:117-126` (`legName`, the posture in `lackedName`); `.claude/skills/loop2-scene-art/SKILL.md:255-256` and its copy; two tests, `tests/view/scene-figure.test.mjs:378` and `:545`.
- **What is wrong:** this slice removes the only four cells with `legs`, those of the pack's craftsman. Both characters now draw their legs apart, and the wolf's cells name no posture. No data of the game reaches the branch.
- **Why it matters:** it is code to read and keep right, and the skill offers it to the maker of a new figure, though D-640 makes the own characters of parts. It does no harm at run time: with no such cell the second `find` gives the right cell, and the tests of the two paths pass.
- **Why Minor:** the spec settles this form for a figure of finished frames ("A body cell stands for a torso drawing, and may stand for it with one posture of the legs alone"), and an animal could still use it. Nothing the slice asks for is missed. The executor's reason to leave it (the view is outside the slice's *Change*) is sound as a matter of scope.
- **Both ways:** left, about 35 lines and two tests stay with no user. Removed, the view, the page, the skill and the tests change once, and a later animal whose frames differ by the legs would need it written again. I recommend removal in the cycle's closing fixes, unless a planned task draws such an animal.
- **Evidence:** `git grep -nE "legs" -- src` at the head shows no cell with `legs:` in the data; at `0d7c7c87` there are four, all in the craftsman's figure.

## What was judged, and on what evidence

- **The figure is main's craftsman.** I put the frames of `assets/sprite-sources/craftsman/frames.json` together with the game's own `figureLayers` from `craftsman-parts.png` and compared them with main's sheets. The eight frames that shift no single part (idle 1, run 3, bend 4, death 1 to 5) have 0 differing pixels, apart from a whole-figure offset that comes from the frame's own base. The other 16 shift parts, which this form does not say; they stay on the sheets.
- **No pixel of the game differs.** Against `origin/main`, `assets/sprites/` and `assets/sprite-sources/` differ by two new files alone, `mage-parts.png` and `craftsman-parts.png`. Both scripts, run anew at the head, leave the tree unchanged, byte for byte. The executor's result file holds 752 comparisons, 0 differing. 30 differed at the first draw, by 7 pixels at most, and in each of these the file marks at least one build as differing from itself. I did not repeat the browser comparison.
- **The trust boundary.** The script takes no argument. The name of the character is a literal in each of the two scripts and never comes from the command line or the materials, so the shared `makePictures` can write no other path. Every picture is joined before the first is written; bad materials leave nothing written, and a test holds that. The new picture holds pixels alone (`test_sprite_file_content.py`). Nothing in the slice cannot be undone.
- **The tests fail when they should.** On a copy: a shoulder point moved by a pixel, a wrong box of the torso, near and far leg exchanged, one pixel of the picture edited by hand. Each failed one or two tests; 72 pass unbroken. The expected pixels come from the material layers, not from the script.
- **The trial.** I drew all 13 images of the craftsman with the thing in hand, facing both ways, and looked at them. The lowest pixel stands on row 63 in 12 images and on 58 in the hop. Facing left is the exact mirror. The lying head stays above the ground. The thing over the face in the first and last image follows from the order of the parts, as at the mage.
- **The merge.** D-271 at the head equals main's text word for word. What the branch had added to it spoke only of the pack's craftsman and of the arms drawn from him. D-539, the README, both skill copies (identical) and the table of packs keep what both sides settle. The dropped test held the colours of the outfit layers, which main removed. main changed the sheets of the bear, the fox and the craftsman, not the wolf's, so no animal's figure had to be measured anew: the wolf is the only one with a figure.
- **Foundation.** D-539 says what the two scripts do. D-271, D-640, D-710 and D-711 stay true. No invariant test was changed.
- **Other places.** Searched again for `craftsman-bodies`, `craftsman-arms`, "bodies without arms", "painted into", "base character", `Body_A`, "outfit" and every mention of the craftsman in guidelines, foundations, skills and `src/`: no sentence still tells of the removed pictures.
- **The executor's walk and own-work check** agree with the change: the game looks the same, the trial on the drawings page changes. The cases left unchecked are named. No screenshot is among the commits.
- **Reserved choices and code made for a test:** none.

## Declined to judge

None.

## Checks

Run in a worktree of the head with its own `npm ci` and build.

| Check | Result |
|---|---|
| `npm run build` | finished, `dist/` made and used by the checks below; exit code not recorded |
| `npm run typecheck` | 0 |
| `npm run drawings -- --build-only` | no error printed; exit code not recorded; its build is covered by `test_application_build_drawings.py` |
| `node --test --test-concurrency=3`: craftsman-sprites, mage-sprites, icons, all `tests/view/scene-*` and `drawings-*` | 609 pass, 0 fail |
| `npm test --` `test_sprite_file_content.py` · `test_application_build_drawings.py` · `test_node_script_rules.py` · `test_function_and_file_size.py` | 0 · 0 · 0 (its one expected failure) · 0 |
| `python -B .the-way/elements/common/foundation_check.py` · `check_instructions.py` | 0 errors · 0 errors |
| ESLint on `scripts`, the figure and the two tests; Prettier on every changed `.mjs` and `.ts` | 0 · 0 |
| `node scripts/craftsman-sprites.mjs`, `node scripts/mage-sprites.mjs`, then `git status --short` | nothing changed |
| `review-slice-17-probe.mjs`, from the root of a built checkout, with the trial compiled by esbuild as its argument | as above |
| `review-slice-17-breaks.mjs`, from a built worktree `wt` lying beside the script | as above |

Not run: a browser, since no finding needed one, so the page in motion, reduced motion and the screenshots rest on the executor's report; the full gate; the tests of the merge commit by itself. No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- D-271, D-539, D-640, D-710, D-711 in `foundations/decisions.md`: whether they stay true.
- `scripts/mage-materials.mjs` (its head), `src/browser/view/scene-figure.ts`, `src/browser/drawings/movement-rows.ts`, `trial-movement.ts`, `tests/view/scene-figure.test.mjs`: the contracts the change stands on, and the choice by the legs.
- `spec.md`, the passage on the form of a figure: whether it settles that choice.
- `review-slice-16-report.md` and its probe: the way the mage was checked.
- `guidelines/styleguide-browser-view.md`, the lines that name the craftsman's files.

## Working copies

`.runs/review-slice-17/`, with a worktree of the head in `wt`, the compiled trial, the contact sheet and the scripts: removed, and `git worktree prune` run. The two probes are kept beside this report.

## Unread material

- `guidelines/testing.md`: its beginning, the list of its headings and the start of "Choosing the level"; the rest not read.
- `.claude/skills/loop2-play/SKILL.md`: not read, since no browser was run.
- `slice-16-report.md`: not read; the review of that slice was read in its place.

## Searches not found or unclear

None.
