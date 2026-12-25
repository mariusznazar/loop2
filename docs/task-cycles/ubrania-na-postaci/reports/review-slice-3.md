PASS 66084764191b0abae22912eb1c52fb32b29a2210

# Review of slice 3 (8ff35990..66084764)

Blocking: 0. Minor: 2. Out of scope: 0.

## Findings

### Critical
None.

### Important
None.

### Minor

**1. Text outside the slice's *Change* is now false about what the two commands make.**
- `.claude/skills/loop2-scene-art/SKILL.md:189-195` (and the twin under `.agents/skills/loop2-scene-art/`): "joined by its script ... The same run makes `assets/sprites/mage-parts.png` or `craftsman-parts.png`". The run no longer makes these files. It names them as obsolete.
- `src/browser/sim/data/figures.ts:84-87`: "The script that joins its sheets makes the picture" (`mage-parts.png`, and the craftsman's block below).
- `src/browser/sim/data/scene.ts:82-86` and `guidelines/styleguide-browser-view.md:1652-1655`: the sheets (arkusze) are joined by the scripts. This is now true of the bend sheets only.
- Why it matters: until the game draws the layers, an agent that follows the skill after a change of a material would expect the parts picture the game draws to be written again. It is not, and no test now compares the eight old files with what the script joins. `README.md` states this correctly.
- The orchestrator should confirm that a later slice of the plan owns these places (I did not read the plan beyond the handoff).

**2. A worn layer named like another picture of the script overwrites it silently.**
- `scripts/mage-sprites.mjs`, `picturesFor`: the pictures are keyed `bend`, `<layer>` and `<layer>-parts`. `wornOf` in `scripts/mage-materials.mjs` refuses only `body` and `start-*`.
- Probe: with `gear.worn` holding `bend` and a `bend.png` in the materials, the run is accepted and `mage-bend.png` comes out 1024 x 384, a layer's frames in place of the sheet of bending. The same would hold for a name `x-parts` beside `x`.
- Why it matters little: the materials are the repository's own and no item is likely to have such an identifier; the committed-pictures and size tests would catch it for `bend`. A refusal in the reader would close it.
- Probe: `reports/review-slice-3-probe.mjs` (its last block).

## Trust boundary (`assets/sprites/**`)

- All `mage-*` and `craftsman-*` pictures hold only the chunks IHDR, IDAT and IEND, with no trailing bytes.
- `tests/invariants/test_sprite_file_content.py` passes.
- Crafted input to the writer: a worn name with a path (`../x`) is refused by the reader ("it is not lower-case words with hyphens"), so a layer name cannot leave the directory. The one gap found is finding 2.
- The script only reads the directory to name obsolete files and deletes nothing. The slice holds no operation that cannot be undone.

## Against the slice and the foundation

- Both commands write the two files of `body`, the three starting layers and `fiber-tunic`, and the bend sheet. All pictures are joined before the first write. Obsolete files are named and left.
- `README.md` and `PACK_OF_SPRITE` name the 20 new files; `README.md` names `fiber-tunic.png`.
- Verified independently of the executor: the undressed figure laid from the committed layer files differs in 0 visible pixels from all eight files of 8f9d9abf. Dressed in the tunic, the laid frames also equal `joinFigure` for both characters.
- Sizes are 16 and 18 columns by 384 px, and the parts rows are 1056 px wide, as the spec gives.
- D-539's sentences on the files the scripts write agree with the code. The range changes no decision or invariant and no invariant test.
- The changed test expectations follow from D-539's new sentence and the slice; this is no weakening to hide a failure.
- Walk: none is due, since nothing a user sees changes. I agree: the game still draws the eight old files, which are unchanged.
- No reserved choice is taken.

## Declined to judge

- The interim in which no test ties the eight old files to the materials: the slice mandates keeping them until Slice 21 removes them. Its consequence is noted under finding 1.
- The game laying the layers over one another (D-539's new words): a later slice; outside this one.

## Checks

| Check | Result |
|---|---|
| `npm test -- tests/mage-sprites.test.mjs` | exit 0, 48 pass |
| `npm test -- tests/craftsman-sprites.test.mjs` | exit 0, 7 pass |
| `npm test -- tests/view/icons.test.mjs` | exit 0, 52 pass |
| `npm test -- tests/invariants/test_sprite_file_content.py` | exit 0, 6 tests |
| `npm test -- tests/invariants/test_node_script_rules.py` | exit 0, 2 tests, 1 expected failure |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| ESLint and Prettier `--check` on the changed `.mjs` files and `README.md` | exit 0 |
| `node .runs/review-slice-3/probe.mjs` (pixels against base and `joinFigure`, PNG chunks, crafted names) | as above |

- The five test runs and the foundation check took under 2 minutes together; 14.7 GB of memory was free before them.
- `node-script-rules` stands as violated, so its test would not stop these two scripts. The diff does not touch their argument handling or the guard on direct runs.
- Not run: the full gate and `tests/quality` (limits of this computer; CI).

## Reaches beyond the dispatch

- `spec.md` lines 1-200 instead of 37-65 and 192-196: to judge the files against the Data and Scene sections.
- `.the-way/task-cycle/change/slice.md` (first lines), `scripts/build.mjs` (start), `tests/view/icons.test.mjs` around `originsInReadme`.
- The lines of the scene-art skill, `figures.ts`, `scene.ts` and the styleguide that the executor listed: to verify finding 1.
- The executor's compare script, read before writing my own.

## Working copies

`.runs/review-slice-3/` under the worktree (base pictures, probe, crafted materials, test log): removed. The probe is kept as `reports/review-slice-3-probe.mjs`; it expects to lie in `.runs/review-slice-3/`, with the base pictures of 8f9d9abf in `base/` there. The `dist/` output of `npm test` is the product's own.

## Unread material

none

## Searches not found or unclear

- One call with `python -c` for free memory failed (no `psutil`); memory was read with PowerShell instead.
