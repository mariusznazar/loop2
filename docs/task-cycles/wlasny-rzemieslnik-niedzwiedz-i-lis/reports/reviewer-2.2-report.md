PASS 1cf351f5bbdec34592a329a25f32f9798d18101c

# Review of slice 2 of phase 2, range 7e9c75d6..1cf351f5

The branch HEAD is 2257f673 (other branches joined). As the handoff directs, the range was checked in a detached worktree of 1cf351f5.

## Findings

Critical: none. Important: none. Minor: none.

## What was judged

- **Chosen drawing unchanged.** The four `assets/sprites/craftsman-*.png` are the same git blobs as variant 3, both at ed618247 and at 7e9c75d6. The five materials are the same blobs as in `craftsman-3/`. The script, run again, changes nothing.
- **Removals.** The eight old layers, `craftsman-1/`, `craftsman-2/`, `craftsman-3/`, all craftsman variants, the variants script and its test are gone. `assets/sprite-variants/` holds only its README, the bears and the foxes.
- **Script.** It follows the frame of `mage-sprites.mjs` and joins all sheets before it writes any.
- **Tests.** Each of five deliberate breakages is caught by the case meant for it (below).
- **D-539, *Verification*** was edited outside the slice's *Change*. The new words agree with the entry's body, the code and the tests.
- **Concern 1 (he lies nearer the edge): no defect.** At `rightEdgeX` 275, turned left, his last death frame (columns 15 to 44) ends at scene column 323 of 336. His old drawing ended at 311. The mage's last death frame also starts at column 15, so the mage ends at 323 too. The furthest he reaches is death frame 6, starting at column 12: scene column 326, still inside. The report names only the last frame.
- **Concern 2 (phone tutorial window shows the first member only): no defect of this slice.** The band shows as many members, in order of creation, as its row holds. The cell size comes from `CAMP.cell`, not from the drawing, and the range changes no file of `src/`. The old craftsman was hidden the same way, so *To do* 8 ("nothing cuts him more than the present one") holds.
- **Walk.** Its cases cover the places of *To do* 8. The three published screenshots agree with its verdicts for Siedziba, the expedition tile, Postać and gathering. No published screenshot shows death, the tutorial window or the met figure; for these I rely on the report, the measures above and the passing scene tests.
- **Trust boundary.** Crafted input is refused at both places, see below.

## Declined to judge

- Old texts in `README.md`, the pack table of `tests/view/icons.test.mjs` and the opening comment of `scripts/mage-materials.mjs`: the plan gives them to slice 4.
- Comments and glow boxes of the craftsman in `src/browser/sim/data/scene.ts`: slice 5.
- The badge of an action sticking out at the right edge (the report's side observation): view code is untouched by the range.
- Merits of the chosen drawing: the human's choice (Q10).
- `makeSprites` repeated in two scripts: the plan's *Choices* accepts it.

## Checks

In the worktree of 1cf351f5, with `.the-way` at 49639a42 and `npm ci --ignore-scripts`:

- `git rev-parse` comparison of blobs: 4 of 4 sheets and 5 of 5 materials the same.
- `node scripts/craftsman-sprites.mjs`: exit 0, `git status --short` empty. With `surplus`: exit 2 and the `usage:` line.
- `node --test` on single files, all passing: craftsman-sprites 7, mage-sprites 33, drawing-variants 18, png-check 6, and in `tests/view/` scene-picture 83, scene-timeline 31, scene-timeline-effects 33, scene-timeline-moments 26, scene-archetype 8, camp-picture 7, character-screen 47, icons 51, drawings-list 15. The view files failed at first because the worktree had no `dist/`; they passed after `npm run build`.
- `npx eslint` on the script and its test: 0. `npx prettier --check` on those and `coding-node-script.md`: 0.
- `node scripts/drawings.mjs --build-only`: 0. `foundation_check.py`: 0 errors.
- `test_node_script_rules.py`: OK, 1 expected failure. `test_sprite_file_content.py`: 4 tests, OK.
- Deliberate breakages, each followed by `node --test tests/craftsman-sprites.test.mjs`:
  - `["kaftan"]` passed to `joinFigure`: 2 cases fail (command, committed sheets).
  - the output directory made before the join: the refusal case fails.
  - the argument ignored: the argument case fails.
  - `idle[1].base[1]` lowered by 1 in `frames.json`: the committed-sheets case fails.
  - `mage-idle.png` copied over `craftsman-idle.png`: the committed-sheets case fails.
- Crafted `assets/sprites/craftsman-idle.png` (a `tEXt` chunk after IHDR; bytes after IEND; cut to 200 bytes; SVG text), then `npm run build`: exit 1 each time, naming the file and reason.
- Crafted `assets/sprite-sources/craftsman/body.png` (bytes after IEND; cut to 200 bytes; SVG text), then the script: refused each time, naming the file, no sprite changed.
- `sheet-frames.mjs measure` on the craftsman's idle and death sheets, the mage's death sheet and the old craftsman's death sheet: the columns used above.

Not run:

- The product's gate and `npm test`: the handoff forbids the gate; single files were run directly instead.
- `test_function_and_file_size.py`: not run. The report's claim that it fails on the base for `tests/png-check.test.mjs:112` is unverified by me; the range does not touch that file.
- The game in a browser: not started. Appearance rests on the executor's walk and three screenshots.
- Night maps: the executor reports none on this branch; I did not check that.

No check command ran longer than 15 minutes.

## Reaches beyond the dispatch

- `guidelines/coding-node-script.md`, whole: the rules of the changed kind of file.
- D-539, whole: the range edits it. Lines of D-271, D-415 and D-640 that name the craftsman.
- `src/browser/sim/data/scene.ts`, `src/browser/view/{scene-actions,camp-picture}.ts`, `camp.tsx`, `headquarters.css`, in passages: for concerns 1 and 2.
- `phase-2/plan.md`: the grep that fetched slice 2 also printed the other slices; used to see what slices 4 and 5 own.
- `README.md:32` and `:41`, and the three screenshots in mariusznazar/screenshots.

## Working copies

`.runs/reviewer-2.2/` under the task's worktree: the worktree `wt` (removed with `git worktree remove --force --force`, then pruned), a probe script, the old death sheet and downloaded screenshots. All removed.

## Unread material

- `guidelines/testing.md`: only the changed lines and a keyword search of an excerpt were read, not the whole file, so the tests were not compared with each of its rules.
- `guidelines/coding.md`: read with lines cut at 900 characters.
- `.claude/skills/loop2-play/SKILL.md` and the part map's `SKILL.md`: not read.

## Searches not found or unclear

- The plan's line ranges for D-273, D-601 and D-540 point at other entries at 1cf351f5; I found the three by identifier and read them whole. The range agrees with them.
