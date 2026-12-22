PASS 40e63e19100a291511e199e897031fa9e203012d

Range 1524fb6c..40e63e19 (slice 3, one commit). HEAD was the head named in the handoff.

## Critical

None.

## Important

None.

## Minor

1. **The settled choice of the work frames has no home in the foundation.** Place: `foundations/decisions.md`, D-271 (5446-5590), against row 9 of the task's *Settlements to record* ("frames 0-5 of the gathering sheet, without the last two with the hands above the head"). D-271 says only "its sheets of standing, running, gathering and dying". The number of frames stands in `README.md` ("the first 6 of its 8 frames") and in the table of the script, and the reason (hands above the head) stands in neither. A search of `foundations/decisions.md` for the frames and for the reason found nothing. The files of the slice do what the settlement says, and the slice's own section asks only for the part-map row, so this does not block the slice. The orchestrator should check that a later step records it, or that the task's record gives it another home.

No other finding.

## What was verified, claim by claim

- **No body strip in any commit.** `git log --name-only 6dfcbd7e..HEAD` names none; `git log --all` over the four file names is empty; `git ls-files` holds none. The outfit layers carry no copy of the body either: 0 outfit pixels equal the body pixel under them, and 0 transparent pixels of the layers hold a hidden colour.
- **The strips are the pack's.** Each of the four strips equals, pixel by pixel, the first 4, 6, 6 and 8 frames of the pack's own sheet at 0,0 (read by my own probe, not by `sheet-frames.mjs compare`). The bend is frames 0-5 of a sheet of 8.
- **The finished files are the join's output.** The script run again in a worktree of the head wrote four files byte-identical to the committed ones (`git status` clean after it).
- **Placement.** Lowest visible row is 63 in all 24 frames, as in all 20 frames of the mage's four sheets (measured). The standing figure is columns 25-39, rows 34-63 at its tallest, inside 16-47 / 30-63 and inside the portrait's 11-53 / 21-63.
- **Outfit.** 0 outfit pixels outside the body; no partly transparent pixel. All its colours are held by pictures of the packs (test, seen failing on a foreign colour).
- **Look.** I viewed the 4x comparison pictures of all four sheets and of the caps. Tunic with long sleeves, brown trousers, dark boots and brown cap are present in every frame; no bare spot on the tunic, no part jumping between frames. The brown cap reads as a bald head, the weak point the human already accepted; the belt reads weakly, as the author says. Both belong before the human in the request; neither is a finding. The changes against the trial (both hands skin, parts following the limbs) agree with To do 8 and are disclosed.
- **Trust boundary `assets/sprites/**` (D-273, sprite-file-content).** The four new files hold IHDR, IDAT, IEND and nothing after IEND; they are byte-identical to what the writer makes of the pixels, so nothing hides in them. The build still copies only `.png` files directly in the directory; this change alters no kind of file, way in or recipient, so D-273's deferral stands. Crafted strips given to the script: SVG text named `.png`, empty, truncated, bytes after IEND, header of 100000 x 100000 and wrong size each end with exit 1, a named reason and no file changed; a strip with a `tEXt` chunk joins and the chunk does not reach the output.
- **`assets/sprite-sources/`** is read by no build: `Dockerfile` copies `assets/sprites/` alone and `.dockerignore` lets in that directory alone. The new line of the part map claims the four layers.
- **README.md** names the four files in the sentence of Pixel Crawler, where the layers lie, how the strips are cut and how the script runs, with no disk path. The cut it describes gives the strips compared above.
- **The new tests fail when what they protect breaks** (mutations in the worktree, below). Their expected values come from D-271 and the task's bounds, not from the product's table.
- **Own-work check and walk of the author:** the requirement named is the weakest place, and my own measurement agrees. No code of the game names the files, so the statement that no player sees a change is right.
- **No reserved choice, no changed invariant test beyond four data rows** of `PACK_OF_SPRITE` in the test of `sprite-credits`.
- **Search for other places** repeated for `craftsman`, `sprite-sources`, `mage-bend.png`: no further place needs a change in this slice.

## Declined to judge

- The colour of the cap and the strength of the belt: accepted in the trial (Q2), judged by the human at the merge.
- `guidelines/testing.md:416` describes the test as running the command and reading its arguments, not yet as reading repository pictures: the sentence stays true and the level right; outside the slice's *Change*.
- How the frames look inside the scene, the picture band and the screen Postać: slices 4, 23 and 24.

## Checks

| Command or method | Result |
|---|---|
| `npm test -- tests/craftsman-sprites.test.mjs` | exit 0, 17 of 17 |
| `npm test -- tests/view/icons.test.mjs` | exit 0, 50 of 50 |
| `npm test -- tests/agent_workflow/test_tracked_file_private_paths.py` | exit 0 |
| `npm test -- tests/invariants/test_node_script_rules.py` | exit 0, 2 tests, 1 expected failure |
| `npm test -- tests/quality/test_function_and_file_size.py` | exit 0 |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors, two `listed` lines of earlier work |
| `npx eslint` and `npx prettier --check` on the three `.mjs` files | exit 0, exit 0 |
| Mutation: one outfit pixel to #010203 | the test of colours fails |
| Mutation: idle shift down 11, joined anew | the tests of bounds and of the line of feet fail |
| Mutation: idle shift across 12, joined anew | the test of bounds fails |
| Mutation: one death frame one row higher, joined anew | the test of the line of feet fails |
| Mutation: row `craftsman-run.png` taken out of `PACK_OF_SPRITE` | the test of `sprite-credits` fails naming the file (the author had not seen this) |
| `probe.mjs`, `hidden.mjs`, `craft.mjs` | measurements and crafted inputs above |

Not run: the full gate and `progression` (forbidden by the handoff); `tests/invariants/test_loop2_container_sprites.py`, which needs a container and asks only for files the game draws, none of these yet. No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `.claude/skills/loop2-scene-art/image.mjs` and `png.mjs`, whole: the reader and writer at the trust boundary.
- `scripts/static-files.mjs`, `Dockerfile`, `.dockerignore`, by search: whether a build reads the new directory.
- The pack's four sheets in the download outside the repository, read by the probe: the source of the strips.
- `foundations/decisions.md`, by search: a home for the choice of the work frames.

## Working copies

`.runs/review-slice-3/`, with the worktree `wt` of the head commit, the crafted inputs and the probes: removed, and `git worktree prune` run. The three probes are kept in `reports/review-slice-3-probes/`; they were run from the root of the task's worktree as `node .runs/review-slice-3/<name>.mjs`, with their relative imports set for that place, and `craft.mjs` needs the worktree `wt` beside it. The tests rebuilt the ignored `dist/` of the task's worktree. No tracked file changed.

## Unread material

- `guidelines/styleguide-browser-view.md`: not read whole (174 KB); searched for sprites, pictures, the mage and `assets/` only. The slice changes no screen, control or style, but a rule worded otherwise would have escaped me.
- `.claude/skills/loop2-scene-art/grid.mjs` and `sheet-frames.mjs`, `.claude/skills/the-way-update-part-map/SKILL.md` and `.the-way/elements/part-map/skill/SKILL.md`: not opened. The strips were checked against the pack independently of `sheet-frames.mjs`; the form of the part-map line rests on `foundation_check.py`.

## Searches not found or unclear

- "Row 9" means two things in the dispatch: the part-map row of the plan's *Foundation entries* and the frames of work in *Settlements to record*. The first is written; for the second see Minor 1.
