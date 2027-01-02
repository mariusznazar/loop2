PASS d4e417c5235b268bfcb7fdb2a5e0f7c2e23f2322

# Review of slice 2 (The two signs over a head are drawn), range `b21ac834f..d4e417c52`

## Findings

Critical: none. Important: none. Minor: none.

## What was verified

- The range is one commit: `assets/sprites/camp-signs.png` (new), `README.md` (one line), `tests/view/icons.test.mjs` (one entry). HEAD equals the given head; `.the-way` stands on the pinned `bbcd3b94`.
- Trust boundary, `assets/sprites/camp-signs.png`: 136 bytes, 22 x 11, 8-bit RGBA, not interlaced; chunks IHDR, IDAT, IEND only, every CRC correct; no byte after IEND; the zlib stream is consumed whole (79 of 79) and inflates to exactly 979 bytes; alpha is 0 or 255; no colour is hidden under a clear pixel.
- Shape: cell 1 is a plate 9 x 11, dark with an amber edge and an amber "!"; cell 2 is a light triangle pointing down, 9 x 6, dark edge, on the bottom row. Both have one clear column at each side. Three colours: `#e8a838`, `#1c1814`, `#fbf4ea`.
- `README.md`: point 2 names the file among the own drawings with the same origin as the test's list; the paragraph on the graphics says that the camp picture stands at the top of Siedziba and that the picture band is that of the tutorial's windows, which matches D-271 and D-389 as they read now.
- Nothing under `src/` names `camp-signs`. No picture of a pack is added or changed.

## Declined to judge (outside the slice)

- `README.md` speaks of the camp picture and of the signs on it in the present tense while the code at this commit still draws the band and asks for no such file; the slice's Goal requires the sentence and the later slices bring the code (out of scope).
- `foundation_check.py` exits 1 with 27 errors: quotations in view tests that no longer stand in a binding sentence (D-389, D-502, D-445, D-272, D-271 among them). None names a file this commit changes, and the commit changes no foundation file; the later slices that change those tests own them (out of scope).
- Comments and test names in `src/browser/` and `tests/view/` that still describe the band at the top of Siedziba: true of the code at this commit (out of scope).

## Checks

- `node --test --test-concurrency=2 tests/view/icons.test.mjs tests/png-check.test.mjs`: exit 0, 55 pass. The build used was the `dist/` already in the worktree; this commit changes no source it is built from.
- `python -B tests/invariants/test_sprite_file_content.py` (through the shared queue): exit 0, 6 tests OK, 89 s.
- The expected first failure of the icons test was not re-run. Read in the code instead: the test of `sprite-credits` compares the PNG files of `assets/sprites/` with no assigned origin to an empty list, so the file without its entry fails by name; it also compares the origins in `README.md` with the list.
- `python -B .the-way/elements/common/foundation_check.py`: exit 1, 27 errors (see Declined to judge). Not run on the base.
- Own parse of the PNG (a script reading chunks, CRCs and pixels): results above.
- Look at the cells, with own samples: `preview.mjs` at 1x and 4x over the snow and the dark trees of `forest-scene.png`, beside the standing mage and `fed-log.png`, and at 4x over `camp-clearing.png`. At 1x the exclamation mark and the triangle both read on snow and over the trees; the plate sets the mark apart.
- Scale (`sheet-frames.mjs measure`): mage 22 x 34, plate 9 x 11, triangle 9 x 6.
- Contrast (`contrast.mjs`, `forest-scene.png`): snow `#bccae5` amber 1.26:1, dark 10.69:1, light 1.51:1; dark trees `#281c0d` amber 7.99:1, dark 1.06:1, light 15.24:1; sky `#bdacc2` amber 1.02:1, dark 8.27:1, light 1.95:1. Each sign keeps a dark and a light part, so one of them stands out on each sample.
- Walk: the executor's judgment that no behaviour a user sees changes agrees with the change. The file is copied into the served sprites at build, and nothing asks for it.
- Covering by other elements: unverified, because the camp picture and its layers do not exist at this commit.

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `tests/view/icons.test.mjs` around the `sprite-credits` test: to see that a missing entry fails.
- A search of `tests/`, `scripts/` and `src/` for code that lists the whole sprite directory, and `tests/view/scene-pictures.test.mjs` at its listing: to see that a new file joins no closed set there (it takes only `held-*`).
- `README.md`, a search for the picture band and the camp picture.
- The headers of `preview.mjs` and `contrast.mjs` of the skill `loop2-scene-art`.

## Working copies

`.runs/review-slice-2/` (PNG parse script, mage figure, previews, logs): removed. No worktree or clone made.

## Unread material

- `.claude/skills/loop2-scene-art/SKILL.md`: read lines 1-200 and 740-775, which hold the ranges of *Read*.

- `README.md`: the paragraph of the graphics was read in the part around the changed sentences, not whole.

## Searches not found or unclear

none
