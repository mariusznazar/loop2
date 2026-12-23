PASS f949837521ab1da2ecab566aba5c3897df48240d

Range `0864ae23..f9498375`, and the conflict resolution and two repairs of the merge `0864ae23` (`git show --remerge-diff`).

## Findings

- **Critical:** none.
- **Important:** none.
- **Minor:** none.

## What was judged, and on what evidence

- **The figure is main's mage.** I composed the frames of `frames.json` through the game's own `figureLayers` from `mage-parts.png` and compared them with main's sheets. Six frames name no shift of a single part, so only these can be compared. All six (idle 1, run 3, bend 3, death 2 to 4) have 0 differing pixels, apart from a whole-figure offset across that comes from the frame's own base. The other 14 frames shift parts, which this form does not say by design; they stay on the sheets.
- **No pixel of the game differs.** `git diff 6bf92893 f9498375 -- assets` holds three new files (`mage-parts.png`, `craftsman-arms.png`, `craftsman-bodies.png`) and no change of any existing picture. The executor's result file gives 720 comparisons, 0 differing. I did not repeat the browser comparison.
- **The trust boundary.** `mage-parts.png` holds pixels alone: `test_sprite_file_content.py` passes. The script takes no argument, writes fixed names, and joins every picture before it writes one. A bad material is refused by `readFigure` before the first write. The committed file equals what the script makes. No path or name comes from the materials.
- **The tests fail when they should.** On a copy, each of these breaks failed a test: a wrong hand point (untried by the executor), a wrong box of a leg, near and far leg cells exchanged, one pixel of the picture edited by hand. The expected pixels of the new test are computed from the material layers, not by the script.
- **The trial.** I drew all 13 images of the mage with the held thing, and looked at them. The lowest pixel stands on the ground row in 12, and the hop is 5 rows above it. The lying mage's hat stays above the ground. Facing left covers exactly the mirrored pixels at both characters. The thing over the face in the first and last image is what the report names; it follows from the order of parts.
- **The merge.** Both sides' text is kept in the skill copies (identical), README, D-271, D-550, `scene-picture.ts` and the tests. Every line main added under `src/` is among those the merge brought. The sentences dropped from D-271 speak of the pack's mage, which main removed. The glow takes main's boxes for each archetype and still lies under the whole figure. The wolf's new points lie on its shoulders, hips and neck in the drawn wolf, and its boxes are held by the test. The quotation of D-550 in `character-screen.test.mjs` matches the entry.
- **Foundation.** D-539 and D-271 say what the code does. D-640, D-710 and D-711 stay true of the mage. No invariant test was changed by the slice.
- **Other places.** Searched again for `mage-arms`, `mage-bodies`, "pack's mage", "sleeve", "without arms", "painted into", `mage-*` and `mage-sprites`: no sentence still gives the removed pictures as the mage's.
- **The executor's walk** agrees with the change: the game looks the same, and the drawings page changes. The cases it left unchecked are named.

## Declined to judge

None.

## Checks

| Check | Result |
|---|---|
| `npm run typecheck` | 0 |
| `node --test --test-concurrency=3`: mage-sprites, craftsman-sprites, icons, character-screen, all `tests/view/scene-*` and `drawings-*` | 661 pass, 0 fail |
| `npm test -- tests/invariants/test_sprite_file_content.py` | 6 tests, OK |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| ESLint on the script, the figure and its test; Prettier on every changed `.mjs` and `.ts` | 0 · 0 |
| `node .runs/task-cycles/ruch-osobno-od-rysunku/reports/review-slice-16-probe.mjs [compiled trial-movement.js]` | as above |
| Four breaks on a worktree of the head, `mage-sprites` and `scene-figure` tests | 64 pass unbroken; 1, 1, 1 and 2 fail |

The first three rows ran in the reviewed worktree, on the `dist/` that stood there. My own `npm run build` was stopped by a hook of this machine, and I did not run it again. The tests compare the figure in that `dist/` with the materials and the committed pictures, and pass, so it holds the figure of this head.

Not run: a browser (no finding needed one), so the look of the page, reduced motion and the screenshots rest on the executor's report; `npm run drawings -- --build-only` and `test_application_build_drawings.py`; the full gate; the tests of the merge commit by itself. No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- D-640, D-710, D-711 and D-271 in `foundations/decisions.md`: what the entries say of the mage.
- `scripts/mage-materials.mjs`, `src/browser/view/scene-figure.ts`, `src/browser/sim/data/figure-parts.ts`: the contracts the change stands on.
- `guidelines/styleguide-browser-view.md`, the start of the section on the mage and the wolf: whether `mage-*.png` stays true there.

## Working copies

`.runs/review-slice-16/`, with a worktree of the head in `wt`, the compiled page modules and one preview: removed, and `git worktree prune` run. The probe is kept beside this report.

## Unread material

- `.claude/skills/loop2-play/SKILL.md`: not read, since no browser was run.
- `slice-9-report.md` and `slice-13-report.md`: not read; of the comparison I read the result file of slice 16.
- `guidelines/testing.md`: read but for some lines at the end of its section on mutation testing and the start of the one on the test gate, cut off in reading.

## Searches not found or unclear

None.
